import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2024_26/fejezetek/d_mobil.tex (D blokk, 8 feladat), számok: Vizsgak_2024_26/szamitas/d.py
// Jelölés: cellás feladatokban K = vivők száma (200 kHz-es frekvenciapár), N = klaszterméret (FRF);
// Erlang-feladatokban A = felajánlott forgalom, N = kiszolgálók (vonalak) száma, P_B = torlódási (blokkolási) valószínűség.

/** hálózatelem az alfa / béta hálózatban, KaTeX-ben */
const a = (x: string) => `$\\mathrm{${x}}_\\alpha$`
const b = (x: string) => `$\\mathrm{${x}}_\\beta$`

const GSM900 = 'A tárgy konvenciója: a GSM 900 sávban összesen $K=124$ vivő van (25 MHz / 200 kHz = 125, egy védősáv), vivőnként 8 időrés, azaz 8 egyidejű beszélgetés (TDMA).'

const SZABALY = `| elem | hálózata |
|---|---|
| BTS, BSC, MSC/VLR, EIR | azé a hálózaté, ahol a készülék **éppen van** |
| HLR, AuC | az előfizető **honos** hálózatáé |
| SMSC | a **küldő** honos hálózatáé |`

export const tasks: Task[] = [
  // ================================================================== d1
  {
    id: 'v26_d1',
    exam: '2025.06.06/4',
    topic: 'v26_mobil',
    title: 'GSM-cellák Győrben: klaszter és egyidejű hívások',
    statement: `Győr területe megközelítőleg 170 km², a Frequency Reuse Factor (FRF, frekvencia-újrafelhasználási tényező, azaz a klaszterméret: $N$) értéke 12. Tegyük fel, hogy a szolgáltatók nagyjából 85 GSM (Global System for Mobile Communications) cellát használnak.

- a) Mekkora egy átlagos klaszter mérete a 900 MHz-es GSM sávban Győr környékén?
- b) Adjon nagyságrendi becslést arra, hogy hányan telefonálhatnak egyszerre Győr területén!
- c) Egy szolgáltató 40 db FDM (Frequency Division Multiplexing, frekvenciaosztásos) csatornát, azaz $K=40$ vivőt használ. Mennyien telefonálhatnak egy szolgáltatónál egyszerre, egy cellán belül?

${GSM900}`,
    source: '2025.06.06, 4. feladat (nyomtatott lap) · ugyanez: 2025.01.09, 2. feladat („a három szolgáltató 85-85 GSM cellát használ”) és VikWiki 2016.06.07, 3. feladat (ott még d) VAD, e) FNR, AuC) · a 2026.12.14-i elővizsgán is',
    start: `Rajzold fel a láncot: **város → cellák → klaszterek → beszélgetések**.

- a) Előbb az átlagos cellaterület (a 85 cella fedi le a 170 km²-t), utána a klaszter: $N$ szomszédos cella.
- b) Egy klaszterben a teljes GSM 900 sáv **egyszer** szerepel: klaszterenként annyi beszélgetés, ahány vivő × időrés. Ezt szorozd a klaszterek számával.
- c) Itt csak egy szolgáltató vivőit osztod szét a klaszter $N$ cellája között; egy cellára egész számú vivő jut.

A cellaméretet számold ki, ne emlékezetből írd be!`,
    steps: [
      {
        id: 'a_cella',
        prompt: 'a) Mekkora egy átlagos cella területe ($T_c$)?',
        hints: ['A 85 cella együtt fedi le a város 170 km²-es területét.', '$T_c=T/n_c$, ahol $T$ a város területe, $n_c$ a cellák száma.', '$T_c=170\\ \\mathrm{km^2}/85$'],
        expected: { kind: 'number', value: 2, unit: 'km^2', tol: 0.01 },
        placeholder: 'km²',
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'km^2' }, msg: 'Az 1 km²-es cella a gyakorlat budapesti példájából jön (525 km² / 525 cella). Itt ki kell számolni: $170/85=2\\ \\mathrm{km^2}$.' },
          { when: { kind: 'number', value: 0.5, unit: 'km^2' }, msg: 'Fordítva osztottál: $85/170$ a cellasűrűség (cella/km²). A cellaterület $170/85$.' },
        ],
        explain: `**Képlet:** $T_c=\\dfrac{T}{n_c}$

**Behelyettesítés:** $T\\mapsto170\\ \\mathrm{km^2}$, $n_c\\mapsto85$

**Számolva:** $T_c=\\dfrac{170}{85}=2\\ \\mathrm{km^2}$

Győrben egy átlagos cella 2 km²-es.`,
      },
      {
        id: 'a_klaszter',
        prompt: 'a) Mekkora egy átlagos klaszter területe ($T_k$)?',
        hints: ['Egy klaszter $N$ szomszédos cellából áll, amelyek együtt a teljes sávot egyszer használják.', '$T_k=N\\cdot T_c=12\\cdot2\\ \\mathrm{km^2}$'],
        expected: { kind: 'number', value: 24, unit: 'km^2', tol: 0.01 },
        placeholder: 'km²',
        mistakes: [
          { when: { kind: 'number', value: 12, unit: 'km^2' }, msg: 'Ez a 2025.01.09-i hallgatói megoldás hibája: 1 km²-es cellával számolt. A cella itt $170/85=2\\ \\mathrm{km^2}$, a klaszter $12\\cdot2=24\\ \\mathrm{km^2}$.' },
          { when: { kind: 'number', value: 14.17, unit: 'km^2' }, msg: 'Ez $170/12$: a várost osztottad az FRF-fel. A klaszter $N$ **cellából** áll: $T_k=N\\cdot T_c=12\\cdot2$.' },
          { when: { kind: 'number', value: 2, unit: 'km^2' }, msg: 'Ez egy cella területe. A klaszter $N=12$ cellából áll.' },
        ],
        explain: `**Képlet:** $T_k=N\\cdot T_c$

**Behelyettesítés:** $N\\mapsto12$, $T_c\\mapsto2\\ \\mathrm{km^2}$

**Számolva:** $T_k=12\\cdot2=24\\ \\mathrm{km^2}$

Egy klaszter 12 cella, összesen 24 km²; ezen a területen fordul elő minden vivő pontosan egyszer.`,
      },
      {
        id: 'b_klaszterenkent',
        prompt: 'b) Hány egyidejű beszélgetést visz egy klaszter (a teljes GSM 900 sáv)?',
        hints: ['Egy klaszterben minden vivő pontosan egyszer szerepel.', 'Vivőnként 8 időrés = 8 beszélgetés: $K\\cdot8$, ahol $K=124$.'],
        expected: { kind: 'number', value: 992, unit: '', tol: 0.001 },
        placeholder: 'beszélgetés',
        mistakes: [
          { when: { kind: 'number', value: 124, unit: '' }, msg: 'Ez a vivők száma. A GSM TDMA: egy vivőn 8 időrés, 8 beszélgetés megy egyszerre.' },
          { when: { kind: 'number', value: 1000, unit: '' }, msg: '125 vivővel számoltál. A 25 MHz / 200 kHz = 125-ből egy védősáv, a tárgy konvenciója $K=124$: $124\\cdot8=992$.' },
          { when: { kind: 'number', value: 11904, unit: '' }, msg: 'Minden cellába a teljes sávot tetted ($12\\cdot992$). A klaszter lényege, hogy a 124 vivőn a 12 cella **osztozik**, a klaszter egészében egyszer szerepel mindegyik.' },
        ],
        explain: `**Képlet:** $M_k=K\\cdot8$

**Behelyettesítés:** $K\\mapsto124$

**Számolva:** $M_k=124\\cdot8=992$

Egy klaszter (mind a szolgáltatók együtt) legfeljebb 992 egyidejű beszélgetést visz.`,
      },
      {
        id: 'b_nk',
        prompt: 'b) Hány klaszter fér el Győr területén ($n_k$)?',
        hints: ['A klaszterek száma = cellák száma / klaszterméret (ugyanaz, mint városterület / klaszterterület).', '$n_k=n_c/N=85/12$'],
        expected: { kind: 'number', value: 7.083, unit: '', tol: 0.01, alt: [7] },
        mistakes: [
          { when: { kind: 'number', value: 14.17, unit: '' }, msg: 'Ez $170/12$, vagyis 12 km²-es klaszter (1 km²-es cella): a 2025.01.09-i hallgatói megoldás hibája. A klaszter 24 km², $170/24=85/12\\approx7{,}08$.' },
          { when: { kind: 'number', value: 0.1412, unit: '' }, msg: 'Fordítva osztottál ($12/85$). A klaszterek száma $85/12$.' },
        ],
        explain: `**Képlet:** $n_k=\\dfrac{n_c}{N}=\\dfrac{T}{T_k}$

**Behelyettesítés:** $n_c\\mapsto85$, $N\\mapsto12$

**Számolva:** $n_k=\\dfrac{85}{12}=7{,}08\\ \\left(=\\dfrac{170}{24}\\right)$

Győr területén kb. 7 klaszter van, mindegyikben egyszer a teljes sáv.`,
      },
      {
        id: 'b_M',
        prompt: 'b) Nagyságrendileg hányan telefonálhatnak egyszerre Győr területén ($M$)?',
        hints: ['Klaszterenként 992 beszélgetés, és kb. 7 klaszter van.', '$M=n_k\\cdot K\\cdot8=7{,}08\\cdot992$'],
        expected: { kind: 'number', value: 7027, unit: '', tol: 0.015, alt: [6944] },
        placeholder: 'beszélgetés',
        mistakes: [
          { when: { kind: 'number', value: 13888, unit: '' }, msg: 'Ez a 2025.01.09-i hallgatói megoldás: 1 km²-es cellával 14 klaszter, $14\\cdot992=13\\,888$, **kétszer túl sok**. A cella $170/85=2\\ \\mathrm{km^2}$, így csak $\\approx7$ klaszter van.' },
          { when: { kind: 'number', value: 84320, unit: '' }, msg: 'Ez $85\\cdot992$: minden cellában a teljes sávot használtad. A 124 vivőn egy klaszter 12 cellája osztozik, ezért $85/12$ klaszterrel kell szorozni.' },
          { when: { kind: 'number', value: 2267, unit: '' }, msg: 'Ez egy szolgáltató ($K=40$ vivő) kapacitása. A b) a városban telefonálók összességére kérdez: a teljes 124 vivővel számolj. A 40 csak a c)-hez kell.' },
        ],
        explain: `**Képlet:** $M=n_k\\cdot K\\cdot8$

**Behelyettesítés:** $n_k\\mapsto7{,}08$, $K\\mapsto124$

**Számolva:** $M=7{,}08\\cdot992\\approx7027$ (7 egész klaszterrel 6944)

Győrben egyszerre kb. **7000** beszélgetés folyhat. A „85-85 cella” változat sem változtat ezen: a 124 vivőn a szolgáltatók osztoznak.`,
      },
      {
        id: 'c_vivo',
        prompt: 'c) Átlagosan hány vivő jut egy cellára a 40 vivős szolgáltatónál?',
        hints: ['A szolgáltató a saját vivőit osztja szét a klaszter $N$ cellája között.', '$K/N=40/12$'],
        expected: { kind: 'number', value: 3.333, unit: '', tol: 0.01 },
        placeholder: 'vivő/cella',
        mistakes: [
          { when: { kind: 'number', value: 10.33, unit: '' }, msg: 'Ez $124/12$, a teljes GSM-sáv cellánként. A c) egy szolgáltatóra kérdez, akinek $K=40$ vivője van.' },
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'Fordítva osztottál ($12/40$). A vivőket osztjuk szét a cellák között: $40/12$.' },
        ],
        explain: `**Képlet:** $\\dfrac{K}{N}$ vivő/cella

**Behelyettesítés:** $K\\mapsto40$, $N\\mapsto12$

**Számolva:** $\\dfrac{40}{12}=3{,}33$ vivő/cella

Átlagosan 3,33, de egy cellába csak egész számú vivő kerülhet: 3 vagy 4.`,
      },
      {
        id: 'c_M',
        prompt: 'c) Hányan telefonálhatnak egyszerre egy cellán belül ennél a szolgáltatónál?',
        hints: ['Egy cellára 3 vagy 4 egész vivő jut ($40=8\\cdot3+4\\cdot4$).', 'Vivőnként 8 beszélgetés.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '24 vagy 32 (3 vagy 4 egész vivő; átlag $\\approx27$)', correct: true },
            { text: 'Pontosan 26,7 minden cellában', why: 'A 26,7 csak átlag. Vivőt nem lehet törtrészben kiosztani: 8 cellában 3 vivő (24 beszélgetés), 4 cellában 4 vivő (32).' },
            { text: '320 ($40\\cdot8$)', why: 'Ez a szolgáltató egész klaszterének kapacitása. A 40 vivő a klaszter 12 cellája között oszlik meg.' },
            { text: 'Kb. 83 ($124/12\\cdot8$)', why: 'Ez a teljes GSM-sáv cellánként (minden szolgáltató együtt). A kérdés egy 40 vivős szolgáltatóra szól.' },
          ],
        },
        explain: `**Képlet:** $M_\\text{cella}=(\\text{vivő/cella})\\cdot8$

**Számolva:** $40/12=3{,}33\\Rightarrow$ 3 vagy 4 vivő; $3\\cdot8=24$, $4\\cdot8=32$

Egy cellában ennél a szolgáltatónál 24 vagy 32 beszélgetés lehet (átlagosan kb. 27).`,
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| a) cella | $170/85=2\\ \\mathrm{km^2}$ |
| a) klaszter | $12\\cdot2=24\\ \\mathrm{km^2}$ |
| b) | $85/12\\approx7$ klaszter $\\cdot\\,992\\approx$ **7000** beszélgetés |
| c) | $40/12\\approx3{,}3$ vivő/cella $\\Rightarrow$ **24 vagy 32** (átlag $\\approx27$) |

