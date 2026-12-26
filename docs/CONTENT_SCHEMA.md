# Content schema (v1, 2026-12-20)

All content lives in `content/`. The Zod source of truth is `src/schema/content.ts`; `npm run validate:content`
checks everything. All user-facing text is Hungarian (rules in `CLAUDE.md`). Text fields are Markdown with
KaTeX math: `$...$` inline, `$$...$$` display. Bold `**x**`, lists `- `, tables in GitHub style.

```
content/
  labels.json                      # enums: felev, tipus (fixed), plus every course's tema labels + synonyms
  courses/<CODE>/
    course.json                    # course meta + units (Khan "unit") in order
    lessons/<unit>/<nn>-<slug>.md  # learning pages (Khan "article"), YAML front-matter
    exercises/<unit>.json          # array of Exercise (Khan "exercise"), grouped per unit
    formulas.json                  # optional képletlap per unit
```

## course.json
```json
{
  "code": "VITMAB05", "aliases": ["VITMAB03", "VITMA301"], "nick": ["infokomm", "infokommunikacio"],
  "name": "Infokommunikáció", "track": ["ee"], "semester": 4, "credits": 6, "department": "TMIT",
  "summary": "…", "exam": "írásbeli vizsga …",
  "units": [ { "id": "u01-jelek", "title": "Jelek, teljesítmény, decibel", "summary": "…" } ]
}
```

## labels.json (enums + LUT source)
```json
{
  "tipus": [ { "id": "lecke", "name": "Lecke" }, … ],
  "tema": [ { "id": "szuperheterodin", "course": "VITMAB05", "name": "Szuperheterodin vevő",
              "syn": ["heterodin", "szuperhet", "szuperheterodin vevo", "keveres", "tukorfrekvencia"] } ]
}
```
- `tipus` (fixed): `lecke`, `gyakorlo` (worked practice / textbook task), `vizsgafeladat`, `zh-feladat`,
  `kartya` (flashcard / quick question), `tetel` (szóbeli tétel), `kepletlap`.
- `tema` ids: lowercase ASCII, `[a-z0-9-]`, unique across all courses. Synonyms: lowercase, may contain accents
  (they are folded at build time). A synonym must not belong to two labels.

## Lesson front-matter (lessons/<unit>/<nn>-<slug>.md)
```yaml
id: infokomm-u05-szuperhet          # unique
title: A szuperheterodin vevő
unit: u05-analog
order: 3
tema: [szuperheterodin, keveres, tukorfrekvencia]   # 1–4 tema ids
minutes: 8
source: "Koma előadásjegyzet 2021, 6. előadás; Infokomm/01_Kidolgozas"
```
Body: Markdown. Boxes with container syntax (one level, no nesting):
```
:::elmelet Az elektrosztatika egyenletei
…
:::
```
Box kinds: `elmelet`, `pelda` (worked example), `figyelem`, `tipp`, `osszefoglalo`, and `lenyithato` (closed fold).
A lesson may end with up to 3 quick check questions (`:::check <exercise-id>`), referencing exercises by id.

## Exercise (exercises/<unit>.json is an array of these)
```json
{
  "id": "infokomm-e13-5",
  "title": "Szuperheterodin FM-vevő, KF = 10,7 MHz",
  "unit": "u05-analog",
  "tipus": "vizsgafeladat",
  "tema": ["szuperheterodin", "tukorfrekvencia"],
  "ev": "2013",
  "origin": "2013.12.16. elővizsga, 5. feladat",
  "statement": "…markdown…",
  "start": "…how to start (optional)…",
  "steps": [ Step, … ],
  "summary": "…traps, recap (optional)…",
  "practice": [ { "id": "exercise or lesson id", "note": "…" } ]   // optional: easier tasks first, shown closed under the statement
}
```

### Step
```json
{ "id": "lo", "prompt": "…", "hints": ["…", "…"], "answer": Answer,
  "mistakes": [ { "when": Answer, "msg": "…" } ], "explain": "…" }
```

### Answer kinds – designed for FAST input (answering must be as fast as on paper)
| kind | fields | UI |
|---|---|---|
| `choice` | `options: [{text, correct?, why?}]` (exactly one correct) | buttons, keys 1–4 |
| `multi` | `options: [{text, correct?, why?}]` (one or more correct), `boxes?: true` | toggle chips, Enter. `boxes`: squares marked with X, for exam tasks printed with check boxes |
| `number` | `value, unit, tol?` (relative, default 0.01), `alt?: number[]` | numeric field + unit shown, SI prefix accepted (`1,5k`, `3e-6`, `2 m`), comma or dot |
| `term` | `accept: string[]`, `choices?: string[]`, `cols?: number` | `choices`: 2 to 4 hand-written options, required for words. Digits only (code words, matrices, levels): own digit keypad, `cols` shows them in matrix rows |
| `formula` | `expr` (mathjs syntax), `vars: {name: [min,max]}`, `tex` (display form), `symTex?: {name: tex}` (how a symbol looks on its tile), `tiles?: string[]` | tile builder: tap symbol tiles in order; also accepts typed text; checked numerically at random points |
| `self` | `answer` (markdown) | "Mutasd" then "Tudtam / Részben / Nem tudtam" (self-graded, for derivations and szóbeli tételek) |

Rules:
- Prefer `choice`/`number`/`self`. Use `formula` only for short formulas (≤ 6 symbols); the tiles are generated
  from `expr` plus 2 distractor symbols from the same exercise.
- Long derivations are NEVER typed: split into `choice` steps (which formula / which step next) plus a `number`
  result, or use `self`.
- Wrong `choice` options must be real formulas or facts from the course that answer a different question;
  `why` says when they would be right. Never invent distorted formulas.
- Every number answer has its unit in `unit` (SI symbol, `''` if dimensionless). `value` is in that unit.
- `explain` shows formula → substitution → result.
