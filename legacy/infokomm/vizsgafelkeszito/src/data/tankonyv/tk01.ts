import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema01.tex (Jelek, teljesítmény, csúcstényező), 1–11. feladat

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 1.
  {
    id: 'tk01_01',
    exam: 'TK 1.1',
    topic: 'tk01',
    title: '3 sin + 4 cos: csúcsérték, teljesítmény, csúcstényező',
    statement: 'Határozza meg az $x(t)=3\\sin(2\\pi Ft)+4\\cos(2\\pi Ft)$ jel csúcstényezőjét, maximális értékét és teljesítményét!',
    source: 'Tankönyv 1. fejezet, 1. feladat · ALL-IN 90. oldal, aiD_1_1 (és 5-ösöm 2. oldal)',
    start: `A két tag **azonos frekvenciájú**, csak negyed periódussal el vannak tolva egymáshoz képest. Ezért nem érik el egyszerre a csúcsukat, és az összegük **egyetlen szinusz**.

- Először vond össze: $a\\sin\\omega t+b\\cos\\omega t=A\\sin(\\omega t+\\varphi)$. Gondolj két egymásra merőleges nyílra: az eredő hossza Pitagorasz-tétellel jön ki.
- A maximális érték ennek az egy szinusznak az amplitúdója.
- A teljesítmény a két tag teljesítményének összege ($\\sin\\cdot\\cos$ átlaga 0), vagy ugyanez az összevont szinuszból.
- Végül a csúcstényező: $C=\\hat x/x_\\mathrm{eff}$.`,
    steps: [
      {
        id: 'osszevon',
        prompt: 'Hogyan kapod meg az $a\\sin\\omega t+b\\cos\\omega t$ összeg csúcsértékét?',
        hints: ['A szinusz és a koszinusz negyed periódussal el van tolva: mint két egymásra merőleges fazor.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\hat x=\\sqrt{a^2+b^2}$ (Pitagorasz)', correct: true },
            { text: '$\\hat x=a+b$ (a csúcsok összeadódnak)', why: 'A két tag soha nem éri el egyszerre a csúcsát (negyed periódus eltolás), ezért az amplitúdók nem adódnak össze egyszerűen.' },
            { text: '$\\hat x=\\max(a,b)$ (a nagyobb tag)', why: 'A kisebb tag is hozzáad a csúcshoz: az eredő fazor hosszabb bármelyik összetevőnél.' },
            { text: '$\\hat x=(a+b)/\\sqrt2$ (a 45°-os pontban)', why: 'Ez a $\\sin=\\cos$ pontbeli érték. A maximum csak $a=b$ esetén van 45°-nál, itt máshol (lásd a fázist).' },
          ],
        },
        explain: 'Az addíciós tételből $a\\sin\\omega t+b\\cos\\omega t=\\sqrt{a^2+b^2}\\,\\sin(\\omega t+\\varphi)$, $\\mathrm{tg}\\,\\varphi=b/a$. Az eredő egyetlen szinusz, amplitúdója a két merőleges „nyíl” eredőjének hossza.',
      },
      {
        id: 'csucs',
        prompt: 'Mekkora a jel maximális értéke, $\\hat x$?',
        hints: ['$a=3$, $b=4$.', '$\\hat x=\\sqrt{3^2+4^2}$'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'A két amplitúdót adtad össze. A szinusz és a koszinusz nem éri el egyszerre a csúcsát: $\\sqrt{3^2+4^2}$ kell.' },
          { when: { kind: 'number', value: 4.9497, unit: '' }, msg: 'Ez a $\\sin=\\cos$ (45°-os) pontbeli érték, $7/\\sqrt2$, ezt rontja el a gyűjtemény is. A maximum nem ott van, hanem ahol $\\omega t+\\varphi=90^\\circ$.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez csak a nagyobbik tag amplitúdója. Az eredő fazor hosszabb: $\\sqrt{a^2+b^2}$.' },
        ],
        explain: `**Képlet:** $\\hat x=A=\\sqrt{a^2+b^2}$

**Behelyettesítés:** $a\\mapsto3$, $b\\mapsto4$

**Számolva:** $\\hat x=\\sqrt{9+16}=\\sqrt{25}=5$

A jel tehát $x(t)=5\\sin(\\omega t+\\varphi)$, legnagyobb értéke 5.`,
      },
      {
        id: 'fazis',
        prompt: 'Mekkora az összevont szinusz kezdőfázisa, $\\varphi$ (fokban)?',
        hints: ['$A\\cos\\varphi=a$, $A\\sin\\varphi=b$, tehát $\\mathrm{tg}\\,\\varphi=b/a$.', '$\\varphi=\\mathrm{arctg}(4/3)$'],
        expected: { kind: 'number', value: 53.13, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 36.87, unit: 'fok' }, msg: 'Fordítva osztottál ($\\mathrm{arctg}(3/4)$). Az $a\\sin+b\\cos$ alakban $\\mathrm{tg}\\,\\varphi=b/a$, ahol $b$ a koszinuszos tag (4).' },
          { when: { kind: 'number', value: 45, unit: 'fok' }, msg: '45° csak $a=b$ esetén jönne ki. Itt $\\mathrm{tg}\\,\\varphi=4/3$.' },
        ],
        explain: `**Képlet:** $\\mathrm{tg}\\,\\varphi=\\dfrac ba$

**Behelyettesítés:** $b\\mapsto4$, $a\\mapsto3$

**Számolva:** $\\varphi=\\mathrm{arctg}\\,\\tfrac43=53{,}1^\\circ$

Tehát $x(t)=5\\sin(\\omega t+53{,}1^\\circ)$: a maximum nem a 45°-os ($\\sin=\\cos$) pontban van.`,
      },
      {
        id: 'telj',
        prompt: 'Mekkora a jel átlagteljesítménye 1 Ω-on, $P$?',
        hints: ['A $\\sin$ és a $\\cos$ szorzatának átlaga 0, ezért a teljesítmények összeadódnak.', 'Egy $A$ amplitúdójú szinusz teljesítménye $A^2/2$: $P=3^2/2+4^2/2$.'],
        expected: { kind: 'number', value: 12.5, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'W' }, msg: 'A $/2$ hiányzik: szinusz teljesítménye $A^2/2$, mert $\\sin^2$ átlaga $1/2$.' },
          { when: { kind: 'number', value: 24.5, unit: 'W' }, msg: 'Ez $7^2/2$: a csúcsot $3+4=7$-nek vetted. A két tag teljesítménye adódik össze, nem az amplitúdójuk.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{a^2}{2}+\\dfrac{b^2}{2}$ (vagy $A^2/2$)

**Behelyettesítés:** $a\\mapsto3$, $b\\mapsto4$

**Számolva:** $P=4{,}5+8=12{,}5\\ \\mathrm{W}$; ellenőrzés: $5^2/2=12{,}5$ ✓

A két út ugyanazt adja, mert a $\\sin\\cdot\\cos$ vegyes tag átlaga nulla.`,
      },
      {
        id: 'c',
        prompt: 'Mekkora a csúcstényező, $C$? (írhatod `√2` alakban is)',
        hints: ['$x_\\mathrm{eff}=\\sqrt P$, $C=\\hat x/x_\\mathrm{eff}$.', '$C=5/\\sqrt{12{,}5}$'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: 'Fordítva osztottál. $C=\\hat x/x_\\mathrm{eff}$, ezért mindig $\\ge1$.' },
          { when: { kind: 'number', value: 1.9799, unit: '' }, msg: 'Ez $7/\\sqrt{12{,}5}$: rossz csúcsértékkel számoltál. A csúcs 5, nem 7.' },
          { when: { kind: 'number', value: 0.4, unit: '' }, msg: 'Ez $\\hat x/P$. A nevezőbe az **effektív érték** kell, $\\sqrt P$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat x}{x_\\mathrm{eff}}=\\dfrac{\\hat x}{\\sqrt P}$

**Behelyettesítés:** $\\hat x\\mapsto5$, $P\\mapsto12{,}5$

**Számolva:** $x_\\mathrm{eff}=3{,}54$, $C=5/3{,}54=\\sqrt2\\approx1{,}41$

Mint minden (egyetlen) szinuszé: az összevont jel is szinusz.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $\\hat x$ | 5 |
| $\\varphi$ | 53,1° |
| $P$ (1 Ω) | 12,5 W |
| $C$ | $\\sqrt2\\approx1{,}41$ |

**Csapda:** a csúcs nem $3+4=7$, és nem is a $\\sin=\\cos$ pontbeli $7/\\sqrt2\\approx4{,}95$ (a gyűjtemény ezt rontja el), hanem $\\sqrt{3^2+4^2}=5$.`,
  },

  // ------------------------------------------------------------------ 2.
  {
    id: 'tk01_02',
    exam: 'TK 1.2',
    topic: 'tk01',
    title: 'Két koszinusz, $f_1/f_2=\\sqrt2$',
    statement: 'Mekkora az $x(t)=2\\cos(2\\pi f_1t)+2\\cos(2\\pi f_2t)$ jel csúcstényezője, legnagyobb értéke és teljesítménye, ha $f_1/f_2=\\sqrt2$?',
    source: 'Tankönyv 1. fejezet, 2. feladat · ALL-IN 90. oldal, aiD_1_2',
    start: `Itt a két tag **különböző frekvenciájú**, és a frekvenciák aránya **irracionális**. Ez a kulcs:

- A teljesítmény: különböző frekvenciák, ezért a teljesítmények egyszerűen összeadódnak.
- A csúcs: a két fázis egymáshoz képest „végigvándorol”, és előbb-utóbb tetszőlegesen közel kerülnek ahhoz a pillanathoz, amikor mindkét koszinusz egyszerre 1.
- Végül $C=\\hat x/\\sqrt P$. Hasonlítsd össze az azonos frekvenciás esettel!`,
    steps: [
      {
        id: 'csucs_miert',
        prompt: 'Mekkora a két koszinusz összegének legnagyobb értéke, és miért?',
        hints: ['Az irracionális frekvenciaarány miatt a két fázis minden lehetséges párosítást bejár.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$2+2=4$, mert a két csúcs tetszőlegesen közel kerül', correct: true },
            { text: '$\\sqrt{2^2+2^2}=2\\sqrt2$, fazoros összegzéssel', why: 'A fazoros (Pitagorasz) összegzés csak **azonos** frekvenciájú tagokra érvényes. Különböző frekvenciáknál a fázisviszony folyton változik.' },
            { text: '$2$, mert a két csúcs sosem esik egybe', why: 'Pontosan egybe valóban nem esnek, de irracionális aránynál **tetszőlegesen közel** kerülnek, így a csúcs 4-hez tart.' },
            { text: 'Nem dönthető el, a kezdőfázistól függ', why: 'Racionális aránynál függne a fázistól; irracionálisnál a fázisok minden párosítást bejárnak, így a kezdőfázis nem számít.' },
          ],
        },
        explain: 'Egyik tag sem lehet 2-nél nagyobb, és mivel $f_1/f_2=\\sqrt2$ irracionális, a két fázis tetszőlegesen közel kerül a $(0,0)$ párhoz, ahol mindkét koszinusz 1. Ezért $\\hat x=2+2=4$ (tetszőlegesen megközelíthető).',
      },
      {
        id: 'telj',
        prompt: 'Mekkora a jel teljesítménye 1 Ω-on, $P$?',
        hints: ['Különböző frekvenciák: a teljesítmények összeadódnak.', '$P=2^2/2+2^2/2$'],
        expected: { kind: 'number', value: 4, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'W' }, msg: 'A $/2$ hiányzik: egy $A$ amplitúdójú szinusz teljesítménye $A^2/2$, nem $A^2$.' },
          { when: { kind: 'number', value: 16, unit: 'W' }, msg: 'Ez $\\hat x^2$: a csúcsértékből nem kapod meg a teljesítményt. A két tag teljesítményét kell összeadni.' },
          { when: { kind: 'number', value: 2, unit: 'W' }, msg: 'Ez csak az egyik tag teljesítménye. A két különböző frekvenciájú tag teljesítménye összeadódik.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{A_1^2}{2}+\\dfrac{A_2^2}{2}$

**Behelyettesítés:** $A_1\\mapsto2$, $A_2\\mapsto2$

**Számolva:** $P=2+2=4\\ \\mathrm{W}$

A vegyes tag ($\\cos\\omega_1t\\cos\\omega_2t$) átlaga nulla, ezért nincs kölcsönhatás a teljesítményben.`,
      },
      {
        id: 'c',
        prompt: 'Mekkora a csúcstényező, $C$?',
        hints: ['$C=\\hat x/\\sqrt P$', '$C=4/\\sqrt4$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez $\\hat x/P$. A nevezőben az effektív érték, $\\sqrt P=2$ áll.' },
          { when: { kind: 'number', value: Math.SQRT2, unit: '' }, msg: '$\\sqrt2$ egyetlen szinuszé (azonos frekvenciánál jönne ki). Itt a csúcs 4, az effektív érték 2.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat x}{\\sqrt P}$

**Behelyettesítés:** $\\hat x\\mapsto4$, $P\\mapsto4$

**Számolva:** $C=4/2=2$

Két egyforma, összemérhetetlen frekvenciájú szinusz összegének csúcstényezője 2.`,
      },
      {
        id: 'azonos',
        prompt: 'Összehasonlításul: mekkora lenne $C$, ha $f_1=f_2$ volna?',
        hints: ['Azonos frekvenciánál $x=4\\cos(2\\pi ft)$: egyetlen szinusz.'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Azonos frekvenciánál az összeg egyetlen szinusz, $4\\cos$, és minden szinusz csúcstényezője $\\sqrt2$.' }],
        explain: `**Képlet:** egyetlen szinuszra $C=\\dfrac{A}{A/\\sqrt2}$

**Behelyettesítés:** $A\\mapsto4$ ($x=4\\cos\\omega t$)

**Számolva:** $\\hat x=4$, $P=4^2/2=8$, $C=4/\\sqrt8=\\sqrt2$

A különbség (2 helyett $\\sqrt2$) az összemérhetetlenségből adódik: azonos frekvenciánál a teljesítmény is más (8, nem 4).`,
      },
    ],
    summary: `| mennyiség | $f_1/f_2=\\sqrt2$ | $f_1=f_2$ |
|---|---|---|
| $\\hat x$ | 4 | 4 |
| $P$ | 4 | 8 |
| $C$ | 2 | $\\sqrt2$ |

**Csapda:** a fazoros (Pitagorasz) összegzés csak azonos frekvenciára jó. Különböző frekvenciáknál a teljesítmény adódik össze, a csúcs (irracionális aránynál) az amplitúdók összege.`,
  },

  // ------------------------------------------------------------------ 3.
  {
    id: 'tk01_03',
    exam: 'TK 1.3',
    topic: 'tk01',
    title: '4 sin − 3 cos: négy állítás',
    statement: `Az $s(t)=4\\sin(2\\pi f_0t)-3\\cos(2\\pi f_0t)$ jel:

- A) csúcsértéke 4.
- B) csúcstényezője $1/\\sqrt2$.
- C) $t=42/f_0$-ban az értéke $-4$.
- D) átlagteljesítménye 3,5.

Melyik igaz?`,
    source: 'Tankönyv 1. fejezet, 3. feladat · ALL-IN 91. oldal, aiD_1_3 (feleletválasztós 4.6.)',
    start: `Mind a négy állítást külön ellenőrizd, egy-egy rövid számolással.

- A) és B): a két tag azonos frekvenciájú, tehát összevonható egyetlen szinusszá ($\\sqrt{a^2+b^2}$). A negatív előjel a csúcsot nem változtatja.
- C): helyettesítsd be az időpontot; nézd meg, hány teljes periódus az argumentum.
- D): a teljesítmény a két tag teljesítményének összege; a négyzetre emelésnél az előjel eltűnik.`,
    steps: [
      {
        id: 'a',
        prompt: 'A) Mekkora a jel csúcsértéke, $\\hat s$?',
        hints: ['$a=4$, $b=-3$; az összevonás: $\\sqrt{a^2+b^2}$.', '$\\hat s=\\sqrt{4^2+(-3)^2}$'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez csak a szinuszos tag amplitúdója (az A állítás). Az eredő fazor hosszabb: $\\sqrt{4^2+3^2}$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Az előjelet kivontad ($4-3$). A $b=-3$ a négyzetre emeléskor pozitív lesz: $\\sqrt{16+9}$.' },
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'Az amplitúdók nem adódnak össze: a $\\sin$ és a $\\cos$ nem éri el egyszerre a csúcsát.' },
        ],
        explain: `**Képlet:** $\\hat s=\\sqrt{a^2+b^2}$

**Behelyettesítés:** $a\\mapsto4$, $b\\mapsto-3$

**Számolva:** $\\hat s=\\sqrt{16+9}=5$

Az A állítás (csúcs = 4) tehát **hamis**.`,
      },
      {
        id: 'b',
        prompt: 'B) Mekkora a csúcstényező, $C$?',
        hints: ['Az összeg egyetlen szinusz.', 'Szinuszra $C=A/(A/\\sqrt2)$.'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: 'Ez a B állítás értéke, és fordított osztás: $C=\\hat s/s_\\mathrm{eff}\\ge1$ mindig, ezért $1/\\sqrt2$ eleve nem lehet csúcstényező.' }],
        explain: `**Képlet:** $C=\\dfrac{\\hat s}{s_\\mathrm{eff}}$

**Behelyettesítés:** $\\hat s\\mapsto5$, $s_\\mathrm{eff}\\mapsto5/\\sqrt2$

**Számolva:** $C=\\sqrt2\\approx1{,}41$

A B állítás ($1/\\sqrt2$) **hamis**; már csak azért is, mert $C\\ge1$ mindig.`,
      },
      {
        id: 'c',
        prompt: 'C) Mekkora a jel értéke a $t=42/f_0$ időpontban?',
        hints: ['Az argumentum: $2\\pi f_0\\cdot42/f_0=84\\pi$, ez 42 teljes periódus.', '$\\sin(84\\pi)=0$, $\\cos(84\\pi)=1$.'],
        expected: { kind: 'number', value: -3, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -4, unit: '' }, msg: 'Ez a C állítás értéke. Egész számú periódusnál a $\\sin$ 0, a $\\cos$ 1, tehát csak a koszinuszos tag marad: $-3\\cdot1$.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Egész számú periódusnál a **szinusz** nulla, nem a koszinusz. Csak a $-3\\cos$ tag marad.' },
        ],
        explain: `**Képlet:** $s(t)=4\\sin(2\\pi f_0t)-3\\cos(2\\pi f_0t)$

**Behelyettesítés:** $t\\mapsto42/f_0$, az argumentum $84\\pi$

**Számolva:** $s=4\\cdot0-3\\cdot1=-3$

A C állítás ($-4$) **hamis**.`,
      },
      {
        id: 'd',
        prompt: 'D) Mekkora az átlagteljesítmény (1 Ω-on)?',
        hints: ['$P=a^2/2+b^2/2$; a négyzetben az előjel eltűnik.', '$P=4^2/2+3^2/2$'],
        expected: { kind: 'number', value: 12.5, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.5, unit: 'W' }, msg: 'Ez a D állítás: $(4^2-3^2)/2$. A mínusz előjel a négyzetre emeléskor eltűnik, a teljesítmények **összeadódnak**: $8+4{,}5$.' },
          { when: { kind: 'number', value: 25, unit: 'W' }, msg: 'A $/2$ hiányzik: szinuszos tag teljesítménye $A^2/2$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{a^2}{2}+\\dfrac{b^2}{2}$

**Behelyettesítés:** $a\\mapsto4$, $b\\mapsto-3$

**Számolva:** $P=8+4{,}5=12{,}5\\ \\mathrm{W}$ (ellenőrzés: $5^2/2$ ✓)

A D állítás (3,5) **hamis**.`,
      },
      {
        id: 'melyik',
        prompt: 'Melyik állítás igaz?',
        hints: ['Nézd vissza az előző négy lépés eredményét: 5, $\\sqrt2$, $-3$, 12,5.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak az A', why: 'A csúcsérték 5, nem 4: a 4 csak a szinuszos tag amplitúdója.' },
            { text: 'Az A, a B és a C', why: 'A gyűjtemény lapján ez a három van bekarikázva, de mindhárom hamis (5, $\\sqrt2$, $-3$ a helyes érték). Ha a karika a „hamis” jelölése, akkor jó.' },
            { text: 'Csak a D', why: 'A teljesítmény 12,5, nem 3,5: az előjel a négyzetben eltűnik, a tagok teljesítménye összeadódik.' },
            { text: 'Egyik sem', correct: true },
          ],
        },
        explain: '**Egyik állítás sem igaz:** $\\hat s=5$ (nem 4), $C=\\sqrt2$ (nem $1/\\sqrt2$), $s(42/f_0)=-3$ (nem $-4$), $P=12{,}5$ (nem 3,5).',
      },
    ],
    summary: `| állítás | helyes érték | igaz? |
|---|---|---|
| A) csúcs 4 | 5 | hamis |
| B) $C=1/\\sqrt2$ | $\\sqrt2$ | hamis |
| C) $s(42/f_0)=-4$ | $-3$ | hamis |
| D) $P=3{,}5$ | 12,5 | hamis |

