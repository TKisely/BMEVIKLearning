import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema03.tex, 13–24. feladat.
// Kihagyva (elővizsga-duplikátum): 18. feladat = 2014/10 (f10_forraskod.ts, e14_10), 24. feladat = 2013/10 (f10_forraskod.ts, tartály).

const BIN = 'Bináris szót számjegyekkel írj, szóköz nélkül vagy szóközzel (pl. `10110`).'

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 13
  {
    id: 'tk03_13',
    exam: 'TK 3.13',
    topic: 'tk03',
    title: 'Kódtervezés: 2 bites üzenet, 2 hiba jelzése',
    statement: `Egy szisztematikus lineáris blokk-kódról tudjuk, hogy 2 bites üzenetei vannak, és 2 hibát tud detektálni.

- a) Mi lehet a generátormátrix?
- b) Legalább milyen hosszúak a kódszavak?
- c) Mekkora a kód súlya (a legkisebb nem nulla kódszósúly)?`,
    source: 'Tankönyv 3. fejezet, 13. feladat · ALL-IN 19…20. oldal (ai2016_01_05_4)',
    start: `Mindent a **kódtávolság** ($d_{\\min}$) vezérel. Először abból, hogy a kód 2 hibát biztosan jelez, határozd meg a szükséges $d_{\\min}$-t.

- b) A kódszóhosszra két korlátot nézz: a Singleton-korlátot ($d_{\\min}\\le n-k+1$), és mivel a kapott $d_{\\min}$ egy hiba **javítását** is lehetővé teszi, a Hamming-korlátot is (elég szindróma kell a hibátlan esetre és minden egybites hibára). A szigorúbb dönt.
- a) Ezután $G=[I_2\\,|\\,B]$ alakban keress olyan $B$-t, hogy mindhárom nem nulla kódszó súlya elérje $d_{\\min}$-t.
- c) Lineáris kódnál a legkisebb nem nulla súly éppen $d_{\\min}$.`,
    steps: [
      {
        id: 'dmin',
        prompt: 'Mekkora kódtávolság ($d_{\\min}$) kell ahhoz, hogy a kód 2 hibát biztosan jelezzen?',
        hints: ['A kód $d_{\\min}-1$ hibát jelez biztosan.', '$d_{\\min}-1=2$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: '$d_{\\min}=2$ csak **egy** hibát jelez ($d_{\\min}-1=1$). Két hiba jelzéséhez $d_{\\min}-1=2$ kell.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez a 2 hiba **javításához** kellene ($2t+1=5$). Itt csak jelezni kell: $d_{\\min}-1=2$.' },
        ],
        explain: `**Képlet:** jelzett hibák száma $=d_{\\min}-1$

**Behelyettesítés:** $d_{\\min}-1\\mapsto2$

**Számolva:** $d_{\\min}=3$

Két kódszó legalább 3 helyen tér el, így 1 vagy 2 bithibából sosem lesz másik kódszó.`,
      },
      {
        id: 'javit',
        prompt: 'Hány hibát tud ugyanez a kód ($d_{\\min}=3$) biztosan **javítani**?',
        hints: ['Javítani $\\lfloor(d_{\\min}-1)/2\\rfloor$ hibát lehet.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: '2 hibát **jelez**, de javítani csak $\\lfloor(3-1)/2\\rfloor=1$-et tud: két hiba után a vett szó közelebb lehet egy másik kódszóhoz.' },
        ],
        explain: '**Képlet:** $t=\\lfloor(d_{\\min}-1)/2\\rfloor$. **Behelyettesítés:** $d_{\\min}\\mapsto3$. **Számolva:** $t=1$. Ezért kell majd a Hamming-korlát is: a szindrómáknak minden egybites hibát meg kell különböztetniük.',
      },
      {
        id: 'singleton_kepl',
        prompt: 'b) Írd fel a Singleton-korlátból adódó alsó korlátot a kódszóhosszra ($n\\ge\\ ?$) $d$ (kódtávolság) és $k$ (üzenethossz) jelekkel!',
        hints: ['Singleton: $d_{\\min}\\le n-k+1$. Rendezd $n$-re.'],
        expected: { kind: 'formula', expr: 'd + k - 1', vars: { d: [2, 9], k: [1, 9] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'd + k + 1', vars: { d: [2, 9], k: [1, 9] } }, msg: 'Előjelhiba: $d\\le n-k+1$-ből $n\\ge d+k-1$.' },
          { when: { kind: 'formula', expr: 'd - k + 1', vars: { d: [2, 9], k: [1, 9] } }, msg: 'Rendezésnél a $-k$ átkerül a másik oldalra, tehát $+k$ lesz: $n\\ge d+k-1$.' },
        ],
        explain: '**Képlet:** $d_{\\min}\\le n-k+1\\ \\Rightarrow\\ n\\ge d_{\\min}+k-1$. A paritásbitek száma ($n-k$) legalább $d_{\\min}-1$.',
      },
      {
        id: 'singleton',
        prompt: 'b) Mekkora a Singleton-korlátból adódó legkisebb $n$?',
        hints: ['$n\\ge d_{\\min}+k-1$, $d_{\\min}=3$, $k=2$.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: '' }, msg: '$+1$-et írtál $-1$ helyett: $n\\ge3+2-1$.' }],
        explain: '**Képlet:** $n\\ge d_{\\min}+k-1$. **Behelyettesítés:** $d_{\\min}\\mapsto3$, $k\\mapsto2$. **Számolva:** $n\\ge4$. Ez csak szükséges feltétel; a Hamming-korlát ennél szigorúbb lehet.',
      },
      {
        id: 'hamming',
        prompt: 'b) A Hamming-korlátot ($1+n\\le2^{n-k}$) is figyelembe véve legalább milyen hosszúak a kódszavak?',
        hints: [
          'Egy hibát javító kódnál a $2^{n-k}$ szindrómának ki kell adnia a hibátlan esetet (1) és mind az $n$ egybites hibát.',
          'Próbáld ki: $n=4$: $1+4\\le2^2$? $n=5$: $1+5\\le2^3$?',
        ],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez csak a Singleton-korlát. $n=4$-nél $2^{4-2}=4$ szindróma van, de $1+4=5$ eset kellene: a Hamming-korlát nem teljesül.' },
        ],
        explain: `**Képlet:** $1+n\\le2^{n-k}$

**Behelyettesítés:** $k\\mapsto2$; $n=4$: $5\\not\\le4$; $n=5$: $6\\le8$

**Számolva:** $n_{\\min}=5$

Három paritásbit kell: 2 paritásbittel csak 4 szindróma lenne, ez nem elég a hibátlan esetre és a 4 egybites hibára.`,
      },
      {
        id: 'G',
        prompt: 'a) Melyik generátormátrix ad megfelelő kódot ($d_{\\min}=3$)?',
        hints: [
          'Számold ki a három nem nulla kódszót: a két sort és a két sor XOR-ját. Mindegyik súlya legalább 3 kell legyen.',
          'A $B$ részben soronként legalább két egyes kell, és a két $B$-sor legalább egy helyen különbözzön.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '$G=[10111;\\ 01011]$', correct: true },
            { text: '$G=[10100;\\ 01011]$', why: 'Az első sor (10100) súlya csak 2, így $d_{\\min}=2$: két hibát már nem jelez biztosan.' },
            { text: '$G=[10111;\\ 01111]$', why: 'A két sor XOR-ja $11000$, súlya 2, így $d_{\\min}=2$. A $B$-sorok (111 és 111) azonosak, ezért az összegük csak a két egyesből áll.' },
            { text: '$G=[1011;\\ 0110]$', why: 'Négy bites kódszavak: a b) rész szerint $n=4$ nem elég. Valóban: a második sor súlya 2.' },
          ],
        },
        explain: '$G=[I_2\\,|\\,B]$, $B=[111;\\,011]$. Kódszavak: $10111$ ($w=4$), $01011$ ($w=3$), $10111\\oplus01011=11100$ ($w=3$). A legkisebb súly 3, tehát $d_{\\min}=3$ ✓. (Más jó $G$ is van.)',
      },
      {
        id: 'kodszo11',
        prompt: `a) Ezzel a $G$-vel mi a 11 üzenet kódszava? ${BIN}`,
        hints: ['A kódszó $G$ azon sorainak XOR-ja, ahol az üzenetben 1-es áll: itt mindkét soré.', '$10111\\oplus01011$'],
        expected: { kind: 'term', accept: ['11100'] },
        mistakes: [{ when: { kind: 'term', accept: ['11111'] }, msg: 'VAGY-ot (OR) számoltál. Bináris kódnál modulo 2 összeadás (XOR) kell: $1\\oplus1=0$.' }],
        explain: '$10111\\oplus01011=11100$. Az első két bit maga az üzenet (11), ahogy szisztematikus kódnál kell.',
      },
      {
        id: 'suly',
        prompt: 'c) Mekkora a kód súlya (a legkisebb nem nulla kódszósúly)?',
        hints: ['Súlyok: $10111$, $01011$, $11100$. Lineáris kódnál ez egyenlő $d_{\\min}$-nel.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A 4 a legnagyobb súly (10111). A kód súlya a **legkisebb** nem nulla súly.' }],
        explain: '$w_{\\min}=\\min(4,3,3)=3=d_{\\min}$. Lineáris kódban két kódszó távolsága a különbségük (XOR-juk) súlya, ami szintén kódszó, ezért $d_{\\min}=w_{\\min}$.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| szükséges $d_{\\min}$ | 3 (2 hibát jelez, 1-et javít) |
