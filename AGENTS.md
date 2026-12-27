# AGENTS.md

**Yekta Energy Sabz Kardo** (یکتا انرژی سبز کاردو), bilingual Persian-default (`fa`, RTL) and English (`en`, LTR) corporate engineering site, `yektaenergykardo.ir`.

Stack: **Astro 7** + **Tailwind CSS v4** + **Cloudflare Workers** (`src/worker.ts` combining Astro SSR/static assets with inbound `postal-mime` Email Routing into **Cloudflare D1** and **KV** sessions). Tailwind 4 is CSS-first: theme tokens in `@theme` inside `src/styles/global.css`, `@tailwindcss/vite` plugin, `@import "tailwindcss"`, no `tailwind.config.js`, no `@tailwind base/components/utilities`.

## Commands

- `bun run dev` — start local Astro dev server
- `bun run quality` — run formatting, lint, Astro sync + `bun check`, and unit tests
- `bun test` — run unit & security tests (`tests/*.test.ts`)
- `bun run build` — build production client & Cloudflare Worker bundles
- `bun run preview` — build and preview locally
- `bun run deploy` — build and deploy to Cloudflare Workers (`cf deploy`)
- `bun run deploy:dry-run` — validate Cloudflare build without uploading (`cf deploy --dry-run`)

Always run `bun run quality` and `bun run build` and check console output before declaring done.

## Language, Routes, and Direction

- Persian default (`lang="fa"`, `dir="rtl"`): `/`, `/turbines`, `/power-engineering`, `/projects`, `/about`, `/contact`
- English (`lang="en"`, `dir="ltr"`): `/en`, `/en/turbines`, `/en/power-engineering`, `/en/projects`, `/en/about`, `/en/contact`
- Corporate Webmail (`noindex`, authenticated): `/webmail` and `/api/webmail/*`
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-*`, `border-s/e`, `text-start/end`), never physical `left`/`right`.
- Canonical URLs use `trailingSlash: 'never'` (`astro.config.mjs` and `normalizePathname` in `src/i18n/config.ts`).

## Dual-Pillar Domain & Verified Facts (Source of Truth: Official Statute & Permits)

Facts come strictly from the verified records documented below, `src/i18n/content.ts`, and the official scans in `src/assets/images/`. Never invent or embellish facts, stats, testimonials, team bios, or certificates.

- **Legal Name:** شرکت یکتا انرژی سبز کاردو (Yekta Energy Sabz Kardo Co., LLC); domain `yektaenergykardo.ir`; email `info@yektaenergykardo.ir`
- **Identifiers:** Registration no. `10528`; National ID `14006136662`; active continuously for 10 years since `1395 SH` (`2016`)
- **Address:** کردستان، سنندج، شهرک صنعتی ۱، خیابان تعاون، خیابان ۱۴ متری، پلاک ۰، ساختمان یدالله رحمانی، طبقه همکف (کد پستی: `6616875198`)
- **Phones:** Landline `۰۸۷۳۳۶۶۶۷۱۱` (`+98 87 3366 6711`); Mobile `۰۹۳۷۷۰۲۲۸۲` (`+98 937 702 282`)
- **Pillar 1 — Wind & Hydro Turbines (`/turbines`):** Design, engineering, and domestic manufacturing of vertical-axis wind turbines (`WT-1K` through `WT-20K`, 1 kW to 20 kW, 3-phase AC permanent-magnet synchronous generator, `<40 dB`, `1.5 m/s` cut-in, `-40°C` to `+80°C`, 20-year design life; note `WT-5K`..`WT-20K` rated voltage is `110 V / 220 V / 240 V`) and Pelton hydro turbines (including 1 completed 30 kW hydro power project, 3 installed wind turbines, and 10 wind turbines in progress).
- **Pillar 2 — Industrial & Power Electrical Engineering (`/power-engineering`):** Grounded in `1.docx` Item 2 and Article 2 of the registered Articles of Association (`doc-statute.jpg`): power system studies and generation, transmission, and distribution networks; industrial electrical equipment, protection/control panels, and power-plant electrical infrastructure; small-scale distributed generation (`DG`), combined heat and power (`CHP`), and energy recovery; industrial energy auditing, smart Building Management Systems (`BMS`), and wind/hydro farm feasibility and design.
- **Official Credentials (`src/assets/images/`):**
  - Kurdistan Science & Technology Park Technology Unit Permit (`1404212004293`, Contract `01/232/ص`)
  - Ministry of Industry, Mine & Trade Establishment License (`399/28785`, 100 wind turbines/year in Sanandaj)
  - Ministry of Petroleum / Supreme Energy Council Bronze Award in Energy Optimization (`146293`)
  - Registered Articles of Association (`doc-statute.jpg`, Reg. No. `10528`)

<!-- bun-fleet:bun-optimization:start -->

## Bun 1.5 Runtime & Optimization Rules

- **Package Manager & Lockfile**: Use `bun install` and commit text `bun.lock` (never npm/pnpm/yarn or legacy binary `bun.lockb`).
- **Quality Gate**: Run `bun check --no-script`, `bun lint --no-script`, and `bun fmt --no-script --check` (or `bun run quality`) before committing.

### Detected Stack Guardrails

- Astro: run `astro sync` before `bun check --no-script` when content collections change.
- Tailwind CSS v4: use `@tailwindcss/vite` + `@import "tailwindcss";` on Vite apps, avoid mixing Sass with v4, add `@source` for monorepo UI packages, and remove unused `postcss`/`autoprefixer`/`tailwind.config.*`.

### Platform & Deployment Requirements

- Cloudflare `cf` CLI: keep `.cloudflare/` gitignored, set `"type": "module"` in `package.json`, and use `cf dev` / `cf build` / `cf deploy`.

<!-- bun-fleet:bun-optimization:end -->
