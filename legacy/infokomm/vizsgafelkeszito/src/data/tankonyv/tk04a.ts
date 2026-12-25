import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema04.tex, 1–13. feladat (Rádiós összeköttetések).
// Kihagyva: 1. feladat (ai3_01) = 2020/1 elővizsga (f07_ketutas.ts, e20_1), azonos számokkal.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2.
  {
    id: 'tk04_02',
    exam: 'TK 4.2',
    topic: 'tk04',
    title: 'Mezőkovácsháza: zóna, csillapítás, keverés',
    statement: `Sík vidéken, Mezőkovácsházán a gabonatárolónál 96 m-rel a tengerszint felett üzemel a rádióadó, maga az adótorony 40 m magas. A Kossuth Rádiót sugározza 83,3 MHz-en, FM-mel. A 650 m-re lévő művelődési ház előtt 1 m magas asztalon van a szuperheterodin vevő, $f_\\mathrm{KF}=10{,}7$ MHz.

- a) Felső keverésnél hová kell hangolni az oszcillátort?
- b) Hol van a tükörfrekvencia?
- c) A vevő túl van-e a kétutas terjedés interferenciazónáján (az adótól legtávolabbi lokális térerősség-maximumon)?
- d) Mekkora a szakaszcsillapítás, ha az adóantenna nyeresége 20 dB, a vevőé 10 dB?`,
    source: 'Tankönyv 4. fejezet, 2. feladat · ALL-IN 15. oldal, ai2020_06_02_Q7 (átirat alapján)',
    start: `Két független rész van: a keverés (a, b) és a terjedés (c, d).

- a), b) Frekvenciatengelyen: adó → (+KF) → oszcillátor → (+KF) → tükör.
- c) Számold ki a hullámhosszt, majd a zónahatárt: $r_0=4h_Th_R/\\lambda$. Ha a vevő messzebb van, a távoli zónában van.
- d) A zóna dönti el a képletet: távoli zónában a kétutas $a_\\mathrm{sz}=20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$ kell.

Figyelj: az antennamagasság a **visszaverő sík (a talaj)** fölött számít, a tengerszint feletti magasság érdektelen.`,
    steps: [
      {
        id: 'osc',
        prompt: 'a) Felső keverésnél hová kell hangolni az oszcillátort?',
        hints: ['Felső keverés: az oszcillátor KF-fel a vett frekvencia **fölött** van.', '$f_\\mathrm{LO}=f+f_\\mathrm{KF}=83{,}3+10{,}7$'],
        expected: { kind: 'number', value: 94, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 72.6, unit: 'MHz' }, msg: 'Ez az **alsó** keverés ($83{,}3-10{,}7$). Felső keverésnél hozzáadjuk a KF-et.' },
          { when: { kind: 'number', value: 104.7, unit: 'MHz' }, msg: 'Ez már a tükörfrekvencia (két KF-nyi lépés). Az oszcillátorig csak egy KF.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f+f_\\mathrm{KF}$ (felső keverés)

**Behelyettesítés:** $f\\mapsto83{,}3\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=94\\ \\mathrm{MHz}$`,
      },
      {
        id: 'tukor',
        prompt: 'b) Hol van a tükörfrekvencia?',
        hints: ['A tükör az oszcillátor másik oldalán van, szintén KF-nyire.', '$f_t=f+2f_\\mathrm{KF}=83{,}3+21{,}4$'],
        expected: { kind: 'number', value: 104.7, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 61.9, unit: 'MHz' }, msg: 'Ez az alsó keverés tükre ($83{,}3-2\\cdot10{,}7$). Felső keverésnél a tükör az oszcillátor **fölött** van.' },
          { when: { kind: 'number', value: 94, unit: 'MHz' }, msg: 'Ez az oszcillátor. A tükör még egy KF-nyi lépéssel feljebb van.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f+2f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{LO}\\mapsto94\\ \\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_t=104{,}7\\ \\mathrm{MHz}$

A javító megjegyzése: a tükör **mindkét** keverésnél $2f_\\mathrm{KF}$-re van a vett frekvenciától, csak más irányban; az az indoklás, hogy „felső keverésnél messzebb a tükör”, pontatlan.`,
      },
      {
        id: 'hT',
        prompt: 'c) Mekkora adóantenna-magassággal ($h_T$) kell számolni a kétutas modellben?',
        hints: ['A kétutas modellben a földről visszavert hullám számít. Mihez képest mérjük a magasságot?'],
        expected: { kind: 'number', value: 40, unit: 'm', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 136, unit: 'm' }, msg: 'A 96 m a talaj tengerszint feletti magassága. A kétutas modellben a **visszaverő sík (a talaj)** fölötti magasság számít, sík vidéken ez a torony 40 m-e.' },
          { when: { kind: 'number', value: 96, unit: 'm' }, msg: 'Ez a terep tengerszint feletti magassága, nem az antennáé a talaj fölött.' },
        ],
        explain: 'A kétutas modellben a magasság a **visszaverő sík** fölött számít. Sík vidéken a talaj 96 m-es tengerszint feletti magassága érdektelen: $h_T=40\\ \\mathrm{m}$, $h_R=1\\ \\mathrm{m}$.',
      },
      {
        id: 'lambda',
        prompt: 'c) Mekkora a hullámhossz 83,3 MHz-en?',
        hints: ['$\\lambda=c/f$', '$\\lambda=3\\cdot10^8/(83{,}3\\cdot10^6)$'],
        expected: { kind: 'number', value: 3.6, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 3601440, unit: 'm' }, msg: 'A frekvenciát Hz helyett MHz-ként (83,3) helyettesítetted. $83{,}3\\ \\mathrm{MHz}=8{,}33\\cdot10^7\\ \\mathrm{Hz}$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto83{,}3\\cdot10^6\\ \\mathrm{Hz}$. **Számolva:** $\\lambda\\approx3{,}6\\ \\mathrm{m}$.',
      },
      {
        id: 'r0',
        prompt: 'c) Hol van az interferenciazóna határa (a legtávolabbi maximum), $r_0$?',
        hints: ['A legtávolabbi maximumnál a szinusz argumentuma $\\pi/2$: $r_0=4h_Th_R/\\lambda$.', '$r_0=4\\cdot40\\cdot1/3{,}6$'],
        expected: { kind: 'number', value: 44.4, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 151.1, unit: 'm' }, msg: 'A tengerszint feletti 136 m-rel számoltál. A talaj fölötti 40 m kell.' },
          { when: { kind: 'number', value: 22.2, unit: 'm' }, msg: 'Ez a $2h_Th_R/\\lambda$, a legtávolabbi **kioltás** helye. A zónahatár (legtávolabbi maximum) $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 4265, unit: 'm' }, msg: 'A gyűjteményben a hallgató ezt kapta, és a javító nem fogadta el. Ellenőrizd a behelyettesítést: $4\\cdot40\\cdot1/3{,}6$.' },
        ],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto40\\ \\mathrm{m}$, $h_R\\mapsto1\\ \\mathrm{m}$, $\\lambda\\mapsto3{,}6\\ \\mathrm{m}$

