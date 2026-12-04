---
title: "TSIS #01 — Vibe-Coded Personal Website"
---

# TSIS #01 — Vibe-Coded Personal Website

| | |
|---|---|
| **Student** | Nikita Li |
| **University** | Kazakh-British Technical University (KBTU), Almaty |
| **Program** | 6B06102 Computer Technology and Software, 3rd year |
| **Course** | Software Engineering |
| **Date** | 2026-12-04 |
| **Public URL** | https://nikita-dev.page.gd/ |
| **Repository** | https://github.com/bzrcerk/li-nikita |
| **Vibe-coding platform** | Claude Code (Anthropic CLI agent) + Claude.ai. Model: Claude Opus 5.5 |

## Contents
1. Introduction · 2. Requirements · 3. Agile plan · 4. Content, privacy and ethics · 5. Design · 6. Implementation · 7. Multilingual experience and accessibility · 8. Testing and quality · 9. AI workflow and agentic review · 10. Deployment and launch · 11. Reflection · Appendix A Evidence files · Appendix B Glossary · Appendix C Screenshots

---

## 1. Introduction
*This chapter frames the project for all tasks T1–T8.*

The goal was a personal website that presents Nikita Li (education, subjects, experience, projects, interests, plans and contacts) in **Kazakh, Russian and English**, built with AI-assisted "vibe coding" and backed by verifiable engineering evidence. It was hosted for free on InfinityFree.

- **Audience:** KBTU teachers (assessment), recruiters / tech leads, potential students & parents (teaching background).
- **User goals:** quickly understand who Nikita is, what he studied, what he built, how to contact him — in their language.
- **Constraints:** free InfinityFree hosting (static files, Apache, HTTPS subdomain); no paid host/domain; deadline 2026-12-06 23:59; individual work.
- **Exclusions:** authentication, private area, backend, database, server-side contact form, blog/CMS, analytics.
- **Risks:** R1 InfinityFree limits (file count, no Node, occasional downtime) · R2 poor Kazakh translation · R3 oversharing personal data · R4 AI-fabricated facts · R5 deadline slip · R6 broken paths after static export.

**Platform used:** Claude.ai for planning (requirements, agent instructions) and Claude Code for implementation, testing, debugging, refactoring and an independent agentic review. The model was Claude Opus 5.5 throughout. All AI work is logged in Chapter 9 and in `03_AI_Evidence.pdf`.

**Result in numbers:** 16 functional and 9 non-functional requirements · 11 user stories · 21 acceptance criteria · 9 pages × 3 languages (28 static HTML files) · 127 unit and 86 e2e tests · 18 review findings handled · 39+ commits.

## 2. Requirements
*T1: the requirements baseline, written before the code (`docs/SPEC.md`, committed 2026-12-02, before the page implementation commits).*

### 2.1 Functional requirements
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

### 2.2 Non-functional requirements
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

### 2.3 User stories and acceptance criteria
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

## 3. Agile plan
*T1: a prioritised backlog delivered in iterations, with a checkpoint change log.*

### 3.1 Backlog (MoSCoW)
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

### 3.2 Iterations
| Iteration | Dates | Goal | Delivered (evidence: `git log`, `TODO.md`) |
|---|---|---|---|
| 0 — Planning | 2026-12-01 | Requirements, content, agent rules | SPEC, CONTENT, AGENTS.md, CLAUDE.md, TODO (Claude.ai) |
| 1 — Core | 2026-12-01 → 12-02 | Scaffold, static export, FSD, i18n core, shell, Home, Education | Blocks 1–4.2; header/switcher/theme; subjects; map logic |
| 2 — Features | 2026-12-02 | All content pages, prerequisite map, motion | Blocks 4.3–7.5; map widget, parallax, project sheets |
| 3 — Quality and launch | 2026-12-03 → 12-06 | 404/.htaccess, real content, tests, review, docs, deploy | 404, Vitest/Playwright, html-validate, review fixes, documentation; deploy blocked by the InfinityFree incident |

Commits per day: 2026-12-01: 3 · 2026-12-02: 36.

### 3.3 Checkpoint change log
| # | Checkpoint | Date | Teacher feedback | What changed |
|---|---|---|---|---|
| 1 | Requirements approval | [[STUDENT]] | [[STUDENT]] | [[STUDENT]] |
| 2 | Design approval | [[STUDENT]] | [[STUDENT]] | [[STUDENT]] |
| 3 | Prototype review | [[STUDENT]] | [[STUDENT]] | [[STUDENT]] |
| 4 | Quality review | [[STUDENT]] | [[STUDENT]] | [[STUDENT]] |
| 5 | Launch review | [[STUDENT]] | [[STUDENT]] | [[STUDENT]] |

Changes driven by the owner during development (recorded in `TODO.md` and `docs/CONTENT.md`): no more images after the portrait (placeholders removed, 2026-12-03); real electives and semesters 7–8 added from the registrar; HFT tools added; Vitest adopted for unit tests.

### 3.4 Backlog refinement: from the mockups to the final site
The mockups (§5.2) were the starting point of the backlog, not a fixed contract. In every iteration I compared the built pages with the mockups and the requirements and refined the backlog: items were changed, split, added or dropped. This is the Agile technique of **backlog refinement** together with **incremental delivery**: each iteration produced a working site, and the next one improved it. The table lists every change against the mockups, with the reason and the iteration.

| # | In the mockup | In the final site | Why it changed | Iter |
|---|---|---|---|---|
| BR-01 | 5 menu items (Home, Education, Experience, Projects, Contact) | 7 items: **Beyond code** and **Plans** added | TSIS requires hobbies, achievements, extracurricular activities and future plans (FR-06, FR-07) | 1 |
| BR-02 | Home hero with a 3D glass-architecture render | Blueprint grid with parallax layers and a "blueprint cursor" (crosshair, live coordinates), plus my real portrait | No licensed 3D art; CSS grids weigh nothing and keep Lighthouse at 100; the blueprint idea became the design concept (FR-13, FR-16) | 2 |
| BR-03 | Projects as a photo carousel with filters (Smart Campus, ESP32 robot) | Real projects (HabitFlow, University Management System, this site) as **blueprint drawing sheets** with an exploded axonometric view and a title block | The mockup projects were placeholders, not mine (no false claims, risk R-03). I decided on 2026-12-03 not to add more photos, so the sheets are pure CSS | 2–3 |
| BR-04 | Education with semester tabs S1–S8 and a short prerequisite chain | Progress card (semester 5 of 8, ECTS, finished courses), a semester list with every course, and a link to the full map | Tabs hide 7 of 8 semesters; the list shows everything and works without JavaScript (NFR-02) | 1 |
| BR-05 | Prerequisite map: 3 columns and one chain | All 8 semesters and the real KBTU plan, Prerequisites/Unlocks modes, search in 3 languages, zoom/pan/reset, keyboard control and a text list view | Became the signature feature; accessibility needs keyboard and list access (FR-15, US-11, AC-17–21) | 2 |
| BR-06 | Experience as "case study" cards | Timeline: HFT (fullstack developer) and teaching, with results in aggregate numbers | My real experience is work and teaching, not coursework case studies; student data only as anonymous totals (R-09) | 2 |
| BR-07 | Contact page with a form (name, email, message) | Contact links (email with a copy button, Telegram, GitHub, Instagram), local time and a privacy statement | Static hosting has no backend for a form; a third-party form service would send visitors' data elsewhere (ADR-05, FR-08, FR-14) | 1 |
| BR-08 | One language visible (ENG) | Full kk/ru/en with a switcher that keeps the page, hreflang and a trilingual 404 | Core TSIS requirement (FR-09, FR-10, FR-12) | 1–3 |
| BR-09 | Animations not specified | Finite decorative loops, a **pause** button for the skills marquee, everything off under reduced motion | Found in the agentic review (F-01, WCAG 2.2.2) | 3 |
| BR-10 | — | Kazakh wording fixes and a shorter HSTS header | Found in the AI reviews on 2026-12-03 (Exchanges 9 and 10) | 3 |

Kept from the mockups without change: the two themes (bone ivory / midnight navy with gold), the huge page titles with small mono labels, the header layout (name left, menu centre, ҚАЗ/РУС/ENG and the theme toggle right) and the prerequisite map's details panel on the right.

## 4. Content, privacy and ethics
*T2: a content inventory in three languages, privacy classification, risk assessment and a safe contact method.*

