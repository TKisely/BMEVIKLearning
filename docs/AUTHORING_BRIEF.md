# Authoring brief for content conversion (read fully before writing)

You convert already worked-out, checked study material into the site's content files. Read first:
`CLAUDE.md` (language rules!), `docs/CONTENT_SCHEMA.md` (formats), the target `course.json` (unit ids).

## Golden rules
1. **Hungarian, natural, BME style.** No em/en dashes, no semicolons in Hungarian text, avoid hyphens where a
   rephrase works. Keep the source's correct terminology and notation.
2. **Faithful.** Never invent physics or numbers. Take results from the source (`\res{…}`, `Eredmény` boxes,
   `explain` fields). If the source flags an error (`figyelem` box), use the corrected value and keep the note.
   If something is unclear, skip that step rather than guess.
3. **Fast answering is the whole point.** A learner who knows the answer must be able to give it in seconds:
   - numeric results → `number` (value in the given `unit`, relative `tol` 0.01, or 0.02 for read-off values);
   - "which formula / which law / which next step" → `choice` with 3–4 options, wrong options are REAL formulas
     or facts from the same course that answer a different question, each with `why`;
   - short formulas (≤ 6 symbols) → `formula` with mathjs `expr`, ASCII variable names (`f_be`, `eps`, `mu0`,
     `pi`), `vars` ranges with positive values, `tex` display form;
   - derivations, proofs, explanations, oral exam theory → `self` (show answer, learner self-grades);
   - never ask for long typed text or long formulas.
4. **Steps.** Each exercise has 2–6 steps that follow the source's solution steps (`\lepes`): typically
   "which formula" (choice) then "the value" (number). Every step has 1–3 `hints` (first: where to start,
   second: the formula, third: the substitution), and an `explain` (formula → substitution → result).
   Add `mistakes` for typical wrong numbers when the source mentions them.
5. **Labels.** Every lesson and exercise gets 1–4 `tema` ids (exercises: 2–4). Define your tema labels in your
   own labels file (see below). ids: lowercase ASCII `[a-z0-9-]`, prefix `emt-` for EMT and `ik-` for Infokomm.
   Synonyms: everything a student might type (lowercase; accents allowed), incl. abbreviations and old names.
   Reuse a label if it already exists in another `_labels/*.json` file of the same course (read them first).
6. **Math.** `$…$` inline, `$$…$$` display, KaTeX-compatible LaTeX only. Replace custom macros:
   `\vect{E}` → `\mathbf{E}`, `\rot` → `\operatorname{rot}`, `\grad`, `\div` → `\operatorname{div}`,
   `\un{V}` → `\,\mathrm{V}`, `\res{x}` → just `x`, colour macros `\ca{x}` etc. → `x`, `\dd` → `\,\mathrm{d}`,
   `\ld` → `\operatorname{ld}`, `\tg` → `\operatorname{tg}`, `\sh`/`\ch`/`\thh` → `\operatorname{sh}` etc.
   Decimal comma in Hungarian text: `{,}` inside math (`97{,}6`).
7. **Figures.** No images. If a figure is essential, describe the geometry in one sentence in the statement.
8. **Write JSON with a Python script** (`json.dump(..., ensure_ascii=False, indent=1)`) so backslashes are escaped
   correctly. After writing, run `python3 -c "import json;json.load(open('<file>'))"` on every file.

## Output files (only these; do not touch anything else)
- Lessons: `content/courses/<CODE>/lessons/<unit>/<nn>-<slug>.md` (front-matter per CONTENT_SCHEMA).
  A lesson is a short, focused learning page (5–10 minutes): intuition first, then the law/formula in an
  `:::elmelet` box, one `:::pelda` worked example, `:::figyelem` for traps. 3–6 lessons per unit.
- Exercises: `content/courses/<CODE>/exercises/<unit>.<your-agent-tag>.json` (array).
- Labels: `content/courses/<CODE>/_labels/<your-agent-tag>.json` = array of
  `{ "id", "course", "name", "unit", "syn": [] }`.
- Formulas (only if asked): `content/courses/<CODE>/formulas.<your-agent-tag>.json` =
  `[{ "unit", "title", "tex", "use", "symbols": [["\\varepsilon_0", "vákuum permittivitása [As/(Vm)]"]] }]`.

`id` rules: lessons `<course-nick>-<unit>-<slug>`, exercises `<course-nick>-<short-source-id>`, all unique,
lowercase ASCII and `-`. Course nick: `emt` or `ik`.

`tipus` values: `gyakorlo` (textbook / practice task), `vizsgafeladat`, `zh-feladat`, `kartya`, `tetel`.
`ev`: year string when the task is from a dated ZH or exam, else omit. `origin`: human-readable source
("2021 ősz pótZH B, 2. feladat", "EMT gyakorlati tankönyv 4.3").

## Final report (your last message, max 15 lines)
Files written, counts (lessons, exercises, steps, labels), anything skipped and why, open doubts.
