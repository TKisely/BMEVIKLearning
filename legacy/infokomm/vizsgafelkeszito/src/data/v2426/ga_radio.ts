import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2024_26/fejezetek/a_radio.tex (9 feladat), számok: Vizsgak_2024_26/szamitas/a.py
// Jelölés (mint a .tex-ben): f_v vett adó, f_KF középfrekvencia, f_LO helyi oszcillátor, f_t tükör, f_h RF-szűrő határfrekvenciája.

export const tasks: Task[] = [
  // =====================================================================
  {
    id: 'v26_a1',
    exam: '2026.06.02 EV/1',
    topic: 'v26_radio',
    title: 'Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő',
    statement: `Egy szuperheterodin vevőkészüléket a 4 MHz és 5 MHz közötti tartományban levő sztereó FM (frekvenciamodulált) adások vételére terveztek. A középfrekvencia (KF) $f_\\mathrm{KF}=1500\\ \\mathrm{kHz}=1{,}5\\ \\mathrm{MHz}$. A vevőkészülék RF-szűrője (rádiófrekvenciás bemeneti szűrő) egy nagyon jó minőségű **aluláteresztő** szűrő.

- a) Egyik ismerőse azt állítja, hogy a készülék alsó keveréssel működik. Mutassa meg, hogy miért **nincs** ismerősének igaza!
- *A készülék felső keverést használ.*
- b) Határozza meg, milyen frekvenciá(ko)n kell hangolhatónak lennie a helyi oszcillátornak (LO, Local Oscillator)!
- c) Mi lehet az RF-szűrő $f_h$ határfrekvenciája?
- d) Mi a fenti jellemzőkkel rendelkező rádiós sáv tükörfrekvencia-sávja számszerűen?

Jelölés: $f_v$ a vett adó frekvenciája ($4\\ldots5\\ \\mathrm{MHz}$), $f_\\mathrm{LO}$ a helyi oszcillátor, $f_t$ a tükörfrekvencia.`,
    source: '2026.06.02 elővizsga, 1. feladat (4 pont); szó szerint ugyanez volt a 2026.12.14-i elővizsga szuperhet-feladata (2 sorban szerepel). A „A készülék felső keverést használ.” mondat a lapon az a) válaszhelye után nyomtatva áll.',
    start: `Rajzolj frekvenciatengelyt 0-tól 9 MHz-ig, jelöld be a 4–5 MHz-es vételi sávot. A kulcs a szűrő típusa: az **aluláteresztő** szűrő a határa **alatt** mindent átenged, csak a fölötte lévőt nyomja el.

- a) Számold ki, hová esne a tükörsáv alsó keverésnél ($f_t=f_v-2f_\\mathrm{KF}$), és nézd meg, elnyomja-e a szűrő.
- b) és d) Felső keverés: az LO egy KF-fel, a tükör két KF-fel a vett adó fölött van; mindkét sávhatárra számolj.
- c) A szűrő határa a vételi sáv teteje és a legalsó tükör közé kerül.`,
    steps: [
      {
        id: 'szuro',
        prompt: 'a) Egy aluláteresztő RF-szűrő a vételi sávhoz képest hol lévő tükröt tud elnyomni?',
        hints: ['Az aluláteresztő szűrő a határfrekvenciája alatt mindent átenged.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak a vételi sáv fölött lévő tükröt', correct: true },
            { text: 'Csak a vételi sáv alatt lévő tükröt', why: 'Ez a felüláteresztő szűrő. Az aluláteresztő a határa **alatt** mindent átenged, a sáv alatti tükröt is.' },
            { text: 'Bármelyik oldalon lévő tükröt', why: 'Ehhez sáváteresztő szűrő kellene. Az aluláteresztő a vételi sáv alatt semmit sem tud elnyomni.' },
            { text: 'Egyiket sem, a tükröt csak a KF-szűrő nyomja el', why: 'A tükör a keverés után pontosan a KF-re esik, ott már nem választható le. Csak a keverő előtti RF-szűrő foghatja meg.' },
          ],
        },
        explain: 'Az aluláteresztő szűrő a határa fölött nyom el, ezért a tükörnek a vételi sáv **fölé** kell esnie. Szabály: aluláteresztő ⇒ tükör felül ⇒ felső keverés.',
      },
      {
        id: 'also_tukor',
        prompt: 'a) Ha alsó keverés lenne: mekkora lenne az 5 MHz-es adó tükörfrekvenciája?',
        hints: [
          'Alsó keverésnél az LO a vett adó alatt van, a tükör még egy KF-fel lejjebb.',
          '$f_t=f_v-2f_\\mathrm{KF}$',
          '$f_t=5-2\\cdot1{,}5$',
        ],
        expected: { kind: 'number', value: 2, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.5, unit: 'MHz' }, msg: 'Ez az alsó keveréses LO ($5-1{,}5$). A tükör még egy KF-fel lejjebb van.' },
          { when: { kind: 'number', value: 8, unit: 'MHz' }, msg: 'Ez a felső keveréses tükör. A kérdés az ismerős állítását vizsgálja: alsó keverésnél a tükör az adó alatt van.' },
          { when: { kind: 'number', value: 1, unit: 'MHz' }, msg: 'Ez a 4 MHz-es adó tükre. A kérdés az 5 MHz-es adóé.' },
        ],
        explain: `**Képlet:** $f_t=f_v-2f_\\mathrm{KF}$

**Behelyettesítés:** $f_v\\mapsto5\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto1{,}5\\ \\mathrm{MHz}$

**Számolva:** $f_t=5-3=2\\ \\mathrm{MHz}$. A 4 MHz-es adóé 1 MHz, tehát alsó keverésnél a tükörsáv 1–2 MHz, a vételi sáv **alatt**.`,
      },
      {
        id: 'miert_nem',
        prompt: 'a) Miért nincs igaza az ismerősnek?',
        hints: ['Az előző két lépés: a tükörsáv alsó keverésnél 1–2 MHz, a szűrő aluláteresztő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az 1–2 MHz-es tükörsávot az aluláteresztő szűrő átengedi, a tüköradók zavarnak', correct: true },
            { text: 'Alsó keverésnél az LO a KF-re esne, ez nem működik', why: 'Az LO alsó keverésnél 2,5–3,5 MHz lenne, nem esik a 1,5 MHz-es KF-re. A baj a tükörrel van.' },
            { text: 'Alsó keverésnél nincs tükörfrekvencia, ezért nincs szükség szűrőre', why: 'Tükör minden keverésnél van. Alsó keverésnél a vett adó alatt, két KF-nyire (1–2 MHz).' },
            { text: 'Alsó keverésnél túl nagy lenne az LO hangolási aránya', why: 'Az arány 3,5/2,5 = 1,4, ez könnyen megvalósítható. Nem ez dönt, hanem hogy az aluláteresztő szűrő nem fogja meg a sáv alatti tükröt.' },
          ],
        },
        explain: 'Alsó keverésnél a tükörsáv 1–2 MHz (középhullám teteje, 160 m-es sáv, erős adók). Az aluláteresztő szűrő ezt akadálytalanul átengedi, a keverő után pedig már nem választható le: **az ismerősnek nincs igaza**.',
      },
      {
        id: 'lo_min',
        prompt: 'b) Felső keverés: mekkora az LO frekvenciája a sáv alján (4 MHz-es adónál)?',
        hints: ['Felső keverés: $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$.', '$f_\\mathrm{LO}=4+1{,}5$'],
        expected: { kind: 'number', value: 5.5, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2.5, unit: 'MHz' }, msg: 'Ez az **alsó** keveréses LO ($4-1{,}5$) – éppen az ismerős hibája (és a 2026.12.14-i elővizsgán is ez került a válaszba). Felső keverésnél hozzáadjuk a KF-et.' },
          { when: { kind: 'number', value: 7, unit: 'MHz' }, msg: 'Ez a 4 MHz-es adó tükre ($4+2\\cdot1{,}5$). Az LO-ig csak egy KF-et lépünk.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$. **Behelyettesítés:** $f_v\\mapsto4\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto1{,}5\\ \\mathrm{MHz}$. **Számolva:** $f_\\mathrm{LO}=5{,}5\\ \\mathrm{MHz}$.',
      },
      {
        id: 'lo_max',
        prompt: 'b) Mekkora az LO frekvenciája a sáv tetején (5 MHz-es adónál)?',
        hints: ['Ugyanaz a képlet: $f_\\mathrm{LO}=5+1{,}5$.'],
        expected: { kind: 'number', value: 6.5, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.5, unit: 'MHz' }, msg: 'Ez az alsó keveréses LO ($5-1{,}5$). A készülék felső keverést használ.' },
          { when: { kind: 'number', value: 8, unit: 'MHz' }, msg: 'Ez az 5 MHz-es adó tükre. Az LO csak egy KF-nyire van az adó fölött.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$. **Behelyettesítés:** $f_v\\mapsto5\\ \\mathrm{MHz}$. **Számolva:** $f_\\mathrm{LO}=6{,}5\\ \\mathrm{MHz}$. Az LO-nak tehát az $5{,}5\\ldots6{,}5\\ \\mathrm{MHz}$ tartományban kell hangolhatónak lennie.',
      },
      {
        id: 't_min',
        prompt: 'd) Mekkora a tükörsáv alsó határa (a 4 MHz-es adó tükre) felső keverésnél?',
        hints: ['Felső keverés: $f_t=f_v+2f_\\mathrm{KF}$.', '$f_t=4+2\\cdot1{,}5$'],
        expected: { kind: 'number', value: 7, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör ($4-3$). Felső keverésnél a tükör az adó fölött van.' },
          { when: { kind: 'number', value: 5.5, unit: 'MHz' }, msg: 'Ez az LO. A tükör az LO-tól még egy KF-fel feljebb van.' },
        ],
        explain: '**Képlet:** $f_t=f_v+2f_\\mathrm{KF}$. **Behelyettesítés:** $f_v\\mapsto4\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto1{,}5\\ \\mathrm{MHz}$. **Számolva:** $f_t=7\\ \\mathrm{MHz}$. Ez a legalsó tükör, ezt még el kell nyomnia a szűrőnek.',
      },
      {
        id: 't_max',
        prompt: 'd) Mekkora a tükörsáv felső határa (az 5 MHz-es adó tükre)?',
        hints: ['$f_t=5+2\\cdot1{,}5$'],
        expected: { kind: 'number', value: 8, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör. Felső keverésnél: $f_v+2f_\\mathrm{KF}$.' },
          { when: { kind: 'number', value: 6.5, unit: 'MHz' }, msg: 'Ez az LO. A tükör még egy KF-fel feljebb van.' },
        ],
        explain: '**Képlet:** $f_t=f_v+2f_\\mathrm{KF}$. **Behelyettesítés:** $f_v\\mapsto5\\ \\mathrm{MHz}$. **Számolva:** $f_t=8\\ \\mathrm{MHz}$. A tükörsáv tehát $7\\ldots8\\ \\mathrm{MHz}$.',
      },
      {
        id: 'fh',
        prompt: 'c) Mi lehet az aluláteresztő RF-szűrő $f_h$ határfrekvenciája?',
        hints: ['A szűrőnek át kell engednie a vételi sávot (5 MHz-ig), és el kell nyomnia a legalsó tükröt (7 MHz).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$5\\ \\mathrm{MHz}<f_h<7\\ \\mathrm{MHz}$, pl. $6\\ \\mathrm{MHz}$', correct: true },
            { text: '$f_h\\approx8\\ \\mathrm{MHz}$, a tükörsáv tetején', why: 'Akkor a teljes 7–8 MHz-es tükörsáv átjutna. A határnak a legalsó tükör (7 MHz) **alatt** kell lennie.' },
            { text: '$f_h\\approx4\\ \\mathrm{MHz}$, a vételi sáv alján', why: 'Akkor a szűrő a hasznos 4–5 MHz-es sávot is elnyomná. A határ a vételi sáv **teteje** fölött van.' },
            { text: '$5{,}5\\ \\mathrm{MHz}<f_h<6{,}5\\ \\mathrm{MHz}$, az LO-sávban', why: 'Az LO nem a szűrőn megy át, hanem közvetlenül a keverőre. A szűrőhatár a vételi sáv teteje (5) és a legalsó tükör (7 MHz) közé esik.' },
          ],
        },
        explain: 'A szűrő engedje át a vételi sávot (5 MHz-ig), és nyomja el a legalsó tükröt (7 MHz): **$5<f_h<7\\ \\mathrm{MHz}$, pl. 6 MHz**. A 2 MHz-es rés bőven elég, egy sztereó FM-csatorna fél szélessége csak kb. 128 kHz.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | alsó keverésnél $f_t=f_v-3\\ \\mathrm{MHz}=1\\ldots2$ MHz: a sáv alatt, az aluláteresztő szűrő átengedi ⇒ nem lehet alsó keverés |
