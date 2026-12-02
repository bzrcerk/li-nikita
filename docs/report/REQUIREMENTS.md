# REQUIREMENTS.md — everything the TSIS #01 brief demands

Source: "Lesson 14 – Software Engineering – TSIS 01". This file replaces the PDF; agents read this, not the PDF.
**Deadline: 2026-12-06 23:59:59.** Wrong format = rejected, no resubmission. Incomplete = no resubmission.

## A. Submission package (exact names)
| File | Content |
|---|---|
| `01_Report.pdf` | requirements, backlog, ethics, design decisions, diagrams, traceability, test evidence, launch evidence, reflection |
| `02_Source` (link) | repository link (GitHub) **and** vibe-coding platform name/link: complete source, README, AGENTS.md, diagram sources, license info |
| `03_AI_Evidence.pdf` | exact prompts + complete responses for ≥ 6 meaningful exchanges, plus own evaluation |
| `04_Demo.txt` | public HTTPS URL, final commit identifier, test credentials only if login exists (none here), known limitations |
| `05_presentation.pptx` | development history, key features & attributes, challenges, summary of the report |

Never include passwords for personal, hosting, email accounts or private repos.
State the vibe-coding platform used: **Claude Code (Anthropic) + Claude.ai**, with model names.

## B. Eight assessed tasks — checklist with minimums
### T1 Requirements baseline & Agile plan
- [ ] Target audience, user goals, scope, constraints, risks, exclusions — written **before** code
- [ ] ≥ 8 FR, ≥ 6 NFR (must include responsiveness, usability, accessibility, privacy, security, performance, maintainability)
- [ ] ≥ 6 user stories with Given/When/Then; stable IDs FR-01, NFR-01, US-01, AC-01
- [ ] Small prioritized backlog, ≥ 2 iterations
- [ ] What changed after each teacher checkpoint

### T2 Content, privacy & ethics
- [ ] Content inventory for **all three languages**
- [ ] Source + owner of every photo, icon, certificate, external item
- [ ] Each personal detail classified public / private / omitted
- [ ] Permission obtained before publishing info/photos of other people
- [ ] Short privacy & ethical risk assessment: oversharing, copyright, false claims, bias in generated text, account security
- [ ] Clear contact method that doesn't expose unnecessary personal data

### T3 Software design & UML
- [ ] Sitemap
- [ ] Low-fidelity wireframes: desktop **and** mobile
- [ ] One use-case **or** sequence diagram (editable Mermaid/PlantUML source)
- [ ] One component **or** class diagram (editable Mermaid/PlantUML source)
- [ ] Explain architecture, page/component structure, navigation, language-switching mechanism, storage approach
- [ ] ≥ 2 design decisions with trade-offs
- [ ] Every reused component identified and licensed

### T4 Vibe-coded implementation
- [ ] Exact **initial prompt** and **first usable output** saved
- [ ] Semantic HTML, maintainable CSS, content separate from presentation
- [ ] Repository with meaningful commits; README.md + AGENTS.md (scope, commands, conventions, acceptance criteria)
- [ ] Generated files inspected: no unused code, placeholders, fabricated claims, secrets, unnecessary packages

### T5 Three-language experience
- [ ] kk/ru/en for all essential content, nav, buttons, validation messages, page metadata
- [ ] Language switch from every main page without getting lost; consistent structure & terms
- [ ] Correct page language declaration, UTF-8, Kazakh/Cyrillic verified **on the deployed site**
- [ ] Translations reviewed by the student personally

### T6 Testing, security & quality
- [ ] Traceability table: **every** AC → test → result
- [ ] ≥ 12 executed tests covering: navigation, language switching, responsive layouts, links, forms, accessibility, browser compatibility, error handling, deployed-site checks
- [ ] Automated checks where suitable
- [ ] Manual user testing with ≥ 1 other person — evidence, defects, corrections
- [ ] Security & dependability review: HTTPS, input validation, secret handling, auth (n/a), graceful failure, backup of source files

### T7 Repository, AI workflow & agentic review
- [ ] ≥ 6 meaningful AI exchanges: planning, implementation, testing, debugging, refactoring, review; tool + model names
- [ ] Context engineering shown (requirements, repo map, constraints, relevant files given to the AI)
- [ ] Agent review against requirements, security, accessibility, maintainability; student verified each important finding
- [ ] ≥ 3 accepted, 1 corrected, 1 rejected suggestion — with reasons and evidence
- [ ] AI-use record per entry: tool & date, prompt summary, output used, problems found, changes made, verification sources

### T8 Deployment, launch & reflection
- [ ] InfinityFree account + free subdomain; upload via File Manager or FTP; HTTPS version used
- [ ] Public URL tested: every language, navigation path, asset, form, mobile layout
- [ ] Release tagged/archived; record public URL, final commit id, launch date, screenshots, hosting limitations
- [ ] Reflection **400–600 words**: what changed from first prompt to launch, what was verified, remaining limitations, next improvement

## C. Required website content (verify in report)
Home + language selector · Education (KBTU, major, high school) · Completed subjects with accurate descriptions · Hobbies, achievements, extracurricular · Projects/evidence with safe links · Future plans · Contact/professional links + privacy statement · Accessible nav, meaningful titles, alt text, responsive.

## D. Teacher checkpoints (record date + feedback + change for each)
1 Requirements approval · 2 Design approval · 3 Prototype review · 4 Quality review · 5 Launch review.

## E. Definition of Done
- Public site opens over HTTPS, no broken essential links or missing assets
- kk/ru/en complete, consistent, usable on desktop and mobile
- Evidence traces requirements → design → code → tests → review → deployment
- Student can explain code, architecture, AI-assisted decisions, security choices, limitations
- "A website that exists without verifiable engineering evidence is incomplete."
