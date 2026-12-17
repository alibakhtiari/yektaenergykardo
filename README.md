# Yekta Energy Sabz Kardo

Bilingual corporate and technical engineering website for **Yekta Energy Sabz Kardo** (`yektaenergykardo.ir`), built with Astro 7, Tailwind CSS v4, and Cloudflare Workers.

## Features

- **Bilingual Dual-Pillar Engineering Architecture (Persian Default + English)**:
  - Persian (RTL): `/`, `/turbines`, `/power-engineering`, `/projects`, `/about`, `/contact`
  - English (LTR): `/en`, `/en/turbines`, `/en/power-engineering`, `/en/projects`, `/en/about`, `/en/contact`
- **Dual Core Technical Domains (Grounded in `1.docx` & Official Statute)**:
  1. **Wind & Hydro Turbines**: `WT-1K` through `WT-20K` vertical-axis wind turbine specifications (1 kW to 20 kW) with interactive keyboard-accessible ARIA model explorer, plus 30 kW Pelton hydro turbine systems.
  2. **Industrial & Power Electrical Engineering**: Power system studies (generation, transmission, distribution), industrial electrical equipment and protection/control panels, distributed generation (`DG` / `CHP`), industrial energy auditing, and smart Building Management Systems (`BMS`).
- **Cloudflare Email & Corporate Webmail (`/webmail`)**:
  - Inbound email handled by `email()` in `src/worker.ts` (`postal-mime` parser with mailbox allowlist writing to Cloudflare D1).
  - Outbound email sent via Resend HTTP API or Cloudflare Email Service (`send_email` binding `EMAIL`) with RFC 5322 header sanitization.
  - Authenticated `/webmail` interface with PBKDF2-SHA256 password verification, password-version-bound (`pvh`) signed `HttpOnly` HMAC-SHA256 cookies, server-side logout revocation (`jti`), quota-safe dual-key rate limiting, same-origin CSRF checks, and CSP-shielded `<iframe sandbox>` HTML email rendering (blocking tracking pixels by default).
  - Contact form (`POST /api/contact`) with query-string preselection (`?topic=...&model=...`) stores inquiries safely in D1 and notifies `info@yektaenergykardo.ir`.

## Prerequisites

- Node.js `>= 22.23.4`
- Cloudflare account with `yektaenergykardo.ir` on Cloudflare DNS

## Local Development & Verification

```bash
npm install
npm run db:migrate:local
npm test
npm run build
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
   - **Receive**: In Cloudflare Dashboard (**Email → Email Routing**), enable Email Routing for `yektaenergykardo.ir` and route `info@yektaenergykardo.ir` with action **Send to a Worker** → `yektaenergykardo`.
   - **Send**: Enable **Cloudflare Email Service** (or set `RESEND_API_KEY`) for `yektaenergykardo.ir` and verify SPF, DKIM, and DMARC records.

6. **Verify**:
   - Open `/`, `/power-engineering`, `/turbines` (Persian) and `/en`, `/en/power-engineering`, `/en/turbines` (English).
   - Open `/webmail` and sign in with `info@yektaenergykardo.ir` and your configured password.
