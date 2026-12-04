# 03 — AI Evidence (TSIS T4 / T7)

| | |
|---|---|
| **Student** | Nikita Li |
| **University** | Kazakh-British Technical University (KBTU), Almaty |
| **Course** | Software Engineering — TSIS #01 Vibe-Coded Personal Website |
| **Vibe-coding platforms** | Claude.ai (planning) and Claude Code, the Anthropic CLI agent (implementation, testing, review) |
| **Model** | Claude Opus 5.5 for the main agent and its subagents |
| **Period** | 2026-12-01 → 2026-12-03 |
| **Exchanges** | 10 (minimum 6): planning, implementation ×2, testing ×2, debugging, refactoring, review ×3 |
| **Repository** | https://github.com/bzrcerk/li-nikita |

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
| 9 | 2026-12-03 | Claude agent + subagent, Claude Opus 5.5 | Review (translation) | Review `kk.ts` against `en.ts`: meaning, naturalness, grammar, terms, letters | 11 fixes in `kk.ts` | Fixed suffix broke for 2/6/7; "state grant" lost "мемлекеттік"; calques from Russian | 10 accepted, 1 corrected, rest rejected/deferred | tsc 0; vitest 127/127; build; grep in `out/kk/` |
| 10 | 2026-12-03 | Claude agent + subagent, Claude Opus 5.5 | Review (security) | Pre-release check of `.htaccess` and `next.config.ts` for InfinityFree | HSTS change; 12 curl post-deploy checks | 1-year HSTS on a host-owned subdomain; slash redirect may go through http:// | HSTS 1 day; full CSP rejected | `unzip -p site-release.zip .htaccess` |

> **Note on prompts.** Exchange 1 shows the exact initial prompt. Exchanges 2–8 were short requests in Russian in Claude Code. Each one is given as an *expanded restatement in English* (context, constraints and acceptance criteria made explicit), not as the verbatim text. Prompts marked **Exact prompt** are verbatim. The full raw transcripts are the Claude Code session files, available on request. Exchanges 9 and 10 are given with the exact prompt and the complete response.

## 4. Exchanges
## Exchange 1 — Planning
**Exact prompt:**
> here is my tsis. make a todo and agent, claude md and files that wil be yusefull and reduce token wasting. also speca and etc. next js with ts is main framework. also tailwind with customization is needed. also there is my CV and wotking exipirience. here also disciplimes that i have finished (before 5th sem and 5th semester is tunning now). now just preparing using fsd. constacts will be added whataspp telegram insta and etc. now focusing on coding and only then we will consider and continiue with documentation

**Follow-ups:** "only needed files are md. dont write any other." · "also write what i need for setting up this project…"

**Response (summary):** no website code. It produced a planning pack: `docs/SPEC.md` (requirements with stable IDs FR/NFR/US/AC), `docs/CONTENT.md` (every personal fact marked public or omitted, unknown facts marked `TODO_CONTENT`), `AGENTS.md` (stack, FSD layers and import rules, static-export limits, privacy rule, Definition of Done), `CLAUDE.md` (token-saving and per-task workflow) and `TODO.md` (13 blocks with commit messages). This was the first usable output and was committed on 2026-12-02 (`2250b5a`, `f6ce76e`).
**Evaluation:** corrected. The plan was accepted as the base for all later work, but two things had to be fixed. The company name from my CV was cut off, so it was marked `TODO_CONTENT` instead of guessed. WhatsApp was in my list of contacts, but it would publish my phone number, so it was moved to "omitted". Checked against the TSIS PDF: all 8 tasks and the 5 submission files are in the plan.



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
**Evaluation:** partly verified. F-04 (active nav item) is a false positive: the built HTML has `aria-current="page"` (`grep` → 2 matches). Decisions for all 18 findings are in §6 (9 accepted, 3 corrected, 4 rejected, 2 deferred).

