
# BSc learning site: Claude Code session prompts
Source: https://claude.ai/artifact/LPYw81V7P5gA3dNLMKkhRA (copied 2026-12-20)

2026-12-20 · Tamas
## How to use these prompts
There are 18 sessions (S00 to S17). Run them in order, one per fresh Claude Code session, and paste the prompt as the first message. S14 is a template you repeat once per course. Start it right after S09, then alternate it with the feature sessions. Do Infokommunikáció and Elektromágneses terek first.
Before S00 (5 minutes, by hand):
- Create an empty repo folder bsc-learn/ and run git init.
- Copy all your materials into sources/raw/<course-code>/{lectures,slides,notes-scans,exams,books}/. A rough sort is fine.
- Copy your existing infokomm HTML/CSV into legacy/infokomm/.
- Save the research report as docs/research/REPORT.md. Every prompt refers to it.
Rules for every session:
- Start in plan mode (Shift+Tab). Approve the plan, then switch to auto-accept and let it run to the end.
- Each prompt ends with the same closing: update docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit. Then type /clear or close the session.
- If Claude needs two corrections on the same issue, stop, /clear, and restart the session with the prompt plus one line about what went wrong.
- Never paste books or long notes into chat. Point Claude at files.
- S10 and S11 can run in parallel in separate git worktrees. Nothing else should run at the same time.
Language: the whole site is Hungarian: UI, lessons, questions, explanations, badges and certificates. The prompts stay in English because Claude Code follows English instructions most reliably. Every prompt makes Claude write user-facing text in Hungarian. Code, file names and commit messages stay in English. S00 writes these rules into CLAUDE.md so every later session inherits them.
Session order:
#
Name
Depends on
S00
Inventory and specs
nothing
S01
Content schema
S00
S02
Site skeleton
S01
S03
Migrate the infokomm view
S02
S04
Ingestion toolchain
S01
S05
Progress store
S02
S06
Quiz engine v1
S05
S07
Parametrized items and formula input
S06
S08
Mastery and spaced repetition
S07
S09
Lesson player
S08
S10
Widget pack A: electrical engineering
S09
S11
Widget pack B: software
S09
S12
Exam simulator
S08
S13
Curriculum map and skill tree
S05
S14
Course content (repeat per course)
S04, S09
S15
Gamification layer
S08, S13
S16
Offline (search is S09b)
S15
S17
Trophies and PDF certificates
S15
## Phase A: foundations (S00 to S04)
### S00 · Inventory and specs
TL;DR: No code. Turns your pile of materials and the research report into a PRD, a roadmap, a manifest of every source file and the first CLAUDE.md.
```text
Session S00: Inventory and specs. Write no application code in this session.

Context: I am building a static, Hungarian-language learning site that covers a full BSc for two tracks, villamosmérnök (EE) and mérnökinformatikus / szoftverfejlesztő (SW), based on the BME VIK curricula. No login, no accounts, no server, no analytics. Progress lives only in the browser (IndexedDB) with export, import and reset. It is gamified: mastery levels, streaks, a skill tree, mock exams as boss fights, badges, and client-side PDF certificates generated on the spot (built last). Read docs/research/REPORT.md in full. It is the basis for every decision.

Tasks:
1. Walk sources/raw/ and legacy/infokomm/. Do not read large files in full. Use file names, sizes, page counts (pdfinfo) and the first page only.
2. Create sources/MANIFEST.csv with columns: path, course_code, course_name_hu, type (slides|lecture-notes|scan|exam|textbook|other), year, pages, rights (public-lecture|own-notes|textbook-private|unknown), converted, reviewed. Set converted and reviewed to "no". Map course codes using the BME VIK mintatanterv where possible, otherwise "unknown".
3. Write docs/PRD.md: goals, non-goals (no accounts, no server, no tracking, no copyrighted textbook text in published content), both tracks, the screens (kezdőlap, tantervi térkép, kurzusoldal, lecke, gyakorlás, vizsgaszimulátor, napi ismétlés, trófeaterem, haladás, keresés), Hungarian-only UI, success criteria.
4. Write docs/ROADMAP.md as a checklist S00 to S17 using the session titles in REPORT.md Part 1.3. List S14 once per course in priority order: Infokommunikáció first, Elektromágneses terek alapjai second, then the rest ordered by how much material MANIFEST.csv shows.
5. Write docs/decisions/ADR-001-stack.md: Astro + Starlight static output, content collections, KaTeX, Dexie/IndexedDB, ts-fsrs, Pagefind, pdf-lib. One short paragraph each on why.
6. Write the root CLAUDE.md (max 120 lines): purpose in 3 lines, the language rules below, "sources/raw is read-only", "content/ is the only source of truth, never hardcode lesson text or questions in components", "no runtime network calls, no accounts, no analytics", and where the specs live (paths only, no @imports).

Language rules for CLAUDE.md:
- All user-facing text is Hungarian: UI, lessons, questions, hints, explanations, badges, certificates, error messages.
- Write natural Hungarian, not translated English. No Anglicisms or calques. Use the terms BME students use (vizsga, zárthelyi, számolós feladat, típuspélda, előadás, gyakorlat).
- In Hungarian text: no em dashes or en dashes, avoid hyphens where a rephrase works, no semicolons. Use commas and rephrasing instead.
- Code, identifiers, file names, comments and commit messages are English.
- Sorting and search must respect Hungarian letters (Intl.Collator('hu'), ő/ű support in every font).

Work through all tasks without asking me for confirmation between them.

Definition of done: MANIFEST.csv covers every file in sources/raw, PRD.md, ROADMAP.md, ADR-001 and CLAUDE.md exist. In chat, list files you could not classify and at most 5 questions for me.

Closing: tick S00 in docs/ROADMAP.md, overwrite docs/HANDOFF.md (what changed, what is next, open questions, max 40 lines), commit with a message starting "S00:".
```

