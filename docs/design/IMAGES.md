# IMAGES.md — image manifest (Nikita provides the files later)

Claude Code must **never** download stock photos or generate or invent images. Wherever an image is needed:
1. Add a row here with a new ID and `status: needed`.
2. In code, render `<ImagePlaceholder id="IMG-xx" ratio="16/9" />` from `@/shared/ui`. It shows a neutral box with the ID so the layout is final. Give it the same size as the real image, so nothing shifts when it is swapped.
3. Write the alt text in all three languages in the entity or dictionary right away.

When Nikita adds a file: put it at the path below, replace the placeholder with `<img>` (or `next/image` with `unoptimized`), set width and height, and change the status to `done`.
Release check: `grep -rn "ImagePlaceholder" src/pages src/widgets` must be empty (except the component itself).

## Rules for files
- Format `.webp` (`.avif` optional); photos ≤ 200 KB, hero ≤ 350 KB; 2× size for retina.
- Path: `public/images/<page>/<name>.webp`, kebab-case.
- Only Nikita's own photos, or photos of other people **with their permission** (TSIS T2). No certificates with personal IDs or grades.
- Parallax layers are CSS/SVG, not images (see `MOTION.md`).

## Manifest
| ID | Page / section | Purpose | Ratio · min px | Path | Alt (en) | Alt (ru) | Alt (kk) | Owner / permission | Status |
|---|---|---|---|---|---|---|---|---|---|
| IMG-01 | Home / hero | Portrait (full hero height, 3:4 desktop, 4:5 mobile) | 1085×1450 | public/images/home/hero.webp | Portrait of Nikita Li in a dark suit and red tie | Портрет Никиты Ли в тёмном костюме и красном галстуке | Никита Лидің қара костюм мен қызыл галстуктағы портреті | Nikita, own | done |
| IMG-02 | Home / hero | ~~Parallax layers~~: not needed, the layers are CSS/SVG (MOTION.md) | — | — | — | — | — | — | n/a |
| IMG-03 | Projects / HabitFlow | Screenshot | 16/10 · 1600×1000 | public/images/projects/habitflow.webp | | | | own | dropped (Nikita, 2026-12-03: no more images) |
| IMG-04 | Projects / this site | Screenshot | 16/10 · 1600×1000 | public/images/projects/site.webp | | | | own | dropped (Nikita, 2026-12-03: no more images) |
| IMG-05 | Beyond | Hobby photo(s) | 4/3 · 1200×900 | public/images/beyond/*.webp | | | | | dropped (Nikita, 2026-12-03: no more images) |
| IMG-06 | Meta | Open Graph image | 1200×630 | public/og.png | — | — | — | own | dropped (Nikita, 2026-12-03: no more images) |

Add rows as pages need them. Decorative images use `alt=""` and say "decorative".
