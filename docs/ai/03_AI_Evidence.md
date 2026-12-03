# 03 — AI Evidence (TSIS T4 / T7)

**Student:** Nikita Li · **Course:** Software Engineering, KBTU · **Project:** TSIS #01 — Vibe-Coded Personal Website
**Vibe-coding platforms:** Claude.ai (planning) and Claude Code, the Anthropic CLI agent (implementation, testing, review). **Model:** Claude Opus 5.5 for the main agent and its subagents.
**Period:** 2026-12-01 → 2026-12-03. **Repository:** https://github.com/bzrcerk/li-nikita

## 1. How AI was used
| Phase | Tool | What the AI did | What the student did |
|---|---|---|---|
| Planning | Claude.ai | Turned the TSIS brief, the CV and the study plan into SPEC, TODO, AGENTS.md, CLAUDE.md and CONTENT.md | Gave sources, corrected facts, decided privacy classes |
| Implementation | Claude Code | Built FSD slices, i18n, pages, the map, motion, the 404 and `.htaccess` | Provided the content (study plan, HFT, contacts, photo), approved every dependency |
| Testing | Claude Code | Wrote 127 unit and 86 e2e tests, ran html-validate, linkinator and npm audit | Approved the test tools; manual browser and user tests (pending) |
| Debugging | Claude Code | Diagnosed npm ERESOLVE, the `serve` directory listing and the InfinityFree outage | Gave screenshots from the hosting panel |
| Refactoring | Claude Code | Removed placeholders, deduplicated data, moved `fill` to `shared/lib` | Decided "no more images" |
| Review | Claude Code subagent | Independent review, 18 findings | Decisions confirmed (see §4) |

## 2. Context engineering
The AI never worked from a bare prompt. It was given a curated, layered context:
- **`AGENTS.md`** (loaded automatically by Claude Code): scope, stack with exact versions, static-export constraints, the FSD import rules, i18n rules, the privacy rule, Definition of Done, and the "ask before installing a package" policy with a fixed request template.
- **`CLAUDE.md`**: token-saving rules (what never to read), the workflow per task (TODO item → SPEC IDs → FSD layer → three languages → `tsc` + lint → tick TODO), and a map of where each fact lives.
- **Single sources of truth:** `docs/SPEC.md` (FR/NFR/US/AC with stable IDs), `docs/CONTENT.md` (every personal fact with a P/O class; anything missing is `TODO_CONTENT`, never invented), `docs/design/REFERENCE.md`, `MOTION.md`, `PREREQ_MAP.md`, `IMAGES.md`.
- **Bundled framework docs:** the agent was told to read `node_modules/next/dist/docs/` before using a Next.js 16 API, because the version is newer than its training data. Example: choosing `global-not-found.tsx` for two root layouts (Exchange 2).
- **Guardrails as code:** typed dictionaries (a missing translation fails `tsc`), ESLint FSD rules, a privacy unit test and `check:content`. These made AI mistakes fail fast instead of shipping.
- **Subagents with self-contained prompts:** the review agent and the web-fetch agent got a role, sources of truth, scope, rules ("only file:line findings", "do not modify files") and an output format (verbatim in §5).