| b) $n_{\\min}$ | 5 (Singleton 4, de Hamming-korlát miatt 5) |
| a) $G$ | pl. $[10111;\\ 01011]$ |
| c) kód súlya | $w_{\\min}=d_{\\min}=3$ |

**Csapda:** a Singleton-korlát ($n\\ge4$) önmagában nem elég; mivel a kód egy hibát javít is, a Hamming-korlát $n=5$-öt ad.`,
  },
  // ------------------------------------------------------------------ 14
  {
    id: 'tk03_14',
    exam: 'TK 3.14',
    topic: 'tk03',
    title: 'Nem szisztematikus (7,3) kód három kódszóból',
    statement: `A $G$ generátormátrixú lineáris kódban a 001 üzenethez 0101011, a 110-hez 1011011, a 101-hez 1000110 kódszó tartozik.

- a) Adja meg a 000 üzenet kódszavát!
- b) Hány kódszava van a kódnak, és legfeljebb hányféle szindróma fordulhat elő?
- c) Hány hibát jelez és hányat javít a kód?`,
    source: 'Tankönyv 3. fejezet, 14. feladat · ALL-IN 104…105. oldal (aiD_4_2)',
    start: `A kulcs a **linearitás**: két üzenet XOR-jához a két kódszó XOR-ja tartozik. Ebből a három megadott kódszóból az összes többi előállítható.

- a) A nulla üzenet kódszava minden lineáris kódban a csupa nulla szó.
- b) $k=3$, $n=7$: a darabszámok kettő hatványai.
- c) Állítsd elő mind a 8 kódszót, és nézd a legkisebb nem nulla súlyt: ez a $d_{\\min}$, ebből jön a jelzés és a javítás.`,
    steps: [
      {
        id: 'k000',
        prompt: `a) Mi a 000 üzenet kódszava? ${BIN}`,
        hints: ['Lineáris kódban $0\\cdot G=0$.'],
        expected: { kind: 'term', accept: ['0000000'] },
        mistakes: [{ when: { kind: 'term', accept: ['000'] }, msg: 'A kódszó 7 bites ($n=7$), nem 3 bites. A csupa nulla üzenethez a csupa nulla, 7 bites kódszó tartozik.' }],
        explain: '$000\\cdot G=0000000$. Lineáris kódban a nulla szó mindig kódszó.',
      },
      {
        id: 'k100',
        prompt: `Mi a 100 üzenet kódszava? ${BIN}`,
        hints: ['$100=001\\oplus101$, tehát a kódszó is a két kódszó XOR-ja.', '$0101011\\oplus1000110$'],
        expected: { kind: 'term', accept: ['1101101'] },
        mistakes: [{ when: { kind: 'term', accept: ['1101111'] }, msg: 'VAGY-ot (OR) számoltál: $1\\oplus1=0$, nem 1.' }],
        explain: '$100=001\\oplus101\\ \\to\\ 0101011\\oplus1000110=1101101$.',
      },
      {
        id: 'k010',
        prompt: `Mi a 010 üzenet kódszava? ${BIN}`,
        hints: ['$010=110\\oplus100$.', '$1011011\\oplus1101101$'],
        expected: { kind: 'term', accept: ['0110110'] },
        explain: '$010=110\\oplus100\\ \\to\\ 1011011\\oplus1101101=0110110$. Hasonlóan $011\\to0011101$, $111\\to1110000$.',
      },
      {
        id: 'kodszavak',
        prompt: 'b) Hány kódszava van a kódnak?',
        hints: ['$k=3$ bites üzenetek: mindegyikhez egy kódszó.'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 128, unit: '' }, msg: '$2^7=128$ az összes 7 bites szó. Kódszó csak annyi van, ahány üzenet: $2^k$.' },
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'Ez a nem nulla kódszavak száma. A 0000000 is kódszó.' },
        ],
        explain: '**Képlet:** $2^k$. **Behelyettesítés:** $k\\mapsto3$. **Számolva:** $2^3=8$ kódszó.',
      },
      {
        id: 'szindromak',
        prompt: 'b) Legfeljebb hányféle szindróma fordulhat elő?',
        hints: ['A szindróma hossza a paritásbitek száma: $n-k$.', '$2^{7-3}$'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ez a kódszavak száma ($2^k$). A szindróma $n-k=4$ bites, tehát $2^4$ féle.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a szindróma **hossza** bitben ($n-k$). Hányféle 4 bites szó van?' },
        ],
        explain: '**Képlet:** $2^{n-k}$. **Behelyettesítés:** $n\\mapsto7$, $k\\mapsto3$. **Számolva:** $2^4=16$ szindróma.',
      },
      {
        id: 'dmin',
        prompt: 'c) Mekkora a kód kódtávolsága ($d_{\\min}$)?',
        hints: [
          'Lineáris kódnál $d_{\\min}$ = a legkisebb nem nulla kódszósúly.',
          'A hét nem nulla kódszó: 1101101, 0110110, 0101011, 1011011, 1000110, 0011101, 1110000.',
        ],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A megadott három kódszóban van 3-as súlyú is (1000110), és a 111 kódszava, 1110000 is 3-as súlyú. Mind a 7 nem nulla kódszót nézd meg.' }],
        explain: 'Súlyok: $5,\\ 4,\\ 4,\\ 5,\\ 3,\\ 4,\\ 3$ → $d_{\\min}=3$.',
      },
      {
        id: 'jelez',
        prompt: 'c) Hány hibát jelez biztosan?',
        hints: ['$d_{\\min}-1$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: '3 hiba már átvihet egy kódszót egy másikba. Jelezni $d_{\\min}-1$ hibát lehet.' }],
        explain: '**Képlet:** $d_{\\min}-1$. **Behelyettesítés:** $3-1$. **Számolva:** 2 hibát jelez.',
      },
      {
        id: 'javit',
        prompt: 'c) Hány hibát javít biztosan?',
        hints: ['$\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a jelzett hibák száma. Javítani $\\lfloor(3-1)/2\\rfloor=1$ hibát lehet.' }],
        explain: '**Képlet:** $\\lfloor(d_{\\min}-1)/2\\rfloor$. **Behelyettesítés:** $\\lfloor2/2\\rfloor$. **Számolva:** 1 hibát javít.',
      },
    ],
    summary: `| üzenet | kódszó | súly |
|---|---|---|
| 000 | 0000000 | 0 |
| 001 | 0101011 | 4 |
| 010 | 0110110 | 4 |
| 011 | 0011101 | 4 |
| 100 | 1101101 | 5 |
| 101 | 1000110 | 3 |
| 110 | 1011011 | 5 |
| 111 | 1110000 | 3 |

- b) 8 kódszó, 16 szindróma. c) $d_{\\min}=3$: 2 hibát jelez, 1-et javít.
- **Csapda:** a kód nem szisztematikus, az üzenet bitjei nem látszanak a kódszóban; csak a linearitásra (XOR) lehet támaszkodni.`,
  },
  // ------------------------------------------------------------------ 15
  {
    id: 'tk03_15',
    exam: 'TK 3.15',
    topic: 'tk03',
    title: 'G = [10011; 01110], v = 10101',
    statement: `Bináris, lineáris, szisztematikus blokk-kód, $G=[10011;\\ 01110]$.

- a) Adja meg a kódszavakat! Mi lehetett a legvalószínűbb üzenet, ha a vett blokk $v=(10101)$?
- b) Adja meg a paritásellenőrző mátrixot és a $v$ szindrómáját!`,
    source: 'Tankönyv 3. fejezet, 15. feladat · ALL-IN 105. oldal (aiD_4_3, saját megoldás)',
    start: `$G=[I_2\\,|\\,B]$ alakú, tehát az első két bit az üzenet, a maradék három a paritás.

