import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema08.tex (Hang, hallás, kép, látás), 1–18. feladat

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 'tk08_01',
    exam: 'TK 8.1',
    topic: 'tk08',
    title: 'Hangsugárzó: 1 W-tal 93 dB',
    statement: `Egy hangsugárzóra 1 W teljesítményű 1 kHz frekvenciájú jelet vezetve tőle egy méter távolságban a hangnyomásszint 93 dB.

- a) Mekkora teljesítményre lenne szükség ahhoz 1 kHz frekvenciájú jel esetén, hogy elérje az emberi fájdalomküszöböt a hangsugárzó által keltett hangnyomásszint? (Ehhez tegyük fel, hogy a hangsugárzó képes maradéktalanul lesugározni a jelet.)
- b) Ha a mérőmikrofon pozíciójában helyezkednénk el, hány phon hangosságúnak érzékelnénk a hangot az a) esetben?
- c) Mivel magyarázható, hogy a jel frekvenciáját 100 Hz-re csökkentve (azonos teljesítmény mellett) a hangszórótól 1 méter távolságban 109 dB hangnyomásszint mérhető?`,
    source: 'Tankönyv 8. fejezet, 1. feladat · 2020.05.26. elővizsga / 2022.05.24. vizsga 3. feladat',
    start: `Azonos frekvencián és azonos helyen a hangnyomásszint a betáplált teljesítménnyel **teljesítményarányként** nő, tehát $10\\lg$ szerint. Először döntsd el, mekkora a fájdalomküszöb (itt 120 dB), és hány dB-lel kell feljebb menni a 93 dB-ről. Ezt a dB-különbséget alakítsd teljesítményaránnyá.

- b) A phon definíciójára épül: 1 kHz-en mit tudunk a phon és a dB kapcsolatáról?
- c) Gondold végig, hogy a dB fizikai mennyiség, és a hangszóró átvitele nem frekvenciafüggetlen.`,
    steps: [
      {
        id: 'delta',
        prompt: 'a) Hány dB-lel kell nőnie a hangnyomásszintnek, hogy a 93 dB-ről elérjük a 120 dB-es fájdalomküszöböt?',
        hints: ['A fájdalomküszöb kb. 120 dB (egyes források 123 dB-t írnak; itt 120 dB-lel számolj).', 'Egyszerű különbség: $120-93$.'],
        expected: { kind: 'number', value: 27, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: 'dB' }, msg: 'Ez 123 dB-es küszöbbel jönne ki. A feladatban 120 dB-lel számolunk: $120-93$.' },
        ],
        explain: `**Képlet:** $\\Delta L=L_\\mathrm{fájd}-L_1$

**Behelyettesítés:** $L_\\mathrm{fájd}\\mapsto120\\ \\mathrm{dB}$, $L_1\\mapsto93\\ \\mathrm{dB}$

**Számolva:** $\\Delta L=27\\ \\mathrm{dB}$

Ennyivel kell „hangosabbra” venni a hangszórót ugyanazon a helyen.`,
      },
      {
        id: 'torveny',
        prompt: 'a) Milyen összefüggés van a betáplált teljesítmény és a hangnyomásszint változása között (azonos frekvencián, azonos helyen)?',
        hints: ['A betáplált villamos teljesítmény a lesugárzott hangintenzitással arányos.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\Delta L=10\\lg(P_2/P_1)$', correct: true },
            { text: '$\\Delta L=20\\lg(P_2/P_1)$', why: 'A $20\\lg$ a nyomásarányra (amplitúdó jellegű mennyiségre) való. A teljesítmény a nyomás négyzetével arányos, ezért teljesítményarányra $10\\lg$ kell.' },
            { text: '$\\Delta L=P_2/P_1$', why: 'A dB logaritmikus mérték: a teljesítményarányt nem lehet közvetlenül dB-ként venni.' },
            { text: '$\\Delta L=10^{P_2/P_1}$', why: 'Ez a fordítottja: a dB-ből számolunk vissza hatvánnyal, nem a teljesítményarányból.' },
          ],
        },
        explain: 'Az intenzitás arányos a lesugárzott teljesítménnyel, és $L=10\\lg(I/I_0)$. Ezért a szintváltozás $10\\lg(P_2/P_1)$.',
      },
      {
        id: 'P',
        prompt: 'a) Mekkora teljesítmény kell a fájdalomküszöbhöz (120 dB)?',
        hints: ['$10\\lg(P/1\\ \\mathrm{W})=27$', '$P=10^{27/10}\\ \\mathrm{W}=10^{2{,}7}\\ \\mathrm{W}$'],
        expected: { kind: 'number', value: 501, unit: 'W', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 22.39, unit: 'W' }, msg: 'Ez $10^{27/20}$: nyomásarányként ($20\\lg$) számoltál. A teljesítményre $10\\lg$ vonatkozik, tehát $10^{27/10}$.' },
          { when: { kind: 'number', value: 27, unit: 'W' }, msg: 'A 27 dB nem 27-szeres teljesítmény! A dB-ből hatvánnyal kell visszaszámolni: $10^{2{,}7}$.' },
          { when: { kind: 'number', value: 1000, unit: 'W' }, msg: 'Ez 123 dB-es fájdalomküszöbbel jönne ki ($10^3$). A feladatban 120 dB-lel számolunk (a vizsgán a 123 dB-es feltevést is elfogadták, ha le volt írva).' },
        ],
        explain: `**Képlet:** $P=P_1\\cdot10^{\\Delta L/10}$

**Behelyettesítés:** $P_1\\mapsto1\\ \\mathrm{W}$, $\\Delta L\\mapsto27\\ \\mathrm{dB}$

**Számolva:** $P=10^{2{,}7}\\ \\mathrm{W}\\approx501\\ \\mathrm{W}\\approx500\\ \\mathrm{W}$

Kb. 500 W kellene: a +27 dB ötszázszoros teljesítményt jelent.`,
      },
      {
        id: 'phon',
        prompt: 'b) Hány phon hangosságú ez az 1 kHz-es, 120 dB-es hang?',
        hints: ['Gondolj a phon definíciójára: hány dB-es 1 kHz-es hanggal egyforma hangos?'],
        expected: { kind: 'number', value: 120, unit: 'phon', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 93, unit: 'phon' }, msg: 'A 93 phon a **kiinduló** (1 W-os) helyzetre igaz. A kérdés az a) esetre vonatkozik, a fájdalomküszöbre.' },
        ],
        explain: '**Definíció:** egy hang annyi phon, ahány dB-es az azonos hangosnak érzett 1 kHz-es szinusz. 1 kHz-en tehát phon = dB, így $L_N=120\\ \\mathrm{phon}$.',
      },
      {
        id: 'c',
        prompt: 'c) Miért mérhető 100 Hz-en azonos teljesítménnyel 109 dB (16 dB-lel több)?',
        hints: ['A dB fizikai mennyiség, nem érzet. Mi változik a frekvenciával a láncban (hangszóró, mikrofon)?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A hangszóró (és a mikrofon) átvitele frekvenciafüggő', correct: true },
            { text: 'A fül 100 Hz-en érzékenyebb, ezért nagyobb a szint', why: 'A dB-ben mért hangnyomásszint fizikai mennyiség, nem függ a fültől. Ráadásul 100 Hz-en a fül **érzéketlenebb**, ott a 109 dB kevesebb phon.' },
            { text: 'Mély frekvencián a hang lassabban csillapodik a levegőben', why: '1 m-en a levegő elnyelése elhanyagolható; a 16 dB-es különbség a hangszóró (és a mikrofon) frekvenciafüggő átviteléből jön.' },
            { text: 'Mert 100 Hz-en a phon és a dB megegyezik', why: 'Phon = dB csak 1 kHz-en igaz. Ez ráadásul nem a mért dB-értéket magyarázza.' },
          ],
        },
        explain: 'Azonos villamos teljesítményből a hangszóró más-más hangnyomást kelt a különböző frekvenciákon (itt 100 Hz-en 16 dB-lel hatékonyabb). Hangosságban viszont a 109 dB 100 Hz-en kevesebb phon, mert ott érzéketlenebb a fül.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) teljesítmény | $10^{2{,}7}\\approx500\\ \\mathrm{W}$ (123 dB-lel 1000 W) |
| b) hangosság | 120 phon (1 kHz-en phon = dB) |
| c) 100 Hz, 109 dB | a hangszóró és a mikrofon frekvenciafüggése |

**Csapda:** teljesítményre $10\\lg$, nem $20\\lg$; a b)-ben nem a kiinduló 93 phon a válasz.`,
  },
  // ------------------------------------------------------------------ 2
  {
    id: 'tk08_02',
    exam: 'TK 8.2',
    topic: 'tk08',
    title: 'Függvénygenerátor és hangszóró: hány phon?',
    statement: `A szinuszjelet előállító függvénygenerátor jelét hangszóróra vezetjük. Az így előállított, éppen hallható 10 kHz-es hang hangnyomásszintje 10 dB (a gyűjtemény másik változatában 15 dB). A generátor frekvenciáját 1 kHz-re csökkentve a mért hangnyomásszint 30 dB, tovább csökkentve 100 Hz-re 0 dB (a generátor amplitúdója közben nem változott).

- a) Mekkora a 10 kHz-es hang hangossága?
- b) És az 1 kHz-esé?
- c) És a 100 Hz-esé?
- d) Miért eltérők a hangnyomásszintek azonos generátoramplitúdó mellett?`,
    source: 'Tankönyv 8. fejezet, 2. feladat · TMIT P.7.1, 2014.01.14. vizsga 4. feladat',
    start: `Mindhárom hangosság a phon **definíciójából** jön, számolni alig kell.

- a) Mit jelent, hogy egy hang „éppen hallható”? Hány phon a hallásküszöb?
- b) 1 kHz-en mi a kapcsolat a phon és a dB között?
- c) Hasonlítsd a 0 dB-t a 100 Hz-es hallásküszöbhöz (kb. 25 dB).
- d) A dB fizikai mennyiség: mi változik a frekvenciával a generátor és a fül között?`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Hány phon az éppen hallható 10 kHz-es hang?',
        hints: ['A hallásküszöb görbéje maga is egy egyenlő hangosságú görbe. Melyik?'],
        expected: { kind: 'number', value: 0, unit: 'phon' },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'phon' }, msg: 'A 10 dB fizikai szint, nem hangosság. Phon = dB csak 1 kHz-en; az **éppen hallható** hang minden frekvencián 0 phon.' },
          { when: { kind: 'number', value: 15, unit: 'phon' }, msg: 'A 15 dB (a másik változat) is fizikai szint. Az éppen hallható hang definíció szerint 0 phon.' },
        ],
        explain: 'Az éppen hallható hang hangossága definíció szerint **0 phon**, bármekkora is a dB-ben mért szintje az adott frekvencián.',
      },
      {
        id: 'b',
        prompt: 'b) Hány phon az 1 kHz-es, 30 dB-es hang?',
        hints: ['A phont az 1 kHz-es hanghoz kalibrálták.'],
        expected: { kind: 'number', value: 30, unit: 'phon', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'phon' }, msg: 'Nem kell semmit levonni: 1 kHz-en a phon számértéke megegyezik a dB-lel.' },
        ],
        explain: '1 kHz-en phon = dB, ezért $30\\ \\mathrm{dB}\\Rightarrow30\\ \\mathrm{phon}$.',
      },
      {
        id: 'c',
        prompt: 'c) Hallható-e a 100 Hz-es, 0 dB-es hang? (igen / nem)',
        hints: ['100 Hz-en a hallásküszöb kb. 25 dB.', 'Hasonlítsd össze: $0\\ \\mathrm{dB}$ és $25\\ \\mathrm{dB}$.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [
          { when: { kind: 'term', accept: ['igen'] }, msg: 'A 0 dB az 1 kHz-es küszöb szintje. 100 Hz-en a fül érzéketlenebb, ott a küszöb kb. 25 dB, a 0 dB jóval alatta van.' },
        ],
        explain: '$0\\ \\mathrm{dB}<25\\ \\mathrm{dB}$, tehát a hang a küszöb alatt van, **nem hallható**. A hangossága „negatív phon” volna, ezt emberre nem értelmezzük. (A 0 dB a 20 µPa-os referencia-hangnyomás, nem a légköri nyomás.)',
      },
      {
        id: 'd',
        prompt: 'd) Miért eltérők a hangnyomásszintek azonos generátoramplitúdó mellett?',
        hints: ['A dB-t a mikrofon méri, nem a fül. A generátor és a mikrofon között mi frekvenciafüggő?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A hangszóró (és a mikrofon, a terem) átvitele frekvenciafüggő', correct: true },
            { text: 'A fül érzékenysége frekvenciafüggő', why: 'Ez a phon és a dB eltérését magyarázza, nem a **mért dB-értékek** eltérését. A mikrofon nem a füllel mér.' },
            { text: 'A generátor kimenete frekvenciafüggő', why: 'A feladat szerint a generátor amplitúdója nem változott. Az eltérés a hangszórótól és a mérési környezettől jön.' },
            { text: 'Mert a magas hangnak nagyobb az energiája', why: 'Azonos amplitúdójú villamos jel azonos teljesítményt jelent; a hangszóró alakítja más-más hatásfokkal hanggá.' },
          ],
        },
        explain: 'Ugyanaz a generátorfeszültség a hangszóró frekvenciafüggő átvitele miatt más-más hangnyomást ad. Okozhatja még a mérőmikrofon átvitele, a terjedési csillapítás és a falakról visszavert hang; ezért mérnek süketszobában.',
      },
    ],
    summary: `| frekvencia | szint | hangosság |
|---|---|---|
| 10 kHz | 10 (15) dB, éppen hallható | 0 phon |
| 1 kHz | 30 dB | 30 phon |
| 100 Hz | 0 dB (küszöb ≈ 25 dB) | nem hallható |

d) a hangszóró (mikrofon, terem) frekvenciafüggése. **Csapda:** a dB nem phon; phon = dB csak 1 kHz-en.`,
  },
  // ------------------------------------------------------------------ 3
  {
    id: 'tk08_03',
    exam: 'TK 8.3',
    topic: 'tk08',
    title: 'A hallásküszöb 1000-szeres és 100-szoros hangnyomása',
    statement: `Phonban mekkora annak az 1 kHz-es szinuszos hangnak a hangossága, amelynek hangnyomása a hallásküszöbhöz tartozó

- a) 1000-szerese,
- b) 100-szorosa?

