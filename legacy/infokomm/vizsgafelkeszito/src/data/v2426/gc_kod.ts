import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2024_26/fejezetek/c_kod.tex (számok: Vizsgak_2024_26/szamitas/c.py)
// Jelölés: c = uG (mod 2), G = [I_k | B], H = [B^T | I_{n-k}], s = v H^T, d_min, t = floor((d_min-1)/2).
// Bitsorozatot / mátrixot számjegyenként kérünk (a motor bináris sorozatnál pontos egyezést vár).

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 1. (5,3) kód
  {
    id: 'v26_c1',
    exam: '2024.06.14/5',
    topic: 'v26_kod',
    title: '(5,3) kód: 000 → 00000, 111 → 11111',
    source: '2024.06.14 (2024 tavasz, 2. vizsga), 5. feladat (3 pont)',
    statement: `Egy hibajavító kódról tudja, hogy a 000 üzenethez a 00000, az 111 üzenethez pedig az 11111 kódszót rendeli ($k=3$ bites üzenet, $n=5$ bites kódszó).

- a) Lineáris szisztematikus (blokk)kód esetében maximálisan hány bithiba biztos észlelésére és javítására lehet képes ez a kód?
- b) Tervezzen a feladat feltételeit teljesítő lineáris szisztematikus (blokk)kódot, amely esetében a 01111 vett szónál a meghibásodás észlelhető! Írja fel a kód generátormátrixát!
- c) Ha lehet, akkor írjon fel egy olyan nem lineáris kódot, amely teljesíti a feladat feltételeit, de vele több bithiba észlelhető biztosan, mint a feltételeket teljesítő lineáris (blokk)kóddal!

Jelölés: $\\mathbf c=\\mathbf u\\mathbf G$ (mod 2), szisztematikus alak $\\mathbf G=[\\mathbf I_3\\mid\\mathbf B]$, ahol $\\mathbf B$ ($3\\times2$) sorai $\\mathbf b_1,\\mathbf b_2,\\mathbf b_3$.`,
    start: `Szisztematikus kódnál a kódszó első 3 bitje maga az üzenet, a maradék 2 bit a $\\mathbf B$ sorainak XOR-ja. A 111 kódszava ezért egy feltételt ad $\\mathbf B$-re.

- a) Először azt nézd meg, elférhet-e egyáltalán $d_{\\min}=3$: 8 kódszó, 5 bit. A gömbök (kódszó + egyhibás szomszédai) nem fedhetik át egymást: ez a **Hamming-korlát**. Utána $d_{\\min}$-ből jön az észlelés és a javítás.
- b) Írd fel a 011 üzenet kódszavát $\\mathbf B$ soraival, és nézd meg, mikor lesz éppen 01111.
- c) Gondold meg, használta-e az a) érvelése a linearitást.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'a) Mit köt meg a $111\\mapsto11111$ hozzárendelés a szisztematikus $\\mathbf G=[\\mathbf I_3\\mid\\mathbf B]$ paritásrészére?',
        hints: ['A 111 kódszava a három $\\mathbf G$-sor XOR-ja. Az első 3 bit 111, a paritásrész pedig $\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3=11$', correct: true },
            { text: '$\\mathbf b_1=\\mathbf b_2=\\mathbf b_3=11$', why: 'Ez egy lehetséges megoldás (a b) részben ezt választjuk), de nem kötelező: csak a három sor XOR-ja kell, hogy 11 legyen. Pl. $\\mathbf b_1=01$, $\\mathbf b_2=01$, $\\mathbf b_3=11$ is jó.' },
            { text: 'Semmit: ez minden lineáris kódra igaz', why: 'Ez a $000\\mapsto00000$-ra igaz (a nulla üzenet kódszava mindig a nulla szó). A 111 kódszava a három sor összege, ez már valódi feltétel.' },
            { text: '$\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3=00$', why: 'Ekkor a 111 kódszava 11100 lenne. A kódszó utolsó két bitje 11, tehát a sorok XOR-ja 11.' },
          ],
        },
        explain: 'A 111 kódszava $\\mathbf g_1\\oplus\\mathbf g_2\\oplus\\mathbf g_3=111\\,|\\,\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3$, ennek kell 11111-nek lennie, tehát $\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3=11$. A $000\\mapsto00000$ minden lineáris kódra automatikusan teljesül.',
      },
      {
        id: 'hamming',
        prompt: 'a) A Hamming-korlát $d_{\\min}=3$-hoz: $2^k(1+n)\\le2^n$. Mennyi a bal oldal, $2^k(1+n)$?',
        hints: [
          'A $2^k$ kódszó mindegyike körül egy 1 sugarú gömb: maga a kódszó és az $n$ darab egyhibás szava.',
          '$k=3$, $n=5$: $2^3\\cdot(1+5)$, és ezt hasonlítsd $2^5$-höz.',
        ],
        expected: { kind: 'number', value: 48, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: '' }, msg: 'Kimaradt a kódszó maga: egy gömbben $1+n=6$ szó van (a kódszó és az 5 egyhibás szava), nem 5.' },
          { when: { kind: 'number', value: 32, unit: '' }, msg: 'Ez a jobb oldal, az összes 5 bites szó száma ($2^5$). A bal oldal a gömbök összmérete: $2^3\\cdot(1+5)$.' },
        ],
        explain: `**Képlet:** $2^k\\,(1+n)\\le2^n$

**Behelyettesítés:** $k\\mapsto3$, $n\\mapsto5$

**Számolva:** $8\\cdot6=48>2^5=32$: a nyolc gömb nem fér el egymás mellett, tehát $d_{\\min}=3$ lehetetlen.`,
      },
      {
        id: 'dmax',
        prompt: 'a) Legfeljebb mekkora lehet a kód $d_{\\min}$ kódtávolsága?',
        hints: ['A Hamming-korlát kizárta a 3-at. Elérhető-e a 2? (Ha $\\mathbf B$ egyik sora sem 00, minden nem nulla kódszó súlya legalább 2.)'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a Singleton-korlát ($n-k+1=3$), de itt nem éles: a Hamming-korlát szerint 8 kódszó 5 biten nem fér el $d_{\\min}=3$-mal ($48>32$).' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez a 11111 súlya. A $d_{\\min}$ a **legkisebb** nem nulla súly, és a többi 6 kódszó súlya is számít.' },
        ],
        explain: `$d_{\\min}\\le2$ a Hamming-korlátból, és a 2 elérhető (pl. a b) részbeli kóddal). Mind a 16 megengedett $\\mathbf B$-t végigpróbálva a legnagyobb $d_{\\min}$ valóban 2.`,
      },
      {
        id: 'eszlel',
        prompt: 'a) Legfeljebb hány bithibát észlel biztosan a kód?',
        hints: ['Biztosan észlelhető: $d_{\\min}-1$.', '$d_{\\min}=2$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez maga a $d_{\\min}$. Két hiba egy kódszót egy másik kódszóba vihet; biztosan csak $d_{\\min}-1$ hiba észlelhető.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Ez a **javítható** hibák száma. Észlelni $d_{\\min}-1=1$ hibát lehet.' },
        ],
        explain: `**Képlet:** észlelhető $=d_{\\min}-1$

**Behelyettesítés:** $d_{\\min}\\mapsto2$

**Számolva:** $2-1=1$ bithiba.`,
      },
      {
        id: 'javit',
        prompt: 'a) Legfeljebb hány bithibát javít biztosan a kód?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$', '$\\lfloor(2-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez az észlelhető hibák száma. Javításhoz $t=\\lfloor(d_{\\min}-1)/2\\rfloor=\\lfloor0{,}5\\rfloor=0$.' },
        ],
        explain: `**Képlet:** $t=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}\\mapsto2$

**Számolva:** $t=\\lfloor1/2\\rfloor=0$: a kód egyetlen hibát sem javít biztosan, csak 1 hibát jelez.`,
      },
      {
        id: 'b1',
        prompt: 'b) Mikor lesz a 01111 kódszó (vagyis a hiba észrevétlen)?',
        hints: ['A 011 üzenet kódszava $011\\,|\\,\\mathbf b_2\\oplus\\mathbf b_3$. Az a) feltételből $\\mathbf b_2\\oplus\\mathbf b_3=11\\oplus\\mathbf b_1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ha $\\mathbf b_1=00$; tehát $\\mathbf b_1\\ne00$ kell', correct: true },
            { text: 'Ha $\\mathbf b_2$ vagy $\\mathbf b_3$ közül valamelyik 00', why: 'Ellenpélda: $\\mathbf b_1=00$, $\\mathbf b_2=10$, $\\mathbf b_3=01$. Egyik sem 00, mégis a 011 kódszava $011\\,|\\,10\\oplus01=01111$. Csak a $\\mathbf b_1$ számít.' },
            { text: 'Soha, mert a 01111 súlya 4', why: 'A súly önmagában nem dönt: 4 súlyú kódszó is lehet. A 011 kódszava $011\\,|\\,11\\oplus\\mathbf b_1$, ez $\\mathbf b_1=00$ esetén éppen 01111.' },
            { text: 'Ha $\\mathbf b_1=11$', why: 'Ekkor a 011 kódszava $011\\,|\\,11\\oplus11=01100$, nem 01111. Ez épp a jó választás.' },
          ],
        },
        explain: 'A 011 kódszava $011\\,|\\,\\mathbf b_2\\oplus\\mathbf b_3=011\\,|\\,11\\oplus\\mathbf b_1$. Ez $\\mathbf b_1=00$ esetén 01111, tehát $\\mathbf b_1\\ne00$ kell. A legegyszerűbb: mindhárom sor 11 ($1\\oplus1\\oplus1=1$, az a) feltétel teljesül).',
      },
      {
        id: 'G',
        prompt: 'b) Melyik generátormátrix teljesíti mindhárom feltételt ($000\\mapsto00000$, $111\\mapsto11111$, a 01111 nem kódszó)?',
        hints: ['Mindegyik jelöltre számold ki a 111 kódszavát (három sor XOR-ja) és a 011 kódszavát (2. és 3. sor XOR-ja).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\mathbf G$ sorai: 10011, 01011, 00111', correct: true },
            { text: '$\\mathbf G$ sorai: 10000, 01010, 00101', why: 'A 111 kódszava jó (11111), de a 011 kódszava $01010\\oplus00101=01111$: a vett 01111 kódszó, a hiba észrevétlen marad ($\\mathbf b_1=00$).' },
            { text: '$\\mathbf G$ sorai: 10011, 01011, 00100', why: 'A 111 kódszava $10011\\oplus01011\\oplus00100=11100$, nem 11111: a paritásrész XOR-ja 00, nem 11.' },
            { text: '$\\mathbf G$ sorai: 10010, 01001, 00111', why: 'A 111 kódszava $10010\\oplus01001\\oplus00111=11100$, nem 11111 ($10\\oplus01\\oplus11=00$).' },
          ],
        },
        explain: `$$\\mathbf G=\\begin{bmatrix}1&0&0&1&1\\\\0&1&0&1&1\\\\0&0&1&1&1\\end{bmatrix}$$

| $\\mathbf u$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $\\mathbf c$ | 00000 | 00111 | 01011 | 01100 | 10011 | 10100 | 11000 | 11111 |

