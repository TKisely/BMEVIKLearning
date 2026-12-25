import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f03_forraskod.tex (számok és Sardinas–Patterson-teszt: Vizsgak_2021/szamitas/f03_forraskod.py)

const bevezeto = `Egy memóriamentes forrás kimenetén öt különböző szimbólum (A, B, C, D és E) jelenik meg az alábbi táblázat szerinti valószínűségekkel ($p_x$ oszlop). A szimbólumokat egyenként, bináris kódszavakkal kódoljuk; négy különböző kódot készítettünk a kódolásukra ($\\alpha,\\beta,\\gamma,\\delta$).`

const kerdesek = `- a) Mely kódok egyértelműen dekódolhatók, azaz melyeknél bármely kódszósorozatból kapott bitsorozat csak egyféleképpen bontható kódszavakra?
- b) Mely kódok prefixmentesek?
- c) Számítsa ki az a)-ban egyértelműen dekódolhatónak talált kódok átlagos kódszóhosszát (bit/szimbólum)! Melyik kódé van a legközelebb a d)-ben kiszámolt alsó korláthoz (a teoretikus minimumhoz)?
- d) Mekkora az alsó korlát a minimális átlagos kódszóhosszra ennél a forrásnál, ha a szimbólumokat egyenként, egyértelműen dekódolható bináris kóddal kódoljuk? (bit/szimbólum, két tizedesjegyre)

Segítség: $\\log_a b=\\dfrac{\\log_c b}{\\log_c a}$`

const kozosElteres = `- Hiányzó adat: a kódábécé és a kódolás módja. Az alsó korlát csak bináris kódnál $H$ bit/szimbólum ($D$ elemű ábécénél $H/\\operatorname{ld}D$), ezért kiírtuk: bináris kód, szimbólumonkénti kódolás.
- a) Az „egyértelműen dekódolható” jelentését kiírtuk.
- c) A „teoretikus minimum” lehet az entrópia (2,29 bit) vagy a legjobb elérhető, Huffman-átlag (2,33 bit). Kiírtuk, hogy a d)-beli alsó korlát (az entrópia) értendő, és az átlagos hosszakat is kérjük. A válasz ($\\alpha$) egyik értelmezésben sem változik.
- d) Egységet és pontosságot adtunk meg (bit/szimbólum, két tizedes).
- Egyik végeredmény sem változott.`

const start = `Négy külön kérdés, de egy sorrendben érdemes haladni:

- a) Először a **Kraft-összeg** ($K=\\sum 2^{-l_x}$) minden kódra. Ha $K>1$, a kód biztosan **nem** egyértelműen dekódolható (McMillan). Ha $K\\le1$, abból még semmi sem következik: a prefixmentes kód biztosan jó, a nem prefixmentest a **Sardinas–Patterson-teszttel** kell eldönteni.
- b) Prefixmentes: egyik kódszó sem eleje egy másiknak.
- d) Az alsó korlát az entrópia, $H=\\sum p_x\\operatorname{ld}(1/p_x)$; ezt a c) előtt számold ki.
- c) Az egyértelműen dekódolható kódok átlagos hosszát ($\\bar L=\\sum p_x l_x$) hasonlítsd $H$-hoz.`

