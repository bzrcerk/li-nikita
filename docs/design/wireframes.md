# Low-fidelity wireframes (TSIS T3)

ASCII wireframes: desktop ≈ 80 columns (≥ 1024 px) and mobile ≈ 32 columns (360 px). They show regions, not the final visuals. The final design uses the blueprint tokens in `docs/design/REFERENCE.md`.

## Shared shell
```
DESKTOP ≥ 1024px
+------------------------------------------------------------------------------+
| [skip link, visible on focus]                                                |
| NIKITA LI   Home Education Experience Projects Beyond Plans Contact  ҚАЗ РУС ENG (☾) |
+------------------------------------------------------------------------------+
| <main id="main">                                                             |
|   page content                                                               |
+------------------------------------------------------------------------------+
| footer: © year Nikita Li · email · "Built with Next.js and Tailwind CSS"     |
+------------------------------------------------------------------------------+

MOBILE 360px                       MOBILE, MENU OPEN
+------------------------------+   +------------------------------+
| NIKITA LI  ҚАЗ РУС ENG (☾)[≡]|   | NIKITA LI  ҚАЗ РУС ENG (☾)[×]|
+------------------------------+   +------------------------------+
| <main>                       |   | Home                         |
|                              |   | Education                    |
|                              |   | Experience                   |
|                              |   | Projects     <- focus trap,  |
|                              |   | Beyond code     Esc closes   |
|                              |   | Plans                        |
|                              |   | Contact                      |
+------------------------------+   +------------------------------+
```

## Home
```
DESKTOP
+------------------------------------------------------------------------------+
| ░ blueprint grid (parallax L0/L1) ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ |
|  Fullstack developer · CS student              +-----------------------+    |
|  <h1> NIKITA LI                                |                       |    |
|  Computer Technology and Software              |   portrait (IMG-01)   |    |
|  ── intro paragraph                            |   parallax layer      |    |
|  [ View projects → ]                           +-----------------------+    |
|  +------------------------------------------------------------------------+ |
|  | SELECTED PROJECTS:  HabitFlow  →   |   This website  →                  | |
|  +------------------------------------------------------------------------+ |
| RIGHT NOW                                     | stat tiles 2×2             |
| [study card] [HFT card: backend→mobile→front→CI/CD pipeline]  | sem · ECTS |
|                                                | courses · map tile →     |
| SECTIONS: 01 Education  02 Experience  03 Projects  04 Beyond  05 Plans ... |
| SKILLS   [ Pause animation ]                                                 |
|   << TypeScript  React  Next.js  Django ... (marquee row 1) <<               |
|   >> Java  C++  SQL  GitLab CI/CD ...       (marquee row 2) >>               |
+------------------------------------------------------------------------------+

MOBILE
+------------------------------+
| role                         |
| <h1> NIKITA LI               |
| tagline, intro               |
| [ View projects → ]          |
| +--------------------------+ |
| | portrait 4:3             | |
| +--------------------------+ |
| Selected projects (list)     |
| Right now: study / HFT       |
| stat tiles 2×2               |
| sections list                |
| skills (wrap, pausable)      |
+------------------------------+
```

## Education
```
DESKTOP                                                    MOBILE
+-------------------------------------------------------+  +----------------------+
| <h1> Education          (page header panel, parallax) |  | <h1> Education       |
| [KBTU card: degree · program · years]  [progress]     |  | KBTU card            |
| [High school]  [Languages: meters ru/en/kk/ko]        |  | progress             |
| PREREQUISITE MAP  [search......] (Prereq|Unlocks)      |  | school · languages   |
| +---------------------------------------------------+ |  | map: search, toggle  |
| | S1   S2   S3   S4   S5   S6   S7   S8   (columns)   | |  | [ graph, pan/zoom ]  |
| | [ ]──[ ]──[ ]   nodes + Bézier edges   [+][-][⟲]   | |  | details = bottom     |
| |                        [details panel →]           | |  |   sheet              |
| +---------------------------------------------------+ |  | ▸ List view          |
| ▸ List view                                            |  | ▸ Semester 1 ...     |
| SUBJECTS BY SEMESTER  ▸ Semester 1 (completed) ...     |  +----------------------+
+-------------------------------------------------------+
```

## Projects
```
DESKTOP                                                    MOBILE
+-------------------------------------------------------+  +----------------------+
| <h1> Projects   lead                                  |  | <h1> Projects         |
| DRAWING REGISTER: P-01 HabitFlow · P-02 UMS · P-03    |  | register             |
| +---------------------------------------------------+ |  | +------------------+ |
| | SHEET P-01        exploded axonometric stack      | |  | | sheet P-01       | |
| |  UI ▭               ▭ ← plates fly apart on       | |  | | stack (exploded) | |
| |  API ▭             ▭    hover/focus               | |  | | legend rows      | |
| |  DB ▭             ▭                               | |  | | title block      | |
| | legend rows ↔ plates · title block · [Source ↗]   | |  | | [Source code ↗]  | |
| +---------------------------------------------------+ |  | +------------------+ |
+-------------------------------------------------------+  +----------------------+
```

## Contact
```
DESKTOP                                                    MOBILE
+-------------------------------------------------------+  +----------------------+
| <h1> Contact   email (mailto) [copy]   local time     |  | <h1> Contact         |
| +-----------+ +-----------+ +-----------+ +---------+ |  | email [copy]         |
| | Telegram ↗| | GitHub ↗  | | Instagram↗| | Email   | |  | Telegram ↗           |
| +-----------+ +-----------+ +-----------+ +---------+ |  | GitHub ↗             |
| PRIVACY: what is stored (lang, theme) / not published |  | Instagram ↗          |
+-------------------------------------------------------+  | Privacy statement    |
                                                            +----------------------+
```

## 404
```
+------------------------------------------+
|                  <h1> 404                |
|  Бет табылмады | Страница не найдена | Page not found |
|  [Басты бетке]    [На главную]   [Go to home]          |
+------------------------------------------+
```
