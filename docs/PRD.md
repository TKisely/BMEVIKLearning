# PRD – BME VIK BSc learning site

Status: draft from S00 (2026-12-20), waiting for the owner's approval. Basis: `docs/research/REPORT.md`.

## 1. Purpose
A static, Hungarian-language, gamified learning site that covers a full BSc at BME VIK for two tracks:
**villamosmérnök (EE)** and **mérnökinformatikus / szoftverfejlesztő (SW)**. It teaches first, then tests,
and prepares for real BME exams (zárthelyi, vizsga) with mock exams built from past papers.
The first user is the owner, who is studying for live exams in Infokommunikáció (VITMAB05) and
Elektromágneses terek alapjai (VIHVAC03).

## 2. Goals
1. Every course follows one structure: course → module → lesson → concept → item, defined in data files.
2. Learning is driven by retrieval practice, spacing and mastery (REPORT Part 6), not by reading.
3. Past BME exams become a question bank and timed mock exams ("Vizsga-boss") that mirror the real format.
4. Progress, streaks, badges and certificates work fully offline and never leave the browser.
5. Adding a course is a content job (data files + review), never a code change.
6. Infokommunikáció and Elektromágneses terek are usable for exam prep before the rest of the curriculum.

## 3. Non-goals
- No accounts, no login, no server, no backend database.
- No tracking, analytics, cookies or third-party runtime calls.
- No copyrighted textbook text, figures or problem wording in published content
  (textbooks are private reference only, see `sources/MANIFEST.csv` rights column).
- No official BME branding, logos or claims; certificates are self-check documents, not university documents.
- No English UI. No multi-language support.
- No AI grading at runtime (grading is deterministic in the browser).

## 4. Users and tracks
- Primary: the owner, a BME VIK villamosmérnök BSc student.
- Later: any BME VIK student on either track who opens the static site.
- Tracks are defined in `content/curriculum/ee.yaml` and `sw.yaml` (semesters, courses, prerequisites).
  Shared courses appear in both tracks once.

## 5. Screens (Hungarian names are the UI names)
| Screen | Purpose |
|---|---|
| Kezdőlap | today's daily review, streak, continue where you left off, daily challenge |
| Tantervi térkép | skill tree of both tracks by semester, prerequisites, progress rings, "Hamarosan" for empty courses |
| Kurzusoldal | course overview: modules, concept map, mock exams, progress |
| Lecke | Ráhangolódás → Magyarázat → Kidolgozott példa → Elhalványuló példa → Ellenőrzés → mastery quiz |
| Gyakorlás | practice per module, filters by concept and Bloom level |
| Vizsgaszimulátor | Gyakorló mód and Vizsga mód from exam blueprints, result screen, printable version |
| Napi ismétlés | FSRS queue of due concepts, interleaved across courses |
| Trófeaterem | earned and locked badges, certificate downloads |
| Haladás | per-course progress, activity heatmap, streak, daily goal |
| Keresés | the global search (section 5a): big bar on every page, full results page with filters |
| Adataim | export, import, reset, exam dates; privacy notice |

## 5a. Tudástár and global search – core feature, owner's request 2026-12-20
The heart of the site is a big, detailed **database of labelled content** (Tudástár) with a plain keyword search
on top. No AI, no chatbot. It is deliberately simple: precise labels do the work.

**Labels.** Every learning page, test and exam gets 5 to 6 labels:
- `felev` – semester (e.g. 4)
- `kurzus` – course (code + nickname, e.g. VITMAB05 / infokomm)
- `tipus` – type: lecke (learning page), vizsgafeladat (past exam task), ZH-feladat, kidolgozott példa,
  saját teszt (own test), próbavizsga, képletlap
- `tema` – 3 to 4 topic labels that say precisely what it is about (e.g. szuperheterodin vevő, tükörfrekvencia,
  keverés)
- plus `ev` (year/term) where it applies (exams, ZHs)

Topic labels come from one controlled list per course, `content/labels.csv` (label, course, synonyms), so the
same topic always has the same label and synonyms map to it: heterodin, szuperhet → szuperheterodin vevő.
One exception to page-level labels: a past vizsga or ZH is split into its tasks, and **each task gets its own
3 to 4 topic labels**, because one exam covers 6 to 8 topics and a search for "heterodin" should land on the
superheterodyne task, not on the whole exam.

**Labels are enums, search is a lookup.** Labels are not free text:
- `felev`, `tipus` and `ev` are small fixed enums. `kurzus` and `tema` are enums generated at build time from
  `content/courses/*/course.yaml` and `content/labels.csv` into a typed `const` map (string id ↔ small integer).
  An unknown label fails validation.
- A synonym LUT maps every normalised spelling (lowercase, no accents) to its label id:
  `heterodin`, `szuperhet`, `szuperheterodin` → `tema.szuperheterodin_vevo`; `infokomm`, `vitmab05` → `kurzus.VITMAB05`.
- An inverted index maps each label id to the sorted list (or bitset) of record ids. A query is: split into words,
  look each word up in the synonym LUT, intersect the record lists of the hits (filters are intersections too).
  Words that hit no label fall back to plain text search over titles and snippets.
- Everything is precomputed into one small JSON at build time, so search is O(1) lookups plus set intersection,
  instant even with tens of thousands of records.

**Search.** One big search bar on every page (`/` or Ctrl+K) searches all courses at once, so you never have to
pick the course, track or semester first. Typing "heterodin" lists the Infokomm superheterodyne exam tasks
first, with year and task number, one click from the solution.
- Matches labels first (and their synonyms), then titles, then the text.
- Accent-insensitive, tolerant of Hungarian suffixes and small typos.
- Label filters as chips (félév, kurzus, típus, téma, év) and as query syntax: `kurzus:infokomm tipus:vizsga ev:2024`.
- A table view of the whole database, sortable and filterable by label.

Out of scope: chatbot, LLM or embedding models, server-side search.

## 6. Language
All user-facing text is Hungarian, natural and BME-style (vizsga, zárthelyi, számolós feladat, típuspélda,
előadás, gyakorlat). Code, identifiers, file names, comments and commit messages are English.
Rules are in `CLAUDE.md`.

## 7. Content sources (priority)
KOMA (MEGA notes) > Tarhely (raktar.link) > local worked-out material in `~/AI Learning`
(see `docs/SOURCES.md`, `docs/research/LOCAL_INVENTORY.md`). From the local folders only already worked-out
material is used. vik.wiki is the reference for exam formats and tips.

## 8. Success criteria
- `npm run build`, `npm run validate:content` and `npm test` are green after every session.
- Infokommunikáció: at least 80 items, at least 1 playable mock exam in both modes, migrated legacy views at feature parity.
- Elektromágneses terek: same bar as Infokommunikáció.
- Both tracks render on the Tantervi térkép from YAML only.
- Search: "heterodin", "szuperhet" and "tukorfrekvencia" each return the Infokomm superheterodyne exam tasks
  in the top 3, from any page, offline, in under 100 ms after the index is loaded.
- The site works in airplane mode after the first visit.
- Export → reset → import restores identical progress.
- Certificates download offline at lesson, module and course level and pass self-verification.
