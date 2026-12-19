# DESIGN.md — یکتا انرژی سبز کاردو (Yekta Energy Sabz Kardo)

## Overview

```yaml
overview:
  product: "Yekta Energy Sabz Kardo bilingual corporate & technical engineering site (yektaenergykardo.ir)"
  locales:
    default: "fa-IR (rtl)"
    secondary: "en-US (ltr)"
  pillars:
    - "Wind & Hydro Turbines (/turbines, /en/turbines)"
    - "Industrial & Power Electrical Engineering (/power-engineering, /en/power-engineering)"
  surface_mode: "Persuade + Read"
  character:
    - "precision-engineered"
    - "sunlit alpine-industrial"
    - "grounded institutional"
  liveliness:
    energy: 2
    rhythm: 2
    motion: 1
  signature_motif: "Architectural 1px grid hairlines, vertical-axis turbine fin geometry, generator-to-busbar engineering matrices, and inspectable primary permits."
```

The interface presents an established Iranian renewable-energy and industrial power engineering firm based in Sanandaj, Kurdistan (active since 1395 / 2016). Surrounding chrome remains quiet so real field photography, technical parameter matrices (`WT-1K` through `WT-20K` and industrial power scope matrices), and official Ministry/Science Park permits carry visual authority across two equal pillars: **Turbines** and **Industrial & Power Electrical Engineering**.

## Colors

```yaml
colors:
  canvas: "#F7F9F8"
  surface: "#FFFFFF"
  surface_subtle: "#EDF2EF"
  surface_deep: "#101E19"
  ink: "#101E19"
  ink_muted: "#465952"
  ink_on_dark: "#F4F8F6"
  ink_on_dark_muted: "#B6C7C0"
  accent: "#0F6E43"
  accent_hover: "#0A4F30"
  accent_tint: "#E4F2EB"
  hydro: "#1D5B79"
  hydro_tint: "#E6F1F6"
  border: "#D8E2DD"
  border_strong: "#7D9087"
  focus_ring: "#0F6E43"
```

- All primary text (`{colors.ink}` on `{colors.canvas}` and `{colors.surface}`) exceeds 14:1 contrast.
- Secondary copy (`{colors.ink_muted}` on `{colors.canvas}`) exceeds 6.5:1 contrast (WCAG AA 4.5:1 floor).
- Primary green accent (`{colors.accent}`) achieves 5.9:1 with pure white text and anchors Pillar 1 (Wind/Renewable Generation) and primary CTAs.
- Secondary industrial blue (`{colors.hydro}`) anchors Pillar 2 (Industrial & Power Electrical Engineering and Hydro Systems).

## Typography

```yaml
typography:
  font_sans: "'Vazirmatn Variable', 'Vazirmatn', system-ui, -apple-system, sans-serif"
  font_mono: "ui-monospace, 'SFMono-Regular', Menlo, monospace"
  base_size: "16px"
  min_metadata_size: "12px (0.75rem — no sub-12px arbitrary sizes)"
  line_height_body: "1.8"
  line_height_heading: "1.32"
  scale:
    display: "clamp(2rem, 4vw, 3.25rem)"
    h1: "clamp(1.85rem, 3.2vw, 2.65rem)"
    h2: "clamp(1.45rem, 2.4vw, 2rem)"
    h3: "1.2rem"
    body: "1rem"
    small: "0.875rem"
    caption: "0.75rem"
  rules:
    headings: "text-wrap: balance; font-weight: 700; letter-spacing: 0;"
    body: "text-wrap: pretty; max-inline-size: 72ch;"
    numbers: "font-variant-numeric: tabular-nums;"
```

Persian typography requires generous line-height (`1.75–1.85`), zero negative letter-spacing (Arabic/Persian glyphs join cursively), a strict `12px` metadata floor across public pages and `/webmail`, and `tabular-nums` for engineering parameters, kW/V ratings, registration numbers, and phone numbers (`dir="ltr"` for Latin codes, phone strings, and email addresses).

