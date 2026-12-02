# SPEC.md — Requirements baseline (TSIS T1)

Stable IDs: FR-xx, NFR-xx, US-xx, AC-xx. Tests (TC-xx) will reference AC IDs in the traceability table.

## 1. Context
- **Audience:** KBTU teachers (assessment), recruiters / tech leads, potential students & parents (teaching background).
- **User goals:** quickly understand who Nikita is, what he studied, what he built, how to contact him — in their language.
- **Constraints:** free InfinityFree hosting (static files, Apache, HTTPS subdomain); no paid host/domain; deadline 2026-12-06 23:59; individual work.
- **Exclusions:** authentication, private area, backend, database, server-side contact form, blog/CMS, analytics.
- **Risks:** R1 InfinityFree limits (file count, no Node, occasional downtime) · R2 poor Kazakh translation · R3 oversharing personal data · R4 AI-fabricated facts · R5 deadline slip · R6 broken paths after static export.

## 2. Sitemap
```
/                      language chooser → auto-redirect
/{kk|ru|en}/           Home
/{lang}/education/     KBTU, program, high school, languages, subjects by semester, prerequisite map
/{lang}/education/map/ Prerequisite map, full width
/{lang}/experience/    Work & teaching timeline
/{lang}/projects/      Project cards
/{lang}/beyond/        Hobbies, achievements, extracurricular
/{lang}/plans/         Future study & career plans
/{lang}/contact/       Contact channels + privacy statement
/404.html              Not found
```

## 3. Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | Home page shows name, role, short intro, "right now" block and links to every section. |
| FR-02 | Education page shows KBTU, degree, program, years and previous high school. |
| FR-03 | Subjects are listed grouped by semester with code, name, credits, short description and status (completed / in progress); no grades. |
| FR-04 | Experience page shows a reverse-chronological timeline of work and teaching. |
| FR-05 | Projects page shows project cards with description, stack and safe public links. |
| FR-06 | Beyond page shows hobbies, achievements and extracurricular activities. |
| FR-07 | Plans page shows short-term and long-term study/career plans. |
| FR-08 | Contact page lists channels (Telegram, GitHub, email, Instagram…) and a privacy statement. |
| FR-09 | A language switcher (kk/ru/en) is present on every page and keeps the current page when switching. |
| FR-10 | `/` detects the preferred language (saved choice → browser language → default) and redirects; links are shown if JS is off. |
| FR-11 | Light/dark theme toggle; initial theme follows OS; choice is remembered. |
| FR-12 | Unknown URLs show a localized-friendly 404 page with a link home. |
| FR-13 | Home hero and section headers have a subtle parallax effect on scroll; content stays fully usable without it. |
| FR-15 | Interactive prerequisite map: select a course, switch between Prerequisites (courses leading to it) and Unlocks (courses it opens), search courses, zoom/pan, reset, and a details panel. |
| FR-16 | Light (bone ivory / near-black) and dark (midnight navy / gold / ivory) blueprint themes. |
| FR-14 | Contact channels and key actions use recognizable icons (Lucide; Ionicons for brand logos) with accessible labels. |

## 4. Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Usable without horizontal scroll at 360, 768, 1280 px; mobile menu below `md`. |
| NFR-02 | Usability | Any section reachable in ≤ 2 clicks from any page; active nav item highlighted. |
| NFR-03 | Accessibility | WCAG 2.1 AA: semantic landmarks, skip link, one h1, alt text, focus visible, contrast ≥ 4.5:1, reduced-motion respected; Lighthouse a11y ≥ 95. |
| NFR-04 | Privacy | No phone, address, DOB, grades, documents; no cookies/analytics; only `lang` and `theme` in localStorage. |
| NFR-05 | Security | HTTPS forced via .htaccess; no secrets in repo; external links `rel="noopener noreferrer"`; no third-party scripts. |
| NFR-06 | Performance | Static HTML; Lighthouse performance ≥ 90 on mobile; self-hosted fonts; JS only for interactive islands. |
| NFR-07 | Maintainability | FSD layers enforced by ESLint; content separate from UI; TS strict; missing translation = compile error. |
| NFR-08 | i18n | Correct `<html lang>`, UTF-8, hreflang alternates, Kazakh glyphs render on the deployed site. |
| NFR-09 | Compatibility | Latest Chrome, Firefox, Safari (iOS), Edge. |

## 5. User stories & acceptance criteria
**US-01** As a teacher, I want to see Nikita's education so that I can check the required content.
- AC-01 Given I open `/en/education/`, When the page loads, Then I see KBTU, the program 6B06102, years and the high school.
- AC-02 Given the subjects list, When I read semester 5, Then its subjects are marked "In progress" and no grade is shown anywhere.

