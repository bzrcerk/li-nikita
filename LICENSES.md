# LICENSES.md — third-party components (TSIS T3 "every reused component identified and licensed")

Versions come from `node_modules/<pkg>/package.json` (2026-12-03). The "Approved" column records that the owner approved every package before it was installed (AGENTS.md → Dependencies).

## Shipped to the browser (runtime)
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

## Development only (not shipped)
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
| Marp CLI (`@marp-team/marp-cli`) | 4.5.1 | MIT | `slides.md` → `05_presentation.pptx` | approved 2026-12-03 |
| Mermaid CLI (`@mermaid-js/mermaid-cli`) | 12.2.0 | MIT | `.mmd` diagrams → `.svg` | approved 2026-12-03 |
| md-to-pdf | 5.2.5 | MIT | Report and AI evidence → PDF | approved 2026-12-03 |

## Other reused material
| Item | Source | License / permission | Note |
|---|---|---|---|
| Design reference images | `docs/design/reference/01–12.webp` (screenshots collected by the owner) | Inspiration only; **no asset, code or layout copied** | See `docs/design/REFERENCE.md`. Not shipped to the site |
| Favicon and app icons | The "Brand of Sacrifice" symbol from *Berserk* (© Kentaro Miura / Hakusensha), image supplied by the owner | **No license**: non-commercial fan use on a personal site; listed as a copyright risk in `docs/privacy/risk-assessment.md` (R-02) | `app/favicon.ico` (16/32/48), `app/icon.png` (192), `app/apple-icon.png` (180) |
| Portrait | Own photo of Nikita Li | Own, published with consent (`docs/CONTENT.md`) | `public/images/home/hero.webp` |
| Course data (codes, names, ECTS, prerequisites) | KBTU study plan 6B06102 and the registrar office | Public academic information about the owner | Grades deliberately omitted |
| Copied code snippets | — | — | None. All code was generated in this repository with Claude Code and reviewed |