### 4.1 Content inventory (published)
| ID | Item | Page | kk | ru | en | Type | Source | Owner | License / permission | Class |
|---|---|---|---|---|---|---|---|---|---|---|
| CI-01 | Name "Nikita Li" | all (header, Home h1, metadata) | ✓ | ✓ | ✓ | text | self | Nikita Li | own | public |
| CI-02 | Role "Fullstack developer · CS student" + intro | Home | ✓ | ✓ | ✓ | text | CV (2026-11-03) | Nikita Li | own | public |
| CI-03 | City (Almaty) and local time (UTC+5) | Home, Contact | ✓ | ✓ | ✓ | text | self | Nikita Li | own | public |
| CI-04 | Portrait photo (IMG-01) | Home hero | ✓ alt | ✓ alt | ✓ alt | photo | own photo, `public/images/home/hero.webp` | Nikita Li | own, consent 2026-12-03 | public |
| CI-05 | University, degree, program 6B06102, years 2024–2028 | Education | ✓ | ✓ | ✓ | text | KBTU study plan | KBTU / Nikita | public academic info | public |
| CI-06 | High school "Gymnasium No. 8" | Education | ✓ | ✓ | ✓ | text | CV | Nikita Li | own | public |
| CI-07 | Spoken languages and levels (ru native, en C1, kk A2, ko A2) | Education | ✓ | ✓ | ✓ | text | CV | Nikita Li | own | public |
| CI-08 | Subjects of semesters 1–8: code, name, ECTS, status, 1-line description | Education, map | ✓ | ✓ | ✓ | text/data | study plan + registrar (codes only) | KBTU / Nikita | public academic info | public |
| CI-09 | Prerequisite links | Education map | ✓ | ✓ | ✓ | data | study plan | KBTU | public | public |
| CI-10 | HFT Limited: Fullstack developer, Sep 2026 – present, areas and tools | Experience, Home | ✓ | ✓ | ✓ | text | Nikita (2026-12-02/03), company name from hft.kz footer | Nikita Li | own; company name is public | public |
| CI-11 | Samgau Academy and Tesla Education: teacher | Experience | ✓ | ✓ | ✓ | text | CV | Nikita Li | own | public |
| CI-12 | Teaching results (≈70 students, ≈40 grants, 100+/140) | Experience | ✓ | ✓ | ✓ | text | Nikita (approximate, 2026-12-02) | Nikita Li | own; labelled "approximately" | public |
| CI-13 | Project HabitFlow + GitHub link | Projects, Home | ✓ | ✓ | ✓ | text/link | github.com/bzrcerk | Nikita Li | own repo | public |
| CI-14 | Project University Management System + link (team lead role) | Projects | ✓ | ✓ | ✓ | text/link | github.com/llifwx/OOP-Final | team (repo owned by a teammate) | public repo; role stated by Nikita; [[STUDENT: confirm the teammate agrees to the link]] | public |
| CI-15 | Project "This website" | Projects, Home | ✓ | ✓ | ✓ | text | this repo | Nikita Li | own | public |
| CI-16 | Skills (24 technologies) | Home | names are international | ✓ | ✓ | text + logos | CONTENT.md | Nikita Li | logos: Simple Icons CC0, nominative use | public |
| CI-17 | Hobbies (billiards, basketball, gym) | Beyond | ✓ | ✓ | ✓ | text + icons | CV | Nikita Li | own | public |
| CI-18 | Achievements (olympiads, university offers, 80% HSE discount) | Beyond | ✓ | ✓ | ✓ | text | CV | Nikita Li | own; no certificates shown | public |
| CI-19 | Extracurricular (teaching competitive programming, school parliament) | Beyond | ✓ | ✓ | ✓ | text | CV | Nikita Li | own | public |
| CI-20 | Plans (short and long term; example companies) | Plans | ✓ | ✓ | ✓ | text | CV + Nikita | Nikita Li | own; company names marked as examples, not offers | public |
| CI-21 | Email lnikbzr@gmail.com (`mailto:` + copy button) | Contact, footer | ✓ | ✓ | ✓ | link | self | Nikita Li | own; confirmed public 2026-12-03 | public |
| CI-22 | Telegram @gimglnl | Contact | ✓ | ✓ | ✓ | link + icon (Lucide Send) | self | Nikita Li | own | public |
| CI-23 | GitHub bzrcerk | Contact, Projects | ✓ | ✓ | ✓ | link + icon (Ionicons) | self | Nikita Li | own | public |
| CI-24 | Instagram @bzrgimglnl | Contact | ✓ | ✓ | ✓ | link + icon (Ionicons) | self | Nikita Li | own; confirmed 2026-12-03 | public |
| CI-25 | Privacy statement (what is stored and what is not published) | Contact | ✓ | ✓ | ✓ | text | written for the site | Nikita Li | own | public |
| CI-26 | Navigation, buttons, aria-labels, metadata titles/descriptions | all | ✓ | ✓ | ✓ | text | dictionaries | Nikita Li | own | public |
| CI-27 | 404 page (all three languages on one page) | 404 | ✓ | ✓ | ✓ | text | dictionaries | Nikita Li | own | public |
| CI-28 | Fonts Onest, JetBrains Mono | all | — | — | — | font | Fontsource | Onest / JetBrains | SIL OFL 1.1 | public |
| CI-29 | UI icons | all | — | — | — | icon | Lucide | Lucide contributors | ISC | public |
| CI-30 | Favicon | all | — | — | — | icon | `app/favicon.ico` (create-next-app default) | Vercel template | MIT (template); a custom favicon is a possible later improvement | public |
| CI-31 | Blueprint grid, parallax panels, project "drawings" | Home, Projects | — | — | — | CSS/SVG | written in this repo | Nikita Li | own | public |
| CI-32 | Design reference mockups (12) | not shipped; shown in this report (§5.2) | — | — | — | image | `docs/design/reference/`, collected by the owner | various | target picture for the design; no asset reused on the site | report only |

### 4.2 Omitted personal data
| ID | Item | Reason |
|---|---|---|
| OM-01 | Phone number / WhatsApp | TSIS privacy rule; `wa.me/<number>` would expose the number. Enforced by the unit privacy scan (`+7 7…`, `8 7…`, `tel:`, `wa.me`) and an e2e check |
| OM-02 | Home address | TSIS privacy rule; only the city is shown |
| OM-03 | Date of birth, age, gender | TSIS privacy rule; the unit test fails on any `dd.mm.yyyy` date in the sources |
| OM-04 | Grades, GPA, transcripts | TSIS privacy rule; the registrar screenshots used for course names were **not** stored in the repo; no grade field exists in the `Subject` type |
| OM-05 | Citizenship, documents, car/licence | TSIS privacy rule |
| OM-06 | LinkedIn | The owner has no account |
| OM-07 | HFT landing page link | Commercial work; needs the employer's permission, so the link is left out until HFT allows it |
| OM-08 | Private photos, photos of other people | None used; no permission needed |

### 4.3 Privacy and ethical risk assessment
| # | Risk | Example in this project | Likelihood | Impact | Mitigation | Status |
|---|---|---|---|---|---|---|
| R-01 | **Oversharing** personal data | Phone, date of birth or grades from the CV or the registrar screenshots end up on the site | Medium | High | Each item classified P/O in `CONTENT.md`; omitted items listed in the content inventory; unit test `privacy.test.ts` scans `src/` and `app/` for phone formats, `tel:`, `wa.me`, `GPA` and dates; e2e checks the contact page has no `tel:`/`wa.me`; registrar screenshots not stored in the repo | mitigated |
| R-02 | **Copyright** | Copying layout or images from the design reference; using brand logos | Medium | Medium | The reference is "inspiration, not a spec" (`REFERENCE.md`) and not shipped; all images are own; fonts OFL, icons ISC/MIT/CC0 and listed in `LICENSES.md`; brand logos only used nominatively | mitigated |
| R-03 | **False claims** | The AI invents a company name, a date, a skill or a result | High | High | Agents may use only facts from `CONTENT.md`; missing facts became `TODO_CONTENT` (compile-time and test-time checks); the HFT name was verified on hft.kz; teaching results labelled "approximately"; example companies in Plans labelled as examples, not offers; ECTS per semester checked against the study plan by a unit test | mitigated |
| R-04 | **Bias / tone in AI-generated text** | Inflated self-praise, gendered or culturally skewed wording, machine-translated Kazakh that sounds unnatural | Medium | Medium | Neutral, factual style rule; descriptions are one line "what was learned"; the owner reviews kk/ru/en (TODO 4.7) | done — AI-assisted kk review, 11 fixes (Exchange 9), 2026-12-03 |
| R-05 | **Account security** | GitHub, InfinityFree or email takeover → defacement or malicious upload | Low | High | 2FA on GitHub and email (TODO 0.5); no credentials in the repo (`git log -p` scan in `security-review.md`); FTP password never shared with the AI or written to files; deploy is a manual upload | partly — [[STUDENT: confirm 2FA is on]] |
| R-06 | **Translation errors** | A wrong Kazakh term on the Education page; a missing key | Medium | Medium | Typed dictionaries (missing key = compile error); `i18n.test.ts`; Kazakh glyph check; personal review | done — AI-assisted kk review, 11 fixes (Exchange 9), 2026-12-03 |
| R-07 | **Contact spam** | The published email is scraped by bots | High | Low | Email only (no form, so no form spam); a Gmail spam filter; obfuscation rejected for accessibility reasons (review F-02); Telegram as an alternative channel | accepted |
| R-08 | **Third-party tracking** | Analytics or CDN fonts leak visitor data | Low | Medium | No analytics, cookies or third-party scripts; fonts self-hosted; only `lang`/`theme` in `localStorage`, stated in the privacy statement | mitigated |
| R-09 | **Other people's data** | A teammate's repository linked, students mentioned in teaching results | Low | Medium | Only aggregate, anonymous numbers for students; the UMS repo is public and the owner was its team lead | partly — [[STUDENT: teammate OK for the link]] |
| R-10 | **Hosting availability** | InfinityFree outage, suspension or file limits make the site unreachable on the demo day | Medium | High | The source is on GitHub; `out/` can be rebuilt in 1 minute; a zip of `out/` is kept; the outage of 2026-12-03 is documented with timestamps; fallback hosting only with the teacher's approval | partly |

### 4.4 Contact method
Visitors contact Nikita through links only: `mailto:` with a copy button, Telegram, GitHub and Instagram. There is no form, so the site collects no personal data and exposes no spam endpoint (ADR-05). No phone number is published (WhatsApp is omitted because `wa.me` would reveal it). A visible, localized privacy statement explains that only the language and theme choice are stored in the browser.

## 5. Design
*T3: sitemap, design mockups, UML diagrams, architecture, decisions and reused components.*

### 5.1 Sitemap
All pages exist in three languages under a URL prefix. `trailingSlash: true` means every page is a folder with an `index.html` in `out/`.

![Sitemap](../diagrams/sitemap.svg)

*Editable source: `docs/diagrams/sitemap.mmd` (Mermaid).*

