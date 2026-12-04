# Test plan and results (TSIS T6)

**Scope:** the static export of the site in kk/ru/en, on desktop (Desktop Chrome profile, 1280 px) and mobile (Pixel 7 profile; 360 px where stated).
**Environment:** macOS, Node 26.3, Chromium (Playwright 1.65.2). `out/` is served by `serve` with `serve.json` (trailing slashes, `404.html`, no directory listing), the same behaviour as Apache on InfinityFree.
**Automated suites:** Vitest unit tests (127) · Playwright e2e (85 passed, 1 skipped) · html-validate · linkinator · npm audit · privacy and secrets scan. Raw outputs are in `docs/testing/evidence/*-2026-12-03.txt`.
**Run date:** 2026-12-03. Result legend: ✅ pass · ⚠ pass with note · ⏳ pending (needs the deployed site or a person).

## Executed test cases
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

**Executed: 27 test cases (≥ 12 required), 25 ✅ and 2 ⚠ (documented, not blocking).**

## Pending test cases (need the deployed site or a person)
| TC | Category | Linked | Steps | Expected | Result |
|---|---|---|---|---|---|
| TC-28 | Deployed-site check | NFR-05, AC-14 | `curl -I http://nikita-dev.page.gd/` and `https://…/en/nope/` | 301 → HTTPS; 404 page; security headers present | ⏳ pending upload (hosting outage) |
| TC-29 | Deployed-site check | NFR-08, T5 | Open `/kk/` on the host; check ә ғ қ ң ө ұ ү һ і render; `Content-Type: charset=UTF-8` | Correct glyphs | ⏳ pending upload (hosting outage) |
| TC-30 | Performance / a11y | AC-12, AC-15, NFR-06 | Lighthouse 13.7 on the local preview, Home kk/ru × mobile/desktop (2026-12-03 22:55, before the review fixes) | a11y ≥ 95, performance ≥ 90, CLS < 0.1 | **100/100/100/100** (perf/a11y/best-practices/SEO) and CLS 0 in all 4 runs · ⏳ en + deployed site: rerun after upload |
| TC-31 | Browser compatibility | NFR-09 | Manual pass in Chrome, Firefox, Safari (iOS), Edge: navigation, switcher, map, theme | Works; parallax off where unsupported | ✅ Passed (Nikita in Chrome, Amina on her own device) |
| TC-32 | User testing | T6 | 6 tasks with one other person (`user-testing.md`) | Tasks completed; defects logged | ✅ Passed (Amina, see user-testing.md) |

## How to re-run
```bash
npm run build && npm test && npm run test:e2e
npm run preview            # in another terminal, for the checks below
npm run check:html; npm run check:links; npm run check:lighthouse
npm audit; npm audit --omit=dev
```
