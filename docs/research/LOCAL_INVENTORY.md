# Local worked-out material in ~/AI Learning (survey 2026-12-20)

Read-only survey. Nothing was moved or copied. Paths are relative to `~/AI Learning/`.

**Rule (user, 2026-12-20): from the local folders use ONLY already worked-out material.** Raw PDFs, scans,
videos, the Raktár and vik.wiki downloads, `Local Sources/`, and the unreviewed Gemini originals
(`GeminiAIPro/`, `GeminiNotebook/`, `mesterfajl.md`) are not used. Raw input comes from KOMA and Tarhely
(see `docs/SOURCES.md`). Originals stay where they are; S00 only copies what is needed.

## Worked-out material (input for content/, after review)

### Infokommunikáció (most advanced)
- `Infokomm/Vizsgafelkeszito/` – React quiz app. Data in `src/data/` is already structured and tested
  (8 700+ tests): 27 elővizsga tasks (`f01–f10`), 211 tankönyv tasks (`tankonyv/`), 2021 and 2024–26 exam
  tasks (`v2021/`, `v2426/`), 131 flashcards (`kartyak/`), 622 quiz questions with chains (`kviz/`),
  formula collection (`kepletek/`), exam-likelihood tags. **Best seed for S03 and the Infokomm item bank.**
- `Infokomm/Tanulokartyak/` – flashcards (`kartyak.csv`, `kartyak_adat.py`). The "old HTML/CSV view".
- `Infokomm/Forrasok/Koma/` – KOMA Infokomm lecture and practice notes (2021 tavasz), already transcribed to Markdown.
- `Infokomm/html/` – earlier HTML példatár build (data + build scripts).
- `Infokomm/Elovizsgak_ismetlodo/`, `Vizsgak_2021/`, `Vizsgak_2024_26/` – LaTeX worked exams with rule files.
- `Infokomm/Tankonyv/`, `Tankonyv_egyben/`, `Kidolgozott_feladatok/`, `Osszefoglalo/`, `PAM_QAM_PSK/`,
  `Felkeszito*/`, `Vizsga_segedlet/`, `Tetel_hallas_latas/` – worked notes and summaries.
- `Infokomm/01_…06_*.md` – formulas and recipes, old exam solutions, errata, cross references.

### Elektromágneses terek
- `Claude Opus/EMTA_Ellenorzott/` – 12 verified md files (56 szóbeli tétel 2022 ősz, ZH tasks by topic,
  master study guide). Status in `00_STATUSZ.md`. Originals in `GeminiNotebook/` (unreviewed).
- `EMT vik wiki kidolg/html/` – verified searchable HTML of 9 vik.wiki PDFs + phone versions + combined tételek.
- `EMT_Tankonyv/` – LaTeX practice textbook (`tex/`, PDF); status in `TERV.md`.
- `EMT_Osszefoglalo/` – 10-page summary, Maxwell sheet, `Tetel_inditok/` (27 pages).
- `EMT Előadások jegyzetei Claude/` – lecture 2–16 HTML notes, ábraatlasz, tanulótérkép, példatárak.
- `EMT_Osszefesules/` – vik.wiki segédanyag merge + ZH PDF check notes.

## Open points for S00
- Course codes: vik.wiki says Terek VIHVAC03 (old VIHVA201); REPORT.md says 2025 plan VIHVAC07 / VITMAB05.
- Worked material quotes textbooks in places (Zombory, Fodor, Marosi): rewrite, never copy, into content/.
- `Infokomm/Forrasok/Raktar_megosztas/` already holds the Tarhely Infokomm folder (176 files, no videos): no need to download it again.
- The new KOMA download may already contain the Infokomm originals that `Forrasok/Koma/` transcribes; Terek KOMA notes are not here yet.
