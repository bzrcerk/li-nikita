# Content inventory (TSIS T2)

Every item that appears on the site (or was deliberately left out), in all three languages, with its source, owner, license and privacy class.
Source of truth: `docs/CONTENT.md`. Text lives in `src/shared/i18n/dictionaries/{en,ru,kk}.ts` (UI) and `src/entities/*/model/data.ts` (content, typed `Localized<T>`, so a missing language fails to compile).
Legend: ✓ = present in that language · Class: **public** / **private** (shared only on request) / **omitted** (never published).

## Published items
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
| CI-14 | Project University Management System + link (team lead role) | Projects | ✓ | ✓ | ✓ | text/link | github.com/llifwx/OOP-Final | team (repo owned by a teammate) | public repo; role stated by Nikita;  | public |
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
| CI-30 | Favicon / app icons (`app/favicon.ico`, `icon.png`, `apple-icon.png`) | all | — | — | — | icon | the "Brand of Sacrifice" symbol from the manga *Berserk* (Kentaro Miura), image provided by the owner | third party (Berserk © Kentaro Miura / Hakusensha) | no license: non-commercial fan use, chosen by the owner; to be replaced with an own mark if asked | public |
| CI-31 | Blueprint grid, parallax panels, project "drawings" | Home, Projects | — | — | — | CSS/SVG | written in this repo | Nikita Li | own | public |
| CI-32 | Design reference screenshots | not shipped | — | — | — | image | collected by the owner | various | inspiration only, nothing copied | private (repo only) |

## Omitted items (never published)
| ID | Item | Reason |
|---|---|---|
| OM-01 | Phone number / WhatsApp | TSIS privacy rule; `wa.me/<number>` would expose the number. Enforced by the unit privacy scan (`+7 7…`, `8 7…`, `tel:`, `wa.me`) and an e2e check |
| OM-02 | Home address | TSIS privacy rule; only the city is shown |
| OM-03 | Date of birth, age, gender | TSIS privacy rule; the unit test fails on any `dd.mm.yyyy` date in the sources |
| OM-04 | Grades, GPA, transcripts | TSIS privacy rule; the registrar screenshots used for course names were **not** stored in the repo; no grade field exists in the `Subject` type |
| OM-05 | Citizenship, documents, car/licence | TSIS privacy rule |
| OM-06 | LinkedIn | The owner has no account |
| OM-07 | HFT landing page link | Commercial work; needs the employer's permission (so the link is left out until HFT allows it) |
| OM-08 | Private photos, photos of other people | None used; no permission needed |

## Language completeness check
- UI strings: `tests/unit/i18n.test.ts` checks that `ru` and `kk` have exactly the keys of `en`, with no empty strings or placeholders, and that Kazakh-specific letters (ә ғ қ ң ө ұ ү һ і) are present.
- Content: `Localized<T>` makes every entity text compile only with all three languages.
- Personal review of the translations by the owner: done on 2026-12-03 with the Kazakh review (AI Exchange 9, 11 fixes)..