| Path | Page slice | Title key | Reachable from |
|---|---|---|---|
| `/` | `pages/choose-language` | static "Nikita Li" | direct visit |
| `/{lang}/` | `pages/home` | `meta.pages.home` | header logo, nav, 404 |
| `/{lang}/education/` | `pages/education` | `meta.pages.education` | nav, Home section card |
| `/{lang}/education/map/` | `pages/education` (`EducationMapPage`) | `meta.pages.map` | Education "Open full screen", Home stat tile |
| `/{lang}/experience/` | `pages/experience` | `meta.pages.experience` | nav, Home |
| `/{lang}/projects/` | `pages/projects` | `meta.pages.projects` | nav, Home CTA and featured strip |
| `/{lang}/beyond/` | `pages/beyond` | `meta.pages.beyond` | nav, Home |
| `/{lang}/plans/` | `pages/plans` | `meta.pages.plans` | nav, Home |
| `/{lang}/contact/` | `pages/contact` | `meta.pages.contact` | nav, footer, Home |
| `/404.html` | `pages/not-found` via `app/global-not-found.tsx` | "404 · Nikita Li" | Apache `ErrorDocument 404` and `403` |

Every section is at most **one click** from any page (the header nav is on all pages), which meets NFR-02 (≤ 2 clicks).

### 5.2 Design references (desktop mockups)
Before coding I fixed the look of the site with a set of concept mockups for every main page, each in a light and a dark variant (`docs/design/reference/01–12.webp`, 1400×876). They define the layout of each page, the navigation with the language switcher and the theme toggle, the type scale (very large page titles, small mono labels) and the two themes: bone ivory with near-black controls, and midnight navy with muted gold. They are a target picture, not a spec: where a mockup conflicted with the requirements, privacy or the hosting limits, the requirements won (`docs/design/REFERENCE.md`). How the implementation moved away from the mockups is recorded as backlog refinement in §3.4. The mobile layouts were designed directly in code with the same structure (one column, burger menu); the result is in Appendix C.3.

<div class="shots"><figure><img src="../design/reference/01.webp"><figcaption>Home — light</figcaption></figure><figure><img src="../design/reference/04.webp"><figcaption>Home — dark</figcaption></figure></div>
<div class="shots"><figure><img src="../design/reference/07.webp"><figcaption>Education with semester tabs — light</figcaption></figure><figure><img src="../design/reference/02.webp"><figcaption>Education — dark</figcaption></figure></div>
<div class="shots"><figure><img src="../design/reference/05.webp"><figcaption>Prerequisite map — light</figcaption></figure><figure><img src="../design/reference/03.webp"><figcaption>Prerequisite map — dark</figcaption></figure></div>
<div class="shots"><figure><img src="../design/reference/11.webp"><figcaption>Experience as case studies — light</figcaption></figure><figure><img src="../design/reference/06.webp"><figcaption>Experience — dark</figcaption></figure></div>
<div class="shots"><figure><img src="../design/reference/12.webp"><figcaption>Projects carousel with photos — light</figcaption></figure><figure><img src="../design/reference/08.webp"><figcaption>Projects — dark</figcaption></figure></div>
<div class="shots"><figure><img src="../design/reference/10.webp"><figcaption>Contact with a form — light</figcaption></figure><figure><img src="../design/reference/09.webp"><figcaption>Contact — dark</figcaption></figure></div>

### 5.3 Use-case diagram
![Use-case diagram](../diagrams/use-case.svg)

*Editable source: `docs/diagrams/use-case.mmd` (Mermaid).*

### 5.4 Sequence diagram: language switching
![Sequence diagram: language switching](../diagrams/sequence-language-switch.svg)

*Editable source: `docs/diagrams/sequence-language-switch.mmd` (Mermaid).*

### 5.5 Component diagram (FSD layers)
![Component diagram](../diagrams/component.svg)

*Editable source: `docs/diagrams/component.mmd` (Mermaid).*

### 5.6 Architecture
#### 1. Overview
The site is a **static export**. `next build` with `output: "export"` renders every page for every language at build time into plain HTML, CSS and JS in `out/`. Apache on InfinityFree serves these files as they are: there is no Node.js, server code or database at runtime.

```
 TypeScript content + dictionaries ──► next build (React Server Components, SSG) ──► out/ (HTML/CSS/JS/fonts/images + .htaccess)
                                                                                         │ manual upload (File Manager zip / FTP)
                                                                                         ▼
 Browser ◄── HTTPS ── Apache (InfinityFree): .htaccess → HTTPS redirect, ErrorDocument 404/403 → /404.html, UTF-8, security headers
```

JavaScript runs only in small **client islands** (switcher, theme toggle, mobile menu, root redirect, prerequisite map, HFT tabs, copy button, clock, hero cursor, motion pause). Everything else is a Server Component rendered to static HTML, so all content stays readable without JS.

#### 2. Feature-Sliced Design layers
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

#### 3. Routing
- `app/(root)/layout.tsx` and `page.tsx`: the root layout for `/` (`<html lang="en">`). It renders `ChooseLanguagePage`, which shows three language links and mounts `LocaleRedirect`.
- `app/[lang]/layout.tsx`: the root layout for every localized page. It sets `<html lang={lang}>`, the theme script, the skip link, `SiteHeader`, `<main id="main">` and `SiteFooter`. `generateStaticParams()` returns `kk`, `ru` and `en`, and `dynamicParams = false`, so any other segment is a 404 at build time.
- `app/[lang]/<route>/page.tsx`: thin files. Each exports `generateMetadata` (localized title and description, `canonical`, hreflang alternates kk/ru/en + `x-default`) and renders the page slice.
- `app/global-not-found.tsx` (with `experimental.globalNotFound`): one 404 for both root layouts, exported as `out/404.html`. Because Apache serves one file for every locale, the page shows all three languages.

#### 4. Navigation model
- The header nav lists 7 sections (`navItems` in `shared/config`). The active item gets `aria-current="page"`.
- At ≥ `lg` the nav is inline. Below `lg` it moves into a disclosure menu: `aria-expanded`, `aria-controls`, a Tab/Shift+Tab focus trap, and Escape closes it and returns focus.
- The Home page links every section (section cards, stat tiles, featured projects).
- The 404 page links each language's Home page.

#### 5. Language switching
The **URL segment is the single source of truth** for the language. Nothing is stored on a server, and no cookie is used.
1. **Switcher** (`features/switch-language/LanguageSwitcher`): reads `usePathname()`, swaps the first segment (`/en/projects/` → `/kk/projects/`), so the visitor stays on the same page, and saves the choice to `localStorage["lang"]`.
2. **Root redirect** (`LocaleRedirect` on `/`): `matchLocale([saved, ...navigator.languages])` takes the first candidate whose primary subtag is supported (`ru-RU` → `ru`), else `en`, then calls `location.replace()`. Without JS the visitor sees the three links.
3. **Per-page metadata**: `<html lang>`, a localized `<title>`/description and hreflang alternates.
4. **Type safety**: `en.ts` defines `Dictionary`; `ru.ts`/`kk.ts` are typed `Dictionary`; entity text is `Localized<T> = Record<Locale, T>`. A missing translation fails `tsc`.
The sequence diagram is in `docs/diagrams/sequence-language-switch.mmd`.

#### 6. Storage approach
| Data | Where | Why |
|---|---|---|
| All content (education, subjects, experience, projects, activities, contacts) | TypeScript modules in `src/entities/*/model/data.ts` | Versioned with the code; typed; compiled into static HTML; no database needed |
| UI strings | `src/shared/i18n/dictionaries/{en,ru,kk}.ts` | Typed; a missing key is a compile error |
| Images, fonts | `public/`, `@fontsource-variable/*` (bundled) | Self-hosted, no third-party requests |
| Language choice | `localStorage["lang"]` | Only read on `/` for the redirect |
| Theme choice | `localStorage["theme"]` | Read by an inline `<head>` script before first paint (no flash) |
No cookies, analytics, forms or server storage. Every `localStorage` access is wrapped in `try/catch` (private mode or blocked storage).

#### 7. Theming and motion
- Colour, font and animation tokens live in `@theme` in `globals.css`. Light is bone ivory / near-black; dark is midnight navy / muted gold / ivory. Components use only token classes (`bg-paper`, `text-ink`, `text-accent`…), with no raw hex.
- The theme follows the OS on the first visit. The toggle (`role="switch"`) stores the choice. The `dark` class is set before React hydrates.
- Parallax uses CSS scroll-driven animations (`animation-timeline: scroll()`), transform and opacity only, inside `@supports` and `prefers-reduced-motion: no-preference`. Decorative loops run 3 times. The skills marquee has a pause button.

#### 8. Build, test and deploy pipeline
```
npm run typecheck → npm run lint → npm test (Vitest) → npm run build → npm run test:e2e (Playwright on serve + serve.json)
→ npm run check:html / check:links / check:lighthouse → zip out/ → upload to InfinityFree htdocs/ → post-deploy checks
```
`serve.json` (`cleanUrls`, `trailingSlash`, no directory listing) makes the local preview behave like Apache, so the e2e tests exercise the same URLs and 404 behaviour as the host.

### 5.7 Design decisions
### ADR-01 Static export instead of server rendering
- **Context:** InfinityFree serves static files only (Apache, PHP, no Node.js). The site has no user accounts or dynamic data.
- **Options considered:** (a) Next.js `output: "export"`; (b) a Node server on another host (Vercel); (c) plain hand-written HTML/CSS.
- **Decision:** (a) static export.
- **Consequences:** + free hosting allowed by TSIS; + fast (pre-rendered HTML, CDN-friendly); + nothing to attack on the server. − No middleware, redirects, rewrites or headers in `next.config` → the language redirect is client-side and the headers are in `.htaccess`. − Build-time values (job duration "3 mo", footer year) are frozen until the next deploy (review F-10, accepted).
- **Trade-off:** runtime flexibility is given up for zero-cost, low-risk hosting. Option (c) would have lost typed i18n and component reuse.

