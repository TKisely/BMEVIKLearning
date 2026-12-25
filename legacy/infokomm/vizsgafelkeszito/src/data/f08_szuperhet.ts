import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f08_szuperhet.tex (számok: szamitas/f08_szuperhet.py)

export const tasks: Task[] = [
  {
    id: 'e13_5',
    exam: '2013/5',
    topic: 'szuperhet',
    title: 'Szuperheterodin FM-vevő, KF = 10,7 MHz',
    statement: `A CCIR frekvenciasávú FM rádióadás vételére alkalmas szuperheterodin vevő középfrekvenciája $F_\\mathrm{KF}=10{,}7\\ \\mathrm{MHz}$.

- a) Felső keverést alkalmazva hová kell hangolni a helyi oszcillátort, ha a 97,6 MHz-en adó „Best of Rock FM” műsorát akarjuk hallgatni?
- b) Mi az előző pontban kérdezett adó tükörfrekvenciája?`,
    source: '2013.12.16. elővizsga, 5. feladat (VikWiki, szkennelt)',
    start: `Rajzolj egy frekvenciatengelyt! Jelöld rá a venni kívánt adót (97,6 MHz). A szuperheterodin vevő a bejövő jelet a helyi oszcillátor (LO) jelével keveri, és a keverési termékek közül a rögzített **középfrekvenciát** (KF) szűri ki.

- **Felső keverés** = az LO a vett adó **fölött** van, éppen KF-nyi távolságra.
- A **tükörfrekvencia** az a másik bemenő frekvencia, amely ugyanezzel az LO-val szintén KF-et ad: az LO **másik oldalán**, szintén KF-nyi távolságra.

Tehát két lépés: előbb az LO, aztán az LO-tól még egy KF-nyi lépés felfelé.`,
    steps: [
      {
        id: 'keveres',
        prompt: 'Felső keverésnél hol van az LO a vett adóhoz képest?',
        hints: ['Gondold végig, mit jelent a „felső” szó a keverés nevében.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$ (az adó fölött, KF-nyira)', correct: true },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$ (az adó alatt, KF-nyira)', why: 'Ez az **alsó** keverés. A „felső” azt jelenti, hogy az LO a vett frekvencia fölött van.' },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{KF}$', why: 'Az LO nem a KF-en van: a keverő az LO és a bemenő jel **különbségéből** állítja elő a KF-et.' },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+2f_\\mathrm{KF}$', why: 'Ez már a **tükörfrekvencia** képlete (b) rész), nem az LO-é.' },
          ],
        },
        explain: 'Felső keverésnél $f_\\mathrm{LO}-f_\\mathrm{be}=f_\\mathrm{KF}$, vagyis $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$. A keverő különbségi terméke így pontosan a KF-re esik.',
      },
      {
        id: 'lo',
        prompt: 'a) Mekkora az LO frekvenciája? (képlet: $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$)',
        hints: [
          'A feladatból: $f_\\mathrm{be}=97{,}6\\ \\mathrm{MHz}$ (az adó), $f_\\mathrm{KF}=10{,}7\\ \\mathrm{MHz}$.',
          'Behelyettesítés: $f_\\mathrm{LO}=97{,}6\\ \\mathrm{MHz}+10{,}7\\ \\mathrm{MHz}$.',
        ],
        expected: { kind: 'number', value: 108.3, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 86.9, unit: 'MHz' }, msg: 'Ez az **alsó** keveréses LO ($97{,}6-10{,}7$). Felső keverésnél hozzáadni kell.' },
          { when: { kind: 'number', value: 119, unit: 'MHz' }, msg: 'Ez a **tükörfrekvencia** (két KF-nyi lépés). Az LO-ig csak egy KF-et kell lépni.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto97{,}6\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=97{,}6+10{,}7=108{,}3\\ \\mathrm{MHz}$

Az LO 108,3 MHz-en van, éppen a CCIR FM-sáv (87,5–108 MHz) teteje fölött.`,
      },
      {
        id: 'tukor_mi',
        prompt: 'b) Mi a neve annak a másik bemenő frekvenciának, amely ugyanezzel az LO-val szintén a KF-re esik? (szó vagy jel)',
        hints: ['A KF-szűrő ezt már nem tudja megkülönböztetni a hasznos adótól; a jele $f_t$.'],
        expected: { kind: 'term', accept: ['tukorfrekvencia'] },
        mistakes: [{ when: { kind: 'term', accept: ['kozepfrekvencia'] }, msg: 'A középfrekvencia a keverés **eredménye** (10,7 MHz). Itt egy másik **bemenő** frekvenciát keresünk, ami ugyanoda keveredik.' }],
        explain: 'Ez a **tükörfrekvencia** ($f_t$). Az LO-ra „tükrözve” a hasznos adó másik oldalán van, ugyanakkora (KF-nyi) távolságra.',
      },
      {
        id: 'tukor',
        prompt: 'b) Mekkora a 97,6 MHz-es adó tükörfrekvenciája?',
        hints: [
          'A tükör az LO **másik** oldalán van, szintén KF-nyire, vagyis az adótól két KF-nyire.',
          '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}=97{,}6+2\\cdot10{,}7$',
        ],
        expected: { kind: 'number', value: 119.0, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 76.2, unit: 'MHz' }, msg: 'Ez az **alsó** keveréses tükör ($97{,}6-2\\cdot10{,}7$). Felső keverésnél az LO fölött kell keresni.' },
          { when: { kind: 'number', value: 108.3, unit: 'MHz' }, msg: 'Ez az LO. A tükör még egy KF-nyi lépéssel feljebb van.' },
          { when: { kind: 'number', value: 10.7, unit: 'MHz' }, msg: 'Ez a középfrekvencia, nem a tükör.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$ (felső keverésnél)

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto97{,}6\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_t=97{,}6+2\\cdot10{,}7=119{,}0\\ \\mathrm{MHz}$

Ellenőrzés: $f_t-f_\\mathrm{LO}=119{,}0-108{,}3=10{,}7\\ \\mathrm{MHz}$ ✓. A tükör kívül esik az FM-sávon, ezért a bemeneti szűrő elnyomhatja.`,
      },
      {
        id: 'tukor_kepl',
        prompt: 'Általánosan: írd fel a tükörfrekvencia képletét felső keverésre $f_\\mathrm{be}$ és $f_\\mathrm{KF}$ jelekkel!',
        hints: ['Az adótól az LO-ig egy KF, az LO-tól a tükörig még egy KF.'],
        expected: { kind: 'formula', expr: 'f_be + 2*f_KF', vars: { f_be: [80, 110], f_KF: [5, 15] } },
        mistakes: [{ when: { kind: 'formula', expr: 'f_be - 2*f_KF', vars: { f_be: [80, 110], f_KF: [5, 15] } }, msg: 'Ez az alsó keverésé. Felső keverésnél az LO és a tükör is a vett adó fölött van.' }],
        explain: '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$. Alsó keverésnél: $f_t=|f_\\mathrm{be}-2f_\\mathrm{KF}|$.',
      },
    ],
    summary: `| | képlet | érték |
|---|---|---|
| LO (felső keverés) | $f_\\mathrm{be}+f_\\mathrm{KF}$ | 108,3 MHz |
| tükör | $f_\\mathrm{be}+2f_\\mathrm{KF}$ | 119,0 MHz |

**Csapda:** a tükör nem az LO, és nem a KF. Rajzold fel a tengelyt: adó → (+KF) → LO → (+KF) → tükör.`,
  },
  {
    id: 'e09_5',
    exam: '2009/5',
    topic: 'szuperhet',
    title: 'Vevő 4–32 MHz, KF = 3,5 MHz',
    statement: `Tegyük fel, hogy van egy a 4 és 32 MHz közötti frekvenciatartományban való működésre szánt szuperheterodin vevőnk, amelynek középfrekvenciája 3,5 MHz.

- a) Mekkora frekvenciatartományt kell átfognia a helyi oszcillátornak, ha felső, illetve alsó keverést használunk? Melyik jobb és miért? (4+4+2 pont)
- b) Milyen frekvenciára kellene beállítanunk a helyi oszcillátort, ha alsó keverést használnánk és 5,5 MHz-es jelet szeretnénk venni? (4 pont)
- c) Lesz-e tüköradó ebben az esetben? Ha lesz, adja meg a frekvenciáját! (6 pont)`,
    source: '2009.12.15. elővizsga, 5. feladat (VikWiki, szó szerint)',
    start: `Az LO mindig KF-nyire van a vett adótól: felső keverésnél fölötte ($f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$), alsónál alatta ($f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$).

- a) A vevőnek a sáv **mindkét szélét** be kell tudnia hangolni, ezért a 4 és a 32 MHz-es határra is kiszámolod az LO-t, mindkét keverésre. Azt, hogy melyik jobb, az LO **hangolási aránya** ($f_\\mathrm{LO,max}/f_\\mathrm{LO,min}$) dönti el.
- b) Egyetlen behelyettesítés.
- c) Keresd meg az **összes** bemenő frekvenciát, amelyből a b)-beli LO-val 3,5 MHz lesz (különbség **és** összeg is!).`,
    steps: [
      {
        id: 'felso_min',
        prompt: 'a) Felső keverés: mekkora az LO a sáv **alján** (4 MHz-es adónál)?',
        hints: ['Felső keverés: $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$.', '$f_\\mathrm{LO,min}=4+3{,}5$ MHz.'],
        expected: { kind: 'number', value: 7.5, unit: 'MHz' },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: 'MHz' }, msg: 'Ez az alsó keverésé (4 − 3,5). Felső keverésnél hozzáadjuk a KF-et.' }],
        explain: '**Képlet:** $f_\\mathrm{LO,min}=f_\\mathrm{min}+f_\\mathrm{KF}$. **Behelyettesítés:** $4\\ \\mathrm{MHz}+3{,}5\\ \\mathrm{MHz}$. **Számolva:** $7{,}5\\ \\mathrm{MHz}$.',
      },
      {
        id: 'felso_max',
        prompt: 'a) Felső keverés: mekkora az LO a sáv **tetején** (32 MHz)?',
        hints: ['Ugyanaz a képlet, a felső sávhatárral: $32+3{,}5$.'],
        expected: { kind: 'number', value: 35.5, unit: 'MHz' },
        explain: '**Számolva:** $f_\\mathrm{LO,max}=32+3{,}5=35{,}5\\ \\mathrm{MHz}$. A felső keverés LO-tartománya tehát $7{,}5\\ldots35{,}5\\ \\mathrm{MHz}$.',
      },
      {
        id: 'felso_r',
        prompt: 'a) Mekkora a felső keverés hangolási aránya, $r=f_\\mathrm{LO,max}/f_\\mathrm{LO,min}$?',
        hints: ['$r=35{,}5/7{,}5$'],
        expected: { kind: 'number', value: 4.733, unit: '', tol: 0.01 },
        explain: '$r=35{,}5/7{,}5\\approx4{,}73$. Ez kisebb a vételi sáv 8-szoros arányánál (32/4).',
      },
      {
        id: 'also',
        prompt: 'a) Alsó keverés: add meg az LO tartományának **alsó** határát! (a felső 32 − 3,5 = 28,5 MHz)',
        hints: ['Alsó keverés: $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$, a sáv aljára: $4-3{,}5$.'],
        expected: { kind: 'number', value: 0.5, unit: 'MHz' },
        explain: '$f_\\mathrm{LO,min}=4-3{,}5=0{,}5\\ \\mathrm{MHz}$, így a tartomány $0{,}5\\ldots28{,}5\\ \\mathrm{MHz}$, az arány $r=28{,}5/0{,}5=57$.',
      },
      {
        id: 'jobb',
        prompt: 'a) Melyik a jobb, és miért?',
        hints: ['Hasonlítsd össze a két hangolási arányt: 4,73 és 57. LC-oszcillátornál a kapacitásarány ennek a **négyzete**.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A felső keverés, mert az LO hangolási aránya csak ~4,7 (alsónál 57).', correct: true },
            { text: 'Az alsó keverés, mert az LO frekvenciája kisebb, így könnyebb megépíteni.', why: 'Az abszolút frekvencia itt nem gond. A baj az arány: alsó keverésnél az LO-nak 0,5-től 28,5 MHz-ig, 57-szeres tartományban kellene hangolódnia, ez egy LC-körrel nem megy.' },
            { text: 'A felső keverés, mert annál nincs tükörfrekvencia.', why: 'Tükör mindkét keverésnél van. Ennél a vevőnél a tükörsáv mindkét esetben a vételi sávba is belelóg, tehát nem ez dönt, hanem a hangolási arány.' },
            { text: 'Mindegy, mert mindkettő ugyanakkora tartományt (28 MHz) fog át.', why: 'A különbség valóban 28 MHz mindkettőnél, de a hangolhatóságot az **arány** határozza meg ($f_{\\max}/f_{\\min}$), nem a különbség.' },
          ],
        },
        explain: `| | LO-tartomány | $r$ | $C_{\\max}/C_{\\min}=r^2$ |
|---|---|---|---|
| felső | 7,5–35,5 MHz | 4,73 | ≈ 22 |
| alsó | 0,5–28,5 MHz | 57 | ≈ 3249 |

A forgókondenzátorok kb. 10–30-szoros kapacitásarányt tudnak, ezért a **felső keverés** a jobb. Alsó keverésnél ráadásul 7 MHz-es adónál az LO pont a KF-re esne.`,
      },
      {
        id: 'b_lo',
        prompt: 'b) Alsó keveréssel, 5,5 MHz-es adóhoz hová kell hangolni az LO-t?',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}=5{,}5-3{,}5$'],
        expected: { kind: 'number', value: 2, unit: 'MHz' },
        mistakes: [{ when: { kind: 'number', value: 9, unit: 'MHz' }, msg: 'Ez felső keveréssel lenne (5,5 + 3,5). A b) rész alsó keverést kér.' }],
        explain: '**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$. **Behelyettesítés:** $5{,}5\\ \\mathrm{MHz}-3{,}5\\ \\mathrm{MHz}$. **Számolva:** $2\\ \\mathrm{MHz}$. Az LO most a KF **alatt** van ($2<3{,}5$), ennek a c)-ben lesz jelentősége.',
      },
      {
        id: 'c_tukor',
        prompt: 'c) Van-e tüköradó? Ha igen, add meg a frekvenciáját! (ha nincs, írd: nincs)',
        hints: [
          'Alsó keverésnél a tükör: $f_t=\\lvert f_\\mathrm{be}-2f_\\mathrm{KF}\\rvert$. Ha a különbség negatív, az abszolút értéke számít.',
          '$f_t=\\lvert5{,}5-2\\cdot3{,}5\\rvert$',
        ],
        expected: { kind: 'number', value: 1.5, unit: 'MHz' },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Az $f_\\mathrm{be}-2f_\\mathrm{KF}=5{,}5-7=-1{,}5$ negatív, de ez nem azt jelenti, hogy nincs tükör! Nézd meg az **összegterméket** is: $f+2=3{,}5$.' },
          { when: { kind: 'number', value: -1.5, unit: 'MHz' }, msg: 'Negatív frekvencia nincs. Vedd az abszolút értékét, vagy keresd meg közvetlenül: melyik $f$-re ad $f+2$ éppen 3,5 MHz-et?' },
          { when: { kind: 'number', value: 12.5, unit: 'MHz' }, msg: 'Ez felső keveréses tükör lenne ($5{,}5+2\\cdot3{,}5$). Itt alsó keverés van, 2 MHz-es LO-val.' },
        ],
        explain: `**Képlet:** $f_t=\\lvert f_\\mathrm{be}-2f_\\mathrm{KF}\\rvert$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto5{,}5\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto3{,}5\\ \\mathrm{MHz}$

**Számolva:** $f_t=\\lvert5{,}5-7\\rvert=1{,}5\\ \\mathrm{MHz}$

**Igen, van tüköradó 1,5 MHz-en** (a középhullámú sáv tetején): a 2 MHz-es LO-val az összegterméke $1{,}5+2=3{,}5$ MHz, éppen a KF.`,
      },
    ],
    summary: `- Felső keverés: LO 7,5–35,5 MHz ($r\\approx4{,}73$); alsó: 0,5–28,5 MHz ($r=57$). **A felső a jobb** (kisebb hangolási arány).
- b) $f_\\mathrm{LO}=2\\ \\mathrm{MHz}$.
- c) Van tükör: **1,5 MHz**. Csapda: a negatív $f_\\mathrm{be}-2f_\\mathrm{KF}$ nem azt jelenti, hogy nincs tükör, hanem abszolút értéket kell venni.`,
  },
]
