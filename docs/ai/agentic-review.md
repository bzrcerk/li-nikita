# Agentic code review (TSIS T7)

| | |
|---|---|
| **Date** | 2026-12-03 |
| **Reviewer** | Claude (subagent, Claude Opus 5.5) |
| **Scope** | `app/`, `src/`, `public/.htaccess`, `next.config.ts`, `eslint.config.mjs`, `tests/` (unit + e2e), plus `package.json`, `playwright.config.ts`, `vitest.config.mts`, `serve.json` for context |
| **Axes** | Requirements conformance · Security & privacy · Accessibility (WCAG 2.2 AA, Lighthouse a11y ≥ 95) · Maintainability & FSD · Static-export correctness |
| **Sources of truth** | `AGENTS.md`, `docs/SPEC.md`, `docs/CONTENT.md` |
| **Not read** | `node_modules/` (except one page of the Next docs: `03-file-conventions/not-found.md` to check the `globalNotFound` flag), `.next/`, `out/` (I only listed it to confirm that `404.html` exists), `package-lock.json`, PDFs, images |

**Files read:** `app/global-not-found.tsx`, `app/(root)/{layout,page}.tsx`, `app/[lang]/layout.tsx`, `app/[lang]/page.tsx`, `app/[lang]/{education,education/map,experience,projects,beyond,plans,contact}/page.tsx`; `src/app/styles/globals.css`; `src/shared/{config/site.ts, config/index.ts, i18n/config.ts, i18n/lib.ts, i18n/index.ts, i18n/dictionaries/en.ts (partial), ui/*.tsx, ui/index.ts, ui/icon/*}`; `src/features/{switch-language, toggle-theme, course-search, graph-mode-toggle, graph-zoom}/**`; `src/widgets/{site-header, site-footer, prerequisite-map}/**`; `src/entities/{subject (lib, types, ui; data partial), education, experience, contact, project (ui; data partial), activity (ui, index)}/**`; `src/pages/{home, education, experience, projects, beyond, plans, contact, not-found, choose-language}/**`; `public/.htaccess`; `next.config.ts`; `eslint.config.mjs`; `tests/unit/{graph,i18n,privacy}.test.ts`; `tests/e2e/{site,mobile-nav,motion}.spec.ts`.

**What I checked and found no problem with:** every `target="_blank"` has `rel="noopener noreferrer"` (`ExternalLink.tsx:14`, `ContactPage.tsx:62`). There are no raw hex colours in components (a grep of `*.tsx` found none). Relative imports never escape a slice (a grep for `../../` found none). No phone number, `tel:`, `wa.me`, grades or date of birth appear in code. The HTTPS rewrite in `.htaccess:6-9` is correct behind a TLS-terminating proxy, because the two conditions are ANDed. `[lang]` has `generateStaticParams` and `dynamicParams = false` (`app/[lang]/layout.tsx:9-13`). `trailingSlash` and `images.unoptimized` are set. Every page has localized metadata, `canonical`, hreflang and `x-default` (`src/shared/i18n/lib.ts:26-39`). The mobile menu has Esc and a focus trap. The prerequisite map supports arrow keys, Enter/Space and Escape, has an `aria-live` region and a list view. Colour contrast of the `muted` token passes in both themes (5.65:1 / 6.3:1 light, 5.35:1 / 4.81:1 dark on paper / paper-2). The dev tools vitest, serve, html-validate, linkinator and lighthouse are approved in `AGENTS.md:53`.

---

## 1. Summary