const entropiaLepes = {
  id: 'H',
  prompt: 'd) Mekkora a forrás entrópiája (az alsó korlát)?',
  placeholder: 'bit',
  hints: [
    'Három szimbólum $1/6$, kettő $1/4$ valószínűségű.',
    '$H=\\sum_x p_x\\operatorname{ld}\\dfrac1{p_x}=3\\cdot\\tfrac16\\operatorname{ld}6+2\\cdot\\tfrac14\\operatorname{ld}4$',
    '$\\operatorname{ld}6=\\dfrac{\\lg6}{\\lg2}\\approx2{,}585$, $\\operatorname{ld}4=2$',
  ],
  expected: { kind: 'number' as const, value: 2.2925, unit: 'bit', tol: 0.003 },
  mistakes: [
    { when: { kind: 'number' as const, value: 2.585, unit: 'bit' }, msg: 'Ez $\\operatorname{ld}6$ (öt helyett hat egyforma szimbólum entrópiája). Súlyozni kell a valószínűségekkel: $3\\cdot\\tfrac16\\operatorname{ld}6+2\\cdot\\tfrac14\\operatorname{ld}4$.' },
    { when: { kind: 'number' as const, value: 2.3333, unit: 'bit' }, msg: 'Ez az $\\alpha$ kód átlagos hossza ($7/3$), nem az alsó korlát. Az entrópia ennél kicsit kevesebb.' },
    { when: { kind: 'number' as const, value: 0.69, unit: 'bit' }, msg: 'Tízes alapú logaritmussal számoltál. A bit kettes alapú logaritmust kér: $\\operatorname{ld}x=\\lg x/\\lg2$.' },
    { when: { kind: 'number' as const, value: 1.2925, unit: 'bit' }, msg: 'Csak a három $1/6$-os tagot adtad össze; a két $1/4$-es tag ($2\\cdot\\tfrac14\\cdot2=1$ bit) kimaradt.' },
  ],
  explain: `**Képlet:** $H=\\sum_x p_x\\operatorname{ld}\\dfrac1{p_x}$

**Behelyettesítés:** $p_x\\mapsto1/6$ (3×), $1/4$ (2×)

**Számolva:** $H=\\tfrac12\\operatorname{ld}6+1=\\tfrac12\\cdot2{,}585+1=2{,}29\\ \\mathrm{bit}$

d) válasz: $\\bar L\\ge2{,}29$ bit/szimbólum; egyértelműen dekódolható kód sem lehet ennél rövidebb.`,
}

const deltaLepes = (pelda: string) => ({
  id: 'delta',
  prompt: 'a) A $\\delta$ kód ($\\texttt{0, 01, 011, 0111, 01111}$) nem prefixmentes. Egyértelműen dekódolható-e?',
  hints: [
    'Nem prefixmentes ≠ nem egyértelmű. Futtasd a Sardinas–Patterson-tesztet: $S_1$ = a maradékok, ha egy kódszó egy másik eleje.',
    '$S_1=\\{\\texttt1,\\texttt{11},\\texttt{111},\\texttt{1111}\\}$. Lehet-e egy $\\texttt1$-gyel kezdődő maradék eleje egy $\\texttt0$-val kezdődő kódszónak?',
  ],
  expected: {
    kind: 'choice' as const,
    options: [
      { text: 'Igen: a Sardinas–Patterson-tesztben $S_2=\\emptyset$, kódszó nem jelenik meg', correct: true },
      { text: 'Nem, mert nem prefixmentes (a $\\texttt0$ eleje minden kódszónak)', why: 'A prefixmentesség elégséges, de nem szükséges feltétel. A $\\delta$ minden kódszava egy $\\texttt0$-val kezdődik, és más $\\texttt0$ nincs benne: a $\\texttt0$ „vessző”, a vevő minden $\\texttt0$-nál új kódszót kezd.' },
      { text: 'Igen, mert a Kraft-összege $31/32\\le1$', why: 'A végeredmény jó, az indoklás nem: $K\\le1$ csak szükséges feltétel, egy konkrét kód egyértelműségét nem bizonyítja (a $K=1$-es kódok közt is van nem egyértelmű).' },
      { text: 'Nem, mert az átlagos hossza (3 bit) nagyobb az entrópiánál', why: 'A $\\bar L\\ge H$ minden egyértelműen dekódolható kódra teljesül, a nagy átlag a hatékonyságról szól, nem a dekódolhatóságról.' },
    ],
  },
  explain: `**Sardinas–Patterson:** $S_1=\\{\\texttt1,\\texttt{11},\\texttt{111},\\texttt{1111}\\}$ ($\\texttt0\\to\\texttt{01},\\texttt{011},\\ldots$ maradékai), $S_2=\\emptyset$, mert minden kódszó $\\texttt0$-val, minden maradék $\\texttt1$-gyel kezdődik. Kódszó egyik halmazban sincs, tehát **egyértelműen dekódolható**, csak nem azonnali: ${pelda}`,
})