**Csapda:** a hallgatói megoldás 1 km²-es cellával 13 888-at kapott (kétszer túl sok). A cellaméretet számold ki: $170/85=2\\ \\mathrm{km^2}$. A 40 vivő csak a c)-hez kell.`,
  },
  // ================================================================== d2
  {
    id: 'v26_d2',
    exam: '2024.06.21/6',
    topic: 'v26_mobil',
    title: 'Bergengócia: három szolgáltató, eltérő FRF',
    statement: `Bergengóciában a 900 MHz környéki frekvenciasávban jelenleg 3 szolgáltató nyújt GSM (Global System for Mobile Communications) szolgáltatást (**A**, **B** és **C**). Közülük **A** és **B** szolgáltatók 40–40, míg a **C** szolgáltató 20 frekvenciasávot kapott. Azt tudjuk, hogy a bergengóc főváros területe kb. 180 km², míg egy cella területe kb. 1 km². **A** és **B** szolgáltatók hálózatában az FRF (Frequency Reuse Factor, klaszterméret: $N$) 12, míg **C** szolgáltatóéban 7.

- (a) Hányan beszélhetnek a főváros területén az **A** szolgáltatónál egyszerre?
- (b) Hányan beszélhetnek a **C** szolgáltatónál egy cellában egyszerre?
- (c) Ha hívják a **B** szolgáltató egy előfizetőjét, mekkora területen keresi őt a hálózat? Segítség a válaszhoz: fontolja meg, alapvetően mitől függ, hogy mekkora területen keres egy-egy előfizetőt a hálózat.

Feltevés: „frekvenciasáv” = egy 200 kHz-es GSM-vivő (FDM-csatorna); a vivők száma $K$ (A: 40, B: 40, C: 20), vivőnként 8 időrés.`,
    source: '2024.06.21 (2024 tavasz, 3. vizsga), 6. feladat, 3 pont (a lap fényképe) · rokona a Győr-feladat (2025.06.06/4)',
    start: `Itt a cellaterület **adott** (1 km²), és szolgáltatónként más a vivőszám és az FRF.

- (a) Városterület / cellaterület = cellák száma; ezt osztod az A klaszterméretével (12); minden klaszterben az A saját 40 vivőjét egyszer használja, vivőnként 8 beszélgetéssel.
- (b) A C 20 vivőjét 7 cella között osztja szét: egy cellára egész számú vivő jut.
- (c) Ez fogalmi kérdés: gondold végig, honnan tudja a hálózat, hol van egy nem telefonáló, bekapcsolt készülék, és milyen pontossággal.`,
    steps: [
      {
        id: 'a_cellak',
        prompt: '(a) Hány cella van a fővárosban ($n_c$)?',
        hints: ['Városterület / cellaterület.', '$n_c=180\\ \\mathrm{km^2}/1\\ \\mathrm{km^2}$'],
        expected: { kind: 'number', value: 180, unit: '', tol: 0.001 },
        placeholder: 'cella',
        mistakes: [{ when: { kind: 'number', value: 15, unit: '' }, msg: 'A 15 már a klaszterek száma ($180/12$). Előbb a cellák számát kérdezem: $180/1$.' }],
        explain: `**Képlet:** $n_c=\\dfrac{T}{T_c}$

**Behelyettesítés:** $T\\mapsto180\\ \\mathrm{km^2}$, $T_c\\mapsto1\\ \\mathrm{km^2}$

**Számolva:** $n_c=180$

A fővárost 180 cella fedi le.`,
      },
      {
        id: 'a_nk',
        prompt: '(a) Hány klaszterből áll az **A** szolgáltató hálózata a fővárosban ($n_k$)?',
        hints: ['Klaszterek = cellák / klaszterméret. Melyik FRF tartozik az A-hoz?', '$n_k=180/12$'],
        expected: { kind: 'number', value: 15, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 25.71, unit: '' }, msg: 'Ez $180/7$: a C szolgáltató FRF-jével számoltál. Az A-nál $N=12$.' },
          { when: { kind: 'number', value: 2160, unit: '' }, msg: 'Szoroztál ($180\\cdot12$). Egy klaszter 12 cellából áll, ezért a klaszterek száma $180/12$.' },
        ],
        explain: `**Képlet:** $n_k=\\dfrac{n_c}{N}$

**Behelyettesítés:** $n_c\\mapsto180$, $N\\mapsto12$

**Számolva:** $n_k=15$

Az A hálózatában 15 klaszter van; mindegyikben egyszer használja a 40 vivőjét.`,
      },
      {
        id: 'a_M',
        prompt: '(a) Hányan beszélhetnek egyszerre a fővárosban az **A** szolgáltatónál ($M_A$)?',
        hints: ['Klaszterenként $K\\cdot8$ beszélgetés, ezt szorozd a klaszterek számával.', '$M_A=15\\cdot40\\cdot8$'],
        expected: { kind: 'number', value: 4800, unit: '', tol: 0.001 },
        placeholder: 'beszélgetés',
        mistakes: [
          { when: { kind: 'number', value: 320, unit: '' }, msg: 'Ez egyetlen klaszter ($40\\cdot8$). A fővárosban 15 klaszter van, mindegyikben újra használják a vivőket.' },
          { when: { kind: 'number', value: 57600, unit: '' }, msg: 'Ez $180\\cdot40\\cdot8$: minden cellába mind a 40 vivőt tetted. A 40 vivőn egy klaszter 12 cellája osztozik.' },
          { when: { kind: 'number', value: 600, unit: '' }, msg: 'Kimaradt a 8 időrés ($15\\cdot40$). A GSM vivőnként 8 beszélgetést visz (TDMA).' },
          { when: { kind: 'number', value: 8229, unit: '' }, msg: 'Ez $180/7\\cdot320$: a C szolgáltató FRF-jével számoltál. Az A-nál $N=12$.' },
        ],
        explain: `**Képlet:** $M_A=n_k\\cdot K\\cdot8$

**Behelyettesítés:** $n_k\\mapsto15$, $K\\mapsto40$

**Számolva:** $M_A=15\\cdot320=4800$

Az A szolgáltatónál a fővárosban egyszerre legfeljebb 4800-an beszélhetnek.`,
      },
      {
        id: 'b_vivo',
        prompt: '(b) Átlagosan hány vivő jut egy cellára a **C** szolgáltatónál?',
        hints: ['A C a saját 20 vivőjét a klaszter cellái között osztja szét. Mekkora a C klasztermérete?', '$K/N=20/7$'],
        expected: { kind: 'number', value: 2.857, unit: '', tol: 0.01 },
        placeholder: 'vivő/cella',
        mistakes: [
          { when: { kind: 'number', value: 1.667, unit: '' }, msg: 'Ez $20/12$: az A és B FRF-jével számoltál. A C hálózatában $N=7$.' },
          { when: { kind: 'number', value: 0.35, unit: '' }, msg: 'Fordítva osztottál ($7/20$). A vivőket osztjuk szét a cellák között: $20/7$.' },
        ],
        explain: `**Képlet:** $\\dfrac{K}{N}$ vivő/cella

**Behelyettesítés:** $K\\mapsto20$, $N\\mapsto7$

**Számolva:** $\\dfrac{20}{7}=2{,}86$ vivő/cella

Átlagosan 2,86, de egy cellába egész számú vivő jut: 2 vagy 3 ($20=6\\cdot3+1\\cdot2$).`,
      },
      {
        id: 'b_M',
        prompt: '(b) Hányan beszélhetnek egyszerre a **C** szolgáltatónál egy cellában?',
        hints: ['Egy cellára 2 vagy 3 egész vivő jut.', 'Vivőnként 8 beszélgetés.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '16 vagy 24 (2 vagy 3 egész vivő; átlag $\\approx23$)', correct: true },
            { text: 'Pontosan 22,9 minden cellában', why: 'A 22,9 csak átlag. Egy cellába egész vivő kerül: 6 cellában 3 (24 beszélgetés), 1 cellában 2 (16).' },
            { text: 'Kb. 13 ($20/12\\cdot8$)', why: 'Ez az A és B FRF-jével (12) számolt érték. A C hálózatában $N=7$.' },
            { text: '160 ($20\\cdot8$)', why: 'Ez a C egész klaszterének kapacitása. A 20 vivőn a klaszter 7 cellája osztozik.' },
          ],
        },
        explain: `**Képlet:** $M_\\text{cella}=(\\text{vivő/cella})\\cdot8$

**Számolva:** $20/7=2{,}86\\Rightarrow$ 2 vagy 3 vivő; $2\\cdot8=16$, $3\\cdot8=24$

