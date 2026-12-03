# SETUP.md — how to create the project yourself

Requires Node.js ≥ 20.9 (`node -v`), npm, Git, VS Code (or any editor), Claude Code.

## 1. Create the app
```bash
npx create-next-app@latest nikita-site --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --yes
cd nikita-site
git init && git add . && git commit -m "chore: scaffold next app"
```
This gives Next 16 + React 19 + Tailwind 4 + ESLint. Next also creates its own `AGENTS.md` — **replace it with ours** (the top `nextjs-agent-rules` block is already included).

## 2. Drop in the markdown files
Copy from this pack into the project root:
```
AGENTS.md  CLAUDE.md  TODO.md  SETUP.md
docs/SPEC.md  docs/CONTENT.md  docs/AI_LOG.md
.claude/agents/*.md  .claude/commands/*.md
```
Commit: `docs: add agent instructions, spec and content`.

## 3. Things to change by hand (or ask Claude via `/next-task`)
1. **Folders for FSD**
   ```bash
   mkdir -p src/app/styles src/{pages,widgets,features,entities,shared} pages
   mv app/globals.css src/app/styles/globals.css
   rm app/page.tsx app/layout.tsx public/*.svg
   mkdir -p "app/(root)" "app/[lang]"
   echo "Guard: keeps Next from treating src/pages as Pages Router." > pages/README.md
   ```
2. **tsconfig.json** → `"paths": { "@/*": ["./src/*"] }` and add `"noUncheckedIndexedAccess": true`.
3. **next.config.ts** → add `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`. Remove `cacheComponents` / `partialPrefetching` if the generator added them (not needed for a static site). Keep the `turbopack.rules` for Tailwind.
4. **Fonts** (Kazakh letters need `cyrillic-ext`; Google-font download at build time is avoided):
   ```bash
   npm i @fontsource-variable/onest @fontsource-variable/jetbrains-mono
   ```
   Import both at the top of `globals.css`, after `@import "tailwindcss";`.
5. **Tailwind customization** lives in `globals.css` (Tailwind 4 has no config file):
   - CSS variables in `:root` and `:root.dark` (paper, paper-raised, ink, ink-soft, muted, line, grid, accent, control; values in `docs/design/REFERENCE.md`)
   - `@theme inline { --color-paper: var(--paper); … --font-sans: "Onest Variable"; }`
   - `@custom-variant dark (&:where(.dark, .dark *));` for the theme toggle
   - `@keyframes rise` + `--animate-rise`, and a `prefers-reduced-motion` block.
6. **eslint.config.mjs** → add `no-restricted-imports` rules per FSD layer (lower layers can't import higher; no deep imports `@/entities/x/ui/...`). Ask Claude: "add FSD import rules from AGENTS.md".
7. **package.json scripts** → add `"typecheck": "tsc --noEmit"` and `"check:content": "! grep -rn TODO_CONTENT src"`.
8. **public/.htaccess** for InfinityFree:
   ```apache
   RewriteEngine On
   RewriteCond %{HTTPS} off
   RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   ErrorDocument 404 /404.html
   AddDefaultCharset UTF-8
   ```

## 4. Build order (matches TODO.md)
i18n core → layout (header, switcher, footer) → Home → Education/Subjects → Experience → Projects → Contact → Beyond → Plans → 404 → theme toggle → polish.

## 5. GitHub
Create a **public** repo (teacher must see it), push, then commit after each TODO item. Never commit `.env`, hosting passwords or FTP credentials.

## 6. Deploy to InfinityFree (free — don't buy anything)
1. Register at infinityfree.com → create account → choose a free subdomain (e.g. `nikitali.free.nf` or `<studentID>.freedev.app`).
2. SSL: free subdomains are covered by InfinityFree's system-wide certificate automatically; custom certificates are no longer issued for them (checked 2026-12-03).
3. `npm run build` → contents of `out/` (not the folder itself) go into `htdocs/`.
4. Upload via File Manager or FTP (FileZilla; credentials from the panel — never put them in the repo).
5. Open `https://…/`, check every language, page, asset, mobile layout. Save screenshots.
6. `git tag v1.0.0 && git push --tags`; record URL + commit hash in `04_Demo.txt`.

## 7. Save AI evidence from day one
After each meaningful Claude exchange run `/log-ai` (or copy the prompt + response into `docs/AI_LOG.md`). TSIS needs ≥ 6 exchanges incl. the **exact first prompt** and first output.