### S01 · Content schema
TL;DR: Defines the data model (curriculum, course, module, lesson, concept, item, exam, badge) as Zod schemas plus a validator, with one real sample lesson and 10 sample questions.
```text
Session S01: Content schema. Read CLAUDE.md, docs/HANDOFF.md, docs/PRD.md and REPORT.md Part 2 first.

Goal: a typed, validated content model that every later session builds on. Content lives in data files (Markdown/MDX, YAML, CSV, JSON) and is never hardcoded in components. All content text is Hungarian.

Tasks:
1. Write docs/CONTENT_SCHEMA.md describing: curriculum/{ee,sw}.yaml (semesters, courses, prerequisites), courses/<code>/course.yaml, modules, lessons (MDX front-matter), concepts.csv (id, name_hu, aliases, prerequisites), items/<module>.yaml (questions), exams/<year-term>.yaml (blueprints), badges.yaml. Include the ID convention (e.g. infokomm-03-q017), Bloom tags, the origin block for past-exam items, needs_review flag, sources block (file + pages). Also the labels every lesson, test and exam task needs for the Tudástár (docs/PRD.md section 5a): felev, kurzus, tipus, 3 to 4 tema labels, ev where it applies. Past exams are split into tasks and each task has its own tema labels. Labels are enums, not free text: felev, tipus, ev are fixed enums in src/schema; kurzus and tema are generated at build time from course.yaml files and content/labels.csv (id, course, name_hu, synonyms) into a typed const map. The validator rejects unknown labels, duplicate synonyms across labels, and fewer than 3 or more than 4 tema labels.
2. Item types to support in the schema: single choice, multi choice, numeric with tolerance and unit, short text, ordering, matching, formula (symbolic), code (hidden tests), circuit (measured value). Parametrized items: params plus answer expression. Every distractor can carry its own explanation.
3. Implement the schemas with Zod in src/schema/*.ts (plain TypeScript, Astro is not installed yet; S02 wires them into content collections).
4. scripts/validate-content.ts, run by "npm run validate:content", validates everything under content/ and checks cross references (unknown concept ids, missing prerequisites, duplicate ids, cycles in prerequisites).
5. Sample content for Infokommunikáció: course.yaml, one module, one complete lesson (hook, explanation, worked example, faded example, check), concepts.csv with 5 to 8 concepts, 10 items covering at least 5 item types, one exam blueprint, labels.csv with the Infokomm topic labels and their synonyms (include szuperheterodin vevő with synonyms heterodin, szuperhet). Base it on legacy/infokomm/vizsgafelkeszito/src/data and ~/AI Learning/Infokomm/Forrasok/Koma/koma-eloadasok.md (sources/raw is still empty). Include the superheterodyne exam tasks so search can be tested later.
6. Vitest tests: valid samples pass, and at least 8 deliberately broken fixtures fail with readable Hungarian or English error messages.

Work through all tasks without asking me for confirmation between them.

Definition of done: npm run validate:content passes on content/ and fails on every broken fixture, npm test is green.

Closing: tick S01 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S01:".
```