| b) | $f_\\mathrm{LO}=f_v+1{,}5=5{,}5\\ldots6{,}5$ MHz |
| c) | $5<f_h<7$ MHz, pl. 6 MHz |
| d) | $f_t=f_v+3=7\\ldots8$ MHz |

**Csapda (a 2026.12.14-i elővizsgán ez volt a hiba):** alsó keverés. Az aluláteresztő szűrő **alul enged át**, csak a sáv fölötti tükröt fogja meg. Szabály: aluláteresztő ⇒ tükör felül ⇒ felső keverés; felüláteresztő ⇒ alsó keverés.`,
  },
  // =====================================================================
  {
    id: 'v26_a2',
    exam: '2024.06.14/1',
    topic: 'v26_radio',
    title: 'Szuperhet: KF 1,6 MHz, aluláteresztő 7 MHz, hány FM-adás',
    statement: `Egy $f_\\mathrm{KF}=1{,}6\\ \\mathrm{MHz}$-es középfrekvencián (KF) működő szuperheterodin vevő RF-szűrője (rádiófrekvenciás bemeneti szűrő) egy jó minőségű **aluláteresztő** szűrő $f_h=7\\ \\mathrm{MHz}$ vágási frekvenciával.

- a) Milyen keveréssel/keverésekkel dolgozhat a vevőkészülék?
- b) Mi lehetett a venni kívánt sáv $f_a$ alsó határa? És az $f_f$ felső határa?
- c) Becsülje meg, hogy hány FM (frekvenciamodulált) adás férhet el egymás mellett a fent meghatározott sávban, ha az előírás szerint $\\Delta f=75\\ \\mathrm{kHz}$ a megengedett maximális frekvencialöket.

**Feltevés a c)-hez** (a feladat nem adja meg): monó műsorszórás, a moduláló hangjel legnagyobb frekvenciája $f_m=15\\ \\mathrm{kHz}$; az adások sávjai átfedés és védősáv nélkül követik egymást.`,
    source: '2024.06.14 (2024 tavasz, 2. vizsga), 1. feladat (3 pont)',
    start: `Ugyanaz a gondolat, mint az aluláteresztő szűrős szuperhet-feladatokban: a szűrő csak a fölötte lévőt nyomja el, tehát a tükörnek a vételi sáv fölé kell esnie.

- a) Ebből jön a keverés iránya.
- b) A felső határ maga a vágási frekvencia (a hasznos jelet át kell engedni). Az alsó határ az a legkisebb $f_v$, amelynek tükre ($f_v+2f_\\mathrm{KF}$) még éppen a vágásnál van.
- c) A sáv szélességét osztod egy FM-adás Carson-sávszélességével, és lefelé kerekítesz.`,
    steps: [
      {
        id: 'keveres',
        prompt: 'a) Milyen keveréssel dolgozhat a vevő?',
        hints: ['Az aluláteresztő szűrő a vágási frekvencia fölött nyom el. Hová kell esnie a tükörnek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak felső keveréssel ($f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$)', correct: true },
            { text: 'Csak alsó keveréssel ($f_\\mathrm{LO}=f_v-f_\\mathrm{KF}$)', why: 'Alsó keverésnél a tükör $f_v-3{,}2\\ \\mathrm{MHz}$, a sáv **alatt** van, és az aluláteresztő szűrő átengedi.' },
            { text: 'Felső és alsó keveréssel is', why: 'Alsó keverésnél a sáv alatti tükröt az aluláteresztő szűrő nem fogja meg, tehát az nem működik.' },
            { text: 'Egyikkel sem, ehhez felüláteresztő szűrő kell', why: 'Aluláteresztő szűrővel is működik a vevő, csak a tükörnek felül kell lennie: felső keverés.' },
          ],
        },
        explain: 'Aluláteresztő ⇒ a tükör a vételi sáv fölött legyen ⇒ **felső keverés**: $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$, $f_t=f_v+2f_\\mathrm{KF}$.',
      },
      {
        id: 'ff',
        prompt: 'b) Mekkora a vételi sáv $f_f$ felső határa?',
        hints: ['A szűrőnek a hasznos jelet át kell engednie. Meddig enged át?'],
        expected: { kind: 'number', value: 7, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5.4, unit: 'MHz' }, msg: 'Ez a vágás mínusz egy KF. A hasznos jelet a szűrő a vágási frekvenciáig átengedi, tehát a sáv teteje maga a vágás.' },
          { when: { kind: 'number', value: 8.6, unit: 'MHz' }, msg: 'Ez a 7 MHz-es adó LO-ja. A vételi sáv nem nyúlhat a szűrő vágása fölé.' },
        ],
        explain: '**Képlet:** $f_f=f_h$. **Számolva:** $f_f=7\\ \\mathrm{MHz}$. A szűrő a hasznos jelet eddig engedi át.',
      },
      {
        id: 'fa',
        prompt: 'b) Mekkora a vételi sáv $f_a$ alsó határa?',
        hints: [
          'A legalsó adó tükre is legyen a vágásnál vagy fölötte: $f_a+2f_\\mathrm{KF}\\ge f_h$.',
          '$f_a=f_h-2f_\\mathrm{KF}$',
          '$f_a=7-2\\cdot1{,}6$',
        ],
        expected: { kind: 'number', value: 3.8, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5.4, unit: 'MHz' }, msg: 'Csak egy KF-et vontál le: ez az LO helye lenne. A tükör az adótól **két** KF-nyire van: $f_a=f_h-2f_\\mathrm{KF}$.' },
          { when: { kind: 'number', value: 10.2, unit: 'MHz' }, msg: 'Ez a 7 MHz-es adó tükre ($7+3{,}2$). Az alsó határhoz a vágásból két KF-et **levonunk**.' },
          { when: { kind: 'number', value: 0.6, unit: 'MHz' }, msg: 'Ez $f_h-4f_\\mathrm{KF}$ lenne. A tükör az adótól két KF-nyire van: $7-3{,}2$.' },
        ],
        explain: `**Képlet:** $f_a=f_h-2f_\\mathrm{KF}$

**Behelyettesítés:** $f_h\\mapsto7\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto1{,}6\\ \\mathrm{MHz}$

