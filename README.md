# Nikita Li — personal website (TSIS #01)

A static, trilingual (**Қазақша / Русский / English**) personal website of Nikita Li, a Computer Technology and Software student at KBTU (2024–2028) and a fullstack developer. It is built as the TSIS #01 project for the Software Engineering course: a vibe-coded website with verifiable engineering evidence (requirements → design → code → tests → review → deployment).

| | |
|---|---|
| **Live site** | https://nikita-dev.page.gd (InfinityFree, HTTPS) · `/kk/` · `/ru/` · `/en/` |
| **Repository** | https://github.com/bzrcerk/li-nikita |
| **Vibe-coding platform** | Claude Code (Anthropic CLI) and Claude.ai. Model: Claude Opus 5.5 |
| **Status** | Feature-complete. First deploy delayed by an InfinityFree incident on 2026-12-03 (see `docs/launch/launch-evidence.md`) |

## Features
- **Three languages, complete:** every page, the navigation, buttons, metadata, the 404 page and alt text exist in kk/ru/en. A missing translation is a **compile error**, because the dictionaries are typed. The URL prefix (`/kk/`, `/ru/`, `/en/`) is the source of truth. The switcher keeps the current page, and `/` redirects by saved choice → browser language → English, with plain links when JavaScript is off.
- **Pages:** Home, Education (KBTU, program 6B06102, school, languages, all 8 semesters of subjects), an interactive **prerequisite map**, Experience (timeline), Projects (exploded "blueprint" drawing sheets), Beyond code, Plans, Contact (with a privacy statement), and a trilingual 404.
- **Prerequisite map:** plain SVG with no graph library. You can select a course, switch between Prerequisites and Unlocks, search in three languages (Kazakh letters folded), zoom/pan/reset, use the keyboard, and open a text list view.
- **Blueprint design system:** light and dark themes from CSS tokens, the theme remembered without a flash, CSS scroll-driven parallax, and everything static under `prefers-reduced-motion`.
- **Accessibility:** a skip link, one `<h1>` per page, landmarks, visible focus, a focus trap in the mobile menu, `aria-live` announcements, a pause control for the marquee (WCAG 2.2.2) and Label-in-Name switcher links.
- **Privacy by design:** no phone number, address, date of birth, grades or documents. No cookies, analytics or third-party scripts. Only `lang` and `theme` are stored in `localStorage`.

## Stack
Next.js 16 (App Router, `output: "export"`) · React 19 · TypeScript 5 (strict, `noUncheckedIndexedAccess`) · Tailwind CSS 4 (CSS-first tokens) · Feature-Sliced Design · self-hosted Onest and JetBrains Mono fonts · Lucide, Ionicons and Simple Icons via `react-icons` · Vitest · Playwright · html-validate · linkinator · Lighthouse.

## Getting started
```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run build` | Static export to `out/`, which is what gets uploaded |
| `npm run lint` | ESLint, including the FSD layer and import rules |
| `npm run typecheck` | `tsc --noEmit` (also catches missing translations) |
| `npm test` | Vitest unit tests (`tests/unit`): graph logic, i18n, data integrity, privacy scan |
| `npm run preview` | Serves `out/` on :4173 with Apache-like rules (`serve.json`) |
| `npm run test:e2e` | Playwright e2e on desktop and mobile profiles against the static export (run `build` first) |
| `npm run check:html` | html-validate over every exported page |
| `npm run check:links` | linkinator crawl of the local preview |
| `npm run check:lighthouse` | Lighthouse report for `/en/` → `docs/testing/evidence/` |
| `npm run check:content` | Fails if any `TODO_CONTENT` placeholder is left in `src/` |

## Project structure (Feature-Sliced Design)
```
app/                        Next.js routing only (thin)
  (root)/                   "/" language chooser + client redirect
  [lang]/                   localized root layout and pages (generateStaticParams, dynamicParams = false)
  global-not-found.tsx      trilingual 404 → out/404.html
src/
  app/        global styles and design tokens
  pages/      home, education, experience, projects, beyond, plans, contact, choose-language, not-found
  widgets/    site-header, site-footer, prerequisite-map
  features/   switch-language, toggle-theme, course-search, graph-mode-toggle, graph-zoom
  entities/   education, subject, experience, project, activity, contact
  shared/     i18n (config, typed dictionaries), config, ui (Container, Section, Icon…), lib (fill)
tests/
  unit/       Vitest
  e2e/        Playwright
public/       .htaccess (HTTPS, 404/403, UTF-8, security headers), images
```
Layers import only downward (app → pages → widgets → features → entities → shared). Slices are imported only through their `index.ts`. Both rules are enforced by `no-restricted-imports` in `eslint.config.mjs`.

## i18n how-to
- **Add a UI string:** add the key to `src/shared/i18n/dictionaries/en.ts`, then to `ru.ts` and `kk.ts`. `tsc` fails until all three have it.
- **Add content:** entities use `Localized<T> = Record<"kk" | "ru" | "en", T>`, so a missing language does not compile.
- **Add a language:** extend `locales` in `src/shared/i18n/config.ts` and add a dictionary. Static params, hreflang and the switcher pick it up automatically.

## Deploy (InfinityFree)
1. `npm run build`, then `npm test && npm run test:e2e`.
2. Upload the **contents** of `out/` (including the hidden `.htaccess`) into `htdocs/`, using the File Manager → *Upload & Unzip* with a zip of `out/`, or FTP (FileZilla, host `ftpupload.net`).
3. Check `https://nikita-dev.page.gd/`: the redirect, all three languages, `/en/nope/` → 404, Kazakh glyphs.
Credentials are never stored in the repository.

## Documentation
| Topic | File |
|---|---|
| Course requirements · report outline | `docs/report/REQUIREMENTS.md` · `docs/report/OUTLINE.md` |
| Main report (source of `01_Report.pdf`) | `docs/report/01_Report.md` |
| Requirements baseline (FR/NFR/US/AC) | `docs/SPEC.md` |
| Content source of truth and privacy classes | `docs/CONTENT.md` |
| Content inventory · risk assessment | `docs/privacy/content-inventory.md` · `docs/privacy/risk-assessment.md` |
| Sitemap · wireframes · architecture · ADRs | `docs/design/sitemap.md` · `wireframes.md` · `architecture.md` · `decisions.md` |
| Diagrams (Mermaid sources) | `docs/diagrams/*.mmd` |
| Test plan · traceability · security · user testing | `docs/testing/*.md`, raw outputs in `docs/testing/evidence/` |
| AI-use log · AI evidence · agentic review | `docs/AI_LOG.md` · `docs/ai/03_AI_Evidence.md` · `docs/ai/agentic-review.md` |
| Launch evidence · reflection | `docs/launch/launch-evidence.md` · `docs/launch/reflection.md` |
| Instructions for AI agents | `AGENTS.md`, `CLAUDE.md` |

## License
- **Code:** MIT © 2026 Nikita Li.
- **Content** (texts, portrait): © Nikita Li, all rights reserved.
- **Third-party components:** see `LICENSES.md` (fonts under SIL OFL 1.1, Lucide under ISC, react-icons and Next.js under MIT, Simple Icons under CC0).