### S02 · Site skeleton
TL;DR: Scaffolds the Astro + Starlight site in Hungarian, wires in the schemas, and builds the card-grid course index with filters, plus the hooks that keep every later session honest.
```text
Session S02: Site skeleton. Read CLAUDE.md, docs/HANDOFF.md, docs/CONTENT_SCHEMA.md and REPORT.md Part 3 first. Load the frontend-design skill if available.

Tasks:
1. Scaffold Astro + Starlight with static output. Hungarian only: lang "hu", every Starlight UI string translated to Hungarian, Hungarian date formats.
2. Wire src/schema into src/content.config.ts with glob() and file() loaders. Add a custom loader for concepts.csv. Content keeps living in content/.
3. KaTeX via remark-math and rehype-katex. Check that ő, ű and math render together.
4. Course index page (Kurzusok): card grid, one card per course.yaml, small thumbnail, track, semester, credits, progress ring placeholder. Filters for track, semester and tag, plus a search box filtering on the client. Hungarian sorting with Intl.Collator('hu').
5. Visual identity: playful but clean, light and dark theme, fonts with full Hungarian coverage. Write the design tokens to src/styles/tokens.css and describe them in docs/ARCHITECTURE.md (create it: folders, data flow, where state lives, widget API placeholder).
6. Tooling: npm scripts build, dev, test, validate:content, e2e (Playwright smoke test that opens the index and one lesson).
7. .claude/settings.json: a Stop hook that runs validate:content and build, a deny rule for writes to sources/raw/**. Add .claude/rules/content.md (paths: content/**) with the schema and KaTeX conventions and the Hungarian text rules.

Work through all tasks without asking me for confirmation between them.

Definition of done: build is green, the sample course card and sample lesson render, Playwright smoke passes, the Stop hook fires.

Closing: tick S02 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S02:".
```

### S03 · Migrate the infokomm view
TL;DR: Moves everything from your existing infokomm HTML into the new data files so the new site does at least what the old view did.
```text
Session S03: Migrate the existing infokomm view. Read CLAUDE.md and docs/HANDOFF.md first.

Tasks:
1. Read legacy/infokomm/ and write a feature list of the old view to docs/legacy-infokomm.md (cards, filters, search, any interactive bits).
2. Convert its data into content/courses/<infokomm code>/ following CONTENT_SCHEMA.md: modules, lessons, concepts, items. Mark anything you had to guess with needs_review: true.
3. Reproduce every feature in the new site using data files only. Nothing from the old HTML may be hardcoded in components.
4. Playwright: screenshot the old and the new view for the same filters and check the item counts match.
5. Leave legacy/ untouched.

Work through all tasks without asking me for confirmation between them.

Definition of done: every feature in docs/legacy-infokomm.md is ticked as present, validate:content and build pass.

Closing: tick S03 in docs/ROADMAP.md, overwrite docs/HANDOFF.md (list the needs_review items), commit with a message starting "S03:".
```

### S04 · Ingestion toolchain
TL;DR: Builds the PDF, slide and scan conversion pipeline (Docling by default, Marker or MinerU for math, Tesseract for Hungarian scans) plus the skills and subagents that later content sessions use.
```text
Session S04: Ingestion toolchain. Read CLAUDE.md, docs/HANDOFF.md, sources/MANIFEST.csv and REPORT.md Part 2 first.

Tasks:
1. tools/ingest/ with its own Python venv and requirements. ingest.py <file> --engine docling|marker|mineru|tesseract writes to sources/converted/<course>/<slug>/: chunked Markdown (one file per lecture or section, under about 4k tokens, with front-matter course, source_file, pages, concepts), LaTeX math, page images, one thumb.webp, report.json (engine, time, pages, warnings). Docling is the default. Tesseract uses hun.traineddata. GPU is optional.
2. Per course, write sources/converted/<course>/INDEX.md with one line per chunk. Update the converted column in MANIFEST.csv.
3. Pick 5 representative files from MANIFEST.csv: slides, typed lecture notes, a handwritten scan, a past exam, a formula-heavy Elektromágneses terek chapter. Convert them. Run Docling and Marker (or MinerU) on the EMT chapter and record the comparison in docs/decisions/ADR-002-ingestion.md.
4. Create skills: .claude/skills/ingest-lecture/SKILL.md (converted chunk to a schema-valid Hungarian lesson draft with a review checklist) and .claude/skills/extract-exam/SKILL.md (exam PDF to items with origin metadata, worked solutions, needs_review: true, and a note on which problems can become parametrized templates).
5. Create subagents: .claude/agents/content-reviewer.md (checks math, Hungarian spelling and diacritics, Hungarian text rules, schema) and .claude/agents/question-extractor.md.
6. Circuit diagrams are never OCRed: keep the image and note in the chunk where a CircuitJS or DigitalJS version would help.

Work through all tasks without asking me for confirmation between them.

Definition of done: 5 files converted, INDEX.md files exist, ADR-002 has a recommendation, both skills and both agents exist and the skills were tried once on a sample.

Closing: tick S04 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S04:".
```

