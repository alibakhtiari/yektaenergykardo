import assert from "node:assert/strict";
import test from "node:test";
import { sharedCompany } from "../src/i18n/content.ts";
import {
  authenticateMailboxWithHash,
  checkRateLimit,
  createSessionToken,
  escapeHtml,
  getAuthenticatedSession,
  hashPassword,
  isSameOriginRequest,
  resetMemoryRateLimiterForTests,
  revokeSessionToken,
  verifyPassword,
  verifySessionToken,
} from "../src/lib/webmail-auth.ts";

function createMockKv(options: { failPut?: boolean } = {}) {
  const store = new Map<string, string>();
  let putCalls = 0;
  const kv = {
    async get(key: string) {
      return store.get(key) ?? null;
    },
    async put(key: string, value: string) {
      putCalls += 1;
      if (options.failPut) {
        throw new Error("KV daily write quota exceeded");
      }
      store.set(key, value);
    },
  } as unknown as KVNamespace;

  return { kv, store, getPutCalls: () => putCalls };
}

test("PBKDF2 password hashing and constant-time verification", async () => {
  const hash = await hashPassword("StrongIndustrialPower!2026");
  assert.match(hash, /^pbkdf2\$100000\$[0-9a-f]{32}\$[0-9a-f]{64}$/);
  assert.equal(await verifyPassword("StrongIndustrialPower!2026", hash), true);
  assert.equal(await verifyPassword("WrongPassword", hash), false);
  assert.equal(await verifyPassword("anything", "pbkdf2$500$abcd$ef01"), false);
});

test("Session token invalidates immediately on password rotation (pvh) and logout (jti)", async () => {
  const secret =
    "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
  const oldHash = await hashPassword("OldPassword123!");
  const newHash = await hashPassword("NewPassword456!");
  const { kv } = createMockKv();

  let usersJson = JSON.stringify({ "info@yektaenergykardo.ir": oldHash });
  const authRes = await authenticateMailboxWithHash(
    "INFO@yektaenergykardo.ir",
    "OldPassword123!",
    {
      WEBMAIL_USERS: usersJson,
    },
  );
  assert.ok(authRes);
  assert.equal(authRes.email, "info@yektaenergykardo.ir");

  const apiEndpoint = new URL(
    "/api/webmail/messages",
    sharedCompany.url,
  ).toString();
  const token = await createSessionToken(
    authRes.email,
    secret,
    authRes.passwordHash,
  );
  const req = new Request(apiEndpoint, {
    headers: { cookie: `yk_webmail_session=${encodeURIComponent(token)}` },
  });

  // Valid before rotation
  const activeSession = await getAuthenticatedSession(req, {
    WEBMAIL_SESSION_SECRET: secret,
    SESSION: kv,
    WEBMAIL_USERS: usersJson,
  });
  assert.ok(activeSession);
  assert.equal(activeSession.email, "info@yektaenergykardo.ir");

  // Rotate password hash -> old stolen cookie must immediately fail verification
  usersJson = JSON.stringify({ "info@yektaenergykardo.ir": newHash });
  const afterRotation = await getAuthenticatedSession(req, {
    WEBMAIL_SESSION_SECRET: secret,
    SESSION: kv,
    WEBMAIL_USERS: usersJson,
  });
  assert.equal(afterRotation, null);

  // Fresh token for newHash works until revoked on logout
  const freshToken = await createSessionToken(authRes.email, secret, newHash);
  const freshReq = new Request(apiEndpoint, {
    headers: { cookie: `yk_webmail_session=${encodeURIComponent(freshToken)}` },
  });
  const verifiedFresh = await verifySessionToken(freshToken, secret);
  assert.ok(verifiedFresh);

  await revokeSessionToken(kv, verifiedFresh);
  const afterLogout = await getAuthenticatedSession(freshReq, {
    WEBMAIL_SESSION_SECRET: secret,
    SESSION: kv,
    WEBMAIL_USERS: usersJson,
  });
  assert.equal(afterLogout, null);
});

test("Rate limiter blocks bursts, spares KV writes once blocked, and fails closed on login when KV throws", async () => {
  resetMemoryRateLimiterForTests();
  const { kv, getPutCalls } = createMockKv();

  assert.equal(await checkRateLimit(kv, "rl:test:1", 3, 600), true);
  assert.equal(await checkRateLimit(kv, "rl:test:1", 3, 600), true);
  assert.equal(await checkRateLimit(kv, "rl:test:1", 3, 600), true);
  assert.equal(getPutCalls(), 3);

  // 4th and 5th calls are blocked and do NOT burn additional KV put quota
  assert.equal(await checkRateLimit(kv, "rl:test:1", 3, 600), false);
  assert.equal(await checkRateLimit(kv, "rl:test:1", 3, 600), false);
  assert.equal(getPutCalls(), 3);

  // Simulate KV write quota exhaustion: failClosed=true blocks login brute-force
  resetMemoryRateLimiterForTests();
  const broken = createMockKv({ failPut: true });
  assert.equal(
    await checkRateLimit(broken.kv, "rl:login:1.2.3.4", 12, 600, {
      failClosed: true,
    }),
    false,
  );
});

test("CSRF same-origin validation and full HTML attribute escaping", () => {
  const contactUrl = new URL("/api/contact", sharedCompany.url).toString();
  const validReq = new Request(contactUrl, {
    method: "POST",
    headers: { origin: sharedCompany.url },
  });
  const crossOriginReq = new Request(contactUrl, {
    method: "POST",
    headers: { "sec-fetch-site": "cross-site" },
  });
  assert.equal(isSameOriginRequest(validReq), true);
  assert.equal(isSameOriginRequest(crossOriginReq), false);

  assert.equal(
    escapeHtml(`<img src=x onerror="alert('xss')">`),
    "&lt;img src=x onerror=&quot;alert(&#39;xss&#39;)&quot;&gt;",
  );
});