- a) A négy kódszó: a nulla szó, a két sor és a két sor XOR-ja. A legvalószínűbb elküldött kódszó a $v$-hez **legközelebbi** (legkisebb Hamming-távolságú); az üzenet ennek első két bitje.
- b) $H^T$ felül $B$, alul a $3\\times3$-as egységmátrix. A szindróma $v$ egyeseinek helyén álló $H^T$-sorok XOR-ja. Ha $s$ megegyezik $H^T$ valamelyik sorával, az mutatja a hibás bitet: ellenőrizd, hogy egyezik-e az a) eredményével.`,
    steps: [
      {
        id: 'kodszavak',
        prompt: 'a) Sorold fel a kód mind a négy kódszavát (vesszővel elválasztva)!',
        hints: ['A kódszavak: $00\\cdot G$, $10\\cdot G$, $01\\cdot G$, $11\\cdot G$.', 'A negyedik: $10011\\oplus01110$.'],
        expected: { kind: 'set', items: [['00000'], ['10011'], ['01110'], ['11101']] },
        explain: '$00000,\\ 10011,\\ 01110,\\ 10011\\oplus01110=11101$.',
      },
      {
        id: 'legkozelebbi',
        prompt: `a) Melyik kódszó van a legközelebb a vett $v=10101$ szóhoz? ${BIN}`,
        hints: ['Számold ki a Hamming-távolságot mind a négy kódszótól: hány helyen tér el?', '$10101\\oplus11101=01000$'],
        expected: { kind: 'term', accept: ['11101'] },
        mistakes: [{ when: { kind: 'term', accept: ['10011'] }, msg: '$d(10101,10011)=2$ (a 3. és 4. bit tér el). Van olyan kódszó, amely csak 1 helyen tér el.' }],
        explain: '$d(v,\\cdot)$: $00000\\to3$, $10011\\to2$, $01110\\to4$, $11101\\to1$. A legközelebbi $\\hat c=11101$, a 2. bit romlott el.',
      },
      {
        id: 'u',
        prompt: 'a) Mi a legvalószínűbb üzenet?',
        hints: ['Szisztematikus kódnál az üzenet a kódszó első $k=2$ bitje.'],
        expected: { kind: 'term', accept: ['11'] },
        mistakes: [{ when: { kind: 'term', accept: ['10'] }, msg: 'Ez $v$ első két bitje, javítás nélkül. Előbb a legközelebbi kódszóra (11101) kell javítani.' }],
        explain: '$\\hat c=11101\\Rightarrow\\hat u=11$.',
      },
      {
        id: 'HT',
        prompt: 'b) Add meg $H^T$ öt sorát egymás után, pontosvesszővel elválasztva (pl. `abc; def; …`)!',
        hints: ['$G=[I_2\\,|\\,B]$, $B=[011;\\,110]$.', '$H^T$ felül $B$ két sora, alatta a $3\\times3$-as egységmátrix.'],
        expected: { kind: 'term', accept: ['011;110;100;010;001'] },
        mistakes: [{ when: { kind: 'term', accept: ['100;010;001;011;110'] }, msg: 'Fordított a sorrend: $H^T$ **felül** $B$ (az üzenetbitekhez tartozó sorok), alul az egységmátrix (a paritásbitekhez).' }],
        explain: `$H^T=\\begin{bmatrix}0&1&1\\\\1&1&0\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}$, azaz $H=[B^T\\,|\\,I_3]$. Minden kódszóra $c\\,H^T=0$.`,
      },
      {
        id: 's',
        prompt: 'b) Mekkora a $v=10101$ szindrómája?',
        hints: ['$v$-ben az 1., 3. és 5. bit 1-es: ezeknek a $H^T$-soroknak a XOR-ja.', '$011\\oplus100\\oplus001$'],
        expected: { kind: 'term', accept: ['110'] },
        mistakes: [
          { when: { kind: 'term', accept: ['000'] }, msg: 'Nulla szindróma kódszót jelentene, de $10101$ nem kódszó. Számold újra: $011\\oplus100\\oplus001$.' },
          { when: { kind: 'term', accept: ['111'] }, msg: 'VAGY-ot számoltál. Bitenként XOR kell: $011\\oplus100=111$, majd $111\\oplus001=110$.' },
        ],
        explain: '**Képlet:** $s=v\\,H^T$. **Behelyettesítés:** $v$ 1., 3., 5. bitje ↦ $H^T$ 1., 3., 5. sora. **Számolva:** $s=011\\oplus100\\oplus001=110$.',
      },
      {
        id: 'hibahely',
        prompt: 'b) A szindróma alapján hányadik bit hibás?',
        hints: ['Keresd meg $s=110$-t $H^T$ sorai között.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        explain: '$s=110$ a $H^T$ **2. sora**, tehát egy hibát feltételezve a 2. bit romlott el: $10101\\to11101$, $\\hat u=11$. Egyezik az a) résszel.',
      },
    ],
    summary: `- Kódszavak: 00000, 10011, 01110, 11101.
- a) $\\hat c=11101$, $\\hat u=11$ (távolság 1).
- b) $H^T$ sorai: 011, 110, 100, 010, 001; $s=110$ = 2. sor → a 2. bit hibás.

**Csapda:** az üzenet nem $v$ első két bitje (10), hanem a javított kódszóé. A forrás megjegyzi, hogy a feladat adatai elmosódott képről származnak.`,
  },
  // ------------------------------------------------------------------ 16
  {
    id: 'tk03_16',
    exam: 'TK 3.16',
    topic: 'tk03',
    title: 'G = [10101; 01011], v = 11101',
    statement: `Egy bináris, lineáris, szisztematikus kód generátormátrixa $G=[10101;\\ 01011]$.

- a) Adja meg a kódszavakat! Mi lehetett a legvalószínűbb üzenet, ha a vett szó $v=(11101)$?
- b) Adja meg a paritásellenőrző mátrixot és a $v$ szindrómáját!
- c) Hány hibát jelez és hányat javít a kód biztosan?`,
    source: 'Tankönyv 3. fejezet, 16. feladat · ALL-IN 106. oldal (aiD_4_7), 5-ösöm 19. oldal',
    start: `Ugyanaz a menet, mint minden $(5,2)$-es szisztematikus kódnál.

- a) Négy kódszó: 0, a két sor, és a két sor XOR-ja. A legvalószínűbb az, amelyik $v$-hez a legközelebb van.
- b) $G=[I_2\\,|\\,B]$-ből $H=[B^T\\,|\\,I_3]$. A szindróma $v$ egyeseinek helyén álló $H^T$-sorok XOR-ja; ha egy $H^T$-sorral egyezik, az a hibás bit.
- c) A legkisebb nem nulla súly adja $d_{\\min}$-t, ebből a jelzés és a javítás.`,
    steps: [
      {
        id: 'k11',
        prompt: `a) Mi a 11 üzenet kódszava? ${BIN}`,
        hints: ['$10101\\oplus01011$'],
        expected: { kind: 'term', accept: ['11110'] },
        mistakes: [{ when: { kind: 'term', accept: ['11111'] }, msg: 'VAGY-ot számoltál; XOR kell: $1\\oplus1=0$ az 5. helyen.' }],
        explain: '$10101\\oplus01011=11110$. A kód: $00000,\\ 10101,\\ 01011,\\ 11110$.',
      },
      {
        id: 'u',
        prompt: 'a) Mi a legvalószínűbb üzenet, ha $v=11101$?',
        hints: ['Távolságok: $d(11101,00000)$, $d(11101,10101)$, $d(11101,01011)$, $d(11101,11110)$.', 'A legközelebbi kódszó első két bitje az üzenet.'],
        expected: { kind: 'term', accept: ['10'] },
        mistakes: [{ when: { kind: 'term', accept: ['11'] }, msg: 'Ez $v$ első két bitje. A 11110 kódszó 2 helyen tér el $v$-től, a 10101 csak 1 helyen.' }],
        explain: '$d(v,\\cdot)=4,\\ 1,\\ 3,\\ 2$ → $\\hat c=10101$, $\\hat u=10$ (a 2. bit romlott el).',
      },
      {
        id: 'H',
        prompt: 'b) Add meg $H$ három sorát egymás után, pontosvesszővel elválasztva (pl. `abcde; …`)!',
        hints: ['$B=[101;\\,011]$; $H=[B^T\\,|\\,I_3]$.', '$B^T$ sorai: 10, 01, 11. Mindegyik mögé az egységmátrix egy sora.'],
        expected: { kind: 'term', accept: ['10100;01010;11001'] },
        mistakes: [{ when: { kind: 'term', accept: ['101;011;100;010;001'] }, msg: 'Ez $H^T$ (5 sor, 3 oszlop). $H$ 3 sorból és 5 oszlopból áll: $H=[B^T\\,|\\,I_3]$.' }],
        explain: `$H=\\begin{bmatrix}1&0&1&0&0\\\\0&1&0&1&0\\\\1&1&0&0&1\\end{bmatrix}$; $H^T$ sorai: 101, 011, 100, 010, 001.`,
      },
      {
        id: 's',
        prompt: 'b) Mekkora a $v=11101$ szindrómája?',
        hints: ['$v$-ben az 1., 2., 3. és 5. bit 1-es.', '$101\\oplus011\\oplus100\\oplus001$'],
        expected: { kind: 'term', accept: ['011'] },
        mistakes: [{ when: { kind: 'term', accept: ['110'] }, msg: 'Kimaradt az 5. bithez tartozó sor (001). Mind a négy egyes helyén álló sort össze kell adni.' }],
        explain: '**Képlet:** $s=v\\,H^T$. **Behelyettesítés:** 1., 2., 3., 5. sor. **Számolva:** $101\\oplus011=110$, $110\\oplus100=010$, $010\\oplus001=011$. Ez $H^T$ **2. sora**: a 2. bit hibás, $\\hat c=10101$ ✓.',
      },
      {
        id: 'dmin',
        prompt: 'c) Mekkora $d_{\\min}$?',
        hints: ['A nem nulla kódszavak súlya: $10101$, $01011$, $11110$.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A 4 a legnagyobb súly (11110). $d_{\\min}$ a **legkisebb** nem nulla súly.' }],
        explain: '$w=3,\\ 3,\\ 4\\Rightarrow d_{\\min}=3$.',
      },
      {
        id: 'jelez',
        prompt: 'c) Hány hibát jelez biztosan?',
        hints: ['$d_{\\min}-1$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a javítható hibák száma. Jelezni $d_{\\min}-1=2$ hibát lehet.' }],
        explain: '**Képlet:** $d_{\\min}-1$. **Számolva:** $3-1=2$ hibát jelez.',
      },
      {
        id: 'javit',
        prompt: 'c) Hány hibát javít biztosan?',
        hints: ['$\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a jelzett hibák száma. Javítani $\\lfloor(3-1)/2\\rfloor=1$-et lehet.' }],
        explain: '**Képlet:** $\\lfloor(d_{\\min}-1)/2\\rfloor$. **Számolva:** $\\lfloor2/2\\rfloor=1$ hibát javít.',
      },
    ],
    summary: `- Kódszavak: 00000, 10101, 01011, 11110.
