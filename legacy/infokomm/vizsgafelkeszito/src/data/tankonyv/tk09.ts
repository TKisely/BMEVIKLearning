import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema09.tex, 1–20. feladat (a 9. feladat kimaradt: azonos a 2014/7 elővizsgafeladattal, lásd f04_digmod.ts e14_7)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 9.1
  {
    id: 'tk09_01',
    exam: 'TK 9.1',
    topic: 'tk09',
    title: 'Felső keverés: 97,6 és 107 MHz',
    statement: `A CCIR-sávú FM rádióadás vételére alkalmas szuperheterodin vevő középfrekvenciája $f_\\mathrm{KF}=10{,}7\\ \\mathrm{MHz}$.

- a) Felső keveréssel hová kell a helyi oszcillátort hangolni a 97,6 MHz-es adóhoz, és hol lesz a tükörfrekvencia?
- b) Hová kell hangolni a 107 MHz-es adóhoz, és hol lesz ekkor a tükörfrekvencia?`,
    source: 'Tankönyv 9. fejezet, 1. feladat · ALL-IN 44., 66–67., 74., 141. oldal (ai2016_01_12_2, ai2014_01_07_5), 5-ösöm 24. oldal',
    start: `Rajzolj frekvenciatengelyt, és jelöld rá a venni kívánt adót. **Felső keverésnél** az oszcillátor KF-nyivel az adó **fölött** van, a tükör pedig az oszcillátor túloldalán, tőle újabb KF-nyire.

Mindkét alkérdés ugyanaz a két lépés: adó → (+KF) → oszcillátor → (+KF) → tükör. A végén nézd meg, hová esik a tükör a CCIR-sávhoz (87,5–108 MHz) képest.`,
    steps: [
      {
        id: 'lo_a',
        prompt: 'a) Hová kell hangolni az oszcillátort a 97,6 MHz-es adóhoz (felső keverés)?',
        placeholder: 'MHz',
        hints: ['Felső keverés: az oszcillátor az adó fölött van.', '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$', '$f_\\mathrm{LO}=97{,}6+10{,}7$ MHz'],
        expected: { kind: 'number', value: 108.3, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 86.9, unit: 'MHz' }, msg: 'Ez az **alsó** keverés ($97{,}6-10{,}7$). Felső keverésnél hozzá kell adni a KF-et.' },
          { when: { kind: 'number', value: 119, unit: 'MHz' }, msg: 'Ez már a tükörfrekvencia (két KF-nyi lépés). Az oszcillátorig csak egy KF-et lépünk.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto97{,}6\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=108{,}3\\ \\mathrm{MHz}$

A keverő különbségi terméke így pontosan 10,7 MHz.`,
      },
      {
        id: 't_a',
        prompt: 'a) Hol van a 97,6 MHz-es adó tükörfrekvenciája?',
        placeholder: 'MHz',
        hints: ['A tükör az oszcillátor másik oldalán van, tőle szintén KF-nyire.', '$f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f_\\mathrm{be}+2f_\\mathrm{KF}$'],
        expected: { kind: 'number', value: 119, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 76.2, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör ($97{,}6-21{,}4$). Felső keverésnél a tükör az oszcillátor fölött van.' },
          { when: { kind: 'number', value: 108.3, unit: 'MHz' }, msg: 'Ez az oszcillátor. A tükör innen még egy KF-nyivel feljebb van.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$

**Behelyettesítés:** $97{,}6\\ \\mathrm{MHz}+2\\cdot10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_t=119\\ \\mathrm{MHz}$

Ellenőrzés: $119-108{,}3=10{,}7$ ✓. Ez az a) rész megegyezik a 2013/5 elővizsgafeladattal.`,
      },
      {
        id: 'lo_b',
        prompt: 'b) Hová kell hangolni az oszcillátort a 107 MHz-es adóhoz?',
        placeholder: 'MHz',
        hints: ['Ugyanaz a képlet, más adóval: $f_\\mathrm{LO}=107+10{,}7$ MHz.'],
        expected: { kind: 'number', value: 117.7, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 96.3, unit: 'MHz' }, msg: 'Ez alsó keverés lenne ($107-10{,}7$). A feladat felső keverést kér.' },
          { when: { kind: 'number', value: 128.4, unit: 'MHz' }, msg: 'Ez a tükör. Az oszcillátor csak egy KF-nyire van az adótól.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $107\\ \\mathrm{MHz}+10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=117{,}7\\ \\mathrm{MHz}$`,
      },
      {
        id: 't_b',
        prompt: 'b) Hol van a 107 MHz-es adó tükörfrekvenciája?',
        placeholder: 'MHz',
        hints: ['$f_t=f_\\mathrm{LO}+f_\\mathrm{KF}$', '$f_t=117{,}7+10{,}7$ MHz'],
        expected: { kind: 'number', value: 128.4, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 85.6, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör ($107-2\\cdot10{,}7$). Felső keverésnél felfelé kell lépni.' },
          { when: { kind: 'number', value: 117.7, unit: 'MHz' }, msg: 'Ez az oszcillátor, a tükör még egy KF-nyivel feljebb van.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$

**Behelyettesítés:** $107\\ \\mathrm{MHz}+2\\cdot10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_t=128{,}4\\ \\mathrm{MHz}$`,
      },
      {
        id: 'hol',
        prompt: 'Hová esnek a kiszámolt tükrök (119 és 128,4 MHz) a CCIR-sávhoz képest, és mi ennek a következménye?',
        hints: ['A CCIR FM-sáv 87,5 és 108 MHz között van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A sáv fölé, ahol nincs FM-adó; a bemeneti szűrő elnyomja őket.', correct: true },
            { text: 'A sávba, ezért egy másik FM-adó mindig zavarja a vételt.', why: 'Mindkét tükör 108 MHz fölött van. Felső keverésnél a tükör $2f_\\mathrm{KF}=21{,}4$ MHz-cel a vett adó fölé kerül.' },
            { text: 'Az oszcillátor alá, a vett adó és az oszcillátor közé.', why: 'A tükör az oszcillátor **túloldalán** van, nem az adó és az oszcillátor között.' },
            { text: 'Pontosan a középfrekvenciára, ezért nem lehet kiszűrni.', why: 'A KF (10,7 MHz) a keverés eredménye. A tükör egy másik **bemenő** frekvencia, 119 ill. 128,4 MHz.' },
          ],
        },
        explain: 'Mindkét tükör a CCIR-sáv fölött van (119 és 128,4 MHz). Ott nincs FM-műsor, és a keverő előtti RF-szűrő elnyomja őket.',
      },
    ],
    summary: `| adó | $f_\\mathrm{LO}$ | $f_t$ |
|---|---|---|
| 97,6 MHz | 108,3 MHz | 119 MHz |
| 107 MHz | 117,7 MHz | 128,4 MHz |

**Csapda:** az oszcillátor egy KF-nyire, a tükör két KF-nyire van az adótól. Az alsó keverés képletét ne keverd ide.`,
  },

  // ------------------------------------------------------------------ 9.2
  {
    id: 'tk09_02',
    exam: 'TK 9.2',
    topic: 'tk09',
    title: 'A teljes CCIR sáv, KF = 10,7 MHz',
    statement: `Szuperheterodin vevő a 87,5…108 MHz-es CCIR FM sávhoz, a középfrekvencia 10,7 MHz.

- a) Felső keverésnél milyen sávban kell hangolni a helyi oszcillátort?
- b) Hová kell hangolni a 94,8 MHz-es adóhoz?
- c) Hol van ekkor a tükörfrekvencia?
- d) Miért jó a 10,7 MHz-es középfrekvencia?`,
    source: 'Tankönyv 9. fejezet, 2. feladat · TMIT P.8.1, 2021. április 19-i gyakorlat, ALL-IN 138. oldal (aiD_9_4)',
    start: `Felső keverésnél az oszcillátor KF-nyivel a vett adó fölött jár.

- a) A sáv **két szélére** számold ki az oszcillátort.
- b), c) Egy adóra ugyanaz, mint az előző feladatban: adó → +KF → oszcillátor → +KF → tükör.
- d) Nézd meg, hová esik a **legalsó** adó tükre: ha még az is a sáv fölött van, egyetlen rögzített szűrő elég. Hasonlítsd össze $2f_\\mathrm{KF}$-et a sáv szélességével.`,
    steps: [
      {
        id: 'lo_min',
        prompt: 'a) Mekkora az oszcillátor frekvenciája a sáv alján (87,5 MHz)?',
        placeholder: 'MHz',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$', '$87{,}5+10{,}7$ MHz'],
        expected: { kind: 'number', value: 98.2, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 76.8, unit: 'MHz' }, msg: 'Ez alsó keverés ($87{,}5-10{,}7$). Felső keverésnél hozzáadjuk a KF-et.' }],
        explain: `**Képlet:** $f_\\mathrm{osc,min}=f_{v,\\min}+f_\\mathrm{KF}$

**Behelyettesítés:** $87{,}5\\ \\mathrm{MHz}+10{,}7\\ \\mathrm{MHz}$

**Számolva:** $98{,}2\\ \\mathrm{MHz}$`,
      },
      {
        id: 'lo_max',
        prompt: 'a) Mekkora az oszcillátor frekvenciája a sáv tetején (108 MHz)?',
        placeholder: 'MHz',
        hints: ['$108+10{,}7$ MHz'],
        expected: { kind: 'number', value: 118.7, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 97.3, unit: 'MHz' }, msg: 'Ez alsó keverés ($108-10{,}7$). Felső keverésnél hozzáadjuk a KF-et.' }],
        explain: `**Számolva:** $f_\\mathrm{osc,max}=108+10{,}7=118{,}7\\ \\mathrm{MHz}$

Az oszcillátort tehát 98,2 és 118,7 MHz között kell hangolni.`,
      },
      {
        id: 'lo',
        prompt: 'b) Hová kell hangolni az oszcillátort a 94,8 MHz-es adóhoz?',
        placeholder: 'MHz',
        hints: ['$94{,}8+10{,}7$ MHz'],
        expected: { kind: 'number', value: 105.5, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 84.1, unit: 'MHz' }, msg: 'Ez alsó keverés. A feladat felső keverést ír elő.' }],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $94{,}8\\ \\mathrm{MHz}+10{,}7\\ \\mathrm{MHz}$

**Számolva:** $105{,}5\\ \\mathrm{MHz}$`,
      },
      {
        id: 'tukor',
        prompt: 'c) Hol van ekkor a tükörfrekvencia?',
        placeholder: 'MHz',
        hints: ['$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$', '$94{,}8+21{,}4$ MHz'],
        expected: { kind: 'number', value: 116.2, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 73.4, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör ($94{,}8-21{,}4$). Felső keverésnél a tükör az oszcillátor fölött van.' },
          { when: { kind: 'number', value: 105.5, unit: 'MHz' }, msg: 'Ez az oszcillátor. A tükör innen még 10,7 MHz-cel feljebb van.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$

**Behelyettesítés:** $94{,}8\\ \\mathrm{MHz}+2\\cdot10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_t=116{,}2\\ \\mathrm{MHz}$, ez a CCIR-sáv fölött van.`,
      },
      {
        id: 'also_tukor',
        prompt: 'd) Hol van a legalsó (87,5 MHz-es) adó tükre?',
        placeholder: 'MHz',
        hints: ['A sáv alján a legkisebb a tükör: $87{,}5+2\\cdot10{,}7$.'],
        expected: { kind: 'number', value: 108.9, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 98.2, unit: 'MHz' }, msg: 'Ez az oszcillátor a sáv alján. A tükör még egy KF-nyivel feljebb van.' }],
        explain: `**Képlet:** $f_{t,\\min}=f_{v,\\min}+2f_\\mathrm{KF}$

**Behelyettesítés:** $87{,}5\\ \\mathrm{MHz}+21{,}4\\ \\mathrm{MHz}$

**Számolva:** $108{,}9\\ \\mathrm{MHz}>108\\ \\mathrm{MHz}$: még a legalsó adó tükre is a sáv fölött van.`,
      },
      {
        id: 'miert',
        prompt: 'd) Miért jó választás a 10,7 MHz-es középfrekvencia?',
        hints: ['A sáv 20,5 MHz széles. Mekkora $2f_\\mathrm{KF}$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert $2f_\\mathrm{KF}=21{,}4$ MHz nagyobb a 20,5 MHz-es sávnál, így minden tükör a sáv fölé esik.', correct: true },
            { text: 'Mert 10,7 MHz kisebb a legalsó adónál, így az oszcillátor nem esik a sávba.', why: 'A döntő a tükör helye: $2f_\\mathrm{KF}$-nek nagyobbnak kell lennie a sáv szélességénél, hogy egy tükör se essen a sávba.' },
            { text: 'Mert ekkor az oszcillátor hangolási aránya pontosan 1.', why: 'A hangolási arány $118{,}7/98{,}2\\approx1{,}21$, nem 1. Kicsi, de nem ez a 10,7 MHz indoka.' },
            { text: 'Mert 10,7 MHz-en nincs tükör, a keverő csak egy terméket ad.', why: 'Tükör mindig van; a jó KF-választás csak azt éri el, hogy a tükrök egy műsor nélküli sávba (108,9–129,4 MHz) essenek.' },
          ],
        },
        explain: `$2f_\\mathrm{KF}=21{,}4\\ \\mathrm{MHz}>20{,}5\\ \\mathrm{MHz}$ (a sáv szélessége), ezért a tükrök sávja 108,9 és 129,4 MHz közé esik, ahol nincs FM-műsor. Egy rögzített sávszűrő elég a tükrök elnyomására.`,
      },
    ],
    summary: `- a) $f_\\mathrm{LO}$: 98,2…118,7 MHz
- b) 105,5 MHz, c) $f_t=116{,}2$ MHz
- d) $2f_\\mathrm{KF}=21{,}4\\ \\mathrm{MHz}>20{,}5\\ \\mathrm{MHz}$: minden tükör a sáv fölé esik (108,9…129,4 MHz).

**Csapda:** a tükör nem az oszcillátor; a d)-ben a sáv szélességét kell $2f_\\mathrm{KF}$-fel összevetni.`,
  },

  // ------------------------------------------------------------------ 9.3
  {
    id: 'tk09_03',
    exam: 'TK 9.3',
    topic: 'tk09',
    title: '24…36 MHz, KF 18 MHz: felső vagy alsó keverés?',
    statement: `Szuperheterodin vevő 24…36 MHz közötti adókra, a középfrekvencia 18 MHz.

- a) Mekkora tartományt kell átfognia a helyi oszcillátornak felső, illetve alsó keverésnél? Melyik jobb és miért?
- b) Alsó keverésnél hová kell hangolni az oszcillátort a 25,5 MHz-es adóhoz?
- c) Hol van ekkor a tükörfrekvencia, és mi a gond vele?`,
    source: 'Tankönyv 9. fejezet, 3. feladat · ALL-IN 142. oldal (aiD_9_15), 5-ösöm 24. oldal',
    start: `- a) Számold ki az oszcillátort a sáv két szélére mindkét keveréssel, és vedd a két tartomány **arányát** ($f_{\\max}/f_{\\min}$): a kisebb arányút könnyebb megépíteni.
