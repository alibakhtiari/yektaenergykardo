-- Add user settings (backup email, auto-forward, signature) and expand email folders/flags
ALTER TABLE mailboxes ADD COLUMN backup_email TEXT NOT NULL DEFAULT '';
ALTER TABLE mailboxes ADD COLUMN auto_forward INTEGER NOT NULL DEFAULT 0;
ALTER TABLE mailboxes ADD COLUMN signature TEXT NOT NULL DEFAULT '';
ALTER TABLE mailboxes ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';

-- Recreate emails table to support drafts, archive, spam folders + bcc_addr + is_starred
CREATE TABLE emails_new (
  id TEXT PRIMARY KEY,
  mailbox TEXT NOT NULL,
  folder TEXT NOT NULL DEFAULT 'inbox' CHECK (folder IN ('inbox', 'sent', 'drafts', 'archive', 'spam', 'trash')),
  from_addr TEXT NOT NULL,
  from_name TEXT NOT NULL DEFAULT '',
  to_addr TEXT NOT NULL,
  cc_addr TEXT NOT NULL DEFAULT '',
  bcc_addr TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '(No Subject)',
  text_body TEXT NOT NULL DEFAULT '',
  html_body TEXT NOT NULL DEFAULT '',
  message_id TEXT NOT NULL DEFAULT '',
  in_reply_to TEXT NOT NULL DEFAULT '',
  is_read INTEGER NOT NULL DEFAULT 0,
  is_starred INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

INSERT INTO emails_new (
  id, mailbox, folder, from_addr, from_name, to_addr, cc_addr,
  subject, text_body, html_body, message_id, in_reply_to, is_read, created_at
)
SELECT
  id, mailbox, folder, from_addr, from_name, to_addr, cc_addr,
  subject, text_body, html_body, message_id, in_reply_to, is_read, created_at
FROM emails;

DROP TABLE emails;
ALTER TABLE emails_new RENAME TO emails;

CREATE INDEX IF NOT EXISTS idx_emails_mailbox_folder_date
  ON emails (mailbox, folder, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_emails_mailbox_starred
  ON emails (mailbox, is_starred, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_emails_message_id
  ON emails (message_id);