**Csapda:** a negatív együttható a négyzetben pozitív lesz ($\\sqrt{16+9}$, $8+4{,}5$), és $C\\ge1$ mindig.`,
  },

  // ------------------------------------------------------------------ 4.
  {
    id: 'tk01_04',
    exam: 'TK 1.4',
    topic: 'tk01',
    title: '2 sin + 2 cos csúcstényezője',
    statement: 'Határozza meg az $x(t)=2\\sin(2\\pi ft)+2\\cos(2\\pi ft)$ jel csúcstényezőjét!',
    source: 'Tankönyv 1. fejezet, 4. feladat · ALL-IN 91. oldal, aiD_1_5',
    start: `Azonos frekvenciájú szinusz és koszinusz: vond össze **egyetlen szinusszá** ($\\sqrt{a^2+b^2}$ amplitúdó, $\\mathrm{tg}\\,\\varphi=b/a$). Ha a jel egyetlen szinusz, a csúcstényezője már ismert. Ellenőrzésként számold ki a csúcsértéket és a teljesítményt is.`,
    steps: [
      {
        id: 'ampl',
        prompt: 'Mekkora az összevont szinusz amplitúdója, $A$?',
        hints: ['$A=\\sqrt{a^2+b^2}$, $a=b=2$.'],
        expected: { kind: 'number', value: 2 * Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Az amplitúdókat összeadtad. A $\\sin$ és a $\\cos$ merőleges fazorok: $\\sqrt{2^2+2^2}=2\\sqrt2$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez egy tag amplitúdója. Az eredő a Pitagorasz-tétellel: $\\sqrt{8}$.' },
        ],
        explain: `**Képlet:** $A=\\sqrt{a^2+b^2}$