## Exchange 8 — Testing: e2e suite and automated quality checks
**Tool/model:** Claude Code, Claude Opus 5.5 · **Date:** 2026-12-03 · **TODO:** 9.1, 9.2 · **SPEC:** AC-03/05/06/13/14/16/17–21, FR-08/10/14, NFR-02/03/07
**Request (expanded restatement in English):**
> Write a Playwright e2e suite that runs against the static export, served the way Apache serves it, on a desktop and a mobile device profile. Cover: every page × every language (status 200, `<html lang>`, one `<h1>`, `main#main`, hreflang ×3); the root redirect by browser language, by saved choice and without JavaScript; the language switcher keeping the path; the theme toggle persisting; the trilingual 404 with real status 404; the skip link; public contact channels only, with no `tel:` or `wa.me` and `rel=noopener` on every new-tab link; the mobile menu (aria-expanded, focus trap, Escape, no horizontal scroll at 360 px); the prerequisite map (select, Prerequisites/Unlocks counts, Kazakh search without special letters, no-match message, zoom and reset, keyboard, list view); and reduced motion (no infinite animations). Then run html-validate, linkinator (internal and external links) and npm audit, saving every output to `docs/testing/evidence/`. Ask before installing any tool that is not pre-approved.

**Response (summary):** After approval, installed `serve`, `html-validate`, `linkinator` and `lighthouse`. Wrote 4 spec files: 83 tests pass and 1 is skipped (zoom on mobile). html-validate found a real content-model error (`<span>` inside `<ol>` on Home), which was fixed. The rules that only flag React's serialisation style were disabled with a reason, and 57 findings remain, mostly duplicate `nav` labels for the desktop and mobile menus. linkinator: 0 broken links. npm audit: 0 in production and 2 moderate in the dev-only `linkinator → glob`, accepted as a dev-only risk.
**Evaluation:** corrected. The first zoom test read an SVG attribute, but the view is a CSS transform, so the selector was fixed. The Lighthouse run was stopped by the owner and is still pending.

## Exchange 9 — Review: Kazakh translation check (TSIS T5, TODO 4.7)
**Tool/model:** Claude (Anthropic) agent with a general-purpose subagent, Claude Opus 5.5 · **Date:** 2026-12-03, 23:35 (UTC+5) · **TODO:** 4.7 · **SPEC:** NFR-07, NFR-08
**Context given:** `src/shared/i18n/dictionaries/en.ts` (source of truth) and `kk.ts` (the translation to review). The prompt was written by the agent at my request ("check the Kazakh translations properly before release"); I checked it before it was sent.

**Exact prompt (verbatim):**
```text
You are a native-level Kazakh language editor reviewing the UI dictionary of a student's personal website (KBTU, Software Engineering course, TSIS #01, task T5 "Three-language experience").

Files (read both fully):
- /mnt/user-data/uploads/tsis-1/src/shared/i18n/dictionaries/en.ts — the English source of truth
- /mnt/user-data/uploads/tsis-1/src/shared/i18n/dictionaries/kk.ts — the Kazakh translation to review

Check every Kazakh string against its English key for:
1. Meaning: mistranslations, missing parts, or text that says something different from English.
2. Naturalness: wording that reads like machine translation or a calque from Russian; suggest the form a Kazakh speaker would actually write on a website.
3. Grammar: case endings, vowel harmony, possessive suffixes, word order.
4. Terminology consistency: the same English term must be translated the same way everywhere (e.g. "prerequisite", "elective", "semester", "project").
5. Orthography: correct Kazakh letters (ә ғ қ ң ө ұ ү һ і), no Latin look-alike characters, no Russian letters where a Kazakh one is needed.

Rules:
- Only report concrete issues, each with the key path, the current kk text, the proposed kk text, and a one-line reason. If a string is fine, do not list it.
- Mark each issue Severity: High (wrong meaning), Medium (unnatural/grammar), Low (style).
- If you are not sure, say "uncertain" rather than guessing.
- Do not edit any file.

Output format (Markdown):
1. One-paragraph overall verdict.
2. Table: | # | Key | Current kk | Proposed kk | Severity | Reason |
3. Terminology table: | English term | kk used | Consistent? |
4. A 3-line summary: total issues per severity.
```

**Complete response (verbatim):**

