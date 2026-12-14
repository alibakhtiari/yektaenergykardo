# AGENTS.md

**Yekta Energy Sabz Kardo** (یکتا انرژی سبز کاردو), Persian-language site, https://yektaenergykardo.ir

Stack: **Astro 7** + **Tailwind 4**. Tailwind 4 is CSS-first: theme tokens in `@theme` inside a CSS file, `@tailwindcss/vite` plugin, `@import "tailwindcss"`, no `tailwind.config.js`, no `@tailwind base/components/utilities`.

## Commands

`npm run dev`, `npm run build`, `npm run preview` (standard Astro scripts; check `package.json` for actual names). Build and check console output before declaring done.

## Language and direction

- `lang="fa"`, `dir="rtl"`. UI copy in Persian. Use logical CSS properties (`margin-inline`, `padding-inline-start`, `inset-inline-*`), not `left`/`right`.

## Facts (source of truth: `1.docx`)

Facts come from `1.docx` in repo root. Never invent or embellish facts, stats, testimonials, or certificates. If a fact isn't in `1.docx`, ask.

- Name: یکتا انرژی سبز کاردو (Yekta Energy Sabz Kardo); domain `yektaenergykardo.ir`; email `info@yektaenergykardo.ir`
- Registration no. 10528; national ID 14006136662
- Address: سنندج-دوشان –خیابان مشاهیر کرد –جنب مدرسه ابتدایی
- Phone ۰۸۷۳۳۶۶۶۷۱۰ (08733666710); mobile 09177612985
- 10 years active, since 1395 (2016 solar Hijri)
- Services: energy-use optimization consulting; wind and hydro farm consulting and design; wind/hydro turbine design, engineering, production; electrical and power engineering (generation, transmission, distribution, industrial equipment, power plants)
- Source-stated stats: 1 water project at 30 kW; 3 wind turbines; 10 wind turbines in progress
- Company intro materials in source: statute, org structure, certificates, mission and vision
- Logos and certificates live in `1.docx` `word/media/*`; extract from there, don't fabricate assets
