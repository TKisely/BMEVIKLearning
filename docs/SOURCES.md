# Sources (priority order)

1. **KOMA** – MEGA shared folder "Jegyzetek", ~6.9 GB, semester folders
   `semester1_2019_osz` … `semester14_2026_tavasz` + `Golyatrening-Idogazdalkodas.pdf`.
   (private link: docs/SOURCES.local.md)
   Access: public link, no login. Listing works in a browser (MEGA decrypts client-side);
   bulk download is best done with MEGAcmd (`mega-get <link>`) after approval.
2. **Tarhely (Raktár)** – Nextcloud public share, ~662 GB total, no login.
   (private link: docs/SOURCES.local.md)
   Top level: `1-BProf`, `2-BSc` (567 GB), `3-MSc`, `Gazdasági tárgyak`, `Szabválok`.
   `2-BSc/Villany/` = `1.`–`6. félév`, `Specializációk`, `Záróvizsga` (~190 GB).
   `2-BSc/Info/` = `1.`–`7. félév`, `MATEKING (2024)`, `Specializációk`, `Szakmai kötválok` (~377 GB).
   Listing over WebDAV (needs the `X-Requested-With` header):
   `curl -X PROPFIND -H "Depth: 1" -H "X-Requested-With: XMLHttpRequest" "https://raktar.link/public.php/dav/files/<share-id>/<path>/"`
   Never download whole semesters: pick per course, list first, record sizes in MANIFEST.csv.
3. **Local files** in `~/AI Learning` (EMT and Infokomm work, `Local Sources/BME/`). Originals stay in place, only copy.

Supplementary: **vik.wiki** course pages (public, readable; exam formats, tips, attached PDFs),
e.g. https://vik.wiki/Elektrom%C3%A1gneses_terek_alapjai (VIHVAC03, old code VIHVA201).

Rules: downloads are confirmed by the user per batch (file list + size). Materials are student-shared;
textbooks and lecture slides are reference only, never copied into published `content/`.