**US-02** As a Kazakh-speaking visitor, I want the site in Kazakh so that I read it in my language.
- AC-03 Given I am on `/en/projects/`, When I choose ҚАЗ, Then I land on `/kk/projects/` with all text in Kazakh.
- AC-04 Given any kk page, When I inspect it, Then `<html lang="kk">` and the title/description are Kazakh.

**US-03** As a first-time visitor, I want to land in my language automatically so that I don't search for a switcher.
- AC-05 Given my browser language is ru and no saved choice, When I open `/`, Then I am redirected to `/ru/`.
- AC-06 Given I previously chose kk, When I open `/`, Then I am redirected to `/kk/`.

**US-04** As a recruiter on a phone, I want to browse comfortably so that I can evaluate Nikita quickly.
- AC-07 Given a 360 px wide screen, When I open any page, Then there is no horizontal scroll and the menu opens with a button that has `aria-expanded`.

**US-05** As a recruiter, I want to see projects with code links so that I can assess skills.
- AC-08 Given the projects page, When I click "Source code", Then the GitHub repo opens in a new tab with `rel="noopener noreferrer"`.

**US-06** As a visitor, I want to contact Nikita without seeing his private data so that communication is safe for both.
- AC-09 Given the contact page, When I look at the channels, Then Telegram/GitHub/email links work and no phone number appears in the page or its source.
- AC-10 Given the contact page, Then a privacy statement is visible in the current language.

**US-07** As a keyboard / screen-reader user, I want accessible navigation so that I can use the site without a mouse.
- AC-11 Given any page, When I press Tab first, Then a "Skip to content" link appears and moves focus to `<main>`.
- AC-12 Given any page, When I run Lighthouse, Then accessibility score ≥ 95.

**US-08** As a visitor who prefers dark mode, I want a dark theme so that reading is comfortable.
- AC-13 Given my OS is in dark mode, When I open the site, Then it renders dark without a flash; the toggle switches and remembers the theme.

**US-10** As a visitor, I want a lively but calm page so that the site feels crafted without distracting me.
- AC-15 Given a browser that supports scroll-driven animations, When I scroll the Home page, Then hero layers move at different speeds using only transform/opacity, and CLS stays < 0.1.
- AC-16 Given `prefers-reduced-motion: reduce` or an unsupported browser, When I open any page, Then there is no parallax and all content is visible and static.

**US-11** As a student or teacher, I want to explore how courses depend on each other so that I understand the structure of the program.
- AC-17 Given the map, When I select CSCI2105 in Prerequisites mode, Then CSCI1103 and CSCI1102 are highlighted and the details panel shows the course.
- AC-18 Given CSCI1102 is selected, When I switch to Unlocks, Then CSCI2104, STAT2201, CSCI2105 and courses depending on them (INFT2205, CSCI2106) are highlighted.
- AC-19 Given the search box, When I type a code or name in kk/ru/en, Then matching courses are suggested; When nothing matches, Then a localized "no course found" message appears.
- AC-20 Given a zoomed or panned map with a selection, When I press Reset, Then selection and search clear and the whole graph fits the view.
- AC-21 Given keyboard only, When I Tab into the map, Then I can focus nodes, select with Enter and close the panel with Escape; a list view gives the same information as text.

**US-09** As a visitor following a broken link, I want a helpful 404 so that I don't get lost.
- AC-14 Given `/en/nope/`, When it loads on the host, Then the 404 page shows with a link to home.

## 6. Backlog (MoSCoW) & iterations
| Pri | Item | FR/US | Iter |
|---|---|---|---|
| Must | Project setup, FSD, static export, tokens | NFR-07 | 1 |
| Must | i18n core + switcher + root redirect | FR-09, FR-10, US-02/03 | 1 |
| Must | Header/footer/mobile nav, Home | FR-01, US-04 | 1 |
| Must | Education + subjects | FR-02, FR-03, US-01 | 1 |
| Must | Experience, Projects, Contact + privacy | FR-04/05/08 | 1 |
| Must | Beyond, Plans, 404 | FR-06/07/12 | 2 |
| Must | Deploy to InfinityFree + .htaccess | NFR-05 | 2 |
| Should | Theme toggle | FR-11, US-08 | 2 |
| Must | Icon wrapper (Lucide + Ionicons) | FR-14 | 1 |
| Should | Parallax + animations | FR-13, US-10 | 2 |
| Must | Prerequisite map (graph lib, entity data, features, widget) | FR-15, US-11 | 2 |
| Must | Blueprint themes (tokens) | FR-16 | 1 |
| Must | Replace image placeholders with real images | IMAGES.md | 2 |
| Could | Photo, Korean language | — | 3 |
| Won't | Auth, blog, contact form | — | — |

Change log after each checkpoint: see `TODO.md → Checkpoint notes`.
