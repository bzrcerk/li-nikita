# TODO.md — full work flow, TSIS #01 (deadline **2026-12-06 23:59**)

## How to use this file
- Work **in number order**. A block = a logical piece of the site that works on its own when finished.
- One Claude session = **one block** (or 2–3 tasks of a big block). Then commit and `/clear`.
- Session start: `Do task N.M from TODO.md. Plan first (3–5 lines), no code.` → fix the plan → `go`.
- Every task ends with: `npx tsc --noEmit && npm run lint` green → check in the browser (360 px + desktop, all 3 languages) → tick here → commit with the given message.
- Interesting or corrected exchange → `/log-ai <phase>` (TSIS needs ≥ 6, one each for planning, implementation, testing, debugging, refactoring, review).
- Stuck > 30 min → write `⚠ blocked: reason` next to the task and move on.
- 🧑 = only you can do it · 🤖 = Claude · 🧑🤖 = together.

| Day | Blocks |
|---|---|
| Wed 2 Dec (evening) | 0, 1, 2 |
| Thu 3 Dec | 3, 4 → first deploy (5) |
| Fri 4 Dec | 6, 7, 8 |
| Sat 5 Dec | 9, 10, 11 |
| Sun 6 Dec | 12, 13 → submit before 23:59 |

---

## Block 0 — Inputs 🧑 (≈ 40 min, before any code)
- [x] **0.1** Fill all `TODO_CONTENT` in `docs/CONTENT.md`: high school, elective names, semesters 7–8 with prerequisites, hobbies, achievements, extracurricular, plans, full HFT name, Instagram.
- [x] **0.6** HFT details for the Experience page: what you build in backend / mobile / frontend / CI/CD and with which tools (e.g. Docker, GitHub Actions, React Native/Flutter) → 🤖 update the HFT description + add the tools to skills.
- [ ] **0.2** Decide the `?` items in CONTENT.md (email public? HFT link? WhatsApp → recommended: omit).
- [ ] **0.3** Put design reference files in `docs/design/reference/`.
- [ ] **0.4** Export this planning chat (Claude.ai) into `docs/ai/raw/01-planning.md`. This is AI evidence #1 with the exact first prompt.
- [ ] **0.5** Create a public GitHub repo; turn on 2FA on GitHub and email (risk assessment needs this).
- **Checkpoint #1 (requirements approval):** show `docs/SPEC.md` + `docs/CONTENT.md` to the teacher → record feedback at the bottom.

## Block 1 — Project setup 🧑🤖
- [x] **1.1** Create the app in the folder (`SETUP.md` §1), copy the md pack in, keep our `AGENTS.md`. → `chore: scaffold next app + agent docs`
- [x] **1.2** Config: `tsconfig` alias `@/*`→`src/*` + `noUncheckedIndexedAccess`; `next.config.ts` static export (`output`, `trailingSlash`, `images.unoptimized`); scripts `typecheck`, `check:content`. Done when `npm run build` creates `out/`. → `chore: configure static export`
- [x] **1.3** FSD folders + root `pages/README.md` guard + ESLint layer rules (AGENTS.md). Done when a test import from a higher layer fails lint (then delete the test import). → `chore: add FSD structure and import rules`
- [x] **1.4** Install pre-approved deps: fonts, `lucide-react`, `react-icons`. → `chore: add fonts and icon libraries`

## Block 2 — Design system & i18n core 🤖 (FR-09, FR-16, NFR-07/08)
- [x] **2.1** Claude views the design reference once and fills in the brief in `docs/design/REFERENCE.md`. 🧑 approve it. → `docs: design brief`
- [x] **2.2** `globals.css`: blueprint tokens (light + dark table), fonts, `@custom-variant dark`, `animate-rise`, reduced-motion block. Make a temporary page showing all tokens and check contrast. → `feat(theme): blueprint design tokens`
- [x] **2.3** `shared/i18n`: config, `Localized<T>`, dictionaries en/ru/kk (typed so a missing key = error), `getDictionary`. → `feat(i18n): typed dictionaries`
- [x] **2.4** `shared/ui`: Container, Section, PageHeader, Tag, ExternalLink (rel + sr-only "new tab"), `Icon` wrapper (Lucide + Ionicons), `ImagePlaceholder`. → `feat(ui): base components and icon wrapper`
- [x] **2.5** `shared/config`: site meta, nav items, contacts (from CONTENT.md, no WhatsApp/phone). → `feat(config): site and contacts`

