# Handoff (2026-12-20, autopilot build)

State: locally playable site for VITMAB05 (Infokomm) and VIHVAC03 (EMT). Not committed yet (owner decides).

Run: `npm run build && npm run preview` (http://localhost:4321), or the "tudastar" preview config (port 4322).
`npm run dev` for live editing. `npm test` (13 tests: answer parsing, search incl. heterodin top 3).

Content (content/, built by scripts/build-data.ts):
- 2 courses, 19 units, 85 lessons, 1143 exercises (3785 steps), 192 formulas, 96 labels, 1420 search records.
- Infokomm exercises: scripts/convert-infokomm.ts from legacy/. Lessons + formulas: agent ikl.
- EMT: agents emta..emte (lessons, ZH tasks, 55 oral tételek as self-rated steps, kartya questions).

UI: home, course, unit (skill board with mastery), lesson (inline :::check players), player, practice
(skill / unit test / daily review / list), Tudástár (list + table + facets), mock exam, formulas, Adataim.
Fast input: number field with arithmetic, decimal comma, SI prefixes and units; choice keys 1-9; term chips;
formula tiles checked numerically; self rating 1/2/3; wrong answer stays editable (type fix + Enter);
"Csak a végeredményt adom meg" and Gyors mód jump to the final step.

Open:
- Agent doubts to review: EMT struck tételek (8 items marked "Nem követelmény"), inferred variant data
  (emtb, emtc), u04 noise gain 20 dB (ikl). See agent notes in this session transcript.
- Cross-course synonym overlaps (antenna, decibel) are allowed, warnings only.
- Infokomm exercises have mostly 1 tema label: refine in S14.
- Not done yet: badges, certificates, PWA/offline, e2e tests, ts-fsrs.
Next: owner QA pass (list in the chat), then commit as "S02-S09b autopilot: playable site".