export const tasks: Task[] = [
  {
    id: 'v21_K27',
    exam: '2021/K27',
    topic: 'v21_forraskod',
    title: 'Négy kód öt szimbólumra (1. változat)',
    statement: `${bevezeto}

| $x$ | $p_x$ | $\\alpha$ | $\\beta$ | $\\gamma$ | $\\delta$ |
|---|---|---|---|---|---|
| A | 1/6 | 00 | 1111 | 00 | 0 |
| B | 1/4 | 10 | 1110 | 10 | 01 |
| C | 1/6 | 110 | 110 | 11 | 011 |
| D | 1/4 | 01 | 10 | 01 | 0111 |
| E | 1/6 | 111 | 0 | 110 | 01111 |

${kerdesek}

**Eltérés az eredeti (2021-es) szövegtől:**
- A valószínűségek és mind a 20 kódszó a képpel számjegyenként egyezik (a képen elírás: „készíttettünk”). Az adatok helyesek, csak pontosítottunk.
${kozosElteres}`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K27), pontosítva',
    start,
    steps: [
      {
        id: 'Kgamma',
        prompt: 'a) Mennyi a $\\gamma$ kód ($\\texttt{00, 10, 11, 01, 110}$) Kraft-összege?',
        hints: [
          '$K=\\sum_x2^{-l_x}$; a hosszak: 2, 2, 2, 2, 3.',
          '$K=4\\cdot\\tfrac14+\\tfrac18$',
        ],
        expected: { kind: 'number', value: 1.125, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A négy 2 bites szó már $4\\cdot\\tfrac14=1$, de az E ($\\texttt{110}$, 3 bit) tagja, $\\tfrac18$, még hozzájön.' },
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Valószínűleg csak három 2 bites szót számoltál. A $\\gamma$-ban négy 2 bites (A, B, C, D) és egy 3 bites (E) szó van.' },
          { when: { kind: 'number', value: 11, unit: '' }, msg: 'Ez a hosszak összege. A Kraft-összegben $2^{-l_x}$ tagok állnak.' },
        ],
        explain: `**Képlet:** $K=\\sum_x2^{-l_x}$

**Behelyettesítés:** $l_x\\mapsto2,2,2,2,3$

**Számolva:** $K_\\gamma=4\\cdot\\tfrac1{2^2}+\\tfrac1{2^3}=\\tfrac98=1{,}125>1$

| kód | hosszak | $K$ |
|---|---|---|
| $\\alpha$ | 2,2,3,2,3 | 1 |
| $\\beta$ | 4,4,3,2,1 | 1 |
| $\\gamma$ | 2,2,2,2,3 | $9/8$ |
| $\\delta$ | 1,2,3,4,5 | $31/32$ |`,
      },
      {
        id: 'gamma',
        prompt: 'a) Mi következik a $K_\\gamma=9/8$ értékből?',
        hints: ['A Kraft–McMillan-egyenlőtlenség szükséges feltétel: minden egyértelműen dekódolható kódra $K\\le1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $\\gamma$ biztosan nem egyértelműen dekódolható', correct: true },
            { text: 'A $\\gamma$ egyértelműen dekódolható, csak nem prefixmentes', why: 'McMillan tétele szerint minden egyértelműen dekódolható kódra $K\\le1$. Mivel $K_\\gamma>1$, a $\\gamma$ nem lehet az. Ellenpélda: $\\texttt{110110}=\\texttt{11|01|10}$ (CDB) $=\\texttt{110|110}$ (EE).' },
            { text: 'Semmi, a Kraft-összeg csak prefix kódokról szól', why: 'A Kraft-tétel a prefix kód létezéséről szól, de McMillan kiterjesztette: $K>1$ esetén semmilyen egyértelműen dekódolható kód nincs ezekkel a hosszakkal.' },
            { text: 'A $\\gamma$ egyértelmű, mert hosszabb kódszava is van', why: 'A hosszak eltérése nem számít. $K>1$ azt jelenti, hogy a kódszavak „túl rövidek”: több helyet foglalnak a kódfában, mint amennyi van.' },
          ],
        },
        explain: '$K_\\gamma=9/8>1$, ezért a $\\gamma$ **nem** egyértelműen dekódolható. Konkrétan: $\\texttt{110110}$ felbontható $\\texttt{11|01|10}$ = CDB-ként és $\\texttt{110|110}$ = EE-ként is. (Átlagos hossza $13/6\\approx2{,}17$ bit lenne, kevesebb az entrópiánál: ez is jelzi, hogy nem lehet egyértelmű.)',
      },
      deltaLepes('$\\texttt{01}$ után csak a következő bit dönti el, hogy B volt-e, vagy C/D/E kezdete.'),
      {
        id: 'a',
        prompt: 'a) Mely kódok egyértelműen dekódolhatóak?',
        hints: ['Az $\\alpha$ és a $\\beta$ prefixmentes, tehát egyértelmű. A $\\gamma$-t és a $\\delta$-t az előző két lépésben döntötted el.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha,\\ \\beta,\\ \\delta$', correct: true },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma$', why: 'Ez a képen látható hallgatói válasz: a Kraft-összeget elégséges feltételnek vette, és a $\\gamma$-ra 1-nél kisebbet írt. Valójában $K_\\gamma=9/8>1$, tehát a $\\gamma$ nem egyértelmű; a $\\delta$ viszont az (Sardinas–Patterson).' },
            { text: '$\\alpha,\\ \\beta$', why: 'Ez a prefixmentes kódok listája (b). A $\\delta$ nem prefixmentes, de egyértelműen dekódolható.' },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma,\\ \\delta$', why: 'A $\\gamma$ nem egyértelmű: $K_\\gamma>1$, és $\\texttt{110110}$ kétféleképpen bontható.' },
          ],
        },
        explain: '$\\alpha$ és $\\beta$: prefixmentes, ezért egyértelmű. $\\delta$: nem prefixmentes, de a Sardinas–Patterson-teszt szerint egyértelmű. $\\gamma$: $K=9/8>1$, nem egyértelmű.',
      },
      {
        id: 'b',
        prompt: 'b) Mely kódok prefixmentesek?',
        hints: ['Minden rövidebb szót vess össze a hosszabbak elejével. $\\gamma$: $\\texttt{11}$ és $\\texttt{110}$? $\\delta$: $\\texttt0$ és $\\texttt{01}$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha,\\ \\beta$', correct: true },
            { text: '$\\alpha,\\ \\beta,\\ \\delta$', why: 'A $\\delta$-ban a $\\texttt0$ (A) eleje minden más kódszónak, a $\\texttt{01}$ eleje a $\\texttt{011}$-nek stb. Egyértelmű, de nem prefixmentes.' },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma$', why: 'A $\\gamma$-ban a $\\texttt{11}$ (C) eleje a $\\texttt{110}$-nak (E).' },
            { text: 'csak $\\beta$', why: 'Az $\\alpha$ is prefixmentes: $\\texttt{00, 01, 10}$ egyike sem eleje a $\\texttt{110}$-nak vagy a $\\texttt{111}$-nek.' },
          ],
        },
        explain: '| kód | ütközés | prefixmentes? |\n|---|---|---|\n| $\\alpha$ | nincs | igen |\n| $\\beta$ | nincs ($\\texttt{0, 10, 110, 1110, 1111}$) | igen |\n| $\\gamma$ | $\\texttt{11}$ → $\\texttt{110}$ | nem |\n| $\\delta$ | $\\texttt0$ → minden | nem |',
      },
      entropiaLepes,
      {
        id: 'la',
        prompt: 'c) Mekkora az $\\alpha$ kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: [
          '$\\bar L=\\sum_x p_xl_x$; az $\\alpha$ hosszai: 2, 2, 3, 2, 3.',
          'Az $1/6$-os szimbólumok (A, C, E) hossza 2, 3, 3; az $1/4$-eseké (B, D) 2, 2.',
          '$\\bar L=\\dfrac{2+3+3}{6}+\\dfrac{2+2}{4}$',
        ],
        expected: { kind: 'number', value: 2.3333, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 2.4, unit: 'bit' }, msg: 'Ez a hosszak egyszerű átlaga ($12/5$). Súlyozni kell a valószínűségekkel: $\\sum p_xl_x$.' },
          { when: { kind: 'number', value: 2.2925, unit: 'bit' }, msg: 'Ez az entrópia (alsó korlát), nem a kód átlagos hossza.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_x p_xl_x$

**Behelyettesítés:** $p_x\\mapsto\\tfrac16,\\tfrac14,\\tfrac16,\\tfrac14,\\tfrac16$; $l_x\\mapsto2,2,3,2,3$

**Számolva:** $\\bar L_\\alpha=\\dfrac{2+3+3}{6}+\\dfrac{2+2}{4}=\\dfrac86+1=\\dfrac73=2{,}33\\ \\mathrm{bit}$

Csak 0,04 bittel több az entrópiánál.`,
      },
      {
        id: 'lb',
        prompt: 'c) Mekkora a $\\beta$ kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: ['A $\\beta$ hosszai: A 4, B 4, C 3, D 2, E 1.', '$\\bar L=\\dfrac{4+3+1}{6}+\\dfrac{4+2}{4}$'],
        expected: { kind: 'number', value: 2.8333, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 2.8, unit: 'bit' }, msg: 'Ez a hosszak egyszerű átlaga ($14/5$). Súlyozni kell: $\\sum p_xl_x$.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_x p_xl_x$

**Behelyettesítés:** $l_x\\mapsto4,4,3,2,1$

**Számolva:** $\\bar L_\\beta=\\dfrac{4+3+1}{6}+\\dfrac{4+2}{4}=\\dfrac{17}{6}=2{,}83\\ \\mathrm{bit}$

A $1/4$-es B 4 bitet kap, a $1/6$-os E csak 1-et: a hosszak rosszul illeszkednek a valószínűségekhez.`,
      },
      {
        id: 'c',
        prompt: 'c) Melyik egyértelműen dekódolható kód átlagos hossza van a legközelebb az elméleti minimumhoz?',
        hints: ['Hasonlítsd össze: $\\bar L_\\alpha$, $\\bar L_\\beta$ és $\\bar L_\\delta=\\tfrac{1+3+5}6+\\tfrac{2+4}4$ az entrópiával (2,29 bit).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha$ (2,33 bit)', correct: true },
            { text: '$\\beta$ (2,83 bit)', why: 'A $\\beta$ 0,54 bittel tér el a minimumtól, az $\\alpha$ csak 0,04-dal.' },
            { text: '$\\delta$ (3 bit)', why: 'A $\\delta$ a leghosszabb (0,71 bittel a minimum felett).' },
            { text: '$\\gamma$ (2,17 bit)', why: 'A $\\gamma$ nem egyértelműen dekódolható, ezért nem versenyez; a $2{,}17<H$ éppen azt mutatja, hogy ilyen rövid egyértelmű kód nem létezhet.' },
          ],
        },
        explain: '| kód | $\\bar L$ [bit] | $\\bar L-H$ [bit] |\n|---|---|---|\n| $\\alpha$ | $7/3=2{,}33$ | 0,04 |\n| $\\beta$ | $17/6=2{,}83$ | 0,54 |\n| $\\delta$ | $3$ | 0,71 |\n\nAz $\\alpha$ optimális is: a Huffman-kód hosszai ugyanezek (2, 2, 2, 3, 3), átlaga szintén $7/3$ bit.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) egyértelműen dekódolható | $\\alpha,\\beta,\\delta$ ($\\gamma$: $K=9/8>1$) |
