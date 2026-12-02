# PREREQ_MAP.md — interactive prerequisite map (FR-15, US-11)

An interactive graph of the KBTU study plan on the Education page, also reachable at `/{lang}/education/map/`.
Data comes from `docs/CONTENT.md → Prerequisites`. Never invent prerequisite links.

## Behaviour
1. **Select a course**: click or tap a node, choose it from search, or press Enter on a focused node.
2. **Mode toggle** (segmented control, 2 options):
   - **Prerequisites**: highlights every course that leads to the selected one (transitive ancestors).
   - **Unlocks**: highlights every course the selected one opens up (transitive descendants).
   - Direct links are drawn strong, indirect links lighter, and unrelated nodes dimmed (opacity, not hidden).
3. **Search**: a text input with a suggestion list. It matches code or name in the current language and is case- and diacritic-insensitive.
   - No match → localized message such as "No course found for “xyz”" (counts as a TSIS *validation message*).
   - Empty input → nothing happens, no error.
4. **Zoom**: +/− buttons, Ctrl/⌘ + wheel or trackpad pinch, and two-finger pinch on touch. Drag to pan. Zoom range 0.5×–2.5×.
5. **Reset**: clears selection and search and fits the whole graph back in view.
6. **Details panel**: shows code, name, semester, ECTS, status (completed / in progress / planned), a 1-line description, and the direct prerequisites and unlocks as clickable chips.
   - Desktop: a side panel on the right.
   - Mobile: a bottom sheet.
   - Escape closes it.

## Layout (no graph library)
- Columns = semesters 1…8 (x axis), nodes stacked in each column (y), so no auto-layout library is needed.
- Render as **SVG**: edges as cubic Bézier paths, nodes as rounded rects with code and short name.
- Node style by status: completed = solid, in progress = accent outline, planned = dashed.
- Pan and zoom = a single `transform` on an SVG `<g>`, driven by pointer events. No re-layout while zooming.
- Mobile < `md`: the graph keeps its horizontal scroll with pan; the details panel becomes a bottom sheet.
- Any library (React Flow, d3-zoom, react-zoom-pan-pinch…) → **ask the user first** (AGENTS.md → Dependencies).

## FSD placement
| Layer | Slice | Contents |
|---|---|---|
| entities | `subject` | `Subject` type with `prerequisites: string[]` (codes) and `status`; data; `lib/graph.ts` with `getAncestors`, `getDescendants`, `getDirect` (pure, unit-testable) |
| features | `course-search` | search input + suggestions + no-match message |
| features | `graph-mode-toggle` | Prerequisites / Unlocks segmented control |
| features | `graph-zoom` | zoom in / out / reset controls + pan/zoom hook |
| widgets | `prerequisite-map` | composes the SVG graph, features and details panel (`"use client"`) |
| pages | `education` | renders the widget; the `/education/map/` route renders it full-width |

State: `selectedCode`, `mode`, `zoom`, `pan` live in the widget. Optionally mirror `?course=CSCI2105&mode=unlocks` in the URL with `history.replaceState`, so the view is shareable (static-export safe, read on mount).

## Accessibility
- Every node is a focusable `<g role="button" tabindex="0" aria-label="CSCI2105 Algorithms and Data Structures, semester 3, completed">`.
- Arrow keys move focus within and between semester columns. Enter selects.
- The mode toggle is a `role="radiogroup"`. Zoom buttons have `aria-label`s from the dictionary.
- **Text alternative**: below the graph, a collapsible "List view" shows the same relations as nested lists (the subjects table can serve). Screen-reader users never need the SVG.
- An `aria-live="polite"` region announces e.g. "Prerequisites of CSCI2105: 2 courses".
- Highlight is never shown by colour alone: also stroke width and dash, plus a badge in the details panel.
- `prefers-reduced-motion`: no animated pan or zoom transitions.

## i18n
Course names, descriptions, UI labels ("Prerequisites", "Unlocks", "Search course", "Reset", "Zoom in/out", "No course found", "Planned") in kk/ru/en. Course codes are not translated.

## Tests (add to test plan)
- Unit: `getAncestors('CSCI2105')` → {CSCI1103, CSCI1102}; `getDescendants('CSCI1102')` contains CSCI2104, INFT2205, CSCI2106.
- E2E: select via search → panel shows; toggle mode → highlighted set changes; reset; no-match message in each language; keyboard-only selection; 360 px mobile bottom sheet.
