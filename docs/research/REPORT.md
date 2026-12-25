# BSc Learning Site (EE + SW Tracks) with Claude Code: Session Plan, Ingestion Pipeline, Stack, Reusable Parts, Pedagogy and Trophies

Research report, 2026-12-20. Numbered marks like [12] refer to the Sources list at the end.

Build it as a **static Astro (Starlight) site that reads content from a typed Markdown/JSON/CSV source of truth and keeps all progress in IndexedDB on the user's device**, and run Claude Code through about 18 short sessions. Each session gets one spec file, one definition of done, and ends with a handoff note and a `/clear`. Content is ingested one course at a time, starting with Infokommunikáció. Trophies and PDF certificates come last and are generated entirely in the browser.

## TL;DR

- **Process:** Keep a short root `CLAUDE.md` (under 200 lines) and put specs in `docs/`, such as `PRD.md`, `ARCHITECTURE.md`, `CONTENT_SCHEMA.md` and `ROADMAP.md`. Add nested `CLAUDE.md` files per area, plus skills for repeatable jobs like "ingest a lecture" and "extract exam questions". Plan in plan mode, finish each session with a runnable check (build, schema validation, tests), then write `docs/HANDOFF.md` and `/clear`. The ordered plan is in Part 1: three foundation sessions, then the engine, the content pipeline, gamification and certificates last.
- **Stack:**
  - Astro + Starlight with content collections (Zod-validated Markdown/JSON/CSV)
  - KaTeX for math
  - Islands for widgets: Mafs or JSXGraph for math, CircuitJS for circuits, DigitalJS for logic, Pyodide for Python
  - ts-fsrs for spaced repetition
  - Dexie/IndexedDB for local progress, with JSON export/import
  - Pagefind for search
  - pdf-lib or jsPDF for certificates

  For PDF→Markdown, use Docling (MIT) by default and Marker or MinerU for math-heavy scans. Check the model-weight licenses.
- **Fun and learning:** Copy Khan Academy's mastery ladder (Familiar → Proficient → Mastered, with demotion), Duolingo-style streaks and a path map, and Brilliant-style "interact first" lessons. Add a skill-tree curriculum map and boss-fight mock exams built from past BME exams. Anchor all of it on retrieval practice and spacing, which Dunlosky et al. (2013) rated "high utility" because they benefit learners of different ages and abilities. Treat points and badges as decoration, not the driver: Sailer & Homner's 2020 meta-analysis rates gamification's effects as small (g = .49 cognitive, .36 motivational, .25 behavioral).

---

## Key Findings

1. **Claude Code best practice (2026) is "small, verified, planned sessions with lean memory."**
   - Anthropic's guidance is to explore → plan → implement → commit. Use plan mode (Shift+Tab, or `claude --permission-mode plan`) for multi-file work, give Claude a pass/fail check, and `/clear` between unrelated tasks.[1]
   - The memory docs recommend under 200 lines per `CLAUDE.md`. Imports via `@path` do **not** save context, because imported files load together with the file that imports them. Only **nested `CLAUDE.md` files and path-scoped `.claude/rules/*.md` load on demand**.[2][3]
   - After `/compact`, the root `CLAUDE.md` is re-read from disk, but nested files only reload when Claude touches that subtree again.[4][5] Durable rules therefore belong in files, not chat.
   - Commands have merged into skills: `.claude/commands/x.md` and `.claude/skills/x/SKILL.md` both create `/x`, and skills can bundle supporting files and run in a subagent.[6][7]
   - Subagents run in their own context window and can preload skills and scoped hooks.[8][9] That makes them ideal for "convert 40 PDFs" or "extract 200 exam questions" without polluting the main session.
   - Rules that must always hold should be hooks, not prose. Anthropic's best-practices guidance: if something has to happen every time, make it a hook, a deny rule or a managed setting. CLAUDE.md is for guidelines, and Claude may decide a guideline doesn't apply.
2. **The content pipeline matters more than the frontend.** The site is only as good as the structured content behind it.
   - Use Docling for bulk born-digital PDFs and slides. It is MIT-licensed and CPU-friendly: in docling.org's own comparison (a 9-page born-digital PDF on a 4-vCPU machine with no GPU), Docling ran at 6.6 s/page (1.8 s/page with OCR off) versus 90.7 s/page for Marker 1.10.2.[30]
   - Use Marker or MinerU (GPU) for formula-heavy or hard scans. Marker's repo reports olmocr-bench overall scores of 76.0 (balanced) versus 72.7 for MinerU's pipeline and 50.3 for Docling.[10]
   - Licensing is messier than features. Docling is MIT. Marker's code is Apache-2.0 in v2, but per the Marker README its weights are free only for research, personal use and startups under $5M funding/revenue (older versions were GPL-3.0). MinerU moved from AGPL to a custom "MinerU Open Source License" (Apache-2.0 base plus conditions). For a personal, non-commercial site, all three are usable.
