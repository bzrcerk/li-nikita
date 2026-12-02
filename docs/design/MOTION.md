# MOTION.md — parallax & animation rules

The site uses a **blueprint parallax**: **blueprint grids** and **architectural panels** sit on separate layers that move behind **stationary text and controls**. Motion supports the content and must never block it.

## Layers (back → front)
| Layer | What | Speed | Built with |
|---|---|---|---|
| L0 | Fine blueprint grid (8 px) | 0.15 | CSS `background-image: linear-gradient(...)` in `grid` token |
| L1 | Major grid (64 px) + measurement ticks/labels | 0.3 | CSS gradients / inline SVG |
| L2 | Architectural panels: outlined rectangles, section lines, dimension arrows, thin gold strokes | 0.5–0.7 | inline SVG/divs in `paper-raised`/`line`/`accent` |
| L3 | Text, buttons, nav, language switcher, theme toggle | **0, stationary** | normal content |

No raster images are needed for parallax: every layer is CSS or SVG, so it is themeable through tokens and light to load. Text and controls never get a parallax transform.

## Approach (no extra library by default)
1. **CSS scroll-driven animations first**: `animation-timeline: view()` / `scroll()` with `@keyframes` that only change `transform` (translateY/scale) and `opacity`.
   Wrap them in `@supports (animation-timeline: view()) { … }`. Browsers without support show a static, fully usable layout.
2. **Small JS fallback only if really needed**: one client component `Parallax` in `src/shared/ui/parallax/`. It uses `IntersectionObserver` (animates only while visible) plus a single `requestAnimationFrame` loop, writes a CSS variable (`--parallax-y`) and adds a passive scroll listener. No React state per frame.
3. A motion library (`motion`, GSAP, Lenis, react-scroll-parallax…) is **not** pre-approved. Ask the user first (see AGENTS.md → Dependencies).

## Rules
- Animate only `transform` and `opacity`, never `top`, `margin`, `height` or `background-position` on scroll.
- Add `will-change: transform` only on the layers that move.
- Layer speed: background 0.2–0.4, mid 0.5–0.7, foreground 1 (normal scroll). Maximum offset about 120 px on desktop and about 40 px on mobile (or off below `md`).
- `prefers-reduced-motion: reduce`: no parallax and no entrance animations. Everything is static and fully visible.
- Content must never depend on animation to become visible. Text must be readable if JS and animations fail (no `opacity: 0` without a fallback).
- No scroll-jacking: never change native scroll speed or snapping.
- Performance budget: CLS < 0.1, no long tasks while scrolling, and Lighthouse performance ≥ 90 on mobile must still hold.
- Parallax images are decorative, so `alt=""` and `aria-hidden="true"`.
- Server Components stay server: only the `Parallax` wrapper is `"use client"`, and its children are passed as props.

## Where
| Place | Effect |
|---|---|
| Home hero | L0–L2 move, L3 (name, role, CTA) stationary |
| Section headers | one L2 panel + grid offset |
| Prerequisite map | no parallax (the static grid background is fine) |
| Cards/lists | entrance `animate-rise` only (no parallax) |

Test: TC for reduced-motion (DevTools emulation), Safari/Firefox fallback, and 360 px mobile.