| ID | Severity | Axis | File:line | Finding | Suggested fix |
|---|---|---|---|---|---|
| F-01 | High | A11y | `src/pages/home/ui/HomePage.tsx:166-193` (also `:75`, `:86`, `:93`; `entities/experience/ui/Timeline.tsx:42`; `pages/plans/ui/PlansPage.tsx:26`; `pages/experience/ui/ExperienceChart.tsx:39`) | The skills marquee and the infinite pulse animations start automatically and never end, and nothing lets the user pause them except mouse hover (WCAG 2.2.2, Level A) | Add a pause control, or pause on `:focus-within` and stop the decorative loops after a few iterations |
| F-02 | Medium | Privacy | `src/shared/config/site.ts:13`, `src/pages/contact/ui/ContactPage.tsx:25-39`, `src/entities/contact/model/data.ts:9` | The email is published, but `CONTENT.md` still marks it **?** (undecided) | Nikita decides; then set the class to P in CONTENT.md (and optionally obfuscate) |
| F-03 | Medium | Privacy | `src/pages/home/ui/HomeHero.tsx:59-66`, `public/images/home/hero.webp` | A portrait is published, but `CONTENT.md` marks the photo **?** ("own photo only") | Confirm it is Nikita's own photo; set the class to P |
| F-04 | Medium | Req / A11y | `src/widgets/site-header/ui/NavLinks.tsx:28` | `pathname === href` compares against hrefs that end in a slash (`/en/projects/`). If `usePathname()` returns the path without that slash, no nav item is ever `aria-current` (NFR-02). **Needs verification** | Normalise both sides to a trailing slash before comparing |
| F-05 | Medium | A11y | `src/features/switch-language/ui/LanguageSwitcher.tsx:29-30` | The visible label "ҚАЗ/РУС/ENG" is hidden from assistive tech, so the accessible name "Қазақша" does not contain the visible text (WCAG 2.5.3 Label in Name, Level A) | Expose both: `ҚАЗ` visible + sr-only ` Қазақша` |
| F-06 | Medium | Maintainability | `src/widgets/prerequisite-map/lib/fill.ts:2` vs `pages/education/ui/EducationPage.tsx:59`, `entities/subject/ui/SemesterList.tsx:20,23`, `pages/experience/ui/TeachingResults.tsx:10`, `features/course-search/ui/CourseSearch.tsx:122` | `{placeholder}` interpolation is implemented once in a widget and copied as `.replace("{n}")` in five other places, because lower layers cannot import from a widget | Move `fill` to `src/shared/lib/` and use it everywhere |
| F-07 | Low | Req | `src/widgets/site-header/ui/MobileNav.tsx:40`, `SiteHeader.tsx:19` | The mobile menu appears below `lg` (1024px), but NFR-01 says "mobile menu below `md`" | Change the code to `md`, or update NFR-01 with a reason (7 nav items don't fit at 768px) |
| F-08 | Low | Req (FR-11/AC-13) | `app/(root)/layout.tsx:14` | The root `/` layout has no `themeScript`, so OS-dark visitors see a light flash before the redirect | Add the same `<script>` + `suppressHydrationWarning` as in `[lang]/layout.tsx:30-33` |
| F-09 | Low | Security | `public/.htaccess:1-9` | No security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`) and no `ErrorDocument 403`, so a directory without an index (e.g. `/images/`) shows Apache's default 403 page. **Needs verification** that `mod_headers` is available on InfinityFree | Add an `<IfModule mod_headers.c>` block and `ErrorDocument 403 /404.html` |
| F-10 | Low | Correctness | `src/entities/experience/model/data.ts:46`, used in `Timeline.tsx:49`, `ExperienceChart.tsx:8,11`; `src/widgets/site-footer/ui/SiteFooter.tsx:11` | `new Date()` runs at **build** time in Server Components: the "present" job duration, the chart's right edge and the footer year are frozen until the next rebuild | Accept and document "rebuild monthly", or render these values on the client |
| F-11 | Low | i18n | `src/widgets/prerequisite-map/ui/PrerequisiteMap.tsx:76`; `src/entities/project/ui/ProjectSheet.tsx:34`, `src/pages/projects/ui/ProjectsPage.tsx:15-16` | Hard-coded UI strings: `S5` (semester abbreviation in search hints) and the `P-0n` prefix. They are not localized, and `P-0${n}` breaks at 10+ projects | Add a dictionary key (`education.semesterShort`); use `String(n).padStart(2,"0")` |
| F-12 | Low | Maintainability | `src/features/graph-zoom/index.ts:1`, `features/switch-language/index.ts:3`, `features/toggle-theme/index.ts:2`, `entities/contact/index.ts:2`, `entities/education/index.ts:2`, `entities/project/index.ts:2` | Unused public exports: `MIN_ZOOM`, `MAX_ZOOM`, `View`, `LANG_STORAGE_KEY`, `THEME_STORAGE_KEY`, `Channel`, `SpokenLanguage`, `Project` are not imported outside their slice | Remove them from `index.ts` (DoD: "no unused files") |
| F-13 | Low | Architecture | `AGENTS.md:104` vs `NavLinks.tsx:1`, `BlueprintCursor.tsx:1`, `PrerequisiteMap.tsx:1`, `HftAreas.tsx:1`, `CopyEmail.tsx:1`, `LocalTime.tsx:1` | The rule "`use client` only for switcher, theme, mobile menu, root redirect" no longer matches the code. `ListView` (static content) also ships in the map's client bundle (`PrerequisiteMap.tsx:371`) | Update the rule in AGENTS.md; optionally render `ListView` from the page as a sibling Server Component |
| F-14 | Low | A11y | `src/entities/subject/ui/SemesterList.tsx:19-20` | `<h3>` inside `<summary>`: some screen readers flatten the content of `summary`, so the semester headings can disappear from heading navigation. **Needs verification** (NVDA + VoiceOver) | Keep it if the screen-reader test passes; otherwise put the heading outside, or use a heading + disclosure button |
| F-15 | Low | A11y | `src/widgets/prerequisite-map/ui/DetailsPanel.tsx:41` | `<aside>` nested inside `<main>` triggers axe's best-practice rule `landmark-complementary-is-top-level`. **Needs verification** in the Lighthouse report | Use `<section aria-labelledby={headingId}>` |
| F-16 | Low | Maintainability / Security | `src/pages/contact/ui/ContactPage.tsx:60-87` | The channel cards re-implement the new-tab `target`/`rel`/sr-only hint instead of reusing `ExternalLink`. Two copies can drift apart (NFR-05) | Export `externalLinkProps` from `shared/ui` and use it in both places |
| F-17 | Low | Tests / Privacy | `tests/unit/privacy.test.ts:6-17` | The privacy guard only matches `+7 7xx…` numbers, `wa.me` and `GPA`. It misses `tel:`, other phone formats, dates of birth and words like "address", and it doesn't scan the dictionaries' rendered output or `public/` | Add patterns (`tel:`, `\b\d{2}\.\d{2}\.(19|20)\d{2}\b`, `/birth|туған|рожд/i`) and scan `out/**/*.html` after the build |
| F-18 | Low | Security | `src/features/toggle-theme/config.ts:4`, `app/[lang]/layout.tsx:32`, `app/global-not-found.tsx:13` | `dangerouslySetInnerHTML` is used for the theme script. It is safe today (a constant string with no user input), but a strict CSP added later would block it | Keep it; if a CSP is added, allow it by its `sha256-` hash, not with `'unsafe-inline'` |

**Totals:** Critical 0 · High 1 · Medium 5 · Low 12.

---

## 2. Findings in detail

### F-01 (High): Auto-playing motion has no pause mechanism
**Risk.** WCAG 2.2.2 Pause, Stop, Hide (Level A) applies to any moving content that starts automatically, lasts more than 5 s and is shown next to other content. The skills marquee (`animate-marquee`, 30–38 s, `infinite`) only pauses on `group-hover/row` (`HomePage.tsx:178`), which keyboard and touch users can't trigger. The same applies to the infinite decorative loops: `animate-ping` (`HomePage.tsx:75`, `Timeline.tsx:42`, `PlansPage.tsx:26`), `animate-pipeline`/`animate-stage` (`HomePage.tsx:86,93`, `ExperienceChart.tsx:39`). `prefers-reduced-motion` is handled correctly (`globals.css:308-317`), but 2.2.2 also covers users who haven't set that preference. Lighthouse won't catch this; a manual WCAG audit will.
**Fix.** The smallest compliant change is to make the decorative loops finite and to let keyboard focus pause the marquee:
```diff
  /* globals.css @theme */
- --animate-pipeline: pipeline 3.2s linear infinite;
- --animate-stage: stage 3.2s ease-out infinite;
+ --animate-pipeline: pipeline 3.2s linear 3;
+ --animate-stage: stage 3.2s ease-out 3;
  /* and replace `animate-ping` with a custom `--animate-ping: ping 1s cubic-bezier(0,0,0.2,1) 3;` */
```
```diff
- group-hover/row:[animation-play-state:paused]
+ group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused]
```
Then add one visible "Pause animation" toggle button (with a dictionary label) that sets `data-paused` on `<html>`, plus `[data-paused] * { animation-play-state: paused !important }`.

**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-02 (Medium): Email published while its privacy class is undecided
**Risk.** `CONTENT.md → Contacts` lists the email as **?** with the note "consider obfuscation". The code publishes it in plain text three times (as the heading link, in a channel card, and in `CopyEmail`). This isn't one of the forbidden items, but the AGENTS.md rule is "content source of truth: CONTENT.md", so publishing an undecided item is a process gap, and plain-text addresses get scraped for spam.
**Fix.** Nikita confirms, then changes the row to **P** in `CONTENT.md`. Obfuscation is optional; a plain `mailto:` is the accessible choice.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-03 (Medium): Portrait published while its privacy class is undecided
**Risk.** `CONTENT.md → Identity → Photo` is **?** ("own photo only"). `HomeHero.tsx:59-66` ships `/images/home/hero.webp`. The TSIS rule forbids private photos.
**Fix.** Confirm that it is Nikita's own public portrait, set the class to **P** and register it in `docs/design/IMAGES.md`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-04 (Medium): Active nav item may never be highlighted (needs verification)
**Risk.** `pagePath()` always returns a trailing slash (`lib.ts:22-24`). With `trailingSlash: true`, `usePathname()` may return `/en/projects` without the slash. If it does, `aria-current="page"` is never set: NFR-02 (active item highlighted) fails and screen-reader users lose their location cue. No test checks `aria-current`.
**Confirm.** Run `grep -c 'aria-current="page"' out/en/projects/index.html` after the build, or add an e2e assertion.
**Fix.**
```diff
- const pathname = usePathname();
+ const pathname = (usePathname() ?? "/").replace(/\/?$/, "/");
```
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-05 (Medium): Language links fail Label in Name
**Risk.** The visible "ҚАЗ" is `aria-hidden` and the accessible name is "Қазақша". Speech-input users who say "click ҚАЗ" can't activate the link (WCAG 2.5.3). Lighthouse/axe can flag this as `label-content-name-mismatch`.
**Fix.** The existing e2e test still passes, because Playwright matches names by substring:
```diff
- <span aria-hidden="true">{localeShort[locale]}</span>
- <span className="sr-only">{localeNames[locale]}</span>
+ {localeShort[locale]}
+ <span className="sr-only"> {localeNames[locale]}</span>
```
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-06 (Medium): Duplicated template interpolation
**Risk.** There are two behaviours for the same job: `fill()` replaces every `{key}`, while `.replace("{n}", …)` replaces only the first occurrence and silently leaves any other placeholder in place. A translator who reorders or repeats a placeholder in kk/ru would get a broken string with no compile error.
**Fix.** Move `src/widgets/prerequisite-map/lib/fill.ts` to `src/shared/lib/fill.ts`, export it from `src/shared/lib/index.ts`, and replace the five `.replace("{…}")` calls.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-07 (Low): Mobile menu breakpoint differs from NFR-01
**Risk.** At 768–1023px users get the hamburger menu, but the spec says a full nav from `md`. This is a deviation from the spec text, not a usability bug.
**Fix.** Update NFR-01 to say "below `lg`" and give the reason, or change `lg:` → `md:` in both files and check that the nav fits at 768px.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-08 (Low): Theme flash on `/`
**Risk.** AC-13 says the site "renders dark without a flash". `/` renders light for one frame before `LocaleRedirect` runs. The 404 page (`global-not-found.tsx:13`) already includes the script.
**Fix.** In `app/(root)/layout.tsx`, add `<head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>` and `suppressHydrationWarning` on `<html>`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-09 (Low): `.htaccess` hardening
**Risk.** The HTTPS redirect itself is correct. What's missing is HSTS (so a first visit over HTTP can be downgraded), `nosniff`, a referrer policy and clickjacking protection. With `Options -Indexes`, a request for a directory without an index returns Apache's unstyled 403 page. A request like `/en/projects` (no slash) may be redirected twice (mod_dir to `http://`, then to `https://`). **Needs verification** with `curl -I` against the host.
**Fix.**
```apache
ErrorDocument 403 /404.html
<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Content-Security-Policy "frame-ancestors 'none'"
</IfModule>
```
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-10 (Low): Build-time "now"
**Risk.** The HFT entry shows a duration such as "3 mo" that stays frozen until the next deploy, and the footer year rolls over only on a rebuild. This is a common trade-off for static sites.
**Fix.** Accept it and add "rebuild and re-upload monthly" to the deploy notes, or move the duration into a small client component.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-11 (Low): Hard-coded UI strings
**Risk.** Kazakh and Russian users see the Latin abbreviation `S5` in the search suggestions. `P-0${n}` produces `P-010` once there are 10 projects. `ECTS` and `UTC+5` are international units and fine as they are.
**Fix.** Add a `semesterShort: "S{n}" / "{n}-сем." / "{n} сем."` key and use `fill`. Write the project number as `P-${String(n).padStart(2, "0")}`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-12 (Low): Unused public exports
**Risk.** These exports widen the public API with nothing using it, and they conflict with the DoD rule "no unused files". They are used only inside their own slice.
**Fix.** Delete them from the listed `index.ts` files. `tsc` will report anything that still depends on them.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-13 (Low): Client-component rule is out of date
**Risk.** The instruction file is wrong, so future agents may "fix" correct code. `ListView` adds static markup to the client bundle (a small cost).
**Fix.** Rewrite the rule as "`use client` only for interactive islands (header nav, switcher, theme, map, tabs, copy button, clock, hero cursor)". Optionally pass `<ListView/>` in as `children` from `EducationPage`/`EducationMapPage`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-14 (Low): Headings inside `<summary>` (needs verification)
**Risk.** The heading outline of the Education page may lose "Semester 1…8" in some screen readers.
**Confirm.** In NVDA's heading list (H key) and the VoiceOver rotor, check that the semester headings appear.
**Fix.** If they are missing, put `<h3>` outside and make `<summary>` contain only the label, or use a heading containing a disclosure `<button aria-expanded>`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-15 (Low): Nested complementary landmark
**Risk.** This is an axe best-practice rule, and Lighthouse may or may not score it. **Needs verification** in the Lighthouse a11y report for `/en/education/map/`.
**Fix.** `<aside` → `<section`; keep `aria-labelledby`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-16 (Low): Duplicated external-link logic
**Risk.** NFR-05 depends on every new-tab link having the right `rel`. Two code paths means two places to keep correct.
**Fix.** `export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;` in `shared/ui`, used by `ExternalLink` and `ContactPage`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-17 (Low): Narrow privacy test
**Risk.** The test gives false confidence. Data added later in another format (`8 707…`, `tel:`, a date of birth) would pass.
**Fix.** Extend `forbidden` with `["tel link", /tel:/]`, `["phone", /\b8[\s(-]*7\d{2}/]`, `["date of birth", /birth|туған күн|дата рождения/i]`, and add a post-build scan of `out/**/*.html`.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