**Számolva:** $f_a=7-3{,}2=3{,}8\\ \\mathrm{MHz}$. Ellenőrzés: a 3,8 MHz-es adó LO-ja 5,4 MHz, tükre éppen 7,0 MHz.`,
      },
      {
        id: 'savszel',
        prompt: 'c) Milyen széles a vételi sáv ($f_f-f_a$)?',
        hints: ['$7-3{,}8$, ami éppen $2f_\\mathrm{KF}$.'],
        expected: { kind: 'number', value: 3200, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1600, unit: 'kHz' }, msg: 'Ez egy KF. A sáv $2f_\\mathrm{KF}$ széles: $7-3{,}8=3{,}2\\ \\mathrm{MHz}$.' },
        ],
        explain: '**Képlet:** $f_f-f_a=2f_\\mathrm{KF}$. **Számolva:** $7-3{,}8=3{,}2\\ \\mathrm{MHz}=3200\\ \\mathrm{kHz}$. Szélesebb sávnál a legalsó adók tükre már a szűrő áteresztő tartományába esne.',
      },
      {
        id: 'carson',
        prompt: 'c) Mekkora egy FM-adás gyakorlati (Carson-) sávszélessége, $\\Delta f=75\\ \\mathrm{kHz}$ és $f_m=15\\ \\mathrm{kHz}$ mellett?',
        hints: ['Carson-szabály: $B=2(\\Delta f+f_m)$.', '$B=2(75+15)$'],
        expected: { kind: 'number', value: 180, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 90, unit: 'kHz' }, msg: 'Lemaradt a 2-es szorzó: a Carson-sáv $2(\\Delta f+f_m)$, mindkét oldalra kiterjed.' },
          { when: { kind: 'number', value: 150, unit: 'kHz' }, msg: 'Ez csak $2\\Delta f$. A Carson-képletben a moduláló frekvencia is szerepel: $2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 256, unit: 'kHz' }, msg: 'Ez sztereó adásra (MPX 53 kHz-ig) jönne ki. A feltevés monó, $f_m=15\\ \\mathrm{kHz}$.' },
        ],
        explain: '**Képlet:** $B=2(\\Delta f+f_m)$. **Behelyettesítés:** $\\Delta f\\mapsto75\\ \\mathrm{kHz}$, $f_m\\mapsto15\\ \\mathrm{kHz}$. **Számolva:** $B=180\\ \\mathrm{kHz}$. Az $f_m$ a **hang**jel frekvenciája, nem a vivőé.',
      },
      {
        id: 'N',
        prompt: 'c) Hány FM-adás fér el a sávban?',
        hints: ['$N=\\left\\lfloor\\dfrac{f_f-f_a}{B}\\right\\rfloor$ (lefelé kerekítve).', '$3200/180$'],
        expected: { kind: 'number', value: 17, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 18, unit: '' }, msg: '$3200/180=17{,}8$, de a 18. adás már nem férne el egészen: lefelé kell kerekíteni.' },
          { when: { kind: 'number', value: 12, unit: '' }, msg: 'Ez sztereó adással (256 kHz) jönne ki. A feltevés monó, 180 kHz-es sávval.' },
          { when: { kind: 'number', value: 35, unit: '' }, msg: 'A sávszélességből lemaradt a 2-es szorzó (90 kHz). Carson: $2(75+15)=180\\ \\mathrm{kHz}$.' },
        ],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{f_f-f_a}{B}\\right\\rfloor$

**Behelyettesítés:** $f_f-f_a\\mapsto3200\\ \\mathrm{kHz}$, $B\\mapsto180\\ \\mathrm{kHz}$

**Számolva:** $3200/180=17{,}8$ ⇒ **17 adás**. Sztereóban ($B=256\\ \\mathrm{kHz}$) 12, a szokásos 200 kHz-es raszterrel 16 lenne – becslésnél írd le, mivel számoltál.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | csak felső keverés (aluláteresztő szűrő ⇒ tükör felül) |
| b) | $f_f=7$ MHz, $f_a=7-2\\cdot1{,}6=3{,}8$ MHz |
| c) | $B=2(75+15)=180$ kHz, $3200/180=17{,}8$ ⇒ **17 adás** (sztereóban 12) |

**Csapdák:** a sáv pontosan $2f_\\mathrm{KF}$ széles (nem egy KF); Carsonban $f_m$ a hangjel; lefelé kerekíts; „becsülje meg”: írd le, milyen $f_m$-mel számoltál.`,
  },
  // =====================================================================
  {
    id: 'v26_a3',
    exam: '2025.06.06/2',
    topic: 'v26_radio',
    title: 'Szuperhet 3,8/5,4 MHz, FM sztereó, DTMF',
    statement: `A $f_v=3{,}8\\ \\mathrm{MHz}$-en sugárzott, retró számítógépekkel foglalkozó FM (frekvenciamodulált) sztereó rádióadás vételéhez a szuperheterodin vevőkészülék helyi oszcillátorát (LO, Local Oscillator) $f_\\mathrm{LO}=5{,}4\\ \\mathrm{MHz}$-re kell hangolni.

- a) Milyen keveréssel/keverésekkel dolgozhat a vevőkészülék? (Adja meg a hozzájuk tartozó középfrekvenciát, KF-et is!)
- b) Mi a venni kívánt adás tükörfrekvenciája/tükörfrekvenciái?
- c) Adja meg, milyen frekvenciájú komponenseket tartalmaz az adó sztereó multiplex (MPX) jele, amikor a **jobb** oldali mikrofonba ($R$) épp egy telefonkészülék „2” nyomógombjának lenyomásakor keletkező DTMF-hangot (Dual-Tone Multi-Frequency, kéthangú nyomógombos jelzés) játszanak le, a bal mikrofon ($L$) néma. A lejátszott jel 697 Hz és 1336 Hz frekvenciájú szinuszjelek összege.

Az MPX-jel felépítése: $M=L+R$ alapsávban, 19 kHz-es pilotjel, $S=L-R$ a 38 kHz-es segédvivőn elnyomott vivőjű kétoldalsávos (DSB-SC, Double Sideband Suppressed Carrier) modulációval.`,
    source: '2025.06.06, 2. feladat (pontszám a lapon nincs)',
    start: `A keverő kimenetén a különbségi **és** az összegfrekvencia is megjelenik, a KF-szűrőt bármelyikre hangolhatták.

- a) Az LO az adó **fölött** van, ezért alsó keverés kizárt. Számold ki mindkét lehetséges KF-et: $f_\\mathrm{LO}-f_v$ és $f_\\mathrm{LO}+f_v$.
- b) Mindkét KF-hez keresd meg azt a másik bemenő frekvenciát, amely ugyanezzel az LO-val ugyanazt a KF-et adja.
- c) $L=0$, $R$ = a két hang. Az $M$ alapsávban marad, a pilot mindig ott van, az $S$ minden összetevőből $38\\ \\mathrm{kHz}\\pm f$ lesz.`,
    steps: [
      {
        id: 'keveres',
        prompt: 'a) Milyen keveréssel dolgozhat a vevő?',
        hints: ['Az LO (5,4 MHz) az adó (3,8 MHz) fölött van. A keverő különbséget és összeget is előállít.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Felső keveréssel vagy összegfrekvenciás keveréssel', correct: true },
            { text: 'Csak alsó keveréssel', why: 'Alsó keverésnél az LO az adó **alatt** van. Itt $f_\\mathrm{LO}>f_v$, tehát alsó keverés kizárt.' },
            { text: 'Csak felső keveréssel', why: 'A keverő az összegfrekvenciát ($5{,}4+3{,}8$) is előállítja; ha a KF-szűrő arra van hangolva, az is működik. A kérdés az összes lehetőséget kéri.' },
            { text: 'Alsó vagy felső keveréssel', why: 'Az alsó keverés kizárt, mert az LO az adó fölött van.' },
          ],
        },
        explain: '$f_\\mathrm{LO}>f_v$, ezért alsó keverés nem lehet. Lehet **felső keverés** (KF = különbség) vagy **összegfrekvenciás keverés** (KF = összeg).',
      },
      {
        id: 'kf1',
        prompt: 'a) Mekkora a KF felső keverésnél?',
        hints: ['$f_\\mathrm{KF,1}=f_\\mathrm{LO}-f_v$', '$5{,}4-3{,}8$'],
        expected: { kind: 'number', value: 1.6, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 9.2, unit: 'MHz' }, msg: 'Ez az összegfrekvencia (a másik lehetőség). Felső keverésnél a KF a különbség.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{KF,1}=f_\\mathrm{LO}-f_v$. **Behelyettesítés:** $f_\\mathrm{LO}\\mapsto5{,}4\\ \\mathrm{MHz}$, $f_v\\mapsto3{,}8\\ \\mathrm{MHz}$. **Számolva:** $f_\\mathrm{KF,1}=1{,}6\\ \\mathrm{MHz}$.',
      },
      {
        id: 'kf2',
        prompt: 'a) Mekkora a KF összegfrekvenciás keverésnél?',
        hints: ['$f_\\mathrm{KF,2}=f_\\mathrm{LO}+f_v$'],
        expected: { kind: 'number', value: 9.2, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.6, unit: 'MHz' }, msg: 'Ez a különbségi KF (felső keverés). Itt az összeg kell.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{KF,2}=f_\\mathrm{LO}+f_v$. **Számolva:** $5{,}4+3{,}8=9{,}2\\ \\mathrm{MHz}$.',
      },
      {
        id: 't1',
        prompt: 'b) Mekkora a tükörfrekvencia, ha a KF 1,6 MHz (felső keverés)?',
        hints: ['A tükör az LO másik oldalán van, szintén KF-nyire.', '$f_{t,1}=f_\\mathrm{LO}+f_\\mathrm{KF,1}=f_v+2f_\\mathrm{KF,1}$'],
        expected: { kind: 'number', value: 7.0, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.6, unit: 'MHz' }, msg: 'Ez az alsó keveréses tükör képlete ($f_v-2f_\\mathrm{KF}$). Felső keverésnél a tükör az LO **fölött** van.' },
          { when: { kind: 'number', value: 5.4, unit: 'MHz' }, msg: 'Ez maga az LO. A tükör még egy KF-fel feljebb van.' },
        ],
        explain: '**Képlet:** $f_{t,1}=f_\\mathrm{LO}+f_\\mathrm{KF,1}$. **Behelyettesítés:** $f_\\mathrm{LO}\\mapsto5{,}4\\ \\mathrm{MHz}$, $f_\\mathrm{KF,1}\\mapsto1{,}6\\ \\mathrm{MHz}$. **Számolva:** $f_{t,1}=7{,}0\\ \\mathrm{MHz}$.',
      },
      {
        id: 't2',
        prompt: 'b) Mekkora a tükörfrekvencia, ha a KF 9,2 MHz (összegfrekvenciás keverés)?',
        hints: [
          'Melyik másik $f$ ad az 5,4 MHz-es LO-val 9,2 MHz-et? Az összegből csak maga az adó jön ki, a különbségből: $|f-f_\\mathrm{LO}|=f_\\mathrm{KF,2}$.',
          '$f_{t,2}=f_\\mathrm{LO}+f_\\mathrm{KF,2}$',
        ],
        expected: { kind: 'number', value: 14.6, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 22.2, unit: 'MHz' }, msg: 'A felső keverés $f_v+2f_\\mathrm{KF}$ képletét alkalmaztad, de az csak különbségi KF-re érvényes. Itt az a tükör, amelynek az LO-tól való **különbsége** 9,2 MHz: $5{,}4+9{,}2$.' },
          { when: { kind: 'number', value: 3.8, unit: 'MHz' }, msg: 'Ez maga a vett adó ($3{,}8+5{,}4=9{,}2$). A tükör a **másik** bemenet, ami ugyanoda keveredik.' },
        ],
        explain: '**Képlet:** $f_{t,2}=f_\\mathrm{LO}+f_\\mathrm{KF,2}$. **Behelyettesítés:** $f_\\mathrm{LO}\\mapsto5{,}4\\ \\mathrm{MHz}$, $f_\\mathrm{KF,2}\\mapsto9{,}2\\ \\mathrm{MHz}$. **Számolva:** $f_{t,2}=14{,}6\\ \\mathrm{MHz}$ (ellenőrzés: $14{,}6-5{,}4=9{,}2$).',
      },
      {
        id: 'mpx',
        prompt: 'c) Melyik az MPX-jel teljes komponenslistája ($L=0$, $R$ = 697 Hz + 1336 Hz)?',
        hints: ['$M=L+R=R$ alapsávban; a pilot mindig ott van; az $S=L-R=-R$ a 38 kHz-es segédvivőt DSB-SC modulációval modulálja, a segédvivő maga nincs a jelben.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '697; 1336 Hz; 19 kHz; 36 664; 37 303; 38 697; 39 336 Hz', correct: true },
            { text: '697; 1336 Hz; 19 kHz; 36 664; 37 303; 38 000; 38 697; 39 336 Hz', why: 'A 38 kHz-es segédvivő **nincs** a jelben: DSB-SC, elnyomott vivőjű moduláció. A pilot (19 kHz) helyettesíti.' },
            { text: '19 kHz; 36 664; 37 303; 38 697; 39 336 Hz', why: 'Az $M=L+R$ nem nulla: $L=0$ mellett $M=R$, tehát a 697 és 1336 Hz alapsávban is megjelenik.' },
            { text: '697; 1336 Hz; 36 664; 37 303; 38 697; 39 336 Hz', why: 'A 19 kHz-es pilotjel minden sztereó adásban jelen van, ebből állítja elő a vevő a 38 kHz-es segédvivőt.' },
          ],
        },
        explain: `**Képlet:** $M:\\ f$, pilot: $19\\ \\mathrm{kHz}$, $S:\\ 38\\ \\mathrm{kHz}\\pm f$

**Behelyettesítés:** $f\\mapsto697\\ \\mathrm{Hz}$ és $1336\\ \\mathrm{Hz}$

**Számolva:** $38\\,000\\pm697=37\\,303;\\ 38\\,697\\ \\mathrm{Hz}$, $38\\,000\\pm1336=36\\,664;\\ 39\\,336\\ \\mathrm{Hz}$. Az $S=-R$ előjele a frekvenciákon nem változtat.`,
      },
      {
        id: 's_also',
        prompt: 'c) Mekkora a $S$-sáv legalsó komponensének frekvenciája?',
        hints: ['$38\\ \\mathrm{kHz}-f$, a nagyobbik hanggal.', '$38\\,000-1336$'],
        expected: { kind: 'number', value: 36664, unit: 'Hz', tol: 0.0001 },
        mistakes: [
          { when: { kind: 'number', value: 37303, unit: 'Hz' }, msg: 'Ez $38\\,000-697$. A legalsó a nagyobbik hanggal jön: $38\\,000-1336$.' },
          { when: { kind: 'number', value: 17664, unit: 'Hz' }, msg: 'A pilotból (19 kHz) vontál le. Az $S$ jel a 38 kHz-es segédvivőt modulálja.' },
        ],
        explain: '**Képlet:** $f_{S,\\min}=38\\ \\mathrm{kHz}-1336\\ \\mathrm{Hz}$. **Számolva:** $36\\,664\\ \\mathrm{Hz}$. Az $S$-sáv a $23\\ldots53\\ \\mathrm{kHz}$-es tartományon belül marad.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | felső keverés (KF = 1,6 MHz) vagy összegfrekvenciás keverés (KF = 9,2 MHz); alsó nem lehet |
| b) | KF = 1,6 MHz: $f_t=7{,}0$ MHz; KF = 9,2 MHz: $f_t=14{,}6$ MHz |
| c) | $M$: 697, 1336 Hz; pilot 19 kHz; $S$: 36 664, 37 303, 38 697, 39 336 Hz |

**Csapdák:** a 38 kHz-es segédvivő nincs a jelben (DSB-SC), a pilot mindig ott van; $L=0$ mellett $M=R\\ne0$; összegfrekvenciás KF-nél a tükör nem $f_v+2f_\\mathrm{KF}$.`,
  },
  // =====================================================================
  {
    id: 'v26_a4',
    exam: '2026 2. vizsga/5',
    topic: 'v26_radio',
    title: 'CCIR FM-vevő: 105,3 MHz, KF 10,7 MHz',
    statement: `Egy szuperheterodin vevő blokkvázlata: antenna → RF-szűrő (rádiófrekvenciás szűrő) → RF-erősítő → keverő (← helyi oszcillátor, LO, Local Oscillator; közös hangolás az RF-szűrővel) → KF-erősítő és -szűrő (középfrekvenciás, angolul IF, Intermediate Frequency) → demodulátor → hangfrekvenciás erősítő (Audio Amplifier) → hangszóró. A vett CCIR-sávú (CCIR: a nemzetközi rádiószabványokat kidolgozó testület; 87,5–108 MHz-es ultrarövidhullámú, URH) FM-állomás vivőfrekvenciája $f_v=105{,}3\\ \\mathrm{MHz}$ (MR3-Bartók Rádió).

- a) Mekkora minimális sávszélességgel kell rendelkeznie a hangfrekvenciás erősítőnek?
- b) Milyen frekvencia környékén működik a KF-erősítő és -szűrő, ha felső keverést alkalmazunk és a középfrekvencia $f_\\mathrm{KF}=10{,}7\\ \\mathrm{MHz}$?
- c) Körülbelül milyen sávszélességű a KF-erősítő és -szűrő ugyanekkor?

**Adatok (CCIR FM-műsorszórás):** hangsáv 30 Hz–15 kHz; maximális frekvencialöket $\\Delta f=75\\ \\mathrm{kHz}$; sztereó adásnál a moduláló jel a multiplex (MPX) jel, $f_m=53\\ \\mathrm{kHz}$-ig.`,
    source: '2026, 2. vizsga, 5. feladat (3 alpont)',
    start: `Kövesd végig a jelet a blokkvázlaton, és minden fokozatnál kérdezd meg: milyen jel megy itt át?