Hány dB a hangnyomásszintje? Mennyire érezzük hangosnak?`,
    source: 'Tankönyv 8. fejezet, 3. feladat · ALL-IN 136. oldal (hivatalos)',
    start: `Nyomásarány van megadva, ezért a hangnyomásszinthez $20\\lg$ kell (a teljesítmény a nyomás négyzetével arányos). A hang 1 kHz-es, így a dB-ben kapott értéket közvetlenül phonra fordíthatod. A végén helyezd el a két értéket egy ismert hangskálán (csendes lakás, iroda…).`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a hangnyomásszintet a $p$ hangnyomással és a $p_0$ küszöbnyomással!',
        hints: ['Nyomás amplitúdó jellegű mennyiség: $20\\lg$ vagy $10\\lg$?'],
        expected: { kind: 'formula', expr: '20*log10(p/p_0)', vars: { p: [0.001, 1], p_0: [1e-5, 3e-5] } },
        mistakes: [
          { when: { kind: 'formula', expr: '10*log10(p/p_0)', vars: { p: [0.001, 1], p_0: [1e-5, 3e-5] } }, msg: 'A $10\\lg$ teljesítményre (intenzitásra) való. A nyomás négyzete arányos a teljesítménnyel, ezért nyomásra $20\\lg$.' },
        ],
        explain: '$L=20\\lg\\dfrac{p}{p_0}=10\\lg\\dfrac{I}{I_0}$. A két alak azért egyezik, mert $I\\propto p^2$.',
      },
      {
        id: 'a_db',
        prompt: 'a) Hány dB a hallásküszöb 1000-szeres nyomásához tartozó szint?',
        hints: ['$L=20\\lg1000$'],
        expected: { kind: 'number', value: 60, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: 'dB' }, msg: 'Ez $10\\lg1000$. Nyomásarányra $20\\lg$ kell.' },
          { when: { kind: 'number', value: 1000, unit: 'dB' }, msg: 'Az arányt még dB-re kell váltani: $20\\lg1000$.' },
        ],
        explain: `**Képlet:** $L=20\\lg(p/p_0)$

**Behelyettesítés:** $p/p_0\\mapsto1000$

**Számolva:** $L=20\\cdot3=60\\ \\mathrm{dB}$`,
      },
      {
        id: 'a_phon',
        prompt: 'a) Hány phon ez az 1 kHz-es hang?',
        hints: ['1 kHz-en mi a phon és a dB kapcsolata?'],
        expected: { kind: 'number', value: 60, unit: 'phon', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: 'phon' }, msg: '$10\\lg$-gel számoltál. Nyomásarányból $20\\lg1000=60\\ \\mathrm{dB}$, ami 1 kHz-en 60 phon.' },
        ],
        explain: '1 kHz-en phon = dB, tehát $60\\ \\mathrm{dB}=60\\ \\mathrm{phon}$.',
      },
      {
        id: 'b_db',
        prompt: 'b) Hány dB (és egyben phon) a 100-szoros nyomás szintje?',
        hints: ['$L=20\\lg100$'],
        expected: { kind: 'number', value: 40, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'dB' }, msg: 'Ez $10\\lg100$. Nyomásarányra $20\\lg$ kell.' },
        ],
        explain: '**Képlet:** $L=20\\lg(p/p_0)$. **Behelyettesítés:** $p/p_0\\mapsto100$. **Számolva:** $L=40\\ \\mathrm{dB}=40\\ \\mathrm{phon}$ (1 kHz-en).',
      },
      {
        id: 'erzet',
        prompt: 'Mennyire érezzük hangosnak a 60, illetve a 40 phonos hangot?',
        hints: ['Tájékozódási pontok: suttogás kb. 20–30, csendes lakás kb. 40, beszélgetés, iroda kb. 60, forgalmas utca kb. 80 phon.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '60 phon: iroda, vendéglő; 40 phon: csendes lakás', correct: true },
            { text: '60 phon: fájdalmas; 40 phon: forgalmas utca', why: 'A fájdalomküszöb kb. 120 phon, a forgalmas utca kb. 80 phon. A 60 és a 40 phon ennél jóval csendesebb.' },
            { text: '60 phon: alig hallható; 40 phon: nem hallható', why: 'Az éppen hallható hang 0 phon. A 40 phon is jól hallható, csendes lakás szintje.' },
            { text: '60 phon: diszkó; 40 phon: beszélgetés', why: 'A diszkó 100 phon körül van, a beszélgetés kb. 60. Mindkettőt túlbecsülted.' },
          ],
        },
        explain: 'A 60 phon kb. irodai, vendéglői zaj, a 40 phon csendes lakás (éjjel).',
      },
    ],
    summary: `| nyomásarány | szint | hangosság | érzet |
|---|---|---|---|
| 1000 | 60 dB | 60 phon | iroda, vendéglő |
| 100 | 40 dB | 40 phon | csendes lakás |

**Csapda:** nyomásarányra $20\\lg$, nem $10\\lg$.`,
  },
  // ------------------------------------------------------------------ 4
  {
    id: 'tk08_04',
    exam: 'TK 8.4',
    topic: 'tk08',
    title: '120 dB-hez mekkora hangnyomás kell?',
    statement: 'Az emberi hallásküszöb 20 µPa. Az ember 120 dB-es tartományban hall. Mekkora nyomású légköri „zavarra” van szükség ezen tartomány felső határának eléréséhez?',
    source: 'Tankönyv 8. fejezet, 4. feladat · ALL-IN 134. oldal',
    start: `Írd fel $L=20\\lg(p_1/p_0)$-t, és fejezd ki belőle $p_1$-et. Először a **nyomásarányt** számold ki ($10^{L/20}$), aztán szorozd meg a 20 µPa-lal. Figyelj a mikro prefixre. A végén vesd össze a légköri nyomással (kb. $10^5$ Pa).`,
    steps: [
      {
        id: 'arany',
        prompt: 'Mekkora a $p_1/p_0$ nyomásarány 120 dB-hez?',
        hints: ['Nyomásról van szó: $L=20\\lg(p_1/p_0)$.', '$p_1/p_0=10^{120/20}$'],
        expected: { kind: 'number', value: 1e6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1e12, unit: '' }, msg: 'Ez $10^{120/10}$, a **teljesítmény**- (intenzitás-) arány. Nyomásra $20$-szal kell osztani a kitevőben: $10^{120/20}$.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez csak a kitevő ($120/20$). Az arány $10^6$.' },
        ],
        explain: `**Képlet:** $p_1/p_0=10^{L/20}$

**Behelyettesítés:** $L\\mapsto120\\ \\mathrm{dB}$

**Számolva:** $p_1/p_0=10^6$`,
      },
      {
        id: 'p1',
        prompt: 'Mekkora a hangnyomás, $p_1$? (pascalban, csak a számot írd)',
        placeholder: 'Pa',
        hints: ['$p_1=10^6\\cdot p_0$', '$p_0=20\\ \\mu\\mathrm{Pa}=20\\cdot10^{-6}\\ \\mathrm{Pa}$'],
        expected: { kind: 'number', value: 20, unit: 'Pa', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2e7, unit: 'Pa' }, msg: '$10^{12}$-nel szoroztál (teljesítményarány). Nyomásra $10^{120/20}=10^6$.' },
          { when: { kind: 'number', value: 2e-5, unit: 'Pa' }, msg: 'Ez maga a hallásküszöb (20 µPa). Még meg kell szorozni a $10^6$-os aránnyal.' },
        ],
        explain: `**Képlet:** $p_1=p_0\\cdot10^{L/20}$

**Behelyettesítés:** $p_0\\mapsto20\\cdot10^{-6}\\ \\mathrm{Pa}$, $L\\mapsto120\\ \\mathrm{dB}$

**Számolva:** $p_1=20\\cdot10^{-6}\\cdot10^6=20\\ \\mathrm{Pa}$`,
      },
      {
        id: 'legkor',
        prompt: 'Hányad része ez a légköri nyomásnak ($\\approx10^5\\ \\mathrm{Pa}$)?',
        hints: ['$20/10^5$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. ötezred része ($2\\cdot10^{-4}$)', correct: true },
            { text: 'kb. ötszázad része ($2\\cdot10^{-3}$)', why: '$20/10^5=2\\cdot10^{-4}$, ez ötezred. Egy nagyságrendet tévedtél.' },
            { text: 'kb. a fele', why: 'A 120 dB-es hang is csak $2\\cdot10^{-4}$-ed része a légköri nyomásnak: a fül roppant érzékeny nyomásmérő.' },
            { text: 'kb. húszszorosa', why: 'A légköri nyomás kb. $10^5\\ \\mathrm{Pa}$, a 20 Pa ennél jóval kisebb.' },
          ],
        },
        explain: '$20\\ \\mathrm{Pa}/10^5\\ \\mathrm{Pa}=2\\cdot10^{-4}$: még a fájdalomküszöb is csak a légköri nyomás ötezred része.',
      },
    ],
    summary: `$p_1=p_0\\cdot10^{120/20}=20\\ \\mu\\mathrm{Pa}\\cdot10^6=20\\ \\mathrm{Pa}$ (a légköri nyomás ötezred része).

**Csapda:** nyomásra $20\\lg$ (arány $10^6$), nem $10\\lg$ ($10^{12}$).`,
  },
  // ------------------------------------------------------------------ 5
  {
    id: 'tk08_05',
    exam: 'TK 8.5',
    topic: 'tk08',
    title: '100 Hz, 1 nW/m²',
    statement: `Milyen hangosnak érezzük azt a 100 Hz-es szinuszos hangot, amelynek intenzitása 1 nW/m²?

- A) 1000 phon
- B) 30 phon

Hány dB a hangnyomásszintje?

- C) 20 dB
- D) 30 dB`,
    source: 'Tankönyv 8. fejezet, 5. feladat · ALL-IN 134. oldal (4.2.)',
    start: `Intenzitás van megadva, ezért a szinthez $10\\lg(I/I_0)$ kell, $I_0=10^{-12}\\ \\mathrm{W/m^2}$. Figyelj a nano prefixre. A hangosságnál ne feledd: a hang 100 Hz-es, ott phon ≠ dB, a küszöb kb. 25 dB.`,
    steps: [
      {
        id: 'arany',
        prompt: 'Mekkora az $I/I_0$ intenzitásarány? ($I_0=10^{-12}\\ \\mathrm{W/m^2}$)',
        hints: ['$1\\ \\mathrm{nW/m^2}=10^{-9}\\ \\mathrm{W/m^2}$', '$10^{-9}/10^{-12}$'],
        expected: { kind: 'number', value: 1000, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1e-3, unit: '' }, msg: 'Fordítva osztottál: $I/I_0=10^{-9}/10^{-12}$.' },
          { when: { kind: 'number', value: 1e6, unit: '' }, msg: 'A nano $10^{-9}$, nem $10^{-6}$. $10^{-9}/10^{-12}=10^3$.' },
        ],
        explain: '$I/I_0=10^{-9}/10^{-12}=10^3$.',
      },
      {
        id: 'L',
        prompt: 'Hány dB a hangnyomásszint?',
        hints: ['Intenzitásból $10\\lg$.', '$L=10\\lg1000$'],
        expected: { kind: 'number', value: 30, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'dB' }, msg: 'Ez $20\\lg1000$. Az intenzitás teljesítmény jellegű, ezért $10\\lg$.' },
        ],
        explain: `**Képlet:** $L=10\\lg(I/I_0)$

**Behelyettesítés:** $I\\mapsto10^{-9}\\ \\mathrm{W/m^2}$, $I_0\\mapsto10^{-12}\\ \\mathrm{W/m^2}$

**Számolva:** $L=10\\lg1000=30\\ \\mathrm{dB}$ → a D igaz, a C hamis.`,
      },
      {
        id: 'phon',
        prompt: 'Milyen hangos ez a 100 Hz-es, 30 dB-es hang?',
        hints: ['100 Hz-en a hallásküszöb kb. 25 dB. Mennyivel van felette a 30 dB?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Néhány phon, jóval kevesebb 30 phonnál', correct: true },
            { text: 'Pontosan 30 phon', why: 'Phon = dB csak 1 kHz-en. 100 Hz-en a fül érzéketlenebb, a 30 dB alig van a kb. 25 dB-es küszöb fölött.' },
            { text: 'Kb. 55 phon (30 + 25)', why: 'Fordítva: a mély hangra érzéketlenebb a fül, ezért a hangosság **kisebb**, nem nagyobb a dB-értéknél.' },
            { text: '1000 phon', why: 'Az 1000 az intenzitásarány, nem hangosság. 1000 phon értelmetlen érték (a fájdalomküszöb kb. 120 phon).' },
          ],
        },
        explain: '100 Hz-en a küszöb kb. 25 dB, így a 30 dB alig van felette: a hang hangossága **néhány phon** ($L_N\\ll30\\ \\mathrm{phon}$). Tehát A és B is hamis.',
      },
      {
        id: 'valasz',
        prompt: 'Melyik állítás igaz a négy közül?',
        hints: ['Az előző két lépés eredményét vesd össze az A–D állításokkal.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak D (30 dB)', correct: true },
            { text: 'B és D (30 phon, 30 dB)', why: 'A 30 dB 100 Hz-en nem 30 phon: ott a küszöb kb. 25 dB, a hangosság csak néhány phon.' },
            { text: 'Csak C (20 dB)', why: '$10\\lg1000=30\\ \\mathrm{dB}$, nem 20.' },
            { text: 'A és D (1000 phon, 30 dB)', why: 'Az 1000 phon értelmetlen: az 1000 az intenzitásarány.' },
          ],
        },
        explain: 'Csak a D igaz: 30 dB, néhány phon.',
      },
    ],
    summary: `$L=10\\lg(10^{-9}/10^{-12})=30\\ \\mathrm{dB}$, de 100 Hz-en ez csak **néhány phon** (küszöb ≈ 25 dB). Csak D igaz.

**Csapda:** intenzitásra $10\\lg$; 100 Hz-en phon ≠ dB.`,
  },
  // ------------------------------------------------------------------ 6
  {
    id: 'tk08_06',
    exam: 'TK 8.6',
    topic: 'tk08',
    title: '400 Hz vagy 1 kHz: melyik hangosabb?',
    statement: `- a) Mit érzékel hangosabbnak egy átlagember: a 400 Hz-es 20 phonos vagy az 1 kHz-es 20 phonos hangot?