A 01111 nincs köztük, a hiba észlelhető; $d_{\\min}=2$. Nem ez az egyetlen jó $\\mathbf G$: bármely $\\mathbf B$ megfelel, amelyre $\\mathbf b_1\\oplus\\mathbf b_2\\oplus\\mathbf b_3=11$ és $\\mathbf b_1\\ne00$.`,
      },
      {
        id: 'c011',
        prompt: 'b) Ezzel a $\\mathbf G$-vel (sorai 10011, 01011, 00111) mi a 011 üzenet kódszava?',
        hints: ['$\\mathbf g_2\\oplus\\mathbf g_3=01011\\oplus00111$'],
        expected: { kind: 'term', accept: ['01100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['01111'] }, msg: 'Bitenkénti VAGY-ot számoltál. Mod 2 összeg kell: $1\\oplus1=0$, tehát $01011\\oplus00111=01100$.' },
          { when: { kind: 'term', accept: ['01011'] }, msg: 'Ez csak a 2. sor. A 011 üzenetben a 3. bit is 1-es: $\\mathbf g_2\\oplus\\mathbf g_3$.' },
        ],
        explain: `**Képlet:** $\\mathbf c=\\mathbf g_2\\oplus\\mathbf g_3$

**Behelyettesítés:** $01011\\oplus00111$

**Számolva:** $\\mathbf c=01100$. A 01111 tőle 2 bitben, a legközelebbi kódszavaktól 1 bitben tér el, de nem kódszó: a hiba észlelhető.`,
      },
      {
        id: 'nemlin',
        prompt: 'c) Lehet-e nem lineáris kóddal (8 kódszó, 5 bit, a két megadott hozzárendeléssel) több hibát biztosan észlelni?',
        hints: ['Két hiba biztos észleléséhez $d_{\\min}\\ge3$ kellene. Használja-e a Hamming-korlát gömbszámlálása a linearitást?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a gömbszámlálás ($8\\cdot6>32$) nemlineáris kódra is érvényes', correct: true },
            { text: 'Igen: nem lineáris kódra nincs Hamming-korlát', why: 'A Hamming-korlát csak gömböket számol, a linearitást nem használja. 8 darab 5 bites kódszó körül a gömbök $8\\cdot6=48$ szót foglalnának, de csak 32 van.' },
            { text: 'Igen: a Singleton-korlát $d_{\\min}=3$-at megenged', why: 'A Singleton-korlát ($n-k+1=3$) csak felső becslés, itt nem éles. A Hamming-korlát szigorúbb, és nemlineáris kódra is $d_{\\min}\\le2$-t ad.' },
            { text: 'Igen: elég, ha a 00000 és 11111 távolsága 5', why: 'A $d_{\\min}$ a **legkisebb** páronkénti távolság mind a 8 kódszó között; egy nagy távolság nem segít, ha más párok közel vannak.' },
          ],
        },
        explain: '$d_{\\min}=3$-hoz $8\\cdot(1+5)\\le2^5$ kellene, de $48>32$. Ez a számolás nem használja a linearitást, tehát semmilyen 8 szavas, 5 bites kóddal nem lehet 2 hibát biztosan észlelni. (Gépi kereséssel: 5 bites szavakból legfeljebb 4 választható páronként legalább 3 távolsággal.)',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $d_{\\min}\\le2$ (Hamming: $8\\cdot6=48>32$): 1 hibát észlel, 0-t javít |
| b) | pl. $\\mathbf G$ sorai 10011, 01011, 00111; a 011 kódszava 01100, a 01111 nem kódszó |
| c) | nem lehet: a Hamming-korlát nemlineáris kódra is $d_{\\min}\\le2$-t ad |

**Csapda:** a Singleton-korlát ($n-k+1=3$) itt nem éles. A b)-ben $\\mathbf b_1=00$ (pl. sorok 00, 10, 01) esetén a 011 kódszava éppen 01111, a hiba észrevétlen.`,
  },

  // ------------------------------------------------------------------ 2. (7,2) összerendelés, X
  {
    id: 'v26_c2',
    exam: '2025.01.09/3',
    topic: 'v26_kod',
    title: '(7,2) kód összerendeléssel, X értéke',
    source: '2025.01.09, 3. feladat (hallgatói füzetmásolat, pontszám nem látszik; nyomtatott eredeti nem ismert)',
    statement: `Az alábbi üzenet $\\to$ kódszó összerendeléssel adott egy kód:

| üzenet | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| kódszó | 1100101 | 01101X1 | 0011110 | 1001011 |

- a) Mi lehetett X értéke, ha a rendszerben a maximális bithiba javítására törekedtek?
- b) Hány bithiba biztos jelzésére és javítására képes a fenti összerendeléssel megadott kód az X értékének optimális megválasztása mellett?
- c) Javítható-e a vett (1000001) szó? Ha nem, akkor miért nem, ha igen, akkor hogyan?

Jelölés: $\\mathbf c_{00},\\dots,\\mathbf c_{11}$ a négy kódszó, $d(\\mathbf a,\\mathbf b)=w(\\mathbf a\\oplus\\mathbf b)$ a Hamming-távolság (eltérő helyek száma), $\\mathbf v=1000001$ a vett szó.`,
    start: `Először döntsd el, milyen eszközökkel dolgozhatsz: lineáris-e a kód? (Nézd a 00 kódszavát.)

- a) Az X csak a $\\mathbf c_{01}$ 6. bitjét érinti. Számold ki a 6 páronkénti távolságot X $=0$ és X $=1$ mellett; amelyiknél nagyobb a legkisebb, az a jó.
- b) $d_{\\min}$-ből: jelzés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.
- c) Számold ki a $\\mathbf v$ távolságát mind a 4 kódszótól, és nézd meg, egyértelmű-e a legközelebbi.`,
    steps: [
      {
        id: 'linearis',
        prompt: 'Milyen eszközzel dolgozhatsz ennél a kódnál?',
        hints: ['Lineáris kódban a csupa nulla üzenet kódszava a csupa nulla szó, és két kódszó XOR-ja is kódszó.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem lineáris: csak páronkénti távolságokkal', correct: true },
            { text: 'Lineáris: $\\mathbf G$, $\\mathbf H$ és szindróma', why: 'A 00 üzenet kódszava 1100101, nem 0000000, így a kód nem lineáris: nincs $\\mathbf G$ és $\\mathbf H$. (A forrásbeli hallgatói füzet $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$-t, $\\mathbf H$-t és szindrómát számolt: ennek itt nincs értelme.)' },
            { text: 'Lineáris, mert minden kódszó 7 bites', why: 'Az egyforma hossz minden blokk-kódra igaz. A linearitás azt jelenti, hogy kódszavak XOR-ja is kódszó, és a 0 üzenet kódja 0000000: itt egyik sem teljesül.' },
            { text: 'Szisztematikus, mert az üzenet bitjei benne vannak', why: 'Az első két bit (11, 01, 00, 10) nem az üzenet (00, 01, 10, 11). A kód se nem szisztematikus, se nem lineáris.' },
          ],
        },
        explain: 'A $\\mathbf c_{00}=1100101\\ne0000000$, és pl. $\\mathbf c_{01}\\oplus\\mathbf c_{10}=0101001$ sem kódszó: a kód **nem lineáris**. A $d_{\\min}$ itt a 6 páronkénti távolság minimuma (nem a legkisebb súly).',
      },
      {
        id: 'd0001x0',
        prompt: 'a) X $=0$ mellett ($\\mathbf c_{01}=0110101$) mennyi $d(\\mathbf c_{00},\\mathbf c_{01})$?',
        hints: ['$1100101\\oplus0110101$, majd számold meg az egyeseket.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az **egyező** helyeket számoltad. A Hamming-távolság az eltérő helyek száma: $1100101\\oplus0110101=1010000$.' },
        ],
        explain: `**Képlet:** $d(\\mathbf a,\\mathbf b)=w(\\mathbf a\\oplus\\mathbf b)$

**Behelyettesítés:** $1100101\\oplus0110101=1010000$

**Számolva:** $d=2$. X $=0$ mellett tehát $d_{\\min}\\le2$.`,
      },
      {
        id: 'd0010',
        prompt: 'a) Mennyi $d(\\mathbf c_{00},\\mathbf c_{10})$ (1100101 és 0011110)? (X-től nem függ.)',
        hints: ['$1100101\\oplus0011110$'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A forrásbeli hallgatói megoldás is 4-et írt, de rossz: $1100101\\oplus0011110=1111011$, az 1., 2., 3., 4., 6. és 7. helyen tér el, ez 6.' },
        ],
        explain: `**Képlet:** $d=w(\\mathbf c_{00}\\oplus\\mathbf c_{10})$

**Behelyettesítés:** $1100101\\oplus0011110=1111011$

**Számolva:** $d=6$. Az összes páronkénti távolság:

| pár | 00–01 | 00–10 | 00–11 | 01–10 | 01–11 | 10–11 | $d_{\\min}$ |
|---|---|---|---|---|---|---|---|
| X $=0$ | **2** | 6 | 4 | 4 | 6 | 4 | 2 |
| X $=1$ | **3** | 6 | 4 | **3** | 5 | 4 | **3** |`,
      },
      {
        id: 'X',
        prompt: 'a) Mennyi X?',
        hints: ['Amelyik X mellett nagyobb a $d_{\\min}$. X $=1$ mellett a 00–01 és a 01–10 távolság 3.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'X $=0$ mellett $d(\\mathbf c_{00},\\mathbf c_{01})=2$, így $d_{\\min}=2$, és a kód egy hibát sem javít. X $=1$ mellett $d_{\\min}=3$.' },
        ],
        explain: 'X $=1$: ekkor $\\mathbf c_{01}=0110111$ és $d_{\\min}=3$ (X $=0$ mellett csak 2). A „maximális bithiba javítására” a nagyobb $d_{\\min}$ kell.',
      },
      {
        id: 'jelez',
        prompt: 'b) X $=1$ mellett hány bithibát jelez biztosan a kód?',
        hints: ['$d_{\\min}-1$', '$d_{\\min}=3$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a $d_{\\min}$. Három hiba egy kódszót egy másikba vihet; biztosan $d_{\\min}-1=2$ hiba jelezhető.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a javítható hibák száma. Jelezni $d_{\\min}-1=2$ hibát lehet.' },
        ],
        explain: `**Képlet:** jelezhető $=d_{\\min}-1$

**Behelyettesítés:** $d_{\\min}\\mapsto3$

**Számolva:** $3-1=2$ bithiba.`,
      },
      {
        id: 'javit',
        prompt: 'b) Hány bithibát javít biztosan?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$', '$\\lfloor(3-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a jelezhető hibák száma. Javítani ennek a felét lehet: $\\lfloor2/2\\rfloor=1$.' },
        ],
        explain: `**Képlet:** $t=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}\\mapsto3$

**Számolva:** $t=1$ bithiba.`,
      },
      {
        id: 'legkozelebbi',
        prompt: 'c) Melyik kódszavak vannak a $\\mathbf v=1000001$-hez a legközelebb? (Sorold fel vesszővel.)',
        hints: [
          'Számold ki $d(\\mathbf v,\\mathbf c)$-t mind a négy kódszóra (X $=1$, $\\mathbf c_{01}=0110111$).',
          '$\\mathbf v\\oplus\\mathbf c$: 0100100, 1110110, 1011111, 0001010.',
        ],
        expected: { kind: 'set', items: [['1100101'], ['1001011']] },
        mistakes: [
          { when: { kind: 'set', items: [['1001011']] }, msg: 'A forrásbeli hallgatói megoldás is ezt mondta („nagy valószínűséggel 1001011”), de az 1100101 pontosan ugyanolyan közel van: $1000001\\oplus1100101=0100100$, ez is 2.' },
          { when: { kind: 'set', items: [['1100101']] }, msg: 'Ez az egyik, de az 1001011 is 2 távolságra van: $1000001\\oplus1001011=0001010$.' },
        ],
        explain: `**Képlet:** $d(\\mathbf v,\\mathbf c)=w(\\mathbf v\\oplus\\mathbf c)$

| kódszó | 1100101 | 0110111 | 0011110 | 1001011 |
|---|---|---|---|---|
| $\\mathbf v\\oplus\\mathbf c$ | 0100100 | 1110110 | 1011111 | 0001010 |
| $d(\\mathbf v,\\mathbf c)$ | **2** | 5 | 6 | **2** |`,
      },
      {
        id: 'dontes',
        prompt: 'c) Javítható-e a vett szó?',
        hints: ['Két kódszó van ugyanolyan közel. Hány hibát javít a kód biztosan, és itt hány hiba történt legalább?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: két kódszó egyformán 2 távolságra, csak jelezhető', correct: true },
            { text: 'Igen, 1001011-re, mert $\\mathbf s=01010$ ezt mutatja', why: 'A forrásbeli hallgatói megoldás így érvelt, de a kód nem lineáris, nincs $\\mathbf H$, a kapott „szindróma” semmit sem jelent. Az 1100101 ugyanolyan valószínű.' },
            { text: 'Igen, mert a kód 1 hibát javít biztosan', why: 'Az 1 hiba javítása csak akkor segít, ha legfeljebb 1 hiba történt. Itt a legközelebbi kódszó is 2 távolságra van, és kettő is van ilyen.' },
            { text: 'Nincs mit javítani, a vett szó kódszó', why: 'Az 1000001 nincs a négy kódszó között, tehát a hiba jelezhető.' },
          ],
        },
        explain: 'A $\\mathbf v$ nem kódszó, tehát a hiba **jelezhető**. Javítani a legközelebbire lehetne, de kettő van 2 távolságra ($\\mathbf c_{00}$: 2. és 5. bit, $\\mathbf c_{11}$: 4. és 6. bit hibás). Nem ellentmondás: a kód csak 1 hibát javít biztosan, itt pedig legalább 2 bit hibás.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | X $=1$: $d_{\\min}=3$ (X $=0$-nál a 00–01 távolság csak 2) |
