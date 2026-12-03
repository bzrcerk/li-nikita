# Architecture (TSIS T3)

## 1. Overview
The site is a **static export**. `next build` with `output: "export"` renders every page for every language at build time into plain HTML, CSS and JS in `out/`. Apache on InfinityFree serves these files as they are: there is no Node.js, server code or database at runtime.

```
 TypeScript content + dictionaries ──► next build (React Server Components, SSG) ──► out/ (HTML/CSS/JS/fonts/images + .htaccess)
                                                                                         │ manual upload (File Manager zip / FTP)
                                                                                         ▼
 Browser ◄── HTTPS ── Apache (InfinityFree): .htaccess → HTTPS redirect, ErrorDocument 404/403 → /404.html, UTF-8, security headers
```

JavaScript runs only in small **client islands** (switcher, theme toggle, mobile menu, root redirect, prerequisite map, HFT tabs, copy button, clock, hero cursor, motion pause). Everything else is a Server Component rendered to static HTML, so all content stays readable without JS.

## 2. Feature-Sliced Design layers
| Layer | Purpose | Slices in this repo |
|---|---|---|
| `app/` (Next routing, repo root) | Routes only: read `params`, load the dictionary, render a page slice, export metadata and `generateStaticParams` | `(root)/`, `[lang]/…`, `global-not-found.tsx` |
| `src/app` | Global styles, design tokens (`@theme`), keyframes, reduced-motion block | `styles/globals.css` |
| `src/pages` | Compose one screen from widgets, features and entities | home, education, experience, projects, beyond, plans, contact, choose-language, not-found |
| `src/widgets` | Large self-contained blocks | site-header, site-footer, prerequisite-map |
| `src/features` | User interactions | switch-language, toggle-theme, course-search, graph-mode-toggle, graph-zoom |
| `src/entities` | Domain data and their UI | education, subject (+ graph lib), experience, project, activity, contact |
| `src/shared` | Domain-free code | `i18n` (config, typed dictionaries, metadata helpers), `config` (site, nav, contacts, skills), `ui` (Container, Section, PageHeader, Tag, ExternalLink, Icon), `lib` (`fill`) |

Rules, enforced by ESLint `no-restricted-imports` (`eslint.config.mjs`): import only from lower layers; no cross-imports between slices of one layer; import a slice only through its `index.ts`. The component diagram is in `docs/diagrams/component.mmd`.

## 3. Routing
- `app/(root)/layout.tsx` and `page.tsx`: the root layout for `/` (`<html lang="en">`). It renders `ChooseLanguagePage`, which shows three language links and mounts `LocaleRedirect`.
- `app/[lang]/layout.tsx`: the root layout for every localized page. It sets `<html lang={lang}>`, the theme script, the skip link, `SiteHeader`, `<main id="main">` and `SiteFooter`. `generateStaticParams()` returns `kk`, `ru` and `en`, and `dynamicParams = false`, so any other segment is a 404 at build time.
- `app/[lang]/<route>/page.tsx`: thin files. Each exports `generateMetadata` (localized title and description, `canonical`, hreflang alternates kk/ru/en + `x-default`) and renders the page slice.
- `app/global-not-found.tsx` (with `experimental.globalNotFound`): one 404 for both root layouts, exported as `out/404.html`. Because Apache serves one file for every locale, the page shows all three languages.

## 4. Navigation model
- The header nav lists 7 sections (`navItems` in `shared/config`). The active item gets `aria-current="page"`.
- At ≥ `lg` the nav is inline. Below `lg` it moves into a disclosure menu: `aria-expanded`, `aria-controls`, a Tab/Shift+Tab focus trap, and Escape closes it and returns focus.
- The Home page links every section (section cards, stat tiles, featured projects).
- The 404 page links each language's Home page.

## 5. Language switching
The **URL segment is the single source of truth** for the language. Nothing is stored on a server, and no cookie is used.
1. **Switcher** (`features/switch-language/LanguageSwitcher`): reads `usePathname()`, swaps the first segment (`/en/projects/` → `/kk/projects/`), so the visitor stays on the same page, and saves the choice to `localStorage["lang"]`.
2. **Root redirect** (`LocaleRedirect` on `/`): `matchLocale([saved, ...navigator.languages])` takes the first candidate whose primary subtag is supported (`ru-RU` → `ru`), else `en`, then calls `location.replace()`. Without JS the visitor sees the three links.
3. **Per-page metadata**: `<html lang>`, a localized `<title>`/description and hreflang alternates.
4. **Type safety**: `en.ts` defines `Dictionary`; `ru.ts`/`kk.ts` are typed `Dictionary`; entity text is `Localized<T> = Record<Locale, T>`. A missing translation fails `tsc`.
The sequence diagram is in `docs/diagrams/sequence-language-switch.mmd`.

## 6. Storage approach
| Data | Where | Why |
|---|---|---|
| All content (education, subjects, experience, projects, activities, contacts) | TypeScript modules in `src/entities/*/model/data.ts` | Versioned with the code; typed; compiled into static HTML; no database needed |
| UI strings | `src/shared/i18n/dictionaries/{en,ru,kk}.ts` | Typed; a missing key is a compile error |
| Images, fonts | `public/`, `@fontsource-variable/*` (bundled) | Self-hosted, no third-party requests |
| Language choice | `localStorage["lang"]` | Only read on `/` for the redirect |
| Theme choice | `localStorage["theme"]` | Read by an inline `<head>` script before first paint (no flash) |
No cookies, analytics, forms or server storage. Every `localStorage` access is wrapped in `try/catch` (private mode or blocked storage).

## 7. Theming and motion
- Colour, font and animation tokens live in `@theme` in `globals.css`. Light is bone ivory / near-black; dark is midnight navy / muted gold / ivory. Components use only token classes (`bg-paper`, `text-ink`, `text-accent`…), with no raw hex.
- The theme follows the OS on the first visit. The toggle (`role="switch"`) stores the choice. The `dark` class is set before React hydrates.
- Parallax uses CSS scroll-driven animations (`animation-timeline: scroll()`), transform and opacity only, inside `@supports` and `prefers-reduced-motion: no-preference`. Decorative loops run 3 times. The skills marquee has a pause button.

## 8. Build, test and deploy pipeline
```
npm run typecheck → npm run lint → npm test (Vitest) → npm run build → npm run test:e2e (Playwright on serve + serve.json)
→ npm run check:html / check:links / check:lighthouse → zip out/ → upload to InfinityFree htdocs/ → post-deploy checks
```
`serve.json` (`cleanUrls`, `trailingSlash`, no directory listing) makes the local preview behave like Apache, so the e2e tests exercise the same URLs and 404 behaviour as the host.
