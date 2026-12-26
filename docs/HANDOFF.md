# Handoff (2026-12-26)

State: playable site for VITMAB05 (Infokomm) and VIHVAC03 (EMT), published at github.com/TKisely/BMEVIKLearning.
Public site: https://tkisely.github.io/BMEVIKLearning/, built by `.github/workflows/pages.yml` on every push to `main`.
Setup and commands: `README.md`. Rules from owner feedback: `docs/PROJECT_KNOWLEDGE.md` (read it first).

Content: 2 courses, 19 units, 85 lessons, 1221 exercises, 4064 steps.

Done beyond the first build:
- Guided number steps everywhere (formula tiles, substitution, calculator), formula in words, alternative forms.
- Stars, "Januári lista", "Gyakran rontott", mock exam from stars, full guided exam tasks in the Játszótér.
- Retry and restart on every finish screen, shuffled options, folds for added data.
- Exam tasks with printed check boxes: rewrite, original in a fold, X boxes (K5). `practice` lists easier tasks (ik-v26-d6).
- Practice button on every exam task and question (P1 to P4), opens over the task. Superhet labels corrected.
  All 219 tasks and 996 questions read, lists in `practice.json`, 77 new short cards (`emt-gy-*`, `ik-gy-*`) for the gaps.
- All substituted values of exam tasks reviewed for traceability.
- Every exercise read against `docs/CONTENT_RULES.md` (about 3000 text, option and step fixes). Automatic checks:
  `validate:content`, `report:rules`, `tests/play.test.ts` (plays every step).

Open, owner decides:
- Some step prompts still state an intermediate value that is part of the solution (e.g. ik-e09-3 asz_d, ik-v26-b2 P,
  ik-v21-k05 fmax and fmin). Turn them into own steps?
- 457 option, mistake, hint and prompt texts still contain semicolons or dashes, against the language rule.

- Sources are not shown per task, only one footer line (owner decision 2026-12-26). `origin` stays in `content/` as an
  internal key and is not published in the site data. Later: rework tasks whose `origin` is not VikWiki into own tasks.

Open, technical:
- 4 steps whose substituted formula does not give the answer: ik-v26-c5 dmin, ik-tk03-13 hamming, ik-tk06-14 pe2,
  ik-v26-d7 c_N. They fall back to calculator input.
- `npm audit` lists 5 vulnerabilities in dependencies (3 moderate, 2 high, e.g. domutils). Not analysed or updated yet.
- Keyboard hint says 1 to 4 while there can be 7 tiles.
- Content doubts: 8 EMT tételek marked "Nem követelmény", inferred variant data in emtb and emtc, u04 noise gain 20 dB.
- Doubts from the full read: emt-tvg-nyitott-veg (10 kHz or 10 MHz), ik-tk09-17 `ts` (front and back porch maybe swapped),
  ik-ka-083 accepts 1000, GSM delay 160 ms in ik-tk10-15 but 116 ms in ik-q-kv12-301, rewritten 2021 statements
  (ik-v21-k06, k17, k22, k27, k29), duplicate cards kv10-003/008/010/012/013 and kv15-001/012/013/005/011.
- Rights of the past exam texts and images are not reviewed, although the repository is public.
- Not built: badges, certificates, offline mode, e2e tests. `docs/ROADMAP.md` boxes do not reflect the autopilot build.
