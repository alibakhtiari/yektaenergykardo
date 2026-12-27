/**
 * Cloudflare D1 storage helpers, mailbox allowlist checks, settings, and HTML sanitization for /webmail.
 */

export type MailFolder =
  "inbox" | "sent" | "drafts" | "archive" | "spam" | "trash";
export type FolderFilter = MailFolder | "starred";

export interface StoredEmail {
  id: string;
  mailbox: string;
  folder: MailFolder;
  from_addr: string;
  from_name: string;
  to_addr: string;
  cc_addr: string;
  bcc_addr: string;
  subject: string;
  text_body: string;
  html_body: string;
  has_external_images?: boolean;
  message_id: string;
  in_reply_to: string;
  is_read: number;
  is_starred: number;
  created_at: string;
}

export interface FolderCounts {
  inbox: number;
  unread: number;
  sent: number;
  drafts: number;
  archive: number;
  spam: number;
  trash: number;
  starred: number;
}

export interface MailboxSettings {
  email: string;
  display_name: string;
  backup_email: string;
  auto_forward: boolean;
  signature: string;
}

const MAX_BODY_CHARS = 512_000;
const MAX_SUBJECT_CHARS = 500;
const DEFAULT_SENDER_NAME = "یکتا انرژی سبز کاردو";

function truncate(value: string, max: number): string {
  return value.length > max ? value.slice(0, max) : value;
}