- a) $\\hat c=10101$, $\\hat u=10$.
- b) $H=[10100;\\ 01010;\\ 11001]$, $s=011$ = $H^T$ 2. sora.
- c) $d_{\\min}=3$: 2 hibát jelez, 1-et javít.

**Csapda:** a szindrómánál mind a négy egyes bit sorát add össze, és a végén ellenőrizd, hogy a javított szó tényleg kódszó.`,
  },
  // ------------------------------------------------------------------ 17
  {
    id: 'tk03_17',
    exam: 'TK 3.17',
    topic: 'tk03',
    title: 'Öt kódszó: négy állítás',
    statement: `Egy kód kódszavai 10101, 01010, 00011, 11100, 11111. Melyik állítás igaz?

- A) $d_{\\min}=2$.
- B) Egy bithiba mindig javítható.
- C) Egy bithiba mindig észlelhető.
- D) Ez nem szisztematikus kód.`,
    source: 'Tankönyv 3. fejezet, 17. feladat · ALL-IN 105. oldal (aiD_4_5, beugró)',
    start: `Először döntsd el, lineáris-e a kód: ha igen, $d_{\\min}$ a legkisebb nem nulla súly; ha nem, a **páronkénti** távolságokat kell végignézni.

- A) A kapott $d_{\\min}$-t vesd össze az állítással.
- B), C) $d_{\\min}$-ből: jelez $d_{\\min}-1$, javít $\\lfloor(d_{\\min}-1)/2\\rfloor$ hibát.
- D) Szisztematikus kódnál a kódszavak száma $2^k$.`,
    steps: [
      {
        id: 'linearis',
        prompt: 'Miért nem elég itt a legkisebb kódszósúlyt nézni $d_{\\min}$-hez?',
        hints: ['Lineáris kódban két kódszó XOR-ja is kódszó, és a 0 mindig kódszó. Teljesül ez itt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs benne 00000, tehát nem lineáris: páronként kell nézni', correct: true },
            { text: 'Mert a kód 5 bites, és ott a súly mindig kisebb a távolságnál', why: 'A kódszóhossztól ez nem függ. A súly = távolság csak lineáris kódnál igaz, ez pedig nem lineáris (nincs benne a nulla szó).' },
            { text: 'Elég lenne, a legkisebb súly ($w=2$) éppen $d_{\\min}$', why: 'Itt véletlenül egyezik, de nem lineáris kódnál ez nem garantált: a súly a nulla szótól mért távolság, a 00000 pedig nem kódszó.' },
            { text: 'Mert 5 kódszóhoz mindig páros $d_{\\min}$ tartozik', why: 'Ilyen szabály nincs. Az ok az, hogy a kód nem lineáris (nincs benne 00000).' },
          ],
        },
        explain: 'Lineáris kódban a 0 kódszó, és $d(a,b)=w(a\\oplus b)$. Itt a 00000 nincs a kódszavak közt, tehát a kód nem lineáris: a 10 páronkénti távolságot kell nézni.',
      },
      {
        id: 'dmin',
        prompt: 'A) Mekkora a kód $d_{\\min}$-je?',
        hints: ['Nézd pl. $d(10101,11111)$, $d(01010,00011)$, $d(11100,11111)$. Van-e 1 távolságú pár?'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: 'Van 2 távolságú pár is, pl. $d(10101,11111)=2$ (a 2. és 4. bit tér el).' }],
        explain: '$d(10101,11111)=2$, $d(01010,00011)=2$, $d(11100,11111)=2$, és nincs 1 távolságú pár → $d_{\\min}=2$. Az **A) igaz**.',
      },
      {
        id: 'B',
        prompt: 'B) Igaz-e, hogy egy bithiba mindig javítható? (igen / nem)',
        hints: ['Javítani $\\lfloor(d_{\\min}-1)/2\\rfloor$ hibát lehet.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: '$d_{\\min}=2$: $\\lfloor1/2\\rfloor=0$ hibát javít. Egy hiba után a vett szó két kódszótól is 1 távolságra lehet (pl. 10111 a 10101-től és a 11111-től).' }],
        explain: '$\\lfloor(2-1)/2\\rfloor=0$: egy hibát sem javít biztosan. **B) hamis.**',
      },
      {
        id: 'C',
        prompt: 'C) Igaz-e, hogy egy bithiba mindig észlelhető? (igen / nem)',
        hints: ['Jelezni $d_{\\min}-1$ hibát lehet.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '$d_{\\min}-1=1$: egy bithibából sosem lesz másik kódszó, mert minden pár legalább 2 helyen tér el. Tehát észlelhető.' }],
        explain: '$d_{\\min}-1=1$ hibát jelez. **C) igaz.**',
      },
      {
        id: 'D',
        prompt: 'D) Igaz-e, hogy ez **nem** szisztematikus kód? (igen / nem)',
        hints: ['Szisztematikus kódnál minden $k$ bites üzenet változatlanul megjelenik, tehát $2^k$ kódszó van. Hány kódszó van itt?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '5 kódszó van, az 5 nem kettő hatványa, így nincs olyan $k$, amire minden $k$ bites üzenet szerepelne: a kód nem lehet szisztematikus. Az állítás tehát igaz.' }],
        explain: '$5\\ne2^k$, tehát nem szisztematikus: **D) igaz.**',
      },
      {
        id: 'osszes',
        prompt: 'Sorold fel az összes igaz állítás betűjelét (vesszővel)!',
        hints: ['Az előző lépések alapján: A ?, B ?, C ?, D ?'],
        expected: { kind: 'set', items: [['A'], ['C'], ['D']] },
        explain: '**A, C, D igaz, B hamis.**',
      },
    ],
    summary: `| állítás | igaz? | indok |
|---|---|---|
| A) $d_{\\min}=2$ | igen | pl. $d(10101,11111)=2$, 1-es távolság nincs |
| B) 1 hiba javítható | nem | $\\lfloor1/2\\rfloor=0$ |
| C) 1 hiba észlelhető | igen | $d_{\\min}-1=1$ |
| D) nem szisztematikus | igen | $5\\ne2^k$ |

**Csapda:** a kód nem lineáris, ezért a páronkénti távolságokat kell nézni, nem a súlyokat.`,
  },
  // ------------------------------------------------------------------ 19
  {
    id: 'tk03_19',
    exam: 'TK 3.19',
    topic: 'tk03',
    title: 'a → 1, b → 10, c → 100',
    statement: `Az a, b, c karakterekből álló üzeneteket a 0, 1 ábécével kódoljuk: a → 1, b → 10, c → 100. Melyik állítás igaz?

- A) Az 1011001001 a „bacca” kódja.
- B) Ez prefix kód.
- C) Létezik olyan prefix kód, amelynek kódszóhosszai megegyeznek ezekkel.
- D) A kód egyértelműen dekódolható.`,
    source: 'Tankönyv 3. fejezet, 19. feladat · ALL-IN 106. oldal (aiD_4_6, beugró)',
    start: `Négy külön kérdés.

