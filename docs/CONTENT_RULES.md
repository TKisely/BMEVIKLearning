# Content rules

Every exercise must satisfy all of these. **[auto]** rules stop `npm run check`, the rest need a reader. The automatic
part lives in three places:
- `src/lib/contentRules.ts`, run by `npm run validate:content` (list of hits: `npm run report:rules [rule]`).
- `scripts/build-data.ts`: builds the tiles and mixes in wrong symbols (V9).
- `tests/play.test.ts`: plays every step like the interface does. The right answer must be reachable with what is on the
  screen and accepted, a wrong one refused (V1, V8, V9, N5, broken markup).

The measured rules are heuristics: they catch the known patterns, not every violation. If a reader finds a hit false, put
the rule id into the step's `reviewed` list (e.g. `"reviewed": ["V10"]`).
 When a defect is reported: fix it, look for the same defect everywhere, and add or
sharpen a rule here, with an automatic check if it can be measured.

Principle: the learner sees only the statement, the earlier steps and the current question. With that they must be able
to **understand** the question, **really decide** the answer, and **learn why** a wrong answer is wrong.

## K. Statement
- **K1** Original exam wording only. Data or assumptions we add go into `:::lenyithato Cím` ... `:::`.
- **K2 [auto]** No editing notes (Eltérés, Pontosítás) and no answer format instructions.
- **K3 [auto]** A statement that points to a figure or table has it, or a fold that describes what the figure shows. All data
  needed for the solution is there.
- **K4** Nothing in the statement, title or a fold gives a later answer away.

- **K5 [auto]** If the exam prints check boxes, the statement starts with a readable rewrite (situation, then numbered
  questions without the options), the original text follows word for word in `:::lenyithato Eredeti vizsgakiírás`. The
  steps are `multi` with `"boxes": true` (X in a square), and neither the prompt nor a hint says how many are right.

## Q. Question
- **Q1** Understandable alone: every symbol and abbreviation is introduced before or in the question.
- **Q2** Steps follow the real sub-questions, in order. a) b) labels only for real sub-questions.
- **Q3** Never ask for something the statement or an earlier step already says.
- **Q4 [auto, partly]** The prompt, the hints and earlier explanations do not contain the answer.
- **Q5** The kind fits: computed result = `number`, choosing a method, concept or fact = `choice`, several true items =
  `multi`, short formula = `formula`, word or bits = `term`. `self` only for derivations, drawings and oral theory.
- **Q6 [auto]** No phone keyboard is needed and no typing instructions ("írd", "vesszővel", "pl. `...`"). The interface shows what to tap.
- **Q7** One question per step, and it says what is asked (quantity, unit, how many items to pick).

## V. Answer options
- **V1 [auto]** There is something to decide: at least one wrong option, at least three options unless only two outcomes exist.
- **V2** Wrong options are the same kind of thing as the right one and plausible: typical mistakes, neighbouring concepts,
  real formulas that answer another question. No filler, no nonsense.
- **V3** Exactly the marked options are right. No second option that is also defensible.
- **V4 [auto, partly]** The right one does not stand out: not much longer, not the only detailed, hedged or formatted one.
- **V5 [auto]** Options are shuffled, so no text refers to their position ("az első válasz", "a B válasz").
- **V6 [auto]** Every wrong `choice` option has a `why` that gives the reason, not only "nem ez". No machine phrases, no
  pointers the learner cannot see ("7. téma", "mint az A csoportban").
- **V7** If the exam lists the options, exactly those are offered.
- **V8 [auto]** Words to pick (`choices`) are written by hand, exactly one is right.
- **V10 [auto]** The right formula is not recognisable from its left side: at least one wrong option gives the same quantity.
  Labels inside an option ("..., ha háromszögjel") must not reveal that it is wrong.
- **V9 [auto]** Formula tiles contain wrong symbols too.