## Phase B: learning engine (S05 to S09)
### S05 · Progress store
TL;DR: All learner state in IndexedDB on the device, with export, import and reset. Nothing leaves the browser.
```text
Session S05: Progress store. Read CLAUDE.md, docs/HANDOFF.md and docs/ARCHITECTURE.md first.

Tasks:
1. src/lib/progress with Dexie. Tables: attempts (item id, seed, answer, correct, score, time, date), conceptState (mastery level, FSRS card fields), lessonState, streak, earnedBadges, settings. Versioned schema with migrations.
2. A small typed event bus (attemptRecorded, lessonCompleted, conceptLevelChanged, examFinished). Later sessions subscribe to it. Components never touch Dexie directly, only this module.
3. Export to a JSON file (with schema version and app version), import with validation and a merge or replace choice, reset everything with a typed confirmation.
4. "Adataim" page in Hungarian: export, import, reset, and the notice "A haladásod csak ebben a böngészőben tárolódik, sehová nem küldjük el." Show a short version of that notice in the footer.
5. Vitest with fake-indexeddb: migrations, export and import round trip, reset, corrupted import rejected.

Work through all tasks without asking me for confirmation between them.

Definition of done: tests green, a manual export and import in the browser restores identical state.

Closing: tick S05 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, update ARCHITECTURE.md, commit with a message starting "S05:".
```

### S06 · Quiz engine v1
TL;DR: Renders and grades the basic question types with immediate feedback and explanations, and adds a practice page per module.
```text
Session S06: Quiz engine v1. Read CLAUDE.md, docs/HANDOFF.md and docs/CONTENT_SCHEMA.md first.

Tasks:
1. Pure grading functions in src/lib/grading (no UI code) for: single choice, multi choice (partial credit), numeric with absolute or relative tolerance and units, short text (normalise case, spaces and accents only where the item allows it), ordering, matching.
2. Numeric input accepts the Hungarian decimal comma and the dot, plus SI prefixes (k, M, µ, m, n, p). Show numbers in Hungarian format.
3. Item components: keyboard accessible, drag and drop for ordering and matching with a keyboard fallback. After answering: correct or wrong, the explanation of the chosen distractor, hints on request, full solution on request.
4. Items are loaded at runtime from JSON generated at build time from content/items, never hardcoded.
5. "Gyakorlás" page per module: random order, filter by concept and Bloom level, records every attempt through src/lib/progress.
6. Vitest for every grading function including edge cases (comma decimals, unit prefixes, tolerance borders). Playwright: answer one item of each type.

Work through all tasks without asking me for confirmation between them.

Definition of done: every sample item renders and grades correctly, tests green.

Closing: tick S06 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S06:".
```

### S07 · Parametrized items and formula input
TL;DR: Turns past-exam problem types into endless fresh variants with seeded random parameters, and accepts formula answers checked symbolically.
```text
Session S07: Parametrized items and formula input. Read CLAUDE.md, docs/HANDOFF.md and REPORT.md Part 3 (MathLive, Compute Engine) first.

Tasks:
1. Seeded PRNG. params support lists and ranges with a step. Templated prompts ({{M}}) with numbers printed in Hungarian format. The seed is stored with each attempt so any attempt can be replayed.
2. Answer expressions evaluated with a safe evaluator (Compute Engine or mathjs, no eval). Support units in the answer.
3. Formula items: MathLive input, equivalence via Compute Engine isIdenticallyEqual, with a numeric spot check at random points as a fallback. Pin both library versions. Hungarian labels on the virtual keyboard where it shows text.
4. Validator extension: for every parametrized item, draw 20 seeds at validate time and check the answer is finite and the prompt renders.
5. Convert 3 sample items into parametrized templates and add 2 formula items.
6. Tests: same seed gives the same item, different seeds differ, equivalent formulas pass, wrong ones fail.

Work through all tasks without asking me for confirmation between them.

Definition of done: deterministic seeds proven in tests, validate:content draws pass.

Closing: tick S07 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S07:".
```

