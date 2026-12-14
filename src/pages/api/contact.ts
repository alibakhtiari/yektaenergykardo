import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { checkRateLimit, getClientIp, isSameOriginRequest, WEBMAIL_SECURITY_HEADERS } from '../../lib/webmail-auth';
import { insertEmail } from '../../lib/webmail-db';
import { hasOutboundEmailProvider, sendOutboundEmail } from '../../lib/webmail-email';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(JSON.stringify({ error: 'Cross-origin request rejected.' }), {
      status: 403,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const ip = getClientIp(request);
  const allowed = await checkRateLimit(env.SESSION, `rl:contact:${ip}`, 6, 600);
  if (!allowed) {
    return new Response(JSON.stringify({ error: 'Too many requests. Please try again later.' }), {
      status: 429,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      topic?: string;
      details?: string;
      website?: string;
    };

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: WEBMAIL_SECURITY_HEADERS,
      });
    }

    const name = String(body.name || '').trim().slice(0, 120);
    const phone = String(body.phone || '').trim().slice(0, 40);
    const senderEmail = String(body.email || '').trim().slice(0, 160);
    const topic = String(body.topic || 'Website Consultation Inquiry').trim().slice(0, 200);
    const details = String(body.details || '').trim().slice(0, 4000);

    if (!name || !phone || !details) {
      return new Response(
        JSON.stringify({ error: 'Name, phone, and project summary are required.' }),
        { status: 400, headers: WEBMAIL_SECURITY_HEADERS }
      );
    }

    const targetMailbox = (env.DEFAULT_MAILBOX || 'info@yektaenergykardo.ir').toLowerCase();
    const subject = `[Website Inquiry] ${topic} (${name})`;
    const textBody = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      senderEmail ? `Email: ${senderEmail}` : 'Email: (not provided)',
      `Topic: ${topic}`,
      '',
      'Project Details:',
      details,
    ].join('\n');

    let persisted = false;
    if (env.DB) {
      await insertEmail(env.DB, {
        mailbox: targetMailbox,
        folder: 'inbox',
        fromAddr: senderEmail || `website-form@${env.MAIL_DOMAIN || 'yektaenergykardo.ir'}`,
        fromName: name,
        toAddr: targetMailbox,
        subject,
        textBody,
        isRead: false,
      });
      persisted = true;
    }

    let emailed = false;
    if (hasOutboundEmailProvider(env)) {
      try {
        await sendOutboundEmail(env, {
          fromEmail: targetMailbox,
          fromName: 'Yekta Website Form',
          to: [targetMailbox],
          ...(senderEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail) ? { replyTo: senderEmail } : {}),
          subject,
          text: textBody,
        });
        emailed = true;
      } catch {
        // Still succeed if stored in D1 inbox
      }
    }

    if (!persisted && !emailed) {
      return new Response(
        JSON.stringify({ error: 'Mail storage and email delivery bindings are not configured yet.' }),
        { status: 503, headers: WEBMAIL_SECURITY_HEADERS }
      );
    }

    return new Response(JSON.stringify({ ok: true, persisted, emailed }), {
      status: 200,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request payload.' }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