> **Kazakh review of `kk.ts` (compared against `en.ts`)**
>
> **Overall verdict.** The Kazakh dictionary is in good shape. All 175 lines line up with `en.ts`. Spelling is clean: a Unicode scan found only proper Cyrillic Kazakh letters (ә ғ қ ң ө ұ ү і), no Latin look-alikes inside Kazakh words, and no misplaced Russian-only letters. The ь and э letters appear only in accepted loanwords (мобильді, бэкенд, экран). Core terms are mostly consistent: пререквизит, семестр, жоба, бастапқы код, ҰБТ. Nothing has the wrong meaning, so there are no High issues.
>
> The real problems fall into four groups:
> - **Grammar:** one hard-coded suffix that breaks for some numbers (`education.overview.current`).
> - **Missing meaning:** "state grant" became just "грант".
> - **Inconsistent term:** "unlocks" is rendered three different ways.
> - **Russian-style wording:** a handful of calques that should be smoothed (photo alt text, "Рұқсат" for admission, "Толығырақ терезесі", "Оқытушылық нәтижелері").
>
> The term "elective" does not appear in either file.
>
> **Issues**

| # | Key | Current kk | Proposed kk | Severity | Reason |
|---|---|---|---|---|---|
| 1 | meta.pages["education/map"].description | ҚБТУ пәндерінің бір-біріне тәуелділігінің интерактивті картасы: пререквизиттер және әр пән ашатын курстар. | ҚБТУ пәндерінің бір-біріне қалай тәуелді екенін көрсететін интерактивті карта: пререквизиттер және әр пән ашатын пәндер. | Medium | Two genitives in a row read badly. Everywhere else "course" is "пән", not "курс". |
| 2 | meta.pages.contact.description | Никита Лимен қалай байланысуға болады және сайт құпиялылығыңызды қалай сақтайды. | Никита Лимен қалай байланысуға болатыны және сайттың құпиялылығыңызды қалай қорғайтыны. | Medium | Two finite clauses joined by "және" read like a calque. A description needs the nominalised "-атыны" form. |
| 3 | a11y.newTab | жаңа бетте ашылады | жаңа қойындыда ашылады | Low | A browser tab is "қойынды"; "бет" means page. |
| 4 | home.photoAlt | Никита Лидің қара костюм мен қызыл галстуктағы портреті | Қара костюм киген, қызыл галстук таққан Никита Лидің портреті | Medium | "костюмдағы / галстуктағы" copies the Russian "в костюме". Kazakh uses киген / таққан. |
| 5 | home.role | Fullstack-әзірлеуші · IT студенті | Fullstack-әзірлеуші · CS студенті (or: информатика студенті) | Low | English says CS student. "IT" is broader. |
| 6 | home.intro | …деректер қоры мен REST API-ден бастап… | …дерекқор мен REST API-ден бастап… | Low | "Дерекқор" is the established term. "Деректер қоры" sounds dated. |
| 7 | home.sections.experience | Жұмыс және оқытушылық тәжірибе | Жұмыс пен оқытушылық тәжірибенің хронологиясы | Low | "timeline" is missing, and the timeline section is called "Хронология". |
| 8 | home.sections.projects | Жасаған жобаларым және олардың коды | Жасаған жобаларым және бастапқы коды | Low | Use the same term as projects.source ("Бастапқы код"). |
| 9 | home.pauseMotion | Анимацияны тоқтату | Анимацияны кідірту | Low | Pause is "кідірту"; "тоқтату" means stop. |
| 10 | home.sectionsTitle | Сайтта | Бұл сайтта | Low | A bare locative looks cut off when used as a heading. |
| 11 | education.overview.current | {total} семестрдің {n}-і | {n}-семестр (барлығы {total}) | Medium | The fixed "-і" breaks for some numbers: 2 → екісі, 6 → алтысы, 7 → жетісі. It also reads as "five of eight", not "the fifth". |
| 12 | education.overview.ects | Меңгерілген ECTS | Жинақталған ECTS кредиттері | Low | "Меңгерілген" means mastered, which is odd for credits. Credits are earned (жинақталған). |
| 13 | education.status.completed | Аяқталды | Аяқталған | Low | Match the participle form of the sibling "Жоспарланған". |
| 14 | map.modes.unlocks | Ашады | Ашатын пәндер | Medium | A bare verb ("opens") is used as a mode label. announce.unlocks already says "ашатын пәндер". |
| 15 | map.modeLabel / map.highlighted | Белгілеу / Белгіленді: {n} | Ерекшелеу / Ерекшеленді: {n} | Low | Highlight is "ерекшелеу"; "белгілеу" means mark or tick. |
| 16 | map.graphLabel | …Көрсеткі пернелер пәндер арасында жылжиды, Enter таңдайды, Escape тазартады. | …Бағыттауыш пернелер арқылы пәндер арасында жылжуға болады; Enter — таңдау, Escape — тазарту. | Medium | As written, the keys themselves "move". "Бағыттауыш пернелер" is the usual term for arrow keys. |
| 17 | map.hint | Жылжыту үшін сүйреңіз · Масштаб үшін Ctrl + дөңгелек немесе екі саусақ | Жылжыту үшін сүйреңіз · Масштабтау үшін Ctrl + тінтуір дөңгелегі немесе екі саусақпен қысыңыз | Low | "pinch" is not translated, and "масштаб үшін" lacks a verb. |
| 18 | map.close | Толығырақ терезесін жабу | Мәліметтерді жабу | Low | "Толығырақ терезесі" is a calque of the Russian "окно «Подробнее»". |
| 19 | map.placementTest | Рұқсат пән арқылы емес, диагностикалық тест арқылы беріледі. | Бұл пәнге алдыңғы пән арқылы емес, диагностикалық тест нәтижесі бойынша қабылдайды. | Medium | "Рұқсат" means permission, not admission. The sentence also has no object. |
| 20 | experience.lead | Жұмыс және оқытушылық, ең жаңасынан бастап. | Жұмыс және оқытушылық тәжірибе, ең соңғысынан бастап. | Low | "оқытушылық" cannot stand alone as a noun here. |
| 21 | experience.present | қазір | қазірге дейін | Low | It ends a date range (2024 — …), so it needs "up to now". |
| 22 | experience.teaching.title | Оқытушылық нәтижелері | Оқыту нәтижелері | Medium | It mixes an adjective with a possessive ending. It should be either "оқытушылық нәтижелер" or "оқыту нәтижелері". |
| 23 | experience.teaching.grants | Қазақстанның үздік университеттеріне грантқа түсті | Қазақстанның үздік университеттеріне мемлекеттік грантпен түсті | Medium | "state" is missing. English says state grants. |
| 24 | experience.teaching.legendGrant | Грант | Мемлекеттік грант | Medium | "State" is missing here too (English: "State grant"). |
| 25 | projects.hint | Жайылған көрініс: бөлшектеу үшін парақты нұсқаңыз | Бөлшектелген көрініс: бөліктерге ажырату үшін меңзерді парақтың үстіне апарыңыз | Medium | "Жайылған" means spread out, not exploded. "Нұсқаңыз" means point at, not hover. |
| 26 | beyond.offersTitle | Ресей университеттерінен шақырулар | Ресей университеттерінің ұсыныстары | Low | Offers are "ұсыныстар"; "шақыру" means invitation. |
| 27 | plans.lead | ҚБТУ студентінен бигтех инженеріне дейінгі менің бағытым. | ҚБТУ студентінен ірі технологиялық компания инженеріне дейінгі жолым. | Low | "бигтех" is slang, and "менің" is redundant next to the possessive "-ым". |
| 28 | plans.sections.shortTerm | Жақын арада | Қысқа мерзімді | Low | Make it parallel with "Ұзақ мерзімді". |
| 29 | contact.stamp.title | Сызба мөртабаны | Негізгі жазба (uncertain) | Low | The drafting term for a title block (ГОСТ "основная надпись") is usually "негізгі жазба". "Мөртабан" means a seal. Uncertain, because a stylised "stamp" may be what the design intends. |
| 30 | contact.stamp.location | Қала | Орналасқан жері | Low | The value includes the country ("Алматы, Қазақстан"), so the label "Қала" (city) is too narrow. |
| 31 | contact.privacy[1] | …тек таңдалған тіл мен тақырып сақталады. | …тек сіз таңдаған тіл мен тақырып сақталады. | Low | "your chosen" is lost. Also "сіз таңдаған" sounds more natural. |
| 32 | notFound.home | Басты бетке | Басты бетке өту | Low | A button needs a verb, as in "Негізгі мазмұнға өту". |