- b) És a 400 Hz-es 20 dB-es vagy az 1 kHz-es 20 dB-es hangot?`,
    source: 'Tankönyv 8. fejezet, 6. feladat · ALL-IN 133. oldal',
    start: `A két alkérdés a phon és a dB különbségére kérdez rá. A phon **érzetet** mér: azonos phon azonos hangosság, frekvenciától függetlenül. A dB **fizikai** mennyiség: azonos dB más frekvencián más hangosság. A b)-hez gondold meg, hol van 400 Hz-en a hallásküszöb (kb. 10 dB).`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Melyik hangosabb: 400 Hz, 20 phon vagy 1 kHz, 20 phon?',
        hints: ['Mit mér a phon definíció szerint?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egyformán hangosak', correct: true },
            { text: 'Az 1 kHz-es', why: 'A phon már az érzett hangosság: azonos phonértékű hangokat egyformán hangosnak hallunk, a frekvencia már „benne van”.' },
            { text: 'A 400 Hz-es', why: 'Azonos phon azonos hangosság. A frekvenciafüggés csak a dB-ben megadott szintnél számít.' },
            { text: 'Nem dönthető el', why: 'Eldönthető: a phon definíció szerint az érzett hangosság, ezért a két hang egyforma.' },
          ],
        },
        explain: 'A phon definíció szerint az érzett hangosság mértéke: $20\\ \\mathrm{phon}=20\\ \\mathrm{phon}$, a két hang egyformán hangos.',
      },
      {
        id: 'kuszob',
        prompt: 'b) Körülbelül hány dB a hallásküszöb 400 Hz-en?',
        hints: ['A fül mély frekvencián érzéketlenebb: 100 Hz-en kb. 25 dB, 1 kHz-en 0 dB a küszöb.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. 10 dB', correct: true },
            { text: '0 dB', why: 'A 0 dB az 1 kHz-es küszöb. 400 Hz-en a fül már kicsit érzéketlenebb.' },
            { text: 'kb. 25 dB', why: 'Ez a 100 Hz-es küszöb. 400 Hz-en ennél kisebb, kb. 10 dB.' },
            { text: 'kb. 40 dB', why: 'Ennyi csak nagyon mély (kb. 50 Hz alatti) hangoknál van.' },
          ],
        },
        explain: '400 Hz-en a hallásküszöb kb. 10 dB (az izofon-ábráról leolvasva). A 20 dB tehát a küszöb fölött van, hallható.',
      },
      {
        id: 'b',
        prompt: 'b) Melyik hangosabb: 400 Hz, 20 dB vagy 1 kHz, 20 dB?',
        hints: ['1 kHz-en a 20 dB pontosan 20 phon. 400 Hz-en a 20 dB csak kb. 10 dB-lel van a küszöb felett.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az 1 kHz-es', correct: true },
            { text: 'A 400 Hz-es', why: 'Fordítva: 400 Hz-en érzéketlenebb a fül, ott a 20 dB csak kb. 12–15 phon, míg 1 kHz-en 20 phon.' },
            { text: 'Egyformán hangosak', why: 'Azonos **dB** nem azonos hangosság: a fül érzékenysége frekvenciafüggő.' },
            { text: 'A 400 Hz-es nem hallható', why: '400 Hz-en a küszöb kb. 10 dB, a 20 dB fölötte van, tehát hallható (a gyűjtemény indoklása itt téves).' },
          ],
        },
        explain: '1 kHz-en 20 dB = 20 phon. 400 Hz-en a küszöb kb. 10 dB, ezért a 20 dB ott csak kb. 12–15 phon. Az **1 kHz-es** a hangosabb.',
      },
    ],
    summary: `- a) Egyformák (azonos phon = azonos hangosság).
- b) Az 1 kHz-es hangosabb: 400 Hz-en a 20 dB csak kb. 12–15 phon.

**Csapda:** a 400 Hz-es 20 dB nincs a küszöb alatt (az kb. 10 dB), csak kevésbé hangos.`,
  },
  // ------------------------------------------------------------------ 7
  {
    id: 'tk08_07',
    exam: 'TK 8.7',
    topic: 'tk08',
    title: 'Elromlott mikrofon: 2 m-en 30 dB, a terem végén?',
    statement: `- a) Előadáson elromlik a mikrofon. 2 m-re az előadótól a hangnyomásszint 30 dB. Körülbelül mekkora a hangnyomásszint a terem végében (20 m-re)?
- b) Milyen tényezők befolyásolják, hogy a hátul ülők hallják-e az előadót?`,
    source: 'Tankönyv 8. fejezet, 7. feladat · 2016.01.12. vizsga 6. feladat',
    start: `Az előadót tekintsd pontforrásnak szabad térben: a teljesítménye gömbfelületen oszlik el, így az intenzitás $1/r^2$-tel csökken. Számold ki, hány dB-lel csökken a szint, ha a távolság tízszeresére nő, és vond le a 2 m-es szintből. A b)-ben gondolj a zárt teremre, a háttérzajra és a hallásküszöbre.`,
    steps: [
      {
        id: 'tv',
        prompt: 'Hogyan függ pontforrás esetén az intenzitás a távolságtól szabad térben?',
        hints: ['A teljesítmény egy $4\\pi r^2$ felületű gömbön oszlik el.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$I\\propto1/r^2$', correct: true },
            { text: '$I\\propto1/r$', why: 'Az $1/r$ a hangnyomás (amplitúdó) távolságfüggése. Az intenzitás a nyomás négyzetével arányos, tehát $1/r^2$.' },
            { text: '$I\\propto1/r^3$', why: 'A teljesítmény a gömb **felületén** ($4\\pi r^2$) oszlik el, nem a térfogatán.' },
            { text: 'nem függ a távolságtól', why: 'A teljesítmény egyre nagyobb felületen oszlik el, ezért az intenzitás csökken.' },
          ],
        },
        explain: '$I=P/(4\\pi r^2)$, tehát $I\\propto1/r^2$ (a hangnyomás $p\\propto1/r$).',
      },
      {
        id: 'dl',
        prompt: 'a) Hány dB-lel kisebb a szint 20 m-en, mint 2 m-en?',
        hints: ['$\\Delta L=10\\lg(r_2^2/r_1^2)=20\\lg(r_2/r_1)$', '$20\\lg(20/2)=20\\lg10$'],
        expected: { kind: 'number', value: 20, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'dB' }, msg: 'Ez $10\\lg(r_2/r_1)$. Az intenzitás $1/r^2$-tel csökken, ezért $10\\lg(r_2^2/r_1^2)=20\\lg(r_2/r_1)$.' },
          { when: { kind: 'number', value: 100, unit: 'dB' }, msg: 'A százszoros intenzitásarányt még dB-re kell váltani: $10\\lg100=20\\ \\mathrm{dB}$.' },
        ],
        explain: `**Képlet:** $\\Delta L=20\\lg(r_2/r_1)$

**Behelyettesítés:** $r_1\\mapsto2\\ \\mathrm{m}$, $r_2\\mapsto20\\ \\mathrm{m}$

**Számolva:** $\\Delta L=20\\lg10=20\\ \\mathrm{dB}$

Tízszeres távolságon 20 dB-lel kisebb a szint.`,
      },
      {
        id: 'L2',
        prompt: 'a) Mekkora a hangnyomásszint a terem végében?',
        hints: ['$L_2=L_1-\\Delta L$'],
        expected: { kind: 'number', value: 10, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'dB' }, msg: 'Csak 10 dB-t vontál le ($10\\lg$ a távolságarányra). Négyzetes távolságtörvény: 20 dB a csökkenés.' },
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'dB-t nem osztunk a távolságaránnyal: a csökkenést dB-ben **levonjuk**, $30-20$.' },
        ],
        explain: `**Képlet:** $L_2=L_1-20\\lg(r_2/r_1)$

**Behelyettesítés:** $L_1\\mapsto30\\ \\mathrm{dB}$, $\\Delta L\\mapsto20\\ \\mathrm{dB}$

**Számolva:** $L_2=10\\ \\mathrm{dB}$

Ez nagyon halk: a beszéd sok összetevője a küszöb alatt lesz.`,
      },
      {
        id: 'b',
        prompt: 'b) Melyik tényező NEM befolyásolja érdemben, hogy hátul hallják-e az előadót?',
        hints: ['Gondolj a zárt teremre (visszaverődések), a többi hangra a teremben és a fül frekvenciafüggésére.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'a teremben lévő levegő páratartalma', correct: true },
            { text: 'a háttérzaj (elfedés)', why: 'A háttérzaj **döntő**: elfedi a halk beszédet.' },
            { text: 'a terem akusztikája (visszaverődések)', why: 'Zárt teremben a visszaverődések miatt a csökkenés kisebb a szabad térinél, ez erősen befolyásolja.' },
            { text: 'a hallásküszöb frekvenciafüggése', why: '10 dB-en a beszéd mély és magas összetevői a küszöb alatt vannak, ez lényeges.' },
          ],
        },
        explain: 'Döntő a háttérzaj (elfedés), a teremakusztika (zengő térben kisebb a csökkenés), és hogy 10 dB-en a beszéd mély és magas összetevői a hallásküszöb alá kerülnek. A páratartalom ezen a távolságon elhanyagolható.',
      },
    ],
    summary: `- a) $\\Delta L=20\\lg(20/2)=20\\ \\mathrm{dB}$, $L_2\\approx30-20=10\\ \\mathrm{dB}$.
- b) háttérzaj, teremakusztika, a hallásküszöb frekvenciafüggése.

**Csapda:** az intenzitás $1/r^2$-es, ezért a távolságarányra $20\\lg$.`,
  },
  // ------------------------------------------------------------------ 8
  {
    id: 'tk08_08',
    exam: 'TK 8.8',
    topic: 'tk08',
    title: 'Színsávok fekete-fehér TV-n és RGB-hármasok világossága',
    statement: `- a) Egy 4:3-as színes TV képernyőjét három egymás alatti, azonos méretű sáv tölti ki, felülről kék, zöld, vörös, a fénysűrűségük (intenzitásuk) azonos. Rajzolja fel arányosan egy fekete-fehér TV képét! Melyik mező a legsötétebb, és melyik a legkevésbé? Csökkenteni vagy növelni kellene a zöld sáv fényességét, hogy legalább két csík összeolvadjon?
- b) Melyik RGB-hármas kelti a legnagyobb világosságérzetet? A) $(0{,}1;\\ 0;\\ 0{,}1)$ B) $(0{,}3;\\ 0{,}1;\\ 0{,}3)$ C) $(0;\\ 0{,}1;\\ 0{,}1)$ D) $(0{,}4;\\ 0{,}1;\\ 0{,}2)$`,
    source: 'Tankönyv 8. fejezet, 8. feladat · ALL-IN 134. oldal (3.5.)',
    start: `A fekete-fehér TV csak a világossági jelet mutatja: $Y=0{,}3R+0{,}59G+0{,}11B$. Egyforma intenzitásnál ($R$, $G$, $B$ sávonként 1) a súlyok döntik el, melyik sáv milyen szürke. A „rajz” helyett add meg a három sáv szürkeségét. Az összeolvadáshoz a zöld $Y$-ját kell egy másik sávéval egyenlővé tenni. A b)-ben négyszer helyettesíts be $Y$ képletébe.`,
    steps: [
      {
        id: 'yg',
        prompt: 'a) Mekkora a tiszta zöld sáv világossága, $Y_G$ ($R=B=0$, $G=1$)?',
        hints: ['$Y=0{,}3R+0{,}59G+0{,}11B$'],
        expected: { kind: 'number', value: 0.59, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'Ez a vörös súlya. A zöld súlya 0,59.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A zöld színjel 1, de a világosság a súlyozott összeg: $0{,}59\\cdot1$.' },
        ],
        explain: '$Y_G=0{,}59$, $Y_R=0{,}3$, $Y_B=0{,}11$. A fekete-fehér képen a zöld sáv a legvilágosabb szürke.',
      },
      {
        id: 'sotet',
        prompt: 'a) Melyik sáv a legsötétebb a fekete-fehér képen?',
        hints: ['Hasonlítsd össze a három súlyt: 0,3; 0,59; 0,11.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'a kék', correct: true },
            { text: 'a vörös', why: 'A vörös súlya 0,3, ez a középső. A legkisebb súly a kéké (0,11).' },
            { text: 'a zöld', why: 'A zöld a **legvilágosabb** (0,59): erre a legérzékenyebb a szem.' },
            { text: 'egyformák, mert azonos az intenzitásuk', why: 'Azonos intenzitásnál is más a világosságérzet: a szem érzékenysége a színtől függ, ezt adják a súlyok.' },
          ],
        },
        explain: '$Y_G=0{,}59>Y_R=0{,}3>Y_B=0{,}11$: felülről sötét (kék), világos (zöld), közepes (vörös) szürke sáv. A **kék** a legsötétebb, a zöld a legkevésbé sötét.',
      },
      {
        id: 'irany',
        prompt: 'a) Csökkenteni vagy növelni kell a zöld fényességét, hogy két csík összeolvadjon?',
        hints: ['A zöld a legvilágosabb; a másik két sáv sötétebb nála.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'csökkenteni', correct: true },
            { text: 'növelni', why: 'A zöld már most is a legvilágosabb; növelve még jobban elválna a többitől.' },
            { text: 'egyik sem kell, már most összeolvadnak', why: 'A három $Y$ (0,59; 0,3; 0,11) különböző, a sávok jól elkülönülnek.' },
            { text: 'nem lehet összeolvasztani őket', why: 'A zöld fényességét csökkentve a világossága lemegy a vörösére (vagy a kékére), ekkor összeolvadnak.' },
          ],
        },
        explain: 'Csökkenteni: a zöld a legvilágosabb, lefelé kell vinni a vörös (0,3) vagy a kék (0,11) szintjére.',
      },
      {
        id: 'gv',
        prompt: 'a) Mekkora zöld intenzitásnál ($G\'$) lesz a zöld sáv ugyanolyan szürke, mint a **vörös**?',
        hints: ['Feltétel: $0{,}59\\,G\'=Y_R=0{,}3$.', '$G\'=0{,}3/0{,}59$'],
        expected: { kind: 'number', value: 0.508, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 0.186, unit: '' }, msg: 'Ez a **kékkel** való egyezés ($0{,}11/0{,}59$). A kérdés a vörössel való összeolvadás: $0{,}3/0{,}59$.' },
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'A vörös **világossága** 0,3, de a zöld intenzitását úgy kell választani, hogy $0{,}59\\,G\'$ legyen 0,3.' },
        ],
        explain: `**Képlet:** $0{,}59\\,G'=0{,}3\\cdot1$

**Számolva:** $G'=0{,}3/0{,}59\\approx0{,}51$

A zöldet kb. a felére csökkentve a vörössel egyforma szürke lesz.`,
      },
      {
        id: 'yd',
        prompt: 'b) Mekkora a D) $(0{,}4;\\ 0{,}1;\\ 0{,}2)$ hármas világossága?',
        hints: ['$Y=0{,}3\\cdot0{,}4+0{,}59\\cdot0{,}1+0{,}11\\cdot0{,}2$'],
        expected: { kind: 'number', value: 0.201, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.7, unit: '' }, msg: 'Nem a színjelek sima összege kell, hanem a súlyozott összeg: $0{,}3R+0{,}59G+0{,}11B$.' },
        ],
        explain: `**Képlet:** $Y=0{,}3R+0{,}59G+0{,}11B$

**Behelyettesítés:** $R\\mapsto0{,}4$, $G\\mapsto0{,}1$, $B\\mapsto0{,}2$

