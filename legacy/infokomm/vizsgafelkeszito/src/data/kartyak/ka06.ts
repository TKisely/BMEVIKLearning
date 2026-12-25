import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 6. téma (Kétutas terjedés számolás), K032–K038

export const tasks: Task[] = [
  {
    id: 'ka_032',
    exam: 'K 032',
    topic: 'ka06',
    title: 'Kétutas szakasz csillapítása az interferenciazónán túl',
    statement: `Kétutas terjedésnél az adó- és a vevőantenna is $h_T=h_R=10\\,\\mathrm m$ magasan van, a távolságuk $r=10\\,\\mathrm{km}$, a frekvencia $f=300\\,\\mathrm{MHz}$. Az adóantenna nyeresége $G_T=5\\,\\mathrm{dB}$, a vevőé $G_R=3\\,\\mathrm{dB}$. A vevő az interferenciazónán túl van.

Kérdés: Mekkora a szakasz $a$ csillapítása?`,
    source: 'Moodle 2020.05.26., Q1 a)',
    start: `Az interferenciazónán túl a kétutas csillapításnak saját, egyszerű képlete van: csak a távolság és a két antennamagasság számít. Gondold végig, kell-e ehhez a frekvencia. Először a geometriai tagot számold ki dB-ben (minden hossz méterben!), aztán vond le az antennanyereségeket.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik képlet adja a csillapítást az interferenciazónán túl?',
        hints: ['Ebben a zónában a csillapítás a távolság **negyedik** hatványával nő (teljesítményben).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$', correct: true },
            { text: '$a=20\\lg\\dfrac{4\\pi r}{\\lambda}-G_T-G_R$', why: 'Ez a szabadtéri csillapítás. Az interferenciazónán túl a direkt és a visszavert hullám majdnem kioltja egymást, ezért gyorsabban (r⁴-nel) csökken a teljesítmény.' },
            { text: '$a=20\\lg\\dfrac{r}{h_Th_R}-G_T-G_R$', why: 'A távolság a négyzeten szerepel: $r^2/(h_Th_R)$ dimenzió nélküli, így van értelme a logaritmusnak.' },
            { text: '$a=20\\lg\\dfrac{r^2}{h_Th_R}+G_T+G_R$', why: 'Az antennanyereség csökkenti a szakasz csillapítását, ezért levonjuk.' },
          ],
        },
        explain: '$a=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$ (dB). A frekvencia nem szerepel benne: ebben a zónában a csillapítás frekvenciafüggetlen.',
      },
      {
        id: 'geom',
        prompt: 'Mekkora a geometriai tag, $20\\lg\\dfrac{r^2}{h_Th_R}$?',
        hints: [
          'Minden hossz méterben: $r=10^4\\ \\mathrm m$.',
          '$\\dfrac{(10^4)^2}{10\\cdot10}=10^6$, ennek $20\\lg$-e.',
        ],
        expected: { kind: 'number', value: 120, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'dB' }, msg: 'A távolságot nem emelted négyzetre: $r^2/(h_Th_R)=10^8/10^2=10^6$.' },
          { when: { kind: 'number', value: 60, unit: 'dB' }, msg: '$10\\lg$-gel számoltál. A képletben $20\\lg$ áll.' },
          { when: { kind: 'number', value: 0, unit: 'dB' }, msg: 'A távolságot km-ben hagytad (10), a magasságot méterben. Írd $r=10^4\\ \\mathrm m$-nek.' },
        ],
        explain: `**Képlet:** $20\\lg\\dfrac{r^2}{h_Th_R}$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm m$, $h_T=h_R\\mapsto10\\ \\mathrm m$ ↦ $\\dfrac{10^8}{10^2}=10^6$

**Számolva:** $20\\lg10^6=120\\ \\mathrm{dB}$`,
      },
      {
        id: 'a',
        prompt: 'Mekkora a szakasz csillapítása, $a$?',
        hints: ['Vond le a két antennanyereséget: $120-5-3$.'],
        expected: { kind: 'number', value: 112, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 128, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. Az antennanyereség **csökkenti** a csillapítást, ezért levonjuk.' },
        ],
        explain: `**Képlet:** $a=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$

**Behelyettesítés:** $120\\ \\mathrm{dB}-5\\ \\mathrm{dB}-3\\ \\mathrm{dB}$

**Számolva:** $a=112\\ \\mathrm{dB}$

A 300 MHz-re nem volt szükség.`,
      },
      {
        id: 'tizszeres',
        prompt: 'Ebben a zónában tízszeres távolságnál mennyivel nő a csillapítás?',
        hints: ['$20\\lg r^2=40\\lg r$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '40 dB-lel', correct: true },
            { text: '20 dB-lel', why: 'Ez a szabad téré ($20\\lg r$). Kétutas terjedésnél a zónán túl $20\\lg r^2=40\\lg r$.' },
            { text: '10 dB-lel', why: 'Ez akkor lenne, ha a teljesítmény csak $1/r$-rel csökkenne. Itt $1/r^4$-nel csökken.' },
            { text: 'Nem változik', why: 'A csillapítás $r^2$-tel szerepel a logaritmusban, tehát erősen függ a távolságtól.' },
          ],
        },
        explain: '$20\\lg\\dfrac{(10r)^2}{h_Th_R}-20\\lg\\dfrac{r^2}{h_Th_R}=20\\lg100=40\\ \\mathrm{dB}$. Szabad térben ugyanez csak 20 dB.',
      },
    ],
    summary: `- $20\\lg\\dfrac{r^2}{h_Th_R}=120\\ \\mathrm{dB}$, $a=120-5-3=$ **112 dB**
- A frekvencia nem kell; tízszeres távolság +40 dB.

**Csapda:** a szabadtéri képletet használni; km–m keverése.`,
  },
  {
    id: 'ka_033',
    exam: 'K 033',
    topic: 'ka06',
    title: 'Térerősség-ingadozás, $\\Gamma=-0{,}8$',
    statement: `Kétutas terjedésnél a vevőhöz a direkt hullám és a talajról visszavert hullám érkezik. A talaj reflexiós tényezője $\\Gamma=-0{,}8$.

Kérdés: Mekkora a legnagyobb és a legkisebb mérhető térerősség aránya, $E_{\\max}/E_{\\min}$?`,
    source: 'Moodle 2020.05.26., Q1 b)',
    start: `A direkt hullám amplitúdóját vedd 1-nek, a visszavertét $|\\Gamma|$-nak. A két hullám fázisa a vevő helyétől függ: hol összeadódnak, hol kivonódnak. Írd fel a maximumot és a minimumot, majd a hányadosukat. Végül gondold meg, mi lesz ebből teljesítményben (dB-ben).`,
    steps: [
      {
        id: 'mikor',
        prompt: 'Mikor mérünk maximumot, illetve minimumot?',
        hints: ['Két, különböző nagyságú hullám összege mikor a legnagyobb és mikor a legkisebb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Maximum: azonos fázisban ($1+|\\Gamma|$); minimum: ellenfázisban ($1-|\\Gamma|$).', correct: true },
            { text: 'Maximum: ellenfázisban ($1+|\\Gamma|$); minimum: azonos fázisban ($1-|\\Gamma|$).', why: 'Fordítva: azonos fázisban adódnak össze az amplitúdók. A $\\Gamma$ negatív előjele csak azt tolja el, **hol** van a maximum, a nagyságát nem.' },
            { text: 'Maximum: $1$; minimum: $|\\Gamma|$.', why: 'Ez a két hullám külön-külön. A vevőben az **összegük** jelenik meg.' },
          ],
        },
        explain: 'A vevőben a két hullám vektoriálisan összeadódik: azonos fázisban $E_{\\max}\\sim1+|\\Gamma|$, ellenfázisban $E_{\\min}\\sim1-|\\Gamma|$.',
      },
      {
        id: 'kepl',
        prompt: 'Írd fel $E_{\\max}/E_{\\min}$ képletét! ($|\\Gamma|$ helyett írj G-t vagy Γ-t)',
        hints: ['Oszd el a maximumot a minimummal.'],
        expected: { kind: 'formula', expr: '(1+G)/(1-G)', vars: { G: [0.05, 0.95] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(1-G)/(1+G)', vars: { G: [0.05, 0.95] } }, msg: 'Fordítva: a maximum van a számlálóban, így az arány 1-nél nagyobb.' },
        ],
        explain: '$\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$',
      },
      {
        id: 'arany',
        prompt: 'Mekkora $E_{\\max}/E_{\\min}$?',
        hints: ['$|\\Gamma|=0{,}8$: $\\dfrac{1+0{,}8}{1-0{,}8}$.'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 81, unit: '' }, msg: 'Ez a **teljesítmény**arány ($9^2$). A kérdés a térerősségek aránya.' },
          { when: { kind: 'number', value: 0.1111, unit: '' }, msg: 'Fordítva osztottál (vagy $\\Gamma=-0{,}8$-at előjelesen írtad a képletbe). A maximum van a számlálóban, és $|\\Gamma|=0{,}8$ kell.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$

**Behelyettesítés:** $|\\Gamma|\\mapsto0{,}8$ ↦ $\\dfrac{1{,}8}{0{,}2}$

**Számolva:** $E_{\\max}/E_{\\min}=9$

$\\Gamma=-1$ esetén a minimumban teljes kioltás lenne, az arány végtelen.`,
      },
      {
        id: 'db',
        prompt: 'Mekkora ez az ingadozás teljesítményben, dB-ben?',
        hints: ['$P\\sim E^2$, tehát $P_{\\max}/P_{\\min}=9^2=81$.', '$10\\lg81$, ami ugyanaz, mint $20\\lg9$.'],
        expected: { kind: 'number', value: 19.08, unit: 'dB', tol: 0.005 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 9.54, unit: 'dB' }, msg: '$10\\lg9$-et számoltál, de 9 a **térerősség**arány. Teljesítményben $9^2=81$, $10\\lg81=19{,}1\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: 38.17, unit: 'dB' }, msg: '$20\\lg81$-et számoltál: kétszer emelted négyzetre. Vagy $10\\lg81$, vagy $20\\lg9$.' },
        ],
        explain: `**Képlet:** $10\\lg\\dfrac{P_{\\max}}{P_{\\min}}=20\\lg\\dfrac{E_{\\max}}{E_{\\min}}$

**Behelyettesítés:** $10\\lg81=20\\lg9$

**Számolva:** $19{,}1\\ \\mathrm{dB}$`,
      },
    ],
    summary: `- $E_{\\max}/E_{\\min}=\\dfrac{1+0{,}8}{1-0{,}8}=$ **9**
- teljesítményben $81$, azaz $19{,}1\\ \\mathrm{dB}$

**Csapda:** térerősség- és teljesítményarány keverése; $|\\Gamma|$ kell, nem az előjeles érték.`,
  },
  {
    id: 'ka_034',
    exam: 'K 034',
    topic: 'ka06',
    title: 'Mezőkovácsháza: túl van-e a vevő az interferenciazónán?',
    statement: `Mezőkovácsházán (sík vidék) a rádióadó $96\\,\\mathrm m$-rel a tengerszint felett üzemel, maga az adótorony $40\\,\\mathrm m$ magas. A vivőfrekvencia $f=88{,}3\\,\\mathrm{MHz}$. A vevőkészülék $r=650\\,\\mathrm m$-re van, egy $1\\,\\mathrm m$ magas asztalon.

Kérdés: Túl van-e a vevő a kétutas terjedés interferenciazónáján?`,
    source: 'vizsga 2022.05.24., 5. b)',
    start: `Az interferenciazóna határa a legtávolabbi térerősség-maximum. Ehhez az antennák **talaj feletti** magassága kell, mert a második sugár a talajról verődik vissza. Döntsd el, melyik megadott magasság mi (a csapda épp itt van), számold ki a hullámhosszt, aztán a határt, és hasonlítsd össze a 650 m-rel.`,
    steps: [
      {
        id: 'magassag',
        prompt: 'Mekkora $h_T$ és $h_R$ a képletben?',
        hints: ['A visszaverődés a vevő és az adó alatti talajon történik. Számít-e, hogy ez a talaj milyen magasan van a tenger felett?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h_T=40\\ \\mathrm m$, $h_R=1\\ \\mathrm m$', correct: true },
            { text: '$h_T=136\\ \\mathrm m$, $h_R=1\\ \\mathrm m$', why: 'A 96 m a helyszín tengerszint feletti magassága. Sík vidéken a vevő alatti talaj is ennyi, a talaj feletti magasságban nem szerepel.' },
            { text: '$h_T=40\\ \\mathrm m$, $h_R=96\\ \\mathrm m$', why: 'Ez a javító által elszámoltnak jelölt hiba: a 96 m nem a vevő magassága, hanem a terep tengerszint feletti magassága. A vevő antennája az 1 m-es asztalon van.' },
            { text: '$h_T=96\\ \\mathrm m$, $h_R=1\\ \\mathrm m$', why: 'Az adóantenna a 40 m-es torony tetején van; a 96 m a talaj tengerszint feletti magassága.' },
          ],
        },
        explain: '$h_T=40\\ \\mathrm m$ (torony), $h_R=1\\ \\mathrm m$ (asztal, feltevés: az antenna ott van). A 96 m tengerszint feletti magasság sík vidéken mindkét antenna alatt ugyanannyi, ezért kiesik.',
      },
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(88{,}3\\cdot10^6)$ m.'],
        expected: { kind: 'number', value: 3.397, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 0.2943, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). $\\lambda=c/f$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{88{,}3\\cdot10^6\\ \\mathrm{Hz}}$. **Számolva:** $\\lambda\\approx3{,}40\\ \\mathrm m$.',
      },
      {
        id: 'rh',
        prompt: 'Hol van az interferenciazóna határa (a legtávolabbi maximum), $r_h$?',
        hints: [
          'A legtávolabbi maximum: $r_h=\\dfrac{4h_Th_R}{\\lambda}$.',
          '$r_h=\\dfrac{4\\cdot40\\cdot1}{3{,}40}$ m.',
        ],
        expected: { kind: 'number', value: 47.1, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 4521, unit: 'm' }, msg: 'A 96 m-t írtad $h_R$ helyére: ez a 2020-as javító által elszámoltnak jelölt hiba. A vevő 1 m magasan van a talaj felett.' },
          { when: { kind: 'number', value: 160.1, unit: 'm' }, msg: 'A 96 m-t hozzáadtad a toronyhoz. A tengerszint feletti magasság nem számít, csak a talaj feletti: $h_T=40\\ \\mathrm m$.' },
          { when: { kind: 'number', value: 23.55, unit: 'm' }, msg: 'Ez a $2h_Th_R/\\lambda$, a legtávolabbi **minimum** ($\\Gamma=-1$). A zóna határa a legtávolabbi maximum: $4h_Th_R/\\lambda$.' },
        ],
        explain: `**Képlet:** $r_h=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto40\\ \\mathrm m$, $h_R\\mapsto1\\ \\mathrm m$, $\\lambda\\mapsto3{,}40\\ \\mathrm m$

**Számolva:** $r_h\\approx47{,}1\\ \\mathrm m$`,
      },
      {
        id: 'dontes',
        prompt: 'Túl van-e a 650 m-re lévő vevő az interferenciazónán? (igen / nem)',
        hints: ['Hasonlítsd össze: 650 m és 47,1 m.'],
        expected: { kind: 'term', accept: ['igen', 'túl van', 'túl'] },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'A határ 47,1 m-nél van, a vevő 650 m-re: messze kívül esik a zónán. (Aki 96 m-rel számol, 4,5 km-t kap, és rosszul dönt.)' },
        ],
        explain: '$r_h\\approx47{,}1\\ \\mathrm m\\ll650\\ \\mathrm m$, tehát **igen**, a vevő túl van az interferenciazónán, ott a csillapítás már $r^4$-nel nő.',
      },
    ],
    summary: `- $h_T=40\\ \\mathrm m$, $h_R=1\\ \\mathrm m$, $\\lambda\\approx3{,}40\\ \\mathrm m$
- $r_h=4h_Th_R/\\lambda\\approx47{,}1\\ \\mathrm m\\ll650\\ \\mathrm m$ → **túl van**

**Csapda:** a 96 m tengerszint feletti magasság nem $h_R$ és nem adódik a toronyhoz (2020-ban így 4,3 km jött ki, elszámoltnak jelölték).`,
  },
  {
    id: 'ka_035',
    exam: 'K 035',
    topic: 'ka06',
    title: 'Melyik szerelő mért? (GSM, 900 MHz)',
    statement: `Egy GSM-bázisállomás $f=900\\,\\mathrm{MHz}$-en ad, az antennája $h_T=33\\tfrac13\\,\\mathrm m$ magasan van, a talaj reflexiós tényezője $\\Gamma=-1$. A toronyhoz egy kereszteződésből $3\\,\\mathrm{km}$ hosszú, egyenes bekötőút vezet. Két szerelő méri a térerősséget, egyikük kb. $150$, a másik kb. $210\\,\\mathrm{cm}$ magas, és a mérőantennát a saját magasságukban tartják. A kereszteződéstől a torony felé haladva az első térerősség-maximumot $2160\\,\\mathrm m$-nél találták.

Kérdés: Melyik szerelő mért, vagyis mekkora volt a vevőantenna $h_R$ magassága?`,
    source: 'elővizsga 2009.12.15., 3. a)',
    start: `Rajzold fel az utat: kereszteződés – 3 km – torony. A 2160 m-t a **kereszteződéstől** mérték, a képletben viszont a **toronytól** mért távolság kell. Kívülről érkezve az első maximum a toronytól legtávolabbi maximum, erre van egyszerű képlet; ezt kell $h_R$-re rendezni.`,
    steps: [
      {
        id: 'r',
        prompt: 'Milyen messze van a maximum a toronytól, $r$?',
        hints: ['A 2160 m-t a kereszteződéstől mérték, a torony 3000 m-re van onnan.'],
        expected: { kind: 'number', value: 840, unit: 'm', tol: 0.002 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 2160, unit: 'm' }, msg: 'Ez a kereszteződéstől mért távolság. A képletben a **toronytól** mért kell: $3000-2160$.' },
        ],
        explain: '$r=3000\\ \\mathrm m-2160\\ \\mathrm m=840\\ \\mathrm m$. Kívülről nézve ez az első, vagyis a toronytól legtávolabbi maximum.',
      },
      {
        id: 'kepl',
        prompt: 'A legtávolabbi maximum $r=\\dfrac{4h_Th_R}{\\lambda}$. Rendezd $h_R$-re! (jelek: r, lambda, h_T)',
        hints: ['Szorozz $\\lambda$-val, és oszd el $4h_T$-vel.'],
        expected: { kind: 'formula', expr: 'r*lambda/(4*h_T)', vars: { r: [100, 5000], lambda: [0.1, 5], h_T: [5, 100] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'r*lambda/(2*h_T)', vars: { r: [100, 5000], lambda: [0.1, 5], h_T: [5, 100] } }, msg: 'Ez a legtávolabbi **minimum** képletéből jön ($\\Gamma=-1$-nél $r=2h_Th_R/\\lambda$). Itt maximumot mértek: $r=4h_Th_R/\\lambda$.' },
        ],
        explain: '$h_R=\\dfrac{r\\lambda}{4h_T}$',
      },
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(9\\cdot10^8)$ m.'],
        expected: { kind: 'number', value: 0.3333, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). $\\lambda=c/f=1/3\\ \\mathrm m$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{9\\cdot10^8\\ \\mathrm{Hz}}$. **Számolva:** $\\lambda=\\tfrac13\\ \\mathrm m$.',
      },
      {
        id: 'hr',
        prompt: 'Mekkora $h_R$, vagyis melyik szerelő mért?',
        hints: ['$h_R=\\dfrac{840\\cdot\\frac13}{4\\cdot33\\frac13}=\\dfrac{280}{133{,}3}$ m.'],
        expected: { kind: 'number', value: 2.1, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 5.4, unit: 'm' }, msg: 'A 2160 m-rel számoltál. A toronytól mért távolság $840\\ \\mathrm m$.' },
          { when: { kind: 'number', value: 4.2, unit: 'm' }, msg: 'A minimum képletével ($2h_Th_R/\\lambda$) számoltál. Maximumnál $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 1.5, unit: 'm' }, msg: 'Nem a kisebb szerelő mért: számold ki $h_R=r\\lambda/(4h_T)$ értékét.' },
        ],
        explain: `**Képlet:** $h_R=\\dfrac{r\\lambda}{4h_T}$

**Behelyettesítés:** $r\\mapsto840\\ \\mathrm m$, $\\lambda\\mapsto\\tfrac13\\ \\mathrm m$, $h_T\\mapsto33\\tfrac13\\ \\mathrm m$

**Számolva:** $h_R=\\dfrac{280}{133{,}3}=2{,}1\\ \\mathrm m$

Tehát a **210 cm**-es szerelő mért.`,
      },
    ],
    summary: `- $r=3000-2160=840\\ \\mathrm m$, $\\lambda=\\tfrac13\\ \\mathrm m$
- $h_R=r\\lambda/(4h_T)=$ **2,1 m** → a 210 cm-es szerelő mért.

**Csapda:** a távolság a toronytól kell; maximum ↔ $4h_Th_R/\\lambda$, minimum ↔ $2h_Th_R/\\lambda$.`,
  },
  {
    id: 'ka_036',
    exam: 'K 036',
    topic: 'ka06',
    title: 'Legtávolabbi térerősség-minimum, 450 MHz',
    statement: `Kétutas terjedésnél a talaj reflexiós tényezője $\\Gamma=-1$. A frekvencia $f=450\\,\\mathrm{MHz}$, az adóantenna $h_T=50\\,\\mathrm m$, a vevőantenna $h_R=1{,}5\\,\\mathrm m$ magasan van.

Kérdés: Milyen $r$ távolságra van a toronytól a legtávolabbi térerősség-minimum?`,
    source: 'Marosi 2016, mgP_4 a)',
    start: `Az útkülönbség közelítése: $\\Delta r\\approx2h_Th_R/r$, a távolsággal csökken. A kulcs: $\\Gamma=-1$ miatt a visszavert hullám **eleve** ellenfázisban van. Gondold végig, ehhez mekkora útkülönbség kell a minimumhoz (és mekkora a maximumhoz), utána rendezd $r$-re és helyettesíts.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Mekkora útkülönbségnél van a legtávolabbi minimum, ha $\\Gamma=-1$?',
        hints: ['A visszaverődés már $180°$-os fázisfordítást ad. Mekkora útkülönbség hozza vissza ellenfázisba (a nulla után legelőször)?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\Delta r=\\lambda$', correct: true },
            { text: '$\\Delta r=\\lambda/2$', why: '$\\Gamma=-1$-nél a $\\lambda/2$ útkülönbség még egy $180°$-ot ad, így a két hullám **azonos** fázisba kerül: ez a legtávolabbi maximum.' },
            { text: '$\\Delta r=\\lambda/4$', why: '$\\lambda/4$ útkülönbség $90°$ fáziseltérés, ez sem nem maximum, sem nem minimum.' },
            { text: '$\\Delta r=2\\lambda$', why: 'Ez is minimum, de közelebb van a toronyhoz. Mivel $\\Delta r$ a távolsággal csökken, a legtávolabbi minimum a legkisebb nem nulla ($\\lambda$) útkülönbséghez tartozik.' },
          ],
        },
        explain: '$\\Gamma=-1$ miatt a visszavert hullám eleve ellenfázisú, ezért minimum ott van, ahol $\\Delta r=\\lambda$ (vagy egész számú többszöröse). A legtávolabbi a $\\Delta r=\\lambda$.',
      },
      {
        id: 'kepl',
        prompt: 'Rendezd $\\dfrac{2h_Th_R}{r}=\\lambda$-t $r$-re! (jelek: h_T, h_R, lambda)',
        hints: ['Szorozz $r$-rel, oszd el $\\lambda$-val.'],
        expected: { kind: 'formula', expr: '2*h_T*h_R/lambda', vars: { h_T: [5, 100], h_R: [0.5, 5], lambda: [0.1, 5] } },
        mistakes: [
          { when: { kind: 'formula', expr: '4*h_T*h_R/lambda', vars: { h_T: [5, 100], h_R: [0.5, 5], lambda: [0.1, 5] } }, msg: 'Ez a legtávolabbi **maximum** ($\\Delta r=\\lambda/2$). A minimumhoz $\\Delta r=\\lambda$: $r=2h_Th_R/\\lambda$.' },
        ],
        explain: '$r=\\dfrac{2h_Th_R}{\\lambda}$',
      },
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz?',
        hints: ['$\\lambda=3\\cdot10^8/(4{,}5\\cdot10^8)$ m.'],
        expected: { kind: 'number', value: 0.6667, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$). $\\lambda=c/f=2/3\\ \\mathrm m$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $\\dfrac{3\\cdot10^8\\ \\mathrm{m/s}}{4{,}5\\cdot10^8\\ \\mathrm{Hz}}$. **Számolva:** $\\lambda=\\tfrac23\\ \\mathrm m$.',
      },
      {
        id: 'r',
        prompt: 'Milyen távol van a legtávolabbi minimum?',
        hints: ['$r=\\dfrac{2\\cdot50\\cdot1{,}5}{2/3}$ m.'],
        expected: { kind: 'number', value: 225, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 450, unit: 'm' }, msg: 'Ez a legtávolabbi **maximum** ($4h_Th_R/\\lambda$). A minimum feleakkora távolságra van.' },
        ],
        explain: `**Képlet:** $r=\\dfrac{2h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm m$, $h_R\\mapsto1{,}5\\ \\mathrm m$, $\\lambda\\mapsto\\tfrac23\\ \\mathrm m$

**Számolva:** $r=\\dfrac{150}{2/3}=225\\ \\mathrm m$

Összevetés: a legtávolabbi maximum $4h_Th_R/\\lambda=450\\ \\mathrm m$-nél van.`,
      },
    ],
    summary: `- $\\Gamma=-1$: minimum, ha $\\Delta r=\\lambda$; maximum, ha $\\Delta r=\\lambda/2$
- legtávolabbi minimum: $r=2h_Th_R/\\lambda=$ **225 m** (maximum: 450 m)

**Csapda:** a fázisfordító reflexió felcseréli a minimum és a maximum feltételét.`,
  },
  {
    id: 'ka_037',
    exam: 'K 037',
    topic: 'ka06',
    title: 'Teljesítmény-ingadozás, $\\Gamma=-0{,}9$',
    statement: `Kétutas terjedésnél a talaj reflexiós tényezője $\\Gamma=-0{,}9$.

Kérdés: Mekkora a vett teljesítmény legnagyobb és legkisebb értékének aránya, $P_{\\max}/P_{\\min}$?`,
    source: 'Marosi 2016, mgP_4 d)',
    start: `Először a térerősségek arányát számold ki (direkt hullám 1, visszavert $|\\Gamma|$, maximum azonos fázisban, minimum ellenfázisban). Utána gondold végig, hogyan függ a teljesítmény a térerősségtől: ez a feladat csapdája. Végül dB-ben is add meg.`,
    steps: [
      {
        id: 'e',
        prompt: 'Mekkora a térerősségek aránya, $E_{\\max}/E_{\\min}$?',
        hints: ['$\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$.', '$\\dfrac{1{,}9}{0{,}1}$'],
        expected: { kind: 'number', value: 19, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 0.05263, unit: '' }, msg: 'Fordítva osztottál: a maximum van a számlálóban.' },
        ],
        explain: '**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$. **Behelyettesítés:** $|\\Gamma|\\mapsto0{,}9$ ↦ $\\dfrac{1{,}9}{0{,}1}$. **Számolva:** $19$.',
      },
      {
        id: 'p_e',
        prompt: 'Hogyan kapod meg ebből a teljesítményarányt?',
        hints: ['A teljesítmény a térerősség hányadik hatványával arányos?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P_{\\max}/P_{\\min}=(E_{\\max}/E_{\\min})^2$', correct: true },
            { text: '$P_{\\max}/P_{\\min}=E_{\\max}/E_{\\min}$', why: 'A teljesítmény nem egyenesen arányos a térerősséggel, hanem a négyzetével: $P\\sim E^2$.' },
            { text: '$P_{\\max}/P_{\\min}=\\sqrt{E_{\\max}/E_{\\min}}$', why: 'Fordítva: a térerősség a teljesítmény gyöke, a teljesítmény a térerősség **négyzete**.' },
            { text: '$P_{\\max}/P_{\\min}=2\\,E_{\\max}/E_{\\min}$', why: 'A négyzetre emelés nem kétszerezés: $P\\sim E^2$.' },
          ],
        },
        explain: 'A teljesítmény a térerősség négyzetével arányos ($P\\sim E^2$), ezért a teljesítményarány a térerősségarány négyzete.',
      },
      {
        id: 'p',
        prompt: 'Mekkora $P_{\\max}/P_{\\min}$?',
        hints: ['$19^2$'],
        expected: { kind: 'number', value: 361, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 19, unit: '' }, msg: 'Ez a térerősségarány. A teljesítményarány ennek a **négyzete**.' },
          { when: { kind: 'number', value: 38, unit: '' }, msg: 'Kétszereztél, de négyzetre kell emelni: $19^2$.' },
        ],
        explain: '**Képlet:** $\\dfrac{P_{\\max}}{P_{\\min}}=\\left(\\dfrac{E_{\\max}}{E_{\\min}}\\right)^2$. **Behelyettesítés:** $19^2$. **Számolva:** $361$.',
      },
      {
        id: 'db',
        prompt: 'Mennyi ez dB-ben?',
        hints: ['$10\\lg361$ (vagy ugyanaz: $20\\lg19$).'],
        expected: { kind: 'number', value: 25.58, unit: 'dB', tol: 0.005 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 51.15, unit: 'dB' }, msg: '$20\\lg361$: kétszer vetted figyelembe a négyzetet. Teljesítményarányra $10\\lg$.' },
          { when: { kind: 'number', value: 12.79, unit: 'dB' }, msg: '$10\\lg19$: a térerősségarányt teljesítményként kezelted. $10\\lg361=20\\lg19$.' },
        ],
        explain: '**Képlet:** $10\\lg\\dfrac{P_{\\max}}{P_{\\min}}$. **Behelyettesítés:** $10\\lg361$. **Számolva:** $25{,}6\\ \\mathrm{dB}$.',
      },
    ],
    summary: `- $E_{\\max}/E_{\\min}=19$
- $P_{\\max}/P_{\\min}=19^2=$ **361**, azaz **25,6 dB**

**Csapda:** a teljesítményarány a térerősségarány négyzete.`,
  },
  {
    id: 'ka_038',
    exam: 'K 038',
    topic: 'ka06',
    title: 'Reflexiós tényező a mért teljesítményekből',
    statement: `Kétutas terjedésnél a vevőantennát függőlegesen mozgatjuk. A vett teljesítmény eközben $P_{\\min}=10\\,\\mathrm{nW}$ és $P_{\\max}=90\\,\\mathrm{nW}$ között ingadozik. A visszavert hullám ellenfázisba fordul.

Kérdés: Mekkora a talaj $\\Gamma$ reflexiós tényezője?`,
    source: 'Koma 2021, kg04_3',
    start: `Ez a térerősség-ingadozás fordított feladata. A képlet ($\\frac{1+|\\Gamma|}{1-|\\Gamma|}$) a **térerősségek** arányára vonatkozik, a mért adat viszont teljesítmény: előbb át kell váltani. Utána rendezd a képletet $|\\Gamma|$-ra, és a végén ne felejtsd el az előjelet (ellenfázis).`,
    steps: [
      {
        id: 'e',
        prompt: 'Mekkora a térerősségek aránya, $E_{\\max}/E_{\\min}$?',
        hints: ['A térerősség a teljesítmény négyzetgyöke.', '$\\sqrt{90/10}$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: '' }, msg: 'Ez a **teljesítmény**arány. A képletbe a térerősségarány kell, előbb gyököt kell vonni: $\\sqrt9=3$.' },
        ],
        explain: '**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\sqrt{\\dfrac{P_{\\max}}{P_{\\min}}}$. **Behelyettesítés:** $\\sqrt{90/10}$. **Számolva:** $3$.',
      },
      {
        id: 'kepl',
        prompt: 'Jelöld $q=E_{\\max}/E_{\\min}$. Rendezd $q=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$-t $|\\Gamma|$-ra! (jel: q)',
        hints: ['$q-q|\\Gamma|=1+|\\Gamma|$, gyűjtsd egy oldalra a $|\\Gamma|$-s tagokat.'],
        expected: { kind: 'formula', expr: '(q-1)/(q+1)', vars: { q: [1.1, 50] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(q+1)/(q-1)', vars: { q: [1.1, 50] } }, msg: 'Fordítva: $|\\Gamma|\\le1$ kell legyen, a te képleted 1-nél nagyobbat ad.' },
        ],
        explain: '$q(1-|\\Gamma|)=1+|\\Gamma|\\ \\Rightarrow\\ |\\Gamma|=\\dfrac{q-1}{q+1}$',
      },
      {
        id: 'gamma',
        prompt: 'Mekkora $\\Gamma$ (előjellel)?',
        hints: ['$|\\Gamma|=\\dfrac{3-1}{3+1}$, és a visszavert hullám ellenfázisú.'],
        expected: { kind: 'number', value: -0.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Az abszolút érték jó, de a visszavert hullám **ellenfázisba** fordul, ezért $\\Gamma$ negatív.' },
          { when: { kind: 'number', value: -0.8, unit: '' }, msg: 'A teljesítményarányt (9) írtad a képletbe: $(9-1)/(9+1)=0{,}8$. Előbb gyököt kell vonni: $q=3$.' },
          { when: { kind: 'number', value: 0.8, unit: '' }, msg: 'A teljesítményarányt (9) írtad a képletbe, és az előjel is hiányzik. $q=\\sqrt9=3$, és ellenfázis miatt $\\Gamma<0$.' },
        ],
        explain: `**Képlet:** $|\\Gamma|=\\dfrac{q-1}{q+1}$

**Behelyettesítés:** $q\\mapsto3$ ↦ $\\dfrac{2}{4}$

**Számolva:** $|\\Gamma|=0{,}5$, és ellenfázis miatt $\\Gamma=-0{,}5$.`,
      },
    ],
    summary: `- $E_{\\max}/E_{\\min}=\\sqrt{90/10}=3$
- $|\\Gamma|=(3-1)/(3+1)=0{,}5$, ellenfázis → $\\Gamma=$ **−0,5**

**Csapda:** a teljesítményarányt (9) nem szabad közvetlenül a képletbe írni; az előjelet a fázisfordítás adja.`,
  },
]