## 3. AI-use record (summary)
| # | Date | Tool / model | Phase | Prompt summary | Output used | Problems found | Changes made | Verified by |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-01 | Claude (claude.ai), Claude Opus 5.5 | Planning | TSIS + CV + study plan → todo, agents, CLAUDE.md, spec | AGENTS.md, CLAUDE.md, SPEC.md, CONTENT.md, TODO.md, agents | CV company name truncated; WhatsApp would expose phone | Marked TODO_CONTENT; WhatsApp omitted | Compared with TSIS PDF + CV |
| 2 | 2026-12-03 | Claude Code, Claude Opus 5.5 | Implementation | Global 404 for two root layouts, `.htaccess`, focus trap in the mobile menu | `app/global-not-found.tsx`, `src/pages/not-found/`, `public/.htaccess`, `MobileNav.tsx` | Two root layouts mean `not-found.tsx` cannot work; one static 404.html serves all locales | Used experimental `globalNotFound`; trilingual 404 page | tsc, lint, build; `out/404.html` has text in kk/ru/en |
| 3 | 2026-12-03 | Claude Code + web-fetch subagent, Claude Opus 5.5 | Implementation (content) | Electives and semesters 7–8 from the study plan and registrar screenshots; HFT company facts; Instagram; portrait | `subject/model/data.ts`, `experience/model/data.ts`, contacts, `hero.webp` | Screenshots contained grades and GPA; OS course code differed between plan (CSCI3112) and registrar (CSCI3114) | Grades not used anywhere; registrar code taken; photo converted 1.6 MB → 24 KB | Build; output HTML grep; privacy test |
| 4 | 2026-12-03 | Claude Code, Claude Opus 5.5 | Testing | Unit test suite in Vitest (graph, i18n, search, privacy scan) | `tests/unit/*.test.ts`, `vitest.config.mts` | Privacy test failed on a real placeholder URL in `site.ts` | Kept the test strict; fixed after the domain was chosen | `npm test`: 125/125 |
| 5 | 2026-12-03 | Claude Code, Claude Opus 5.5 | Debugging | Install and run failures: npm ERESOLVE, broken e2e server, InfinityFree outage | `package.json`, `serve.json`, `launch-evidence.md` | `@types/node@20` blocked vitest; `serve` listed directories instead of `index.html`; hosting panel/FTP down | Bumped types to ^24; `cleanUrls:true`; diagnosed outage via curl/dig and status page | npm install OK; 83 e2e pass; incident on status.infinityfree.com |
| 6 | 2026-12-03 | Claude Code, Claude Opus 5.5 | Refactoring | Remove image placeholders, elective helper, readable privacy test output | `HomeHero.tsx`, `project/model/data.ts`, `subject/model/data.ts`, `privacy.test.ts` | Featured strip depended on the `image` field | `featured: true` flag; deleted `ImagePlaceholder`; `elective(n)` replaced 4 copies | tsc, lint, build, tests |
| 7 | 2026-12-03 | Claude Code subagent (general-purpose), Claude Opus 5.5 | Review | Agentic review against SPEC, security, a11y, maintainability, static export | `docs/ai/agentic-review.md` (18 findings) | F-04 (active nav item) checked and is a false positive | Decisions per finding: task 10.2 | `grep aria-current out/en/projects/index.html` → 2 matches |
| 8 | 2026-12-03 | Claude Code, Claude Opus 5.5 | Testing | Playwright e2e on the static export + automated checks (html-validate, linkinator, npm audit) | `tests/e2e/*.spec.ts`, `playwright.config.ts`, `docs/testing/evidence/` | Zoom test used a wrong selector; html-validate found `<span>` inside `<ol>` | Fixed the selector; moved the decorative rail out of `<ol>` | 83 pass / 1 skipped; 0 broken links; prod audit 0 |

> **Note on prompts.** Exchange 1 shows the exact initial prompt. Exchanges 2–8 were short requests in Russian in Claude Code. Each one is given as an *expanded restatement in English* (context, constraints and acceptance criteria made explicit), not as the verbatim text. Prompts marked **Exact prompt** are verbatim. The full raw transcripts are the Claude Code session files, available on request; [[STUDENT: export the planning chat to `docs/ai/raw/01-planning.md` (TODO 0.4) and paste the first usable output in Exchange 1]].

## 4. Exchanges
## Exchange 1 — Planning
**Exact prompt:**
> here is my tsis. make a todo and agent, claude md and files that wil be yusefull and reduce token wasting. also speca and etc. next js with ts is main framework. also tailwind with customization is needed. also there is my CV and wotking exipirience. here also disciplimes that i have finished (before 5th sem and 5th semester is tunning now). now just preparing using fsd. constacts will be added whataspp telegram insta and etc. now focusing on coding and only then we will consider and continiue with documentation

