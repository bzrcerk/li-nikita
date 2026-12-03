<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Personal website (TSIS #01, Software Engineering, KBTU)

Instruction file for any AI coding agent (required by TSIS T4). Keep it short; details live in `docs/`.

## Scope
Static personal website of **Nikita Li** (KBTU, Computer Technology and Software, 2024–2028).
- Languages: **Kazakh (kk), Russian (ru), English (en)** — all content, nav, buttons, metadata.
- Desktop + mobile. Hosted on **InfinityFree** (Apache, static files only, HTTPS subdomain).
- Out of scope: login/auth, backend, database, CMS, analytics, contact form with server mail.

## Stack (verified 2026-12-01)
| Tool | Version | Note |
|---|---|---|
| Next.js | 16.4.x | App Router, `output: "export"` |
| React | 19.3 | Server Components by default |
| TypeScript | 5.x | `strict`, `noUncheckedIndexedAccess` |
| Tailwind CSS | 4.3 | CSS-first: tokens in `@theme`, **no `tailwind.config.js`** |
| Fonts | `@fontsource-variable/onest`, `/jetbrains-mono` | self-hosted, include `cyrillic-ext` (Kazakh ә ғ қ ң ө ұ ү һ і) |
| Icons (UI) | `lucide-react` | base icon set, ISC license |
| Icons (brands/extra) | Ionicons 5 via `react-icons/io5` | MIT; used for brand logos Lucide doesn't have (GitHub, Instagram, LinkedIn…) |
| Icons (technologies) | Simple Icons via `react-icons/si` | CC0; technology logos for skills (approved 2026-12-02) |

## Commands
```bash
npm run dev        # local dev server
npm run build      # static export → out/   (this is what gets uploaded)
npm run lint       # ESLint incl. FSD import rules
npx tsc --noEmit   # type check (catches missing translations)
npm test           # Vitest unit tests (tests/unit)
npm run test:e2e   # Playwright e2e (tests/e2e)
npx serve out      # preview the exported site like the host will
```

## Hard constraints (static export)
NOT available: middleware/`proxy`, `redirects`/`rewrites`/`headers` in next.config, Server Actions, Route Handlers using Request, `cookies()`, ISR, default image optimizer.
Therefore:
- Every dynamic route exports `generateStaticParams()` and `dynamicParams = false`.
- `images: { unoptimized: true }`, `trailingSlash: true`.
- Language redirect on `/` is client-side (localStorage → `navigator.languages` → default), with visible links as fallback.
- 404 → `out/404.html`; `public/.htaccess` sets `ErrorDocument 404 /404.html` and forces HTTPS.

## Dependencies — ASK FIRST
Pre-approved: `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/*`, `eslint*`, the two `@fontsource-variable/*` fonts, `lucide-react`, `react-icons` (Ionicons `io5` and Simple Icons `si` sets only), dev-only `@playwright/test` (e2e), and these dev-only tools approved on 2026-12-03: `vitest` (unit tests), `serve` (local preview of `out/`), `html-validate`, `linkinator` and `lighthouse` (quality checks), plus `@marp-team/marp-cli`, `@mermaid-js/mermaid-cli` and `md-to-pdf` (documentation build).
**Any other package (runtime or dev): stop and ask the user before installing.** Ask in this format:
> Package: `name@version` · Why: … · Size (bundlephobia/min+gzip): … · License: … · Alternative without it: …
Subagents can't ask the user: they stop and return the request to the main agent, which asks. Never install as a "temporary" step. Remove packages that end up unused.

## Icons
- One wrapper: `src/shared/ui/icon/` exports `<Icon name="…" />`. It maps a name to a Lucide or Ionicons component, so pages never import icon libraries directly.
- Prefer Lucide. Use Ionicons (`Io…` from `react-icons/io5`) when Lucide lacks the icon, mostly brand logos. If neither set has it (e.g. Telegram might be missing), ask the user. Don't draw custom SVG logos.
- Import icons by name only (tree-shaking), never `import *`.
- Decorative icons: `aria-hidden="true"`. Icon-only buttons and links need an `aria-label` from the dictionary.
- Sizes: 16 / 20 / 24 px with `currentColor`, so color comes from tokens.

## Images
The only image is the Home portrait (`public/images/home/hero.webp`, IMG-01). The user decided on 2026-12-03 that no more images will be added. Never download, generate or invent images. Every image is registered in `docs/design/IMAGES.md` with its path, size and alt text in kk/ru/en.

## Motion
The site has a **parallax effect**. Follow `docs/design/MOTION.md`: CSS scroll-driven animations first, an rAF/IntersectionObserver fallback only if needed, transform and opacity only, and everything off under `prefers-reduced-motion`.

## Prerequisite map
Interactive course graph (select course, Prerequisites/Unlocks, search, zoom, reset, details panel). Spec: `docs/design/PREREQ_MAP.md`. Plain SVG, no graph library without asking.

## Architecture: Feature-Sliced Design
```
app/                    Next routing ONLY (thin: read params, load dict, render a page slice)
  (root)/layout.tsx     root layout for "/" — language chooser + client redirect
  [lang]/layout.tsx     root layout for locales: <html lang={lang}>, header, footer
  [lang]/<route>/page.tsx
pages/README.md         empty guard so Next ignores src/pages
src/
  app/        styles/globals.css (tokens), providers
  pages/      home, education, experience, projects, beyond, plans, contact, not-found
  widgets/    site-header, site-footer, mobile-nav, prerequisite-map
  features/   switch-language, toggle-theme, course-search, graph-mode-toggle, graph-zoom
  entities/   education, subject, experience, project, activity, contact
  shared/     i18n/, config/, ui/, lib/
```
Rules:
1. Import only from **lower** layers: app → pages → widgets → features → entities → shared.
2. Import a slice only via its public `index.ts` (`@/entities/subject`, never `@/entities/subject/ui/X`).
3. No cross-imports between slices of the same layer.
4. Segments inside a slice: `ui/`, `model/`, `lib/`, `config/`, `index.ts`.
5. Alias `@/*` → `src/*`. Enforced by `no-restricted-imports` in `eslint.config.mjs`.

## i18n
- `src/shared/i18n/config.ts`: `locales = ["kk","ru","en"]`, `defaultLocale`, `isLocale`, `matchLocale`.
- UI strings: `src/shared/i18n/dictionaries/{en,ru,kk}.ts`. `en.ts` defines type `Dictionary`; `ru`/`kk` are typed `Dictionary` → **a missing key is a compile error**.
- Entity content uses `Localized<T> = Record<Locale, T>` → missing language is a compile error.
- Switcher keeps the current path, swaps the first segment, saves choice to `localStorage["lang"]`.
- Every page: `generateMetadata` with localized title/description + `alternates.languages` (hreflang).

## Conventions
- Server Components by default; `"use client"` only for interactive islands: header nav (active item), language switcher, theme toggle, mobile menu, root redirect, prerequisite map, HFT tabs, copy-email button, local clock, hero cursor, motion pause.
- Design reference (`docs/design/reference/`) is **inspiration, not a spec**: follow the brief in `docs/design/REFERENCE.md`, never copy 1:1. SPEC + accessibility win over the reference.
- Theme: blueprint concept. Dark = midnight navy + muted gold + ivory; light = bone ivory + near-black. Token table in `docs/design/REFERENCE.md`.
- Colors/fonts only through tokens (`bg-paper`, `text-ink`, `text-accent`, `border-line`, `bg-control`, `font-mono`…). No raw hex in components.
- Semantic HTML: one `<h1>` per page, `<nav>`, `<main id="main">`, skip link, `alt` on every image, visible focus.
- Animations: CSS only (`animate-rise`), disabled under `prefers-reduced-motion`.
- No new npm packages without asking the user first (see Dependencies).
- Placeholders are written as `TODO_CONTENT` and must be gone before release.
- Commits: Conventional Commits (`feat(education): add subjects table`), small and meaningful.

## Privacy (TSIS rule — never violate)
Never publish: phone number, home address, date of birth, grades, documents, citizenship, car/licence, private photos.
Content source of truth: `docs/CONTENT.md` (each item classified public / omitted). Do not invent facts — if data is missing, leave `TODO_CONTENT`.

## Acceptance criteria (Definition of Done)
- `npm run build` and `npm run lint` and `npx tsc --noEmit` pass with zero errors.
- All pages exist in kk/ru/en; switching language works from every page and keeps the page.
- No `TODO_CONTENT`, lorem ipsum, unused files or unused packages.
- Layout works at 360px, 768px, 1280px. Lighthouse Accessibility ≥ 95.
- Full criteria with IDs: `docs/SPEC.md`.