## N. Calculated steps
- **N1** `explain` has **Képlet:**, **Behelyettesítés:**, **Számolva:** (pattern in `PROJECT_KNOWLEDGE.md`).
- **N2** Every substituted value is traceable: statement, earlier step, known constant, or named in the prompt.
- **N3** Every symbol has a Hungarian name in `jelek`.
- **N4** Every equivalent correct way is accepted (other formula, other rounding within tolerance).
- **N5 [auto]** Formula, substitution and stored answer agree.
- **N6 [auto]** No number out of nowhere in an exam or ZH task: a number step has a formula. A count that follows from a
  formula is split: first calculate the quantity (k = 2.53), then a `choice` asks what it means (how many whole numbers were
  passed). Plain counts and readings from a table are marked `"reviewed": ["N6"]` after checking that the earlier steps lead there.
- **N7** The explanation uses exactly the values of the question. If the question says 79 m, it does not calculate with 80 m.

## E. Hints, feedback, explanation
- **E1 [auto]** Every step has an explanation. Every step of an exam, ZH or practice task has a hint.
- **E2 [auto, partly]** Hints lead step by step: where to start, then the relation. The result itself is never in a hint or in `start`.
- **E3 [auto, partly]** Explanation and feedback are correct and match the marked answer. A mistake message never belongs to
  the right answer, and the mistake can really be made with the options on the screen.
- **E4 [auto]** Prompts, options, hints and feedback do not talk about our sources ("a hallgató ezt jelölte", "a javító", "a
  gyűjtemény szerint", "kiegészítés"). Give the reason itself. Notes on sources go to `summary`.
- **E6** Explanations are complete, not notes. They appear after the answer, so nothing has to be kept short or secret. They say
  why this relation or option applies, how the result comes out step by step, what it means, and for options why the tempting
  wrong one fails. A calculated step has at least one such paragraph after **Számolva:**. Pattern: the tasks of the January list.
- **E7 [auto]** After "Mutasd a megoldást" the screen shows only the right answer (marked options, filled slots, calculator),
  never the learner's own wrong marks (`solved()` in `Player.tsx`).
- **E8 [auto]** A selection can be taken back and this is visible at once, on a phone too. `:hover` styles stand only inside
  `@media (hover: hover)` and never look like the selected state.
- **E9 [auto]** Every multi question view tells at a glance which task and which question the learner is at, and how each question
  went (`TaskBar`, marks from `src/lib/marks.ts`). The mock exam shows only what is answered, never what is right. A finished task
  is coloured by the share right on the first try, on a scale (`shareHue`): 100 % green, 70 % yellow, 40 % and below red. One miss
  never paints it red. A question: green first try, yellow with a hint or corrected, red when the solution was shown.
- **E5** One symbol means one thing within an exercise, with one sign. A rule of thumb in a hint must hold for that task.

## P. Practice behind exam tasks
Goal: understanding, not memorised answers. `src/lib/practice.ts` picks the practice at build time by text similarity.
- **P1 [auto]** Every exam or ZH task, and every question of it, has a practice button that is always visible (before and
  after answering, right or wrong), with at least three tasks and a lesson behind it. Only the running mock exam hides it.
- **P2 [auto]** The practice is never the same exam task again (`sameTask`, in reviewed lists the same sheet and number).
  A variant with other data (group A and B) is fine, but late in the list. Order: short ones, longer ones, another exam task.
- **P3** After adding exam or practice content read `npm run report:practice <id part>`. If the pick is poor, write more
  practice for that idea and list it in `content/courses/<code>/practice.json` (hand-checked lists, best first, they replace
  the automatic pick for a task (`all`) or a question (`steps`)).
- **P4** `tema` names what the task is about. A wrong label sends the topic practice astray.

## L. Language
- **L1** Natural Hungarian with BME terms. No dashes or semicolons in new or edited text.
- **L2** Full sentences: every verb has its subject and object (who does what to what). Not "a BSC méri és vezérli" but "a BSC
  vezérli az átadást". The object may be left out only if the sentence before names it. No telegram style ("X = Y: ...").
