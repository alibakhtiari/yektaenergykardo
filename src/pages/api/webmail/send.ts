import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  getAuthenticatedSession,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from '../../../lib/webmail-auth';
import { insertEmail } from '../../../lib/webmail-db';

export const prerender = false;

function parseAddressList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item))
    .slice(0, 20);
}

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(JSON.stringify({ error: 'Cross-origin request rejected.' }), {
      status: 403,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  if (!env.EMAIL) {
    return new Response(
      JSON.stringify({
        error: 'Cloudflare send_email binding (EMAIL) is not configured.',
      }),
      { status: 503, headers: WEBMAIL_SECURITY_HEADERS }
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
    const subject = String(body.subject || '').trim().slice(0, 300);
    const text = String(body.text || '').trim().slice(0, 100_000);
    const inReplyTo = String(body.inReplyTo || '').trim().replace(/[\r\n]/g, '').slice(0, 255);

    if (toList.length === 0 || !subject || !text) {
      return new Response(
        JSON.stringify({ error: 'Valid recipient email, subject, and message body are required.' }),
        { status: 400, headers: WEBMAIL_SECURITY_HEADERS }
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
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to send email.';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