3. **Almost every interactive piece you need already exists with a reusable license:**
   - ts-fsrs (MIT)
   - Mafs (MIT)[11]
   - JSXGraph (MIT or LGPL)[12]
   - DigitalJS (BSD-2-Clause)[13]
   - CircuitJS1 (GPL-2.0, embed via iframe; it has a JS API for same-origin control)[14][15]
   - PhET HTML sims: CC BY-NC 4.0 since 29 March 2026 (CC BY 4.0 before).[16][17] Fine for a non-commercial site with attribution.
   - h5p-standalone (MIT)[18]
   - LiaScript (BSD-3-Clause)[19]
   - Pyodide (MPL-2.0, runs in a module Web Worker)[20][21]
   - MathLive and CortexJS Compute Engine (MIT), for formula answers with symbolic equivalence[22][23]
   - jsPDF and pdf-lib (MIT)[24]
4. **Gamification helps, but modestly, and only when tied to real learning.**
   - Sailer & Homner's 2020 meta-analysis (Educational Psychology Review) found significant small effects: g = .49 (95% CI 0.30–0.69, k = 19, N = 1686) for cognitive outcomes, .36 for motivational and .25 for behavioral. Only the cognitive effect stayed stable in the high-rigor studies.[57][58]
   - The learning engine has to be retrieval practice + spacing + mastery. XP and badges should *report* mastery, not replace it.
5. **The BME VIK curriculum is publicly available and can seed both tracks.**
   - The 2025 EE BSc plan lists *Elektromágneses terek alapjai* (VIHVAC07, 2/2/0/v/5) and *Infokommunikáció* (VITMAB05, 3/2/0/v/6).[25] Older codes (e.g. VIHVAC03, VITMAB03) appear in earlier plans: keep them as aliases.
   - The CS-engineering (mérnökinformatikus) semester structure is listed on the student wiki: Analízis, A programozás alapjai 1–3, Bevezetés a számításelméletbe, Digitális technika, Számítógép architektúrák, Adatbázisok, Operációs rendszerek, Szoftvertechnológia, Kommunikációs hálózatok, and so on.[26]
   - vik.wiki already holds per-course requirements, exam formats and links to past exams.[27][28] This is the ideal metadata source for the "exam simulator" boss fights.

---

## Part 1 — Cutting the project into Claude Code sessions

### 1.1 Working rules (apply to every session)

- **One session = one roadmap item = one definition of done.** Start every session with: "Read `docs/HANDOFF.md` and `docs/ROADMAP.md`. Today's task is item N." End it with: "Update `ROADMAP.md` checkboxes, write `HANDOFF.md` (what changed, what's next, open questions), commit." Then `/clear`.
- **Plan mode first** for anything touching more than two files. Review the plan, ideally in your editor, before approving.
- **Always give Claude a check it can run:**
  - `npm run build`
  - `npm run validate:content` (Zod/JSON-Schema over all content)
  - `npm test` (Vitest for grading logic, SRS scheduling and certificate generation)
  - optionally Playwright smoke tests

  Make the validation a **Stop hook** so a session can't "finish" with broken content.
- **Use subagents for bulk work** (PDF conversion review, question extraction, link checking) so the main context stays clean. Each returns a short summary plus files on disk.
- **Use git worktrees for parallel work.** For example, one worktree ingests *Elektromágneses terek* while another builds the quiz engine. Never run two sessions on the same files.
- **Context hygiene:** `/clear` after a task, or after two failed corrections. Use `/compact` only mid-task. Never paste a whole book into chat; point Claude at specific files and line ranges.

### 1.2 Recommended repo structure

