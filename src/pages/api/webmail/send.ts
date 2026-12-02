import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getAuthenticatedSession } from '../../../lib/webmail-auth';
import { insertEmail } from '../../../lib/webmail-db';

export const prerender = false;

function parseAddressList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item));
}

export const POST: APIRoute = async ({ request }) => {
  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!env.EMAIL) {
    return new Response(
      JSON.stringify({
        error: 'Cloudflare send_email binding (EMAIL) is not configured.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = (await request.json()) as {
      to?: string;
      cc?: string;
      subject?: string;
      text?: string;
      inReplyTo?: string;
    };

    const toList = parseAddressList(body.to);
    const ccList = parseAddressList(body.cc);
    const subject = String(body.subject || '').trim();
    const text = String(body.text || '').trim();
    const inReplyTo = String(body.inReplyTo || '').trim();

    if (toList.length === 0 || !subject || !text) {
      return new Response(
        JSON.stringify({ error: 'Valid recipient email, subject, and message body are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const headers: Record<string, string> = {};
    if (inReplyTo) {
      headers['In-Reply-To'] = inReplyTo;
      headers['References'] = inReplyTo;
    }

    const sendResult = await env.EMAIL.send({
      from: { email: session.email, name: 'Yekta Energy Sabz Kardo' },
      to: toList,
      ...(ccList.length > 0 ? { cc: ccList } : {}),
      replyTo: session.email,
      subject,
      text,
      ...(Object.keys(headers).length > 0 ? { headers } : {}),
    });

    const sentMessageId =
      sendResult && typeof sendResult === 'object' && 'messageId' in sendResult && sendResult.messageId
        ? String(sendResult.messageId)
        : `<${crypto.randomUUID()}@${env.MAIL_DOMAIN || 'yektaenergykardo.ir'}>`;

    if (env.DB) {
      await insertEmail(env.DB, {
        mailbox: session.email,
        folder: 'sent',
        fromAddr: session.email,
        fromName: 'Yekta Energy Sabz Kardo',
        toAddr: toList.join(', '),
        ccAddr: ccList.join(', '),
        subject,
        textBody: text,
        messageId: sentMessageId,
        inReplyTo,
        isRead: true,
      });
    }

    return new Response(JSON.stringify({ ok: true, messageId: sentMessageId }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to send email.';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
