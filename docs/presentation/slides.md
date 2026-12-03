---
marp: true
theme: default
paginate: true
size: 16:9
style: |
  section { background: #f4efe4; color: #16181d; font-family: "Onest", "Segoe UI", sans-serif; }
  h1, h2 { color: #0f1b33; }
  strong { color: #8a6a1f; }
  table { font-size: 0.7em; }
  section.lead { background: #0f1b33; color: #efe8d8; }
  section.lead h1 { color: #d4b469; }
---

<!-- _class: lead -->
# Vibe-Coded Personal Website
## TSIS #01 · Software Engineering · KBTU

**Nikita Li** · Computer Technology and Software, 2024–2028
https://nikita-dev.page.gd · github.com/bzrcerk/li-nikita
Built with **Claude Code + Claude.ai** (Claude Opus 5.5)

---

# Goal and audience

- **Goal:** present who I am, what I studied and built, and how to reach me, **in Kazakh, Russian and English**
- **Audience:** KBTU teachers · recruiters and tech leads · students and parents (teaching background)
- **Constraints:** free InfinityFree hosting (static files only) · deadline 2026-12-06 · individual work
- **Out of scope:** login, backend, database, contact form, analytics

---

# Requirements snapshot

| Artifact | Count |
|---|---|
| Functional requirements (FR) | **16** |
| Non-functional requirements (NFR) | **9**: responsive, usability, a11y, privacy, security, performance, maintainability, i18n, compatibility |
| User stories (Given/When/Then) | **11** |
| Acceptance criteria | **21**, every one traced to code and tests |

Written **before** the code, with stable IDs (`docs/SPEC.md`)

---

# Design

- **Sitemap:** `/` → `/{kk|ru|en}/` + Education (+ prerequisite map), Experience, Projects, Beyond, Plans, Contact, 404
- **Architecture:** Next.js **static export** → Apache · **Feature-Sliced Design** with ESLint-enforced layers
- **i18n:** the URL prefix is the source of truth; typed dictionaries → a **missing translation = compile error**
- **ADRs:** static export · own typed i18n vs a library · FSD · self-hosted fonts · links instead of a form

`app → pages → widgets → features → entities → shared`

---

# Development history

| Iteration | Dates | Delivered |
|---|---|---|
| 0 Planning | Dec 1 | SPEC, CONTENT, AGENTS.md, CLAUDE.md, TODO |
| 1 Core | Dec 1–2 | Static export, FSD, i18n, header, switcher, theme, Home, Education |
| 2 Features | Dec 2 | All pages, **prerequisite map**, parallax, project "blueprint sheets" |
| 3 Quality | Dec 3–6 | 404 + .htaccess, real content, 213 tests, review fixes, docs, deploy |

39+ commits, Conventional Commits, feature PRs #5–#9

---

# Key features

- **3 complete languages:** pages, navigation, metadata, alt text, 404
- **Interactive prerequisite map:** 8 semesters, Prerequisites/Unlocks, trilingual search, zoom, keyboard, list view
- **Blueprint design system:** light and dark themes, no flash, CSS scroll-driven parallax
- **Accessibility:** skip link, focus trap, `aria-live`, a pause for motion, reduced-motion support
- **Privacy by design:** no phone, birth date or grades · no cookies or trackers

---

# AI workflow

- **Context engineering:** AGENTS.md + CLAUDE.md + single sources of truth (SPEC, CONTENT) + guardrails as code
- **8 logged exchanges:** planning · implementation ×2 · testing ×2 · debugging · refactoring · review
- **Agentic review:** a subagent with a self-contained prompt → **18 findings**
  - **9 accepted** (e.g. shared `fill` helper, theme flash on `/`)
  - **3 corrected** (e.g. a DOB rule that flagged our own privacy text)
  - **4 rejected** (e.g. "active nav item" verified false in the built HTML)

---

# Testing results

| Suite | Result |
|---|---|
| Unit (Vitest): graph, i18n, data integrity, privacy | **127 / 127** ✅ |
| e2e (Playwright), desktop + mobile, on the static export | **85 passed**, 1 skipped ✅ |
| Test cases in the plan | **27 executed**: 25 ✅, 2 ⚠ documented |
| Broken links (linkinator) | **0** |
| Production vulnerabilities (npm audit) | **0** |
| Lighthouse (Home kk/ru, mobile + desktop, local) | **100** perf · **100** a11y · CLS **0** |

---

# Challenges and fixes

- **Two root layouts → no shared 404:** `global-not-found.tsx` with one trilingual page
- **Local server ≠ Apache:** e2e first failed everywhere → `serve.json` mirrors the host
- **Hosting outage on launch day:** InfinityFree panel and FTP down → diagnosed with DNS, curl and the status page, documented, retried
- **AI hallucination risk:** facts only from `CONTENT.md`, `TODO_CONTENT` placeholders, privacy tests
- **WCAG 2.2.2:** endless animations → finite loops + a pause button

---

<!-- _class: lead -->
# Summary

- A static, trilingual, accessible personal site with **evidence for every requirement**
- **Limitations:** a free host with no SLA · the root redirect needs JS · build-time dates · electives 6–8 not chosen yet
- **Next steps:** CI/CD with automatic tests and upload · electives on the map · Korean as a 4th language

**Thank you!** · https://nikita-dev.page.gd