**Follow-ups:** "only needed files are md. dont write any other." · "also write what i need for setting up this project…"

**Response:** export the full chat and attach (Claude → share/export).
**Evaluation:** TODO_CONTENT — your own assessment.



## Exchange 2 — Implementation: 404 page, `.htaccess`, mobile-menu focus trap
**Tool/model:** Claude Code (CLI), Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 3.4, 3.5 · **SPEC:** FR-12, AC-14, NFR-03
**Request (expanded restatement in English):**
> Implement tasks 3.4 and 3.5 of TODO.md for the statically exported Next.js 16 site. (1) Add a 404 page that works on InfinityFree, where Apache serves a single `/404.html` for every unknown URL. The app has two root layouts (`app/(root)` and `app/[lang]`), so choose the right file convention after reading the bundled Next.js docs. The page must use the design tokens and the theme script, and it must have one `<h1>`. It must offer a home link in kk, ru and en, with every string in the typed dictionaries. (2) Add `public/.htaccess`: force HTTPS, also behind InfinityFree's proxy (`X-Forwarded-Proto`), `ErrorDocument 404`, UTF-8, no directory listing. (3) Add a keyboard focus trap to the mobile menu: Tab and Shift+Tab cycle inside it, and Escape closes it and returns focus to the toggle. Done when `tsc`, lint and build pass and `out/404.html` and `out/.htaccess` exist.

**Response (summary):** Read `not-found.md` in `node_modules/next/dist/docs` and chose `app/global-not-found.tsx` with `experimental.globalNotFound` (required for multiple root layouts). Created the `pages/not-found` slice: a trilingual page, a `notFound` key in all three dictionaries, `404` as `<h1>` and the localized titles as `<h2>`. Wrote `.htaccess`. Rewrote `MobileNav` with refs and a Tab/Shift+Tab/Escape handler.
**Evaluation:** accepted. Evidence: build output contains `out/404.html` with "Бет табылмады / Страница не найдена / Page not found". The focus trap was later covered by e2e test `mobile-nav.spec.ts`.

## Exchange 3 — Implementation: real content (study plan, HFT, contacts, portrait)
**Tool/model:** Claude Code, Claude Opus 5.5; web-fetch subagent · **Date:** 2026-12-03 · **TODO:** 0.1, 8.1 · **SPEC:** FR-02/03/04/08
**Request (expanded restatement in English):**
> Fill the remaining `TODO_CONTENT` from new sources. These are a photo of the full KBTU study plan 6B06102 (semesters 7–8), two screenshots of the registrar office (the two missing electives), the company landing page hft.kz, the Instagram handle, and a portrait in `public/`. Respect the privacy rule: never publish grades, GPA or documents, even though the screenshots show them. Keep course codes, names and ECTS only. Add semesters 7–8 with prerequisites so that the prerequisite map shows them. Write every name and description in kk/ru/en. Convert the photo to WebP within the size budget in `docs/design/IMAGES.md` and write alt text in three languages. Update `docs/CONTENT.md` and `IMAGES.md` so the documentation matches the code.

**Exact prompt (subagent, verbatim):**
> Fetch https://hft.kz/ and report: the company's full legal/official name (e.g. "HFT Limited"? look in footer, copyright, contacts), a 1–2 sentence description of what the company does, and the services/products it lists. Quote exact text where possible. Do not include phone numbers or addresses.

**Response (summary):** The subagent quoted the footer "Частная компания HFT Limited" and described the product (a mobile app for hunting, fishing and tourism). The main agent then made these changes:
- added INFS1203 and INFT1307 as the two electives;
- added semesters 7–8 (34 + 26 ECTS) with an `elective(n)` helper;
- corrected the OS course code to CSCI3114, as in the registrar;
- added Instagram with the Ionicons logo;
- converted the photo with `cwebp` (1.6 MB → 24 KB, 800×1070) and showed it with `next/image` and `preload`.