| b) prefixmentes | $\\alpha,\\beta$ |
| c) legközelebb a minimumhoz | $\\alpha$, $\\bar L=7/3\\approx2{,}33$ bit |
| d) alsó korlát | $H=\\tfrac12\\operatorname{ld}6+1\\approx2{,}29$ bit |

**Csapdák:** a Kraft-összeg $\\le1$ csak **szükséges** feltétel (a képen a hallgató elégségesnek vette, és a $\\gamma$ összegét is rosszul, 1 alattinak írta); a nem prefixmentes kód is lehet egyértelmű ($\\delta$: vesszős kód) — ezt a Sardinas–Patterson-teszt dönti el.`,
  },
  {
    id: 'v21_K29',
    exam: '2021/K29',
    topic: 'v21_forraskod',
    title: 'Négy kód öt szimbólumra (2. változat)',
    statement: `${bevezeto}

| $x$ | $p_x$ | $\\alpha$ | $\\beta$ | $\\gamma$ | $\\delta$ |
|---|---|---|---|---|---|
| A | 1/6 | 00 | 1 | 11 | 0 |
| B | 1/4 | 10 | 01 | 10 | 01 |
| C | 1/6 | 111 | 001 | 00 | 011 |
| D | 1/4 | 01 | 0001 | 01 | 0111 |
| E | 1/6 | 110 | 0000 | 011 | 01111 |