**Behelyettesítés:** $a\\mapsto2$, $b\\mapsto2$

**Számolva:** $A=\\sqrt8=2\\sqrt2\\approx2{,}83$

Ez egyben a jel csúcsértéke: $\\hat x=2\\sqrt2$.`,
      },
      {
        id: 'fazis',
        prompt: 'Mekkora a kezdőfázis, $\\varphi$ (fokban)?',
        hints: ['$\\mathrm{tg}\\,\\varphi=b/a=2/2$.'],
        expected: { kind: 'number', value: 45, unit: 'fok', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 90, unit: 'fok' }, msg: '90° a $\\sin$ és a $\\cos$ egymáshoz képesti eltolása. Az összeg fázisa $\\mathrm{arctg}(b/a)=\\mathrm{arctg}\\,1$.' }],
        explain: `**Képlet:** $\\mathrm{tg}\\,\\varphi=b/a$

**Behelyettesítés:** $b\\mapsto2$, $a\\mapsto2$

**Számolva:** $\\varphi=\\mathrm{arctg}\\,1=45^\\circ$

Tehát $x=2\\sqrt2\\sin(2\\pi ft+45^\\circ)$. Itt (és csak $a=b$ esetén) a maximum valóban a $\\sin=\\cos$ pontnál van.`,
      },
      {
        id: 'telj',
        prompt: 'Mekkora a teljesítmény (1 Ω-on), $P$?',
        hints: ['$P=A^2/2$ vagy $a^2/2+b^2/2$.', '$P=(2\\sqrt2)^2/2$'],
        expected: { kind: 'number', value: 4, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'W' }, msg: 'Ez $A^2$, a $/2$ hiányzik: szinusz teljesítménye $A^2/2$.' },
          { when: { kind: 'number', value: 2, unit: 'W' }, msg: 'Ez csak az egyik tag teljesítménye; a két tagé összeadódik ($2+2$).' },
        ],
        explain: `**Képlet:** $P=\\dfrac{A^2}{2}$

**Behelyettesítés:** $A\\mapsto2\\sqrt2$

