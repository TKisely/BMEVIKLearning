# Handoff (2026-12-25)

State: playable site for VITMAB05 (Infokomm) and VIHVAC03 (EMT), published at github.com/TKisely/BMEVIKLearning.
Setup and commands: `README.md`. Rules from owner feedback: `docs/PROJECT_KNOWLEDGE.md` (read it first).

Content: 2 courses, 19 units, 85 lessons, 1143 exercises, 3809 steps.

Done beyond the first build:
- Guided number steps everywhere (formula tiles, substitution, calculator), formula in words, alternative forms.
- Stars, "Januári lista", "Gyakran rontott", mock exam from stars, full guided exam tasks in the Játszótér.
- Retry and restart on every finish screen, shuffled options, folds for added data.
- All substituted values of exam tasks reviewed for traceability.

Open, owner decides:
- About 12 step prompts state an intermediate value that is part of the solution (ik-v26-c6 lbar, ik-e09-3 asz_d,
  ik-v26-b2 P, ik-v21-k05 fmax and fmin, image force components in the emt sarok tasks). Turn them into own steps?
- 457 option, mistake, hint and prompt texts still contain semicolons or dashes, against the language rule.

Open, technical:
- 4 steps whose substituted formula does not give the answer: ik-v26-c5 dmin, ik-tk03-13 hamming, ik-tk06-14 pe2,
  ik-v26-d7 c_N. They fall back to calculator input.
- `npm audit` lists 5 vulnerabilities in dependencies (3 moderate, 2 high, e.g. domutils). Not analysed or updated yet.
- Keyboard hint says 1 to 4 while there can be 7 tiles.
- One-symbol formulas offer few tiles.
- Content doubts: 8 EMT tételek marked "Nem követelmény", inferred variant data in emtb and emtc, u04 noise gain 20 dB.
- Rights of the past exam texts and images are not reviewed, although the repository is public.
- Not built: badges, certificates, offline mode, e2e tests. `docs/ROADMAP.md` boxes do not reflect the autopilot build.
