# Yekta Energy Sabz Kardo (یکتا انرژی سبز کاردو)

Bilingual corporate and technical engineering website for **Yekta Energy Sabz Kardo Co. (LLC)** (`yektaenergykardo.ir`), built with **Astro 7**, **Tailwind CSS v4**, and **Cloudflare Workers**.

## Architecture & Core Features

- **Bilingual Dual-Pillar Engineering Site (Persian RTL Default + English LTR)**:
  - Persian (`fa`, RTL): `/`, `/turbines`, `/power-engineering`, `/projects`, `/about`, `/contact`
  - English (`en`, LTR): `/en`, `/en/turbines`, `/en/power-engineering`, `/en/projects`, `/en/about`, `/en/contact`
- **Dual Core Technical Domains (Strictly Grounded in `1.docx` & Official Statute)**:
  1. **Wind & Hydro Turbines (`/turbines`)**: Full `WT-1K` through `WT-20K` vertical-axis wind turbine specifications (1 kW to 20 kW) with an interactive WAI-ARIA keyboard-accessible model explorer, cleaned specification sheet lightbox, and 30 kW Pelton hydro power showcase.
  2. **Industrial & Power Electrical Engineering (`/power-engineering`)**: Power system studies (generation, transmission, distribution), industrial electrical equipment and protection/control panels, small-scale distributed generation (`DG` / `CHP`), industrial electrical auditing, and smart Building Management Systems (`BMS`).
- **Technical SEO & GEO/AEO Ready**:
  - Unified `trailingSlash: 'never'` canonical URLs, `hreflang` (`fa-IR` / `en-US` / `x-default`), dynamic `/robots.txt`, `/sitemap-index.xml`, `/llms.txt`, `1200x630` Open Graph card, and localized Schema.org `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `ItemList`).
  - Canonical `301` redirect (`http:` and `www.` -> `https://yektaenergykardo.ir`) and global security headers (`HSTS`, `X-Content-Type-Options`, `Permissions-Policy`, `X-Frame-Options`, `Referrer-Policy`) in `src/worker.ts`.
- **Cloudflare Email & Modular Corporate Webmail (`/webmail`)**:
  - Inbound RFC 5322 email parsing via `postal-mime` (`email()` handler in `src/worker.ts`) with recipient allowlist into **Cloudflare D1**.
  - Outbound delivery via **Resend HTTP API** (`RESEND_API_KEY`) or **Cloudflare Email Service** (`EMAIL` binding) with RFC 5322 header sanitization.
  - Hardened authentication: PBKDF2-SHA256 hashes, password-version-bound (`pvh`) signed `HttpOnly` HMAC-SHA256 session cookies (instant cross-device invalidation on password change), `jti` KV logout revocation, quota-safe dual IP/account rate limiting, same-origin CSRF checks, and double-layer CSP tracking-pixel blocking in `<iframe sandbox>`.
  - Contact form (`POST /api/contact`) with `?topic=` and `?model=` query preselection and anti-spoofing sender attribution (`website-form@yektaenergykardo.ir` + smart `Reply-To` extraction in Webmail).

## Project Structure

- `src/i18n/` — Bilingual content dictionary (`content.ts`) and URL/locale helpers (`config.ts`)
- `src/layouts/BaseLayout.astro` — Document shell, `@graph` JSON-LD, Open Graph tags, quick actions, and lightbox
- `src/components/views/` — Route views (`HomeView`, `TurbinesView`, `PowerEngineeringView`, `ProjectsView`, `AboutView`, `ContactView`)
- `src/components/webmail/` & `src/scripts/webmail-*.ts` — Modular `/webmail` UI components and typed client controllers
- `src/lib/` — Web Crypto auth/rate-limiting (`webmail-auth.ts`), D1 storage & HTML sanitizer (`webmail-db.ts`), outbound mail (`webmail-email.ts`)
- `src/worker.ts` — Cloudflare Worker entrypoint (`fetch` + `email`)
- `migrations/` — Cloudflare D1 SQL schema migrations (`0001_webmail.sql`, `0002_webmail_settings.sql`)
- `tests/` — Automated Node native TypeScript unit & security tests (`bun test`)

## Prerequisites

- Bun `>= 1.5` (and Node.js `>= 22.18` for `cloudflare.config.ts` / Astro sync)
- Cloudflare account with `yektaenergykardo.ir` on Cloudflare DNS

## Local Development & Testing

```bash
bun install
bun run db:migrate:local
bun run quality
bun run build
bun run dev
```

To test `/webmail` locally, create `.dev.vars` in the project root (gitignored) with `WEBMAIL_SESSION_SECRET` and `WEBMAIL_USERS`. Generate a PBKDF2 hash with:

```bash
bun scripts/hash-password.mjs "<your-password>"
```

## Deploying to Cloudflare Workers

1. **Apply remote D1 migrations** (first time or after schema updates):
   ```bash
   bun run db:migrate:remote
   ```
2. **Configure Worker secrets** (if not already set):
   ```bash
   bunx wrangler secret put WEBMAIL_SESSION_SECRET
   bunx wrangler secret put WEBMAIL_USERS
   # Optional:
   bunx wrangler secret put RESEND_API_KEY
   bunx wrangler secret put FORWARD_BACKUP_EMAIL
   ```
3. **Build and deploy**:
   ```bash
   bun run deploy
   ```
   Ensure `yektaenergykardo.ir` and `www.yektaenergykardo.ir` are attached to the `yektaenergykardo` Worker in Cloudflare (**Workers & Pages → yektaenergykardo → Settings → Domains & Routes**) and Email Routing sends `info@yektaenergykardo.ir` to the `yektaenergykardo` Worker.