- A) Fűzd össze a kódszavakat a „bacca” betűi szerint, és hasonlítsd össze.
- B) Prefix kódban egyik kódszó sem eleje egy másiknak.
- C) A hosszakra (1, 2, 3) számold ki a Kraft-összeget; ha legfeljebb 1, létezik prefix kód.
- D) Figyeld meg, mivel kezdődik minden kódszó: segít-e ez a szétvágásban?`,
    steps: [
      {
        id: 'bacca',
        prompt: `A) Mi a „bacca” kódja? ${BIN}`,
        hints: ['b=10, a=1, c=100, c=100, a=1: fűzd össze.'],
        expected: { kind: 'term', accept: ['1011001001'] },
        explain: '$10\\,|\\,1\\,|\\,100\\,|\\,100\\,|\\,1=1011001001$, ez egyezik a megadottal: **A) igaz.**',
      },
      {
        id: 'prefix',
        prompt: 'B) Prefix kód-e? (igen / nem)',
        hints: ['Eleje-e valamelyik kódszó egy másiknak?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Az „1” eleje a „10”-nek (és a „100”-nak), a „10” eleje a „100”-nak. Ez nem prefix kód.' }],
        explain: 'Az 1 eleje a 10-nek: **B) hamis.**',
      },
      {
        id: 'kraft',
        prompt: 'C) Mennyi a Kraft-összeg ($\\sum2^{-l_i}$) az 1, 2, 3 hosszakra?',
        hints: ['$2^{-1}+2^{-2}+2^{-3}$'],
        expected: { kind: 'number', value: 0.875, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez a hosszak összege. A Kraft-összegben $2^{-l_i}$ tagok vannak.' },
          { when: { kind: 'number', value: 14, unit: '' }, msg: 'Pozitív kitevővel számoltál ($2+4+8$). A tagok $2^{-l_i}$: $\\tfrac12+\\tfrac14+\\tfrac18$.' },
        ],
        explain: '**Képlet:** $K=\\sum2^{-l_i}$. **Behelyettesítés:** $l\\mapsto1,2,3$. **Számolva:** $0{,}5+0{,}25+0{,}125=0{,}875\\le1$.',
      },
      {
        id: 'C',
        prompt: 'C) Létezik-e prefix kód ezekkel a hosszakkal? (igen / nem)',
        hints: ['Kraft tétele: ha $K\\le1$, létezik ilyen hosszú prefix kód.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'Ez a kód nem prefix, de **létezik** ugyanilyen hosszú prefix kód, mert $K=0{,}875\\le1$. Például 0, 10, 110.' }],
        explain: '$K=0{,}875\\le1$, tehát létezik; például $0,\\ 10,\\ 110$. **C) igaz.**',
      },
      {
        id: 'D',
        prompt: 'D) Miért egyértelműen dekódolható ez a kód, bár nem prefix?',
        hints: ['Nézd meg, hol áll 1-es a kódszavakban.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Minden kódszó 1-gyel kezdődik, utána csak 0 jön', correct: true },
            { text: 'Mert a Kraft-összeg kisebb 1-nél', why: 'A Kraft–McMillan-feltétel csak **szükséges** az egyértelmű dekódolhatósághoz, nem elégséges. Ennél a kódnál a szerkezete miatt működik.' },
            { text: 'Mert a kódszavak különböző hosszúak', why: 'Különböző hossz nem elég (pl. 0, 01, 10: a 010 lehet 0|10 vagy 01|0). Itt az 1-es kezdés a döntő.' },
            { text: 'Nem egyértelmű: az 110 lehet „a|b” vagy „c”', why: 'Az 110 csak „a|b” lehet (1|10), mert a c kódja 100, nem 110. Minden 1-es új kódszót kezd.' },
          ],
        },
        explain: 'Minden 1-es egy új kódszó elejét jelzi („vesszőkód”), ezért a sorozat mindig egyértelműen szétvágható, csak egy kódszónyit később derül ki a határ. **D) igaz.**',
      },
      {
        id: 'osszes',
        prompt: 'Sorold fel az összes igaz állítás betűjelét (vesszővel)!',
        hints: ['A ?, B ?, C ?, D ?'],
        expected: { kind: 'set', items: [['A'], ['C'], ['D']] },
        explain: '**A, C, D igaz, B hamis.** Ez a kód egyértelműen dekódolható, de nem azonnal: a prefixmentesség elégséges, de nem szükséges feltétel.',
      },
    ],
    summary: `| állítás | igaz? | indok |
|---|---|---|
| A) bacca = 1011001001 | igen | 10·1·100·100·1 |
| B) prefix | nem | 1 eleje a 10-nek |
| C) létezik prefix ilyen hosszakkal | igen | $K=0{,}875\\le1$, pl. 0, 10, 110 |
| D) egyértelmű | igen | minden 1-es új szót kezd |

**Csapda:** nem prefix ≠ nem dekódolható egyértelműen.`,
  },
  // ------------------------------------------------------------------ 20
  {
    id: 'tk03_20',
    exam: 'TK 3.20',
    topic: 'tk03',
    title: 'Hétszintű kvantáló, Huffman, bitsebesség',
    statement: `Egy 2 kHz sávszélességű alapsávi analóg jelet digitalizálunk, a Nyquist szerinti minimális mintavételi frekvenciával. A kvantáló hét értékre kerekít: $\\{-3,-2,-1,0,+1,+2,+3\\}$, ezek valószínűsége rendre 1/16, 1/16, 1/8, 1/2, 1/8, 1/16, 1/16. Veszteségmentes forráskódolást alkalmazunk, hibavédő és titkosító kódolás nélkül.

- a) Mennyire lehet kicsi az átlagos kódszóhossz, és legalább mekkora bitsebesség kell?
- b) Készítsen Huffman- (vagy Shannon-) kódot!
- c) Mekkora az elért átlagos sebesség?`,
    source: 'Tankönyv 3. fejezet, 20. feladat · ALL-IN 104. oldal (aiD_4_1)',
    start: `Két szint: a mintavétel adja, hány szimbólum jön másodpercenként, a forráskódolás pedig, hány bit kell szimbólumonként.

- a) Nyquist: $f_s=2B$. Az átlagos kódszóhossz alsó korlátja az entrópia; a bitsebesség korlátja $f_s\\cdot H$.
- b) Mivel minden valószínűség kettő hatványa, a Huffman-kód hosszai pontosan $\\log_2(1/p_i)$.
- c) Számold ki $\\bar L$-t, és szorozd $f_s$-sel. Hasonlítsd a fix hosszú kódhoz.`,
    steps: [
      {
        id: 'fs',
        prompt: 'a) Mekkora a mintavételi frekvencia?',
        hints: ['Nyquist: $f_s=2B$.'],
        expected: { kind: 'number', value: 4000, unit: 'Hz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2000, unit: 'Hz' }, msg: 'Ez a jel sávszélessége. A Nyquist-frekvencia ennek kétszerese.' }],
        explain: '**Képlet:** $f_s=2B$. **Behelyettesítés:** $B\\mapsto2\\ \\mathrm{kHz}$. **Számolva:** $f_s=4\\ \\mathrm{kHz}$, azaz 4000 minta/s.',
        placeholder: 'kHz',
      },
      {
        id: 'H',
        prompt: 'a) Mekkora a forrás entrópiája (bit/szimbólum)?',
        hints: [
          '$H=\\sum p_i\\log_2(1/p_i)$.',
          'Csoportosíts: egy $\\tfrac12$, két $\\tfrac18$, négy $\\tfrac1{16}$; $\\log_22=1$, $\\log_28=3$, $\\log_216=4$.',
        ],
        expected: { kind: 'number', value: 2.25, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2.807, unit: 'bit' }, msg: 'Ez $\\log_27$, egyenlő valószínűségekre. A szintek nem egyformán valószínűek.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Ez a fix hosszú kód (3 bit 7 szintre). Az entrópia a valószínűségekből jön, és ennél kisebb.' },
        ],
        explain: `**Képlet:** $H=\\sum p_i\\log_2\\frac1{p_i}$

**Behelyettesítés:** $\\tfrac12\\cdot1+2\\cdot\\tfrac18\\cdot3+4\\cdot\\tfrac1{16}\\cdot4$

**Számolva:** $0{,}5+0{,}75+1=2{,}25\\ \\mathrm{bit}$

