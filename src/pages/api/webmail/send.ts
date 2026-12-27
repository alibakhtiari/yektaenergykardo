import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  getAuthenticatedSession,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from "../../../lib/webmail-auth";
import { getMailboxSettings, insertEmail } from "../../../lib/webmail-db";
import {
  hasOutboundEmailProvider,
  sendOutboundEmail,
} from "../../../lib/webmail-email";

export const prerender = false;

function parseAddressList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(
      (item) => item.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item),
    )
    .slice(0, 20);
}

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

  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  try {
    const body = (await request.json()) as {
      to?: string;
      cc?: string;
      bcc?: string;
      subject?: string;
      text?: string;
      inReplyTo?: string;
      saveDraft?: boolean;
      draftId?: string;
    };

    const toRaw = String(body.to || "")
      .trim()
      .slice(0, 1000);
    const ccRaw = String(body.cc || "")
      .trim()
      .slice(0, 1000);
    const bccRaw = String(body.bcc || "")
      .trim()
      .slice(0, 1000);
    const subject = String(body.subject || "")
      .trim()
      .slice(0, 300);
    const text = String(body.text || "")
      .trim()
      .slice(0, 100_000);
    const inReplyTo = String(body.inReplyTo || "")
      .trim()
      .replace(/[\r\n]/g, "")
      .slice(0, 255);
    const draftId = String(body.draftId || "")
      .trim()
      .slice(0, 100);

    const settings = env.DB
      ? await getMailboxSettings(env.DB, session.email)
      : {
          email: session.email,
          display_name: "یکتا انرژی سبز کاردو",
          backup_email: "",
          auto_forward: false,
          signature: "",
        };
    const senderName = settings.display_name || "یکتا انرژی سبز کاردو";

    if (body.saveDraft) {
      if (!env.DB) {
        return new Response(
          JSON.stringify({ error: "Storage is not configured." }),
          {
            status: 503,
            headers: WEBMAIL_SECURITY_HEADERS,
          },
        );
      }

      if (draftId) {
        await env.DB.prepare(
          `UPDATE emails
           SET to_addr = ?1, cc_addr = ?2, bcc_addr = ?3, subject = ?4, text_body = ?5, in_reply_to = ?6
           WHERE id = ?7 AND mailbox = ?8 AND folder = 'drafts'`,
        )
          .bind(
            toRaw,
            ccRaw,
            bccRaw,
            subject || "(Draft)",
            text,
            inReplyTo,
            draftId,
            session.email,
          )
          .run();
        return new Response(JSON.stringify({ ok: true, draftId }), {
          status: 200,
          headers: WEBMAIL_SECURITY_HEADERS,
        });
      }

      const newDraftId = await insertEmail(env.DB, {
        mailbox: session.email,
        folder: "drafts",
        fromAddr: session.email,
        fromName: senderName,
        toAddr: toRaw,
        ccAddr: ccRaw,
        bccAddr: bccRaw,
        subject: subject || "(Draft)",
        textBody: text,
        inReplyTo,
        isRead: true,
      });

      return new Response(JSON.stringify({ ok: true, draftId: newDraftId }), {
        status: 200,
        headers: WEBMAIL_SECURITY_HEADERS,
      });
    }

    if (!hasOutboundEmailProvider(env)) {
      return new Response(
        JSON.stringify({ error: "Outbound email service is not configured." }),
        {
          status: 503,
          headers: WEBMAIL_SECURITY_HEADERS,
        },
      );
    }

    const toList = parseAddressList(toRaw);
    const ccList = parseAddressList(ccRaw);
    const bccList = parseAddressList(bccRaw);

    if (toList.length === 0 || !subject || !text) {
      return new Response(
        JSON.stringify({
          error:
            "Valid recipient email, subject, and message body are required.",
        }),
        { status: 400, headers: WEBMAIL_SECURITY_HEADERS },
      );
    }

    const headers: Record<string, string> = {};
    if (inReplyTo) {
      headers["In-Reply-To"] = inReplyTo;
      headers["References"] = inReplyTo;
    }

    const sendResult = await sendOutboundEmail(env, {
      fromEmail: session.email,
      fromName: senderName,
      to: toList,
      cc: ccList,
      bcc: bccList,
      replyTo: session.email,
      subject,
      text,
      headers,
    });

    const sentMessageId = sendResult.messageId
      ? String(sendResult.messageId)
      : `<${crypto.randomUUID()}@${env.MAIL_DOMAIN || "yektaenergykardo.ir"}>`;

    if (env.DB) {
      if (draftId) {
        await env.DB.prepare(
          "DELETE FROM emails WHERE id = ?1 AND mailbox = ?2 AND folder = 'drafts'",
        )
          .bind(draftId, session.email)
          .run();
      }
      await insertEmail(env.DB, {
        mailbox: session.email,
        folder: "sent",
        fromAddr: session.email,
        fromName: senderName,
        toAddr: toList.join(", "),
        ccAddr: ccList.join(", "),
        bccAddr: bccList.join(", "),
        subject,
        textBody: text,
        messageId: sentMessageId,
        inReplyTo,
        isRead: true,
      });
    }

    return new Response(
      JSON.stringify({ ok: true, messageId: sentMessageId }),
      {
        status: 200,
        headers: WEBMAIL_SECURITY_HEADERS,
      },
    );
  } catch (err) {
    console.error("Failed to send email:", err);
    return new Response(JSON.stringify({ error: "Failed to send email." }), {
      status: 500,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
