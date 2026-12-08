# Auroville Centre — Design System (`DESIGN.md`)

## 1. Colour Palette
- **Ivory (`--color-ivory`)**: `#F7F2E9` — Primary content background.
- **Sand (`--color-sand`)**: `#E5D6C3` — Warm architectural surface & secondary accent.
- **Olive (`--color-olive`)**: `#656B3B` — Natural botanical accent.
- **Terracotta (`--color-terracotta`)**: `#B5643E` — Earthy architectural accent (used sparingly).
- **Deep Green (`--color-deep-green`)**: `#1E2A1F` — Darker sections (*Higher, Deeper, Wider*) and Footer.
- **Hero White (`--color-hero-white`)**: `#FAF8F2` — Alabaster white for oversized hero display & light-on-photo header.

## 2. Typography
- **Primary Display & Headings**: **Satoshi** (self-hosted Fontshare WOFF2, weights 300, 400, 500, 700) — Tightly spaced architectural sans-serif (`-0.03em` to `-0.04em` on display, `0.88–1.05` line height).
- **Supporting Body, Navigation & Controls**: **Inter** (Google Fonts variable WOFF2) — Clean, legible reading copy (`1.55–1.65` line height, `max-width: 65ch`).
- **Fluid Scale**: Continuous CSS `clamp()` tokens scaling from `320px` small mobile up to `1920px+` large desktop.

## 3. Component Language
- **Organic Architectural Image Masks**: Custom SVG / CSS border-radius & clip-path silhouettes (quarter-arch in About, six distinct curved silhouettes in Areas of Work, organic aerial pebble mask in Explore Auroville).
- **Circular Arrow Controls**: `44×44px` minimum touch-target circular outline controls with `1px` border and animated directional arrow.
- **Thin Dividers**: `1px` structural hairline rules separating header, sections, and editorial blocks.
- **Restrained Translucent Surfaces**: Warm botanical translucent panel (`#1E2A1F/62` + `backdrop-blur-md`) for hero introduction.
