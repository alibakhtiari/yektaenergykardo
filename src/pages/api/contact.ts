import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { insertEmail } from '../../lib/webmail-db';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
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
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const senderEmail = String(body.email || '').trim();
    const topic = String(body.topic || 'Website Consultation Inquiry').trim();
    const details = String(body.details || '').trim();

    if (!name || !phone || !details) {
      return new Response(
        JSON.stringify({ error: 'Name, phone, and project summary are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const targetMailbox = (env.DEFAULT_MAILBOX || 'info@yektaenergykardo.ir').toLowerCase();
    const subject = `[Website Inquiry] ${topic} — ${name}`;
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
    if (env.EMAIL) {
      try {
        await env.EMAIL.send({
          from: { email: targetMailbox, name: 'Yekta Website Form' },
          to: targetMailbox,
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
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ ok: true, persisted, emailed }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid request payload.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
