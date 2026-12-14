/**
 * Outbound email delivery helper.
 * Uses Resend HTTP API when RESEND_API_KEY is configured (allows sending to any recipient on Workers Free),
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
  params: OutboundEmailParams
): Promise<{ messageId?: string; provider: 'resend' | 'cloudflare' }> {
  if (env.RESEND_API_KEY) {
    const fromHeader = params.fromName
      ? `${params.fromName} <${params.fromEmail}>`
      : params.fromEmail;

    const payload: Record<string, unknown> = {
      from: fromHeader,
      to: params.to,
      subject: params.subject,
      text: params.text,
    };

    if (params.cc && params.cc.length > 0) payload.cc = params.cc;
    if (params.bcc && params.bcc.length > 0) payload.bcc = params.bcc;
    if (params.replyTo) payload.reply_to = params.replyTo;
    if (params.headers && Object.keys(params.headers).length > 0) {
      payload.headers = params.headers;
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Resend API error (${res.status}): ${errText}`);
    }

    const data = (await res.json()) as { id?: string };
    return { messageId: data.id, provider: 'resend' };
  }

  if (env.EMAIL) {
    const result = await env.EMAIL.send({
      from: { email: params.fromEmail, name: params.fromName },
      to: params.to,
      ...(params.cc && params.cc.length > 0 ? { cc: params.cc } : {}),
      ...(params.bcc && params.bcc.length > 0 ? { bcc: params.bcc } : {}),
      ...(params.replyTo ? { replyTo: params.replyTo } : {}),
      subject: params.subject,
      text: params.text,
      ...(params.headers && Object.keys(params.headers).length > 0 ? { headers: params.headers } : {}),
    });
    return {
      messageId: result && typeof result === 'object' && 'messageId' in result ? result.messageId : undefined,
      provider: 'cloudflare',
    };
  }

  throw new Error('No outbound email provider configured.');
}