**Számolva:** $Y=0{,}12+0{,}059+0{,}022=0{,}201$`,
      },
      {
        id: 'legv',
        prompt: 'b) Melyik hármas kelti a legnagyobb világosságérzetet?',
        hints: ['Számold ki mind a négyre: A) 0,041 B) ? C) 0,070 D) 0,201.', 'B) $0{,}09+0{,}059+0{,}033$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'D) $(0{,}4;\\ 0{,}1;\\ 0{,}2)$', correct: true },
            { text: 'B) $(0{,}3;\\ 0{,}1;\\ 0{,}3)$', why: 'B: $Y=0{,}09+0{,}059+0{,}033=0{,}182$, ez kisebb D-nél (0,201). A nagy kék rész alig számít (súlya 0,11).' },
            { text: 'C) $(0;\\ 0{,}1;\\ 0{,}1)$', why: 'C: $Y=0+0{,}059+0{,}011=0{,}070$.' },
            { text: 'A) $(0{,}1;\\ 0;\\ 0{,}1)$', why: 'A: $Y=0{,}03+0+0{,}011=0{,}041$, ez a legkisebb.' },
          ],
        },
        explain: '| | A | B | C | D |\n|---|---|---|---|---|\n| $Y$ | 0,041 | 0,182 | 0,070 | **0,201** |\n\nA **D** hármas a legvilágosabb.',
      },
    ],
    summary: `- a) $Y_G=0{,}59>Y_R=0{,}3>Y_B=0{,}11$: a kék a legsötétebb, a zöld a legvilágosabb. A zöldet **csökkenteni** kell, kb. $0{,}51$-szeresére, hogy a vörössel összeolvadjon.
- b) A D) $(0{,}4;\\ 0{,}1;\\ 0{,}2)$, $Y=0{,}201$.

**Csapda:** a világosság súlyozott összeg, nem a színjelek összege.`,
  },
  // ------------------------------------------------------------------ 9
  {
    id: 'tk08_09',
    exam: 'TK 8.9',
    topic: 'tk08',
    title: 'Primitív színes rendszer 2 és 1 bites RGB-vel',
    statement: `Primitív színes rendszer: R, G, B egyenként 2 bites kvantálással (00 ↔ 0%, 01 ↔ 33%, 10 ↔ 67%, 11 ↔ 100% intenzitás).

- a) Hány különböző színérzet állítható elő?
- b) És hány fényességérték?
- c) Hány szürke árnyalat van, és milyen fényességgel?
- d) Ha R, G, B 1 bites, sorolja fel fényesség szerint a színeket!

