import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 5. téma (Rádiós összeköttetés, antenna számolás), K026–K031

export const tasks: Task[] = [
  {
    id: 'ka_026',
    exam: 'K 026',
    topic: 'ka05',
    title: 'GPS-szakasz szabadtéri csillapítása',
    statement: `Egy GPS-műhold és a földi vevő távolsága $r=20\\,000\\,\\mathrm{km}$, a vivőfrekvencia $f=1500\\,\\mathrm{MHz}$.

Kérdés: Mekkora a szakasz $a_0$ szabadtéri csillapítása?`,
    source: '5-ösöm, GPS-összeköttetés',
    start: `A szabadtéri csillapítás két izotróp antenna között értendő, és a távolság meg a hullámhossz **arányától** függ. Ezért először a hullámhosszt kell kiszámolnod a frekvenciából ($c$-t fejből tudni kell).

Utána írd fel a képletet, és figyelj az egységekre: $r$ és $\\lambda$ ugyanabban az egységben (méterben) legyen, különben nagyságrendeket tévedsz. A végén gondold végig, miért nő a csillapítás a frekvenciával.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz, $\\lambda$?',
        hints: [
          'A hullámhossz a fénysebesség és a frekvencia hányadosa.',
          '$\\lambda=c/f$, $c=3\\cdot10^8\\ \\mathrm{m/s}$.',
          '$\\lambda=3\\cdot10^8/(1{,}5\\cdot10^9)$ m.',
        ],
        expected: { kind: 'number', value: 0.2, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). A hullámhossz $c/f$: a sebességet osztjuk a frekvenciával.' },
          { when: { kind: 'number', value: 200000, unit: 'm' }, msg: 'A frekvenciát MHz-ben hagytad (1500), de $c$ m/s-ban van. Írd be Hz-ben: $1{,}5\\cdot10^9\\ \\mathrm{Hz}$.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac cf$

**Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto1{,}5\\cdot10^9\\ \\mathrm{Hz}$

**Számolva:** $\\lambda=0{,}2\\ \\mathrm m$

A GPS (L-sáv) hullámhossza 20 cm.`,
      },
      {
        id: 'kepl',
        prompt: 'Írd fel a szabadtéri csillapítás képletét dB-ben $r$ és $\\lambda$ jelekkel! ($\\lg$ = log10, $\\pi$ írható pi-ként)',
        hints: [
          'A csillapítás a $4\\pi r/\\lambda$ arány logaritmusa.',
          'Térerősség-jellegű arány, ezért a szorzó $20$, nem $10$.',
        ],
        expected: { kind: 'formula', expr: '20*log10(4*pi*r/lambda)', vars: { r: [1000, 1e7], lambda: [0.01, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: '10*log10(4*pi*r/lambda)', vars: { r: [1000, 1e7], lambda: [0.01, 10] } }, msg: 'A $4\\pi r/\\lambda$ arány négyzete a teljesítményarány, ezért $10\\lg(\\cdot)^2=20\\lg(\\cdot)$. A szorzó 20.' },
          { when: { kind: 'formula', expr: '20*log10(4*pi*lambda/r)', vars: { r: [1000, 1e7], lambda: [0.01, 10] } }, msg: 'Fordítva: a távolság van a számlálóban, a hullámhossz a nevezőben. Különben a csillapítás negatív lenne.' },
        ],
        explain: '$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}\\ \\mathrm{dB}$. Ez két izotróp ($G=1$) antenna közötti csillapítás.',
      },
      {
        id: 'a0',
        prompt: 'Mekkora $a_0$?',
        hints: [
          'Mindkét hosszt méterben írd: $r=2\\cdot10^7\\ \\mathrm m$.',
          '$\\dfrac{4\\pi r}{\\lambda}=\\dfrac{4\\pi\\cdot2\\cdot10^7}{0{,}2}\\approx1{,}257\\cdot10^9$, ennek vedd a $20\\lg$-ét.',
        ],
        expected: { kind: 'number', value: 182.0, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 91.0, unit: 'dB' }, msg: '$10\\lg$-gel számoltál. A szabadtéri csillapításban $20\\lg$ van (az arány négyzete a teljesítményarány).' },
          { when: { kind: 'number', value: 122.0, unit: 'dB' }, msg: 'A távolságot km-ben hagytad (20 000), a hullámhossz viszont méterben van. $r=2\\cdot10^7\\ \\mathrm m$.' },
        ],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto2\\cdot10^7\\ \\mathrm m$, $\\lambda\\mapsto0{,}2\\ \\mathrm m$ ↦ $\\dfrac{4\\pi r}{\\lambda}=1{,}257\\cdot10^9$