> Possible issue: a11y.darkTheme "Қараңғы тақырып" uses "тақырып" (topic) for a UI theme, which comes from Russian. Android's Kazakh localisation uses it too, so I left it as is. "Қараңғы режим" is an alternative.
>
> **Terminology**

| English term | kk used | Consistent? |
|---|---|---|
| prerequisite | пререквизит(тер) | Yes |
| course / subject | пән (everywhere) / курс (only map meta description) | No: fix #1 |
| unlocks | ашатын курстар / Ашады / ашатын пәндер | No: fix #1, #14 |
| semester | семестр, {n}-семестр | Yes |
| project | жоба | Yes |
| elective | — (not in dictionary) | N/A |
| source code | бастапқы код / "олардың коды" | Mostly: fix #8 |
| stack | технологиялар | Yes |
| highlight | белгілеу / белгіленді | Yes internally, but wrong word (#15) |
| theme | тақырып | Yes |
| teaching | оқытушылық | Yes |
| state grant | грант (no "мемлекеттік") | No: fix #23, #24 |
| extracurricular | сабақтан тыс іс-шаралар | Yes |
| UNT | ҰБТ | Yes |
| On this page | Осы бетте | Yes |
| hobbies | хоббилер | Yes |

> **Summary**
> - High: 0
> - Medium: 11 (#1, 2, 4, 11, 14, 16, 19, 22, 23, 24, 25)
> - Low: 21 (one of them, #29, uncertain)
>
> No files were edited.

**Evaluation:**
- **Accepted (10):** #1, #3, #4, #9, #14, #19, #22, #23, #24, #25. These are the real meaning and grammar problems. The most important one is "state grant": without "мемлекеттік", the Kazakh page said less than the Russian and English ones. Applied in `kk.ts` with one script that checks each old string occurs exactly once.
- **Corrected (1):** #11. The problem is real (a fixed "-і" suffix breaks for 2, 6, 7), but I didn't like brackets in a progress card, so I used `{n}-семестр, барлығы {total}` → "5-семестр, барлығы 8".
- **Rejected:** #5. My programme is "Computer Technology and Software", which is closer to IT than to CS, so "IT студенті" stays (the English string should probably say IT too). #29 is marked uncertain by the agent itself, and the blueprint design intends a "stamp". The other Low items are style; I left them for a later pass so I don't risk new mistakes right before the deadline.
- **Verified:** `tsc` 0 errors; `vitest` 127/127 passed (includes "kk has exactly the keys of en" and "Kazakh dictionary uses Kazakh-specific letters"); new build: 28 pages, 169 files; `out/kk/experience/index.html` contains "Мемлекеттік грант". Evidence: `docs/testing/evidence/unit-2026-12-03-after-kk-review.txt`, screenshot `mobile-kk-education.png`.

## Exchange 10 — Review: pre-release security and dependability check of the hosting config
**Tool/model:** Claude (Anthropic) agent with a general-purpose subagent, Claude Opus 5.5 · **Date:** 2026-12-03, 23:40 (UTC+5) · **TODO:** 11.1 (release), T6 security review · **SPEC:** NFR-05, AC-14
**Context given:** `public/.htaccess`, `next.config.ts`, the built `site.zip`; hosting facts (InfinityFree, Apache, proxy, free subdomain with the system SSL certificate).

**Exact prompt (verbatim):**
```text
You are reviewing the release configuration of a static personal website before it is uploaded to InfinityFree (free shared Apache hosting, static files only, site served behind InfinityFree's proxy; free subdomain nikita-dev.page.gd with the host's system-wide SSL certificate). The site is a Next.js 16 static export (`output: "export"`, trailingSlash) in three languages (/kk/, /ru/, /en/) with one global /404.html.

Read:
- /mnt/user-data/uploads/tsis-1/public/.htaccess
- /mnt/user-data/uploads/tsis-1/next.config.ts

Answer these questions with concrete evidence from the files (quote the line):
1. HTTPS: will the HTTP→HTTPS redirect work behind a proxy that terminates TLS and sets X-Forwarded-Proto? Can it cause a redirect loop?
2. Error handling: does every unknown URL get the trilingual 404 page with status 404 (graceful failure)?
3. Encoding: is UTF-8 declared so that Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly?
4. Information leakage: is directory listing disabled? Are any source maps, dotfiles or build artifacts exposed?
5. Security headers: which headers are set (HSTS, X-Content-Type-Options, Referrer-Policy, frame protection, CSP)? Are they safe if mod_headers is missing on the host? Is HSTS appropriate on a free subdomain the student does not own?
6. Anything in next.config.ts that would break on static Apache hosting.

Rules: do not edit files; mark anything you cannot confirm from the files as "needs verification on the live host" and give the exact curl command that would verify it. Rank findings High / Medium / Low.

Output (Markdown): a table | # | Question | Verdict (OK / Issue / Needs verification) | Evidence (quoted line) | Recommendation |, then a list of the curl commands to run after deploy, then a 2-line overall verdict.
```

**Complete response (verbatim):**

> **Release config review: `public/.htaccess` and `next.config.ts` (InfinityFree, nikita-dev.page.gd)**
>
> The config is mostly correct. Nothing in the files will break the site. The biggest uncertainties are how InfinityFree's proxy and Apache build will treat these lines, and only the live host can confirm that.
>
> Besides the two files, I checked the built `site.zip` (203 files, read-only). Its `.htaccess` is byte-identical to `public/.htaccess`. It has 0 `*.map` files. `404.html` has `meta charSet="utf-8"`, `noindex`, and all three languages ("Бет табылмады" / "Страница не найдена" / "not found"). The root `index.html` is a static language chooser (`/kk/`, `/ru/`, `/en/`) with no JS redirect. Nothing was edited.

| # | Question | Rank | Verdict | Evidence (quoted line) | Recommendation |
|---|---|---|---|---|---|
| 1a | HTTPS redirect behind a TLS-terminating proxy | High (core requirement) | Needs verification on the live host | L9 `RewriteCond %{HTTPS} off`, L10 `RewriteCond %{HTTP:X-Forwarded-Proto} !https`, L11 `RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]` | The two conditions are ANDed, so it redirects only when Apache sees plain HTTP **and** the proxy did not report https. This is the right pattern. The query string is kept, because mod_rewrite appends it when the target has no `?`. Confirm the proxy really sends `X-Forwarded-Proto: https` (curl #1–#3). |
| 1b | Redirect loop? | High | OK, by logic | Same L9–L11 | A request reported as `https` never matches L10, so there is no loop. A loop is only possible if the proxy sends no XFP header (or a different one) on HTTPS requests. In that case the browser shows ERR_TOO_MANY_REDIRECTS, which curl #3 detects. Fallback if that happens: delete L7–L11 and turn on InfinityFree's own HTTPS option in its panel. |
| 1c | Folder URL without trailing slash (side effect of `trailingSlash: true`) | Medium | Needs verification on the live host | next.config L6 `trailingSlash: true`; `.htaccess` has no `DirectorySlash` / slash rule | Apache mod_dir adds the slash with a 301. Apache only sees HTTP behind the proxy, so it may build `Location: http://…/kk/experience/`. That gives an https→http→https chain with a plaintext hop (two hops, not a loop). Internal Next links already end in `/`, so this mostly hits hand-typed or external links. Check with curl #4. If the Location is `http://`, add `RewriteCond %{REQUEST_FILENAME} -d` + `RewriteRule ^(.*[^/])$ https://%{HTTP_HOST}/$1/ [L,R=301]` before mod_dir runs. |
| 2a | Unknown URL → trilingual 404 with status 404 | High | OK in config; status needs verification on the live host | L3 `ErrorDocument 404 /404.html`; next.config L9 `experimental: { globalNotFound: true }` (zip has `404.html`, 8525 B, three languages) | A local-path ErrorDocument keeps the 404 status. All asset paths in 404.html are root-absolute (`/_next/static/...`), so it renders at any depth (e.g. `/kk/x/y/`). Free hosts sometimes replace error pages with their own, so check with curl #5–#6. |
| 2b | 403 mapped to the 404 page | Low | Issue (minor) | L5 `ErrorDocument 403 /404.html` | The page says "not found" but the status stays **403**. It also hides real 403s, such as a request for `/.htaccess`. That's acceptable; just don't describe it as a 404 in the report. |
| 2c | Soft-404 duplicates | Low | Issue (minor) | Build output has `404/index.html` and `_not-found/index.html` | `/404/` and `/_not-found/` return **200**. Both have `noindex`, so the impact is small. Optionally delete them from `out/` before upload. |
| 3 | UTF-8 for Kazakh letters | Low | OK | L1 `AddDefaultCharset UTF-8`; HTML has `<meta charSet="utf-8"/>` | It's declared both in the header (text/html and text/plain, which also covers the RSC `*.txt` payloads) and in the markup. Kazakh letters (ә ғ қ ң ө ұ ү һ і) will render correctly. Check the header with curl #7. |
| 4a | Directory listing | Medium | OK in config; needs verification on the live host | L2 `Options -Indexes` | This is correct. If the host's `AllowOverride` blocks `Options`, Apache returns **500 for the whole site**. That's unlikely on InfinityFree, but curl #8 will catch it (it should give 404/403, not 500, and never "Index of"). |
| 4b | Source maps / dotfiles / build artifacts | Medium | OK for maps; dotfile needs verification on the live host | `.htaccess` has no `<Files>`/`FilesMatch` deny; zip has 0 `.map` files | `.htaccess` is protected only by Apache's global `.ht*` deny (curl #9). The `__next.*.txt` / `index.txt` files are RSC payloads that client-side navigation needs. They only contain public page content, so they're fine. `_next/<buildId>` exposes just a build ID. **Do not upload `site.zip` or `out/` as a folder into `htdocs`.** Upload the *contents* of `out/` (curl #10). |
| 5a | HSTS | Medium | Issue | L15 `Header always set Strict-Transport-Security "max-age=31536000"` | It correctly leaves out `includeSubDomains` and `preload`; both would be wrong on `page.gd`, which the student doesn't own. But it pins only this one host for 1 year. The certificate and subdomain are controlled by InfinityFree, so if their SSL breaks or the subdomain lapses, returning visitors are hard-locked out. Use a short value (e.g. `max-age=86400`) for a coursework site. |
| 5b | X-Content-Type-Options / Referrer-Policy | Low | OK | L16 `"nosniff"`, L17 `"strict-origin-when-cross-origin"` | These are safe. `nosniff` doesn't affect the `.txt` RSC files because Next loads them with `fetch`, not as scripts. |
| 5c | Frame protection | Low | OK (modern) / minor gap | L18 `Content-Security-Policy "frame-ancestors 'none'"` | This works in all current browsers. You could add `Header always set X-Frame-Options "DENY"` for very old browsers. |
| 5d | CSP | Low | Issue (minor) | L18 is the only CSP directive | There is no `default-src`/`script-src`, so it gives no XSS protection. Risk is low on a static site with no user input. A full CSP would need `'unsafe-inline'` because Next injects inline scripts, so documenting this as an accepted limitation is fine. `Permissions-Policy` is also missing. |
| 5e | Safe without mod_headers? | Medium | OK (fails safe), but needs verification on the live host | L14 `<IfModule mod_headers.c>` … L19 `</IfModule>` | If the module is missing, Apache skips the block and the site still works, but then **no** security headers are sent at all. The proxy may also strip them. Confirm with curl #11. |
| 6a | `output: "export"` / `images.unoptimized` | Low | OK | L5 `output: "export"`, L7 `images: { unoptimized: true }` | Both are required for static hosting. The config has no `headers()`/`redirects()`/`rewrites()`/middleware (export would ignore them), which is correct. |
| 6b | No `basePath`/`assetPrefix` | Medium | OK, with a condition | Neither key is in next.config | Assets are root-absolute (`/_next/...`), so the site **must** be served from the domain root. Put the contents of `out/` directly into `htdocs/`. |
| 6c | `experimental.globalNotFound`, `turbopack.rules` | Low | OK | L9, L10–L17 | `globalNotFound` produced `404.html` as intended, but the flag is experimental, so re-check the output after any Next upgrade. The Turbopack rules only run at build time and don't affect hosting. |
| 7 | (Extra) Caching | Low | Not set | `.htaccess` has no `mod_expires` / `Cache-Control` | This is optional. Long-term caching for `/_next/static/` (hashed file names), e.g. `Cache-Control: public, max-age=31536000, immutable`, would help Lighthouse scores. |

> **curl commands to run after deploy**

```bash
H=nikita-dev.page.gd
# 1  HTTP → HTTPS: expect 301 + Location: https://nikita-dev.page.gd/kk/
curl -sI "http://$H/kk/" | grep -iE '^HTTP|^location'
# 2  HTTPS serves directly: expect 200, no Location
curl -sI "https://$H/kk/" | grep -iE '^HTTP|^location'
# 3  No loop: expect "200 1" (final code, one redirect); an error or >1 redirect means a loop
curl -sL --max-redirs 5 -o /dev/null -w '%{http_code} %{num_redirects}\n' "http://$H/"
# 4  Trailing-slash redirect must not go to http://
curl -sI "https://$H/kk/experience" | grep -iE '^HTTP|^location'
# 5  Unknown URL: expect 404 status
curl -s -o /dev/null -w '%{http_code}\n' "https://$H/kk/does-not-exist/"
# 6  Body is OUR trilingual page, not the host's
curl -s "https://$H/no/such/page" | grep -oE 'Бет табылмады|Страница не найдена|not found' | sort -u
# 7  Charset header: expect Content-Type: text/html; charset=UTF-8
curl -sI "https://$H/kk/" | grep -i '^content-type'
# 8  No directory listing: expect 403/404 (not 500), and grep prints 0
curl -s -o /dev/null -w '%{http_code}\n' "https://$H/images/"; curl -s "https://$H/images/" | grep -c 'Index of'
# 9  .htaccess not readable: expect 403 (shown with the 404 page)
curl -s -o /dev/null -w '%{http_code}\n' "https://$H/.htaccess"
# 10 No stray artifacts uploaded: expect 404 for each
for p in site.zip out/ next.config.ts package.json .env; do printf '%s ' "$p"; curl -s -o /dev/null -w '%{http_code}\n' "https://$H/$p"; done
# 11 Security headers present (proves mod_headers works and the proxy doesn't strip them)
curl -sI "https://$H/kk/" | grep -iE 'strict-transport|x-content-type|referrer-policy|content-security'
# 12 Charset on RSC payloads (Kazakh text in client navigation)
curl -sI "https://$H/kk/index.txt" | grep -i '^content-type'
```

> **Overall verdict.** The config is correct for a static Next export on InfinityFree. The HTTPS rule can't loop as long as the proxy sends `X-Forwarded-Proto`, there's a global 404 page, UTF-8 is set, there's no listing, there are no source maps, and the headers fail safe. It's ready to deploy once curl #1–#11 pass.
> Two changes are recommended before release: cut HSTS `max-age` to a short value (e.g. 86400), because the student doesn't control `page.gd` or its certificate, and check that the no-slash URL redirect (curl #4) doesn't go through `http://`. Everything else is Low.

**Evaluation:**
- **Accepted (5a):** I agree with the HSTS point. I don't own `page.gd`, and the certificate is InfinityFree's, so a one-year pin could lock visitors out if the host breaks. I changed `max-age=31536000` → `max-age=86400` in `public/.htaccess` and in `out/.htaccess`, and built a new upload archive `site-release.zip` (169 files). Verified with `unzip -p site-release.zip .htaccess | grep Strict` → `max-age=86400`.
- **Accepted as a test (1–4, 11):** the 12 curl commands became the post-deploy checklist D-01…D-10 in chapter 10. They can only run once the host's File Manager/FTP works again.
- **Corrected (4b):** the agent says not to upload `site.zip`. The File Manager's *Upload & Unzip* unpacks the archive into `htdocs/`, so uploading the zip is fine, but I must delete the zip afterwards. I added this step to the release record.
- **Rejected (5d, full CSP):** a full `script-src` CSP needs `'unsafe-inline'` for the inline scripts Next.js injects, so it would add complexity without real protection on a static site with no user input. Kept as a documented limitation (same reasoning as review finding F-18).
- **Checked myself:** the agent counted 203 files in `site.zip`, but my own `zipfile` count of `out/` gives 169 files. The difference is the directory entries inside the old zip, so it does not change any conclusion.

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
The AI saved me the most time on the parts that are boring but big: writing the same text in three languages, setting up tests and keeping the folder structure clean. The plan from the first exchange also helped a lot, because after that I could ask for "task 4.2" instead of explaining everything again. I had to correct it mostly on facts and on the real environment: it did not know my courses or the company name, it assumed the local server works like Apache, and some review suggestions were wrong (F-04, F-17, the course code). Next time I would give the full context from the start (sources, constraints, what "done" means) instead of short messages in Russian, and I would save the exact prompts right away, not only summaries.