(Itt fényesség = világosság = láthatóság = luminancia = Y.)`,
    source: 'Tankönyv 8. fejezet, 9. feladat · ALL-IN 140–141. oldal (hivatalos)',
    start: `Három független színjel van, mindegyik 4 (illetve 1 bitnél 2) értékű: a színek száma a szintek számának köbe. A fényességhez $Y=0{,}3R+0{,}59G+0{,}11B$-t használd: a súlyok „rendhagyók”, ezért gondold meg, adhat-e két különböző kombináció ugyanakkora $Y$-t. Szürke ott van, ahol $R=G=B$. A d)-ben a 8 színre add össze a bekapcsolt súlyokat.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Hány különböző szín állítható elő 3 × 2 bittel?',
        hints: ['Színjelenként 4 szint, három független színjel.', '$4^3$'],
        expected: { kind: 'number', value: 64, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 12, unit: '' }, msg: 'A szintek számát nem összeadni ($3\\cdot4$), hanem szorozni kell: minden kombináció más szín, $4\\cdot4\\cdot4$.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ez az 1 bites eset ($2^3$). 2 bitnél színjelenként 4 szint van: $4^3$.' },
        ],
        explain: '$4^3=2^{3\\cdot2}=64$ szín.',
      },
      {
        id: 'b',
        prompt: 'b) Hány különböző fényességérték ($Y$) van a 64 szín között?',
        hints: ['$Y=(30a+59b+11c)/3$ %, ahol $a,b,c\\in\\{0,1,2,3\\}$. Adhat-e két különböző $(a,b,c)$ ugyanakkora összeget?'],
        expected: { kind: 'number', value: 64, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ennyi a **szürke** árnyalat. A színes kombinációk $Y$-ja is mind különböző.' },
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Nem a szintek összegétől ($a+b+c$, 0…9) függ a fényesség, hanem a súlyozott összegtől; a 30, 59, 11 súlyok miatt nincs két egyforma.' },
        ],
        explain: '$Y=(30a+59b+11c)/3\\ \\%$. A 30, 59 és 11 súlyok miatt a 64 kombináció mind **különböző** $Y$-t ad, tehát 64 fényességérték van.',
      },
      {
        id: 'c',
        prompt: 'c) Hány szürke árnyalat van (a fekete és a fehér is számít)?',
        hints: ['Szürke: $R=G=B$. Hány közös szint van?'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A fekete és a fehér is szürkének számít, és közte van még a 33 és 67 %-os szint.' },
        ],
        explain: 'Szürke ott, ahol $R=G=B$, ekkor $Y=R$: 0, 33, 67, 100 %, tehát **4 szürke**.',
      },
      {
        id: 'd_bibor',
        prompt: 'd) 1 bites esetben hány % a bíbor ($R=B=1$, $G=0$) fényessége?',
        hints: ['$Y=0{,}3\\cdot1+0{,}59\\cdot0+0{,}11\\cdot1$'],
        expected: { kind: 'number', value: 41, unit: '%', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 70, unit: '%' }, msg: 'Ez a kékeszöld (zöld + kék: $59+11$). A bíbor vörös + kék: $30+11$.' },
          { when: { kind: 'number', value: 89, unit: '%' }, msg: 'Ez a sárga (vörös + zöld). A bíbor vörös + kék.' },
        ],
        explain: '$Y_\\mathrm{bíbor}=30+11=41\\ \\%$.',
      },
      {
        id: 'd_sor',
        prompt: 'd) Melyik a helyes sorrend fényesség szerint (sötéttől a világosig)?',
        hints: ['A 8 szín $Y$-ja: 0, 11, 30, 41, 59, 70, 89, 100 %. Melyik melyik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'fekete, kék, vörös, bíbor, zöld, kékeszöld, sárga, fehér', correct: true },
            { text: 'fekete, vörös, kék, bíbor, zöld, sárga, kékeszöld, fehér', why: 'A kék (11 %) sötétebb a vörösnél (30 %), és a kékeszöld (70 %) sötétebb a sárgánál (89 %).' },
            { text: 'fekete, kék, vörös, zöld, bíbor, kékeszöld, sárga, fehér', why: 'A bíbor csak 41 %, a tiszta zöld 59 %: a zöld egymaga világosabb a bíbornál.' },
            { text: 'fekete, kék, bíbor, vörös, zöld, kékeszöld, sárga, fehér', why: 'A bíbor = vörös + kék, ezért világosabb a tiszta vörösnél (41 % > 30 %).' },
          ],
        },
        explain: '| szín | fekete | kék | vörös | bíbor | zöld | kékeszöld | sárga | fehér |\n|---|---|---|---|---|---|---|---|---|\n| $Y$ % | 0 | 11 | 30 | 41 | 59 | 70 | 89 | 100 |',
      },
    ],
    summary: `- a) 64 szín, b) 64 különböző fényesség, c) 4 szürke (0, 33, 67, 100 %).
- d) fekete < kék < vörös < bíbor < zöld < kékeszöld < sárga < fehér.

**Csapda:** a zöld egymaga világosabb a bíbornál; a súlyok miatt nincs két azonos fényességű szín.`,
  },
  // ------------------------------------------------------------------ 10
  {
    id: 'tk08_10',
    exam: 'TK 8.10',
    topic: 'tk08',
    title: 'Fogalmak: metamer szín, fúziós frekvencia, váltott sor, láthatóság',
    statement: `- a) Mely színeket hívjuk metamer színeknek?
- b) Mit értünk a látásunk fúziós frekvenciáján?
- c) Mi az előnye a váltott soros képalkotásnak?
- d) Rajzolja fel a láthatósági függvényt tengelyfeliratokkal, skálával! Mekkora a maximális értéke?`,
    source: 'Tankönyv 8. fejezet, 10. feladat · ALL-IN 133–136. oldal, 5-ösöm 22–23. oldal',
    start: `Négy fogalmi kérdés. Gondolj arra, hogy a szem három csapfajtával (három csatornán) mér; hogy a villogó fény egy adott frekvencia fölött folyamatosnak látszik; hogy a váltott soros kép két félképből áll; és hogy a láthatósági függvény a szem relatív (normált) érzékenysége a hullámhossz függvényében. A rajz helyett a görbe jellegzetes pontjaira kérdezünk.`,
    steps: [
      {
        id: 'metamer',
        prompt: 'a) Mik a metamer színek?',
        hints: ['A szem csak három csatornán mér. Mi következik ebből a spektrumokra?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Eltérő spektrumú fények azonos színérzettel', correct: true },
            { text: 'Azonos spektrumú, de eltérő színérzetű fények', why: 'Fordítva: azonos spektrum mindig azonos színérzetet kelt. A metameria lényege, hogy **különböző** spektrum is adhat azonos érzetet.' },
            { text: 'Egymás kiegészítő (komplementer) színei', why: 'A komplementer színek keveréke fehér; ez más fogalom.' },
            { text: 'Az azonos világosságú, különböző színek', why: 'Az azonos világosság nem azonos szín. Metamer színeknél a teljes színérzet egyezik.' },
          ],
        },
        explain: 'Két különböző spektrális összetételű fény, amely **azonos színérzetet** kelt. A szem három csapfajtával mér, ezért sokféle spektrum ad ugyanolyan hármast. Ezen alapul az RGB-képmegjelenítés.',
      },
      {
        id: 'fuzio',
        prompt: 'b) Mekkora nagyjából a látás fúziós frekvenciája?',
        hints: ['Ez az a villogási frekvencia, amely fölött a villogó fényt folyamatosnak látjuk. Fényerőfüggő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. 45–60 Hz', correct: true },
            { text: 'kb. 10–20 Hz', why: 'Ennyi kép/s elég a **mozgás** folyamatosságához, de a villogás ennél még látszik.' },
            { text: 'kb. 1 kHz', why: 'Ez nagyságrendekkel több a szükségesnél; kb. 50 Hz fölött már nem látjuk a villogást.' },
            { text: 'kb. 25 Hz', why: 'A 25 teljes kép/s villogása látható lenne: ezért vezették be a váltott sort (50 félkép/s).' },
          ],
        },
        explain: 'Az a villogási frekvencia (kb. 45–60 Hz, fényerőfüggő), amely fölött a villogó fényt folyamatosnak látjuk. A mozgás folyamatosságához kevesebb, 10–20 kép/s is elég.',
      },
      {
        id: 'valtott',
        prompt: 'c) Mi a váltott soros (interlaced) képalkotás előnye?',
        hints: ['Egy kép két félképből áll (páratlan, majd páros sorok). Hány félkép/s villog, és mekkora a sávszélesség?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '50 félkép/s villog, de csak 25 kép/s sáv kell', correct: true },
            { text: 'A felbontás kétszeresére nő', why: 'A sorok száma ugyanannyi, csak két félképre osztva jelennek meg.' },
            { text: 'Fele annyi idő alatt rakható fel a kép', why: 'Ez a gyűjtemény hiányos válasza: nem mondja ki a lényeget, hogy a sávszélesség változatlan, a villogás a fúziós frekvencia fölé kerül.' },
            { text: 'Nincs szükség szinkronjelre', why: 'A váltott soros képnek is kell sor- és képszinkron.' },
          ],
        },
        explain: 'A két félkép miatt 50 félkép/s villog, ez a fúziós frekvencia fölött van, a sávszélesség viszont csak a 25 teljes kép/s-é. Villogásmentes kép **változatlan sávszélességgel**.',
      },
      {
        id: 'vmax',
        prompt: 'd) Mekkora a láthatósági függvény $V(\\lambda)$ maximális értéke?',
        hints: ['A függvény a szem **relatív** érzékenysége, normált.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 555, unit: '' }, msg: 'Az 555 nm a maximum **helye** (hullámhossz). A kérdés a maximum értéke: a normált függvényé 1.' },
          { when: { kind: 'number', value: 100, unit: '' }, msg: 'Százalékban 100 %, de a normált függvény maximuma 1-nek írandó.' },
        ],
        explain: '$V(\\lambda)$ normált, ezért a maximuma **1**.',
      },
      {
        id: 'lmax',
        prompt: 'd) Melyik hullámhosszon van a maximuma nappali látásnál?',
        placeholder: 'nm',
        hints: ['Sárgászöld fény.'],
        expected: { kind: 'number', value: 555, unit: 'nm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 507, unit: 'nm' }, msg: 'Az 507 nm az **éjszakai** (pálcikás) látás maximuma. Nappali látásnál 555 nm.' },
          { when: { kind: 'number', value: 700, unit: 'nm' }, msg: 'A 700 nm a látható tartomány vörös széle, ott $V$ már közel 0.' },
        ],
        explain: 'Nappali látásnál 555 nm-en (sárgászöld) van a maximum; a görbe harang alakú, kb. 400 és 700 nm között számottevő. Tengelyek: vízszintesen $\\lambda$ [nm], függőlegesen $V(\\lambda)$ 0-tól 1-ig.',
      },
    ],
    summary: `| kérdés | válasz |
|---|---|
| a) metamer | eltérő spektrum, azonos színérzet |
| b) fúziós frekvencia | kb. 50 Hz (45–60 Hz) |
| c) váltott sor | 50 félkép/s villogás 25 kép/s sávszélességgel |
| d) $V(\\lambda)$ | harang 400–700 nm, max. 1 az 555 nm-en |

**Csapda:** a váltott sor előnye nem a „gyorsabb felrakás”, hanem a villogás csökkenése változatlan sávszélesség mellett.`,
  },
  // ------------------------------------------------------------------ 11
  {
    id: 'tk08_11',
    exam: 'TK 8.11',
    topic: 'tk08',
    title: 'Milyen szín dominál? Y, Cb, Cr-ből',
    statement: `Milyen szín dominál a következő $Y$, $C_b$, $C_r$ adatokkal jellemzett képpontokban? ($C_b=B-Y$ és $C_r=R-Y$, a valóságban az arányossági tényező nem 1.)

- a) $0{,}220$, $-0{,}120$, $0{,}280$
- b) $0{,}182$, $0{,}118$, $0{,}118$`,
    source: 'Tankönyv 8. fejezet, 11. feladat · 5-ösöm 21. oldal (saját megoldás)',
    start: `Visszafelé számolsz: a színkülönbségi jelekből először $B=C_b+Y$ és $R=C_r+Y$ jön ki közvetlenül. A zöldet ezután $Y=0{,}3R+0{,}59G+0{,}11B$-ből fejezed ki. A végén nézd meg, melyik színjel a legnagyobb (vagy melyik kettő egyforma nagy).`,
    steps: [
      {
        id: 'a_rb',
        prompt: 'a) Mekkora a vörös színjel, $R$?',
        hints: ['$C_r=R-Y$, tehát $R=C_r+Y$.', '$R=0{,}280+0{,}220$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.06, unit: '' }, msg: 'Kivontad $Y$-t: $C_r-Y$. Mivel $C_r=R-Y$, ezért $R=C_r+Y$.' },
        ],
        explain: '**Képlet:** $R=C_r+Y$. **Behelyettesítés:** $0{,}280+0{,}220$. **Számolva:** $R=0{,}50$. Ugyanígy $B=C_b+Y=-0{,}120+0{,}220=0{,}10$.',
      },
      {
        id: 'a_b',
        prompt: 'a) Mekkora a kék színjel, $B$?',
        hints: ['$B=C_b+Y=-0{,}120+0{,}220$'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -0.34, unit: '' }, msg: 'Kivontad $Y$-t. $C_b=B-Y$-ből $B=C_b+Y$.' },
        ],
        explain: '$B=-0{,}120+0{,}220=0{,}10$.',
      },
      {
        id: 'g_kepl',
        prompt: 'Fejezd ki $G$-t $Y$, $R$ és $B$ segítségével!',
        hints: ['$Y=0{,}3R+0{,}59G+0{,}11B$, rendezd $G$-re.'],
        expected: { kind: 'formula', expr: '(Y - 0.3*R - 0.11*B)/0.59', vars: { Y: [0.2, 1], R: [0, 1], B: [0, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'Y - 0.3*R - 0.11*B', vars: { Y: [0.2, 1], R: [0, 1], B: [0, 1] } }, msg: 'Ez még csak $0{,}59G$. Osztani kell 0,59-cel.' },
        ],
        explain: '$G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$',
      },
      {
        id: 'a_g',
        prompt: 'a) Mekkora a zöld színjel, $G$?',
        hints: ['$G=(0{,}22-0{,}3\\cdot0{,}5-0{,}11\\cdot0{,}1)/0{,}59$'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.059, unit: '' }, msg: 'Ez $0{,}59G$. Még el kell osztani 0,59-cel.' },
        ],
        explain: `**Képlet:** $G=(Y-0{,}3R-0{,}11B)/0{,}59$

**Behelyettesítés:** $Y\\mapsto0{,}22$, $R\\mapsto0{,}5$, $B\\mapsto0{,}1$

**Számolva:** $G=(0{,}22-0{,}15-0{,}011)/0{,}59=0{,}059/0{,}59=0{,}10$

Ellenőrzés: $0{,}15+0{,}059+0{,}011=0{,}22$ ✓`,
      },
      {
        id: 'a_szin',
        prompt: 'a) Milyen szín dominál az $(R,G,B)=(0{,}5;\\ 0{,}1;\\ 0{,}1)$ képpontban?',
        hints: ['Melyik színjel a legnagyobb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'vörös', correct: true },
            { text: 'zöld', why: 'A zöld csak 0,1; a vörös 0,5.' },
            { text: 'bíbor', why: 'Bíborhoz a vörös és a kék egyforma nagy kellene; itt a kék csak 0,1.' },
            { text: 'kék', why: 'A $C_b$ negatív, vagyis a kék kisebb a világosságnál; a vörös dominál.' },
          ],
        },
        explain: '$(0{,}5;\\ 0{,}1;\\ 0{,}1)$: a **vörös** dominál (enyhén fakó vörös).',
      },
      {
        id: 'b_rb',
        prompt: 'b) Mekkora $R$ (és $B$) a második képpontban?',
        hints: ['$R=C_r+Y=0{,}118+0{,}182$, és ugyanannyi $B$ is, mert $C_b=C_r$.'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -0.064, unit: '' }, msg: 'Kivontad $Y$-t: $R=C_r+Y$.' },
        ],
        explain: '$R=B=0{,}118+0{,}182=0{,}30$, és $G=(0{,}182-0{,}09-0{,}033)/0{,}59=0{,}10$.',
      },
      {
        id: 'b_szin',
        prompt: 'b) Milyen szín dominál az $(R,G,B)=(0{,}3;\\ 0{,}1;\\ 0{,}3)$ képpontban?',
        hints: ['A vörös és a kék egyforma, a zöld kicsi. Mi a vörös + kék keverék neve?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'bíbor (lila)', correct: true },
            { text: 'sárga', why: 'Sárga = vörös + zöld. Itt a zöld kicsi, a vörös és a kék nagy.' },
            { text: 'kékeszöld', why: 'Kékeszöld = zöld + kék. Itt a zöld a legkisebb.' },
            { text: 'szürke', why: 'Szürkéhez $R=G=B$ kellene ($C_b=C_r=0$); itt a zöld kisebb.' },
          ],
        },
        explain: 'A vörös és a kék egyformán 0,3, a zöld 0,1: **bíbor (lila)**.',
      },
    ],
    summary: `| képpont | $(R;\\ G;\\ B)$ | szín |
|---|---|---|
| a) | $(0{,}5;\\ 0{,}1;\\ 0{,}1)$ | vörös |
| b) | $(0{,}3;\\ 0{,}1;\\ 0{,}3)$ | bíbor |

**Csapda:** $R=C_r+Y$ (hozzáadni kell), és $G$-nél ne felejtsd el a 0,59-es osztást.`,
  },
  // ------------------------------------------------------------------ 12
  {
    id: 'tk08_12',
    exam: 'TK 8.12',
    topic: 'tk08',
    title: 'Felcserélt Cb és Cr kábel',
    statement: `Egy TV a DVD-lejátszóval három vezetékpárral ($Y$, $C_b$, $C_r$) van összekötve, $C_b=B-Y$ és $C_r=R-Y$.

- a) Milyen színű lesz a menyasszony hófehér ruhája, ha a $C_b$ és a $C_r$ kábelt felcseréljük?
- b) Mely színélmények érzéketlenek a cserére?
- c) Hogyan változik a világosságérzet, ha eredetileg minden pixelre $C_b=+0{,}7$ és $C_r=-0{,}3$ volt?
- d) Milyen színérzetet kelt a képernyő, ha minden pixele $C_b=+0{,}7$, $C_r=-0{,}3$ és $Y=0{,}3$?
- e) Hogyan változik az eredetileg paprikavörös képernyő színérzete?`,
    source: 'Tankönyv 8. fejezet, 12. feladat · 5-ösöm 22. oldal (gépelt megoldás, javítva)',
    start: `A csere csak a két színkülönbségi jelet érinti, az $Y$ jó marad. Először nézd meg, mekkora $C_b$ és $C_r$ fehérnél (és általában mikor egyenlők), ez megválaszolja az a)–b)-t. A d)-ben visszaszámolsz: $B=C_b+Y$, $R=C_r+Y$, majd $G$ az $Y$ képletéből. Az e)-ben a tiszta vörös jeleit cseréld fel, és vedd észre, hogy a d) helyzetéhez jutsz.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Milyen színű lesz a hófehér ruha a csere után?',
        hints: ['Fehérnél $R=G=B=1$. Mekkora ekkor $C_b$ és $C_r$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'fehér marad', correct: true },
            { text: 'bíbor lesz', why: 'Fehérnél $C_b=C_r=0$: két nullát felcserélve semmi sem változik.' },
            { text: 'kék lesz', why: 'Ez a paprikavörössel történik (e). Fehérnél $C_b=C_r=0$, a csere hatástalan.' },
            { text: 'szürke lesz', why: 'Az $Y$ nincs felcserélve, a világosság marad 1, és a színkülönbségi jelek nullák: fehér marad.' },
          ],
        },
        explain: 'Fehérnél $R=G=B=1$, ezért $Y=1$ és $C_b=C_r=0$. A két nulla felcserélése nem változtat semmin: **fehér marad**.',
      },
      {
        id: 'b',
        prompt: 'b) Mely színekre hatástalan a csere?',
        hints: ['A csere akkor nem változtat, ha $C_b=C_r$. Írd ki: $B-Y=R-Y$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ahol a vörös és a kék egyforma ($R=B$)', correct: true },
            { text: 'Csak a szürkékre ($R=G=B$)', why: 'A szürkék jók, de nem csak ők: elég, ha $C_b=C_r$, azaz $R=B$; a zöldre és a bíborra is igaz.' },
            { text: 'Ahol a zöld nulla', why: '$C_b=C_r$-hez $B=R$ kell; a zöld értéke mindegy.' },
            { text: 'Egyik színre sem', why: 'A fehér (és minden $R=B$ szín) változatlan marad.' },
          ],
        },
        explain: '$C_b=C_r\\iff B-Y=R-Y\\iff R=B$: minden szín, amelyben a vörös és a kék egyforma (szürkék, zöld, bíbor…).',
      },
      {
        id: 'c',
        prompt: 'c) Hogyan változik a világosságérzet a csere után?',
        hints: ['Melyik jel viszi a világosságot, és azt felcserélték-e?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'nem változik', correct: true },
            { text: 'nő', why: 'A világosságot az $Y$ viszi, és az $Y$ kábelt nem cserélték fel.' },
            { text: 'csökken', why: 'Az $Y$ kábel jó helyen van, a TV ugyanazt a világossági jelet kapja.' },
            { text: 'feketére vált', why: 'A világossági jel nem változik, a kép nem sötétül el.' },
          ],
        },
        explain: 'Az $Y$ kábel nincs felcserélve, a TV ugyanazt a világossági jelet kapja: a világosságérzet **nem változik**.',
      },
      {
        id: 'd_r',
        prompt: 'd) $Y=0{,}3$, $C_b=0{,}7$, $C_r=-0{,}3$: mekkora $R$?',
        hints: ['$R=C_r+Y$, figyelj az előjelre!'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.6, unit: '' }, msg: 'Ez a gyűjtemény hibája: elhagyta a $C_r$ előjelét. $C_r=-0{,}3$, ezért $R=-0{,}3+0{,}3=0$.' },
        ],
        explain: '**Képlet:** $R=C_r+Y$. **Behelyettesítés:** $-0{,}3+0{,}3$. **Számolva:** $R=0$. Hasonlóan $B=C_b+Y=0{,}7+0{,}3=1$.',
      },
      {
        id: 'd_g',
        prompt: 'd) Mekkora $G$? ($R=0$, $B=1$, $Y=0{,}3$)',
        hints: ['$G=(Y-0{,}3R-0{,}11B)/0{,}59$', '$G=(0{,}3-0-0{,}11)/0{,}59$'],
        expected: { kind: 'number', value: 0.322, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 0.19, unit: '' }, msg: 'Ez $0{,}59G$. Még osztani kell 0,59-cel.' },
          { when: { kind: 'number', value: 0.017, unit: '' }, msg: '$R=0{,}6$-tal számoltál (a gyűjtemény hibája). $R=C_r+Y=0$, így $G=0{,}19/0{,}59$.' },
        ],
        explain: `**Képlet:** $G=(Y-0{,}3R-0{,}11B)/0{,}59$

**Behelyettesítés:** $Y\\mapsto0{,}3$, $R\\mapsto0$, $B\\mapsto1$

**Számolva:** $G=0{,}19/0{,}59\\approx0{,}32$`,
      },
      {
        id: 'd_szin',
        prompt: 'd) Milyen színérzetet kelt az $(R,G,B)=(0;\\ 0{,}32;\\ 1)$ képernyő?',
        hints: ['Melyik színjel dominál?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kék', correct: true },
            { text: 'lilás (bíbor)', why: 'Ez a gyűjtemény hibás válasza ($R=0{,}6$-tal). Helyesen $R=0$, tehát nincs benne vörös: kék.' },
            { text: 'zöld', why: 'A zöld csak 0,32, a kék 1: a kék dominál.' },
            { text: 'vörös', why: '$R=0$: vörös egyáltalán nincs benne.' },
          ],
        },
        explain: '$(0;\\ 0{,}32;\\ 1)$: **kék** (enyhén zöldes kék).',
      },
      {
        id: 'e_cr',
        prompt: 'e) Mekkora a tiszta (paprika)vörös $(1;\\ 0;\\ 0)$ $C_r$ jele a csere előtt?',
        hints: ['$Y=0{,}3$, $C_r=R-Y=1-0{,}3$'],
        expected: { kind: 'number', value: 0.7, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -0.3, unit: '' }, msg: 'Ez a $C_b=B-Y=0-0{,}3$. A $C_r=R-Y=1-0{,}3$.' },
        ],
        explain: '$Y=0{,}3$, $C_b=0-0{,}3=-0{,}3$, $C_r=1-0{,}3=0{,}7$. Csere után $C_b=0{,}7$, $C_r=-0{,}3$: pontosan a d) rész jelei.',
      },
      {
        id: 'e_szin',
        prompt: 'e) Milyen színűnek látszik a csere után az eredetileg paprikavörös képernyő?',
        hints: ['Csere után a TV $C_b=0{,}7$, $C_r=-0{,}3$, $Y=0{,}3$ jeleket kap. Hol láttál már ilyet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kék', correct: true },
            { text: 'vörös marad', why: 'Vörösnél $C_b\\ne C_r$ ($R\\ne B$), ezért a csere megváltoztatja a színt.' },
            { text: 'bíbor', why: 'A csere utáni jelek a d) részéi, abból $(0;\\ 0{,}32;\\ 1)$ jön ki, ez kék.' },
            { text: 'fehér', why: 'A világosság nem változik ($Y=0{,}3$), és a színkülönbségi jelek nem nullák.' },
          ],
        },
        explain: 'Csere után a jelek $C_b=0{,}7$, $C_r=-0{,}3$, $Y=0{,}3$, ez a d) helyzete: a paprikavörös **kék** lesz (azonos világossággal).',
      },
    ],
    summary: `- a) fehér marad ($C_b=C_r=0$); b) minden szín, ahol $R=B$; c) a világosság nem változik.
- d) $(R;\\ G;\\ B)=(0;\\ 0{,}32;\\ 1)$: kék; e) a paprikavörös kék lesz.

**Csapda:** $C_r=-0{,}3$ előjele (a gyűjtemény $R=0{,}6$-ot és „lilás” színt írt).`,
  },
  // ------------------------------------------------------------------ 13
  {
    id: 'tk08_13',
    exam: 'TK 8.13',
    topic: 'tk08',
    title: 'A hangerőszabályozás dilemmája',
    statement: `- a) Miért változik meg a hallásélmény, ha egy potencióméterrel lehalkítjuk a rádiót?