| b) | 2 bithibát jelez, 1-et javít biztosan |
| c) | nem javítható: $d(\\mathbf v,1100101)=d(\\mathbf v,1001011)=2$, csak jelezhető |

**Csapda (a forrásbeli hallgatói megoldás hibái):** a kód nem lineáris (a 00 kódszava nem 0000000), ezért $\\mathbf G$, $\\mathbf H$, szindróma itt értelmetlen; a 00–10 távolság 6, nem 4; és az 1001011 nem valószínűbb, mint az 1100101.`,
  },

  // ------------------------------------------------------------------ 3. (6,1) ismétlő kód
  {
    id: 'v26_c3',
    exam: '2026.06.02/5',
    topic: 'v26_kod',
    title: 'Két kódszó: 000000 és 111111',
    source: '2026.06.02 (elővizsga), 5. feladat (3 pont)',
    statement: `Egy hibajavító kódnak, amely lineáris és szisztematikus blokk-kód, összesen két kódszava van: a 000000 és az 111111.

- a) Hány bitesek lehettek az üzenetek?
- b) Hány bithiba észlelésére és hány bithiba javítására képes a kód?
- c) Írja fel a kód paritásellenőrző mátrixát (vagy annak transzponáltját)!

Jelölés: $k$ üzenethossz, $n=6$ kódszóhossz, $\\mathbf G=[\\mathbf I_k\\mid\\mathbf B]$, $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_{n-k}]$.`,
    start: `- a) $k$ bites üzenetből $2^k$ kódszó lesz: ebből $k$.
- b) Lineáris kódnál $d_{\\min}$ a legkisebb nem nulla súly; utána észlelés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.
- c) Írd fel a $\\mathbf G=[\\mathbf I_k\\mid\\mathbf B]$-t, olvasd le $\\mathbf B$-t, és $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_{n-k}]$. Előtte gondold meg, mekkora $\\mathbf H$.`,
    steps: [
      {
        id: 'k',
        prompt: 'a) Hány bitesek az üzenetek?',
        hints: ['$2^k$ = a kódszavak száma.', '$2^k=2$'],
        expected: { kind: 'number', value: 1, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'bit' }, msg: 'A **kódszó** 6 bites. Az üzenet: $2^k=2$ kódszó, tehát $k=\\operatorname{ld}2=1$ bit.' },
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez a kódszavak száma. 2 bites üzenetből $2^2=4$ kódszó lenne; itt $2^k=2$, $k=1$.' },
        ],
        explain: `**Képlet:** $2^k=$ kódszavak száma

**Behelyettesítés:** kódszavak száma $\\mapsto2$

**Számolva:** $k=1$ bit: $0\\mapsto000000$, $1\\mapsto111111$, a hatszoros ismétlő kód, $(6,1)$.`,
      },
      {
        id: 'eszlel',
        prompt: 'b) Hány bithibát észlel biztosan?',
        hints: ['Lineáris kódnál $d_{\\min}$ = a legkisebb nem nulla súly: $w(111111)$.', 'észlelhető: $d_{\\min}-1$'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez a $d_{\\min}$. Hat hiba az egyik kódszót a másikba viszi, ez nem észlelhető. Biztosan $d_{\\min}-1=5$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a **javítható** hibák száma. Észlelni $d_{\\min}-1=5$ hibát lehet.' },
        ],
        explain: `**Képlet:** észlelhető $=d_{\\min}-1$, $d_{\\min}=w(111111)$

**Behelyettesítés:** $d_{\\min}\\mapsto6$

**Számolva:** $6-1=5$ bithiba.`,
      },
      {
        id: 'javit',
        prompt: 'b) Hány bithibát javít biztosan?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$', '$\\lfloor5/2\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél vagy $d_{\\min}/2$-t számoltál. 3 hibánál (pl. 000111) a vett szó mindkét kódszótól 3 távolságra van, ez már nem javítható: $t=\\lfloor5/2\\rfloor=2$.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez az észlelhető hibák száma. Javítani $\\lfloor(d_{\\min}-1)/2\\rfloor=2$ hibát lehet.' },
        ],
        explain: `**Képlet:** $t=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}\\mapsto6$

**Számolva:** $t=\\lfloor2{,}5\\rfloor=2$: többségi döntés, legfeljebb 2 hibás bitnél a többség még a küldött bit.`,
      },
      {
        id: 'harom',
        prompt: 'b) Mi a helyzet 3 hibánál, pl. ha 000111 érkezik?',
        hints: ['Számold ki a 000111 távolságát mindkét kódszótól.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkét kódszótól 3 távolságra van: csak észlelhető', correct: true },
            { text: 'Javítható 111111-re, mert ahhoz van közelebb', why: '$d(000111,111111)=3$ és $d(000111,000000)=3$: egyforma messze van, nincs közelebbi.' },
            { text: 'Nem is észlelhető, mert 3 > 2 a javítóképesség', why: 'Az észlelés határa $d_{\\min}-1=5$; 3 hiba bőven észlelhető, csak nem javítható.' },
            { text: 'Javítható 000000-ra, mert a kevesebb hiba valószínűbb', why: 'Mindkét kódszóhoz pontosan 3 hiba kell, így a kettő egyformán valószínű.' },
          ],
        },
        explain: 'A 000111 mindkét kódszótól 3 távolságra van: a hiba észlelhető, de nem dönthető el, melyik kódszót küldték. Ezért javítani csak 2 hibát lehet.',
      },
      {
        id: 'meret',
        prompt: 'c) Mekkora a $\\mathbf H$ paritásellenőrző mátrix?',
        hints: ['$\\mathbf H$ mérete $(n-k)\\times n$: minden paritásbitre egy sor.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$5\\times6$ (5 sor, 6 oszlop)', correct: true },
            { text: '$1\\times6$: $[1\\,1\\,1\\,1\\,1\\,1]$', why: 'Ez a **generátormátrix** ($k\\times n$). $\\mathbf H$ mérete $(n-k)\\times n=5\\times6$.' },
            { text: '$6\\times5$ (6 sor, 5 oszlop)', why: 'Ez a transzponált, $\\mathbf H^{\\mathsf T}$ mérete (a vizsgán az is elfogadható). $\\mathbf H$ maga $(n-k)\\times n=5\\times6$.' },
            { text: '$1\\times5$: $[1\\,1\\,1\\,1\\,1]$', why: 'Ez $\\mathbf B$ ($k\\times(n-k)$), a generátormátrix paritásrésze, nem $\\mathbf H$.' },
          ],
        },
        explain: '$n-k=5$ paritásbit, $n=6$ bit: $\\mathbf H$ mérete $5\\times6$, $\\mathbf H^{\\mathsf T}$-é $6\\times5$.',
      },
      {
        id: 'H',
        prompt: 'c) Add meg $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$-öt soronként, egymás után (5 sor × 6 bit; a $\\mathbf H^{\\mathsf T}$ is elfogadott, 6 sor × 5 bit).',
        hints: [
          '$\\mathbf G=[\\,1\\mid11111\\,]$, tehát $\\mathbf B=11111$ ($1\\times5$), $\\mathbf B^{\\mathsf T}$ egy csupa egyes oszlop.',
          '$\\mathbf H$ minden sora: elöl egy 1-es, utána $\\mathbf I_5$ megfelelő sora. Első sor: 110000.',
        ],
        expected: { kind: 'term', accept: ['110000101000100100100010100001', '111111000001000001000001000001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['111111'] }, msg: 'Ez a generátormátrix ($1\\times6$). $\\mathbf H$ mérete $(n-k)\\times n=5\\times6$: 5 sor, mindegyik 6 bites.' },
          { when: { kind: 'term', accept: ['100001010001001001000101000011'] }, msg: 'Az egységmátrixot tetted előre. A $\\mathbf G=[\\mathbf I_k\\mid\\mathbf B]$ párja $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_{n-k}]$: a $\\mathbf B^{\\mathsf T}$ (csupa egyes oszlop) áll elöl.' },
        ],
        explain: `**Képlet:** $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$, $\\mathbf B=11111$

$$\\mathbf H=\\begin{bmatrix}1&1&0&0&0&0\\\\1&0&1&0&0&0\\\\1&0&0&1&0&0\\\\1&0&0&0&1&0\\\\1&0&0&0&0&1\\end{bmatrix},\\qquad \\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&1&1&1&1\\\\1&0&0&0&0\\\\0&1&0&0&0\\\\0&0&1&0&0\\\\0&0&0&1&0\\\\0&0&0&0&1\\end{bmatrix}$$

Minden sor azt ellenőrzi, hogy az 1. bit egyezik-e az $(i+1)$-edikkel; $\\mathbf c\\mathbf H^{\\mathsf T}=00000$ pontosan a 000000-ra és a 111111-re teljesül.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $2^k=2\\Rightarrow k=1$ bit: $(6,1)$ ismétlő kód |
| b) | $d_{\\min}=6$: 5 hibát észlel, 2-t javít |
| c) | $\\mathbf H$ sorai 110000, 101000, 100100, 100010, 100001 |

**Csapda:** nem 6 bites az üzenet (az a kódszó); $\\mathbf H$ mérete $5\\times6$, az $1\\times6$-os $[111111]$ a generátormátrix.`,
  },

  // ------------------------------------------------------------------ 4. (7,4) kód a 0110111 kódszóval
  {
    id: 'v26_c4',
    exam: '2026 (2.)/3',
    topic: 'v26_kod',
    title: '(7,4) kód a 0110111 kódszóval: legnagyobb kódtávolság',
    source: '2026, 2. vizsga, 3. feladat (3 alpont); feltevés: szisztematikus = $\\mathbf G=[\\mathbf I_4\\mid\\mathbf B]$',
    statement: `Egy (7, 4) paraméterű lineáris blokk-kódról azt tudjuk, hogy az egyik kódszava (0110111).

