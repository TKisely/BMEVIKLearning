# ADR-002: Plain Astro + React islands, no Starlight

Date: 2026-12-20. Status: accepted.

Starlight is built for documentation sites. The product is a practice app (Khan-style mastery, step player,
exam simulator) with lessons as one part, so its sidebar, page layout and search would have to be fought.
Decision: plain Astro static output, own layout, React islands for everything interactive.
Search is our own label LUT index (`public/data/search.json`), not Pagefind, because the Tudástár needs
label facets (félév, kurzus, típus, téma, év) and synonym resolution. Pagefind can still be added later for
full-text fallback if the index grows past a few MB.