**Számolva:** $r_0=160/3{,}6\\approx44{,}4\\ \\mathrm{m}$`,
      },
      {
        id: 'zona',
        prompt: 'c) Túl van-e a 650 m-re lévő vevő az interferenciazónán? (igen / nem)',
        hints: ['Hasonlítsd össze a 650 m-t az előbb kapott zónahatárral.'],
        expected: { kind: 'term', accept: ['igen', 'túl van'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '$650\\ \\mathrm{m}>44{,}4\\ \\mathrm{m}$, tehát a vevő a zónahatáron **túl**, a távoli zónában van.' }],
        explain: '$650\\ \\mathrm{m}\\gg44{,}4\\ \\mathrm{m}$: a vevő a **távoli zónában** van, ezért a d) részben a kétutas (40 dB/dekád) képlet kell.',
      },
      {
        id: 'asz',
        prompt: 'd) Mekkora a szakaszcsillapítás ($G_T=20\\ \\mathrm{dB}$, $G_R=10\\ \\mathrm{dB}$)?',
        hints: [
          'Távoli zóna: $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$.',
          '$20\\lg\\dfrac{650^2}{40\\cdot1}-20-10=20\\lg10\\,562-30$',
        ],
        expected: { kind: 'number', value: 50.5, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 37.1, unit: 'dB' }, msg: 'Ez az **egyutas** (szabadtéri) képlettel jön ki, a gyűjtemény hallgatója is ezt írta. A vevő a távoli zónában van, ott a kétutas képlet érvényes.' },
          { when: { kind: 'number', value: 80.5, unit: 'dB' }, msg: 'Ez az izotróp antennák közötti érték. A nyereségeket ($20+10$ dB) le kell vonni.' },
          { when: { kind: 'number', value: 110.5, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. Az antennanyereség **csökkenti** a csillapítást: $80{,}5-30$.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$

**Behelyettesítés:** $r\\mapsto650\\ \\mathrm{m}$, $h_T\\mapsto40\\ \\mathrm{m}$, $h_R\\mapsto1\\ \\mathrm{m}$, $G_T\\mapsto20\\ \\mathrm{dB}$, $G_R\\mapsto10\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=20\\lg10\\,562-30=80{,}5-30\\approx50{,}5\\ \\mathrm{dB}$

A távoli zónában a csillapítás nem függ a frekvenciától.`,
      },
    ],
    summary: `| rész | eredmény |
|---|---|
| a) oszcillátor | 94 MHz |
| b) tükör | 104,7 MHz |
| c) zónahatár | 44,4 m, a vevő (650 m) túl van rajta |
| d) $a_\\mathrm{sz}$ | ≈ 50,5 dB |

**Csapda:** az antennamagasság a talaj fölött számít (40 m, nem 136 m), és távoli zónában nem az egyutas képlet kell (a gyűjtemény hallgatója így kapott 37 dB-t).`,
  },

  // ------------------------------------------------------------------ 3.
  {
    id: 'tk04_03',
    exam: 'TK 4.3',
    topic: 'tk04',
    title: '900 MHz: ne legyen kioltás 1 km-en túl',
    statement: `Földi, 900 MHz körüli összeköttetés, fix adó ($G_T=10$ dB), mozgó vevő ($G_R=3$ dB, $h_R=1{,}66$ m).

- a) Mekkora lehet az adóantenna magassága, ha az 1 km-nél távolabbi zónában az interferencia miatt kioltás nem jöhet létre?
- b) Mekkora lehet a legnagyobb távolság, ha a jel késleltetése legfeljebb 50 µs lehet?
- c) Mekkora ekkor a szakaszcsillapítás?
- d) Mekkora adóteljesítmény kell, ha a vevő 100 pW alatt már nem érzékel?`,
    source: 'Tankönyv 4. fejezet, 3. feladat · 2021.03.01-i gyakorlat; ALL-IN 99–100. oldal, aiD_3_1',
    start: `Kétutas terjedés: $|E_R|=2|E_0|\\,|\\sin(2\\pi h_Th_R/(r\\lambda))|$.

- a) Kioltás ott van, ahol a szinusz argumentuma $\\pi$ egész számú többszöröse. A **legtávolabbi** kioltás az argumentum $=\\pi$ helyen: ezt tedd egyenlővé 1 km-rel, és fejezd ki $h_T$-t.
- b) A rádióhullám fénysebességgel terjed; a késleltetésből távolság.
- c) Döntsd el, melyik zónában van a b)-beli távolság, és válaszd ki a képletet.
- d) dB-ben a teljesítménymérleg kivonás; a végén vissza wattba.`,
    steps: [
      {
        id: 'kioltas_kepl',
        prompt: 'a) Melyik képlet adja a **legtávolabbi kioltás** helyét?',
        hints: ['Kioltás: $\\sin x=0$, ahol $x=2\\pi h_Th_R/(r\\lambda)$. A legtávolabbi (legkisebb nem nulla $x$) az $x=\\pi$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$r=2h_Th_R/\\lambda$', correct: true },
            { text: '$r=4h_Th_R/\\lambda$', why: 'Ez a legtávolabbi **maximum** (zónahatár), ahol az argumentum $\\pi/2$. A forrás is ezt jelöli tipikus hibának.' },
            { text: '$r=h_Th_R/\\lambda$', why: 'Ehhez $x=2\\pi$ tartozna, ez egy közelebbi kioltás. A legtávolabbi az $x=\\pi$-hez tartozik.' },
            { text: '$r=4\\pi h_Th_R/\\lambda$', why: 'A $2\\pi$ az argumentumban van; $x=\\pi$-ből $r=2h_Th_R/\\lambda$, $\\pi$ nem marad benne.' },
          ],
        },
        explain: '$x=\\dfrac{2\\pi h_Th_R}{r\\lambda}=\\pi\\ \\Rightarrow\\ r=\\dfrac{2h_Th_R}{\\lambda}$. Ennél távolabb a szinusz argumentuma $\\pi$ alá esik, ott már nincs kioltás.',
      },
      {
        id: 'hT',
        prompt: 'a) Mekkora az adóantenna magassága, ha a legtávolabbi kioltás éppen 1 km-en van?',
        hints: ['$\\lambda=c/f=1/3\\ \\mathrm{m}$', '$h_T=\\dfrac{r\\lambda}{2h_R}=\\dfrac{1000\\cdot1/3}{2\\cdot1{,}66}$'],
        expected: { kind: 'number', value: 100, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 50.2, unit: 'm' }, msg: 'A $4h_Th_R/\\lambda$ (zónahatár) képlettel számoltál. A kérdés a legtávolabbi **kioltás**, ott $r=2h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 903.6, unit: 'm' }, msg: 'A hullámhossz $1/3\\ \\mathrm{m}$, nem 3 m ($\\lambda=3\\cdot10^8/9\\cdot10^8$).' },
        ],
        explain: `**Képlet:** $h_T=\\dfrac{r\\lambda}{2h_R}$

**Behelyettesítés:** $r\\mapsto1000\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$, $h_R\\mapsto1{,}66\\ \\mathrm{m}$

**Számolva:** $h_T=333{,}3/3{,}32\\approx100\\ \\mathrm{m}$`,
      },
      {
        id: 'rmax',
        prompt: 'b) Mekkora lehet a legnagyobb távolság, ha a késleltetés legfeljebb 50 µs?',
        hints: ['A rádióhullám $c=3\\cdot10^8\\ \\mathrm{m/s}$ sebességgel terjed.', '$r=c\\cdot\\tau=3\\cdot10^8\\cdot5\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 15, unit: 'km', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7.5, unit: 'km' }, msg: 'Itt egyirányú terjedésről van szó (adó → vevő), nem oda-vissza útról (mint a radarnál). Nem kell kettővel osztani.' },
        ],
        explain: '**Képlet:** $r=c\\,\\tau$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $\\tau\\mapsto50\\cdot10^{-6}\\ \\mathrm{s}$. **Számolva:** $r=15\\,000\\ \\mathrm{m}=15\\ \\mathrm{km}$.',
      },
      {
        id: 'zona',
        prompt: 'c) Melyik képlettel kell a csillapítást számolni 15 km-en?',
        hints: ['Számold ki a zónahatárt: $r_0=4h_Th_R/\\lambda=4\\cdot100\\cdot1{,}66\\cdot3$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kétutas: $20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$, mert $r\\gg r_0\\approx2\\ \\mathrm{km}$', correct: true },
            { text: 'Szabadtéri: $20\\lg\\frac{4\\pi r}{\\lambda}-G_T-G_R$, mert földi szakasz', why: 'Földi szakaszon a talajról visszavert hullám is megérkezik. A zónahatáron (≈ 2 km) túl a kétutas képlet érvényes.' },
            { text: 'Kétutas, de csak ha $r<r_0\\approx2\\ \\mathrm{km}$; itt a szabadtéri', why: 'Fordítva: a $r^2/(h_Th_R)$-es képlet éppen a zónahatáron **túl** (távoli zónában) érvényes, ahol $\\sin x\\approx x$.' },
          ],
        },
        explain: '$r_0=4\\cdot100\\cdot1{,}66/(1/3)\\approx2\\ \\mathrm{km}$, a 15 km jóval ezen túl van: távoli zóna, kétutas képlet.',
      },
      {
        id: 'asz',
        prompt: 'c) Mekkora a szakaszcsillapítás 15 km-en ($h_T=100\\ \\mathrm{m}$)?',
        hints: [
          '$a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$',
          '$20\\lg\\dfrac{(15\\cdot10^3)^2}{100\\cdot1{,}66}-10-3=20\\lg(1{,}36\\cdot10^6)-13$',
        ],
        expected: { kind: 'number', value: 109.6, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 122.6, unit: 'dB' }, msg: 'Kimaradt a nyereségek levonása: $-10-3$ dB.' },
          { when: { kind: 'number', value: 135.6, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség csökkenti a csillapítást.' },
          { when: { kind: 'number', value: 102.1, unit: 'dB' }, msg: 'Ez a szabadtéri képlet eredménye. 15 km a távoli zónában van, ott a kétutas képlet kell.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$

**Behelyettesítés:** $r\\mapsto15\\cdot10^3\\ \\mathrm{m}$, $h_T\\mapsto100\\ \\mathrm{m}$, $h_R\\mapsto1{,}66\\ \\mathrm{m}$, $G_T\\mapsto10\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=122{,}6-13=109{,}6\\ \\mathrm{dB}\\approx110\\ \\mathrm{dB}$`,
      },
      {
        id: 'PT',
        prompt: 'd) Mekkora adóteljesítmény kell, ha a vevő érzékenysége 100 pW? (a csillapítást kerekítsd 110 dB-re)',
        hints: ['$P_T=P_R\\cdot10^{a_\\mathrm{sz}/10}$', '$P_T=10^{-10}\\ \\mathrm{W}\\cdot10^{11}$'],
        expected: { kind: 'number', value: 10, unit: 'W', tol: 0.02, alt: [9.2] },
        mistakes: [
          { when: { kind: 'number', value: 1.1e-8, unit: 'W' }, msg: 'A dB-értéket (110) lineáris szorzóként használtad. $110\\ \\mathrm{dB}$ a $10^{11}$-szeres arány.' },
          { when: { kind: 'number', value: 1e-21, unit: 'W' }, msg: 'Az adóteljesítmény **nagyobb** a vettnél: szorozni kell $10^{11}$-nel, nem osztani.' },
        ],
        explain: `**Képlet:** $P_T=P_R\\cdot10^{a_\\mathrm{sz}/10}$

**Behelyettesítés:** $P_R\\mapsto100\\ \\mathrm{pW}=10^{-10}\\ \\mathrm{W}$, $a_\\mathrm{sz}\\mapsto110\\ \\mathrm{dB}$

**Számolva:** $P_T=10^{-10}\\cdot10^{11}=10\\ \\mathrm{W}$ (pontos 109,6 dB-lel ≈ 9,2 W)`,
      },
    ],
    summary: `| rész | eredmény |
|---|---|
| a) $h_T$ | ≈ 100 m |
| b) $r_{\\max}$ | 15 km |
| c) $a_\\mathrm{sz}$ | ≈ 110 dB |
| d) $P_T$ | ≈ 10 W |

**Csapda:** a legtávolabbi **kioltás** $2h_Th_R/\\lambda$, a legtávolabbi **maximum** $4h_Th_R/\\lambda$; ne keverd.`,
  },

  // ------------------------------------------------------------------ 4.
  {
    id: 'tk04_04',
    exam: 'TK 4.4',
    topic: 'tk04',
    title: '450 MHz-es mobilrendszer',
    statement: `450 MHz-es mobil rendszer, a bázisállomás antennája 50 m, a vevőké 1,5 m magasan van.

- a) Kétutas terjedésnél milyen távolságra van az interferenciazóna határa, azaz a legtávolabbi térerősség-maximum?
- b) A vevőantenna magasságának változtatásával mekkora a maximális és minimális térerősség aránya? Hogyan módosul, ha a földreflexiós tényező nem $-1$, hanem $-0{,}9$?
- c) A bázisállomásnak vagy a vevőkészüléknek pozitív (dB-ben) az antennanyeresége egy tipikus hívás során?
- d) Mekkora a szakaszcsillapítás az interferenciazóna határán ($\\Gamma=-1$, az antennanyereségek összege 6 dB)?
- e) 10 km-en mennyivel változik a vett teljesítmény, a vételi térerősség és a szakaszcsillapítás, ha a hívó 3 m magasról telefonál?`,
    source: 'Tankönyv 4. fejezet, 4. feladat · ALL-IN 101. oldal, aiD_3_10 (hivatalos megoldás)',
    start: `- a) Hullámhossz, aztán $r_0=4h_Th_R/\\lambda$.