Az átlagos kódszóhossz ennél kisebb nem lehet.`,
        placeholder: 'bit',
      },
      {
        id: 'Rmin',
        prompt: 'a) Legalább mekkora bitsebesség kell?',
        hints: ['$R=f_s\\cdot H$'],
        expected: { kind: 'number', value: 9000, unit: 'bit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4500, unit: 'bit/s' }, msg: 'A sávszélességgel (2 kHz) szoroztál. Másodpercenként $f_s=4000$ minta jön.' },
          { when: { kind: 'number', value: 12000, unit: 'bit/s' }, msg: 'Ez a 3 bites fix kóddal adódik. A legkisebb sebesség az entrópiából jön: $4000\\cdot2{,}25$.' },
        ],
        explain: '**Képlet:** $R_{\\min}=f_s\\cdot H$. **Behelyettesítés:** $f_s\\mapsto4000\\ \\mathrm{1/s}$, $H\\mapsto2{,}25\\ \\mathrm{bit}$. **Számolva:** $R_{\\min}=9000\\ \\mathrm{bit/s}$.',
        placeholder: 'bit/s',
      },
      {
        id: 'hosszak',
        prompt: 'b) Milyen kódszóhosszakat ad a Huffman-kód a 0, ±1, ±2, ±3 szintekre?',
        hints: ['Ha minden $p_i$ kettő hatványa, akkor $l_i=\\log_2(1/p_i)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '0: 1 bit; ±1: 3 bit; ±2, ±3: 4 bit', correct: true },
            { text: '0: 1 bit; ±1: 2 bit; ±2, ±3: 4 bit', why: 'Kraft-összeg: $\\tfrac12+2\\cdot\\tfrac14+4\\cdot\\tfrac1{16}=1{,}25>1$: ilyen prefix kód nincs.' },
            { text: 'mind a hét szint: 3 bit', why: 'Ez a fix hosszú kód, átlaga 3 bit. A Huffman-kód a gyakori szintnek (0, $p=\\tfrac12$) rövidebb szót ad.' },
            { text: '0: 1 bit; a többi hat szint: 3 bit', why: 'Kraft-összeg: $\\tfrac12+6\\cdot\\tfrac18=1{,}25>1$: ilyen prefix kód nincs.' },
          ],
        },
        explain: '$l_i=\\log_2(1/p_i)$: $\\tfrac12\\to1$, $\\tfrac18\\to3$, $\\tfrac1{16}\\to4$. Egy lehetséges kód: $0\\to0$; $\\pm1\\to100,\\ 101$; $\\pm2,\\pm3\\to1100,\\ 1101,\\ 1110,\\ 1111$. Kraft: $\\tfrac12+\\tfrac28+\\tfrac4{16}=1$.',
      },
      {
        id: 'L',
        prompt: 'c) Mekkora a kód átlagos kódszóhossza?',
        hints: ['$\\bar L=\\sum p_i l_i$'],
        expected: { kind: 'number', value: 2.25, unit: 'bit', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 3.429, unit: 'bit' }, msg: 'A hosszak sima átlagát vetted ($24/7$). Valószínűséggel súlyozni kell: $\\sum p_i l_i$.' }],
        explain: '**Képlet:** $\\bar L=\\sum p_il_i$. **Behelyettesítés:** $\\tfrac12\\cdot1+2\\cdot\\tfrac18\\cdot3+4\\cdot\\tfrac1{16}\\cdot4$. **Számolva:** $\\bar L=2{,}25\\ \\mathrm{bit}=H$: a kód eléri az alsó korlátot.',
        placeholder: 'bit',
      },
      {
        id: 'R',
        prompt: 'c) Mekkora az elért átlagos bitsebesség?',
        hints: ['$R=f_s\\cdot\\bar L$'],
        expected: { kind: 'number', value: 9000, unit: 'bit/s', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 12000, unit: 'bit/s' }, msg: 'Ez a 3 bites fix kódé ($4000\\cdot3$). A Huffman-kód átlaga 2,25 bit.' }],
        explain: '**Képlet:** $R=f_s\\bar L$. **Behelyettesítés:** $4000\\cdot2{,}25$. **Számolva:** $9000\\ \\mathrm{bit/s}$, megegyezik az a)-beli alsó határral; fix 3 bites kóddal 12 000 bit/s lenne.',
        placeholder: 'bit/s',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $f_s$ | 4 kHz |
| $H$ | 2,25 bit |
| $R_{\\min}=f_sH$ | 9000 bit/s |
| Huffman-hosszak | 1, 3, 3, 4, 4, 4, 4 |
| $\\bar L$ | 2,25 bit $=H$ |
| elért sebesség | 9000 bit/s (fix kóddal 12 000) |

**Csapda:** $f_s=2B$, nem $B$; és az átlagot valószínűséggel súlyozzuk.`,
  },
  // ------------------------------------------------------------------ 21
  {
    id: 'tk03_21',
    exam: 'TK 3.21',
    topic: 'tk03',
    title: '90 és 10 %-os forrás: lehet 1 bit alatt?',
    statement: `Egy bináris forrás kimenetén 90%-os valószínűséggel „a”, 10%-kal „b” jelenik meg. Ha lehetséges, tervezzen olyan prefixmentes kódot, amelynek egy szimbólumra eső átlagos kódszóhossza szigorúan kisebb, mint 1. Ha nem lehetséges, indokolja!`,
    source: 'Tankönyv 3. fejezet, 21. feladat · ALL-IN 25. oldal (ai2016_06_07_2)',
    start: `Először az alsó korlátot nézd: ha az entrópia 1 bit alatt van, elvben lehetséges. Egyenként kódolva viszont minden szimbólum legalább 1 bitet kap.

A megoldás a **blokk-kódolás**: kódold a szimbólumokat **párokban**. Számold ki a négy pár (aa, ab, ba, bb) valószínűségét, készíts rájuk Huffman-kódot, és a páronkénti átlagot oszd 2-vel.`,
    steps: [
      {
        id: 'egyenkent',
        prompt: 'Lehet-e szimbólumonként (egyenként) kódolva 1 bit alatti az átlag?',
        hints: ['Két szimbólum, mindkettő kap egy kódszót. Mi a legrövidebb kódszó hossza?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: minden kódszó legalább 1 bites', correct: true },
            { text: 'Igen: az „a” kaphat 0 bites kódszót', why: 'Üres kódszót nem lehet dekódolni (és minden más kódszónak eleje lenne). Minden kódszó legalább 1 bit.' },
            { text: 'Igen, mert az entrópia 1 bit alatt van', why: 'Az entrópia az alsó korlát, de egyenként kódolva a kódszavak egész hosszúak, így az átlag legalább 1. A korlát csak blokk-kódolással közelíthető.' },
            { text: 'Nem, és semmilyen kóddal sem lehet', why: 'Párokban kódolva lehet: a gyakori „aa” pár egyetlen bitet kaphat, ez fél bit szimbólumonként.' },
          ],
        },
        explain: 'Egyenként a = 0, b = 1, az átlag pontosan 1 bit. Hogy ez alá menjünk, több szimbólumot kell együtt kódolni.',
      },
      {
        id: 'H',
        prompt: 'Mekkora a forrás entrópiája?',
        hints: ['$H=0{,}9\\log_2\\frac1{0{,}9}+0{,}1\\log_2\\frac1{0{,}1}$', '$0{,}9\\cdot0{,}152+0{,}1\\cdot3{,}32$'],
        expected: { kind: 'number', value: 0.469, unit: 'bit', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: 'bit' }, msg: 'Ez az egyenletes eloszlású bináris forrás entrópiája. Itt a valószínűségek 0,9 és 0,1.' }],
        explain: `**Képlet:** $H=\\sum p_i\\log_2\\frac1{p_i}$

**Behelyettesítés:** $p_a\\mapsto0{,}9$, $p_b\\mapsto0{,}1$

**Számolva:** $H=0{,}137+0{,}332=0{,}469\\ \\mathrm{bit}$

Mivel $H<1$, elvben lehetséges 1 bit alá menni.`,
        placeholder: 'bit',
      },
      {
        id: 'pab',
        prompt: 'Mekkora az „ab” pár valószínűsége?',
        hints: ['A szimbólumok függetlenek: a pár valószínűsége a szorzat.'],
        expected: { kind: 'number', value: 0.09, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.18, unit: '' }, msg: 'Ez „ab” és „ba” együtt. A két sorrend két külön pár (külön kódszót kap).' }],
        explain: '$p_{ab}=0{,}9\\cdot0{,}1=0{,}09$. A négy pár: aa 0,81; ab 0,09; ba 0,09; bb 0,01 (összeg 1).',
      },
      {
        id: 'huffman',
        prompt: 'Milyen kódszóhosszakat ad a Huffman-eljárás az aa, ab, ba, bb párokra?',
        hints: ['Összevonás: a két legkisebb $bb+ba=0{,}10$, majd $ab+0{,}10=0{,}19$, végül $0{,}19+aa$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'aa: 1, ab: 2, ba: 3, bb: 3', correct: true },
            { text: 'aa: 2, ab: 2, ba: 2, bb: 2', why: 'Ez a fix kód, átlaga 2 bit/pár = 1 bit/szimbólum, nem nyerünk vele semmit.' },
            { text: 'aa: 1, ab: 2, ba: 2, bb: 3', why: 'Kraft-összeg: $\\tfrac12+\\tfrac14+\\tfrac14+\\tfrac18=1{,}125>1$: ilyen prefix kód nincs.' },
            { text: 'aa: 1, ab: 3, ba: 3, bb: 3', why: 'Prefix kód létezik ilyen hosszakkal, de nem optimális: az egyik 3 bites szó rövidíthető 2-re (Kraft-összeg csak 0,875).' },
          ],
        },
        explain: 'Egy lehetséges kód: $aa\\to0$, $ab\\to10$, $ba\\to110$, $bb\\to111$.',
      },
      {
        id: 'L2',
        prompt: 'Mekkora az átlagos kódszóhossz **páronként**?',
        hints: ['$\\bar L_{\\text{pár}}=\\sum p_{\\text{pár}}\\,l_{\\text{pár}}$', '$0{,}81\\cdot1+0{,}09\\cdot2+0{,}09\\cdot3+0{,}01\\cdot3$'],
        expected: { kind: 'number', value: 1.29, unit: 'bit', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2.25, unit: 'bit' }, msg: 'A hosszak sima átlagát vetted ($9/4$). Valószínűséggel súlyozni kell.' }],
        explain: '**Képlet:** $\\bar L_{\\text{pár}}=\\sum p_il_i$. **Behelyettesítés:** $0{,}81\\cdot1+0{,}09\\cdot2+0{,}09\\cdot3+0{,}01\\cdot3$. **Számolva:** $\\bar L_{\\text{pár}}=1{,}29\\ \\mathrm{bit/pár}$.',
        placeholder: 'bit',
      },
      {
        id: 'L',
        prompt: 'Mekkora az átlagos kódszóhossz **szimbólumonként**?',
        hints: ['Egy pár két szimbólum.'],
        expected: { kind: 'number', value: 0.645, unit: 'bit', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1.29, unit: 'bit' }, msg: 'Ez a páronkénti átlag. Egy pár 2 szimbólum, ezért 2-vel osztani kell.' }],
        explain: '**Képlet:** $\\bar L=\\bar L_{\\text{pár}}/2$. **Számolva:** $1{,}29/2=0{,}645\\ \\mathrm{bit/szimbólum}<1$. Tehát **lehetséges**; hosszabb blokkokkal tovább közelíthető $H=0{,}469$-hez.',
        placeholder: 'bit',
      },
    ],
    summary: `- $H=0{,}469$ bit < 1, tehát elvben lehet.
- Egyenként nem megy (minden kódszó ≥ 1 bit), **párokban** igen: aa→0, ab→10, ba→110, bb→111.
- $\\bar L_{\\text{pár}}=1{,}29$ bit/pár → $\\bar L=0{,}645$ bit/szimbólum.

**Csapda:** a válasz nem „nem lehetséges”: a blokk-kódolás a kulcs. A javítói megjegyzés szerint a hallgató itt nem adott választ.`,
  },
  // ------------------------------------------------------------------ 22
  {
    id: 'tk03_22',
    exam: 'TK 3.22',
    topic: 'tk03',
    title: 'Két kód paritásképletekből: C₁ és C₂',
    statement: `Két független bináris kódot vizsgálunk.

$C_1$: $u_1u_2u_3u_4\\to u_1u_2u_3u_4p_1p_2p_3$, ahol $p_1=u_1\\oplus u_2\\oplus u_4$, $p_2=u_1\\oplus u_3\\oplus u_4$, $p_3=u_2\\oplus u_3\\oplus u_4$.

$C_2$: $u_1u_2u_3u_4\\to u_1u_2u_3u_4p_1p_2p_3p_4$, ugyanezekkel és $p_4=p_1\\oplus p_2\\oplus p_3$.

- a) Írja fel $C_1$ összes kódszavát!
- b) Adja meg $C_1$ paritásellenőrző mátrixát! Hány bites szindrómák képződnek?
- c) Mi lehetett az üzenet, ha 0110000-t vettük? Biztos ez?
- d) Adja meg $C_2$ generátormátrixát!`,
    source: 'Tankönyv 3. fejezet, 22. feladat · 5-ösöm 17…18. oldal (5o_17_1)',
    start: `Először a **generátormátrixot** építsd fel: sorai az 1000, 0100, 0010, 0001 üzenetek kódszavai, a paritásbiteket a képletekből számolod. Ebből $G=[I\\,|\\,B]$.

- a) Minden kódszó a $G$ azon sorainak XOR-ja, ahol az üzenetben 1-es áll (16 kódszó).
- b) $H=[B^T\\,|\\,I_3]$; a szindróma annyi bites, ahány paritásbit van.
- c) Szindróma → $H^T$ melyik sorával egyezik → hibás bit → javított kódszó → üzenet. A „biztos?” kérdésre $d_{\\min}$ felel.
- d) Fejtsd ki $p_4$-et az üzenetbitekkel ($x\\oplus x=0$).`,
    steps: [
      {
        id: 'g1',
        prompt: `Mi az 1000 üzenet kódszava (a $G$ első sora)? ${BIN}`,
        hints: ['$u=1000$: $p_1=1\\oplus0\\oplus0$, $p_2=1\\oplus0\\oplus0$, $p_3=0\\oplus0\\oplus0$.'],
        expected: { kind: 'term', accept: ['1000110'] },
        mistakes: [{ when: { kind: 'term', accept: ['1000111'] }, msg: '$p_3=u_2\\oplus u_3\\oplus u_4$-ben nincs $u_1$, ezért 1000-nál $p_3=0$.' }],
        explain: '$1000\\to1000\\,110$. A többi sor: $0100\\to0100\\,101$, $0010\\to0010\\,011$, $0001\\to0001\\,111$. Így $B=[110;\\,101;\\,011;\\,111]$.',
      },
      {
        id: 'k1011',
        prompt: `a) Mi az 1011 üzenet kódszava? ${BIN}`,
        hints: ['$G$ 1., 3. és 4. sorának XOR-ja.', '$1000110\\oplus0010011\\oplus0001111$'],
        expected: { kind: 'term', accept: ['1011010'] },
        explain: '$1000110\\oplus0010011\\oplus0001111=1011010$. Ellenőrzés a képletekkel: $p_1=1\\oplus0\\oplus1=0$, $p_2=1\\oplus1\\oplus1=1$, $p_3=0\\oplus1\\oplus1=0$ ✓.',
      },
      {
        id: 'dmin1',
        prompt: 'a) A 16 kódszó alapján mekkora $C_1$ kódtávolsága?',
        hints: ['Lineáris kód: a legkisebb nem nulla súly. Nézd pl. 1000110, 1110000.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'Van 3 súlyú kódszó, pl. 1000110 vagy 1110000.' }],
        explain: `A 16 kódszó: 0000000, 0001111, 0010011, 0011100, 0100101, 0101010, 0110110, 0111001, 1000110, 1001001, 1010101, 1011010, 1100011, 1101100, 1110000, 1111111. A legkisebb nem nulla súly 3, tehát $d_{\\min}=3$.`,
      },
      {
        id: 'H',
        prompt: 'b) Add meg $H$ három sorát egymás után, pontosvesszővel elválasztva!',
        hints: ['$H=[B^T\\,|\\,I_3]$. $B^T$ sorai $B$ oszlopai: $B=[110;101;011;111]$.', '$B^T$ sorai: 1101, 1011, 0111.'],
        expected: { kind: 'term', accept: ['1101100;1011010;0111001'] },
        mistakes: [{ when: { kind: 'term', accept: ['1001101;0101011;0010111'] }, msg: 'Felcserélted a két blokkot: $H=[B^T\\,|\\,I_3]$, az egységmátrix a **paritásbitek** helyén (5–7. oszlop) áll, mert a $G$-ben is ott van a paritásrész.' }],
        explain: `$H=\\begin{bmatrix}1&1&0&1&1&0&0\\\\1&0&1&1&0&1&0\\\\0&1&1&1&0&0&1\\end{bmatrix}$. $H^T$ hét sora a hét különböző nem nulla 3 bites szó: ez a (7,4)-es Hamming-kód.`,
      },
      {
        id: 'szhossz',
        prompt: 'b) Hány bites a szindróma?',
        hints: ['Annyi bit, ahány paritásbit (ahány sora van $H$-nak).'],
        expected: { kind: 'number', value: 3, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'bit' }, msg: 'Ez a kódszó hossza. A szindróma $n-k=3$ bites.' },
          { when: { kind: 'number', value: 8, unit: 'bit' }, msg: 'Ez a szindrómák **száma** ($2^3$). A hossza $n-k$.' },
        ],
        explain: '**Képlet:** $n-k$. **Behelyettesítés:** $7-4$. **Számolva:** 3 bites szindróma.',
        placeholder: 'bit',
      },
      {
        id: 's',
        prompt: 'c) Mekkora a $v=0110000$ szindrómája?',
        hints: ['$v$ a 2. és 3. helyen 1-es: $H^T$ 2. és 3. sorát add össze.', '$101\\oplus011$'],
        expected: { kind: 'term', accept: ['110'] },
        mistakes: [{ when: { kind: 'term', accept: ['111'] }, msg: 'VAGY-ot számoltál: $101\\oplus011=110$ (az utolsó helyen $1\\oplus1=0$).' }],
        explain: '**Képlet:** $s=v\\,H^T$. **Behelyettesítés:** 2. és 3. sor. **Számolva:** $s=101\\oplus011=110$.',
      },
      {
        id: 'hibahely',
        prompt: 'c) Egy hibát feltételezve hányadik bit romlott el?',
        hints: ['Keresd meg a 110-t $H^T$ sorai közt.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        explain: '$110$ = $H^T$ **1. sora** → $e=1000000$, $\\hat c=0110000\\oplus1000000=1110000$.',
      },
      {
        id: 'u',
        prompt: 'c) Mi a legvalószínűbb üzenet?',
        hints: ['A javított kódszó első 4 bitje.'],
        expected: { kind: 'term', accept: ['1110'] },
        mistakes: [{ when: { kind: 'term', accept: ['0110'] }, msg: 'Ez $v$ első 4 bitje javítás nélkül. A szindróma szerint épp az 1. bit hibás.' }],
        explain: '$\\hat c=1110000\\Rightarrow\\hat u=1110$.',
      },
      {
        id: 'biztos',
        prompt: 'c) Biztos, hogy 1110 volt az üzenet?',
        hints: ['$d_{\\min}=3$: hány hibát javít biztosan?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: csak ha legfeljebb 1 hiba történt', correct: true },
            { text: 'Igen: a szindróma egyértelműen megadja', why: 'A szindróma csak a legvalószínűbb (egybites) hibát adja meg. Pl. ha a 0110110 kódszó 5. és 6. bitje romlott el, ugyanezt a $v$-t kapjuk.' },
            { text: 'Igen, mert $d_{\\min}=3$ két hibát is jelez', why: 'Jelezni és javítani nem ugyanaz. Két hibánál a kód rosszul „javít”: egy harmadik kódszóra visz.' },
            { text: 'Nem: a kód hibát nem tud javítani', why: '$d_{\\min}=3$, tehát 1 hibát biztosan javít. Csak több hibánál téved.' },
          ],
        },
        explain: '$d_{\\min}=3$ → $\\lfloor(3-1)/2\\rfloor=1$ hibát javít biztosan. Ha 2 vagy több bit romlott el, a dekódolás téves lehet (pl. $0110110$ két hibával szintén $0110000$-t ad).',
      },
      {
        id: 'p4',
        prompt: 'd) Fejtsd ki $p_4=p_1\\oplus p_2\\oplus p_3$-at az üzenetbitekkel! Mivel egyenlő?',
        hints: ['Írd be a három képletet, és számold meg, hányszor szerepel egy-egy $u_i$. $x\\oplus x=0$.'],
        expected: { kind: 'term', accept: ['u4', 'u_4'] },
        mistakes: [{ when: { kind: 'term', accept: ['u1+u2+u3+u4', 'u1u2u3u4'] }, msg: '$u_1$, $u_2$, $u_3$ kétszer-kétszer szerepel, így kiesnek ($x\\oplus x=0$). Csak $u_4$ marad (háromszor szerepel).' }],
        explain: '$p_4=(u_1\\oplus u_2\\oplus u_4)\\oplus(u_1\\oplus u_3\\oplus u_4)\\oplus(u_2\\oplus u_3\\oplus u_4)=u_4$, mert $u_1,u_2,u_3$ páros sokszor, $u_4$ háromszor szerepel.',
      },
      {
        id: 'g2',
        prompt: `d) Mi $G_2$ első sora (az 1000 üzenet $C_2$-beli kódszava)? ${BIN}`,
        hints: ['$C_1$-beli kódszó (1000110), mögé $p_4=u_4$.'],
        expected: { kind: 'term', accept: ['10001100'] },
        mistakes: [{ when: { kind: 'term', accept: ['10001101'] }, msg: '$p_4=u_4=0$ az 1000 üzenetnél. (Ha $p_4$ a teljes paritás lenne, akkor lenne 1, de itt csak $p_1\\oplus p_2\\oplus p_3$.)' }],
        explain: `$G_2=\\begin{bmatrix}1&0&0&0&1&1&0&0\\\\0&1&0&0&1&0&1&0\\\\0&0&1&0&0&1&1&0\\\\0&0&0&1&1&1&1&1\\end{bmatrix}$`,
      },
      {
        id: 'dmin2',
        prompt: 'd) Mekkora $C_2$ kódtávolsága?',
        hints: ['Nézd $G_2$ első sorának súlyát.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A kiterjesztett Hamming-kódnál lenne 4, ha $p_4$ a **teljes** paritás volna. Itt $p_4=u_4$, ezért a 10001100 súlya csak 3.' }],
        explain: '$G_2$ első sorának (10001100) súlya 3, tehát $d_{\\min}(C_2)=3$: a 8. bit nem javít a kódon.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| $B$ | $[110;\\,101;\\,011;\\,111]$ |