- b) Egy behelyettesítés.
- c) Itt az oszcillátor a KF **alatt** lesz, ezért a tükör nem „a túloldalon, KF-nyire felfelé” van: keresd meg, melyik bemenő frekvenciából ad a keverés (különbség vagy összeg) 18 MHz-et. Végül nézd meg, mi történik a sáv tetején.`,
    steps: [
      {
        id: 'felso',
        prompt: 'a) Felső keverés: mekkora az oszcillátor a sáv alján (24 MHz)? (a teteje 36 + 18 = 54 MHz)',
        placeholder: 'MHz',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}=24+18$'],
        expected: { kind: 'number', value: 42, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: 'MHz' }, msg: 'Ez az alsó keverésé ($24-18$). Felső keverésnél hozzáadjuk a KF-et.' }],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $24\\ \\mathrm{MHz}+18\\ \\mathrm{MHz}$

**Számolva:** $42\\ \\mathrm{MHz}$; a tartomány 42…54 MHz.`,
      },
      {
        id: 'r_felso',
        prompt: 'a) Mekkora a felső keverés hangolási aránya, $f_{\\max}/f_{\\min}$?',
        hints: ['$54/42$'],
        expected: { kind: 'number', value: 1.286, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.7778, unit: '' }, msg: 'Fordítva osztottál: a nagyobbat osztjuk a kisebbel, $54/42$.' }],
        explain: '**Számolva:** $r=54/42\\approx1{,}29$. Ez még a vételi sáv arányánál ($36/24=1{,}5$) is kisebb.',
      },
      {
        id: 'r_also',
        prompt: 'a) Alsó keverésnél az oszcillátor 6…18 MHz-en jár. Mekkora a hangolási arány?',
        hints: ['$18/6$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Fordítva osztottál: $f_{\\max}/f_{\\min}=18/6$.' }],
        explain: `**Képlet:** $r=f_\\mathrm{osc,max}/f_\\mathrm{osc,min}$

**Behelyettesítés:** $18\\ \\mathrm{MHz}/6\\ \\mathrm{MHz}$

**Számolva:** $r=3$, több mint kétszerese a felső keverésének.`,
      },
      {
        id: 'jobb',
        prompt: 'a) Melyik keverés a jobb?',
        hints: ['Hasonlítsd össze az arányokat: 1,29 és 3.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A felső, mert kisebb az oszcillátor hangolási aránya.', correct: true },
            { text: 'Az alsó, mert alacsonyabb frekvencián könnyebb oszcillátort építeni.', why: 'Nem az abszolút frekvencia, hanem a **relatív** hangolási tartomány (az arány) a nehézség: alsónál 3, felsőnél 1,29.' },
            { text: 'Mindegy, mert mindkét tartomány 12 MHz széles.', why: 'A különbség valóban 12 MHz mindkettőnél, de az oszcillátort az **arány** szerint lehet nehezen vagy könnyen hangolni.' },
            { text: 'A felső, mert ott nincs tükörfrekvencia.', why: 'Tükör mindkét keverésnél van (felsőnél 60…72 MHz-en). Az előny a kisebb hangolási arány.' },
          ],
        },
        explain: 'A **felső keverés** a jobb: az oszcillátornak csak 1,29-szeres arányt kell átfognia (alsónál 3-szorost). Ráadásul a c)-ben látjuk, hogy alsó keverésnél a tükrök is kellemetlen helyre esnek.',
      },
      {
        id: 'b_osc',
        prompt: 'b) Alsó keverésnél hová kell hangolni az oszcillátort a 25,5 MHz-es adóhoz?',
        placeholder: 'MHz',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$', '$25{,}5-18$'],
        expected: { kind: 'number', value: 7.5, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 43.5, unit: 'MHz' }, msg: 'Ez felső keverés ($25{,}5+18$). A b) alsó keverést kér.' }],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$

**Behelyettesítés:** $25{,}5\\ \\mathrm{MHz}-18\\ \\mathrm{MHz}$

**Számolva:** $7{,}5\\ \\mathrm{MHz}$. Az oszcillátor a KF alatt van ($7{,}5<18$).`,
      },
      {
        id: 'c_tukor',
        prompt: 'c) Hol van ekkor a tükörfrekvencia?',
        placeholder: 'MHz',
        hints: [
          'Melyik $f$-ből ad a 7,5 MHz-es oszcillátorral a keverés 18 MHz-et? Mivel $7{,}5<18$, a különbség csak a hasznos adót adja.',
          'Az összegfrekvencia: $f_t+7{,}5=18$. Ugyanez képlettel: $f_t=|f_\\mathrm{be}-2f_\\mathrm{KF}|$.',
        ],
        expected: { kind: 'number', value: 10.5, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 33, unit: 'MHz' }, msg: 'Ez a gyűjtemény hibás válasza ($F+f_0$): $|33-7{,}5|=25{,}5\\ne18$, a 33 MHz-ből nem lesz KF. Keresd azt az $f$-et, amelyre $f+7{,}5=18$.' },
          { when: { kind: 'number', value: -10.5, unit: 'MHz' }, msg: 'Negatív frekvencia nincs: vedd az abszolút értékét, $|25{,}5-36|$.' },
          { when: { kind: 'number', value: 61.5, unit: 'MHz' }, msg: 'Ez felső keveréses tükör lenne ($25{,}5+36$). Itt alsó keverés van, 7,5 MHz-es oszcillátorral.' },
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Van tükör: a negatív $f_\\mathrm{be}-2f_\\mathrm{KF}$ nem azt jelenti, hogy nincs. Nézd az összegterméket: $f+7{,}5=18$.' },
        ],
        explain: `**Képlet:** $f_t=|f_\\mathrm{be}-2f_\\mathrm{KF}|$

**Behelyettesítés:** $|25{,}5\\ \\mathrm{MHz}-2\\cdot18\\ \\mathrm{MHz}|$

**Számolva:** $f_t=10{,}5\\ \\mathrm{MHz}$

Ellenőrzés: $10{,}5+7{,}5=18$ ✓, az **összegfrekvencián** jut a KF-re.`,
      },
      {
        id: 'c_gond',
        prompt: 'c) Mi a gond az alsó keveréssel a sáv tetején (36 MHz)? Hová kerül ott az oszcillátor?',
        placeholder: 'MHz',
        hints: ['$f_\\mathrm{LO}=36-18$, és hasonlítsd a KF-hez.'],
        expected: { kind: 'number', value: 18, unit: 'MHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 54, unit: 'MHz' }, msg: 'Ez felső keverés. Alsó keverésnél $36-18$.' }],
        explain: `**Számolva:** $f_\\mathrm{LO}=36-18=18\\ \\mathrm{MHz}=f_\\mathrm{KF}$.

Az oszcillátor pont a KF-en jár, és közvetlenül bejut a KF-erősítőbe. Emellett a tükrök a sáv bejárása közben 12 MHz és 0 között mozognak, ezeket hangolt bemeneti szűrőnek kell elnyomnia. Felső keverésnél ($f_t=60\\ldots72$ MHz) egyik gond sincs.`,
      },
    ],
    summary: `- a) felső: 42…54 MHz ($r\\approx1{,}29$), alsó: 6…18 MHz ($r=3$) → **a felső a jobb**
- b) $f_\\mathrm{LO}=7{,}5$ MHz
- c) $f_t=10{,}5$ MHz (összegtermék), a sáv tetején az oszcillátor a KF-re esik.

**Csapda:** a tükör nem $F+f_0=33$ MHz (a gyűjtemény hibája); ha $f_\\mathrm{LO}<f_\\mathrm{KF}$, a tükör az összegfrekvencián jön.`,
  },

  // ------------------------------------------------------------------ 9.4
  {
    id: 'tk09_04',
    exam: 'TK 9.4',
    topic: 'tk09',
    title: 'Műholdvevő: 10,7…11,7 GHz-ből 1…2 GHz',
    statement: `A műhold a 10,7…11,7 GHz-es sávban sugároz. Adjon meg olyan (állandó) oszcillátorfrekvenciát, amellyel a sáv a beltéri egység 1…2 GHz-es sávjába áttehető! Hol van a tükörfrekvenciák tartománya?`,
    source: 'Tankönyv 9. fejezet, 4. feladat · ALL-IN 141. oldal (aiD_9_9, hivatalos)',
    start: `Itt nem egy adót hangolunk, hanem **egy egész sávot** teszünk át állandó oszcillátorral. A KF most maga is egy sáv (1…2 GHz). Két megoldás van:

- az oszcillátor a sáv **alatt** (alsó keverés): a sáv alja 1 GHz-re, a teteje 2 GHz-re kerül;
- az oszcillátor a sáv **fölött** (felső keverés): a sáv megfordul.

Mindkét esetben a tükrök az oszcillátor túloldalán, tőle 1…2 GHz-re vannak.`,
    steps: [
      {
        id: 'also_osc',
        prompt: 'Alsó keverés: mekkora az oszcillátor frekvenciája?',
        placeholder: 'GHz',
        hints: ['A sáv alja (10,7 GHz) kerüljön 1 GHz-re: $f_\\mathrm{LO}=10{,}7-1$.', 'Ellenőrizd a tetejével is: $11{,}7-2$.'],
        expected: { kind: 'number', value: 9.7, unit: 'GHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8.7, unit: 'GHz' }, msg: 'Ekkor a 10,7 GHz 2 GHz-re, a 11,7 GHz 3 GHz-re kerülne, kilóg a beltéri egység sávjából.' },
          { when: { kind: 'number', value: 10.7, unit: 'GHz' }, msg: 'Az oszcillátor nem lehet a sáv szélén: akkor a 10,7 GHz 0 Hz-re keveredne.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_{v,\\min}-f_{\\mathrm{KF},\\min}$

**Behelyettesítés:** $10{,}7\\ \\mathrm{GHz}-1\\ \\mathrm{GHz}$ (ellenőrzés: $11{,}7-2=9{,}7$ ✓)

**Számolva:** $f_\\mathrm{LO}=9{,}7\\ \\mathrm{GHz}$`,
      },
      {
        id: 'also_t',
        prompt: 'Alsó keverésnél hol kezdődik a tükrök tartománya (alsó határ)?',
        placeholder: 'GHz',
        hints: ['A tükör az oszcillátor alatt van, tőle 1…2 GHz-re: $f_t=f_\\mathrm{LO}-(1\\ldots2)$.', 'Az alsó határ: $9{,}7-2$.'],
        expected: { kind: 'number', value: 7.7, unit: 'GHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11.7, unit: 'GHz' }, msg: 'Ez a vett sáv teteje. A tükör az oszcillátor **másik** oldalán, alatta van.' }],
        explain: `**Képlet:** $f_t=f_\\mathrm{LO}-f_\\mathrm{KF}$, $f_\\mathrm{KF}=1\\ldots2$ GHz

**Számolva:** $f_t=9{,}7-2\\ldots9{,}7-1=7{,}7\\ldots8{,}7\\ \\mathrm{GHz}$`,
      },
      {
        id: 'felso_osc',
        prompt: 'Felső keverés: mekkora az oszcillátor frekvenciája?',
        placeholder: 'GHz',
        hints: ['Felső keverésnél a sáv megfordul: a 10,7 GHz-ből 2 GHz, a 11,7 GHz-ből 1 GHz lesz.', '$f_\\mathrm{LO}=10{,}7+2$'],
        expected: { kind: 'number', value: 12.7, unit: 'GHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11.7, unit: 'GHz' }, msg: '$10{,}7+1$: így a 11,7 GHz-es sávtető 0 Hz-re kerülne. Felső keverésnél a sáv megfordul, a 10,7 GHz-nek kell 2 GHz-re kerülnie.' }],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_{v,\\min}+f_{\\mathrm{KF},\\max}$

**Behelyettesítés:** $10{,}7\\ \\mathrm{GHz}+2\\ \\mathrm{GHz}$ (ellenőrzés: $11{,}7+1=12{,}7$ ✓)

**Számolva:** $f_\\mathrm{LO}=12{,}7\\ \\mathrm{GHz}$`,
      },
      {
        id: 'felso_t',
        prompt: 'Felső keverésnél hol kezdődik a tükrök tartománya (alsó határ)?',
        placeholder: 'GHz',
        hints: ['$f_t=f_\\mathrm{LO}+(1\\ldots2)$ GHz'],
        expected: { kind: 'number', value: 13.7, unit: 'GHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11.7, unit: 'GHz' }, msg: 'Ez a hasznos sávban van. A tükör az oszcillátor fölött van, tőle 1…2 GHz-re.' }],
        explain: '**Számolva:** $f_t=12{,}7+1\\ldots12{,}7+2=13{,}7\\ldots14{,}7\\ \\mathrm{GHz}$.',
      },
      {
        id: 'gyak',
        prompt: 'Melyik terjedt el a gyakorlatban (LNB)?',
        hints: ['Gondolj arra, hogy megfordul-e a sáv.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 9,75 GHz körüli alsó oszcillátor, mert a sáv nem fordul meg.', correct: true },
            { text: 'A 12,7 GHz-es felső oszcillátor, mert ott nincs tükör.', why: 'Felső keverésnél is van tükör (13,7…14,7 GHz). A gyakorlatban az alsó, ~9,75 GHz-es oszcillátor terjedt el.' },
            { text: 'A 11,2 GHz-es, a sáv közepére hangolt oszcillátor.', why: 'Sávközépre tett oszcillátorral a sáv két fele egymásra hajtódna (0…0,5 GHz), ez nem jó.' },
          ],
        },
        explain: 'A gyakorlatban (LNB) a 9,75 GHz körüli **alsó** oszcillátor terjedt el: a sáv nem fordul meg.',
      },
    ],
    summary: `| keverés | $f_\\mathrm{LO}$ | tükrök |
|---|---|---|
| alsó | 9,7 GHz | 7,7…8,7 GHz |
| felső | 12,7 GHz | 13,7…14,7 GHz (a sáv megfordul) |

**Csapda:** felső keverésnél a sáv megfordul, ezért a 10,7 GHz-hez a 2 GHz tartozik.`,
  },

  // ------------------------------------------------------------------ 9.5
  {
    id: 'tk09_05',
    exam: 'TK 9.5',
    topic: 'tk09',
    title: 'A sztereó multiplex jel és egy-egy fütty',
    statement: `- a) Ismertesse az FM hangműsorszórás sztereó multiplex jelének szerkezetét, és rajzolja fel a jelet az FM-modulátor előtt!
- b) Milyen összetevők jelennek meg, ha valaki 440 Hz-et fütyül a bal mikrofonba?
- c) Milyen összetevők jelennek meg, ha a BAL mikrofon 10 kHz-es jelet vesz?
- d) És ha a JOBB mikrofon 25 kHz-et?`,
    source: 'Tankönyv 9. fejezet, 5. feladat · ALL-IN 45–46., 139. oldal (ai2016_01_12_2 c), aiD_9_5)',
    start: `Írd fel a multiplex jel elemeit: $M=L+R$ alapsávban (15 kHz-ig), 19 kHz-es pilot, $S=L-R$ elnyomott vivős AM-DSB-vel a 38 kHz körül (23…53 kHz), RDS 57 kHz-en.