Egy cellában a C-nél 16 vagy 24-en beszélhetnek egyszerre (átlag 22,9).`,
      },
      {
        id: 'c_terulet',
        prompt: '(c) Ha hívják a **B** szolgáltató egy előfizetőjét, mekkora területen keresi őt a hálózat?',
        hints: ['Egy bekapcsolt, de nem telefonáló készülék nem jelent minden cellaváltást, csak ha egy nagyobb cellacsoport határát lépi át (helyzetfrissítés).', 'Hívásnál ennek a cellacsoportnak minden cellájában kiküldik a keresést (paging).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A helyterület (LA, Location Area) összes cellájában', correct: true },
            { text: 'Csak abban az 1 km²-es cellában, ahol utoljára volt', why: 'Nem telefonáló készülék nem jelent minden cellaváltást, a hálózat csak a helyterületét (LA) tudja. A cellát a keresés (paging) válasza adja meg.' },
            { text: 'Egy klaszterben, azaz 12 km²-en', why: 'A klaszter a frekvenciatervezés egysége, a kereséshez nincs köze. Az FRF, a cellaméret és a vivők száma nem szabja meg a keresési területet.' },
            { text: 'A szolgáltató teljes hálózatában', why: 'Ennél pontosabban tudja: a VLR tárolja az utolsó helyzetfrissítés helyterületét, és csak annak celláiban keresnek.' },
          ],
        },
        explain: 'A VLR (Visitor Location Register, látogatói helyregiszter) az utolsó helyzetfrissítés (location update) **helyterületét** (LA) tárolja; hívásnál az MSC (Mobile Switching Centre, mobilkapcsoló központ) az LA összes cellájában keresteti a készüléket (paging). A keresett terület tehát **az LA területe**: ezt a szolgáltató tervezi (hány cellát fog össze), nem az FRF vagy a cellaméret. Ha például az egész főváros egy LA, akkor kb. 180 km².',
      },
      {
        id: 'c_vlr',
        prompt: '(c) Melyik regiszter tárolja, hogy a készülék melyik helyterületen (LA) jelentkezett be utoljára? (rövidítés)',
        hints: ['Annak a hálózati elemnek a regisztere, amelyik a készüléket éppen kiszolgálja (az MSC párja).'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR (Home Location Register, honos helyregiszter) csak azt tudja, melyik **VLR** területén van az előfizető. A helyterületet (LA) a VLR tárolja.' },
        ],
        explain: 'A **VLR** (Visitor Location Register) tárolja az utolsó helyzetfrissítés LA-ját. Nagy LA: ritkább helyzetfrissítés, de nagy területen kell keresni; kicsi LA: fordítva. Kikapcsolt készüléket (IMSI detach) nem keresnek.',
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| (a) | 180 cella, $180/12=15$ klaszter, $15\\cdot40\\cdot8=$ **4800** |
| (b) | $20/7\\approx2{,}86$ vivő/cella $\\Rightarrow$ **16 vagy 24** (átlag $\\approx23$) |
| (c) | a helyterület (LA) összes cellájában; a méretét az LA-tervezés adja (pl. egy LA esetén 180 km²) |

**Csapdák:** ugyanabban a feladatban az A-nál $N=12$, a C-nél $N=7$. A (c)-ben ne klaszter- vagy cellaterületet adj meg: a keresés egysége a helyterület.`,
  },
  // ================================================================== d3
  {
    id: 'v26_d3',
    exam: '2025.06.13/4',
    topic: 'v26_mobil',
    title: 'Bergengócia: 170 km², FRF 7, 85 cella',
    statement: `Bergengócia városállam területe megközelítőleg 170 km², a Frequency Reuse Factor (FRF, klaszterméret: $N$) értéke 7. Tegyük fel, hogy a 900 MHz-es sávban a szolgáltatók mindösszesen 85 GSM (Global System for Mobile Communications) cellát használnak.

- (a) Mekkora egy átlagos klaszter területe Bergengóciában?
- (b) Adjon egy jó nagyságrendi becslést arra, hogy legfeljebb hányan telefonálhatnak egyszerre Bergengóciában!

${GSM900}`,
    source: '2025.06.13, 4. feladat, 2 pont (a lap fényképe, 3. oldal) · a Győr-feladat (2025.06.06/4) FRF = 7-tel',
    start: `Ugyanaz a város és cellaszám, mint a Győr-feladatban, csak most $N=7$.

- (a) Átlagos cellaterület $=T/n_c$, a klaszter $N$ cella.
- (b) Minden klaszterben egyszer a teljes sáv ($K=124$ vivő, 8 időrés); szorozd a klaszterek számával ($n_c/N$).

Ne 12-vel számolj csak azért, mert a Győr-feladatból emlékszel rá!`,
    steps: [
      {
        id: 'a_cella',
        prompt: '(a) Mekkora egy átlagos cella területe ($T_c$)?',
        hints: ['A 85 cella fedi le a 170 km²-t.', '$T_c=170/85\\ \\mathrm{km^2}$'],
        expected: { kind: 'number', value: 2, unit: 'km^2', tol: 0.01 },
        placeholder: 'km²',
        mistakes: [{ when: { kind: 'number', value: 1, unit: 'km^2' }, msg: 'Az 1 km² egy másik feladat (gyakorlat, 2024-es Bergengócia) adata. Itt ki kell számolni: $170/85=2\\ \\mathrm{km^2}$.' }],
        explain: `**Képlet:** $T_c=\\dfrac{T}{n_c}$

**Behelyettesítés:** $T\\mapsto170\\ \\mathrm{km^2}$, $n_c\\mapsto85$

**Számolva:** $T_c=2\\ \\mathrm{km^2}$`,
      },
      {
        id: 'a_klaszter',
        prompt: '(a) Mekkora egy átlagos klaszter területe ($T_k$)?',
        hints: ['A klaszter $N$ cellából áll.', '$T_k=7\\cdot2\\ \\mathrm{km^2}$'],
        expected: { kind: 'number', value: 14, unit: 'km^2', tol: 0.01 },
        placeholder: 'km²',
        mistakes: [
          { when: { kind: 'number', value: 24, unit: 'km^2' }, msg: 'Ez a Győr-feladat eredménye ($N=12$). Itt az FRF 7: $T_k=7\\cdot2$.' },
          { when: { kind: 'number', value: 7, unit: 'km^2' }, msg: '1 km²-es cellával számoltál. A cella itt $170/85=2\\ \\mathrm{km^2}$.' },
          { when: { kind: 'number', value: 24.29, unit: 'km^2' }, msg: 'Ez $170/7$: a várost osztottad az FRF-fel. A klaszter $N$ **cellából** áll: $T_k=N\\cdot T_c$.' },
        ],
        explain: `**Képlet:** $T_k=N\\cdot T_c$

**Behelyettesítés:** $N\\mapsto7$, $T_c\\mapsto2\\ \\mathrm{km^2}$

**Számolva:** $T_k=14\\ \\mathrm{km^2}$

A kisebb FRF miatt a klaszter kisebb (14 km² a győri 24 helyett).`,
      },
      {
        id: 'b_nk',
        prompt: '(b) Hány klaszter van Bergengóciában ($n_k$)?',
        hints: ['$n_k=n_c/N$ (vagy $T/T_k$).', '$n_k=85/7$'],
        expected: { kind: 'number', value: 12.14, unit: '', tol: 0.01, alt: [12] },
        mistakes: [
          { when: { kind: 'number', value: 7.083, unit: '' }, msg: 'Ez $85/12$, a Győr-feladat FRF-jével. Itt $N=7$.' },
          { when: { kind: 'number', value: 24.29, unit: '' }, msg: 'Ez $170/7$: 1 km²-es cellával (7 km²-es klaszterrel) számoltál. A klaszter 14 km²: $170/14=85/7$.' },
        ],
        explain: `**Képlet:** $n_k=\\dfrac{n_c}{N}$

**Behelyettesítés:** $n_c\\mapsto85$, $N\\mapsto7$

**Számolva:** $n_k=12{,}14$`,
      },
      {
        id: 'b_M',
        prompt: '(b) Legfeljebb hányan telefonálhatnak egyszerre Bergengóciában ($M$)?',
        hints: ['Klaszterenként $K\\cdot8=124\\cdot8=992$ beszélgetés.', '$M=12{,}14\\cdot992$'],
        expected: { kind: 'number', value: 12046, unit: '', tol: 0.015, alt: [11904] },
        placeholder: 'beszélgetés',
        mistakes: [
          { when: { kind: 'number', value: 7027, unit: '' }, msg: 'Ez a Győr-feladat eredménye ($N=12$). Itt $N=7$, több klaszter van: $85/7\\cdot992$.' },
          { when: { kind: 'number', value: 24091, unit: '' }, msg: '1 km²-es cellával számoltál ($170/7\\cdot992$). A cella $170/85=2\\ \\mathrm{km^2}$.' },
          { when: { kind: 'number', value: 84320, unit: '' }, msg: 'Ez $85\\cdot992$: minden cellában a teljes sávot használtad. A 124 vivőn a klaszter 7 cellája osztozik.' },
          { when: { kind: 'number', value: 1506, unit: '' }, msg: 'Kimaradt a 8 időrés ($12{,}14\\cdot124$). Vivőnként 8 beszélgetés megy.' },
        ],
        explain: `**Képlet:** $M=n_k\\cdot K\\cdot8$

**Behelyettesítés:** $n_k\\mapsto12{,}14$, $K\\mapsto124$

**Számolva:** $M=12{,}14\\cdot992\\approx12\\,046$ (12 egész klaszterrel 11 904)

Legfeljebb kb. **12 000** egyidejű beszélgetés, $12/7$-szer annyi, mint Győrben. Cellánként ugyanez: $124/7\\cdot8\\approx141{,}7$, szorozva 85-tel.`,
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| (a) | cella $170/85=2\\ \\mathrm{km^2}$, klaszter $7\\cdot2=$ **14 km²** |
| (b) | $85/7\\approx12$ klaszter $\\cdot\\,992\\Rightarrow$ legfeljebb kb. **12 000** beszélgetés |

**Csapda:** ne 12-es FRF-fel számolj (Győr), és a cella itt is 2 km², nem 1 km².`,
  },
  // ================================================================== d4
  {
    id: 'v26_d4',
    exam: '2026.06.02/4',
    topic: 'v26_mobil',
    title: 'SIM-funkciók, TMSI, IMEI (+ IMSI)',
    statement: `Válaszolja meg az alábbi kérdéseket a mobiltelefónia témaköréből!

- (a) A SIM (Subscriber Identity Module, előfizető-azonosító modul) kártya egy smartcard különböző GSM-specifikus funkciókkal. Írjon le ezen specifikus képességek közül legalább hármat!
- (b) Mire és hol használjuk a mobiltelefóniában a TMSI-t (Temporary Mobile Subscriber Identity, ideiglenes előfizető-azonosító)?
- (c) Mire és hol használjuk a mobiltelefóniában az IMEI-t (International Mobile Equipment Identity, nemzetközi készülékazonosító)?

**Rokon kérdés (2026.12.14-i elővizsga):** Hasonlítsa össze a TMSI-t, az IMSI-t (International Mobile Subscriber Identity, nemzetközi előfizető-azonosító) és az IMEI-t: mit azonosít, ki adja, hol tárolják, mire való!

Hálózati elemek: VLR (Visitor Location Register, látogatói helyregiszter), HLR (Home Location Register, honos helyregiszter), AuC (Authentication Centre, hitelesítési központ), EIR (Equipment Identity Register, készülékazonosító-regiszter), MSC (Mobile Switching Centre, mobilkapcsoló központ).`,
    source: '2026.06.02, elővizsga, 4. feladat, 3 pont (a lap fényképe, 2. oldal) · rokon: a 2026.12.14-i elővizsga TMSI–IMSI–IMEI kérdése',
    start: `Minden azonosítónál ugyanazt a négy kérdést tedd fel: **mit azonosít, ki adja, hol tárolják, mire való.**

- (a) A SIM háromféle dolgot tud: **tárol** (IMSI, a titkos $K_i$ kulcs, TMSI, SMSC-cím), **számol** (A3: hitelesítés, A8: kulcsgenerálás) és **véd** (PIN/PUK).
- (b) A TMSI a névtelenséget védi a rádiós szakaszon; gondold végig, melyik regiszter adja.
- (c) Az IMEI a készüléké, nem az előfizetőé; a tiltólistát egy külön regiszter tartja.

A rokon kérdésnél a három azonosítót egymás mellé teszed: előfizető (állandó / ideiglenes) vagy készülék.`,
    steps: [
      {
        id: 'a_ki',
        prompt: '(a) Melyik titkos kulcsot tárolja a SIM, amely soha nem hagyja el a kártyát, és rajta kívül csak a honos AuC ismeri? (jel)',
        hints: ['128 bites egyéni hitelesítő kulcs, az A3 és az A8 algoritmus bemenete.', 'A jele $K$ egy „i” indexszel.'],
        expected: { kind: 'term', accept: ['K_i', 'Ki', 'K i', 'egyéni kulcs', 'hitelesítő kulcs', 'authentication key'] },
        mistakes: [
          { when: { kind: 'term', accept: ['K_c', 'Kc'] }, msg: 'A $K_c$ a rejtjelező kulcs: az A8 számolja minden hitelesítéskor a RAND-ból és a $K_i$-ből. Az állandó titkos kulcs a $K_i$.' },
        ],
        explain: 'A **$K_i$** a SIM 128 bites titkos kulcsa; csak a SIM és a honos AuC ismeri, a levegőben soha nem megy át. Az IMSI-vel együtt ez azonosítja az előfizetőt.',
      },
      {
        id: 'a_rand',
        prompt: '(a) Mit csinál a SIM a hitelesítéskor a hálózattól kapott véletlen számmal (RAND)?',
        hints: ['A SIM nem adja ki a kulcsot, hanem számol vele.', 'Két algoritmus: A3 (hitelesítés) és A8 (kulcsgenerálás).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A3-mal SRES-t, A8-cal $K_c$-t számol a $K_i$-ből', correct: true },
            { text: 'Visszaküldi a $K_i$-vel együtt ellenőrzésre', why: 'A $K_i$ soha nem hagyja el a SIM-et. Helyette az A3 eredményét (SRES) küldi vissza, a VLR ezt veti össze az AuC-től kapott értékkel.' },
            { text: 'A5-tel titkosítja vele a beszédet', why: 'A titkosítást (A5) a készülék végzi, a $K_c$ kulccsal. A SIM a $K_c$-t állítja elő (A8), a RAND-ból és a $K_i$-ből.' },
            { text: 'Összeveti a PIN-kóddal', why: 'A PIN a kártya helyi hozzáférés-védelme, a hálózat felé nem megy. A RAND a hálózati hitelesítés bemenete.' },
          ],
        },
        explain: 'A SIM a RAND-ból és a $K_i$-ből kiszámolja az **SRES**-t (A3), és visszaküldi; a VLR összeveti az AuC által előre kiszámolttal. Ugyanebből a **$K_c$** rejtjelező kulcsot is előállítja (A8), ezzel a készülék titkosít (A5). Így a SIM valódisága a kulcs kiadása nélkül ellenőrizhető.',
      },
      {
        id: 'a_harom',
        prompt: '(a) Melyik felsorolás áll **csupa** SIM-képességből?',
        hints: ['Ami a készüléké (IMEI), vagy amit a hálózat rendel az előfizetőhöz (hívószám), az nem a SIM képessége.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'IMSI és $K_i$ tárolása; hitelesítés (A3); PIN/PUK-védelem', correct: true },
            { text: 'IMEI tárolása; hitelesítés (A3); PIN/PUK-védelem', why: 'Az IMEI a **készülék** azonosítója, a gyártó adja, nem a SIM-en van. SIM-csere után az IMEI nem változik.' },
            { text: 'IMSI tárolása; TMSI kiosztása; $K_c$-generálás (A8)', why: 'A TMSI-t a **VLR** osztja ki; a SIM csak tárolja.' },
            { text: 'MSISDN tárolása; hitelesítés (A3); IMEI-ellenőrzés', why: 'Az MSISDN (hívószám) nincs a SIM-en, a HLR rendeli az IMSI-hez; az IMEI-t az EIR ellenőrzi.' },
          ],
        },
        explain: `| képesség | mit jelent |
|---|---|
| előfizető-azonosítás | IMSI és $K_i$ tárolása |
| hitelesítés (A3) | RAND + $K_i$ → SRES |
| kulcsgenerálás (A8) | RAND + $K_i$ → $K_c$ |
| hozzáférés-védelem | PIN (3 hibás próba után zár), PUK |
| hálózati adatok | TMSI, utolsó helyterület (LAI), SMSC-cím, kedvelt/tiltott hálózatok |
| felhasználói adatok | SMS, telefonkönyv, SIM Toolkit |

Ebből kell legalább hármat leírni.`,
      },
      {
        id: 'b_ki_adja',
        prompt: '(b) Melyik hálózati elem osztja ki a TMSI-t? (rövidítés)',
        hints: ['Ideiglenes azonosító, csak egy adott terület kiszolgáló regiszterében értelmes.', 'Az a regiszter, amelyik a látogató (éppen kiszolgált) előfizetőket tartja nyilván.'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR az állandó előfizetői adatokat (IMSI, MSISDN, melyik VLR alatt van) tartja. A TMSI-t a kiszolgáló **VLR** adja.' },
          { when: { kind: 'term', accept: ['auc'] }, msg: 'Az AuC a hitelesítési adatokat (RAND, SRES, $K_c$) számolja. A TMSI-t a kiszolgáló **VLR** adja.' },
        ],
        explain: 'A TMSI-t a kiszolgáló **VLR** osztja ki (a titkosítás bekapcsolása után, rejtjelezve), és rendszeresen, pl. helyterület-váltáskor újat ad. A VLR-ben az IMSI mellett, a készülékben a SIM-en tárolódik; csak az adott VLR területén értelmes.',
      },
      {
        id: 'b_mire',
        prompt: '(b) Mire való a TMSI, és hol használják?',
        hints: ['Ha a levegőben mindig az állandó azonosító menne, lehallgatással követni lehetne, ki hol van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A rádiós szakaszon az IMSI helyett: névtelenség', correct: true },
            { text: 'A hitelesítéshez, a $K_i$ helyett', why: 'A hitelesítés a $K_i$-vel és az A3-mal történik, a TMSI nem kulcs. A TMSI az előfizető ideiglenes **azonosítója**.' },
            { text: 'Hívószámként a barangoló előfizető eléréséhez', why: 'Ez az MSRN (barangolási szám) szerepe. A TMSI nem hívószám, hanem a rádiós szakaszon használt ideiglenes azonosító.' },
            { text: 'A készülék azonosítására a tiltólistán', why: 'Ez az IMEI szerepe (EIR). A TMSI az előfizetőt azonosítja, nem a készüléket.' },
          ],
        },
        explain: 'A TMSI (32 bit) a rádiós szakaszon (keresés/paging, helyzetfrissítés, hívásindítás) helyettesíti az IMSI-t, így lehallgatással nem követhető, ki hol van: az **előfizető névtelenségét** védi. IMSI csak akkor megy a levegőben, ha nincs érvényes TMSI (pl. első bejelentkezés).',
      },
      {
        id: 'c_imei_mit',
        prompt: '(c) Mit azonosít az IMEI, és ki adja?',
        hints: ['A *#06# kóddal kiírható; SIM-csere után is ugyanaz marad.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A készüléket (15 jegy), a gyártó adja', correct: true },
            { text: 'Az előfizetőt (15 jegy), a szolgáltató adja', why: 'Ez az IMSI: az előfizetőt azonosítja, a SIM-en van. Az IMEI a **készüléké**.' },
            { text: 'Az előfizetőt ideiglenesen, a VLR adja', why: 'Ez a TMSI. Az IMEI a készülék állandó azonosítója.' },
            { text: 'A SIM-kártyát, a HLR adja', why: 'A SIM-en az IMSI van, azt a honos szolgáltató adja a kártya kiadásakor. Az IMEI a készüléké, a gyártó adja.' },
          ],
        },
        explain: 'Az **IMEI** a *készülék* (nem az előfizető) egyedi, 15 jegyű azonosítója, a gyártó adja (*#06#). Lopott, tiltott vagy nem engedélyezett típusú készülék kiszűrésére használják.',
      },
      {
        id: 'c_eir',
        prompt: '(c) Melyik hálózati elemnél ellenőrzik az IMEI-t (fehér, fekete, szürke lista)? (rövidítés)',
        hints: ['Equipment Identity Register.'],
        expected: { kind: 'term', accept: ['eir'] },
        mistakes: [
          { when: { kind: 'term', accept: ['auc'] }, msg: 'Az AuC az **előfizetőt** hitelesíti ($K_i$, IMSI alapján). A készülék (IMEI) listáit az EIR tartja.' },
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR az előfizetői adatokat tárolja. A készülékek tiltólistája az EIR-ben van.' },
        ],
        explain: 'Az MSC/VLR lekéri a készüléktől az IMEI-t, és az **EIR**-nél ellenőrzi: fehér lista = engedélyezett, fekete = tiltott (pl. lopott), szürke = megfigyelt.',
      },
      {
        id: 'c_eir_halo',
        prompt: '(c) Barangolásnál melyik hálózat EIR-jénél ellenőrzik a készüléket?',
        hints: ['A rádiós elemek, az MSC/VLR és az EIR azé a hálózaté, ahol a készülék éppen van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A kiszolgáló (látogatott) hálózatáénál', correct: true },
            { text: 'Az előfizető honos hálózatáénál', why: 'A honos hálózaté az AuC és a HLR (előfizetői adatok). Az IMEI-t a kiszolgáló MSC a **saját** hálózata EIR-jénél ellenőrzi.' },
            { text: 'Mindkét hálózat EIR-jénél', why: 'Egy ellenőrzés van: a kiszolgáló MSC a saját EIR-jét kérdezi.' },
          ],
        },
        explain: 'Az EIR barangolásnál is a **kiszolgáló** hálózaté (azé, ahol a készülék van); az AuC és a HLR mindig a **honos** hálózaté.',
      },
      {
        id: 'r_imsi_hol',
        prompt: 'Rokon kérdés: hol tárolják az IMSI-t tartósan? (elemek vesszővel)',
        hints: ['A kártyán, és a honos hálózat két elemében: az egyik az előfizetői adatokat, a másik a hitelesítő kulcsot rendeli hozzá.', 'A kiszolgáló VLR csak ideiglenesen tárolja (ha beírod, nem hiba).'],
        expected: { kind: 'set', items: [['SIM'], ['hlr'], ['auc']], optional: [['vlr']] },
        mistakes: [
          { when: { kind: 'set', items: [['SIM'], ['hlr'], ['auc'], ['eir']] }, msg: 'Az EIR a **készülékek** (IMEI) listáit tartja, az IMSI-t nem. Az IMSI helye: SIM, HLR, AuC (és ideiglenesen a VLR).' },
          { when: { kind: 'set', items: [['SIM'], ['vlr']] }, msg: 'Hiányzik a honos hálózat két eleme: a HLR (előfizetői adatok) és az AuC ($K_i$ az IMSI-hez rendelve). A VLR csak ideiglenesen tárolja.' },
        ],
        explain: 'Az **IMSI** (15 jegy: MCC (216) + MNC + MSIN) a SIM-en, a honos **HLR**-ben és **AuC**-ben van, ideiglenesen a kiszolgáló VLR-ben is. A honos szolgáltató adja a SIM kiadásakor.',
      },
      {
        id: 'r_auc',
        prompt: 'Rokon kérdés: hitelesítéskor melyik azonosító alapján keresi ki az AuC a $K_i$-t?',
        hints: ['A VLR a honos HLR/AuC-től kér hitelesítési hármasokat (RAND, SRES, $K_c$). Melyik azonosítót ismeri az AuC?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az IMSI alapján', correct: true },
            { text: 'A TMSI alapján', why: 'A TMSI-t a kiszolgáló VLR adta, csak ott értelmes; a honos AuC nem ismeri. A VLR a TMSI-hez tartozó IMSI-vel kérdez.' },
            { text: 'Az IMEI alapján', why: 'Az IMEI a készüléké, az AuC az **előfizetőt** hitelesíti.' },
            { text: 'Az MSISDN (hívószám) alapján', why: 'Az MSISDN-t a HLR rendeli az IMSI-hez a hívások irányításához; a hitelesítés az IMSI-vel megy.' },
          ],
        },
        explain: 'A VLR az **IMSI**-vel kér hármasokat; az AuC az IMSI alapján kikeresi a $K_i$-t, sorsol egy RAND-ot, és kiszámolja $\\mathrm{SRES}=\\mathrm{A3}(K_i,\\mathrm{RAND})$-t és $K_c=\\mathrm{A8}(K_i,\\mathrm{RAND})$-t. A VLR a RAND-ot a SIM-nek küldi, összeveti a választ az SRES-szel, egyezéskor a $K_c$-vel bekapcsolja a titkosítást.',
      },
      {
        id: 'r_csere',
        prompt: 'Rokon kérdés: ha a SIM-et másik készülékbe teszed, mi változik?',
        hints: ['Melyik azonosító van a kártyán, és melyik a készüléken?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az IMEI változik, az IMSI nem', correct: true },
            { text: 'Az IMSI változik, az IMEI nem', why: 'Fordítva: az IMSI a SIM-en van, vele együtt költözik. A készülék cseréjével az IMEI lesz más.' },
            { text: 'Mindkettő változik', why: 'Az IMSI a kártyáé, az marad; csak a készülék (IMEI) más.' },
            { text: 'Egyik sem változik', why: 'Az IMEI a készülékhez tartozik, más készülékben más az IMEI.' },
          ],
        },
        explain: `| | mit azonosít | ki adja / hol tárolják | mire való |
|---|---|---|---|
| IMSI | az előfizetőt (SIM), 15 jegy | honos szolgáltató; SIM, HLR, AuC (ideiglenesen VLR) | hitelesítés, előfizetői adatok, számlázás, barangolás |
| TMSI | az előfizetőt ideiglenesen, 32 bit | a kiszolgáló VLR; SIM és VLR | a rádiós szakaszon az IMSI helyett: névtelenség |
| IMEI | a készüléket, 15 jegy | a gyártó; a készülék, listákon az EIR | lopott/tiltott készülék kiszűrése |

Más készülékben az IMSI (a SIM-mel együtt) marad, az **IMEI** más lesz.`,
      },
    ],
    summary: `| kérdés | válasz |
|---|---|
| (a) SIM | IMSI és $K_i$ tárolása; hitelesítés (A3: RAND → SRES); $K_c$-generálás (A8); PIN/PUK; TMSI, LAI, SMSC-cím, SMS, telefonkönyv |
| (b) TMSI | a VLR adja; a rádiós szakaszon (paging, helyzetfrissítés) az IMSI helyett: névtelenség |
| (c) IMEI | a készülék azonosítója (gyártó); a kiszolgáló MSC az EIR-nél ellenőrzi (fekete lista: lopott) |
| rokon | IMSI: előfizető, SIM + HLR + AuC; TMSI: ideiglenes, VLR; IMEI: készülék, EIR |

**Csapdák:** a TMSI-t nem a HLR és nem az AuC adja, hanem a VLR. Az IMEI a készüléké, az IMSI a SIM-é. Az EIR a kiszolgáló hálózaté, az AuC a honos hálózaté.`,
  },
  // ================================================================== d5
  {
    id: 'v26_d5',
    exam: '2024.06.14/3',
    topic: 'v26_mobil',
    title: 'SMS útja: MSC, SMSC, HLR; FNR',
    statement: `Válaszolja meg az alábbi kérdéseket a mobiltelefónia világából!

- (a) A az $\\alpha$, B pedig a $\\beta$ hálózat előfizetője, mindketten saját honos hálózatuk területén tartózkodnak. A az $\\mathrm{MSC}_A$-n, B az $\\mathrm{MSC}_B$-n keresztül csatlakozik a hálózathoz (MSC: Mobile Switching Centre, mobilkapcsoló központ). A SMS-t küld B-nek. Jelölje be, hogy mely szolgáltató HLR-je (Home Location Register, honos helyregiszter), illetve SMSC-je (Short Message Service Centre, SMS-központ) szerepel az alábbi, a küldés lépéseit bemutató ábrán!
- (b) Mi történik, ha $\\mathrm{MSC}_B$ nem tudja eljuttatni az SMS-t B-hez? Miképp fordulhat ez elő?
- (c) Mi az FNR? Mire használják a GSM hálózatokban?

Az ábra üzenetei (életvonalak: $\\mathrm{MSC}_A$, SMSC$_?$, HLR$_?$, $\\mathrm{MSC}_B$):

| # | honnan → hová | üzenet |
|---|---|---|
| 1 | $\\mathrm{MSC}_A$ → SMSC$_?$ | ForwardSM($\\mathrm{MSISDN}_A$, $\\mathrm{MSISDN}_B$, TXT) |
| 2 | SMSC$_?$ → $\\mathrm{MSC}_A$ | OK |
| 3 | SMSC$_?$ → HLR$_?$ | SendRoutingInfo4SM($\\mathrm{MSISDN}_B$) |
| 4 | HLR$_?$ → SMSC$_?$ | SendRoutingInfo4SM($\\mathrm{IMSI}_B$, $\\mathrm{MSC}_B$) |
| 5 | SMSC$_?$ → $\\mathrm{MSC}_B$ | ForwardSM($\\mathrm{MSISDN}_A$, $\\mathrm{IMSI}_B$, TXT) |
| 6 | $\\mathrm{MSC}_B$ → SMSC$_?$ | OK |

MSISDN: hívószám; IMSI (International Mobile Subscriber Identity): nemzetközi előfizető-azonosító.`,
    source: '2024.06.14 (2024 tavasz, 2. vizsga), 3. feladat, 3 pont (a lap fényképe; az ábra az átiratból) · tananyag: gyak10, P.10.3',
    start: `Az SMS két szakaszban megy: **feladás** (1–2: a küldő a saját SMSC-jébe adja fel) és **kézbesítés** (3–6: az SMSC megkérdezi a címzett HLR-jét, hol van, és az ottani MSC-nek küldi).

Két szabály:
- az **SMSC a küldőé** (a címe a küldő készülékében/SIM-jén van beállítva);
- a **HLR a címzetté** (csak az tudja, hol van a címzett).

A (b)-nél gondold végig, ki tárolja közben az üzenetet, és honnan tudja meg, mikor érdemes újra próbálni.`,
    steps: [
      {
        id: 'a_smsc',
        prompt: '(a) Melyik szolgáltató SMSC-je szerepel az ábrán?',
        hints: ['Az 1. üzenetben $\\mathrm{MSC}_A$ adja fel az SMS-t. Kinek a beállított SMSC-jébe?'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('SMSC'), correct: true },
            { text: b('SMSC'), why: 'Nem a címzett SMSC-je kézbesít: a küldő A a saját (honos, $\\alpha$) SMSC-jébe adja fel az üzenetet, ennek a címe van az ő készülékében.' },
            { text: `${a('SMSC')} és ${b('SMSC')} is`, why: 'Egy SMSC kezeli az üzenetet végig: a küldőé. A címzett hálózatában csak az MSC (és a HLR) vesz részt.' },
          ],
        },
        explain: 'Az SMS-t a **küldő** (A, $\\alpha$-előfizető) honos SMSC-je, az **SMSC$_\\alpha$** fogadja (1–2), tárolja és kézbesíti (3–6).',
      },
      {
        id: 'a_hlr',
        prompt: '(a) Melyik szolgáltató HLR-je szerepel az ábrán?',
        hints: ['A 3. üzenetben az SMSC a $\\mathrm{MSISDN}_B$ alapján kérdezi meg, hol van a címzett. Kinek a helyét ki tudja?'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('HLR'), correct: true },
            { text: a('HLR'), why: 'Az $\\alpha$ HLR a küldő A adatait tartja. A címzett B helyét (melyik MSC alatt van) csak B honos HLR-je, a HLR$_\\beta$ tudja.' },
            { text: `${a('HLR')} és ${b('HLR')} is`, why: 'Az útvonalhoz csak a címzett helye kell, ezt egyetlen HLR tárolja: B honos HLR-je.' },
          ],
        },
        explain: 'A kézbesítéshez azt kell tudni, hol van a **címzett**: az SMSC$_\\alpha$ a B honos HLR-jét, a **HLR$_\\beta$**-t kérdezi (3), amely visszaadja B IMSI-jét és a kiszolgáló $\\mathrm{MSC}_B$ címét (4).',
      },
      {
        id: 'a_imsi',
        prompt: '(a) Miért az $\\mathrm{IMSI}_B$ azonosítja a címzettet az 5. üzenetben (az 1.-ben még az $\\mathrm{MSISDN}_B$)?',
        hints: ['Mit adott vissza a HLR a 4. üzenetben, és mi alapján tartja nyilván az MSC/VLR a kiszolgált előfizetőket?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A HLR ezt adta vissza; az $\\mathrm{MSC}_B$/VLR IMSI alapján ismeri B-t', correct: true },
            { text: 'Mert az IMSI rövidebb, így kevesebb jelzés megy', why: 'Nem a hossz számít: az MSC/VLR a kiszolgált előfizetőket IMSI (és TMSI) szerint tartja nyilván, a hívószámot nem ismeri.' },
            { text: 'Mert az SMSC az IMSI-t a SIM-ről olvassa ki', why: 'Az SMSC nem lát bele B SIM-jébe; az $\\mathrm{IMSI}_B$-t a HLR$_\\beta$ adta meg a 4. üzenetben.' },
            { text: 'Mert az $\\mathrm{MSISDN}_B$ titkos, nem mehet tovább', why: 'A hívószám nem titkos. A HLR$_\\beta$ rendeli hozzá az IMSI-t, és a kiszolgáló MSC/VLR ezt ismeri.' },
          ],
        },
        explain: 'Az MSISDN (hívószám) a HLR-ben van az IMSI-hez rendelve. A HLR$_\\beta$ a 4. üzenetben az $\\mathrm{IMSI}_B$-t és az $\\mathrm{MSC}_B$ címét adja vissza; a kiszolgáló $\\mathrm{MSC}_B$/VLR az IMSI alapján találja meg B-t, és keresés (paging) után kézbesít.',
      },
      {
        id: 'b_ok',
        prompt: '(b) Miképp fordulhat elő, hogy az $\\mathrm{MSC}_B$ nem tudja kézbesíteni az SMS-t?',
        hints: ['Az MSC kézbesítéskor keresi (paging) a készüléket, és átadja neki az üzenetet. Mi akadályozhatja ezt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'B ki van kapcsolva, nincs lefedettség, vagy tele a tárhelye', correct: true },
            { text: 'A és B különböző szolgáltatónál van', why: 'Szolgáltatók között is megy az SMS: az SMSC$_\\alpha$ a HLR$_\\beta$-tól megtudja az útvonalat. Ez nem akadály.' },
            { text: 'B éppen külföldön barangol', why: 'Barangolónak is kézbesíthető: a HLR$_\\beta$ a látogatott MSC címét adja vissza.' },
            { text: 'A az elküldés után kikapcsolta a telefonját', why: 'Az üzenet az 1–2. lépés után már az SMSC$_\\alpha$-ban van, a küldőre többé nincs szükség.' },
          ],
        },
        explain: 'Az $\\mathrm{MSC}_B$ „nem OK”-t jelez, ha B **ki van kapcsolva**, **nincs lefedettség** (nem válaszol a keresésre), vagy **megtelt az SMS-tárhelye**.',
      },
      {
        id: 'b_hol',
        prompt: '(b) Sikertelen kézbesítés után hol vár az üzenet?',
        hints: ['Melyik elem fogadta el az üzenetet a 2. lépésben („OK”), és kinek a feladata a kézbesítés?'],
        expected: {
          kind: 'choice',
          options: [
            { text: `Az ${a('SMSC')}-ben`, correct: true },
            { text: `A ${b('HLR')}-ben`, why: 'A HLR nem tárol üzenetet, csak **megjelöli** B-nél, hogy üzenet vár rá, és szól, ha B elérhető lesz.' },
            { text: 'Az $\\mathrm{MSC}_B$-ben', why: 'Az MSC csak hibát jelez az SMSC-nek, nem tárol üzenetet.' },
            { text: 'B VLR-jében', why: 'A VLR az előfizető helyét és ideiglenes adatait tartja, üzenetet nem.' },
          ],
        },
        explain: 'Az **SMSC$_\\alpha$** megőrzi az üzenetet, és az érvényességi idő lejártáig időnként újrapróbálja. A HLR csak jelzi, hogy üzenet vár.',
      },
      {
        id: 'b_alert',
        prompt: '(b) Honnan tudja meg az SMSC, hogy B újra elérhető?',
        hints: ['A HLR mindig tudja, ha az előfizetője újra bejelentkezik (bekapcsol, lefedettségbe ér).'],
        expected: {
          kind: 'choice',
          options: [
            { text: `A ${b('HLR')} megjelöli B-t, és szól az SMSC-nek (Alert)`, correct: true },
            { text: 'Az $\\mathrm{MSC}_B$ maga kézbesíti később, az SMSC nélkül', why: 'Az MSC nem tárolja az üzenetet, nincs mit később kézbesítenie. Az SMSC küldi újra.' },
            { text: 'B készüléke bekapcsoláskor lekéri az SMSC-től', why: 'A készülék nem kérdezi az SMSC-t. A bejelentkezésről a VLR/HLR tud, és a HLR értesíti az SMSC-t.' },
            { text: `Az ${a('HLR')} értesíti, mert A az előfizetője`, why: 'A címzett B, az ő elérhetőségét a **HLR$_\\beta$** tartja nyilván.' },
          ],
        },
        explain: `| lépés | elem | mi történik |
|---|---|---|
| 6' | $\\mathrm{MSC}_B$ → SMSC$_\\alpha$ | „nem OK” |
| 7 | SMSC$_\\alpha$ | megőrzi, időnként újrapróbálja |
| 8 | SMSC$_\\alpha$ → HLR$_\\beta$ | ReportSMDeliveryStatus: jelölje meg B-t |
| 9 | $\\mathrm{MSC}_B$/VLR → HLR$_\\beta$ | B újra elérhető: Ready4SM |
| 10 | HLR$_\\beta$ → SMSC$_\\alpha$ | AlertServiceCentre → újabb kézbesítés (3–6) |`,
      },
      {
        id: 'c_fnr',
        prompt: '(c) Mi az FNR (Flexible Number Register), és mire használják?',
        hints: ['Egy hívószám („06-70-…”) más szolgáltatóhoz is átvihető. Honnan tudja a hálózat, melyik HLR-t kell kérdezni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Számhordozhatósági adatbázis: melyik HLR-hez tartozik egy szám', correct: true },
            { text: 'Készülék-nyilvántartás: tiltott IMEI-k listája', why: 'Ez az EIR (Equipment Identity Register).' },
            { text: 'Ideiglenes számot ad a barangoló előfizetőnek', why: 'Ez az MSRN (Mobile Station Roaming Number), a látogatott VLR adja.' },
            { text: 'SMS-ek tárolása kézbesítésig', why: 'Ez az SMSC feladata.' },
          ],
        },
        explain: 'Az **FNR** (Flexible Number Register) számhordozhatósági adatbázis: megmondja, hogy egy más szolgáltatóhoz vitt („hordozott”) hívószám ténylegesen melyik hálózat HLR-jéhez tartozik. Hívás- és SMS-irányításkor így az előhívó szerinti HLR helyett a valódit kérdezik (a 3. lépésben is ez igazít útba).',
      },
    ],
    summary: `| kérdés | válasz |
|---|---|
| (a) SMSC | **SMSC$_\\alpha$** (a küldő A-é) |
| (a) HLR | **HLR$_\\beta$** (a címzett B-é) |
| (b) ok | B kikapcsolt, nincs lefedettség, megtelt tárhely |
| (b) mi történik | az SMSC$_\\alpha$ tárolja és újrapróbálja; a HLR$_\\beta$ megjelöli, és szól (Alert), ha B elérhető |
| (c) FNR | számhordozhatósági adatbázis |

**Csapda:** az SMSC a **küldőé**, a HLR a **címzetté**. Az üzenet az SMSC-ben vár, nem a HLR-ben vagy a VLR-ben.`,
  },
  // ================================================================== d6
  {
    id: 'v26_d6',
    exam: '2026 2. vizsga/2',
    topic: 'v26_mobil',
    title: 'Barangolás jelölőnégyzetekkel: hívás, cellaváltás, újraindítás, SMS',
    statement: `Adott két különböző GSM-szolgáltató: Alfa-GSM és Beta-GSM. MS-A az Alfa hálózat előfizetője, MS-B a Beta hálózat előfizetője – és épp egymás hálózatában barangolnak („roaming”). A szavak, kifejezések előtt álló négyszögekben két egymást keresztező vonallal jelölje meg az alábbiak közül az igaz állításokat! A felsorolt elemek közül kell kiválasztani a helyeset, és 1-1 pontot csak a teljesen jó megoldás ér!

- **a)** Amikor MS-A felhívja MS-B-t, akkor – a felsoroltak közül – legelőbb ☐ Alfa-BSC ☐ Beta-BSC ☐ Alfa-MSC ☐ Beta-GMSC értesül a hívásról. A hívás létrehozásához ☐ Alfa-HLR ☐ Beta-HLR ☐ semelyik HLR lekérdezése szükséges.
- **b)** Az 5 perces hívás alatt MS-A egy távolsági buszon utazik egy autópályán, és a hívás közben cellaváltás történik. Erről a tényről tudomást szerezhetnek a következő hálózati elemek: ☐ Alfa-BSC ☐ Beta-BSC ☐ Beta-MSC ☐ Beta-HLR ☐ Beta-FNR. A hívás után tulajdonosa az MS-A-t újraindítja. Az újraindítás folyamán lekérdezésre kerül – a felsoroltak közül – ☐ Alfa-FNR ☐ Beta-VLR ☐ Beta-EIR ☐ Alfa-VLR.
- **c)** A hívás bontása után MS-B SMS-t küld MS-A-nak, amelyről – a felsoroltak közül – értesül: ☐ Alfa-SMSC ☐ Beta-SMSC ☐ Beta-MSC ☐ Beta-HLR ☐ Alfa-EIR. Ha MS-A nem tudja fogadni az SMS-t, akkor a későbbi kézbesítés lehetőségéről ☐ Alfa-SMSC ☐ Beta-SMSC ☐ Beta-MSC ☐ Beta-BSC értesítést kérhet az Alfa-HLR berendezéstől.