- b) A két hullám aránya $|\\Gamma|$: azonos fázisban $1+|\\Gamma|$, ellentétesben $1-|\\Gamma|$ adódik.
- c) Gondold végig, melyik antenna irányított.
- d) A zónahatáron a szinusz 1, a térerősség a szabadtéri **kétszerese**. Ez hány dB nyereség a szabadtérihez képest? Utána a nyereségek.
- e) Távoli zónában a térerősség $h_R$-rel arányos; a teljesítmény a térerősség négyzetével.`,
    steps: [
      {
        id: 'r0',
        prompt: 'a) Milyen távolságra van az interferenciazóna határa?',
        hints: ['$\\lambda=3\\cdot10^8/450\\cdot10^6=2/3\\ \\mathrm{m}$', '$r_0=\\dfrac{4h_Th_R}{\\lambda}=\\dfrac{4\\cdot50\\cdot1{,}5}{2/3}$'],
        expected: { kind: 'number', value: 450, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 225, unit: 'm' }, msg: 'Ez a $2h_Th_R/\\lambda$, a legtávolabbi **kioltás**. A zónahatár (legtávolabbi maximum) $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 200, unit: 'm' }, msg: 'A hullámhosszal szoroztál osztás helyett: $r_0=4h_Th_R/\\lambda$, $\\lambda=2/3\\ \\mathrm{m}$.' },
        ],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_R\\mapsto1{,}5\\ \\mathrm{m}$, $\\lambda\\mapsto2/3\\ \\mathrm{m}$

**Számolva:** $r_0=300/(2/3)=450\\ \\mathrm{m}$`,
      },
      {
        id: 'arany1',
        prompt: 'b) Mekkora az $E_{\\max}/E_{\\min}$ arány tökéletes reflexiónál ($\\Gamma=-1$)?',
        hints: ['$E_{\\max}/E_{\\min}=(1+|\\Gamma|)/(1-|\\Gamma|)$. Mi a nevező $|\\Gamma|=1$-nél?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'végtelen (a minimum kioltás)', correct: true },
            { text: '2 (a maximum a szabadtéri kétszerese)', why: 'A maximum valóban $2E_0$, de a minimum $0$ (teljes kioltás), így az arány végtelen.' },
            { text: '1 (a magasság nem számít)', why: 'A magasság változtatásával a két hullám fáziskülönbsége változik, a térerősség $0$ és $2E_0$ között ingadozik.' },
            { text: '4 (a teljesítmény négyszerese)', why: 'A 4 a maximum teljesítménye a szabadtérihez képest. Az arány nevezője (a minimum) itt 0.' },
          ],
        },
        explain: '$\\Gamma=-1$-nél a visszavert hullám ugyanakkora, mint a direkt: ellenfázisban teljesen kioltják egymást, $E_{\\min}=0$, ezért $E_{\\max}/E_{\\min}=2/0=\\infty$.',
      },
      {
        id: 'arany2',
        prompt: 'b) Mekkora az $E_{\\max}/E_{\\min}$ arány (arányszámként), ha $\\Gamma=-0{,}9$?',
        hints: ['$E_{\\max}/E_{\\min}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$', '$\\dfrac{1{,}9}{0{,}1}$'],
        expected: { kind: 'number', value: 19, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 25.58, unit: '' }, msg: 'Ez a $20\\lg19$, vagyis dB-ben. A kérdés az arányszám.' },
          { when: { kind: 'number', value: 0.0526, unit: '' }, msg: 'Fordítva osztottál: a maximum van a számlálóban.' },
          { when: { kind: 'number', value: 1.9, unit: '' }, msg: 'Ez csak a maximum ($1+|\\Gamma|$, a direkt hullámhoz képest). Osztani kell a minimummal: $1-|\\Gamma|=0{,}1$.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$

**Behelyettesítés:** $|\\Gamma|\\mapsto0{,}9$

**Számolva:** $1{,}9/0{,}1=19$ (≈ 25,6 dB)`,
      },
      {
        id: 'nyereseg',
        prompt: 'c) Melyik antennanyeresége pozitív (dB-ben) egy tipikus hívás során?',
        hints: ['Melyik antenna irányított, és melyik kicsi, közel körsugárzó?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A bázisállomásé: irányított, a vízszintes sík felé koncentrál', correct: true },
            { text: 'A készüléké: közel van a felhasználóhoz, ezért nagy a nyeresége', why: 'A nyereség az irányítottságból jön, nem a távolságból. A kézi készülék antennája kicsi, közel körsugárzó, nyeresége 0 dB körüli vagy negatív.' },
            { text: 'Mindkettőé, mert minden antenna nyeresége pozitív dB-ben', why: 'Nem: a kicsi, rossz hatásfokú, a fej által árnyékolt készülékantenna nyeresége lehet negatív is.' },
            { text: 'Egyiké sem: a nyereség csak parabolaantennánál pozitív', why: 'Bármely irányított antennának van pozitív nyeresége; a bázisállomás szektor-/csoportantennája ilyen.' },
          ],
        },
        explain: 'A bázisállomás antennája irányított (a vízszintes sík felé koncentrál), nyeresége pozitív. A mobilkészülék antennája kicsi, közel körsugárzó, nyeresége 0 dB körüli, akár negatív.',
      },
      {
        id: 'a0',
        prompt: 'd) Mekkora a szabadtéri alapcsillapítás ($20\\lg(4\\pi r/\\lambda)$) a zónahatáron?',
        hints: ['$r=450\\ \\mathrm{m}$, $\\lambda=2/3\\ \\mathrm{m}$', '$20\\lg\\dfrac{4\\pi\\cdot450}{2/3}=20\\lg8482$'],
        expected: { kind: 'number', value: 78.57, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 39.28, unit: 'dB' }, msg: 'Távolság-/térerősségaránynál $20\\lg$ kell, nem $10\\lg$.' },
        ],
        explain: '**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$. **Behelyettesítés:** $r\\mapsto450\\ \\mathrm{m}$, $\\lambda\\mapsto2/3\\ \\mathrm{m}$. **Számolva:** $a_0=20\\lg8482=78{,}57\\ \\mathrm{dB}$.',
      },
      {
        id: 'asz',
        prompt: 'd) Mekkora a szakaszcsillapítás a zónahatáron (antennanyereségek összege 6 dB)?',
        hints: [
          'A zónahatáron $|\\sin x|=1$: a térerősség a szabadtéri kétszerese, a teljesítmény négyszerese. Ez hány dB?',
          '$a_\\mathrm{sz}=78{,}57-6-6$',
        ],
        expected: { kind: 'number', value: 66.57, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 72.57, unit: 'dB' }, msg: 'Az egyik 6 dB-t kihagytad. Két levonás van: a kétutas nyereség (térerősség ×2 → 6 dB) **és** az antennanyereségek összege (6 dB).' },
          { when: { kind: 'number', value: 69.57, unit: 'dB' }, msg: 'A térerősség kétszereződését 3 dB-nek vetted. Térerősségnél $20\\lg2=6\\ \\mathrm{dB}$ (a teljesítmény 4-szeres).' },
          { when: { kind: 'number', value: 90.57, unit: 'dB' }, msg: 'Hozzáadtad a 6+6 dB-t. A kétutas erősítés és az antennanyereség is **csökkenti** a csillapítást.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a_0-20\\lg2-(G_T+G_R)$

**Behelyettesítés:** $a_0\\mapsto78{,}57\\ \\mathrm{dB}$, $20\\lg2\\mapsto6\\ \\mathrm{dB}$, $G_T+G_R\\mapsto6\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=78{,}57-6-6=66{,}57\\ \\mathrm{dB}$`,
      },
      {
        id: 'dP',
        prompt: 'e) 10 km-en hány dB-lel változik a **vett teljesítmény**, ha $h_R$ 1,5 m-ről 3 m-re nő?',
        hints: ['10 km a távoli zónában van: $E\\propto h_R$, $P\\propto h_R^2$.', '$10\\lg(2^2)$'],
        expected: { kind: 'number', value: 6, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'A teljesítmény nem $h_R$-rel, hanem $h_R^2$-tel arányos a távoli zónában: $10\\lg4=6\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: 12, unit: 'dB' }, msg: 'A $h_R^2$-et kétszer vetted figyelembe ($20\\lg4$). A teljesítmény aránya 4, ez $10\\lg4=6\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: -6, unit: 'dB' }, msg: 'Magasabb antennával a vett teljesítmény **nő**; a csillapítás csökken 6 dB-lel.' },
        ],
        explain: `**Képlet:** $\\Delta P=10\\lg\\left(\\dfrac{h_R'}{h_R}\\right)^2$

**Behelyettesítés:** $h_R'/h_R\\mapsto3/1{,}5=2$

**Számolva:** $\\Delta P=10\\lg4=+6\\ \\mathrm{dB}$`,
      },
      {
        id: 'dEa',
        prompt: 'e) Mennyivel változik ugyanekkor a térerősség és a szakaszcsillapítás?',
        hints: ['A térerősség dB-ben $20\\lg$-gel számol; a csillapítás a teljesítmény változásának ellentettje.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'térerősség $+6$ dB, csillapítás $-6$ dB', correct: true },
            { text: 'térerősség $+3$ dB, csillapítás $-6$ dB', why: 'A térerősség 2-szeres, ez $20\\lg2=6\\ \\mathrm{dB}$, ugyanannyi, mint a teljesítmény változása dB-ben.' },
            { text: 'térerősség $+6$ dB, csillapítás $+6$ dB', why: 'Ha a vett teljesítmény nő, a csillapítás ($P_T/P_R$) csökken.' },
            { text: 'térerősség $+12$ dB, csillapítás $-12$ dB', why: 'A térerősség csak 2-szeres ($E\\propto h_R$), ez 6 dB.' },
          ],
        },
        explain: '$E:\\ 20\\lg2=+6\\ \\mathrm{dB}$, $P:\\ 10\\lg4=+6\\ \\mathrm{dB}$, $a_\\mathrm{sz}:\\ -6\\ \\mathrm{dB}$. dB-ben a térerősség és a teljesítmény változása ugyanannyi.',
      },
    ],
    summary: `| rész | eredmény |
|---|---|
| a) zónahatár | 450 m |
| b) $E_{\\max}/E_{\\min}$ | $\\Gamma=-1$: ∞; $\\Gamma=-0{,}9$: 19 |
| c) pozitív nyereség | a bázisállomásé |
| d) $a_\\mathrm{sz}$ a határon | 66,57 dB |
| e) $P$, $E$, $a_\\mathrm{sz}$ | +6, +6, −6 dB |

**Csapda:** a zónahatáron a kétutas terjedés **6 dB-t nyer** a szabadtérihez képest (térerősség ×2).`,
  },

  // ------------------------------------------------------------------ 5.
  {
    id: 'tk04_05',
    exam: 'TK 4.5',
    topic: 'tk04',
    title: 'Felére csökkentett vevőantenna a távoli zónában',
    statement: `Kétutas terjedésnél a vett jel egy adott távolságban (adott $h_T$, $h_R$ mellett, a távoli zónában) kétszerese volt a vételhez szükségesnek. Lehet-e még fogni a jelet, ha a vevőantenna magasságát a felére csökkentjük?

*(A gyűjteményben a feladat csak emlékezetből van leírva; ez a megoldásból rekonstruált alak.)*`,
    source: 'Tankönyv 4. fejezet, 5. feladat · ALL-IN 18. oldal, ai2016_01_05_2 (emlékezetből leírt feladat)',
    start: `Két dolgot kell dB-ben összevetni:

- mennyi a **tartalék**: a vett teljesítmény a szükséges kétszerese;
- mennyit **ront** a felezés: távoli zónában $a_\\mathrm{sz}=20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$, nézd meg, hogyan függ $h_R$-től.

Ha a romlás nagyobb a tartaléknál, a jel nem fogható.`,
    steps: [
      {
        id: 'tartalek',
        prompt: 'Hány dB a tartalék, ha a vett teljesítmény a szükséges kétszerese?',
        hints: ['Teljesítményarány dB-ben: $10\\lg$.'],
        expected: { kind: 'number', value: 3, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: 'dB' }, msg: 'Teljesítményaránynál $10\\lg2=3\\ \\mathrm{dB}$; a $20\\lg$ térerősségre (feszültségre) vonatkozik.' }],
        explain: '**Képlet:** $10\\lg(P_R/P_\\mathrm{szüks})$. **Behelyettesítés:** $P_R/P_\\mathrm{szüks}\\mapsto2$. **Számolva:** $10\\lg2\\approx3\\ \\mathrm{dB}$.',
      },
      {
        id: 'romlas',
        prompt: 'Hány dB-lel nő a szakaszcsillapítás, ha $h_R$-t a felére csökkentjük?',
        hints: ['A képletben $20\\lg\\frac{r^2}{h_Th_R}$ áll: $h_R$ a nevezőben, $20\\lg$ alatt.', '$\\Delta a=20\\lg2$'],
        expected: { kind: 'number', value: 6, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'A képletben $20\\lg$ áll (a teljesítmény $h_R^2$-tel arányos), ezért a felezés $20\\lg2=6\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: 12, unit: 'dB' }, msg: 'Csak $h_R$ változik, $r$ nem: a romlás $20\\lg2=6\\ \\mathrm{dB}$, nem $40\\lg2$.' },
        ],
        explain: `**Képlet:** $\\Delta a=20\\lg\\dfrac{h_R}{h_R/2}$

**Behelyettesítés:** $h_R/(h_R/2)\\mapsto2$

**Számolva:** $\\Delta a=20\\lg2\\approx6\\ \\mathrm{dB}$`,
      },
      {
        id: 'arany',
        prompt: 'A felezés után a vett teljesítmény hányszorosa a szükségesnek?',
        hints: ['Eredetileg 2-szerese volt; a felezés a teljesítményt $(1/2)^2$-szeresére csökkenti.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez akkor lenne, ha a teljesítmény $h_R$-rel arányos lenne. Távoli zónában $P\\propto h_R^2$: $2\\cdot1/4=0{,}5$.' }],
        explain: '$2\\cdot(1/2)^2=0{,}5$: a vett teljesítmény a szükséges **fele** lesz (3 dB − 6 dB = −3 dB).',
      },
      {
        id: 'foghato',
        prompt: 'Fogható-e még a jel? (igen / nem)',
        hints: ['Hasonlítsd össze a romlást (6 dB) a tartalékkal (3 dB).'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A romlás 6 dB, a tartalék csak 3 dB: a vett teljesítmény a szükséges fele lesz, ez nem elég.' }],
        explain: '$6\\ \\mathrm{dB}>3\\ \\mathrm{dB}$: **nem** fogható, a vett teljesítmény a szükséges fele.',
      },
    ],
    summary: `- Tartalék: $10\\lg2=3$ dB.
- A $h_R$ felezése távoli zónában: $20\\lg2=6$ dB romlás.
- **Nem fogható**, a vett teljesítmény a szükséges fele lesz.

**Csapda:** a magasság a $20\\lg$-es tagban van (a teljesítmény $h_R^2$-tel arányos), ezért a felezés 6 dB, nem 3 dB.`,
  },

  // ------------------------------------------------------------------ 6.
  {
    id: 'tk04_06',
    exam: 'TK 4.6',
    topic: 'tk04',
    title: 'Hatásos felület és parabolanyereség',
    statement: `- a) Egy 30 MHz-es antenna nyeresége $10\\lg(4\\pi)=11$ dB. Mekkora a hullámhossz és az antenna hatásos felülete?
- b) Egy 1,5 GHz körüli parabolaantenna kör alakú apertúrájának sugara 1 m. Adja meg decibelben a nyereséget! ($\\pi\\cdot\\pi\\approx10$)`,
    source: 'Tankönyv 4. fejezet, 6. feladat · ALL-IN 62., 102. oldal, ai2014_12_22_1, aiD_3_11',
    start: `A kulcsösszefüggés: $G=\\dfrac{4\\pi A_h}{\\lambda^2}$, illetve $A_h=\\dfrac{G\\lambda^2}{4\\pi}$.

- a) Előbb $\\lambda=c/f$. A nyereséget **lineárisan** kell behelyettesíteni: a 11 dB éppen $4\\pi$, így szépen egyszerűsödik.
- b) Parabolánál a hatásos felület közelítőleg a nyílás területe, $A_h\\approx R^2\\pi$. Ebből $G$, végül dB.`,
    steps: [
      {
        id: 'lambda_a',
        prompt: 'a) Mekkora a hullámhossz 30 MHz-en?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(30\\cdot10^6)$'],
        expected: { kind: 'number', value: 10, unit: 'm', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 10000000, unit: 'm' }, msg: 'A frekvenciát Hz helyett MHz-ben (30) helyettesítetted. $30\\ \\mathrm{MHz}=3\\cdot10^7\\ \\mathrm{Hz}$.' }],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto3\\cdot10^7\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=10\\ \\mathrm{m}$.',
      },
      {
        id: 'Ah_kepl',
        prompt: 'a) Írd fel a hatásos felületet a nyereséggel ($G$, lineáris) és a hullámhosszal ($\\lambda$ → írd: lambda)!',
        hints: ['A nyereség és a hatásos felület kapcsolata: $G=4\\pi A_h/\\lambda^2$. Fejezd ki $A_h$-t.'],
        expected: { kind: 'formula', expr: 'G*lambda^2/(4*pi)', vars: { G: [1, 100], lambda: [0.1, 10] } },
        mistakes: [{ when: { kind: 'formula', expr: '4*pi*G/lambda^2', vars: { G: [1, 100], lambda: [0.1, 10] } }, msg: 'Fordítva rendezted: $G=4\\pi A_h/\\lambda^2$-ből $A_h=G\\lambda^2/(4\\pi)$.' }],
        explain: '$A_h=\\dfrac{G\\lambda^2}{4\\pi}$. A hatásos felület a hullámhossz négyzetével nő: hosszabb hullámon ugyanakkora nyereséghez sokkal nagyobb „gyűjtőfelület” tartozik.',
      },
      {
        id: 'Ah',
        prompt: 'a) Mekkora a hatásos felület? (m²-ben, csak a számot írd)',
        hints: ['A 11 dB lineárisan $4\\pi$.', '$A_h=\\dfrac{4\\pi\\cdot10^2}{4\\pi}$'],
        expected: { kind: 'number', value: 100, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 87.5, unit: '' }, msg: 'A nyereséget dB-ben (11) helyettesítetted. A képletbe a lineáris érték kell: $10^{1{,}1}=4\\pi$.' },
          { when: { kind: 'number', value: 7.96, unit: '' }, msg: 'Ez az izotróp antenna ($G=1$) hatásos felülete. Itt $G=4\\pi$.' },
        ],
        explain: `**Képlet:** $A_h=\\dfrac{G\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G\\mapsto4\\pi$, $\\lambda\\mapsto10\\ \\mathrm{m}$

**Számolva:** $A_h=\\lambda^2=100\\ \\mathrm{m}^2$`,
      },
      {
        id: 'lambda_b',
        prompt: 'b) Mekkora a hullámhossz 1,5 GHz-en?',
        hints: ['$\\lambda=3\\cdot10^8/(1{,}5\\cdot10^9)$'],
        expected: { kind: 'number', value: 0.2, unit: 'm', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'm' }, msg: 'Nagyságrendi hiba: $1{,}5\\ \\mathrm{GHz}=1{,}5\\cdot10^9\\ \\mathrm{Hz}$, $\\lambda=0{,}2\\ \\mathrm{m}$.' }],
        explain: '**Számolva:** $\\lambda=3\\cdot10^8/1{,}5\\cdot10^9=0{,}2\\ \\mathrm{m}=20\\ \\mathrm{cm}$.',
      },
      {
        id: 'Ah_b',
        prompt: 'b) Mekkora a parabola hatásos felülete (≈ a nyílás területe)? (m²-ben, csak a számot)',
        hints: ['Kör területe: $R^2\\pi$, $R=1\\ \\mathrm{m}$.'],
        expected: { kind: 'number', value: 3.1416, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.7854, unit: '' }, msg: 'Az 1 m a **sugár**, nem az átmérő: $A=R^2\\pi=\\pi\\ \\mathrm{m}^2$.' }],
        explain: '$A_h\\approx R^2\\pi=1^2\\cdot\\pi=\\pi\\approx3{,}14\\ \\mathrm{m}^2$.',
      },
      {
        id: 'G_dB',
        prompt: 'b) Mekkora a parabola nyeresége dB-ben?',
        hints: ['$G=\\dfrac{4\\pi A_h}{\\lambda^2}=\\dfrac{4\\pi\\cdot\\pi}{0{,}04}$, $\\pi^2\\approx10$.', '$G\\approx1000$, és $10\\lg G$.'],
        expected: { kind: 'number', value: 30, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'dB' }, msg: 'A nyereség teljesítményarány: $10\\lg1000=30\\ \\mathrm{dB}$, nem $20\\lg$.' },
          { when: { kind: 'number', value: 1000, unit: 'dB' }, msg: 'Ez a lineáris érték. dB-ben: $10\\lg1000$.' },
        ],
        explain: `**Képlet:** $G=\\dfrac{4\\pi A_h}{\\lambda^2}$, $G_\\mathrm{dB}=10\\lg G$

**Behelyettesítés:** $A_h\\mapsto\\pi\\ \\mathrm{m}^2$, $\\lambda\\mapsto0{,}2\\ \\mathrm{m}$

**Számolva:** $G=4\\pi^2/0{,}04\\approx40/0{,}04=1000$, $G_\\mathrm{dB}=30\\ \\mathrm{dB}$ (pontosan 29,9 dB)`,
      },
    ],
    summary: `| rész | eredmény |
|---|---|
| a) $\\lambda$, $A_h$ | 10 m, 100 m² |
| b) $G$ | ≈ 1000 ≈ 30 dB |

**Csapda:** a képletbe a **lineáris** nyereség kell; a sugár nem átmérő; nyereségnél $10\\lg$.`,
  },

  // ------------------------------------------------------------------ 7.
  {
    id: 'tk04_07',
    exam: 'TK 4.7',
    topic: 'tk04',
    title: 'Kétutas modell műhold és földi antenna között?',
    statement: 'Bátran használhatjuk-e a kétutas terjedésnél tanultakat egy műhold és egy földi antenna között?',
    source: 'Tankönyv 4. fejezet, 7. feladat · ALL-IN 101. oldal, aiD_3_5 (beugró)',
    start: 'Idézd fel, milyen feltételekkel vezettük le a kétutas modellt: két, közel **vízszintesen** haladó hullám (direkt és talajról visszavert), $r\\gg h_T,h_R$, és mindkettő az antennák főnyalábjába érkezik. Nézd meg, teljesülnek-e ezek egy felfelé néző, erősen irányított földi antennánál.',
    steps: [
      {
        id: 'igen_nem',
        prompt: 'Alkalmazható-e a kétutas modell műhold és földi antenna között? (igen / nem)',
        hints: ['Merről érkezik a műhold jele, és merre néz a földi parabola?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A földi antenna felfelé néz, a talajról visszavert hullám a főnyalábon kívülről érkezik; a modell feltételei nem teljesülnek.' }],
        explain: '**Nem**: szabadtéri (egyutas) terjedéssel kell számolni.',
      },
      {
        id: 'miert',
        prompt: 'Mi a fő ok?',
        hints: ['A kétutas modellben a visszavert hullám ugyanakkora súllyal jut a vevőbe, mint a direkt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A felfelé néző antenna a talajról jövő hullámot alig veszi', correct: true },
            { text: 'A műhold túl messze van, ezért a reflexió teljes', why: 'A távolság nem teszi teljessé a reflexiót. A baj az, hogy a visszavert hullám a földi antenna főnyalábján **kívülről** jön, és a geometria sem közel vízszintes.' },
            { text: 'A műholdas frekvenciákon a talaj nem ver vissza', why: 'A talaj magas frekvencián is visszaver. A döntő az, hogy a felfelé néző antenna a lentről érkező hullámot elnyomja.' },
            { text: 'A kétutas képlet csak 1 GHz alatt érvényes', why: 'A kétutas modellnek nincs ilyen frekvenciahatára; a geometria és az antenna irányítottsága dönt.' },
          ],
        },
        explain: 'A földi antenna erősen irányított és felfelé néz: a talajról visszavert hullám a főnyalábon kívülről érkezik, elhanyagolható. A modell geometriai feltétele ($r\\gg h$, közel vízszintes sugarak) sem teljesül. Szabadtéri képlet kell.',
      },
    ],
    summary: '**Nem** alkalmazható: a visszavert hullám a felfelé néző antenna főnyalábján kívül esik, és a közel vízszintes geometria sem áll fenn. Egyutas (szabadtéri) modellel számolj.',
  },

  // ------------------------------------------------------------------ 8.
  {
    id: 'tk04_08',
    exam: 'TK 4.8',
    topic: 'tk04',
    title: '100 MHz, 85 dB csillapítás: vett teljesítmény',
    statement: `Szabadtéri összeköttetés 100 MHz-en. A moduláló jel egy 25 kHz-es mérőjel, a beállított frekvencialöket 75 kHz. Az adóantenna nyeresége 22 dB, az adóantennába betáplált teljesítmény 20 dBW. Az 5 km-re lévő vevőantenna nyeresége 13 dB, a szakasz teljes csillapítását a délelőtt folyamán 85 dB-re mérték.

- a) Mekkora a vevő bemenetén fellépő jelteljesítmény?
- b) Mekkora a sávszélesség közelítő értéke analóg FM-nél?`,
    source: 'Tankönyv 4. fejezet, 8. feladat · 5-ösöm 14. oldal, 5o_14_1',
    start: `- a) A **mért** szakaszcsillapítás (85 dB) már mindent tartalmaz, az antennanyereségeket is: dB-ben $P_R=P_T-a_\\mathrm{sz}$. A sok adat (frekvencia, távolság, nyereségek) itt csak zavaró. A végén dBW-ből wattba.
- b) Szinuszos mérőjellel modulált FM: Carson-szabály.`,
    steps: [
      {
        id: 'PR_dB',
        prompt: 'a) Mekkora a vett teljesítmény dBW-ben? (csak a számot írd, pl. −50)',
        hints: ['$P_R=P_T-a_\\mathrm{sz}$, mindkettő dB-ben.', '$20-85$'],
        expected: { kind: 'number', value: -65, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: -30, unit: 'dB' }, msg: 'A nyereségeket ($22+13$) még egyszer hozzáadtad. A **mért** szakaszcsillapítás már tartalmazza őket.' },
          { when: { kind: 'number', value: 105, unit: 'dB' }, msg: 'A csillapítást **kivonni** kell az adóteljesítményből.' },
        ],
        explain: `**Képlet:** $P_R=P_T-a_\\mathrm{sz}$ (dB-ben)

**Behelyettesítés:** $P_T\\mapsto20\\ \\mathrm{dBW}$, $a_\\mathrm{sz}\\mapsto85\\ \\mathrm{dB}$

**Számolva:** $P_R=-65\\ \\mathrm{dBW}$`,
      },
      {
        id: 'PR_W',
        prompt: 'a) Mennyi ez wattban?',
        hints: ['$P=10^{P_\\mathrm{dBW}/10}\\ \\mathrm{W}$', '$10^{-6{,}5}\\ \\mathrm{W}$'],
        expected: { kind: 'number', value: 3.162e-7, unit: 'W', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 333333, unit: 'W' }, msg: 'A kitevő előjele hibás (a gyűjtemény kézírása is ezt rontja el): $-65\\ \\mathrm{dBW}=10^{-6{,}5}\\ \\mathrm{W}$, nagyon kicsi teljesítmény.' },
          { when: { kind: 'number', value: 5.623e-4, unit: 'W' }, msg: 'Teljesítménynél $10\\lg$ a definíció, ezért visszafelé $10^{P/10}$, nem $10^{P/20}$.' },
        ],
        explain: `**Képlet:** $P_R=10^{P_\\mathrm{dBW}/10}\\ \\mathrm{W}$

**Behelyettesítés:** $P_\\mathrm{dBW}\\mapsto-65$

**Számolva:** $P_R=10^{-6{,}5}=3{,}16\\cdot10^{-7}\\ \\mathrm{W}\\approx0{,}32\\ \\mu\\mathrm{W}$`,
      },
      {
        id: 'carson_kepl',
        prompt: 'b) Melyik képlet adja az FM-jel sávszélességét?',
        hints: ['A Carson-szabály a löketet és a moduláló frekvenciát is tartalmazza.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B\\approx2(f_D+f_m)$', correct: true },
            { text: '$B\\approx2f_D$', why: 'Kimaradt a moduláló frekvencia. Kis löketnél (NBFM) ez nagyon alábecsülné a sávot; a Carson-szabály $2(f_D+f_m)$.' },
            { text: '$B\\approx2f_m$', why: 'Ez az AM-DSB sávszélessége. FM-nél a löket is számít.' },
            { text: '$B\\approx f_D+f_m$', why: 'Hiányzik a 2-es szorzó: a spektrum a vivő mindkét oldalán kiterjed.' },
          ],
        },
        explain: 'Carson-szabály: $B\\approx2(f_D+f_m)=2f_m(\\Phi_D+1)$, ahol $\\Phi_D=f_D/f_m$ a fázislöket.',
      },
      {
        id: 'phi',
        prompt: 'b) Mekkora a fázislöket (modulációs index), $\\Phi_D$?',
        hints: ['$\\Phi_D=f_D/f_m$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Fordítva osztottál: $\\Phi_D=f_D/f_m=75/25$.' }],
        explain: '**Képlet:** $\\Phi_D=f_D/f_m$. **Behelyettesítés:** $75\\ \\mathrm{kHz}/25\\ \\mathrm{kHz}$. **Számolva:** $\\Phi_D=3\\ \\mathrm{rad}$.',
      },
      {
        id: 'B',
        prompt: 'b) Mekkora a sávszélesség?',
        hints: ['$B\\approx2(f_D+f_m)=2(75+25)\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 200, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó: a spektrum a vivő mindkét oldalán kiterjed.' },
          { when: { kind: 'number', value: 150, unit: 'kHz' }, msg: 'Ez csak $2f_D$. A Carson-szabályban $f_m$ is benne van: $2(75+25)$.' },
          { when: { kind: 'number', value: 50, unit: 'kHz' }, msg: 'Ez $2f_m$, az AM-DSB sávja. FM-nél a löket is számít.' },
        ],
        explain: `**Képlet:** $B\\approx2(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto75\\ \\mathrm{kHz}$, $f_m\\mapsto25\\ \\mathrm{kHz}$

**Számolva:** $B\\approx200\\ \\mathrm{kHz}$`,
      },
    ],
    summary: `| rész | eredmény |
|---|---|
| a) $P_R$ | −65 dBW ≈ $3{,}16\\cdot10^{-7}$ W ≈ 0,32 µW |
| b) $B$ | ≈ 200 kHz ($\\Phi_D=3$) |

**Csapda:** a mért szakaszcsillapítás már tartalmazza a nyereségeket, ne add hozzá őket újra; a dBW → W átváltásnál negatív a kitevő.`,
  },

  // ------------------------------------------------------------------ 9.
  {
    id: 'tk04_09',
    exam: 'TK 4.9',
    topic: 'tk04',
    title: 'Rádióamatőr űrállomás 350 km-en',
    statement: `Rádióamatőr 10…10,5 GHz-es sáv. Egy űrállomás 350 km-rel a Föld felett 2 kW-tal sugároz a sáv alján, a földi antenna (parabola) átmérője 1 m, a vevő érzékenysége 40 pW.

- a) Legalább mekkora az űrállomás antennájának hatásos felülete?
- b) Tudnak-e a felek egyszerre beszélgetni, vagy meg kell várniuk egymás adásának végét?`,
    source: 'Tankönyv 4. fejezet, 9. feladat · 5-ösöm 14. oldal, 5o_14_2 (javítással)',
    start: `Visszafelé haladsz: a megengedhető csillapításból kapod a szükséges adóantenna-nyereséget.

1. Megengedett csillapítás: $a_{\\max}=10\\lg(P_T/P_{R,\\min})$.
2. A földi parabola nyeresége: $A_h\\approx$ nyílásfelület, $G_R=4\\pi A_h/\\lambda^2$ (a sáv aljával, 10 GHz-cel számolj).
3. Szabadtéri alapcsillapítás: $20\\lg(4\\pi r/\\lambda)$.
4. $a_\\mathrm{sz}=a_0-G_T-G_R\\le a_{\\max}$-ból $G_T$, majd $A_{h,T}=G_T\\lambda^2/(4\\pi)$.

A b) részhez gondold végig a késleltetést és azt, hány frekvencián folyik az adás.`,
    steps: [
      {
        id: 'amax',
        prompt: 'Mekkora a megengedett legnagyobb csillapítás?',
        hints: ['$a_{\\max}=10\\lg\\dfrac{P_T}{P_{R,\\min}}$', '$40\\ \\mathrm{pW}=4\\cdot10^{-11}\\ \\mathrm{W}$; $10\\lg\\dfrac{2000}{4\\cdot10^{-11}}$'],
        expected: { kind: 'number', value: 137, unit: 'dB', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 147, unit: 'dB' }, msg: 'A 40 pW-ot $4\\cdot10^{-12}$ W-nak vetted (a gyűjtemény kézírása is így). Helyesen $40\\ \\mathrm{pW}=4\\cdot10^{-11}\\ \\mathrm{W}$.' },
          { when: { kind: 'number', value: 274, unit: 'dB' }, msg: 'Teljesítményaránynál $10\\lg$ kell, nem $20\\lg$.' },
        ],
        explain: `**Képlet:** $a_{\\max}=10\\lg\\dfrac{P_T}{P_{R,\\min}}$

**Behelyettesítés:** $P_T\\mapsto2000\\ \\mathrm{W}$, $P_{R,\\min}\\mapsto4\\cdot10^{-11}\\ \\mathrm{W}$

**Számolva:** $a_{\\max}=10\\lg(5\\cdot10^{13})\\approx137\\ \\mathrm{dB}$`,
      },
      {
        id: 'GR',
        prompt: 'Mekkora a földi parabola (1 m átmérő) nyeresége dB-ben 10 GHz-en?',
        hints: ['$\\lambda=0{,}03\\ \\mathrm{m}$, $A_{h,R}=\\pi\\cdot0{,}5^2=0{,}785\\ \\mathrm{m}^2$', '$G_R=\\dfrac{4\\pi\\cdot0{,}785}{0{,}03^2}\\approx1{,}1\\cdot10^4$, majd $10\\lg$.'],
        expected: { kind: 'number', value: 40.4, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 46.42, unit: 'dB' }, msg: 'Az 1 m-t sugárnak vetted. Az **átmérő** 1 m, a sugár 0,5 m.' },
          { when: { kind: 'number', value: 80.8, unit: 'dB' }, msg: 'A nyereség teljesítményarány: $10\\lg$, nem $20\\lg$.' },
        ],
        explain: `**Képlet:** $G_R=\\dfrac{4\\pi A_{h,R}}{\\lambda^2}$, $A_{h,R}=\\pi(d/2)^2$

**Behelyettesítés:** $d\\mapsto1\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}03\\ \\mathrm{m}$

**Számolva:** $A_{h,R}=0{,}785\\ \\mathrm{m}^2$, $G_R=1{,}1\\cdot10^4\\Rightarrow40{,}4\\ \\mathrm{dB}$`,
      },
      {
        id: 'a0',
        prompt: 'Mekkora a szabadtéri alapcsillapítás (antennák nélkül) 350 km-en?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$, $r$ méterben!', '$20\\lg\\dfrac{4\\pi\\cdot3{,}5\\cdot10^5}{0{,}03}$'],
        expected: { kind: 'number', value: 163.3, unit: 'dB', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 103.3, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $r=3{,}5\\cdot10^5\\ \\mathrm{m}$.' },
          { when: { kind: 'number', value: 81.66, unit: 'dB' }, msg: 'Távolság/hullámhossz aránynál $20\\lg$ kell, nem $10\\lg$.' },
        ],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto3{,}5\\cdot10^5\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}03\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg(1{,}47\\cdot10^8)=163{,}3\\ \\mathrm{dB}$`,
      },
      {
        id: 'GT',
        prompt: 'a) Legalább mekkora az űrállomás antennájának nyeresége dB-ben?',
        hints: ['$a_\\mathrm{sz}=a_0-G_T-G_R\\le a_{\\max}$', '$G_T\\ge163{,}3-40{,}4-137$'],
        expected: { kind: 'number', value: -14.1, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 14.1, unit: 'dB' }, msg: 'Előjelhiba: $G_T\\ge a_0-G_R-a_{\\max}=163{,}3-40{,}4-137<0$. Az adóantennának akár negatív dB-s nyeresége is lehet.' },
          { when: { kind: 'number', value: -24.1, unit: 'dB' }, msg: 'A 147 dB-es (hibás, $4\\cdot10^{-12}$ W-ból kapott) csillapítással számoltál. A helyes $a_{\\max}=137\\ \\mathrm{dB}$.' },
        ],
        explain: `**Képlet:** $G_T\\ge a_0-G_R-a_{\\max}$

