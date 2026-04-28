# 烛龙智元 · DragonAI Design System

A design system for **烛龙智元 (DragonAI)** — a vertical-industry AI / Agent company. The brand fuses **Eastern force** with **modern technology aesthetics**: a deep Chinese red anchored in vast warm-white space, with a single flame-orange accent that signals motion and intelligence.

> 锋利 / 克制 / 有力量感
> Sharp · Restrained · Powerful

---

## Index

| File / Folder | Purpose |
|---|---|
| `README.md` | This file. Foundations, content, visual rules. |
| `SKILL.md` | Skill manifest — usable as a Claude Code skill. |
| `colors_and_type.css` | All design tokens (color, type, spacing, motion, radii). |
| `assets/` | Logos, marks, brand imagery. |
| `preview/` | Design system tab cards (color, type, components, etc.). |
| `slides/` | 16:9 slide templates for business presentations. |
| `ui_kits/console/` | UI kit for the Agent Console (interactive). |
| `preview/` cards | All design tokens rendered as review cards. |

---

## Source Files

The brand was bootstrapped from a single asset provided by the user:

- `uploads/微信图片_20260323080619_24718_1920.png` — the master logo: a low-poly red dragon head exhaling a flame that forms an "AI" wordmark. Copied to `assets/logo-dragonai-full.png`.

No codebase, Figma file, or existing deck was provided. Visual conventions below are derived from (1) the logo's geometry and palette, and (2) the user's written brand brief.

---

## Content Fundamentals

### Voice
- **Restrained, professional, confident.** This is a brand that talks to investors, enterprise buyers, and engineering leaders. No exclamation marks. No hype. No emoji.
- **Bilingual-first.** Chinese is primary; English is treated with equal care, not as an afterthought. Pair short Chinese phrases with longer English explanations or vice-versa, never machine-translate one from the other.
- **Direct over decorative.** Prefer a four-character Chinese phrase to a flowery sentence. Prefer a noun to an adjective.

### Person & address
- Use **"我们"** (we) for the company — collective, not personal.
- Use **"您"** (formal you) in customer-facing copy, **"你"** only in casual product UI.
- Avoid first-person singular entirely; the brand does not speak as an individual.

### Casing & punctuation
- English headlines: Title Case for marketing, **sentence case** for UI.
- Chinese: full-width punctuation in body copy (`，。：`), half-width in code/data.
- No trailing periods on standalone headlines or button labels.

### Tone examples
| Context | Good | Avoid |
|---|---|---|
| Hero headline | 让 AI 走进每一个垂直行业 | 🚀 用 AI 革命你的业务！ |
| Product blurb | 为制造、能源、金融三大行业打造的 Agent 平台 | 一个超棒的 AI 工具,改变一切 |
| Button | 申请试用 / Request access | 立即开抢 |
| Empty state | 暂无数据 | 啥都没有呢~ |
| Error | 连接失败,请稍后重试 | 哎呀!出错啦! |

### Vibe checklist
- ✅ Quiet whitespace, then one decisive red mark
- ✅ Specific industry verbs (refining, scheduling, underwriting)
- ❌ Generic AI clichés ("revolutionize", "unleash", "supercharge")
- ❌ Emoji in any product or marketing surface
- ❌ Exclamation marks outside of error toasts

---

## Visual Foundations

### Color
- **70% warm white** (`#FAF7F2`) — the dominant surface. Pages and slides breathe on it.
- **20% deep red** (`#A8201A`) — used decisively on titles, key terms, the accent bar, one logo per layout. Never on large fills.
- **5% flame orange** (`#E94E1B → #F39200`) — reserved for motion: arrows, hovers, active states, CTA underlines, dynamic chart series.
- **5% ink** (`#2B2B2B`) — body text only.
- The combined red+orange surface area must not exceed **25%** of any composition.

### Typography
- Display & H1 set in **Noto Serif SC** (= Source Han Serif), heavy weight, tight tracking. Carries the "Eastern force" tone.
- H2–H4, lead paragraphs, and UI set in **Noto Sans SC** (= Source Han Sans).
- English uses **Inter** (titles & body). The pairing is intentional: serif for Chinese gravity, sans for technical clarity.
- Strong contrast between display (88px) and body (16px). No middle-ground sizes that muddy hierarchy.

### Spacing
- 8pt base grid with 4pt half-steps. Generous: section padding rarely smaller than 64px.
- The brand reads as confident *because* it leaves space empty. Do not fill.

### Backgrounds
- Solid warm white is the default. No gradients on backgrounds.
- Optional: a single low-poly facet decoration in the corner (10–15% opacity red), or a thin red diagonal slash. **Never** repeating patterns, never traditional Chinese motifs (clouds, dragons-as-decoration, gold leaf), never photographic backgrounds.
- Full-bleed imagery is rare; when used, it is high-contrast architectural / industrial photography, slightly warm-graded.

