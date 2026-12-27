/**
 * Web Crypto authentication, password-bound signed session cookies,
 * logout token revocation, and quota-safe rate limiting for /webmail & /api/*.
 */

const COOKIE_NAME = "yk_webmail_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours
const PBKDF2_ITERATIONS = 100_000;

export interface WebmailSession {
  email: string;
  iat: number;
  exp: number;
  jti: string;
  pvh?: string;
}

export interface AuthenticatedMailboxResult {
  email: string;
  passwordHash: string;
}

export const WEBMAIL_SECURITY_HEADERS: Record<string, string> = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

// Layer-1 in-isolate fixed-window counter map (prevents parallel burst races & protects KV write quota)
const memoryRateBuckets = new Map<string, { count: number; resetAt: number }>();

export function escapeHtml(value: string): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
  const clean = hex.trim();
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {
    return new Uint8Array(0);
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function base64UrlEncode(input: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < input.length; i++) {
    binary += String.fromCharCode(input[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(input: string): Uint8Array<ArrayBuffer> {
  const padded =
    input.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (input.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  if (origin) {
    return origin === url.origin;
  }
  const secFetchSite = request.headers.get("sec-fetch-site");
  return secFetchSite === "same-origin";
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    key,
    256,
  );
  return `pbkdf2$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(derived))}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  if (!stored) return false;
  if (stored.startsWith("pbkdf2$")) {
    const parts = stored.split("$");
    if (parts.length !== 4) return false;
    const iterations = Number(parts[1]);
    if (
      !Number.isFinite(iterations) ||
      iterations < 10_000 ||
      iterations > 1_000_000
    )
      return false;
    const salt = hexToBytes(parts[2]);
    const expected = hexToBytes(parts[3]);
    if (salt.length < 8 || expected.length < 16) return false;
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const derived = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      key,
      expected.length * 8,
    );
    return timingSafeEqual(new Uint8Array(derived), expected);
  }

  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(password)),
    crypto.subtle.digest("SHA-256", encoder.encode(stored)),
  ]);
  return timingSafeEqual(new Uint8Array(a), new Uint8Array(b));
}

async function signHmac(data: string, secret: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return new Uint8Array(sig);
}

export async function computePasswordVersionTag(
  passwordHash: string,
  secret: string,
): Promise<string> {
  const mac = await signHmac(`pvh:${passwordHash}`, secret);
  return bytesToHex(mac.slice(0, 8));
}

export async function createSessionToken(
  email: string,
  secret: string,
  passwordHash?: string,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const jti = bytesToHex(crypto.getRandomValues(new Uint8Array(12)));
  const pvh = passwordHash
    ? await computePasswordVersionTag(passwordHash, secret)
    : undefined;
  const payload: WebmailSession = {
    email: email.toLowerCase(),
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    jti,
    ...(pvh ? { pvh } : {}),
  };
  const encodedPayload = base64UrlEncode(
    encoder.encode(JSON.stringify(payload)),
  );
  const signature = await signHmac(encodedPayload, secret);
  return `${encodedPayload}.${base64UrlEncode(signature)}`;
}

export async function verifySessionToken(
  token: string,
  secret: string,
): Promise<WebmailSession | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSig] = parts;
  try {
    const expectedSig = await signHmac(encodedPayload, secret);
    const actualSig = base64UrlDecode(encodedSig);
    if (!timingSafeEqual(expectedSig, actualSig)) return null;
    const parsed = JSON.parse(
      decoder.decode(base64UrlDecode(encodedPayload)),
    ) as WebmailSession;
    if (!parsed.email || typeof parsed.exp !== "number") return null;
    const now = Math.floor(Date.now() / 1000);
    if (parsed.exp < now) return null;
    return {
      email: parsed.email.toLowerCase(),
      iat:
        typeof parsed.iat === "number"
          ? parsed.iat
          : parsed.exp - SESSION_TTL_SECONDS,
      exp: parsed.exp,
      jti: typeof parsed.jti === "string" ? parsed.jti : "",
      pvh: typeof parsed.pvh === "string" ? parsed.pvh : undefined,
    };
  } catch {
    return null;
  }
}

export async function revokeSessionToken(
  kv: KVNamespace | undefined,
  session: WebmailSession | null,
): Promise<void> {
  if (!kv || !session || !session.jti) return;
  const now = Math.floor(Date.now() / 1000);
  const remaining = Math.max(60, session.exp - now);
  try {
    await kv.put(`revoked:${session.jti}`, "1", { expirationTtl: remaining });
  } catch {
    // Ignore KV write failure on best-effort logout revocation
  }
}

export function getCookieValue(
  cookieHeader: string | null,
  name = COOKIE_NAME,
): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return null;
}

export function buildSessionCookie(token: string, isHttps: boolean): string {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function buildLogoutCookie(isHttps: boolean): string {
  const parts = [
    `${COOKIE_NAME}=`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

async function lookupCurrentPasswordHash(
  email: string,
  env: { DB?: D1Database; WEBMAIL_USERS?: string },
): Promise<string | null> {
  const normalized = email.trim().toLowerCase();
  if (env.DB) {
    try {
      const row = await env.DB.prepare(
        "SELECT password_hash FROM mailboxes WHERE lower(email) = ?1",
      )
        .bind(normalized)
        .first<{ password_hash: string }>();
      if (row && row.password_hash) {
        return row.password_hash;
      }
    } catch {
      // Fall back to WEBMAIL_USERS if table not migrated yet
    }
  }

  if (env.WEBMAIL_USERS) {
    try {
      const users = JSON.parse(env.WEBMAIL_USERS) as Record<string, string>;
      const matchKey = Object.keys(users).find(
        (k) => k.toLowerCase() === normalized,
      );
      if (matchKey && users[matchKey]) {
        return users[matchKey];
      }
    } catch {
      // Invalid JSON
    }
  }

  return null;
}

export async function authenticateMailboxWithHash(
  emailInput: string,
  password: string,
  env: { DB?: D1Database; WEBMAIL_USERS?: string },
): Promise<AuthenticatedMailboxResult | null> {
  const email = emailInput.trim().toLowerCase();
  if (!email || !password) return null;

  if (env.DB) {
    try {
      const row = await env.DB.prepare(
        "SELECT email, password_hash FROM mailboxes WHERE lower(email) = ?1",
      )
        .bind(email)
        .first<{ email: string; password_hash: string }>();
      if (row && row.password_hash) {
        return (await verifyPassword(password, row.password_hash))
          ? { email: row.email.toLowerCase(), passwordHash: row.password_hash }
          : null;
      }
    } catch {
      // Fall through to env secret map if table is not migrated yet
    }
  }

  if (env.WEBMAIL_USERS) {
    try {
      const users = JSON.parse(env.WEBMAIL_USERS) as Record<string, string>;
      const matchKey = Object.keys(users).find(
        (k) => k.toLowerCase() === email,
      );
      if (matchKey && (await verifyPassword(password, users[matchKey]))) {
        const normalized = matchKey.toLowerCase();
        const passwordHash = users[matchKey];
        if (env.DB) {
          try {
            await env.DB.prepare(
              `INSERT OR IGNORE INTO mailboxes (email, display_name, password_hash)
               VALUES (?1, ?2, ?3)`,
            )
              .bind(normalized, "یکتا انرژی سبز کاردو", passwordHash)
              .run();
          } catch {
            // Non-fatal if migration hasn't run yet
          }
        }
        return { email: normalized, passwordHash };
      }
    } catch {
      // Invalid JSON in WEBMAIL_USERS
    }
  }

  return null;
}

export async function authenticateMailbox(
  emailInput: string,
  password: string,
  env: { DB?: D1Database; WEBMAIL_USERS?: string },
): Promise<string | null> {
  const res = await authenticateMailboxWithHash(emailInput, password, env);
  return res ? res.email : null;
}

export function resetMemoryRateLimiterForTests(): void {
  memoryRateBuckets.clear();
}

export async function checkRateLimit(
  kv: KVNamespace | undefined,
  key: string,
  maxRequests: number,
  windowSeconds: number,
  options: { failClosed?: boolean } = {},
): Promise<boolean> {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  // Prune expired entries opportunistically to cap memory usage
  if (memoryRateBuckets.size > 2000) {
    for (const [k, bucket] of memoryRateBuckets) {
      if (bucket.resetAt <= now) memoryRateBuckets.delete(k);
    }
  }

  // Layer 1: Synchronous in-isolate burst protection (eliminates intra-isolate race conditions)
  let memBucket = memoryRateBuckets.get(key);
  if (!memBucket || memBucket.resetAt <= now) {
    memBucket = { count: 0, resetAt: now + windowMs };
    memoryRateBuckets.set(key, memBucket);
  }
  if (memBucket.count >= maxRequests) {
    return false;
  }
  memBucket.count += 1;

  if (!kv) return true;

  // Layer 2: Cross-isolate KV fixed-window counter without TTL extension or post-limit writes
  try {
    const raw = await kv.get(key);
    let kvCount = 0;
    let resetAt = memBucket.resetAt;

    if (raw) {
      if (raw.startsWith("{")) {
        const parsed = JSON.parse(raw) as { count?: number; resetAt?: number };
        if (typeof parsed.resetAt === "number" && parsed.resetAt > now) {
          kvCount = Number.isFinite(parsed.count) ? Number(parsed.count) : 0;
          resetAt = parsed.resetAt;
        }
      } else {
        const legacyCount = Number(raw);
        kvCount = Number.isFinite(legacyCount) ? legacyCount : 0;
      }
    }

    if (kvCount >= maxRequests) {
      memBucket.count = kvCount;
      memBucket.resetAt = resetAt;
      // Do NOT call kv.put once already rate-limited (saves daily KV write quota!)
      return false;
    }

    const nextCount = Math.max(memBucket.count, kvCount + 1);
    memBucket.count = nextCount;
    memBucket.resetAt = resetAt;

    const ttlSeconds = Math.max(60, Math.ceil((resetAt - now) / 1000));
    await kv.put(key, JSON.stringify({ count: nextCount, resetAt }), {
      expirationTtl: ttlSeconds,
    });
    return true;
  } catch {
    return options.failClosed ? false : true;
  }
}

export function getClientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function getAuthenticatedSession(
  request: Request,
  env: {
    WEBMAIL_SESSION_SECRET?: string;
    SESSION?: KVNamespace;
    DB?: D1Database;
    WEBMAIL_USERS?: string;
  },
): Promise<WebmailSession | null> {
  const secret = env.WEBMAIL_SESSION_SECRET;
  if (!secret) return null;
  const token = getCookieValue(request.headers.get("cookie"));
  if (!token) return null;

  const session = await verifySessionToken(token, secret);
  if (!session) return null;

  // Check explicit logout revocation in KV
  if (env.SESSION && session.jti) {
    try {
      const revoked = await env.SESSION.get(`revoked:${session.jti}`);
      if (revoked) return null;
    } catch {
      // Non-fatal on KV read error
    }
  }

  // Verify password version tag so password rotation invalidates all older tokens immediately
  if (session.pvh) {
    const activeHash = await lookupCurrentPasswordHash(session.email, env);
    if (activeHash) {
      const expectedPvh = await computePasswordVersionTag(activeHash, secret);
      const a = encoder.encode(session.pvh);
      const b = encoder.encode(expectedPvh);
      if (!timingSafeEqual(a, b)) {
        return null;
      }
    }
  }

  return session;
}