```
bsc-learn/
├─ CLAUDE.md                  # ≤150 lines: commands, invariants, where specs live
├─ docs/
│  ├─ PRD.md                  # goals, non-goals (no accounts/server!), personas, screens
│  ├─ ARCHITECTURE.md         # stack, data flow, storage, routing, widget API
│  ├─ CONTENT_SCHEMA.md       # course→module→lesson→concept→item, IDs, examples
│  ├─ GAMIFICATION.md         # XP, mastery rules, streaks, badges, certificate rules
│  ├─ ROADMAP.md              # numbered session checklist (the table below)
│  ├─ HANDOFF.md              # overwritten each session
│  └─ decisions/ADR-001-*.md  # short architecture decision records
├─ .claude/
│  ├─ settings.json           # hooks (Stop: validate+build), deny rules (raw/ is read-only)
│  ├─ rules/content.md        # paths: content/** — schema rules, KaTeX conventions
│  ├─ skills/
│  │  ├─ ingest-lecture/SKILL.md      # raw PDF → md chunk + metadata + review checklist
│  │  ├─ extract-exam/SKILL.md        # past exam → question items (YAML/JSON)
│  │  ├─ author-lesson/SKILL.md       # lesson template: hook→explain→worked→faded→check
│  │  └─ new-widget/SKILL.md          # widget scaffold + registry entry + test
│  └─ agents/
│     ├─ content-reviewer.md          # checks math, Hungarian diacritics, schema
│     └─ question-extractor.md
├─ sources/                   # NOT published; gitignored or git-lfs
│  ├─ raw/<course-code>/{lectures,slides,notes-scans,exams,books}/
│  ├─ converted/<course-code>/...      # Docling/Marker output, untouched
│  └─ MANIFEST.csv            # file, course, type, year, license/status, converted?, reviewed?
├─ content/                   # the published source of truth, hand-reviewed
│  ├─ curriculum/{ee.yaml, sw.yaml}    # semesters, courses, prerequisites (skill tree)
│  ├─ courses/<course-code>/
│  │  ├─ course.yaml  CLAUDE.md        # nested: course-specific notation, terms
│  │  ├─ modules/<nn-slug>/lessons/<nn-slug>.mdx
│  │  ├─ items/<module>.yaml           # questions/exercises
│  │  └─ exams/<year-term>.yaml        # mock exam blueprints
│  └─ badges.yaml  glossary.csv
├─ src/  (Astro: pages, layouts, components/widgets, lib/{progress,srs,grading,cert})
├─ public/  (images/thumbs, vendored sims: circuitjs/, phet/)
└─ tests/
```

**Root `CLAUDE.md` content:**
- build/test/validate commands
- "content/ is the only source of truth; never hardcode lesson text in components"
- "sources/raw is read-only"
- "no network calls at runtime, no accounts, no analytics"
- "all user state goes through `src/lib/progress` (IndexedDB) only"
- Hungarian UI text conventions
- pointers to `docs/*.md`

Do **not** `@import` the big specs, since they would load every session. Reference them by path and let skills and nested files pull them in on demand.

### 1.3 Ordered session plan

| # | Session goal | Inputs | Outputs / definition of done |
|---|---|---|---|
| 0 | **Inventory & specs** (no code) | Existing infokomm HTML; a directory listing of materials; this report | `PRD.md`, `ROADMAP.md`, `sources/MANIFEST.csv` (one row per file, with copyright status: public lecture / own notes / textbook). Done = you approve the PRD |
| 1 | **Content schema** | PRD; 2–3 sample lectures from infokomm | `CONTENT_SCHEMA.md`, Zod schemas, JSON Schemas for items, one fully worked sample lesson + 10 sample items. Done = `validate:content` passes |
| 2 | **Skeleton site** | Schema | Astro+Starlight scaffold, KaTeX, card-grid course index reading `course.yaml`, filters/search stub, root `CLAUDE.md`, Stop hook. Done = build green, Lighthouse runs |
| 3 | **Migrate the existing infokomm view** | Old HTML/CSV | Infokomm rendered from `content/` (cards, filters, search). Done = feature parity screenshot check |
| 4 | **Ingestion toolchain** | 5 representative PDFs (slides, scan, exam, textbook chapter) | `scripts/ingest/*` (Docling default, Marker/MinerU optional), `ingest-lecture` skill, output reports. Done = 5 files → reviewed Markdown with LaTeX math |
| 5 | **Progress store** | ARCHITECTURE.md | `src/lib/progress` (Dexie/IndexedDB), versioned schema, JSON export/import, "reset all". Done = unit tests + round-trip export/import |
| 6 | **Quiz engine v1** | Item schema | Item types: MCQ, multi-select, numeric with tolerance and units, short text, ordering, matching; immediate feedback + explanation; grading tests. Done = 100% of the sample items render & grade |
| 7 | **Parametrized items + formula input** | Engine v1 | Seeded random parameters (`params:` + `answer:` expression), MathLive input + Compute Engine equivalence. Done = deterministic seeds in tests |
| 8 | **Mastery + SRS** | GAMIFICATION.md | Per-concept mastery ladder, ts-fsrs review queue, "Daily review" page. Done = simulation test of 30 days |
| 9 | **Lesson player** | Author-lesson skill | Lesson layout: hook → explanation → worked example → faded example → check; inline widgets; "mark concept learned". Done = one complete infokomm module |
| 10 | **Widget pack A (EE)** | Widget registry | Mafs/JSXGraph phasor, Fourier/sampling, Smith-chart-lite, CircuitJS iframe wrapper, DigitalJS wrapper. Done = each widget has a demo page + test |
| 11 | **Widget pack B (SW)** | — | Pyodide worker runner with tests-as-grader, JS sandbox iframe, CodeMirror 6 editor, algorithm visualizer harness. Done = 3 graded coding tasks |
| 12 | **Exam simulator** | `exams/*.yaml` blueprints | Exam mode (timer, no feedback until submit, partial credit, randomized from pools), review screen. Done = one mock Infokomm exam |
| 13 | **Curriculum map / skill tree** | `curriculum/ee.yaml`, `sw.yaml` | Semester × course graph with prerequisites, lock/unlock, progress rings. Done = both tracks render from YAML |
| 14+ | **Content sessions (repeat per course)** | One course's raw folder | `ingest-lecture` + `extract-exam` skills in subagents, then human review. Done = course passes validation, ≥1 mock exam, ≥80 items |
| 15 | **Gamification layer** | Progress events | XP, levels, streaks (with freeze), badges from `badges.yaml`, trophy cabinet, dashboard. Done = badge rules unit-tested |
| 16 | **PWA/offline + search** | Built site | Pagefind index, service worker (Workbox or `@vite-pwa/astro`), offline test. Done = works in airplane mode |
| 17 | **Certificates (final)** | Badge/mastery data | Client-side PDF certificate per lesson/module/course, with verification hash. Done = PDF generated offline; tests check content |