- a) Hány darab kódszava van a kódnak? Hány bites lesz a szindrómavektor?
- b) Legfeljebb mekkora lehet a kódtávolság, ha a kód szisztematikus?
- c) Legfeljebb mekkora lehet a kódtávolság, ha a kód nem szisztematikus?

Jelölés: $n=7$, $k=4$; szisztematikus: $\\mathbf G=[\\mathbf I_4\\mid\\mathbf B]$ (a kódszó első 4 bitje az üzenet); $\\mathbf H$ ($3\\times7$) oszlopai $\\mathbf h_1,\\dots,\\mathbf h_7$; $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$; $w(\\cdot)$ súly.`,
    start: `- a) $2^k$ kódszó, a szindróma $n-k$ bites.
- b)–c) Ne a kódszó súlyából vagy a Singleton-korlátból indulj: azok csak felső becslések. Kérdezd meg, mi kell $d_{\\min}=3$-hoz: $\\mathbf H$ oszlopai nem nullák és páronként különbözők. 3 bites nem nulla vektor csak 7 van, tehát $\\mathbf H$ oszlopai **mind** a hét. Nézd meg, összefér-e ez azzal, hogy a 0110111 kódszó ($\\mathbf c\\mathbf H^{\\mathsf T}=\\mathbf 0$).`,
    steps: [
      {
        id: 'db',
        prompt: 'a) Hány kódszava van a kódnak?',
        hints: ['$k=4$ bites üzenet: $2^k$ kódszó.'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 128, unit: '' }, msg: 'Ez az összes 7 bites szó ($2^7$). Kódszó csak annyi van, ahány üzenet: $2^4=16$.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ez $2^3$, a szindrómák száma. A kódszavak száma $2^k=2^4=16$.' },
        ],
        explain: `**Képlet:** kódszavak $=2^k$

**Behelyettesítés:** $k\\mapsto4$

**Számolva:** $2^4=16$ kódszó.`,
      },
      {
        id: 'szind',
        prompt: 'a) Hány bites a szindrómavektor?',
        hints: ['$\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$, és $\\mathbf H$ mérete $(n-k)\\times n$.'],
        expected: { kind: 'number', value: 3, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'Ez az üzenethossz $k$. A szindróma a paritásbitek száma: $n-k=3$.' },
          { when: { kind: 'number', value: 7, unit: 'bit' }, msg: 'Ez a kódszó hossza. A szindróma $n-k=3$ bites.' },
        ],
        explain: `**Képlet:** szindróma $=n-k$ bit

**Behelyettesítés:** $n\\mapsto7$, $k\\mapsto4$

**Számolva:** $7-4=3$ bit.`,
      },
      {
        id: 'feltetel3',
        prompt: 'b)–c) Mi kell ahhoz, hogy $d_{\\min}=3$ legyen (minden egyes hiba javítható)?',
        hints: ['Egy hiba az $i$-edik bitben a $\\mathbf h_i$ szindrómát adja. Mikor különböztethető meg mind a 7 egyes hiba?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\mathbf H$ 7 oszlopa a 7 különböző nem nulla 3 bites vektor', correct: true },
            { text: 'Elég, ha a 0110111 súlya legalább 3', why: 'Egy kódszó súlya csak felső korlát ($d_{\\min}\\le5$): a $d_{\\min}$ a **legkisebb** nem nulla súly mind a 15 kódszóra. A feltétel $\\mathbf H$ oszlopaira vonatkozik.' },
            { text: 'Elég, ha $n-k+1\\ge3$ (Singleton)', why: 'A Singleton-korlát csak felső becslés ($d_{\\min}\\le4$), nem elégséges feltétel. A tényleges feltétel: $\\mathbf H$ oszlopai nem nullák és páronként különbözők.' },
            { text: '$\\mathbf H$ oszlopai legyenek mind egyformák', why: 'Épp fordítva: két egyforma oszlopnál két különböző egyes hiba ugyanazt a szindrómát adja, és nem javítható.' },
          ],
        },
        explain: '$d_{\\min}\\ge3$ akkor és csak akkor, ha minden egyes hiba más, nem nulla szindrómát ad: $\\mathbf H$ oszlopai nem nullák és páronként különbözők. 3 bites nem nulla vektor pontosan $2^3-1=7$ van, tehát mind a hét kell (ez a Hamming-kód; $16\\cdot(1+7)=128=2^7$, éppen kitelik).',
      },
      {
        id: 'ellentmondas',
        prompt: 'b)–c) Miért nem lehet $d_{\\min}=3$, ha a 0110111 kódszó?',
        hints: [
          'Kódszóra $\\mathbf c\\mathbf H^{\\mathsf T}=\\mathbf 0$: a $c_i=1$ helyekhez tartozó oszlopok XOR-ja nulla. Itt: $\\mathbf h_2\\oplus\\mathbf h_3\\oplus\\mathbf h_5\\oplus\\mathbf h_6\\oplus\\mathbf h_7=\\mathbf 0$.',
          'A hét nem nulla 3 bites vektor XOR-ja $001\\oplus010\\oplus\\dots\\oplus111=000$.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert ebből $\\mathbf h_1=\\mathbf h_4$ következne', correct: true },
            { text: 'Mert a súlya (5) nagyobb 3-nál', why: 'Egy nagy súlyú kódszó nem rontja a $d_{\\min}$-t. Az ok: a Hamming-kódban (minden oszlop különböző) 5 súlyú kódszó nincs, mert $\\mathbf h_1=\\mathbf h_4$ következne.' },
            { text: 'Mert a súlya páratlan', why: 'A Hamming(7,4) kódban is van páratlan súlyú kódszó (3 és 7 súlyú). A baj a konkrét bitminta: $\\mathbf h_1\\oplus\\mathbf h_4=\\mathbf 0$ következik belőle.' },
            { text: 'Lehet, $d_{\\min}=3$ elérhető', why: 'Nem: $d_{\\min}=3$-hoz mind a 7 nem nulla vektor kell oszlopnak, ezek összege 0, és a kódszóból $\\mathbf h_1=\\mathbf h_4$ jönne. A gépi keresés szerint mind az 1395 ilyen kódban $d_{\\min}\\le2$.' },
          ],
        },
        explain: `$$\\mathbf h_2\\oplus\\mathbf h_3\\oplus\\mathbf h_5\\oplus\\mathbf h_6\\oplus\\mathbf h_7=\\mathbf 0\\ \\text{ és }\\ \\bigoplus_{i=1}^7\\mathbf h_i=\\mathbf 0\\ \\Rightarrow\\ \\mathbf h_1\\oplus\\mathbf h_4=\\mathbf 0$$