- a) A hangerősítő a demodulátor után van, a hangszórót hajtja: csak a hangsávot kell átvinnie.
- b) A KF-fokozat **mindig** a középfrekvencián dolgozik, a keverés iránya csak az LO helyét dönti el.
- c) A KF-szűrőnek egyetlen adás teljes FM-spektrumát kell átengednie: Carson-szabály.`,
    steps: [
      {
        id: 'hang',
        prompt: 'a) Mekkora minimális sávszélesség kell a hangfrekvenciás erősítőnek?',
        hints: ['A demodulátor után már csak a hang van, a hangerősítő a hangszórót hajtja.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kb. 15 kHz (a műsorszóró hangsáv)', correct: true },
            { text: 'kb. 53 kHz (a sztereó MPX-jel)', why: 'Az MPX-jelet a sztereó dekóder bontja szét; a blokkvázlaton a hangerősítő a hangszórót hajtja, ahhoz a hangsáv (15 kHz) elég.' },
            { text: 'kb. 256 kHz (egy FM-adás sávja)', why: 'Ez a KF-szűrő sávja (c) rész). A demodulátor után már nem az FM-jel, hanem a hang halad.' },
            { text: 'kb. 10,7 MHz (a középfrekvencia)', why: 'A 10,7 MHz egy frekvencia**hely**, nem sávszélesség, és a demodulátor után nincs is ilyen jel.' },
          ],
        },
        explain: 'A hangerősítő csak a hangot viszi a hangszóróra; az FM-műsorszórás hangsávja 30 Hz–15 kHz, tehát **$B_\\mathrm{hang}\\ge15\\ \\mathrm{kHz}$**.',
      },
      {
        id: 'lo',
        prompt: 'b) Felső keverésnél hová kell hangolni az LO-t?',
        hints: ['$f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$', '$105{,}3+10{,}7$'],
        expected: { kind: 'number', value: 116, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 94.6, unit: 'MHz' }, msg: 'Ez az alsó keveréses LO ($105{,}3-10{,}7$). Felső keverésnél hozzáadjuk a KF-et.' },
          { when: { kind: 'number', value: 126.7, unit: 'MHz' }, msg: 'Ez a tükörfrekvencia (két KF-nyire). Az LO csak egy KF-nyire van az adó fölött.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$. **Behelyettesítés:** $f_v\\mapsto105{,}3\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$. **Számolva:** $f_\\mathrm{LO}=116\\ \\mathrm{MHz}$. A tükör $126{,}7\\ \\mathrm{MHz}$, a CCIR-sáv fölött.',
      },
      {
        id: 'kf',
        prompt: 'b) Milyen frekvencia környékén dolgozik a KF-erősítő és -szűrő?',
        hints: ['Mit állít elő a keverő a KF-szűrő számára, függetlenül attól, melyik adót vesszük?'],
        expected: { kind: 'number', value: 10.7, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 116, unit: 'MHz' }, msg: 'Ez az LO. A KF-fokozat a keverés **eredményén**, a középfrekvencián dolgozik.' },
          { when: { kind: 'number', value: 105.3, unit: 'MHz' }, msg: 'Ez a vett vivő, ezen az RF-fokozat dolgozik. A keverő után minden adó a KF-re kerül.' },
          { when: { kind: 'number', value: 126.7, unit: 'MHz' }, msg: 'Ez a tükörfrekvencia. A KF-fokozat a középfrekvencián dolgozik.' },
        ],
        explain: 'A KF-fokozat **mindig** a középfrekvencián dolgozik, a keverés irányától és a vett adótól függetlenül: **10,7 MHz körül**. Ez a szuperheterodin elv lényege.',
      },
      {
        id: 'bkf',
        prompt: 'c) Körülbelül mekkora a KF-erősítő és -szűrő sávszélessége (sztereó adás)?',
        hints: ['Egy FM-adás teljes spektrumát kell átengedni: Carson-szabály.', '$B_\\mathrm{KF}\\approx2(\\Delta f+f_m)$', '$2(75+53)$'],
        expected: { kind: 'number', value: 256, unit: 'kHz', tol: 0.03, alt: [250] },
        mistakes: [
          { when: { kind: 'number', value: 180, unit: 'kHz' }, msg: 'Ez monó adásra ($f_m=15\\ \\mathrm{kHz}$) jönne ki. Sztereónál a moduláló jel az MPX-jel, 53 kHz-ig.' },
          { when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'Ez a hangsáv (a) rész). A KF-szűrő a még modulált FM-jelet viszi át.' },
          { when: { kind: 'number', value: 150, unit: 'kHz' }, msg: 'Ez csak $2\\Delta f$. A Carson-képletben a moduláló frekvencia is benne van: $2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 128, unit: 'kHz' }, msg: 'Ez a sáv fele ($\\Delta f+f_m$). A Carson-sáv a vivő két oldalára is kiterjed: $2(\\Delta f+f_m)$.' },
        ],
        explain: `**Képlet:** $B_\\mathrm{KF}\\approx2(\\Delta f+f_m)$

**Behelyettesítés:** $\\Delta f\\mapsto75\\ \\mathrm{kHz}$, $f_m\\mapsto53\\ \\mathrm{kHz}$

**Számolva:** $B_\\mathrm{KF}\\approx256\\ \\mathrm{kHz}\\approx250\\ \\mathrm{kHz}$ ($10{,}7\\ \\mathrm{MHz}\\pm128\\ \\mathrm{kHz}$). A szokásos 10,7 MHz-es kerámia KF-szűrők kb. 150–300 kHz szélesek.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | legalább 15 kHz (hangsáv 30 Hz–15 kHz) |
| b) | 10,7 MHz körül (a KF fix; LO 116 MHz, tükör 126,7 MHz) |
| c) | Carson: $2(75+53)=256\\approx250$ kHz (monóban 180 kHz) |

**Csapda:** a KF nem 105,3 és nem 116 MHz, hanem 10,7 MHz a keverés irányától függetlenül; a KF-sáv nem a hangsáv, hanem egy FM-adás Carson-sávja.`,
  },
  // =====================================================================
  {
    id: 'v26_a5',
    exam: '2025.06.06/1',
    topic: 'v26_radio',
    title: 'Szögmodulált jel „+9”-cel: FM, vivő, kezdőfázis, fázislöket',
    statement: `Egy modulátor az
$$s_m(t)=3\\ \\mathrm{V}\\cdot\\cos(3\\pi t+2)$$
bemenő jel hatására az
$$s_\\mathrm{FM}(t)=5\\ \\mathrm{V}\\cdot\\cos\\bigl(1000\\pi t+9+5\\sin(3\\pi t+2)\\bigr)$$
modulált jelet állítja elő, ahol $t$ **milliszekundumban** értendő.

- a) Miféle modulációról lehet itt szó – és miért?
- b) Mekkora a modulált jel $f_v$ vivőfrekvenciája, és mekkora a $\\varphi_0$ kezdőfázisa? (A mértékegységeket ne feledje!)
- c) Mekkora lesz a modulált jel $\\Phi_D$ fázislökete, ha a bemenő jel amplitúdója duplájára növekszik?`,
    source: '2025.06.06, 1. feladat; ugyanez a két jel (más alkérdésekkel) a 2013.12.16-i elővizsga 6. feladata és a 2026.12.14-i elővizsga FM-feladata (3 sorban szerepel)',
    start: `Hasonlítsd össze a bemenetet és a fázisban álló tagot: a bemenet **koszinusz**, a fázisban **szinusz** van.

