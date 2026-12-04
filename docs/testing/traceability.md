# Traceability: requirement → story → acceptance criterion → implementation → test (TSIS T6)

Every AC from `docs/SPEC.md` appears here. Test IDs refer to `test-plan.md`. Results are from the run on 2026-12-03.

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
| NFR-09 Compatibility | TC-31 ✅ |

**Coverage:** 21/21 ACs mapped, all ✅ locally; AC-12 (Lighthouse for en) and AC-14 still to be repeated on the deployed site.
