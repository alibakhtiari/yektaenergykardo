import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  getAuthenticatedSession,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from "../../../lib/webmail-auth";
import {
  listEmails,
  type FolderFilter,
  type MailFolder,
} from "../../../lib/webmail-db";

export const prerender = false;

const VALID_FILTERS = new Set<FolderFilter>([
  "inbox",
  "sent",
  "drafts",
  "archive",
  "spam",
  "trash",
  "starred",
]);

const VALID_TARGET_FOLDERS = new Set<MailFolder>([
  "inbox",
  "sent",
  "drafts",
  "archive",
  "spam",
  "trash",
]);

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
      JSON.stringify({
        error: "Storage is not configured.",
        items: [],
        counts: {
          inbox: 0,
          unread: 0,
          sent: 0,
          drafts: 0,
          archive: 0,
          spam: 0,
          trash: 0,
          starred: 0,
        },
      }),
      { status: 503, headers: WEBMAIL_SECURITY_HEADERS },
    );
  }

  const url = new URL(request.url);
  const rawFolder = (url.searchParams.get("folder") || "inbox") as FolderFilter;
  const folder: FolderFilter = VALID_FILTERS.has(rawFolder)
    ? rawFolder
    : "inbox";
  const q = url.searchParams.get("q") || "";
  const unreadOnly = url.searchParams.get("unread") === "1";

  const result = await listEmails(env.DB, session.email, folder, q, unreadOnly);
  return new Response(
    JSON.stringify({ mailbox: session.email, folder, ...result }),
    {
      status: 200,
      headers: WEBMAIL_SECURITY_HEADERS,
    },
  );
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
      emptyTrash?: boolean;
      ids?: string[];
      action?: "read" | "unread" | "star" | "unstar" | "move" | "delete";
      folder?: MailFolder;
    };

    if (body.emptyTrash) {
      await env.DB.prepare(
        "DELETE FROM emails WHERE mailbox = ?1 AND folder = 'trash'",
      )
        .bind(session.email)
        .run();
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: WEBMAIL_SECURITY_HEADERS,
      });
    }

    const ids = Array.isArray(body.ids)
      ? body.ids
          .map((id) => String(id).trim())
          .filter(Boolean)
          .slice(0, 100)
      : [];

    if (ids.length === 0 || !body.action) {
      return new Response(
        JSON.stringify({ error: "No messages or action specified." }),
        {
          status: 400,
          headers: WEBMAIL_SECURITY_HEADERS,
        },
      );
    }

    const placeholders = ids.map((_, idx) => `?${idx + 2}`).join(", ");

    if (body.action === "read" || body.action === "unread") {
      const val = body.action === "read" ? 1 : 0;
      await env.DB.prepare(
        `UPDATE emails SET is_read = ${val} WHERE mailbox = ?1 AND id IN (${placeholders})`,
      )
        .bind(session.email, ...ids)
        .run();
    } else if (body.action === "star" || body.action === "unstar") {
      const val = body.action === "star" ? 1 : 0;
      await env.DB.prepare(
        `UPDATE emails SET is_starred = ${val} WHERE mailbox = ?1 AND id IN (${placeholders})`,
      )
        .bind(session.email, ...ids)
        .run();
    } else if (
      body.action === "move" &&
      body.folder &&
      VALID_TARGET_FOLDERS.has(body.folder)
    ) {
      const targetPlaceholders = ids.map((_, idx) => `?${idx + 3}`).join(", ");
      await env.DB.prepare(
        `UPDATE emails SET folder = ?1 WHERE mailbox = ?2 AND id IN (${targetPlaceholders})`,
      )
        .bind(body.folder, session.email, ...ids)
        .run();
    } else if (body.action === "delete") {
      await env.DB.prepare(
        `DELETE FROM emails WHERE mailbox = ?1 AND folder IN ('trash', 'spam', 'drafts') AND id IN (${placeholders})`,
      )
        .bind(session.email, ...ids)
        .run();
      await env.DB.prepare(
        `UPDATE emails SET folder = 'trash' WHERE mailbox = ?1 AND folder NOT IN ('trash', 'spam', 'drafts') AND id IN (${placeholders})`,
      )
        .bind(session.email, ...ids)
        .run();
    } else {
      return new Response(JSON.stringify({ error: "Invalid bulk action." }), {
        status: 400,
        headers: WEBMAIL_SECURITY_HEADERS,
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request payload." }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
