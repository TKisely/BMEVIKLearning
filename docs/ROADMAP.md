# Roadmap

One session = one item = one definition of done. Prompts: `docs/SESSION_PROMPTS.md`.
Tick the box at the end of the session, then overwrite `docs/HANDOFF.md` and commit.

## Phase A – foundations
- [x] S00 Inventory & specs
- [ ] S01 Content schema
- [ ] S02 Skeleton site
- [ ] S03 Migrate the existing infokomm view
- [ ] S04 Ingestion toolchain

## Phase B – learning engine
- [ ] S05 Progress store
- [ ] S06 Quiz engine v1
- [ ] S07 Parametrized items + formula input
- [ ] S08 Mastery + SRS
- [ ] S09 Lesson player
- [ ] S09b Tudástár + global search (database of every record, keyword search, filters, table view)

## Phase C – interactives, exams, map, content
- [ ] S10 Widget pack A (EE) – can run parallel to S11 in its own worktree
- [ ] S11 Widget pack B (SW) – can run parallel to S10 in its own worktree
- [ ] S12 Exam simulator
- [ ] S13 Curriculum map / skill tree

### S14 Content sessions (one per course, start right after S09, alternate with feature sessions)
Order: live exams first, then by amount of material in `sources/MANIFEST.csv`.
- [ ] S14 VITMAB05 Infokommunikáció (MANIFEST: 168 rows, incl. structured quiz data in legacy/)
- [ ] S14 VIHVAC03 Elektromágneses terek alapjai (MANIFEST: 76 rows)
- [ ] S14 further courses: order decided after the KOMA and Tarhely downloads are in `sources/raw/`

## Phase D – game layer, offline, trophies
- [ ] S15 Gamification layer
- [ ] S16 PWA/offline (search moved to S09b; S16 only checks it works offline)
- [ ] S17 Certificates (final)