**Behelyettesítés:** $a_0\\mapsto163{,}3\\ \\mathrm{dB}$, $G_R\\mapsto40{,}4\\ \\mathrm{dB}$, $a_{\\max}\\mapsto137\\ \\mathrm{dB}$

**Számolva:** $G_T\\ge-14{,}1\\ \\mathrm{dB}$, lineárisan $G_T\\ge0{,}039$`,
      },
      {
        id: 'AhT',
        prompt: 'a) Legalább mekkora az űrállomás antennájának hatásos felülete? (m²-ben, csak a számot)',
        hints: ['$A_{h,T}=\\dfrac{G_T\\lambda^2}{4\\pi}$, $G_T$ **lineárisan**: $10^{-1{,}41}\\approx0{,}039$.', '$\\dfrac{0{,}039\\cdot0{,}03^2}{4\\pi}$'],
        expected: { kind: 'number', value: 2.8e-6, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 1.01e-3, unit: '' }, msg: 'A nyereséget dB-ben ($-14{,}1$, abszolút értékben) helyettesítetted. A képletbe a lineáris érték kell: $10^{-1{,}41}\\approx0{,}039$.' },
          { when: { kind: 'number', value: 1.83e-3, unit: '' }, msg: 'Pozitív 14,1 dB-ből (25,7-szeres) számoltál. A nyereség $-14{,}1\\ \\mathrm{dB}$, azaz $0{,}039$.' },
        ],
        explain: `**Képlet:** $A_{h,T}=\\dfrac{G_T\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G_T\\mapsto0{,}039$, $\\lambda\\mapsto0{,}03\\ \\mathrm{m}$

**Számolva:** $A_{h,T}\\approx2{,}8\\cdot10^{-6}\\ \\mathrm{m}^2$

Gyakorlatilag bármilyen antenna elég; a forrás szerint a feladat adatai ellenőrizendők, mert így a „legalább mekkora” kérdés triviális.`,
      },
      {
        id: 'kesleltetes',
        prompt: 'b) Mekkora a jel terjedési ideje az űrállomás és a földi állomás között?',
        hints: ['$t=r/c=3{,}5\\cdot10^5/3\\cdot10^8$'],
        expected: { kind: 'number', value: 1.167, unit: 'ms', tol: 0.03 },
        mistakes: [{ when: { kind: 'number', value: 2.333, unit: 'ms' }, msg: 'Ez az oda-vissza idő. Az egyirányú terjedési idő a fele.' }],
        explain: '**Képlet:** $t=r/c$. **Behelyettesítés:** $r\\mapsto3{,}5\\cdot10^5\\ \\mathrm{m}$, $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$. **Számolva:** $t\\approx1{,}2\\ \\mathrm{ms}$: ez a beszélgetést nem zavarja.',
      },
      {
        id: 'duplex',
        prompt: 'b) Beszélhetnek-e egyszerre a felek?',
        hints: ['A késés kicsi. A kérdés az, hogy egy vagy két frekvencián forgalmaznak.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak két külön frekvencián (duplex); egy frekvencián felváltva', correct: true },
            { text: 'Nem, mert az 1,2 ms késés túl nagy a beszélgetéshez', why: 'Az 1,2 ms késés észrevehetetlen (a telefonos határ ~150 ms). Nem a késés a korlát.' },
            { text: 'Igen, egy frekvencián is, mert a késés elhanyagolható', why: 'Egy frekvencián a saját adás elnyomja a vételt: egyszerre beszélni (duplex) csak két külön frekvencián lehet.' },
            { text: 'Nem, a műholdas kapcsolat mindig csak szimplex lehet', why: 'Két frekvenciával (vagy két sávval) a műholdas kapcsolat is lehet duplex.' },
          ],
        },
        explain: 'A terjedési idő ≈ 1,2 ms, ez nem zavar. Egyszerre beszélni (duplex) csak két külön frekvencián lehet; egy frekvencián (szimplex) felváltva.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $a_{\\max}$ | 137 dB |
| $G_R$ (1 m parabola) | 40,4 dB |
| $a_0$ (350 km, 10 GHz) | 163,3 dB |
| $G_T$ | ≥ −14,1 dB (0,039) |
| $A_{h,T}$ | ≥ $2{,}8\\cdot10^{-6}$ m² |
| késés | ≈ 1,2 ms |

**Csapda:** $40\\ \\mathrm{pW}=4\\cdot10^{-11}\\ \\mathrm{W}$ (a gyűjtemény $10^{-12}$-vel 147 dB-t kapott); az átmérő nem sugár.`,
  },

  // ------------------------------------------------------------------ 10.
  {
    id: 'tk04_10',
    exam: 'TK 4.10',
    topic: 'tk04',
    title: '900 MHz: zónahatár 1 km-en, csillapítás 15 km-en',
    statement: `Földi összeköttetés 900 MHz-en, fix adó ($G_T=13$ dB), mozgó vevő ($G_R=3$ dB, $h_R=1{,}66$ m). (Segítség: $\\lg830\\approx3$, $\\lg225\\approx2{,}35$.)

- a) Mekkora az adóantenna magassága, ha az interferenciazóna határa 1 km?
- b) Mekkora a szakaszcsillapítás 15 km-en?`,
    source: 'Tankönyv 4. fejezet, 10. feladat · 5-ösöm 14. oldal, 5o_14_3',
    start: `- a) A zónahatár (legtávolabbi **maximum**) $r_0=4h_Th_R/\\lambda$; ebből fejezd ki $h_T$-t.
- b) Döntsd el, melyik zónában van 15 km, válaszd ki a képletet. A logaritmust bontsd tényezőkre: $\\lg(a\\cdot10^n)=\\lg a+n$. A „$\\lg830\\approx3$” tipp itt túl durva, számolj pontosabban.`,
    steps: [
      {
        id: 'hT',
        prompt: 'a) Mekkora az adóantenna magassága, ha a zónahatár 1 km?',
        hints: ['$\\lambda=1/3\\ \\mathrm{m}$; $h_T=\\dfrac{r_0\\lambda}{4h_R}$', '$\\dfrac{1000\\cdot1/3}{4\\cdot1{,}66}$'],
        expected: { kind: 'number', value: 50, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 100.4, unit: 'm' }, msg: 'A kioltás képletével ($2h_Th_R/\\lambda$) számoltál. A zónahatár a legtávolabbi **maximum**: $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 451.8, unit: 'm' }, msg: 'A hullámhossz $1/3\\ \\mathrm{m}$, nem 3 m.' },
        ],
        explain: `**Képlet:** $h_T=\\dfrac{r_0\\lambda}{4h_R}$

**Behelyettesítés:** $r_0\\mapsto1000\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$, $h_R\\mapsto1{,}66\\ \\mathrm{m}$

**Számolva:** $h_T=333{,}3/6{,}64\\approx50\\ \\mathrm{m}$`,
      },
      {
        id: 'kepl',
        prompt: 'b) Melyik képlet kell 15 km-en?',
        hints: ['A zónahatár 1 km; 15 km ehhez képest hol van?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$ (kétutas, távoli zóna)', correct: true },
            { text: '$20\\lg\\frac{4\\pi r}{\\lambda}-G_T-G_R$ (szabadtéri)', why: 'Földi szakaszon, a zónahatáron túl a kétutas képlet érvényes; a szabadtéri jóval kisebb csillapítást adna.' },
            { text: '$20\\lg\\frac{4\\pi r}{\\lambda}-6-G_T-G_R$ (zónahatár)', why: 'A $-6$ dB-es korrekció csak a zónahatáron (1 km-en) igaz, ahol a szinusz 1. 15 km-en a szinusz kicsi.' },
          ],
        },
        explain: '15 km jóval a zónahatáron (1 km) túl van: távoli zóna, $a_\\mathrm{sz}=20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$.',
      },
      {
        id: 'r2',
        prompt: 'b) Mennyi $20\\lg r^2$, ha $r=15\\ \\mathrm{km}$ (méterben)?',
        hints: ['$r^2=(15\\cdot10^3)^2=2{,}25\\cdot10^8=225\\cdot10^6$', '$20(\\lg225+6)=20\\cdot8{,}35$'],
        expected: { kind: 'number', value: 167, unit: 'dB', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 47.04, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $r=15\\cdot10^3\\ \\mathrm{m}$.' },
          { when: { kind: 'number', value: 83.52, unit: 'dB' }, msg: 'Itt $20\\lg$ kell (a kétutas képletben $20\\lg\\frac{r^2}{h_Th_R}$ áll).' },
        ],
        explain: '**Számolva:** $20\\lg(2{,}25\\cdot10^8)=20(\\lg225+6)=20\\cdot8{,}35\\approx167\\ \\mathrm{dB}$.',
      },
      {
        id: 'hh',
        prompt: 'b) Mennyi $20\\lg(h_Th_R)$?',
        hints: ['$h_Th_R=50\\cdot1{,}66\\approx83{,}3$', '$20\\lg83{,}3=20(\\lg833-1)$, $\\lg833\\approx2{,}92$'],
        expected: { kind: 'number', value: 38.4, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'dB' }, msg: 'Ez a durva „$\\lg830\\approx3$” tippel jön ki (a gyűjtemény kézírása is így). Pontosabban $\\lg833\\approx2{,}92$, így $20\\cdot1{,}92=38{,}4$.' },
        ],
        explain: '**Számolva:** $20\\lg83{,}3=20\\cdot1{,}92\\approx38{,}4\\ \\mathrm{dB}$.',
      },
      {
        id: 'asz',
        prompt: 'b) Mekkora a szakaszcsillapítás 15 km-en?',
        hints: ['$a_\\mathrm{sz}=167-38{,}4-13-3$'],
        expected: { kind: 'number', value: 112.6, unit: 'dB', tol: 0.004 },
        mistakes: [
          { when: { kind: 'number', value: 111, unit: 'dB' }, msg: 'A durva $\\lg830\\approx3$ tippel 40-et vontál le 38,4 helyett. Pontosan: $167-38{,}4-16=112{,}6$.' },
          { when: { kind: 'number', value: 128.6, unit: 'dB' }, msg: 'Kimaradtak a nyereségek ($-13-3$).' },
          { when: { kind: 'number', value: 144.6, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. Levonni kell őket.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg r^2-20\\lg(h_Th_R)-G_T-G_R$

**Behelyettesítés:** $167\\ \\mathrm{dB}$, $38{,}4\\ \\mathrm{dB}$, $G_T\\mapsto13\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=167-38{,}4-16\\approx112{,}6\\ \\mathrm{dB}$`,
      },
    ],
    summary: `- a) $h_T=50$ m (zónahatár = legtávolabbi **maximum**, $4h_Th_R/\\lambda$).
- b) $a_\\mathrm{sz}\\approx112{,}6$ dB.

**Csapda:** a „$\\lg830\\approx3$” tipp 1,6 dB-t ront (111 dB); a zónahatárt ne a kioltás képletével számold.`,
  },

  // ------------------------------------------------------------------ 11.
  {
    id: 'tk04_11',
    exam: 'TK 4.11',
    topic: 'tk04',
    title: 'A zóna határán felezett és duplázott antennamagasság',
    statement: `Egy 900 MHz-es vevőantenna az interferenciazóna határán, 5 m magasan van.

- a) Hány dB-lel változik a vett teljesítmény, ha a vevőantenna magasságát a felére csökkentjük?
- b) És ha a kétszeresére növeljük?`,
    source: 'Tankönyv 4. fejezet, 11. feladat · 5-ösöm 15. oldal, 5o_15_1',
    start: `Itt **nem** a távoli zóna $h_R^2$-es szabálya érvényes, mert a vevő éppen a zónahatáron van. Használd a pontos képletet: $|E_R|=2|E_0|\\,|\\sin x|$, $x=2\\pi h_Th_R/(r\\lambda)$.