| a) $d_{\\min}(C_1)$ | 3 (16 kódszó) |
| b) $H$ | $[1101100;\\,1011010;\\,0111001]$, 3 bites szindróma |
| c) | $s=110$ → 1. bit, $\\hat u=1110$; csak ≤ 1 hibánál biztos |
| d) | $p_4=u_4$, $d_{\\min}(C_2)=3$ |

**Csapda:** $p_4=p_1\\oplus p_2\\oplus p_3$ nem a teljes paritásbit, ezért a $C_2$ nem a kiterjesztett Hamming-kód, $d_{\\min}$ nem nő 4-re.`,
  },
  // ------------------------------------------------------------------ 23
  {
    id: 'tk03_23',
    exam: 'TK 3.23',
    topic: 'tk03',
    title: 'A, B, C forrás Huffman-kódja',
    statement: `Egy diszkrét, memóriamentes forrás az A, B, C szimbólumokat adja ki, másodpercenként 20 000 szimbólumot, 50%, 25% és 25% valószínűséggel. Készítsen Huffman-kódot! Másodpercenként hány bitet kell átvinni? Mennyire közelíti meg a kód a veszteségmentes kódolás alsó határát?`,
    source: 'Tankönyv 3. fejezet, 23. feladat · 5-ösöm 18. oldal (5o_18_1)',
    start: `Huffman-eljárás: a két legkisebb valószínűséget vond össze, ismételd, amíg egy csomópont marad, majd az ágakra írj 0-t és 1-et.