Egy csatornán megszólaló $f$ frekvenciájú hang **$M$-ben és $S$-ben is** megjelenik: $f$-en és $38\\pm f$ kHz-en, és mellettük mindig ott a pilot. Előbb viszont nézd meg, átjut-e a hang a 15 kHz-es bemeneti szűrőn.`,
    steps: [
      {
        id: 'pilot',
        prompt: 'a) Mi található 19 kHz-en a multiplex jelben?',
        hints: ['A vevő ebből állítja elő a 38 kHz-es segédvivőt (kétszerezéssel).'],
        expected: { kind: 'term', accept: ['pilot', 'pilotjel', 'pilot jel', 'pilotvivő', 'pilot vivő'] },
        mistakes: [{ when: { kind: 'term', accept: ['RDS'] }, msg: 'Az RDS 57 kHz-en van. 19 kHz-en a pilotjel áll.' }],
        explain: 'A 19 kHz-en a **pilotjel** van: egy kis amplitúdójú szinusz, amelyből a vevő kétszerezéssel visszaállítja a 38 kHz-es (adáskor elnyomott) segédvivőt.',
      },
      {
        id: 's_sav',
        prompt: 'a) Meddig tart az $S=L-R$ jel felső oldalsávja (felső határ)?',
        placeholder: 'kHz',
        hints: ['Az $S$ a 38 kHz-es segédvivőn ül, és 15 kHz-es hangsávú.', '$38+15$'],
        expected: { kind: 'number', value: 53, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 38, unit: 'kHz' }, msg: 'Ez a segédvivő. Az oldalsáv még 15 kHz-cel feljebb tart.' },
          { when: { kind: 'number', value: 57, unit: 'kHz' }, msg: 'Ez az RDS. Az $S$ felső oldalsávja $38+15$ kHz-ig tart.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{felső}=38\\ \\mathrm{kHz}+f_{\\max}$

**Behelyettesítés:** $38+15$ kHz

**Számolva:** 53 kHz. Az $S$ teljes sávja 23…53 kHz.`,
      },
      {
        id: 'vivo38',
        prompt: 'a) Szerepel-e a 38 kHz-es segédvivő a kisugárzott multiplex jelben?',
        hints: ['Az $S$ milyen AM-fajtával kerül a segédvivőre?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem, az $S$ elnyomott vivős AM-DSB (DSB/SC); helyette a pilot megy.', correct: true },
            { text: 'Igen, mert a vevőnek szüksége van rá a demoduláláshoz.', why: 'A vevőnek tényleg kell a 38 kHz, de azt a **19 kHz-es pilotból** állítja elő; maga a segédvivő el van nyomva.' },
            { text: 'Igen, mert az $S$ közönséges AM-DSB-vel van modulálva.', why: 'Az $S$ AM-DSB/SC, a vivő el van nyomva. Ez teljesítményt takarít meg.' },
          ],
        },
        explain: 'A 38 kHz-es segédvivő **el van nyomva** (AM-DSB/SC). A vevő a 19 kHz-es pilotból kétszerezéssel állítja vissza.',
      },
      {
        id: 'b_set',
        prompt: 'b) 440 Hz a bal mikrofonba: sorold fel a multiplex jel összes vonalát kHz-ben, vesszővel elválasztva (csak a számokat)!',
        placeholder: 'pl. 1, 2, 3',
        hints: ['$L$-ben van a hang, ezért $M=L+R$-ben és $S=L-R$-ben is.', '$M$: 0,44 kHz; $S$: $38\\pm0{,}44$ kHz; és ne felejtsd el a pilotot.'],
        expected: { kind: 'set', items: [['0,44', '440'], ['19'], ['37,56'], ['38,44']] },
        mistakes: [
          { when: { kind: 'set', items: [['0,44'], ['37,56'], ['38,44']] }, msg: 'Kimaradt a **pilot** (19 kHz): az mindig jelen van a sztereó multiplex jelben.' },
          { when: { kind: 'set', items: [['0,44'], ['19'], ['38'], ['37,56'], ['38,44']] }, msg: 'A 38 kHz-es segédvivő el van nyomva (DSB/SC), azt ne sorold fel.' },
        ],
        explain: `| összetevő | frekvencia |
|---|---|
| $M$ | 0,44 kHz |
| pilot | 19 kHz |
| $S$ alsó oldalsáv | $38-0{,}44=37{,}56$ kHz |
| $S$ felső oldalsáv | $38+0{,}44=38{,}44$ kHz |

Négy vonal; a 38 kHz-es vivő nincs benne.`,
      },
      {
        id: 'c_also',
        prompt: 'c) 10 kHz a bal mikrofonba: hol van az $S$ alsó oldalsávjának vonala?',
        placeholder: 'kHz',
        hints: ['$38-f$'],
        expected: { kind: 'number', value: 28, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'Ezt a pilothoz (19 kHz) képest számoltad. Az $S$ a **38 kHz**-es segédvivőn ül.' },
          { when: { kind: 'number', value: 48, unit: 'kHz' }, msg: 'Ez a felső oldalsáv ($38+10$). Az alsó $38-10$.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{alsó}=38\\ \\mathrm{kHz}-f$

**Behelyettesítés:** $38-10$ kHz

**Számolva:** 28 kHz. A teljes lista: 10, 19, 28, 48 kHz.`,
      },
      {
        id: 'c_set',
        prompt: 'c) Sorold fel a 10 kHz-es bal oldali jel összes vonalát kHz-ben (csak a számokat)!',
        placeholder: 'pl. 1, 2, 3',
        hints: ['$f$, pilot, $38\\pm f$'],
        expected: { kind: 'set', items: [['10'], ['19'], ['28'], ['48']] },
        mistakes: [{ when: { kind: 'set', items: [['10'], ['28'], ['48']] }, msg: 'Kimaradt a 19 kHz-es pilot.' }],
        explain: 'Vonalak: 10 kHz ($M$), 19 kHz (pilot), 28 és 48 kHz ($S$ két oldalsávja).',
      },
      {
        id: 'd',
        prompt: 'd) 25 kHz a jobb mikrofonba: mi marad a multiplex jelben?',
        hints: ['Milyen sávszélességű a hangcsatorna bemenete?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak a 19 kHz-es pilot, a 25 kHz-et a 15 kHz-es szűrő levágja.', correct: true },
            { text: '25, 19, 13 és 63 kHz, mint bármely más hangnál.', why: 'A 25 kHz nagyobb a 15 kHz-es hangsávnál, a bemeneti aluláteresztő szűrő levágja, így $M$-be és $S$-be sem jut.' },
            { text: 'Csak 25 kHz, mert jobb oldali hang nem kerül $S$-be.', why: 'Jobb oldali hang is bekerülne $S$-be (negatív előjellel), de itt a 25 kHz-et már a bemeneti szűrő levágja.' },
            { text: 'Semmi, még a pilot sem.', why: 'A pilot a műsortól függetlenül mindig jelen van a sztereó adásban.' },
          ],
        },
        explain: '$25\\ \\mathrm{kHz}>15\\ \\mathrm{kHz}$: a bemeneti aluláteresztő levágja. A multiplex jelben **csak a 19 kHz-es pilot** marad.',
      },
    ],
    summary: `- a) $M$: 0,05…15 kHz, pilot 19 kHz, $S$: 23…53 kHz (38 kHz elnyomva), RDS 57 kHz
- b) 0,44; 19; 37,56; 38,44 kHz
- c) 10; 19; 28; 48 kHz
- d) csak 19 kHz

**Csapda:** a pilot mindig ott van, a 38 kHz-es vivő soha; a 15 kHz feletti hang nem jut be.`,
  },

  // ------------------------------------------------------------------ 9.6
  {
    id: 'tk09_06',
    exam: 'TK 9.6',
    topic: 'tk09',
    title: 'Fütty a jobb mikrofonba: két feleletválasztós',
    statement: `- a) A műsorvezető a jobb oldali mikrofonba 720 Hz-es hangot fütyül. A sztereó multiplex jel összetevői közül melyek lesznek jelen? A) 18 280 Hz B) 19 720 Hz C) 19 kHz D) 38 720 Hz
- b) A műsorvezető a jobb oldali mikrofonba 520 Hz-es hangot fütyül. A sztereó FM jel spektrumának összetevői (az FM előtt): A) 38 520 Hz B) 520 Hz C) 38 kHz D) 19 kHz`,
    source: 'Tankönyv 9. fejezet, 6. feladat · ALL-IN 141–142. oldal (aiD_9_11, aiD_9_13), beugró',
    start: `A jobb csatorna hangja $M=L+R$-ben $+f$, $S=L-R$-ben $-f$ előjellel szerepel, de a **frekvenciák ugyanazok**, mint bal oldalon: $f$, $38\\pm f$ kHz, és a pilot (19 kHz) mindig jelen van. A 38 kHz-es segédvivő el van nyomva.

Számold ki a négy vonalat, és vesd össze a felsorolt opciókkal. Vigyázz: több helyes is lehet.`,
    steps: [
      {
        id: 'szabaly',
        prompt: 'Mi változik, ha a hang a jobb és nem a bal csatornában szól?',
        hints: ['$S=L-R$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak az $S$ vonalainak előjele, a frekvenciák ugyanazok.', correct: true },
            { text: 'Az $S$ nem tartalmazza a jobb oldali hangot.', why: '$S=L-R$, tehát a jobb oldali hang is benne van, csak negatív előjellel.' },
            { text: 'A vonalak a 19 kHz-es pilot köré kerülnek.', why: 'Az $S$ mindig a 38 kHz-es segédvivőn ül, csatornától függetlenül.' },
            { text: 'Az $M$ nem tartalmazza a jobb oldali hangot.', why: '$M=L+R$, mindkét csatorna benne van; ezért hall mindent a mono vevő.' },
          ],
        },
        explain: 'A jobb csatorna hangja $M$-ben $+f$, $S$-ben $-f$ előjellel jelenik meg. A spektrumvonalak helye ugyanaz: $f$, $38\\pm f$ kHz, plusz a pilot.',
      },
      {
        id: 'a_also',
        prompt: 'a) 720 Hz esetén hol van az $S$ alsó oldalsávja?',
        placeholder: 'kHz',
        hints: ['$38-0{,}72$ kHz'],
        expected: { kind: 'number', value: 37.28, unit: 'kHz', tol: 0.0005 },
        mistakes: [{ when: { kind: 'number', value: 18.28, unit: 'kHz' }, msg: 'Ez $19-0{,}72$: a pilot körül nincsenek oldalsávok, az $S$ a 38 kHz körül van.' }],
        explain: `**Képlet:** $f=38\\ \\mathrm{kHz}-f_h$

**Behelyettesítés:** $38-0{,}72$ kHz

**Számolva:** 37,28 kHz. A négy vonal: 0,72; 19; 37,28; 38,72 kHz.`,
      },
      {
        id: 'a_valasz',
        prompt: 'a) Mely betűjelű opciók igazak? (pl. A, B)',
        hints: ['A vonalak: 0,72; 19; 37,28; 38,72 kHz. Melyik szerepel ezek közül a listában?'],
        expected: { kind: 'set', items: [['C'], ['D']] },
        mistakes: [
          { when: { kind: 'set', items: [['D']] }, msg: 'A gyűjtemény is csak D-t ad, de a **pilot (19 kHz) is a multiplex jel része**, tehát C is igaz.' },
          { when: { kind: 'set', items: [['A'], ['B'], ['C'], ['D']] }, msg: 'A 18 280 és 19 720 Hz a pilot $\\pm f$ lenne, ilyen vonal nincs: az $S$ a 38 kHz körül ül.' },
        ],
        explain: 'C (19 kHz, pilot) és D (38 720 Hz, $S$ felső oldalsávja) igaz. A és B a pilot körüli „oldalsávok” lennének, ilyenek nincsenek.',
      },
      {
        id: 'b_valasz',
        prompt: 'b) 520 Hz a jobb mikrofonba: mely betűjelű opciók igazak? (pl. A, B)',
        hints: ['A vonalak: 0,52; 19; 37,48; 38,52 kHz. A 38 kHz-es vivő jelen van-e?'],
        expected: { kind: 'set', items: [['A'], ['B'], ['D']] },
        mistakes: [
          { when: { kind: 'set', items: [['A'], ['B']] }, msg: 'A gyűjtemény is A, B-t ad, de kimaradt a 19 kHz-es pilot (D), az is a multiplex jel része.' },
          { when: { kind: 'set', items: [['A'], ['B'], ['C'], ['D']] }, msg: 'A 38 kHz-es segédvivő el van nyomva (DSB/SC), C hamis.' },
        ],
        explain: 'A (38 520 Hz), B (520 Hz) és D (19 kHz, pilot) igaz; C (38 kHz) hamis, mert a segédvivő el van nyomva.',
      },
    ],
    summary: `- a) vonalak: 0,72; 19; 37,28; 38,72 kHz → **C és D**
- b) vonalak: 0,52; 19; 37,48; 38,52 kHz → **A, B és D**

**Csapda:** a pilot mindig jelen van (a gyűjtemény ezt kihagyja), a 38 kHz-es vivő soha.`,
  },

  // ------------------------------------------------------------------ 9.7
  {
    id: 'tk09_07',
    exam: 'TK 9.7',
    topic: 'tk09',
    title: 'Ha az S komponens 6 dB-lel csillapodik',
    statement: `- a) Rajzolja fel az FM-sztereó alapsávi, frekvenciatartománybeli képét!
- b) Miért halljuk mono vevőkészülékkel mindkét (bal és jobb) csatorna jelét?
- c) Milyen következménnyel jár, ha az amplitúdóhelyesen regenerált $M$ összetevőhöz képest az $S$ komponens (például alkatrészhiba vagy rossz beállítás miatt) 6 dB-lel csillapodik?`,
    source: 'Tankönyv 9. fejezet, 7. feladat · ALL-IN 12., 57. oldal (ai2020_06_02_Q2, ai2014_12_15_5)',
    start: `- a) A rajz helyett: idézd fel, mi van 15 kHz-ig, 19 kHz-en, 23…53 kHz között és 57 kHz-en.
- b) Mit kap a mono vevő a 15 kHz-es aluláteresztő után?
- c) A vevő $L'=M+S$, $R'=M-S$ jeleket képez. Legyen $M=(L+R)/2$, $S=(L-R)/2$, és írd be $S$ helyére a csillapított értéket. A 6 dB-t előbb **amplitúdóarányra** váltsd! Végül a csatornaelválasztás a hasznos és az áthalló rész arányának decibelje.`,
    steps: [
      {
        id: 'a_s',
        prompt: 'a) Mi foglalja el a 23…53 kHz-es sávot az alapsávi multiplex jelben?',
        hints: ['A 38 kHz-es segédvivő két oldalán.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az $S=L-R$ jel két oldalsávja (DSB/SC, 38 kHz körül)', correct: true },
            { text: 'Az $M=L+R$ jel, 38 kHz-re eltolva', why: 'Az $M$ alapsávban marad (0,05…15 kHz), ezt hallja a mono vevő.' },
            { text: 'Az RDS adatjel', why: 'Az RDS 57 kHz-en van, a 23…53 kHz-es sávban az $S$ ül.' },
            { text: 'A pilotjel és harmonikusai', why: 'A pilot egyetlen vonal 19 kHz-en, a 15 és 23 kHz közötti üres rés közepén.' },
          ],
        },
        explain: 'Spektrum: $M=L+R$ 15 kHz-ig, pilot 19 kHz-en, $S=L-R$ a 38 kHz-es elnyomott segédvivő két oldalán (23…53 kHz), RDS 57 kHz-en.',
      },
      {
        id: 'b_mono',
        prompt: 'b) Miért hallja a mono vevő mindkét csatornát?',
        hints: ['A mono vevő a 15 kHz-es aluláteresztő után csak egy összetevőt kap.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert csak $M=L+R$-et kapja, és abban mindkét csatorna benne van.', correct: true },
            { text: 'Mert az $S$-t is demodulálja, és összeadja $M$-mel.', why: 'A mono vevő nem dolgozza fel az $S$-t: a 15 kHz-es aluláteresztő levágja.' },
            { text: 'Mert a bal és a jobb csatornát felváltva sugározzák.', why: 'Nincs időosztás: frekvenciaosztásos multiplex van, $M$ alapsávban, $S$ a 38 kHz körül.' },
            { text: 'Mert a pilotból állítja elő a jobb csatornát.', why: 'A pilot csak a 38 kHz-es segédvivő visszaállításához kell, hangot nem visz.' },
          ],
        },
        explain: 'A mono vevő a 15 kHz-es aluláteresztő után csak $M=L+R$-et kapja; ebben mindkét csatorna benne van. Ezért kompatibilis a sztereó adás a régi vevőkkel.',
      },
      {
        id: 'arany',
        prompt: 'c) A 6 dB-es csillapítás hányszorosára csökkenti az $S$ amplitúdóját?',
        hints: ['Amplitúdónál $20\\lg$: $10^{-6/20}$.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Ez a **teljesítmény**arány ($10^{-6/10}$). Amplitúdónál $10^{-6/20}\\approx0{,}5$.' }],
        explain: `**Képlet:** $q=10^{-a/20}$

**Behelyettesítés:** $a\\mapsto6\\ \\mathrm{dB}$

**Számolva:** $q=10^{-0{,}3}\\approx0{,}5$: az $S$ fele akkora.`,
      },
      {
        id: 'l_l',
        prompt: 'c) A vevő bal kimenete $L\'=M+qS$ ($M=(L+R)/2$, $S=(L-R)/2$, $q=0{,}5$). Mekkora $L$ együtthatója $L\'$-ben?',
        hints: ['$L\'=\\dfrac{L+R}{2}+\\dfrac{L-R}{4}$', 'Gyűjtsd ki $L$-et: $\\tfrac12+\\tfrac14$.'],
        expected: { kind: 'number', value: 0.75, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a hibátlan eset ($q=1$). Most az $S$ csak fele akkora, $L$ együtthatója $\\tfrac12+\\tfrac14$.' },
          { when: { kind: 'number', value: 0.625, unit: '' }, msg: 'A teljesítményaránnyal ($q=0{,}25$) számoltál. Amplitúdóban $q=0{,}5$.' },
        ],
        explain: `**Képlet:** $L\'=M+qS=\\dfrac{L+R}{2}+q\\dfrac{L-R}{2}$

**Behelyettesítés:** $q\\mapsto0{,}5$

