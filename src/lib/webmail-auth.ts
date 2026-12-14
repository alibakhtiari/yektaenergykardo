/**
 * Web Crypto authentication & signed session cookie helpers for /webmail.
 * Compatible with Cloudflare Workers (no Node.js native modules required).
 */

const COOKIE_NAME = 'yk_webmail_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours
const PBKDF2_ITERATIONS = 100_000;

export interface WebmailSession {
  email: string;
  exp: number;
}

export const WEBMAIL_SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function base64UrlEncode(input: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < input.length; i++) {
    binary += String.fromCharCode(input[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin');
  const url = new URL(request.url);
  if (origin) {
    return origin === url.origin;
  }
  const secFetchSite = request.headers.get('sec-fetch-site');
  return secFetchSite === 'same-origin';
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const derived = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    key,
    256
  );
  return `pbkdf2$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(derived))}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (stored.startsWith('pbkdf2$')) {
    const parts = stored.split('$');
    if (parts.length !== 4) return false;
    const iterations = Number(parts[1]);
    if (!Number.isFinite(iterations) || iterations < 10_000) return false;
    const salt = hexToBytes(parts[2]);
    const expected = hexToBytes(parts[3]);
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const derived = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      key,
      expected.length * 8
    );
    return timingSafeEqual(new Uint8Array(derived), expected);
  }

  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(password)),
    crypto.subtle.digest('SHA-256', encoder.encode(stored)),
  ]);
  return timingSafeEqual(new Uint8Array(a), new Uint8Array(b));
}

async function signHmac(data: string, secret: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return new Uint8Array(sig);
}

export async function createSessionToken(email: string, secret: string): Promise<string> {
  const payload: WebmailSession = {
    email: email.toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = base64UrlEncode(encoder.encode(JSON.stringify(payload)));
  const signature = await signHmac(encodedPayload, secret);
  return `${encodedPayload}.${base64UrlEncode(signature)}`;
}

export async function verifySessionToken(token: string, secret: string): Promise<WebmailSession | null> {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSig] = parts;
  try {
    const expectedSig = await signHmac(encodedPayload, secret);
    const actualSig = base64UrlDecode(encodedSig);
    if (!timingSafeEqual(expectedSig, actualSig)) return null;
    const parsed = JSON.parse(decoder.decode(base64UrlDecode(encodedPayload))) as WebmailSession;
    if (!parsed.email || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getCookieValue(cookieHeader: string | null, name = COOKIE_NAME): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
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
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function buildLogoutCookie(isHttps: boolean): string {
  const parts = [
    `${COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export async function authenticateMailbox(
  emailInput: string,
  password: string,
  env: { DB?: D1Database; WEBMAIL_USERS?: string }
): Promise<string | null> {
  const email = emailInput.trim().toLowerCase();
  if (!email || !password) return null;

  if (env.DB) {
    try {
      const row = await env.DB.prepare('SELECT email, password_hash FROM mailboxes WHERE lower(email) = ?1')
        .bind(email)
        .first<{ email: string; password_hash: string }>();
      if (row) {
        return (await verifyPassword(password, row.password_hash)) ? row.email.toLowerCase() : null;
      }
    } catch {
      // Fall through to env secret map if table is not migrated yet
    }
  }

  if (env.WEBMAIL_USERS) {
    try {
      const users = JSON.parse(env.WEBMAIL_USERS) as Record<string, string>;
      const matchKey = Object.keys(users).find((k) => k.toLowerCase() === email);
      if (matchKey && (await verifyPassword(password, users[matchKey]))) {
        const normalized = matchKey.toLowerCase();
        if (env.DB) {
          try {
            await env.DB.prepare(
              `INSERT OR IGNORE INTO mailboxes (email, display_name, password_hash)
               VALUES (?1, ?2, ?3)`
            )
              .bind(normalized, 'یکتا انرژی سبز کاردو', users[matchKey])
              .run();
          } catch {
            // Non-fatal if migration hasn't run yet
          }
        }
        return normalized;
      }
    } catch {
      // Invalid JSON in WEBMAIL_USERS
    }
  }

  return null;
}

export async function checkRateLimit(
  kv: KVNamespace | undefined,
  key: string,
  maxRequests: number,
  windowSeconds: number
): Promise<boolean> {
  if (!kv) return true;
  try {
    const raw = await kv.get(key);
    const count = raw ? Number(raw) : 0;
    if (Number.isFinite(count) && count >= maxRequests) {
      return false;
    }
    await kv.put(key, String((Number.isFinite(count) ? count : 0) + 1), {
      expirationTtl: windowSeconds,
    });
    return true;
  } catch {
    return true;
  }
}

export function getClientIp(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

export async function getAuthenticatedSession(
  request: Request,
  env: { WEBMAIL_SESSION_SECRET?: string }
): Promise<WebmailSession | null> {
  const secret = env.WEBMAIL_SESSION_SECRET;
  if (!secret) return null;
  const token = getCookieValue(request.headers.get('cookie'));
  if (!token) return null;
  return verifySessionToken(token, secret);
}