### F-18 (Low): Inline theme script vs. future CSP
**Risk.** None today: the script is a compile-time constant (`config.ts:4`) with no interpolated user data. It is listed only so that a future CSP doesn't break it, or doesn't get weakened to `'unsafe-inline'` to make it work.
**Fix.** No change now. If a CSP is added, compute `sha256` of `themeScript` and allow that hash.
**Student decision:** ☐ accepted ☐ corrected ☐ rejected. Reason:

---

## 3. Requirements coverage

| FR / NFR / AC | Status | Evidence |
|---|---|---|
| FR-01 Home | Implemented | `HomeHero.tsx:42-55` (role, name, tagline, intro, CTA); "now" block `HomePage.tsx:57-137`; section links `HomePage.tsx:139-163` |
| FR-02 Education facts | Implemented | `EducationPage.tsx:83-118`; data `entities/education/model/data.ts:3-40` |
| FR-03 Subjects by semester, no grades | Implemented | `SemesterList.tsx:17-39` (code, name, ECTS, description, status); `education/model/data.ts:30` |
| FR-04 Reverse-chronological timeline | Implemented | `experience/model/data.ts:23-40` ("Newest first"); `Timeline.tsx:31-58` |
| FR-05 Project cards + safe links | Implemented | `ProjectSheet.tsx:72-98`; `ExternalLink.tsx:14` |
| FR-06 Beyond | Implemented | `BeyondPage.tsx:27-37` |
| FR-07 Plans short/long term | Implemented | `PlansPage.tsx:47-84`; `activity/model/data.ts:60,104-133` |
| FR-08 Contact + privacy statement | Implemented | `ContactPage.tsx:55-106`; `contact/model/data.ts:5-10` |
| FR-09 Switcher on every page, keeps path | Implemented | `SiteHeader.tsx:23`, `LanguageSwitcher.tsx:10,18`; e2e `site.spec.ts:45-50` |
| FR-10 `/` detection + no-JS links | Implemented | `LocaleRedirect.tsx:9-15`, `ChooseLanguagePage.tsx:11-24`; e2e `site.spec.ts:20-43` |
| FR-11 Theme follows OS, remembered | Implemented (gap F-08) | `toggle-theme/config.ts:4`, `ThemeToggle.tsx:17-23`; missing on `app/(root)/layout.tsx` |
| FR-12 404 with home link | Implemented | `app/global-not-found.tsx`, `NotFoundPage.tsx:10-25`, `.htaccess:3`; `out/404.html` exists |
| FR-13 Parallax, usable without it | Implemented | `globals.css:149-177`; `HomeHero.tsx:17-23,58`; `PageHeader.tsx:5-12` |
| FR-14 Icons with accessible labels | Implemented | `shared/ui/icon/Icon.tsx:125-128` (`aria-hidden`); labelled controls e.g. `ZoomControls.tsx:28`, `DetailsPanel.tsx:50` |
| FR-15 Prerequisite map | Implemented | `PrerequisiteMap.tsx` (select, modes, search, zoom/pan, reset, details); `usePanZoom.ts` |
| FR-16 Blueprint themes | Implemented | `globals.css:7-47` tokens |
| NFR-01 Responsive / mobile menu | Partial (F-07) | `MobileNav.tsx:40` (`lg`, spec says `md`); e2e `mobile-nav.spec.ts:40-46` (360px) |
| NFR-02 ≤ 2 clicks, active nav | Needs verification (F-04) | `NavLinks.tsx:28` |
| NFR-03 Accessibility | Partial (F-01, F-05; F-14/F-15 to verify) | skip link `app/[lang]/layout.tsx:35-42`; one h1 per page (e2e `site.spec.ts:13`); focus `globals.css:303-306` |
| NFR-04 Privacy | Implemented; decisions pending (F-02, F-03) | only `lang`/`theme` in localStorage (`LanguageSwitcher.tsx:24`, `ThemeToggle.tsx:21`); no tel/wa.me (e2e `site.spec.ts:85`) |
| NFR-05 Security | Implemented (hardening F-09) | `.htaccess:6-9`; `rel` on all `_blank` links; no third-party scripts |
| NFR-06 Performance | Needs verification | static export `next.config.ts:5`; self-hosted fonts `globals.css:2-3`; no Lighthouse evidence in scope |
| NFR-07 Maintainability | Implemented (F-06, F-12, F-13) | `eslint.config.mjs:6-30`; `Dictionary` typing; `i18n.test.ts:40-42` |
| NFR-08 i18n | Implemented | `<html lang>` `app/[lang]/layout.tsx:30`; hreflang `lib.ts:31-36`; `AddDefaultCharset UTF-8` `.htaccess:1` |
| NFR-09 Compatibility | Needs verification | e2e runs only Chromium (`playwright.config.ts:14-17`); no Firefox/WebKit project |
| AC-01 | Implemented | `education/model/data.ts:3-40` (KBTU, 6B06102, 2024–2028, Gymnasium No. 8) |
| AC-02 | Implemented | `subject/model/data.ts:281-282` (`number: 5, status: "inProgress"`); no grade fields in `subject/model/types.ts` |
| AC-03 | Implemented | `LanguageSwitcher.tsx:10-18`; e2e `site.spec.ts:45-50` |
| AC-04 | Implemented | `app/[lang]/layout.tsx:30`; `pageMetadata` `lib.ts:26-30` |
| AC-05 / AC-06 | Implemented | `LocaleRedirect.tsx:14`, `config.ts:16-22`; unit `i18n.test.ts:14-20`; e2e `site.spec.ts:20-35` |
| AC-07 | Implemented | `MobileNav.tsx:44` (`aria-expanded`); e2e `mobile-nav.spec.ts:5-11,40-46` |
| AC-08 | Implemented | `ProjectSheet.tsx:90-97` → `ExternalLink.tsx:14` |
| AC-09 | Implemented | `contact/model/data.ts:5-10`; e2e `site.spec.ts:82-88` |
| AC-10 | Implemented | `ContactPage.tsx:95-106`; privacy lines in all 3 dictionaries (`en.ts:167`) |
| AC-11 | Implemented | `app/[lang]/layout.tsx:35-42` + `main tabIndex={-1}`; e2e `site.spec.ts:73-80` |
| AC-12 | Needs verification | no Lighthouse report in scope (TODO 9.2) |
| AC-13 | Partial (F-08) | `toggle-theme/config.ts:4`; e2e `site.spec.ts:52-61` |
| AC-14 | Implemented | `.htaccess:3`, `global-not-found.tsx`; e2e `site.spec.ts:63-71` (local `serve`, still to test on the host) |
| AC-15 | Implemented (CLS to verify) | `globals.css:163-169` (transform only, `scroll(root)`) |
| AC-16 | Implemented | `globals.css:150,163,308-317`; e2e `motion.spec.ts` |
| AC-17 | Implemented | `subject/model/data.ts:195`; `graph.test.ts:6-8`; highlight `PrerequisiteMap.tsx:180-186` |
| AC-18 | Implemented | `graph.test.ts:10-12`; mode switch `PrerequisiteMap.tsx:61-64` |
| AC-19 | Implemented | `CourseSearch.tsx:27-31,121-123`; kk folding `normalize.ts:2-11` |
| AC-20 | Implemented | `PrerequisiteMap.tsx:139-143` (clear selection + query, `fit()`) |
| AC-21 | Implemented | roving tabindex + arrows/Enter `PrerequisiteMap.tsx:145-178,281`; Escape `:208-210`; `aria-live` `:361-363`; `ListView.tsx` |