**Számolva:** $P=8/2=4\\ \\mathrm{W}$ (ugyanez: $2^2/2+2^2/2=4$)`,
      },
      {
        id: 'c',
        prompt: 'Mekkora a csúcstényező, $C$?',
        hints: ['$C=\\hat x/\\sqrt P$', '$C=2\\sqrt2/\\sqrt4$'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez $4/\\sqrt4$: a csúcsot 4-nek vetted. A csúcs $2\\sqrt2$, nem $2+2$.' },
          { when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: 'Fordítva osztottál: $C=\\hat x/x_\\mathrm{eff}\\ge1$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat x}{\\sqrt P}$

**Behelyettesítés:** $\\hat x\\mapsto2\\sqrt2$, $P\\mapsto4$

**Számolva:** $C=2\\sqrt2/2=\\sqrt2\\approx1{,}41$

Az összeg egyetlen szinusz, ezért a csúcstényezője $\\sqrt2$, bármekkora is $a$ és $b$.`,
      },
    ],
    summary: `- $x=2\\sqrt2\\sin(2\\pi ft+45^\\circ)$, $\\hat x=2\\sqrt2$, $P=4$, **$C=\\sqrt2$**.
- **Csapda:** a csúcs nem $2+2=4$ (azzal $C=2$ jönne ki). Azonos frekvenciájú $\\sin$+$\\cos$ mindig egyetlen szinusz, $C=\\sqrt2$.`,
  },

  // ------------------------------------------------------------------ 5.
  {
    id: 'tk01_05',
    exam: 'TK 1.5',
    topic: 'tk01',
    title: 'Szinusz és négyszögjel csúcstényezője',
    statement: 'Határozzuk meg az $A$ amplitúdójú, $f_0$ frekvenciájú szinuszjel, illetve szimmetrikus négyszögjel csúcstényezőjét!',
    source: 'Tankönyv 1. fejezet, 5. feladat · TMIT gyakorlatanyag 0. gyakorlat, 1. példa',
    start: `A csúcstényező $C=\\hat x/x_\\mathrm{eff}$, ahol $x_\\mathrm{eff}=\\sqrt P$, és $P$ a jel négyzetének időátlaga. Megmutatja, mennyire kell túlméretezni az erősítőt az átlagteljesítményhez képest.

- Szinusz: a csúcs $A$; a $\\sin^2$ átlagát a kétszeres szögre átírva kapod meg ($\\sin^2=\\tfrac12(1-\\cos2\\alpha)$).
- Négyszög: minden pillanatban $\\pm A$, a négyzete végig $A^2$.`,
    steps: [
      {
        id: 'sin2',
        prompt: 'Mennyi a $\\sin^2(2\\pi f_0t)$ időátlaga egy perióduson?',
        hints: ['$\\sin^2\\alpha=\\tfrac12\\big(1-\\cos2\\alpha\\big)$, és a koszinusz átlaga egy perióduson 0.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A $\\sin$ átlaga 0, de a $\\sin^2$ mindig nemnegatív, az átlaga nem lehet 0.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A $\\sin^2$ maximuma 1, az átlaga ennek fele: $\\tfrac12(1-\\overline{\\cos2\\alpha})=\\tfrac12$.' },
          { when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: '$1/\\sqrt2$ az effektív érték és a csúcs aránya. A négyzet átlaga ennek négyzete, $1/2$.' },
        ],
        explain: `**Képlet:** $\\overline{\\sin^2\\alpha}=\\tfrac12\\,\\overline{(1-\\cos2\\alpha)}$

**Behelyettesítés:** $\\alpha\\mapsto2\\pi f_0t$, $\\overline{\\cos(4\\pi f_0t)}\\mapsto0$

**Számolva:** $\\overline{\\sin^2}=\\tfrac12$`,
      },
      {
        id: 'p_szin',
        prompt: 'Írd fel a szinusz teljesítményét (1 Ω-on) az amplitúdóval, $A$-val!',
        hints: ['$P=\\overline{A^2\\sin^2(2\\pi f_0t)}=A^2\\cdot\\overline{\\sin^2}$'],
        expected: { kind: 'formula', expr: 'A^2/2', vars: { A: [0.5, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'A^2', vars: { A: [0.5, 10] } }, msg: 'Ez a négyszögjelé. A szinusz négyzetének átlaga csak fele a csúcs négyzetének: $A^2/2$.' },
          { when: { kind: 'formula', expr: 'A/sqrt(2)', vars: { A: [0.5, 10] } }, msg: 'Ez az **effektív érték**, nem a teljesítmény. A teljesítmény ennek négyzete.' },
        ],
        explain: '$P=A^2\\cdot\\overline{\\sin^2}=\\dfrac{A^2}{2}$. Ebből $x_\\mathrm{eff}=\\sqrt P=A/\\sqrt2$.',
      },
      {
        id: 'nev',
        prompt: 'Mi a neve a csúcsérték és az effektív érték hányadosának, $\\hat x/x_\\mathrm{eff}$-nek?',
        hints: ['Angolul crest factor.'],
        expected: { kind: 'term', accept: ['csucstenyezo'] },
        mistakes: [{ when: { kind: 'term', accept: ['modulacios_melyseg'] }, msg: 'A modulációs mélység AM-nél a burkoló ingadozásának mértéke. A $\\hat x/x_\\mathrm{eff}$ a **csúcstényező**.' }],
        explain: 'Ez a **csúcstényező** ($C$, crest factor). Azt mondja meg, hányszor nagyobb a csúcs az effektív értéknél, vagyis mennyire kell túlméretezni az erősítőt.',
      },
      {
        id: 'c_szin',
        prompt: 'Mekkora a szinusz csúcstényezője, $C_\\mathrm{szin}$?',
        hints: ['$\\hat x=A$, $x_\\mathrm{eff}=A/\\sqrt2$.'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: 'Fordítva osztottál: $C=\\hat x/x_\\mathrm{eff}$, ezért $\\ge1$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez $\\hat x^2/P$ lenne. A nevezőben az effektív érték ($\\sqrt P$) áll, nem a teljesítmény.' },
        ],
        explain: `**Képlet:** $C_\\mathrm{szin}=\\dfrac{\\hat x}{x_\\mathrm{eff}}$

**Behelyettesítés:** $\\hat x\\mapsto A$, $x_\\mathrm{eff}\\mapsto A/\\sqrt2$

**Számolva:** $C_\\mathrm{szin}=\\sqrt2\\approx1{,}41$

Az amplitúdó kiesik: minden szinusz csúcstényezője ugyanannyi.`,
      },
      {
        id: 'c_negy',
        prompt: 'Mekkora a szimmetrikus négyszögjel csúcstényezője, $C_\\mathrm{n}$?',
        hints: ['A jel minden pillanatban $+A$ vagy $-A$: mennyi a négyzetének átlaga?'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: Math.SQRT2, unit: '' }, msg: 'Ez a szinuszé. A négyszögjel négyzete végig $A^2$, így $P=A^2$, $x_\\mathrm{eff}=A$, és $C=A/A$.' }],
        explain: `**Képlet:** $C_\\mathrm{n}=\\dfrac{\\hat x}{\\sqrt P}$

**Behelyettesítés:** $\\hat x\\mapsto A$, $P\\mapsto A^2$

**Számolva:** $C_\\mathrm{n}=A/A=1$

A négyszögnél az effektív érték megegyezik a csúcsértékkel.`,
      },
      {
        id: 'min',
        prompt: 'Lehet-e egy jel csúcstényezője 1-nél kisebb?',
        hints: ['A négyzet átlaga legfeljebb akkora lehet, mint a négyzet maximuma.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem, mert az effektív érték sosem nagyobb a csúcsnál', correct: true },
            { text: 'Igen, ha a jel nagyrészt nulla közelében van', why: 'Ilyenkor az effektív érték kicsi, tehát a csúcstényező **nagy** lesz, nem kicsi.' },
            { text: 'Igen, a háromszögjelé például $1/\\sqrt3$', why: 'A háromszögjel csúcstényezője $\\sqrt3$, nem $1/\\sqrt3$; fordított osztás.' },
            { text: 'Csak egyenfeszültségre, mert annak nincs csúcsa', why: 'Az egyenfeszültség csúcsa és effektív értéke egyenlő, $C=1$, akárcsak a négyszögé.' },
          ],
        },
        explain: '$x_\\mathrm{eff}^2=\\overline{x^2}\\le\\max x^2=\\hat x^2$, ezért $C\\ge1$. Az 1-et a négyszögjel (és az egyenjel) éri el: ennél kisebb csúcstényező nincs.',
      },
    ],
    summary: `| jel | $P$ | $x_\\mathrm{eff}$ | $C$ |
|---|---|---|---|
| szinusz | $A^2/2$ | $A/\\sqrt2$ | $\\sqrt2\\approx1{,}41$ |
| négyszög | $A^2$ | $A$ | 1 |

**Csapda:** a csúcstényező a csúcs osztva az **effektív** értékkel (nem a teljesítménnyel), és mindig $\\ge1$.`,
  },

  // ------------------------------------------------------------------ 6.
  {
    id: 'tk01_06',
    exam: 'TK 1.6',
    topic: 'tk01',
    title: 'Két szinusz összege tetszőleges frekvenciákkal',
    statement: 'Határozzuk meg két, egyenként $A$ amplitúdójú, $f_1$, illetve $f_2$ frekvenciájú szinuszos jel összegének a csúcstényezőjét!',
    source: 'Tankönyv 1. fejezet, 6. feladat · TMIT gyakorlatanyag 0. gyakorlat, 2. példa',
    start: `A teljesítmény a fázisoktól független, a csúcsérték viszont nem. Ezért esetekre bontva haladj:

- Először a teljesítmény ($f_1\\ne f_2$: összeadódik).
- **Irracionális** frekvenciaarány: a két csúcs tetszőlegesen közel kerül, a csúcs $2A$.
- **Racionális** arány (példa: $f_2=3f_1$): a jel periodikus, a kezdőfázis dönt; deriválással keresd a maximumot.
- **Azonos** frekvencia: fazoros összegzés, egyetlen szinusz.

Vizsgán írd oda, melyik esetet feltételezed!`,
    steps: [
      {
        id: 'p',
        prompt: 'Írd fel az összeg teljesítményét ($f_1\\ne f_2$) az $A$ amplitúdóval!',
        hints: ['A vegyes tag átlaga nulla, ha $f_1\\ne f_2$: a két teljesítmény összeadódik.'],
        expected: { kind: 'formula', expr: 'A^2', vars: { A: [0.5, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'A^2/2', vars: { A: [0.5, 10] } }, msg: 'Ez egyetlen szinusz teljesítménye. Két, különböző frekvenciájú tag teljesítménye összeadódik: $2\\cdot A^2/2$.' },
          { when: { kind: 'formula', expr: '2*A^2', vars: { A: [0.5, 10] } }, msg: 'Ez $(2A)^2/2$: mintha a két tag koherensen, egy szinusszá adódna össze. Különböző frekvenciáknál a teljesítmények adódnak össze.' },
        ],
        explain: '$P=\\dfrac{A^2}{2}+\\dfrac{A^2}{2}=A^2$, így $x_\\mathrm{eff}=A$. Ez a fázisoktól és a frekvenciaaránytól (ha $f_1\\ne f_2$) független.',
      },
      {
        id: 'c_irrac',
        prompt: 'Mekkora $C$ általános esetben, irracionális $f_1/f_2$ aránynál?',
        hints: ['A két fázis egymáshoz képest végigvándorol; a csúcs $2A$-hoz tart.', '$C=2A/x_\\mathrm{eff}$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.SQRT2, unit: '' }, msg: 'Ez egyetlen szinuszé (azonos frekvencia esete). Különböző frekvenciáknál a csúcs $2A$, az effektív érték $A$.' },
          { when: { kind: 'number', value: 2.8284, unit: '' }, msg: 'Ez $2A/(A/\\sqrt2)$: az effektív értéket egyetlen szinuszéval számoltad. Két tag teljesítménye összeadódik, $x_\\mathrm{eff}=A$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat x}{x_\\mathrm{eff}}$

**Behelyettesítés:** $\\hat x\\mapsto2A$, $x_\\mathrm{eff}\\mapsto A$

**Számolva:** $C=2$

Ez az „általában” érvényes válasz, a forrás szavával.`,
      },
      {
        id: 'siny',
        prompt: 'Racionális arány, $f_2=3f_1$, két szinusz: $x=A(\\sin y+\\sin3y)=A(4\\sin y-4\\sin^3y)$. Mekkora $\\sin y$ a maximum helyén?',
        hints: ['Deriváld $g(s)=4s-4s^3$-t $s=\\sin y$ szerint, és tedd egyenlővé nullával.', '$4-12s^2=0$'],
        expected: { kind: 'number', value: 1 / Math.sqrt(3), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: '$\\sin y=1$-nél $\\sin3y=-1$, az összeg 0. A maximum a $4-12s^2=0$ helyen van.' },
          { when: { kind: 'number', value: 1 / 3, unit: '' }, msg: '$s^2=1/3$ jön ki, nem $s$. Vonj gyököt: $s=1/\\sqrt3$.' },
        ],
        explain: `**Képlet:** $\\dfrac{d}{ds}(4s-4s^3)=4-12s^2=0$

**Behelyettesítés:** $s=\\sin y$

**Számolva:** $s^2=1/3$, $\\sin y=1/\\sqrt3\\approx0{,}577$

Az átalakításhoz a $\\sin3y=3\\sin y-4\\sin^3y$ azonosság kellett.`,
      },
      {
        id: 'c_3',
        prompt: 'Mekkora ekkor ($f_2=3f_1$, két szinusz) a csúcstényező?',
        hints: ['$\\hat x=A\\big(4s-4s^3\\big)$ az $s=1/\\sqrt3$ helyen; $x_\\mathrm{eff}=A$.', '$4/\\sqrt3-4/(3\\sqrt3)=8/(3\\sqrt3)$'],
        expected: { kind: 'number', value: 8 / (3 * Math.sqrt(3)), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a koszinuszokkal felírt változaté, ahol $t=0$-ban mindkét tag 1. Szinuszokkal a csúcsok nem esnek egybe.' },
          { when: { kind: 'number', value: Math.SQRT2, unit: '' }, msg: '$\\sqrt2$ egyetlen szinuszé. Itt $\\hat x=8A/(3\\sqrt3)\\approx1{,}54A$, $x_\\mathrm{eff}=A$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat x}{x_\\mathrm{eff}}=\\dfrac{A(4s-4s^3)}{A}$

**Behelyettesítés:** $s\\mapsto1/\\sqrt3$

**Számolva:** $\\hat x=\\dfrac{8}{3\\sqrt3}A=1{,}54A$, $C=1{,}54$

Racionális aránynál tehát a kezdőfázis dönt: szinuszokkal 1,54, koszinuszokkal 2.`,
      },
      {
        id: 'c_azonos',
        prompt: 'És ha $f_1=f_2$ (és a két jel nem oltja ki egymást)?',
        hints: ['Azonos frekvencián a két szinusz fazorosan adódik össze: egyetlen szinusz lesz.'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Azonos frekvenciánál az összeg egyetlen szinusz, és ennek csúcstényezője mindig $\\sqrt2$ (a teljesítmény sem $A^2$ ilyenkor, hanem fázisfüggő).' }],
        explain: 'Azonos frekvenciánál fazoros összegzés: az eredmény egyetlen szinusz, ezért $C=\\sqrt2$, bármekkora az eredő amplitúdó.',
      },
    ],
    summary: `| eset | $\\hat x$ | $C$ |
|---|---|---|
| $f_1/f_2$ irracionális (általában) | $2A$ | **2** |
| $f_2=3f_1$, két szinusz | $1{,}54A$ | 1,54 |
| $f_2=3f_1$, két koszinusz | $2A$ | 2 |
| $f_1=f_2$ | – | $\\sqrt2$ |

**Csapda:** írd oda a feltevést (különböző, összemérhetetlen frekvenciák), és ne keverd a fazoros összegzést (azonos frekvencia) a teljesítményösszegzéssel.`,
  },

  // ------------------------------------------------------------------ 7.
  {
    id: 'tk01_07',
    exam: 'TK 1.7',
    topic: 'tk01',
    title: 'Három szinusz csúcstényezőjének becslése',
    statement: `Határozzuk meg az alábbi két jelnek a csúcstényezőjét!

$$x_1=A\\cos(2\\pi\\cdot5f_0t)+A\\cos(2\\pi\\cdot6f_0t)+A\\cos(2\\pi\\cdot7f_0t)$$

$$x_2=A\\cos(2\\pi\\cdot5f_0t)+A\\sin(2\\pi\\cdot6f_0t)+A\\cos(2\\pi\\cdot7f_0t)$$

(A TMIT gyakorlatanyag változatában 5, 6, 7 helyett 1, 2, 3 áll.)`,
    source: 'Tankönyv 1. fejezet, 7. feladat · 2017-es feladatlap 3. példa, TMIT gyakorlatanyag 0. gyakorlat, 3. példa',
    start: `A teljesítmény a fázisoktól nem függ, a csúcsérték igen. Ezért:

- Először a **közös** effektív érték (három különböző frekvencia, a teljesítmények összeadódnak).
- $x_1$: nézd meg a $t=0$ pillanatot.
- $x_2$: a két szélső tagot alakítsd szorzattá ($\\cos(n-1)y+\\cos(n+1)y$), így a középső frekvencián egy koszinusz és egy szinusz marad. Ezeket $\\sqrt{a^2+b^2}$-tel összevonva felső korlátot kapsz a csúcsra.`,
    steps: [
      {
        id: 'eff',
        prompt: 'Mekkora a két jel közös effektív értéke $A$ egységben ($x_\\mathrm{eff}/A$)?',
        hints: ['$P=3\\cdot A^2/2$, $x_\\mathrm{eff}=\\sqrt P$.', '$x_\\mathrm{eff}=A\\sqrt{3/2}$'],
        expected: { kind: 'number', value: Math.sqrt(1.5), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.sqrt(3), unit: '' }, msg: 'A $/2$ hiányzik: egy tag teljesítménye $A^2/2$, a három összesen $1{,}5A^2$.' },
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'Ez a teljesítmény ($1{,}5A^2$). Az effektív érték ennek gyöke.' },
        ],
        explain: `**Képlet:** $x_\\mathrm{eff}=\\sqrt{3\\cdot\\dfrac{A^2}{2}}$

**Behelyettesítés:** három azonos amplitúdójú, különböző frekvenciájú tag

**Számolva:** $x_\\mathrm{eff}=\\sqrt{1{,}5}\\,A=1{,}225A$

Mindkét jelre ugyanez, mert a teljesítmény nem függ a fázisoktól.`,
      },
      {
        id: 'c1',
        prompt: 'Mekkora az első jel csúcstényezője, $C_1$?',
        hints: ['$t=0$-ban mindhárom koszinusz 1: $\\hat x_1=3A$.', '$C_1=3/\\sqrt{3/2}$'],
        expected: { kind: 'number', value: Math.sqrt(6), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.sqrt(3), unit: '' }, msg: 'Ez $N/\\sqrt N=\\sqrt3$: az effektív értéket $A\\sqrt N$-nek vetted. Amplitúdóval számolva $x_\\mathrm{eff}=A\\sqrt{N/2}$, így $C=\\sqrt{2N}$.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez maga a csúcs ($3A$). Még el kell osztani az effektív értékkel ($1{,}225A$).' },
        ],
        explain: `**Képlet:** $C_1=\\dfrac{\\hat x_1}{x_\\mathrm{eff}}$

**Behelyettesítés:** $\\hat x_1\\mapsto3A$, $x_\\mathrm{eff}\\mapsto\\sqrt{3/2}\\,A$

**Számolva:** $C_1=\\sqrt6\\approx2{,}45$

Csupa koszinusznál $t=0$-ban minden csúcs összeadódik: ez a legrosszabb eset.`,
      },
      {
        id: 'szorzat',
        prompt: 'Mivel egyenlő $\\cos(n-1)y+\\cos(n+1)y$ (itt $n=6$, $y=2\\pi f_0t$)?',
        hints: ['$\\cos\\alpha+\\cos\\beta=2\\cos\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}$'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$2\\cos y\\cos ny$', correct: true },
            { text: '$2\\sin y\\sin ny$', why: 'Ez a $\\cos(n-1)y-\\cos(n+1)y$ különbségé. Összegnél két koszinusz szorzata jön ki.' },
            { text: '$\\cos 2ny$', why: 'A koszinuszok összegét nem lehet az argumentumok összeadásával kezelni; a szorzattá alakítás kell.' },
            { text: '$2\\cos ny$', why: 'Ez csak $y=0$-ban igaz. Általában a burkoló $2\\cos y$, ami lassan változik.' },
          ],
        },
        explain: 'A szorzattá alakítással $\\cos5y+\\cos7y=2\\cos y\\cos6y$. Így $x_2=A\\big(2\\cos y\\cos6y+\\sin6y\\big)$: a 6. harmonikuson egy $2\\cos y$ (lassan változó) amplitúdójú koszinusz és egy $A$ amplitúdójú szinusz.',
      },
      {
        id: 'korlat',
        prompt: 'Mekkora $|x_2|$ felső korlátja $A$ egységben?',
        hints: ['$|2\\cos y\\cos6y+\\sin6y|\\le\\sqrt{4\\cos^2y+1}$ (azonos frekvenciájú $\\cos$ és $\\sin$ összevonása).', 'Ennek legnagyobb értéke $\\cos^2y=1$-nél.'],
        expected: { kind: 'number', value: Math.sqrt(5), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a három amplitúdó összege, $x_1$ csúcsa. $x_2$-ben a szinusz nem éri el egyszerre a csúcsát a koszinuszokkal: $\\sqrt{2^2+1^2}$.' },
          { when: { kind: 'number', value: Math.sqrt(3), unit: '' }, msg: 'A burkoló nem $\\sqrt{1+1+1}$: a két szélső tag együtt $2\\cos y$ amplitúdót ad, ezért $\\sqrt{4\\cos^2y+1}\\le\\sqrt5$.' },
        ],
        explain: `**Képlet:** $|x_2|\\le A\\sqrt{4\\cos^2y+1}$

**Behelyettesítés:** $\\cos^2y\\mapsto1$ (a burkoló maximuma)

**Számolva:** $|x_2|\\le\\sqrt5\\,A=2{,}236A$

A burkoló $\\sqrt5$ és 1 között ingadozik.`,
      },
      {
        id: 'c2',
        prompt: 'Mekkora a felső korlát a második jel csúcstényezőjére, $C_2$?',
        hints: ['$C_2<\\sqrt5/\\sqrt{3/2}$'],
        expected: { kind: 'number', value: Math.sqrt(10 / 3), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.sqrt(6), unit: '' }, msg: 'Ez $C_1$. A szinuszos középső tag miatt $x_2$ csúcsa kisebb: $\\sqrt5A$ helyett $3A$-t használtál.' },
          { when: { kind: 'number', value: Math.sqrt(5), unit: '' }, msg: 'Ez a csúcs korlátja $A$ egységben. Még el kell osztani az effektív értékkel ($\\sqrt{3/2}$).' },
        ],
        explain: `**Képlet:** $C_2<\\dfrac{\\sqrt5\\,A}{\\sqrt{3/2}\\,A}$

**Behelyettesítés:** $\\hat x_2\\le\\sqrt5A$, $x_\\mathrm{eff}=\\sqrt{3/2}A$

**Számolva:** $C_2<\\sqrt{10/3}\\approx1{,}826$

A pontos érték (számítógéppel) 1,821 az 5, 6, 7-es változatban: a korlát nagyon közel van.`,
      },
      {
        id: 'pontos',
        prompt: 'Miért csak felső korlát a $\\sqrt{10/3}$, és melyik változatban jobb a becslés?',
        hints: ['A korláthoz $\\cos y=\\pm1$ és a belső szinusz csúcsa kellene egyszerre. Mennyire gyorsan változik a burkoló a belső rezgéshez képest?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A két feltétel egyszerre nem teljesül; nagyobb $n$-nél jobb', correct: true },
            { text: 'Kerekítési hiba miatt; a két változat egyforma', why: 'Nem kerekítés: a burkoló maximuma és a belső rezgés csúcsa nem esik pontosan egy pillanatra. A pontos érték 1,821 (5, 6, 7) és 1,792 (1, 2, 3).' },
            { text: 'A két feltétel egyszerre nem teljesül; kisebb $n$-nél jobb', why: 'Fordítva: minél nagyobb $n$, annál lassabb a burkoló a belső rezgéshez képest, így annál közelebb kerül a csúcs a korláthoz (1,821 vs 1,792).' },
            { text: 'Ez a pontos érték, a táblakép szerint', why: 'A videó táblaképén $C\\approx\\sqrt{10/3}$ áll, de ez felső korlát és közelítés. Pontosan 1,821 (5, 6, 7), illetve 1,792 (1, 2, 3).' },
          ],
        },
        explain: `A korláthoz $\\cos y=\\pm1$ és a belső $\\sqrt{4\\cos^2y+1}$ amplitúdójú rezgés csúcsa kellene egy pillanatban, ez nem teljesül pontosan.

| változat | pontos $\\hat x_2$ | pontos $C_2$ |
|---|---|---|
| 5, 6, 7 | $2{,}231A$ | 1,821 |
| 1, 2, 3 | $2{,}195A$ | 1,792 |

Nagyobb $n$-nél a burkoló a belső rezgéshez képest lassabb, ezért ott jobb a becslés.`,
      },
    ],
    summary: `- $x_\\mathrm{eff}=\\sqrt{3/2}A=1{,}225A$ mindkét jelre.
- $C_1=\\sqrt6\\approx2{,}45$ (csupa koszinusz, $t=0$-ban $3A$).
- $C_2<\\sqrt{10/3}\\approx1{,}826$; pontosan 1,821 (5, 6, 7), 1,792 (1, 2, 3).

**Csapda:** az effektív érték $A\\sqrt{N/2}$, nem $A\\sqrt N$; és a $\\sqrt{10/3}$ felső korlát, nem pontos érték.`,
  },

  // ------------------------------------------------------------------ 8.
  {
    id: 'tk01_08',
    exam: 'TK 1.8',
    topic: 'tk01',
    title: 'MTTS: zajszerű periodikus mérőjel',
    statement: `Néhány szó a Multi Tone Test Signal (MTTS) jelről: zajszerű, de periodikus mérőjel erősítők, szűrők átviteli tulajdonságainak mérésére.

(A gyakorlatanyag szerint 38 azonos amplitúdójú szinusz összege, $f_i=i\\cdot100$ Hz, a fázisokat szabványos táblázat adja.)`,
    source: 'Tankönyv 1. fejezet, 8. feladat · 2017-es feladatlap 4. példa, TMIT gyakorlatanyag 0. gyakorlat megjegyzése',
    start: `Egyszerre sok frekvencián mérünk: minden kimenő spektrumvonal és a bemenő vonal hányadosa az átvitel egy pontja.

- Sáv és periódus: minden frekvencia a 100 Hz többszöröse. Mi a legmagasabb, és milyen periódussal ismétlődik a jel?
- Az effektív érték a fázisoktól független ($N$ teljesítmény összege).
- A csúcs viszont a fázisoktól függ: nézd meg a legrosszabb esetet (csupa koszinusz, $t=0$), aztán azt, mit nyerünk jól választott fázisokkal.`,
    steps: [
      {
        id: 'mire',
        prompt: 'Mire jó az MTTS, és miért mondjuk periodikusnak, bár zajnak látszik?',
        hints: ['Nézd meg a frekvenciákat: $f_i=i\\cdot100\\ \\mathrm{Hz}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egyszerre sok frekvencián mér; a vonalak 100 Hz többszörösei', correct: true },
            { text: 'Zajteljesítményt mér; a fázisok véletlenek, ezért nem periodikus', why: 'A fázisok szabványos táblázatból jönnek, rögzítettek. Minden frekvencia a 100 Hz egész többszöröse, ezért a jel periodikus.' },
            { text: 'Egyetlen frekvencián mér; a szinusz periodikus', why: 'Éppen az a lényege, hogy **egyszerre 38** frekvencián mér: minden kimenő és bemenő vonal hányadosa az átvitel egy pontja.' },
            { text: 'Csúcstényezőt mér; a periódus a 3,8 kHz-es vonalé', why: 'Az átviteli függvényt méri. A periódust a közös alap, a 100 Hz adja, nem a legmagasabb vonal.' },
          ],
        },
        explain: 'Az MTTS 38 vonallal egyszerre méri az átvitelt 38 frekvencián (kimenő vonal / bemenő vonal). Mivel minden frekvencia a 100 Hz többszöröse, a jel periodikus, csak a sok, rögzített fázisú összetevő miatt zajszerű.',
      },
      {
        id: 'fmax',
        prompt: 'Mekkora a legmagasabb összetevő frekvenciája, $f_{\\max}$?',
        hints: ['$f_i=i\\cdot\\Delta f$, $i=1\\ldots N$.', '$f_{\\max}=38\\cdot100\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 3800, unit: 'Hz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3700, unit: 'Hz' }, msg: 'Az összetevők $i=1$-től 38-ig számozódnak ($f_1=100\\ \\mathrm{Hz}$), tehát a legmagasabb $38\\cdot100$.' }],
        explain: `**Képlet:** $f_{\\max}=N\\,\\Delta f$

**Behelyettesítés:** $N\\mapsto38$, $\\Delta f\\mapsto100\\ \\mathrm{Hz}$

**Számolva:** $f_{\\max}=3800\\ \\mathrm{Hz}$

A mérőjel tehát 100 Hz-től 3,8 kHz-ig fedi le a sávot (beszédsáv).`,
      },
      {
        id: 'T',
        prompt: 'Mekkora a mérőjel periódusideje, $T$?',
        hints: ['A jel a közös alapfrekvencia (100 Hz) periódusával ismétlődik.', '$T=1/(100\\ \\mathrm{Hz})$'],
        expected: { kind: 'number', value: 10, unit: 'ms', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.263, unit: 'ms', tol: 0.01 }, msg: 'Ez a legmagasabb (3800 Hz-es) összetevő periódusa. Az összeg akkor ismétlődik, amikor **minden** összetevő egész periódust tett meg: $1/100\\ \\mathrm{Hz}$.' }],
        explain: `**Képlet:** $T=\\dfrac{1}{\\Delta f}$

**Behelyettesítés:** $\\Delta f\\mapsto100\\ \\mathrm{Hz}$

**Számolva:** $T=10\\ \\mathrm{ms}$`,
      },
      {
        id: 'eff',
        prompt: 'Mekkora az effektív érték $A$ egységben ($x_\\mathrm{eff}/A$), ahol $A$ egy összetevő amplitúdója?',
        hints: ['A 38 teljesítmény összeadódik, akármilyenek a fázisok: $P=N\\cdot A^2/2$.', '$x_\\mathrm{eff}=A\\sqrt{38/2}$'],
        expected: { kind: 'number', value: Math.sqrt(19), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.sqrt(38), unit: '' }, msg: 'A $/2$ hiányzik: egy szinusz teljesítménye $A^2/2$, így $x_\\mathrm{eff}=A\\sqrt{N/2}$.' },
          { when: { kind: 'number', value: 19, unit: '' }, msg: 'Ez a teljesítmény ($19A^2$). Az effektív érték ennek gyöke.' },
        ],
        explain: `**Képlet:** $x_\\mathrm{eff}=A\\sqrt{N/2}$

**Behelyettesítés:** $N\\mapsto38$

**Számolva:** $x_\\mathrm{eff}=\\sqrt{19}\\,A=4{,}36A$`,
      },
      {
        id: 'cmax',
        prompt: 'Mekkora a csúcstényező a legrosszabb esetben (csupa koszinusz, azonos fázis), $C_{\\max}$?',
        hints: ['$t=0$-ban mind a 38 csúcs összeadódik: $\\hat x=NA$.', '$C_{\\max}=NA/(A\\sqrt{N/2})=\\sqrt{2N}$'],
        expected: { kind: 'number', value: Math.sqrt(76), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.sqrt(38), unit: '' }, msg: 'Ez a kézírásos megoldás hibája: $C=N/\\sqrt N=\\sqrt N$. Amplitúdóval számolva az effektív érték $A\\sqrt{N/2}$, ezért $C=\\sqrt{2N}$.' },
          { when: { kind: 'number', value: 38, unit: '' }, msg: 'Ez a csúcs ($38A$). Még el kell osztani az effektív értékkel ($\\sqrt{19}A$).' },
        ],
        explain: `**Képlet:** $C_{\\max}=\\dfrac{NA}{A\\sqrt{N/2}}=\\sqrt{2N}$

**Behelyettesítés:** $N\\mapsto38$

**Számolva:** $C_{\\max}=\\sqrt{76}=8{,}72$

Ennyire kellene túlméretezni a mért erősítőt, ha a fázisok egyformák lennének.`,
      },
      {
        id: 'nyereseg',
        prompt: 'Szabványos fázisokkal $C\\approx3$. Hány dB-lel kisebb így a szükséges túlméretezés, mint a legrosszabb esetben?',
        hints: ['A csúcstényező feszültségarány: dB-ben $20\\lg$.', '$20\\lg(8{,}72/3)$'],
        expected: { kind: 'number', value: 9.27, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 4.63, unit: 'dB', tol: 0.01 }, msg: 'Ez $10\\lg$: a csúcstényező amplitúdóarány (csúcs/effektív feszültség), ezért $20\\lg$ kell.' }],
        explain: `**Képlet:** $\\Delta=20\\lg\\dfrac{C_{\\max}}{C}$

**Behelyettesítés:** $C_{\\max}\\mapsto8{,}72$, $C\\mapsto3$

**Számolva:** $\\Delta=20\\lg2{,}91\\approx9{,}3\\ \\mathrm{dB}$

A teljesítmény és az amplitúdóspektrum változatlan marad, csak a csúcs lesz kisebb.`,
      },
      {
        id: 'fazis_fugg',
        prompt: 'Mely jellemzők **nem** változnak, ha a 38 összetevő fázisát megváltoztatjuk? (vesszővel sorold fel)',
        hints: ['A teljesítmény az amplitúdókból jön; a spektrumvonalak magassága is az amplitúdó.'],
        expected: {
          kind: 'set',
          items: [['teljesítmény', 'átlagteljesítmény', 'P'], ['amplitúdóspektrum', 'spektrum', 'amplitúdók']],
          optional: [['effektív érték', 'x_eff', 'xeff'], ['periódusidő', 'periódus', 'T']],
        },
        mistakes: [{ when: { kind: 'set', items: [['teljesítmény'], ['csúcstényező']] }, msg: 'A csúcstényező éppen hogy fázisfüggő: azonos fázisoknál 8,72, szabványos fázisokkal kb. 3. A fázisok csak a csúcsot befolyásolják.' }],
        explain: 'A **teljesítmény** (és vele az effektív érték) és az **amplitúdóspektrum** a fázisoktól független. A fázisok csak a csúcsértéket, így a csúcstényezőt változtatják.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $f_{\\max}$ | 3800 Hz |
| $T$ | 10 ms |
| $x_\\mathrm{eff}$ | $\\sqrt{19}A=4{,}36A$ |
| $C_{\\max}$ (azonos fázis) | $\\sqrt{2N}=8{,}72$ |
| $C$ (szabványos fázis) | ≈ 3, kb. 9,3 dB nyereség |

**Csapda:** $C=\\sqrt N$ (a kézírásos megoldás) hibás, mert az effektív érték $A\\sqrt{N/2}$, nem $A\\sqrt N$.`,
  },

  // ------------------------------------------------------------------ 9.
  {
    id: 'tk01_09',
    exam: 'TK 1.9',
    topic: 'tk01',
    title: 'Ideális és elsőfokú aluláteresztő szűrő',
    statement: `- 5. Példa: Állapítsuk meg az „ideális”, $B$ sávhatárú aluláteresztő szűrő súlyfüggvényét! Megvalósítható-e egy ilyen szűrő? A késleltetés szerepe.
- 6. Példa: Határozzuk meg az „elsőfokú” aluláteresztő szűrő átviteli függvényét! Mi a kapcsolat a súlyfüggvény időállandója és a szűrő sávszélessége között?`,
    source: 'Tankönyv 1. fejezet, 9. feladat · 2017-es feladatlap 5. és 6. példa, TMIT gyakorlatanyag 0. gyakorlat, 6. példa',
    start: `A súlyfüggvény (impulzusválasz) az átviteli függvény **inverz Fourier-transzformáltja**. Megvalósítható szűrő nem válaszolhat a bemenet előtt, tehát a súlyfüggvénye negatív időre nulla.

- 5.: az ideális szűrő $H_i=e^{-j2\\pi fT}$, ha $|f|<B$: integráld $-B$-től $B$-ig. Nézd meg, mi történik $t<0$-ban.
- 6.: az elsőfokú szűrő súlyfüggvénye $h_1=a\\,e^{-bt}$ ($t\\ge0$); ennek Fourier-transzformáltja egy egyszerű tört. Hozd $1/(1+jf/B)$ alakra, és olvasd le az időállandót.`,
    steps: [
      {
        id: 'nev',
        prompt: 'Mi a neve a szűrő $h(t)$ válaszának egy Dirac-impulzusra (ami $H(f)$ inverz Fourier-transzformáltja)?',
        hints: ['Két neve is van: az egyik a „súly” szóval, a másik az „impulzus” szóval kezdődik.'],
        expected: { kind: 'term', accept: ['súlyfüggvény', 'impulzusválasz', 'h(t)', 'impulzus válasz', 'súly függvény'] },
        mistakes: [{ when: { kind: 'term', accept: ['átviteli függvény', 'H(f)'] }, msg: 'Az átviteli függvény a frekvenciatartománybeli leírás, $H(f)$. Ennek inverz Fourier-transzformáltja az időtartománybeli **súlyfüggvény**.' }],
        explain: 'A **súlyfüggvény** (impulzusválasz) $h(t)=\\mathcal F^{-1}\\{H(f)\\}$. A kimenet a bemenet és a súlyfüggvény konvolúciója.',
      },
      {
        id: 'hi_csucs',
        prompt: 'Az ideális szűrő súlyfüggvénye $h_i(t)=2B\\,\\dfrac{\\sin2\\pi B(t-T)}{2\\pi B(t-T)}$. Mekkora a csúcsa (a $t=T$ pontban) $B$-vel kifejezve?',
        hints: ['$\\lim_{x\\to0}\\sin x/x=1$.', 'Ugyanez: $H_i$ alatti terület, $\\int_{-B}^{B}1\\,df$.'],
        expected: { kind: 'formula', expr: '2*B', vars: { B: [10, 10000] } },
        mistakes: [{ when: { kind: 'formula', expr: 'B', vars: { B: [10, 10000] } }, msg: 'Az integrál $-B$-től $+B$-ig tart, a sáv kétoldalas, ezért a csúcs $2B$.' }],
        explain: 'A $t=T$ pontban $\\sin x/x\\to1$, így $h_i(T)=2B$: ez éppen a $|H_i|=1$ magasságú, $2B$ széles (kétoldalas) sáv területe.',
      },
      {
        id: 'nullhely',
        prompt: 'Hol van a súlyfüggvény első nullhelye a csúcs ($t=T$) után? ($T$ és $B$ jelekkel)',
        hints: ['$\\sin2\\pi B(t-T)=0$, ha $2\\pi B(t-T)=k\\pi$.'],
        expected: { kind: 'formula', expr: 'T + 1/(2*B)', vars: { T: [0.001, 0.01], B: [100, 1000] } },
        mistakes: [{ when: { kind: 'formula', expr: 'T + 1/B', vars: { T: [0.001, 0.01], B: [100, 1000] } }, msg: 'Ez a második nullhely. A $\\sin$ argumentuma $2\\pi B(t-T)$, ez már $t-T=1/(2B)$-nél $\\pi$.' }],
        explain: 'A nullhelyek $t=T\\pm k/(2B)$, $k=1,2,\\ldots$ Az első tehát $T+1/(2B)$. A $\\sin x/x$ alak mindkét irányba végtelen hosszan, csillapodva lengedezik.',
      },
      {
        id: 'megval',
        prompt: 'Megvalósítható-e az ideális aluláteresztő szűrő, és mi a késleltetés szerepe?',
        hints: ['Nézd meg a $\\sin x/x$ alakot $t<0$-ra. Megvalósítható szűrő súlyfüggvénye ott nulla.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem; a $T$ késleltetéssel levágva jól közelíthető', correct: true },
            { text: 'Igen, ha a $T$ késleltetés elég nagy', why: 'Véges $T$-nél a $\\sin x/x$ farka mindig belelóg a negatív időbe. Pontos csak végtelen késleltetéssel lenne; véges $T$-vel csak közelíthető.' },
            { text: 'Igen, a késleltetésnek nincs szerepe', why: 'A súlyfüggvény $t<0$-ra sem nulla, ezért nem kauzális. A késleltetés éppen azért kell, hogy a negatív időkbe lógó rész kicsi legyen.' },
            { text: 'Nem, mert $h_i$ végtelen nagy a $t=T$ pontban', why: 'A csúcs véges, $2B$. A gond az, hogy $h_i$ a negatív időben sem nulla (nem kauzális).' },
          ],
        },
        explain: 'A $\\sin x/x$ alak negatív időben sem nulla, tehát a szűrő a bemenet előtt válaszolna: **nem megvalósítható**. A $T$ késleltetés jobbra tolja a súlyfüggvényt; minél nagyobb, annál kevesebb lóg a $t<0$ tartományba, így levágva jól közelíthető. Pontos csak végtelen késleltetéssel lenne.',
      },
      {
        id: 'h1',
        prompt: 'Az elsőfokú szűrő súlyfüggvénye $h_1=a\\,e^{-bt}$ ($t\\ge0$). Mi az átviteli függvénye?',
        hints: ['$H_1(f)=a\\int_0^\\infty e^{-(b+j2\\pi f)t}\\,dt$'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$H_1=\\dfrac{a}{b+j2\\pi f}$', correct: true },
            { text: '$H_1=\\dfrac{a}{b-j2\\pi f}$', why: 'Előjelhiba: a Fourier-transzformáció magja $e^{-j2\\pi ft}$, a kitevő $-(b+j2\\pi f)t$, a nevező $b+j2\\pi f$.' },
            { text: '$H_1=\\dfrac{a}{1+j2\\pi fb}$', why: 'Az integrál $1/(b+j2\\pi f)$-et ad; ezt $b$-vel osztva kapod a $\\frac{a/b}{1+j2\\pi f/b}$ alakot, nem szorozva.' },
            { text: '$H_1=a\\,e^{-j2\\pi f/b}$', why: 'Az exponenciális lecsengés transzformáltja egy elsőfokú tört, nem fázistolás.' },
          ],
        },
        explain: '$H_1(f)=a\\int_0^\\infty e^{-(b+j2\\pi f)t}dt=\\dfrac{a}{b+j2\\pi f}=\\dfrac{a/b}{1+j2\\pi f/b}$. Mivel $h_1$ negatív időre nulla, ez a szűrő **megvalósítható** (pl. RC tag).',
      },
      {
        id: 'tau',
        prompt: 'Egységnyi egyenátvitelnél ($a=b$) a szokásos alak $H_1=1/(1+jf/B)$. Írd fel az időállandót, $\\tau=1/b$-t a $B$ sávhatárral!',
        hints: ['Hasonlítsd össze: $j2\\pi f/b=jf/B$.', 'Ebből $b=2\\pi B$.'],
        expected: { kind: 'formula', expr: '1/(2*pi*B)', vars: { B: [10, 10000] } },
        mistakes: [
          { when: { kind: 'formula', expr: '1/B', vars: { B: [10, 10000] } }, msg: 'A $2\\pi$ kimaradt: $b=2\\pi B$, mert $j2\\pi f/b=jf/B$. Az időállandó a körfrekvenciás sávhatár reciproka.' },
          { when: { kind: 'formula', expr: '2*pi*B', vars: { B: [10, 10000] } }, msg: 'Ez $b$, a lecsengés gyorsasága (1/s). Az időállandó ennek reciproka.' },
        ],
        explain: '$b=2\\pi B$, ezért $\\tau=\\dfrac{1}{2\\pi B}=R_eC_k$. A súlyfüggvény $\\tau$ idő alatt a kezdőérték 37 %-ára csökken; szélesebb sáv rövidebb időállandót jelent.',
      },
      {
        id: 'db_B',
        prompt: 'Mennyi az elsőfokú szűrő csillapítása a sávhatáron, $20\\lg|H_1(B)|$?',
        hints: ['$|H_1(B)|=|1/(1+j)|=1/\\sqrt2$.'],
        expected: { kind: 'number', value: -3.01, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: -6.02, unit: 'dB', tol: 0.01 }, msg: 'Ez két elsőfokú tag sorba kötve. Egy tagnál $|H_1(B)|=1/\\sqrt2$, ami $-3\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: -1.505, unit: 'dB', tol: 0.01 }, msg: 'Ez $10\\lg(1/\\sqrt2)$. Az átvitel feszültségarány, ezért $20\\lg$ kell (vagy $10\\lg|H|^2$).' },
        ],
        explain: `**Képlet:** $20\\lg|H_1(B)|=20\\lg\\dfrac{1}{\\sqrt{1+1}}$

**Behelyettesítés:** $f\\mapsto B$

**Számolva:** $20\\lg(1/\\sqrt2)=-3{,}01\\ \\mathrm{dB}$

Ezért hívják a $B$-t 3 dB-es sávhatárnak.`,
      },
      {
        id: 'db_10B',
        prompt: 'És $10B$-nél, $20\\lg|H_1(10B)|$ (közelítőleg)?',
        hints: ['$|H_1(10B)|=1/\\sqrt{1+100}\\approx1/10$.'],
        expected: { kind: 'number', value: -20, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: -40, unit: 'dB' }, msg: 'Ez két elsőfokú tag sorban. Egy tag dekádonként 20 dB-t lejt.' },
          { when: { kind: 'number', value: -10, unit: 'dB' }, msg: '$10\\lg$-gel számoltál. Az átvitel feszültségarány: $20\\lg(1/10)=-20\\ \\mathrm{dB}$.' },
        ],
        explain: `**Képlet:** $20\\lg|H_1(f)|=-10\\lg\\big(1+(f/B)^2\\big)$

**Behelyettesítés:** $f\\mapsto10B$

**Számolva:** $-10\\lg101\\approx-20{,}04\\ \\mathrm{dB}$

A sávhatár fölött dekádonként 20 dB a lejtés (két ilyen tag sorban: $-6$ és $-40$ dB).`,
      },
    ],
    summary: `- Ideális: $h_i=2B\\,\\dfrac{\\sin2\\pi B(t-T)}{2\\pi B(t-T)}$, nullhelyek $T\\pm k/(2B)$. **Nem megvalósítható** ($t<0$-ban sem nulla); nagy $T$ késleltetéssel levágva közelíthető.
- Elsőfokú: $H_1=\\dfrac{1}{1+jf/B}$, $\\tau=\\dfrac{1}{2\\pi B}=R_eC_k$; $B$-nél $-3$ dB, $10B$-nél $-20$ dB.

**Csapda:** $\\tau=1/(2\\pi B)$, nem $1/B$; és a dB-hez feszültségarányra $20\\lg$ kell.`,
  },

  // ------------------------------------------------------------------ 10.
  {
    id: 'tk01_10',
    exam: 'TK 1.10',
    topic: 'tk01',
    title: 'A Gauss-impulzus spektruma',
    statement: `Határozzuk meg az ún. Gauss-impulzus Fourier-transzformáltját!

A forrás definíciója: $x(t)=x_0\\exp\\left(-t^2/2T^2\\right)$.`,
    source: 'Tankönyv 1. fejezet, 10. feladat · TMIT gyakorlatanyag 0. gyakorlat, 4. példa',
    start: `Írd fel a Fourier-integrált: $X(f)=\\int x(t)\\,e^{-j2\\pi ft}dt$. A két exponenst vond össze egy közös törtbe.

- A kitevő számlálóját **egészítsd ki teljes négyzetté**; az új változó $u=t+j2\\pi fT^2$.
- A $t$-től független szorzót emeld ki; a maradék a normális eloszlás integrálja, ennek értéke ismert ($\\sqrt{2\\pi}\\,T$).
- Végül vezesd be a $B=1/(2\\pi T)$ jelölést: a spektrum ugyanolyan alakú lesz, mint az impulzus.`,
    steps: [
      {
        id: 'negyzet',
        prompt: 'A kitevő számlálója $t^2+j4\\pi fT^2t$. Mivel egyenlő ez, ha $u=t+j2\\pi fT^2$?',
        hints: ['$u^2=t^2+j4\\pi fT^2t+(j2\\pi fT^2)^2$, és $j^2=-1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$u^2+(2\\pi fT^2)^2$', correct: true },
            { text: '$u^2-(2\\pi fT^2)^2$', why: 'Előjelhiba: $u^2$-ben $(j2\\pi fT^2)^2=-(2\\pi fT^2)^2$ szerepel, ezt **hozzá kell adni**, hogy visszakapd az eredetit ($-j^2=1$).' },
            { text: '$u^2$', why: 'A teljes négyzetté kiegészítés egy $t$-től független tagot hagy hátra, ami nem nulla: $+(2\\pi fT^2)^2$.' },
            { text: '$u^2+j(2\\pi fT^2)^2$', why: 'A maradék tag valós: $-(j2\\pi fT^2)^2=(2\\pi fT^2)^2$, mert $j^2=-1$.' },
          ],
        },
        explain: '$u^2=t^2+j4\\pi fT^2t-(2\\pi fT^2)^2$, tehát $t^2+j4\\pi fT^2t=u^2+(2\\pi fT^2)^2$. A második tag $t$-től független, kiemelhető az integrálból.',
      },
      {
        id: 'integral',
        prompt: 'Mennyi a $\\displaystyle\\int_{-\\infty}^{\\infty}e^{-u^2/2T^2}du$ integrál, $T$-vel kifejezve?',
        hints: ['A normális eloszlás sűrűségfüggvénye $\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-u^2/2\\sigma^2}$, integrálja 1. Itt $\\sigma=T$.'],
        expected: { kind: 'formula', expr: 'sqrt(2*pi)*T', vars: { T: [0.001, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'sqrt(pi)*T', vars: { T: [0.001, 10] } }, msg: 'Ez $\\int e^{-u^2/T^2}du$ lenne. Itt a nevezőben $2T^2$ áll, ezért $\\sqrt{2\\pi}\\,T$.' },
          { when: { kind: 'formula', expr: '1', vars: { T: [0.001, 10] } }, msg: 'A sűrűségfüggvény integrálja 1, de abban ott a $\\frac{1}{\\sqrt{2\\pi}T}$ normáló tényező. Nélküle az integrál $\\sqrt{2\\pi}T$.' },
        ],
        explain: 'A normális eloszlás ($\\sigma=T$) sűrűségének integrálja 1, ezért $\\int e^{-u^2/2T^2}du=\\sqrt{2\\pi}\\,T$.',
      },
      {
        id: 'x0',
        prompt: 'Mekkora a spektrum értéke $f=0$-ban, $X(0)$? ($x_0$ és $T$ jelekkel; írhatod `x_0`-ként)',
        hints: ['$X(f)=x_0\\sqrt{2\\pi}\\,T\\,e^{-(2\\pi T)^2f^2/2}$', '$f=0$-ban az exponenciális 1.'],
        expected: { kind: 'formula', expr: 'x_0*sqrt(2*pi)*T', vars: { x_0: [0.1, 10], T: [0.001, 10] } },
        mistakes: [{ when: { kind: 'formula', expr: 'x_0', vars: { x_0: [0.1, 10], T: [0.001, 10] } }, msg: 'Az $x_0$ az **időfüggvény** csúcsa. $X(0)$ az impulzus területe: $\\int x(t)dt=x_0\\sqrt{2\\pi}T$.' }],
        explain: '$X(0)=\\int x(t)\\,dt=x_0\\sqrt{2\\pi}\\,T$: a spektrum nullfrekvenciás értéke az impulzus területe.',
      },
      {
        id: 'B',
        prompt: 'A spektrum $e^{-(2\\pi T)^2f^2/2}$ alakú. Milyen $B$-vel írható $e^{-f^2/2B^2}$ alakba? ($T$-vel kifejezve)',
        hints: ['$(2\\pi T)^2=1/B^2$'],
        expected: { kind: 'formula', expr: '1/(2*pi*T)', vars: { T: [0.001, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: '1/T', vars: { T: [0.001, 10] } }, msg: 'A $2\\pi$ kimaradt: $1/B^2=(2\\pi T)^2$, tehát $B=1/(2\\pi T)$.' },
          { when: { kind: 'formula', expr: '2*pi*T', vars: { T: [0.001, 10] } }, msg: 'Fordítva: $1/B=2\\pi T$. Keskenyebb impulzus (kisebb $T$) szélesebb spektrumot ad.' },
        ],
        explain: '$B=\\dfrac{1}{2\\pi T}$, és ezzel $X(f)=\\dfrac{x_0}{\\sqrt{2\\pi}\\,B}\\,e^{-f^2/2B^2}$. A spektrum is Gauss-alakú.',
      },
      {
        id: 'alak',
        prompt: 'Milyen alakú tehát a Gauss-impulzus spektruma?',
        hints: ['Ugyanolyan $e^{-(\\cdot)^2/2(\\cdot)^2}$ alakú, mint maga az impulzus.'],
        expected: { kind: 'term', accept: ['Gauss', 'Gauss-görbe', 'Gauss-alakú', 'harang', 'haranggörbe', 'Gauss-impulzus', 'normális eloszlás'] },
        mistakes: [{ when: { kind: 'term', accept: ['sinc', 'sin x/x', 'sinx/x'] }, msg: 'A $\\sin x/x$ a négyszögimpulzus spektruma. A Gauss-impulzusé szintén **Gauss-görbe** (harang).' }],
        explain: 'A spektrum is **Gauss-görbe** (harang): a Gauss-függvény Fourier-transzformáltja Gauss-függvény.',
      },
      {
        id: 'arany',
        prompt: 'A szélességi paraméternél ($t=T$, illetve $f=B$) hányad része a görbe a csúcsának?',
        hints: ['$e^{-T^2/2T^2}=e^{-1/2}$'],
        expected: { kind: 'number', value: Math.exp(-0.5), unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: Math.exp(-1), unit: '' }, msg: 'Ez $e^{-1}$. A kitevő $-t^2/2T^2$, $t=T$-nél $-1/2$.' },
          { when: { kind: 'number', value: Math.SQRT1_2, unit: '' }, msg: '$1/\\sqrt2$ a 3 dB-es pont. A Gauss-görbe szélességi paraméterénél $e^{-1/2}\\approx0{,}61$.' },
        ],
        explain: `**Képlet:** $\\dfrac{x(T)}{x_0}=e^{-T^2/2T^2}$

**Behelyettesítés:** $t\\mapsto T$

**Számolva:** $e^{-1/2}\\approx0{,}61$

Mindkét harangon (idő és frekvencia) a szélességi paraméternél a csúcs 61 %-a az érték.`,
      },
      {
        id: 'BT',
        prompt: 'Mennyi a $B\\cdot T$ szorzat?',
        hints: ['$B=1/(2\\pi T)$'],
        expected: { kind: 'number', value: 1 / (2 * Math.PI), unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'A $2\\pi$ kimaradt: $B=1/(2\\pi T)$, tehát $BT=1/(2\\pi)$.' }],
        explain: `**Képlet:** $BT=\\dfrac{1}{2\\pi}$

**Számolva:** $BT\\approx0{,}159$

A szorzat állandó: keskeny impulzus, széles spektrum, és fordítva.`,
      },
    ],
    summary: `- $X(f)=x_0\\sqrt{2\\pi}\\,T\\,e^{-(2\\pi fT)^2/2}=\\dfrac{x_0}{\\sqrt{2\\pi}B}e^{-f^2/2B^2}$, $B=\\dfrac{1}{2\\pi T}$.
- Mindkettő harang; a szélességi paraméternél a csúcs $e^{-1/2}\\approx61\\,\\%$-a; $BT=1/2\\pi$.

**Csapda:** a teljes négyzetté kiegészítésnél $-j^2=+1$, és $B=1/(2\\pi T)$, nem $1/T$.`,
  },

  // ------------------------------------------------------------------ 11.
  {
    id: 'tk01_11',
    exam: 'TK 1.11',
    topic: 'tk01',
    title: 'Gauss-impulzus Gauss-szűrőn',
    statement: 'Gauss-impulzust Gauss-aluláteresztővel szűrünk. Vizsgáljuk meg a szűrés eredményét!',
    source: 'Tankönyv 1. fejezet, 11. feladat · TMIT gyakorlatanyag 0. gyakorlat, 5. példa',
    start: `Szűrésnél a frekvenciatartományban a spektrumok **szorzódnak**. Az impulzus spektruma az előző feladatból: $X=\\frac{x_0}{\\sqrt{2\\pi}B}e^{-f^2/2B^2}$; a szűrő $H(f)=e^{-f^2/2B_H^2}$.

- Két Gauss-görbe szorzata is Gauss-görbe: a kitevők összeadódnak. Ebből jön az eredő sávparaméter, $B_e$.
- Visszatranszformálva ugyanazt a transzformáltpárt használod: a kimenet is Gauss-impulzus, szélesebb és alacsonyabb.`,
    steps: [
      {
        id: 'szorzat',
        prompt: 'Hogyan kapod meg a kimenő spektrumot, $Y(f)$-et?',
        hints: ['Időtartományban konvolúció, frekvenciatartományban…?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$Y(f)=X(f)\\cdot H(f)$ (szorzat)', correct: true },
            { text: '$Y(f)=X(f)*H(f)$ (konvolúció)', why: 'A konvolúció az **időtartományban** van ($y=x*h$). A frekvenciatartományban a spektrumok szorzódnak.' },
            { text: '$Y(f)=X(f)+H(f)$ (összeg)', why: 'A szűrő nem hozzáad, hanem minden frekvencián súlyoz: $Y=X\\cdot H$.' },
            { text: '$Y(f)=X(f)/H(f)$ (hányados)', why: 'Ez a kiegyenlítés (inverz szűrés) lenne. A szűrés a spektrumok szorzata.' },
          ],
        },
        explain: '$Y(f)=X(f)H(f)=\\dfrac{x_0}{\\sqrt{2\\pi}B}\\exp\\left[-\\dfrac{f^2}{2}\\left(\\dfrac{1}{B^2}+\\dfrac{1}{B_H^2}\\right)\\right]$: a két Gauss-kitevő összeadódik.',
      },
      {
        id: 'Be',
        prompt: 'Írd fel az eredő sávparamétert, $B_e$-t $B$-vel és $B_H$-val! (írhatod `B_H`-ként)',
        hints: ['A zárójelet $1/B_e^2$-tel jelöljük: $1/B_e^2=1/B^2+1/B_H^2$.'],
        expected: { kind: 'formula', expr: '1/sqrt(1/B^2 + 1/B_H^2)', vars: { B: [100, 10000], B_H: [100, 10000] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'sqrt(B^2 + B_H^2)', vars: { B: [100, 10000], B_H: [100, 10000] } }, msg: 'A sávparaméterek **reciprok** négyzetei adódnak össze, nem maguk a négyzetek. Az eredő sáv mindkettőnél kisebb.' },
          { when: { kind: 'formula', expr: 'B*B_H/(B + B_H)', vars: { B: [100, 10000], B_H: [100, 10000] } }, msg: 'Ez a „replusz”, ami reciprokok összegéből jön. Itt a reciprok **négyzetek** adódnak össze.' },
        ],
        explain: '$\\dfrac{1}{B_e^2}=\\dfrac{1}{B^2}+\\dfrac{1}{B_H^2}$, tehát $B_e=\\dfrac{1}{\\sqrt{1/B^2+1/B_H^2}}$. Az eredő sáv mindkettőnél kisebb: a szűrő csak szűkíthet.',
      },
      {
        id: 'Be_szam',
        prompt: 'Számpélda (gyakorló kiegészítés, a tankönyvi feladatban nincs szám): $B=3\\ \\mathrm{kHz}$, $B_H=4\\ \\mathrm{kHz}$. Mekkora $B_e$?',
        hints: ['$1/B_e^2=1/9+1/16$ (kHz-ben)', '$1/B_e^2=25/144$'],
        expected: { kind: 'number', value: 2.4, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'Ez $\\sqrt{3^2+4^2}$: a négyzeteket adtad össze. A **reciprok** négyzetek adódnak össze, az eredő a kisebbiknél is kisebb.' },
          { when: { kind: 'number', value: 1.714, unit: 'kHz', tol: 0.01 }, msg: 'Ez $3\\cdot4/(3+4)$ (replusz). A reciprok **négyzetek** adódnak össze: $1/B_e^2=1/9+1/16$.' },
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Az eredő a kisebbik sávnál ($B=3$) is kisebb, mert a két Gauss-görbe szorzata még keskenyebb.' },
        ],
        explain: `**Képlet:** $\\dfrac{1}{B_e^2}=\\dfrac{1}{B^2}+\\dfrac{1}{B_H^2}$

**Behelyettesítés:** $B\\mapsto3\\ \\mathrm{kHz}$, $B_H\\mapsto4\\ \\mathrm{kHz}$

**Számolva:** $1/B_e^2=1/9+1/16=25/144$, $B_e=12/5=2{,}4\\ \\mathrm{kHz}$

A kimenő spektrum keskenyebb, mint a bemenő (3 kHz) és a szűrő (4 kHz) is.`,
      },
      {
        id: 'Te',
        prompt: 'Az időtartományban hogyan adódik a kimenő impulzus szélessége, $T_e$, a $T$ és $T_H$ szélességekből? (írhatod `T_H`-ként)',
        hints: ['$T=1/(2\\pi B)$, $T_e=1/(2\\pi B_e)$; helyettesítsd be $1/B_e^2$ összegét.'],
        expected: { kind: 'formula', expr: 'sqrt(T^2 + T_H^2)', vars: { T: [0.001, 1], T_H: [0.001, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'T + T_H', vars: { T: [0.001, 1], T_H: [0.001, 1] } }, msg: 'A szélességek nem egyszerűen adódnak össze, hanem **négyzetesen**: $T_e^2=T^2+T_H^2$.' },
          { when: { kind: 'formula', expr: '1/sqrt(1/T^2 + 1/T_H^2)', vars: { T: [0.001, 1], T_H: [0.001, 1] } }, msg: 'Ez a frekvenciatartomány szabálya. Időben fordított: a sáv szűkül, az impulzus **szélesedik**, $T_e^2=T^2+T_H^2$.' },
        ],
        explain: '$T_e=\\dfrac{1}{2\\pi B_e}=\\sqrt{\\dfrac{1}{(2\\pi B)^2}+\\dfrac{1}{(2\\pi B_H)^2}}=\\sqrt{T^2+T_H^2}$. A kimenő impulzus szélesebb a bemenőnél.',
      },
      {
        id: 'Te_egyenlo',
        prompt: 'Ha $B_H=B$, hányszor szélesebb a kimenő impulzus a bemenőnél, $T_e/T$?',
        hints: ['$T_H=T$, tehát $T_e=\\sqrt{2T^2}$.'],
        expected: { kind: 'number', value: Math.SQRT2, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'A szélességek négyzetesen adódnak össze: $\\sqrt{T^2+T^2}=\\sqrt2\\,T$, nem $2T$.' }],
        explain: `**Képlet:** $T_e=\\sqrt{T^2+T_H^2}$

**Behelyettesítés:** $T_H\\mapsto T$

**Számolva:** $T_e=\\sqrt2\\,T$, $T_e/T\\approx1{,}41$`,
      },
      {
        id: 'y0',
        prompt: 'Ugyanekkor ($B_H=B$) mekkora a kimenő impulzus csúcsa a bemenőhöz képest, $y(0)/x_0=B_e/B$?',
        hints: ['$1/B_e^2=2/B^2$, tehát $B_e=B/\\sqrt2$.'],
        expected: { kind: 'number', value: Math.SQRT1_2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'A sávparaméter nem feleződik: $1/B_e^2=2/B^2$, tehát $B_e=B/\\sqrt2$, és $y(0)/x_0=1/\\sqrt2$.' },
          { when: { kind: 'number', value: Math.SQRT2, unit: '' }, msg: 'A kimenet **alacsonyabb**, nem magasabb: a Gauss-szűrő átvitele $f=0$-ban 1, máshol kisebb, ezért a terület megmarad, a csúcs csökken.' },
        ],
        explain: `**Képlet:** $y(0)=x_0\\dfrac{B_e}{B}$

**Behelyettesítés:** $B_e\\mapsto B/\\sqrt2$

**Számolva:** $y(0)/x_0=1/\\sqrt2\\approx0{,}71$

A kimenet $\\sqrt2$-ször szélesebb és ugyanennyiszer alacsonyabb: a terület ($Y(0)=X(0)$, mert $H(0)=1$) megmarad.`,
      },
    ],
    summary: `| mennyiség | képlet | $B_H=B$ esetén |
|---|---|---|
| eredő sáv | $B_e^{-2}=B^{-2}+B_H^{-2}$ | $B/\\sqrt2$ |
| kimenő szélesség | $T_e^2=T^2+T_H^2$ | $\\sqrt2\\,T$ |
| kimenő csúcs | $y(0)=x_0B_e/B$ | $0{,}71x_0$ |

**Csapda:** a frekvenciában a reciprok négyzetek, az időben a négyzetek adódnak össze. A kimenet szélesebb és alacsonyabb, a terület változatlan.`,
  },
]
