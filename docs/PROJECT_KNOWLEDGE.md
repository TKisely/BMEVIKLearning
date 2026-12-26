# Project knowledge

Decisions and rules that came from the owner's feedback and are not obvious from the code.
Read together with `CLAUDE.md` (invariants), `docs/HANDOFF.md` (state) and `docs/CONTENT_SCHEMA.md` (fields).

## How the owner works
- Priority: answering must be fun and faster than on paper, mostly on phone and tablet. Not more content.
- The owner does subjective QA and sends screenshots. **Every fix must become a general rule for all similar
  tasks**: find the same defect everywhere, not only on the screenshot.
- Content sources in order: KOMA, Tarhely, then already worked-out local notes. Downloads need an OK per batch.
- Tudástár is a labelled database with plain keyword search. No AI, no chatbot.

## Exam task rules
1. The statement is the original exam text. Do not add symbols, data or hints to it.
2. Data or assumptions we add go in a closed fold: `:::lenyithato Cím` ... `:::`.
3. Notes on how the text was edited go to `summary`, because they give results away. `validate:content` fails on it.
4. Steps follow the real sub-questions. No invented step may be labelled a) or b).
5. Never ask to compute a value the statement already gives (circular). A conceptual question stays `choice`.
6. A result computed from data must be a `number` step (formula, substitution, calculator). A `choice` step may only
   come before it, for a real method or case decision. Two results = two steps.
7. Every substituted value must be traceable: statement, earlier step, known constant, or named in the step prompt with
   its symbol and conversion ("$m=60\,\%=0{,}6$").
8. If several formulas are right, accept all and continue with the learner's own form.
9. Option order in the JSON does not matter, the player shuffles it ("Egyik sem" style options stay last).
10. Every `choice` and `multi` step needs real wrong options, and every word question (`term`) needs written `choices` of the
    same kind ("Melyik HLR?" offers HLRs). When the exam lists the options, use exactly those. `validate:content` checks it.
    No typing instructions ("vesszővel sorold fel") in statements or prompts.

## Guided number steps
`src/lib/guided.ts` turns this `explain` pattern into a game, so new content must follow it:

```
**Képlet:** $R_s=\dfrac{R_b}{\log_2M}$

**Behelyettesítés:** $R_b\mapsto96\ \mathrm{Mbit/s}$, $M\mapsto64$

**Számolva:** $R_s=16\ \mathrm{MBd}$
```

- Give every symbol a Hungarian name in the exercise's `jelek` map. It feeds the "Szavakkal" formula and extra tiles.
- `A=B=C` chains make every link an accepted form.
- `unitOf` converts SI prefixes, cm and quotients (kV/cm). It does **not** convert km, %, perc or óra: substitute the
  SI value and write the conversion in the prompt.
- Calculator trigonometry is in degrees.
- `withOps`: in formulas with up to 3 symbols the operators are slots too. `valRhs`: puts \cdot between substituted numbers.
- `\tg`, `\arctg` etc. come from `src/lib/katexmacros.ts`. Import it wherever KaTeX renders.
- Baseline of `npm run report:guides`: 145 of 1849 steps do not play. Most are deliberate (counting, table lookup, facts).
- Baseline of `npm run report:values`: 34 hits, all reviewed, false positives.

## Interface rules
- Number answers use the on-screen calculator, not the phone keyboard. Exception: the mock exam.
- Every finish screen has "Újrakezdés", and "Próbáld újra a hibásakat" when there was a mistake. In the player the first
  attempt counts for progress.
- One star store for everything (`star:<kind>:<id>`). "Gyakran rontott" fills itself from first tries.
- `/jatszoter/` holds prototypes with sample items in the component, the only exception to the content rule.

- Nothing needs the phone keyboard in practice mode: words are options, digits have a keypad, formulas are tiles.
- A formula question is built from tiles in every mode, also in the full guided tasks.
- Slot formulas must be fillable on a 360 px phone: they wrap at operators (inline KaTeX, `displayFracs`), then shrink to
  at least 60 %, and only then scroll. A tap must never reset the scroll position, so never let an element inside
  re-rendered `innerHTML` be the scroller. Checked 2026-12-26: all 755 slot formulas fit at 360 px, empty and filled.

## Technical traps
- `formulaEquivalent` tests at random points: every symbol needs its own test values, otherwise swapped symbols pass.
- `build-data.ts` rewrites `public/data`. If it fails midway the site has no data until the next good build.
- Astro 7 `astro preview` goes to the background when not run in a terminal. Use `scripts/serve.mjs`.
- With both cable and Wi-Fi on, only one of the computer's addresses may work from a phone.
- After a rebuild a browser may show a stale page: add `?v=N` when verifying.