${kerdesek}

**Eltérés az eredeti (2021-es) szövegtől:**
- A fénykép első sora jobbra levágva („…kódot készíttettü”). A hiányzó „nk a” a K27 szó szerint azonos bevezetőjéből pótolható; adat nem veszett el.
- A valószínűségek és mind a 20 kódszó a képpel számjegyenként egyezik. A K27-hez képest a $\\delta$ azonos, de más az $\\alpha$ (a C és az E kódszava felcserélve: 111, 110), a $\\beta$ (1, 01, 001, 0001, 0000) és a $\\gamma$ (11, 10, 00, 01, 011). A végeredmények mégis egyeznek.
${kozosElteres}`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K29), pontosítva',
    start,
    steps: [
      {
        id: 'Kgamma',
        prompt: 'a) Mennyi a $\\gamma$ kód ($\\texttt{11, 10, 00, 01, 011}$) Kraft-összege?',
        hints: ['A hosszak: 2, 2, 2, 2, 3.', '$K=4\\cdot\\tfrac14+\\tfrac18$'],
        expected: { kind: 'number', value: 1.125, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A négy 2 bites szó már $4\\cdot\\tfrac14=1$, de az E ($\\texttt{011}$, 3 bit) tagja, $\\tfrac18$, még hozzájön.' },
          { when: { kind: 'number', value: 11, unit: '' }, msg: 'Ez a hosszak összege. A Kraft-összegben $2^{-l_x}$ tagok állnak.' },
        ],
        explain: `**Képlet:** $K=\\sum_x2^{-l_x}$

