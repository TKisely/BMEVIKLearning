import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 3. téma (Forráskódolás), K011–K016

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K011
  {
    id: 'ka_011',
    exam: 'K 011',
    topic: 'ka03',
    title: 'Majom golyói: Huffman-kód és átlagos kódszóhossz',
    statement: `Egy állatkerti majom a látogatókat golyóval dobja meg: a férfiakat kékkel, a nőket pirossal, a gyerekeket zölddel. A látogatók $66\\,\\%$-a gyerek, $20\\,\\%$-a nő, $14\\,\\%$-a férfi. Minden dobás színét bináris kóddal rögzítjük.

**Kérdés:** Milyen Huffman-kódot kapunk, és mekkora vele az $\\bar L$ átlagos kódszóhossz?`,
    source: 'vizsga 2014.01.14., 7. (Lali majom)',
    start: `Huffman-kódnál a kódfát alulról építed: mindig a **két legkisebb** valószínűséget vonod össze, amíg egyetlen, 1 valószínűségű csomópont nem marad. A kódszó a gyökértől a levélig vezető út.

- Előbb rendezd sorba a három valószínűséget.
- Végezd el az összevonásokat, és olvasd le a kódszavak hosszát.
- Végül az átlagos kódszóhossz: $\\bar L=\\sum_i p_i\\,l_i$.`,
    steps: [
      {
        id: 'elso',
        prompt: 'Melyik két valószínűséget vonod össze először?',
        hints: ['Huffman: mindig a két **legkisebbet**.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'nő + férfi: $0{,}20+0{,}14=0{,}34$', correct: true },
            { text: 'gyerek + nő: $0{,}66+0{,}20=0{,}86$', why: 'A két legnagyobbat vontad össze. A Huffman-kódban a két **legkisebb** valószínűség kerül össze, így azok kapják a leghosszabb kódszót.' },
            { text: 'gyerek + férfi: $0{,}66+0{,}14=0{,}80$', why: 'A gyerek a leggyakoribb, ő maradjon a fa tetején (legrövidebb kódszó). A két legkisebbet vond össze.' },
            { text: 'mindhármat egyszerre: $0{,}66+0{,}20+0{,}14=1$', why: 'Bináris Huffman-kódban egyszerre mindig **kettőt** vonunk össze (egy elágazás két ágat ad).' },
          ],
        },
        explain: 'A két legkisebb: $p_\\text{nő}+p_\\text{férfi}=0{,}20+0{,}14=0{,}34$, majd $0{,}34+p_\\text{gyerek}=0{,}34+0{,}66=1$. Kódszavak: gyerek $\\to0$, nő $\\to10$, férfi $\\to11$.',
      },
      {
        id: 'gyerek',
        prompt: 'Hány bites a gyerekhez tartozó kódszó?',
        hints: ['A gyerek csak a második (utolsó) összevonásban szerepel: közvetlenül a gyökér alatt van.'],
        expected: { kind: 'number', value: 1, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'bit' }, msg: '2 bites a nő és a férfi kódszava (10, 11). A leggyakoribb gyerek közvetlenül a gyökér alatt van: $0$, 1 bit.' }],
        explain: 'Gyerek $\\to0$ (1 bit), nő $\\to10$, férfi $\\to11$ (2-2 bit). A leggyakoribb szimbólum kapja a legrövidebb kódszót.',
      },
      {
        id: 'lbar',
        prompt: 'Mekkora az átlagos kódszóhossz, $\\bar L$?',
        hints: ['$\\bar L=\\sum_i p_i\\,l_i$', '$\\bar L=0{,}66\\cdot1+0{,}20\\cdot2+0{,}14\\cdot2$'],
        expected: { kind: 'number', value: 1.34, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 1.6667, unit: 'bit' }, msg: 'Ez a kódszóhosszak sima átlaga, $(1+2+2)/3$. Valószínűséggel súlyozni kell: $\\sum p_i l_i$.' },
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez az egyenletes 2 bites kód. A Huffman-kódnál a gyerek csak 1 bitet kap.' },
          { when: { kind: 'number', value: 1.8, unit: 'bit' }, msg: 'Rossz kódszót kapott a gyerek: ha a nő az 1 bites, $0{,}66\\cdot2+0{,}20\\cdot1+0{,}14\\cdot2=1{,}8$. A leggyakoribb (gyerek, 0,66) kapja az 1 bites kódszót.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_i p_i\\,l_i$

**Behelyettesítés:** $0{,}66\\cdot1+0{,}20\\cdot2+0{,}14\\cdot2=0{,}66+0{,}40+0{,}28$

**Számolva:** $\\bar L=1{,}34\\ \\text{bit/látogató}$.`,
      },
    ],
    summary: `| látogató | $p$ | kódszó |
|---|---|---|
| gyerek | 0,66 | 0 |
| nő | 0,20 | 10 |
| férfi | 0,14 | 11 |

$\\bar L=1{,}34$ bit/látogató. **Csapda:** a hosszakat valószínűséggel súlyozva átlagold.`,
  },
  // ------------------------------------------------------------------ K012
  {
    id: 'ka_012',
    exam: 'K 012',
    topic: 'ka03',
    title: 'Majom golyói: napi tárolandó bitszám',
    statement: `Az állatkerti majom naponta $N=1000$ látogatót dob meg háromféle színű golyóval, és minden dobás színét Huffman-kóddal rögzítjük.

Előző részből: a Huffman-kód átlagos kódszóhossza $\\bar L=1{,}34$ bit/látogató.

**Kérdés:** Hány bitet kell naponta eltárolni?`,
    source: 'vizsga 2014.01.14., 7. b)',
    start: `Minden látogató egy dobás, minden dobás átlagosan $\\bar L$ bit. A napi bitszám a kettő szorzata. Utána vesd össze az egyenletes kóddal és az entrópiából adódó elvi alsó határral.`,
    steps: [
      {
        id: 'bitek',
        prompt: 'Hány bitet kell naponta eltárolni?',
        hints: ['$\\text{bitek}=N\\cdot\\bar L$', '$1000\\cdot1{,}34$'],
        expected: { kind: 'number', value: 1340, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2000, unit: 'bit' }, msg: 'Ez az egyenletes 2 bites kód ($1000\\cdot2$). A Huffman-kód átlagosan csak 1,34 bitet használ.' },
          { when: { kind: 'number', value: 1257, unit: 'bit' }, msg: 'Ez az entrópiából adódó elvi alsó határ ($N\\cdot H$). A Huffman-kóddal $N\\cdot\\bar L$ bit kell.' },
        ],
        explain: `**Képlet:** $\\text{bitek}=N\\cdot\\bar L$

**Behelyettesítés:** $N\\mapsto1000$, $\\bar L\\mapsto1{,}34$ bit

**Számolva:** $1340\\ \\text{bit/nap}$.`,
      },
      {
        id: 'egyenletes',
        prompt: 'Hány bit kellene naponta egyenletes (fix hosszú) bináris kóddal?',
        hints: ['Három szimbólumhoz hány bit kell fix hosszon? $\\lceil\\log_2 3\\rceil$', '$1000\\cdot2$'],
        expected: { kind: 'number', value: 2000, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 1585, unit: 'bit' }, msg: 'Ez $1000\\cdot\\log_23$. Fix hosszú kódnál a bitszám egész: $\\lceil\\log_23\\rceil=2$.' }],
        explain: '**Képlet:** $N\\cdot\\lceil\\log_2 3\\rceil$. **Behelyettesítés:** $1000\\cdot2$. **Számolva:** $2000$ bit. Az elvi alsó határ az entrópiából: $N\\cdot H=1000\\cdot1{,}257\\approx1257$ bit; a Huffman-kód (1340) ehhez közel van.',
      },
    ],
    summary: `| kód | bit/nap |
|---|---|
| Huffman | 1340 |
| egyenletes 2 bites | 2000 |
| elvi határ ($N\\cdot H$) | ≈ 1257 |

**Csapda:** az entrópia csak alsó határ; a ténylegesen tárolt bitszám $N\\cdot\\bar L$.`,
  },
  // ------------------------------------------------------------------ K013
  {
    id: 'ka_013',
    exam: 'K 013',
    topic: 'ka03',
    title: 'Háromszimbólumos forrás entrópiája',
    statement: `Egy forrás három szimbólumot bocsát ki egymástól függetlenül, $p_1=0{,}66$, $p_2=0{,}20$ és $p_3=0{,}14$ valószínűséggel.

**Kérdés:** Mekkora a forrás $H$ entrópiája?`,
    source: 'vizsga 2014.01.14., 7. (kiegészítés)',
    start: `Az entrópia a szimbólumonkénti átlagos információ: $H=-\\sum_i p_i\\log_2 p_i$ bit/szimbólum.

- Számold ki tagonként a $-p_i\\log_2 p_i$ értékeket (mind pozitív, mert $\\log_2 p_i<0$).
- Kettes alapú logaritmus kell, hogy bitben jöjjön ki.
- Végül add össze, és vesd össze a Huffman-kód 1,34 bitjével.`,
    steps: [
      {
        id: 'tag1',
        prompt: 'Mekkora az első tag, $-p_1\\log_2 p_1$, ha $p_1=0{,}66$?',
        hints: ['$\\log_2 0{,}66=\\ln0{,}66/\\ln2$', '$-0{,}66\\cdot\\log_2 0{,}66$'],
        expected: { kind: 'number', value: 0.3956, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.1191, unit: 'bit' }, msg: 'Tízes alapú logaritmust használtál. Bitben az entrópiához $\\log_2$ kell: $\\log_2x=\\lg x/\\lg2$.' },
          { when: { kind: 'number', value: 0.2742, unit: 'bit' }, msg: 'Természetes logaritmust használtál. Bitben $\\log_2$ kell: $\\log_2x=\\ln x/\\ln2$.' },
        ],
        explain: '**Képlet:** $-p_1\\log_2p_1$. **Behelyettesítés:** $-0{,}66\\cdot\\log_20{,}66=-0{,}66\\cdot(-0{,}5995)$. **Számolva:** $\\approx0{,}396$ bit. A másik két tag: $0{,}464$ és $0{,}397$.',
      },
      {
        id: 'h',
        prompt: 'Mekkora a forrás entrópiája, $H$?',
        hints: ['$H=0{,}396+(-0{,}2\\log_2 0{,}2)+(-0{,}14\\log_2 0{,}14)$', '$H=0{,}396+0{,}464+0{,}397$'],
        expected: { kind: 'number', value: 1.257, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 1.585, unit: 'bit' }, msg: 'Ez $\\log_23$, a három egyenlő valószínűségű szimbólum entrópiája (a maximum). Itt a valószínűségek különbözők.' },
          { when: { kind: 'number', value: 0.3784, unit: 'bit' }, msg: 'Tízes alapú logaritmussal számoltál. Bitben $\\log_2$ kell.' },
          { when: { kind: 'number', value: 0.8714, unit: 'bit' }, msg: 'Természetes logaritmussal számoltál (ez nat). Bitben $\\log_2$ kell.' },
          { when: { kind: 'number', value: 1.34, unit: 'bit' }, msg: 'Ez a Huffman-kód átlagos kódszóhossza, nem az entrópia. Az entrópia ennél kisebb: $-\\sum p_i\\log_2p_i$.' },
        ],
        explain: `**Képlet:** $H=-\\sum_i p_i\\log_2 p_i$

**Behelyettesítés:** $H=-\\left(0{,}66\\log_2 0{,}66+0{,}2\\log_2 0{,}2+0{,}14\\log_2 0{,}14\\right)$

**Számolva:** $0{,}396+0{,}464+0{,}397=1{,}257$ bit/szimbólum.`,
      },
      {
        id: 'jelentes',
        prompt: 'Mit jelent az entrópia a kódolás szempontjából?',
        hints: ['Hasonlítsd össze a Huffman-kód 1,34 bitjével.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ennél kisebb átlagos kódszóhossz semmilyen kóddal nem érhető el.', correct: true },
            { text: 'Ennyi bit kell szimbólumonként egy egyenletes kóddal.', why: 'Egyenletes kóddal $\\lceil\\log_23\\rceil=2$ bit kell. Az entrópia az elvi alsó határ.' },
            { text: 'A Huffman-kód átlagos hossza mindig pontosan ennyi.', why: 'A Huffman-kód $H\\le\\bar L<H+1$: itt $1{,}34>1{,}257$. Pontos egyezés csak $2^{-l}$ alakú valószínűségeknél van.' },
            { text: 'Ennyi bit a leghosszabb kódszó hossza.', why: 'Az entrópia átlagos információ szimbólumonként, nem kódszóhossz.' },
          ],
        },
        explain: 'Az entrópia az átlagos kódszóhossz **elvi alsó határa**: ennél rövidebb átlag semmilyen egyértelműen megfejthető kóddal nem érhető el. A Huffman-kód 1,34 bitje ehhez közel van.',
      },
    ],
    summary: `- $H=0{,}396+0{,}464+0{,}397=1{,}257$ bit/szimbólum
- Huffman: $\\bar L=1{,}34\\ge H$ ✓

**Csapda:** kettes alapú logaritmus kell; az entrópia nem a Huffman-kód hossza, hanem az alsó határa.`,
  },
  // ------------------------------------------------------------------ K014
  {
    id: 'ka_014',
    exam: 'K 014',
    topic: 'ka03',
    title: 'Kraft–McMillan: 2,2,3,3,3,4,4,4,4',
    statement: `Egy bináris kód kilenc kódszavának hossza bitben: $l_i=2,2,3,3,3,4,4,4,4$.

**Kérdés:** Készíthető-e ilyen kódszóhosszakkal egyértelműen megfejthető kód?`,
    source: 'elővizsga 2014.12.15., 10. = Moodle 2020.06.02., Q1',
    start: `Egyértelműen megfejthető kód létezéséről a **Kraft–McMillan-egyenlőtlenség** dönt: $\\sum_i 2^{-l_i}\\le1$.

- Csoportosítsd a hosszakat (hány 2, hány 3, hány 4 bites).
- Számold ki az összeget.
- Ha nagyobb 1-nél, nincs ilyen kód; ha legfeljebb 1, van (akár prefix kód is).`,
    steps: [
      {
        id: 'tetel',
        prompt: 'Melyik tétel dönti el, hogy adott kódszóhosszakkal van-e egyértelműen megfejthető kód?',
        hints: ['A tétel $\\sum 2^{-l_i}$-re ad feltételt.'],
        expected: { kind: 'term', accept: ['kraft'] },
        mistakes: [{ when: { kind: 'term', accept: ['huffman'] }, msg: 'A Huffman-eljárás optimális kódot **épít** valószínűségekből. Hogy adott hosszakkal létezik-e kód, azt a Kraft–McMillan-egyenlőtlenség mondja meg.' }],
        explain: 'Kraft–McMillan-egyenlőtlenség: egyértelműen megfejthető bináris kód akkor és csak akkor létezik az $l_i$ hosszakkal, ha $\\sum_i 2^{-l_i}\\le1$.',
      },
      {
        id: 'osszeg',
        prompt: 'Mekkora a $\\sum_i 2^{-l_i}$ összeg?',
        hints: ['Két 2 bites, három 3 bites, négy 4 bites kódszó.', '$2\\cdot\\tfrac14+3\\cdot\\tfrac18+4\\cdot\\tfrac1{16}$'],
        expected: { kind: 'number', value: 1.125, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Egy csoport kimaradt vagy rossz a darabszám. Számold újra: $2\\cdot0{,}25+3\\cdot0{,}125+4\\cdot0{,}0625$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a $2,2,3,3,3,5,5,5,5$ hosszakra jönne ki. Itt a négy utolsó kódszó 4 bites: $4\\cdot\\tfrac1{16}=0{,}25$.' },
        ],
        explain: `**Képlet:** $\\sum_i 2^{-l_i}$

**Behelyettesítés:** $2\\cdot2^{-2}+3\\cdot2^{-3}+4\\cdot2^{-4}$

**Számolva:** $0{,}5+0{,}375+0{,}25=1{,}125$.`,
      },
      {
        id: 'dontes',
        prompt: 'Készíthető-e ilyen kód? (igen / nem)',
        hints: ['A feltétel: az összeg legfeljebb 1.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Az összeg $1{,}125>1$, a Kraft–McMillan-egyenlőtlenség nem teljesül: a kódfában nincs elég hely, két kódszó ütközne.' }],
        explain: '**Nem** készíthető: $1{,}125>1$. A rövid kódszavak elfogyasztják a kódfát. Összevetés: $2,2,3,3,3,5,5,5,5$ hosszakra $0{,}5+0{,}375+0{,}125=1$, azzal lehet.',
      },
    ],
    summary: `- $\\sum 2^{-l_i}=0{,}5+0{,}375+0{,}25=1{,}125>1$
- **Nem** készíthető egyértelműen megfejthető kód.

**Csapda:** a feltétel $\\le1$; az egyenlőség még megengedett (pl. 2,2,3,3,3,5,5,5,5).`,
  },
  // ------------------------------------------------------------------ K015
  {
    id: 'ka_015',
    exam: 'K 015',
    topic: 'ka03',
    title: 'Párosával Huffman-kódolás, p(a) = 0,9',
    statement: `Egy bináris forrás egymástól független szimbólumokat ad: $a$-t $p(a)=0{,}9$, $b$-t $p(b)=0{,}1$ valószínűséggel. A szimbólumokat nem egyesével, hanem párosával kódoljuk Huffman-kóddal.

**Kérdés:** Mekkora így az $\\bar L$ átlagos kódszóhossz egy szimbólumra vetítve?`,
    source: 'vizsga 2016.06.07., 2.',
    start: `Párosával kódolva négy „szuperszimbólum” van: $aa$, $ab$, $ba$, $bb$. Független szimbólumoknál a pár valószínűsége a szorzat.

- Számold ki a négy valószínűséget.
- Építs rájuk Huffman-kódot (mindig a két legkisebbet vond össze).
- Számold ki a páronkénti átlagos hosszt, majd oszd el 2-vel, hogy szimbólumonkénti legyen.`,
    steps: [
      {
        id: 'pab',
        prompt: 'Mekkora az $ab$ pár valószínűsége?',
        hints: ['Független szimbólumok: $p(xy)=p(x)\\,p(y)$.', '$0{,}9\\cdot0{,}1$'],
        expected: { kind: 'number', value: 0.09, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.18, unit: '' }, msg: 'Ez $ab$ és $ba$ együtt. A két sorrend két külön szuperszimbólum, mindkettő $0{,}09$.' }],
        explain: '**Képlet:** $p(xy)=p(x)\\,p(y)$. **Számolva:** $p(aa)=0{,}81$, $p(ab)=p(ba)=0{,}09$, $p(bb)=0{,}01$. Huffman: $aa\\to0$, $ab\\to10$, $ba\\to110$, $bb\\to111$.',
      },
      {
        id: 'lpar',
        prompt: 'Mekkora a páronkénti átlagos kódszóhossz, $\\bar L_\\text{pár}$?',
        hints: ['Kódszóhosszak: $aa$: 1, $ab$: 2, $ba$: 3, $bb$: 3.', '$0{,}81\\cdot1+0{,}09\\cdot2+0{,}09\\cdot3+0{,}01\\cdot3$'],
        expected: { kind: 'number', value: 1.29, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez az egyenletes 2 bites kód párokra. A Huffman-kódban $aa$ csak 1 bitet kap.' },
          { when: { kind: 'number', value: 1.37, unit: 'bit' }, msg: 'A ritka $bb$ ($0{,}01$) kapta a 2 bites kódszót. A rövidebb kódszó a valószínűbb párnak jár: az egyik $0{,}09$-es pár 2, a $bb$ 3 bites.' },
        ],
        explain: `**Képlet:** $\\bar L_\\text{pár}=\\sum_i p_i\\,l_i$

**Behelyettesítés:** $0{,}81\\cdot1+0{,}09\\cdot2+0{,}09\\cdot3+0{,}01\\cdot3$

**Számolva:** $0{,}81+0{,}18+0{,}27+0{,}03=1{,}29$ bit/pár.`,
      },
      {
        id: 'lbar',
        prompt: 'Mekkora az átlagos kódszóhossz egy szimbólumra vetítve, $\\bar L$?',
        hints: ['Egy pár két szimbólum.', '$\\bar L=\\bar L_\\text{pár}/2$'],
        expected: { kind: 'number', value: 0.645, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 1.29, unit: 'bit' }, msg: 'Ez egy **párra** vonatkozik. Szimbólumonként a felét kell venni.' },
          { when: { kind: 'number', value: 1, unit: 'bit' }, msg: 'Ennyi lenne egyesével kódolva. Párokkal épp 1 bit alá lehet menni.' },
          { when: { kind: 'number', value: 0.469, unit: 'bit' }, msg: 'Ez az entrópia, az elvi alsó határ. A párosított Huffman-kód ennél valamivel több.' },
        ],
        explain: `**Képlet:** $\\bar L=\\dfrac{\\bar L_\\text{pár}}{2}$

**Behelyettesítés:** $\\bar L_\\text{pár}\\mapsto1{,}29$ bit

**Számolva:** $\\bar L=0{,}645$ bit/szimbólum. Alsó határ: $H=-(0{,}9\\log_20{,}9+0{,}1\\log_20{,}1)=0{,}469$ bit.`,
      },
      {
        id: 'miert',
        prompt: 'Miért érdemes párosával kódolni?',
        hints: ['Mekkora a legrövidebb lehetséges kódszó, ha egyesével kódolsz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egyesével minden kódszó legalább 1 bit, így $\\bar L\\ge1$; párokkal 1 alá lehet menni.', correct: true },
            { text: 'Párokkal az entrópia csökken, ezért rövidebb a kód.', why: 'A forrás entrópiája ugyanaz (0,469 bit/szimbólum). A párosítás a kódot viszi közelebb ehhez a határhoz.' },
            { text: 'Párokkal a szimbólumok függővé válnak, és ez információt takarít meg.', why: 'A szimbólumok továbbra is függetlenek; a nyereség abból jön, hogy egy kódszó két szimbólumot visz.' },
            { text: 'Párokkal egyenletes kódot lehet használni, ami mindig optimális.', why: 'A párokra is Huffman-kódot használunk; az egyenletes 2 bites kód 1 bit/szimbólumot adna, semmit sem nyernénk.' },
          ],
        },
        explain: 'Bináris kódban egy kódszó legalább 1 bit, ezért egyesével kódolva $\\bar L\\ge1$, holott $H=0{,}469$ bit. Párokkal egy bit két szimbólumot is hordozhat, így $\\bar L=0{,}645$ bit lesz.',
      },
    ],
    summary: `| pár | $p$ | kódszó |
|---|---|---|
| $aa$ | 0,81 | 0 |
| $ab$ | 0,09 | 10 |
| $ba$ | 0,09 | 110 |
| $bb$ | 0,01 | 111 |

$\\bar L_\\text{pár}=1{,}29$ bit, $\\bar L=0{,}645$ bit/szimbólum ($H=0{,}469$). **Csapda:** a páronkénti hosszt 2-vel osztani kell.`,
  },
  // ------------------------------------------------------------------ K016
  {
    id: 'ka_016',
    exam: 'K 016',
    topic: 'ka03',
    title: 'Ötfokozatú jegyek kódolása 2 bit alatt',
    statement: `Egy ötfokozatú értékelés jegyeinek valószínűsége csökkenő sorrendben $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac1{16}$ és $\\tfrac1{16}$. A jegyeket bináris kóddal tároljuk, egyenletes kóddal jegyenként $3$ bit kellene.

**Kérdés:** Milyen kóddal lehet átlagosan $2$ bitnél kevesebbel tárolni egy jegyet, és mekkora így az $\\bar L$ átlagos kódszóhossz?`,
    source: 'Koma 2021, kg06\\_6',
    start: `Egyenletes kóddal $\\lceil\\log_2 5\\rceil=3$ bit kell. Ennél jobb a változó hosszú, valószínűség szerint optimalizált kód.

- Válaszd ki a kódolási eljárást, és építsd fel a kódfát (mindig a két legkisebbet vond össze).
- Olvasd le a kódszóhosszakat, és számold ki $\\bar L=\\sum p_i l_i$-t.
- Ellenőrzésként számold ki az entrópiát is: itt különleges egyezést találsz.`,
    steps: [
      {
        id: 'kod',
        prompt: 'Milyen kóddal érdemes kódolni? (a kód neve)',
        hints: ['Optimális prefix kód adott valószínűségekhez; mindig a két legkisebbet vonjuk össze.'],
        expected: { kind: 'term', accept: ['huffman'] },
        mistakes: [{ when: { kind: 'term', accept: ['egyenletes kód', 'egyenletes'] }, msg: 'Az egyenletes kód jegyenként 3 bit, az nem megy 2 alá. Változó hosszú, valószínűség szerinti (Huffman-) kód kell.' }],
        explain: 'Huffman-kód: $\\tfrac1{16}+\\tfrac1{16}=\\tfrac18$, $\\tfrac18+\\tfrac18=\\tfrac14$, $\\tfrac14+\\tfrac14=\\tfrac12$, $\\tfrac12+\\tfrac12=1$. Kódszavak: $0,\\ 10,\\ 110,\\ 1110,\\ 1111$.',
      },
      {
        id: 'lbar',
        prompt: 'Mekkora az átlagos kódszóhossz, $\\bar L$?',
        hints: ['Hosszak: 1, 2, 3, 4, 4 bit.', '$\\tfrac12\\cdot1+\\tfrac14\\cdot2+\\tfrac18\\cdot3+\\tfrac1{16}\\cdot4+\\tfrac1{16}\\cdot4$'],
        expected: { kind: 'number', value: 1.875, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Ez az egyenletes kód ($\\lceil\\log_25\\rceil=3$). A Huffman-kód hosszai 1, 2, 3, 4, 4 bit.' },
          { when: { kind: 'number', value: 2.8, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga, $(1+2+3+4+4)/5$. Valószínűséggel súlyozni kell.' },
          { when: { kind: 'number', value: 2.3219, unit: 'bit' }, msg: 'Ez $\\log_25$, az egyenlő valószínűségű jegyek entrópiája. Itt a valószínűségek különbözők.' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum p_i\\,l_i$

**Behelyettesítés:** $\\tfrac12\\cdot1+\\tfrac14\\cdot2+\\tfrac18\\cdot3+\\tfrac1{16}\\cdot4+\\tfrac1{16}\\cdot4$

**Számolva:** $0{,}5+0{,}5+0{,}375+0{,}25+0{,}25=1{,}875$ bit/jegy, kisebb 2-nél.`,
      },
      {
        id: 'eta',
        prompt: 'Mekkora a kód hatásfoka, $\\eta=H/\\bar L$?',
        hints: ['$H=\\sum p_i\\log_2\\frac1{p_i}=\\tfrac12\\cdot1+\\tfrac14\\cdot2+\\tfrac18\\cdot3+2\\cdot\\tfrac1{16}\\cdot4$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.625, unit: '' }, msg: 'Ez $1{,}875/3$: az egyenletes kód hosszával osztottál. A Huffman-kód $\\bar L$-jével kell.' }],
        explain: `**Képlet:** $\\eta=\\dfrac{H}{\\bar L}$

**Behelyettesítés:** $H\\mapsto1{,}875$ bit, $\\bar L\\mapsto1{,}875$ bit

**Számolva:** $\\eta=1$. Pontos egyezés, mert minden valószínűség $2^{-l_i}$ alakú, így $l_i=\\log_2\\frac1{p_i}$ egész szám.`,
      },
    ],
    summary: `- Huffman-kód: $0,\\ 10,\\ 110,\\ 1110,\\ 1111$
- $\\bar L=1{,}875$ bit/jegy $<2$; $H=1{,}875$ bit, $\\eta=1$

**Csapda:** a hosszakat valószínűséggel súlyozd; $\\bar L=H$ csak $2^{-l}$ alakú valószínűségeknél.`,
  },
]
