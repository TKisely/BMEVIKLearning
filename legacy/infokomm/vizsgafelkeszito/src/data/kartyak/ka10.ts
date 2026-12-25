import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 10. téma (Hang és kép, számolás), K066–K072

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K066
  {
    id: 'ka_066',
    exam: 'K 066',
    topic: 'ka10',
    title: 'Hangnyomásszint távolabb, szabad térben',
    statement: `Egy előadó hangjának hangnyomásszintje tőle $r_1=2\\,\\mathrm m$-re $L_1=30\\,\\mathrm{dB}$. Szabad térrel számolunk.

**Kérdés:** Mekkora az $L_2$ hangnyomásszint $r_2=20\\,\\mathrm m$-re?`,
    source: 'vizsga 2016.01.12., 6. a)',
    start: `Pontforrás, szabad tér: a teljesítmény egyre nagyobb gömbfelületen oszlik el, ezért az intenzitás $1/r^2$-tel, a hangnyomás $1/r$-rel csökken.

- Írd fel, hány dB-lel csökken a szint, ha a távolság $r_2/r_1$-szeresére nő (vigyázz: 10 vagy 20 a szorzó?).
- Vond le a kiinduló szintből.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel $L_2$-t! (írd: `L_1`, `r_1`, `r_2`, a tízes alapú logaritmus `lg(...)` vagy `log10(...)`)',
        hints: ['Az intenzitás $1/r^2$-tel csökken: $10\\lg\\dfrac{I_1}{I_2}=10\\lg\\left(\\dfrac{r_2}{r_1}\\right)^2$.'],
        expected: { kind: 'formula', expr: 'L_1 - 20*log10(r_2/r_1)', vars: { L_1: [20, 100], r_1: [1, 10], r_2: [11, 100] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'L_1 - 10*log10(r_2/r_1)', vars: { L_1: [20, 100], r_1: [1, 10], r_2: [11, 100] } }, msg: 'Az intenzitás $1/r^2$-tel csökken, ezért $10\\lg(r_2/r_1)^2=20\\lg(r_2/r_1)$ a csökkenés.' },
          { when: { kind: 'formula', expr: 'L_1 + 20*log10(r_2/r_1)', vars: { L_1: [20, 100], r_1: [1, 10], r_2: [11, 100] } }, msg: 'Távolabb halkabb a hang: a szint csökken, ki kell vonni.' },
        ],
        explain: '$L_2=L_1-20\\lg\\dfrac{r_2}{r_1}$: pontforrásnál az intenzitás $1/r^2$-tel, a hangnyomás $1/r$-rel csökken.',
      },
      {
        id: 'l2',
        prompt: 'Mekkora az $L_2$ hangnyomásszint 20 m-re?',
        hints: ['$20\\lg\\dfrac{20}{2}=20\\lg10$', '$L_2=30-20$'],
        expected: { kind: 'number', value: 10, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'dB' }, msg: '$10\\lg$-mal számoltál. Az intenzitás $1/r^2$-tel csökken, ezért $20\\lg10=20$ dB a csökkenés.' },
          { when: { kind: 'number', value: 3, unit: 'dB' }, msg: 'A dB-értéket nem lehet a távolsággal osztani. A tízszeres távolság $20\\lg10=20$ dB csökkenés.' },
        ],
        explain: `**Képlet:** $L_2=L_1-20\\lg\\dfrac{r_2}{r_1}$

**Behelyettesítés:** $L_1\\mapsto30\\ \\mathrm{dB}$, $r_2/r_1\\mapsto20\\ \\mathrm m/2\\ \\mathrm m=10$

**Számolva:** $L_2=30-20=10\\ \\mathrm{dB}$

Hogy hallják-e, azt a háttérzaj, a terem és a hallásküszöb dönti el.`,
      },
      {
        id: 'dupla',
        prompt: 'Ökölszabály: hány dB-lel csökken a szint, ha a távolság kétszeresére nő?',
        hints: ['$20\\lg2$'],
        expected: { kind: 'number', value: 6.02, unit: 'dB', tol: 0.01, alt: [-6.02] },
        mistakes: [{ when: { kind: 'number', value: 3.01, unit: 'dB' }, msg: 'A $10\\lg2=3$ dB teljesítmény kétszerezése. A távolság kétszerezése az intenzitást negyedeli: $20\\lg2\\approx6$ dB.' }],
        explain: '**Számolva:** $20\\lg2\\approx6\\ \\mathrm{dB}$. Dupla távolság $-6$ dB, tízszeres $-20$ dB.',
      },
    ],
    summary: `- $L_2=L_1-20\\lg(r_2/r_1)=30-20=$ **10 dB**
- Ökölszabály: $2\\times$ távolság $-6$ dB, $10\\times$ távolság $-20$ dB

**Csapda:** távolságnál $20\\lg$ (intenzitás $\\propto1/r^2$), nem $10\\lg$.`,
  },
  // ------------------------------------------------------------------ K067
  {
    id: 'ka_067',
    exam: 'K 067',
    topic: 'ka10',
    title: 'Hangsugárzó teljesítménye a fájdalomküszöbhöz',
    statement: `Egy hangsugárzó $P_1=1\\,\\mathrm W$ teljesítménnyel $1\\,\\mathrm m$-re $L_1=93\\,\\mathrm{dB}$ hangnyomásszintet ad.

**Kérdés:** Mekkora $P_2$ teljesítmény kell ahhoz, hogy $1\\,\\mathrm m$-re a hangnyomásszint elérje a fájdalomküszöböt?`,
    source: 'Moodle 2020.05.26., Q5 a) = vizsga 2022.05.24., 3.',
    start: `A fájdalomküszöb szintjét fejből kell tudni (írd le a feltevést!). A távolság nem változik, így a szintkülönbség csak a teljesítményarányból jön.

- Határozd meg a szükséges szintnövekedést dB-ben.
- Teljesítményarányról van szó: $10\\lg$, ebből rendezd ki $P_2$-t.`,
    steps: [
      {
        id: 'kuszob',
        prompt: 'Hány dB a fájdalomküszöb?',
        hints: ['A hallásküszöb 0 dB, a fájdalomküszöb kb. 120 dB (egyes források 120–130 dB-t adnak).'],
        expected: { kind: 'number', value: 120, unit: 'dB', tol: 0.005, alt: [123, 125, 130] },
        mistakes: [{ when: { kind: 'number', value: 0, unit: 'dB' }, msg: 'A 0 dB a **hallásküszöb**. A fájdalomküszöb kb. 120 dB.' }],
        explain: 'Fájdalomküszöb: $L_2\\approx120\\ \\mathrm{dB}$ (fejből). A javító a $123$ dB-es feltevést is elfogadta, mert a hallgató leírta.',
      },
      {
        id: 'kepl',
        prompt: 'Írd fel $P_2$-t! (írd: `P_1`, `L_1`, `L_2`)',
        hints: ['$L_2-L_1=10\\lg\\dfrac{P_2}{P_1}$; rendezd $P_2$-re.'],
        expected: { kind: 'formula', expr: 'P_1*10^((L_2-L_1)/10)', vars: { P_1: [0.1, 10], L_1: [60, 100], L_2: [100, 130] } },
        mistakes: [{ when: { kind: 'formula', expr: 'P_1*10^((L_2-L_1)/20)', vars: { P_1: [0.1, 10], L_1: [60, 100], L_2: [100, 130] } }, msg: 'A teljesítményarányhoz $10\\lg$ tartozik, ezért a kitevőben $/10$ áll. A $/20$ a hangnyomásarányé.' }],
        explain: '$L_2-L_1=10\\lg\\dfrac{P_2}{P_1}\\ \\Rightarrow\\ P_2=P_1\\cdot10^{(L_2-L_1)/10}$.',
      },
      {
        id: 'p2',
        prompt: 'Mekkora $P_2$ (a 120 dB-es fájdalomküszöbbel)?',
        hints: ['$L_2-L_1=120-93=27\\ \\mathrm{dB}$', '$P_2=1\\ \\mathrm W\\cdot10^{2{,}7}$'],
        expected: { kind: 'number', value: 501.2, unit: 'W', tol: 0.01, alt: [1000] },
        mistakes: [
          { when: { kind: 'number', value: 22.39, unit: 'W' }, msg: '$20$-szal osztottál a kitevőben. Teljesítménynél $10^{27/10}$.' },
          { when: { kind: 'number', value: 27, unit: 'W' }, msg: 'A dB-különbség nem a teljesítmény. $27$ dB $10^{2{,}7}\\approx501$-szeres teljesítményarány.' },
        ],
        explain: `**Képlet:** $P_2=P_1\\cdot10^{(L_2-L_1)/10}$

**Behelyettesítés:** $P_1\\mapsto1\\ \\mathrm W$, $L_2\\mapsto120\\ \\mathrm{dB}$, $L_1\\mapsto93\\ \\mathrm{dB}$

**Számolva:** $P_2=10^{2{,}7}\\approx501\\ \\mathrm W$

$123$ dB-lel $P_2=10^{3}=1000\\ \\mathrm W$ jönne; ezt is elfogadjuk, ha a feltevés le van írva.`,
      },
    ],
    summary: `- Fájdalomküszöb: 120 dB (H)
- $P_2=P_1\\cdot10^{(120-93)/10}\\approx$ **501 W** (123 dB-lel 1000 W)

**Csapda:** teljesítménynél $10\\lg$ (kitevőben $/10$); írd le, melyik fájdalomküszöbbel számolsz.`,
  },
  // ------------------------------------------------------------------ K068
  {
    id: 'ka_068',
    exam: 'K 068',
    topic: 'ka10',
    title: 'Színkülönbségi jelekből RGB (1)',
    statement: `A színes TV színkülönbségi jelei $C_b=B-Y$ és $C_r=R-Y$. Egy képpont értékei: $Y=0{,}220$, $C_b=-0{,}120$, $C_r=0{,}280$.

**Kérdés:** Mekkora a képpont $R$, $G$ és $B$ összetevője, és melyik szín dominál?`,
    source: 'vizsga 2011.12.12., B csoport 7. a)',
    start: `A színkülönbségi jelek definíciójából $R$ és $B$ azonnal adódik (csak hozzá kell adni $Y$-t). A $G$-t a világosságjel képletéből kell kifejezni:
$$Y=0{,}3R+0{,}59G+0{,}11B$$

- Előbb $R$, aztán $B$.
- Ezeket helyettesítsd be az $Y$ képletébe, és rendezd $G$-re.
- Végül nézd meg, melyik összetevő a legnagyobb.`,
    steps: [
      {
        id: 'r',
        prompt: 'Mekkora az $R$ összetevő?',
        hints: ['$C_r=R-Y\\ \\Rightarrow\\ R=Y+C_r$', '$R=0{,}220+0{,}280$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: -0.06, unit: '' }, msg: 'Kivontad: $C_r=R-Y$-ból $R=Y+C_r$, hozzá kell adni.' }],
        explain: `**Képlet:** $R=Y+C_r$

**Behelyettesítés:** $Y\\mapsto0{,}220$, $C_r\\mapsto0{,}280$

**Számolva:** $R=0{,}5$`,
      },
      {
        id: 'b',
        prompt: 'Mekkora a $B$ összetevő?',
        hints: ['$B=Y+C_b$, és $C_b$ negatív.'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.34, unit: '' }, msg: 'Kivontad a negatív $C_b$-t. $B=Y+C_b=0{,}220+(-0{,}120)$.' }],
        explain: `**Képlet:** $B=Y+C_b$

**Behelyettesítés:** $Y\\mapsto0{,}220$, $C_b\\mapsto-0{,}120$

**Számolva:** $B=0{,}1$`,
      },
      {
        id: 'g',
        prompt: 'Mekkora a $G$ összetevő?',
        hints: ['$G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$', '$G=\\dfrac{0{,}220-0{,}150-0{,}011}{0{,}59}$'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.059, unit: '' }, msg: 'Elmaradt az osztás $0{,}59$-cel: $0{,}059$ csak a $0{,}59\\,G$ értéke.' }],
        explain: `**Képlet:** $G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$

**Behelyettesítés:** $Y\\mapsto0{,}220$, $R\\mapsto0{,}5$, $B\\mapsto0{,}1$

**Számolva:** $G=\\dfrac{0{,}059}{0{,}59}=0{,}1$`,
      },
      {
        id: 'szin',
        prompt: 'Melyik szín dominál?',
        hints: ['$R=0{,}5$, $G=0{,}1$, $B=0{,}1$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A vörös', correct: true },
            { text: 'A zöld', why: 'A zöld csak $0{,}1$. Az $Y$-ban a zöld súlya a legnagyobb ($0{,}59$), de ez nem jelenti, hogy itt a zöld dominál.' },
            { text: 'A kék', why: 'A kék $0{,}1$, és $C_b$ negatív: a kék gyengébb a világosságnál.' },
            { text: 'Egyik sem (szürke)', why: 'Szürkénél $R=G=B$ és $C_b=C_r=0$ lenne. Itt $C_r$ nagy pozitív.' },
          ],
        },
        explain: '$R=0{,}5$, $G=B=0{,}1$: a **vörös** dominál. Ellenőrzés: $C_r$ nagy pozitív, a vörös sokkal erősebb a világosságnál.',
      },
    ],
    summary: `| $R$ | $G$ | $B$ | szín |
|---|---|---|---|
| 0,5 | 0,1 | 0,1 | vörös |

**Csapda:** $R=Y+C_r$, $B=Y+C_b$ (előjelhelyesen), $G$-hez osztani kell $0{,}59$-cel.`,
  },
  // ------------------------------------------------------------------ K069
  {
    id: 'ka_069',
    exam: 'K 069',
    topic: 'ka10',
    title: 'Színkülönbségi jelekből RGB (2)',
    statement: `A színes TV színkülönbségi jelei $C_b=B-Y$ és $C_r=R-Y$. Egy képpont értékei: $Y=0{,}182$, $C_b=0{,}118$, $C_r=0{,}118$.

**Kérdés:** Mekkora a képpont $R$, $G$ és $B$ összetevője, és milyen színű?`,
    source: 'vizsga 2011.12.12., B csoport 7. b)',
    start: `Ugyanaz a módszer, mint az előző kártyán: $R=Y+C_r$, $B=Y+C_b$, a $G$ pedig az $Y=0{,}3R+0{,}59G+0{,}11B$ átrendezéséből.

- Most $C_b=C_r$, tehát $R$ és $B$ egyforma lesz.
- A színt az dönti el, melyik összetevők erősek: idézd fel az additív színkeverést.`,
    steps: [
      {
        id: 'rb',
        prompt: 'Mekkora az $R$ (és a vele egyenlő $B$) összetevő?',
        hints: ['$R=Y+C_r=0{,}182+0{,}118$'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.064, unit: '' }, msg: 'Kivontad: $C_r=R-Y$-ból $R=Y+C_r$.' }],
        explain: `**Képlet:** $R=Y+C_r$, $B=Y+C_b$

**Behelyettesítés:** $Y\\mapsto0{,}182$, $C_r=C_b\\mapsto0{,}118$

**Számolva:** $R=B=0{,}3$`,
      },
      {
        id: 'g',
        prompt: 'Mekkora a $G$ összetevő?',
        hints: ['$G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$', '$G=\\dfrac{0{,}182-0{,}09-0{,}033}{0{,}59}$'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.059, unit: '' }, msg: 'Elmaradt az osztás $0{,}59$-cel: $0{,}059$ csak a $0{,}59\\,G$ értéke.' },
          { when: { kind: 'number', value: 0.182, unit: '' }, msg: 'Az $Y$ a súlyozott összeg, nem a $G$. Vond ki belőle $R$ és $B$ járulékát, és oszd $0{,}59$-cel.' },
        ],
        explain: `**Képlet:** $G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$

**Behelyettesítés:** $Y\\mapsto0{,}182$, $R\\mapsto0{,}3$, $B\\mapsto0{,}3$

**Számolva:** $G=\\dfrac{0{,}059}{0{,}59}=0{,}1$`,
      },
      {
        id: 'szin',
        prompt: 'Milyen színű a képpont?',
        hints: ['A vörös és a kék egyforma, a zöld kevés. Additív keverés: vörös + kék = ?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Bíbor (magenta)', correct: true },
            { text: 'Sárga', why: 'A sárga vörös + zöld keveréke. Itt a zöld a leggyengébb.' },
            { text: 'Cián (türkiz)', why: 'A cián zöld + kék keveréke. Itt a zöld kevés, a vörös erős.' },
            { text: 'Szürke', why: 'Szürkénél $R=G=B$. Itt $G$ sokkal kisebb, mint $R$ és $B$.' },
          ],
        },
        explain: '$R=B=0{,}3$, $G=0{,}1$: a vörös és a kék egyforma, a zöld kevés. Vörös és kék keveréke a **bíbor (magenta)**.',
      },
    ],
    summary: `| $R$ | $G$ | $B$ | szín |
|---|---|---|---|
| 0,3 | 0,1 | 0,3 | bíbor (magenta) |

**Csapda:** additív keverés: vörös + kék = bíbor, vörös + zöld = sárga, zöld + kék = cián.`,
  },
  // ------------------------------------------------------------------ K070
  {
    id: 'ka_070',
    exam: 'K 070',
    topic: 'ka10',
    title: 'Hangosság phonban: 10 kHz és 1 kHz',
    statement: `Egy hangszóró $10\\,\\mathrm{kHz}$-es szinuszt ad. A hangerőt addig növeljük, amíg a hang éppen hallható lesz, ekkor a mért hangnyomásszint $10\\,\\mathrm{dB}$. Ezután $1\\,\\mathrm{kHz}$-re váltunk, és a mért szint $30\\,\\mathrm{dB}$.

**Kérdés:** Hány phon a két hang hangossága?`,
    source: 'vizsga 2014.01.14., 4. = 5-ösöm',
    start: `A phon nem mért, hanem **szubjektív** mérték: az 1 kHz-es hanghoz viszonyít. Először idézd fel a definíciót.

- Az „éppen hallható” hang a hallásküszöbön van: ennek hangossága frekvenciától függetlenül ugyanannyi phon.
- 1 kHz-en a phon és a dB számértéke egyezik.`,
    steps: [
      {
        id: 'def',
        prompt: 'Mit jelent, hogy egy hang $x$ phon?',
        hints: ['A phon az egyenlő hangosságú görbékhez kötődik, egy referenciafrekvencián.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ugyanolyan hangos, mint az $x$ dB-es 1 kHz-es hang', correct: true },
            { text: 'A hangnyomásszintje $x$ dB, bármilyen frekvencián', why: 'Ez csak 1 kHz-en igaz. Más frekvencián a fül másként érzékel, ezért a dB és a phon eltér.' },
            { text: 'A hallásküszöb fölött $x$ dB-lel van', why: 'A hallásküszöb maga 0 phon, de a phon nem a küszöbtől mért dB: az 1 kHz-es összehasonlító hang szintje.' },
            { text: 'Ugyanolyan hangos, mint az $x$ dB-es 10 kHz-es hang', why: 'A phon referenciafrekvenciája 1 kHz, nem 10 kHz.' },
          ],
        },
        explain: 'Definíció: annyi phon, ahány dB-es az egyformán hangosnak hallott $1\\ \\mathrm{kHz}$-es hang.',
      },
      {
        id: 'p10k',
        prompt: 'Hány phon a $10\\ \\mathrm{kHz}$-es, éppen hallható hang?',
        hints: ['„Éppen hallható” = a hallásküszöbön van.', 'A hallásküszöb 1 kHz-en 0 dB.'],
        expected: { kind: 'number', value: 0, unit: 'phon', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 10, unit: 'phon' }, msg: '10 kHz-en a 10 dB nem 10 phon. Az éppen hallható hang a hallásküszöbön van, az pedig minden frekvencián 0 phon.' }],
        explain: 'A hallásküszöb mindig $0$ phon, bármilyen frekvencián, akárhány dB is az (itt 10 kHz-en 10 dB). Tehát a hang **0 phon**.',
      },
      {
        id: 'p1k',
        prompt: 'Hány phon az $1\\ \\mathrm{kHz}$-es, $30\\ \\mathrm{dB}$-es hang?',
        hints: ['1 kHz-en a phon számértéke a dB.'],
        expected: { kind: 'number', value: 30, unit: 'phon', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'phon' }, msg: 'Nem kell levonni a 10 kHz-es küszöbszintet. 1 kHz-en a phon egyszerűen a dB-érték.' }],
        explain: '1 kHz a referenciafrekvencia, ott a phon számértéke a dB: a hang **30 phon**.',
      },
    ],
    summary: `| hang | szint | hangosság |
|---|---|---|
| 10 kHz, éppen hallható | 10 dB | **0 phon** |
| 1 kHz | 30 dB | **30 phon** |

**Csapda:** 10 kHz-en a 10 dB nem 10 phon; a hallásküszöb minden frekvencián 0 phon.`,
  },
  // ------------------------------------------------------------------ K071
  {
    id: 'ka_071',
    exam: 'K 071',
    topic: 'ka10',
    title: 'Ezerszeres hangnyomás: dB és phon',
    statement: `Egy $1\\,\\mathrm{kHz}$-es hang hangnyomása a hallásküszöbhöz tartozó hangnyomás ezerszerese: $p=1000\\,p_0$, ahol $p_0=20\\,\\mu\\mathrm{Pa}$.

**Kérdés:** Mekkora a hang $L$ hangnyomásszintje, és hány phon a hangossága?`,
    source: 'Tankönyv 8.3. feladat',
    start: `A hangnyomásszint logaritmikus mérték a $p_0$ referenciához képest. A kulcskérdés: hangnyomás (amplitúdójellegű) vagy intenzitás (teljesítményjellegű) arányáról van szó, ettől függ, hogy 10 vagy 20 a szorzó.

- Írd fel a képletet, helyettesíts be.
- A phonhoz nézd meg, milyen frekvenciájú a hang.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a hangnyomásszintet! (írd: `p`, `p_0`, a tízes alapú logaritmus `lg(...)` vagy `log10(...)`)',
        hints: ['A hangnyomás amplitúdójellegű mennyiség; az intenzitás a négyzetével arányos.'],
        expected: { kind: 'formula', expr: '20*log10(p/p_0)', vars: { p: [1e-4, 10], p_0: [1e-5, 3e-5] } },
        mistakes: [{ when: { kind: 'formula', expr: '10*log10(p/p_0)', vars: { p: [1e-4, 10], p_0: [1e-5, 3e-5] } }, msg: 'A $10\\lg$ az intenzitásarányé. Hangnyomásnál $20\\lg$, mert $I\\propto p^2$.' }],
        explain: '$L=20\\lg\\dfrac p{p_0}$ (hangnyomásnál $20$, intenzitásnál $10$ a szorzó).',
      },
      {
        id: 'l',
        prompt: 'Mekkora az $L$ hangnyomásszint?',
        hints: ['$L=20\\lg1000=20\\cdot3$'],
        expected: { kind: 'number', value: 60, unit: 'dB', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 30, unit: 'dB' }, msg: 'Ez akkor jönne ki, ha az **intenzitás** lenne ezerszeres ($10\\lg1000$). A hangnyomás ezerszeres, ezért $20\\lg1000$.' }],
        explain: `**Képlet:** $L=20\\lg\\dfrac p{p_0}$

**Behelyettesítés:** $p/p_0\\mapsto1000$

**Számolva:** $L=20\\cdot3=60\\ \\mathrm{dB}$`,
      },
      {
        id: 'phon',
        prompt: 'Hány phon a hang hangossága?',
        hints: ['A hang 1 kHz-es.'],
        expected: { kind: 'number', value: 60, unit: 'phon', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 30, unit: 'phon' }, msg: 'A szint 60 dB (hangnyomásnál $20\\lg$), és 1 kHz-en a phon számértéke a dB-érték.' }],
        explain: 'Mivel a hang $1\\ \\mathrm{kHz}$-es, a hangossága ugyanannyi phon, ahány dB: **60 phon**.',
      },
    ],
    summary: `- $L=20\\lg1000=$ **60 dB**, 1 kHz-en **60 phon**

**Csapda:** ezerszeres intenzitás csak $30$ dB lenne; az intenzitás a hangnyomás négyzetével arányos.`,
  },
  // ------------------------------------------------------------------ K072
  {
    id: 'ka_072',
    exam: 'K 072',
    topic: 'ka10',
    title: 'Három független zajforrás eredő szintje',
    statement: `Egy teremben három, egymástól független zajforrás szól. Külön-külön mérve a hangnyomásszintjük $L_1=82\\,\\mathrm{dB}$, $L_2=85\\,\\mathrm{dB}$ és $L_3=85\\,\\mathrm{dB}$.

**Kérdés:** Mekkora az $L$ eredő hangnyomásszint, ha mindhárom egyszerre szól?`,
    source: 'összefoglaló 01 §12 (akusztika)',
    start: `A dB logaritmikus, ezért a szinteket nem lehet közvetlenül összeadni. Vissza kell térni a lineáris mennyiséghez, ott összeadni, majd újra dB-be váltani.

- Döntsd el, mi adódik össze független forrásoknál.
- Ökölszabály: két egyforma forrás $+3$ dB; ehhez jön a halkabb harmadik járuléka.`,
    steps: [
      {
        id: 'mi',
        prompt: 'Független (inkoherens) forrásoknál mi adódik össze?',
        hints: ['A független jelek teljesítményei adódnak, a fázisuk véletlenszerű.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az intenzitások (teljesítmények)', correct: true },
            { text: 'A dB-ben mért szintek', why: 'A dB logaritmikus mérték: $82+85+85=252$ dB értelmetlen. A dB-eket soha nem adjuk össze közvetlenül.' },
            { text: 'A hangnyomások pillanatértékei', why: 'Ez koherens (azonos fázisú) forrásoknál lenne így, ott két egyforma forrás $+6$ dB-t adna. Független forrásoknál a teljesítmények adódnak.' },
            { text: 'Csak a leghangosabb számít', why: 'A halkabb források is adnak hozzá teljesítményt, csak kevesebbet. Két egyforma forrás $+3$ dB.' },
          ],
        },
        explain: 'Független forrásoknál az intenzitások adódnak össze: $L=10\\lg\\displaystyle\\sum_i10^{L_i/10}$.',
      },
      {
        id: 'ketto',
        prompt: 'Mekkora a két 85 dB-es forrás együttes szintje?',
        hints: ['$10\\lg\\left(2\\cdot10^{8{,}5}\\right)=85+10\\lg2$'],
        expected: { kind: 'number', value: 88.01, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 170, unit: 'dB' }, msg: 'A dB-eket nem lehet összeadni. Két egyforma forrás kétszeres intenzitás: $+10\\lg2\\approx+3$ dB.' },
          { when: { kind: 'number', value: 91.02, unit: 'dB' }, msg: 'A $+6$ dB koherens (azonos fázisú) forrásoknál lenne. Függetleneknél az intenzitás kétszereződik: $+3$ dB.' },
        ],
        explain: `**Képlet:** $L=10\\lg\\left(2\\cdot10^{85/10}\\right)=85+10\\lg2$

**Számolva:** $L\\approx85+3=88\\ \\mathrm{dB}$`,
      },
      {
        id: 'ered',
        prompt: 'Mekkora a három forrás eredő szintje?',
        hints: ['$L=10\\lg\\left(10^{8{,}2}+2\\cdot10^{8{,}5}\\right)$', 'Vagy: a 82 dB-es $6$ dB-lel halkabb a 88-nál, és $10\\lg(1+10^{-0{,}6})\\approx1$ dB-t ad hozzá.'],
        expected: { kind: 'number', value: 88.98, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 252, unit: 'dB' }, msg: 'A dB-eket soha nem adjuk össze közvetlenül. Váltsd vissza intenzitásra: $10^{L_i/10}$.' },
          { when: { kind: 'number', value: 84, unit: 'dB' }, msg: 'A dB-ek átlaga nem eredő szint. Az eredő mindig nagyobb a leghangosabb forrásnál.' },
          { when: { kind: 'number', value: 88, unit: 'dB' }, msg: 'Ez csak a két 85 dB-es forrás. A 82 dB-es is hozzáad kb. 1 dB-t.' },
          { when: { kind: 'number', value: 91, unit: 'dB' }, msg: 'Mindhárom forrásra $+3$ dB-t számoltál. A harmadik $6$ dB-lel halkabb, csak $\\approx1$ dB-t ad hozzá.' },
        ],
        explain: `**Képlet:** $L=10\\lg\\displaystyle\\sum_i10^{L_i/10}$

**Behelyettesítés:** $L=10\\lg\\left(10^{8{,}2}+2\\cdot10^{8{,}5}\\right)$

**Számolva:** $L=10\\lg\\left(7{,}91\\cdot10^8\\right)\\approx89{,}0\\ \\mathrm{dB}$

Ökölszabály: $85\\oplus85=88$ dB, a $82$ dB-es ennél $6$ dB-lel halkabb, és $10\\lg\\left(1+10^{-6/10}\\right)\\approx1{,}0$ dB-t ad hozzá.`,
      },
    ],
    summary: `- $85\\oplus85\\approx88$ dB, $+82$ dB → **≈ 89 dB**
- $L=10\\lg\\sum10^{L_i/10}$

**Csapda:** $82+85+85=252$ dB értelmetlen; a dB-eket soha nem adjuk össze közvetlenül.`,
  },
]