- b) Mennyivel kell csökkenteni a hangnyomásszintet 1 kHz-en, 200, 100 és 30 Hz-en, hogy 80 phonról mindenütt 40 phonra jussunk?
- c) Hogyan működik a fiziológiai hangerőszabályozás, és mi vele a gond?`,
    source: 'Tankönyv 8. fejezet, 13. feladat · TMIT gyakorlat P.7.2 és videó',
    start: `Az egyenlő hangosságú (Fletcher–Munson) görbék **nem párhuzamosak**: mély hangoknál összefutnak, ott kevesebb dB jelent ugyanannyi phont. A potencióméter viszont minden frekvencián ugyanannyi dB-lel csillapít. A b)-ben 1 kHz-en számolhatsz (phon = dB), a többi frekvencián a grafikonról kell leolvasni. Utána számold ki, mennyi kiemelés kell a mélyeken.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Miért változik meg a hangkép lehalkításkor?',
        hints: ['Mit csinál a potencióméter a frekvenciákkal, és milyenek az izofon görbék?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az izofon görbék nem párhuzamosak, a mélyek elvesznek', correct: true },
            { text: 'A potencióméter a magasakat jobban csillapítja', why: 'A potencióméter frekvenciafüggetlen: minden frekvencián ugyanannyi dB-lel csillapít.' },
            { text: 'Halkan a fül érzékenyebb a mélyekre', why: 'Fordítva: halk szinten a mélyekre különösen érzéketlen a fül, ezért ezek elvesznek.' },
            { text: 'Lehalkításkor a hang torzul', why: 'A lineáris csillapítás nem torzít. A változás oka a fül szintfüggő frekvenciamenete.' },
          ],
        },
        explain: 'A potencióméter minden frekvencián ugyanannyi dB-lel csillapít. 1 kHz-en 10 dB éppen 10 phon, 100 Hz-en ennél több phon, sőt a halk összetevők a küszöb alá kerülnek. Ezért elvesznek a mélyek (és kisebb mértékben a magasak).',
      },
      {
        id: 'd1k',
        prompt: 'b) Mennyi csillapítás kell 1 kHz-en 80 phonról 40 phonra?',
        hints: ['1 kHz-en phon = dB.', '$D=80-40$'],
        expected: { kind: 'number', value: 40, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'A phonok aránya (80/40 = 2) nem 3 dB-es csökkentést jelent: 1 kHz-en a phonkülönbség egyenlő a dB-különbséggel, $80-40$.' },
        ],
        explain: '**Képlet:** $D(1\\ \\mathrm{kHz})=L_{N1}-L_{N2}$. **Behelyettesítés:** $80-40$. **Számolva:** $40\\ \\mathrm{dB}$.',
      },
      {
        id: 'd100',
        prompt: 'b) 100 Hz-en a szükséges csillapítás (a videó leolvasása szerint) mekkora a 40 dB-hez képest?',
        hints: ['Mély hangoknál a görbék összefutnak: ott kevesebb dB jelent ugyanannyi phont.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kisebb, kb. 20 dB', correct: true },
            { text: 'ugyanannyi, 40 dB', why: 'Ez csak párhuzamos görbéknél lenne így. Mély hangon a görbék összefutnak.' },
            { text: 'nagyobb, kb. 60 dB', why: 'Fordítva: mély hangon kevesebb dB-változás is 40 phon változást okoz.' },
            { text: 'kb. 80 dB', why: 'A 80 a kiinduló phonérték, nem a csillapítás.' },
          ],
        },
        explain: 'Leolvasva: $D(200)\\approx28\\ \\mathrm{dB}$, $D(100)\\approx20\\ \\mathrm{dB}$, $D(30)\\approx10\\ \\mathrm{dB}$ (néhány dB pontatlansággal). Mélyen **kevesebb** csillapítás kell.',
      },
      {
        id: 'e30',
        prompt: 'b) A potencióméter 30 Hz-en is 40 dB-t csillapít, de csak $D(30)=10\\ \\mathrm{dB}$ kellene. Hány dB kiemelés kell 30 Hz-en?',
        hints: ['$E=40-10$'],
        expected: { kind: 'number', value: 30, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'dB' }, msg: 'Nem összeadni kell: a kiemelés a potencióméter csillapításának és a szükséges csillapításnak a **különbsége**, $40-10$.' },
        ],
        explain: '$E(30\\ \\mathrm{Hz})=40-10=30\\ \\mathrm{dB}$.',
      },
      {
        id: 'szorzo',
        prompt: 'b) Hányszoros teljesítményt jelent ez a 30 dB-es kiemelés?',
        hints: ['Teljesítményre $10\\lg$: $10^{30/10}$.'],
        expected: { kind: 'number', value: 1000, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 31.62, unit: '' }, msg: 'Ez $10^{30/20}$, a feszültség- (nyomás-) arány. A teljesítményarány $10^{30/10}$.' },
        ],
        explain: '**Képlet:** $P_2/P_1=10^{E/10}$. **Behelyettesítés:** $E\\mapsto30\\ \\mathrm{dB}$. **Számolva:** $1000$-szeres teljesítmény kell a mélyekből.',
      },
      {
        id: 'c',
        prompt: 'c) Mi a fiziológiai hangerőszabályozó fő gondja?',
        hints: ['A szabályzó a szabályzó **állásából** következtet a hangosságra. Tudja-e, mekkora a szint a hallgatónál?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem ismeri a valódi szintet a hallgatónál', correct: true },
            { text: 'Nagy hangerőnél túl sok mélyet emel ki', why: 'Kb. 80 phon felett nem kompenzál, ott nincs is erre szükség.' },
            { text: 'Csak a magasakat tudja kiemelni', why: 'Fordítva: főleg a mélyeket emeli ki (40 phon körül 20–30 dB-lel), a magasakat enyhébben.' },
            { text: 'Teljesen fázishű, ezért drága', why: 'A plusz szűrő éppen **fázishibát** okoz; ez a második gond.' },
          ],
        },
        explain: 'A szabályzó állásától függően kiemeli a mélyeket (és enyhébben a magasakat), kb. 80 phon felett nem kompenzál. Gond: a szűrő fázishibát okoz, és kalibráció nélkül nem tudja, mekkora a szint a hallgató helyén (nem ismeri a hangsugárzó érzékenységét és a távolságot).',
      },
    ],
    summary: `| $f$ | 1 kHz | 200 Hz | 100 Hz | 30 Hz |
|---|---|---|---|---|
| $D$ (80→40 phon) | 40 dB | 28 dB | 20 dB | 10 dB |

30 Hz-en 30 dB (1000-szeres teljesítmény) kiemelés kell. A fiziológiai szabályzó szintfüggő mélykiemelés, de kalibrálni kellene.

**Csapda:** a görbék nem párhuzamosak; teljesítményarányra $10^{E/10}$.`,
  },
  // ------------------------------------------------------------------ 14
  {
    id: 'tk08_14',
    exam: 'TK 8.14',
    topic: 'tk08',
    title: 'A zaj pszofometrikus értékelése',
    statement: `- a) Miért nem jellemzi a jel-zaj viszony a hangjel minőségromlását, ha például egy 100 és 300 Hz közötti, illetve egy 1000 Hz körüli (a videóban 5 és 8 kHz közötti) zaj egyaránt 30 dB jel-zaj viszonyt ad?
- b) Mi a pszofometrikus zajteljesítmény és a pszofometrikus szűrő?
- c) Milyen szabványos súlyozásokat ismerünk?`,
    source: 'Tankönyv 8. fejezet, 14. feladat · TMIT gyakorlat P.7.3 és videó',
    start: `A fül érzékenysége frekvenciafüggő, a zajteljesítmény viszont nem „tudja”, hol van a spektrumban. A pszofometrikus értékelés ezért minden zajösszetevőt a **zavaró hatása szerint** súlyoz, és csak utána összegez. A számpéldában az A súlyozás 100 Hz-en −19,1 dB: a súlyozott zaj ennyivel kisebb, a súlyozott jel-zaj viszony ennyivel nagyobb.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Miért nem elég a súlyozatlan jel-zaj viszony?',
        hints: ['Ugyanakkora zajteljesítmény 100 Hz-en és 1 kHz-en: egyformán zavar?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem veszi figyelembe, hol van a zaj a spektrumban', correct: true },
            { text: 'Mert dB-ben adják meg, nem lineárisan', why: 'A dB csak skála; a baj az, hogy a teljesítmény nem veszi figyelembe a fül frekvenciafüggését.' },
            { text: 'Mert a mély zaj mindig jobban zavar', why: 'Fordítva: a 100 Hz körüli zajt alig halljuk, az 1 kHz körülit jól.' },
            { text: 'Mert a zaj teljesítménye nem mérhető', why: 'Mérhető; csak a zavaró hatást nem jellemzi jól.' },
          ],
        },
        explain: 'A teljesítmény nem tudja, hol van a spektrumban a zaj. A 100 Hz körüli zajt alig halljuk, az 1 kHz körülit és a néhány kHz-est jól, pedig a jel-zaj viszony ugyanaz.',
      },
      {
        id: 'b',
        prompt: 'b) Melyik a pszofometrikus zajteljesítmény képlete ($s_z$: a zaj spektrális sűrűsége, $W$: a súlyozás dB-ben)?',
        hints: ['A súlyozás dB-ben van, a teljesítménysűrűséget lineáris tényezővel kell szorozni.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P_{zp}=\\int s_z(f)\\,10^{W(f)/10}\\,df$', correct: true },
            { text: '$P_{zp}=\\int s_z(f)\\,W(f)\\,df$', why: 'A $W(f)$ dB-ben van megadva; előbb lineáris teljesítménytényezővé kell alakítani: $10^{W/10}$.' },
            { text: '$P_{zp}=\\int s_z(f)\\,10^{W(f)/20}\\,df$', why: 'Teljesítménysűrűséget súlyozunk, ezért $10^{W/10}$, nem $10^{W/20}$.' },
            { text: '$P_{zp}=\\int s_z(f)\\,df+W$', why: 'A súlyozás frekvenciánként más, ezért az integrálon **belül**, szorzóként kell.' },
          ],
        },
        explain: 'Minden összetevőt a zavaró hatása szerint súlyozunk, majd összegzünk: $P_{zp}=\\int s_z(f)\\,10^{W(f)/10}\\,df$. Ezt a súlyozást megvalósító szűrő a **pszofometrikus szűrő**.',
      },
      {
        id: 'sp100',
        prompt: 'b) A 30 dB jel-zaj viszonyú 100 Hz-es keskeny zajnál ($W(100)=-19{,}1\\ \\mathrm{dB}$, a jel 1 kHz-es) mekkora a súlyozott jel-zaj viszony?',
        hints: ['A súlyozás a zajt 19,1 dB-lel csökkenti, a jelet (1 kHz, $W=0$) nem.', '$S_p=30-(-19{,}1)$'],
        expected: { kind: 'number', value: 49.1, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 10.9, unit: 'dB' }, msg: 'Előjelhiba: a súlyozás a **zajt** csökkenti, így a jel-zaj viszony nő: $30-(-19{,}1)=49{,}1$.' },
        ],
        explain: `**Képlet:** $S_p=S-W(f_z)$

**Behelyettesítés:** $S\\mapsto30\\ \\mathrm{dB}$, $W(100)\\mapsto-19{,}1\\ \\mathrm{dB}$

**Számolva:** $S_p=49{,}1\\ \\mathrm{dB}$ (1 kHz-es zajnál marad 30 dB)

A mély zaj tehát 19,1 dB-lel kevésbé zavar.`,
      },
      {
        id: 'a_phon',
        prompt: 'c) Hány phonos izofon görbén alapul az A súlyozás (dBA)?',
        hints: ['Az A súlyozás a halk–közepes szintek (környezeti zaj) mérésére készült.'],
        expected: { kind: 'number', value: 40, unit: 'phon', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'phon' }, msg: 'A 100 phonos görbén a **C** súlyozás alapul (nagy szintekre, laposabb).' },
        ],
        explain: 'Az A súlyozás a 40 phonos görbe alapján készült, jele dBA, környezeti zajok mérésére.',
      },
      {
        id: 'c',
        prompt: 'c) Melyik párosítás hibás?',
        hints: ['A: 40 phon; C: 100 phon, laposabb; D: repülőgépzaj; Z: nincs súlyozás; ITU-R 468: véletlen zaj.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Z súlyozás: a 100 phonos görbe alapján', correct: true },
            { text: 'D súlyozás: repülőgépzajra', why: 'Ez helyes: a D-t repülőgépzajra készítették, ma már az A váltja.' },
            { text: 'C súlyozás: nagy szintekre, laposabb', why: 'Ez helyes: a C a 100 phonos görbén alapul, nagy szintek és csúcsok mérésére.' },
            { text: 'ITU-R 468: véletlenszerű zajokra', why: 'Ez helyes: véletlenszerű hangfrekvenciás zajok mérésére való.' },
          ],
        },
        explain: 'A Z súlyozás azt jelenti, hogy **nincs** súlyozás. A 100 phonos görbén a C alapul.',
      },
    ],
    summary: `- a) A jel-zaj viszony nem veszi figyelembe a fül frekvenciafüggését.
- b) $P_{zp}=\\int s_z(f)\\,10^{W(f)/10}\\,df$; a példában a 100 Hz-es zajra $S_p=49{,}1\\ \\mathrm{dB}$, az 1 kHz-esre 30 dB.
- c) A (40 phon, dBA), C (100 phon), D (repülőgép), Z (nincs), ITU-R 468.