- a) Ha a fázisban a bemenet integrálja áll, FM; ha maga a bemenet, PM (fázismoduláció).
- b) A $t$-vel arányos tag a vivő körfrekvenciája; $t$ ms-ban van, ezért 1/ms = kHz. Az állandó tag a vivő kezdőfázisa.
- c) FM-nél a frekvencialöket a bemenő amplitúdóval arányos, $f_m$ nem változik: $\\Phi_D=\\Delta f/f_m$.`,
    steps: [
      {
        id: 'tipus',
        prompt: 'a) Milyen moduláció ez, és miért?',
        hints: ['A bemenet $\\cos(3\\pi t+2)$, a fázisban $\\sin(3\\pi t+2)$ áll. Mi a koszinusz integrálja?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'FM, mert a fázisban a bemenet integrálja áll ($\\cos\\to\\sin$)', correct: true },
            { text: 'PM, mert a fázisban a bemenet áll (szinuszos tag)', why: 'PM-nél maga a bemenet, $\\cos(3\\pi t+2)$ állna a fázisban. Itt $\\sin$ van: ez a bemenet integrálja, tehát FM.' },
            { text: 'AM, mert az amplitúdó 5 V helyett 3 V-tal változik', why: 'A modulált jel amplitúdója állandó (5 V), a moduláló jel a koszinusz **argumentumában** van: szögmoduláció.' },
            { text: 'PM, mert a $+9$ fázistolás a modulációra utal', why: 'A $+9$ a vivő állandó kezdőfázisa, nem a modulációtól függ. Az FM/PM döntés a $\\sin$ tagból jön.' },
          ],
        },
        explain: 'A fázisban $5\\sin(3\\pi t+2)$ áll, ez a $3\\cos(3\\pi t+2)$ bemenet **integráljával** arányos: **FM**. A pillanatnyi frekvencia eltérése $7{,}5\\cos(3\\pi t+2)\\ \\mathrm{kHz}=2{,}5\\ \\mathrm{kHz/V}\\cdot s_m(t)$. A „miért” nélkül az a) nem ér pontot.',
      },
      {
        id: 'fv',
        prompt: 'b) Mekkora a vivőfrekvencia?',
        hints: ['$f_v=\\omega_v/(2\\pi)$, ahol $\\omega_v=1000\\pi\\ \\mathrm{rad/ms}$.', '$1/\\mathrm{ms}=\\mathrm{kHz}$'],
        expected: { kind: 'number', value: 500, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'kHz' }, msg: 'Ez 500 Hz: $t$ ms-ban van, ezért $1/\\mathrm{ms}=\\mathrm{kHz}$, az eredmény 500 kHz.' },
          { when: { kind: 'number', value: 1000, unit: 'kHz' }, msg: 'Elmaradt a $2\\pi$-vel osztás: $f_v=1000\\pi/(2\\pi)$.' },
          { when: { kind: 'number', value: 3141.6, unit: 'kHz' }, msg: 'Ez a körfrekvencia ($1000\\pi$), nem a frekvencia. Oszd el $2\\pi$-vel.' },
        ],
        explain: '**Képlet:** $f_v=\\dfrac{\\omega_v}{2\\pi}$. **Behelyettesítés:** $\\omega_v\\mapsto1000\\pi\\ \\mathrm{rad/ms}$. **Számolva:** $f_v=500\\ \\mathrm{1/ms}=500\\ \\mathrm{kHz}$.',
      },
      {
        id: 'phi0',
        prompt: 'b) Mekkora a vivő kezdőfázisa (radiánban)?',
        hints: ['A koszinusz argumentumának állandó tagja (ami nem a moduláló jelhez tartozik).'],
        expected: { kind: 'number', value: 9, unit: 'rad', tol: 0.01, alt: [2.7168] },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'rad' }, msg: 'A $+2$ a **moduláló** jel kezdőfázisa (a $\\sin(3\\pi t+2)$-ben). A vivőé a $+9$.' },
          { when: { kind: 'number', value: 13.546, unit: 'rad' }, msg: 'Ez a teljes fázis $t=0$-ban ($9+5\\sin2$). A vivő kezdőfázisa csak az állandó tag, $9\\ \\mathrm{rad}$.' },
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'Az 5 a fázislöket (a $\\sin$ előtti szorzó), nem a kezdőfázis.' },
        ],
        explain: '$\\varphi_0=9\\ \\mathrm{rad}$, ami $2\\pi$-vel csökkentve $9-2\\pi=2{,}72\\ \\mathrm{rad}\\approx155{,}7^\\circ$ (mindkettő helyes). A $+9$ nem fázislöket, a löketnél nem kell vele számolni.',
      },
      {
        id: 'fm',
        prompt: 'c) Mekkora a moduláló jel $f_m$ frekvenciája?',
        hints: ['$\\omega_m=3\\pi\\ \\mathrm{rad/ms}$', '$f_m=\\omega_m/(2\\pi)$'],
        expected: { kind: 'number', value: 1.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Elmaradt a $\\pi$: $f_m=3\\pi/(2\\pi)=1{,}5$. (A 3 a bemenet amplitúdója is.)' },
          { when: { kind: 'number', value: 1.5, unit: 'Hz' }, msg: '$t$ ms-ban van, tehát $1{,}5\\ \\mathrm{1/ms}=1{,}5\\ \\mathrm{kHz}$.' },
        ],
        explain: '**Képlet:** $f_m=\\dfrac{\\omega_m}{2\\pi}$. **Behelyettesítés:** $\\omega_m\\mapsto3\\pi\\ \\mathrm{rad/ms}$. **Számolva:** $f_m=1{,}5\\ \\mathrm{kHz}$. Az amplitúdó duplázása ezt nem változtatja.',
      },
      {
        id: 'df2',
        prompt: 'c) Az eredeti frekvencialöket $\\Delta f=7{,}5\\ \\mathrm{kHz}$ ($\\Phi_D=5\\ \\mathrm{rad}$). Mekkora a frekvencialöket kétszeres bemenő amplitúdónál?',
        hints: ['FM-nél a frekvencialöket a bemenő amplitúdóval arányos.'],
        expected: { kind: 'number', value: 15, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7.5, unit: 'kHz' }, msg: 'FM-nél a frekvencialöket a bemenő **amplitúdóval** arányos, tehát duplázódik.' },
          { when: { kind: 'number', value: 30, unit: 'kHz' }, msg: 'Az amplitúdó a duplájára nő, nem a négyszeresére: $2\\cdot7{,}5$.' },
        ],
        explain: '**Képlet:** $\\Delta f\\sim$ bemenő amplitúdó. **Számolva:** $\\Delta f=2\\cdot7{,}5=15\\ \\mathrm{kHz}$.',
      },
      {
        id: 'phid',
        prompt: 'c) Mekkora a fázislöket kétszeres bemenő amplitúdónál?',
        hints: ['$\\Phi_D=\\Delta f/f_m$', '$15/1{,}5$'],
        expected: { kind: 'number', value: 10, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'Ez az eredeti fázislöket. FM-nél $\\Delta f$ az amplitúdóval nő, $f_m$ marad, így $\\Phi_D$ is duplázódik.' },
          { when: { kind: 'number', value: 2.5, unit: 'rad' }, msg: 'Ez akkor jönne ki, ha a bemenet **frekvenciája** duplázódna. Itt az amplitúdó nő.' },
          { when: { kind: 'number', value: 18, unit: 'rad' }, msg: 'A $+9$ kezdőfázist is dupláztad. A kezdőfázis nem fázislöket.' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{\\Delta f}{f_m}$

**Behelyettesítés:** $\\Delta f\\mapsto15\\ \\mathrm{kHz}$, $f_m\\mapsto1{,}5\\ \\mathrm{kHz}$

**Számolva:** $\\Phi_D=10\\ \\mathrm{rad}$ (eredetileg 5 rad). PM-nél is duplázódna, de frekvenciaduplázásra FM-nél feleződne, PM-nél nem változna.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | FM: a fázisban a bemenet integrálja ($\\cos\\to\\sin$) |
| b) | $f_v=1000\\pi/(2\\pi)\\ \\mathrm{1/ms}=500$ kHz; $\\varphi_0=9$ rad ($\\equiv2{,}72$ rad) |
| c) | $\\Delta f=15$ kHz, $f_m=1{,}5$ kHz: $\\Phi_D=10$ rad |

**Csapdák:** a $+9$ a vivő kezdőfázisa, a $+2$ a moduláló jelé; $t$ ms-ban van (500 kHz, nem 500 Hz); a „miért” nélkül az a) nem ér pontot.`,
  },
  // =====================================================================
  {
    id: 'v26_a6',
    exam: '2024.06.21/7',
    topic: 'v26_radio',
    title: 'PM műholdas vétel: 12 GHz, első KF 950 MHz',
    statement: `Adott egy modulált jel időfüggvénye: $s_\\mathrm{out}(t)=5\\cdot\\cos(2\\pi F_ct+\\varphi_c+m(t))$, ahol $m(t)$ a moduláló jel, $F_c=12\\ \\mathrm{GHz}$. Tételezzük fel, hogy ez egy műholdról kibocsátott, földi állomáson vett (downlink) jel.

- a) Adja meg a moduláció típusát!
- b) Adja meg a modulált jel $B$ gyakorlati sávszélességét, ha a frekvencialöket $\\Delta f=9\\ \\mathrm{MHz}$, a moduláló jel sávszélessége $f_m=7\\ \\mathrm{MHz}$!
- c) Milyen keverést választana, hogy az első középfrekvenciát (KF) elérjük ($f_\\mathrm{KF}=950\\ \\mathrm{MHz}$), ha tudjuk, hogy a lekeverni kívánt sáv **felett** egy lokátorsáv (radar) van, **alatta** viszont üres a frekvenciatartomány?
- d) A c) pontnak megfelelően adja meg az első KF, a helyi oszcillátor (LO, Local Oscillator) $f_\\mathrm{LO}$ és a tükörfrekvencia $f_t$ értékét! (Az eredeti feladat ábrát is kér: itt a frekvenciák sorrendjét kérdezzük.)
- e) Miért érdemes az a) pontban megnevezett modulációt választani (előnyök és hátrányok)?`,
    source: '2024.06.21 (2024 tavasz, 3. vizsga), 7. feladat (5 pont); ugyanez 2 sorban: 2025.01.09, 1. feladat (hallgatói füzetmásolat; ott az a) és e) egy alpont, a számok azonosak)',
    start: `Először a jelalakból döntsd el a modulációt (amplitúdó állandó, a fázisban mi áll?), aztán Carson.

- c) A tükröt a keverő után már semmi nem választja le, ezért olyan helyre kell tenni, ahol **nincs** jel. Hol van üres tartomány?
- d) Ebből a keverés iránya, majd $f_\\mathrm{LO}$ és $f_t$ egy-egy KF-nyi lépéssel.
- e) Gondolj a műhold teljesítményerősítőjére és a gyenge downlinkre.`,
    steps: [
      {
        id: 'tipus',
        prompt: 'a) Milyen moduláció ez?',
        hints: ['Az amplitúdó állandó (5). A fázishoz $m(t)$ vagy annak integrálja adódik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'PM, mert a fázishoz közvetlenül $m(t)$ adódik', correct: true },
            { text: 'FM, mert a fázishoz közvetlenül $m(t)$ adódik', why: 'FM-nél a fázisban $m(t)$ **integrálja** állna. Ha maga $m(t)$ áll ott, az fázismoduláció.' },
            { text: 'AM, mert a jel amplitúdója 5', why: 'Az amplitúdó állandó (5), nem függ $m(t)$-től. A moduláló jel a koszinusz argumentumában van.' },
            { text: 'PSK, mert a fázis $\\varphi_c$-vel ugrik', why: 'A $\\varphi_c$ állandó kezdőfázis; $m(t)$ itt általános (analóg) moduláló jel. A típus: PM.' },
          ],
        },
        explain: 'Az amplitúdó állandó, és a fázishoz közvetlenül $m(t)$ adódik (nem az integrálja): **PM, fázismoduláció** (szögmoduláció).',
      },
      {
        id: 'B',
        prompt: 'b) Mekkora a gyakorlati sávszélesség?',
        hints: ['Carson-szabály: $B\\approx2(\\Delta f+f_m)$.', '$2(9+7)$'],
        expected: { kind: 'number', value: 32, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'MHz' }, msg: 'Lemaradt a 2-es szorzó: $B=2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 14, unit: 'MHz' }, msg: 'Ez AM-DSB sávszélessége ($2f_m$) lenne. Szögmodulációnál a löket is számít: Carson.' },
          { when: { kind: 'number', value: 18, unit: 'MHz' }, msg: 'Ez csak $2\\Delta f$. Carson: $2(\\Delta f+f_m)$.' },
        ],
        explain: '**Képlet:** $B\\approx2(\\Delta f+f_m)$. **Behelyettesítés:** $\\Delta f\\mapsto9\\ \\mathrm{MHz}$, $f_m\\mapsto7\\ \\mathrm{MHz}$. **Számolva:** $B\\approx32\\ \\mathrm{MHz}$.',
      },
      {
        id: 'keveres',
        prompt: 'c) Milyen keverést választana?',
        hints: ['A tükör a keverés után pontosan a KF-re kerül. Hol nincs erős jel, ami odakerülhetne?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Alsó keverést: a tükör így az üres, alsó tartományba esik', correct: true },
            { text: 'Felső keverést: a lokátorsávban nincs érdemi adás', why: 'Ez a 2025.01.09-i füzetmegoldás hibája. A radar nagyon **erős** adó, a tükre egyenesen a KF-re kerülne. A tükröt az üres tartományba kell tenni.' },
            { text: 'Mindegy, a KF-szűrő a tükröt is elnyomja', why: 'A tükör a keverés után pontosan a KF-re esik, ott már nem választható le. Csak a keverő előtt lehet elnyomni.' },
            { text: 'Felső keverést, mert az LO úgy távolabb van a lokátortól', why: 'Nem az LO, hanem a **tükör** helye számít. Felső keverésnél a tükör (13,9 GHz) a lokátorsávba esne.' },
          ],
        },
        explain: 'Fölötte a lokátor nagy teljesítménnyel ad, alatta üres a sáv ⇒ a tükör legyen **alul** ⇒ **alsó keverés** ($f_\\mathrm{LO}<F_c$). A valódi Ku-sávú LNB-k (Low-Noise Block) is alsó keverést használnak.',
      },
      {
        id: 'lo',
        prompt: 'd) Mekkora az LO frekvenciája?',
        hints: ['Alsó keverés: $f_\\mathrm{LO}=F_c-f_\\mathrm{KF}$.', '$12-0{,}95$ GHz'],
        expected: { kind: 'number', value: 11.05, unit: 'GHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 12.95, unit: 'GHz' }, msg: 'Ez a felső keveréses LO (a füzetmegoldás hibája). Alsó keverést választottunk: $12-0{,}95$.' },
          { when: { kind: 'number', value: 10.1, unit: 'GHz' }, msg: 'Ez a tükör (két KF-nyire). Az LO egy KF-nyire van a jel alatt.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{LO}=F_c-f_\\mathrm{KF}$. **Behelyettesítés:** $F_c\\mapsto12\\ \\mathrm{GHz}$, $f_\\mathrm{KF}\\mapsto0{,}95\\ \\mathrm{GHz}$. **Számolva:** $f_\\mathrm{LO}=11{,}05\\ \\mathrm{GHz}$.',
      },
      {
        id: 'tukor',
        prompt: 'd) Mekkora a tükörfrekvencia?',
        hints: ['Alsó keverés: $f_t=F_c-2f_\\mathrm{KF}$.', '$12-2\\cdot0{,}95$'],
        expected: { kind: 'number', value: 10.1, unit: 'GHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 13.9, unit: 'GHz' }, msg: 'Ez a felső keveréses tükör (a füzetmegoldás hibája) – éppen a lokátorsávba esne. Alsó keverésnél: $12-1{,}9$.' },
          { when: { kind: 'number', value: 11.05, unit: 'GHz' }, msg: 'Ez az LO. A tükör még egy KF-fel lejjebb van.' },
        ],
        explain: '**Képlet:** $f_t=F_c-2f_\\mathrm{KF}$. **Behelyettesítés:** $F_c\\mapsto12\\ \\mathrm{GHz}$, $f_\\mathrm{KF}\\mapsto0{,}95\\ \\mathrm{GHz}$. **Számolva:** $f_t=10{,}1\\ \\mathrm{GHz}$, az üres tartományban.',
      },
      {
        id: 'abra',
        prompt: 'd) (Az ábra helyett) Milyen sorrendben következnek a frekvenciatengelyen alulról felfelé?',
        hints: ['KF 0,95 GHz, tükör 10,1 GHz, LO 11,05 GHz, jel 12 GHz; a lokátorsáv a jel fölött.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'KF (0,95) < tükör (10,1) < LO (11,05) < jel (12) < lokátorsáv', correct: true },
            { text: 'KF (0,95) < LO (11,05) < tükör (10,1) < jel (12) < lokátorsáv', why: 'Alsó keverésnél a tükör az LO **alatt** van, a jel tükörképe az LO-ra: $10{,}1<11{,}05<12$.' },
            { text: 'KF (0,95) < jel (12) < LO (12,95) < lokátorsáv, benne a tükör (13,9)', why: 'Ez a felső keverés képe: a tükör a lokátorsávba esik. Éppen ezt kerüljük alsó keveréssel.' },
            { text: 'tükör (0,95) < LO (11,05) < jel (12) < lokátorsáv', why: 'A 0,95 GHz a KF, nem a tükör. A tükör a jeltől két KF-nyire, 10,1 GHz-en van.' },
          ],
        },
        explain: 'Az LO a jel alatt egy KF-nyire, a tükör az LO alatt még egy KF-nyire: tükör 10,1 – LO 11,05 – jel 12 GHz, a lokátorsáv fölöttük, a KF (0,95 GHz) messze lent. A tükör az üres tartományba esik.',
      },
      {
        id: 'elony',
        prompt: 'e) Melyik a szögmoduláció (PM) fő előnye a műholdas downlinken?',
        hints: ['A műhold teljesítményerősítője (TWTA, Travelling-Wave Tube Amplifier) telítésben a leghatékonyabb.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Állandó burkoló: az erősítő telítésben, jó hatásfokkal mehet', correct: true },
            { text: 'Kisebb sávszélesség, mint AM-DSB-vel', why: 'Fordítva: a PM a **hátránya** a nagy sáv (32 MHz egy 7 MHz-es jelhez, AM-DSB-vel 14 MHz lenne).' },
            { text: 'Egyszerűbb demodulátor, mint az AM burkolódetektora', why: 'A PM demodulátora (koherens vagy PLL) bonyolultabb: ez hátrány.' },
            { text: 'Nincs küszöbjelenség kis vett jelnél', why: 'Éppen a szögmodulációnak van küszöbjelensége: kis vett jelnél a kimeneti jel-zaj viszony hirtelen leromlik.' },
          ],
        },
        explain: `| előny | hátrány |
|---|---|
| állandó burkoló: telített, jó hatásfokú erősítő, a nemlinearitás nem torzít | nagy sávszélesség (32 MHz vs. AM-DSB 14 MHz) |
| az amplitúdózajt a határoló levágja; sávért cserébe jobb jel-zaj viszony | küszöbjelenség |
| a gyenge downlinkhez jó csere (sáv van, teljesítmény kevés) | bonyolultabb demodulátor (koherens, PLL) |`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | PM: a fázisban maga $m(t)$ áll |
| b) | $B\\approx2(9+7)=32$ MHz |
| c) | alsó keverés: a tükör az üres, alsó tartományba esik |
| d) | KF 950 MHz, $f_\\mathrm{LO}=11{,}05$ GHz, $f_t=10{,}1$ GHz |
| e) | előny: állandó burkoló, zajtűrés; hátrány: nagy sáv, küszöb, bonyolult demodulátor |