**Evaluation:** corrected. The study plan and the registrar disagreed on one course code, and the registrar value was used. Grades were deliberately left out. Unit test `graph.test.ts` checks ECTS per semester against the plan (34/26/29/31/29/31/34/26 = 240).

## Exchange 4 — Testing: unit tests in Vitest
**Tool/model:** Claude Code, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 6.1, 9.1 · **SPEC:** AC-05/06, AC-17/18/19, NFR-07, privacy rule
**Request (expanded restatement in English):**
> Introduce Vitest for unit tests and keep Playwright for e2e only. Vitest is not pre-approved, so ask first, using the dependency template in AGENTS.md. Migrate the existing graph tests and add tests for: locale matching (saved choice → browser languages → default), page paths with trailing slashes, dictionary completeness (same keys in ru/kk as in en, no empty strings, no placeholders, Kazakh-specific letters present), course search normalisation (case, diacritics, Kazakh letters, dashes), template filling, the months-of-experience calculation, and data integrity (ECTS per semester, unique codes, prerequisites that exist). Add a privacy scan over `src/` and `app/` that fails on `TODO_CONTENT`, phone numbers, `wa.me` links and GPA. Failures must point to `file:line`.

**Response (summary):** After approval, installed `vitest@5.1.2`. Wrote 4 test files (125 tests). `npm test` now runs Vitest, and `npm run test:e2e` runs Playwright.
**Evaluation:** accepted. The privacy test immediately caught a real issue: the placeholder site URL in `site.ts`. It was kept strict (not skipped) and went green once the domain `nikita-dev.page.gd` was set. Evidence: `docs/testing/evidence/unit-2026-12-03.txt`.

## Exchange 5 — Debugging: dependency conflict, test server, hosting outage
**Tool/model:** Claude Code, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 5.2, 9.1
**Request (expanded restatement in English):**
> Diagnose each failure from evidence before changing anything. Fix the root cause once, and record every hosting problem in `docs/launch/launch-evidence.md`.

**Problems and root causes:**
1. `npm i -D vitest` failed with ERESOLVE. The cause was a peer dependency `@types/node@">=22"` against the project's `^20`. Node is 26, so the types were bumped to `^24`. No `--force`.
2. Almost every e2e test failed on `main#main`. `curl` showed that `serve` returned a directory listing ("Files within out/en/contact/") because of `cleanUrls: false`. The fix is `{cleanUrls: true, trailingSlash: true, directoryListing: false}`, which matches Apache. The responses were re-checked with curl: `/en` → 301 `/en/`, `/en/nope/` → 404 with the trilingual page.
3. On InfinityFree, the File Manager showed an empty root, the site gave an "empty reply" and cpanel gave a TLS error. DNS resolved to the account IP, and `www.`/`dash.` worked while `cpanel.` failed. The FTP banner answered, but the web FTP login failed. Root cause: a provider incident ("Control Panel unreachable", status.infinityfree.com, 3 Dec 09:51 UTC). The decision was to wait and not recreate the account.

**Evaluation:** corrected (1, 2) and diagnosed (3). Evidence: the screenshots in `docs/launch/screenshots/` and the log table in `launch-evidence.md`.

## Exchange 6 — Refactoring: drop unused image placeholders, deduplicate data
**Tool/model:** Claude Code, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 8.1, 8.3
**Request (expanded restatement in English):**
> The owner decided that no more images will be added. Remove every image placeholder without breaking the Home "Selected projects" strip, which selected projects by their `image` field. Delete the now-unused `ImagePlaceholder` component and its export, update `AGENTS.md` and `IMAGES.md`, and keep the diff minimal. Also replace the four copy-pasted "elective, not chosen yet" objects with one helper.