**Számolva:** $L\'=0{,}75L+0{,}25R$, és szimmetrikusan $R\'=0{,}25L+0{,}75R$.`,
      },
      {
        id: 'l_r',
        prompt: 'c) Mekkora $R$ együtthatója a bal kimenetben, $L\'$-ben?',
        hints: ['$\\tfrac12-\\tfrac14$'],
        expected: { kind: 'number', value: 0.25, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0, unit: '' }, msg: 'Ez a hibátlan eset. Mivel az $S$ nem oltja ki teljesen az $R$-et, $\\tfrac12-\\tfrac14=0{,}25$ marad.' }],
        explain: '$L\'$-ben $R$ együtthatója $\\tfrac12-\\tfrac14=0{,}25$: a jobb csatorna **áthallik** a bal kimenetre.',
      },
      {
        id: 'elvalasztas',
        prompt: 'c) Mekkora a csatornaelválasztás decibelben?',
        placeholder: 'dB',
        hints: ['A hasznos és az áthalló rész amplitúdóaránya: $0{,}75/0{,}25$.', '$20\\lg3$'],
        expected: { kind: 'number', value: 9.54, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 4.77, unit: 'dB' }, msg: 'Ez $10\\lg3$. Amplitúdóarányból $20\\lg$ kell.' },
          { when: { kind: 'number', value: 6, unit: 'dB' }, msg: 'A 6 dB az $S$ csillapítása, nem a csatornaelválasztás. Számold ki $L\'$ két tagjának arányát.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{elv}=20\\lg\\dfrac{0{,}75}{0{,}25}$

**Behelyettesítés:** $20\\lg3$

**Számolva:** $\\approx9{,}5\\ \\mathrm{dB}$. A bal kimeneten a jobb csatorna is szól, csak 9,5 dB-lel halkabban.`,
      },
      {
        id: 'kovetkezmeny',
        prompt: 'c) Mi tehát a hiba hallható következménye?',
        hints: ['Mit jelent, hogy a bal kimeneten a jobb csatorna is szól?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Áthallás: a sztereó kép összeszűkül, a mono felé tolódik.', correct: true },
            { text: 'A zaj jobban beleszámít, de a csatornák elválnak.', why: 'Ez a Moodle-válasz volt, és 0 pontot kapott. Az $S$ csillapítása **áthallást** okoz.' },
            { text: 'A bal és a jobb csatorna felcserélődik.', why: 'Csere akkor lenne, ha $S$ előjele fordulna meg. Itt csak csökken, így részleges áthallás lesz.' },
            { text: 'Az egész műsor 6 dB-lel halkabb lesz.', why: 'Az $M$ helyes, a hangerő lényegében megmarad; a csatornák szétválasztása romlik el.' },
          ],
        },
        explain: '**Áthallás**: a bal csatornában a jobb is szól (és fordítva), 9,5 dB-lel halkabban. A sztereó kép összeszűkül.',
      },
    ],
    summary: `- a) $M$ 15 kHz-ig, pilot 19 kHz, $S$ 23…53 kHz, RDS 57 kHz
- b) a mono vevő $M=L+R$-et kapja
- c) $L\'=0{,}75L+0{,}25R$, $R\'=0{,}25L+0{,}75R$, csatornaelválasztás $20\\lg3\\approx9{,}5$ dB → áthallás

**Csapda:** a 6 dB amplitúdóban fele (nem negyed); a „zaj jobban beleszámít” válasz 0 pontot ért.`,
  },

  // ------------------------------------------------------------------ 9.8
  {
    id: 'tk09_08',
    exam: 'TK 9.8',
    topic: 'tk09',
    title: 'DVB-C 256-QAM-mel, α = 1/3',
    statement: `A DVB-C rendszert 64-QAM helyett 256-QAM-mel működtetjük. A 8 MHz-es raszterben az ISI-mentesség céljából 33,33%-os emelt koszinuszos elemi jelet használunk (az RS hibavédő kódolás hatását figyelmen kívül hagyjuk).

- a) Mekkora az elérhető szimbólumsebesség és bitsebesség?
- b) Átlagosan 1,5 Mbit/s-os csatornánkénti bitsebességgel hány csatorna fér el? Mi az előnye és a hátránya a 6 Mbit/s-os kódolásnak?
- c) Mi lenne az előnye és a hátránya az 1024-QAM-nek?`,
    source: 'Tankönyv 9. fejezet, 8. feladat · ALL-IN 32–34., 75–76., 127. oldal (ai2015_12_16_4, ai2014_01_07_9), 5-ösöm 6. oldal',
    start: `A QAM vivőfrekvenciás jel, ezért a sávja $B=(1+\\alpha)/T$ (mindkét oldalsáv). Ebből kapod a szimbólumsebességet, abból a $\\log_2M$ bit/szimbólummal a bitsebességet, végül osztással a csatornák számát (egészre lefelé). A c)-hez gondold végig, mi változik, ha sűrűbb a konstelláció.`,
    steps: [
      {
        id: 'rs',
        prompt: 'a) Mekkora a szimbólumsebesség, $1/T$?',
        placeholder: 'MBd',
        hints: ['Vivőfrekvenciás emelt koszinusz: $(1+\\alpha)/T\\le B$.', '$1/T=8\\ \\mathrm{MHz}/(1+1/3)$'],
        expected: { kind: 'number', value: 6, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 12, unit: 'MBd' }, msg: 'Ez az alapsávi képlet ($B=(1+\\alpha)/(2T)$). A QAM vivőfrekvenciás, mindkét oldalsáv megjelenik: $B=(1+\\alpha)/T$.' },
          { when: { kind: 'number', value: 8, unit: 'MBd' }, msg: 'Kimaradt a lekerekítés: $(1+\\alpha)/T\\le8$ MHz, $\\alpha=1/3$.' },
          { when: { kind: 'number', value: 10.67, unit: 'MBd' }, msg: 'Szoroztál $(1+\\alpha)$-val. A sáv $(1+\\alpha)/T$, tehát osztani kell.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=\\dfrac{B}{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto8\\ \\mathrm{MHz}$, $\\alpha\\mapsto1/3$

**Számolva:** $\\dfrac1T=\\dfrac{8}{4/3}=6\\ \\mathrm{MBd}$`,
      },
      {
        id: 'bit_szimb',
        prompt: 'a) Hány bitet visz egy 256-QAM szimbólum?',
        hints: ['$\\log_2M$'],
        expected: { kind: 'number', value: 8, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 256, unit: 'bit' }, msg: 'A 256 a konstellációpontok száma. Egy szimbólum $\\log_2256$ bitet visz.' }],
        explain: '$\\log_2256=8$ bit/szimbólum.',
      },
      {
        id: 'v',
        prompt: 'a) Mekkora a bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['$v=\\dfrac1T\\log_2M$', '$6\\ \\mathrm{MBd}\\cdot8$'],
        expected: { kind: 'number', value: 48, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 36, unit: 'Mbit/s' }, msg: 'Ez 64-QAM-mel lenne (6 bit/szimbólum). A feladat 256-QAM-et ír: 8 bit.' },
          { when: { kind: 'number', value: 64, unit: 'Mbit/s' }, msg: 'A lekerekítés kimaradt (8 MBd·8). A szimbólumsebesség 6 MBd.' },
        ],
        explain: `**Képlet:** $v=\\dfrac1T\\log_2M$

**Behelyettesítés:** $\\dfrac1T\\mapsto6\\ \\mathrm{MBd}$, $\\log_2M\\mapsto8$

**Számolva:** $v=48\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'n15',
        prompt: 'b) Hány 1,5 Mbit/s-os csatorna fér el?',
        hints: ['$48/1{,}5$, egészre lefelé.'],
        expected: { kind: 'number', value: 32, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 24, unit: '' }, msg: 'Ez 64-QAM-mel lenne (36 Mbit/s). 256-QAM-mel 48 Mbit/s áll rendelkezésre.' }],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{v}{v_\\mathrm{TV}}\\right\\rfloor$

**Behelyettesítés:** $48\\ \\mathrm{Mbit/s}/1{,}5\\ \\mathrm{Mbit/s}$

**Számolva:** $N=32$ csatorna.`,
      },
      {
        id: 'n6',
        prompt: 'b) És hány fér el 6 Mbit/s-os kódolással?',
        hints: ['$48/6$'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 128, unit: '' }, msg: 'Fordítva gondolkodtál: nagyobb csatornánkénti bitsebességnél **kevesebb** csatorna fér el, $48/6$.' }],
        explain: '$48/6=8$ csatorna. A 6 Mbit/s-os kódolás előnye a jobb képminőség (pl. HD), hátránya, hogy csak negyedannyi műsor fér el.',
      },
      {
        id: 'v1024',
        prompt: 'c) Mekkora lenne a bitsebesség 1024-QAM-mel (ugyanazzal a szimbólumsebességgel)?',
        placeholder: 'Mbit/s',
        hints: ['$\\log_21024=10$', '$6\\cdot10$'],
        expected: { kind: 'number', value: 60, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 192, unit: 'Mbit/s' }, msg: 'A bitsebesség nem négyszereződik a pontszámmal: csak $\\log_2$-vel nő, 8-ról 10 bit/szimbólumra.' }],
        explain: `**Képlet:** $v=\\dfrac1T\\log_2M$

**Behelyettesítés:** $6\\ \\mathrm{MBd}\\cdot\\log_21024=6\\cdot10$

**Számolva:** 60 Mbit/s, azaz 40 db 1,5 Mbit/s-os csatorna.`,
      },
      {
        id: 'hatrany',
        prompt: 'c) Mi az 1024-QAM hátránya?',
        hints: ['Ugyanakkora teljesítménynél mi történik a pontok távolságával?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sűrűbbek a pontok: kisebb a zaj- és fázistűrés, nagyobb SNR kell.', correct: true },
            { text: 'Nagyobb sávszélességet foglal el, nem fér el a 8 MHz-ben.', why: 'A sávszélességet a szimbólumsebesség és $\\alpha$ adja, ez nem változik. A pontok sűrűsödnek.' },
            { text: 'Kevesebb bitet visz szimbólumonként, mint a 256-QAM.', why: 'Többet visz: 10 bitet a 8 helyett. Ez az előnye.' },
            { text: 'Nem lehet emelt koszinuszos elemi jelet használni hozzá.', why: 'Az elemi jel alakja független a konstellációtól. A gond a kisebb pontköz.' },
          ],
        },
        explain: 'Ugyanakkora teljesítménynél a pontok sűrűbbek, így kisebb a zaj- és fázistűrés (kb. 1,8°), nagyobb jel-zaj viszony kell a hibátlan vételhez.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $1/T$ | 6 MBd |
| $v$ (256-QAM) | 48 Mbit/s |
| csatorna 1,5 Mbit/s-mal | 32 |
| csatorna 6 Mbit/s-mal | 8 |
| $v$ (1024-QAM) | 60 Mbit/s (40 csatorna) |

**Csapda:** vivőfrekvenciás jel: $B=(1+\\alpha)/T$, nem az alapsávi fele; 1024-QAM-nél nő a bitsebesség, de romlik a zajtűrés.`,
  },

  // ------------------------------------------------------------------ 9.10
  {
    id: 'tk09_10',
    exam: 'TK 9.10',
    topic: 'tk09',
    title: 'Fogalmak: QAM, AM-VSB, OFDM, egyfrekvenciás hálózat',
    statement: `- a) Miért használunk a műsorszórásban QAM-et és AM-VSB-t? Mire használják őket?
- b) Ismertesse néhány mondatban a felsorolt rendszerek legfontosabb tulajdonságait (moduláció, sávszélesség, sebesség, egyéb jellemzők)! Analóg földfelszíni TV, analóg műholdas TV, digitális földfelszíni TV, egyfrekvenciás hálózat.
- c) Miért csinálhatunk OFDM-mel egyfrekvenciás hálózatot?`,
    source: 'Tankönyv 9. fejezet, 10. feladat · ALL-IN 137., 140., 145. oldal (aiD_9_3, aiD_9_6, aiD_10_1), 5-ösöm 24. oldal',
    start: `Fogalmi feladat, kérdésenként egy-egy kulcsgondolat kell:

- QAM: két egymásra merőleges vivő ugyanabban a sávban.
- AM-VSB: a széles, egyenszintet is tartalmazó képjel sávigényét csökkenti.
- A rendszereknél a modulációt és a csatornaszélességet érdemes megjegyezni.
- SFN: a többi adó jele visszhangként érkezik; mi védi meg ettől az OFDM-et?`,
    steps: [
      {
        id: 'qam',
        prompt: 'a) Mire jó a QAM a műsorszórásban?',
        hints: ['Koszinusz- és szinuszvivő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Két független jelet visz egy sávban két merőleges vivővel.', correct: true },
            { text: 'Elnyomja a vivőt, így feleannyi sáv kell.', why: 'A sávfelezés a VSB/SSB tulajdonsága. A QAM két jelet visz ugyanabban a sávban.' },
            { text: 'Burkolódetektorral vehető, ezért olcsó a vevő.', why: 'A QAM koherens (szinkron) vételt igényel; a burkolós vétel az AM-VSB előnye.' },
            { text: 'Állandó amplitúdójú, ezért nem érzékeny a nemlinearitásra.', why: 'Ez az FM/PSK tulajdonsága; a QAM amplitúdója változik.' },
          ],
        },
        explain: 'A QAM két, egymásra merőleges (koszinusz és szinusz) vivővel két független jelet visz ugyanabban a sávban, egymás zavarása nélkül: analóg TV-ben a két színkülönbségi jelet, digitálisan két adatcsatornát.',
      },
      {
        id: 'vsb',
        prompt: 'a) Miért AM-VSB-vel viszik az analóg TV képjelét, és nem AM-DSB-vel vagy SSB-vel?',
        hints: ['A képjel kb. 5 MHz széles és egyenszintet is tartalmaz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Közel felezi a sávot, és burkolóval demodulálható; SSB-hez nem lehet szűrni.', correct: true },
            { text: 'Mert a VSB állandó amplitúdójú, így zajtűrőbb az AM-nél.', why: 'A VSB amplitúdómoduláció, az amplitúdója változik. Az előnye a sávtakarékosság és a burkolós vétel.' },
            { text: 'Mert a DSB sávja kisebb lenne, de drága a vevője.', why: 'Fordítva: DSB-vel ~10 MHz kellene, ez pazarló. A VSB majdnem felezi.' },
            { text: 'Mert a képjelnek nincs egyenszintje, így az SSB is jó lenne.', why: 'A képjelnek **van** egyenszintje, ezért az SSB-hez a vivő mellett éles szűrő kellene, ami nem valósítható meg.' },
          ],
        },
        explain: 'A képjel kb. 5 MHz széles és egyenszintet is tartalmaz. AM-DSB-vel 10 MHz kellene; SSB-hez a vivő közvetlen közelében kellene éles szűrő, ez DC-tartalmú jelnél nem megy. A csonka oldalsáv majdnem felezi a sávot, és a jel burkolóval demodulálható.',
      },
      {
        id: 'muhold',
        prompt: 'b) Milyen modulációval ment az analóg műholdas TV?',
        hints: ['Kb. 27 MHz-es transzponder, 10,7…12,75 GHz.'],
        expected: { kind: 'term', accept: ['FM', 'frekvenciamoduláció', 'frekvencia moduláció', 'frekvenciamodulált'] },
        mistakes: [{ when: { kind: 'term', accept: ['AM-VSB', 'VSB'] }, msg: 'AM-VSB a földfelszíni analóg TV-é. Műholdon a nagy sáv és a gyenge jel miatt FM-et használtak.' }],
        explain: 'Az analóg műholdas TV **FM**-et használt, 10,7 és 12,75 GHz között, kb. 27 MHz-es sávval. (Földfelszíni analóg TV: kép AM-VSB, szín QAM, hang FM, 7 vagy 8 MHz-es csatorna.)',
      },
      {
        id: 'dvbt',
        prompt: 'b) Melyik leírás illik a DVB-T-re?',
        hints: ['Földfelszíni digitális TV, sok vivő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'OFDM 2k/8k vivővel, QPSK/16-/64-QAM, konvolúciós + RS-kód, 7,61 MHz', correct: true },
            { text: 'Egyvivős 64-/256-QAM, RS(204,188), 8 MHz-es raszter, kábelen', why: 'Ez a DVB-C (kábeles). A DVB-T sokvivős OFDM.' },
            { text: 'FM, kb. 27 MHz-es transzponder, 10,7…12,75 GHz', why: 'Ez az analóg műholdas TV.' },
            { text: 'Kép AM-VSB, szín QAM, hang FM, 7 vagy 8 MHz-es csatorna', why: 'Ez az analóg földfelszíni TV.' },
          ],
        },
        explain: 'DVB-T: OFDM (2k vagy 8k vivő), QPSK, 16-QAM vagy 64-QAM, konvolúciós kód és RS(204,188), 7,61 MHz-es sávszélesség.',
      },
      {
        id: 'sfn',
        prompt: 'b) Mi az egyfrekvenciás hálózat (angol rövidítése)?',
        hints: ['Single Frequency Network'],
        expected: { kind: 'term', accept: ['SFN', 'Single Frequency Network', 'egyfrekvenciás hálózat'] },
        mistakes: [{ when: { kind: 'term', accept: ['MFN'] }, msg: 'Az MFN a többfrekvenciás hálózat (minden adó más frekvencián). Itt az egyfrekvenciásról van szó.' }],
        explain: '**SFN** (Single Frequency Network): több adó szinkronban, ugyanazon a frekvencián sugározza ugyanazt a műsort.',
      },
      {
        id: 'miert_ofdm',
        prompt: 'c) Miért lehet OFDM-mel egyfrekvenciás hálózatot építeni?',
        hints: ['A szomszéd adó jele a vevőben késleltetett visszhang. Mi van minden OFDM-szimbólum előtt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A hosszú szimbólum elé tett védőintervallum elnyeli a visszhangokat.', correct: true },
            { text: 'Mert az OFDM vivői más frekvencián vannak adónként.', why: 'Az SFN lényege, hogy minden adó **ugyanazon** a frekvencián sugároz.' },
            { text: 'Mert az OFDM-et a visszhang nem éri el a kódolás miatt.', why: 'A visszhang ugyanúgy megérkezik; a védőintervallum miatt nem okoz ISI-t, sőt a teljesítménye hasznosul.' },
            { text: 'Mert az adók felváltva, időosztással sugároznak.', why: 'Az SFN adói egyszerre, szinkronban sugároznak.' },
          ],
        },
        explain: 'Az OFDM szimbólumai hosszúak, és védőintervallum előzi meg őket. Ha a többi adó jelének késése ezen belül van, a visszhang nem okoz szimbólumközti áthallást, sőt a teljesítménye hasznosul.',
      },
    ],
    summary: `- QAM: két jel egy sávban (két merőleges vivő)