---

## 4. Decisions (task 10.2)

Every important finding was verified against the code, the build output or a test before a decision was made. Decisions were proposed by Claude Code after this verification and recorded with their evidence. **Student confirmation:** confirmed by Nikita.

**Totals:** accepted 9 · corrected 3 · rejected 4 · deferred 2 (the minimum is 3 / 1 / 1).

| ID | Decision | Reason | Evidence |
|---|---|---|---|
| F-01 | **corrected** | The finding is right (WCAG 2.2.2), but the suggested global `data-paused` on `<html>` plus `* { animation-play-state: paused !important }` would also freeze state transitions and the reduced-motion overrides. Instead: (a) decorative loops (`pipeline`, `stage`, the ping dot) run 3 times and stop, using a new `--animate-ping-3` token, so they last under 10 s; (b) the only long-running motion, the skills marquee, gets a visible, keyboard-reachable **Pause animation** toggle (`aria-pressed`) scoped to that section. The label is in all three dictionaries. | `src/pages/home/ui/MotionPause.tsx`; `globals.css` tokens; e2e `motion.spec.ts` "the marquee can be paused without a mouse" |
| F-02 | accepted | The owner confirmed the email as public on 2026-12-03. `mailto:` stays unobfuscated because obfuscation hurts screen-reader and copy users more than it stops scrapers. | `docs/CONTENT.md → Contacts` (class P) |
| F-03 | accepted | Own portrait, confirmed public by the owner and registered as IMG-01 with alt text in kk/ru/en. | `docs/CONTENT.md → Identity`, `docs/design/IMAGES.md` |
| F-04 | **rejected** | False positive. Next.js renders the nav on the server for each exported path with `trailingSlash: true`, so `usePathname()` matches the hrefs. The built HTML marks the active item. | `grep -c 'aria-current="page"' out/en/projects/index.html` → 2 (desktop + mobile nav) |
| F-05 | accepted | Speech-input users say what they see ("ҚАЗ"). The short code is now part of the accessible name, followed by the full language name for screen readers. | `LanguageSwitcher.tsx`; e2e language-switch test still passes (`name: "Русский"` substring) |
| F-06 | accepted | `.replace("{n}")` replaced only the first placeholder, so a reordered translation would break silently. `fill` moved to `src/shared/lib/` and is used in all 5 places. | `src/shared/lib/fill.ts`; unit test `lib.test.ts` "fill replaces known placeholders…" |
| F-07 | deferred | Changing the breakpoint to `md` needs a visual check at 768 px with 7 nav items, which belongs to the manual browser pass (9.3). Until then NFR-01 is read as "mobile menu below `lg`". | no problem found in the manual browser pass |
| F-08 | accepted | `/` now runs the same theme script as the other layouts, so dark-mode visitors get no light flash before the redirect (AC-13). | `app/(root)/layout.tsx` |
| F-09 | accepted | Added `ErrorDocument 403 /404.html` and HSTS, `nosniff`, `Referrer-Policy` and `frame-ancestors 'none'` inside `<IfModule mod_headers.c>`, so the rules are skipped if the module is missing instead of causing a 500. | `public/.htaccess`; to verify with `curl -I` after deploy |
| F-10 | **rejected** | By design for a static export: build-time "now" is the accepted trade-off of ADR-01. The duration and the footer year refresh on every deploy, and moving them to client JS would add hydration work for one number. Documented as a hosting limitation. | `docs/design/decisions.md` ADR-01; `docs/launch/launch-evidence.md` → limitations |
| F-11 | accepted | The search hint now uses the localized "Semester {n}" string. Project numbers use `padStart(2, "0")`, so a 10th project shows `P-10`. | `PrerequisiteMap.tsx`, `ProjectSheet.tsx`, `ProjectsPage.tsx` |
| F-12 | accepted | Removed the unused value exports `THEME_STORAGE_KEY`, `MIN_ZOOM`, `MAX_ZOOM`, `LANG_STORAGE_KEY`, `defaultLocale` and `PageKey` from the slice `index.ts` files. Type-only exports that document the slice contract were kept. | `tsc` + lint green |
| F-13 | **corrected** | Updated the AGENTS.md rule to list the real interactive islands. Moving `ListView` out of the client bundle was not done: it would need `children` threaded through the widget, for a few hundred bytes of markup. | `AGENTS.md → Conventions` |
| F-14 | deferred | Needs a real screen-reader check (VoiceOver rotor), which is part of manual testing. | not checked with a screen reader yet; kept as a known limitation |
| F-15 | accepted | `<aside>` → `<section aria-labelledby>`, so the details panel is a named region, not a nested complementary landmark. | `DetailsPanel.tsx`; e2e `map.spec.ts` uses `getByRole("region", { name: /Algorithms/ })` |
| F-16 | **rejected** | There are two call sites only, and both are covered by an e2e assertion that every `target="_blank"` link has `rel=noopener`. A shared props object would add an abstraction without lowering the risk. | e2e `site.spec.ts` "contact page shows public channels only" |
| F-17 | **corrected** | Added `tel:` and `8 7xx…` phone patterns as suggested. The suggested keyword rule `/birth\|туған\|рожд/i` was wrong: it flagged the privacy statement itself ("date of birth … intentionally not published") in all three dictionaries (3 failing tests). It was replaced by a date-format rule (`dd.mm.yyyy`). | `tests/unit/privacy.test.ts`; `npm test` 127/127 |
| F-18 | rejected (no change) | The script is a compile-time constant with no interpolated data, and no CSP is planned for a static site on InfinityFree. The hash approach is noted for later. | `src/features/toggle-theme/config.ts` |
