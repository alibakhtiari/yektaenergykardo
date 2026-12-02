# Yekta Energy Sabz Kardo

Bilingual corporate and technical engineering website for **Yekta Energy Sabz Kardo** (`yektaenergykardo.ir`), built with Astro 7, Tailwind CSS v4, and Cloudflare Workers.

## Features

- **Bilingual (Persian Default + English)**:
  - Persian (RTL): `/`, `/turbines`, `/projects`, `/about`, `/contact`
  - English (LTR): `/en`, `/en/turbines`, `/en/projects`, `/en/about`, `/en/contact`
- **Verified Company Data**: Extracted from `1.docx`, including real wind/hydro project photography, official permits and certificates with interactive lightbox viewer, and full `WT-1K` through `WT-20K` wind turbine specifications.
- **Cloudflare Email & Corporate Webmail (`/webmail`)**:
  - Inbound email handled by `email()` in `src/worker.ts` (`postal-mime` parser writing to Cloudflare D1).
  - Outbound email sent via Cloudflare Email Service (`send_email` binding `EMAIL`).
  - Authenticated `/webmail` interface with PBKDF2-SHA256 password verification, signed `HttpOnly` HMAC-SHA256 cookies, same-origin CSRF checks, and sandboxed `<iframe sandbox="">` HTML email rendering.
  - Contact form (`POST /api/contact`) stores inquiries in D1 and notifies `info@yektaenergykardo.ir`.

## Prerequisites

- Node.js `>= 22.23.4`
- Cloudflare account with `yektaenergykardo.ir` on Cloudflare DNS

## Local Development

```bash
npm install
npm run db:migrate:local
npm run dev
```

To test `/webmail` locally, create a `.dev.vars` file in the project root (ignored by git) with `WEBMAIL_SESSION_SECRET` and `WEBMAIL_USERS`. You can generate a PBKDF2 hash with:

```bash
node scripts/hash-password.mjs "<your-password>"
```

## Deploying to Cloudflare Workers

1. **Log in to Wrangler**:
   ```bash
   npx wrangler login
   ```

2. **Create the D1 database and apply migrations**:
   ```bash
   npx wrangler d1 create yektaenergykardo-mail
   ```
   Copy the returned `database_id` into `wrangler.jsonc` (`d1_databases[0].database_id`), then run:
   ```bash
   npm run db:migrate:remote
   ```

3. **Set Worker secrets**:
   - Create a random 32-byte hex string and store it in `WEBMAIL_SESSION_SECRET`:
     ```bash
     npx wrangler secret put WEBMAIL_SESSION_SECRET
     ```
   - Generate a PBKDF2 hash with `node scripts/hash-password.mjs "<password>"` and store your mailbox map in `WEBMAIL_USERS` (JSON format `{"info@yektaenergykardo.ir":"pbkdf2$100000$..."}`):
     ```bash
     npx wrangler secret put WEBMAIL_USERS
     ```
   - Alternatively, insert mailbox rows directly into the D1 `mailboxes` table.
   - Optionally set `FORWARD_BACKUP_EMAIL` via `npx wrangler secret put FORWARD_BACKUP_EMAIL` to forward a backup copy of incoming mail.

4. **Build and deploy**:
   ```bash
   npm run deploy
   ```
   Attach `yektaenergykardo.ir` and `www.yektaenergykardo.ir` to the `yektaenergykardo` Worker in the Cloudflare Dashboard (**Workers & Pages → yektaenergykardo → Settings → Domains & Routes**).

5. **Configure Cloudflare Email Routing (Receive) and Email Service (Send)**:
   - **Receive**: In Cloudflare Dashboard (**Email → Email Routing**), enable Email Routing for `yektaenergykardo.ir` and route `info@yektaenergykardo.ir` (or catch-all) with action **Send to a Worker** → `yektaenergykardo`.
   - **Send**: Enable **Cloudflare Email Service** for `yektaenergykardo.ir` and verify SPF, DKIM, and DMARC records. The `EMAIL` `send_email` binding in `wrangler.jsonc` handles outbound delivery for `/webmail` and `/contact`.

6. **Verify**:
   - Open `/` (Persian) and `/en` (English) on your domain.
   - Open `/webmail` and sign in with `info@yektaenergykardo.ir` and your configured password.
