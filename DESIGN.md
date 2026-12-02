# DESIGN.md — یکتا انرژی سبز کاردو (Yekta Energy Sabz Kardo)

## Overview

```yaml
overview:
  product: "Yekta Energy Sabz Kardo corporate & technical engineering site (yektaenergykardo.ir)"
  locale: "fa-IR"
  direction: "rtl"
  surface_mode: "Persuade + Read"
  character:
    - "precision-engineered"
    - "sunlit alpine-industrial"
    - "grounded institutional"
  liveliness:
    energy: 2
    rhythm: 2
    motion: 1
  signature_motif: "Architectural 1px grid hairlines, vertical-axis turbine fin geometry, and inspectable primary engineering documentation."
```

The interface presents an established Iranian renewable-energy and industrial power engineering firm based in Sanandaj, Kurdistan (active since 1395 / 2016). Surrounding chrome remains quiet so real turbine photography, technical parameter matrices (`WT-1K` through `WT-20K`), and official Ministry/Science Park permits carry visual authority.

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
  border_strong: "#B9C9C1"
  focus_ring: "#0F6E43"
```

- All primary text (`{colors.ink}` on `{colors.canvas}` and `{colors.surface}`) exceeds 14:1 contrast.
- Secondary copy (`{colors.ink_muted}` on `{colors.canvas}`) exceeds 6.5:1 contrast (WCAG AA 4.5:1 floor).
- Primary accent (`{colors.accent}`) achieves 5.9:1 with pure white text and echoes the green turbine mark in the official logo.

## Typography

```yaml
typography:
  font_sans: "'Vazirmatn Variable', 'Vazirmatn', system-ui, -apple-system, sans-serif"
  font_mono: "ui-monospace, 'SFMono-Regular', Menlo, monospace"
  base_size: "16px"
  line_height_body: "1.8"
  line_height_heading: "1.3"
  scale:
    display: "clamp(2rem, 4vw, 3.25rem)"
    h1: "clamp(1.85rem, 3.2vw, 2.75rem)"
    h2: "clamp(1.45rem, 2.4vw, 2rem)"
    h3: "1.2rem"
    body: "1rem"
    small: "0.875rem"
    caption: "0.8125rem"
  rules:
    headings: "text-wrap: balance; font-weight: 700; letter-spacing: 0;"
    body: "text-wrap: pretty; max-inline-size: 72ch;"
    numbers: "font-variant-numeric: tabular-nums;"
```

Persian typography requires generous line-height (`1.75–1.85`), zero negative letter-spacing (Arabic/Persian glyphs join cursively), and `tabular-nums` for engineering parameters, kW ratings, registration numbers, and phone numbers (`dir="ltr"` for Latin codes, phone strings, and email addresses).

## Layout

```yaml
layout:
  max_width: "1200px"
  gutter_inline: "clamp(1rem, 3vw, 2rem)"
  section_padding_block: "clamp(3.5rem, 6vw, 5.5rem)"
  header_height: "76px"
  direction_policy: "Logical CSS properties only (margin-inline, padding-inline, inset-inline, text-start/end, border-s/e)."
  overflow_policy: "overflow-x: clip on html and body; zero horizontal scroll from 320px to 1440px."
  grid_policy: "CSS Grid with minmax(0, 1fr) tracks; break uniform 3-card strips with 2+1 asymmetric industrial layouts."
```

## Elevation & Depth

```yaml
elevation:
  flat_card: "0 1px 2px rgba(16, 30, 25, 0.04)"
  raised_card: "0 8px 24px -8px rgba(16, 30, 25, 0.09)"
  modal_dialog: "0 24px 48px -12px rgba(16, 30, 25, 0.28)"
```

Hierarchy relies primarily on 1px structural borders (`{colors.border}`), subtle surface alternation (`{colors.canvas}` vs `{colors.surface}` vs `{colors.surface_subtle}`), and crisp photography framing rather than heavy drop shadows.

## Shapes

```yaml
rounded:
  outer_panel: "16px"
  card: "12px"
  inner_media: "8px"
  control: "10px"
  badge: "6px"
```

Nested corner radii follow `inner = outer - padding` (minimum 4px). Rectangular badge chips (`6px`) replace generic SaaS pills.

## Components

```yaml
components:
  button_primary:
    background: "{colors.accent}"
    hover_background: "{colors.accent_hover}"
    color: "#FFFFFF"
    min_height: "46px"
    padding_inline: "1.35rem"
    radius: "{rounded.control}"
  button_secondary:
    background: "{colors.surface}"
    border: "1px solid {colors.border_strong}"
    color: "{colors.ink}"
    min_height: "46px"
    padding_inline: "1.35rem"
    radius: "{rounded.control}"
  spec_table:
    header_background: "{colors.surface_subtle}"
    row_hover: "{colors.accent_tint}"
    border: "1px solid {colors.border}"
    numeric_alignment: "tabular-nums"
  certificate_frame:
    background: "{colors.surface}"
    border: "1px solid {colors.border}"
    radius: "{rounded.card}"
    action: "Native <dialog> lightbox with Escape key and full-resolution preview"
```

## Do's and Don'ts

- **Do** use only verified facts, measurements, registration numbers, photos, and certificates extracted from `1.docx`.
- **Do** preserve `lang="fa" dir="rtl"`, logical CSS properties, 44px+ tap targets, and keyboard-accessible modals/tables.
- **Do** wrap phone numbers, emails, and Latin model codes (`WT-1K`..`WT-20K`) with `dir="ltr"` so bidirectional text renders cleanly.
- **Don't** invent testimonials, client logos, unverified project counts, or fictional team member names.
- **Don't** use eyebrow/kicker labels above headings, tracked uppercase labels, nested cards, emojis as UI icons, `transition: all`, or `left`/`right` physical CSS positioning.