- A zónahatáron $x=\\pi/2$. Mivel $x\\propto h_R$, a magasság változásával $x$ ugyanannyiszorosára változik.
- Számold ki az új $|\\sin x|$-et, és a teljesítményarányt ($P\\propto E^2$).`,
    steps: [
      {
        id: 'x0',
        prompt: 'Mennyi a szinusz argumentuma ($x$, radiánban) a zónahatáron?',
        hints: ['A zónahatár a legtávolabbi **maximum**: ott $|\\sin x|=1$.'],
        expected: { kind: 'number', value: Math.PI / 2, unit: 'rad', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: Math.PI, unit: 'rad' }, msg: '$x=\\pi$ a legtávolabbi **kioltás** ($\\sin\\pi=0$). A zónahatár a maximum: $x=\\pi/2$.' }],
        explain: 'A zónahatáron $x_0=\\pi/2$, $|\\sin x_0|=1$, a térerősség a legnagyobb: $|E_R|=2|E_0|$.',
      },
      {
        id: 'Pa',
        prompt: 'a) Hányszorosa lesz a vett teljesítmény az eredetinek, ha $h_R$ a felére csökken ($P/P_0$)?',
        hints: ['$x\\propto h_R$, tehát $x=\\pi/4$.', '$P/P_0=\\sin^2(\\pi/4)/\\sin^2(\\pi/2)=0{,}707^2$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'A távoli zóna $P\\propto h_R^2$ szabályát alkalmaztad. A zónahatáron nem érvényes a $\\sin x\\approx x$ közelítés: $\\sin^2(\\pi/4)=0{,}5$.' },
          { when: { kind: 'number', value: 0.707, unit: '' }, msg: 'Ez a térerősség aránya. A teljesítmény a négyzetével arányos: $0{,}707^2=0{,}5$.' },
        ],
        explain: `**Képlet:** $\\dfrac{P}{P_0}=\\dfrac{\\sin^2x}{\\sin^2x_0}$