- AM-VSB: majdnem fél sáv, burkolós vétel (a DC miatt SSB nem megy)
- analóg földi: AM-VSB + QAM + FM, 7/8 MHz; műholdas: FM, ~27 MHz; DVB-T: OFDM, 7,61 MHz
- SFN: a védőintervallumon belüli visszhang nem árt, sőt hasznos.`,
  },

  // ------------------------------------------------------------------ 9.11
  {
    id: 'tk09_11',
    exam: 'TK 9.11',
    topic: 'tk09',
    title: 'PDH és E1: négy állítás',
    statement: `Mely állítások igazak az (európai) PDH-ról?

- A) Pleziokron Digitális Hierarchia.
- B) E1 szinten 32 időrésben továbbít beszédet.
- C) E1 szinten egy időrés 3,9 µs (±1%).
- D) E1 szinten egy beszédcsatornához rendelt jelzések sebessége 2 kbit/s.`,
    source: 'Tankönyv 9. fejezet, 11. feladat · ALL-IN 142. oldal (aiD_9_14), beugró',
    start: `Idézd fel az E1 keretet: 2,048 Mbit/s, 125 µs-os keret (8 kHz-es mintavétel), 32 időrés, időrésenként 8 bit. A TS0 keretszinkron, a TS16 jelzés, a többi 30 beszéd.

Az állításokat egyenként ellenőrizd: B-hez számold meg a beszédidőréseket, C-hez oszd el a keretidőt, D-hez nézd meg, hány bit jelzés jut egy csatornára a 16 keretes multikeretben.`,
    steps: [
      {
        id: 'beszed',
        prompt: 'B) Hány időrés visz beszédet az E1 keretben?',
        hints: ['32 időrés, ebből TS0 szinkron, TS16 jelzés.'],
        expected: { kind: 'number', value: 30, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 32, unit: '' }, msg: 'A 32 az összes időrés. A TS0 (szinkron) és a TS16 (jelzés) nem visz beszédet.' }],
        explain: '$32-2=30$ beszédidőrés, tehát a B állítás **hamis**.',
      },
      {
        id: 'idores',
        prompt: 'C) Mekkora egy időrés hossza?',
        placeholder: 'µs',
        hints: ['A keret 125 µs, 32 időrésre osztva.'],
        expected: { kind: 'number', value: 3.906, unit: 'µs', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 4.167, unit: 'µs' }, msg: 'Csak a 30 beszédidőrésre osztottál. A keretet mind a 32 időrés kitölti.' },
          { when: { kind: 'number', value: 0.4883, unit: 'µs' }, msg: 'Ez egy bit ideje ($1/2{,}048\\ \\mathrm{Mbit/s}$). Egy időrés 8 bit.' },
        ],
        explain: `**Képlet:** $T_\\mathrm{TS}=T_\\mathrm{keret}/32$

**Behelyettesítés:** $125\\ \\mu\\mathrm{s}/32$

**Számolva:** $3{,}906\\ \\mu\\mathrm{s}$, a C állítás tehát **igaz**.`,
      },
      {
        id: 'multikeret',
        prompt: 'D) A TS16 egy 16 keretes multikeretben viszi a jelzéseket. Mennyi ideig tart egy multikeret?',
        placeholder: 'ms',
        hints: ['$16\\cdot125\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 2, unit: 'ms', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'ms' }, msg: 'Egy keret 125 µs, nem 250. $16\\cdot125\\ \\mu\\mathrm{s}$.' }],
        explain: '$16\\cdot125\\ \\mu\\mathrm{s}=2\\ \\mathrm{ms}$.',
      },
      {
        id: 'jelzes',
        prompt: 'D) Mekkora egy beszédcsatorna jelzéseinek sebessége, ha multikeretenként 4 bit jut rá?',
        placeholder: 'kbit/s',
        hints: ['$4\\ \\mathrm{bit}/2\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 2, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez az egész TS16 sebessége (8 bit / 125 µs). Ezen 30 csatorna osztozik.' },
          { when: { kind: 'number', value: 32, unit: 'kbit/s' }, msg: '4 bitet nem keretenként, hanem 16 keretenként (2 ms-onként) kap egy csatorna.' },
        ],
        explain: `**Képlet:** $v_\\mathrm{jelzés}=\\dfrac{4\\ \\mathrm{bit}}{16\\cdot125\\ \\mu\\mathrm{s}}$

**Behelyettesítés:** $4\\ \\mathrm{bit}/2\\ \\mathrm{ms}$

**Számolva:** $2\\ \\mathrm{kbit/s}$, a D állítás **igaz**.`,
      },
      {
        id: 'valasz',
        prompt: 'Mely állítások igazak? (betűk vesszővel, pl. A, B)',
        hints: ['A: a PDH a Plesiochronous Digital Hierarchy rövidítése.'],
        expected: { kind: 'set', items: [['A'], ['C'], ['D']] },
        mistakes: [
          { when: { kind: 'set', items: [['A'], ['D']] }, msg: 'A gyűjtemény is A, D-t ad, de a C számszerűen igaz: $125/32=3{,}906\\ \\mu\\mathrm{s}$, ez 3,9 µs-on belül van ±1 %-kal.' },
          { when: { kind: 'set', items: [['A'], ['B'], ['C'], ['D']] }, msg: 'A B hamis: a 32 időrésből csak 30 visz beszédet.' },
        ],
        explain: '**A, C, D igaz, B hamis.** (A gyűjtemény A, D-t ad; a C számszerűen igaz, a kérdező szándéka bizonytalan.)',
      },
    ],
    summary: `| állítás | ellenőrzés | |
|---|---|---|
| A | Plesiochronous Digital Hierarchy | igaz |
| B | 32-ből 30 beszéd | hamis |
| C | $125/32=3{,}906\\ \\mu\\mathrm{s}$ | igaz |
| D | $4\\ \\mathrm{bit}/2\\ \\mathrm{ms}=2\\ \\mathrm{kbit/s}$ | igaz |

**Csapda:** a TS0 és a TS16 nem beszéd; a jelzés 16 keretes multikeretben jár.`,
  },

  // ------------------------------------------------------------------ 9.12
  {
    id: 'tk09_12',
    exam: 'TK 9.12',
    topic: 'tk09',
    title: 'DVB-T.HU multiplex nettó bitsebessége',
    statement: `DVB-T példa (földfelszíni digitális TV). Mekkora a DVB-T.HU multiplexenkénti nettó bitsebessége (MPEG4 bitfolyamokra is használható)? Adatok: OFDM 6817 vivővel, ebből 6048 hordoz felhasználói adatot. A szimbólum $T_0$ időablaka 896 µs. Védőintervallum $GI=+1/4$. 64-QAM. RS(204,188). A konvolúciós kód (FEC) aránya 3/4. Hány 1,5 Mbit/s-os csatorna fér el egy multiplexben?`,
    source: 'Tankönyv 9. fejezet, 12. feladat · 2021. április 26-i gyakorlat (P.9.2), 5-ösöm 25–26. oldal',
    start: `Sorrend:

1. Ellenőrzésképpen a sávszélesség: a vivőköz $1/T_0$, a sáv kb. $(N+1)/T_0$.
2. Egy OFDM-szimbólum a védőintervallummal $(1+GI)T_0$ ideig tart; ennyi idő alatt csak a **hasznos** vivők szimbólumai mennek át.
3. Bruttó bitsebesség: szorozd $\\log_2M$-mel; nettó: még a két kód arányával ($3/4$ és $188/204$).
4. Csatornák: osztás, egészre **lefelé**.`,
    steps: [
      {
        id: 'b',
        prompt: 'Mekkora az OFDM-jel sávszélessége, $B\\approx(N+1)/T_0$?',
        placeholder: 'MHz',
        hints: ['$N=6817$, $T_0=896\\ \\mu\\mathrm{s}$', '$6818/896\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 7.61, unit: 'MHz', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 6.75, unit: 'MHz' }, msg: 'Ez $6048/T_0$: a sávot az **összes** vivő (6817) foglalja el, a pilotok is.' }],
        explain: `**Képlet:** $B\\approx\\dfrac{N+1}{T_0}$

**Behelyettesítés:** $N\\mapsto6817$, $T_0\\mapsto896\\cdot10^{-6}\\ \\mathrm{s}$

**Számolva:** $B\\approx7{,}61\\ \\mathrm{MHz}$, belefér a 8 MHz-es csatornába.`,
      },
      {
        id: 'tsz',
        prompt: 'Mennyi ideig tart egy OFDM-szimbólum a védőintervallummal együtt?',
        placeholder: 'µs',
        hints: ['$(1+GI)T_0$', '$1{,}25\\cdot896\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 1120, unit: 'µs', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 672, unit: 'µs' }, msg: 'Levontad a védőintervallumot. A $GI=+1/4$ hozzáadódik: $(1+1/4)T_0$.' },
          { when: { kind: 'number', value: 896, unit: 'µs' }, msg: 'Ez csak a hasznos szimbólumidő; a védőintervallum is idő, $(1+GI)T_0$.' },
        ],
        explain: `**Képlet:** $T_s=(1+GI)T_0$

**Behelyettesítés:** $(1+1/4)\\cdot896\\ \\mu\\mathrm{s}$

**Számolva:** $T_s=1120\\ \\mu\\mathrm{s}$`,
      },
      {
        id: 'rs_kepl',
        prompt: 'Írd fel a hasznos szimbólumsebességet a hasznos vivők számával ($N_h$, írd `N_h`), `GI`-vel és `T_0`-lal!',
        hints: ['Egy OFDM-szimbólum ideje alatt $N_h$ QAM-szimbólum megy át.'],
        expected: { kind: 'formula', expr: 'N_h/((1+GI)*T_0)', vars: { N_h: [1000, 8000], GI: [0.03, 0.25], T_0: [0.0002, 0.001] } },
        mistakes: [{ when: { kind: 'formula', expr: 'N_h/T_0', vars: { N_h: [1000, 8000], GI: [0.03, 0.25], T_0: [0.0002, 0.001] } }, msg: 'Kimaradt a védőintervallum: egy szimbólum $(1+GI)T_0$ ideig tart.' }],
        explain: '$R_s=\\dfrac{N_h}{(1+GI)T_0}$',
      },
      {
        id: 'rs',
        prompt: 'Mekkora a hasznos szimbólumsebesség, $R_s$?',
        placeholder: 'MBd',
        hints: ['$6048/1120\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 5.4, unit: 'MBd', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 6.75, unit: 'MBd' }, msg: 'Kimaradt a védőintervallum: $1120\\ \\mu\\mathrm{s}$-mal kell osztani, nem 896-tal.' },
          { when: { kind: 'number', value: 6.087, unit: 'MBd' }, msg: 'Az összes vivővel (6817) számoltál; adatot csak a 6048 hasznos vivő visz.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{N_h}{(1+GI)T_0}$

**Behelyettesítés:** $N_h\\mapsto6048$, $(1+GI)T_0\\mapsto1120\\cdot10^{-6}\\ \\mathrm{s}$

**Számolva:** $R_s=5{,}4\\ \\mathrm{MBd}$`,
      },
      {
        id: 'brutto',
        prompt: 'Mekkora a bruttó bitsebesség (64-QAM)?',
        placeholder: 'Mbit/s',
        hints: ['$\\log_264=6$', '$5{,}4\\cdot6$'],
        expected: { kind: 'number', value: 32.4, unit: 'Mbit/s', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 345.6, unit: 'Mbit/s' }, msg: 'Egy 64-QAM szimbólum $\\log_264=6$ bitet visz, nem 64-et.' }],
        explain: `**Képlet:** $v_\\mathrm{br}=R_s\\log_2M$

**Behelyettesítés:** $5{,}4\\ \\mathrm{MBd}\\cdot6$

**Számolva:** $32{,}4\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'netto',
        prompt: 'Mekkora a nettó bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['Szorozd a két kód arányával: $3/4$ és $188/204$.', '$32{,}4\\cdot0{,}75\\cdot0{,}922$'],
        expected: { kind: 'number', value: 22.39, unit: 'Mbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 24.3, unit: 'Mbit/s' }, msg: 'Kimaradt az RS(204,188) kód: még $188/204$-del szorozni kell.' },
          { when: { kind: 'number', value: 29.86, unit: 'Mbit/s' }, msg: 'Kimaradt a 3/4-es konvolúciós kód (FEC).' },
        ],
        explain: `**Képlet:** $v_\\mathrm{n}=v_\\mathrm{br}\\cdot\\mathrm{FEC}\\cdot\\dfrac{188}{204}$

**Behelyettesítés:** $32{,}4\\ \\mathrm{Mbit/s}\\cdot\\dfrac34\\cdot\\dfrac{188}{204}$

**Számolva:** $v_\\mathrm{n}\\approx22{,}4\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'csat',
        prompt: 'Hány teljes 1,5 Mbit/s-os csatorna fér el egy multiplexben?',
        hints: ['$22{,}4/1{,}5$, egészre lefelé.'],
        expected: { kind: 'number', value: 14, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 15, unit: '' }, msg: 'Felfelé kerekítettél: 15 csatornához 22,5 Mbit/s kellene, csak 22,4 van. (A gyakorlat diája „14 vagy 15”-öt ír.)' },
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'Az RS-kód nélküli 24,3 Mbit/s-ból számoltál; a nettóban az RS is benne van.' },
        ],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{v_\\mathrm{n}}{1{,}5\\ \\mathrm{Mbit/s}}\\right\\rfloor$

**Számolva:** $\\lfloor14{,}9\\rfloor=14$ csatorna.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $B$ | 7,61 MHz |
| $(1+GI)T_0$ | 1120 µs |
| $R_s$ | 5,4 MBd |
| bruttó | 32,4 Mbit/s |
| nettó | 22,4 Mbit/s |
| csatorna | 14 (14,9) |