**Response (summary):** Replaced `image?: {id, alt}` with `featured?: true`. Removed the placeholder from `HomeHero`. Deleted `src/shared/ui/ImagePlaceholder.tsx`. Marked IMG-03…06 "dropped" with the date. Added `elective(n, credits = 5)`, now used for 10 electives.
**Evaluation:** accepted. tsc, lint and build stayed green, and the e2e "every page" suite passes on desktop and mobile.

## Exchange 7 — Review: agentic code review (TSIS T7)
**Tool/model:** Claude Code general-purpose subagent, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 10.1
**Exact prompt (verbatim):** see `docs/ai/prompts/10.1-agentic-review.md`. In short, it sets a reviewer role, names the sources of truth (AGENTS.md, SPEC.md, CONTENT.md) and five review axes (requirements, security & privacy, accessibility, maintainability, static export). It requires file:line evidence only, with "needs verification" when unsure, no edits except the report, a severity ranking, a coverage table and a student-decision column.
**Response (summary):** 18 findings (0 Critical, 1 High, 5 Medium, 12 Low). The High finding is F-01: infinite animations cannot be paused by keyboard or touch users (WCAG 2.2.2). All 16 FRs were judged implemented. Full report: `docs/ai/agentic-review.md`.
**Evaluation:** partly verified. F-04 (active nav item) is a false positive: the built HTML has `aria-current="page"` (`grep` → 2 matches). Accepted, corrected and rejected decisions are made in task 10.2: [[STUDENT: fill in]].

## Exchange 8 — Testing: e2e suite and automated quality checks
**Tool/model:** Claude Code, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 9.1, 9.2 · **SPEC:** AC-03/05/06/13/14/16/17–21, FR-08/10/14, NFR-02/03/07
**Request (expanded restatement in English):**
> Write a Playwright e2e suite that runs against the static export, served the way Apache serves it, on a desktop and a mobile device profile. Cover: every page × every language (status 200, `<html lang>`, one `<h1>`, `main#main`, hreflang ×3); the root redirect by browser language, by saved choice and without JavaScript; the language switcher keeping the path; the theme toggle persisting; the trilingual 404 with real status 404; the skip link; public contact channels only, with no `tel:` or `wa.me` and `rel=noopener` on every new-tab link; the mobile menu (aria-expanded, focus trap, Escape, no horizontal scroll at 360 px); the prerequisite map (select, Prerequisites/Unlocks counts, Kazakh search without special letters, no-match message, zoom and reset, keyboard, list view); and reduced motion (no infinite animations). Then run html-validate, linkinator (internal and external links) and npm audit, saving every output to `docs/testing/evidence/`. Ask before installing any tool that is not pre-approved.

**Response (summary):** After approval, installed `serve`, `html-validate`, `linkinator` and `lighthouse`. Wrote 4 spec files: 83 tests pass and 1 is skipped (zoom on mobile). html-validate found a real content-model error (`<span>` inside `<ol>` on Home), which was fixed. The rules that only flag React's serialisation style were disabled with a reason, and 57 findings remain, mostly duplicate `nav` labels for the desktop and mobile menus. linkinator: 0 broken links. npm audit: 0 in production and 2 moderate in the dev-only `linkinator → glob`, accepted as a dev-only risk.
**Evaluation:** corrected. The first zoom test read an SVG attribute, but the view is a CSS transform, so the selector was fixed. The Lighthouse run was stopped by the owner and is still pending.

