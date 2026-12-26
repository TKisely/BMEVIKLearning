# BME VIK BSc learning site

Static, Hungarian-language, gamified learning site for the BME VIK BSc (villamosmérnök + mérnökinformatikus tracks).
Teach first, then test: lessons, question bank, mock exams from past BME exams, spaced review, badges, PDF certificates.
No accounts, no server: all progress stays in the browser (IndexedDB) with export, import and reset.

## Language rules
- All user-facing text is Hungarian: UI, lessons, questions, hints, explanations, badges, certificates, error messages.
- Write natural Hungarian, not translated English. No Anglicisms or calques. Use the terms BME students use
  (vizsga, zárthelyi, számolós feladat, típuspélda, előadás, gyakorlat).
- In Hungarian text: no em dashes or en dashes, avoid hyphens where a rephrase works, no semicolons.
  Use commas and rephrasing instead.
- Code, identifiers, file names, comments and commit messages are English.
- Sorting and search must respect Hungarian letters: `Intl.Collator('hu')`, ő/ű support in every font.

## Invariants
- `sources/raw/` is read-only. Never edit, rename or delete anything in it.
- `content/` is the only source of truth. Never hardcode lesson text or questions in components.
- `legacy/` is a frozen snapshot of the old Infokomm views. Read it, never edit it.
- Every root-relative link, fetch or image goes through `url()` in `src/lib/base.ts`: GitHub Pages serves the site under
  `/BMEVIKLearning/`. Paths stored in progress stay unprefixed. Checked by `npm run check:links`.
- No runtime network calls, no accounts, no analytics, no cookies.
- All learner state goes through `src/lib/progress` only (from S05 on).
- Textbooks (`rights: textbook-private` in MANIFEST) are reference only: never copy their text, figures or problem wording into `content/`.
- From `~/AI Learning` use only already worked-out material (list: `docs/research/LOCAL_INVENTORY.md`).
  Raw input comes from KOMA and Tarhely (`docs/SOURCES.md`, private links only in the untracked `docs/SOURCES.local.md`). Never move or change files outside this repo.
- Downloads from KOMA, Tarhely or vik.wiki need the owner's OK per batch (file list + size).
- Never read large source files in full. Use indexes, page ranges and subagents.

## Session workflow
- One session = one roadmap item. Start: read this file, `docs/HANDOFF.md`, `docs/PROJECT_KNOWLEDGE.md`, `docs/ROADMAP.md`.
- End: tick the item in `docs/ROADMAP.md`, overwrite `docs/HANDOFF.md` (max 40 lines), commit with a message
  starting with the session id (e.g. "S03: ...").
- One commit = one logical unit (one fix, one feature, one content pass) with its own rule and test. Never mix separate fixes in
  one commit, even if they were made together: split them before pushing, and `npm run check` passes at every commit.

## Commands
`npm ci` once, then `npm start` (build + serve on 4322), `npm run dev` (4321), `npm run check` before every push.
All commands and setup on a new computer: `README.md`. Not built yet: e2e tests.

## Where things are (read on demand, do not import)
- **Rules every exercise must satisfy, with automatic checks: `docs/CONTENT_RULES.md` (read before writing or editing content)**
- Rules from owner feedback, content patterns, traps: `docs/PROJECT_KNOWLEDGE.md` (read before editing exercises or the player)
- Product: `docs/PRD.md`
- Plan and status: `docs/ROADMAP.md`, `docs/HANDOFF.md`, `docs/SESSION_PROMPTS.md`
- Research basis: `docs/research/REPORT.md`
- Decisions: `docs/decisions/ADR-*.md`
- Sources: `docs/SOURCES.md`, `docs/research/LOCAL_INVENTORY.md`, `sources/MANIFEST.csv`
- Content fields: `docs/CONTENT_SCHEMA.md`
- Later: `docs/ARCHITECTURE.md` (S02), `docs/GAMIFICATION.md` (S08)

## Course codes
Store the current code, keep older ones as aliases. Verified on vik.wiki 2026-12-20:
- Infokommunikáció: VITMAB05 (old VITMAB03, VITMA301), villany, 4. félév, 6 kredit, TMIT.
- Elektromágneses terek alapjai: VIHVAC03 (old VIHVA201), villany, HVT. REPORT mentions VIHVAC07 in the 2025 plan: unverified.
