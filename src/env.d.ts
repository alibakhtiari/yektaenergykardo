/// <reference types="astro/client" />
/// <reference types="@cloudflare/workers-types" />

declare global {
  interface CloudflareEmailMessageBuilder {
    from: string | { email: string; name: string };
    to?:
      | string
      | { email: string; name: string }
      | Array<string | { email: string; name: string }>;
    cc?:
      | string
      | { email: string; name: string }
      | Array<string | { email: string; name: string }>;
    bcc?:
      | string
      | { email: string; name: string }
      | Array<string | { email: string; name: string }>;
    replyTo?: string | { email: string; name: string };
    subject: string;
    text?: string;
    html?: string;
    headers?: Record<string, string>;
  }

  interface CloudflareSendEmailBinding {
    send(
      message: CloudflareEmailMessageBuilder,
    ): Promise<{ messageId?: string } | void>;
  }

  interface CloudflareEnv {
    ASSETS?: Fetcher;
    SESSION?: KVNamespace;
    DB?: D1Database;
    EMAIL?: CloudflareSendEmailBinding;
    MAIL_DOMAIN?: string;
    DEFAULT_MAILBOX?: string;
    WEBMAIL_SESSION_SECRET?: string;
    WEBMAIL_USERS?: string;
    FORWARD_BACKUP_EMAIL?: string;
    RESEND_API_KEY?: string;
  }

  interface Env extends CloudflareEnv {}
  namespace Cloudflare {
    interface Env extends CloudflareEnv {}
  }
}

declare module "cloudflare:workers" {
  export const env: CloudflareEnv;
}

export {};
