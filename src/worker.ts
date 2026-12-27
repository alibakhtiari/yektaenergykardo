/**
 * Custom Cloudflare Worker entrypoint combining:
 * 1. Canonical HTTPS + non-www redirect & security headers wrapper for Astro 7 (`fetch`)
 * 2. Cloudflare Email Routing receiver (`email`) with mailbox allowlist & postal-mime into D1
 */

import { handle } from "@astrojs/cloudflare/handler";
import PostalMime from "postal-mime";
import {
  getMailboxSettings,
  insertEmail,
  isAllowedInboundMailbox,
} from "./lib/webmail-db";

const MIME_LIMIT_ERRORS = new Set([
  "EMAXNESTINGDEPTH",
  "EMAXHEADERSIZE",
  "EMAXPARTCOUNT",
  "EMAXFORWARDEDADDRESSES",
]);

function withSecurityHeaders(
  response: Response,
  pathname: string,
  isHttps: boolean,
): Response {
  const headers = new Headers(response.headers);
  if (!headers.has("X-Content-Type-Options")) {
    headers.set("X-Content-Type-Options", "nosniff");
  }
  if (!headers.has("Permissions-Policy")) {
    headers.set(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=()",
    );
  }
  if (isHttps && !headers.has("Strict-Transport-Security")) {
    headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains",
    );
  }

  const isWebmailOrApi =
    pathname === "/webmail" ||
    pathname.startsWith("/webmail/") ||
    pathname.startsWith("/api/");
  if (isWebmailOrApi) {
    if (!headers.has("X-Frame-Options")) headers.set("X-Frame-Options", "DENY");
    if (!headers.has("Referrer-Policy"))
      headers.set("Referrer-Policy", "no-referrer");
    if (!headers.has("Cache-Control")) headers.set("Cache-Control", "no-store");
  } else {
    if (!headers.has("X-Frame-Options"))
      headers.set("X-Frame-Options", "SAMEORIGIN");
    if (!headers.has("Referrer-Policy"))
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(
    request: Request,
    env: CloudflareEnv,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);
    const isLocal =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";
    const needsHttps = url.protocol === "http:" && !isLocal;
    const needsApex = url.hostname.startsWith("www.");

    if (needsHttps || needsApex) {
      if (needsHttps) url.protocol = "https:";
      if (needsApex) url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    const response = await handle(request, env, ctx);
    return withSecurityHeaders(
      response,
      url.pathname,
      url.protocol === "https:",
    );
  },

  async email(
    message: ForwardableEmailMessage,
    env: CloudflareEnv,
    _ctx: ExecutionContext,
  ): Promise<void> {
    const recipient = (
      message.to ||
      env.DEFAULT_MAILBOX ||
      "info@yektaenergykardo.ir"
    )
      .trim()
      .toLowerCase();
    const allowed = await isAllowedInboundMailbox(env, recipient);
    if (!allowed) {
      message.setReject("Unknown recipient mailbox on this domain.");
      return;
    }

    let parsed;
    try {
      parsed = await PostalMime.parse(message.raw);
    } catch (err) {
      const code =
        err && typeof err === "object" && "code" in err ? String(err.code) : "";
      if (MIME_LIMIT_ERRORS.has(code)) {
        message.setReject(
          "Message rejected: MIME structure exceeds safety limits.",
        );
        return;
      }
      throw err;
    }

    const fromAddr = parsed.from?.address || message.from || "unknown@sender";
    const fromName = parsed.from?.name || "";
    const ccAddr = (parsed.cc ?? [])
      .map((entry) => entry.address)
      .filter(Boolean)
      .join(", ");

    let forwardTarget = env.FORWARD_BACKUP_EMAIL || "";
    if (env.DB) {
      await insertEmail(env.DB, {
        mailbox: recipient,
        folder: "inbox",
        fromAddr,
        fromName,
        toAddr: recipient,
        ccAddr,
        subject:
          parsed.subject || message.headers.get("subject") || "(No Subject)",
        textBody: parsed.text || "",
        htmlBody: parsed.html || "",
        messageId: parsed.messageId || message.headers.get("message-id") || "",
        inReplyTo: parsed.inReplyTo || message.headers.get("in-reply-to") || "",
        isRead: false,
      });

      const settings = await getMailboxSettings(env.DB, recipient);
      if (settings.auto_forward && settings.backup_email) {
        forwardTarget = settings.backup_email;
      }
    }

    if (forwardTarget) {
      try {
        await message.forward(forwardTarget);
      } catch (err) {
        console.error("Failed to forward backup email:", err);
      }
    }
  },
};