Start content sessions (14+) right after session 9 and interleave them with feature sessions. Do Infokommunikáció and Elektromágneses terek first, because they are the live exams.

---

## Part 2 — Document ingestion pipeline

**Flow:** `sources/raw` → **convert** → `sources/converted` (machine output, never edited) → **curate** (Claude + you) → `content/` (schema-valid) → build.

1. **Classify each file in `MANIFEST.csv`**: type (slides/lecture notes/scan/exam/textbook), course, year, language, and rights status (`public-lecture`, `own-notes`, `textbook-private`).
2. **Convert:**
   - *Born-digital PDFs and PPTX*: Docling (MIT; outputs Markdown/JSON; built-in OCR engines).[29]
   - *Formula-heavy lecture notes*: Marker (optional LLM pass for tables and math) or MinerU (strong on formulas; CPU path with `-b pipeline`, minimum 16 GB RAM).[30][10] Compare both on one Elektromágneses terek chapter before committing.
   - *Scanned handwritten notes*: Tesseract with `hun.traineddata` (Apache-2.0 engine; Hungarian data in the official tessdata repos) gives you text.[31][32] For math in scans, a VLM-based converter or a manual LaTeX pass is realistic. Expect to retype key formulas.
   - *Slides*: keep one page image per slide (as `thumb.webp` for the card grid) plus extracted text.
   - *Circuit diagrams*: do **not** try to OCR them. Keep the image, and where interactivity matters, redraw the circuit once as a CircuitJS netlist (`.txt`) or a DigitalJS JSON. Both are small text files Claude can author.
3. **Chunk per lecture, never per book.** One Markdown file per lecture or section (target under about 3–5k tokens), with front-matter: `course, module, source_file, pages, concepts[]`. Claude then only ever opens one chunk.
4. **Index files keep context small:**
   - `sources/converted/<course>/INDEX.md` gives a one-line summary per chunk.
   - `content/courses/<course>/concepts.csv` holds `id, name_hu, prerequisites`.

   Claude reads the index, then opens only the 1–3 chunks it needs.
5. **Content schema (minimal):**

```yaml
# course.yaml
id: VITMAB05
title: Infokommunikáció
track: [ee]
semester: 5
credits: 6
prerequisites: [VIHVAC07]
thumb: thumbs/infokomm.webp
tags: [networks, signals]

# lesson front-matter
id: infokomm-03-modulation
module: infokomm-03
concepts: [am, fm, qam]
bloom: [understand, apply]
est_minutes: 25
sources: [{file: ..., pages: 12-19}]

# item (question)
id: infokomm-03-q017
concept: qam
type: numeric
bloom: apply
origin: { kind: past-exam, exam: 2023-01-vizsga, problem: 3 }
params: { M: [16, 64, 256], Rs: {min: 1e6, max: 10e6, step: 1e6} }
prompt: "M={{M}}-QAM, R_s={{Rs}} Bd. Mekkora a bitsebesség?"
answer: { expr: "Rs*log2(M)", unit: "bit/s", tol_rel: 0.01 }
solution: "R_b = R_s \\log_2 M = ..."
hints: [...]
```