**A 2025.01.09-i füzetmegoldás hibája:** felső keverést választott ($f_\\mathrm{LO}=12{,}95$, $f_t=13{,}9$ GHz), mondván a lokátorsávban „nem ad senki semmi érdekeset”. A radar erős adó, a tükre a KF-re kerülne: a tükröt az **üres** tartományba kell tenni.`,
  },
  // =====================================================================
  {
    id: 'v26_a7',
    exam: '2025.06.13/1',
    topic: 'v26_radio',
    title: 'Modulált jel az oszcilloszkópon (2-FSK)',
    statement: `Egy digitális átviteli rendszer egy közbenső analóg pontján oszcilloszkóppal mérik a jelet. Vízszintes felbontás: $T_\\mathrm{div}=1{,}666\\ \\mathrm{ms/osztás}$ ($=1/600\\ \\mathrm{s}$), függőleges felbontás: $0{,}5\\ \\mathrm{V/osztás}$. A képernyő 20 vízszintes osztás.

**A kép leírása** (a fotóról lemérve): a jel szinuszos, csúcsértéke végig $\\pm4$ osztás; a fázis a váltásoknál folytonos (nincs ugrás); a váltások osztásvonalra esnek.

| szakasz | osztás | periódusok száma |
|---|---|---|
| 1. (ritka) | 0–4 | 8 |
| 2. (sűrű) | 4–16 | 36 |
| 3. (ritka) | 16–20 | 8 |

- a) Milyen modulációról lehet szó? Adja meg a vivő frekvenciáját is!
- b) Van-e a jelnek frekvencialökete? Ha igen, határozza meg, ha nincs, indokolja meg, miért nincs!
- c) Van-e a jelnek fázislökete? Ha igen, határozza meg, ha nincs, indokolja meg, miért nincs!
- d) Mekkora lehetett az $R_s$ szimbólumsebesség?
- e) Adjon jó becslést a modulált jel $B$ gyakorlati sávszélességére!

**Feltevések** (a kép önmagában nem dönti el): a legrövidebb állandó frekvenciájú szakasz pontosan egy szimbólum; a fázislökethez és a sávszélességhez a moduláló bitjel alapharmonikusával számolunk, $f_m=R_s/2$ (a 0101… sorozat).`,
    source: '2025.06.13, 1. feladat (pontszám a fotón nem látszik); a képet a fotóról pixelpontosan mértük le (8 + 36 + 8 = 52 periódus; az átirat „37–38”-as becslése téves)',
    start: `Olvasd le szakaszonként: hány periódus esik hány osztásra, és az osztásokat váltsd át időre ($1{,}666\\ \\mathrm{ms}$/osztás). Frekvencia = periódusszám / idő.

- a) Állandó amplitúdó, két frekvencia, folytonos fázis, digitális rendszer: milyen billentyűzés? A vivő a két frekvencia átlaga.
- b) A löket a két frekvencia különbségének fele.
- d) A legrövidebb állandó szakasz egy szimbólum (feltevés), a középső ennek a háromszorosa.
- c) és e) $f_m=R_s/2$-vel: $\\Phi_D=\\Delta f/f_m$, Carson.`,
    steps: [
      {
        id: 'f0',
        prompt: 'Mekkora a ritka szakasz $f_0$ frekvenciája?',
        hints: ['A ritka szakasz 4 osztás, benne 8 periódus.', 'Idő: $4\\cdot1{,}666\\ \\mathrm{ms}=6{,}66\\ \\mathrm{ms}$', '$f_0=8/6{,}66\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 1200, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.2, unit: 'Hz' }, msg: 'Az idő ms-ban van: $8/6{,}66\\ \\mathrm{ms}=1{,}2\\ \\mathrm{kHz}=1200\\ \\mathrm{Hz}$.' },
          { when: { kind: 'number', value: 2, unit: 'Hz' }, msg: 'Ez a periódus/osztás (2). Az osztást át kell váltani időre: $1{,}666\\ \\mathrm{ms}$.' },
          { when: { kind: 'number', value: 4800, unit: 'Hz' }, msg: 'Egy osztás 1,666 ms, nem 1/4 ennyi. $8/(4\\cdot1{,}666\\ \\mathrm{ms})$.' },
        ],
        explain: '**Képlet:** $f_0=\\dfrac{\\text{periódus}}{\\text{idő}}$. **Behelyettesítés:** $8$ periódus, $4\\cdot1{,}666=6{,}66\\ \\mathrm{ms}$. **Számolva:** $f_0\\approx1200\\ \\mathrm{Hz}$.',
      },
      {
        id: 'f1',
        prompt: 'Mekkora a sűrű szakasz $f_1$ frekvenciája?',
        hints: ['12 osztás, 36 periódus.', '$f_1=36/(12\\cdot1{,}666\\ \\mathrm{ms})=36/20\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 1800, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.8, unit: 'Hz' }, msg: 'Az idő ms-ban van: $36/20\\ \\mathrm{ms}=1800\\ \\mathrm{Hz}$.' },
          { when: { kind: 'number', value: 5400, unit: 'Hz' }, msg: 'A 36 periódus 12 osztásra esik, nem 4-re: $36/20\\ \\mathrm{ms}$.' },
        ],
        explain: '**Képlet:** $f_1=\\dfrac{\\text{periódus}}{\\text{idő}}$. **Behelyettesítés:** $36$ periódus, $12\\cdot1{,}666=20{,}0\\ \\mathrm{ms}$. **Számolva:** $f_1\\approx1800\\ \\mathrm{Hz}$.',
      },
      {
        id: 'tipus',
        prompt: 'a) Milyen modulációról lehet szó?',
        hints: ['Amplitúdó állandó (2 V), két frekvencia között vált, a fázis folytonos, a rendszer digitális.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Folytonos fázisú bináris FSK (2-FSK)', correct: true },
            { text: 'BPSK (bináris fázisbillentyűzés), mert két állapot között vált', why: 'PSK-nál a frekvencia állandó, a fázis ugrik. Itt fázisugrás nincs, a periódusidő változik.' },
            { text: 'MSK (minimális löketű FSK)', why: 'MSK-hoz $\\Delta f=R_s/4=37{,}5\\ \\mathrm{Hz}$ kellene ($h=0{,}5$); itt $h=2\\Delta fT_s=4$.' },
            { text: 'Analóg FM szinuszos moduláló jellel', why: 'A frekvencia nem folyamatosan változik, hanem két érték között billen, egy digitális rendszerben: ez frekvenciabillentyűzés.' },
          ],
        },
        explain: 'Állandó amplitúdó ($4\\cdot0{,}5=2\\ \\mathrm{V}$), két frekvencia között billegő, folytonos fázisú jel egy digitális rendszerben: **2-FSK** (Frequency Shift Keying, frekvenciabillentyűzés).',
      },
      {
        id: 'fv',
        prompt: 'a) Mekkora a vivőfrekvencia?',
        hints: ['A vivő a két billentyűzött frekvencia közepén van.', '$f_v=(f_0+f_1)/2$'],
        expected: { kind: 'number', value: 1500, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3000, unit: 'Hz' }, msg: 'Elmaradt a 2-vel osztás: a vivő a két frekvencia **átlaga**.' },
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez a két frekvencia különbsége. A vivő az átlaguk.' },
          { when: { kind: 'number', value: 1200, unit: 'Hz' }, msg: 'Ez csak a ritka szakasz frekvenciája. FSK-nál a vivő a két frekvencia közepe.' },
        ],
        explain: '**Képlet:** $f_v=\\dfrac{f_0+f_1}{2}$. **Behelyettesítés:** $f_0\\mapsto1200\\ \\mathrm{Hz}$, $f_1\\mapsto1800\\ \\mathrm{Hz}$. **Számolva:** $f_v=1500\\ \\mathrm{Hz}$.',
      },
      {
        id: 'df',
        prompt: 'b) Mekkora a frekvencialöket?',
        hints: ['A löket a vivőtől való legnagyobb eltérés.', '$\\Delta f=|f_1-f_0|/2$'],
        expected: { kind: 'number', value: 300, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez a teljes különbség. A löket a vivőtől mért eltérés: a különbség **fele**.' },
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Van löket: FSK-nál a frekvencia a vivő körül $\\pm\\Delta f$-fel billen.' },
        ],
        explain: '**Képlet:** $\\Delta f=\\dfrac{|f_1-f_0|}{2}$. **Behelyettesítés:** $f_1\\mapsto1800\\ \\mathrm{Hz}$, $f_0\\mapsto1200\\ \\mathrm{Hz}$. **Számolva:** **van**, $\\Delta f=300\\ \\mathrm{Hz}$.',
      },
      {
        id: 'ts',
        prompt: 'd) Miért 4 osztás (6,66 ms) a szimbólumidő?',
        hints: ['Nézd meg a három szakasz hosszát: 4, 12, 4 osztás.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A legrövidebb állandó szakasz 4 osztás, a 12-es ennek háromszorosa', correct: true },
            { text: 'A leghosszabb állandó szakasz (12 osztás) az egy szimbólum', why: 'Akkor a két szélső szakasz csak harmad szimbólum lenne. A középső 12 osztás inkább három egyforma szimbólum egymás után.' },
            { text: 'Egy periódus egy szimbólum ($T_s=1/f_0$)', why: 'Egy szimbólum alatt sok vivőperiódus van (itt 8, illetve 12). A szimbólum az állandó frekvenciájú szakasz.' },
            { text: 'A teljes képernyő (20 osztás) egy szimbólum', why: 'A képen három frekvenciaváltás nélküli szakasz van, egy szimbólum nem válthat frekvenciát közben.' },
          ],
        },
        explain: 'A legrövidebb állandó frekvenciájú szakasz 4 osztás: $T_s=4\\cdot1{,}666=6{,}66\\ \\mathrm{ms}$, a bitsor **0 1 1 1 0**. (A képből szigorúan csak $T_s\\le4$ osztás következik; 300 vagy 600 Bd is lehetne egyforma szomszédos bitekkel, ezért ez feltevés – a legegyszerűbb, a képet teljesen magyarázó érték.)',
      },
      {
        id: 'rs',
        prompt: 'd) Mekkora a szimbólumsebesség?',
        hints: ['$R_s=1/T_s$', '$1/6{,}66\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 150, unit: 'Bd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'Bd' }, msg: 'A 12 osztásos szakaszt vetted egy szimbólumnak. Az három egyforma szimbólum; a legrövidebb (4 osztás) az egy szimbólum.' },
          { when: { kind: 'number', value: 600, unit: 'Bd' }, msg: 'Ez egy osztás reciproka. A szimbólum 4 osztás hosszú.' },
          { when: { kind: 'number', value: 30, unit: 'Bd' }, msg: 'Ez a teljes képernyő (20 osztás) reciproka. Egy szimbólum 4 osztás.' },
        ],
        explain: '**Képlet:** $R_s=\\dfrac{1}{T_s}$, $T_s=4T_\\mathrm{div}$. **Behelyettesítés:** $T_\\mathrm{div}\\mapsto1{,}666\\ \\mathrm{ms}$. **Számolva:** $R_s\\approx150\\ \\mathrm{Bd}$. Szimbólumonként $f_0T_s=8$ és $f_1T_s=12$ egész periódus: ezért folytonos a fázis.',
      },
      {
        id: 'phid',
        prompt: 'c) Van-e fázislöket? Ha igen, mekkora ($f_m=R_s/2$-vel)?',
        hints: ['Az FSK digitális FM: a fázis a frekvenciaeltérés integrálja, tehát van fázislöket.', '$\\Phi_D=\\Delta f/f_m$, $f_m=R_s/2=75\\ \\mathrm{Hz}$', '$300/75$'],
        expected: { kind: 'number', value: 4, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Van: az FSK digitális FM, a fázis a frekvenciaeltérés integrálja. Fázis**ugrás** nincs, de fázis**löket** van.' },
          { when: { kind: 'number', value: 2, unit: 'rad' }, msg: 'Ez $f_m=R_s=150\\ \\mathrm{Hz}$-cel jönne ki. A feltevés szerint $f_m=R_s/2=75\\ \\mathrm{Hz}$ (a 0101… sorozat alapharmonikusa).' },
          { when: { kind: 'number', value: 0.25, unit: 'rad' }, msg: 'Fordítva osztottál: $\\Phi_D=\\Delta f/f_m=300/75$.' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{\\Delta f}{f_m}$, $f_m=\\dfrac{R_s}{2}$

**Behelyettesítés:** $\\Delta f\\mapsto300\\ \\mathrm{Hz}$, $R_s\\mapsto150\\ \\mathrm{Bd}$ ($f_m=75\\ \\mathrm{Hz}$)

**Számolva:** **van**, $\\Phi_D=4\\ \\mathrm{rad}$. Egy szimbólum alatt a fázis a vivőhöz képest $2\\pi\\Delta fT_s=4\\pi\\ \\mathrm{rad}$-ot fordul ($h=4$); hosszú egyforma bitsorozatnál korlátlanul nő, ezért a fázislöket adatfüggő.`,
      },
      {
        id: 'B',
        prompt: 'e) Mekkora a gyakorlati sávszélesség ($f_m=R_s/2$-vel)?',
        hints: ['Carson: $B\\approx2(\\Delta f+f_m)$', '$2(300+75)$'],
        expected: { kind: 'number', value: 750, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 900, unit: 'Hz' }, msg: 'Ez $f_m=R_s$ konvencióval jönne ki ($2(300+150)$). A feltevés $f_m=R_s/2=75\\ \\mathrm{Hz}$ – vizsgán írd le, mivel számoltál.' },
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez csak $2\\Delta f$. Carson: $2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 375, unit: 'Hz' }, msg: 'Lemaradt a 2-es szorzó: $B=2(\\Delta f+f_m)$.' },
        ],
        explain: '**Képlet:** $B\\approx2(\\Delta f+f_m)$. **Behelyettesítés:** $\\Delta f\\mapsto300\\ \\mathrm{Hz}$, $f_m\\mapsto75\\ \\mathrm{Hz}$. **Számolva:** $B\\approx750\\ \\mathrm{Hz}$.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | folytonos fázisú 2-FSK, $f_0\\approx1200$ Hz, $f_1\\approx1800$ Hz, $A=2$ V; $f_v=1500$ Hz |
