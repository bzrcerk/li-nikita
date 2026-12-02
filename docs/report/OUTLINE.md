# OUTLINE.md — how to write every deliverable

For the `doc-writer` agent. Requirements checklist: `REQUIREMENTS.md`. Facts: `../CONTENT.md`, `../SPEC.md`, `../AI_LOG.md`, the repo and `git log`.
Language of all documentation: **English**. Tone: concise, factual, engineering. Tables over prose.

## 0. Ground rules (no fabrication)
- Every claim must be traceable to the repo, a command output, a screenshot or a file in `docs/`.
- Things only the student can provide → write `[[STUDENT: …]]` and continue. Never invent them:
  teacher checkpoint feedback, manual tester's name/results, screenshots, InfinityFree URL, launch date, personal reflection opinions, accepted/rejected reasoning if not recorded.
- Test results are written only after the test was actually run. Run automated ones yourself and paste real output (trimmed).
- AI evidence = verbatim prompts/responses from exported chats in `docs/ai/raw/`. Don't paraphrase prompts.
- `npm run check:docs` (see §9) must find zero `[[STUDENT` before submission.

## 1. File layout to create
```
docs/
  report/
    01_Report.md            ← main report (source of 01_Report.pdf)
    sections/               ← optional: one file per chapter, concatenated at build
  design/
    sitemap.md
    wireframes.md           ← ASCII low-fi wireframes, desktop + mobile
    architecture.md
    decisions.md            ← ADR-01, ADR-02…
  diagrams/
    use-case.mmd  sequence-language-switch.mmd  component.mmd   (+ rendered .svg)
  privacy/
    content-inventory.md  risk-assessment.md
  testing/
    test-plan.md  traceability.md  user-testing.md  security-review.md
    evidence/               ← screenshots, lighthouse JSON/HTML, command logs
  ai/
    raw/                    ← exported chats, untouched
    03_AI_Evidence.md
    agentic-review.md
  launch/
    launch-evidence.md  reflection.md  screenshots/
  presentation/
    slides.md               ← Marp source of 05_presentation.pptx
submission/
  01_Report.pdf  03_AI_Evidence.pdf  04_Demo.txt  05_presentation.pptx
LICENSES.md  README.md
```

## 2. 01_Report.md — chapter structure
Cover: title "TSIS #01 — Vibe-Coded Personal Website", student name, KBTU, course Software Engineering, date, public URL, repo URL, vibe-coding platform + models.

| # | Chapter | Covers | Built from |
|---|---|---|---|
| 1 | Introduction | goal, audience, scope, exclusions, platform used | SPEC §1 |
| 2 | Requirements | FR table, NFR table, user stories + AC | SPEC §3–5 (copy, keep IDs) |
| 3 | Agile plan | backlog (MoSCoW), iterations with dates, checkpoint change log | SPEC §6, TODO.md, `git log` |
| 4 | Content, privacy & ethics | inventory summary, classification, risk assessment, contact method | `privacy/*` |
| 5 | Design | sitemap, wireframes, diagrams, architecture, i18n mechanism, storage, decisions, reuse & licenses | `design/*`, `diagrams/*`, LICENSES.md |
| 6 | Implementation | stack, FSD structure, repo map, initial prompt & first output (summary + pointer to AI evidence), cleanup done, commit history stats | repo, AGENTS.md, AI_LOG |
| 7 | Multilingual & accessibility | how kk/ru/en are complete, metadata, lang attr, UTF-8, Kazakh glyph check, a11y features | code, i18n-checker report |
| 8 | Testing & quality | test plan, executed tests, traceability, automated results, user testing, defects & fixes, security review | `testing/*` |
| 9 | AI workflow & agentic review | AI-use table, context engineering, review findings accepted/corrected/rejected | `ai/*` |
| 10 | Deployment & launch | hosting steps, URL, commit, tag, date, screenshots, hosting limitations | `launch/launch-evidence.md` |
| 11 | Reflection | 400–600 words | `launch/reflection.md` |
| A | Appendices | full diagram sources, Lighthouse reports, glossary | — |

Target length: 15–25 pages. Each chapter starts with one sentence linking it to its task (T1…T8).

## 3. Templates

### 3.1 Content inventory (`privacy/content-inventory.md`)
| ID | Item | Page | kk | ru | en | Type (text/photo/icon/link/cert) | Source | Owner | License / permission | Class (public/private/omitted) |
|---|---|---|---|---|---|---|---|---|---|---|
| CI-01 | Name | Home | ✓ | ✓ | ✓ | text | self | Nikita Li | own | public |
Include design reference sources ("inspiration only, no assets reused"). Include: every text block, fonts, icons, favicon, photos, external links, third-party logos. Omitted items (phone, DOB, address, grades, citizenship, car) listed too with reason.

