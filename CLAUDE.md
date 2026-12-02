@AGENTS.md

# Claude-specific working rules

## Save tokens
- **Never read**: `node_modules/` (except `node_modules/next/dist/docs/` when needed), `.next/`, `out/`, `package-lock.json`, binary assets, the TSIS/CV PDFs.
- Design: read the brief in `docs/design/REFERENCE.md`; open the reference images only if the brief is empty or doesn't cover the page.
- Facts about Nikita → `docs/CONTENT.md`. Images → `docs/design/IMAGES.md`. Parallax/animation → `docs/design/MOTION.md`. Prerequisite map → `docs/design/PREREQ_MAP.md`. Colors → token table in `docs/design/REFERENCE.md`.
- **Before `npm install` of anything not pre-approved in AGENTS.md → ask the user.** Requirements → `docs/SPEC.md`. Don't re-derive them.
- Read only the slice you are changing + its `index.ts`. Use `grep`/`glob` before opening files.
- Read a Next.js doc only for the API you are about to use (`grep -ril <api> node_modules/next/dist/docs/01-app`).
- Don't echo whole files back; show diffs or a one-line summary.
- Verify with `npx tsc --noEmit && npm run lint` (fast) — run `npm run build` only at the end of a task.

## Workflow per task
1. Take the next unchecked item from `TODO.md` (or the one the user names).
2. Check its FR/US IDs in `docs/SPEC.md`.
3. Implement in the right FSD layer (see AGENTS.md). Translate into **all three** languages in the same change.
4. Type-check + lint. Fix.
5. Tick the item in `TODO.md`; add one line to `docs/AI_LOG.md` if the exchange is worth keeping (TSIS T7 needs ≥ 6).
6. Suggest a commit message; don't commit unless asked.

## Subagents (`.claude/agents/`)
- `fsd-builder` — implements one slice/page following FSD + i18n rules.
- `i18n-checker` — checks kk/ru/en completeness, terminology, Kazakh characters.
- `reviewer` — agentic code review against SPEC, security, a11y, maintainability (TSIS T7).
- `doc-writer` — writes all TSIS documentation from real evidence (see `docs/report/`).

## Commands (`.claude/commands/`)
- `/next-task` — do the next TODO item end-to-end.
- `/log-ai` — append the last exchange to `docs/AI_LOG.md`.
- `/write-docs <step|all>` — generate documentation step by step (`docs/report/OUTLINE.md`).

## Documentation
- What the course demands: `docs/report/REQUIREMENTS.md` (replaces the TSIS PDF).
- How to write each deliverable: `docs/report/OUTLINE.md`.
- Never fabricate evidence; unknowns → `[[STUDENT: …]]`.
- Order: code → deploy → `/write-docs` steps 1–11.