Utána: átlagos kódszóhossz ($\\sum p_il_i$) × szimbólumsebesség = bitsebesség. Az alsó határ az **entrópia**; hasonlítsd össze vele az átlagos hosszt.`,
    steps: [
      {
        id: 'kod',
        prompt: 'Melyik a Huffman-kód?',
        hints: ['Először B-t és C-t vonod össze (0,25 + 0,25 = 0,5).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A → 0, B → 10, C → 11', correct: true },
            { text: 'A → 0, B → 1, C → 01', why: 'Nem prefix: a 0 eleje a 01-nek, így a 01 lehet „AB” vagy „C”.' },
            { text: 'A → 00, B → 01, C → 10', why: 'Ez fix hosszú kód, átlaga 2 bit. A Huffman a gyakori A-nak rövidebb szót ad.' },
            { text: 'A → 10, B → 0, C → 11', why: 'A legrövidebb szót a **legvalószínűbb** szimbólum (A, 50%) kapja, nem B.' },
          ],
        },
        explain: 'B + C → 0,5; marad A (0,5) és BC (0,5) → gyökér. Hosszak: A 1, B 2, C 2.',
      },
      {
        id: 'L',
        prompt: 'Mekkora az átlagos kódszóhossz?',
        hints: ['$\\bar L=\\sum p_il_i$', '$0{,}5\\cdot1+0{,}25\\cdot2+0{,}25\\cdot2$'],
        expected: { kind: 'number', value: 1.5, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.667, unit: 'bit' }, msg: 'Sima átlagot vettél ($5/3$). Valószínűséggel súlyozz.' },
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez a fix 2 bites kódé. A Huffman-kódban A csak 1 bites.' },
        ],
        explain: '**Képlet:** $\\bar L=\\sum p_il_i$. **Behelyettesítés:** $0{,}5\\cdot1+0{,}25\\cdot2+0{,}25\\cdot2$. **Számolva:** $\\bar L=1{,}5\\ \\mathrm{bit/szimbólum}$.',
        placeholder: 'bit',
      },
      {
        id: 'R',
        prompt: 'Másodpercenként hány bitet kell átvinni?',
        hints: ['$R=r\\cdot\\bar L$, $r=20\\,000$ szimbólum/s.'],
        expected: { kind: 'number', value: 30000, unit: 'bit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 40000, unit: 'bit/s' }, msg: 'Ez a fix 2 bites kódé. A Huffman-kód átlaga 1,5 bit.' },
          { when: { kind: 'number', value: 20000, unit: 'bit/s' }, msg: 'Ez a szimbólumsebesség. Szorozd meg az átlagos kódszóhosszal.' },
        ],
        explain: '**Képlet:** $R=r\\bar L$. **Behelyettesítés:** $r\\mapsto20\\,000\\ \\mathrm{1/s}$, $\\bar L\\mapsto1{,}5\\ \\mathrm{bit}$. **Számolva:** $R=30\\,000\\ \\mathrm{bit/s}$.',
        placeholder: 'bit/s',
      },
      {
        id: 'H',
        prompt: 'Mekkora a forrás entrópiája (a veszteségmentes kódolás alsó határa)?',
        hints: ['$H=0{,}5\\log_22+2\\cdot0{,}25\\log_24$'],
        expected: { kind: 'number', value: 1.5, unit: 'bit', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1.585, unit: 'bit' }, msg: 'Ez $\\log_23$, egyenlő valószínűségekre. Itt A valószínűsége 0,5.' }],
        explain: '**Képlet:** $H=\\sum p_i\\log_2\\frac1{p_i}$. **Behelyettesítés:** $0{,}5\\cdot1+2\\cdot0{,}25\\cdot2$. **Számolva:** $H=1{,}5\\ \\mathrm{bit}$.',
        placeholder: 'bit',
      },
      {
        id: 'osszevetes',
        prompt: 'Mennyire közelíti meg a kód az alsó határt?',
        hints: ['Hasonlítsd össze $\\bar L$-t és $H$-t. Milyenek a valószínűségek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Pontosan eléri, mert minden $p_i$ kettő hatványa', correct: true },
            { text: 'Fél bittel marad el tőle', why: '$\\bar L=1{,}5=H$, nincs eltérés. Ha minden $p_i=2^{-l}$, a Huffman-hosszak éppen $\\log_2(1/p_i)$.' },
            { text: 'Megközelíti, de csak blokk-kódolással érhető el', why: 'Blokk-kódolás akkor kell, ha a valószínűségek nem kettő hatványai. Itt már szimbólumonként is $\\bar L=H$.' },
            { text: 'Túllépi: kevesebb bitet használ az entrópiánál', why: 'Veszteségmentes kód sosem mehet az entrópia alá: $\\bar L\\ge H$.' },
          ],
        },
        explain: '$\\bar L=H=1{,}5\\ \\mathrm{bit}$: a hatásfok 100%. A Huffman-kód pontosan akkor éri el az entrópiát, ha minden valószínűség $2^{-l_i}$ alakú.',
      },
    ],
    summary: `- Kód: A → 0, B → 10, C → 11.
- $\\bar L=1{,}5$ bit, $R=30\\,000$ bit/s.
- $H=1{,}5$ bit: $\\bar L=H$, a kód **pontosan eléri** az alsó határt.

**Csapda:** az átlagot valószínűséggel súlyozzuk; a legrövidebb szót a legvalószínűbb szimbólum kapja.`,
  },
]