### S08 · Mastery and spaced repetition
TL;DR: Adds the Khan-style mastery ladder per concept and an FSRS daily review queue, the core that the whole game layer later reads from.
```text
Session S08: Mastery and spaced repetition. Read CLAUDE.md, docs/HANDOFF.md and REPORT.md Parts 5 and 6 first.

Tasks:
1. Write docs/GAMIFICATION.md (mechanics only, no badges yet). Mastery ladder per concept, Hungarian names: Nem kezdett, Próbálkozott, Ismerős (at least 70%), Jártas (100% on a mastery quiz), Mesteri (proven again later in a mixed session). Demotion when a later mixed review fails. Rewards follow demonstrated mastery, never time on page.
2. src/lib/mastery: pure functions computing level changes from attempts. Emits conceptLevelChanged.
3. src/lib/srs with ts-fsrs: one card per concept, reviews draw a fresh item (or new seed) from that concept's pool. Grade from correctness and hints used.
4. "Napi ismétlés" page: today's due concepts, a daily cap, interleaving across courses, a short summary at the end.
5. Streak logic by local date in Europe/Budapest, with one streak freeze earned per 7 days.
6. Tests: a simulated 30-day learner (mixed correct and wrong answers) checks levels, demotions, due dates and streaks.

Work through all tasks without asking me for confirmation between them.

Definition of done: simulation test green, Napi ismétlés works with the sample content.

Closing: tick S08 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S08:".
```

### S09 · Lesson player
TL;DR: Builds the teach-then-test lesson layout and the widget slot, then produces one complete, reviewed Infokommunikáció module as the reference for all later content.
```text
Session S09: Lesson player. Read CLAUDE.md, docs/HANDOFF.md, docs/GAMIFICATION.md and REPORT.md Part 6 first.

Tasks:
1. MDX lesson components in this order: Ráhangolódás (one predict question before any explanation), Magyarázat, Kidolgozott példa, Elhalványuló példa (steps blanked one by one, the learner fills them), Ellenőrzés (3 to 5 items with feedback), and an entry button to the mastery quiz.
2. Widget slot: src/widgets/registry.ts plus an MDX component <Widget id="..." />. Widgets load lazily as islands. Document the widget API in ARCHITECTURE.md. Add a placeholder widget to prove it.
3. Lesson completion: the Ellenőrzés part passed. Emit lessonCompleted. Show the concepts of the lesson with their mastery level.
4. Create .claude/skills/author-lesson/SKILL.md encoding this structure, the schema and the Hungarian text rules.
5. Content: run the ingest-lecture skill in a subagent on the first 3 or 4 Infokommunikáció lectures from sources/converted (convert them first with tools/ingest if needed). Build one full module: lessons, concepts, at least 25 items. Then run the content-reviewer subagent and fix what it reports.

Work through all tasks without asking me for confirmation between them.

Definition of done: one complete module is playable from first lesson to mastery quiz, validate:content and build pass, reviewer report is clean or its remaining items are listed in HANDOFF.md.

Closing: tick S09 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S09:".
```

### S09b · Tudástár and global search
TL;DR: Turns every labelled lesson, test and exam task into one filterable database and puts a simple keyword search on every page. No AI.
```text
Session S09b: Tudástár and global search. Read CLAUDE.md, docs/HANDOFF.md, docs/PRD.md section 5a and docs/CONTENT_SCHEMA.md first. This is a database plus keyword search, not an AI: no chatbot, no language model, no embeddings, no network.

Tasks:
1. Build step scripts/build-search-index.ts: from content/ generate one record per lesson, test, mock exam and past exam task (exam tasks separately, each with its own labels). Fields: id, title, the labels (felev, kurzus, tipus, tema 3 to 4, ev), a short text snippet, deep link (URL plus anchor to the exact task). Fail the build if a record is missing labels.
2. Record the design (enum labels, synonym LUT, inverted index, text fallback) and any library used for the fallback in docs/decisions/ADR-003-search.md. Load the index lazily.
3. Precompute at build time into one JSON: a synonym LUT (normalised spelling, lowercase without accents → label id, built from content/labels.csv and course nicknames like infokomm, terek, EMT, emta) and an inverted index (label id → sorted record ids or a bitset). Query = split words, look each up in the LUT (also after simple Hungarian suffix stripping), intersect the record sets of the hits and of the active filters. Words with no label hit fall back to a small text search over titles and snippets with prefix and small typo tolerance. No heavy search library unless the text fallback needs one.
4. Ranking: label hit > title > text. Query syntax kurzus:, tipus:, tema:, ev:, felev:.
5. UI in Hungarian: a big search bar in the header of every page, opened with / or Ctrl+K, instant results showing title, label chips and snippet. A Keresés page with label filter chips (félév, kurzus, típus, téma, év) and a table view of the whole database (sortable, filterable by label, paginated). Keyboard navigation, works on phone.
6. Tests: "heterodin", "szuperhet", "tukorfrekvencia" and "tükörfrekvencia" all return the superheterodyne exam tasks in the top 3. Accents, suffixes (keverőnél), a typo (szuperheterodn) and label synonyms are covered. Each label filter works. Index build is deterministic.

Work through all tasks without asking me for confirmation between them.

Definition of done: search works from every page and offline, the tests above pass, the table view lists every record, build passes.

Closing: tick S09b in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S09b:".
```