### ADR-02 URL-prefix i18n with typed dictionaries instead of an i18n library
- **Context:** three languages, about 200 UI strings, static export (so no middleware locale detection), and a rule to avoid unnecessary packages.
- **Options considered:** (a) `next-intl` / `next-i18next`; (b) own `[lang]` segment + TypeScript dictionaries; (c) a single URL with client-side switching.
- **Decision:** (b).
- **Consequences:** + a missing translation is a **compile error** (`ru`/`kk` typed as `Dictionary`, content as `Localized<T>`); + every language has its own crawlable URL with hreflang; + no dependency. − No ICU plural rules (simple `{n}` templates through `fill`); − adding a language means touching `locales` and adding a dictionary.
- **Trade-off:** library features (plurals, formatting) are given up for zero dependencies and stronger compile-time guarantees. Option (c) would break sharing links in a given language and SEO.

### ADR-03 Feature-Sliced Design instead of a flat `components/` folder
- **Context:** about 9 pages, a complex interactive widget (prerequisite map) and work produced by AI agents that need clear rules.
- **Options considered:** (a) flat `components/` + `lib/`; (b) FSD layers with lint-enforced boundaries.
- **Decision:** (b).
- **Consequences:** + an agent knows where code goes; + ESLint blocks upward and deep imports; + the map's features (search, zoom, mode) are reusable and testable on their own. − More folders and `index.ts` files; − some helpers had to move down to `shared` (e.g. `fill`, review F-06).
- **Trade-off:** a bit of ceremony buys maintainability and predictable AI output (NFR-07).

### ADR-04 Self-hosted variable fonts instead of Google Fonts
- **Context:** Kazakh needs the `cyrillic-ext` glyphs (ә ғ қ ң ө ұ ү һ і); privacy rule: no third-party requests.
- **Decision:** `@fontsource-variable/onest` and `jetbrains-mono` bundled with the build.
- **Consequences:** + no requests to Google (privacy, GDPR-style); + glyph coverage under our control; + works offline and behind restrictive networks. − About 100 KB more in the build; − updates come only through npm.
- **Trade-off:** a slightly larger first load for privacy and reliable Kazakh rendering.

### ADR-05 Contact links instead of a contact form
- **Context:** there is no backend. A PHP mail form on InfinityFree is possible but limited and attracts spam.
- **Decision:** `mailto:` with a copy button, plus Telegram, GitHub and Instagram links.
- **Consequences:** + no input to validate, no spam endpoint, no stored personal data; + accessible. − The visitor needs an email client or one of the apps.
- **Trade-off:** convenience is given up for security and privacy (NFR-04/05).

### 5.8 Reused components and licenses
Versions come from `node_modules/<pkg>/package.json` (2026-12-03). The "Approved" column records that the owner approved every package before it was installed (AGENTS.md → Dependencies).

#### Shipped to the browser (runtime)
| Component | Version | License | URL | How it is used | Approved |
|---|---|---|---|---|---|
| Next.js | 16.4.6 | MIT | https://nextjs.org | Framework, static export | pre-approved |
| React / React DOM | 19.3.0 | MIT | https://react.dev | UI runtime | pre-approved |
| Onest (via `@fontsource-variable/onest`) | 5.3.1 | SIL OFL 1.1 | https://fontsource.org/fonts/onest | Body font, self-hosted, Cyrillic + Kazakh glyphs | pre-approved |
| JetBrains Mono (via `@fontsource-variable/jetbrains-mono`) | 5.3.0 | SIL OFL 1.1 | https://fontsource.org/fonts/jetbrains-mono | Monospace font, self-hosted | pre-approved |
| Lucide (`lucide-react`) | 1.86.0 | ISC | https://lucide.dev | UI icons through the single `Icon` wrapper | pre-approved |
| react-icons → Ionicons 5 (`io5`) | 5.7.0 | MIT (react-icons), MIT (Ionicons) | https://react-icons.github.io/react-icons | Brand logos: GitHub, Instagram | pre-approved |
| react-icons → Simple Icons (`si`) | 5.7.0 | MIT (react-icons), CC0 1.0 (Simple Icons) | https://simpleicons.org | Technology logos in the skills marquee | approved 2026-12-02 |

Trademarks: the technology and brand logos (GitHub, Instagram, React, Django…) belong to their owners. They are used only to name the technology or link to the owner's profile, which is nominative use.

#### Development only (not shipped)
| Component | Version | License | Used for | Approved |
|---|---|---|---|---|
| TypeScript | 5.9.3 | Apache-2.0 | Type checking | pre-approved |
| Tailwind CSS + `@tailwindcss/turbopack` | 4.3.3 | MIT | Styling (CSS-first tokens) | pre-approved |
| ESLint + `eslint-config-next` | 9.39.5 / 16.4.6 | MIT | Linting, FSD import rules | pre-approved |
| `@types/node`, `@types/react`, `@types/react-dom` | 24.19.4 / 19.3.3 / 19.3.0 | MIT | Type definitions | pre-approved (node types bumped to ^24 for Vitest, 2026-12-03) |
| Playwright (`@playwright/test`) | 1.65.2 | Apache-2.0 | e2e tests | pre-approved |
| Vitest | 5.1.2 | MIT | Unit tests | approved 2026-12-03 |
| serve | 14.2.8 | MIT | Local preview of `out/` with Apache-like rules | approved 2026-12-03 |
| html-validate | 11.25.0 | MIT | HTML validation of the export | approved 2026-12-03 |
| linkinator | 8.1.0 | MIT | Broken-link check | approved 2026-12-03 |
| Lighthouse | 13.7.0 | Apache-2.0 | Performance/accessibility reports | approved 2026-12-03 |

#### Other reused material
| Item | Source | License / permission | Note |
|---|---|---|---|
| Design reference images | `docs/design/reference/01–12.webp` (screenshots collected by the owner) | Inspiration only; **no asset, code or layout copied** | See `docs/design/REFERENCE.md`. Not shipped to the site |
| Portrait | Own photo of Nikita Li | Own, published with consent (`docs/CONTENT.md`) | `public/images/home/hero.webp` |
| Course data (codes, names, ECTS, prerequisites) | KBTU study plan 6B06102 and the registrar office | Public academic information about the owner | Grades deliberately omitted |
| Copied code snippets | — | — | None. All code was generated in this repository with Claude Code and reviewed |

## 6. Implementation
*T4: vibe-coded implementation with a clean, maintainable codebase.*