**Számolva:** $a_0=20\\lg(1{,}257\\cdot10^9)=182{,}0\\ \\mathrm{dB}$

A műhold és a vevő között a teljesítmény kb. $10^{18}$-ad részére csökken.`,
      },
      {
        id: 'frekv',
        prompt: 'Ha a vivőfrekvenciát a kétszeresére növelnénk (minden más marad), hogyan változna $a_0$?',
        hints: ['Írd be $\\lambda=c/f$-et a képletbe: $a_0=20\\lg\\dfrac{4\\pi rf}{c}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nőne kb. 6 dB-lel ($20\\lg2$)', correct: true },
            { text: 'Nőne kb. 3 dB-lel ($10\\lg2$)', why: 'A képletben $20\\lg$ áll, ezért egy kétszeres tényező $20\\lg2=6{,}02\\ \\mathrm{dB}$, nem 3 dB.' },
            { text: 'Nem változna, a szabad tér nem függ $f$-től', why: '$a_0=20\\lg(4\\pi rf/c)$, tehát $f$ a számlálóban van. Oka: az izotróp vevőantenna hatásos felülete $\\lambda^2/4\\pi$, rövidebb hullámnál kisebb.' },
            { text: 'Csökkenne kb. 6 dB-lel', why: 'Fordítva: $\\lambda$ a nevezőben van, kisebb $\\lambda$ (nagyobb $f$) nagyobb csillapítást ad.' },
          ],
        },
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi rf}{c}$, kétszeres $f$-nél $\\Delta a_0=20\\lg2$

**Számolva:** $\\Delta a_0=6{,}02\\ \\mathrm{dB}$

Ok: $a_0$ izotróp antennák között értendő, az izotróp vevő hatásos felülete $A_h=\\lambda^2/4\\pi$; nagyobb $f$ mellett kisebb $\\lambda$, kisebb $A_h$, kevesebb felfogott teljesítmény.`,
      },
    ],
    summary: `| | érték |
|---|---|
| $\\lambda=c/f$ | 0,2 m |
| $a_0=20\\lg(4\\pi r/\\lambda)$ | **182,0 dB** |
| kétszeres $f$ | +6,02 dB |

**Csapda:** $r$ és $\\lambda$ azonos egységben (m); a szorzó $20$, nem $10$.`,
  },
  {
    id: 'ka_027',
    exam: 'K 027',
    topic: 'ka05',
    title: 'GPS-vevő bemeneti teljesítménye',
    statement: `Egy GPS-műhold adóteljesítménye $P_T=25\\,\\mathrm W$, az adóantenna nyeresége $G_T=13\\,\\mathrm{dB}$. A földi vevő antennanyeresége $G_R=3\\,\\mathrm{dB}$, a távolság $r=20\\,000\\,\\mathrm{km}$, a frekvencia $f=1500\\,\\mathrm{MHz}$.
Előző részből: a szabadtéri csillapítás $a_0=182{,}0\\,\\mathrm{dB}$.

Kérdés: Mekkora $P_R$ teljesítmény jut a vevő bemenetére?`,
    source: '5-ösöm, GPS-összeköttetés',
    start: `Az összeköttetés-mérleget dB-ben a legkényelmesebb felírni: a nyereségek hozzáadódnak, a csillapítás levonódik. Ehhez minden tagnak dB-ben kell lennie, tehát az adóteljesítményt előbb át kell váltanod dBW-be (1 W-hoz viszonyítva).

Sorrend: (1) $P_T$ dBW-ben, (2) a mérleg összeadása, (3) visszaváltás wattba.`,
    steps: [
      {
        id: 'pt_dbw',
        prompt: 'Mekkora az adóteljesítmény dBW-ben, $P_{T,\\mathrm{dBW}}$?',
        hints: [
          'Teljesítményt váltasz, ezért $10\\lg$ kell.',
          '$P_{T,\\mathrm{dBW}}=10\\lg\\dfrac{P_T}{1\\ \\mathrm W}=10\\lg25$.',
        ],
        expected: { kind: 'number', value: 13.98, unit: 'dBW', tol: 0.005 },
        placeholder: 'dBW',
        mistakes: [
          { when: { kind: 'number', value: 27.96, unit: 'dBW' }, msg: '$20\\lg$-gel számoltál. Teljesítményarányra $10\\lg$ kell (a $20\\lg$ feszültségre, térerősségre való).' },
        ],
        explain: `**Képlet:** $P_{T,\\mathrm{dBW}}=10\\lg\\dfrac{P_T}{1\\ \\mathrm W}$

**Behelyettesítés:** $P_T\\mapsto25\\ \\mathrm W$

**Számolva:** $10\\lg25=13{,}98\\approx14{,}0\\ \\mathrm{dBW}$`,
      },
      {
        id: 'pr_dbw',
        prompt: 'Mekkora a vett teljesítmény dBW-ben, $P_R$?',
        hints: [
          'Nyereség szoroz → dB-ben hozzáad; csillapítás oszt → levon.',
          '$P_R=P_T+G_T+G_R-a_0$ (minden dB-ben).',
          '$P_R=14{,}0+13+3-182{,}0$ dBW.',
        ],
        expected: { kind: 'number', value: -152.0, unit: 'dBW', tol: 0.002 },
        placeholder: 'dBW',
        mistakes: [
          { when: { kind: 'number', value: -141, unit: 'dBW' }, msg: 'A 25 W-ot közvetlenül írtad be. A mérlegben minden tag dB-ben van: $P_T=10\\lg25=14{,}0\\ \\mathrm{dBW}$.' },
          { when: { kind: 'number', value: -184, unit: 'dBW' }, msg: 'Az antennanyereségeket levontad. A nyereség **növeli** a vett teljesítményt, ezért hozzáadjuk.' },
        ],
        explain: `**Képlet:** $P_R=P_T+G_T+G_R-a_0$

**Behelyettesítés:** $P_T\\mapsto14{,}0\\ \\mathrm{dBW}$, $G_T\\mapsto13\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$, $a_0\\mapsto182{,}0\\ \\mathrm{dB}$

**Számolva:** $P_R=14{,}0+13+3-182{,}0=-152{,}0\\ \\mathrm{dBW}$

dB-ben a szorzás összeadás: a nyereség szoroz, a csillapítás oszt.`,
      },
      {
        id: 'pr_w',
        prompt: 'Mennyi ez wattban?',
        hints: [
          'Visszaváltás: $P=10^{P_\\mathrm{dBW}/10}\\ \\mathrm W$.',
          '$10^{-15{,}20}\\ \\mathrm W$.',
        ],
        expected: { kind: 'number', value: 6.3e-16, unit: 'W', tol: 0.02 },
        placeholder: 'W',
        mistakes: [
          { when: { kind: 'number', value: 2.51e-8, unit: 'W' }, msg: '20-szal osztottad a dB-t. Teljesítménynél $P=10^{P_\\mathrm{dBW}/10}$.' },
        ],
        explain: `**Képlet:** $P_R=10^{P_{R,\\mathrm{dBW}}/10}\\ \\mathrm W$

**Behelyettesítés:** $10^{-152{,}0/10}=10^{-15{,}20}$

**Számolva:** $P_R\\approx6{,}3\\cdot10^{-16}\\ \\mathrm W$

Ez rendkívül kicsi teljesítmény, ezért kell a GPS-vevőnek nagyon érzékenynek lennie.`,
      },
    ],
    summary: `- $P_T=10\\lg25=14{,}0\\ \\mathrm{dBW}$
- $P_R=P_T+G_T+G_R-a_0=$ **−152,0 dBW** $\\approx6{,}3\\cdot10^{-16}\\ \\mathrm W$

**Csapda:** wattot és dB-t nem lehet összeadni; teljesítményre $10\\lg$.`,
  },
  {
    id: 'ka_028',
    exam: 'K 028',
    topic: 'ka05',
    title: 'GPS-vevő tartaléka',
    statement: `Egy GPS-vevő érzékenysége $P_{\\min}=-160\\,\\mathrm{dBW}$, ennél gyengébb jelet már nem tud venni.
Előző részből: szabad térben a vett teljesítmény $P_R=-152{,}0\\,\\mathrm{dBW}$.

Kérdés: Mekkora járulékos csillapítást (például lombozatét vagy esőét) visel még el az összeköttetés?`,
    source: '5-ösöm, GPS-összeköttetés a)',
    start: `A tartalék a vett szint és a vevő érzékenysége közötti különbség, dB-ben egyszerű kivonás. Vigyázz az előjelekkel: mindkét szint negatív dBW. A kérdés második fele fogalmi: miért nem tesznek nagyobb nyereségű antennát a műholdra.`,
    steps: [
      {
        id: 'tartalek',
        prompt: 'Mekkora a tartalék dB-ben?',
        hints: [
          'Tartalék = vett szint − legkisebb vehető szint.',
          '$-152{,}0-(-160)$ dB.',
        ],
        expected: { kind: 'number', value: 8, unit: 'dB', tol: 0.01 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: -8, unit: 'dB' }, msg: 'Fordítva vontál ki. A vett jel (−152 dBW) **erősebb** az érzékenységnél (−160 dBW), a tartalék pozitív.' },
          { when: { kind: 'number', value: 312, unit: 'dB' }, msg: 'A két negatív szint abszolút értékét adtad össze. A tartalék a **különbség**: $-152-(-160)$.' },
        ],
        explain: `**Képlet:** tartalék $=P_R-P_{\\min}$

**Behelyettesítés:** $P_R\\mapsto-152{,}0\\ \\mathrm{dBW}$, $P_{\\min}\\mapsto-160\\ \\mathrm{dBW}$

**Számolva:** $-152{,}0+160\\approx8\\ \\mathrm{dB}$

Ennyivel csökkenhet még a jel (lombozat, eső), mielőtt a vevő elveszti.`,
      },
      {
        id: 'miert',
        prompt: 'Miért nem tesznek nagyobb nyereségű antennát a műholdra, hogy nagyobb legyen a tartalék?',
        hints: ['Nagyobb nyereség = keskenyebb nyaláb. Kit kell kiszolgálnia egy GPS-műholdnak?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A keskeny nyaláb nem világítaná meg a műholdról látható teljes Földet.', correct: true },
            { text: 'A nagyobb nyereség növelné a szabadtéri csillapítást is.', why: 'A szabadtéri csillapítás izotróp antennák között értendő, az antennanyereségtől független.' },
            { text: 'A nagyobb nyereségű antenna több adóteljesítményt igényelne.', why: 'A nyereség az irányítottságból jön, nem több teljesítményből: ugyanazt a teljesítményt koncentrálja kisebb térszögbe.' },
            { text: 'A tartalék nem függ a műhold antennájától, csak a vevőtől.', why: '$G_T$ közvetlenül benne van a mérlegben ($P_R=P_T+G_T+G_R-a_0$), tehát növelné a tartalékot.' },
          ],
        },
        explain: 'A nyereség és a nyalábszélesség fordítottan arányos. A GPS-műholdnak a róla látható **teljes** földfelszínt kell lefednie, ezért a nyaláb nem lehet keskenyebb, így a nyereség sem lehet nagyobb (~13 dB).',
      },
    ],
    summary: `- Tartalék $=P_R-P_{\\min}=-152{,}0-(-160)\\approx$ **8 dB**
- A műhold antennanyeresége azért korlátos, mert a nyalábnak a teljes látható Földet kell lefednie.

**Csapda:** negatív dBW-szinteknél az előjel.`,
  },
  {
    id: 'ka_029',
    exam: 'K 029',
    topic: 'ka05',
    title: 'Botantenna hatásos felülete, 600 kHz',
    statement: `Egy sík talaj felett álló, rövid, függőleges botantenna nyeresége $G=3$ ($4{,}77\\,\\mathrm{dB}$), az üzemi frekvencia $f=600\\,\\mathrm{kHz}$. Számoljunk $4\\pi\\approx12{,}5$-del.

Kérdés: Mekkora az antenna $A_h$ hatásos felülete?`,
    source: 'vizsga 2013.06.11., 2. a)',
    start: `A hatásos felület a nyereségből és a hullámhosszból jön, a bot fizikai méretének nincs köze hozzá. Először a hullámhosszt számold ki (vigyázz, kHz!), aztán írd fel a nyereség és a hatásos felület kapcsolatát. A képletbe a nyereség **viszonyszámként** kerül, nem dB-ben.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz, $\\lambda$?',
        hints: ['$\\lambda=c/f$, a frekvenciát Hz-ben írd: $6\\cdot10^5\\ \\mathrm{Hz}$.'],
        expected: { kind: 'number', value: 500, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'm' }, msg: 'A 600 kHz-et MHz-nek vetted. $600\\ \\mathrm{kHz}=6\\cdot10^5\\ \\mathrm{Hz}$.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac cf$

**Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{6\\cdot10^5\\ \\mathrm{Hz}}$

**Számolva:** $\\lambda=500\\ \\mathrm m$ (középhullám).`,
      },
      {
        id: 'kepl',
        prompt: 'Írd fel a hatásos felület képletét $G$ és $\\lambda$ jelekkel! ($\\pi$ = pi)',
        hints: ['Az izotróp antenna hatásos felülete $\\lambda^2/4\\pi$; egy $G$ nyereségű antennáé ennek $G$-szerese.'],
        expected: { kind: 'formula', expr: 'G*lambda^2/(4*pi)', vars: { G: [1, 50], lambda: [0.1, 100] } },
        mistakes: [
          { when: { kind: 'formula', expr: '4*pi*G/lambda^2', vars: { G: [1, 50], lambda: [0.1, 100] } }, msg: 'Ez fordított: a $G=4\\pi A_h/\\lambda^2$ összefüggést rossz irányba rendezted. $A_h=G\\lambda^2/4\\pi$.' },
          { when: { kind: 'formula', expr: 'G*lambda/(4*pi)', vars: { G: [1, 50], lambda: [0.1, 100] } }, msg: 'A felület hossz négyzete: a hullámhossz **négyzete** kell.' },
        ],
        explain: '$A_h=\\dfrac{G\\lambda^2}{4\\pi}$. A hatásos felület a hullámhossz négyzetével nő.',
      },
      {
        id: 'ah',
        prompt: 'Mekkora $A_h$? ($4\\pi\\approx12{,}5$)',
        hints: [
          'A nyereséget viszonyszámként ($G=3$) írd be, ne dB-ben.',
          '$A_h=\\dfrac{3\\cdot500^2}{12{,}5}$ m².',
        ],
        expected: { kind: 'number', value: 60000, unit: 'm²', tol: 0.01 },
        placeholder: 'm²',
        mistakes: [
          { when: { kind: 'number', value: 95400, unit: 'm²' }, msg: 'A nyereséget dB-ben (4,77) írtad be. A képletbe viszonyszám kell: $G=3$.' },
          { when: { kind: 'number', value: 20000, unit: 'm²' }, msg: 'Kimaradt a $G=3$ szorzó: ez az izotróp antenna hatásos felülete lenne.' },
        ],
        explain: `**Képlet:** $A_h=\\dfrac{G\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G\\mapsto3$, $\\lambda\\mapsto500\\ \\mathrm m$, $4\\pi\\mapsto12{,}5$

**Számolva:** $A_h=\\dfrac{3\\cdot250\\,000}{12{,}5}\\approx60\\,000\\ \\mathrm{m^2}$ (pontos $4\\pi$-vel $59\\,683\\ \\mathrm{m^2}$)

Egy rövid bot hatásos felülete 6 hektár: a hullámhossz négyzetével nő, nem a fizikai mérettel.`,
      },
    ],
    summary: `- $\\lambda=500\\ \\mathrm m$
- $A_h=G\\lambda^2/4\\pi\\approx$ **60 000 m²**

**Csapda:** $G$ viszonyszámként (3), nem dB-ben (4,77) kerül a képletbe; a kHz-et Hz-re váltani.`,
  },
  {
    id: 'ka_030',
    exam: 'K 030',
    topic: 'ka05',
    title: 'Hatásos felület, $G=4\\pi$, 30 MHz',
    statement: `Egy antenna nyeresége $G=4\\pi$ (kb. $11\\,\\mathrm{dB}$), az üzemi frekvencia $f=30\\,\\mathrm{MHz}$.

Kérdés: Mekkora az antenna $A_h$ hatásos felülete?`,
    source: 'vizsga 2014.12.22., 1.',
    start: `Ugyanaz a recept, mint mindig: hullámhossz a frekvenciából, majd $A_h=G\\lambda^2/4\\pi$. Itt a nyereség épp $4\\pi$, figyeld meg, mi egyszerűsödik ki. A végén érdemes ellenőrizni a megadott dB-értéket is.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(3\\cdot10^7)$ m.'],
        expected: { kind: 'number', value: 10, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 0.1, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). $\\lambda=c/f$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{3\\cdot10^7\\ \\mathrm{Hz}}$. **Számolva:** $\\lambda=10\\ \\mathrm m$.',
      },
      {
        id: 'ah',
        prompt: 'Mekkora a hatásos felület, $A_h$?',
        hints: [
          '$A_h=\\dfrac{G\\lambda^2}{4\\pi}$.',
          '$G=4\\pi$, így a $4\\pi$ kiesik: $A_h=\\lambda^2$.',
        ],
        expected: { kind: 'number', value: 100, unit: 'm²', tol: 0.005 },
        placeholder: 'm²',
        mistakes: [
          { when: { kind: 'number', value: 1256.6, unit: 'm²' }, msg: 'Elmaradt az osztás $4\\pi$-vel: $A_h=G\\lambda^2/4\\pi$, és $G=4\\pi$ éppen kiesik.' },
          { when: { kind: 'number', value: 10, unit: 'm²' }, msg: 'A hullámhosszt nem emelted négyzetre. $A_h=\\lambda^2=10^2$.' },
        ],
        explain: `**Képlet:** $A_h=\\dfrac{G\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G\\mapsto4\\pi$, $\\lambda\\mapsto10\\ \\mathrm m$

**Számolva:** $A_h=\\dfrac{4\\pi\\cdot10^2}{4\\pi}=100\\ \\mathrm{m^2}$

Tipp: ha $G=4\\pi$, a hatásos felület mindig $\\lambda^2$.`,
      },
      {
        id: 'gdb',
        prompt: 'Ellenőrzés: mennyi a $G=4\\pi$ nyereség dB-ben?',
        hints: ['Nyereség (teljesítményarány) → $10\\lg$.', '$10\\lg(4\\pi)=10\\lg12{,}57$.'],
        expected: { kind: 'number', value: 10.99, unit: 'dB', tol: 0.01 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 21.98, unit: 'dB' }, msg: 'A nyereség teljesítményarány, ezért $10\\lg$, nem $20\\lg$.' },
        ],
        explain: '**Képlet:** $G_\\mathrm{dB}=10\\lg G$. **Behelyettesítés:** $10\\lg12{,}57$. **Számolva:** $\\approx11\\ \\mathrm{dB}$, egyezik a feladatban megadottal.',
      },
    ],
    summary: `- $\\lambda=10\\ \\mathrm m$, $A_h=G\\lambda^2/4\\pi=\\lambda^2=$ **100 m²**
- $G=4\\pi\\approx11\\ \\mathrm{dB}$

**Tipp:** $G=4\\pi$ esetén $A_h=\\lambda^2$.`,
  },
  {
    id: 'ka_031',
    exam: 'K 031',
    topic: 'ka05',
    title: 'Parabolaantenna nyeresége, 3 GHz',
    statement: `Egy parabolaantenna tükrének sugara $R=0{,}5\\,\\mathrm m$, az üzemi frekvencia $f=3\\,\\mathrm{GHz}$. A hatásos felület a tükör felületével egyezik meg.

Kérdés: Mekkora az antenna $G$ nyeresége?`,
    source: 'Marosi 2016, mgP_4b',
    start: `Most fordított az irány: a hatásos felületet ismerjük (a tükör kör alakú felülete), és ebből kell a nyereséget kiszámolni. Kell a hullámhossz, a tükör felülete ($R$ a **sugár**!), majd $G=4\\pi A_h/\\lambda^2$. A végén válts dB-be, és ellenőrizd fejben $\\pi^2\\approx10$-zel.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(3\\cdot10^9)$ m.'],
        expected: { kind: 'number', value: 0.1, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). $\\lambda=c/f$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{3\\cdot10^9\\ \\mathrm{Hz}}$. **Számolva:** $\\lambda=0{,}1\\ \\mathrm m$.',
      },
      {
        id: 'ah',
        prompt: 'Mekkora a tükör felülete, vagyis $A_h$?',
        hints: ['Kör területe: $R^2\\pi$.', '$0{,}5^2\\cdot\\pi$ m².'],
        expected: { kind: 'number', value: 0.7854, unit: 'm²', tol: 0.01 },
        placeholder: 'm²',
        mistakes: [
          { when: { kind: 'number', value: 3.1416, unit: 'm²' }, msg: 'Az $R=0{,}5\\ \\mathrm m$ a **sugár**, nem az átmérő. $A_h=R^2\\pi=0{,}25\\pi$.' },
          { when: { kind: 'number', value: 1.5708, unit: 'm²' }, msg: 'A sugarat nem emelted négyzetre: $A_h=R^2\\pi$.' },
        ],
        explain: '**Képlet:** $A_h=R^2\\pi$. **Behelyettesítés:** $R\\mapsto0{,}5\\ \\mathrm m$. **Számolva:** $A_h=0{,}25\\pi\\approx0{,}785\\ \\mathrm{m^2}$.',
      },
      {
        id: 'g',
        prompt: 'Mekkora a nyereség viszonyszámként, $G$?',
        hints: [
          '$G=\\dfrac{4\\pi A_h}{\\lambda^2}$.',
          '$G=\\dfrac{4\\pi\\cdot0{,}25\\pi}{0{,}1^2}=100\\pi^2$.',
        ],
        expected: { kind: 'number', value: 987, unit: '', tol: 0.01, alt: [1000] },
        mistakes: [
          { when: { kind: 'number', value: 78.5, unit: '' }, msg: 'Kimaradt a $4\\pi$ szorzó: $G=4\\pi A_h/\\lambda^2$.' },
          { when: { kind: 'number', value: 98.7, unit: '' }, msg: 'A hullámhosszt nem emelted négyzetre: a nevezőben $\\lambda^2=0{,}01$ áll.' },
        ],
        explain: `**Képlet:** $G=\\dfrac{4\\pi A_h}{\\lambda^2}$

**Behelyettesítés:** $A_h\\mapsto0{,}25\\pi\\ \\mathrm{m^2}$, $\\lambda\\mapsto0{,}1\\ \\mathrm m$

**Számolva:** $G=\\dfrac{\\pi^2}{0{,}01}=100\\pi^2\\approx987$

Fejben: $\\pi^2\\approx10$, így $G\\approx1000$.`,
      },
      {
        id: 'gdb',
        prompt: 'Mennyi a nyereség dB-ben?',
        hints: ['$G_\\mathrm{dB}=10\\lg G=10\\lg987$.'],
        expected: { kind: 'number', value: 29.94, unit: 'dB', tol: 0.01, alt: [30] },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 59.9, unit: 'dB' }, msg: 'A nyereség teljesítményarány: $10\\lg$, nem $20\\lg$.' },
        ],
        explain: '**Képlet:** $G_\\mathrm{dB}=10\\lg G$. **Behelyettesítés:** $10\\lg987$. **Számolva:** $\\approx29{,}9\\ \\mathrm{dB}\\approx30\\ \\mathrm{dB}$. Azonos tükörrel a nyereség a frekvencia négyzetével nő.',
      },
    ],
    summary: `| | érték |
|---|---|
| $\\lambda$ | 0,1 m |
| $A_h=R^2\\pi$ | 0,785 m² |
| $G=4\\pi A_h/\\lambda^2$ | **≈ 987** (≈ 1000) |
| $G_\\mathrm{dB}$ | **≈ 30 dB** |

**Csapda:** $R$ sugár, nem átmérő; $10\\lg$ a dB-hez.`,
  },
]