## Phase C: interactives, exams, map and content (S10 to S14)
### S10 · Widget pack A: electrical engineering
TL;DR: The playable EE toys: phasors, Fourier builder, aliasing, QAM constellation, field lines, plus wrappers for live CircuitJS circuits and DigitalJS logic.
```text
Session S10: Widget pack A (EE). Read CLAUDE.md, docs/HANDOFF.md, the widget API in docs/ARCHITECTURE.md and REPORT.md Parts 4 and 5 first. Run this in its own git worktree.

Tasks:
1. Widgets (Mafs or JSXGraph), each configurable from MDX props, Hungarian labels and units:
   - Fazor diagram (amplitude, phase, sum of phasors, time signal below)
   - Fourier-sor építő (drag harmonics, see the sum)
   - Mintavételezés és aliasing (sampling rate slider, spectrum view)
   - QAM konstelláció zajjal, plus a szemábra
   - Ponttöltések erővonalai és ekvipotenciális vonalai (drag charges)
2. CircuitJS: vendor it unmodified into public/circuitjs/. Wrapper widget loads a circuit from content/courses/<code>/circuits/*.txt, and through the same-origin JS API reads node voltages and currents so circuit items can be graded ("állítsd be R értékét úgy, hogy U_ki = 2 V legyen", "keresd meg a hibát").
3. DigitalJS wrapper: load a circuit JSON, and grade "build this" tasks by simulating the truth table.
4. Vendor one or two PhET HTML sims as an example with the required attribution.
5. "Widgetek" gallery page showing every widget with sample props. Each widget has a text fallback and works with the keyboard.
6. THIRD_PARTY_LICENSES.md listing every library and sim with its license and version.
7. Tests: widget props validation, circuit grading against a known circuit.

Work through all tasks without asking me for confirmation between them.

Definition of done: every widget runs in the gallery, one circuit item and one logic item grade correctly, build passes.

Closing: tick S10 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S10:".
```

### S11 · Widget pack B: software
TL;DR: The SW toys: in-browser Python and JavaScript with hidden-test grading, Parsons puzzles, predict-the-output, an algorithm step visualizer and a SQL sandbox.
```text
Session S11: Widget pack B (SW). Read CLAUDE.md, docs/HANDOFF.md, the widget API in docs/ARCHITECTURE.md and REPORT.md Parts 4 and 5 first. Run this in its own git worktree.

Tasks:
1. CodeMirror 6 editor component with Python, JavaScript, C and SQL highlighting.
2. Python runner: Pyodide in a module Web Worker, loaded on demand, with a timeout and a stop button. Code items are graded by hidden tests defined in the item. Show test results in Hungarian, keep the original traceback below.
3. JavaScript runner in a sandboxed iframe with the same grading contract.
4. Parsons problems (drag code lines into order, optional distractor lines) and "Mit ír ki?" (predict the output) items.
5. Algorithm visualizer harness with D3: step forward and back, and a "Mi történik a következő lépésben?" question at chosen steps. Ship bubble sort, quicksort, BFS and Dijkstra.
6. SQL sandbox with sql.js: load a sample database, grade by comparing result sets.
7. Add all of them to the Widgetek gallery and to THIRD_PARTY_LICENSES.md.

Work through all tasks without asking me for confirmation between them.

Definition of done: 3 graded coding tasks (Python, JavaScript, SQL) and one Parsons item pass and fail correctly, everything works offline after first load.

Closing: tick S11 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S11:".
```

