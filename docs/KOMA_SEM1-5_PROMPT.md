# Session prompt: KOMA backup, semesters 1–5 → general source library

Paste everything below the line into a new session whose working folder is `/Volumes/EXTMAC/KOMA BACKUP`.
The session does not touch the learning site repo. The site session builds its content from the library later.

---

You are turning the KOMA backup (student-shared BME VIK villamosmérnök BSc notes) into a clean,
**general-purpose source library**: organized originals plus processed, searchable text, usable for any
later purpose (learning site, flashcards, summaries, exam prep). Scope: **semesters 1–5 only**.
Do not build anything app-specific, do not write lessons or quizzes, do not verify or rework solutions.
Lose nothing that could be useful later.

## Facts already checked (2026-12-21)
- `Jegyzetek/` holds semesters 1–14 (6.9 GB). `Jegyzetek (1)/` holds semesters 1–5 and is a
  **byte-identical duplicate** of the same folders in `Jegyzetek/` (`diff -rq`: 0 differences).
  Keep `Jegyzetek (1)/` untouched as the pristine snapshot. Work in `Jegyzetek/`. Never delete either.
- Semesters 1–5: 904 files, 4.3 GB. 44 `.mp4` videos (most in `semester2__2020_tavasz/Fizika_2/Sarkadi_fiz2`).
  Also pdf (most), MATLAB/Simulink (`.m .slx .mat .prj .sid`, project `xml` metadata), `.xopp` (Xournal++,
  gzip XML), pptx/ppt/docx/xls, zip, images.
- Tools: `pdftotext`, `pdfinfo`, `tesseract` (use `-l hun+eng`), `python3`, `unzip`. No `ocrmypdf`, no `qpdf`.
- Semesters 6–14 are out of scope.

## Step 1: remove only what is truly unwanted (reversible)
Unwanted = video and audio files, OS junk (`.DS_Store`, `__MACOSX`, `Thumbs.db`), empty files, exact
duplicates (same hash; keep the copy in the most specific folder). Everything else stays, including MATLAB
and Simulink files, zips and images: they may be useful in other scenarios even if you do not process them.
**Move** unwanted files to `_kiszurt/` with the same relative path, log each in `_kiszurt/MOVED.csv`
(from, size, reason), and keep a plain list of the video titles in `_kiszurt/VIDEOK.md` (they show what the
lectures covered). Do not wait for me: continue. Ask at the very end whether to empty `_kiszurt/`.

## Step 2: organize originals by course
- Identify each course: Hungarian name, current Neptun code, older codes, semester, year of the material.
  Verify codes on vik.wiki (reading public pages only). Mark unverified ones.
- Move files into `Kurzusok/<CODE>_<ShortName>/` with subfolders `eloadas/ gyakorlat/ zh/ vizsga/
  jegyzet/ labor/ egyeb/`. Unpack zips next to the zip (keep the zip). Semester admin files go to
  `Kurzusok/_admin/`. Log every move in `Kurzusok/MOVED.csv` so it can be undone. Never change file contents.

## Step 3: process into reusable text, course by course
Output goes to `Feldolgozott/<CODE>_<ShortName>/`, never inside `Kurzusok/` (originals stay clean):
1. `szoveg/<same relative path>.md` for every readable document: full text from `pdftotext -layout`, with
   `<!-- oldal N -->` page markers. Scanned or handwritten pages: OCR with tesseract and mark them
   `<!-- OCR -->`. Formulas: best effort LaTeX where the text layer is clear, otherwise leave as is and mark
   `<!-- képlet: ellenőrizni -->`. Slides (pptx) and docx: text per slide or section. `.xopp`: render to PDF if
   possible, else list as not processed. MATLAB `.m`: copy as text. Do not summarize in this step.
2. `KURZUS.md`: code, old codes, name, semester, credits, department, requirements and exam format (from the
   material and vik.wiki), list of topics in lecture order.
3. `FORRASOK.csv`: one row per original file: path, kind (előadás, gyakorlat, ZH, vizsga, jegyzet, labor,
   egyéb), year, pages, text quality (szöveges, OCR, nem feldolgozott), has solutions (igen/részben/nem),
   rights (`tankonyv-dia` for official slides and textbooks, `hallgatoi` for student notes and solutions),
   link to its `szoveg/` file.
4. `FELADATOK.md` (and the same as `feladatok.jsonl`): every ZH, vizsga and gyakorlat problem found, one entry
   each: id, source file and page, year and exam (e.g. 2021.05.12 ZH2, 3. feladat), topic, the problem text
   as it appears, the given solution or final answer if the material has one (quoted, with page), or
   "nincs megoldás". Do not solve or check problems yourself.
5. `KEPLETEK.md`: the formulas the course's material uses, grouped by topic, each with the source page.
6. `TEMAK.md`: topic map: topic, short neutral description in your own words, where it is covered (files and
   pages), how often it appears in ZH/vizsga problems.
Finish one course completely before the next. Start with the courses that have the most ZH/vizsga material.

## At the end
- `Feldolgozott/README.md`: what the library is, folder layout, file formats, and a table of all courses with
  counts (documents, pages, OCR pages, problems with and without solutions) and open issues.
- `Feldolgozott/HANDOFF.md` (max 40 lines): what is done, what is left, doubtful course codes, what was moved
  to `_kiszurt/` (totals). Then ask me whether to empty `_kiszurt/`.

## Rules
- Work only inside `/Volumes/EXTMAC/KOMA BACKUP`. Moving files there is fine, permanent deletion only after
  my explicit OK in chat. Never edit original file contents.
- No downloads, no accounts, no network besides reading vik.wiki pages.
- Hungarian text in the outputs: natural Hungarian, BME terms. Folder and file names without accents
  except where they come from the originals.
- Use subagents for large courses, one course per subagent, and never read big files in full at once.