- **Stack:** Next.js 16.4 (App Router, static export), React 19.3, TypeScript 5.9 strict with `noUncheckedIndexedAccess`, Tailwind CSS 4.3 (CSS-first tokens, no config file), Feature-Sliced Design.
- **Repository map:** `app/` contains thin routes; `src/{app,pages,widgets,features,entities,shared}` contains the FSD layers; `tests/{unit,e2e}`; `public/` holds `.htaccess` and the portrait; `docs/` holds all evidence. See the README.
- **Initial prompt and first usable output:** the exact initial prompt is in Exchange 1 of `03_AI_Evidence.pdf`. The first usable output was the planning pack (SPEC, CONTENT, AGENTS.md, CLAUDE.md, TODO), committed on 2026-12-02 (`2250b5a`, `f6ce76e`).
- **Semantic HTML and content separation:** landmarks (`header`, `nav`, `main`, `footer`), one `<h1>` per page (tested on 24 pages × 2 devices), content in typed TypeScript modules and dictionaries, presentation in components and design tokens only (no raw hex).
- **Cleanup done (T4 "generated files inspected"):** removed all `TODO_CONTENT` (the `check:content` script passes); removed the unused `ImagePlaceholder` component and unused public exports; moved duplicated interpolation into `shared/lib/fill`; compressed the design references 20 MB → 0.6 MB; the original photo and the course PDF are excluded from git; no secrets (scan in §8); every package was approved and is used (`LICENSES.md`); no `console.log` in the sources.
- **Commit history:** 39 commits so far, in Conventional Commits style (`feat(map): …`, `docs: …`), merged through pull requests per feature (#5–#9).

## 7. Multilingual experience and accessibility
*T5: three complete languages; accessibility as a requirement, not an extra.*

- **Completeness by construction:** `ru.ts`/`kk.ts` are typed as the `Dictionary` from `en.ts`, and entity text is `Localized<T>`. A missing key or language **fails compilation**. The unit test `i18n.test.ts` also checks that the key sets are equal, there are no empty strings or placeholders, and Kazakh-specific letters are present.
- **Coverage:** navigation, buttons, aria-labels, page titles and descriptions, alt text, the map's live announcements, the 404 page and the privacy statement are all translated.
- **Switching:** a URL prefix per language; the switcher keeps the page; the root redirect order is saved → browser → default; hreflang alternates and `x-default` on every page; `<html lang>` per locale.
- **Encoding:** UTF-8 (`<meta charset>` + `AddDefaultCharset UTF-8`). Fonts include `cyrillic-ext` for ә ғ қ ң ө ұ ү һ і. Checked locally on the built pages (screenshots in Appendix C); the check on the host is D-05.
- **Translation review:** a dedicated review of `kk.ts` against `en.ts` (Exchange 9 in `03_AI_Evidence.pdf`, 2026-12-03) found 0 High, 11 Medium and 21 Low issues. I applied 10 suggestions as given and 1 in a corrected form, for example the missing word "мемлекеттік" (state grant) and a fixed suffix that broke for some semester numbers. After the fix: `tsc` 0 errors, 127/127 unit tests, new build. Remaining Low style items are listed in the exchange.
- **Accessibility features:** skip link; visible focus ring; a focus trap and Escape in the mobile menu; a keyboard-operable map (roving focus, Enter/Escape, `aria-live`, text list view); Label-in-Name switcher links; a pause button for the marquee and finite decorative loops (WCAG 2.2.2); all motion off under `prefers-reduced-motion`; contrast of the muted token ≥ 4.8:1 in both themes.

## 8. Testing and quality
*T6: a test plan, ≥ 12 executed tests, traceability, automated checks, user testing and a security review.*

### 8.1 Executed tests (2026-12-03)
| TC | Category | Linked AC / req | Steps | Expected | Actual | Result | Evidence |
|---|---|---|---|---|---|---|---|
| TC-01 | Navigation | FR-01, FR-09, NFR-02 | Open all 8 pages × 3 languages (24 URLs) on desktop and mobile | 200, `<html lang>` = locale, exactly one `<h1>`, `main#main`, hreflang ×3 | 48/48 pass | ✅ | `e2e-2026-12-03.txt` "every page in every language" |
| TC-02 | Navigation | NFR-02 | Active nav item on `/en/projects/` | `aria-current="page"` on Projects | 2 matches (desktop + mobile nav) | ✅ | `grep -c 'aria-current="page"' out/en/projects/index.html` |
| TC-03 | Language switching | AC-03, FR-09 | On `/en/experience/` click "Русский" in the switcher | `/ru/experience/`, `localStorage.lang = "ru"` | As expected | ✅ | e2e "language switcher keeps the page…" |
| TC-04 | Language switching | AC-05, FR-10 | Browser locale `ru-RU`, open `/` | Redirect to `/ru/` | `/ru/` | ✅ | e2e "root redirects by browser language" |
| TC-05 | Language switching | AC-06 | Saved `lang = kk`, browser `ru-RU`, open `/` | Redirect to `/kk/` | `/kk/` | ✅ | e2e "root prefers the saved language" |
| TC-06 | Error handling / no-JS | FR-10 | JavaScript disabled, open `/` | Three visible links `/kk/`, `/ru/`, `/en/` | Visible | ✅ | e2e "root works without JavaScript" |
| TC-07 | i18n | AC-04, NFR-07/08 | Unit: compare dictionary keys; scan for empty strings and placeholders; Kazakh letters | ru/kk keys = en keys; no empty strings; ә ғ қ… present | Pass | ✅ | `unit-2026-12-03.txt` `i18n.test.ts` |
| TC-08 | Responsive | AC-07, NFR-01 | 360 px: `/kk/`, `/ru/education/`, `/en/projects/`, `/kk/contact/` | `scrollWidth ≤ innerWidth` | No overflow | ✅ | e2e "no horizontal scroll at 360px" |
| TC-09 | Responsive / a11y | AC-07, NFR-03 | 360 px: open the menu, Tab through, Shift+Tab, Escape | `aria-expanded` toggles; focus wraps; Esc closes and focuses the toggle | As expected | ✅ | e2e "mobile menu: aria-expanded, focus trap, Escape" |
| TC-10 | Links | AC-08, NFR-05 | Contact page: every `target=_blank` link | `rel` contains `noopener` | Pass | ✅ | e2e "contact page shows public channels only" |
| TC-11 | Links | FR-05/08 | linkinator crawl of the local preview, internal and external links | 0 broken | 0 broken (84 internal links over 25 pages; 41 links incl. external on 3 pages) | ✅ | `linkinator-2026-12-03.txt`, `linkinator-external-2026-12-03.txt` |
| TC-12 | Forms (n/a → contact actions) | AC-09 | There is no form by design (ADR-05). Check the contact channels and `mailto:` | Telegram, GitHub, Instagram and email present; no `tel:`/`wa.me` | Pass | ✅ | e2e "contact page…"; `privacy-secrets-scan` |
| TC-13 | Accessibility | AC-11, NFR-03 | Press Tab on `/en/` | "Skip to content" focused; Enter → `#main` | Pass | ✅ | e2e "skip link moves focus to main content" |
| TC-14 | Accessibility | AC-16, FR-13 | `prefers-reduced-motion: reduce`, open Home | No running infinite animations | 0 running | ✅ | e2e "reduced motion: no running animations" |
| TC-15 | Accessibility | WCAG 2.2.2 (review F-01) | Motion on: focus "Pause animation", press Enter | `aria-pressed=true`, marquee `animation-play-state: paused` | Paused | ✅ | e2e "the marquee can be paused without a mouse" |
| TC-16 | Theme | AC-13, FR-11 | OS light; click the dark switch; reload | `html.dark` set and kept after reload | Pass | ✅ | e2e "theme toggle switches and remembers" |
| TC-17 | Error handling | AC-14, FR-12 | Open `/en/nope/` | HTTP 404, `<h1>404</h1>`, kk/ru/en texts, "Go to home" → `/en/` | Pass | ✅ | e2e "unknown URL shows the trilingual 404" |
| TC-18 | Prerequisite map | AC-17 | Select CSCI2105 | Node pressed; details region "Algorithms…"; live text "Prerequisites of CSCI2105: 2" | Pass | ✅ | e2e `map.spec.ts`; unit `graph.test.ts` AC-17 |
| TC-19 | Prerequisite map | AC-18 | Select CSCI1102, switch to Unlocks | "Unlocks of CSCI1102: 5" | Pass | ✅ | e2e `map.spec.ts`; unit AC-18 |
| TC-20 | Prerequisite map | AC-19 | `/kk/education/map/`, type "деректер", Enter; then "zzzz" | Options shown, course selected; then no options + message | Pass | ✅ | e2e "search finds a course in Kazakh…" |
| TC-21 | Prerequisite map | AC-20 | Zoom in, then Reset | Transform changes, then returns to the initial fit | Pass (desktop; mobile skipped as a duplicate) | ✅ | e2e "zoom and reset" |
| TC-22 | Prerequisite map / a11y | AC-21 | Focus CSCI1103, Enter, Escape; open List view | Selected, then panel closed; list contains CSCI2105 | Pass | ✅ | e2e keyboard + list view tests |
| TC-23 | Data integrity | AC-01/02, FR-03 | Unit: ECTS per semester, unique codes, prerequisites exist | 34/26/29/31/29/31/34/26 = 240 | Pass | ✅ | `graph.test.ts` |
| TC-24 | Security / privacy | NFR-04/05 | Scan sources (unit) and `out/*.html` for phones, `tel:`, `wa.me`, GPA, dates; scan git history for secrets | 0 hits | 0 hits in sources and output; history hits are checklist text only | ✅ | `privacy.test.ts`; `privacy-secrets-scan-2026-12-03.txt` |
| TC-25 | HTML validity | NFR-03/07 | html-validate (recommended preset, React-serialisation style rules off) on `out/**/*.html` | No content-model errors | Fixed 1 real error (`<span>` in `<ol>`); 57 remaining are duplicate `nav` labels (desktop + mobile menu), the custom combobox and `aria-label` advisories | ⚠ | `html-validate-2026-12-03.txt` |
| TC-26 | Dependencies | NFR-05 | `npm audit` and `npm audit --omit=dev` | 0 in production | Production 0; 2 moderate in dev-only `linkinator → glob` (accepted, local tool) | ⚠ | `npm-audit-2026-12-03.txt`, `npm-audit-prod-2026-12-03.txt` |
| TC-27 | Build / static checks | NFR-07 | `npm run build`, `tsc --noEmit`, `npm run lint` | 0 errors | 0 errors; 28 static pages | ✅ | `build-`, `typecheck-`, `lint-2026-12-03.txt` |

**27 test cases executed: 25 passed, 2 passed with a documented note.** Automated totals: 127 unit tests ✅, 85 e2e tests ✅ (1 skipped as a duplicate on mobile), 0 broken links, 0 production vulnerabilities. Raw outputs: `docs/testing/evidence/`.

![Unit tests: 127 passed](../screenshots/evidence/term-unit.png)

![End-to-end tests (Playwright, desktop + mobile): 85 passed, 1 skipped](../screenshots/evidence/term-e2e.png)

![Lighthouse, Home kk, mobile: 100 / 100 / 100 / 100](../screenshots/evidence/lighthouse-kk-mobile.png)

### 8.2 Pending tests
| TC | Category | Linked | Steps | Expected | Result |
|---|---|---|---|---|---|
| TC-28 | Deployed-site check | NFR-05, AC-14 | `curl -I http://nikita-dev.page.gd/` and `https://…/en/nope/` | 301 → HTTPS; 404 page; security headers present | ⏳ pending: host upload blocked (InfinityFree File Manager/FTP down, 2026-12-03) |
| TC-29 | Deployed-site check | NFR-08, T5 | Open `/kk/` on the host; check ә ғ қ ң ө ұ ү һ і render; `Content-Type: charset=UTF-8` | Correct glyphs | ⏳ pending: host upload blocked (InfinityFree File Manager/FTP down, 2026-12-03) |
| TC-30 | Performance / a11y | AC-12, AC-15, NFR-06 | Lighthouse 13.7 on the local preview, Home kk/ru × mobile/desktop (2026-12-03 22:55, before the review fixes) | a11y ≥ 95, performance ≥ 90, CLS < 0.1 | **100/100/100/100** (perf/a11y/best-practices/SEO) and CLS 0 in all 4 runs · ⏳ deployed site: rerun after upload |
| TC-31 | Browser compatibility | NFR-09 | Manual pass in Chrome, Firefox, Safari (iOS), Edge: navigation, switcher, map, theme | Works; parallax off where unsupported | ⏳ [[STUDENT: TODO 9.3, screenshots]] |
| TC-32 | User testing | T6 | 6 tasks with one other person (`user-testing.md`) | Tasks completed; defects logged | ⏳ [[STUDENT: TODO 9.4]] |

### 8.3 Traceability
| AC | User story | Requirement(s) | Implemented in | Test(s) | Result |
|---|---|---|---|---|---|
| AC-01 | US-01 | FR-02 | `src/entities/education/model/data.ts`, `src/pages/education/ui/EducationPage.tsx` | TC-01, TC-23 | ✅ |
| AC-02 | US-01 | FR-03, NFR-04 | `src/entities/subject/model/data.ts` (`status: "inProgress"` for semester 5, no grade field in `types.ts`), `SemesterList.tsx` | TC-23, TC-24 | ✅ |
| AC-03 | US-02 | FR-09 | `src/features/switch-language/ui/LanguageSwitcher.tsx` | TC-03 | ✅ |
| AC-04 | US-02 | NFR-08 | `app/[lang]/layout.tsx` (`<html lang>`), `src/shared/i18n/lib.ts` (`pageMetadata`) | TC-01, TC-07 | ✅ |
| AC-05 | US-03 | FR-10 | `LocaleRedirect.tsx`, `shared/i18n/config.ts` (`matchLocale`) | TC-04, unit `i18n.test.ts` | ✅ |
| AC-06 | US-03 | FR-10 | same | TC-05, unit `i18n.test.ts` | ✅ |
| AC-07 | US-04 | NFR-01 | `widgets/site-header/ui/MobileNav.tsx`, responsive layouts | TC-08, TC-09 | ✅ |
| AC-08 | US-05 | FR-05, NFR-05 | `entities/project/ui/ProjectSheet.tsx` → `shared/ui/ExternalLink.tsx` | TC-10, TC-11 | ✅ |
| AC-09 | US-06 | FR-08, NFR-04 | `entities/contact/model/data.ts`, `pages/contact/ui/ContactPage.tsx` | TC-12, TC-24 | ✅ |
| AC-10 | US-06 | FR-08 | `ContactPage.tsx` privacy section, `contact.privacy` in 3 dictionaries | TC-01, TC-07 | ✅ |
| AC-11 | US-07 | NFR-03 | `app/[lang]/layout.tsx` (skip link, `main tabIndex=-1`) | TC-13 | ✅ |
| AC-12 | US-07 | NFR-03, NFR-06 | whole site | TC-30 (Lighthouse) | ✅ 100 on kk/ru local · ⏳ en/host |
| AC-13 | US-08 | FR-11, FR-16 | `features/toggle-theme` (`themeScript`, `ThemeToggle`), all 3 root layouts | TC-16 | ✅ |
| AC-14 | US-09 | FR-12 | `app/global-not-found.tsx`, `pages/not-found`, `public/.htaccess` | TC-17 (local), TC-28 (host) | ✅ local · ⏳ host |
| AC-15 | US-10 | FR-13 | `src/app/styles/globals.css` (scroll-driven parallax), `HomeHero.tsx` | TC-01 (renders), TC-30 (CLS = 0) | ✅ |
| AC-16 | US-10 | FR-13, NFR-03 | `globals.css` reduced-motion block, `motion-reduce:` variants | TC-14, TC-15 | ✅ |
| AC-17 | US-11 | FR-15 | `entities/subject/lib/graph.ts`, `widgets/prerequisite-map` | TC-18, unit `graph.test.ts` | ✅ |
| AC-18 | US-11 | FR-15 | same + `features/graph-mode-toggle` | TC-19, unit `graph.test.ts` | ✅ |
| AC-19 | US-11 | FR-15, NFR-08 | `features/course-search` (`normalize`) | TC-20, unit `lib.test.ts` | ✅ |
| AC-20 | US-11 | FR-15 | `features/graph-zoom`, `PrerequisiteMap.tsx` reset | TC-21 | ✅ |
| AC-21 | US-11 | FR-15, NFR-03 | `PrerequisiteMap.tsx` (roving focus, Enter/Escape, `aria-live`), `ListView.tsx` | TC-22 | ✅ |

## Requirements without a dedicated AC
| Req | Covered by |
|---|---|
| FR-04 Experience timeline | TC-01 (pages render in 3 languages), unit `lib.test.ts` (months) |
| FR-06 Beyond, FR-07 Plans | TC-01 |
| FR-14 Icons with labels | TC-01, TC-12; review: `Icon` is `aria-hidden`, icon-only buttons have `aria-label` |
| FR-16 Blueprint themes | TC-16 |
| NFR-07 Maintainability | TC-27 (lint enforces FSD), TC-07 (typed dictionaries) |
| NFR-09 Compatibility | TC-31 ⏳ |

**Coverage:** 21/21 ACs mapped, 19 ✅ locally, 2 waiting for Lighthouse or the host (AC-12, AC-15 CLS; AC-14 on the host).

### 8.4 Defects found and fixed during testing
| ID | Found by | Defect | Fix |
|---|---|---|---|
| D-01 | html-validate | `<span>` (decorative pipeline rail) directly inside `<ol>` on Home is an invalid content model | Moved the rail into a wrapper `div` next to the list |
| D-02 | e2e (first run) | Local server listed directories instead of serving `index.html`, so every page test failed | `serve.json` with `cleanUrls`, `trailingSlash`, no directory listing, matching Apache |
| D-03 | e2e | The zoom test read an SVG attribute, but the view is a CSS `transform` | The test reads `style.transform` |
| D-04 | unit privacy test | The placeholder site URL `TODO_CONTENT.example.com` was still in `site.ts` | Set the real domain `nikita-dev.page.gd` |
| D-05 | agentic review F-01 | Infinite animations could not be paused by keyboard or touch users | Finite loops + a pause button (TC-15) |
| D-06 | agentic review F-17 (correction) | The new date-of-birth keyword rule flagged the privacy statement | Replaced with a date-format rule |
| D-07 | Kazakh review (Exchange 9) | `{total} семестрдің {n}-і` uses a fixed suffix that is wrong for 2, 6 and 7; "state grant" was translated as just "грант" | `{n}-семестр, барлығы {total}`; "мемлекеттік грант"; 9 more wording fixes in `kk.ts` |
| D-08 | Release check (Exchange 10) | HSTS `max-age=31536000` pins a subdomain and certificate that belong to InfinityFree for one year | `max-age=86400` in `public/.htaccess`; new upload archive `site-release.zip` |

### 8.5 User testing
See `docs/testing/user-testing.md`: [[STUDENT: run the session with one person (TODO 9.4) and summarise the results and defects here]].

### 8.6 Security and dependability review
| Area | Assessment | Controls / evidence | Status |
|---|---|---|---|
| **HTTPS and redirect** | All traffic must use HTTPS. InfinityFree terminates TLS at a proxy, so `%{HTTPS}` alone can loop. | `public/.htaccess`: redirect only if `HTTPS off` **and** `X-Forwarded-Proto != https` → 301. Free subdomains use InfinityFree's system-wide certificate (custom certificates are no longer issued for them, `docs/launch/screenshots/2026-12-03-ssl-system-certificate.png`). HSTS added in `<IfModule mod_headers.c>` (review F-09). | ✅ config · ⏳ verify with `curl -I` after deploy (TC-28) |
| **Security headers** | Defence in depth for a static site. | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy: frame-ancestors 'none'` (clickjacking). Wrapped in `IfModule`, so a missing module cannot cause a 500. | ✅ config · ⏳ host |
| **Input validation** | No forms, no query parameters used by the code, no user-generated content. The only input is the map search box, which filters an in-memory list and is rendered as text by React (auto-escaped). | ADR-05 (no contact form); `CourseSearch.tsx`; no `dangerouslySetInnerHTML` except the constant theme script | ✅ |
| **XSS / third-party code** | The inline theme script is a compile-time constant with no interpolated data. There are no third-party scripts, CDNs or analytics. | `features/toggle-theme/config.ts`; review F-18 (if a CSP is added, allow the script by its `sha256` hash) | ✅ |
| **External links** | Reverse tabnabbing via `target=_blank`. | `ExternalLink` and the contact cards use `rel="noopener noreferrer"`; e2e asserts it (TC-10) | ✅ |
| **Secrets** | No API keys or backend. The hosting and FTP passwords were never given to the AI or written to files; uploads are manual. | `git ls-files` has no `.env`, `.pem` or keys; the history scan finds only checklist text (`privacy-secrets-scan-2026-12-03.txt`); `.gitignore` covers `.env*` | ✅ |
| **Authentication** | Not implemented on purpose: the site is public and read-only (SPEC exclusions). There is no admin panel, so there is nothing to brute-force. Account security relies on 2FA on GitHub, email and InfinityFree. | SPEC §1 exclusions; risk R-05 | ✅ n/a |
| **Privacy** | No phone, address, DOB, grades or documents; no cookies; only `lang`/`theme` in `localStorage`. | Content inventory (omitted items); unit `privacy.test.ts`; output scan of `out/` (0 hits) | ✅ |
| **Graceful failure** | Unknown URL → trilingual 404 (also for 403 directories). JS disabled → all content is server-rendered HTML; `/` shows language links. `localStorage` blocked → `try/catch`, the site still works. Fonts fail → system font stack fallback. Unsupported scroll-timeline → static layout. | TC-06, TC-17; `globals.css` `@supports`; `font-family` fallbacks | ✅ |
| **Dependencies** | Small runtime surface: next, react, fonts, icons. | `npm audit --omit=dev` → 0. Dev-only: 2 moderate (`linkinator → glob`), not shipped, run only locally on own files → accepted. Every package was approved before install (`LICENSES.md`). | ✅ prod · ⚠ dev accepted |
| **Availability** | The free host can go down (it did on 2026-12-03) or suspend accounts. | Static files can be re-uploaded in minutes; the incident is documented in `launch-evidence.md` | ⚠ accepted risk (R-10) |
| **Backup of source** | Loss of the laptop or the host. | GitHub remote `bzrcerk/li-nikita`; release tag `v1.0.0` (TODO 11.2); `site.zip` of `out/` kept locally; the build is reproducible from the repo | ✅ · ⏳ tag after release |

## 9. AI workflow and agentic review
*T7: AI exchanges across all phases, context engineering, and an agentic review with verified decisions.*

### 9.1 AI-use record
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

Full prompts and responses: `03_AI_Evidence.pdf`. Context engineering (AGENTS.md, CLAUDE.md, single sources of truth, guardrails as code, self-contained subagent prompts) is described in §2 of that document.

### 9.2 Agentic review: findings
Reviewer: a Claude Code subagent (Claude Opus 5.5) with a self-contained prompt (sources of truth, five axes, file:line evidence only, no edits). Full report: `docs/ai/agentic-review.md`.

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

### 9.3 Decisions (accepted / corrected / rejected)
| ID | Decision | Reason | Evidence |
|---|---|---|---|
| F-01 | **corrected** | The finding is right (WCAG 2.2.2), but the suggested global `data-paused` on `<html>` plus `* { animation-play-state: paused !important }` would also freeze state transitions and the reduced-motion overrides. Instead: (a) decorative loops (`pipeline`, `stage`, the ping dot) run 3 times and stop, using a new `--animate-ping-3` token, so they last under 10 s; (b) the only long-running motion, the skills marquee, gets a visible, keyboard-reachable **Pause animation** toggle (`aria-pressed`) scoped to that section. The label is in all three dictionaries. | `src/pages/home/ui/MotionPause.tsx`; `globals.css` tokens; e2e `motion.spec.ts` "the marquee can be paused without a mouse" |
| F-02 | accepted | The owner confirmed the email as public on 2026-12-03. `mailto:` stays unobfuscated because obfuscation hurts screen-reader and copy users more than it stops scrapers. | `docs/CONTENT.md → Contacts` (class P) |
| F-03 | accepted | Own portrait, confirmed public by the owner and registered as IMG-01 with alt text in kk/ru/en. | `docs/CONTENT.md → Identity`, `docs/design/IMAGES.md` |
| F-04 | **rejected** | False positive. Next.js renders the nav on the server for each exported path with `trailingSlash: true`, so `usePathname()` matches the hrefs. The built HTML marks the active item. | `grep -c 'aria-current="page"' out/en/projects/index.html` → 2 (desktop + mobile nav) |
| F-05 | accepted | Speech-input users say what they see ("ҚАЗ"). The short code is now part of the accessible name, followed by the full language name for screen readers. | `LanguageSwitcher.tsx`; e2e language-switch test still passes (`name: "Русский"` substring) |
| F-06 | accepted | `.replace("{n}")` replaced only the first placeholder, so a reordered translation would break silently. `fill` moved to `src/shared/lib/` and is used in all 5 places. | `src/shared/lib/fill.ts`; unit test `lib.test.ts` "fill replaces known placeholders…" |
| F-07 | deferred | Changing the breakpoint to `md` needs a visual check at 768 px with 7 nav items, which belongs to the manual browser pass (9.3). Until then NFR-01 is read as "mobile menu below `lg`". | [[STUDENT: check nav at 768 px in 9.3]] |
| F-08 | accepted | `/` now runs the same theme script as the other layouts, so dark-mode visitors get no light flash before the redirect (AC-13). | `app/(root)/layout.tsx` |
| F-09 | accepted | Added `ErrorDocument 403 /404.html` and HSTS, `nosniff`, `Referrer-Policy` and `frame-ancestors 'none'` inside `<IfModule mod_headers.c>`, so the rules are skipped if the module is missing instead of causing a 500. | `public/.htaccess`; to verify with `curl -I` after deploy |
| F-10 | **rejected** | By design for a static export: build-time "now" is the accepted trade-off of ADR-01. The duration and the footer year refresh on every deploy, and moving them to client JS would add hydration work for one number. Documented as a hosting limitation. | `docs/design/decisions.md` ADR-01; `docs/launch/launch-evidence.md` → limitations |
| F-11 | accepted | The search hint now uses the localized "Semester {n}" string. Project numbers use `padStart(2, "0")`, so a 10th project shows `P-10`. | `PrerequisiteMap.tsx`, `ProjectSheet.tsx`, `ProjectsPage.tsx` |
| F-12 | accepted | Removed the unused value exports `THEME_STORAGE_KEY`, `MIN_ZOOM`, `MAX_ZOOM`, `LANG_STORAGE_KEY`, `defaultLocale` and `PageKey` from the slice `index.ts` files. Type-only exports that document the slice contract were kept. | `tsc` + lint green |
| F-13 | **corrected** | Updated the AGENTS.md rule to list the real interactive islands. Moving `ListView` out of the client bundle was not done: it would need `children` threaded through the widget, for a few hundred bytes of markup. | `AGENTS.md → Conventions` |
| F-14 | deferred | Needs a real screen-reader check (VoiceOver rotor), which is part of manual testing. | [[STUDENT: VoiceOver check in 9.3]] |
| F-15 | accepted | `<aside>` → `<section aria-labelledby>`, so the details panel is a named region, not a nested complementary landmark. | `DetailsPanel.tsx`; e2e `map.spec.ts` uses `getByRole("region", { name: /Algorithms/ })` |
| F-16 | **rejected** | There are two call sites only, and both are covered by an e2e assertion that every `target="_blank"` link has `rel=noopener`. A shared props object would add an abstraction without lowering the risk. | e2e `site.spec.ts` "contact page shows public channels only" |
| F-17 | **corrected** | Added `tel:` and `8 7xx…` phone patterns as suggested. The suggested keyword rule `/birth\|туған\|рожд/i` was wrong: it flagged the privacy statement itself ("date of birth … intentionally not published") in all three dictionaries (3 failing tests). It was replaced by a date-format rule (`dd.mm.yyyy`). | `tests/unit/privacy.test.ts`; `npm test` 127/127 |
| F-18 | rejected (no change) | The script is a compile-time constant with no interpolated data, and no CSP is planned for a static site on InfinityFree. The hash approach is noted for later. | `src/features/toggle-theme/config.ts` |

## 10. Deployment and launch
*T8: hosting, release record, post-deploy verification and limitations.*

### Hosting
- Host: InfinityFree, free plan. Account `if0_43605462`, created 2026-12-03, status Active.
- URL: https://nikita-dev.page.gd (free subdomain). Website IP 185.27.134.223 (DNS already resolves to it).
- SSL: free subdomains get InfinityFree's system-wide certificate automatically. The panel no longer issues custom certificates for them.

### First deploy (task 5.2), 2026-12-03: problems log
| Time (local, UTC+5) | Problem | Evidence | Action |
|---|---|---|---|
| ~21:40 | Online File Manager (filemanager.ai) shows an empty root, no `htdocs` | screenshot | waited, refreshed |
| ~22:00 | `https://nikita-dev.page.gd` and `http://…`: `curl: (52) Empty reply from server` | curl output | — |
| ~22:05 | `cpanel.infinityfree.com`: `ERR_SSL_PROTOCOL_ERROR` (curl: TLS internal error). `www.` and `dash.infinityfree.com` work | browser + curl | checked the status page |
| ~22:10 | InfinityFree incident: "Control Panel on https://cpanel.infinityfree.com unreachable", Down since 09:51 UTC, reoccurred at 12:34 UTC (status.infinityfree.com/issues/2026-12-03-ftp-server-down/) | status page screenshot | waiting for the provider. Upload `out/` manually (File Manager → Upload & Unzip `site.zip`, or FileZilla → `/htdocs`) once it is resolved |
| ~22:40 | FTP server answers (`220 Pure-FTPd`), but the web File Manager upload fails with "FTP login failed" | screenshot `2026-12-03-ftp-login-failed.png` | Same incident; the new account is not yet provisioned on FTP. Retry after the incident is resolved; reset the hosting password if login still fails |
| ~23:35 | The subdomain now answers over HTTPS with the system certificate, but shows the InfinityFree default page ("Your domain is ready"), because `htdocs/` is still empty. Upload through the File Manager still does not work | screenshot `2026-12-03-host-default-page.png` | Prepared `site-release.zip` (169 files, with the Kazakh fixes and the HSTS change) and the curl checklist from Exchange 10. Upload as soon as the File Manager/FTP works |

### Release record
| Item | Value |
|---|---|
| Public URL | https://nikita-dev.page.gd/ (`/kk/`, `/ru/`, `/en/`) |
| Upload method | InfinityFree File Manager → *Upload & Unzip* of `site.zip` (contents of `out/`) into `htdocs/`; FTP (FileZilla, `ftpupload.net`) as the fallback |
| SSL | InfinityFree system-wide certificate for free subdomains (automatic) |
| Final commit | `9fa05ca` on `main` (2026-12-03); the release commit with the review fixes follows the upload |
| Tag | `v1.0.0` (TODO 11.2) |
| Launch date | ⏳ pending upload (subdomain and HTTPS are active since 2026-12-03) |
| Build | `npm run build` → 28 static pages, `out/` ≈ 169 files, zip ≈ 1.5 MB |

### Post-deploy checks
| # | Check | How | Expected | Result |
|---|---|---|---|---|
| D-01 | HTTP → HTTPS | `curl -sI http://nikita-dev.page.gd/` | `301` to `https://…` | ⏳ after upload |
| D-02 | Root redirect | Open `/` in a browser set to Russian | Lands on `/ru/` | ⏳ after upload |
| D-03 | All pages × 3 languages | Click through the nav in kk/ru/en | No 404, no missing assets | ⏳ after upload |
| D-04 | 404 | `https://nikita-dev.page.gd/en/nope/` | Trilingual 404, status 404 | ⏳ after upload |
| D-05 | Kazakh glyphs, UTF-8 | `/kk/education/`; `curl -sI` → `charset=UTF-8` | ә ғ қ ң ө ұ ү һ і render | ⏳ after upload |
| D-06 | Security headers | `curl -sI https://nikita-dev.page.gd/en/` | HSTS, nosniff, Referrer-Policy, CSP frame-ancestors (if `mod_headers` is on) | ⏳ after upload |
| D-07 | Prerequisite map | `/en/education/map/`: select, search, zoom | Works | ⏳ after upload |
| D-08 | Mobile layout | Phone, 360–430 px | Menu works, no horizontal scroll | ⏳ after upload |
| D-09 | Links | `npx linkinator https://nikita-dev.page.gd/ --recurse` | 0 broken | ⏳ after upload |
| D-10 | Lighthouse | DevTools or `npm run check:lighthouse` against the URL | a11y ≥ 95, perf ≥ 90 | ⏳ after upload |

### Screenshots
Saved in `docs/launch/screenshots/`: the hosting setup and outage (8 files, 2026-12-03). Screenshots of every page in kk/ru/en on desktop and mobile, taken from the release build, are in Appendix C and in `docs/screenshots/site/`. Screenshots of the live URL are added after upload.

![InfinityFree status page: incident on 2026-12-03](../launch/screenshots/2026-12-03-status-incident.png)

![The subdomain over HTTPS, still showing the host's default page (htdocs empty)](../launch/screenshots/2026-12-03-host-default-page.png)

### Hosting limitations (InfinityFree free plan)
- **Static only:** no Node.js, so no server rendering, middleware or API routes. The language redirect is client-side (ADR-01).
- **Availability:** the shared host can have outages. On 2026-12-03 the control panel and FTP were down during the first deploy (log above). There is no SLA.
- **Limits:** inode/file-count and daily-hits limits. Accounts can be suspended if they exceed them or after inactivity. The site uses about 169 files.
- **Propagation:** a new subdomain can take up to 72 h to be reachable everywhere (DNS caching).
- **Headers and modules:** whether `mod_headers` is enabled is not documented; the security headers are wrapped in `IfModule` (verify with D-06).
- **No custom email, no custom SSL on free subdomains** (the system certificate is used).
- **Build-time values:** the job duration and the footer year refresh only when the site is rebuilt and re-uploaded (review F-10).
- **Manual deploy:** no CI/CD to the host. Each release is a manual upload, so the release must be checked against D-01…D-10.

## 11. Reflection
*T8: what changed from the first prompt to launch, what was verified, what is left.*

When I started, my first prompt was honestly a bit messy. I just pasted the TSIS brief, my CV and my study plan into Claude and asked for a todo list, agent files and a spec for a Next.js site. I expected it to start writing pages right away, but it gave me a plan instead. Looking back, this plan was the most useful thing in the whole project. Every requirement got an ID like FR-01 or AC-05, every personal fact in `CONTENT.md` was marked as public or omitted, and `AGENTS.md` fixed the architecture (Feature-Sliced Design and static export) before there was any code. Because of that, I could later ask the agent to "do task 4.2" and it knew exactly what that meant.

The final site turned out much bigger than my first idea. I only planned a few simple pages, but in the end there is an interactive prerequisite map for all eight semesters, a "blueprint" design with light and dark themes, parallax on the home page that turns off with reduced motion, and a 404 page in three languages. It also became much stricter than I expected: if I forget one Kazakh translation, the project does not compile, and if a phone number appears in the code, a test fails.

Most of my time actually went into checking, not generating. The project has 127 unit tests and 85 Playwright tests that run on desktop and mobile against the same static files that I upload to the host. HTML validation found a real error (a `<span>` inside an `<ol>`), which I fixed. The link checker found no broken links, and `npm audit` for production was clean. I also asked a separate AI agent to review the code. It found 18 issues, but I did not just accept all of them. One was a false positive (the active menu item is marked in the built HTML, I checked it with grep), and one suggested fix would have broken our own privacy test, so I changed it.

I learned that AI is very good at structure and speed. It kept the folders clean, wrote text in three languages and turned my short requests into code with tests. But it is weak with facts and with real environments. Without the rules it would probably invent electives or a company name. It also assumed that tools work by default, for example the local server showed a folder list instead of `index.html`. And it could not see the hosting panel at all. The deployment was the hardest part: on 3 December the InfinityFree control panel and FTP were down, so the only thing I could do was to collect evidence (DNS, curl, the status page) and write it down.

Some limitations are still there. The site depends on a free host without any guarantee. The language redirect on `/` needs JavaScript, and without it the user sees simple language links. The job duration and the footer year are calculated at build time. Also, I still want to read the Kazakh texts once more myself, because automatic checks cannot judge how natural they sound.

If I continue this project, the first thing I would add is automatic deployment: a pipeline that builds the site, runs all tests and Lighthouse, and uploads `out/` by itself, so every release is checked the same way. After that I want to add my electives when I choose them, and maybe Korean as a fourth language. With the typed dictionaries this should be quite safe, because the compiler will show every missing word.

---

## Appendix A — Evidence files
| Evidence | Path |
|---|---|
| Build, typecheck, lint | `docs/testing/evidence/build-2026-12-03.txt`, `typecheck-…`, `lint-…` |
| Unit tests (verbose) | `docs/testing/evidence/unit-2026-12-03.txt` |
| e2e tests | `docs/testing/evidence/e2e-2026-12-03.txt` |
| HTML validation | `docs/testing/evidence/html-validate-2026-12-03.txt` (config `.htmlvalidate.json`) |
| Links | `docs/testing/evidence/linkinator-2026-12-03.txt`, `linkinator-external-2026-12-03.txt` |
| Dependencies | `docs/testing/evidence/npm-audit-2026-12-03.txt`, `npm-audit-prod-2026-12-03.txt` |
| Privacy and secrets scan | `docs/testing/evidence/privacy-secrets-scan-2026-12-03.txt` |
| Lighthouse | `docs/testing/evidence/lighthouse/home-{kk,ru}-{mobile,desktop}.report.html` (deployed: after upload) |
| Hosting screenshots | `docs/launch/screenshots/` |
| Site and repository screenshots | `docs/screenshots/{site,github,evidence}/` |
| Release archive | `site-release.zip` (contents of `out/`, 169 files, 2026-12-03) |
| Tests after the Kazakh fixes | `docs/testing/evidence/unit-2026-12-03-after-kk-review.txt`, `typecheck-2026-12-03-after-kk-review.txt`, `build-2026-12-03-release.txt` |
| Diagram sources | `docs/diagrams/*.mmd` |

## Appendix B — Glossary
| Term | Meaning |
|---|---|
| FSD | Feature-Sliced Design: layered front-end architecture (app → pages → widgets → features → entities → shared) |
| Static export | `next build` with `output: "export"`: plain HTML/CSS/JS files, no server |
| ECTS | European credit unit used in the KBTU study plan |
| hreflang | `<link rel="alternate" hreflang>` tags that tell search engines about the language versions |
| AC | Acceptance criterion (Given/When/Then) |
| Vibe coding | Building software by directing an AI agent in natural language, with the human reviewing and verifying |

## Appendix C — Screenshots
*Taken on 2026-12-03 from the release build (`site-release.zip`) in Chrome: desktop 1440×900, mobile 390×844 (touch, 2× DPR), reduced motion on so that nothing is caught mid-animation. All pages in all languages are in `docs/screenshots/site/` (51 files).*

### C.1 Home in three languages

<div class="shots"><figure><img src="../screenshots/site/desktop-kk-home.jpg"><figcaption>Home — Kazakh (/kk/)</figcaption></figure><figure><img src="../screenshots/site/desktop-ru-home.jpg"><figcaption>Home — Russian (/ru/)</figcaption></figure></div>

<figure class="wide"><img src="../screenshots/site/desktop-en-home.jpg"><figcaption>Home — English (/en/)</figcaption></figure>

### C.2 Content pages (desktop)

<div class="shots"><figure><img src="../screenshots/site/desktop-en-education.jpg"><figcaption>Education (en)</figcaption></figure><figure><img src="../screenshots/site/desktop-kk-experience.jpg"><figcaption>Experience (kk)</figcaption></figure></div>

<div class="shots"><figure><img src="../screenshots/site/desktop-ru-projects.jpg"><figcaption>Projects (ru)</figcaption></figure><figure><img src="../screenshots/site/desktop-en-beyond.jpg"><figcaption>Beyond code (en)</figcaption></figure></div>

<div class="shots"><figure><img src="../screenshots/site/desktop-kk-plans.jpg"><figcaption>Plans (kk)</figcaption></figure><figure><img src="../screenshots/site/desktop-ru-contact.jpg"><figcaption>Contact and privacy statement (ru)</figcaption></figure></div>

<figure class="wide"><img src="../screenshots/site/desktop-en-education-map.jpg"><figcaption>Prerequisite map, all 8 semesters (en)</figcaption></figure>

<div class="shots"><figure><img src="../screenshots/site/desktop-kk-education-map.jpg"><figcaption>Prerequisite map (kk)</figcaption></figure><figure><img src="../screenshots/site/desktop-404.jpg"><figcaption>Trilingual 404 page</figcaption></figure></div>

### C.3 Mobile (390 px)

<div class="shots mob"><figure><img src="../screenshots/site/mobile-kk-home.jpg"><figcaption>Home (kk)</figcaption></figure><figure><img src="../screenshots/site/mobile-ru-menu-open.jpg"><figcaption>Menu open (ru)</figcaption></figure><figure><img src="../screenshots/site/mobile-kk-education.jpg"><figcaption>Education (kk), after the fix</figcaption></figure></div>

<div class="shots mob"><figure><img src="../screenshots/site/mobile-en-projects.jpg"><figcaption>Projects (en)</figcaption></figure><figure><img src="../screenshots/site/mobile-ru-education-map.jpg"><figcaption>Map (ru)</figcaption></figure><figure><img src="../screenshots/site/mobile-en-contact.jpg"><figcaption>Contact (en)</figcaption></figure></div>

### C.4 Repository (GitHub, public)

<figure class="wide"><img src="../screenshots/github/gh-repo.jpg"><figcaption>Repository bzrcerk/li-nikita: 45 commits, README, AGENTS.md, CLAUDE.md, LICENSES.md</figcaption></figure>

<figure class="wide"><img src="../screenshots/github/gh-pulls.jpg"><figcaption>10 pull requests, one per feature branch, all merged with labels</figcaption></figure>

<figure class="wide"><img src="../screenshots/evidence/term-git.png"><figcaption>Branch history: feature branches merged into main through pull requests (local git log --graph)</figcaption></figure>

<figure class="wide"><img src="../screenshots/github/gh-commits.jpg"><figcaption>Commit history on main (Conventional Commits)</figcaption></figure>