**Behelyettesítés:** $x\\mapsto\\pi/4$, $x_0\\mapsto\\pi/2$

**Számolva:** $P/P_0=0{,}707^2=0{,}5$`,
      },
      {
        id: 'dBa',
        prompt: 'a) Hány dB-lel változik a vett teljesítmény?',
        hints: ['$10\\lg(P/P_0)=10\\lg0{,}5$'],
        expected: { kind: 'number', value: -3, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: -6, unit: 'dB' }, msg: 'Ez a távoli zóna szabálya ($20\\lg2$). A zónahatáron a szinusz nem lineáris: $\\sin^2(\\pi/4)=0{,}5$, azaz $-3$ dB.' },
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'Az előjel: a teljesítmény **csökken** (0,5-szörös), ez $-3$ dB.' },
        ],
        explain: '**Számolva:** $10\\lg0{,}5\\approx-3\\ \\mathrm{dB}$. A felezés a zónahatáron csak 3 dB-t ront, nem 6-ot.',
      },
      {
        id: 'b',
        prompt: 'b) Mi történik, ha $h_R$-t a kétszeresére (10 m) növeljük?',
        hints: ['$x\\propto h_R$, tehát $x=\\pi$. Mennyi $\\sin\\pi$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$-\\infty$ dB: kioltás, a két hullám ellenfázisú', correct: true },
            { text: '$+6$ dB: a térerősség $h_R$-rel arányos', why: 'Ez a távoli zóna szabálya. A zónahatáron túllépve a szinusz csökken: $x=\\pi$-nél $\\sin\\pi=0$.' },
            { text: '$+3$ dB: a teljesítmény kétszeres', why: 'A zónahatáron a térerősség már maximális; $x=\\pi$-nél a szinusz 0, nem nő tovább.' },
            { text: '$0$ dB: a maximumon a magasság nem számít', why: 'A magasság változtatásával $x$ is változik: kétszeres magasságnál $x=\\pi$, ott kioltás van.' },
          ],
        },
        explain: '$x=\\pi$: $|E_R|=2|E_0|\\sin\\pi=0$, a teljesítmény $10\\lg0=-\\infty\\ \\mathrm{dB}$. A két hullám ellenfázisban oltja ki egymást.',
      },
    ],
    summary: `- a) $x=\\pi/4$, $P/P_0=0{,}5$: **−3 dB**.