**Csapda:** csak a 6048 hasznos vivő visz adatot, a védőintervallum hozzáadódik, és mindkét kód arányával szorozni kell.`,
  },

  // ------------------------------------------------------------------ 9.13
  {
    id: 'tk09_13',
    exam: 'TK 9.13',
    topic: 'tk09',
    title: 'A sztereó multiplex jel demodulálása',
    statement: `Tervezzünk – blokkvázlat szinten – demodulátort a sztereó multiplex jel JOBB és BAL összetevőinek visszaállítására! Gondoljuk át, milyen nehézségek léphetnek fel az eljárás végrehajtása során! Gondoljuk át azt is, mi indokolja, hogy a 38 kHz frekvenciájú vivő helyett pontosan félekkora frekvenciájú (19 kHz-es) pilotjelet alkalmaznak! Vizsgáljuk meg a mintavételezős megoldás lehetőségét is!`,
    source: 'Tankönyv 9. fejezet, 13. feladat · TMIT gyakorlatanyag P.8.3, 2021. április 19-i gyakorlat',
    start: `A jelben $J+B$ alapsávban, $J-B$ vivő nélküli AM-DSB-vel a 38 kHz körül utazik (TMIT-jelölés: $J$ jobb, $B$ bal).

- Blokkvázlat: összeg ág (aluláteresztő), különbség ág (szorzás a visszaállított 38 kHz-cel, majd aluláteresztő), vivő-visszaállítás (19 kHz-es sávszűrő, kétszerezés), végül összeadás/kivonás.
- Nehézség: ha a különbségi ág erősítése vagy a vivő fázisa hibás, áthallás lesz.
- 19 kHz: hol van üres hely a spektrumban?
- Mintavételezés: mi a $\\cos 2\\pi Ft$ értéke, ha $1/F$ időközönként mintázunk?`,
    steps: [
      {
        id: 'kulonbseg',
        prompt: 'Hogyan állítja elő a demodulátor a $J-B$ különbségi jelet?',
        hints: ['A $J-B$ elnyomott vivős AM-DSB a 38 kHz körül.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Szorzás a pilotból kétszerezett 38 kHz-cel, majd 15 kHz-es aluláteresztő', correct: true },
            { text: 'Burkolódetektor a 23…53 kHz-es sávszűrő után', why: 'Elnyomott vivős DSB-t nem lehet burkolóval demodulálni; szinkron (szorzó) demodulátor kell.' },
            { text: 'Szorzás a 19 kHz-es pilottal, majd aluláteresztő', why: 'A 19 kHz-cel szorozva az $S$ 19 kHz körül maradna. A pilotot előbb kétszerezni kell 38 kHz-re.' },
            { text: '15 kHz-es aluláteresztő a multiplex jelen', why: 'Ez az **összeg** ($J+B$) ágat adja, nem a különbséget.' },
          ],
        },
        explain: 'A különbségi ág: szorzás a 19 kHz-es pilotból (sávszűrő + kétszerező) visszaállított 38 kHz-cel, majd 15 kHz-es aluláteresztő. Az összeg ág csak aluláteresztő. A kettő összege $2J$, különbsége $2B$.',
      },
      {
        id: 'osszeg',
        prompt: 'Mit kapunk, ha az összeg ($J+B$) és a különbség ($J-B$) ág kimenetét **összeadjuk**?',
        hints: ['$(J+B)+(J-B)$'],
        expected: { kind: 'formula', expr: '2*J', vars: { J: [-1, 1], B: [-1, 1] } },
        mistakes: [{ when: { kind: 'formula', expr: '2*B', vars: { J: [-1, 1], B: [-1, 1] } }, msg: 'Ez a **különbség**: $(J+B)-(J-B)=2B$. Az összegben $B$ kiesik.' }],
        explain: '$(J+B)+(J-B)=2J$, illetve $(J+B)-(J-B)=2B$: a két csatorna (kétszeres szinttel).',
      },
      {
        id: 'q',
        prompt: 'Nehézség: a helyi vivő $\\Delta=10°$ fázishibája $q=\\cos\\Delta$ szorzóként jelenik meg a különbségi ágban. Mekkora $q$?',
        hints: ['$\\cos10°$'],
        expected: { kind: 'number', value: 0.9848, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.1736, unit: '' }, msg: 'Ez $\\sin10°$. A szinkron demodulátor kimenete $\\cos\\Delta$-val arányos.' }],
        explain: `**Képlet:** $q=\\cos\\Delta$

**Behelyettesítés:** $\\Delta\\mapsto10°$

**Számolva:** $q\\approx0{,}985$`,
      },
      {
        id: 'szetvalasztas',
        prompt: 'Mekkora ekkor a csatornaszétválasztás, $20\\lg\\dfrac{1+q}{1-q}$?',
        placeholder: 'dB',
        hints: ['$\\dfrac{1+0{,}985}{1-0{,}985}\\approx131$'],
        expected: { kind: 'number', value: 42.3, unit: 'dB', tol: 0.02 },
        mistakes: [{ when: { kind: 'number', value: 21.16, unit: 'dB' }, msg: 'Ez $10\\lg$. Amplitúdóarány: $20\\lg$.' }],
        explain: `**Képlet:** $a=20\\lg\\dfrac{1+q}{1-q}$

**Behelyettesítés:** $q\\mapsto0{,}985$

**Számolva:** $a\\approx42\\ \\mathrm{dB}$ (hibátlan esetben végtelen). Az $S$ ág erősítéshibája, a szűrők késleltetése és a lineáris torzítás ugyanígy áthallást okoz.`,
      },
      {
        id: 'res',
        prompt: 'Miért 19 kHz-es pilotot visznek a 38 kHz-es vivő helyett? Mekkora üres rés van a pilot mindkét oldalán?',
        placeholder: 'kHz',
        hints: ['Az $M$ 15 kHz-ig, az $S$ 23 kHz-től tart.', '$19-15$ és $23-19$'],
        expected: { kind: 'number', value: 4, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 8, unit: 'kHz' }, msg: 'Ez az egész rés (15…23 kHz). A pilot a közepén áll, mindkét oldalán 4 kHz.' }],
        explain: `$19-15=23-19=4\\ \\mathrm{kHz}$. A 19 kHz egy **üres rés** közepén áll, egyszerű szűrővel kiválasztható, és $2\\cdot19=38$ kHz. A 38 kHz körül mindkét oldalon műsor van: ott csak nagyon keskeny szűrő választaná le, annak kis elhangolása is nagy fázishibát okozna.`,
      },
      {
        id: 'mintavetel',
        prompt: 'Mintavételezős megoldás: $y=(J+B)+(J-B)\\cos2\\pi Ft$, $F=38$ kHz, $T=1/F$. Mit kapunk a $t_0=0$ fázisú mintákban, $y(kT)$?',
        hints: ['$\\cos(2\\pi FkT)=\\cos(2\\pi k)$'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$2J$ (a $T/2$-vel eltolt mintákban $2B$)', correct: true },
            { text: '$2B$ (a $T/2$-vel eltolt mintákban $2J$)', why: '$t_0=0$-nál $\\cos=+1$, így $y=(J+B)+(J-B)=2J$. A $2B$ a $T/2$-es fázisnál jön ($\\cos=-1$).' },
            { text: '$J+B$, mert a koszinusz átlaga nulla', why: 'Nem átlagolunk: minden mintában a koszinusz pontosan $+1$ (vagy $T/2$-nél $-1$).' },
            { text: '$0$, mert a 38 kHz-es vivő el van nyomva', why: 'A vivő el van nyomva, de az $S$ oldalsávjai megvannak; a mintavétel épp ezeket „demodulálja”.' },
          ],
        },
        explain: '$t_0=0$: $\\cos(2\\pi k)=1$, $y=2J$. $t_0=T/2$: $\\cos=-1$, $y=2B$. Az időzítés hibája itt is áthallást okoz.',
      },
    ],
    summary: `- Blokkvázlat: összeg ág (15 kHz-es aluláteresztő), különbség ág (×38 kHz, aluláteresztő), vivő: 19 kHz-es sávszűrő + kétszerező; összeg → $2J$, különbség → $2B$.
- Nehézség: fázis- vagy erősítéshiba → áthallás ($\\Delta=10°$: kb. 42 dB szétválasztás).
- 19 kHz: 4–4 kHz-es üres rés közepén, $2\\cdot19=38$.
- Mintavétel 38 kHz-cel: $t_0=0$ → $2J$, $t_0=T/2$ → $2B$.`,
  },

  // ------------------------------------------------------------------ 9.14
  {
    id: 'tk09_14',
    exam: 'TK 9.14',
    topic: 'tk09',
    title: 'Zenei A hang a bal mikrofonban: időfüggvény és spektrum',
    statement: `Rajzoljuk fel, hogyan néz ki a Sláger Rádió éterben megjelenő jele (időfüggvény, spektrum), amikor Voga János egy zenei „A” hangot fütyül a baloldali mikrofonba! Mit hall ebből egy „monó” hallgató?

(A rajz helyett a vonalakat és a jel jellemzőit kérdezzük. Az adó vivője 100,8 MHz, a löket legfeljebb 75 kHz.)`,
    source: 'Tankönyv 9. fejezet, 14. feladat · TMIT gyakorlatanyag P.8.4, 2021. április 19-i gyakorlat',
    start: `Két szintet kell megkülönböztetni:

1. A **modulátor bemenete** (sztereó multiplex): az A hang 440 Hz, csak a bal csatornában, így $M=S=L$. Ebből $M$ egy vonal, $S$ két oldalvonal a 38 kHz körül (fele amplitúdóval), és ott a pilot.
2. Az **éterben** ezzel a multiplex jellel frekvenciamodulált vivő van: állandó amplitúdó, változó „sűrűség”.

A mono hallgató csak $M$-et kapja.`,
    steps: [
      {
        id: 'vonalak',
        prompt: 'Sorold fel a multiplex jel (modulátor bemenete) vonalait kHz-ben (csak a számokat)!',
        placeholder: 'pl. 1, 2, 3',
        hints: ['A zenei A hang 440 Hz.', '$0{,}44$; pilot; $38\\pm0{,}44$'],
        expected: { kind: 'set', items: [['0,44', '440'], ['19'], ['37,56'], ['38,44']] },
        mistakes: [{ when: { kind: 'set', items: [['0,44'], ['38'], ['37,56'], ['38,44']] }, msg: 'A 38 kHz-es segédvivő el van nyomva; helyette a 19 kHz-es pilot van jelen.' }],
        explain: 'Vonalak: 0,44 kHz ($M$), 19 kHz (pilot), 37,56 és 38,44 kHz ($S$ két oldalvonala).',
      },
      {
        id: 'amp',
        prompt: 'Az $M$ vonal amplitúdója $a$. Hányszorosa ennek egy-egy $S$-oldalvonal amplitúdója?',
        hints: ['$a\\cos\\omega_at\\cdot\\cos\\omega_Ft=\\tfrac a2[\\cos(\\omega_F-\\omega_a)t+\\cos(\\omega_F+\\omega_a)t]$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'A szorzás (DSB) két oldalvonalra osztja az amplitúdót: mindkettő $a/2$.' }],
        explain: 'A DSB/SC moduláció két oldalvonalat ad, mindkettő $a/2$ amplitúdójú (a szorzat trigonometrikus azonossága miatt).',
      },
      {
        id: 'ido',
        prompt: 'Milyen az éterben megjelenő jel időfüggvénye?',
        hints: ['Az éterbe frekvenciamodulált vivő kerül.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Állandó amplitúdójú, csak a hullámok sűrűsége változik.', correct: true },
            { text: 'A burkolója a 440 Hz-es hang ütemében változik.', why: 'Ez AM lenne. FM-nél az amplitúdó állandó, a pillanatnyi frekvencia változik.' },
            { text: 'Két egymás melletti szinusz, 37,56 és 38,44 kHz-en.', why: 'Ez a multiplex jel egy része a modulátor előtt, nem az éterbeli jel.' },
            { text: 'Négyszögjel, mert a sztereó adás digitális.', why: 'Az FM-sztereó analóg műsorszórás; az éterben frekvenciamodulált szinuszos vivő van.' },
          ],
        },
        explain: 'Az éterben FM-jel van: a csúcsok egy magasságban vannak, csak a sűrűségük változik a multiplex jel ütemében.',
      },
      {
        id: 'spektrum',
        prompt: 'Milyen az éterbeli jel spektruma?',
        hints: ['Az FM-jel spektruma elvileg végtelen; hol van a teljesítmény zöme?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sok vonal a 100,8 MHz-es vivő körül, zöme kb. 300 kHz-en belül.', correct: true },
            { text: 'Négy vonal: 100,8 MHz és 100,8 MHz ± 19, ± 38 kHz.', why: 'Az FM nemlineáris: nem csak a moduláló vonalak tolódnak el, sok oldalvonal keletkezik.' },
            { text: 'Egyetlen vonal 100,8 MHz-en, mert FM-nél az amplitúdó állandó.', why: 'Az állandó amplitúdó nem jelent egyetlen vonalat: a frekvencia változása sok oldalvonalat ad.' },
          ],
        },
        explain: 'Az FM-jel spektruma elvileg végtelen; sok vonal a 100,8 MHz-es vivő körül, a teljesítmény zöme kb. 300 kHz-en belül van.',
      },
      {
        id: 'mono',
        prompt: 'Milyen frekvenciájú hangot hall a mono hallgató?',
        placeholder: 'Hz',
        hints: ['A mono vevő csak $M=L+R$-et kapja; most $M=L$.'],
        expected: { kind: 'number', value: 440, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 19, unit: 'kHz' }, msg: 'A pilot 19 kHz-es, a 15 kHz-es aluláteresztő levágja (és amúgy sem hallható jól).' },
          { when: { kind: 'number', value: 220, unit: 'Hz' }, msg: 'A felezés az $S$-oldalvonalak amplitúdójára vonatkozik, nem a frekvenciára.' },
        ],
        explain: '$M=L=a\\cos(2\\pi\\cdot440\\,t)$: a mono hallgató a **440 Hz-es** füttyöt hallja.',
      },
    ],
    summary: `- Multiplex: 0,44 kHz ($a$), 19 kHz (pilot), 37,56 és 38,44 kHz ($a/2$)
- Éter: FM-jel, állandó amplitúdó; spektrum: sok vonal 100,8 MHz körül, ~300 kHz-en belül
- Mono: 440 Hz

**Csapda:** az éterbeli jel nem AM; a 38 kHz-es vivő nincs a jelben.`,
  },

  // ------------------------------------------------------------------ 9.15
  {
    id: 'tk09_15',
    exam: 'TK 9.15',
    topic: 'tk09',
    title: 'Rádióadók a CCIR sávban',
    statement: `Hány rádióadó élhet egymás mellett a CCIR (87,5–108 MHz) sávjában Budapesten?`,
    source: 'Tankönyv 9. fejezet, 15. feladat · TMIT gyakorlatanyag P.8.5, 2021. április 19-i gyakorlat',
    start: `Becsüld meg egy FM-adó sávját a **Carson-szabállyal**: a löket 75 kHz, a sztereó multiplex jel legnagyobb frekvenciája 53 kHz. Az előírás ezt kerekíti felfelé (300 kHz/adó). A 20,5 MHz-es sávot ezzel oszd el, egészre **lefelé**.`,
    steps: [
      {
        id: 'carson_kepl',
        prompt: 'Írd fel a Carson-szabályt a löket ($f_D$, írd `f_D`) és a moduláló jel legnagyobb frekvenciája ($f_{\\max}$, írd `f_max`) segítségével!',
        hints: ['$B\\approx2(\\ldots+\\ldots)$'],
        expected: { kind: 'formula', expr: '2*(f_D+f_max)', vars: { f_D: [10, 100], f_max: [5, 60] } },
        mistakes: [{ when: { kind: 'formula', expr: 'f_D+f_max', vars: { f_D: [10, 100], f_max: [5, 60] } }, msg: 'Kimaradt a 2-es szorzó: a sáv a vivő mindkét oldalára kiterjed.' }],
        explain: '$B_v\\approx2(f_D+f_{\\max})$ (Carson-szabály).',
      },
      {
        id: 'bv',
        prompt: 'Mekkora egy sztereó FM-adó Carson szerinti sávja?',
        placeholder: 'kHz',
        hints: ['$f_D=75$ kHz, $f_{\\max}=53$ kHz (a multiplex jel teteje).', '$2(75+53)$'],
        expected: { kind: 'number', value: 256, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 180, unit: 'kHz' }, msg: 'A mono hangsávval (15 kHz) számoltál. A sztereó multiplex jel 53 kHz-ig ér.' },
          { when: { kind: 'number', value: 128, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_{\\max})$

**Behelyettesítés:** $f_D\\mapsto75\\ \\mathrm{kHz}$, $f_{\\max}\\mapsto53\\ \\mathrm{kHz}$

**Számolva:** $B_v\\approx256\\ \\mathrm{kHz}$ → az előírás 300 kHz-et oszt ki adónként. (A felvételen 60 kHz-cel 270 kHz.)`,
      },
      {
        id: 'n',
        prompt: 'Hány adó fér el a CCIR-sávban 300 kHz-es kiosztással?',
        hints: ['A sáv $108-87{,}5=20{,}5$ MHz.', '$20{,}5/0{,}3$, lefelé kerekítve.'],
        expected: { kind: 'number', value: 68, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 80, unit: '' }, msg: 'A Carson szerinti 256 kHz-cel osztottál. A kiosztás az előírt 300 kHz.' },
          { when: { kind: 'number', value: 69, unit: '' }, msg: 'Felfelé kerekítettél: $20{,}5/0{,}3=68{,}3$, a 69. adó már nem fér el.' },
        ],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{B_s}{B_a}\\right\\rfloor$

