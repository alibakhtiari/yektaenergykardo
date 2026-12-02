/**
 * Cloudflare D1 storage helpers and HTML sanitization for /webmail.
 */

export type MailFolder = 'inbox' | 'sent' | 'trash';

export interface StoredEmail {
  id: string;
  mailbox: string;
  folder: MailFolder;
  from_addr: string;
  from_name: string;
  to_addr: string;
  cc_addr: string;
  subject: string;
  text_body: string;
  html_body: string;
  message_id: string;
  in_reply_to: string;
  is_read: number;
  created_at: string;
}

export interface FolderCounts {
  inbox: number;
  unread: number;
  sent: number;
  trash: number;
}

const MAX_BODY_CHARS = 512_000;
const MAX_SUBJECT_CHARS = 500;

function truncate(value: string, max: number): string {
  return value.length > max ? value.slice(0, max) : value;
}

function escapeLikePattern(query: string): string {
  return query.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

export function sanitizeEmailHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  return truncate(rawHtml, MAX_BODY_CHARS)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<(iframe|object|embed|form|meta|link|base|svg|math|applet)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(iframe|object|embed|form|meta|link|base|svg|math|applet)\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\ssrcdoc\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*(javascript|vbscript|data):[^'"]*\2/gi, '$1="#"');
}

export async function insertEmail(
  db: D1Database,
  params: {
    mailbox: string;
    folder: MailFolder;
    fromAddr: string;
    fromName?: string;
    toAddr: string;
    ccAddr?: string;
    subject: string;
    textBody?: string;
    htmlBody?: string;
    messageId?: string;
    inReplyTo?: string;
    isRead?: boolean;
  }
): Promise<string> {
  const id = crypto.randomUUID();
  await db
    .prepare(
      `INSERT INTO emails (
        id, mailbox, folder, from_addr, from_name, to_addr, cc_addr,
        subject, text_body, html_body, message_id, in_reply_to, is_read
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)`
    )
    .bind(
      id,
      truncate(params.mailbox.toLowerCase(), 254),
      params.folder,
      truncate(params.fromAddr, 254),
      truncate(params.fromName ?? '', 200),
      truncate(params.toAddr, 1000),
      truncate(params.ccAddr ?? '', 1000),
      truncate(params.subject || '(No Subject)', MAX_SUBJECT_CHARS),
      truncate(params.textBody ?? '', MAX_BODY_CHARS),
      truncate(params.htmlBody ?? '', MAX_BODY_CHARS),
      truncate(params.messageId ?? '', 255),
      truncate(params.inReplyTo ?? '', 255),
      params.isRead ? 1 : 0
    )
    .run();
  return id;
}

export async function listEmails(
  db: D1Database,
  mailbox: string,
  folder: MailFolder,
  query = '',
  limit = 50
): Promise<{ items: StoredEmail[]; counts: FolderCounts }> {
  const normalized = mailbox.toLowerCase();
  const trimmed = query.trim().slice(0, 120);
  const safeLimit = Math.min(Math.max(limit, 1), 100);

  const itemsQuery = trimmed
    ? db
        .prepare(
          `SELECT id, mailbox, folder, from_addr, from_name, to_addr, cc_addr,
                  subject, substr(text_body, 1, 220) AS text_body, '' AS html_body,
                  message_id, in_reply_to, is_read, created_at
           FROM emails
           WHERE mailbox = ?1 AND folder = ?2
             AND (
               subject LIKE ?3 ESCAPE '\\'
               OR from_addr LIKE ?3 ESCAPE '\\'
               OR to_addr LIKE ?3 ESCAPE '\\'
               OR text_body LIKE ?3 ESCAPE '\\'
             )
           ORDER BY created_at DESC
           LIMIT ?4`
        )
        .bind(normalized, folder, `%${escapeLikePattern(trimmed)}%`, safeLimit)
    : db
        .prepare(
          `SELECT id, mailbox, folder, from_addr, from_name, to_addr, cc_addr,
                  subject, substr(text_body, 1, 220) AS text_body, '' AS html_body,
                  message_id, in_reply_to, is_read, created_at
           FROM emails
           WHERE mailbox = ?1 AND folder = ?2
           ORDER BY created_at DESC
           LIMIT ?3`
        )
        .bind(normalized, folder, safeLimit);

  const countsQuery = db
    .prepare(
      `SELECT
        SUM(CASE WHEN folder = 'inbox' THEN 1 ELSE 0 END) AS inbox,
        SUM(CASE WHEN folder = 'inbox' AND is_read = 0 THEN 1 ELSE 0 END) AS unread,
        SUM(CASE WHEN folder = 'sent' THEN 1 ELSE 0 END) AS sent,
        SUM(CASE WHEN folder = 'trash' THEN 1 ELSE 0 END) AS trash
       FROM emails
       WHERE mailbox = ?1`
    )
    .bind(normalized);

  const [itemsRes, countsRow] = await Promise.all([
    itemsQuery.all<StoredEmail>(),
    countsQuery.first<{ inbox: number | null; unread: number | null; sent: number | null; trash: number | null }>(),
  ]);

  return {
    items: itemsRes.results ?? [],
    counts: {
      inbox: Number(countsRow?.inbox ?? 0),
      unread: Number(countsRow?.unread ?? 0),
      sent: Number(countsRow?.sent ?? 0),
      trash: Number(countsRow?.trash ?? 0),
    },
  };
}

export async function getEmailById(
  db: D1Database,
  mailbox: string,
  id: string
): Promise<StoredEmail | null> {
  const row = await db
    .prepare('SELECT * FROM emails WHERE id = ?1 AND mailbox = ?2')
    .bind(id, mailbox.toLowerCase())
    .first<StoredEmail>();
  if (!row) return null;
  return {
    ...row,
    html_body: sanitizeEmailHtml(row.html_body),
  };
}
