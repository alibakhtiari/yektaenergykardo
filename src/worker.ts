/**
 * Custom Cloudflare Worker entrypoint combining:
 * 1. Astro 7 SSR + Static Assets (`fetch`) via @astrojs/cloudflare/handler
 * 2. Cloudflare Email Routing receiver (`email`) parsing RFC 5322 messages with postal-mime into D1
 */

import { handle } from '@astrojs/cloudflare/handler';
import PostalMime from 'postal-mime';
import { getMailboxSettings, insertEmail } from './lib/webmail-db';

const MIME_LIMIT_ERRORS = new Set([
  'EMAXNESTINGDEPTH',
  'EMAXHEADERSIZE',
  'EMAXPARTCOUNT',
  'EMAXFORWARDEDADDRESSES',
]);

export default {
  async fetch(request: Request, env: CloudflareEnv, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    return handle(request, env, ctx);
  },

  async email(message: ForwardableEmailMessage, env: CloudflareEnv, _ctx: ExecutionContext): Promise<void> {
    let parsed;
    try {
      parsed = await PostalMime.parse(message.raw);
    } catch (err) {
      const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
      if (MIME_LIMIT_ERRORS.has(code)) {
        message.setReject('Message rejected: MIME structure exceeds safety limits.');
        return;
      }
      throw err;
    }

    const recipient = (message.to || env.DEFAULT_MAILBOX || 'info@yektaenergykardo.ir').toLowerCase();
    const fromAddr = parsed.from?.address || message.from || 'unknown@sender';
    const fromName = parsed.from?.name || '';
    const ccAddr = (parsed.cc ?? [])
      .map((entry) => entry.address)
      .filter(Boolean)
      .join(', ');

    let forwardTarget = env.FORWARD_BACKUP_EMAIL || '';
    if (env.DB) {
      await insertEmail(env.DB, {
        mailbox: recipient,
        folder: 'inbox',
        fromAddr,
        fromName,
        toAddr: recipient,
        ccAddr,
        subject: parsed.subject || message.headers.get('subject') || '(No Subject)',
        textBody: parsed.text || '',
        htmlBody: parsed.html || '',
        messageId: parsed.messageId || message.headers.get('message-id') || '',
        inReplyTo: parsed.inReplyTo || message.headers.get('in-reply-to') || '',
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
        console.error('Failed to forward backup email:', err);
      }
    }
  },
};