Két egyforma oszlop: az 1. és a 4. bit hibája ugyanazt a szindrómát adja, ellentmondás. (A Hamming-kód súlyai csak 0, 3, 4, 7 lehetnek, 5 nem.)`,
      },
      {
        id: 'b',
        prompt: 'b) Legfeljebb mekkora a kódtávolság, ha a kód szisztematikus?',
        hints: ['A $d_{\\min}=3$ az előző lépés szerint kizárt. Elérhető-e a 2?'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a naiv Singleton-korlát ($n-k+1=4$). Csak felső becslés, itt nem érhető el: (7,4) lineáris kód legfeljebb 3-at tud, és ez a kódszó még azt sem engedi.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'A (7,4) Hamming-kód $d_{\\min}=3$-at tud, de abban nincs 5 súlyú kódszó: a 0110111-ből $\\mathbf h_1=\\mathbf h_4$ következne.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez a 0110111 súlya, csak felső korlát. A $d_{\\min}$ a legkisebb nem nulla súly, és $d_{\\min}=3$ sem lehetséges.' },
        ],
        explain: `$d_{\\min}\\le2$, és a 2 elérhető. Példa: $\\mathbf G$ sorai 1000111, 0100110, 0010001, 0001111; a 0110 kódszava $0100110\\oplus0010001=0110111$, a legkisebb nem nulla súly 2. A gép szerint a 0110111-et tartalmazó 512 szisztematikus kód közül egyiknek sincs 2-nél nagyobb $d_{\\min}$-je.`,
      },
      {
        id: 'Gsys',
        prompt: 'b) Melyik szisztematikus $\\mathbf G$ mutatja, hogy $d_{\\min}=2$ elérhető (a 0110111 kódszó, és $d_{\\min}=2$)?',
        hints: ['Mindegyiknél számold ki a 0110 üzenet kódszavát ($\\mathbf g_2\\oplus\\mathbf g_3$), és nézd meg a sorok súlyát.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sorai: 1000111, 0100110, 0010001, 0001111', correct: true },
            { text: 'Sorai: 1000011, 0100101, 0010110, 0001111', why: 'Ez a Hamming(7,4) kód, $d_{\\min}=3$, de a 0110 kódszava $0100101\\oplus0010110=0110011$: a 0110111 nincs benne.' },
            { text: 'Sorai: 1000111, 0100110, 0010001, 0001000', why: 'A 0110111 benne van, de a 4. sor (0001000) súlya 1, így $d_{\\min}=1$.' },
            { text: 'Sorai: 0110111, 1001000, 0000110, 0000011', why: 'A 0110111 benne van és $d_{\\min}=2$, de nem szisztematikus: az eleje nem $\\mathbf I_4$ (az 1. és 4. bit mindig egyezik). Ez a c) részre jó példa.' },
          ],
        },
        explain: 'A 0110 kódszava $0110\\,|\\,110\\oplus001=0110\\,|\\,111$, a legkisebb nem nulla súly 2. A nem szisztematikus esetre példa a sorokkal 0110111, 1001000, 0000110, 0000011.',
      },
      {
        id: 'c',
        prompt: 'c) Legfeljebb mekkora a kódtávolság, ha a kód nem szisztematikus?',
        hints: ['Használta-e az érvelés (az $\\mathbf H$ oszlopairól) a szisztematikus alakot?'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'A „$d_{\\min}\\le w(0110111)=5$” csábító, de csak felső korlát, és nem érhető el. Az $\\mathbf H$-oszlopos érv nem használta a szisztematikusságot: itt is $d_{\\min}\\le2$.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A Singleton-korlát ($n-k+1=4$) nem éles. A szisztematikusság nem változtat a kódtávolságon: itt is $d_{\\min}\\le2$.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'A $d_{\\min}=3$-at a 0110111 kódszó kizárja ($\\mathbf h_1=\\mathbf h_4$ következne), akár szisztematikus a kód, akár nem.' },
        ],
        explain: 'Az ellentmondás ($\\mathbf h_1=\\mathbf h_4$) csak $\\mathbf H$ oszlopait használta, a szisztematikusságot nem: c)-ben is $d_{\\min}\\le2$. A szisztematikusság nem változtat a kódtávolságon, mert oszlopcserével bármely lineáris kód szisztematikussá tehető, a súlyok nem változnak. (Gép: 883 nem szisztematikus kód, legnagyobb $d_{\\min}=2$.)',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $2^4=16$ kódszó, $7-4=3$ bites szindróma |
| b) | $d_{\\min}\\le2$ (példa: sorok 1000111, 0100110, 0010001, 0001111) |
| c) | $d_{\\min}\\le2$ (példa: sorok 0110111, 1001000, 0000110, 0000011) |

**Csapda:** a naiv Singleton-korlát ($n-k+1=4$) és a kódszósúly (5) egyike sem érhető el. $d_{\\min}=3$-hoz $\\mathbf H$ oszlopai a 7 nem nulla vektor lennének, ezek összege 0, és a 0110111-ből $\\mathbf h_1=\\mathbf h_4$ következne.`,
  },

  // ------------------------------------------------------------------ 5. (8,3) kód három kódszóból
  {
    id: 'v26_c5',
    exam: 'PZH 2026.05.26/1',
    topic: 'v26_kod',
    title: '(8,3) kód három kódszóból, szindróma-dekódolás',
    source: 'PZH 2026.05.26, 1. feladat (5 pont); a 2026.12.14-i elővizsga (6,3)-as feladatának legközelebbi rokona',
    statement: `Albert nagyon biztonságos kódja egy (8, 3) paraméterű lineáris blokk kód. A kódról tudjuk, hogy az 100 | 011 | 010 üzeneteket sorrendben az (11010001 | 11100100 | 10111110) kódszavak kódolják. Amikor megfigyeli a csatorna kimenetét, akkor a következő vett szót látja: (10110101). Az Ön feladata, hogy megmondja, hogy mi volt a legvalószínűbb küldött kódszó. Ehhez az alábbi részfeladatokat kell sorban megoldania:

- a) Írjon fel egy generátormátrixot, ami 3 bites üzenetekből létrehozza a fenti kód kódszavait!
- b) Szisztematikus a fenti generátormátrix? Ha nem, tegye azzá!
- c) A generátormátrix alapján írja fel a paritásellenőrző mátrixot vagy annak transzponáltját!
- d) A kódszavak halmaza VAGY a paritásellenőrző mátrix alapján mondja meg, hány bithibát képes a kód biztosan javítani!
- e) Számítsa ki a vett szóhoz tartozó szindrómavektort és mondja meg, hogy mi a legvalószínűbb küldött kódszó!

Jelölés: $\\mathbf c(\\mathbf u)=\\mathbf u\\mathbf G$ (mod 2), $\\mathbf g_i$ a $\\mathbf G$ $i$-edik sora, $\\mathbf G_{\\mathrm{sz}}=[\\mathbf I_3\\mid\\mathbf B]$, $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$, $\\mathbf v=10110101$, $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$.`,
    start: `Sorban haladj, minden rész a következőre épül.

- a) $\\mathbf G$ $i$-edik sora az $i$-edik egységüzenet (100, 010, 001) kódszava. A 001-é nincs megadva, de $001=011\\oplus010$, és a kód lineáris.
- b) Ha az első 3 oszlop nem $\\mathbf I_3$, **sorműveletekkel** (sorcsere, sorok XOR-ja) keress 100-val, 010-val, 001-gyel kezdődő kódszavakat.
- c) $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$, $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$, alul $\\mathbf I_5$.
- d) $d_{\\min}$ = legkisebb nem nulla súly (írd fel a 8 kódszót).
- e) Szindróma = a $\\mathbf v$ egyeseinek megfelelő $\\mathbf H^{\\mathsf T}$-sorok XOR-ja; ha egy sorral egyezik, ott a hiba.`,
    steps: [
      {
        id: 'g3',
        prompt: 'a) A $\\mathbf G$ sorai legyenek az egységüzenetek kódszavai: $\\mathbf g_1=\\mathbf c(100)$, $\\mathbf g_2=\\mathbf c(010)$, $\\mathbf g_3=\\mathbf c(001)$. Mi a $\\mathbf g_3$?',
        hints: [
          'A 001 kódszava nincs megadva. Linearitás: $001=011\\oplus010$.',
          '$\\mathbf g_3=\\mathbf c(011)\\oplus\\mathbf c(010)=11100100\\oplus10111110$',
        ],
        expected: { kind: 'term', accept: ['01011010'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11100100'] }, msg: 'Ez a 011 kódszava, nem a 001-é. A harmadik sor $\\mathbf c(011)\\oplus\\mathbf c(010)$.' },
          { when: { kind: 'term', accept: ['00110101'] }, msg: 'Ez $\\mathbf c(011)\\oplus\\mathbf c(100)$, vagyis a 111 kódszava. A 001-hez a 010-t kell „levonni” (XOR) a 011-ből.' },
        ],
        explain: `**Képlet:** $\\mathbf g_3=\\mathbf c(011)\\oplus\\mathbf c(010)$

**Behelyettesítés:** $11100100\\oplus10111110$

**Számolva:** $\\mathbf g_3=01011010$, így

| $\\mathbf u$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $\\mathbf c=\\mathbf u\\mathbf G$ | 00000000 | 01011010 | 10111110 | 11100100 | 11010001 | 10001011 | 01101111 | 00110101 |
| $w(\\mathbf c)$ | 0 | 4 | 6 | 4 | 4 | 4 | 6 | 4 |`,
      },
      {
        id: 'szisz',
        prompt: 'b) Szisztematikus-e a $\\mathbf G$ (sorai 11010001, 10111110, 01011010)?',
        hints: ['Szisztematikus: $\\mathbf G=[\\mathbf I_3\\mid\\mathbf B]$, az első 3 oszlop egységmátrix.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: az első 3 oszlop nem $\\mathbf I_3$', correct: true },
            { text: 'Igen, mert a kód lineáris', why: 'A linearitás nem jelenti a szisztematikus alakot. Szisztematikus akkor, ha a kódszó első 3 bitje maga az üzenet, itt pl. a 100 kódszava 110-val kezdődik.' },
            { text: 'Igen, mert minden sor más', why: 'A különböző sorok csak azt biztosítják, hogy a mátrix generátor lehet. Szisztematikushoz az első 3 oszlopnak egységmátrixnak kell lennie.' },
            { text: 'Nem dönthető el $\\mathbf H$ nélkül', why: 'Közvetlenül $\\mathbf G$-ből látszik: az első 3 oszlop 110, 101, 010, ez nem $\\mathbf I_3$.' },
          ],
        },
        explain: 'Az első három oszlop (soronként 110, 101, 010) nem egységmátrix, tehát nem szisztematikus. Szisztematikussá sorműveletekkel tehető.',
      },
      {
        id: 'muvelet',
        prompt: 'b) Milyen műveletekkel szabad szisztematikussá tenni?',
        hints: ['Melyik művelet hagyja változatlanul a kódszavak halmazát és a bitek sorrendjét?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sorcsere és sorok XOR-ja', correct: true },
            { text: 'Oszlopcsere is, ha kell', why: 'Az oszlopcsere átrendezi a biteket: más kódot kapnál, és a $\\mathbf v$ szindrómája mást jelentene. Itt elég a sorművelet.' },
            { text: 'Bármely sor tetszőleges bitjének átírása', why: 'Ez megváltoztatja a kódszavakat. Csak olyan művelet jó, amely a kódszavak halmazát nem változtatja (sorok XOR-ja kódszót ad).' },
            { text: 'Csak sorcsere', why: 'Sorcserével itt nem jön ki az $\\mathbf I_3$ (az első oszlopokban 110, 101, 010 áll). Sorok XOR-ja is kell, az sem változtat a kódon.' },
          ],
        },
        explain: 'Sorcsere és sorösszeadás (XOR) után a sorok továbbra is a kód kódszavai, és együtt ugyanazt a 8 kódszót generálják. Csak az üzenet–kódszó párosítás változik.',
      },
      {
        id: 'Gsz',
        prompt: 'b) Add meg a $\\mathbf G_{\\mathrm{sz}}=[\\mathbf I_3\\mid\\mathbf B]$-t soronként, egymás után (3 sor × 8 bit)!',
        hints: [
          'Keresd meg a kódszótáblázatban azokat a kódszavakat, amelyek 100-val, 010-val, 001-gyel kezdődnek.',
          '$\\mathbf g\'_1=\\mathbf g_1\\oplus\\mathbf g_3$, $\\mathbf g\'_2=\\mathbf g_3$, $\\mathbf g\'_3=\\mathbf g_1\\oplus\\mathbf g_2\\oplus\\mathbf g_3$',
        ],
        expected: { kind: 'term', accept: ['100010110101101000110101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['110100011011111001011010'] }, msg: 'Ez az eredeti, nem szisztematikus $\\mathbf G$. Az első 3 oszlopnak 100, 010, 001-nek kell lennie.' },
        ],
        explain: `**Képlet:** $\\mathbf g'_1=\\mathbf g_1\\oplus\\mathbf g_3$, $\\mathbf g'_2=\\mathbf g_3$, $\\mathbf g'_3=\\mathbf g_1\\oplus\\mathbf g_2\\oplus\\mathbf g_3$

**Számolva:** $\\mathbf g'_1=10001011$, $\\mathbf g'_2=01011010$, $\\mathbf g'_3=01101111\\oplus01011010=00110101$

$$\\mathbf G_{\\mathrm{sz}}=\\begin{bmatrix}1&0&0&0&1&0&1&1\\\\0&1&0&1&1&0&1&0\\\\0&0&1&1&0&1&0&1\\end{bmatrix},\\qquad \\mathbf B\\text{ sorai: }01011,\\ 11010,\\ 10101$$

Ugyanaz a 8 kódszó, csak $\\mathbf G_{\\mathrm{sz}}$-nél a kódszó első 3 bitje az üzenet.`,
      },
      {
        id: 'H',
        prompt: 'c) Add meg $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$-öt soronként (5 sor × 8 bit), vagy $\\mathbf H^{\\mathsf T}$-t (8 sor × 5 bit)!',
        hints: [
          '$\\mathbf B$ sorai: 01011, 11010, 10101. $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$ három sora, alatta $\\mathbf I_5$.',
          '$\\mathbf H$ $j$-edik sora: $\\mathbf B$ $j$-edik oszlopa (3 bit), utána $\\mathbf I_5$ $j$-edik sora. Első sor: 011 | 10000.',
        ],
        expected: { kind: 'term', accept: ['0111000011001000001001001100001010100001', '0101111010101011000001000001000001000001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1000001000001000001000001010111101010101'] }, msg: 'Fordított sorrend: $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$ esetén $\\mathbf H^{\\mathsf T}$-ban $\\mathbf B$ kerül **felülre**, $\\mathbf I_5$ alulra.' },
        ],
        explain: `**Képlet:** $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_5]$, $\\mathbf H^{\\mathsf T}=\\begin{bmatrix}\\mathbf B\\\\\\mathbf I_5\\end{bmatrix}$

$$\\mathbf H=\\begin{bmatrix}0&1&1&1&0&0&0&0\\\\1&1&0&0&1&0&0&0\\\\0&0&1&0&0&1&0&0\\\\1&1&0&0&0&0&1&0\\\\1&0&1&0&0&0&0&1\\end{bmatrix}$$

$\\mathbf H^{\\mathsf T}$ sorai: 01011, 11010, 10101, 10000, 01000, 00100, 00010, 00001. Ellenőrzés: mind a 8 kódszó szindrómája 00000.`,
      },
      {
        id: 'dmin',
        prompt: 'd) Mennyi a kód $d_{\\min}$ kódtávolsága?',
        hints: ['Lineáris kód: a legkisebb nem nulla súly. A súlyok: 4, 6, 4, 4, 4, 6, 4.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez a legnagyobb súly. A $d_{\\min}$ a **legkisebb** nem nulla súly.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A csupa nulla kódszót ki kell hagyni: a nem nulla kódszavak legkisebb súlya kell.' },
        ],
        explain: `**Képlet:** $d_{\\min}=\\min_{\\mathbf c\\ne\\mathbf 0}w(\\mathbf c)$

**Behelyettesítés:** $w\\mapsto4,6,4,4,4,6,4$

**Számolva:** $d_{\\min}=4$. $\\mathbf H$-ból ugyanez: a 8 oszlop különböző és nem nulla, és semelyik három összege sem 0.`,
      },
      {
        id: 't',
        prompt: 'd) Hány bithibát javít biztosan a kód?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$', '$\\lfloor(4-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: '$d_{\\min}/2=2$-t számoltál. Két hibánál a vett szó két kódszó között félúton is lehet: $t=\\lfloor(4-1)/2\\rfloor=1$.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez az **észlelhető** hibák száma ($d_{\\min}-1$). Javítani $\\lfloor3/2\\rfloor=1$ hibát lehet.' },
        ],
        explain: `**Képlet:** $t=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}\\mapsto4$

**Számolva:** $t=\\lfloor1{,}5\\rfloor=1$ (észlelni 3 hibát tud).`,
      },
      {
        id: 's',
        prompt: 'e) Mennyi a $\\mathbf v=10110101$ szindrómája, $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$? (5 bit)',
        hints: [
          '$\\mathbf v$ egyesei az 1., 3., 4., 6., 8. helyen: ezeknek a $\\mathbf H^{\\mathsf T}$-soroknak az XOR-ja.',
          '$01011\\oplus10101\\oplus10000\\oplus00100\\oplus00001$',
        ],
        expected: { kind: 'term', accept: ['01011'] },
        mistakes: [
          { when: { kind: 'term', accept: ['01010'] }, msg: 'Kimaradt a 8. bit sora (00001): $\\mathbf v$ utolsó bitje is 1-es.' },
          { when: { kind: 'term', accept: ['01111'] }, msg: 'Kimaradt a 6. bit sora (00100).' },
          { when: { kind: 'term', accept: ['00000'] }, msg: 'A nulla szindróma azt jelentené, hogy $\\mathbf v$ kódszó, de 10110101 nincs a 8 kódszó között. Számold újra.' },
        ],
        explain: `**Képlet:** $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}=\\mathbf h_1\\oplus\\mathbf h_3\\oplus\\mathbf h_4\\oplus\\mathbf h_6\\oplus\\mathbf h_8$

**Behelyettesítés:** $01011\\oplus10101\\oplus10000\\oplus00100\\oplus00001$

**Számolva:** $11110$, $01110$, $01010$, $01011$: $\\mathbf s=01011\\ne\\mathbf 0$, hiba történt.`,
      },
      {
        id: 'hely',
        prompt: 'e) Hányadik bit hibás?',
        hints: ['Egy hibánál a szindróma pontosan $\\mathbf H^{\\mathsf T}$ valamelyik sora. Melyikkel egyezik a 01011?'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11, unit: '' }, msg: 'A szindróma nem a hiba helyének bináris sorszáma ($01011_2=11$). Azt kell nézni, $\\mathbf H^{\\mathsf T}$ melyik sorával egyezik.' },
        ],
        explain: 'A $\\mathbf s=01011$ éppen $\\mathbf H^{\\mathsf T}$ 1. sora: egyetlen hiba, az 1. bitben. Javítás: $\\hat{\\mathbf c}=\\mathbf v\\oplus10000000$.',
      },
      {
        id: 'chat',
        prompt: 'e) Mi a legvalószínűbb küldött kódszó? (8 bit)',
        hints: ['$\\hat{\\mathbf c}=\\mathbf v\\oplus10000000$'],
        expected: { kind: 'term', accept: ['00110101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['111'] }, msg: 'Ez az eredeti $\\mathbf G$ szerinti üzenet. A kérdés a **kódszó** (8 bit).' },
          { when: { kind: 'term', accept: ['001'] }, msg: 'Ez a $\\mathbf G_{\\mathrm{sz}}$ szerinti üzenet. A kérdés a **kódszó** (8 bit).' },
          { when: { kind: 'term', accept: ['10110100'] }, msg: 'Az utolsó bitet fordítottad. A szindróma $\\mathbf H^{\\mathsf T}$ **1.** sorával egyezik, tehát az 1. bit hibás.' },
        ],
        explain: `**Képlet:** $\\hat{\\mathbf c}=\\mathbf v\\oplus\\mathbf e$, $\\mathbf e=10000000$

**Számolva:** $\\hat{\\mathbf c}=00110101$ (az eredeti $\\mathbf G$-vel a 111, $\\mathbf G_{\\mathrm{sz}}$-sel a 001 üzenet kódszava). Távolságokkal ellenőrizve: $d(\\mathbf v,\\mathbf c)$ a 8 kódszóra 1, 3, 3, 3, 5, 5, 5, 7, egyetlen kódszó van 1 távolságra.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) $\\mathbf G$ | 11010001, 10111110, 01011010 |
| b) $\\mathbf G_{\\mathrm{sz}}$ | nem szisztematikus; 10001011, 01011010, 00110101 |
| c) $\\mathbf H$ | 01110000, 11001000, 00100100, 11000010, 10100001 |
| d) | $d_{\\min}=4$: 1 hibát javít (3-at jelez) |
| e) | $\\mathbf s=01011$ = $\\mathbf H^{\\mathsf T}$ 1. sora, $\\hat{\\mathbf c}=00110101$ |

**Csapda:** a $\\mathbf G$ 3. sora nem a 011 kódszava, hanem $\\mathbf c(011)\\oplus\\mathbf c(010)$; szisztematikussá csak sorművelettel (oszlopcsere nem); a kérdés a kódszó, nem az üzenet.`,
  },

  // ------------------------------------------------------------------ 6. Huffman, legfeljebb 3 azonos bit
  {
    id: 'v26_c6',
    exam: '2024.06.21/3',
    topic: 'v26_kod',
    title: 'Huffman-kód, legfeljebb 3 azonos bit egymás után',
    source: '2024.06.21 (2024 tavasz, 3. vizsga), 3. feladat (3 pont); szó szerint ugyanez: 2025.06.06, 3. feladat',
    statement: `Egy diszkrét, memóriamentes információ-forrás az {A, B, C, D} szimbólumkészletéből pontosan 10000 szimbólumot bocsát ki másodpercenként. A négy szimbólum (azaz A, B, C és D) előfordulási valószínűsége rendre 50 %, 25 %, 12,5 % és 12,5 %.

- a) Számítsa ki, hogy Huffman-kódolás esetén másodpercenként várhatóan hány bit érkezik így a forrásból!
- b) Mennyire közelíti meg az így konstruált kód a veszteségmentes kódolással elérhető bitsebesség alsó határát?
- c) A rendszere a szinkronizáció miatt megköveteli, hogy ne küldjön háromnál több egyforma bitértéket egymás után. Tervezzen olyan legtömörebb prefixmentes kódot a forráshoz, amellyel garantálni tudja ezt a kritériumot!

Jelölés: $p_i$ valószínűség, $l_i$ kódszóhossz [bit], $\\bar L=\\sum p_il_i$ [bit/szimbólum], $H=-\\sum p_i\\operatorname{ld}p_i$ [bit/szimbólum], $r=10\\,000\\ \\mathrm{1/s}$ szimbólumsebesség, $R$ bitsebesség [bit/s].`,
    start: `- a) Építsd fel a Huffman-fát (mindig a két legkisebbet vond össze), olvasd le a hosszakat, $\\bar L=\\sum p_il_i$, és $R=r\\,\\bar L$.
- b) Az alsó határ az entrópia: $R_{\\min}=r\\,H$. Itt minden valószínűség 2 hatványa: figyeld meg, mi következik ebből.
- c) A futáshossz-korlát a kódszavak **határán** is érvényes (ismétlődő szimbólumok!). Gondold meg, lehet-e csupa egyforma bitből álló kódszó, és hány 2 bites kódszó marad.`,
    steps: [
      {
        id: 'lbar',
        prompt: 'a) Mennyi a Huffman-kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: [
          'Összevonás: C+D $=0{,}25$; ez + B $=0{,}5$; ez + A $=1$. Hosszak: A 1, B 2, C 3, D 3 bit.',
          '$\\bar L=0{,}5\\cdot1+0{,}25\\cdot2+0{,}125\\cdot3+0{,}125\\cdot3$',
        ],
        expected: { kind: 'number', value: 1.75, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez a fix hosszú kód (4 szimbólum, 2 bit). A Huffman-kód a gyakori A-nak 1 bitet ad: 1, 2, 3, 3 bit.' },
          { when: { kind: 'number', value: 2.25, unit: 'bit' }, msg: 'Ez a c) rész futáshossz-korlátos kódjáé. A sima Huffman-kód hosszai 1, 2, 3, 3.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_ip_il_i$

**Behelyettesítés:** $p_i\\mapsto0{,}5;\\ 0{,}25;\\ 0{,}125;\\ 0{,}125$, $l_i\\mapsto1;\\ 2;\\ 3;\\ 3$

**Számolva:** $\\bar L=0{,}5+0{,}5+0{,}375+0{,}375=1{,}75$ bit/szimbólum (A = 0, B = 10, C = 110, D = 111).`,
      },
      {
        id: 'R',
        prompt: 'a) Hány bit érkezik másodpercenként?',
        placeholder: 'bit/s',
        hints: ['$R=r\\,\\bar L$', '$10\\,000\\cdot1{,}75$'],
        expected: { kind: 'number', value: 17500, unit: 'bit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 20000, unit: 'bit/s' }, msg: 'Fix 2 bites kóddal számoltál. Huffman-kóddal $\\bar L=1{,}75$ bit: $R=17\\,500$ bit/s.' },
          { when: { kind: 'number', value: 10000, unit: 'bit/s' }, msg: 'Ez a szimbólumsebesség. Szorozni kell az átlagos kódszóhosszal (1,75 bit).' },
        ],
        explain: `**Képlet:** $R=r\\,\\bar L$

**Behelyettesítés:** $r\\mapsto10\\,000\\ \\mathrm{1/s}$, $\\bar L\\mapsto1{,}75\\ \\mathrm{bit}$

**Számolva:** $R=17\\,500\\ \\mathrm{bit/s}$.`,
      },
      {
        id: 'H',
        prompt: 'b) Mennyi a forrás entrópiája (az átlagos hossz alsó határa)?',
        placeholder: 'bit',
        hints: ['$H=-\\sum p_i\\operatorname{ld}p_i$', '$0{,}5\\cdot1+0{,}25\\cdot2+2\\cdot0{,}125\\cdot3$'],
        expected: { kind: 'number', value: 1.75, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez $\\operatorname{ld}4$, a négy egyforma valószínűségű szimbólum entrópiája. Súlyozni kell: $\\sum p_i\\operatorname{ld}(1/p_i)$.' },
        ],
        explain: `**Képlet:** $H=-\\sum_ip_i\\operatorname{ld}p_i$

**Behelyettesítés:** $\\operatorname{ld}(1/p_i)\\mapsto1;\\ 2;\\ 3;\\ 3$

**Számolva:** $H=1{,}75$ bit/szimbólum, $R_{\\min}=r\\,H=17\\,500$ bit/s. Minden $p_i$ 2 egész kitevős hatványa, ezért $l_i=-\\operatorname{ld}p_i$ pontosan teljesül.`,
      },
      {
        id: 'eta',
        prompt: 'b) Hány százalékos a Huffman-kód hatásfoka ($H/\\bar L$)?',
        placeholder: '%',
        hints: ['$\\eta=H/\\bar L$', '$1{,}75/1{,}75$'],
        expected: { kind: 'number', value: 100, unit: '%', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 77.8, unit: '%' }, msg: 'Ez a c) rész kódjának hatásfoka ($1{,}75/2{,}25$). A Huffman-kódra $\\bar L=H$.' },
        ],
        explain: `**Képlet:** $\\eta=H/\\bar L$

**Behelyettesítés:** $H\\mapsto1{,}75$, $\\bar L\\mapsto1{,}75$

**Számolva:** $\\eta=100\\,\\%$: a Huffman-kód pontosan eléri az alsó határt, 17 500 bit/s-ot.`,
      },
      {
        id: 'csupa',
        prompt: 'c) Miért nem lehet csupa egyforma bitből álló kódszó (pl. 0, 11)?',
        hints: ['Mi történik, ha ugyanaz a szimbólum többször jön egymás után?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ismételve tetszőleges hosszú futás jön ki (AAAA = 0000)', correct: true },
            { text: 'Mert a kód akkor nem prefixmentes', why: 'A 0, 10, 110, 111 prefixmentes, és van benne csupa 0 (A) és csupa 1 (D) kódszó. A baj a futás: AAAA = 0000, DD = 111111.' },
            { text: 'Mert a Kraft-összeg 1 fölé menne', why: 'A Kraft-összeg a hosszakon múlik, nem a bitértékeken. A baj az ismétlés: AAAA = 0000 négy egyforma bit.' },
            { text: 'Lehet, ha legfeljebb 3 bites', why: 'Egy 1 bites 0 is elég: AAAA = 0000 már négy 0. Csupa egyforma bitű kódszó semmilyen hosszon nem lehet.' },
          ],
        },
        explain: 'Csupa egyforma bitű kódszót ismételve (AAAA = 0000, DD = 111111) bármilyen hosszú futás kijöhet. Ezért minden kódszó legalább 2 bites, és 2 bites kódszó csak a 01 és a 10 lehet: a legjobb hosszkészlet 2, 2, 3, 3.',
      },
      {
        id: 'kod',
        prompt: 'c) Melyik kód a legtömörebb prefixmentes kód, amellyel sehol (a kódszavak határán sem) nincs 3-nál több egyforma bit egymás után? (A, B, C, D sorrendben)',
        hints: ['Ellenőrizd a csatlakozásokat is: egy kódszó vége + a következő eleje. Pl. A = 01 és D = 1110 egymás után?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '01, 10, 001, 110', correct: true },
            { text: '0, 10, 110, 1110', why: 'A = 0 csupa egyforma bit: AAAA = 0000. (A D = 1110 után a 0 még rontja is.)' },
            { text: '01, 10, 110, 1110', why: 'Egyenként jók, de a határon: AD = 01|1110 = 011110, négy 1-es egymás után.' },
            { text: '01, 10, 0010, 1101', why: 'A futáskorlátot betartja, de nem a legtömörebb: $\\bar L=2{,}5$ bit, míg a 01, 10, 001, 110 csak 2,25 bit.' },
          ],
        },
        explain: 'A = 01, B = 10, C = 001, D = 110 prefixmentes. A határon a leghosszabb futás 0-ra $1+2=3$ (10 vagy 110 vége + 001 eleje), 1-re $1+2=3$ (01 vagy 001 vége + 110 eleje). Gépi keresés: minden legfeljebb 5 bites, 4 szavas prefix kód közül csak ez éri el a 2,25 bitet.',
      },
      {
        id: 'R2',
        prompt: 'c) Hány bit/s jön ezzel a kóddal (01, 10, 001, 110)?',
        placeholder: 'bit/s',
        hints: ['$\\bar L\\,\'=0{,}5\\cdot2+0{,}25\\cdot2+0{,}125\\cdot3+0{,}125\\cdot3$', '$R\'=r\\,\\bar L\\,\'$'],
        expected: { kind: 'number', value: 22500, unit: 'bit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 17500, unit: 'bit/s' }, msg: 'Ez a Huffman-kódé. Az új kód hosszai 2, 2, 3, 3: $\\bar L\\,\'=2{,}25$ bit.' },
          { when: { kind: 'number', value: 25000, unit: 'bit/s' }, msg: 'Súlyozás nélkül átlagoltad a hosszakat ($(2+2+3+3)/4=2{,}5$). A valószínűségekkel kell súlyozni: $\\bar L\\,\'=2{,}25$ bit.' },
        ],
        explain: `**Képlet:** $R'=r\\,\\bar L\\,'$

**Behelyettesítés:** $\\bar L\\,'=1+0{,}5+0{,}375+0{,}375=2{,}25\\ \\mathrm{bit}$, $r\\mapsto10\\,000\\ \\mathrm{1/s}$

**Számolva:** $R'=22\\,500\\ \\mathrm{bit/s}$, hatásfoka $1{,}75/2{,}25=77{,}8\\,\\%$.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | A = 0, B = 10, C = 110, D = 111; $\\bar L=1{,}75$ bit, 17 500 bit/s |
| b) | $H=1{,}75$ bit, alsó határ 17 500 bit/s: pontosan eléri (100 %) |
| c) | A = 01, B = 10, C = 001, D = 110; $\\bar L=2{,}25$ bit, 22 500 bit/s (77,8 %) |

**Csapda:** a futáskorlát a kódszavak **határán** is kell (A = 01, D = 1110: AD = 011110). Csupa egyforma bitű kódszó tilos, 2 bites csak a 01 és a 10.`,
  },

  // ------------------------------------------------------------------ 7. összes Huffman-kód
  {
    id: 'v26_c7',
    exam: '2025.06.13/3',
    topic: 'v26_kod',
    title: 'Az összes Huffman-kód, nem prefixmentes kód',
    source: '2025.06.13, 3. feladat (2 pont)',
    statement: `Egy diszkrét, memóriamentes információforrás szimbólumkészlete az $A$, $B$, $C$ és $D$ szimbólumokból áll. A négy szimbólum előfordulási gyakorisága rendre 0,15, 0,2, 0,55 és 0,1.

- a) Adja meg a forráshoz tervezhető összes Huffman-kódot! Kódoljon szimbólumonként!
- b) Tervezhető-e a forráshoz szimbólumonkénti kódolás esetén tömörebb (de még mindig egyértelműen dekódolható) nem prefixmentes kód az előző feladatban megtervezett Huffman-kódhoz képest?

Jelölés: $p_i$ valószínűség, $l_i$ kódszóhossz [bit], $\\bar L=\\sum p_il_i$ [bit/szimbólum], $H=-\\sum p_i\\operatorname{ld}p_i$ [bit/szimbólum].`,
    start: `- a) Mindig a két legkisebbet vond össze; nézd meg, van-e holtverseny (ha nincs, a fa alakja és a hosszak egyértelműek). Az „összes” kód ezután abból jön, hogy minden összevonásnál szabadon dönthető, melyik ág kapja a 0-t.
