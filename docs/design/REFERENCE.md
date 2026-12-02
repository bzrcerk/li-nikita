# REFERENCE.md — how to use the design reference

Reference files live in `docs/design/reference/` (screenshots, Figma exports, links).
**They are a reference, not a spec.** Don't reproduce them pixel-for-pixel.

## Take from the reference
- Overall mood and visual direction (calm / bold / minimal / playful)
- Layout ideas: section order, grid feel, how much whitespace, card vs list
- Typographic hierarchy (big headline + small mono labels, etc.)
- Colour *direction* (warm/cool, light/dark, one accent), not exact hex values
- Interaction ideas (hover, entrance animation, menu behaviour)

## Do not take
- Exact layouts, spacing values, or hex colors copied 1:1
- Text, photos, icons, logos, illustrations, or fonts that aren't licensed for reuse
- Anything that would make this site look identical to someone else's. The TSIS fails **both** authors of identical or very similar sites.

## Priority when the reference conflicts with something
1. `docs/SPEC.md` requirements and accessibility (contrast ≥ 4.5:1, focus, reduced motion)
2. Privacy rules and facts in `docs/CONTENT.md`
3. Design tokens in `src/app/styles/globals.css` and FSD architecture
4. The reference

If the reference needs a pattern the spec doesn't include (e.g. a blog or a contact form), skip it and mention it. Don't add features because of the reference.

## Workflow
1. Before the first UI task, look at the reference once and write a short **design brief** below. Later tasks read the brief, not the images, which saves tokens.
2. Map what you saw onto our tokens (`paper`, `paper-raised`, `ink`, `ink-soft`, `muted`, `line`, `grid`, `accent`, `control`). Change token values in `globals.css` if needed, and never hardcode colors in components.
3. Open the reference images again only when building a page the brief doesn't cover.

## Design brief
Decided by Nikita (fixed, these are not taken from the reference):
- **Concept:** architectural blueprint, calm and precise, like an engineer's drawing board.
- **Dark theme:** midnight navy background, **muted gold** accents, **ivory** text.
- **Light theme:** gray-tinted **bone ivory** background, **near-black** text and controls (gold only for small highlights).
- **Parallax:** blueprint grids and architectural panels on separate layers behind **stationary** text and controls (see `MOTION.md`).
- **Signature feature:** interactive prerequisite map (see `PREREQ_MAP.md`).

Starting token values. Verify contrast (text ≥ 4.5:1, UI ≥ 3:1) and adjust:

| Token | Dark | Light | Use |
|---|---|---|---|
| `paper` | `#0B1426` midnight navy | `#E8E6E0` bone ivory (gray-tinted) | page background |
| `paper-raised` | `#111D33` | `#F2F0EB` | cards, panels |
| `ink` | `#EFE9DC` ivory | `#141414` near-black | main text |
| `ink-soft` | `#C9C2B3` | `#3A3A38` | secondary text |
| `muted` | `#8A93A5` | `#6A6760` | labels, meta |
| `line` | `#22304B` | `#CFCBC1` | borders, dividers |
| `grid` | `rgb(201 168 92 / 0.10)` | `rgb(20 20 20 / 0.07)` | blueprint grid lines |
| `accent` | `#C8A85A` muted gold | `#7A5F22` dark gold (text-safe) | highlights, active states |
| `control` | `#C8A85A` | `#141414` | buttons, toggles, focus ring |

Still to fill in after viewing the reference:
- Layout pattern:
- Typography:
- Elements adapted (and how ours differs):
- Ignored on purpose (and why):

## For the report (T3 / T2)
List each reference source in `docs/privacy/content-inventory.md` as "design inspiration, no assets reused" with the source/author, and describe in `design/decisions.md` what was adapted and what is original.
