# ADR-001 – Stack

Status: accepted (S00, 2026-12-20). Context: `docs/PRD.md`, `docs/research/REPORT.md` Part 3.

**Astro + Starlight, static output.** The site is content first: thousands of lessons and items read from files.
Astro builds plain HTML with islands, so interactive widgets load only where a lesson uses them, and a static
host (or a local folder) is enough. Starlight gives navigation, theming, i18n strings and Pagefind out of the box,
so we only build what is specific to learning.

**Content collections.** Lessons (MDX), courses (YAML), concepts (CSV) and items (YAML/JSON) are loaded with
`glob()`/`file()` loaders plus a custom CSV loader and validated by Zod at build time. A broken item fails the
build instead of failing in front of the learner, and content never has to live inside components.

**KaTeX.** Engineering content is formula-heavy. KaTeX renders at build time via remark-math/rehype-katex,
is fast, works offline, and handles Hungarian text next to math.

**Dexie / IndexedDB.** Progress, attempts with seeds and FSRS review logs outgrow localStorage. IndexedDB stays in
the browser profile (no server, no accounts), and Dexie gives versioned schemas, migrations and easy JSON export/import.

**ts-fsrs.** Daily review needs a modern scheduler. ts-fsrs (MIT) implements FSRS, which beats SM-2 on retention per
review, and runs entirely client-side. One card per concept, a fresh item or seed per review.

**Pagefind.** A static full-text index built at build time, shipped with Starlight, searchable offline. Hungarian
accent-insensitive search is configured in S16.

**pdf-lib.** Certificates are generated in the browser, offline, from an SVG/PDF template with an embedded font
that covers ő and ű (via fontkit). MIT licensed, no server, the typed name is never stored.