## Layout

```yaml
layout:
  max_width: "1200px"
  gutter_inline: "clamp(1rem, 3vw, 2rem)"
  section_padding_block: "clamp(3.5rem, 6vw, 5.5rem)"
  header_height: "76px"
  footer_mobile_clearance: "pb-24 on mobile so floating quick-actions never cover footer links"
  direction_policy: "Logical CSS properties only (margin-inline, padding-inline, inset-inline, text-start/end, border-s/e)."
  overflow_policy: "overflow-x: clip on html and body; zero horizontal scroll from 320px to 1440px."
  grid_policy: "CSS Grid with minmax(0, 1fr) tracks; balanced 6+6 dual-pillar grids, 7+5 asymmetric industrial headers, and structured engineering matrices."
```

## Elevation & Shapes

```yaml
elevation:
  flat_card: "0 1px 2px rgba(16, 30, 25, 0.04)"
  raised_card: "0 14px 30px -14px rgba(16, 30, 25, 0.12)"
  modal_dialog: "0 24px 48px -12px rgba(16, 30, 25, 0.32)"
rounded:
  outer_panel: "16px (1rem)"
  card: "12px (0.75rem)"
  control: "10px (0.625rem)"
  inner_media: "8px (0.5rem)"
  badge: "6px (0.375rem)"
```

Hierarchy relies on 1px structural borders (`{colors.border}`), surface alternation (`{colors.canvas}` vs `{colors.surface}` vs `{colors.surface_subtle}`), and concentric nested corner radii (`inner = outer - padding`). Rectangular `6px` badges replace generic SaaS pills.

## Components & Accessibility Contracts

```yaml
components:
  button_primary:
    background: "{colors.accent}"
    hover_background: "{colors.accent_hover}"
    color: "#FFFFFF"
    min_height: "44px–48px"
    radius: "{rounded.control}"
  turbine_explorer:
    pattern: "WAI-ARIA tablist + tab + tabpanel with roving tabindex, RTL/LTR ArrowLeft/ArrowRight + Home/End keyboard support, focusable table row selectors, and dynamic /contact?topic=wind-turbine&model=WT-* CTA routing"
  engineering_matrix:
    header_background: "{colors.surface_subtle}"
    row_hover: "{colors.accent_tint}"
    border: "1px solid {colors.border}"
    usage: "Used for WT-1K..WT-20K comparisons and Industrial & Power Electrical Engineering scope matrices"
  document_lightbox:
    trigger: "Semantic <button> wrapper (data-open-cert / data-open-zoom) for keyboard & screen-reader zoom"
    dialog: "Native <dialog> lightbox with Escape key and full-resolution WebP preview"
  social_preview:
    og_image: "1200x630 horizontal card (src/assets/images/og-cover.jpg) built from verified field photography and official logo"
```

## Do's and Don'ts

- **Do** use only verified facts, measurements, registration numbers, photos, statute clauses, and certificates extracted from `1.docx`.
- **Do** give equal architectural and navigational weight to **Wind/Hydro Turbines** and **Industrial & Power Electrical Engineering**.
- **Do** preserve `lang` and `dir` per locale (`fa`/`rtl`, `en`/`ltr`), logical CSS properties, 44px+ tap targets (`>=16px` mobile form inputs), and keyboard-accessible modals/tabs/menus (`Escape` closes mobile nav and dialogs).
- **Do** wrap phone numbers, emails, and Latin model codes (`WT-1K`..`WT-20K`) with `dir="ltr"`.
- **Don't** invent testimonials, client logos, unverified project counts, or fictional team member names.
- **Don't** expose legacy contact details cropped out of `brochure-turbines-clean.jpg`.
- **Don't** use eyebrow/kicker labels above headings, tracked uppercase labels, sub-12px font sizes, nested cards, emojis as UI icons, `transition: all`, or `left`/`right` physical CSS positioning.