- b) $x=\\pi$: **kioltás**, $-\\infty$ dB.

**Csapda:** a zónahatáron nem érvényes a távoli zóna $h_R^2$-es szabálya ($\\sin x\\approx x$); a pontos szinuszos képlettel kell számolni.`,
  },

  // ------------------------------------------------------------------ 12.
  {
    id: 'tk04_12',
    exam: 'TK 4.12',
    topic: 'tk04',
    title: 'Rövid botantenna 600 kHz-en',
    statement: `A „rövid” (a hullámhossznál jóval rövidebb), függőleges botantenna nyeresége sík föld felett 4,76 dB, viszonyszámban 3.

- a) Mekkora a hatásos felülete 600 kHz-en? ($4\\pi\\approx12{,}5$)
- b) Mit jelent, hogy $G=3$?`,
    source: 'Tankönyv 4. fejezet, 12. feladat · 5-ösöm 15. oldal, 5o_15_2 (beugró)',
    start: `- a) Előbb a hullámhossz ($\\lambda=c/f$, figyelj: kHz!), aztán $A_h=G\\lambda^2/(4\\pi)$ a **lineáris** nyereséggel (3, nem 4,76).
- b) Idézd fel a nyereség definícióját: mihez viszonyítjuk a főirányú teljesítménysűrűséget?`,
    steps: [
      {
        id: 'lambda',
        prompt: 'a) Mekkora a hullámhossz 600 kHz-en?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(6\\cdot10^5)$'],
        expected: { kind: 'number', value: 500, unit: 'm', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: 'm' }, msg: 'A 600 kHz-et MHz-nek vetted. $600\\ \\mathrm{kHz}=6\\cdot10^5\\ \\mathrm{Hz}$.' }],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto6\\cdot10^5\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=500\\ \\mathrm{m}$.',
      },
      {
        id: 'Ah',
        prompt: 'a) Mekkora a hatásos felület? (m²-ben, csak a számot)',
        hints: ['$A_h=\\dfrac{G\\lambda^2}{4\\pi}$, $G=3$ (lineáris).', '$\\dfrac{3\\cdot500^2}{12{,}5}$'],
        expected: { kind: 'number', value: 60000, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 95200, unit: '' }, msg: 'A nyereséget dB-ben (4,76) helyettesítetted. A képletbe a viszonyszám kell: $G=3$.' },
          { when: { kind: 'number', value: 20000, unit: '' }, msg: 'Ez az izotróp antenna ($G=1$) hatásos felülete. Itt $G=3$.' },
        ],
        explain: `**Képlet:** $A_h=\\dfrac{G\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G\\mapsto3$, $\\lambda\\mapsto500\\ \\mathrm{m}$, $4\\pi\\mapsto12{,}5$

**Számolva:** $A_h=750\\,000/12{,}5=60\\,000\\ \\mathrm{m}^2$ (egy kb. 245 m oldalú négyzet)

A hatásos felület nem a fizikai méret: egy rövid bot is nagy felületről „gyűjt”, mert a hullámhossz nagy.`,
      },
      {
        id: 'G',
        prompt: 'b) Mit jelent, hogy $G=3$?',
        hints: ['A nyereség viszonyszám: a főirányú teljesítménysűrűséget egy referenciaantennáéhoz hasonlítjuk, azonos betáplált teljesítménynél.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A főirányban 3-szor akkora a teljesítménysűrűség, mint az izotrópé', correct: true },
            { text: 'Az antenna 3-szor annyi teljesítményt sugároz ki, mint amennyit kap', why: 'Az antenna nem termel energiát. A nyereség csak az iránykarakterisztikából jön: a főirányba koncentrálja a teljesítményt.' },
            { text: 'Az antenna hatásos felülete 3-szorosa a fizikai felületének', why: 'Ez nem a nyereség definíciója; a fizikai és a hatásos felület aránya itt ráadásul ennél sokkal nagyobb.' },
            { text: 'Az antenna térerőssége 3-szor akkora a főirányban', why: 'A 3 teljesítménysűrűség-arány. A térerősség aránya ennek gyöke, $\\sqrt3\\approx1{,}73$.' },
          ],
        },
        explain: '$G=S_{\\max}/S_0$: a főirányú teljesítménysűrűség és egy ugyanakkora teljesítményű izotróp antenna teljesítménysűrűségének aránya. Vételnél: háromszor annyi teljesítményt vesz, mint az izotróp antenna.',
      },
    ],
    summary: `- $\\lambda=500$ m, $A_h=60\\,000$ m².
- $G=3$: a főirányban háromszoros teljesítménysűrűség az izotróphoz képest.

**Csapda:** kHz → Hz; a képletbe a lineáris nyereség (3) kell, nem a dB-érték.`,
  },

  // ------------------------------------------------------------------ 13.
  {
    id: 'tk04_13',
    exam: 'TK 4.13',
    topic: 'tk04',
    title: 'GPS: csillapítás, tartalék, antennaátmérő',
    statement: `GPS: a műhold 20 000 km távolságból, 1500 MHz-en, 25 W-tal sugároz, az adóantenna nyeresége 13 dB, a vevőantennáé 3 dB (a vevő több műhold jelét értékeli egyidejűleg).

- a) Mekkora járulékos csillapítást képes elviselni a rendszer, ha a vevő érzékenysége $-160$ dBW?
- b) Mekkora lehet a műhold parabolaantennájának átmérője?
- c) Miért nem használnak a műholdon nagyobb nyereségű antennát?
- d) Miért nem használnak a földi vevők nagyobb nyereségű antennát?`,
    source: 'Tankönyv 4. fejezet, 13. feladat · 5-ösöm 15–16. oldal, 5o_15_3, 5o_16_1 (gépelt megoldás)',
    start: `- a) Szabadtéri terjedés: előbb $\\lambda$, aztán $a_\\mathrm{sz}=20\\lg(4\\pi r/\\lambda)-G_T-G_R$. Az adóteljesítményt váltsd dBW-be, és $P_R=P_T-a_\\mathrm{sz}$. A tartalék a vett teljesítmény és az érzékenység különbsége dB-ben.