- b) A McMillan-egyenlőtlenség minden egyértelműen dekódolható kódra érvényes, nem csak a prefixmentesekre: $\\sum2^{-l_i}\\le1$.`,
    steps: [
      {
        id: 'elso',
        prompt: 'a) Melyik az első összevonás?',
        hints: ['A két legkisebb valószínűségű szimbólum: rendezd sorba 0,15; 0,2; 0,55; 0,1.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'D (0,1) + A (0,15) = 0,25', correct: true },
            { text: 'A (0,15) + B (0,2) = 0,35', why: 'A D (0,1) a legkisebb, annak mindenképp benne kell lennie. A két legkisebb a D és az A.' },
            { text: 'D (0,1) + B (0,2) = 0,3', why: 'A második legkisebb az A (0,15), nem a B (0,2).' },
            { text: 'C (0,55) + D (0,1) = 0,65', why: 'A Huffman-eljárás mindig a két **legkisebbet** vonja össze; a C a legnagyobb.' },
          ],
        },
        explain: '(1) D + A $=0{,}25$; (2) B 0,2 + 0,25 $=0{,}45$; (3) 0,45 + C 0,55 $=1$. Holtverseny egyik lépésben sincs ($0{,}2<0{,}25$, $0{,}45<0{,}55$), ezért a hosszak egyértelműek: $l_C=1$, $l_B=2$, $l_A=l_D=3$.',
      },
      {
        id: 'lbar',
        prompt: 'a) Mennyi az átlagos kódszóhossz?',
        placeholder: 'bit',
        hints: ['Hosszak: A 3, B 2, C 1, D 3.', '$\\bar L=0{,}15\\cdot3+0{,}2\\cdot2+0{,}55\\cdot1+0{,}1\\cdot3$'],
        expected: { kind: 'number', value: 1.7, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez a fix 2 bites kód. A Huffman-kód a C-nek (0,55) 1 bitet ad.' },
          { when: { kind: 'number', value: 2.25, unit: 'bit' }, msg: 'Súlyozás nélkül átlagoltad a hosszakat ($(3+2+1+3)/4$). A valószínűségekkel kell súlyozni.' },
          { when: { kind: 'number', value: 1.6815, unit: 'bit' }, msg: 'Ez az entrópia, az alsó korlát. Az átlagos hossz $\\sum p_il_i=1{,}7$ bit.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_ip_il_i$

**Behelyettesítés:** $p_i\\mapsto0{,}15;\\ 0{,}2;\\ 0{,}55;\\ 0{,}1$, $l_i\\mapsto3;\\ 2;\\ 1;\\ 3$

**Számolva:** $\\bar L=0{,}45+0{,}4+0{,}55+0{,}3=1{,}7$ bit/szimbólum ($H=1{,}68$ bit, hatásfok 98,9 %).`,
      },
      {
        id: 'db',
        prompt: 'a) Hány különböző Huffman-kód van?',
        hints: ['Három összevonás van, mindegyiknél két ág. Hányféleképpen címkézhető 0/1-gyel?'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A kérdés az **összes** Huffman-kód: minden összevonásnál felcserélhető a 0 és az 1, és ez mindig új kódot ad.' },
          { when: { kind: 'number', value: 24, unit: '' }, msg: 'Ez a 4 szimbólum összes sorrendje ($4!$). A hosszak rögzítettek (C 1, B 2, A és D 3), csak a 0/1 címkék cserélhetők: $2^3$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Nem csak a gyökérnél cserélhető a 0 és az 1: mindhárom összevonásnál, $2^3=8$.' },
        ],
        explain: `**Képlet:** $2^{\\text{összevonások száma}}$

**Számolva:** $2^3=8$ kód:

| | 1. | 2. | 3. | 4. | 5. | 6. | 7. | 8. |
|---|---|---|---|---|---|---|---|---|
| A | 110 | 111 | 100 | 101 | 010 | 011 | 000 | 001 |
| B | 10 | 10 | 11 | 11 | 00 | 00 | 01 | 01 |
| C | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| D | 111 | 110 | 101 | 100 | 011 | 010 | 001 | 000 |

Géppel: ez a 8 egyben az összes 3, 2, 1, 3 hosszú prefix kód.`,
      },
      {
        id: 'melyik',
        prompt: 'a) Melyik Huffman-kód a forráshoz? (A, B, C, D sorrendben)',
        hints: ['A hosszaknak 3, 2, 1, 3-nak kell lenniük, és a kódnak prefixmentesnek.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '011, 00, 1, 010', correct: true },
            { text: '10, 110, 0, 111', why: 'A B gyakoribb (0,2), mint az A (0,15), mégis hosszabb kódszót kapott: $\\bar L=1{,}75$ bit. A Huffman-fában az A és a D a legmélyebb.' },
            { text: '011, 01, 1, 010', why: 'Nem prefixmentes: a B = 01 eleje az A = 011-nek és a D = 010-nak is.' },
            { text: '00, 01, 10, 11', why: 'Ez fix hosszú kód, $\\bar L=2$ bit. A Huffman-kód a C-nek (0,55) 1 bitet ad.' },
          ],
        },
        explain: 'A 011, 00, 1, 010 a 8 közül a 6. (a gyökérnél a C kapta az 1-et, a következő ágnál a B a 0-t, az utolsónál a D a 0-t). Hosszai 3, 2, 1, 3, prefixmentes.',
      },
      {
        id: 'kraft',
        prompt: 'b) Mennyi a Huffman-hosszak Kraft-összege, $\\sum2^{-l_i}$?',
        hints: ['$2^{-1}+2^{-2}+2^{-3}+2^{-3}$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: '' }, msg: 'Ez a hosszak összege. A Kraft-összegben $2^{-l_i}$ tagok állnak.' },
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Kimaradt az egyik 3 bites tag ($1/8$): $\\tfrac12+\\tfrac14+\\tfrac18+\\tfrac18=1$.' },
        ],
        explain: `**Képlet:** $K=\\sum_i2^{-l_i}$

**Behelyettesítés:** $l_i\\mapsto1;\\ 2;\\ 3;\\ 3$

**Számolva:** $K=\\tfrac12+\\tfrac14+\\tfrac18+\\tfrac18=1$: a kódfa teljesen ki van töltve, bármelyik hosszat rövidítve $K>1$ lenne.`,
      },
      {
        id: 'tomorebb',
        prompt: 'b) Tervezhető-e tömörebb, egyértelműen dekódolható, nem prefixmentes kód?',
        hints: ['A McMillan-egyenlőtlenség minden egyértelműen dekódolható kódra érvényes. Ugyanezekkel a hosszakkal prefix kód is van (Kraft).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: McMillan miatt a hosszakra itt is $\\sum2^{-l_i}\\le1$', correct: true },
            { text: 'Igen, mert nem kell prefixmentesség', why: 'Csábító, de hibás: a prefixmentesség elhagyása nem ad rövidebb átlagot. McMillan szerint minden egyértelmű kódra $\\sum2^{-l_i}\\le1$, és ilyen hosszakkal prefix kód is van.' },
            { text: 'Igen, az entrópiáig (1,68 bit) lemehet', why: 'Szimbólumonkénti kódolásnál az egész hosszak miatt 1,7 bit a minimum; az entrópiát csak blokkos kódolással lehet megközelíteni.' },
            { text: 'Igen: C = 0, B = 01, A = 011, D = 111', why: 'Ez valóban egyértelmű és nem prefixmentes (posztfixmentes), de az átlaga szintén 1,7 bit: egyformán jó, nem tömörebb.' },
          ],
        },
        explain: 'McMillan: minden egyértelműen dekódolható kód hosszaira $\\sum2^{-l_i}\\le1$; ugyanezekkel a hosszakkal (Kraft) prefix kód is létezik, és azok közt a Huffman-kód optimális. Tehát nem lehet 1,7 bitnél rövidebb. Egyformán jó nem prefixmentes kód viszont van: a kódszavak megfordítva, pl. C = 0, B = 01, A = 011, D = 111 (hátulról olvasva egyértelmű).',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | D+A $=0{,}25$, B+0,25 $=0{,}45$, C+0,45 $=1$; hosszak C 1, B 2, A 3, D 3; $2^3=8$ kód; $\\bar L=1{,}7$ bit |
