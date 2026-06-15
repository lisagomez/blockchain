---
name: Titaniumorphism Presentations
description: >-
  Visual language for premium, cinematic fiscal / legal-tech presentations and
  motion pieces. Brushed-titanium objects in near-black graphite space, joined by
  a glowing graph; one cool-blue accent for truth/energy, amber only for risk.
  Use whenever building a Grafo (or similar fiscal-intelligence) deck, slide,
  one-pager, or animated video and you want the "titaniumorphism" look.
---

# Titaniumorphism Presentations

A design system for **sober, expensive, engineered, trustworthy** presentations in the
fiscal / legal-tech space. Extracted from the *Grafo* product film.

## When to use
- A pitch deck, slide, section header, KPI/impact screen, or animated video for Grafo or any
  fiscal-intelligence / compliance / legal-tech product.
- Any time the user asks for the "titaniumorphism", "titanium", or "Grafo" look.

## The look in one breath
Brushed-titanium objects (nodes, wordmarks, numerals) floating in near-black cool **graphite**
space, connected by a **glowing graph**. **One** blue accent = truth/energy; **amber** = the
problem only; everything else graphite/steel/metal. Slow cinematic motion, big negative space,
**evidence rendered in monospace**.

## Start here
1. **Read `readme.md`** — full CONTENT + VISUAL + ICONOGRAPHY fundamentals. Non-negotiable.
2. **Link `styles.css`** — gives you every token as a CSS custom property
   (`--surface-page`, `--metal`, `--accent`, `--shadow-metal`, `--glass-fill`, fonts, motion).
3. **Copy a starting frame** from `slides/` (closest layout to what you need) and edit content,
   OR compose primitives from `components/presentation/`.

## Building blocks
- **Slides (`slides/`)** — `TitleSlide`, `StatSlide`, `LineageSlide`, `ClosingSlide`.
  Self-contained 1280×720 HTML (scale to 1920×1080 for big-screen). Copy, swap copy, done.
- **Components (`components/presentation/`)** — React: `MetalHeading`, `Kicker`, `GlassChip`,
  `KPIStat`, `MetalNode`. Each has a `.d.ts` and `.prompt.md`.
- **Tokens (`tokens/`)** — colors, typography, effects. Never hard-code hex/fonts; use the vars.

## Non-negotiable rules
- **One accent hue.** Blue for truth/energy. Amber ONLY for the problem/risk beat. Never a second accent.
- **Background is never flat** — always `--surface-page` (radial graphite) + brushed hatch +
  vignette + subtle grain. Something always drifts.
- **Metal is a gradient, not a color** — clip `--metal` to text for display/numerals; build nodes
  with `--metal` + `--metal-face` + `--shadow-metal`.
- **Glass needs the top inset highlight** — the 1px white line in `--shadow-glass` is what sells it.
- **Evidence is monospace** — kickers, source tags, KPI numerals, lineage labels → JetBrains Mono.
- **Three-weight emphasis** in statements: accent = the win, metal = the proof, steel-dim = the negation.
- **The graph is the through-line** — ambient drift behind everything; tangle (amber) = problem;
  clean drawing chain (accent) = solution/proof. Drawn edges win, tangles lose.
- **No emoji. No filler. No icon set** — meaning rides on graph + metal + type. Only glyph is the metal diamond.
- **Big-screen scale** — nothing below 18px on a 1920 stage; KPI numerals huge.

## Motion (for video / animated builds)
Cinematic and sober. Reveals = fade + 16–26px rise on `--ease-out` over `--dur-reveal`. Scenes
cross-fade (`--dur-scene`). Content never bounces (only nodes may back-ease in). Edges **draw**
via `stroke-dashoffset` with a travelling white pulse; numerals **count up**; light always drifts.
Hold each line 2–4 s. Reference implementation: `Grafo.scenes.jsx` + `Grafo — Video.dc.html`
(a 62 s, 6-scene arc: title → problem → solution → trazabilidad → impacto → cierre). To export an
MP4, play the fullscreen build and screen-record one loop at 1920×1080.

## Don't
- Don't introduce gradient-rainbow backgrounds, second accents, drop-shadow-heavy cards, or rounded
  left-border accent boxes.
- Don't set metal as a flat grey, or display headings in Manrope.
- Don't fill space with dummy stats/icons. One thousand no's for every yes.