| b) | van: $\\Delta f=300$ Hz |
| c) | van: $\\Phi_D=\\Delta f/f_m=300/75=4$ rad |
| d) | $T_s=4$ osztás $=6{,}66$ ms ⇒ $R_s\\approx150$ Bd (bitsor 0 1 1 1 0) |
| e) | Carson: $B\\approx2(300+75)=750$ Hz |

**Csapdák:** nem PSK (nincs fázisugrás) és nem MSK ($h=4$); az idő ms-ban van; a szimbólum a **legrövidebb** állandó szakasz; $f_m$ konvenciója ($R_s/2$ vagy $R_s$) számít, írd le.`,
  },
  // =====================================================================
  {
    id: 'v26_a8',
    exam: '2024.06.14/4',
    topic: 'v26_radio',
    title: 'AM: s = [2 + x(t)]·cos(2πFt), modulációs mélység, csúcstényező',
    statement: `Egy analóg modulátor kimenetén az
$$x(t)=\\cos\\left(2\\pi ft-\\tfrac{\\pi}{4}\\right)+\\cos\\left(2\\pi ft+\\tfrac{\\pi}{4}\\right)$$
moduláló jel hatására az $s(t)=[2+x(t)]\\cdot\\cos(2\\pi Ft)$ jel jelenik meg, ahol $F=900\\ \\mathrm{kHz}$, $f=2\\ \\mathrm{kHz}$.

- a) Adja meg a moduláció pontos típusát! Milyen módokon demodulálható az $s$ jel?
- b) Határozza meg a modulált jel $m$ modulációs mélységét!
- c) Határozza meg az $x$ jel $CF$ csúcstényezőjét (crest factor: csúcsérték / effektív érték)!`,
    source: '2024.06.14 (2024 tavasz, 2. vizsga), 4. feladat (3 pont)',
    start: `Először egyszerűsítsd $x(t)$-t: a két koszinusz **azonos frekvenciájú**, csak a fázisuk tér el, tehát az összegük egyetlen 2 kHz-es koszinusz. Ennek az $X$ amplitúdója kell mindenhez.

