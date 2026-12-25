import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f09_mintavetel.tex (számok: szamitas/f09_mintavetel.py)

export const tasks: Task[] = [
  {
    id: 'e13_1',
    exam: '2013/1',
    topic: 'mintavetel',
    title: 'Mintavételezés 8 kHz-cel, 40 dB-es szűrők',
    statement: `Egy 8 kHz mintavételi frekvenciával működő digitális rendszer a bemenetére adott, 2 V amplitúdójú, 1,5 kHz frekvenciájú jelet amplitúdóhelyesen továbbítja. Az előszűrő és a visszaállító szűrő is jó minőségű (zárótartománybeli csillapítása 40 dB), 4 kHz sávhatárú aluláteresztő.

- a) Milyen frekvenciájú komponensek jelenhetnek meg a kimeneten, ha a bemenetre 3,5 kHz amplitúdójú szinuszjelet kapcsolunk? (Miért?)
- b) Milyen frekvenciájú, 2 mV-nál nagyobb amplitúdójú komponensekre számíthatunk a kimeneten, ha a bemenetre 1,5 kHz frekvenciájú négyszögjelet adunk?
- c) Ha az előszűrőt eltávolítjuk a rendszerből, a rendszer a bemenetére adott, 2 V amplitúdójú, 1,5 kHz frekvenciájú jelet továbbra is amplitúdóhelyesen továbbítja. Ebben az esetben milyen frekvenciájú, 2 mV-nál nagyobb amplitúdójú komponensekre számíthatunk a kimeneten, ha a bemenetre 1,5 kHz frekvenciájú négyszögjelet adunk?

**[HIÁNYOS ADAT]** Az a) pontban a lapon „3,5 kHz amplitúdójú” áll (az amplitúdó helyén frekvencia), a b)–c) pontban a négyszögjel amplitúdója nincs megadva. Mindenhol a feladat elején szereplő **2 V-ot feltételezzük** (a négyszögjel $\\pm2\\ \\mathrm{V}$ között vált). Más amplitúdónál minden kimeneti érték arányosan változik.`,
    source: '2013.12.16. elővizsga, 1. feladat (VikWiki, szkennelt)',
    start: `Rajzolj frekvenciatengelyt 0-tól kb. 20 kHz-ig! Jelöld be: $f_s/2=4$ kHz (mindkét szűrő sávhatára), $f_s=8$ kHz, $2f_s=16$ kHz.

- Két dolog kelt „idegen” összetevőt: (1) a mintavett jel spektruma $f_s$-enként ismétlődik ($m f_s\\pm f$), és ezeket a **visszaállító** szűrő csak csillapítja, nem tünteti el; (2) a 4 kHz fölötti bemenő összetevőket az **előszűrő** csak csillapítja, ezek a mintavétel után a 0–4 kHz-es sávba **lapolódnak**.
- A 40 dB-es csillapítást először váltsd át feszültségszorzóra: ezzel számolod az összes kis amplitúdót.
- Haladás: a) szinusz képei → b) négyszög páratlan felharmonikusai, melyik hova lapolódik, melyik nagyobb 2 mV-nál → c) ugyanez előszűrő nélkül.`,
    steps: [
      {
        id: 'hz',
        prompt: 'A szűrők zárótartománybeli csillapítása 40 dB. Hányszorosára csökken egy 4 kHz fölötti összetevő **feszültség**-amplitúdója? (szorzó, mértékegység nélkül)',
        hints: [
          'Amplitúdóval (V, mV) számolunk, ezért feszültség-dB kell: ott a logaritmus szorzója 20.',
          '$H_z=10^{-a/20}$',
          '$H_z=10^{-40/20}=10^{-2}$',
        ],
        expected: { kind: 'number', value: 0.01, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.0001, unit: '' }, msg: 'Ez a **teljesítmény**arány ($10^{-40/10}$). Feszültség-amplitúdóra $10^{-a/20}$ kell, mert a teljesítmény a feszültség négyzetével arányos.' },
          { when: { kind: 'number', value: 100, unit: '' }, msg: 'Ez a csillapítás (100-szoros osztás). A kérdés az átviteli szorzó, ami 1-nél kisebb.' },
          { when: { kind: 'number', value: 0.025, unit: '' }, msg: 'A dB logaritmikus mérték, nem lehet egyszerűen 1/40-et venni. Használd: $H_z=10^{-a/20}$.' },
        ],
        explain: `**Képlet:** $H_z=10^{-a/20}$

**Behelyettesítés:** $a\\mapsto40\\ \\mathrm{dB}$

**Számolva:** $H_z=10^{-2}=0{,}01$

Minden 4 kHz fölötti összetevő a szűrőn a századára csökken: 2 V-ból 20 mV lesz.`,
      },
      {
        id: 'a_miert',
        prompt: 'a) A 3,5 kHz-es szinusz esetén mi a helyzet?',
        hints: ['Hasonlítsd a 3,5 kHz-et az előszűrő sávhatárához (4 kHz). Utána gondold végig, mit csinál a mintavétel a spektrummal, és mit tud ezzel kezdeni a visszaállító szűrő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Átlapolódás nincs, de a spektrum képei kis amplitúdóval megjelennek.', correct: true },
            { text: 'A 3,5 kHz átlapolódik 4,5 kHz-re, mert közel van $f_s/2$-höz.', why: 'Átlapolódás csak $f_s/2=4$ kHz **fölötti** bemenő összetevőnél van. A 4,5 kHz itt nem alias, hanem a 3,5 kHz-es vonal **képe** ($8-3{,}5$), amit a visszaállító szűrő 0,01-szeresen átenged.' },
            { text: 'Csak a 3,5 kHz jelenik meg, mert a jel a sávban van és a szűrők jók.', why: 'A visszaállító szűrő zárócsillapítása véges (40 dB), ezért a mintavett jel $m f_s\\pm f$ képeit nem tünteti el, csak a századukra csökkenti.' },
            { text: 'Semmi sem jelenik meg, mert az előszűrő 3,5 kHz-en már vág.', why: 'Az előszűrő sávhatára 4 kHz, a 3,5 kHz az áteresztősávban van, változatlanul átmegy.' },
          ],
        },
        explain: 'A mintavett jel spektruma periodikus: a 3,5 kHz-es vonal $m\\cdot8\\pm3{,}5$ kHz-en is megjelenik. A visszaállító szűrő ezeket csak 40 dB-lel csillapítja, ezért a kimeneten is ott vannak (kicsiben).',
      },
      {
        id: 'a_kep',
        prompt: 'a) Mekkora frekvencián van a 3,5 kHz-es jel **legalacsonyabb** frekvenciájú képe?',
        hints: ['A képek: $f=m f_s\\pm f_\\mathrm{be}$, $m=1,2,\\ldots$', '$m=1$: $8-3{,}5$ és $8+3{,}5$; a kisebb kell.'],
        expected: { kind: 'number', value: 4.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11.5, unit: 'kHz' }, msg: 'Ez is kép ($8+3{,}5$), de nem a legalacsonyabb. Az $f_s-f$ oldali kép kisebb.' },
          { when: { kind: 'number', value: 0.5, unit: 'kHz' }, msg: 'A képek az $f_s$ körül vannak, nem $f_s/2$ körül: $8-3{,}5$, nem $4-3{,}5$.' },
          { when: { kind: 'number', value: 3.5, unit: 'kHz' }, msg: 'Ez maga a hasznos jel. A képét keressük, az $f_s$ körül van.' },
        ],
        explain: `**Képlet:** $f=m f_s\\pm f_\\mathrm{be}$

**Behelyettesítés:** $f_s\\mapsto8\\ \\mathrm{kHz}$, $f_\\mathrm{be}\\mapsto3{,}5\\ \\mathrm{kHz}$, $m\\mapsto1$

**Számolva:** $f=8-3{,}5=4{,}5\\ \\mathrm{kHz}$ (további képek: 11,5; 12,5; 19,5; … kHz)

Ez a legzavaróbb: hallható, és csak 1 kHz-re van a hasznos jeltől.`,
      },
      {
        id: 'a_amp',
        prompt: 'a) Mekkora amplitúdóval jelennek meg a képek a kimeneten?',
        placeholder: 'mV',
        hints: ['A képek a visszaállító szűrő zárótartományába esnek.', '$U_\\text{kép}=U\\cdot H_z=2\\ \\mathrm{V}\\cdot0{,}01$'],
        expected: { kind: 'number', value: 20, unit: 'mV' },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez a hasznos 3,5 kHz-es jel amplitúdója. A képeket a visszaállító szűrő 0,01-szeresre csillapítja.' },
          { when: { kind: 'number', value: 0.2, unit: 'mV' }, msg: 'Kétszer csillapítottál, vagy teljesítményaránnyal ($10^{-4}$) számoltál. A képek csak a visszaállító szűrőn mennek át zárótartományban, egyszer, feszültségben 0,01-szeres szorzóval.' },
        ],
        explain: `**Képlet:** $U_\\text{kép}=U\\cdot H_z$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$, $H_z\\mapsto0{,}01$

**Számolva:** $U_\\text{kép}=0{,}02\\ \\mathrm{V}=20\\ \\mathrm{mV}$

a) válasz: 3,5 kHz (2 V), valamint 4,5; 11,5; 12,5; 19,5; … kHz, egyenként 20 mV.`,
      },
      {
        id: 'b_harm',
        prompt: 'b) Milyen összetevőkből áll az 1,5 kHz-es, $\\pm2$ V-os négyszögjel?',
        hints: ['A szimmetrikus (50 %-os kitöltésű) négyszögjel Fourier-sorát idézd fel: mely felharmonikusok vannak benne, és hogyan csökken az amplitúdójuk?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak páratlan felharmonikusok: $k\\cdot1{,}5$ kHz ($k=1,3,5,\\ldots$), amplitúdójuk $\\dfrac{4U}{\\pi k}$.', correct: true },
            { text: 'Minden felharmonikus: 1,5; 3; 4,5; 6; … kHz, amplitúdójuk $\\dfrac{4U}{\\pi k}$.', why: 'A szimmetrikus négyszögjelben (félperiódusra antiszimmetrikus) a páros felharmonikusok nullák: 3, 6, 9 kHz nincs benne.' },
            { text: 'Csak páratlan felharmonikusok, amplitúdójuk $\\dfrac{U}{k}$.', why: 'Az amplitúdó $\\dfrac{4U}{\\pi k}$: az alapharmonikus $4/\\pi\\approx1{,}27$-szer nagyobb a négyszög amplitúdójánál.' },
            { text: 'Csak páratlan felharmonikusok, amplitúdójuk $\\dfrac{4U}{\\pi k^2}$.', why: 'A $1/k^2$-es lecsengés a **háromszög**jelé. A négyszögjel felharmonikusai $1/k$ szerint csökkennek.' },
          ],
        },
        explain: '**Képlet:** $U_k=\\dfrac{4U}{\\pi k}$, $k=1,3,5,\\ldots$ Itt 1,5; 4,5; 7,5; 10,5; … kHz. Az alapharmonikus átmegy az előszűrőn, a 3.-tól kezdve mind 4 kHz fölött van.',
      },
      {
        id: 'b_u1',
        prompt: 'b) Mekkora az alapharmonikus (1,5 kHz) amplitúdója?',
        placeholder: 'V',
        hints: ['$U_k=\\dfrac{4U}{\\pi k}$, $k=1$', '$U_1=\\dfrac{4\\cdot2\\ \\mathrm{V}}{\\pi}$'],
        expected: { kind: 'number', value: 2.546, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A 2 V a négyszögjel amplitúdója. Az alapharmonikus szinusz ennél $4/\\pi$-szer nagyobb.' },
          { when: { kind: 'number', value: 1.273, unit: 'V' }, msg: 'Kimaradt egy 2-es szorzó: $U_1=4U/\\pi$, nem $2U/\\pi$ (vagy a $\\pm2$ V-ot csúcstól csúcsig 2 V-nak vetted).' },
        ],
        explain: `**Képlet:** $U_1=\\dfrac{4U}{\\pi}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_1=8/\\pi=2{,}546\\ \\mathrm{V}$

Ez a hasznos 1,5 kHz-es összetevő a kimeneten (a rendszer ezen a frekvencián amplitúdóhelyes).`,
      },
      {
        id: 'b_u3',
        prompt: 'b) Mekkora a 3. felharmonikus (4,5 kHz) amplitúdója az **előszűrő után**?',
        placeholder: 'mV',
        hints: [
          'Előbb a 3. felharmonikus amplitúdója a bemeneten, aztán a 40 dB-es szorzó (4,5 kHz > 4 kHz).',
          '$U_3H_z=\\dfrac{4U}{3\\pi}\\cdot H_z$',
          '$\\dfrac{4\\cdot2}{3\\pi}\\ \\mathrm{V}\\cdot0{,}01$',
        ],
        expected: { kind: 'number', value: 8.488, unit: 'mV', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 848.8, unit: 'mV' }, msg: 'Ez a 3. felharmonikus a bemeneten. A 4,5 kHz az előszűrő zárótartományába esik, 0,01-szeresre csillapodik.' },
          { when: { kind: 'number', value: 20, unit: 'mV' }, msg: 'A 3. felharmonikus nem 2 V-os: $U_3=4U/(3\\pi)\\approx0{,}85$ V, ennek a századát kell venni.' },
          { when: { kind: 'number', value: 6.667, unit: 'mV' }, msg: 'A felharmonikus amplitúdója $\\dfrac{4U}{\\pi k}$, nem $\\dfrac{U}{k}$: kimaradt a $4/\\pi$ szorzó.' },
        ],
        explain: `**Képlet:** $U_3H_z=\\dfrac{4U}{3\\pi}\\cdot H_z$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$, $H_z\\mapsto0{,}01$

**Számolva:** $0{,}849\\ \\mathrm{V}\\cdot0{,}01=8{,}49\\ \\mathrm{mV}$

Ez nagyobb 2 mV-nál, tehát számít. A visszaállító szűrő ezt nem csillapítja, mert a mintavétel után a sávba lapolódik (következő lépés).`,
      },
      {
        id: 'b_alias3',
        prompt: 'b) Hova lapolódik a 4,5 kHz-es 3. felharmonikus a mintavétel után (a 0–4 kHz-es sávba)?',
        hints: [
          'Keresd a legközelebbi $f_s$-többszöröst, és vedd a távolságot: $f_a=|k f_0-m f_s|\\le4$ kHz.',
          '$f_a=|4{,}5-8|$',
        ],
        expected: { kind: 'number', value: 3.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4.5, unit: 'kHz' }, msg: 'A mintákban a 4,5 kHz már nem különböztethető meg a $8-4{,}5$ kHz-es összetevőtől: a visszaállító szűrő a sávon belüli aliast adja ki.' },
          { when: { kind: 'number', value: 12.5, unit: 'kHz' }, msg: 'Ez is képe ($8+4{,}5$), de a sávon kívül van. A 0–4 kHz-es sávba eső aliast keressük.' },
          { when: { kind: 'number', value: 0.5, unit: 'kHz' }, msg: 'Az $f_s/2$-re kell tükrözni, nem 4-et kivonni: $f_a=8-4{,}5$. (A 0,5 kHz az 5. felharmonikusé: $8-7{,}5$.)' },
        ],
        explain: `**Képlet:** $f_a=|k f_0-m f_s|$, ahol $m$ úgy választott, hogy $f_a\\le f_s/2$

**Behelyettesítés:** $k f_0\\mapsto4{,}5\\ \\mathrm{kHz}$, $f_s\\mapsto8\\ \\mathrm{kHz}$, $m\\mapsto1$

**Számolva:** $f_a=3{,}5\\ \\mathrm{kHz}$

| $k$ | $k f_0$ [kHz] | előszűrő után | $f_a$ [kHz] |
|---|---|---|---|
| 3 | 4,5 | 8,49 mV | 3,5 |
| 5 | 7,5 | 5,09 mV | 0,5 |
| 7 | 10,5 | 3,64 mV | 2,5 |
| 9 | 13,5 | 2,83 mV | 2,5 |
| 11 | 16,5 | 2,31 mV | 0,5 |
| 13 | 19,5 | 1,96 mV | 3,5 |`,
      },
      {
        id: 'b_kmax',
        prompt: 'b) Melyik a **legmagasabb** sorszámú felharmonikus, amely az előszűrő után egyenként még 2 mV-nál nagyobb?',
        hints: [
          'Feltétel: $\\dfrac{4U}{\\pi k}\\cdot H_z\\ge2\\ \\mathrm{mV}$, oldd meg $k$-ra.',
          '$k\\le\\dfrac{4\\cdot2\\cdot0{,}01}{\\pi\\cdot0{,}002}$; ne feledd, csak páratlan $k$ létezik.',
        ],
        expected: { kind: 'number', value: 11, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 13, unit: '' }, msg: 'A 13. felharmonikus $8/(13\\pi)\\cdot0{,}01=1{,}96$ mV, ez már 2 mV alatt van.' },
          { when: { kind: 'number', value: 12, unit: '' }, msg: 'A határ $k\\le12{,}7$, de a négyszögjelnek csak **páratlan** felharmonikusai vannak: 12. nincs.' },
          { when: { kind: 'number', value: 12.7, unit: '' }, msg: 'Ez a határ, de a sorszám egész és páratlan kell legyen.' },
        ],
        explain: `**Képlet:** $\\dfrac{4U H_z}{\\pi k}\\ge2\\ \\mathrm{mV}\\iff k\\le\\dfrac{4U H_z}{\\pi\\cdot2\\ \\mathrm{mV}}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$, $H_z\\mapsto0{,}01$

**Számolva:** $k\\le12{,}7\\Rightarrow k_{\\max}=11$

A 3., 5., 7., 9., 11. felharmonikus (öt összetevő) lépi át a 2 mV-ot; a 2 mV-os határt a feladat éppen erre választotta.`,
      },
      {
        id: 'b_lista',
        prompt: 'b) Melyik frekvenciákon jelennek meg 2 mV-nál nagyobb összetevők a **0–4 kHz-es sávban**?',
        hints: ['Nézd meg a táblázatban az $f_a$ oszlopot a 3.–11. felharmonikusra, és ne felejtsd ki a hasznos alapharmonikust.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '1,5 kHz (2,55 V), valamint 0,5; 2,5; 3,5 kHz (néhány mV)', correct: true },
            { text: '1,5; 4,5; 7,5; 10,5; 13,5; 16,5 kHz', why: 'Ezek a bemeneti felharmonikusok frekvenciái. A mintavétel után ezek a 0–4 kHz-es sávba lapolódnak (alias), a kimeneten ott jelennek meg.' },
            { text: 'Csak 1,5 kHz, mert a jó előszűrő mindent levág.', why: 'Az előszűrő csak 0,01-szeresre csillapít: a 3.–11. felharmonikus így is 2–9 mV, és a sávba lapolódik.' },
            { text: '1,5; 3; 4,5 kHz', why: 'Páros felharmonikus (3 kHz) nincs, és a 4,5 kHz-es összetevő a mintavétel után 3,5 kHz-re lapolódik.' },
          ],
        },
        explain: `Mivel $1{,}5/8=3/16$, minden felharmonikus a 0,5; 1,5; 2,5 vagy 3,5 kHz valamelyikére lapolódik. Az egy helyre eső összetevők fázishelyes összegével (szkript, a vizsgán nem kell): 3,5 kHz ≈ 9,0 mV, 0,5 kHz ≈ 6,0 mV, 2,5 kHz ≈ 5,1 mV. Ezek **nem harmonikus** összetevők: a jó előszűrő ellenére is megjelennek.`,
      },
      {
        id: 'b_kep',
        prompt: 'b) A 2,55 V-os alapharmonikusnak is vannak képei ($m\\cdot8\\pm1{,}5$ kHz: 6,5; 9,5; 14,5; …). Mekkora az amplitúdójuk a kimeneten?',
        placeholder: 'mV',
        hints: ['Ugyanaz a helyzet, mint az a) pontban, csak most az alapharmonikus amplitúdójával.', '$U=U_1\\cdot H_z=2{,}546\\ \\mathrm{V}\\cdot0{,}01$'],
        expected: { kind: 'number', value: 25.46, unit: 'mV', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'mV' }, msg: 'A 2 V a négyszögjel amplitúdója; az alapharmonikusé $4/\\pi$-szer nagyobb (2,546 V). Ennek a századát vedd.' },
          { when: { kind: 'number', value: 0.2546, unit: 'mV' }, msg: 'Kétszer csillapítottál. Az alapharmonikus (1,5 kHz) az előszűrőn csillapítatlanul megy át, csak a képeit csillapítja egyszer a visszaállító szűrő.' },
        ],
        explain: `**Képlet:** $U=U_1\\cdot H_z$

**Behelyettesítés:** $U_1\\mapsto2{,}546\\ \\mathrm{V}$, $H_z\\mapsto0{,}01$

**Számolva:** $U\\approx25{,}5\\ \\mathrm{mV}$

A néhány mV-os aliasok képei viszont már csak század mV-osak (pl. $9\\ \\mathrm{mV}\\cdot0{,}01=0{,}09\\ \\mathrm{mV}$), azok 2 mV alatt maradnak.`,
      },
      {
        id: 'c_miert',
        prompt: 'c) Mi változik, ha az előszűrőt eltávolítjuk?',
        hints: ['A 4 kHz fölötti felharmonikusokat ekkor semmi nem csillapítja a mintavétel előtt. Hova kerülnek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A felharmonikusok csillapítatlanul a sávba lapolódnak, a kimenet erősen torz.', correct: true },
            { text: 'Semmi, mert a visszaállító szűrő úgyis levágja a 4 kHz fölötti összetevőket.', why: 'Az aliasok a mintavétel után már a 0–4 kHz-es sávban vannak (0,5; 2,5; 3,5 kHz), ezeket a visszaállító szűrő átengedi. Az átlapolódást csak a mintavétel **előtt** lehet megakadályozni.' },
            { text: 'A felharmonikusok 4 kHz fölött jelennek meg a kimeneten, 0,01-szeres amplitúdóval.', why: 'A mintákban a 4 kHz fölötti összetevő megkülönböztethetetlen a sávbeli aliasától; a kimenetre a sávbeli alias kerül, csillapítás nélkül.' },
            { text: 'Az alias-összetevők 100-szorosukra nőnek, de így is 2 mV alatt maradnak.', why: '100-szorosuk már 0,2–0,9 V: a hasznos 2,5 V-os jellel összemérhető. És egyenként is sokkal több felharmonikus lépi át a 2 mV-ot.' },
          ],
        },
        explain: 'Előszűrő nélkül a teljes négyszögjel kerül a mintavevőre. A sávba (0,5; 2,5; 3,5 kHz-re) eső aliasok (0,5–0,9 V) a hasznos jelhez mérhetők. Ezért kell az előszűrő: az átlapolódást utólag nem lehet kiszűrni.',
      },
      {
        id: 'c_u3',
        prompt: 'c) Előszűrő nélkül mekkora amplitúdóval kerül a 3. felharmonikus (egymagában) a 3,5 kHz-es helyre?',
        placeholder: 'V',
        hints: ['Most nincs $H_z$ szorzó a mintavétel előtt.', '$U_3=\\dfrac{4\\cdot2\\ \\mathrm{V}}{3\\pi}$'],
        expected: { kind: 'number', value: 0.8488, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8.488, unit: 'mV' }, msg: 'Ez az előszűrővel kapott érték. Előszűrő nélkül nincs 0,01-szeres csillapítás.' },
          { when: { kind: 'number', value: 2.546, unit: 'V' }, msg: 'Ez az alapharmonikus. A 3. felharmonikus $1/3$-a ennek.' },
        ],
        explain: `**Képlet:** $U_3=\\dfrac{4U}{3\\pi}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_3=0{,}849\\ \\mathrm{V}$

A 3,5 kHz-re a 13., 19., … felharmonikus is ráesik; az azonos helyre eső összetevőket fázishelyesen összegezve a pontos érték 0,90 V. A kimeneten tehát: 1,5 kHz (2,56 V), 3,5 kHz (0,90 V), 0,5 kHz (0,60 V), 2,5 kHz (0,51 V), és ezek $m\\cdot8$ kHz körüli képei 5–26 mV-tal.`,
      },
      {
        id: 'c_kmax',
        prompt: 'c) Előszűrő nélkül meddig (melyik páratlan sorszámig) nagyobb egyenként a felharmonikusok amplitúdója 2 mV-nál?',
        hints: ['$\\dfrac{4U}{\\pi k}\\ge2\\ \\mathrm{mV}$, most $H_z$ nélkül.', '$k\\le\\dfrac{4\\cdot2}{\\pi\\cdot0{,}002}$'],
        expected: { kind: 'number', value: 1273, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11, unit: '' }, msg: 'Ez az előszűrővel kapott határ. Előszűrő nélkül 100-szor nagyobbak a felharmonikusok, a határ is kb. 100-szoros.' },
        ],
        explain: `**Képlet:** $k\\le\\dfrac{4U}{\\pi\\cdot2\\ \\mathrm{mV}}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $k\\le1273{,}2\\Rightarrow k_{\\max}=1273$

Több száz felharmonikus: az egyenkénti felsorolás értelmetlen. Az eredmény: a 0,5 kHz **minden páratlan többszörösén** van 2 mV-nál nagyobb összetevő.`,
      },
    ],
    summary: `*(Feltételezett 2 V-os amplitúdóval; $H_z=0{,}01$.)*

| | kimenet |
|---|---|
| a) | 3,5 kHz (2 V); 4,5; 11,5; 12,5; 19,5; … kHz (20 mV, a képek) |
| b) | 1,5 kHz (2,55 V); aliasok 3,5 / 0,5 / 2,5 kHz (≈ 9 / 6 / 5 mV); képek 6,5; 9,5; 14,5; 17,5; … kHz (≈ 25 mV) |
| c) | 1,5 kHz (2,56 V); 3,5 / 0,5 / 2,5 kHz (0,90 / 0,60 / 0,51 V); a 0,5 kHz minden páratlan többszörösén 2 mV fölött |

**Csapdák:** a 40 dB feszültségben 0,01 (nem $10^{-4}$); a négyszögben csak páratlan felharmonikus van, $4U/(\\pi k)$ amplitúdóval; a 4 kHz fölötti bemenő összetevő nem „kívül marad”, hanem a sávba lapolódik.`,
  },
  {
    id: 'e14_4',
    exam: '2014/4',
    topic: 'mintavetel',
    title: 'Kvantáló √3 csúcstényezőjű jelre, 60–108 kHz, 70 dB',
    statement: `Szabályozástechnika vizsgán az Ön mellett ülő hallgatónak egy egyenletes kvantálót/mintavevőt kell terveznie MATLAB-ban, amellyel egy valós, gyök 3-as csúcstényezőjű, teljes kivezérlésű bemenő jel visszaállítása esetén legalább 70 dB-es a jel-zaj viszony. A jel 60 kHz és 108 kHz között tartalmaz komponenseket. Sajnos az ENTER billentyű megnyomásának a pillanatában társa gépe lefagy.

- a) Adja meg az átlapolódás-mentességet biztosító összes lehetséges mintavételi frekvenciát!
- b) Adja meg egy, a fentiekből tetszőlegesen választott mintavételi frekvencia esetén az egyenletes kvantáló bitszámát!`,
    source: '2014.12.15. elővizsga, 4. feladat (VikWiki, fényképezett lap hallgatói megoldással)',
    start: `A jel nem 0-tól, hanem 60 kHz-től indul: ez **sáváteresztő** jel, ezért a „klasszikus” $2f_H$ alatt is lehetnek jó mintavételi frekvenciák.

- a) Számold ki a sávszélességet ($B=f_H-f_L$) és azt, hány Nyquist-zónát kell megvizsgálni ($k_{\\max}=\\lfloor f_H/B\\rfloor$). Minden $k$-ra: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$.
- b) A kvantálási jel-zaj viszony a tárgy konvenciójával: $\\mathrm{SNR}=6{,}02\\,n+4{,}77-20\\lg c$ dB. Nézd meg, mennyi a korrekció $c=\\sqrt3$-ra, oldd meg $n$-re, és kerekíts **felfelé**.`,
    steps: [
      {
        id: 'tipus',
        prompt: 'a) Milyen mintavételi frekvenciák jöhetnek szóba?',
        hints: ['Hol kezdődik a jel spektruma? Mit mond a sáváteresztő mintavételi tétel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_s\\ge216$ kHz, és zónánként 216 kHz alatti tartományok is.', correct: true },
            { text: 'Csak $f_s\\ge2\\cdot108=216$ kHz, a legnagyobb frekvencia kétszerese.', why: 'Ez alapsávi jelre igaz. Itt 0–60 kHz-ig nincs összetevő, ezért a képek ide is eshetnek: 216 kHz alatt is van átlapolódásmentes tartomány. A feladat az **összes** lehetségeset kéri.' },
            { text: 'Minden $f_s\\ge2B=96$ kHz, mert a sávszélesség 48 kHz.', why: 'A $2B$ csak elméleti minimum, és csak akkor érhető el, ha $f_H/B$ egész. A 96–216 kHz között sem jó minden érték: pl. 150 kHz-nél a kép (42–90 kHz) belelóg a jelbe.' },
            { text: 'Minden $f_s\\ge2\\cdot60=120$ kHz.', why: 'A Nyquist-feltétel a **legnagyobb** frekvenciára vonatkozik, nem a legkisebbre; és sáváteresztő esetben csak bizonyos tartományok jók.' },
          ],
        },
        explain: 'Sáváteresztő jelnél a jó $f_s$-ek tartományokat alkotnak: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$, ahol $k$ a Nyquist-zóna sorszáma, amelybe a teljes jel esik.',
      },
      {
        id: 'B',
        prompt: 'a) Mekkora a jel sávszélessége?',
        placeholder: 'kHz',
        hints: ['$B=f_H-f_L$'],
        expected: { kind: 'number', value: 48, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 108, unit: 'kHz' }, msg: 'Ez a legnagyobb frekvencia. A sávszélesség a felső és alsó határ különbsége.' },
          { when: { kind: 'number', value: 168, unit: 'kHz' }, msg: 'Összeadtad a két határt. A sávszélesség a különbségük.' },
        ],
        explain: `**Képlet:** $B=f_H-f_L$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$, $f_L\\mapsto60\\ \\mathrm{kHz}$

**Számolva:** $B=48\\ \\mathrm{kHz}$`,
      },
      {
        id: 'kmax',
        prompt: 'a) Mekkora a legnagyobb szóba jövő zónasorszám, $k_{\\max}=\\lfloor f_H/B\\rfloor$?',
        hints: ['$f_H/B=108/48$, ennek az egészrésze.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.25, unit: '' }, msg: 'A zónasorszám egész: az egészrészt (lefelé kerekítést) kell venni.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Lefelé kell kerekíteni: $k=3$-nál a zóna (72–108 kHz) keskenyebb, mint a jel, nem fér bele.' },
        ],
        explain: `**Képlet:** $k_{\\max}=\\lfloor f_H/B\\rfloor$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$, $B\\mapsto48\\ \\mathrm{kHz}$

**Számolva:** $\\lfloor2{,}25\\rfloor=2$

Tehát $k=1$ és $k=2$ adhat tartományt. Mivel 2,25 nem egész, az elméleti $2B=96$ kHz-es minimum nem érhető el.`,
      },
      {
        id: 'felso_kepl',
        prompt: 'a) Írd fel a $k$-adik tartomány **felső** korlátját $f_L$ és $k$ jelekkel!',
        hints: ['A sáváteresztő feltétel: $\\dfrac{2f_H}{k}\\le f_s\\le\\,?$ — a felső korlátot a jel alsó széle, $f_L$ adja.'],
        expected: { kind: 'formula', expr: '2*f_L/(k-1)', vars: { f_L: [40, 80], k: [2, 4] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*f_L/k', vars: { f_L: [40, 80], k: [2, 4] } }, msg: 'A felső korlátban $k-1$ áll a nevezőben: az alsó zónahatár a $(k-1)$-edik $f_s/2$-többszörös.' },
          { when: { kind: 'formula', expr: 'f_L/(k-1)', vars: { f_L: [40, 80], k: [2, 4] } }, msg: 'Kimaradt a 2-es szorzó: a zónák $f_s/2$ szélesek, ezért $f_s\\le2f_L/(k-1)$.' },
        ],
        explain: '**Képlet:** $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$; $k=1$-nél a felső korlát végtelen.',
      },
      {
        id: 'k1',
        prompt: 'a) $k=1$: mekkora a legkisebb megengedett $f_s$?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge\\dfrac{2f_H}{k}$, $k=1$'],
        expected: { kind: 'number', value: 216, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 96, unit: 'kHz' }, msg: 'Ez $2B$. A $k=1$ zóna a klasszikus Nyquist-feltétel: $f_s\\ge2f_H$.' },
          { when: { kind: 'number', value: 108, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó: $f_s\\ge2f_H$.' },
        ],
        explain: `**Képlet:** $f_s\\ge\\dfrac{2f_H}{k}$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$, $k\\mapsto1$

**Számolva:** $f_s\\ge216\\ \\mathrm{kHz}$ (felső korlát nincs)

Itt a visszaállításhoz elég egy 108 kHz-es aluláteresztő szűrő.`,
      },
      {
        id: 'k2_also',
        prompt: 'a) $k=2$: mekkora a tartomány **alsó** határa?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge\\dfrac{2f_H}{k}=\\dfrac{2\\cdot108}{2}$'],
        expected: { kind: 'number', value: 108, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 216, unit: 'kHz' }, msg: 'Ez a $k=1$-es határ. $k=2$-nél a $2f_H$-t 2-vel osztani kell.' },
          { when: { kind: 'number', value: 120, unit: 'kHz' }, msg: 'Ez a felső határ ($2f_L/(k-1)$). Az alsó határt a jel felső széle adja: $2f_H/k$.' },
        ],
        explain: `**Képlet:** $f_s\\ge\\dfrac{2f_H}{k}$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_s\\ge108\\ \\mathrm{kHz}$`,
      },
      {
        id: 'k2_felso',
        prompt: 'a) $k=2$: mekkora a tartomány **felső** határa?',
        placeholder: 'kHz',
        hints: ['$f_s\\le\\dfrac{2f_L}{k-1}=\\dfrac{2\\cdot60}{1}$'],
        expected: { kind: 'number', value: 120, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó, vagy $k$-val osztottál $k-1$ helyett: $2f_L/(k-1)=2\\cdot60/1$.' },
          { when: { kind: 'number', value: 108, unit: 'kHz' }, msg: 'Ez az alsó határ. A felső határt a jel alsó széle ($f_L$) adja.' },
        ],
        explain: `**Képlet:** $f_s\\le\\dfrac{2f_L}{k-1}$

**Behelyettesítés:** $f_L\\mapsto60\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_s\\le120\\ \\mathrm{kHz}$

Tehát $108\\ \\mathrm{kHz}\\le f_s\\le120\\ \\mathrm{kHz}$. Például 114 kHz-nél a képek: 6–54, 120–168, 174–222 kHz, a jel (60–108) mindegyiktől 6 kHz-re van.`,
      },
      {
        id: 'k3',
        prompt: 'a) Ad-e tartományt $k=3$? (igen / nem)',
        hints: ['Számold ki mindkét korlátot: $2f_H/3$ és $2f_L/2$. Akkor van tartomány, ha az alsó ≤ felső.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: '$k=3$: alsó korlát $2\\cdot108/3=72$ kHz, felső $2\\cdot60/2=60$ kHz. Mivel $72>60$, a tartomány üres. (Ezt $k_{\\max}=2$ is előre jelezte.)' }],
        explain: `| $k$ | alsó $2f_H/k$ | felső $2f_L/(k-1)$ | érvényes? |
|---|---|---|---|
| 1 | 216 kHz | $\\infty$ | igen |
| 2 | 108 kHz | 120 kHz | igen |
| 3 | 72 kHz | 60 kHz | **nem** |

a) válasz: $108\\le f_s\\le120$ kHz vagy $f_s\\ge216$ kHz.`,
      },
      {
        id: 'szuro',
        prompt: 'a) Ha a $108\\ldots120$ kHz-es tartományból választunk, milyen visszaállító szűrő kell?',
        hints: ['Rajzold fel a mintavett spektrumot pl. $f_s=114$ kHz-re: hova esik az első kép?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '60–108 kHz-es sávszűrő', correct: true },
            { text: '108 kHz-es aluláteresztő', why: 'Az alapsávban ($f_s-f_H\\ldots f_s-f_L$, pl. 6–54 kHz) is van kép, ezt egy aluláteresztő átengedné.' },
            { text: '$f_s/2$ sávhatárú (pl. 57 kHz-es) aluláteresztő', why: 'Ez éppen a hasznos 60–108 kHz-es jelet vágná le, és a 6–54 kHz-es tükrözött képet engedné át.' },
          ],
        },
        explain: 'A $k=2$-es zónából mintavételezve a hasznos sáv a 2. Nyquist-zónában van, alatta (6–54 kHz) is kép keletkezik: a visszaállításhoz sávszűrő kell. $f_s\\ge216$ kHz-nél elég az aluláteresztő.',
      },
      {
        id: 'snr_kepl',
        prompt: 'b) Melyik képlettel számolsz kvantálási jel-zaj viszonyt ennél a jelnél?',
        hints: ['A jel csúcstényezője $c=\\sqrt3$, nem szinusz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\mathrm{SNR}=6{,}02\\,n+4{,}77-20\\lg c$ dB', correct: true },
            { text: '$\\mathrm{SNR}=6{,}02\\,n+1{,}76$ dB', why: 'Ez a **szinuszos** jelé ($c=\\sqrt2$). A hallgatói megoldás is ezzel számolt: itt véletlenül ugyanaz a bitszám jön ki, de más számokkal egy bit eltérést okozhat.' },
            { text: '$\\mathrm{SNR}=6{,}02\\,n+4{,}77+20\\lg c$ dB', why: 'Előjelhiba: nagyobb csúcstényezőnél a jel effektív értéke kisebb a kivezérlési határhoz képest, tehát az SNR **csökken**.' },
            { text: '$\\mathrm{SNR}=20\\lg(2^n)$ dB, a csúcstényező nem számít', why: 'A csúcstényező számít: ugyanazon csúcsérték mellett a teljesítmény $1/c^2$-tel arányos. Itt csak az a véletlen, hogy $c=\\sqrt3$-nál a korrekció éppen 0.' },
          ],
        },
        explain: 'A tárgy konvenciója: $\\mathrm{SNR}=6{,}02\\,n+4{,}77-20\\lg c$. Szinuszra ($c=\\sqrt2$) $4{,}77-3{,}01=1{,}76$, tehát a szokásos képletet adja.',
      },
      {
        id: 'korr',
        prompt: 'b) Mennyi a korrekciós tag, $4{,}77-20\\lg c$, ha $c=\\sqrt3$?',
        placeholder: 'dB',
        hints: ['$20\\lg\\sqrt3=10\\lg3$', '$10\\lg3\\approx4{,}77$'],
        expected: { kind: 'number', value: 0, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.76, unit: 'dB' }, msg: 'Az 1,76 dB a szinuszos jelé ($c=\\sqrt2$). $c=\\sqrt3$-ra számold ki: $4{,}77-20\\lg\\sqrt3$.' },
          { when: { kind: 'number', value: 9.54, unit: 'dB' }, msg: 'Előjelhiba: a $20\\lg c$-t ki kell vonni, nem hozzáadni.' },
          { when: { kind: 'number', value: 2.38, unit: 'dB' }, msg: 'A $\\sqrt3$ logaritmusa: $20\\lg\\sqrt3=10\\lg3=4{,}77$ dB (nem a fele).' },
        ],
        explain: `**Képlet:** $4{,}77-20\\lg c$

**Behelyettesítés:** $c\\mapsto\\sqrt3$

**Számolva:** $4{,}77-10\\lg3=4{,}77-4{,}77=0\\ \\mathrm{dB}$

$\\sqrt3$ csúcstényezőjű (pl. háromszög) jelre tehát $\\mathrm{SNR}=6{,}02\\,n$ dB.`,
      },
      {
        id: 'nmin',
        prompt: 'b) Legalább hány bit kellene (még kerekítés nélkül), hogy $\\mathrm{SNR}\\ge70$ dB legyen?',
        hints: ['$6{,}02\\,n\\ge70$', '$n\\ge70/6{,}02$'],
        expected: { kind: 'number', value: 11.63, unit: '', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 11.34, unit: '' }, msg: 'Ez a szinuszos képlettel jön ki: $(70-1{,}76)/6{,}02$. $c=\\sqrt3$-nál a korrekció 0 dB, tehát $70/6{,}02$.' },
          { when: { kind: 'number', value: 12.42, unit: '' }, msg: 'Előjelhiba: $(70+4{,}77)/6{,}02$. A korrekció $4{,}77-20\\lg\\sqrt3=0$.' },
        ],
        explain: `**Képlet:** $n\\ge\\dfrac{\\mathrm{SNR}_{\\min}-4{,}77+20\\lg c}{6{,}02}$

**Behelyettesítés:** $\\mathrm{SNR}_{\\min}\\mapsto70\\ \\mathrm{dB}$, $c\\mapsto\\sqrt3$

**Számolva:** $n\\ge70/6{,}02=11{,}63$`,
      },
      {
        id: 'n',
        prompt: 'b) Hány bites kvantáló kell?',
        placeholder: 'bit',
        hints: ['A bitszám egész, és a 70 dB-t **legalább** el kell érni: merre kerekítesz?'],
        expected: { kind: 'number', value: 12, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11, unit: 'bit' }, msg: 'Lefelé kerekítettél: 11 bittel csak $6{,}02\\cdot11=66{,}2$ dB jön ki, ez kevesebb 70-nél. A bitszámot mindig felfelé kerekítjük.' },
          { when: { kind: 'number', value: 11.63, unit: 'bit' }, msg: 'Tört bitszámú kvantáló nincs: kerekíts felfelé.' },
        ],
        explain: `**Képlet:** $n=\\lceil11{,}63\\rceil$

**Számolva:** $n=12\\ \\mathrm{bit}$, ezzel $\\mathrm{SNR}=6{,}02\\cdot12=72{,}2\\ \\mathrm{dB}\\ge70\\ \\mathrm{dB}$

Ez $f_s=216$ kHz-nél (aluláteresztő visszaállítás) érvényes. A 108–120 kHz-es tartományból választva (pl. 114 kHz, sávszűrővel) a 0,75 dB-es nyereséggel $n\\ge11{,}50$, tehát szintén 12 bit.`,
      },
    ],
    summary: `- a) $108\\ \\mathrm{kHz}\\le f_s\\le120\\ \\mathrm{kHz}$ (60–108 kHz-es sávszűrővel) **vagy** $f_s\\ge216\\ \\mathrm{kHz}$ (108 kHz-es aluláteresztővel); $k=3$-tól nincs több tartomány (72 > 60).
- b) $\\mathrm{SNR}=6{,}02\\,n+4{,}77-20\\lg\\sqrt3=6{,}02\\,n\\ge70$ dB → $n\\ge11{,}63$ → **12 bit** (72,2 dB).

**Csapdák:** a szinuszos $1{,}76$ dB-es képlet $\\sqrt3$ csúcstényezőnél hibás (itt véletlenül ugyanaz a bitszám); a bitszámot felfelé kerekítjük; $f_s=216$ kHz-nél a feltétel $2f_H=f_s$, nem $2B=f_s$.`,
  },
]