Rövidítések: BSC (Base Station Controller, bázisállomás-vezérlő), MSC (Mobile Switching Centre, mobilkapcsoló központ), GMSC (Gateway MSC, átjáró-kapcsolóközpont), HLR (Home Location Register, honos helyregiszter), VLR (Visitor Location Register, látogatói helyregiszter), EIR (Equipment Identity Register, készülékazonosító-regiszter), SMSC (Short Message Service Centre, SMS-központ), FNR (Flexible Number Register, számhordozhatósági adatbázis).

**Válasz formája:** a bejelölendő elemek vesszővel, pl. \`Beta-BSC, Beta-MSC\` (vagy \`BSC_beta\`, \`β-BSC\`).`,
    source: '2026, 2. vizsga, 2. feladat (a, b, c: 1-1 pont, csak a teljesen jó jelölés ér pontot) · a lap fényképe kék hallgatói és piros javítói jelölésekkel; hivatalos megoldókulcs nincs · rokon: 2013.12.16/8',
    start: `Először írd fel, ki hol van:

| | előfizető | most itt van | kiszolgálója |
|---|---|---|---|
| MS-A | Alfa | Beta hálózat | Beta-BSC, Beta-MSC/VLR |
| MS-B | Beta | Alfa hálózat | Alfa-BSC, Alfa-MSC/VLR |

Utána minden négyszögnél alkalmazd a szabályt:
${SZABALY}

Hívásnál a **hívott** HLR-jét kérdezik. A tipikus tévedés: „MS-A Alfa-előfizető, tehát minden Alfa”.`,
    steps: [
      {
        id: 'a_elso',
        prompt: 'a) A felsoroltak közül melyik értesül **legelőbb** MS-A hívásáról? (Alfa-BSC, Beta-BSC, Alfa-MSC, Beta-GMSC)',
        hints: ['MS-A a Beta hálózatban van: a hívásigénye a kiszolgáló BTS-en át fut be.', 'A BTS nincs a listán; a következő elem a BTS-t vezérlő BSC.'],
        expected: { kind: 'set', items: [['BSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['BSC_alfa']] }, msg: 'Ezt jelölte a hallgató, a javító áthúzta. MS-A Alfa-előfizető, de a **Beta** hálózatban van: az Alfa rádiós hálózata nem látja a hívásindítást.' },
          { when: { kind: 'set', items: [['GMSC_beta']] }, msg: 'A Beta-GMSC csak a Beta-BSC és a Beta-MSC után, a Beta-HLR lekérdezésekor kerül sorra. Legelőbb a rádiós oldal (Beta-BSC) értesül.' },
          { when: { kind: 'set', items: [['MSC_alfa']] }, msg: 'Az Alfa-MSC MS-B-t szolgálja ki: a hívás csak a végén, az MSRN (barangolási szám) alapján jut el hozzá.' },
        ],
        explain: 'MS-A hívásigénye a kiszolgáló Beta-BTS-en át elsőként a **Beta-BSC**-hez fut, onnan a Beta-MSC-hez, a Beta-GMSC-hez, és csak a végén jut az Alfa hálózatba.',
      },
      {
        id: 'a_hlr',
        prompt: 'a) Melyik HLR lekérdezése szükséges a hívás létrehozásához? (Alfa-HLR, Beta-HLR, semelyik)',
        hints: ['Kinek a helyét kell kideríteni a híváshoz, és ki az ő honos hálózata?'],
        expected: { kind: 'set', items: [['HLR_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['HLR_alfa']] }, msg: 'Az Alfa-HLR a **hívó** MS-A honos HLR-je; a hívás irányításához nem kérdezik. A hívott MS-B Beta-előfizető.' },
          { when: { kind: 'set', items: [['HLR_alfa'], ['HLR_beta']] }, msg: 'Csak a hívott helyét kell kideríteni, ezt egyetlen HLR tárolja: MS-B honos HLR-je, a Beta-HLR. Csak a teljesen jó jelölés ér pontot.' },
          { when: { kind: 'term', accept: ['semelyik', 'egyik sem', 'semelyik HLR'] }, msg: 'MS-B barangol, a helyét (melyik VLR alatt van) csak a honos HLR-je ismeri. Le kell kérdezni.' },
        ],
        explain: 'A **hívott** MS-B Beta-előfizető: a **Beta-HLR** tudja, hogy az Alfa VLR alatt van, és tőle kér barangolási számot (MSRN).',
      },
      {
        id: 'b_handover',
        prompt: 'b) Mely elemek szerezhetnek tudomást a hívás közbeni cellaváltásról? (Alfa-BSC, Beta-BSC, Beta-MSC, Beta-HLR, Beta-FNR)',
        hints: ['Hívás közbeni cellaváltás = handover (hívásátadás). Melyik hálózat intézi?', 'A kiszolgáló BSC méri és vezérli; BSC-k közötti váltásnál az MSC vezényel (a buszon BSC-határ is átléphető).'],
        expected: { kind: 'set', items: [['BSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['MSC_beta']] }, msg: 'Ezt jelölte a hallgató; a javító pirossal pótolta a **Beta-BSC**-t. A kiszolgáló BSC méri a jelszinteket és vezérli az átadást.' },
          { when: { kind: 'set', items: [['BSC_alfa'], ['BSC_beta'], ['MSC_beta']] }, msg: 'Az Alfa-BSC nem: MS-A nem az Alfa hálózatban van, és szolgáltatók között nincs handover.' },
          { when: { kind: 'set', items: [['BSC_beta'], ['MSC_beta'], ['HLR_beta']] }, msg: 'A Beta-HLR nem: MS-A nem Beta-előfizető, és handoverről HLR amúgy sem értesül.' },
          { when: { kind: 'set', items: [['BSC_beta'], ['MSC_beta'], ['FNR_beta']] }, msg: 'Az FNR számhordozhatósági adatbázis, a mozgáshoz nincs köze.' },
        ],
        explain: 'Beszélgetés közbeni cellaváltás = **handover**: a kiszolgáló (Beta) hálózat **Beta-BSC**-je méri és vezérli, BSC-k közötti váltásnál a **Beta-MSC** vezényli. HLR-hez beszélgetés közben nem megy hír.',
      },
      {
        id: 'b_ujraind',
        prompt: 'b) Az újraindításkor melyik elemek kerülnek lekérdezésre? (Alfa-FNR, Beta-VLR, Beta-EIR, Alfa-VLR)',
        hints: ['Újraindításkor a készülék bejelentkezik (IMSI attach / helyzetfrissítés) abban a hálózatban, ahol van.', 'A kiszolgáló VLR veszi fel a bejelentkezést, és a kiszolgáló MSC a saját EIR-jénél ellenőrizheti a készülék IMEI-jét.'],
        expected: { kind: 'set', items: [['VLR_beta'], ['EIR_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['VLR_alfa']] }, msg: 'Ezt jelölte a hallgató, hibásan. MS-A nem az Alfa területén van: a bejelentkezést a **Beta-VLR** veszi fel (az Alfa-HLR frissülhet, a VLR-je nem), és a Beta-EIR ellenőrzi a készüléket.' },
          { when: { kind: 'set', items: [['VLR_beta']] }, msg: 'Hiányzik a **Beta-EIR**: a kiszolgáló MSC a bejelentkező készülék IMEI-jét a saját hálózata EIR-jénél ellenőrzi.' },
          { when: { kind: 'set', items: [['VLR_beta'], ['EIR_beta'], ['FNR_alfa']] }, msg: 'Az Alfa-FNR nem: bejelentkezéskor nincs hívószám-irányítás, az azonosítás IMSI/TMSI alapján megy.' },
          { when: { kind: 'set', items: [['VLR_alfa'], ['EIR_alfa']] }, msg: 'MS-A a Beta hálózatban van: a VLR és az EIR azé a hálózaté, ahol a készülék van.' },
        ],
        explain: 'Újraindításkor a készülék **bejelentkezik** a kiszolgáló hálózatban: a **Beta-VLR** veszi fel, és hitelesítési adatot kér az Alfa-HLR/AuC-től; a kiszolgáló MSC a **Beta-EIR**-nél ellenőrzi az IMEI-t. (Feltevés: az IMEI-ellenőrzés a tárgy konvenciója; a valóságban szolgáltatói opció.)',
      },
      {
        id: 'c_sms',
        prompt: 'c) MS-B SMS-t küld MS-A-nak. A felsoroltak közül melyek értesülnek róla? (Alfa-SMSC, Beta-SMSC, Beta-MSC, Beta-HLR, Alfa-EIR)',
        hints: ['Az SMS-t a **küldő** honos SMSC-je fogadja. Ki a küldő?', 'A kézbesítés azon az MSC-n át megy, amelyik a **címzettet** (MS-A) kiszolgálja. Hol van MS-A?'],
        expected: { kind: 'set', items: [['SMSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['SMSC_beta'], ['MSC_beta'], ['EIR_alfa']] }, msg: 'Ezt jelölte a hallgató: a Beta-SMSC és a Beta-MSC jó, de az **Alfa-EIR** hibás. Az EIR csak IMEI-listákat tart, SMS-ről nem kap hírt.' },
          { when: { kind: 'set', items: [['SMSC_beta'], ['MSC_beta'], ['HLR_beta']] }, msg: 'A Beta-HLR nem: a **címzett** (MS-A) HLR-jét kérdezik, az az Alfa-HLR.' },
          { when: { kind: 'set', items: [['SMSC_alfa'], ['MSC_beta']] }, msg: 'Az SMS-t a **küldő** (MS-B, Beta-előfizető) honos SMSC-je kezeli; az, hogy MS-B az Alfa hálózatban van, ezen nem változtat.' },
        ],
        explain: 'Út: MS-B (az Alfa rádiós hálózatán és Alfa-MSC-jén át) → **Beta-SMSC** (a küldő honos SMSC-je) → Alfa-HLR (a címzett HLR-je: MS-A a Beta-MSC alatt van) → **Beta-MSC** → MS-A.',
      },
      {
        id: 'c_alert',
        prompt: 'c) Ha MS-A nem tudja fogadni az SMS-t, melyik elem kérhet értesítést az Alfa-HLR-től a későbbi kézbesítés lehetőségéről? (Alfa-SMSC, Beta-SMSC, Beta-MSC, Beta-BSC)',
        hints: ['Az kér értesítést, akinél az üzenet vár.'],
        expected: { kind: 'set', items: [['SMSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['SMSC_alfa']] }, msg: 'Ezt jelölte a hallgató, a javító a Beta-SMSC-t jelölte helyette. Az Alfa-SMSC-nél nincs az üzenet: a küldő MS-B Beta-előfizető.' },
          { when: { kind: 'set', items: [['MSC_beta']] }, msg: 'A Beta-MSC csak hibát jelez az SMSC-nek, nem tárol üzenetet, így értesítést sem kér.' },
          { when: { kind: 'set', items: [['BSC_beta']] }, msg: 'A BSC rádiós elem, a HLR-rel nem kommunikál.' },
        ],
        explain: 'Az üzenetet tároló **Beta-SMSC** kér jelzést (ReportSMDeliveryStatus), és az Alfa-HLR AlertServiceCentre üzenettel szól neki, ha MS-A újra elérhető.',
      },
    ],
    summary: `| alkérdés | bejelölendő |
|---|---|
| a) legelőbb | Beta-BSC |
| a) HLR | Beta-HLR |
| b) cellaváltás | Beta-BSC, Beta-MSC |
| b) újraindítás | Beta-VLR, Beta-EIR |
| c) SMS | Beta-SMSC, Beta-MSC |
| c) értesítést kér | Beta-SMSC |

**A hallgatói jelölések hibái:** a) Alfa-BSC; b) hiányzott a Beta-BSC, és Alfa-VLR a Beta-VLR + Beta-EIR helyett; c) Alfa-EIR, és Alfa-SMSC a Beta-SMSC helyett. Tipikus tévedés: „MS-A Alfa-előfizető, tehát minden Alfa”.`,
  },
  // ================================================================== d7
  {
    id: 'v26_d7',
    exam: '2025.06.06/5',
    topic: 'v26_mobil',
    title: 'Vállalati forgalom: 7 hívás/perc, 0,1 % torlódás',
    statement: `Egy vállalatnál felkértek minket a távközlési infrastruktúra megtervezésére. A munkatársak a forgalmas órában külső ügyfelektől percenként hét hívást kapnak ($\\lambda=7\\ \\mathrm{1/perc}$), és megfigyeltük, hogy a hívások tartási ideje (átlagos beszélgetési idő) három perc ($h=3\\ \\mathrm{perc}$).

- a) Mekkora a felajánlott forgalom ($A$)?
- b) Száz hívásból várhatóan mennyi olyannal találkozunk, amelyik hat percnél hosszabb?
- c) Hány kiszolgáló egységet ($N$) kell telepíteni, ha a torlódás valószínűsége ($P_B$) nem haladhatja meg a 0,1 % szintet? Megoldását jelölje az Erlang B diagramon!
- d) Mennyi lesz így a kiszolgálók átlagos kihasználtsága ($\\rho$)?

A lapon log–log Erlang-B görbesereg van; a diagram helyett a c) lépésnél megkapod a szükséges értékeket. Feltevés: a tartási idő exponenciális eloszlású.`,
    source: '2025.06.06, 5. feladat (4 alpont; nyomtatott lap Erlang-B görbesereggel) · bevezetője = a 2021-es K15',
    start: `Négy egymásra épülő lépés:

- a) A forgalom definíciója: $A=\\lambda h$ (ügyelj az időegységekre).
- b) Exponenciális tartási időnél annak valószínűsége, hogy egy hívás $x$-nél tovább tart: $e^{-x/h}$. Ezt szorozd 100-zal.
- c) Veszteséges rendszer (a torlódott hívás elvész): **Erlang-B**. Azt a **legkisebb** $N$-t keresed, amelyre $P_B(A;N)\\le0{,}1\\%$.
- d) A kihasználtság a ténylegesen lebonyolított forgalom egy kiszolgálóra jutó része.`,
    steps: [
      {
        id: 'a_A',
        prompt: 'a) Mekkora a felajánlott forgalom $A$?',
        hints: ['$A=\\lambda h$, azonos időegységben.', '$A=7\\ \\mathrm{1/perc}\\cdot3\\ \\mathrm{perc}$'],
        expected: { kind: 'number', value: 21, unit: 'Erl', tol: 0.01 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 2.333, unit: 'Erl' }, msg: 'Osztottál ($7/3$). A forgalom $A=\\lambda h$: szorzat.' },
          { when: { kind: 'number', value: 1260, unit: 'Erl' }, msg: 'A $\\lambda$-t órára váltottad (420/óra), a $h$-t percben hagytad. Azonos időegység kell: $7\\ \\mathrm{1/perc}\\cdot3\\ \\mathrm{perc}=21$.' },
          { when: { kind: 'number', value: 0.35, unit: 'Erl' }, msg: 'A $h$-t órára váltottad (0,05 óra), a $\\lambda$-t percben hagytad. Azonos időegység kell.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto7\\ \\mathrm{1/perc}$, $h\\mapsto3\\ \\mathrm{perc}$

**Számolva:** $A=21\\ \\mathrm{Erl}$

Átlagosan 21 hívás folyik egyszerre a forgalmas órában.`,
      },
      {
        id: 'b_kepl',
        prompt: 'b) Exponenciális tartási időnél mekkora annak a valószínűsége, hogy egy hívás $x$-nél tovább tart?',
        hints: ['Az exponenciális eloszlás eloszlásfüggvénye $F(x)=1-e^{-x/h}$. A „tovább tart” a farka.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P(t>x)=e^{-x/h}$', correct: true },
            { text: '$P(t>x)=1-e^{-x/h}$', why: 'Ez az eloszlásfüggvény, $P(t\\le x)$: annak a valószínűsége, hogy a hívás legfeljebb $x$ ideig tart.' },
            { text: '$P(t>x)=h/x$', why: 'Az exponenciális eloszlás farka nem arányos: $e^{-x/h}$. A $h/x=3/6=50\\%$ hibás gondolat.' },
            { text: '$P(t>x)=e^{-h/x}$', why: 'Fordítva van a kitevő: $x/h$ (hány átlagos tartási idő a határ). Így nagy $x$-re 1-hez tartana, pedig 0-hoz kell.' },
          ],
        },
        explain: 'Exponenciális tartási időnél $\\mu=1/h$, és $P(t>x)=1-F(x)=e^{-x/h}$.',
      },
      {
        id: 'b_n',
        prompt: 'b) Száz hívásból várhatóan hány tart hat percnél tovább?',
        hints: ['$n_{>6}=100\\cdot e^{-x/h}$', '$n_{>6}=100\\cdot e^{-6/3}=100\\cdot e^{-2}$'],
        expected: { kind: 'number', value: 13.53, unit: '', tol: 0.01, alt: [13, 14] },
        placeholder: 'hívás',
        mistakes: [
          { when: { kind: 'number', value: 86.47, unit: '' }, msg: 'Ez $100\\cdot(1-e^{-2})$: a legfeljebb 6 percig tartó hívások száma. A kérdés a hosszabbakra vonatkozik: $100\\cdot e^{-2}$.' },
          { when: { kind: 'number', value: 50, unit: '' }, msg: 'A $3/6=50\\%$ arány nem jó: az exponenciális eloszlás farka $e^{-x/h}=e^{-2}$.' },
          { when: { kind: 'number', value: 36.79, unit: '' }, msg: 'Ez $100\\cdot e^{-1}$, a 3 percnél (egy átlagos tartási időnél) hosszabbak száma. A határ 6 perc: $e^{-6/3}=e^{-2}$.' },
        ],
        explain: `**Képlet:** $n_{>6}=100\\cdot e^{-x/h}$

**Behelyettesítés:** $x\\mapsto6\\ \\mathrm{perc}$, $h\\mapsto3\\ \\mathrm{perc}$

**Számolva:** $n_{>6}=100\\cdot e^{-2}=100\\cdot0{,}1353=13{,}5$

Száz hívásból kb. 13–14 tart hat percnél tovább.`,
      },
      {
        id: 'c_N',
        prompt: `c) Hány kiszolgáló ($N$) kell, hogy $P_B\\le0{,}1\\%$ legyen $A=21$ Erl mellett? Az Erlang-B értékek:

| $N$ | 34 | 35 | 36 | 37 |
|---|---|---|---|---|
| $P_B(21;N)$ | 0,233 % | 0,139 % | 0,081 % | 0,046 % |`,
        hints: ['A legkisebb $N$-t keresd, amelyre $P_B(21;N)\\le0{,}1\\%$.', 'A 0,1 % felső korlát: amelyik $N$-nél még fölötte van, az nem elég.'],
        expected: { kind: 'number', value: 36, unit: '', tol: 0.001 },
        placeholder: 'kiszolgáló',
        mistakes: [
          { when: { kind: 'number', value: 35, unit: '' }, msg: '35 kiszolgálóval $P_B=0{,}139\\%>0{,}1\\%$, ez még nem elég. A 0,1 % felső korlát, felfelé kerekítünk: 36.' },
          { when: { kind: 'number', value: 37, unit: '' }, msg: '37-tel is teljesül, de már 36-nál $0{,}081\\%\\le0{,}1\\%$. A **legkisebb** elég $N$-t keressük.' },
          { when: { kind: 'number', value: 21, unit: '' }, msg: '$N=A$ mellett a torlódás óriási volna (kb. 15 %). A 0,1 %-hoz sok tartalék kell: a táblázatból 36.' },
        ],
        explain: `**Képlet:** $P_B(A;N)=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}\\le P_{B,\\max}$, a legkisebb ilyen $N$

**Behelyettesítés:** $A\\mapsto21\\ \\mathrm{Erl}$, $P_{B,\\max}\\mapsto0{,}001$

**Számolva:** $P_B(21;35)=0{,}139\\%>0{,}1\\%$, $P_B(21;36)=0{,}081\\%\\le0{,}1\\%\\Rightarrow N=36$

A diagramon az $A=21$ függőleges és a 0,1 % vízszintes metszéspontja a 35-ös és a 36-os görbe közé esik: a nagyobbat, 36-ot kell választani.`,
      },
      {
        id: 'd_rho',
        prompt: 'd) Mekkora a kiszolgálók átlagos kihasználtsága $\\rho$? (arányként vagy %-ban)',
        hints: ['A kiszolgálók a lebonyolított forgalmat, $A(1-P_B)$-t viszik, ezt osztják meg egymás között.', '$\\rho=\\dfrac{21\\cdot(1-0{,}00081)}{36}$'],
        expected: { kind: 'number', value: 0.583, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 1.714, unit: '' }, msg: 'Fordítva osztottál ($N/A$). A kihasználtság legfeljebb 1 (100 %).' },
          { when: { kind: 'number', value: 0.417, unit: '' }, msg: 'Ez $1-\\rho$, a **szabad** idő aránya. A kihasználtság $A(1-P_B)/N\\approx0{,}58$.' },
          { when: { kind: 'number', value: 0.6, unit: '' }, msg: '35 kiszolgálóval számoltál ($21/35$). A c) eredménye $N=36$.' },
        ],
        explain: `**Képlet:** $\\rho=\\dfrac{A\\,(1-P_B)}{N}$

**Behelyettesítés:** $A\\mapsto21\\ \\mathrm{Erl}$, $P_B\\mapsto0{,}00081$, $N\\mapsto36$

**Számolva:** $\\rho=\\dfrac{20{,}98}{36}=0{,}583\\approx58\\%$

A kiszolgálók átlagosan az idő 58 %-ában foglaltak; a 0,1 %-os torlódáshoz ennyi tartalék kell.`,
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| a) | $A=7\\cdot3=$ **21 Erl** |
| b) | $100\\cdot e^{-6/3}=13{,}5$, kb. **13–14** hívás |
| c) | $P_B(21;35)=0{,}139\\%$, $P_B(21;36)=0{,}081\\%\\Rightarrow$ **36** kiszolgáló |
| d) | $\\rho=21\\cdot(1-0{,}0008)/36\\approx$ **58 %** |

**Csapdák:** a b)-ben nem 50 %, hanem $e^{-2}$. A c)-ben a 0,1 % felső korlát: 35-tel még 0,139 %, ezért 36.`,
  },
  // ================================================================== d8
  {
    id: 'v26_d8',
    exam: '2025.06.13/5',
    topic: 'v26_mobil',
    title: 'Forgalom mérési táblázatból: 0,5 % torlódás',
    statement: `Felkérték Önt egy vállalat távközlési infrastruktúrájának az újratervezésére. A telefonálási szokásokról végzett méréseket az alábbi táblázat foglalja össze:

| időszak | hívások száma | hívások átlagos hossza |
|---|---|---|
| 9:00 – 11:00 | 400 db | 3 perc |
| 11:00 – 13:00 | 600 db | 4 perc |
| 13:00 – 15:00 | 720 db | 4 perc |
| 15:00 – 17:00 | 440 db | 2 perc |

- (a) Mekkora felajánlott forgalommal ($A$) kell számolnia a rendszer újratervezése során?
- (b) Hány full-duplex vonalat ($N$) kell kiépíteni, ha a torlódás valószínűsége ($P_B$) nem haladhatja meg a 0,5 %-os szintet? Megoldását (és a leolvasásához tartozó segédvonalakat) jelölje az Erlang B diagramon!
- (c) Mekkora lesz a rendszer átlagos kihasználtsága ($\\rho$)?

A diagram helyett a (b) lépésnél megkapod a szükséges értékeket.`,
    source: '2025.06.13, 5. feladat, 3 pont (a lap fényképe, 3. oldal; log–log Erlang-B görbesereggel)',
    start: `- (a) Minden kétórás időszakra számold ki a forgalmat: a hívásokkal töltött idő osztva az időszak hosszával ($T_i=120$ perc). A rendszert a **legforgalmasabb** időszakra méretezzük, nem az átlagra.
- (b) Erlang-B: a legkisebb $N$, amelyre $P_B(A;N)\\le0{,}5\\%$. Full-duplex vonal: egy vonal = egy hívás mindkét iránya.
- (c) $\\rho=A(1-P_B)/N$.`,
    steps: [
      {
        id: 'a_kepl',
        prompt: '(a) Hogyan számolod egy időszak forgalmát ($A_i$)?',
        hints: ['Forgalom = hívásintenzitás × tartási idő, ahol az intenzitás = hívásszám / időszak hossza.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$A_i=\\dfrac{n_i\\,h_i}{T_i}$ (hívásidő / időszak hossza)', correct: true },
            { text: '$A_i=n_i\\,h_i$ (az összes hívásperc)', why: 'Ez a hívásokkal töltött idő (pl. 2880 perc), nem forgalom. Osztani kell az időszak hosszával ($T_i=120$ perc).' },
            { text: '$A_i=\\dfrac{n_i}{h_i}$', why: 'A forgalom $\\lambda h$: a tartási idővel **szorozni** kell, és az intenzitáshoz a hívásszámot az időszak hosszával osztani.' },
            { text: '$A_i=\\dfrac{n_i}{T_i}$', why: 'Ez csak a hívásintenzitás ($\\lambda_i$); még szorozni kell a tartási idővel.' },
          ],
        },
        explain: '$\\lambda_i=n_i/T_i$ és $A_i=\\lambda_i h_i$, tehát $A_i=\\dfrac{n_i h_i}{T_i}$: az időszakban hívásokkal töltött idő osztva az időszak hosszával.',
      },
      {
        id: 'a_A1',
        prompt: '(a) Mekkora a 9:00–11:00 időszak forgalma ($A_1$)?',
        hints: ['$A_1=\\dfrac{n_1 h_1}{T_1}$, $T_1=2$ óra $=120$ perc.', '$A_1=\\dfrac{400\\cdot3}{120}$'],
        expected: { kind: 'number', value: 10, unit: 'Erl', tol: 0.01 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'Erl' }, msg: '60 perccel osztottál, de az időszak **2 óra** = 120 perc.' },
          { when: { kind: 'number', value: 1200, unit: 'Erl' }, msg: 'Ez a hívásperc ($400\\cdot3$). Még osztani kell az időszak hosszával (120 perc).' },
          { when: { kind: 'number', value: 3.333, unit: 'Erl' }, msg: 'Kimaradt a tartási idő ($400/120$ a hívásintenzitás, 1/perc). Szorozd a 3 perccel.' },
        ],
        explain: `**Képlet:** $A_1=\\dfrac{n_1 h_1}{T_1}$

**Behelyettesítés:** $n_1\\mapsto400$, $h_1\\mapsto3\\ \\mathrm{perc}$, $T_1\\mapsto120\\ \\mathrm{perc}$

**Számolva:** $A_1=\\dfrac{1200}{120}=10\\ \\mathrm{Erl}$

Ugyanígy: $A_2=20$, $A_3=24$, $A_4=7{,}33$ Erl.`,
      },
      {
        id: 'a_A',
        prompt: '(a) Mekkora felajánlott forgalommal kell méretezni ($A$)?',
        hints: ['Számold ki mind a négy időszakot ($A_2=600\\cdot4/120$, $A_3=720\\cdot4/120$, $A_4=440\\cdot2/120$).', 'A rendszert a csúcsra (a legforgalmasabb időszakra) kell méretezni.'],
        expected: { kind: 'number', value: 24, unit: 'Erl', tol: 0.01 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 15.33, unit: 'Erl' }, msg: 'Ez a nyolcórás átlag (7360 hívásperc / 480 perc). Átlagra méretezve 26 vonal jönne, és a 13–15 órás csúcsban a torlódás 10,2 % lenne. A legforgalmasabb időszakra méretezünk.' },
          { when: { kind: 'number', value: 48, unit: 'Erl' }, msg: '60 perccel osztottál, de az időszak 2 óra = 120 perc.' },
          { when: { kind: 'number', value: 2880, unit: 'Erl' }, msg: 'Ez a 13–15 órás hívásperc ($720\\cdot4$). Még osztani kell 120 perccel.' },
          { when: { kind: 'number', value: 20, unit: 'Erl' }, msg: 'Ez a 11–13 órás időszak. A 13–15 órás nagyobb: $720\\cdot4/120=24$ Erl.' },
        ],
        explain: `| időszak | $A_i$ [Erl] |
|---|---|
| 9–11 | $400\\cdot3/120=10$ |
| 11–13 | $600\\cdot4/120=20$ |
| 13–15 | $720\\cdot4/120=$ **24** |
| 15–17 | $440\\cdot2/120=7{,}33$ |

A csúcs a 13–15 órás időszak: **$A=24$ Erl**. (Itt egybeesik a legtöbb hívással, de rövidebb hívásoknál nem így volna: mindig a forgalmat hasonlítsd.)`,
      },
      {
        id: 'b_N',
        prompt: `(b) Hány full-duplex vonal ($N$) kell, hogy $P_B\\le0{,}5\\%$ legyen $A=24$ Erl mellett? Az Erlang-B értékek:

| $N$ | 34 | 35 | 36 | 37 |
|---|---|---|---|---|
| $P_B(24;N)$ | 1,104 % | 0,751 % | 0,498 % | 0,322 % |`,
        hints: ['A legkisebb $N$, amelyre $P_B(24;N)\\le0{,}5\\%$.', 'Full-duplex: egy vonal egy hívás mindkét irányát viszi.'],
        expected: { kind: 'number', value: 36, unit: '', tol: 0.001 },
        placeholder: 'vonal',
        mistakes: [
          { when: { kind: 'number', value: 35, unit: '' }, msg: '35 vonallal $P_B=0{,}751\\%>0{,}5\\%$. A 0,5 % felső korlát: 36 kell.' },
          { when: { kind: 'number', value: 37, unit: '' }, msg: '37 is elég, de már 36-nál $0{,}498\\%\\le0{,}5\\%$. A legkisebb elég $N$ kell.' },
          { when: { kind: 'number', value: 72, unit: '' }, msg: 'A full-duplex vonal **mindkét** irányt viszi: hívásonként egy vonal kell, nem kettő.' },
          { when: { kind: 'number', value: 26, unit: '' }, msg: 'Ez az átlagos 15,33 Erl-re méretezett érték; a csúcsban 10,2 % lenne a torlódás. $A=24$ Erl-re kell méretezni.' },
        ],
        explain: `**Képlet:** $P_B(A;N)\\le P_{B,\\max}$, a legkisebb ilyen $N$

**Behelyettesítés:** $A\\mapsto24\\ \\mathrm{Erl}$, $P_{B,\\max}\\mapsto0{,}005$

**Számolva:** $P_B(24;35)=0{,}751\\%$, $P_B(24;36)=0{,}498\\%\\le0{,}5\\%\\Rightarrow N=36$

A diagramon a metszéspont gyakorlatilag a 36-os görbén van (kicsivel 0,5 % alatt); bizonytalan leolvasásnál a nagyobb görbét választjuk.`,
      },
      {
        id: 'c_rho',
        prompt: '(c) Mekkora a rendszer átlagos kihasználtsága $\\rho$? (arányként vagy %-ban)',
        hints: ['$\\rho=\\dfrac{A(1-P_B)}{N}$', '$\\rho=\\dfrac{24\\cdot(1-0{,}00498)}{36}$'],
        expected: { kind: 'number', value: 0.663, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.426, unit: '' }, msg: 'Az átlagos 15,33 Erl-lel számoltál. A méretezés és a kihasználtság a csúcsforgalomra (24 Erl) vonatkozik.' },
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'Fordítva osztottál ($N/A$). A kihasználtság legfeljebb 1.' },
          { when: { kind: 'number', value: 0.337, unit: '' }, msg: 'Ez $1-\\rho$, a szabad idő aránya.' },
        ],
        explain: `**Képlet:** $\\rho=\\dfrac{A\\,(1-P_B)}{N}$

**Behelyettesítés:** $A\\mapsto24\\ \\mathrm{Erl}$, $P_B\\mapsto0{,}00498$, $N\\mapsto36$

**Számolva:** $\\rho=\\dfrac{23{,}88}{36}=0{,}663\\approx66\\%$

A csúcsidőszakban a vonalak átlagosan 66 %-ban foglaltak.`,
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| (a) | $A_i=10;\\ 20;\\ 24;\\ 7{,}33$ Erl, a csúcs (13–15 h): **24 Erl** |
| (b) | $P_B(24;35)=0{,}751\\%$, $P_B(24;36)=0{,}498\\%\\Rightarrow$ **36** vonal |
| (c) | $\\rho=24\\cdot(1-0{,}005)/36\\approx$ **66 %** |

**Csapdák:** ne a nyolcórás átlaggal (15,33 Erl) méretezz; a 2 órás időszak 120 perc; a full-duplex vonal mindkét irányt viszi (nem kell kétszer annyi).`,
  },
]
