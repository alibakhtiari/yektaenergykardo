# Yekta Energy Sabz Kardo (یکتا انرژی سبز کاردو)

**Live Site:** [https://yektaenergykardo.ir/](https://yektaenergykardo.ir/)  
**Languages:** **English (Default)** | [فارسی (Persian)](#نسخه-فارسی-persian)

Bilingual corporate engineering website and hardened Cloudflare corporate webmail for **Yekta Energy Sabz Kardo Co. (LLC)** — built with **Astro 7**, **Tailwind CSS v4**, **Bun 1.5**, and **Cloudflare Workers (`cf`)**.

## Core Features

- **Bilingual Dual-Pillar Engineering Site (Persian RTL + English LTR)**:
  - Persian (`fa`, RTL): `/`, `/turbines`, `/power-engineering`, `/projects`, `/about`, `/contact`
  - English (`en`, LTR): `/en`, `/en/turbines`, `/en/power-engineering`, `/en/projects`, `/en/about`, `/en/contact`
- **Wind & Hydro Turbines (`/turbines`)**: Full `WT-1K` through `WT-20K` vertical-axis wind turbine specifications (1 kW to 20 kW) with a WAI-ARIA keyboard-accessible model explorer, cleaned specification sheet lightbox, and 30 kW Pelton hydro power showcase.
- **Industrial & Power Electrical Engineering (`/power-engineering`)**: Power system studies (generation, transmission, distribution), industrial electrical equipment and protection/control panels, distributed generation (`DG` / `CHP`), industrial energy auditing, and smart Building Management Systems (`BMS`).
- **Technical SEO & Security Hardening**:
  - Canonical `trailingSlash: 'never'` URLs, `hreflang` (`fa-IR` / `en-US` / `x-default`), dynamic `/robots.txt`, `/sitemap-index.xml`, `/llms.txt`, `1200x630` Open Graph card, and localized Schema.org `@graph`.
  - Canonical `301` redirects (`http:` and `www.` → `https://yektaenergykardo.ir`) and security headers (`HSTS`, `X-Content-Type-Options`, `Permissions-Policy`, `X-Frame-Options`, `Referrer-Policy`) in `src/worker.ts`.
- **Cloudflare Email & Corporate Webmail (`/webmail`)**:
  - Inbound RFC 5322 email parsing via `postal-mime` (`email()` handler in `src/worker.ts`) into **Cloudflare D1** with recipient allowlisting.
  - Outbound delivery via **Resend HTTP API** (`RESEND_API_KEY`) or **Cloudflare Email Service** (`EMAIL` binding) with RFC 5322 header sanitization.
  - PBKDF2-SHA256 password hashing, password-version-bound (`pvh`) signed `HttpOnly` HMAC-SHA256 session cookies, KV `jti` logout revocation, dual IP/account rate limiting, same-origin CSRF guards, and sandboxed `<iframe srcdoc>` tracking-pixel blocking.

## Project Structure

- `src/i18n/` — Bilingual content dictionary (`content.ts`) and URL/locale helpers (`config.ts`)
- `src/layouts/BaseLayout.astro` — Document shell, `@graph` JSON-LD, Open Graph tags, and lightbox
- `src/components/views/` — Route views (`HomeView`, `TurbinesView`, `PowerEngineeringView`, `ProjectsView`, `AboutView`, `ContactView`)
- `src/components/webmail/` & `src/scripts/webmail-*.ts` — Modular `/webmail` UI and typed client controllers
- `src/lib/` — Web Crypto auth/rate-limiting (`webmail-auth.ts`), D1 storage & HTML sanitizer (`webmail-db.ts`), outbound mail (`webmail-email.ts`)
- `src/worker.ts` — Cloudflare Worker entrypoint (`fetch` + `email`)
- `cloudflare.config.ts` — Cloudflare Workers, D1, KV, Email, and custom domain bindings
- `migrations/` — Cloudflare D1 SQL schema migrations (`0001_webmail.sql`, `0002_webmail_settings.sql`)
- `tests/` — Automated Bun unit & security regression tests (`bun test`)

## Local Development & Quality Checks

Prerequisites: **Bun `>= 1.5`** (and **Node.js `>= 22.18`** for `cloudflare.config.ts` / Astro sync).

```bash
bun install
bun run db:migrate:local
bun run quality
bun run dev
```

To test `/webmail` locally, create `.dev.vars` (gitignored) with `WEBMAIL_SESSION_SECRET` and `WEBMAIL_USERS`. Generate a PBKDF2 password hash with:

```bash
bun scripts/hash-password.mjs "<your-password>"
```

## Deploying to Cloudflare Workers (`cf`)

1. **Authenticate `cf` (one-time)**:
   ```bash
   bunx cf auth login
   ```
2. **Apply remote D1 migrations**:
   ```bash
   bun run db:migrate:remote
   ```
3. **Configure Worker secrets** (if not already set):
   ```bash
   bunx cf workers secrets update WEBMAIL_SESSION_SECRET
   bunx cf workers secrets update WEBMAIL_USERS
   # Optional:
   bunx cf workers secrets update RESEND_API_KEY
   bunx cf workers secrets update FORWARD_BACKUP_EMAIL
   ```
4. **Build and deploy**:
   ```bash
   bun run deploy
   ```

<div dir="rtl" id="نسخه-فارسی-persian">

## نسخه فارسی (Persian)

**وب‌سایت رسمی:** [https://yektaenergykardo.ir/](https://yektaenergykardo.ir/)

وب‌سایت مهندسی دوزبانه (فارسی راست‌به‌چپ و انگلیسی چپ‌به‌راست) و سامانه وب‌میل سازمانی امن برای **شرکت یکتا انرژی سبز کاردو (با مسئولیت محدود)**، پیاده‌سازی‌شده با **Astro 7**، **Tailwind CSS v4**، **Bun 1.5** و **Cloudflare Workers (`cf`)**.

### امکانات اصلی

- **معماری دوزبانه دو‌محوره**:
  - مسیرهای فارسی (`fa`): `/`، `/turbines`، `/power-engineering`، `/projects`، `/about`، `/contact`
  - مسیرهای انگلیسی (`en`): `/en`، `/en/turbines`، `/en/power-engineering`، `/en/projects`، `/en/about`، `/en/contact`
- **توربین‌های بادی محور عمودی و آبی پلتون (`/turbines`)**: مشخصات کامل مدل‌های `WT-1K` تا `WT-20K` (۱ تا ۲۰ کیلووات) با کاوشگر تعاملی دسترس‌پذیر، نمایشگر کاتالوگ فنی و پروژه نیروگاه آبی ۳۰ کیلوواتی پلتون.
- **مهندسی برق صنعتی و قدرت (`/power-engineering`)**: مطالعات سیستم‌های قدرت (تولید، انتقال، توزیع)، تابلوهای برق و حفاظت صنعتی، تولید پراکنده (`DG` / `CHP`)، ممیزی انرژی صنعتی و سیستم‌های مدیریت هوشمند ساختمان (`BMS`).
- **وب‌میل سازمانی بر بستر Cloudflare (`/webmail`)**: دریافت ایمیل ورودی با `postal-mime` و ذخیره‌سازی در **Cloudflare D1**، ارسال امن از طریق **Resend** یا **Cloudflare Email**، احراز هویت PBKDF2-SHA256، کوکی نشست امضاشده `HttpOnly`، محدودسازی نرخ درخواست، محافظت CSRF و مسدودسازی پیکسل‌های ردیاب.

### اجرا و استقرار سریع

```bash
bun install
bun run db:migrate:local
bun run quality
bun run deploy
```

</div>
