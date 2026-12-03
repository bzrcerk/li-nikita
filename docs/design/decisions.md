# Architecture decision records (TSIS T3)

## ADR-01 Static export instead of server rendering
- **Context:** InfinityFree serves static files only (Apache, PHP, no Node.js). The site has no user accounts or dynamic data.
- **Options considered:** (a) Next.js `output: "export"`; (b) a Node server on another host (Vercel); (c) plain hand-written HTML/CSS.
- **Decision:** (a) static export.
- **Consequences:** + free hosting allowed by TSIS; + fast (pre-rendered HTML, CDN-friendly); + nothing to attack on the server. − No middleware, redirects, rewrites or headers in `next.config` → the language redirect is client-side and the headers are in `.htaccess`. − Build-time values (job duration "3 mo", footer year) are frozen until the next deploy (review F-10, accepted).
- **Trade-off:** runtime flexibility is given up for zero-cost, low-risk hosting. Option (c) would have lost typed i18n and component reuse.

## ADR-02 URL-prefix i18n with typed dictionaries instead of an i18n library
- **Context:** three languages, about 200 UI strings, static export (so no middleware locale detection), and a rule to avoid unnecessary packages.
- **Options considered:** (a) `next-intl` / `next-i18next`; (b) own `[lang]` segment + TypeScript dictionaries; (c) a single URL with client-side switching.
- **Decision:** (b).
- **Consequences:** + a missing translation is a **compile error** (`ru`/`kk` typed as `Dictionary`, content as `Localized<T>`); + every language has its own crawlable URL with hreflang; + no dependency. − No ICU plural rules (simple `{n}` templates through `fill`); − adding a language means touching `locales` and adding a dictionary.
- **Trade-off:** library features (plurals, formatting) are given up for zero dependencies and stronger compile-time guarantees. Option (c) would break sharing links in a given language and SEO.

## ADR-03 Feature-Sliced Design instead of a flat `components/` folder
- **Context:** about 9 pages, a complex interactive widget (prerequisite map) and work produced by AI agents that need clear rules.
- **Options considered:** (a) flat `components/` + `lib/`; (b) FSD layers with lint-enforced boundaries.
- **Decision:** (b).
- **Consequences:** + an agent knows where code goes; + ESLint blocks upward and deep imports; + the map's features (search, zoom, mode) are reusable and testable on their own. − More folders and `index.ts` files; − some helpers had to move down to `shared` (e.g. `fill`, review F-06).
- **Trade-off:** a bit of ceremony buys maintainability and predictable AI output (NFR-07).

## ADR-04 Self-hosted variable fonts instead of Google Fonts
- **Context:** Kazakh needs the `cyrillic-ext` glyphs (ә ғ қ ң ө ұ ү һ і); privacy rule: no third-party requests.
- **Decision:** `@fontsource-variable/onest` and `jetbrains-mono` bundled with the build.
- **Consequences:** + no requests to Google (privacy, GDPR-style); + glyph coverage under our control; + works offline and behind restrictive networks. − About 100 KB more in the build; − updates come only through npm.
- **Trade-off:** a slightly larger first load for privacy and reliable Kazakh rendering.

## ADR-05 Contact links instead of a contact form
- **Context:** there is no backend. A PHP mail form on InfinityFree is possible but limited and attracts spam.
- **Decision:** `mailto:` with a copy button, plus Telegram, GitHub and Instagram links.
- **Consequences:** + no input to validate, no spam endpoint, no stored personal data; + accessible. − The visitor needs an email client or one of the apps.
- **Trade-off:** convenience is given up for security and privacy (NFR-04/05).