6. **Question-bank extraction from past exams.** Use a dedicated `question-extractor` subagent. For each exam PDF it emits items with `origin` metadata, a worked solution, and a `needs_review: true` flag. Approve items in batches.
   - Turn recurring problem types into **parametrized templates**. vik.wiki notes that some courses reuse textbook or worked examples on exams; the Villamos energetika page, for example, says the exam's calculation problems come from the recommended problem collection.[33]
7. **Copyright.** Keep lecture slides and notes published by BME lecturers for personal study. Don't redistribute copyrighted textbooks: use them *only* as private input for writing your own explanations and exercises, and store them in `sources/raw/books`, which never ships. If the site is ever published, include only your own text, openly licensed material, and properly attributed embeddable sims. This is not legal advice.

---

## Part 3 — Recommended stack

| Concern | Recommendation | Why / alternative |
|---|---|---|
| Framework | **Astro 5 + Starlight** (static output) | Content collections with `glob()`/`file()` loaders read Markdown, JSON, YAML and **CSV via a custom parser**, all Zod-validated at build time.[34][35][36] Islands let you drop React/Svelte widgets into Markdown. Alternatives: VitePress (lighter, Vue), Quarto (great for math/Python, weaker for app-like UI), plain HTML+JS (doesn't scale to thousands of items) |
| Runtime data | Build-time collections + small JSON indexes fetched at runtime for quiz pools | Keeps the "data-driven, read from source files" approach |
| Math | KaTeX (MIT) via remark-math/rehype-katex | Fast, static; MathJax if you need exotic macros |
| Math input | MathLive (MIT) + CortexJS Compute Engine (MIT) | Use `isIdenticallyEqual()` for answer equivalence. `isEqual()` won't prove identities and `isSame()` is structural only.[37][38][39] Pin the version |
| Plots/visuals | Mafs (MIT, React), JSXGraph (MIT/LGPL), D3 | Mafs for small declarative widgets; JSXGraph for heavier geometry/calculus[40] |
| Circuits | CircuitJS1 (GPL-2.0) in an iframe; DigitalJS (BSD-2) for logic/Verilog | CircuitJS supports URL-loaded circuits and a same-origin JS API (`oncircuitjsloaded`, `onupdate`)[14][15] |
| Physics sims | PhET HTML files, vendored locally | CC BY-NC 4.0 with attribution "PhET Interactive Simulations, University of Colorado Boulder"; don't use PhET-iO builds[41][17] |
| Code | Pyodide (MPL-2.0) in a module Web Worker; CodeMirror 6 (MIT); sandboxed iframe for JS | Fully client-side grading with hidden tests[42][21] |
| Progress | IndexedDB (Dexie) + JSON export/import | localStorage is fine for flags; IndexedDB for review logs |
| SRS | ts-fsrs (MIT, ESM/CJS/UMD) | Modern FSRS scheduler; SM-2 is the simple fallback[43][44] |
| Search | Pagefind (static index) | Starlight ships it |
| Offline | PWA service worker | Precache shell + lazy-cache sims |
| Certificates | pdf-lib or jsPDF (both MIT) | See Part 7 |

**Does local storage fit "no user info"?** Yes, as long as there is no server-side state, cookies or analytics, storage stays in the browser profile, and you offer export, import and wipe. Nothing leaves the device. Show a one-line notice: "A haladásod csak ebben a böngészőben tárolódik."

---

## Part 4 — Catalog of sites and projects to borrow from

| Source | What to borrow | Reusability / license |
|---|---|---|
| **Khan Academy** | Mastery ladder: Attempted → Familiar (≥70%) → Proficient (100%) → Mastered (proven later on a mixed unit test or course challenge), with **demotion** if you later miss. Course challenge = placement test. Spaced "Mastery Challenge" (6 questions over 3 skills)[45][46][47] | Ideas only; implement yourself |
| **Duolingo** | Path map, daily streak + streak freeze, short sessions, XP goal, "legendary" re-test of finished units | Ideas only (proprietary) |
| **Brilliant.org** | Interact-before-explain lessons; every screen is a tiny problem | Ideas only |
| **freeCodeCamp / Exercism / Codecademy / Sololearn** | Test-driven coding exercises, certification after projects, mentor-style feedback text | freeCodeCamp's and Exercism's code is open source; check each repo's license before copying |
| **OSSU computer-science** | Curriculum structure (Intro → Core programming/math/systems/theory/apps → Advanced → final project) with prerequisites, effort and duration per course[48][49] | MIT, so you can reuse the structure and data[50] |
| **BME VIK mintatanterv + vik.wiki** | Real semester plans, course codes, credits; per-course exam formats, tips and past-exam links[27][51] | Official PDFs are public; treat vik.wiki content as reference and link to it |
| **Nand2Tetris / Ben Eater** | "Build a computer from NAND upward" as a SW/EE bridge track; unlock chain of chips | Ideas; implement chips in DigitalJS |
| **Falstad CircuitJS** | Live circuits for every Elektrotechnika/Elektronika lesson; "fix the circuit" puzzles | GPL-2.0; self-host and embed via iframe |
| **PhET** | Circuit Construction Kit, Faraday's lab, waves, for EM fields | CC BY-NC 4.0 (sims), GPLv3 (sim source), MIT (common code)[16][52] |
| **DigitalJS** | Logic-design questions ("build a 2-bit adder"), Verilog visualization | BSD-2-Clause |
| **Mathigon / Seeing Theory / Explorable Explanations / 3Blue1Brown / Neal.fun** | Scrollytelling, sliders bound to formulas, playful one-idea pages | Mostly ideas; check each repo's license individually |
| **VisuAlgo / CS visualizers** | Step-through algorithm animations with "predict the next step" quizzes | VisuAlgo is not open source, so build your own with D3 |
| **Anki** | FSRS scheduling, Again/Hard/Good/Easy grading | Anki desktop is AGPL; use ts-fsrs (MIT) instead[44] |
| **Lichess puzzles / Advent of Code** | Daily puzzle, puzzle rating, streak calendar, 25-day "advent" before exam season | Ideas |
| **Kahoot / Quizlet** | Timed rapid-fire "blitz" mode; flashcard ↔ match game | Ideas |
| **H5P (h5p-standalone)** | 50+ ready interaction types (drag-and-drop, hotspots, interactive video) without a server[53] | Player MIT; content types have their own licenses[54] |
| **LiaScript** | Markdown-native quizzes (single/multiple choice, matrix, text, selection, gap-text), works offline as a PWA, Pyodide live code | BSD-3-Clause; good for rapid prototyping, Astro remains the main shell[19][55] |
| **Quizdown** | Markdown quiz syntax | MIT, but **archived (2025-11-19)**; copy the syntax ideas only[56] |

---

## Part 5 — Game and interactive element catalog (mapped to topics)

**Universal mechanics**
- **Mastery ladder per concept**, Khan-style, with demotion. This drives XP rather than the other way round.
- **Daily Review** (FSRS queue) with streak and freeze.
- **Skill-tree map** (curriculum YAML → graph; React Flow or Cytoscape-style layout) where nodes unlock when prerequisites reach Proficient.
- **Boss fight** = timed mock exam per module or course.
- **Daily challenge** (one parametrized problem, same seed for everyone that day).
- **"Exam season advent"**: 25 days of mixed review before each vizsga.
- **Badges** for meaningful milestones only: "first Mastered module", "10-day streak", "solved a past-exam problem from every year".

| Topic (track) | Interactive element | Test format |
|---|---|---|
| Jelek és rendszerek / Infokomm (EE) | Fourier series builder (drag harmonics), sampling/aliasing slider, modulation constellation (QAM) with noise, eye diagram | Parametrized numeric (bit rate, SNR, bandwidth) with unit check |
| Elektromágneses terek (EE) | Field-line/potential plotter for point charges (Mafs/JSXGraph), Biot–Savart loop field, plane-wave polarization animation, waveguide TE/TM mode visualizer | Formula input checked symbolically; numeric with tolerance; "pick the correct field picture" |
| Elektrotechnika / Elektronika (EE) | CircuitJS: "find the fault", "set R so V_out = 2 V", transistor bias explorer; phasor diagram widget | Numeric answers from your own solver; circuit-building tasks graded via CircuitJS JS API measurements |
| Digitális technika / Architektúrák (EE+SW) | DigitalJS: build adders, FSMs; Nand2Tetris-style unlock chain | Truth-table auto-check by simulation |
| Programozás 1–3 (SW) | Pyodide/JS runner, Parsons problems (drag code lines into order), "predict the output" | Hidden unit tests, ordering items |
| Algoritmuselmélet / Számításelmélet (SW) | Step-through sorting/graph visualizer with "what happens next" | Ordering, MCQ, trace tables |
| Adatbázisok (SW) | In-browser SQLite (sql.js, WASM) query sandbox | Result-set comparison |
| Hálózatok (SW/EE) | Packet journey animation, subnetting trainer | Randomized subnet calculations |
| Analízis / Valszám (both) | Mafs sliders, distribution explorer | Formula input + numeric |

---

## Part 6 — Pedagogy: teach-then-test flow and exam design

**Evidence base to design around:**
- **Retrieval practice (practice testing) and distributed practice** received the only "high utility" ratings in Dunlosky et al. (2013, Psychological Science in the Public Interest), because they benefit learners of different ages and abilities. Rereading and highlighting rated low. Self-explanation and **interleaving** rated moderate.
- **Mastery learning** (Bloom, 1968) underlies Khan Academy's design. Khan Academy's efficacy research reports that it is better to focus on fewer skills and reach at least Proficient on them than to spread across many skills at Familiar.
- **Gamification:** in Sailer & Homner (2020), effects are small and depend on design, and motivational and behavioral effects were less stable in rigorous studies.[57][58] Avoid "pointsification", meaning rewards for clicks or time. Contingent extrinsic rewards can undermine intrinsic motivation (the overjustification effect).[59] Reward *demonstrated mastery and effort on hard items*, never time-on-page.

**Lesson structure (encoded in the `author-lesson` skill):**
1. **Hook / predict.** One interactive question before any explanation (Brilliant-style).
2. **Explain.** Short text plus a widget, with concepts tagged.
3. **Worked example**, fully solved, then a **faded example** with steps progressively blanked.
4. **Check.** 3–5 immediate-feedback items with explanations for every distractor.
5. **Mastery quiz.** Randomized from the concept pool, mixing in earlier concepts (interleaving). Passing moves the concept to Familiar, then Proficient.
6. **Spaced review.** Concepts enter the FSRS queue, and Mastered requires success in a later, mixed session.
7. **Exam-style test** at module end: past-BME-style problems.

**Exam simulator design:**
- **Practice mode**: hints, instant feedback, unlimited retries, solutions shown.
- **Exam mode**: timer that matches the real vizsga, no feedback until submit, partial credit per sub-question. Results show a score, a per-concept breakdown, and feed failed concepts back into review.
- **Blueprints** in `exams/*.yaml` mirror real formats. vik.wiki documents them per course; Elektronika 1, for example, has five 20-point questions, one theory and four calculation problems.[60] Draw from parametrized pools so every mock is fresh, and record seeds so attempts can be reviewed.
- Tag items with **Bloom levels** (remember → create) so each exam has the right mix, and so badges can require "apply/analyze" items, not just recall.

---

## Part 7 — Client-side trophies and certificates (final build step)

- **Eligibility rules** live in `content/badges.yaml`. For example: `course-complete: all concepts ≥ Proficient AND mock exam ≥ 60%`; `lesson-complete: check passed`.
- **Generation:**
  - On click, use **pdf-lib** to fill a designed template PDF (A4 landscape, made once in Inkscape and stored in `public/cert/`), or use **jsPDF** to draw from scratch. Both are MIT and work offline.[61][62]
  - Embed a Unicode font that covers Hungarian ő/ű (for example Noto Sans) via fontkit.
  - Include: name (typed by the user, never stored), course or lesson title, date, mastery stats, and the site version.
- **Integrity without a server.** Add a SHA-256 hash (Web Crypto) of `{name, item, date, score, contentVersion}` printed on the certificate, plus a QR code encoding that payload. A "verify" page on the site recomputes the hash. This makes certificates self-consistent, not tamper-proof.
- **Trophy cabinet** page: a card grid of earned and locked badges, each with a "Download certificate" button. Earned state is derived from the progress store, so export/import carries it.

---

## Caveats

- Claude Code changes fast; feature details here (skills merged with commands, memory load behaviour) reflect late-2026 docs and practitioner tests. Re-check `/memory`, `/context` and the docs when you start.
- License facts can change: PhET switched to CC BY-NC in March 2026, MinerU changed license in 3.1.0, and Marker's weights have revenue limits.[63][10][17] Pin versions and keep a `THIRD_PARTY_LICENSES.md`.
- GPL components (CircuitJS) are fine when self-hosted unmodified in an iframe. If you modify and distribute them, comply with the GPL.
- OCR of handwritten Hungarian math notes will need manual correction; budget review time per course.
- The certificate hash is a self-check, not proof of achievement; no client-only design can prevent forgery.

---

## Sources

1. https://munderdiffl.in/blog/claude-code-best-practices/
2. https://www.turboai.dev/blog/claude-code-claude-md-context-loading
3. https://kipt.me/guides/claude-code-memory
4. https://clockedcode.com/blog/claude-md-complete-guide
5. https://yowox.com/posts/claude-code-claude-md-lean-project-memory/
6. https://levelup.gitconnected.com/a-mental-model-for-claude-code-skills-subagents-and-plugins-3dea9924bf05
7. https://code.claude.com/docs/en/skills
8. https://code.claude.com/docs/en/sub-agents
9. https://ofox.ai/blog/claude-code-hooks-subagents-skills-complete-guide-2026/
10. https://localaimaster.com/blog/pdf-to-markdown-local
11. https://github.com/stevenpetryk/mafs
12. https://github.com/jsxgraph/jsxgraph
13. https://github.com/tilk/digitaljs
14. https://github.com/sharpie7/circuitjs1
15. https://www.falstad.com/circuit/doc/js-interface.html
16. https://github.com/sethmgibson/faradays-electromagnetic-lab/pull/1
17. https://phet.colorado.edu/en/licensing
18. https://www.npmjs.com/package/h5p-standalone
19. https://github.com/LiaScript/LiaScript
20. https://github.com/pyodide/pyodide
21. https://pyodide.org/en/stable/usage/webworker.html
22. https://www.npmjs.com/package/@cortex-js/compute-engine
23. https://github.com/arnog/mathlive
24. https://npm-compare.com/jspdf,pdf-lib,pdfmake
25. https://vik.bme.hu/page/1347/
26. https://wiki.sch.bme.hu/index.php?pagefrom=Anal2-magic&title=Kateg%C3%B3ria%3AInfoalap
27. https://vik.wiki/Informatika_2
28. https://vik.wiki/Adatb%C3%A1zisok
29. https://dev.to/ashokan/from-pdfs-to-markdown-evaluating-document-parsers-for-air-gapped-rag-systems-58eh
30. https://docling.org/compare/
31. https://github.com/tesseract-ocr/tessdata_fast
32. https://github.com/tesseract-ocr/tesseract
33. https://vik.wiki/Villamos_energetika
34. https://docs.astro.build/en/guides/content-collections/
35. https://docs.astro.build/en/reference/content-loader-reference/
36. https://v5.docs.astro.build/en/guides/content-collections/
37. https://mathlive.io/compute-engine/guides/symbolic-computing/
38. https://epsil.dev/compute-engine/for-agents/
39. https://mathlive.io/tutorials/simple-quiz/
40. https://github.com/immagiov4/Nous/issues/344
41. https://github.com/russellgordon/plantoir/issues/674
42. https://codemirror.net/
43. https://www.jsdelivr.com/package/npm/ts-fsrs
44. https://en.wikipedia.org/wiki/Anki_(software)
45. https://support.khanacademy.org/hc/en-us/articles/360007253831-What-is-self-paced-Mastery
46. https://support.khanacademy.org/hc/en-us/community/posts/360023249611-Update-Mastery-Mechanics-Changes-September-2018
47. https://skipschool.ai/news/khan-academy-guide
48. https://github.com/szaitseff/OSSU-computer-science
49. https://github.com/Abdullaal7/OSSU-Computer-Science
50. https://github.com/ossu/computer-science
51. https://vik.bme.hu/page/23/
52. https://excelschools.net/en/licensing/html.html
53. https://github.com/tunapanda/h5p-standalone
54. https://www.jsdelivr.com/package/npm/h5p-standalone
55. https://liascript.github.io/blog/6-quizzes-in-100-seconds/
56. https://github.com/bonartm/quizdown-js
57. Sailer, M. & Homner, L. (2020). The gamification of learning: A meta-analysis. Educational Psychology Review, 32, 77–112. https://doi.org/10.1007/s10648-019-09498-w
58. https://www.cogn-iq.org/blog/gamified-learning/
59. https://www.questworks.io/blog/does-gamification-actually-work.html
60. https://vik.wiki/Elektronika_1
61. https://www.thatsoftwaredude.com/content/14087/top-javascript-pdf-libraries
62. https://grokipedia.com/page/PDF_Merging_in_JavaScript
63. https://builderai.tools/blog/pdf-parsing-for-rag-mineru-docling-marker-compared
