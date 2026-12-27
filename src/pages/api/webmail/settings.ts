import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  authenticateMailbox,
  buildSessionCookie,
  createSessionToken,
  getAuthenticatedSession,
  hashPassword,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from "../../../lib/webmail-auth";
import {
  getMailboxSettings,
  updateMailboxSettings,
} from "../../../lib/webmail-db";

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GET: APIRoute = async ({ request }) => {
  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  if (!env.DB) {
    return new Response(
      JSON.stringify({ error: "Storage is not configured." }),
      {
        status: 503,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }

  const settings = await getMailboxSettings(env.DB, session.email);
  return new Response(JSON.stringify({ settings }), {
    status: 200,
    headers: WEBMAIL_SECURITY_HEADERS,
  });
};

export const PATCH: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(
      JSON.stringify({ error: "Cross-origin request rejected." }),
      {
        status: 403,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }

  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  if (!env.DB) {
    return new Response(
      JSON.stringify({ error: "Storage is not configured." }),
      {
        status: 503,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }

  try {
    const body = (await request.json()) as {
      display_name?: string;
      backup_email?: string;
      auto_forward?: boolean;
      signature?: string;
      current_password?: string;
      new_password?: string;
    };

    const backupEmail = String(body.backup_email ?? "")
      .trim()
      .toLowerCase();
    if (backupEmail && !EMAIL_RE.test(backupEmail)) {
      return new Response(
        JSON.stringify({ error: "Backup email address is invalid." }),
        {
          status: 400,
          headers: WEBMAIL_SECURITY_HEADERS,
        },
      );
    }

    const autoForward = Boolean(body.auto_forward) && Boolean(backupEmail);
    const displayName = String(body.display_name ?? "").trim();
    const signature = String(body.signature ?? "");

    // Ensure mailbox row exists before updating
    const existingRow = await env.DB.prepare(
      "SELECT email FROM mailboxes WHERE lower(email) = ?1",
    )
      .bind(session.email)
      .first<{ email: string }>();

    if (!existingRow) {
      let seedHash = "";
      if (env.WEBMAIL_USERS) {
        try {
          const users = JSON.parse(env.WEBMAIL_USERS) as Record<string, string>;
          const key = Object.keys(users).find(
            (k) => k.toLowerCase() === session.email,
          );
          if (key) seedHash = users[key];
        } catch {
          // ignore
        }
      }
      await env.DB.prepare(
        "INSERT OR IGNORE INTO mailboxes (email, display_name, password_hash) VALUES (?1, ?2, ?3)",
      )
        .bind(session.email, displayName || "یکتا انرژی سبز کاردو", seedHash)
        .run();
    }

    await updateMailboxSettings(env.DB, session.email, {
      displayName,
      backupEmail,
      autoForward,
      signature,
    });

    let passwordChanged = false;
    let rotatedSessionCookie = "";
    const newPassword = String(body.new_password ?? "");
    const currentPassword = String(body.current_password ?? "");

    if (newPassword || currentPassword) {
      if (newPassword.length < 8 || newPassword.length > 256) {
        return new Response(
          JSON.stringify({
            error: "New password must be between 8 and 256 characters.",
          }),
          { status: 400, headers: WEBMAIL_SECURITY_HEADERS },
        );
      }

      const verified = await authenticateMailbox(
        session.email,
        currentPassword,
        env,
      );
      if (!verified) {
        return new Response(
          JSON.stringify({ error: "Current password is incorrect." }),
          {
            status: 400,
            headers: WEBMAIL_SECURITY_HEADERS,
          },
        );
      }

      const newHash = await hashPassword(newPassword);
      await env.DB.prepare(
        "UPDATE mailboxes SET password_hash = ?1, updated_at = ?2 WHERE lower(email) = ?3",
      )
        .bind(newHash, new Date().toISOString(), session.email)
        .run();
      passwordChanged = true;

      if (env.WEBMAIL_SESSION_SECRET) {
        const freshToken = await createSessionToken(
          session.email,
          env.WEBMAIL_SESSION_SECRET,
          newHash,
        );
        const isHttps = new URL(request.url).protocol === "https:";
        rotatedSessionCookie = buildSessionCookie(freshToken, isHttps);
      }
    }

    const updated = await getMailboxSettings(env.DB, session.email);
    const responseHeaders: Record<string, string> = {
      ...WEBMAIL_SECURITY_HEADERS,
      ...(rotatedSessionCookie ? { "Set-Cookie": rotatedSessionCookie } : {}),
    };

    return new Response(
      JSON.stringify({ ok: true, passwordChanged, settings: updated }),
      {
        status: 200,
        headers: responseHeaders,
      },
    );
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid settings payload." }),
      {
        status: 400,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  }
};