## Block 3 — App shell 🤖 (FR-09/10/11, NFR-01/02/03, AC-03–07, AC-11, AC-13)
- [x] **3.1** `app/[lang]/layout.tsx`: `<html lang>`, `generateStaticParams`, `dynamicParams=false`, skip link, `<main id="main">`, base metadata + hreflang. → `feat(app): localized root layout`
- [x] **3.2** `app/(root)`: language chooser page + client redirect (saved → browser → default) + links without JS. Done when AC-05/06 hold. → `feat(i18n): root language redirect`
- [x] **3.3** `features/switch-language` (keeps the path, saves to localStorage) + `features/toggle-theme` (no-flash inline script, remembers the choice). Done when AC-03 and AC-13 hold. → `feat: language switcher and theme toggle`
- [x] **3.4** `widgets/site-header` (nav, active item, switcher, theme) + mobile menu (`aria-expanded`, Esc closes, focus trap) + `widgets/site-footer`. Check at 360/768/1280. → `feat(layout): header, mobile nav, footer`
- [x] **3.5** Not-found page (localized links) + `public/.htaccess` (HTTPS, 404, UTF-8). → `feat: 404 page and htaccess`

## Block 4 — Content pages 🤖 (one vertical slice per task: entity → page → 3 languages → metadata)
- [x] **4.1** Home: hero (name, role, intro), "Right now", links to sections. Leave space for the parallax layers (block 7). FR-01 → `feat(home): home page`
- [x] **4.2** Education: `entities/education` + `entities/subject` (all semesters, status, ECTS, prerequisites, 1-line descriptions) + page with university, school, languages and a subjects table by semester. FR-02/03, AC-01/02 → `feat(education): education and subjects`
- [x] **4.3** Experience: `entities/experience` + timeline. FR-04 → `feat(experience): timeline`
- [x] **4.4** Projects: `entities/project` + cards with `ImagePlaceholder`s (IMG-03/04). FR-05, AC-08 → `feat(projects): project cards`
- [x] **4.5** Beyond + Plans: `entities/activity` + both pages. FR-06/07 → `feat: beyond and plans pages`
- [x] **4.6** Contact: `entities/contact` + channels with icons + privacy statement. FR-08/14, AC-09/10 → `feat(contact): contact and privacy`
- [ ] **4.7** 🤖 Run the `i18n-checker` agent on all pages → 🧑 fix Kazakh yourself → `fix(i18n): translation review` — 🤖 part done: keys compile-checked, no kk/ru copies of en; agent file missing, checked by script
- **Checkpoint #3 prep:** everything clickable locally in 3 languages.

## Block 5 — First deploy (early, to catch hosting problems) 🧑🤖 (T8)
- [x] **5.1** 🧑 InfinityFree account + free subdomain + SSL certificate (`SETUP.md` §6).
- [ ] **5.2** `npm run build` → upload the contents of `out/` to `htdocs/` → check HTTPS, `/` redirect, 3 languages, 404, Kazakh letters. Write down every problem. → `chore: first deploy` (+ note in `docs/launch/launch-evidence.md`)
- **Checkpoint #3 (prototype review):** show the live URL + repo structure.

## Block 6 — Prerequisite map 🤖 (FR-15, US-11, AC-17–21 · spec: `docs/design/PREREQ_MAP.md`)
- [x] **6.1** `entities/subject/lib/graph.ts`: `getDirect`, `getAncestors`, `getDescendants` + install Playwright/test runner (ask first if anything other than `@playwright/test` is needed) + unit tests for AC-17/18 data. → `feat(subject): prerequisite graph logic`
- [x] **6.2** Widget `prerequisite-map`: static SVG layout (semester columns, Bézier edges, status styles), click to select, details panel (side / bottom sheet). → `feat(map): render prerequisite graph`
- [x] **6.3** Features: `graph-mode-toggle` (Prerequisites/Unlocks) + `course-search` (3 languages, no-match message) + `graph-zoom` (+/−, wheel/pinch, pan, reset). AC-19/20 → `feat(map): mode, search, zoom, reset`
- [x] **6.4** Accessibility: focusable nodes, arrows/Enter/Escape, `aria-live`, list view; `/education/map/` full-width route. AC-21 → `feat(map): keyboard and list view`

## Block 7 — Motion & polish 🤖 (FR-13, US-10, AC-15/16 · `docs/design/MOTION.md`)
- [x] **7.1** Blueprint parallax on Home hero: L0 grid, L1 major grid, L2 panels; L3 text stationary; CSS scroll-driven + `@supports`. → `feat(motion): blueprint parallax hero`
- [x] **7.2** Section-header panels + `animate-rise` on cards; check Safari/Firefox fallback and reduced-motion. → `feat(motion): section accents and entrance animations`
- [x] **7.4** Interactive home: blueprint cursor in the hero (crosshair, live coordinates, lit grid), progress card (semester/ECTS/courses/projects), numbered section cards, "Right now" as an HFT CI pipeline (backend → mobile → frontend → CI/CD), skills as a two-row marquee with Simple Icons logos (`react-icons/si`, approved and added to AGENTS.md). All off for touch/reduced motion where relevant. → `feat(home): interactive blueprint home`
- [x] **7.5** Projects as blueprint drawing sheets: exploded axonometric architecture view (plates fly apart on hover/focus, exploded by default on touch, data packet runs through the layers), legend row ↔ plate highlight, title block, drawing register. Pure CSS, no client JS. FR-05 → `feat(projects): exploded blueprint sheets`
- [ ] **7.3** Visual polish pass against the design brief (spacing, type scale, hover/focus states, dark/light). → `style: polish` ⚠ partial: selection color + anchor offset done; needs a visual pass in the browser

