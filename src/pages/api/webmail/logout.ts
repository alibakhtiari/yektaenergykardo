import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  buildLogoutCookie,
  getCookieValue,
  isSameOriginRequest,
  revokeSessionToken,
  verifySessionToken,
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

  const rawToken = getCookieValue(request.headers.get("cookie"));
  if (rawToken && env.WEBMAIL_SESSION_SECRET) {
    const session = await verifySessionToken(
      rawToken,
      env.WEBMAIL_SESSION_SECRET,
    );
    await revokeSessionToken(env.SESSION, session);
  }

  const isHttps = new URL(request.url).protocol === "https:";
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      ...WEBMAIL_SECURITY_HEADERS,
      "Set-Cookie": buildLogoutCookie(isHttps),
    },
  });
};