function escapeLikePattern(query: string): string {
  return query.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

export function sanitizeEmailHtml(rawHtml: string): string {
  if (!rawHtml) return "";
  const cleaned = truncate(rawHtml, MAX_BODY_CHARS)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(
      /<(iframe|object|embed|form|meta|link|base|svg|math|applet)\b[^>]*>[\s\S]*?<\/\1>/gi,
      "",
    )
    .replace(
      /<(iframe|object|embed|form|meta|link|base|svg|math|applet)\b[^>]*\/?>/gi,
      "",
    )
    .replace(/([\s/])on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "$1")
    .replace(/([\s/])srcdoc\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "$1")
    .replace(
      /(href|src|srcset|action|formaction|xlink:href)\s*=\s*(['"])\s*(?:javascript|vbscript|data):[^'"]*\2/gi,
      '$1="#"',
    )
    .replace(
      /(href|src|srcset|action|formaction|xlink:href)\s*=\s*(?!['"])\s*(?:javascript|vbscript|data):[^\s>]*/gi,
      '$1="#"',
    );

  // Ensure links open safely in a new tab outside the sandboxed iframe
  return cleaned.replace(/<a\b([^>]*)>/gi, (_match, attrs: string) => {
    const stripped = attrs
      .replace(/\s+target\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/\s+rel\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<a${stripped} target="_blank" rel="noopener noreferrer">`;
  });
}

export function hasExternalEmailImages(html: string): boolean {
  if (!html) return false;
  return (
    /<img\b[^>]*\b(?:src|srcset)\s*=\s*(['"]?)\s*https?:\/\//i.test(html) ||
    /url\(\s*(['"]?)\s*https?:\/\//i.test(html)
  );
}

export async function isAllowedInboundMailbox(
  env: {
    DB?: D1Database;
    DEFAULT_MAILBOX?: string;
    WEBMAIL_USERS?: string;
  },
  recipientEmail: string,
): Promise<boolean> {
  const normalized = recipientEmail.trim().toLowerCase();
  if (!normalized) return false;

  const defaultMailbox = (env.DEFAULT_MAILBOX || "info@yektaenergykardo.ir")
    .trim()
    .toLowerCase();
  if (normalized === defaultMailbox) return true;

  if (env.WEBMAIL_USERS) {
    try {
      const users = JSON.parse(env.WEBMAIL_USERS) as Record<string, string>;
      if (
        Object.keys(users).some((k) => k.trim().toLowerCase() === normalized)
      ) {
        return true;
      }
    } catch {
      // Ignore invalid JSON
    }
  }

  if (env.DB) {
    try {
      const row = await env.DB.prepare(
        "SELECT email FROM mailboxes WHERE lower(email) = ?1",
      )
        .bind(normalized)
        .first<{ email: string }>();
      if (row?.email) return true;
    } catch {
      // Ignore if table not yet migrated
    }
  }

  return false;
}

export async function getMailboxSettings(
  db: D1Database,
  email: string,
): Promise<MailboxSettings> {
  const normalized = email.toLowerCase();
  try {
    const row = await db
      .prepare(
        "SELECT email, display_name, backup_email, auto_forward, signature FROM mailboxes WHERE lower(email) = ?1",
      )
      .bind(normalized)
      .first<{
        email: string;
        display_name: string;
        backup_email: string;
        auto_forward: number;
        signature: string;
      }>();

    if (row) {
      return {
        email: row.email.toLowerCase(),
        display_name: row.display_name || DEFAULT_SENDER_NAME,
        backup_email: row.backup_email || "",
        auto_forward: Number(row.auto_forward) === 1,
        signature: row.signature || "",
      };
    }
  } catch {
    // Fallback if schema isn't migrated yet
  }

  return {
    email: normalized,
    display_name: DEFAULT_SENDER_NAME,
    backup_email: "",
    auto_forward: false,
    signature: "",
  };
}

export async function updateMailboxSettings(
  db: D1Database,
  email: string,
  settings: {
    displayName: string;
    backupEmail: string;
    autoForward: boolean;
    signature: string;
  },
): Promise<void> {
  const normalized = email.toLowerCase();
  const now = new Date().toISOString();
  await db
    .prepare(
      `UPDATE mailboxes
       SET display_name = ?1,
           backup_email = ?2,
           auto_forward = ?3,
           signature = ?4,
           updated_at = ?5
       WHERE lower(email) = ?6`,
    )
    .bind(
      truncate(
        settings.displayName.replace(/[\r\n\0]/g, " ").trim() ||
          DEFAULT_SENDER_NAME,
        120,
      ),
      truncate(settings.backupEmail.trim().toLowerCase(), 254),
      settings.autoForward ? 1 : 0,
      truncate(settings.signature.trim(), 2000),
      now,
      normalized,
    )
    .run();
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
    bccAddr?: string;
    subject: string;
    textBody?: string;
    htmlBody?: string;
    messageId?: string;
    inReplyTo?: string;
    isRead?: boolean;
    isStarred?: boolean;
  },
): Promise<string> {
  const id = crypto.randomUUID();
  await db
    .prepare(
      `INSERT INTO emails (
        id, mailbox, folder, from_addr, from_name, to_addr, cc_addr, bcc_addr,
        subject, text_body, html_body, message_id, in_reply_to, is_read, is_starred
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)`,
    )
    .bind(
      id,
      truncate(params.mailbox.toLowerCase(), 254),
      params.folder,
      truncate(params.fromAddr, 254),
      truncate(params.fromName ?? "", 200),
      truncate(params.toAddr, 1000),
      truncate(params.ccAddr ?? "", 1000),
      truncate(params.bccAddr ?? "", 1000),
      truncate(params.subject || "(No Subject)", MAX_SUBJECT_CHARS),
      truncate(params.textBody ?? "", MAX_BODY_CHARS),
      truncate(params.htmlBody ?? "", MAX_BODY_CHARS),
      truncate(params.messageId ?? "", 255),
      truncate(params.inReplyTo ?? "", 255),
      params.isRead ? 1 : 0,
      params.isStarred ? 1 : 0,
    )
    .run();
  return id;
}

export async function listEmails(
  db: D1Database,
  mailbox: string,
  folder: FolderFilter,
  query = "",
  unreadOnly = false,
  limit = 60,
): Promise<{ items: StoredEmail[]; counts: FolderCounts }> {
  const normalized = mailbox.toLowerCase();
  const trimmed = query.trim().slice(0, 120);
  const safeLimit = Math.min(Math.max(limit, 1), 100);

  const conditions: string[] = ["mailbox = ?1"];
  const bindings: Array<string | number> = [normalized];

  if (folder === "starred") {
    conditions.push("is_starred = 1 AND folder != 'trash'");
  } else {
    bindings.push(folder);
    conditions.push(`folder = ?${bindings.length}`);
  }

  if (unreadOnly) {
    conditions.push("is_read = 0");
  }

  if (trimmed) {
    bindings.push(`%${escapeLikePattern(trimmed)}%`);
    const p = `?${bindings.length}`;
    conditions.push(
      `(subject LIKE ${p} ESCAPE '\\' OR from_addr LIKE ${p} ESCAPE '\\' OR from_name LIKE ${p} ESCAPE '\\' OR to_addr LIKE ${p} ESCAPE '\\' OR text_body LIKE ${p} ESCAPE '\\')`,
    );
  }

  bindings.push(safeLimit);
  const limitParam = `?${bindings.length}`;

  const itemsQuery = db
    .prepare(
      `SELECT id, mailbox, folder, from_addr, from_name, to_addr, cc_addr, bcc_addr,
              subject, substr(text_body, 1, 220) AS text_body, '' AS html_body,
              message_id, in_reply_to, is_read, is_starred, created_at
       FROM emails
       WHERE ${conditions.join(" AND ")}
       ORDER BY created_at DESC
       LIMIT ${limitParam}`,
    )
    .bind(...bindings);

  const countsQuery = db
    .prepare(
      `SELECT
        SUM(CASE WHEN folder = 'inbox' THEN 1 ELSE 0 END) AS inbox,
        SUM(CASE WHEN folder = 'inbox' AND is_read = 0 THEN 1 ELSE 0 END) AS unread,
        SUM(CASE WHEN folder = 'sent' THEN 1 ELSE 0 END) AS sent,
        SUM(CASE WHEN folder = 'drafts' THEN 1 ELSE 0 END) AS drafts,
        SUM(CASE WHEN folder = 'archive' THEN 1 ELSE 0 END) AS archive,
        SUM(CASE WHEN folder = 'spam' THEN 1 ELSE 0 END) AS spam,
        SUM(CASE WHEN folder = 'trash' THEN 1 ELSE 0 END) AS trash,
        SUM(CASE WHEN is_starred = 1 AND folder != 'trash' THEN 1 ELSE 0 END) AS starred
       FROM emails
       WHERE mailbox = ?1`,
    )
    .bind(normalized);

  const [itemsRes, countsRow] = await Promise.all([
    itemsQuery.all<StoredEmail>(),
    countsQuery.first<{
      inbox: number | null;
      unread: number | null;
      sent: number | null;
      drafts: number | null;
      archive: number | null;
      spam: number | null;
      trash: number | null;
      starred: number | null;
    }>(),
  ]);

  return {
    items: itemsRes.results ?? [],
    counts: {
      inbox: Number(countsRow?.inbox ?? 0),
      unread: Number(countsRow?.unread ?? 0),
      sent: Number(countsRow?.sent ?? 0),
      drafts: Number(countsRow?.drafts ?? 0),
      archive: Number(countsRow?.archive ?? 0),
      spam: Number(countsRow?.spam ?? 0),
      trash: Number(countsRow?.trash ?? 0),
      starred: Number(countsRow?.starred ?? 0),
    },
  };
}

export async function getEmailById(
  db: D1Database,
  mailbox: string,
  id: string,
): Promise<StoredEmail | null> {
  const row = await db
    .prepare("SELECT * FROM emails WHERE id = ?1 AND mailbox = ?2")
    .bind(id, mailbox.toLowerCase())
    .first<StoredEmail>();
  if (!row) return null;
  const sanitized = sanitizeEmailHtml(row.html_body);
  return {
    ...row,
    html_body: sanitized,
    has_external_images: hasExternalEmailImages(sanitized),
  };
}