### S12 · Exam simulator
TL;DR: The boss fight: timed mock exams built from blueprints that mirror real BME exam formats, with practice and exam modes, partial credit and a review that feeds weak concepts back into daily review.
```text
Session S12: Exam simulator. Read CLAUDE.md, docs/HANDOFF.md, docs/GAMIFICATION.md and REPORT.md Part 6 first.

Tasks:
1. Blueprint format in exams/*.yaml: duration, sections, points per task, which pools and Bloom levels to draw from, grade thresholds (1 to 5), pass rules. It must be able to express real formats such as "5 darab 20 pontos kérdés, 1 elméleti és 4 számolós típuspélda".
2. Two modes. Gyakorló mód: hints, instant feedback, retries, solutions. Vizsga mód: timer matching the real exam, no feedback until submit, partial credit per sub-question, no going back if the blueprint says so.
3. Every mock is drawn fresh from the pools with recorded seeds, so a finished attempt can be reviewed exactly.
4. Result screen: points, grade, per-concept breakdown, solutions. Failed concepts go into the Napi ismétlés queue. Emit examFinished.
5. Boss framing: each module and course has a "Vizsga-boss" card that unlocks when its concepts reach Ismerős. Keep it tasteful.
6. A printable version of a drawn mock exam (browser print to PDF) for practising on paper.
7. Build one Infokommunikáció mock exam blueprint from its real format and the items you have.
8. Tests: blueprint validation, scoring with partial credit, grade thresholds, timer expiry submits automatically.

Work through all tasks without asking me for confirmation between them.

Definition of done: a full Infokommunikáció mock exam is playable in both modes, tests green.

Closing: tick S12 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S12:".
```

### S13 · Curriculum map and skill tree
TL;DR: The home of the whole BSc: both tracks as a semester-by-semester skill tree with prerequisites, unlock states and progress rings, generated from YAML.
```text
Session S13: Curriculum map. Read CLAUDE.md, docs/HANDOFF.md, sources/MANIFEST.csv and REPORT.md Key Findings point 5 first.

Tasks:
1. Fill content/curriculum/ee.yaml (villamosmérnök) and sw.yaml (mérnökinformatikus) from the official BME VIK mintatanterv: semesters, course codes, Hungarian names, credits, prerequisites, shared courses. Course codes changed between curriculum versions (e.g. VITMAB03 and VITMAB05 for Infokommunikáció), so store the current code and keep older codes as aliases. If you cannot verify a course, mark it unverified and list it in HANDOFF.md.
2. "Tantervi térkép" page: semester columns, courses as nodes, prerequisite edges, layout with elkjs or a similar layered layout, zoom and pan, track switcher (Villamosmérnök, Mérnökinformatikus, Mindkettő).
3. Node states from the progress store: zárolt (soft lock, still openable, just marked), elérhető, folyamatban, kész, plus a progress ring. Courses without content yet show "Hamarosan".
4. Inside a course, a smaller module and concept map using the same component.
5. Validator: every course in the curriculum files either has content/courses/<code>/ or is explicitly marked as no content yet.

Work through all tasks without asking me for confirmation between them.

Definition of done: both tracks render from YAML only, Infokommunikáció shows real progress, build passes.

Closing: tick S13 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S13:".
```

### S14 · Course content (template, repeat per course)
TL;DR: Turns one course’s raw folder into reviewed Hungarian lessons, a question bank from past exams and at least one mock exam. Replace KURZUS with the course name and code. For big courses run it as two sessions: S14a lessons, S14b exams and items.
```text
Session S14: Content for KURZUS (course code KÓD). Read CLAUDE.md, docs/HANDOFF.md, sources/converted/KÓD/INDEX.md (if it exists) and the KÓD rows of sources/MANIFEST.csv first. Do not open the raw files yourself, use subagents.

Tasks:
1. Convert every unconverted KÓD file with tools/ingest, one subagent per few files, so the main context stays small. Update MANIFEST.csv.
2. From INDEX.md propose the module structure and the concepts.csv (concept ids, Hungarian names, prerequisites). Write course.yaml and pick a thumbnail.
3. Lessons: run the author-lesson skill in one subagent per module. Each lesson follows the lesson player structure and uses widgets from the Widgetek gallery where they help. Add CircuitJS or DigitalJS circuits where the chunks note it.
4. Exams: run the extract-exam skill in subagents over all past exams. Turn recurring problem types into parametrized templates. If you have web access, read the vik.wiki page of this course for the exam format and tips, otherwise ask me once at the end.
5. Write at least one exam blueprint that mirrors the real format.
6. Copyright: textbooks (rights textbook-private) are only a reference for writing my own explanations and exercises. Never copy their text, figures or problem wording into content/.
7. Label every lesson, test and exam task (felev, kurzus, tipus, 3 to 4 tema, ev). Add the course's topic labels and their synonyms to content/labels.csv first, then use only those.
8. Run the content-reviewer subagent on the whole course and fix its findings.

Work through all tasks without asking me for confirmation between them.

Definition of done: validate:content passes, the course has at least 80 items and at least 1 playable mock exam, every needs_review item is resolved or listed in HANDOFF.md, the course node on the Tantervi térkép is no longer "Hamarosan".

Closing: tick this course in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S14 KÓD:".
```