| b) | nem: McMillan miatt egyértelmű kód sem lehet 1,7 bitnél rövidebb (egyformán jó nem prefixmentes van) |

**Csapda:** az „összes” Huffman-kód a 0/1 címkék cseréjével kapott 8 változat; b)-nél az „igen, mert nem kell prefixmentesség” hibás.`,
  },

  // ------------------------------------------------------------------ 8. 11 szimbólum, A a legvalószínűbb
  {
    id: 'v26_c8',
    exam: '2026 (2.)/4',
    topic: 'v26_kod',
    title: '11 szimbólum: a legvalószínűbb kódszó hossza',
    source: '2026, 2. vizsga, 4. feladat (2 alpont)',
    statement: `Egy szimbólumforrás 11 különböző szimbólumot ad. Tudjuk, hogy az A-val jelölt szimbólum $p_A$ gyakoriságánál egyetlen másik szimbólum előfordulási gyakorisága sem nagyobb.

- a) Mekkora az A szimbólumhoz tartozó bináris kódszó hosszának legkisebb lehetséges értéke, ha a szimbólumokhoz bináris Huffman-kódot rendelünk?
- b) Mekkora az A szimbólumhoz tartozó bináris kódszó hosszának legnagyobb lehetséges értéke, ha a szimbólumokhoz bináris Huffman-kódot rendelünk?