**Behelyettesítés:** $B_s\\mapsto20{,}5\\ \\mathrm{MHz}$, $B_a\\mapsto0{,}3\\ \\mathrm{MHz}$

**Számolva:** $N=\\lfloor68{,}3\\rfloor=68$ (elvileg).`,
      },
      {
        id: 'valosag',
        prompt: 'Miért szól a valóságban egy városban jóval kevesebb adó?',
        hints: ['Mi történne két szomszédos adóval egy telephelyen?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Szomszédos csatornákat nem tesznek egy helyre, mert zavarnák egymást.', correct: true },
            { text: 'Mert a Carson-szabály alábecsüli a sávot, valójában 1 MHz kell.', why: 'A pontosabb becslés is kb. 312 kHz-et ad, a 300 kHz-es kiosztás reális. Az ok a szomszédcsatornás zavarás.' },
            { text: 'Mert a tükörfrekvencia miatt minden második csatorna foglalt.', why: 'A 10,7 MHz-es KF tükrei a sáv fölé esnek, ez nem korlátozza a csatornákat.' },
          ],
        },
        explain: 'A 68 elvi szám. A gyakorlatban szomszédos adókat nem tesznek egy telephelyre egymás mellé, ezért egy városban jóval kevesebb szól. (Pontosabb becslés a pilot leválasztásával: $2\\cdot38(1+\\sqrt{1{,}776}+1{,}776)\\approx312$ kHz, ez is a 300 kHz-et támasztja alá.)',
      },
    ],
    summary: `- Carson: $B_v\\approx2(75+53)=256$ kHz → kiosztás 300 kHz
- $N=\\lfloor20{,}5/0{,}3\\rfloor=68$ (elvi)

**Csapda:** a sztereó multiplex 53 kHz-ig ér (nem 15); a csatornaszámot lefelé kerekítjük.`,
  },

  // ------------------------------------------------------------------ 9.16
  {
    id: 'tk09_16',
    exam: 'TK 9.16',
    topic: 'tk09',
    title: 'Hol van a Kossuth Rádió tükörfrekvenciája?',
    statement: `Hol van a Kossuth Rádió tükörfrekvenciája? A középhullámú adó vivője 540 kHz, a szuperheterodin vevő középfrekvenciája 455 kHz. Vizsgáljuk a felső és az alsó keverést is!`,
    source: 'Tankönyv 9. fejezet, 16. feladat · TMIT gyakorlatanyag P.8.2 (Infokom jegyzet, 76. oldal)',
    start: `Rajzolj frekvenciatengelyt 0 és 1600 kHz között. Felső keverésnél: adó → +KF → oszcillátor → +KF → tükör. Alsó keverésnél az oszcillátor az adó alatt van; vigyázz, a tükörre negatív szám jöhet ki, ekkor az abszolút értéke a valós frekvencia. A végén gondold végig, melyik szűrő tudja a tükröt kiszűrni.`,
    steps: [
      {
        id: 'f_osc',
        prompt: 'Felső keverés: hol van az oszcillátor?',
        placeholder: 'kHz',
        hints: ['$f_\\mathrm{LO}=F+f_\\mathrm{KF}=540+455$'],
        expected: { kind: 'number', value: 995, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 85, unit: 'kHz' }, msg: 'Ez az alsó keverésé ($540-455$).' }],
        explain: `**Képlet:** $f_\\mathrm{LO}=F+f_\\mathrm{KF}$

**Behelyettesítés:** $540\\ \\mathrm{kHz}+455\\ \\mathrm{kHz}$

**Számolva:** $f_\\mathrm{LO}=995\\ \\mathrm{kHz}$`,
      },
      {
        id: 'f_t',
        prompt: 'Felső keverés: hol van a tükör?',
        placeholder: 'kHz',
        hints: ['$f_t=F+2f_\\mathrm{KF}$'],
        expected: { kind: 'number', value: 1450, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1535, unit: 'kHz' }, msg: 'Az oszcillátorhoz az adót adtad ($995+540$). A tükör az oszcillátortól KF-nyire van: $995+455$.' },
          { when: { kind: 'number', value: 995, unit: 'kHz' }, msg: 'Ez az oszcillátor; a tükör tőle még 455 kHz-cel feljebb van.' },
        ],
        explain: `**Képlet:** $f_t=F+2f_\\mathrm{KF}$

**Behelyettesítés:** $540+2\\cdot455$ kHz

**Számolva:** $f_t=1450\\ \\mathrm{kHz}$ – bőven a középhullámú sávban van.`,
      },
      {
        id: 'a_osc',
        prompt: 'Alsó keverés: hol van az oszcillátor?',
        placeholder: 'kHz',
        hints: ['$f_\\mathrm{LO}=F-f_\\mathrm{KF}$'],
        expected: { kind: 'number', value: 85, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 995, unit: 'kHz' }, msg: 'Ez a felső keverésé.' }],
        explain: '**Számolva:** $f_\\mathrm{LO}=540-455=85\\ \\mathrm{kHz}$.',
      },
      {
        id: 'a_t',
        prompt: 'Alsó keverés: hol van a tükör?',
        placeholder: 'kHz',
        hints: ['$f_t=|F-2f_\\mathrm{KF}|$', '$|540-910|$'],
        expected: { kind: 'number', value: 370, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: -370, unit: 'kHz' }, msg: 'Negatív frekvencia nincs: a valós jel ugyanaz, vedd az abszolút értékét.' },
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Van tükör: a negatív eredmény abszolút értéke (370 kHz) a tükör. Ellenőrzés: $370+85=455$.' },
        ],
        explain: `**Képlet:** $f_t=|F-2f_\\mathrm{KF}|$

**Behelyettesítés:** $|540-2\\cdot455|$ kHz

**Számolva:** $f_t=370\\ \\mathrm{kHz}$. Ellenőrzés: $370+85=455$ ✓ (összegfrekvencia).`,
      },
      {
        id: 'szuro',
        prompt: 'Melyik szűrő tudja a tükröt elnyomni?',
        hints: ['A keverés után a tükör már a KF-en van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A keverő előtti, az oszcillátorral együtt hangolt RF-szűrő', correct: true },
            { text: 'A keverő utáni, meredek KF-szűrő', why: 'A keverés után a tükör pontosan a KF-re kerül, onnan már nem választható le a hasznos jeltől.' },
            { text: 'A demodulátor utáni hangfrekvenciás szűrő', why: 'Ekkor a tükör adó hangja már a hasznos hanggal keveredett.' },
          ],
        },
        explain: 'A tükröt csak a keverő **előtti** RF-szűrő tudja kivenni; ez laza és az oszcillátorral együtt hangolódik. A KF-szűrő meredek és rögzített (a szomszéd adók 9 kHz-re vannak). A gyakorlatban felső keverést használnak, mert így kisebb az oszcillátor relatív hangolási tartománya.',
      },
    ],
    summary: `| keverés | $f_\\mathrm{LO}$ | $f_t$ |
|---|---|---|
| felső | 995 kHz | 1450 kHz |
| alsó | 85 kHz | 370 kHz |

**Csapda:** alsó keverésnél a negatív eredmény abszolút értéke a tükör; a tükröt csak az RF-szűrő szűrheti ki.`,
  },

  // ------------------------------------------------------------------ 9.17
  {
    id: 'tk09_17',
    exam: 'TK 9.17',
    topic: 'tk09',
    title: 'Játék a sakktáblával a TV képén',
    statement: `Tévénk képernyőjén épp egy üres (FeFe) sakktábla látszódik.

- a) Hogyan néz ki a továbbítandó jel időfüggvénye közvetlenül az AM-VSB moduláció előtt?
- b) Hogyan változik ez a jel, ha a sötét négyzetek nem feketék, hanem 50%-os szürkék?
- c) És hogyan változik, ha a világos négyzetek fehér helyett sárga (RGB = [1 1 0]) színűek? Mit lát ebből egy FeFe néző?

(Fekete szint 0,3, fehér 1, szinkron 0; 625 sor, 25 kép/s; $\\gamma\\approx2{,}2$.)`,
    source: 'Tankönyv 9. fejezet, 17. feladat · TMIT gyakorlatanyag P.8.6 (Infokom jegyzet, 79–80. oldal)',
    start: `- a) A rajz helyett: számold ki egy sor idejét, ebből 52 µs a látható kép, 12 µs a szünet a sorszinkronnal. Egy sorban a sakktábla 8 négyzete váltakozik 0,3 (fekete) és 1 (fehér) között.
- b) A 0,65 a csapda: a világosságból előbb **gyököt kell vonni** (gammaelőtorzítás), csak utána skálázni a 0,3…1 tartományba.
- c) Az előtorzítás az RGB jeleken történik; a 0 és az 1 nem változik, ezért a világosságjel egyszerű súlyozott összeg.`,
    steps: [
      {
        id: 'ts',
        prompt: 'a) Mennyi ideig tart egy sor?',
        placeholder: 'µs',
        hints: ['$T_s=\\dfrac{1}{f_kN_s}$', '$1/(25\\cdot625)$'],
        expected: { kind: 'number', value: 64, unit: 'µs', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 32, unit: 'µs' }, msg: 'A félképfrekvenciával (50 Hz) számoltál. A 625 sor egy teljes képre (25 Hz) vonatkozik.' }],
        explain: `**Képlet:** $T_s=\\dfrac{1}{f_kN_s}$

**Behelyettesítés:** $f_k\\mapsto25\\ \\mathrm{Hz}$, $N_s\\mapsto625$

**Számolva:** $T_s=64\\ \\mu\\mathrm{s}$; ebből 52 µs a kép, 12 µs a szünet (1,5 utóváll, 4,7 szinkron, 5,8 előváll).`,
      },
      {
        id: 'negyzet',
        prompt: 'a) Mennyi ideig tart egy négyzet egy sorban, ha a tábla kitölti a képet?',
        placeholder: 'µs',
        hints: ['A látható rész 52 µs, ebben 8 négyzet.'],
        expected: { kind: 'number', value: 6.5, unit: 'µs', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 8, unit: 'µs' }, msg: 'A teljes 64 µs-ot osztottad. A szünet (12 µs) nem látszik; csak az 52 µs-os aktív rész oszlik 8 részre.' }],
        explain: `**Képlet:** $T_\\mathrm{négyzet}=52\\ \\mu\\mathrm{s}/8$

**Számolva:** $6{,}5\\ \\mu\\mathrm{s}$. A jel négyzetenként 0,3 és 1 között váltakozik; félképenként kb. 36 egyforma sor után a világos és a sötét helyet cserél.`,
      },
      {
        id: 'szurke',
        prompt: 'b) Mekkora a jel szintje az 50%-os szürke négyzeteknél?',
        hints: ['Gammaelőtorzítás: $s=0{,}3+0{,}7\\,Y^{1/\\gamma}$.', '$0{,}3+0{,}7\\cdot0{,}5^{1/2{,}2}$'],
        expected: { kind: 'number', value: 0.811, unit: '', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 0.65, unit: '' }, msg: 'Kimaradt a gammaelőtorzítás: a képcső fénye a vezérlés $\\gamma$-adik hatványa, ezért az adó előbb $Y^{1/\\gamma}$-t képez.' },
          { when: { kind: 'number', value: 0.4523, unit: '' }, msg: 'Fordítva torzítottál ($Y^{\\gamma}$). Az adó **gyököt** von: $Y^{1/\\gamma}$.' },
        ],
        explain: `**Képlet:** $s=0{,}3+0{,}7\\,Y^{1/\\gamma}$

**Behelyettesítés:** $Y\\mapsto0{,}5$, $\\gamma\\mapsto2{,}2$

**Számolva:** $s=0{,}3+0{,}7\\cdot0{,}730=0{,}811$`,
      },
      {
        id: 'y_sarga',
        prompt: 'c) Mekkora a sárga ($R=G=1$, $B=0$) világosságjele, $Y=0{,}3R+0{,}59G+0{,}11B$?',
        hints: ['$0{,}3+0{,}59$'],
        expected: { kind: 'number', value: 0.89, unit: '', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 0.66667, unit: '' }, msg: 'Egyszerű átlagot vettél ($2/3$). A világosságjel súlyozott összeg: $0{,}3R+0{,}59G+0{,}11B$.' }],
        explain: `**Képlet:** $Y=0{,}3R+0{,}59G+0{,}11B$

**Behelyettesítés:** $R\\mapsto1$, $G\\mapsto1$, $B\\mapsto0$

**Számolva:** $Y=0{,}89$. Az előtorzítás az RGB-n történik, a 0 és az 1 nem változik, ezért itt nem kell gyököt vonni.`,
      },
      {
        id: 's_sarga',
        prompt: 'c) Mekkora a moduláció előtti jel szintje a sárga négyzeteknél?',
        hints: ['$s=0{,}3+0{,}7\\,Y$'],
        expected: { kind: 'number', value: 0.923, unit: '', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 0.89, unit: '' }, msg: 'Ez a világosságjel; még a 0,3…1 tartományba kell skálázni: $0{,}3+0{,}7\\cdot0{,}89$.' }],
        explain: `**Képlet:** $s=0{,}3+0{,}7\\,Y$

**Behelyettesítés:** $Y\\mapsto0{,}89$

**Számolva:** $s=0{,}923$; erre ül rá a színsegédvivő.`,
      },
      {
        id: 'fefe',
        prompt: 'c) Mit lát a FeFe néző a sárga négyzetek helyén?',
        hints: ['A FeFe vevő csak a világosságjelet jeleníti meg.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Világosszürke négyzeteket, esetleg finom pöttyözéssel.', correct: true },
            { text: 'Fehér négyzeteket, pontosan úgy, mint az a) esetben.', why: 'A sárga világossága 0,89 < 1, ezért a FeFe néző kicsit sötétebbet, világosszürkét lát.' },
            { text: 'Fekete négyzeteket, mert a kék összetevő nulla.', why: 'A világosság $0{,}3R+0{,}59G+0{,}11B=0{,}89$, ez közel fehér, nem fekete.' },
            { text: 'Sárga négyzeteket, mert a színsegédvivő bejut.', why: 'A FeFe vevő színt nem jelenít meg; a segédvivő legfeljebb finom pöttyözést okoz.' },
          ],
        },
        explain: 'A FeFe néző **világosszürke** négyzeteket lát (0,923-as szint), esetleg finom pöttyözéssel a színsegédvivőtől. A színt PAL-nál QAM, SECAM-nál két FM-segédvivő viszi. (Az AM-VSB előtt a jelet $1-s$ alakra fordítják: negatív moduláció.)',
      },
    ],
    summary: `- a) $T_s=64\\ \\mu\\mathrm{s}$, ebből 52 µs kép; négyzetenként 6,5 µs, 0,3 ↔ 1 váltakozás