**Behelyettesítés:** $l_x\\mapsto2,2,2,2,3$

**Számolva:** $K_\\gamma=4\\cdot\\tfrac1{2^2}+\\tfrac1{2^3}=\\tfrac98=1{,}125>1$

| kód | hosszak | $K$ |
|---|---|---|
| $\\alpha$ | 2,2,3,2,3 | 1 |
| $\\beta$ | 1,2,3,4,4 | 1 |
| $\\gamma$ | 2,2,2,2,3 | $9/8$ |
| $\\delta$ | 1,2,3,4,5 | $31/32$ |`,
      },
      {
        id: 'gamma',
        prompt: 'a) Melyik bitsorozat mutatja, hogy a $\\gamma$ nem egyértelműen dekódolható?',
        hints: ['A $\\texttt{01}$ (D) eleje a $\\texttt{011}$-nek (E). Írd le kétszer az E-t, és próbáld másképp felbontani.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\texttt{011011}$: $\\texttt{01|10|11}$ (DBA) és $\\texttt{011|011}$ (EE)', correct: true },
            { text: '$\\texttt{0110}$: $\\texttt{01|10}$ (DB) és $\\texttt{011|0}$', why: 'A $\\texttt0$ nem kódszó a $\\gamma$-ban, ezért a $\\texttt{011|0}$ nem felbontás. Csak a $\\texttt{01|10}$ = DB érvényes.' },
            { text: '$\\texttt{1100}$: $\\texttt{11|00}$ (AC) és $\\texttt{110|0}$', why: 'A $\\texttt{110}$ ebben a változatban nem kódszó (az a K27 $\\gamma$-ja volt). Itt $\\texttt{1100}$ csak AC.' },
            { text: 'Nincs ilyen, mert a $\\gamma$ egyértelmű', why: '$K_\\gamma=9/8>1$, ezért McMillan szerint biztosan van kétféleképpen felbontható sorozat.' },
          ],
        },
        explain: '$K_\\gamma>1$ miatt biztosan nem egyértelmű; a Sardinas–Patterson-teszt is ezt adja: $S_1=\\{\\texttt1\\}$, $S_2=\\{\\texttt0,\\texttt1\\}$, $S_3=\\{\\texttt0,\\texttt1,\\texttt{11}\\}$, és $\\texttt{11}$ kódszó (A). Ellenpélda: $\\texttt{011011}=\\texttt{01|10|11}$ (DBA) $=\\texttt{011|011}$ (EE).',
      },
      deltaLepes('a vevő csak a következő $\\texttt0$-nál tudja, hogy véget ért a kódszó.'),
      {
        id: 'a',
        prompt: 'a) Mely kódok egyértelműen dekódolhatóak?',
        hints: ['$\\alpha$ és $\\beta$ prefixmentes. A $\\gamma$-t és a $\\delta$-t az előző lépésekben döntötted el.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha,\\ \\beta,\\ \\delta$', correct: true },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma$', why: 'Ez a képen látható hallgatói válasz („a $\\gamma$ kisebb, mint 1-re adódik”). Valójában $K_\\gamma=9/8>1$, a $\\gamma$ nem egyértelmű; a $\\delta$ kimaradt, pedig egyértelmű.' },
            { text: '$\\alpha,\\ \\beta$', why: 'Ez a prefixmentes kódok listája. A $\\delta$ nem prefixmentes, mégis egyértelműen dekódolható.' },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma,\\ \\delta$', why: 'A $\\gamma$ nem egyértelmű: $\\texttt{011011}$ = DBA = EE.' },
          ],
        },
        explain: '$\\alpha$, $\\beta$: prefixmentes. $\\delta$: Sardinas–Patterson szerint egyértelmű. $\\gamma$: $K=9/8>1$, nem.',
      },
      {
        id: 'b',
        prompt: 'b) Mely kódok prefixmentesek?',
        hints: ['$\\beta$: $\\texttt{1, 01, 001, 0001, 0000}$ — van köztük olyan, ami egy másik eleje? $\\gamma$: $\\texttt{01}$ és $\\texttt{011}$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha,\\ \\beta$', correct: true },
            { text: '$\\alpha,\\ \\beta,\\ \\delta$', why: 'A $\\delta$-ban a $\\texttt0$ minden kódszó eleje.' },
            { text: '$\\alpha,\\ \\beta,\\ \\gamma$', why: 'A $\\gamma$-ban a $\\texttt{01}$ (D) eleje a $\\texttt{011}$-nek (E).' },
            { text: 'csak $\\alpha$', why: 'A $\\beta$ is prefixmentes: minden szava az első $\\texttt1$-nél (vagy a negyedik $\\texttt0$-nál) véget ér.' },
          ],
        },
        explain: '| kód | ütközés | prefixmentes? |\n|---|---|---|\n| $\\alpha$ | nincs | igen |\n| $\\beta$ | nincs | igen |\n| $\\gamma$ | $\\texttt{01}$ → $\\texttt{011}$ | nem |\n| $\\delta$ | $\\texttt0$ → minden | nem |',
      },
      entropiaLepes,
      {
        id: 'lb',
        prompt: 'c) Mekkora a $\\beta$ kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: ['A $\\beta$ hosszai: A 1, B 2, C 3, D 4, E 4.', '$\\bar L=\\dfrac{1+3+4}{6}+\\dfrac{2+4}{4}$'],
        expected: { kind: 'number', value: 2.8333, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 2.8, unit: 'bit' }, msg: 'Ez a hosszak egyszerű átlaga ($14/5$). Súlyozni kell: $\\sum p_xl_x$.' },
          { when: { kind: 'number', value: 2.2925, unit: 'bit' }, msg: 'Ez az entrópia, nem a $\\beta$ átlagos hossza.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_x p_xl_x$

**Behelyettesítés:** $p_x\\mapsto\\tfrac16,\\tfrac14,\\tfrac16,\\tfrac14,\\tfrac16$; $l_x\\mapsto1,2,3,4,4$

**Számolva:** $\\bar L_\\beta=\\dfrac{1+3+4}{6}+\\dfrac{2+4}{4}=\\dfrac{17}6=2{,}83\\ \\mathrm{bit}$

A $1/4$-es D 4 bitet kap: a hosszak nem illeszkednek a valószínűségekhez.`,
      },
      {
        id: 'la',
        prompt: 'c) Mekkora az $\\alpha$ kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: ['Az $\\alpha$ hosszai: A 2, B 2, C 3, D 2, E 3.', '$\\bar L=\\dfrac{2+3+3}{6}+\\dfrac{2+2}{4}$'],
        expected: { kind: 'number', value: 2.3333, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 2.4, unit: 'bit' }, msg: 'Ez a hosszak egyszerű átlaga ($12/5$). Súlyozni kell a valószínűségekkel.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_x p_xl_x$

**Behelyettesítés:** $l_x\\mapsto2,2,3,2,3$

**Számolva:** $\\bar L_\\alpha=\\dfrac86+1=\\dfrac73=2{,}33\\ \\mathrm{bit}$`,
      },
      {
        id: 'c',
        prompt: 'c) Melyik egyértelműen dekódolható kód átlagos hossza van a legközelebb az elméleti minimumhoz?',
        hints: ['Vesd össze $\\bar L_\\alpha$, $\\bar L_\\beta$ és $\\bar L_\\delta=3$ bit értékét az entrópiával (2,29 bit).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\alpha$ (2,33 bit)', correct: true },
            { text: '$\\beta$ (2,83 bit)', why: 'A $\\beta$ 0,54 bittel van a minimum felett, az $\\alpha$ csak 0,04-dal.' },
            { text: '$\\delta$ (3 bit)', why: 'A $\\delta$ a leghosszabb, 0,71 bittel a minimum felett.' },
            { text: '$\\gamma$ (2,17 bit)', why: 'A $\\gamma$ nem egyértelműen dekódolható, nem jöhet szóba; az entrópia alatti átlag is ezt jelzi.' },
          ],
        },
        explain: '| kód | $\\bar L$ [bit] | $\\bar L-H$ [bit] |\n|---|---|---|\n| $\\alpha$ | $7/3=2{,}33$ | 0,04 |\n| $\\beta$ | $17/6=2{,}83$ | 0,54 |\n| $\\delta$ | $3$ | 0,71 |\n\nAz $\\alpha$ hosszai a Huffman-kódéval egyeznek, tehát optimális.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) egyértelműen dekódolható | $\\alpha,\\beta,\\delta$ ($\\gamma$: $K=9/8>1$, $\\texttt{011011}$ = DBA = EE) |
| b) prefixmentes | $\\alpha,\\beta$ |
| c) legközelebb a minimumhoz | $\\alpha$, $\\bar L=7/3\\approx2{,}33$ bit |
| d) alsó korlát | $H\\approx2{,}29$ bit |

**Csapdák:** ugyanazok, mint a K27-ben: a Kraft-összeg csak szükséges feltétel (a hallgató a $\\gamma$-t is egyértelműnek vette), és a nem prefixmentes $\\delta$ is egyértelműen dekódolható.`,
  },
]