### 3.2 Risk assessment (`privacy/risk-assessment.md`)
| Risk | Example in this project | Likelihood | Impact | Mitigation | Status |
Rows required: oversharing · copyright · false claims · bias in AI-generated text · account security (GitHub, InfinityFree, email 2FA) · translation errors · contact spam.

### 3.3 Architecture (`design/architecture.md`)
Sections: overview (static export → Apache) · FSD layers table (layer, purpose, slices) · routing (`app/(root)`, `app/[lang]/…`, generateStaticParams) · navigation model · **language switching** (URL segment = source of truth, switcher swaps segment, localStorage `lang`, root redirect order) · **storage** (no DB; content in TS modules; only `lang` + `theme` in localStorage) · theming (tokens) · build & deploy pipeline.

### 3.4 Design decisions (`design/decisions.md`) — ADR format, ≥ 2
```
## ADR-01 Static export instead of server rendering
Context · Options considered · Decision · Consequences (+/−) · Trade-off
```
Candidates: ADR-01 static export (required by InfinityFree) · ADR-02 URL-prefix i18n with typed dictionaries vs next-intl library · ADR-03 FSD vs flat components · ADR-04 self-hosted fonts vs Google Fonts · ADR-05 no contact form (links only) vs PHP mail form.

### 3.5 Diagrams (Mermaid, editable)
- `use-case.mmd` — actors: Visitor, Recruiter, Teacher, Student-Admin(deploys); use cases: view sections, switch language, toggle theme, open project link, contact, deploy release. Mermaid has no native use-case diagram → use `flowchart LR` with actor nodes and rounded use-case nodes, **or** PlantUML `usecase.puml`.
- `sequence-language-switch.mmd` — `sequenceDiagram`: User → LanguageSwitcher → localStorage → Next Router → Apache → static HTML.
- `component.mmd` — `flowchart TB` with subgraphs per FSD layer showing real slices and allowed dependencies. Must match the actual `src/` tree (generate from `ls src/*`).
Render: `npx -y @mermaid-js/mermaid-cli -i docs/diagrams/X.mmd -o docs/diagrams/X.svg`.

### 3.6 Wireframes (`design/wireframes.md`)
ASCII boxes in code blocks, one desktop (≈ 80 cols) and one mobile (≈ 32 cols) per key page: Home, Education, Projects, Contact; plus mobile menu open state. Label regions (header, nav, switcher, h1, content, footer).

### 3.7 Test plan & results (`testing/test-plan.md`) — ≥ 12, aim for 16+
| TC | Category | Linked AC | Steps | Expected | Actual | Result | Evidence |
|---|---|---|---|---|---|---|---|
Required categories (≥ 1 each): navigation · language switching · responsive · links · forms (n/a → test contact links / mailto instead, state why) · accessibility · browser compatibility · error handling (404) · deployed-site checks · security (HTTPS redirect, no phone in source).
Automated tools (run them, save output to `evidence/`):
- `npm run build`, `npm run lint`, `npx tsc --noEmit`
- Playwright e2e (nav, lang switch, mobile viewport, 404) — `npx playwright test`
- `npx -y linkinator https://<url> --recurse` — broken links
- `npx -y lighthouse https://<url>/en/ --only-categories=accessibility,performance,best-practices,seo --output=html --output-path=docs/testing/evidence/lh-en.html` (also kk, ru, mobile)
- `npx -y html-validate "out/**/*.html"`
- `grep -rnE '\+7|wa\.me' out/` — privacy check (must be empty)

### 3.8 Traceability (`testing/traceability.md`)
| AC | User story | Requirement(s) | Implemented in (file) | Test(s) | Result |
Every AC-xx from SPEC must appear. No empty "Test" cell.

### 3.9 User testing (`testing/user-testing.md`)
Tester (first name/role only, with consent) · device/browser · tasks given (5–6: find subjects of semester 3, switch to Kazakh on Projects, open GitHub, find contact, use on phone, find privacy statement) · observations · defects (DEF-xx) · fix commit · retest result.

### 3.10 Security & dependability (`testing/security-review.md`)
Rows: HTTPS & redirect · input validation (no user input; external links) · secrets (none; `.env` ignored; git history scan `git log -p | grep -iE "password|token|secret"`) · authentication (not implemented — justify) · graceful failure (404, JS disabled → links, offline fonts fallback) · dependencies (`npm audit`) · backup (GitHub + release tag + zip of `out/`).