**Csapda:** a súlyozás a zajt csökkenti, tehát a súlyozott jel-zaj viszony nő.`,
  },
  // ------------------------------------------------------------------ 15
  {
    id: 'tk08_15',
    exam: 'TK 8.15',
    topic: 'tk08',
    title: 'Színösszegzés, láthatóság',
    statement: 'Milyen arányban kell a CIE zöld és kék alapszínét összeadni, hogy azonos világosságérzetet keltő, különböző színezetű enciánokat állítsunk elő? Az azonos világosságérzetet keltő efféle keverékek közül melyiknek az előállítása igényli a legkisebb teljesítményt? Mi a domináns hullámhossza annak a színnek, amelynél ez a keverék minimális színtartalmú?',
    source: 'Tankönyv 8. fejezet, 15. feladat · TMIT gyakorlat P.7.5 és videó',
    start: `A világosság lineáris: $Y=0{,}59G+0{,}11B$. Legyen a keverék világossága 1, és ennek $\\alpha$ részét adja a kék, $1-\\alpha$ részét a zöld; ebből $B$ és $G$ kifejezhető. A teljesítmény a két mennyiség összege (egyforma hatásfokú források). A színtartalomhoz a színdiagramon szerkeszts: a keverék a $GB$ szakaszon mozog, és a fehérponttól mért relatív távolság ott a legkisebb, ahol a patkó érintője párhuzamos $GB$-vel.`,
    steps: [
      {
        id: 'b_kepl',
        prompt: 'Egységnyi világosságnál a kék adja a világosság $\\alpha$ részét. Mennyi kék kell? Írd fel $B$-t (az $\\alpha$-t `alpha`-ként írd)!',
        hints: ['A kék világossághoz adott része $0{,}11B$.', '$0{,}11B=\\alpha$'],
        expected: { kind: 'formula', expr: 'alpha/0.11', vars: { alpha: [0, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: '0.11*alpha', vars: { alpha: [0, 1] } }, msg: 'Fordítva: $0{,}11B=\\alpha$-ból $B=\\alpha/0{,}11$. Kevés kék kevés világosságot ad, ezért **sok** kék kell.' },
        ],
        explain: '$B=\\dfrac{\\alpha}{0{,}11}\\approx9{,}09\\,\\alpha$, és ugyanígy $G=\\dfrac{1-\\alpha}{0{,}59}\\approx1{,}69(1-\\alpha)$.',
      },
      {
        id: 'b05',
        prompt: '$\\alpha=0{,}5$ esetén mennyi zöld kell? ($G=(1-\\alpha)/0{,}59$)',
        hints: ['$G=0{,}5/0{,}59$'],
        expected: { kind: 'number', value: 0.847, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 4.545, unit: '' }, msg: 'Ez a kék mennyisége ($0{,}5/0{,}11$). A zöld: $0{,}5/0{,}59$.' },
          { when: { kind: 'number', value: 0.295, unit: '' }, msg: 'Szoroztál 0,59-cel; osztani kell: $0{,}59G=0{,}5$.' },
        ],
        explain: '$G=0{,}5/0{,}59\\approx0{,}85$, míg $B=0{,}5/0{,}11\\approx4{,}55$. Ugyanannyi világossághoz kb. 5,4-szer több kék kell, mint zöld.',
      },
      {
        id: 'minp',
        prompt: 'Melyik $\\alpha$ mellett a legkisebb a teljesítmény ($B+G=1{,}69+7{,}40\\,\\alpha$)?',
        hints: ['Az összeg $\\alpha$-ban növekvő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha=0$: tiszta zöld', correct: true },
            { text: '$\\alpha=1$: tiszta kék', why: 'A kékből 9,09 egység kell az egységnyi világossághoz, ez a **legdrágább**.' },
            { text: '$\\alpha=0{,}5$: egyenlő világosság-arány', why: 'Az összeg $\\alpha$-ban lineárisan nő, nincs belső minimuma; a minimum az $\\alpha=0$ végpont.' },
            { text: 'mindegyik ugyanannyi', why: 'Nem: a szem a zöldre sokkal érzékenyebb, ezért a zöld olcsóbban ad világosságot.' },
          ],
        },
        explain: '$B+G=9{,}09\\alpha+1{,}69(1-\\alpha)=1{,}69+7{,}40\\alpha$, ez $\\alpha=0$-nál minimális: **tiszta zöld**, mert arra a legérzékenyebb a szem.',
      },
      {
        id: 'lambda',
        prompt: 'Mekkora a minimális színtartalmú keverék domináns hullámhossza (a szerkesztés szerint)?',
        placeholder: 'nm',
        hints: ['A $GB$-vel párhuzamos érintő a patkót a zöld tartományban érinti.', 'Az érintési pont kb. 500 és 520 nm között van.'],
        expected: { kind: 'number', value: 510, unit: 'nm', tol: 0.03 },
        mistakes: [
          { when: { kind: 'number', value: 555, unit: 'nm' }, msg: 'Az 555 nm a láthatósági függvény maximuma, nem ez a kérdés. Itt grafikus szerkesztés kell: a $GB$-vel párhuzamos érintő érintési pontja.' },
        ],
        explain: 'A $P$ pont a $GB$ szakaszon jár. Az $EP/ES$ arány ott a legkisebb, ahol a színpatkó érintője párhuzamos $GB$-vel; az érintési pont $\\lambda_d\\approx510\\ \\mathrm{nm}$.',
      },
      {
        id: 'dom',
        prompt: 'Mit jelent a domináns hullámhossz?',
        hints: ['Szerkesztés a színdiagramon a fehérpontból ($E$) kiindulva.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az $E$-ből $P$-n át húzott egyenes és a patkó metszéspontja', correct: true },
            { text: 'A keverék legnagyobb energiájú hullámhossza', why: 'Ez a videó téves állítása. A domináns hullámhossz geometriai szerkesztés eredménye a színdiagramon.' },
            { text: 'A láthatósági függvény maximumának helye', why: 'Ez mindig 555 nm (nappal), független a színtől.' },
            { text: 'A két alapszín hullámhosszának átlaga', why: 'A színkeverés nem a hullámhosszak átlagolása; a domináns hullámhosszt a színdiagramon kell szerkeszteni.' },
          ],
        },
        explain: 'A domináns hullámhossz: az $E$ fehérpontból a $P$ színponton át húzott egyenes a színpatkót ennél a spektrálszínnél metszi. A színtartalom $p=EP/ES$ (FCC alapszínekkel kb. 46 %, CIE RGB-vel kb. 31 %; a forrás 25 %-a téves).',
      },
    ],
    summary: `- $B=\\alpha/0{,}11=9{,}09\\alpha$, $G=(1-\\alpha)/0{,}59=1{,}69(1-\\alpha)$.
- A legkisebb teljesítmény: $\\alpha=0$, tiszta zöld.
- Minimális színtartalom: $\\lambda_d\\approx510\\ \\mathrm{nm}$.

**Csapda:** a domináns hullámhossz nem a „legnagyobb energiájú” hullámhossz, hanem szerkesztés eredménye.`,
  },
  // ------------------------------------------------------------------ 16
  {
    id: 'tk08_16',
    exam: 'TK 8.16',
    topic: 'tk08',
    title: 'Hallás és hangosság: kiegészítő kérdések',
    statement: `- a) Hogyan kapcsolódik a hangteljesítmény, az intenzitás és a hangnyomás? Mekkora nyomás a 94 dB?
- b) Mi a hangsugárzó hatásfoka és érzékenysége?
- c) Miért a 3 és 5 kHz közötti tartományban a legérzékenyebb a hallásunk?
- d) Miért lehet előnyös, hogy a mély hangokra érzéketlenebb?
- e) Miért kb. 200 ms a hallás időállandója?
- f) Milyen pontosan érzékeljük egy szinusz magasságát, és hány zenei hangot különböztetünk meg másodpercenként?
- g) Mekkora a zenei dinamika, és hogyan hat a felhangtartalom a hangosságra?`,
    source: 'Tankönyv 8. fejezet, 16. feladat · „Hallás és hangosság, extra gyakorlat” videó',
    start: `Vegyes kérdéssor. a) A nyomást a szintből $p=p_0\\cdot10^{L/20}$ adja. b) Az érzékenységet 1 W-nak megfelelő bemenő jellel mérik: számold ki, mekkora teljesítmény jut a 8 Ω-os hangszóróra 2,83 V-tal. c) A hallójáratot egyik végén zárt csőnek (negyedhullámú rezonátornak) tekintheted. A többi kérdés fogalmi.`,
    steps: [
      {
        id: 'p94',
        prompt: 'a) Mekkora a 94 dB-es hangnyomásszinthez tartozó hangnyomás? (pascalban, csak a számot írd)',
        placeholder: 'Pa',
        hints: ['$p=p_0\\cdot10^{L/20}$, $p_0=20\\ \\mu\\mathrm{Pa}$.', '$p=20\\cdot10^{-6}\\cdot10^{94/20}$'],
        expected: { kind: 'number', value: 1.0, unit: 'Pa', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 50119, unit: 'Pa' }, msg: '$10^{94/10}$-zel számoltál (teljesítményarány). Nyomásra $10^{94/20}$.' },
        ],
        explain: `**Képlet:** $p=p_0\\cdot10^{L/20}$

**Behelyettesítés:** $p_0\\mapsto20\\cdot10^{-6}\\ \\mathrm{Pa}$, $L\\mapsto94\\ \\mathrm{dB}$

**Számolva:** $p\\approx1{,}0\\ \\mathrm{Pa}$

Ezért kalibrálják a mikrofonokat 94 dB-lel: ez éppen 1 Pa. Az intenzitás pontforrásnál $I=P_h/(4\\pi r^2)$.`,
      },
      {
        id: 'u283',
        prompt: 'b) Mekkora teljesítmény jut egy 8 Ω-os hangsugárzóra 2,83 V effektív feszültséggel?',
        hints: ['$P=U^2/R$', '$2{,}83^2/8$'],
        expected: { kind: 'number', value: 1.0, unit: 'W', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.354, unit: 'W' }, msg: 'Ez $U/R$ (áram, A-ben). A teljesítmény $U^2/R$.' },
        ],
        explain: '**Képlet:** $P=U^2/R_t$. **Behelyettesítés:** $U\\mapsto2{,}83\\ \\mathrm{V}$, $R_t\\mapsto8\\ \\Omega$. **Számolva:** $P\\approx1\\ \\mathrm{W}$. Innen a szokásos 2,83 V: az érzékenység 1 W-nak megfelelő jellel, 1 m-en, süket térben mért szint.',
      },
      {
        id: 'hatasfok',
        prompt: 'b) Nagyjából mekkora egy dinamikus hangszóró hatásfoka (akusztikai/villamos teljesítmény)?',
        hints: ['A betáplált teljesítmény túlnyomó része hővé alakul.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. 1–2 %', correct: true },
            { text: 'kb. 50 %', why: 'Ez jóval több a valóságosnál: a dinamikus hangszórók nagyon rossz hatásfokúak.' },
            { text: 'kb. 90 %', why: 'Ilyen hatásfoka egy transzformátornak lehet, hangszórónak nem.' },
            { text: 'kb. 0,001 %', why: 'Ennyire rossz azért nem: a jellemző érték 1–2 %.' },
          ],
        },
        explain: 'Dinamikus hangszórónál a hatásfok 1–2 %: a villamos teljesítmény nagy része hővé alakul.',
      },
      {
        id: 'fr',
        prompt: 'c) Mekkora a 2,5 cm hosszú hallójárat (egyik végén zárt cső) rezonanciafrekvenciája? ($c=343\\ \\mathrm{m/s}$)',
        hints: ['Negyedhullámú rezonátor: $l=\\lambda/4$.', '$f_r=c/(4l)=343/(4\\cdot0{,}025)$'],
        expected: { kind: 'number', value: 3430, unit: 'Hz', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 6860, unit: 'Hz' }, msg: 'Ez a mindkét végén nyitott (félhullámú) csőé, $c/(2l)$. A hallójárat egyik végén zárt (dobhártya): $c/(4l)$.' },
          { when: { kind: 'number', value: 13720, unit: 'Hz' }, msg: 'Ez $c/l$. Negyedhullámú rezonátornál $l=\\lambda/4$, tehát $f=c/(4l)$.' },
        ],
        explain: `**Képlet:** $f_r=\\dfrac{c_h}{4l}$

**Behelyettesítés:** $c_h\\mapsto343\\ \\mathrm{m/s}$, $l\\mapsto0{,}025\\ \\mathrm{m}$

**Számolva:** $f_r=3430\\ \\mathrm{Hz}\\approx3{,}4\\ \\mathrm{kHz}$

A hallójárat ezt a sávot felerősíti, ezért vagyunk 3–5 kHz-en a legérzékenyebbek.`,
      },
      {
        id: 'mely',
        prompt: 'd) Miért előnyös, hogy a mély hangokra érzéketlenebb a fülünk?',
        hints: ['Milyen mély hangú zajok vesznek körül állandóan?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem halljuk a testünk zajait és a szél moraját', correct: true },
            { text: 'Így a beszéd mély hangjai jobban érthetők', why: 'A beszéd érthetősége főleg a középső és magasabb sávon múlik; az érzéketlenség a mélyekre nem ezt segíti.' },
            { text: 'Így kevesebb energiát fogyaszt a fül', why: 'A fül passzív érzékelő; az előny a zavaró zajok elnyomása.' },
            { text: 'Így jobban halljuk a zenét', why: 'Épp a zenében veszítünk mélyeket halk szinten (13. feladat); az előny máshol van.' },
          ],
        },
        explain: 'Nem halljuk folyamatosan a saját testünk zajait (szívverés, véráram, izmok, lépés) és a szél morajlását.',
      },
      {
        id: 'ido',
        prompt: 'e) Mi a következménye, hogy a hallás kb. 200 ms ideig összegzi az energiát?',
        hints: ['Rövid hangnál kevesebb energia gyűlik össze az összegzési idő alatt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy rövid hanghoz nagyobb szint kell', correct: true },
            { text: 'A 200 ms-nál rövidebb hangot nem halljuk', why: 'Halljuk, csak nagyobb szint kell hozzá, mert kevesebb energia gyűlik össze.' },
            { text: 'Másodpercenként legfeljebb 5 hangot hallunk', why: 'Egymás utáni zenei hangból kb. 10–20 különíthető el másodpercenként (f) kérdés).' },
            { text: 'A tartós hang egyre hangosabb lesz', why: 'Az összegzés kb. 200 ms után telítődik, utána a hangosság nem nő tovább.' },
          ],
        },
        explain: 'A hallórendszer kb. 200 ms-ig összegzi az energiát: a halk, tartós hang is észlelhető, a rövid hanghoz viszont nagyobb szint kell.',
      },
      {
        id: 'arnyalat',
        prompt: 'g) Egy dinamikai árnyalat kb. 6 dB. Hány árnyalatot ad egy hangszer 30 dB-es dinamikája?',
        hints: ['$30/6$'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 180, unit: '' }, msg: 'Osztani kell, nem szorozni: $30\\ \\mathrm{dB}/6\\ \\mathrm{dB}$.' },
        ],
        explain: '$30/6=5$ árnyalat (36 dB-nél 6). Egy zenekar dinamikája 80–90 dB is lehet. A torzítás felhangjai az érzékenyebb sávba esnek, ezért több teljesítmény nélkül is hangosabbnak halljuk őket.',
      },
    ],
    summary: `| kérdés | válasz |
|---|---|
| a) 94 dB | $p\\approx1\\ \\mathrm{Pa}$ |
| b) | hatásfok 1–2 %; érzékenység 1 m-en, 2,83 V (= 1 W 8 Ω-on) |
| c) | negyedhullámú rezonancia: $343/(4\\cdot0{,}025)\\approx3{,}4\\ \\mathrm{kHz}$ |
| d) | a test zajait, a szelet nem halljuk |
| e) | 200 ms energiaösszegzés: rövid hanghoz nagyobb szint kell |
| f) | néhány ezrelék magasság; 10–20 hang/s |
| g) | árnyalat 5–6 dB; felhangok → hangosabb |

**Csapda:** nyomásra $10^{L/20}$; zárt csőnél $c/(4l)$.`,
  },
  // ------------------------------------------------------------------ 17
  {
    id: 'tk08_17',
    exam: 'TK 8.17',
    topic: 'tk08',
    title: 'Színezet és telítettség: FCC alapszínek',
    statement: 'A CIE színdiagram segítségével határozzuk meg az FCC szabvány szerinti alapszínek (a televíziózásban használt alapszínek) domináns hullámhosszát és színtartalmát! A számolás során szemléltessük a színkoordináták származtatását! Fehérnek érzékeljük-e a három alapszín azonos súlyokkal képzett eredőjét?',
    source: 'Tankönyv 8. fejezet, 17. feladat · TMIT gyakorlat P.7.4 (Infokom jegyzet 53–54. o.)',
    start: `Az FCC $R,G,B$ súlyokból a CIE $X,Y,Z$ összetevőket egy mátrix adja:
$$\\begin{pmatrix}X\\\\Y\\\\Z\\end{pmatrix}=\\begin{pmatrix}0{,}61&0{,}17&0{,}2\\\\0{,}3&0{,}59&0{,}11\\\\0&0{,}07&1{,}12\\end{pmatrix}\\begin{pmatrix}R\\\\G\\\\B\\end{pmatrix}$$
Egy alapszínnél egy súly 1, a többi 0: a mátrix egy **oszlopát** kapod. A színkoordinátát úgy kapod, hogy az összetevőket az összegükkel osztod (vetítés az $X+Y+Z=1$ síkra). A domináns hullámhosszt és a színtartalmat a diagramról olvasod le az $E$ fehérponton át húzott egyenessel. A végén add össze a három oszlopot.`,
    steps: [
      {
        id: 'oszlop',
        prompt: 'Mit kapunk a vörös alapszínre ($R=1$, $G=B=0$) az $(X,Y,Z)$ összetevőkre?',
        hints: ['Szorozd meg a mátrixot az $(1,0,0)$ vektorral.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'a mátrix első oszlopát: $(0{,}61;\\ 0{,}3;\\ 0)$', correct: true },
            { text: 'a mátrix első sorát: $(0{,}61;\\ 0{,}17;\\ 0{,}2)$', why: 'Mátrix-szor-vektornál az $(1,0,0)$ az első **oszlopot** választja ki, nem a sort.' },
            { text: '$(1;\\ 0;\\ 0)$', why: 'Az FCC és a CIE alapszínek különböznek, ezért kell az átszámítás; az eredmény a mátrix oszlopa.' },
            { text: '$(0{,}3;\\ 0{,}59;\\ 0{,}11)$', why: 'Ez a mátrix második sora (a világosság súlyai), nem a vörös alapszín összetevői.' },
          ],
        },
        explain: 'Az alapszíneknél egy súly 1, a többi 0, ezért a mátrix oszlopait kapjuk: vörös $(0{,}61;\\ 0{,}30;\\ 0)$, zöld $(0{,}17;\\ 0{,}59;\\ 0{,}07)$, kék $(0{,}20;\\ 0{,}11;\\ 1{,}12)$.',
      },
      {
        id: 'x_kepl',
        prompt: 'Írd fel az $x$ színkoordinátát $X$, $Y$, $Z$ segítségével!',
        hints: ['Vetítés az $X+Y+Z=1$ síkra: oszd el az összeggel.'],
        expected: { kind: 'formula', expr: 'X/(X+Y+Z)', vars: { X: [0.1, 1], Y: [0.1, 1], Z: [0.1, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'X/(X+Y)', vars: { X: [0.1, 1], Y: [0.1, 1], Z: [0.1, 1] } }, msg: 'Mindhárom összetevő összegével kell osztani: $X+Y+Z$.' },
        ],
        explain: '$x=\\dfrac{X}{X+Y+Z}$, $y=\\dfrac{Y}{X+Y+Z}$: az origóból húzott egyenes döfi az $X+Y+Z=1$ síkot, a döféspontot vetítjük az $XY$ síkra.',
      },
      {
        id: 'xr',
        prompt: 'Mekkora a vörös alapszín $x$ koordinátája?',
        hints: ['$X=0{,}61$, összeg $0{,}61+0{,}30+0=0{,}91$.'],
        expected: { kind: 'number', value: 0.67, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.61, unit: '' }, msg: 'Ez maga az $X$. Még el kell osztani az összeggel (0,91).' },
          { when: { kind: 'number', value: 0.33, unit: '' }, msg: 'Ez az $y$ koordináta ($0{,}30/0{,}91$). Az $x$ az $X$-ből jön.' },
        ],
        explain: '**Képlet:** $x=X/(X+Y+Z)$. **Behelyettesítés:** $0{,}61/0{,}91$. **Számolva:** $x_R\\approx0{,}67$ ($y_R\\approx0{,}33$).',
      },
      {
        id: 'yg',
        prompt: 'Mekkora a zöld alapszín $y$ koordinátája?',
        hints: ['Zöld: $(0{,}17;\\ 0{,}59;\\ 0{,}07)$, összeg $0{,}83$.', '$y=0{,}59/0{,}83$'],
        expected: { kind: 'number', value: 0.711, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.59, unit: '' }, msg: 'Ez maga az $Y$. Még el kell osztani az összeggel (0,83).' },
        ],
        explain: '$y_G=0{,}59/0{,}83\\approx0{,}71$, $x_G=0{,}17/0{,}83\\approx0{,}20$. A kék: $(0{,}14;\\ 0{,}08)$.',
      },
      {
        id: 'zold_l',
        prompt: 'A diagramról leolvasva mekkora a **zöld** FCC alapszín domináns hullámhossza?',
        hints: ['A három leolvasott érték 470, 535 és 610 nm. Melyik tartozik a zöldhöz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. 535 nm', correct: true },
            { text: 'kb. 470 nm', why: 'Ez a kéké. A jegyzet a hullámhosszakat kék, zöld, vörös sorrendben sorolja fel: ne párosítsd R, G, B sorrendben!' },
            { text: 'kb. 610 nm', why: 'Ez a vörösé (narancsos vörös tartomány).' },
            { text: 'kb. 555 nm', why: 'Ez a láthatósági függvény maximuma, nem a zöld alapszín domináns hullámhossza.' },
          ],
        },
        explain: '| | vörös | zöld | kék |\n|---|---|---|---|\n| $\\lambda_d$ [nm] | 610 | **535** | 470 |\n| $p$ | 1,0 | 0,8 | 0,9 |',
      },
      {
        id: 'mix_y',
        prompt: 'Egyenlő súlyú keverék ($R=G=B=1$): $(X,Y,Z)=(0{,}98;\\ 1;\\ 1{,}19)$. Mekkora az $y$ koordinátája?',
        hints: ['$y=1/(0{,}98+1+1{,}19)$'],
        expected: { kind: 'number', value: 0.315, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez az $Y$ összetevő. Az összeggel (3,17) még osztani kell.' },
          { when: { kind: 'number', value: 0.333, unit: '' }, msg: 'Ez az $E$ fehérpont koordinátája; a keveréké ettől kissé eltér: $1/3{,}17$.' },
        ],
        explain: `**Képlet:** $y=Y/(X+Y+Z)$

**Behelyettesítés:** $1/(0{,}98+1+1{,}19)=1/3{,}17$

**Számolva:** $y\\approx0{,}32$, és $x=0{,}98/3{,}17\\approx0{,}31$`,
      },
      {
        id: 'feher',
        prompt: 'Fehérnek érzékeljük-e az egyenlő súlyú keveréket?',
        hints: ['Hasonlítsd a $(0{,}31;\\ 0{,}32)$ pontot az $E=(0{,}33;\\ 0{,}33)$ fehérponthoz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Gyakorlatilag fehér, de nem pontosan $E$', correct: true },
            { text: 'Pontosan az $E$ fehérpont', why: 'A keverék $(0{,}31;\\ 0{,}32)$-n van, $E$ pedig $(0{,}33;\\ 0{,}33)$-on: közel van, de nem pontosan ugyanott.' },
            { text: 'Nem, határozottan kék', why: 'A pont nagyon közel van a fehérponthoz, ezért gyakorlatilag fehérnek látjuk.' },
            { text: 'Nem, zöld, mert a zöldnek a legnagyobb a világossága', why: 'A világosság nem a színezetet dönti el; a színkoordináta szinte a fehérpontra esik.' },
          ],
        },
        explain: '$(x,y)\\approx(0{,}31;\\ 0{,}32)$, az $E$ fehér $(0{,}33;\\ 0{,}33)$: **gyakorlatilag fehér**, de nem pontosan az $E$ pont.',
      },
    ],
    summary: `| alapszín | $(x;\\ y)$ | $\\lambda_d$ | $p$ |
|---|---|---|---|
| R | $(0{,}67;\\ 0{,}33)$ | 610 nm | 1,0 |
| G | $(0{,}20;\\ 0{,}71)$ | 535 nm | 0,8 |
| B | $(0{,}14;\\ 0{,}08)$ | 470 nm | 0,9 |

Az egyenlő keverék $(0{,}31;\\ 0{,}32)$: majdnem fehér. **Csapda:** a jegyzet B, G, R sorrendben sorolja a hullámhosszakat.`,
  },
  // ------------------------------------------------------------------ 18
  {
    id: 'tk08_18',
    exam: 'TK 8.18',
    topic: 'tk08',
    title: 'A kompozit videojel és rokonai',
    statement: 'Ismertessük és hasonlítsuk össze a háztartási képfeldolgozó eszközök jellegzetes interfészeit! Miből áll a kompozit videojel, és miért fér meg benne egymás mellett a világosság és a színesség?',
    source: 'Tankönyv 8. fejezet, 18. feladat · TMIT gyakorlat P.7.6 (Infokom jegyzet 55. o.)',
    start: `Az interfészeket aszerint rendezd, hány külön vezetéken mennek a jelek: minél kevesebb vezetéken osztoznak, annál jobban zavarják egymást. A kompozit jelnél (CVBS) a kulcs a videojel **fésűs spektruma**: a soronként majdnem ismétlődő jelnek a sorfrekvencia többszörösei körül vannak keskeny fogai, közöttük üres hely. Számold ki, hány fog fér az 5 MHz-es sávba.`,
    steps: [
      {
        id: 'komp',
        prompt: 'Sorold fel a komponens (három RCA-s) analóg interfész három jelét!',
        hints: ['Egy világosságjel és két analóg színkülönbségi jel. Az analógokat $P$-vel jelöljük.'],
        expected: { kind: 'set', items: [['Y'], ['Pb', 'P_b', 'Cb', 'C_b'], ['Pr', 'P_r', 'Cr', 'C_r']] },
        explain: 'Komponens: $Y$, $P_b$, $P_r$, három RCA-dugón, ez a legjobb analóg kapcsolat. (Digitálisan, HDMI-n $Y$, $C_b$, $C_r$.)',
      },
      {
        id: 'sorrend',
        prompt: 'Melyik a helyes minőségi sorrend az analóg interfészeknél (rosszabbtól a jobbig)?',
        hints: ['CVBS: egyetlen összegjel; S-video: világosság és színesség külön; komponens: három külön jel.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'CVBS < S-video < komponens', correct: true },
            { text: 'S-video < CVBS < komponens', why: 'Az S-video jobb a CVBS-nél, mert a világosságot és a színességet nem adják össze.' },
            { text: 'komponens < S-video < CVBS', why: 'Fordítva: a CVBS-ben minden egy jelben van, ez a legrosszabb.' },
            { text: 'CVBS < komponens < S-video', why: 'A komponens a jobb: ott a két színkülönbségi jel is külön megy.' },
          ],
        },
        explain: 'Minél kevesebb vezetéken osztoznak a jelek, annál jobban zavarják egymást: CVBS (egy jel) < S-video ($Y$ + színesség) < komponens ($Y$, $P_b$, $P_r$).',
      },
      {
        id: 'cvbs',
        prompt: 'Mit tartalmaz a CVBS (kompozit) jel?',
        hints: ['Composite Video Blanking and Synchron.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Világosság, szinkron és színesség egy jelben', correct: true },
            { text: 'Csak a világosságot és a szinkront', why: 'Ez a fekete-fehér videojel; a kompozit jelben a színesség (krominancia) is benne van.' },
            { text: 'R, G, B jeleket időosztással', why: 'A CVBS frekvenciában „fésüli egymásba” a világosságot és a színességet, nem időosztással.' },
            { text: 'Digitális soros adatfolyamot', why: 'Ez a HDMI. A CVBS analóg jel egy RCA-dugón.' },
          ],
        },
        explain: 'CVBS = Composite Video Blanking and Synchron: a világosságjel (benne a sor- és képszinkron, kb. 5 MHz sáv) és a két színkülönbségi jelből készült színesség (krominancia) egyetlen jelben.',
      },
      {
        id: 'miert',
        prompt: 'Miért fér meg egymás mellett a világosság és a színesség a kompozit jelben?',
        hints: ['Milyen a soronként majdnem ismétlődő jel spektruma?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A színesség fogai a világosság fogai közé esnek', correct: true },
            { text: 'A színesség a világosság sávja fölött van', why: 'Nem fölötte, hanem a világosság sávján **belül**, a fésű üres helyein van.' },
            { text: 'Időben váltakozva viszik őket', why: 'Egyszerre viszik; a szétválasztás frekvenciatartományban, a fésűs spektrum miatt lehetséges.' },
            { text: 'A szem nem érzékeli a színességet', why: 'Érzékeli; a megoldás a spektrum fésűs szerkezete.' },
          ],
        },
        explain: 'A videojel soronként majdnem ismétlődik, ezért a spektruma fésűs: a sorfrekvencia többszörösei körül keskeny fogak, közöttük üres hely. A színesség fogait ezekbe az üres helyekbe tolják, így nem esnek egymásra.',
      },
      {
        id: 'fogak',
        prompt: 'Hány világosságfog fér az 5 MHz-es sávba 625 soros rendszerben ($f_h=15{,}625\\ \\mathrm{kHz}$)?',
        hints: ['$n\\,f_h\\le B_Y$', '$n\\le5000/15{,}625$'],
        expected: { kind: 'number', value: 320, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.32, unit: '' }, msg: 'Prefixhiba: 5 MHz = 5000 kHz, ezt kell 15,625 kHz-cel osztani.' },
          { when: { kind: 'number', value: 640, unit: '' }, msg: 'A fogak a sorfrekvencia egész többszörösein vannak, nem félként: $5000/15{,}625=320$.' },
        ],
        explain: `**Képlet:** $n\\le B_Y/f_h$

**Behelyettesítés:** $B_Y\\mapsto5000\\ \\mathrm{kHz}$, $f_h\\mapsto15{,}625\\ \\mathrm{kHz}$

**Számolva:** $n\\le320$`,
      },
    ],
    summary: `| interfész | külön jelek |
|---|---|
| RGB | $R$, $G$, $B$ (a $G$ viszi a szinkront) |
| komponens | $Y$, $P_b$, $P_r$ |
| S-video | $Y$, színesség |
| CVBS | egyetlen összegjel |
| HDMI | $Y$, $C_b$, $C_r$ digitálisan |

Analóg minőség: CVBS < S-video < komponens. A kompozit jelben a fésűs spektrum miatt a színesség fogai a világosság fogai közé esnek (5 MHz-ben 320 fog).`,
  },
]