## Phase D: game layer, offline and trophies (S15 to S17)
### S15 · Gamification layer
TL;DR: XP, levels, streaks, badges, daily challenge and the trophy room, all driven by mastery events rather than clicks.
```text
Session S15: Gamification layer. Read CLAUDE.md, docs/HANDOFF.md, docs/GAMIFICATION.md and REPORT.md Parts 5 and 6 first. Load the frontend-design skill if available.

Tasks:
1. XP only from mastery events (concept level ups, finished lessons, passed mock exams, completed daily review). No XP for page views or time spent. Levels with Hungarian titles that fit university life, e.g. Gólya, Elsőéves, Félévzáró, Szigorlós, Diplomás. Extend GAMIFICATION.md.
2. Badges defined declaratively in content/badges.yaml (id, Hungarian name and description, condition, tier, hidden or visible). A small rule engine evaluates them on progress events. Examples: első Mesteri modul, 10 napos sorozat, minden évfolyam vizsgájából megoldott feladat, első hibátlan Vizsga-boss.
3. Badge art: original SVGs generated in code with a consistent style, no logos.
4. "Trófeaterem" page: card grid of earned and locked badges with small images, filters (course, tier, earned) and search.
5. "Haladás" dashboard: progress per course, a calendar heatmap of activity, streak with freezes, due reviews, a daily goal.
6. "Napi kihívás": one parametrized problem per day, seeded by the date so it is the same all day.
7. "Vizsgaidőszak-visszaszámláló": I enter an exam date for a course in Adataim, the site builds a 25-day mixed review plan before it.
8. Small unlock toasts and a little confetti, sound off by default, respect prefers-reduced-motion.
9. Tests for every badge rule and the XP calculation.

Work through all tasks without asking me for confirmation between them.

Definition of done: badge rules unit tested, Trófeaterem and Haladás render from real progress, build passes.

Closing: tick S15 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S15:".
```

### S16 · Offline
TL;DR: A PWA that works in airplane mode, including the Tudástár search built in S09b.
```text
Session S16: Offline. Read CLAUDE.md and docs/HANDOFF.md first.

Tasks:
1. Search was built in S09b. Make sure its index and worker are precached and that search works offline.
2. PWA with @vite-pwa/astro: precache the app shell and content, cache Pyodide, CircuitJS and PhET on first use. An "Új verzió érhető el" prompt when an update is ready.
3. Playwright test in offline mode: open a lesson, answer items, run daily review, finish a mock exam.
4. Lighthouse run. Write a performance budget into ARCHITECTURE.md and fix the worst offenders.

Work through all tasks without asking me for confirmation between them.

Definition of done: the offline test passes, including a search for "heterodin" in airplane mode.

Closing: tick S16 in docs/ROADMAP.md, overwrite docs/HANDOFF.md, commit with a message starting "S16:".
```

### S17 · Trophies and PDF certificates
TL;DR: The final step: a Hungarian PDF certificate generated in the browser for a finished lesson, module or course, with a self-check hash and QR code. No server and no stored name.
```text
Session S17: Certificates. Read CLAUDE.md, docs/HANDOFF.md, content/badges.yaml and REPORT.md Part 7 first.

Tasks:
1. Eligibility rules in badges.yaml for three certificate levels: lecke (Ellenőrzés passed), modul (all concepts at least Jártas), kurzus (all concepts at least Jártas and a mock exam at 60% or more).
2. Template: an A4 landscape design made in SVG and stored in public/cert/. Original design, no BME logo or official branding. Readable at a glance, a little playful.
3. Generation with pdf-lib and fontkit, fully offline. Embed a font with ő and ű (e.g. Noto Sans, Noto Serif). Content: the name typed at download time (never stored), the Hungarian title, date in Hungarian format, mastery stats, site content version.
4. Self-check: SHA-256 (Web Crypto) of name, item, date, score and content version printed on the certificate plus a QR code of that payload. A "Tanúsítvány ellenőrzése" page recomputes it. Print this line on every certificate: "Önellenőrző tanúsítvány, nem hivatalos egyetemi dokumentum."
5. A "Tanúsítvány letöltése" button on each eligible lesson, module, course and in the Trófeaterem. Optional PNG export for sharing.
6. Tests: a PDF is generated offline, extracted text contains the accented name and title correctly, the verify page accepts a real payload and rejects a modified one.
7. Final pass: run the full test suite and e2e, update README.md with how to run, add content and export progress.

Work through all tasks without asking me for confirmation between them.

Definition of done: certificates download offline at all three levels, verification works, every test is green.

Closing: tick S17 in docs/ROADMAP.md, overwrite docs/HANDOFF.md with the remaining content backlog, commit with a message starting "S17:".
```