### 3.11 Agentic review (`ai/agentic-review.md`)
Run `reviewer` agent; paste its findings. Then table:
| Finding | Decision (accepted / corrected / rejected) | Reason | Evidence (commit / test / doc) |
Need ≥ 3 accepted, 1 corrected (agent's fix was partly wrong → you adjusted), 1 rejected (with justification). Decisions marked `[[STUDENT: confirm]]` until the student confirms.

### 3.12 AI evidence (`ai/03_AI_Evidence.md`)
Intro: platform(s), models, period. Then ≥ 6 exchanges, one per phase (planning, implementation, testing, debugging, refactoring, review):
```
## Exchange N — <phase> — <date> — <tool/model>
### Context provided   (files, requirements, constraints given → shows context engineering)
### Exact prompt       (verbatim)
### Response           (complete; long code may be trimmed with "…" + commit link)
### Evaluation         output used · problems found · changes made · verification sources
```
Exchange 1 must include the **exact initial prompt** and the **first usable output**.

### 3.13 Launch evidence (`launch/launch-evidence.md`)
Public URL · final commit hash (`git rev-parse HEAD`) · tag (`v1.0.0`) · launch date · upload method (FTP/File Manager) · SSL status · screenshots list (desktop + mobile × kk/ru/en) · post-deploy checks table · hosting limitations (InfinityFree: no Node, inode/file limits, daily hits limit, possible suspension/latency, no custom email, interstitial/ads policy if any, SSL renewal).

### 3.14 Reflection (`launch/reflection.md`) — 400–600 words, count with `wc -w`
Paragraphs: (1) first prompt vs final product — what changed and why · (2) what was verified and how · (3) what AI did well / badly · (4) remaining limitations · (5) next improvement.
Agent writes a **draft from facts** with `[[STUDENT: personal opinion]]` markers; student rewrites in own voice.

## 4. 04_Demo.txt (plain text, UTF-8)
```
Student: Nikita Li
Project: TSIS #01 — Vibe-Coded Personal Website
Public URL: https://<subdomain>/
Languages: https://<subdomain>/kk/  /ru/  /en/
Repository: https://github.com/<user>/<repo>
Vibe-coding platform: Claude Code (Anthropic), Claude.ai — models: <names>
Final commit: <full hash>   Tag: v1.0.0   Launch date: 2026-12-0X
Test credentials: none (no login implemented)
Known limitations:
- …
```

## 5. 05_presentation.pptx — 8–10 slides (Marp source `presentation/slides.md`)
1 Title (name, URL, QR optional) · 2 Goal & audience · 3 Requirements snapshot (counts: FR/NFR/US/AC) · 4 Design: sitemap + component diagram · 5 Development history timeline (iterations, checkpoints, commits) · 6 Key features (3 languages, responsive, dark mode, a11y, FSD) · 7 AI workflow (exchanges, review accepted/corrected/rejected) · 8 Testing results (N tests, pass rate, Lighthouse scores) · 9 Challenges & fixes · 10 Summary, limitations, next steps.
Build: `npx -y @marp-team/marp-cli docs/presentation/slides.md --pptx -o submission/05_presentation.pptx` (add `--pptx-editable` if LibreOffice is installed). Use rendered SVG/PNG diagrams and screenshots.

## 6. README.md (repo root)
Project summary · live URL · screenshots · stack · setup (`npm i`, `npm run dev`) · scripts · structure (FSD tree) · i18n how-to (add a key/language) · deploy steps · docs index (links to all files above) · license (code: MIT or "all rights reserved", content: own) · credits (fonts SIL OFL 1.1, Next.js MIT, Tailwind MIT).

## 7. LICENSES.md
Table: component · version · license · URL · how used. Generate deps with `npx -y license-checker --production --summary`. Include fonts (SIL OFL 1.1), Lucide (ISC), Ionicons via react-icons (MIT), any copied snippet. Every package installed must have the user's approval noted.

## 8. Building the PDFs
1. Render diagrams to SVG (§3.5).
2. `npx -y md-to-pdf docs/report/01_Report.md` → move to `submission/01_Report.pdf`
   (or `pandoc docs/report/01_Report.md -o submission/01_Report.pdf --pdf-engine=xelatex -V mainfont="DejaVu Sans" --toc` — needed for Kazakh glyphs in examples).
3. Same for `docs/ai/03_AI_Evidence.md` → `submission/03_AI_Evidence.pdf`.
4. Open each PDF and check: images present, tables not cut, Cyrillic/Kazakh render, page numbers.

## 9. Final checks
- `grep -rn "\[\[STUDENT" docs/` → empty
- every box in `REQUIREMENTS.md` ticked, each with a pointer to the report section
- file names in `submission/` exactly: `01_Report.pdf`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`
- reflection 400–600 words · ≥ 12 tests · ≥ 6 exchanges · ≥ 8 FR · ≥ 6 NFR · ≥ 6 US · 3/1/1 review decisions
- no passwords anywhere (`grep -rniE "password|passwd|ftp.*pass" docs submission`)
