/**
 * Outbound email delivery helper with RFC 5322 header sanitization.
 * Uses Resend HTTP API when RESEND_API_KEY is configured,
 * and falls back to Cloudflare's send_email binding (EMAIL) otherwise.
 */

export interface OutboundEmailParams {
  fromEmail: string;
  fromName: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  replyTo?: string;
  subject: string;
  text: string;
  headers?: Record<string, string>;
}

export function sanitizeHeaderValue(value: string): string {
  return String(value ?? "")
    .replace(/[\r\n\0]+/g, " ")
    .trim();
}

export function formatRfc5322FromHeader(
  fromName: string,
  fromEmail: string,
): string {
  const cleanEmail = sanitizeHeaderValue(fromEmail).replace(/[<>"]/g, "");
  const cleanName = sanitizeHeaderValue(fromName);
  if (!cleanName) return cleanEmail;
  const escapedName = cleanName.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `"${escapedName}" <${cleanEmail}>`;
}

export function hasOutboundEmailProvider(env: {
  RESEND_API_KEY?: string;
  EMAIL?: CloudflareSendEmailBinding;
}): boolean {
  return Boolean(env.RESEND_API_KEY || env.EMAIL);
}

export async function sendOutboundEmail(
  env: {
    RESEND_API_KEY?: string;
    EMAIL?: CloudflareSendEmailBinding;
  },
  params: OutboundEmailParams,
): Promise<{ messageId?: string; provider: "resend" | "cloudflare" }> {
  const safeSubject = sanitizeHeaderValue(params.subject);
  const safeFromName = sanitizeHeaderValue(params.fromName);
  const safeFromEmail = sanitizeHeaderValue(params.fromEmail);

  const safeHeaders: Record<string, string> = {};
  if (params.headers) {
    for (const [k, v] of Object.entries(params.headers)) {
      const cleanKey = sanitizeHeaderValue(k).replace(/[^A-Za-z0-9-]/g, "");
      const cleanVal = sanitizeHeaderValue(v);
      if (cleanKey && cleanVal) {
        safeHeaders[cleanKey] = cleanVal;
      }
    }
  }

  if (env.RESEND_API_KEY) {
    const fromHeader = formatRfc5322FromHeader(safeFromName, safeFromEmail);

    const payload: Record<string, unknown> = {
      from: fromHeader,
      to: params.to,
      subject: safeSubject,
      text: params.text,
    };

    if (params.cc && params.cc.length > 0) payload.cc = params.cc;
    if (params.bcc && params.bcc.length > 0) payload.bcc = params.bcc;
    if (params.replyTo) payload.reply_to = sanitizeHeaderValue(params.replyTo);
    if (Object.keys(safeHeaders).length > 0) {
      payload.headers = safeHeaders;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Resend API error (${res.status}): ${errText}`);
    }

    const data = (await res.json()) as { id?: string };
    return { messageId: data.id, provider: "resend" };
  }

  if (env.EMAIL) {
    const result = await env.EMAIL.send({
      from: { email: safeFromEmail, name: safeFromName },
      to: params.to,
      ...(params.cc && params.cc.length > 0 ? { cc: params.cc } : {}),
      ...(params.bcc && params.bcc.length > 0 ? { bcc: params.bcc } : {}),
      ...(params.replyTo
        ? { replyTo: sanitizeHeaderValue(params.replyTo) }
        : {}),
      subject: safeSubject,
      text: params.text,
      ...(Object.keys(safeHeaders).length > 0 ? { headers: safeHeaders } : {}),
    });
    return {
      messageId:
        result && typeof result === "object" && "messageId" in result
          ? result.messageId
          : undefined,
      provider: "cloudflare",
    };
  }

  throw new Error("No outbound email provider configured.");
}