Jelölés: $l_A$ az A kódszavának hossza [bit] = az A levél mélysége a Huffman-fában.`,
    start: `Mindkét kérdésnél egy példa kell (hogy az érték előfordulhat) és egy érv (hogy nem lehet kisebb/nagyobb).

- a) Mikor kapja A a legrövidebb kódot? Ha nagyon valószínű: próbáld $p_A=0{,}5$-tel.
- b) A akkor kerül mélyre, ha a többiek „ugyanakkorák”. Próbáld 11 egyenlő valószínűséggel, és figyeld a holtversenyt (a feladat egyenlőséget megenged). Utána azt kell megmutatni, hogy 5 mélység több szimbólumot igényelne, mint 11.`,
    steps: [
      {
        id: 'min',
        prompt: 'a) Legalább hány bites az A kódszava?',
        placeholder: 'bit',
        hints: ['0 bites kódszó nem lehet (11 szimbólum van). Elérhető-e az 1 bit? Próbáld $p_A=0{,}5$, a többi tíz $0{,}05$ esetén.'],
        expected: { kind: 'number', value: 1, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'Ez $\\lceil\\operatorname{ld}11\\rceil$, a fix hosszú kód hossza. A Huffman-kód a nagyon valószínű szimbólumnak rövidebbet ad: $p_A=0{,}5$ mellett 1 bitet.' },
          { when: { kind: 'number', value: 0, unit: 'bit' }, msg: '0 bites kódszó csak egyetlen szimbólumnál lenne. 11 szimbólumnál minden kódszó legalább 1 bites.' },
        ],
        explain: `**Példa:** $p_A=0{,}5$, a többi tíz $0{,}05$.

**Számolva:** a tíz kicsi összevonása $10\\cdot0{,}05=0{,}5$, az utolsó lépés $0{,}5+0{,}5$: A egy bitet kap, $l_{A,\\min}=1$.`,
      },
      {
        id: 'pelda4',
        prompt: 'b) Melyik esetben kaphat A 4 bites kódszót?',
        hints: ['Kell, hogy A ne legyen kisebb senkinél, mégis mélyre kerüljön. Mi segít ebben: a holtverseny?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mind a 11 valószínűség $1/11$, a holtversenyben A a mély ágra kerül', correct: true },
            { text: '$p_A=0{,}5$, a többi tíz $0{,}05$', why: 'Ez az a) példája: itt A 1 bitet kap.' },
            { text: 'A szigorúan a legnagyobb, a többi tíz egyforma', why: 'Ha $p_A$ szigorúan a legnagyobb, a gépi keresés szerint $l_A\\le3$. A 4 bithez holtverseny kell.' },
            { text: 'A kapja a legkisebb valószínűséget', why: 'A feladat szerint egyetlen szimbólum sem gyakoribb A-nál; A nem lehet a legkisebb (hacsak mind egyforma nem).' },
          ],
        },
        explain: 'Mind a 11 valószínűség $1/11$: a Huffman-fában 5 levél 3, 6 levél 4 mélységű. Holtversenyben bármelyik szimbólum, A is kerülhet a 4 bites ágra, és nála most sincs nagyobb valószínűségű. A „gyakoriságnál egyetlen másik sem nagyobb” megengedi az egyenlőséget: ez adja a 4-et.',
      },
      {
        id: 'db4',
        prompt: 'b) Egyenlő valószínűségeknél ($11\\times1/11$) hány 4 bites kódszó van?',
        hints: ['Kraft: $a\\cdot2^{-3}+b\\cdot2^{-4}=1$, $a+b=11$.'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez a 3 bites kódszavak száma. $5\\cdot\\tfrac18+6\\cdot\\tfrac1{16}=1$: 6 darab 4 bites.' },
          { when: { kind: 'number', value: 11, unit: '' }, msg: 'Ha mind a 11 kódszó 4 bites lenne, a Kraft-összeg csak $11/16<1$ volna: a Huffman-fa viszont teljes ($\\sum2^{-l_i}=1$). $a/8+b/16=1$, $a+b=11$, ebből $b=6$.' },
        ],
        explain: `**Képlet:** $a\\cdot2^{-3}+b\\cdot2^{-4}=1$, $a+b=11$

**Számolva:** $2a+b=16$, $a=5$, $b=6$: 5 darab 3 bites és 6 darab 4 bites kódszó.`,
      },
      {
        id: 'miert5',
        prompt: 'b) Miért nem lehet $l_A=5$?',
        hints: [
          'A Huffman-fában a sekélyebb csomópont súlya legalább akkora, mint bármelyik mélyebbé. Haladj A-tól felfelé, és nézd a testvér-részfákat.',
          'A testvérek súlya rendre $>0$, $\\ge p_A$, $>p_A$, $>2p_A$, $>3p_A$; mivel $p_A$ a legnagyobb levél, ehhez legalább 1, 1, 2, 3, 4 levél kell.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kellene $1+1+1+2+3+4=12$ szimbólum, de csak 11 van', correct: true },
            { text: 'Mert $\\lceil\\operatorname{ld}11\\rceil=4$', why: 'Ez a fix hosszú kód hossza. Huffman-kódban lehet hosszabb kódszó is (a legkisebb valószínűségű akár 10 bites), a legnagyobbé viszont nem.' },
            { text: 'Mert a Kraft-összeg 1 fölé menne', why: 'Egy 5 bites kódszó a Kraft-összeget nem viszi 1 fölé. Az ok a Huffman-fa súlyrendje: A fölött túl sok levél kellene.' },
            { text: 'Lehet, a maximum 10 bit ($n-1$)', why: 'Csábító, de hibás: $n-1=10$ bites kódszót a legkisebb valószínűségű szimbólum kaphat (pl. $1/2, 1/4, \\dots$), a legnagyobb nem.' },
          ],
        },
        explain: `A-tól felfelé a testvér-részfák súlya:

| testvér | $s_L$ | $s_{L-1}$ | $s_{L-2}$ | $s_{L-3}$ | $s_{L-4}$ |
|---|---|---|---|---|---|
| súlya | $>0$ | $\\ge p_A$ | $>p_A$ | $>2p_A$ | $>3p_A$ |
| legalább ennyi levél | 1 | 1 | 2 | 3 | 4 |

$L=5$: $1+1+1+2+3+4=12>11$, lehetetlen. $L=4$: $1+1+1+2+3=8\\le11$, lehetséges.`,
      },
      {
        id: 'max',
        prompt: 'b) Legfeljebb hány bites az A kódszava?',
        placeholder: 'bit',
        hints: ['Az előző két lépés: 4 előfordulhat, 5 nem.'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'bit' }, msg: 'Az $n-1=10$ bites kódszó a legkisebb valószínűségű szimbólumé lehet, a legnagyobbé nem. A maximum 4 bit.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Ez akkor igaz, ha $p_A$ **szigorúan** a legnagyobb. A feladat egyenlőséget is megenged (11 egyforma): akkor A 4 bitet is kaphat.' },
          { when: { kind: 'number', value: 5, unit: 'bit' }, msg: 'Az 5 mélységhez A fölött a testvér-részfákban legalább $1+1+2+3+4$ levél kellene, A-val együtt 12 > 11.' },
        ],
        explain: '$l_{A,\\max}=4$ bit: 11 egyforma valószínűségnél előfordul, 5 pedig nem lehet. Gépi ellenőrzés: minden egész súlyozásra (1…8, A a legnagyobb), minden holtverseny-feloldással $1\\le l_A\\le4$.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | 1 bit (pl. $p_A=0{,}5$, a többi tíz $0{,}05$) |
| b) | 4 bit (11 egyforma: 5 db 3 bites, 6 db 4 bites, A is kaphat 4 bitet); 5 nem lehet: $1+1+1+2+3+4=12>11$ |

**Csapda:** nem 10 a maximum (az a legkisebb valószínűségűé lehet); a „sem nagyobb” egyenlőséget is megenged, ez adja a 4-et (szigorúan legnagyobb $p_A$-nál csak 3).`,
  },
]