- a) $s(t)=[U_0+x(t)]\\cos(2\\pi Ft)$ alak: milyen AM ez, van-e vivő, előjelet vált-e a burkoló?
- b) $m=X/U_0$.
- c) Tiszta szinusz: $X_\\mathrm{eff}=X/\\sqrt2$, $CF=X/X_\\mathrm{eff}$.`,
    steps: [
      {
        id: 'X',
        prompt: 'Mekkora az $x(t)$ jel $X$ amplitúdója (csúcsértéke)?',
        hints: [
          '$\\cos(\\alpha-\\beta)+\\cos(\\alpha+\\beta)=2\\cos\\beta\\cos\\alpha$',
          '$\\beta=\\pi/4$: $X=2\\cos(\\pi/4)$',
        ],
        expected: { kind: 'number', value: 1.4142, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez csak azonos fázisú tagoknál lenne így. A két tag fázisa $\\pi/2$-vel eltér: $X=2\\cos(\\pi/4)=\\sqrt2$. Ez nem kéthangú jel.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A két tag nem ellenfázisú (az $\\pi$ eltérés lenne), csak $\\pi/2$-vel tér el: $X=\\sqrt2$.' },
        ],
        explain: '**Képlet:** $\\cos(\\alpha-\\beta)+\\cos(\\alpha+\\beta)=2\\cos\\beta\\cos\\alpha$. **Behelyettesítés:** $\\alpha\\mapsto2\\pi ft$, $\\beta\\mapsto\\pi/4$. **Számolva:** $x(t)=\\sqrt2\\cos(2\\pi\\cdot2\\ \\mathrm{kHz}\\cdot t)$, $X=\\sqrt2\\approx1{,}414$.',
      },
      {
        id: 'tipus',
        prompt: 'a) Mi a moduláció pontos típusa?',
        hints: ['$s(t)=[2+\\sqrt2\\cos(2\\pi ft)]\\cos(2\\pi Ft)$: van-e benne vivő? Hány oldalsáv?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'AM-DSB vivővel (hagyományos AM): 898, 900, 902 kHz', correct: true },
            { text: 'AM-DSB-SC (elnyomott vivőjű): 898 és 902 kHz', why: 'A $2\\cos(2\\pi Ft)$ tag maga a vivő, 900 kHz-en. Vivő nélkül $s=x(t)\\cos(2\\pi Ft)$ lenne.' },
            { text: 'AM-SSB (egyoldalsávos): 900 és 902 kHz', why: 'Egy valós koszinusszal szorozva mindkét oldalsáv megjelenik ($F\\pm f$). SSB-hez Hilbert-transzformált vagy oldalsávszűrő kellene.' },
            { text: 'Kéthangú AM: 898, 899, 900, 901, 902 kHz', why: 'A két tag frekvenciája **azonos** ($f$), csak fázisuk tér el: egyetlen 2 kHz-es hang.' },
          ],
        },
        explain: '$s(t)=[2+\\sqrt2\\cos(2\\pi ft)]\\cos(2\\pi Ft)$: a vivő amplitúdója a jellel arányosan változik, a vivő is jelen van, két oldalsávval: **AM-DSB vivővel** (Amplitude Modulation, Double Sideband). Spektrum: 898 kHz (0,707), 900 kHz (2), 902 kHz (0,707).',
      },
      {
        id: 'demod',
        prompt: 'a) Milyen módokon demodulálható az $s$ jel?',
        hints: ['A burkoló $2+x(t)$ legkisebb értéke $2-\\sqrt2=0{,}59$. Vált-e előjelet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Burkolódetektorral is és koherens (szinkron) demodulátorral is', correct: true },
            { text: 'Csak koherens demodulátorral, mert van vivő', why: 'A koherens demodulátor működik, de mivel a burkoló sosem negatív ($m<1$), az egyszerű burkolódetektor is.' },
            { text: 'Csak burkolódetektorral', why: 'A koherens (szinkron) demodulátor minden AM-fajtát demodulál, ezt is.' },
            { text: 'Csak frekvenciadiszkriminátorral', why: 'Ez FM-hez való. Itt az amplitúdó hordozza az információt.' },
          ],
        },
        explain: 'A burkoló $2+x(t)\\ge2-\\sqrt2=0{,}59>0$, sosem vált előjelet ($m<1$): **burkolódetektor** (dióda + RC) és **koherens (szinkron) demodulátor** is jó. Túlmodulálásnál ($m>1$) csak a koherens működne.',
      },
      {
        id: 'm',
        prompt: 'b) Mekkora a modulációs mélység?',
        hints: ['$m=\\max|x(t)|/U_0=X/U_0$, ahol $U_0=2$ a vivőt adó egyenszint.', '$m=\\sqrt2/2$'],
        expected: { kind: 'number', value: 0.7071, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez $X=2$-vel jönne ki, de a két tag nem azonos fázisú: $X=\\sqrt2$, így $m=\\sqrt2/2$.' },
          { when: { kind: 'number', value: 1.4142, unit: '' }, msg: 'Fordítva osztottál: $m=X/U_0=\\sqrt2/2$, nem $U_0/X$. (Vagy csak $X$-et adtad meg.)' },
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez $1/U_0$: a két koszinusz összegének amplitúdója $\\sqrt2$, nem 1.' },
        ],
        explain: '**Képlet:** $m=\\dfrac{X}{U_0}$. **Behelyettesítés:** $X\\mapsto\\sqrt2$, $U_0\\mapsto2$. **Számolva:** $m=0{,}707=70{,}7\\ \\%$.',
      },
      {
        id: 'cf',
        prompt: 'c) Mekkora az $x$ jel csúcstényezője?',
        hints: ['$x$ tiszta szinusz: $X_\\mathrm{eff}=X/\\sqrt2=1$.', '$CF=X/X_\\mathrm{eff}$'],
        expected: { kind: 'number', value: 1.4142, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez az effektív érték ($X/\\sqrt2$). A csúcstényező a csúcs és az effektív érték **aránya**.' },
          { when: { kind: 'number', value: 3.01, unit: '' }, msg: 'Ez a csúcstényező dB-ben. Arányszámként $\\sqrt2\\approx1{,}41$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a csúcsérték négyzete (vagy a hibás $X=2$). $CF=X/X_\\mathrm{eff}=\\sqrt2/1$.' },
        ],
        explain: '**Képlet:** $CF=\\dfrac{X}{X_\\mathrm{eff}}$, $X_\\mathrm{eff}=\\dfrac{X}{\\sqrt2}$. **Behelyettesítés:** $X\\mapsto\\sqrt2$. **Számolva:** $X_\\mathrm{eff}=1$, $CF=\\sqrt2\\approx1{,}41$ (3,01 dB) – minden szinuszra ennyi. A kérdés az $x$-re vonatkozik, nem az $s$-re.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| előkészítés | $x=\\sqrt2\\cos(2\\pi\\cdot2\\ \\mathrm{kHz}\\cdot t)$ |
| a) | AM-DSB vivővel (898, 900, 902 kHz); burkolódetektor ($m<1$) vagy koherens demodulátor |
| b) | $m=\\sqrt2/2\\approx0{,}707$ |
| c) | $CF=\\sqrt2/1\\approx1{,}41$ |

**Csapda:** nem kéthangú jel; a két tag azonos frekvenciájú, fázisuk tér el, ezért $X=\\sqrt2$, nem 2.`,
  },
  // =====================================================================
  {
    id: 'v26_a9',
    exam: '2025.01.09/5',
    topic: 'v26_radio',
    title: 'AM-DSB vétel: Kossuth rádió, kétutas terjedés, 0,04 mV',
    statement: `Antennával utazva a Kossuth rádió AM-DSB (amplitúdómodulált, kétoldalsávos, vivős) jelét veszi. Azt tapasztalja, hogy az adótoronytól távolodva $r_0=75\\ \\mathrm{km}$-re van az adótoronyból kisugárzott térerősség **utolsó** maximuma.

- a) Az adótoronytól milyen távol van a térerősség ezt megelőző $r_1$ maximuma?
- b) Hányszorosa az előző feladatrészben kiszámolt távolságban a vett jel teljesítménye a 75 km-en vett teljesítménynek?
- c) Az autóban lévő mérőberendezés szerint 0,04 mV a vett jel csúcsértéke az adótól 75 km-re. Feltételezve, hogy a modulációs mélység $m=100\\ \\%$, mekkora az oldalsávok amplitúdója?

**Feltevés:** a tárgy kétutas (sík föld feletti) modellje, tökéletes földreflexióval ($\\Gamma=-1$): $E_r/E_0=2\\left|\\sin\\dfrac{2\\pi h_Th_R}{\\lambda r}\\right|$, ahol $E_0\\sim1/r$ a szabadtéri térerősség; „maximum” = az $E_r/E_0$ tényező maximuma.`,
    source: '2025.01.09, 5. feladat (hallgatói füzetmásolat, a füzet megoldása mindhárom részben hibás); a bevezető mondatból kimaradt távolság (75 km) a b)–c) alapján betoldva, a „mérőberendezés” bizonytalan olvasat',
    start: `A kétutas modellben a maximumok **nem egyenközűek**: ahol a szinusz argumentuma $\\pi/2,\\ 3\\pi/2,\\ 5\\pi/2,\\ldots$ Mivel az argumentum $1/r$-rel arányos, a maximumok helye $r_k=r_0/(2k+1)$.

- a) Az utolsó (legtávolabbi) maximum $k=0$, az azt megelőző (közelebbi) $k=1$.
- b) Mindkét helyen $E_r=2E_0$, a különbséget csak $E_0\\sim1/r$ adja, és $P\\sim E^2$.
- c) AM: a csúcs $A(1+m)$, egy oldalsáv $mA/2$.`,
    steps: [
      {
        id: 'hely',
        prompt: 'a) Hol vannak a kétutas térerősség maximumai?',
        hints: ['A maximum feltétele: $\\dfrac{2\\pi h_Th_R}{\\lambda r}=(2k+1)\\dfrac{\\pi}{2}$. Rendezd $r$-re.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$r_k=r_0/(2k+1)$: 75, 25, 15, … km', correct: true },
            { text: 'Egyenközűen, $\\lambda/2$ távolságonként', why: 'Ez a füzetmegoldás hibája (277,78 m-es lépés a 540 kHz-ből). A szinusz argumentuma $1/r$-rel arányos, ezért a maximumok nem egyenközűek.' },
            { text: '$r_k=r_0/(k+1)$: 75, 37,5, 25, … km', why: 'A $r_0/2=37{,}5$ km-en a szinusz argumentuma $\\pi$: ott **minimum** (kioltás) van. A maximumok a páratlan többszörösöknél vannak.' },
            { text: '$r_k=(2k+1)\\,r_0$: 75, 225, 375, … km', why: 'Az utolsó maximumon túl ($r>r_0$) nincs több maximum, a tér monoton csökken. Az előzők az adóhoz közelebb vannak.' },
          ],
        },
        explain: 'Maximum: $\\dfrac{2\\pi h_Th_R}{\\lambda r}=(2k+1)\\dfrac{\\pi}{2}$ ⇒ $r_k=\\dfrac{4h_Th_R}{\\lambda(2k+1)}=\\dfrac{r_0}{2k+1}$. Az utolsó maximum $k=0$, a frekvencia nem is kell.',
      },
      {
        id: 'r1',
        prompt: 'a) Milyen messze van az adótól a megelőző maximum?',
        hints: ['$k=1$: $r_1=r_0/3$'],
        expected: { kind: 'number', value: 25, unit: 'km', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 74.722, unit: 'km' }, msg: 'Ez a füzetmegoldás: $75\\ \\mathrm{km}-\\lambda/2$. A kétutas maximumok nem egyenközűek: $r_1=r_0/3$.' },
          { when: { kind: 'number', value: 37.5, unit: 'km' }, msg: 'A $r_0/2$-n a szinusz argumentuma $\\pi$: ott **minimum** (kioltás) van. A következő maximum $3\\pi/2$-nél, $r_0/3$-nál.' },
          { when: { kind: 'number', value: 225, unit: 'km' }, msg: 'A megelőző maximum az adóhoz **közelebb** van: $r_0/3$, nem $3r_0$.' },
          { when: { kind: 'number', value: 31, unit: 'km' }, msg: 'Ez az $1/r$-rel szorzott teljes térerősség maximuma ($\\operatorname{tg}x=-x$). A vizsga az interferenciatényező maximumát kéri: $r_0/3$.' },
        ],
        explain: '**Képlet:** $r_k=\\dfrac{r_0}{2k+1}$. **Behelyettesítés:** $r_0\\mapsto75\\ \\mathrm{km}$, $k\\mapsto1$. **Számolva:** $r_1=25\\ \\mathrm{km}$ (köztük, 37,5 km-en minimum van).',
      },
      {
        id: 'P',
        prompt: 'b) Hányszorosa a vett teljesítmény 25 km-en a 75 km-esnek?',
        hints: ['Mindkettő maximum: $E_r=2E_0$, és $E_0\\sim1/r$, $P\\sim E^2$.', '$P(r_1)/P(r_0)=(r_0/r_1)^2$', '$(75/25)^2$'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a **térerősség** aránya. A teljesítmény a térerősség négyzetével arányos.' },
          { when: { kind: 'number', value: 1.0074, unit: '' }, msg: 'Ez a füzetmegoldás hibás aránya ($75/74{,}72$ négyzete). A megelőző maximum 25 km-en van, nem 277 m-rel közelebb.' },
          { when: { kind: 'number', value: 9.54, unit: '' }, msg: 'Ez az arány dB-ben. Arányszámként 9.' },
          { when: { kind: 'number', value: 81, unit: '' }, msg: 'Kétszer emeltél négyzetre. $E_0\\sim1/r$, $P\\sim E^2\\sim1/r^2$: $(75/25)^2$.' },
        ],
        explain: `**Képlet:** $\\dfrac{P(r_1)}{P(r_0)}=\\left(\\dfrac{r_0}{r_1}\\right)^2$

**Behelyettesítés:** $r_0\\mapsto75\\ \\mathrm{km}$, $r_1\\mapsto25\\ \\mathrm{km}$

**Számolva:** $(75/25)^2=9$-szeres (9,54 dB). Az interferenciatényező mindkét helyen 2, csak a szabadtéri csillapítás különbözik.`,
      },
      {
        id: 'A',
        prompt: 'c) Mekkora a vivő $A$ amplitúdója, ha a csúcsérték 0,04 mV és $m=1$?',
        hints: ['$s(t)=A[1+m\\cos(2\\pi f_mt)]\\cos(2\\pi Ft)$ csúcsa $A(1+m)$.', '$A=0{,}04/(1+1)$'],
        expected: { kind: 'number', value: 0.02, unit: 'mV', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.04, unit: 'mV' }, msg: 'Ez a csúcsérték. A burkoló csúcsa $A(1+m)=2A$, tehát a vivő ennek a fele.' },
        ],
        explain: '**Képlet:** $A=\\dfrac{U_\\mathrm{max}}{1+m}$. **Behelyettesítés:** $U_\\mathrm{max}\\mapsto0{,}04\\ \\mathrm{mV}$, $m\\mapsto1$. **Számolva:** $A=0{,}02\\ \\mathrm{mV}$.',
      },
      {
        id: 'Aos',
        prompt: 'c) Mekkora egy oldalsáv amplitúdója?',
        hints: ['Egy oldalsáv: $A_\\mathrm{os}=mA/2$.', '$1\\cdot0{,}02/2$'],
        expected: { kind: 'number', value: 0.01, unit: 'mV', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.013333, unit: 'mV' }, msg: 'Ez a füzetmegoldás: $A_\\mathrm{max}=A+A_\\mathrm{os}$-ből $0{,}04/3$. Hibás: a csúcsban **mindkét** oldalsáv hozzáadódik, $A_\\mathrm{max}=A+2A_\\mathrm{os}$.' },
          { when: { kind: 'number', value: 0.02, unit: 'mV' }, msg: 'Ez a vivő amplitúdója ($mA$). Az oldalsávok fele-fele arányban osztoznak: $mA/2$.' },
          { when: { kind: 'number', value: 0.005, unit: 'mV' }, msg: 'A csúcsértéket osztottad 2-vel kétszer is. $A=0{,}02\\ \\mathrm{mV}$, $A_\\mathrm{os}=mA/2=0{,}01\\ \\mathrm{mV}$.' },
        ],
        explain: `**Képlet:** $A_\\mathrm{os}=\\dfrac{mA}{2}$

**Behelyettesítés:** $m\\mapsto1$, $A\\mapsto0{,}02\\ \\mathrm{mV}$

**Számolva:** $A_\\mathrm{os}=0{,}01\\ \\mathrm{mV}$ oldalsávonként. Ellenőrzés: $0{,}02+2\\cdot0{,}01=0{,}04\\ \\mathrm{mV}$ ✓.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $r_k=r_0/(2k+1)$: az előző maximum $75/3=25$ km |
| b) | $P(25)/P(75)=(75/25)^2=9$ (9,5 dB) |
| c) | $A=0{,}04/2=0{,}02$ mV; oldalsávonként $mA/2=0{,}01$ mV |

**A füzetmegoldás mindhárom része hibás:** a) egyenközű, $\\lambda/2$-es maximumokkal számolt (74,72 km); b) ezért 1,0074-et kapott 9 helyett; c) $A_\\mathrm{max}=A+A_\\mathrm{os}$-sel 0,0133 mV-ot, holott a csúcsban mindkét oldalsáv hozzáadódik (0,01 mV).`,
  },
]