- b) A 13 dB-t lineárisra váltod, $A_h=G\\lambda^2/(4\\pi)$, kör alakú nyílásnál $A_h=\\pi(d/2)^2$.
- c), d) Gondold végig: nagyobb nyereség = keskenyebb nyaláb. Ki kit lát, és honnan?`,
    steps: [
      {
        id: 'a0',
        prompt: 'a) Mekkora a szabadtéri alapcsillapítás ($20\\lg(4\\pi r/\\lambda)$)?',
        hints: ['$\\lambda=3\\cdot10^8/1{,}5\\cdot10^9=0{,}2\\ \\mathrm{m}$, $r=2\\cdot10^7\\ \\mathrm{m}$', '$20\\lg\\dfrac{4\\pi\\cdot2\\cdot10^7}{0{,}2}=20\\lg(1{,}26\\cdot10^9)$'],
        expected: { kind: 'number', value: 182, unit: 'dB', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 122, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $r=2\\cdot10^7\\ \\mathrm{m}$.' },
          { when: { kind: 'number', value: 91, unit: 'dB' }, msg: 'Távolság/hullámhossz aránynál $20\\lg$ kell, nem $10\\lg$.' },
        ],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto2\\cdot10^7\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}2\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg(1{,}26\\cdot10^9)\\approx182\\ \\mathrm{dB}$`,
      },
      {
        id: 'asz',
        prompt: 'a) Mekkora a szakaszcsillapítás a nyereségekkel?',
        hints: ['$a_\\mathrm{sz}=a_0-G_T-G_R=182-13-3$'],
        expected: { kind: 'number', value: 166, unit: 'dB', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 198, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség csökkenti a csillapítást: $182-13-3$.' }],
        explain: '**Képlet:** $a_\\mathrm{sz}=a_0-G_T-G_R$. **Behelyettesítés:** $182-13-3$. **Számolva:** $a_\\mathrm{sz}=166\\ \\mathrm{dB}$.',
      },
      {
        id: 'PT',
        prompt: 'a) Mennyi a 25 W-os adóteljesítmény dBW-ben? (csak a számot)',
        hints: ['$P_\\mathrm{dBW}=10\\lg(P/1\\ \\mathrm{W})=10\\lg25$'],
        expected: { kind: 'number', value: 14, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 28, unit: 'dB' }, msg: 'Teljesítménynél $10\\lg$ kell, nem $20\\lg$.' },
          { when: { kind: 'number', value: 44, unit: 'dB' }, msg: 'Ez dBm-ben van (mW-hoz viszonyítva). dBW-ben: $10\\lg25\\approx14$.' },
        ],
        explain: '**Számolva:** $10\\lg25\\approx14\\ \\mathrm{dBW}$.',
      },
      {
        id: 'PR',
        prompt: 'a) Mekkora a vett teljesítmény dBW-ben? (csak a számot)',
        hints: ['$P_R=P_T-a_\\mathrm{sz}=14-166$'],
        expected: { kind: 'number', value: -152, unit: 'dB', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: -168, unit: 'dB' }, msg: 'Az antennanyereségeket kétszer vontad le. Az $a_\\mathrm{sz}=166$ dB már tartalmazza őket.' }],
        explain: '**Képlet:** $P_R=P_T-a_\\mathrm{sz}$. **Behelyettesítés:** $14\\ \\mathrm{dBW}-166\\ \\mathrm{dB}$. **Számolva:** $P_R=-152\\ \\mathrm{dBW}$.',
      },
      {
        id: 'tartalek',
        prompt: 'a) Mekkora járulékos csillapítást tud még elviselni a rendszer?',
        hints: ['A vett teljesítmény és az érzékenység különbsége: $-152-(-160)$.'],
        expected: { kind: 'number', value: 8, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 312, unit: 'dB' }, msg: 'Előjelhiba: $-152-(-160)=-152+160$.' }],
        explain: '**Számolva:** $-152-(-160)=8\\ \\mathrm{dB}$. Ennyi járulékos csillapítás (eső, lomb, épület) fér még bele.',
      },
      {
        id: 'Ah',
        prompt: 'b) Mekkora a műhold antennájának hatásos felülete? (m²-ben, csak a számot)',
        hints: ['$G_T=10^{1{,}3}\\approx19{,}95$ (lineáris)', '$A_h=\\dfrac{19{,}95\\cdot0{,}2^2}{4\\pi}$'],
        expected: { kind: 'number', value: 0.0635, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.04138, unit: '' }, msg: 'A nyereséget dB-ben (13) helyettesítetted. A képletbe a lineáris érték kell: $10^{1{,}3}\\approx20$.' }],
        explain: `**Képlet:** $A_h=\\dfrac{G_T\\lambda^2}{4\\pi}$

**Behelyettesítés:** $G_T\\mapsto19{,}95$, $\\lambda\\mapsto0{,}2\\ \\mathrm{m}$

**Számolva:** $A_h\\approx0{,}0635\\ \\mathrm{m}^2$`,
      },
      {
        id: 'd',
        prompt: 'b) Mekkora a parabola átmérője?',
        hints: ['$A_h=\\pi(d/2)^2\\Rightarrow d=2\\sqrt{A_h/\\pi}$', '$d=2\\sqrt{0{,}0635/\\pi}$'],
        expected: { kind: 'number', value: 0.284, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.142, unit: 'm' }, msg: 'Ez a **sugár**. Az átmérő ennek kétszerese.' },
          { when: { kind: 'number', value: 0.252, unit: 'm' }, msg: 'A $\\sqrt{A_h}$ egy négyzet oldala. Kör alakú nyílásnál $d=2\\sqrt{A_h/\\pi}$.' },
        ],
        explain: `**Képlet:** $d=2\\sqrt{\\dfrac{A_h}{\\pi}}$

**Behelyettesítés:** $A_h\\mapsto0{,}0635\\ \\mathrm{m}^2$

**Számolva:** $d=2\\sqrt{0{,}0202}\\approx0{,}284\\ \\mathrm{m}\\approx28\\ \\mathrm{cm}$`,
      },
      {
        id: 'c',
        prompt: 'c) Miért nem használnak a műholdon nagyobb nyereségű antennát?',
        hints: ['Nagyobb nyereség = keskenyebb nyaláb. Mekkora területet kell a műholdnak besugároznia?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Keskenyebb nyalábbal nem fedné le a Föld látható felét', correct: true },
            { text: 'A nagyobb antenna nagyobb adóteljesítményt igényelne', why: 'A nyereség nem igényel több teljesítményt, csak irányba koncentrálja. A baj a keskenyebb nyaláb, ami kisebb területet fed le.' },
            { text: 'A nagy nyereség túl erős jelet adna, telítené a vevőt', why: 'A vett jel $-152$ dBW körüli, a tartalék csak 8 dB; telítés szóba sem jön.' },
            { text: 'Nagyobb nyereség 1500 MHz-en fizikailag nem érhető el', why: 'Elérhető (nagyobb parabola), de akkor a nyaláb keskenyebb lenne, és nem fedné le a Föld látható felét.' },
          ],
        },
        explain: 'A nagyobb nyereségű antenna keskenyebb nyalábot ad. A műholdnak a Föld egész látható felét kell besugároznia; nagyobb nyereséggel kisebb területet fedne le, több műhold kellene.',
      },
      {
        id: 'dd',
        prompt: 'd) Miért nem használnak a földi vevők nagyobb nyereségű antennát?',
        hints: ['Hány műholdat kell egyszerre vennie a GPS-vevőnek, és milyen irányokból?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Több műholdat kell venni különböző irányokból egyszerre', correct: true },
            { text: 'A 8 dB-es tartalék miatt nincs szükség nagyobb nyereségre', why: 'A tartalék jól jönne (épületben, lombok alatt kevés), de a fő ok az, hogy a vevőnek minden irányból kell vennie.' },
            { text: 'A nagyobb nyereségű antenna 1500 MHz-en nem működik', why: 'Működne, de keskeny nyalábja miatt egyszerre csak egy irányba „látna”.' },
            { text: 'A nagyobb nyereség növelné a vevő zajtényezőjét', why: 'A zajtényező a vevő jellemzője, nem az antennanyereségé. A gond az irányítottság.' },
          ],
        },
        explain: 'A vevő nem tudja, merre van a műhold, és egyszerre több (legalább négy) műholdat kell vennie különböző irányokból. Ehhez közel körsugárzó antenna kell.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $a_0$ | ≈ 182 dB |
| $a_\\mathrm{sz}$ | 166 dB |
| $P_R$ | −152 dBW |
| tartalék | 8 dB |
| $A_h$, $d$ | 0,0635 m², ≈ 28 cm |

c) Nagyobb nyereség = keskenyebb nyaláb, nem fedné le a Földet. d) A vevőnek több irányból, több műholdat kell vennie egyszerre.

**Csapda:** dBW-nél $10\\lg$; a képletbe a lineáris nyereség kell; $d=2\\sqrt{A_h/\\pi}$.`,
  },
]
