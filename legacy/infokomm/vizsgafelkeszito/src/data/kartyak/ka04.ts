import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 4. téma (Hibavédő kódolás), K017–K025
// Bitsorozat / mátrix válasz: a sorokat egymás után írja a felhasználó; szóköz, vessző, pontosvessző, zárójel nem számít.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K017
  {
    id: 'ka_017',
    exam: 'K 017',
    topic: 'ka04',
    title: '(5,2) kód generátormátrixa a kódszavakból',
    statement: `Egy bináris lineáris blokk-kód a kétbites üzenetekhez ezeket a kódszavakat rendeli: $00\\to00000$, $01\\to01110$, $10\\to10101$, $11\\to11011$.

**Kérdés:** Mi a kód $G$ generátormátrixa?`,
    source: 'Moodle 2020.05.26., Q3 = vizsga 2014.01.07., 1.',
    start: `Lineáris kódnál a kódszó $c=u\\cdot G$. Ha az üzenet egy **egységvektor** (csak egy 1-es), akkor $c$ éppen $G$ egyik sora.

- Keresd meg a $10$ és a $01$ üzenethez tartozó kódszót: ezek $G$ sorai, ebben a sorrendben.
- Nézd meg, hogy $G$ eleje egységmátrix-e: akkor $G=[\\,I\\mid B\\,]$, és $B$ a paritásbitekhez tartozó rész.
- Ellenőrizd a $11$ üzenetet: a két sor XOR-jának kell kijönnie.`,
    steps: [
      {
        id: 'sorok',
        prompt: 'Melyik kódszavak adják $G$ sorait?',
        hints: ['$c=u\\cdot G$: ha $u=10$, akkor $c$ a $G$ első sora.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az egységüzenetekhez ($10$, $01$) tartozó kódszavak', correct: true },
            { text: 'A $00$ és az $11$ üzenet kódszava', why: 'A $00$ kódszava mindig a nullvektor, az nem lehet $G$ sora. Az $11$ kódszava a két sor összege.' },
            { text: 'A két legnagyobb súlyú kódszó', why: 'A sorokat az üzenet határozza meg ($c=u\\cdot G$), nem a súly.' },
            { text: 'Bármelyik két nem nulla kódszó, sorrend nélkül', why: 'Más bázis is generálná a kódot, de akkor nem ez az üzenet→kódszó hozzárendelés jönne ki. A $10\\to$ 1. sor, $01\\to$ 2. sor.' },
          ],
        },
        explain: '$c=u\\cdot G$, ezért $u=10$-re $c$ a $G$ első sora ($10101$), $u=01$-re a második ($01110$).',
      },
      {
        id: 'g',
        prompt: 'Add meg $G$-t soronként (első sor, majd második sor; pl. `10101 01110` alakban)!',
        hints: ['1. sor: a $10$ üzenet kódszava. 2. sor: a $01$ üzeneté.'],
        expected: { kind: 'term', accept: ['1010101110'] },
        mistakes: [{ when: { kind: 'term', accept: ['0111010101'] }, msg: 'A sorrend fordított: az első sor a $10$ üzenethez tartozik ($10101$), a második a $01$-hez ($01110$).' }],
        explain: `$$G=\\begin{bmatrix}1&0&1&0&1\\\\0&1&1&1&0\\end{bmatrix}=[\\,I\\mid B\\,]$$
Ellenőrzés: $11\\to10101\\oplus01110=11011$ ✓. Lineáris kódnál két kódszó összege is kódszó.`,
      },
      {
        id: 'b',
        prompt: 'Add meg a $G=[\\,I\\mid B\\,]$ felbontásban a $B$ (paritás) részt soronként!',
        hints: ['$I$ az első két oszlop ($2\\times2$), $B$ a maradék három.', '$G$ soraiból az utolsó 3 bit: $10101\\to101$, $01110\\to110$.'],
        expected: { kind: 'term', accept: ['101110'] },
        mistakes: [{ when: { kind: 'term', accept: ['1001'] }, msg: 'Ez az $I$ egységmátrix (az üzenetbitek). $B$ az utolsó három oszlop.' }],
        explain: '$I=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$ az üzenetbitekhez, $B=\\begin{bmatrix}1&0&1\\\\1&1&0\\end{bmatrix}$ a paritásbitekhez tartozó rész. A kód szisztematikus: a kódszó eleje maga az üzenet.',
      },
    ],
    summary: `- $G=\\begin{bmatrix}1&0&1&0&1\\\\0&1&1&1&0\\end{bmatrix}=[\\,I\\mid B\\,]$, $B=\\begin{bmatrix}1&0&1\\\\1&1&0\\end{bmatrix}$
- Ellenőrzés: $10101\\oplus01110=11011$ ✓

**Csapda:** $G$ sorai az **egységüzenetek** kódszavai, a sorrend számít.`,
  },
  // ------------------------------------------------------------------ K018
  {
    id: 'ka_018',
    exam: 'K 018',
    topic: 'ka04',
    title: '(5,2) kód H^T mátrixa',
    statement: `Egy bináris lineáris blokk-kód a kétbites üzenetekhez ezeket a kódszavakat rendeli: $00\\to00000$, $01\\to01110$, $10\\to10101$, $11\\to11011$.

Előző részből: $G=[\\,I\\mid B\\,]$, ahol $B=\\begin{bmatrix}1&0&1\\\\1&1&0\\end{bmatrix}$.

**Kérdés:** Mi a szindróma kiszámításához használt $H^\\mathrm T$ mátrix?`,
    source: 'Moodle 2020.05.26., Q3 b)',
    start: `Szisztematikus kódnál, ha $G=[\\,I\\mid B\\,]$, akkor $H^\\mathrm T$ a $B$ alá írt egységmátrix.

- Gondold végig a méretet: $H^\\mathrm T$-nek annyi sora van, ahány bites a kódszó, és annyi oszlopa, ahány paritásbit.
- Írd fel: felül $B$, alatta a megfelelő méretű $I$.
- Ellenőrzés: minden kódszóra $c\\cdot H^\\mathrm T=0$.`,
    steps: [
      {
        id: 'szerkezet',
        prompt: 'Hogyan áll elő $H^\\mathrm T$, ha $G=[\\,I\\mid B\\,]$?',
        hints: ['A kódszóra $c\\cdot H^\\mathrm T=u\\,B\\oplus u\\,B$ kell, hogy legyen.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$ ($B$ alá egységmátrix)', correct: true },
            { text: '$H^\\mathrm T=\\begin{bmatrix}I\\\\B\\end{bmatrix}$ (egységmátrix alá $B$)', why: 'A sorrend fordított. Az első $k$ sor az üzenetbitekhez tartozik, ott a $B$ áll; a paritásbitekhez az $I$.' },
            { text: '$H^\\mathrm T=[\\,B\\mid I\\,]$ (egymás mellé)', why: 'Ez a $H$ (transzponálás előtt). $H^\\mathrm T$-ben egymás alá kerülnek.' },
            { text: '$H^\\mathrm T=B^\\mathrm T$', why: 'Hiányzik az egységmátrix: $H^\\mathrm T$-nek $n=5$ sora van, nem 3.' },
          ],
        },
        explain: '$G=[\\,I\\mid B\\,]\\Rightarrow H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$. Ekkor minden kódszóra $c\\cdot H^\\mathrm T=u\\,B\\oplus u\\,B=0$.',
      },
      {
        id: 'oszlop',
        prompt: 'Hány oszlopa van $H^\\mathrm T$-nek?',
        hints: ['Annyi, ahány paritásbit van: $n-k$.', '$5-2$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez $k$, az üzenetbitek száma. $H^\\mathrm T$ oszlopainak száma a paritásbitek száma, $n-k$.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ennyi **sora** van ($n=5$, a kódszó hossza). Az oszlopok száma $n-k$.' },
        ],
        explain: '**Képlet:** oszlopok $=n-k$. **Behelyettesítés:** $5-2$. **Számolva:** 3. $H^\\mathrm T$ tehát $5\\times3$-as, a szindróma 3 bites.',
      },
      {
        id: 'ht',
        prompt: 'Add meg $H^\\mathrm T$ sorait felülről lefelé (pl. `101 110 …`)!',
        hints: ['Első két sor: $B$ sorai ($101$, $110$).', 'Utána a $3\\times3$-as egységmátrix: $100$, $010$, $001$.'],
        expected: { kind: 'term', accept: ['101110100010001'] },
        mistakes: [{ when: { kind: 'term', accept: ['100010001101110'] }, msg: 'Az egységmátrixot írtad felülre. Helyesen $B$ van felül, $I$ alul: $H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$.' }],
        explain: `$$H^\\mathrm T=\\begin{bmatrix}1&0&1\\\\1&1&0\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}$$
Ellenőrzés: $10101\\cdot H^\\mathrm T=101\\oplus100\\oplus001=000$ ✓.`,
      },
    ],
    summary: `- $H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$, sorai: $101,\\ 110,\\ 100,\\ 010,\\ 001$
- Méret: $n=5$ sor, $n-k=3$ oszlop.

**Csapda:** $B$ van felül, $I$ alul; ellenőrizd egy kódszóval, hogy a szindróma 0.`,
  },
  // ------------------------------------------------------------------ K019
  {
    id: 'ka_019',
    exam: 'K 019',
    topic: 'ka04',
    title: 'Szindróma és javítás, v = 01010',
    statement: `Egy bináris lineáris kód kódszavai $n=5$ bitesek, az üzenetek $k=2$ bitesek. A vevő a $v=01010$ szót kapja. Feltesszük, hogy legfeljebb egy bit hibás.

Előző részből: $H^\\mathrm T$ sorai felülről lefelé $101,\\ 110,\\ 100,\\ 010,\\ 001$.

**Kérdés:** Mekkora az $s$ szindróma, és melyik kódszót küldték?`,
    source: 'Moodle 2020.05.26., Q3 b)',
    start: `A szindróma $s=v\\cdot H^\\mathrm T$: gyakorlatban $H^\\mathrm T$ azon sorainak XOR-ja, ahol $v$-ben 1-es áll.

- Keresd meg, hányadik bitek 1-esek $v$-ben.
- XOR-old össze a megfelelő sorokat.
- Egy hibánál a szindróma éppen a hibás helyhez tartozó $H^\\mathrm T$-sor: így megvan a hibavektor, és $c=v\\oplus e$.`,
    steps: [
      {
        id: 's',
        prompt: 'Mekkora az $s$ szindróma? (3 bit)',
        hints: ['$v=01010$: a 2. és a 4. bit 1-es.', '$s=110\\oplus010$'],
        expected: { kind: 'term', accept: ['100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['000'] }, msg: 'A nulla szindróma azt jelentené, hogy $v$ kódszó, de $01010$ nincs a kódszavak közt. Számold újra: $110\\oplus010$.' },
          { when: { kind: 'term', accept: ['011'] }, msg: 'Ez az 1. és a 2. sor XOR-ja ($101\\oplus110$). A $v=01010$-ben a **2. és a 4.** bit 1-es: $110\\oplus010$.' },
        ],
        explain: `**Képlet:** $s=v\\cdot H^\\mathrm T$

**Behelyettesítés:** $v=01010$, a 2. sor ($110$) és a 4. sor ($010$)

**Számolva:** $s=110\\oplus010=100$.`,
      },
      {
        id: 'hely',
        prompt: 'Hányadik bit hibás?',
        hints: ['Melyik $H^\\mathrm T$-sor egyezik a szindrómával?'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'A szindróma ($100$) nem az 1. sor ($101$). Keresd azt a sort, amely pontosan $100$.' }],
        explain: '$s=100$ a $H^\\mathrm T$ **3. sora**, tehát a 3. bit hibás, a hibavektor $e=00100$.',
      },
      {
        id: 'c',
        prompt: 'Melyik kódszót küldték? (5 bit)',
        hints: ['$c=v\\oplus e$', '$01010\\oplus00100$'],
        expected: { kind: 'term', accept: ['01110'] },
        mistakes: [
          { when: { kind: 'term', accept: ['01010'] }, msg: 'Ez a vett szó, javítás nélkül. A 3. bitet meg kell fordítani.' },
          { when: { kind: 'term', accept: ['11010'] }, msg: 'Az 1. bitet fordítottad meg. A szindróma a 3. sorral egyezik, tehát a 3. bit hibás.' },
        ],
        explain: '**Képlet:** $c=v\\oplus e$. **Behelyettesítés:** $01010\\oplus00100$. **Számolva:** $c=01110$, ez valóban kódszó.',
      },
      {
        id: 'u',
        prompt: 'Mi volt az üzenet? (2 bit)',
        hints: ['A kód szisztematikus: a kódszó első $k=2$ bitje az üzenet.'],
        expected: { kind: 'term', accept: ['01'] },
        mistakes: [{ when: { kind: 'term', accept: ['10'] }, msg: 'A kódszó $01110$, ennek első két bitje $01$. (Az $10$ üzenet kódszava $10101$.)' }],
        explain: 'A kódszó $01110$, az eleje az üzenet: $u=01$ (a táblázatban is $01\\to01110$).',
      },
    ],
    summary: `- $s=110\\oplus010=100$ → a 3. bit hibás, $e=00100$
- $c=01010\\oplus00100=01110$, üzenet $u=01$

**Csapda:** egy hibánál a szindróma a hibás helyhez tartozó $H^\\mathrm T$-sor; a vett szót javítani kell, nem azt kiolvasni.`,
  },
  // ------------------------------------------------------------------ K020
  {
    id: 'ka_020',
    exam: 'K 020',
    topic: 'ka04',
    title: 'Kódtávolság, jelezhető és javítható hibák',
    statement: `Egy bináris lineáris blokk-kód négy kódszava: $00000$, $01110$, $10101$, $11011$.

**Kérdés:** Mekkora a kód $d_{\\min}$ kódtávolsága, és hány hibát tud biztosan jelezni, illetve javítani?`,
    source: 'Moodle 2020.05.26., Q3 c)',
    start: `Lineáris kódnál nem kell minden kódszópárt összehasonlítani: a kódtávolság a legkisebb súlyú **nem nulla** kódszó súlya (az 1-esek száma).

- Számold meg az 1-eseket a három nem nulla kódszóban.
- Jelezhető: $d_{\\min}-1$ hiba; javítható: $\\lfloor(d_{\\min}-1)/2\\rfloor$ hiba.`,
    steps: [
      {
        id: 'modszer',
        prompt: 'Hogyan kapod meg legegyszerűbben egy lineáris kód $d_{\\min}$-jét?',
        hints: ['Két kódszó különbsége (XOR-ja) lineáris kódnál szintén kódszó.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A legkisebb súlyú nem nulla kódszó súlya', correct: true },
            { text: 'A legnagyobb súlyú kódszó súlya', why: 'A kódtávolság a **legkisebb** távolság: a legközelebbi két kódszó dönti el, mennyi hiba vihet át egyikből a másikba.' },
            { text: 'A kódszóhossz és az üzenethossz különbsége, $n-k$', why: 'Ez a paritásbitek száma. A Singleton-korlát szerint $d_{\\min}\\le n-k+1$, de nem egyenlő vele.' },
            { text: 'A nullvektor súlya', why: 'A nullvektor súlya 0, ezt ki kell hagyni: csak a **nem nulla** kódszavak súlya számít.' },
          ],
        },
        explain: 'Lineáris kódnál $d(c_1,c_2)=w(c_1\\oplus c_2)$, és $c_1\\oplus c_2$ is kódszó. Ezért $d_{\\min}$ = a legkisebb súlyú nem nulla kódszó súlya.',
      },
      {
        id: 'dmin',
        prompt: 'Mekkora $d_{\\min}$?',
        hints: ['Súlyok: $01110$, $10101$, $11011$ — hány 1-es van bennük?', '$3$, $3$, $4$: a legkisebb?'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A 4 a legnagyobb súly ($11011$). A kódtávolság a **legkisebb** nem nulla súly.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A nullvektort ki kell hagyni: a nem nulla kódszavak legkisebb súlya kell.' },
        ],
        explain: `**Képlet:** $d_{\\min}=\\min_{c\\ne0}w(c)$

**Behelyettesítés:** $w(01110)=3$, $w(10101)=3$, $w(11011)=4$

**Számolva:** $d_{\\min}=3$.`,
      },
      {
        id: 'jelez',
        prompt: 'Hány hibát tud a kód biztosan jelezni?',
        hints: ['$d_{\\min}-1$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: '3 hiba már átvihet egy másik kódszóba (ahhoz épp 3 kell), azt nem lehet észrevenni. Jelezhető: $d_{\\min}-1$.' }],
        explain: '**Képlet:** $d_{\\min}-1$. **Behelyettesítés:** $3-1$. **Számolva:** 2 hiba jelezhető: 2 hiba még nem visz át másik kódszóba.',
      },
      {
        id: 'javit',
        prompt: 'Hány hibát tud a kód biztosan javítani?',
        hints: ['$\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$', '$\\lfloor(3-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ennyi **jelezhető**. Javítani csak akkor lehet, ha a vett szó az eredetihez van a legközelebb: $\\lfloor(d_{\\min}-1)/2\\rfloor$.' }],
        explain: '**Képlet:** $\\lfloor(d_{\\min}-1)/2\\rfloor$. **Behelyettesítés:** $\\lfloor(3-1)/2\\rfloor$. **Számolva:** 1 hiba javítható.',
      },
    ],
    summary: `- $d_{\\min}=3$ (súlyok: 3, 3, 4)
- jelezhető: $2$, javítható: $1$ hiba

**Csapda:** a nullvektort kihagyod, és a **legkisebb** súly kell; jelzés és javítás képlete különbözik.`,
  },
  // ------------------------------------------------------------------ K021
  {
    id: 'ka_021',
    exam: 'K 021',
    topic: 'ka04',
    title: '(7,4) kód H^T mátrixa',
    statement: `Egy $(7,4)$ paraméterű bináris kód ($7$ bites kódszavak, $4$ bites üzenetek) generátormátrixa:
$$G=\\begin{bmatrix}1&0&0&0&1&1&0\\\\0&1&0&0&1&0&1\\\\0&0&1&0&0&1&1\\\\0&0&0&1&1&1&1\\end{bmatrix}$$

**Kérdés:** Mi a kód $H^\\mathrm T$ mátrixa?`,
    source: 'vizsga 2016.01.12., 1. a)',
    start: `$G$ szisztematikus alakú: $G=[\\,I\\mid B\\,]$. Ebből $H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$.

- Válaszd le $G$ utolsó három oszlopát: ez $B$ ($4\\times3$).
- Írd alá a $3\\times3$-as egységmátrixot.
- Ellenőrizd $G$ egy sorával, hogy a szindróma 0.`,
    steps: [
      {
        id: 'b',
        prompt: 'Add meg $B$ sorait felülről lefelé (pl. `110 101 …`)!',
        hints: ['$B$ a $G$ utolsó 3 oszlopa.', '1. sor: $1000\\,110\\to110$, 2. sor: $0100\\,101\\to101$ …'],
        expected: { kind: 'term', accept: ['110101011111'] },
        mistakes: [{ when: { kind: 'term', accept: ['1000010000100001'] }, msg: 'Ez az $I$ egységmátrix (az első 4 oszlop). $B$ az utolsó 3 oszlop.' }],
        explain: '$B$ sorai: $110,\\ 101,\\ 011,\\ 111$ ($4\\times3$).',
      },
      {
        id: 'ht',
        prompt: 'Add meg $H^\\mathrm T$ sorait felülről lefelé!',
        hints: ['$H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$', 'A 4 $B$-sor után: $100$, $010$, $001$.'],
        expected: { kind: 'term', accept: ['110101011111100010001'] },
        mistakes: [{ when: { kind: 'term', accept: ['100010001110101011111'] }, msg: 'Az egységmátrixot írtad felülre. $H^\\mathrm T$-ben $B$ van felül (az üzenetbitekhez), $I$ alul.' }],
        explain: `**Képlet:** $H^\\mathrm T=\\begin{bmatrix}B\\\\I\\end{bmatrix}$

**Számolva:** sorai $110,\\ 101,\\ 011,\\ 111,\\ 100,\\ 010,\\ 001$ ($7\\times3$).

Ellenőrzés: $G$ első sora $1000110$, szindrómája $110\\oplus110=000$ ✓.`,
      },
      {
        id: 'jo',
        prompt: 'Miért tud ez a kód minden egyes bithibát javítani?',
        hints: ['Egy hibánál a szindróma a hibás helyhez tartozó $H^\\mathrm T$-sor.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$H^\\mathrm T$ minden sora különböző és nem nulla', correct: true },
            { text: 'Mert $G$ első 4 oszlopa egységmátrix', why: 'Ettől szisztematikus a kód, de a javíthatóság a $H^\\mathrm T$ sorain múlik.' },
            { text: 'Mert a kódszavak hossza páratlan (7)', why: 'A kódszóhossz paritása nem számít. Az a lényeg, hogy minden egyes hiba más szindrómát adjon.' },
            { text: 'Mert 3 paritásbit van, és az mindig elég 1 hibához', why: 'Nem mindig: kell, hogy $1+n\\le2^{n-k}$ teljesüljön, és $H^\\mathrm T$ sorai különbözzenek. Itt $1+7=8=2^3$.' },
          ],
        },
        explain: 'Egy hibánál a szindróma a hibás helyhez tartozó $H^\\mathrm T$-sor. Ha mind a 7 sor különböző és nem nulla, a szindrómából egyértelműen kiderül a hiba helye.',
      },
    ],
    summary: `- $B$: $110,\\ 101,\\ 011,\\ 111$
- $H^\\mathrm T$: $110,\\ 101,\\ 011,\\ 111,\\ 100,\\ 010,\\ 001$ ($7\\times3$)

**Csapda:** $B$ felül, $I$ alul; minden $H^\\mathrm T$-sor különböző és nem nulla → minden egyes hiba javítható.`,
  },
  // ------------------------------------------------------------------ K022
  {
    id: 'ka_022',
    exam: 'K 022',
    topic: 'ka04',
    title: '(7,4) kód: szindróma és javítás, v = 0000111',
    statement: `Egy $(7,4)$ paraméterű bináris kód vevője a $v=0000111$ szót kapja. Feltesszük, hogy legfeljebb egy bit hibás.

Előző részből: $H^\\mathrm T$ sorai felülről lefelé $110,\\ 101,\\ 011,\\ 111,\\ 100,\\ 010,\\ 001$.

**Kérdés:** Mekkora az $s$ szindróma, és mi a javított kódszó?`,
    source: 'vizsga 2016.01.12., 1. b)',
    start: `A szindróma $s=v\\cdot H^\\mathrm T$: $H^\\mathrm T$ azon sorainak XOR-ja, ahol $v$-ben 1-es áll.

- Keresd meg $v$ 1-eseinek helyét, és XOR-old a megfelelő sorokat.
- Keresd meg, melyik $H^\\mathrm T$-sor egyezik a szindrómával: az a hibás bit.
- Fordítsd meg azt a bitet; az első 4 bit az üzenet (szisztematikus kód).`,
    steps: [
      {
        id: 's',
        prompt: 'Mekkora az $s$ szindróma? (3 bit)',
        hints: ['$v=0000111$: az 5., 6. és 7. bit 1-es.', '$s=100\\oplus010\\oplus001$'],
        expected: { kind: 'term', accept: ['111'] },
        mistakes: [{ when: { kind: 'term', accept: ['000'] }, msg: 'Az első három sort XOR-oltad ($110\\oplus101\\oplus011=000$). Az 1-esek a $v$ **utolsó** három helyén vannak: 5., 6., 7. sor.' }],
        explain: `**Képlet:** $s=v\\cdot H^\\mathrm T$

**Behelyettesítés:** az 5., 6., 7. sor: $100$, $010$, $001$

**Számolva:** $s=100\\oplus010\\oplus001=111$.`,
      },
      {
        id: 'hely',
        prompt: 'Hányadik bit hibás?',
        hints: ['Melyik $H^\\mathrm T$-sor $111$?'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 7, unit: '' }, msg: 'A 7. sor $001$, nem $111$. A szindróma a $H^\\mathrm T$ **4. sorával** egyezik.' }],
        explain: '$s=111$ a $H^\\mathrm T$ 4. sora, tehát a **4. bit** hibás, $e=0001000$.',
      },
      {
        id: 'c',
        prompt: 'Mi a javított kódszó? (7 bit)',
        hints: ['$c=v\\oplus e$', '$0000111\\oplus0001000$'],
        expected: { kind: 'term', accept: ['0001111'] },
        mistakes: [{ when: { kind: 'term', accept: ['0000111'] }, msg: 'Ez a vett szó javítás nélkül. A 4. bitet meg kell fordítani.' }],
        explain: '**Képlet:** $c=v\\oplus e$. **Behelyettesítés:** $0000111\\oplus0001000$. **Számolva:** $c=0001111$ (ez $G$ 4. sora, tehát kódszó ✓).',
      },
      {
        id: 'u',
        prompt: 'Mi az üzenet? (4 bit)',
        hints: ['A kód szisztematikus: $c=[\\,u\\mid u\\,B\\,]$.'],
        expected: { kind: 'term', accept: ['0001'] },
        mistakes: [{ when: { kind: 'term', accept: ['1111'] }, msg: 'Az utolsó négy bitet olvastad ki. Szisztematikus kódnál az **első** $k=4$ bit az üzenet.' }],
        explain: 'Szisztematikus kódnál $c=[\\,u\\mid u\\,B\\,]$, az első 4 bit az üzenet: $u=0001$.',
      },
    ],
    summary: `- $s=100\\oplus010\\oplus001=111$ → 4. bit hibás
- $c=0001111$, $u=0001$

**Csapda:** a $v$ 1-eseinek helyéhez tartozó sorokat XOR-old; az üzenet az első $k$ bit.`,
  },
  // ------------------------------------------------------------------ K023
  {
    id: 'ka_023',
    exam: 'K 023',
    topic: 'ka04',
    title: '(7,4) kód: üzenethossz és perfektség',
    statement: `Egy bináris lineáris kód $G$ generátormátrixa $4\\times7$-es, a kód kódtávolsága $d_{\\min}=3$.

**Kérdés:** Hány bites üzenetekhez készült a kód, és miért perfekt?`,
    source: 'vizsga 2016.01.12., 1. c), d)',
    start: `$c=u\\cdot G$: az üzenet hossza $G$ sorainak száma, a kódszó hossza az oszlopainak száma.

- Olvasd le $k$-t és $n$-et.
- $d_{\\min}=3$ → 1 hiba javítható. A Hamming-korlát 1 hibára: $1+n\\le2^{n-k}$ (a szindrómák száma elég-e a „nincs hiba” és az $n$ egyes hiba megkülönböztetésére).
- Perfekt a kód, ha itt egyenlőség áll.`,
    steps: [
      {
        id: 'k',
        prompt: 'Hány bites az üzenet ($k$)?',
        hints: ['$c=u\\cdot G$: $u$ hossza $G$ sorainak száma.'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'bit' }, msg: 'Ez $n$, a kódszó hossza ($G$ oszlopai). Az üzenet hossza a sorok száma.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Ez $n-k$, a paritásbitek száma.' },
        ],
        explain: '$G$-nek $k=4$ sora van, ezért az üzenet 4 bites. A kódszavak száma $2^k=2^4=16$.',
      },
      {
        id: 'szindroma',
        prompt: 'Hány különböző szindróma van, $2^{n-k}$?',
        hints: ['$n=7$, $k=4$', '$2^{7-4}$'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'Ez $2^k$, a kódszavak száma. A szindróma $n-k=3$ bites.' },
          { when: { kind: 'number', value: 128, unit: '' }, msg: 'Ez $2^n$, az összes 7 bites szó. A szindróma $n-k=3$ bites.' },
        ],
        explain: '**Képlet:** $2^{n-k}$. **Behelyettesítés:** $2^{7-4}=2^3$. **Számolva:** 8 szindróma. A Hamming-korlát bal oldala $1+n=1+7=8$.',
      },
      {
        id: 'perfekt',
        prompt: 'Miért perfekt a kód?',
        hints: ['Hasonlítsd össze $1+n$-et és $2^{n-k}$-t.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$1+n=2^{n-k}$: a 8 szindróma pontosan elfogy', correct: true },
            { text: '$d_{\\min}=3$, és minden 3-as kódtávolságú kód perfekt', why: 'Nem: például az $(5,2)$ kód is $d_{\\min}=3$, de ott $1+5=6<2^3=8$, két szindróma kihasználatlan.' },
            { text: '$1+n<2^{n-k}$, tehát marad tartalék szindróma', why: 'Ha marad kihasználatlan szindróma, a kód **nem** perfekt. Perfekt kódnál egyenlőség áll.' },
            { text: 'Mert $2^k=16$ kódszó van, ami 2 hatványa', why: 'A kódszavak száma minden bináris lineáris kódnál 2 hatványa. A perfektség a Hamming-korlát egyenlőségén múlik.' },
          ],
        },
        explain: `**Képlet:** Hamming-korlát 1 hibára: $1+n\\le2^{n-k}$

**Behelyettesítés:** $1+7=8$, $2^{7-4}=8$

**Számolva:** $8\\le8$, **egyenlőség**: a 8 szindróma ($000$ és a 7 egyes hiba) pontosan elfogy, ezért a kód perfekt.`,
      },
    ],
    summary: `- $k=4$ bit (a $G$ sorai), $2^k=16$ kódszó
- $1+n=8=2^{n-k}$ → **perfekt**

**Csapda:** $k$ a sorok, $n$ az oszlopok száma; perfekt = egyenlőség a Hamming-korlátban.`,
  },
  // ------------------------------------------------------------------ K024
  {
    id: 'ka_024',
    exam: 'K 024',
    topic: 'ka04',
    title: 'Minimális kódszóhossz 2 hiba jelzéséhez, k = 2',
    statement: `Szisztematikus bináris lineáris kódot tervezünk $k=2$ bites üzenetekhez. A kód minden legfeljebb kétbites hibát biztosan jelezzen.

**Kérdés:** Legalább milyen hosszú ($n$) kódszavakra van szükség?`,
    source: 'vizsga 2016.01.05., 4.',
    start: `Jelölés: $n$ a kódszóhossz (ezt keressük), $k=2$ az üzenetbitek száma.

- Előbb a szükséges kódtávolság: $t$ hiba jelzéséhez $d_{\\min}\\ge t+1$.
- A Singleton-korlát ($d_{\\min}\\le n-k+1$) ad egy alsó korlátot $n$-re, de az csak szükséges feltétel.
- Mivel $d_{\\min}=3$ egy hiba javítását is jelenti, a Hamming-korláttal ($1+n\\le2^{n-k}$) ellenőrizd a jelölteket, a legkisebbtől felfelé.`,
    steps: [
      {
        id: 'dmin',
        prompt: 'Legalább mekkora $d_{\\min}$ kell 2 hiba biztos jelzéséhez?',
        hints: ['$t$ hiba jelzéséhez $d_{\\min}\\ge t+1$.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez $2t+1$, a 2 hiba **javításához** kellene. Jelzéshez $t+1$ elég.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: '$d_{\\min}=2$ mellett 2 hiba átvihet egy másik kódszóba. Jelzéshez $d_{\\min}\\ge t+1=3$.' },
        ],
        explain: '**Képlet:** $d_{\\min}\\ge t+1$. **Behelyettesítés:** $2+1$. **Számolva:** $d_{\\min}\\ge3$. Ez $\\lfloor(3-1)/2\\rfloor=1$ hiba javítását is jelenti.',
      },
      {
        id: 'singleton',
        prompt: 'A Singleton-korlát ($d_{\\min}\\le n-k+1$) szerint legalább mekkora $n$?',
        hints: ['Rendezd $n$-re: $n\\ge d_{\\min}+k-1$.', '$3+2-1$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: 'Rendezéskor $k$-t is hozzá kell adni: $n\\ge d_{\\min}+k-1=3+2-1$.' }],
        explain: '**Képlet:** $n\\ge d_{\\min}+k-1$. **Behelyettesítés:** $3+2-1$. **Számolva:** $n\\ge4$. Ez csak alsó korlát: $n<4$ biztosan kevés, de az $n=4$ még nem biztos, hogy elég.',
      },
      {
        id: 'n4',
        prompt: 'Teljesül-e $n=4$-re a Hamming-korlát, $1+n\\le2^{n-k}$? (igen / nem)',
        hints: ['$1+4$ vs. $2^{4-2}$'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: '$1+n=5$, de $2^{n-k}=2^2=4$: $5\\le4$ hamis. 4 szindróma nem elég a „nincs hiba” és a 4 egyes hiba megkülönböztetésére.' }],
        explain: '$n=4$: $1+4=5\\le2^{4-2}=4$ ✗. A 4 szindróma nem elég 5 eset (nincs hiba + 4 egyes hiba) megkülönböztetésére, ilyen kód nincs.',
      },
      {
        id: 'n',
        prompt: 'Legalább milyen hosszú kódszavak kellenek ($n$)?',
        hints: ['Próbáld $n=5$-re: $1+5\\le2^{5-2}$?'],
        expected: { kind: 'number', value: 5, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'A Singleton-korlát csak szükséges feltétel. $n=4$-re a Hamming-korlát sérül ($5>4$), ezért több bit kell.' }],
        explain: `$n=5$: $1+5=6\\le2^{5-2}=8$ ✓, tehát **$n=5$**.

Ellenőrzés: el is érhető, pl. $G=\\begin{bmatrix}1&0&1&1&1\\\\0&1&0&1&1\\end{bmatrix}$, kódszavai $10111$, $01011$, $11100$, súlyuk 4, 3, 3, tehát $d_{\\min}=3$ ✓.`,
      },
    ],
    summary: `- $d_{\\min}\\ge t+1=3$
- Singleton: $n\\ge4$; Hamming: $n=4$ ✗ ($5>4$), $n=5$ ✓ ($6\\le8$)
- **$n=5$**

**Csapda:** a Singleton-korlát csak alsó korlát; a Hamming-korláttal is ellenőrizni kell.`,
  },
  // ------------------------------------------------------------------ K025
  {
    id: 'ka_025',
    exam: 'K 025',
    topic: 'ka04',
    title: 'CRC: g(x) = x³ + x + 1, üzenet 1101',
    statement: `Egy ciklikus kód generátorpolinomja $g(x)=x^3+x+1$, bitekben $1011$. Az elküldendő üzenet $1101$.

**Kérdés:** Mi a hárombites ellenőrző rész (FCS), és mi a teljes kódszó?`,
    source: 'összefoglaló 01 §5, ellenőrzött CRC-példa',
    start: `A kódszó: $x^r u(x)+\\big[x^r u(x)\\bmod g(x)\\big]$, ahol $r$ a $g(x)$ fokszáma.

- Előbb told el az üzenetet: írj mögé $r$ nullát.
- Végezd el a maradékos osztást $g$-vel, kivonás helyett XOR-ral (nincs átvitel). Ha a vezető bit 1, alá írod $1011$-et, XOR, majd lehozod a következő bitet.
- A maradék az FCS; ezt írod a nullák helyére.`,
    steps: [
      {
        id: 'eltolt',
        prompt: 'Mi az $x^r u(x)$ bitsorozat? (7 bit)',
        hints: ['$r$ a $g(x)$ fokszáma: $x^3+x+1\\to r=3$.', 'Az üzenet mögé 3 nulla.'],
        expected: { kind: 'term', accept: ['1101000'] },
        mistakes: [{ when: { kind: 'term', accept: ['11010000'] }, msg: 'Négy nullát írtál, mert $g$ 4 bites. A nullák száma a fokszám, $r=3$.' }],
        explain: '$r=3$ ($g$ fokszáma, a bitszám mínusz 1). $x^3u(x)=1101\\,000$.',
      },
      {
        id: 'fcs',
        prompt: 'Mi az osztás maradéka, az FCS? (3 bit)',
        hints: [
          '$1101\\oplus1011=0110$, lehozod a 0-t: $1100$; $1100\\oplus1011=0111$ …',
          'Folytatva: $1110\\oplus1011=0101$, lehozod: $1010\\oplus1011=0001$.',
        ],
        expected: { kind: 'term', accept: ['001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1111'] }, msg: 'Ez a **hányados**. Az FCS az osztás maradéka (az utolsó 3 bit).' },
          { when: { kind: 'term', accept: ['000'] }, msg: 'A 000 maradék a **vevő** ellenőrzésénél jön ki (a teljes kódszót osztva). Itt az eltolt üzenetet osztod, a maradék nem nulla.' },
        ],
        explain: `Osztás $1011$-gyel, kivonás helyett XOR, a $1101\\,000$ bitsorozaton:

| lépés | osztandó rész | XOR $1011$ | maradék, lehozott bit |
|---|---|---|---|
| 1. | $1101$ | $0110$ | $110$ + $0$ → $1100$ |
| 2. | $1100$ | $0111$ | $111$ + $0$ → $1110$ |
| 3. | $1110$ | $0101$ | $101$ + $0$ → $1010$ |
| 4. | $1010$ | $0001$ | nincs több bit |

A maradék $001$ (hányados $1111$, mert mind a 4 lépésben 1 volt a vezető bit): **FCS $=001$**.`,
      },
      {
        id: 'kodszo',
        prompt: 'Mi a teljes kódszó? (7 bit)',
        hints: ['$x^ru(x)\\oplus\\text{FCS}$: a nullák helyére kerül a maradék.', '$1101\\,000\\oplus001$'],
        expected: { kind: 'term', accept: ['1101001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1101000'] }, msg: 'Ez csak az eltolt üzenet. A három nulla helyére az FCS ($001$) kerül.' },
          { when: { kind: 'term', accept: ['1101001000'] }, msg: 'Az FCS nem az eltolt üzenet **mögé** kerül, hanem a nullák **helyére**: $1101\\,000\\oplus001$.' },
        ],
        explain: '**Képlet:** $x^ru(x)+\\big[x^ru(x)\\bmod g(x)\\big]$. **Behelyettesítés:** $1101\\,000\\oplus001$. **Számolva:** $1101\\,001$. Ellenőrzés: hányados$\\cdot g=1111\\cdot1011=1101001$, ez épp a kódszó, maradék $000$ ✓.',
      },
    ],
    summary: `- $x^3u(x)=1101\\,000$
- FCS $=001$ (hányados $1111$)
- kódszó: $1101\\,001$

**Csapda:** $r$ nulla kell (a fokszám, nem a bitszám); az FCS a maradék, nem a hányados.`,
  },
]
