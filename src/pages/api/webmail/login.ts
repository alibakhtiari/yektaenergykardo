import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  authenticateMailboxWithHash,
  buildSessionCookie,
  checkRateLimit,
  createSessionToken,
  getClientIp,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from "../../../lib/webmail-auth";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(
      JSON.stringify({ error: "Cross-origin request rejected." }),
      {
        status: 403,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }

  const ip = getClientIp(request);
  const ipAllowed = await checkRateLimit(
    env.SESSION,
    `rl:login:${ip}`,
    12,
    600,
    {
      failClosed: true,
    },
  );
  if (!ipAllowed) {
    return new Response(
      JSON.stringify({
        error: "Too many login attempts. Please wait a few minutes.",
      }),
      {
        status: 429,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }

  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = String(body.email || "")
      .trim()
      .toLowerCase()
      .slice(0, 254);
    const password = String(body.password || "").slice(0, 256);

    if (email) {
      const acctAllowed = await checkRateLimit(
        env.SESSION,
        `rl:login:acct:${email}`,
        12,
        600,
        {
          failClosed: true,
        },
      );
      if (!acctAllowed) {
        return new Response(
          JSON.stringify({
            error: "Too many login attempts for this mailbox. Please wait.",
          }),
          {
            status: 429,
            headers: WEBMAIL_SECURITY_HEADERS,
          },
        );
      }
    }

    if (!env.WEBMAIL_SESSION_SECRET) {
      return new Response(
        JSON.stringify({
          error:
            "Webmail session secret is not configured. Set WEBMAIL_SESSION_SECRET via wrangler secret put.",
        }),
        { status: 503, headers: WEBMAIL_SECURITY_HEADERS },
      );
    }

    const authResult = await authenticateMailboxWithHash(email, password, env);
    if (!authResult) {
      return new Response(
        JSON.stringify({ error: "Invalid email or password." }),
        { status: 401, headers: WEBMAIL_SECURITY_HEADERS },
      );
    }

    const token = await createSessionToken(
      authResult.email,
      env.WEBMAIL_SESSION_SECRET,
      authResult.passwordHash,
    );
    const isHttps = new URL(request.url).protocol === "https:";

    return new Response(JSON.stringify({ ok: true, email: authResult.email }), {
      status: 200,
      headers: {
        ...WEBMAIL_SECURITY_HEADERS,
        "Set-Cookie": buildSessionCookie(token, isHttps),
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request payload." }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
