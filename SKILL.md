---
name: dragonai-design
description: Use this skill to generate well-branded interfaces and assets for 烛龙智元 (DragonAI), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping the brand's "Eastern force × modern tech" aesthetic — deep Chinese red anchored in warm-white space with a single flame-orange accent.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files (`colors_and_type.css`, `assets/`, `slides/`, `ui_kits/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Brand at a glance

- **Voice**: restrained, professional, bilingual-first. Use 我们/您, never emoji, never exclamation marks, never machine translation.
- **Color ratio**: 70% warm white (`#FAF7F2`) · 20% dragon red (`#A8201A`) · 5% flame orange (`#E94E1B`/`#F39200`) · 5% ink (`#2B2B2B`). Red + orange combined ≤ 25%.
- **Type**: Noto Serif SC for Chinese display + H1 (gravity); Noto Sans SC for UI Chinese; Inter for English. Strong contrast — display 88px, body 16px, no muddy middle.
- **Geometry**: right-angle bias. Radii 2–4px. The corner-facet triangle (24×24px red, top-right) is the single recurring brand mark.
- **Iconography**: Lucide via CDN, 1.75px stroke. Never emoji.
- **Motion**: sharp ease `cubic-bezier(0.2, 0, 0, 1)`, 200ms default. No bouncing or scaling.

## What to read first
1. `README.md` — full content + visual foundations
2. `colors_and_type.css` — every token (drop into any file with `<link>`)
3. `preview/` — every visual decision rendered as a card
4. `slides/` — six 16:9 deck templates (cover, section, three-pillars, quote, comparison, numbers)
5. `ui_kits/console/` — interactive product console mock

## Always start with
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700;900&family=Noto+Serif+SC:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="colors_and_type.css">
<script src="https://unpkg.com/lucide@latest"></script>
```