- b) $s=0{,}3+0{,}7\\cdot0{,}5^{1/2{,}2}=0{,}811$
- c) $Y=0{,}89$, $s=0{,}923$: a FeFe néző világosszürkét lát.

**Csapda:** a szürke nem 0,65 – előbb jön a gammaelőtorzítás.`,
  },

  // ------------------------------------------------------------------ 9.18
  {
    id: 'tk09_18',
    exam: 'TK 9.18',
    topic: 'tk09',
    title: 'A teletext sorai',
    statement: `Várhatóan mennyit kell várnunk egy kiválasztott teletext oldal megjelenésére, ha minden félkép 10 sorát használjuk a teletext jel továbbítására?

(Felvett adatok a jegyzetből: 50 félkép másodpercenként, oldalanként 24 sor, összesen 500 oldal.)`,
    source: 'Tankönyv 9. fejezet, 18. feladat · TMIT gyakorlatanyag P.8.7 (Infokom jegyzet, 81. oldal)',
    start: `Egy teletextsor egy TV-sorban megy át. Számold ki, hány teletextsor, és ebből hány **oldal** megy át másodpercenként. Az oldalak körbe járnak: legrosszabb esetben egy teljes kört várunk, véletlen választásnál átlagosan a felét.`,
    steps: [
      {
        id: 'ro',
        prompt: 'Hány oldal megy át másodpercenként?',
        placeholder: '1/s',
        hints: ['$R_o=\\dfrac{f_fN_t}{L}$', '$50\\cdot10/24$'],
        expected: { kind: 'number', value: 20.83, unit: '1/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 10.42, unit: '1/s' }, msg: 'A képfrekvenciával (25/s) számoltál; a 10 sor **félképenként** jár, 50 félkép/s.' },
          { when: { kind: 'number', value: 500, unit: '1/s' }, msg: 'Ez a teletext**sorok** száma másodpercenként. Egy oldal 24 sorból áll.' },
        ],
        explain: `**Képlet:** $R_o=\\dfrac{f_fN_t}{L}$

**Behelyettesítés:** $f_f\\mapsto50\\ \\mathrm{1/s}$, $N_t\\mapsto10$, $L\\mapsto24$

**Számolva:** $R_o\\approx20{,}83$ oldal/s`,
      },
      {
        id: 'tmax',
        prompt: 'Mennyi a leghosszabb várakozás (egy teljes kör)?',
        placeholder: 's',
        hints: ['$t_{\\max}=N_o/R_o=500/20{,}83$'],
        expected: { kind: 'number', value: 24, unit: 's', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 48, unit: 's' }, msg: 'Félképenként, nem képenként jár a 10 sor: 50 félkép/s-mal számolj.' }],
        explain: `**Képlet:** $t_{\\max}=\\dfrac{N_o}{R_o}$

**Behelyettesítés:** $500/20{,}83\\ \\mathrm{1/s}$

**Számolva:** $t_{\\max}=24\\ \\mathrm{s}$`,
      },
      {
        id: 'tatl',
        prompt: 'Mennyi az átlagos várakozás?',
        placeholder: 's',
        hints: ['Véletlen pillanatban választunk: átlagosan fél kört várunk.'],
        expected: { kind: 'number', value: 12, unit: 's', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 24, unit: 's' }, msg: 'Ez a leghosszabb várakozás. Átlagosan a kör felét kell kivárni.' }],
        explain: `**Képlet:** $\\bar t=t_{\\max}/2$

**Számolva:** $\\bar t=12\\ \\mathrm{s}$

Ez becslés: az üres sorok kihagyhatók, a 100-as oldalt sűrűbben adják, és a készülék előre is tárolhat oldalakat.`,
      },
    ],
    summary: `- $R_o=50\\cdot10/24\\approx20{,}8$ oldal/s
- $t_{\\max}=500/20{,}8=24$ s, $\\bar t=12$ s

**Csapda:** félképenként 10 sor (50/s), nem képenként; átlagosan fél kört várunk.`,
  },

  // ------------------------------------------------------------------ 9.19
  {
    id: 'tk09_19',
    exam: 'TK 9.19',
    topic: 'tk09',
    title: 'A pilotjelek szerepe az OFDM-nél',
    statement: `Vezetéknélküli alkalmazásokban nem alapsávi OFDM jelet használnak – hiszen annak igen nagy a relatív sávszélessége –, hanem annak minden összetevőjét ugyanazzal a frekvenciával eltolva hozzák létre az antennán leadott jelet. Gondoljuk át, mi ennek a következménye az alkalmazandó pilotjelekre!`,
    source: 'Tankönyv 9. fejezet, 19. feladat · TMIT gyakorlatanyag P.8.8 (Infokom jegyzet, 81–82. oldal)',
    start: `A pilot ismert, modulálatlan vivő; a vevő a vett frekvenciájából tud következtetni. **Ahány ismeretlen, legalább annyi mérés kell.**

- Alapsávban (pl. ADSL) a $k$-adik vivő frekvenciája $kF_0$: egy ismeretlen.
- Eltolva $F+kF_0$: két ismeretlen ($F$ és $F_0$).

A végén nézd meg, miért kell a valóságban (DVB-T) ennél jóval több pilot.`,
    steps: [
      {
        id: 'alap',
        prompt: 'Alapsávban (pl. ADSL) legalább hány pilot kell?',
        hints: ['$f_1=k_1F_0$: egyetlen ismeretlen.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Alapsávban nincs eltolás, csak a raszter ($F_0$) ismeretlen: egy pilot elég.' }],
        explain: '$f_1=k_1F_0$ ⇒ $F_0=f_1/k_1=1/T_0$. Egy ismeretlen, **egy pilot** elég.',
      },
      {
        id: 'eltolt',
        prompt: 'Eltolt (rádiós) OFDM-nél legalább hány pilot kell?',
        hints: ['$f_i=F+k_iF_0$: hány ismeretlen van?'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Egy pilotból csak $F+k_1F_0$ jön ki, ebből $F$ és $F_0$ nem választható szét. Két ismeretlenhez két mérés kell.' }],
        explain: 'Két ismeretlen (az eltolás $F$ és a raszter $F_0$), ezért legalább **két pilot** kell.',
      },
      {
        id: 'f0',
        prompt: 'Fejezd ki a vivőrasztert, $F_0$-t a két pilot vett frekvenciájával ($f_1$, $f_2$, írd `f_1`, `f_2`) és sorszámával (`k_1`, `k_2`)!',
        hints: ['$f_1=F+k_1F_0$, $f_2=F+k_2F_0$: vond ki egymásból.'],
        expected: { kind: 'formula', expr: '(f_2-f_1)/(k_2-k_1)', vars: { f_1: [1, 5], f_2: [6, 10], k_1: [1, 10], k_2: [20, 40] } },
        mistakes: [{ when: { kind: 'formula', expr: 'f_1/k_1', vars: { f_1: [1, 5], f_2: [6, 10], k_1: [1, 10], k_2: [20, 40] } }, msg: 'Ez csak alapsávban igaz. Eltolva $f_1=F+k_1F_0$, az $F$-et a két egyenlet különbsége ejti ki.' }],
        explain: '$F_0=\\dfrac{f_2-f_1}{k_2-k_1}$, majd $F=f_1-k_1F_0$. A különbség a rasztert, az érték az eltolást adja.',
      },
      {
        id: 'np',
        prompt: 'A DVB-T-ben (6817 vivő, 6048 hasznos) hány vivő nem visz adatot (pilot és TPS)?',
        hints: ['$6817-6048$'],
        expected: { kind: 'number', value: 769, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 701, unit: '' }, msg: 'Kimaradt a 68 TPS-vivő (szolgálati jelzőcsatorna): $177+524+68$.' }],
        explain: `$N_p=177$ (folyamatos) $+524$ (időnkénti) $+68$ (TPS) $=769=6817-6048$.`,
      },
      {
        id: 'miert_sok',
        prompt: 'Miért kell a valóságban sokkal több pilot, mint kettő?',
        hints: ['Mi változik a rádiós csatornában üzem közben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A csatorna torzítását is velük mérik üzem közben, vivőnként.', correct: true },
            { text: 'Mert minden vivőhöz külön eltolás tartozik.', why: 'Az eltolás ($F$) minden vivőre közös; két pilot elég lenne hozzá. A sok pilot a csatornabecslést szolgálja.' },
            { text: 'Mert a pilotok viszik a hasznos adat egy részét.', why: 'A pilot ismert, modulálatlan vivő, nem visz adatot.' },
          ],
        },
        explain: 'A csatorna (többutas terjedés, fading) torzítását üzem közben mérik a pilotokkal; ezek folyamatosak vagy időnként bekapcsolódók, és van szolgálati (TPS) csatorna is.',
      },
    ],
    summary: `- Alapsávban 1 pilot elég ($F_0=f_1/k_1$), eltolva legalább 2 ($F_0=\\frac{f_2-f_1}{k_2-k_1}$, $F=f_1-k_1F_0$).
- DVB-T: $177+524+68=769$ nem adatvivő.

**Csapda:** ahány ismeretlen, annyi mérés; a valóságban a csatornabecslés miatt sokkal több pilot kell.`,
  },

  // ------------------------------------------------------------------ 9.20
  {
    id: 'tk09_20',
    exam: 'TK 9.20',
    topic: 'tk09',
    title: 'A többutas terjedés hatása OFDM jelekre',
    statement: `Vizsgálja meg, mi a hatása az 1,8 MHz sávszélességű DAB jelre annak a lineáris torzításnak, amely egy 125 µs (többlet)késleltetésű, 12 dB (többlet)csillapítású jelút következtében lép fel! (A DAB vivőinek távolsága 1 kHz.)`,
    source: 'Tankönyv 9. fejezet, 20. feladat · TMIT gyakorlatanyag P.8.9 (Infokom jegyzet, 82. oldal)',
    start: `A vett jel az eredeti és egy kisebb, későbbi másolat összege. Két jelenség van:

1. **Időben:** a szimbólum eleje az előző szimbólum késő másolatával keveredik (ezt a szakaszt eldobjuk).
2. **Frekvenciában:** $H(f)=1+Ae^{-j2\\pi f\\tau}$. Váltsd a 12 dB-t **amplitúdó**arányra, a periódus $1/\\tau$, a határok $1\\pm A$.

Végül vesd össze a periódust a vivőközzel.`,
    steps: [
      {
        id: 'elso',
        prompt: 'Mi az első (időtartománybeli) jelenség, és mit teszünk ellene?',
        hints: ['Mi történik egy szimbólum elején, ha a jel késve is megérkezik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A szimbólum eleje átfed az előzővel; ezt a szakaszt eldobjuk.', correct: true },
            { text: 'A visszhang kioltja a teljes szimbólumot; ismételt adás kell.', why: 'A visszhang 12 dB-lel gyengébb, nem olt ki semmit teljesen. Az átfedő elejét (védőintervallum) eldobjuk.' },
            { text: 'A vivők frekvenciája eltolódik 8 kHz-cel.', why: 'A késés nem tolja el a frekvenciát (nincs Doppler); az átviteli függvényt hullámossá teszi.' },
          ],
        },
        explain: 'A szimbólum eleje az előző késő másolatával keveredik. Ezt a szakaszt (védőintervallum) eldobjuk, csak azt értékeljük, ahol mindkét út ugyanazt a szimbólumot hozza.',
      },
      {
        id: 'a',
        prompt: 'Mekkora a visszhang relatív amplitúdója, $A$?',
        hints: ['$A=10^{-12/20}$'],
        expected: { kind: 'number', value: 0.2512, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.0631, unit: '' }, msg: 'Ez a teljesítményarány ($10^{-12/10}$). $H$-ban amplitúdó kell: $10^{-12/20}$.' }],
        explain: `**Képlet:** $A=10^{-a_2/20}$

**Behelyettesítés:** $a_2\\mapsto12\\ \\mathrm{dB}$

**Számolva:** $A\\approx0{,}25$`,
      },
      {
        id: 'fp',
        prompt: 'Mekkora $|H(f)|$ periódusa a frekvenciában?',
        placeholder: 'kHz',
        hints: ['Egy teljes fordulat: $f\\tau=1$.', '$f_P=1/(125\\ \\mu\\mathrm{s})$'],
        expected: { kind: 'number', value: 8, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Ez a maximum és a minimum távolsága (fél periódus). A teljes periódus $1/\\tau$.' },
          { when: { kind: 'number', value: 50.27, unit: 'kHz' }, msg: 'Ez $2\\pi/\\tau$ (körfrekvencia). Frekvenciában a periódus $1/\\tau$.' },
        ],
        explain: `**Képlet:** $f_P=1/\\tau$

**Behelyettesítés:** $\\tau\\mapsto125\\cdot10^{-6}\\ \\mathrm{s}$

**Számolva:** $f_P=8\\ \\mathrm{kHz}$`,
      },
      {
        id: 'hmin',
        prompt: 'Mekkora $|H|$ legkisebb értéke?',
        hints: ['A visszhang vektora szembeáll az 1-gyel: $1-A$.'],
        expected: { kind: 'number', value: 0.75, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.937, unit: '' }, msg: 'A teljesítményaránnyal ($0{,}063$) számoltál. $A=0{,}25$ amplitúdóban.' },
          { when: { kind: 'number', value: 1.25, unit: '' }, msg: 'Ez a maximum ($1+A$). A minimum $1-A$.' },
        ],
        explain: `**Képlet:** $|H|_{\\min}=1-A$

**Számolva:** $0{,}75$ (≈ $-2{,}5$ dB); a maximum $1+A=1{,}25$ (≈ $+1{,}9$ dB).`,
      },
      {
        id: 'hmin_db',
        prompt: 'Hány dB a minimum ($|H|=0{,}75$)?',
        placeholder: 'dB',
        hints: ['$20\\lg0{,}75$'],
        expected: { kind: 'number', value: -2.5, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: -1.249, unit: 'dB' }, msg: 'Ez $10\\lg0{,}75$. $|H|$ amplitúdóarány: $20\\lg$.' }],
        explain: '$20\\lg0{,}75\\approx-2{,}5\\ \\mathrm{dB}$ (a maximum $20\\lg1{,}25\\approx+1{,}9$ dB).',
      },
      {
        id: 'vivok',
        prompt: 'Hány vivő esik $|H|$ egy periódusára (vivőköz 1 kHz)?',
        hints: ['$8\\ \\mathrm{kHz}/1\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 125, unit: '' }, msg: 'A 125 µs a késés. A periódus 8 kHz, ezt kell a vivőközzel osztani.' }],
        explain: 'Egy 8 kHz-es periódusra **8 vivő** jut: a visszhang vektora vivőnként nyolcad fordulatot ($360°\\cdot F_0\\tau=45°$) fordul, a szomszédos vivők átvitele érezhetően eltér.',
      },
      {
        id: 'fazis',
        prompt: 'Legfeljebb mekkora fázishibát okoz a visszhang egy vivőn, $\\arcsin A$?',
        placeholder: 'fok',
        hints: ['$\\arcsin0{,}251$'],
        expected: { kind: 'number', value: 14.5, unit: 'fok', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 3.62, unit: 'fok' }, msg: 'A teljesítményaránnyal ($0{,}063$) számoltál; $A=0{,}251$.' }],
        explain: `**Képlet:** $|\\Delta\\varphi|_{\\max}=\\arcsin A$

**Behelyettesítés:** $A\\mapsto0{,}251$

**Számolva:** $\\approx14{,}5°$. Nincs nagy baj: a 4QAM robusztus, és a csatorna vivőnként kimérhető és javítható.`,
      },
    ],
    summary: `- Időben: az átfedő szakaszt eldobjuk (védőintervallum).
- Frekvenciában: $H(f)=1+0{,}25e^{-j2\\pi f\\tau}$, $|H|=0{,}75\\ldots1{,}25$ ($-2{,}5\\ldots+1{,}9$ dB), periódus $f_P=1/\\tau=8$ kHz = 8 vivőköz.
- Fázishiba legfeljebb $\\approx14{,}5°$; a 4QAM ezt bírja, a torzítás vivőnként javítható.

**Csapda:** a 12 dB amplitúdóban 0,25 (nem 0,063); a periódus $1/\\tau$, nem $1/(2\\tau)$.`,
  },
]