### Motion
- **Sharp ease** (`cubic-bezier(0.2, 0.0, 0.0, 1.0)`) — fast in, decisive stop. No bouncing, no spring overshoots.
- Durations: 120ms (micro), 200ms (default), 360ms (page transitions).
- Cross-fades and crisp slides only. Avoid scale-pop, parallax, and confetti.

### Hover & press states
- Hover on primary: shift fill from `--da-red-600` to `--da-red-800` (darker, not lighter).
- Hover on neutral surface: 4% red tint background, no shadow change.
- Press: 1px translate-y-down, no scale change.
- Focus: 2px outline in `--da-orange-600` offset by 2px. Visible, never removed.

### Borders
- 1px hairlines in `--da-line` (`#E4DED3`) for structure.
- 1px solid ink for emphasis (data tables, key cards).
- 2px red top-border as a deliberate "this matters" mark — used at most once per screen.

### Shadows
- Very restrained. Cards usually rely on hairlines, not shadows.
- When elevation is needed: `--da-shadow-2` (soft, warm). Never colored shadows except on the primary CTA at rest (red glow at 18% opacity).

### Transparency & blur
- Avoid frosted-glass / backdrop-blur unless modeling a real overlay (modal scrim only).
- Modal scrim: `rgba(43,43,43,0.42)`, no blur.

### Corner radii
- Default: **2–4px**. The brand prefers right angles.
- Pill (999px) only for status chips and avatar wrappers.
- **Never** large rounded "soft" cards (12px+). They read as consumer/playful, off-brand.

### Tech layer (added Q2.2026)
A second skin for hero / data / runtime surfaces — brings the *modern tech* half of the brief, **on light surfaces only**:
- **Light grid backplate** (24–32px, ~5% ink) + a soft red radial wash from top-right (~10% red).
- **Monospace eyebrows** (`.da-tech-tag`) with a leading red diamond, e.g. `◆ SYS / 02 · RUNTIME`.
- **Corner brackets** in red frame data and key UI.
- **Telemetry rules** — a 1px line with hard red ticks at deliberate stops (00 · 25 · 50 · 75).
- **Live signal dot** (red, light bg) for "现场 / on-site" status — pulse, no spinner.
- **Mono data values** in red (`#A8201A`), units and labels in ink-3.
- **No dark surfaces.** The brand stays on paper. Tech is conveyed through grid, ticks, monospace, and brackets — not by inverting to black.

### Cards
- White or `--da-bg-2` fill, 1px hairline, 4px radius, no shadow at rest.
- One angled facet corner (24px triangle in red) is permitted as a card mark, used once per layout.
- Padding: 24–32px.

### Iconography motif
- See `ICONOGRAPHY` section below.
- Linear, 1.5px stroke, sharp corners. The dragon's facet logic carries through to icon construction.

### Layout rules
- 12-column grid, 1280px max content width, 48px gutters.
- One "anchor" of red per screen — usually the H1 accent bar or a single CTA. Resist adding more.
- Headlines have a 36×3px red bar above them as a recurring mark.

---

## Iconography

DragonAI does not have a custom icon font. The system uses **Lucide** (CDN) as the primary icon set because:

1. Stroke-based, 1.5–2px weight — matches the logo's clean geometry.
2. Sharp corners on most glyphs — echoes the low-poly facets.
3. Open-source MIT, broad coverage for enterprise use cases.

**Loading:**
```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="zap" style="color: var(--da-red-600); width: 20px; height: 20px;"></i>
<script>lucide.createIcons();</script>
```

**Usage rules**
- Default size: 20px in UI, 24px in marketing, 16px inline with text.
- Default stroke: 1.75px. Color inherits `currentColor`.
- Active / hovered icons may shift to `--da-orange-600`.
- **Never** use emoji as icons — not in headlines, not in lists, not in slides.
- Unicode glyphs (★, ✓, →) are acceptable for arrows and check marks; no decorative dingbats.
- For "AI / agent" connotation, prefer: `zap`, `bot`, `cpu`, `brain-circuit`, `sparkles` (used sparingly).
- For industry verticals, prefer: `factory`, `flame`, `landmark`, `truck`, `microscope`.

If a needed glyph is missing from Lucide, substitute the closest match and document it in the calling file. Never hand-draw an SVG icon for production use.

### Brand-mark vs icon
- The dragon logo is **never** treated as a UI icon. Minimum size 64px, always with breathing room equal to the height of the "A" letterform.

---

## Quick start

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700;900&family=Noto+Serif+SC:wght@400;500;700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="colors_and_type.css">
</head>
<body>
  <span class="da-overline">垂直行业 Agent</span>
  <h1 class="da-h1">让 AI 走进每一个行业</h1>
  <p class="da-lede">为制造、能源、金融场景打造的企业级 Agent 平台。</p>
</body>
</html>
```