## 5. Verbatim subagent prompts
### 5.1 Agentic review (Exchange 7), `docs/ai/prompts/10.1-agentic-review.md`
```text
You are an independent senior reviewer performing the agentic code review required by TSIS T7 for a static, trilingual (kk/ru/en) personal website built with Next.js 16 (App Router, `output: "export"`), React 19, TypeScript strict and Tailwind CSS 4, organised by Feature-Sliced Design and hosted on InfinityFree (Apache, static files only).

Read first, in this order, and treat them as the source of truth:
1. `AGENTS.md`: architecture rules, hard constraints of static export, privacy rule, Definition of Done.
2. `docs/SPEC.md`: functional (FR-xx), non-functional (NFR-xx) requirements, user stories and acceptance criteria (AC-xx).
3. `docs/CONTENT.md`: what personal data is public (P) or omitted (O).
Do not read `node_modules/`, `.next/`, `out/`, `package-lock.json`, PDFs or images.

Review the code in `app/`, `src/`, `public/.htaccess`, `next.config.ts`, `eslint.config.mjs` and `tests/` along these five axes:
- **Requirements conformance:** for each FR/AC, is it implemented, partially implemented or missing? Cite the file and line.
- **Security & privacy:** external links (`rel`, `target`), `dangerouslySetInnerHTML` usage (the inline theme script), `.htaccess` (HTTPS redirect correctness behind InfinityFree's proxy, directory listing, error documents), anything that leaks data marked O in CONTENT.md (phone, address, date of birth, grades, documents), dependency surface.
- **Accessibility (target: Lighthouse a11y ≥ 95, WCAG 2.2 AA):** one `<h1>` per page, landmarks, skip link, focus visibility, keyboard support of the mobile menu (Esc, focus trap) and of the prerequisite map (arrows/Enter/Escape, `aria-live`, list view), `lang` attributes on mixed-language content, alt text, `prefers-reduced-motion` coverage, colour tokens vs. raw hex.
- **Maintainability & architecture:** FSD layer violations, deep imports bypassing a slice's `index.ts`, cross-imports inside one layer, duplicated logic, dead code, unused exports, oversized client components that could be Server Components, i18n keys missing or hard-coded UI strings outside the dictionaries.
- **Static-export correctness:** every dynamic route has `generateStaticParams` and `dynamicParams = false`, `trailingSlash`, metadata + hreflang on every page, the global 404 and the client-side language redirect.

Rules:
- Only report findings you can point to in the code (file:line). No generic advice. If you are unsure, mark the finding "needs verification" and say what would confirm it.
- Do not modify any file except the report below.
- Rank findings by severity: Critical / High / Medium / Low.

Write the result to `docs/ai/agentic-review.md` with:
1. A header: date (2026-12-03), reviewer = "Claude (subagent, Claude Opus 5.5)", scope, files read.
2. A summary table: `ID | Severity | Axis | File:line | Finding | Suggested fix`.
3. For each finding: a short explanation of the risk and a concrete fix (a diff sketch where useful).
4. A requirements coverage table: `FR/AC | Status | Evidence`.
5. An empty "Student decision" column or section per finding (accepted / corrected / rejected + reason), for the student to fill in task 10.2.

Return a 5-line summary: number of findings per severity and the three most important ones.
```

### 5.2 Company facts (Exchange 3, web-fetch subagent)
```text
Fetch https://hft.kz/ and report: the company's full legal/official name (e.g. "HFT Limited"? look in footer, copyright, contacts), a 1–2 sentence description of what the company does, and the services/products it lists. Quote exact text where possible. Do not include phone numbers or addresses.
```

## 6. Agentic review outcome (T7)
Full report: `docs/ai/agentic-review.md`. Of 18 findings: **9 accepted, 3 corrected, 4 rejected, 2 deferred** (minimum 3 / 1 / 1).
- **Accepted, e.g. F-06:** placeholder interpolation duplicated as `.replace("{n}")`, which replaces only the first occurrence. Moved `fill` to `shared/lib` and used it in 5 places.
- **Corrected, e.g. F-17:** the suggested keyword rule for dates of birth flagged the site's own privacy statement (3 failing tests). It was replaced with a date-format rule. **F-01:** the global `!important` pause was replaced by finite decorative loops plus a scoped, keyboard-reachable marquee pause.
- **Rejected, e.g. F-04:** "active nav item may never be highlighted". It was verified false: `aria-current="page"` is in the built HTML (2 matches).

## 7. Student evaluation
[[STUDENT: 3–5 sentences in your own words: where the AI saved the most time, where you had to correct it, and what you would prompt differently next time.]]