## Block 8 — Real content & cleanup 🧑🤖 (T2, T4)
- [x] **8.1** 🧑 Provide images (`docs/design/IMAGES.md`) → 🤖 swap placeholders, set sizes, alt text in 3 languages, OG image. → `feat: add real images` — only the portrait (IMG-01); the other images were dropped by Nikita on 2026-12-03
- [x] **8.2** `npm run check:content` passes (no `TODO_CONTENT`), no `ImagePlaceholder` left, no lorem/fake facts. → `chore: final content`
- [x] **8.3** Cleanup: unused files, components and packages (`npx depcheck`), dead code, console.logs; README first version. → `refactor: cleanup` (`/log-ai refactoring`)

## Block 9 — Testing 🧑🤖 (T6, NFR-03/05/06)
- [x] **9.1** Playwright e2e: navigation, language switch on every page, root redirect, mobile menu, 404, map (search/mode/reset/keyboard), reduced-motion (home marquee/pipeline/cursor static). → `test: e2e suite` (`/log-ai testing`) — Playwright 85 passed (desktop + mobile)
- [ ] **9.2** Automated checks, outputs saved to `docs/testing/evidence/`: build, lint, typecheck, html-validate, linkinator, Lighthouse (kk/ru/en, mobile+desktop), `npm audit`, privacy grep. Fix what fails. → `fix: issues from automated checks` (`/log-ai debugging`) ⚠ Lighthouse partial: Home kk/ru 100 (en + host pending)
- [ ] **9.3** 🧑 Manual browser check: Chrome, Firefox, Safari/iOS, Edge. Screenshots.
- [ ] **9.4** 🧑 User test with one other person (tasks in OUTLINE §3.9) → record defects → 🤖 fix → retest. → `fix: user testing defects`

## Block 10 — Agentic review 🧑🤖 (T7)
- [x] **10.1** 🤖 Run the `reviewer` agent → findings in `docs/ai/agentic-review.md`. (`/log-ai review`)
- [ ] **10.2** 🧑 Verify each important finding; decide ≥ 3 accepted, 1 corrected, 1 rejected, with reasons. → 🤖 apply → `fix: apply review findings` ⚠ decisions proposed with evidence in agentic-review.md §4 (9/3/4/2) — student to confirm

## Block 11 — Release 🧑🤖 (T8)
- [ ] **11.1** Final build → upload → full post-deploy check (every language × page, assets, map, mobile). Screenshots to `docs/launch/screenshots/`.
- [ ] **11.2** `git tag v1.0.0 && git push --tags`; record URL, final commit, date, hosting limitations.
- **Checkpoint #4 (quality review)** if it falls here: traceability + tests + review.

## Block 12 — Documentation 🤖 + 🧑 review (`/write-docs`, `docs/report/OUTLINE.md`)
- [x] **12.1** `/write-docs 1` folders, README, LICENSES
- [x] **12.2** `/write-docs 2` content inventory + risk assessment (T2)
- [x] **12.3** `/write-docs 3` sitemap, wireframes, architecture, ADRs, Mermaid diagrams (T3)
- [x] **12.4** `/write-docs 4` test plan + traceability + security review (T6)
- [x] **12.5** `/write-docs 5–6` agentic review doc + `03_AI_Evidence.md` (T7)
- [x] **12.6** `/write-docs 7` launch evidence + `04_Demo.txt` (T8)
- [ ] **12.7** `/write-docs 8` reflection draft → 🧑 **rewrite it in your own words** (400–600 words) ⚠ draft in docs/launch/reflection.md — rewrite in own words
- [x] **12.8** `/write-docs 9` assemble `01_Report.md`
- [x] **12.9** `/write-docs 10` slides → `05_presentation.pptx` — `submission/05_presentation.pptx` (10 slides, `npm run docs:slides`)
- [ ] **12.10** 🧑 Resolve every `[[STUDENT]]`, fill the checkpoint table below.

## Block 13 — Submit 🧑 (Sun 6 Dec, before 23:59)
- [ ] **13.1** `/write-docs 11`: build PDFs, final checks (OUTLINE §9), every box in `docs/report/REQUIREMENTS.md` ticked.
- [ ] **13.2** Open each file in `submission/`: `01_Report.pdf`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx` + repo link (02). Check names, no passwords.
- [ ] **13.3** Public URL works over HTTPS one last time → submit. Make a backup zip of the repo + `out/`.
- **Checkpoint #5 (launch review):** demo, and be ready to explain the code, architecture, AI decisions and security.

---

## Checkpoint notes (fill in after each meeting)
| # | Date | Teacher feedback | What changed (task numbers) |
|---|---|---|---|
| 1 Requirements | | | |
| 2 Design | | | |
| 3 Prototype | | | |
| 4 Quality | | | |
| 5 Launch | | | |
