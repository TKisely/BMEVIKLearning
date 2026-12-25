import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema03.tex, 1–12. feladat (számok Pythonnal újraellenőrizve)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 1.
  {
    id: 'tk03_01',
    exam: 'TK 3.1',
    topic: 'tk03',
    title: 'Fix hosszú kód: 32 és 33 szimbólum',
    statement: `Egy forrás $N=32$, egy másik $N=33$ különböző szimbólumot ad ki. Mindkettőt fix hosszú bináris kóddal kódoljuk.

- a) Hány bites kódszó kell az egyes forrásokhoz?
- b) Hány százalékkal hosszabb ez az elméleti $\\log_2 N$ értéknél?`,
    source: 'Tankönyv 3. fejezet, 1. feladat · Kódolás előadás, tábla 3; koma E2 (p6_01)',
    start: `$L$ biten $2^L$ különböző kódszó írható fel. Minden szimbólumnak külön szó kell, ezért a legkisebb olyan egész $L$-et keresed, amelyre $2^L\\ge N$.

- Először nézd meg, kettőhatvány-e $N$: ha igen, $L=\\log_2 N$ pontosan.
- Ha nem, $\\log_2 N$-et **felfelé kerekíted**, mert bitből csak egészet lehet küldeni.
- A romlás a tényleges és az elméleti hossz különbsége, **az elméleti hosszhoz** viszonyítva. Írd le mindig, mihez viszonyítasz!`,
    steps: [
      {
        id: 'L1',
        prompt: 'a) Hány bites fix hosszú kódszó kell $N=32$ szimbólumhoz?',
        hints: ['Keresd a legkisebb $L$-et, amelyre $2^L\\ge 32$.', '$2^5=32$.'],
        expected: { kind: 'number', value: 5, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'bit' }, msg: '$2^5=32$ pontosan elég: 32 szimbólumhoz 32 szó kell. A 6. bitre csak a 33. szimbólumnál lenne szükség.' },
          { when: { kind: 'number', value: 32, unit: 'bit' }, msg: 'A 32 a szimbólumok száma, nem a bitek száma. Hány bit ad 32 különböző szót?' },
        ],
        explain: `**Képlet:** $L=\\lceil\\log_2 N\\rceil$

**Behelyettesítés:** $N\\mapsto32$

**Számolva:** $\\log_2 32=5$, egész, tehát $L_1=5\\ \\mathrm{bit}$.

Itt nincs veszteség: mind a 32 kódszó ki van használva.`,
      },
      {
        id: 'log33',
        prompt: 'a) Mennyi $\\log_2 33$ (az elméleti bitszám a második forrásnál)? Három tizedesre.',
        hints: ['$\\log_2 x=\\dfrac{\\ln x}{\\ln 2}$', '$\\ln 33\\approx3{,}4965$, $\\ln2\\approx0{,}6931$.'],
        expected: { kind: 'number', value: 5.044, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1.519, unit: 'bit' }, msg: 'Ez $\\lg 33$ (tízes alapú). Bináris kódnál kettes alapú logaritmus kell: $\\ln 33/\\ln 2$.' },
          { when: { kind: 'number', value: 3.497, unit: 'bit' }, msg: 'Ez $\\ln 33$. Még osztani kell $\\ln 2$-vel.' },
        ],
        explain: `**Képlet:** $\\log_2 N=\\dfrac{\\ln N}{\\ln 2}$

**Behelyettesítés:** $N\\mapsto33$

**Számolva:** $\\log_2 33=3{,}4965/0{,}6931\\approx5{,}044\\ \\mathrm{bit}$

Ez valamivel több 5-nél: 5 biten egy szimbólum kimaradna.`,
      },
      {
        id: 'L2',
        prompt: 'a) Hány bites fix hosszú kódszó kell $N=33$ szimbólumhoz?',
        hints: ['$2^5=32<33$, tehát 5 bit kevés.', '$L_2=\\lceil5{,}044\\rceil$'],
        expected: { kind: 'number', value: 6, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5.044, unit: 'bit' }, msg: 'Fix hosszú kódnál csak egész bitszám lehet: a $\\log_2 33\\approx5{,}044$-et **felfelé** kell kerekíteni.' },
          { when: { kind: 'number', value: 5, unit: 'bit' }, msg: '5 bit csak 32 szót ad, a 33. szimbólumnak nem jutna kódszó. Felfelé kell kerekíteni.' },
        ],
        explain: `**Képlet:** $L=\\lceil\\log_2N\\rceil$

**Behelyettesítés:** $\\log_2 33\\approx5{,}044$

**Számolva:** $L_2=\\lceil5{,}044\\rceil=6\\ \\mathrm{bit}$

A 6 bit 64 szót ad, ebből csak 33 kell: a kapacitás fele kihasználatlan.`,
      },
      {
        id: 'romlas',
        prompt: 'b) Hány százalékkal hosszabb a 6 bit az elméleti $\\log_2 33$ értéknél?',
        hints: [
          'A romlás a különbség, az **elméleti** értékhez viszonyítva.',
          '$\\text{romlás}=\\dfrac{L-\\log_2 N}{\\log_2 N}$',
          '$\\dfrac{6-5{,}044}{5{,}044}$',
        ],
        expected: { kind: 'number', value: 18.94, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: '%' }, msg: 'Ez $(6-5)/5$: az 5 bites (32 szimbólumos) esethez viszonyítottál. A tábla így adja meg, de a kérdés a $\\log_2 33\\approx5{,}044$-hez viszonyít.' },
          { when: { kind: 'number', value: 15.93, unit: '%' }, msg: 'A 6 bithez viszonyítottál: $(6-5{,}044)/6$. Az elméleti értékkel ($5{,}044$) kell osztani.' },
        ],
        explain: `**Képlet:** $\\text{romlás}=\\dfrac{L-\\log_2N}{\\log_2N}$

**Behelyettesítés:** $L\\mapsto6\\ \\mathrm{bit}$, $\\log_2N\\mapsto5{,}044\\ \\mathrm{bit}$

**Számolva:** $\\dfrac{0{,}956}{5{,}044}\\approx0{,}189=18{,}9\\,\\%$

A táblán szereplő 20 % a $(6-5)/5$ arány, azaz az 5 bithez viszonyít.`,
      },
      {
        id: 'legrosszabb',
        prompt: 'Általánosan: milyen $N$ esetén a legnagyobb a fix hosszú kód romlása (adott $m$ mellett)?',
        hints: ['Mikor kell egyetlen szimbólum miatt egy egész új bitet felvenni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$N=2^m+1$: egy szimbólum miatt kell egy új bit', correct: true },
            { text: '$N=2^m$: ekkor van a legtöbb kihasználatlan szó', why: '$N=2^m$ esetén $\\log_2N$ egész, minden kódszó ki van használva: a romlás **nulla**.' },
            { text: '$N=2^{m+1}-1$: majdnem tele van a kódtábla', why: 'Ekkor csak egy szó marad üresen, a romlás kicsi. A legrosszabb, ha a felvett új bit által nyert szavakból alig kell valami.' },
            { text: 'A romlás $N$-től független, mindig kb. 20 %', why: 'A romlás erősen függ $N$-től: $N=32$-nél 0, $N=33$-nál kb. 19 %. 10 szimbólumnál pl. 20,4 %, 26-nál 6,4 %.' },
          ],
        },
        explain: '$N=2^m+1$ (pl. $33=2^5+1$): egyetlen szimbólum miatt kell a $(m+1)$-edik bit, és az általa nyert újabb $2^m$ szóból csak egy kell. $N=2^m$ esetén nincs romlás. A korlát: $\\log_2N\\le L<1+\\log_2N$.',
      },
    ],
    summary: `| forrás | $\\log_2N$ | $L$ | romlás |
|---|---|---|---|
| $N=32$ | 5 | 5 bit | 0 % |
| $N=33$ | 5,044 | 6 bit | ≈ 18,9 % (az 5 bithez: 20 %) |

**Csapda:** fix hosszú kódnál a bitszám csak egész lehet (felfelé kerekítés), és a romlásnál mindig mondd meg, mihez viszonyítasz.`,
  },
  // ------------------------------------------------------------------ 2.
  {
    id: 'tk03_02',
    exam: 'TK 3.2',
    topic: 'tk03',
    title: 'Szimbólumpárok kódolása: 33 szimbólum',
    statement: `Egy forrás 33 különböző szimbólumot ad ki. A szimbólumait **párosával** kódoljuk, fix hosszú kóddal.

- a) Hány bites egy pár kódszava?
- b) Mennyi az egy szimbólumra jutó átlagos kódszóhossz?
- c) Mennyi most a romlás?`,
    source: 'Tankönyv 3. fejezet, 2. feladat · Kódolás előadás, tábla 3; koma E2 (p6_02)',
    start: `A párosítás ötlete: a felfelé kerekítés miatti veszteség (kevesebb mint 1 bit) most egy kódszóra jut, de a kódszó **két** szimbólumot visz.

- Először számold meg a lehetséges párokat: az első és a második helyre is bármelyik szimbólum kerülhet.
- A párok kódszóhossza a legkisebb $L^{(2)}$, amelyre $2^{L^{(2)}}$ legalább a párok száma.
- Egy szimbólumra ennek a fele jut, és ezt veted össze az elméleti $\\log_2 33\\approx5{,}044$ bittel.`,
    steps: [
      {
        id: 'parok',
        prompt: 'a) Hány különböző szimbólumpár lehetséges?',
        hints: ['Az első helyre 33, a másodikra is 33 szimbólum kerülhet, minden kombináció előfordulhat.', '$\\#\\mathcal F^2=N^2$'],
        expected: { kind: 'number', value: 1089, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 66, unit: '' }, msg: 'Ez $2N$. A két hely független, a lehetőségek **szorzódnak**: $33\\cdot33$.' },
          { when: { kind: 'number', value: 528, unit: '' }, msg: 'Ez $\\binom{33}{2}$, a sorrend nélküli, ismétlés nélküli párok száma. Itt a sorrend számít (ab ≠ ba), és aa is lehet: $33^2$.' },
        ],
        explain: `**Képlet:** $\\#\\mathcal F^2=N^2$

**Behelyettesítés:** $N\\mapsto33$

**Számolva:** $33^2=1089$ pár.`,
      },
      {
        id: 'L2',
        prompt: 'a) Hány bites a pár kódszava, $L^{(2)}$?',
        hints: ['A legkisebb kettőhatványt keresd, amely legalább 1089.', '$2^{10}=1024$, $2^{11}=2048$.'],
        expected: { kind: 'number', value: 11, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'bit' }, msg: '$2^{10}=1024<1089$: 10 biten 65 pár kimaradna. Felfelé kell kerekíteni.' },
          { when: { kind: 'number', value: 12, unit: 'bit' }, msg: 'Ez a szimbólumonkénti 6 bit kétszerese. A párokat együtt kódoljuk: $2^{11}=2048\\ge1089$ már elég.' },
          { when: { kind: 'number', value: 10.09, unit: 'bit' }, msg: 'Ez $2\\log_2 33$, az elméleti érték. Fix hosszú kódnál egész bit kell: felfelé kerekítve.' },
        ],
        explain: `**Képlet:** $L^{(2)}=\\lceil\\log_2 N^2\\rceil=\\lceil2\\log_2N\\rceil$

**Behelyettesítés:** $2\\log_2 33\\approx10{,}09$

**Számolva:** $2^{10}=1024<1089\\le2048=2^{11}$, tehát $L^{(2)}=11\\ \\mathrm{bit/pár}$.`,
      },
      {
        id: 'L',
        prompt: 'b) Mennyi az egy szimbólumra jutó átlagos kódszóhossz, $L$?',
        hints: ['A pár kódszava két szimbólumot visz.', '$L=L^{(2)}/2$'],
        expected: { kind: 'number', value: 5.5, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11, unit: 'bit' }, msg: 'A 11 bit egy **párra** vonatkozik. Egy szimbólumra a fele jut.' },
          { when: { kind: 'number', value: 6, unit: 'bit' }, msg: 'Ez a szimbólumonkénti fix kód hossza. Párosítva $11/2$ bit jut egy szimbólumra.' },
        ],
        explain: `**Képlet:** $L=\\dfrac{L^{(2)}}{2}$

**Behelyettesítés:** $L^{(2)}\\mapsto11\\ \\mathrm{bit}$

**Számolva:** $L=5{,}5\\ \\mathrm{bit/szimbólum}$ (szimbólumonként 6 helyett).`,
      },
      {
        id: 'romlas',
        prompt: 'c) Hány százalék most a romlás az elméleti $\\log_2 33\\approx5{,}044$ bithez képest?',
        hints: ['$\\text{romlás}=\\dfrac{L-\\log_2N}{\\log_2N}$', '$\\dfrac{5{,}5-5{,}044}{5{,}044}$'],
        expected: { kind: 'number', value: 9.03, unit: '%', tol: 0.012 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '%' }, msg: 'Ez $(5{,}5-5)/5$, az 5 bithez viszonyítva (így adja a tábla). A kérdés az elméleti $5{,}044$ bithez viszonyít.' },
          { when: { kind: 'number', value: 18.94, unit: '%' }, msg: 'Ez a párosítás nélküli (6 bites) romlás. Most $L=5{,}5$ bittel számolj.' },
        ],
        explain: `**Képlet:** $\\text{romlás}=\\dfrac{L-\\log_2N}{\\log_2N}$

**Behelyettesítés:** $L\\mapsto5{,}5\\ \\mathrm{bit}$, $\\log_2N\\mapsto5{,}044\\ \\mathrm{bit}$

**Számolva:** $\\dfrac{0{,}456}{5{,}044}\\approx0{,}090=9{,}0\\,\\%$

A párosítás a romlást kb. a felére csökkentette (18,9 % → 9,0 %).`,
      },
      {
        id: 'korlat',
        prompt: 'Írd fel a párosított fix hosszú kód egy szimbólumra jutó hosszának **felső** korlátját $N$-nel! ($L<\\ ?$)',
        hints: ['A párokra: $2\\log_2N\\le L^{(2)}<1+2\\log_2N$.', 'Ossz kettővel.'],
        expected: { kind: 'formula', expr: 'log2(N) + 1/2', vars: { N: [3, 200] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'log2(N) + 1', vars: { N: [3, 200] } }, msg: 'Ez a szimbólumonkénti kódolás korlátja. Párosításnál az 1 bites kerekítési veszteség két szimbólumra oszlik el: $+\\tfrac12$.' },
          { when: { kind: 'formula', expr: '2*log2(N) + 1', vars: { N: [3, 200] } }, msg: 'Ez a **pár** kódszavának korlátja. Egy szimbólumra ossz kettővel.' },
        ],
        explain: '$\\log_2N\\le L<\\tfrac12+\\log_2N$. Ellenőrzés: $5{,}044\\le5{,}5<5{,}544$ ✓. $k$-asával kódolva a veszteség $1/k$ alá csökken (hármasával: $L=16/3\\approx5{,}33$ bit).',
      },
    ],
    summary: `- Párok: $33^2=1089$; $L^{(2)}=11$ bit/pár; $L=5{,}5$ bit/szimbólum.
- Romlás: ≈ 9,0 % (az 5 bithez: 10 %), szimbólumonként 18,9 % volt.
- Korlát: $\\log_2N\\le L<\\tfrac12+\\log_2N$.

**Csapda:** a 11 bit egy párra vonatkozik, a végeredmény a szimbólumonkénti 5,5 bit.`,
  },
  // ------------------------------------------------------------------ 3.
  {
    id: 'tk03_03',
    exam: 'TK 3.3',
    topic: 'tk03',
    title: 'McMillan-egyenlőtlenség: az a, b, c kód',
    statement: `Három szimbólum kódja: $a\\to1$, $b\\to10$, $c\\to0$.

- a) Egyértelműen megfejthető a kód? Bontsuk fel a 10101010 sorozatot.
- b) Mi változik, ha $c\\to00$?`,
    source: 'Tankönyv 3. fejezet, 3. feladat · Kódolás előadás, tábla 4; koma E2 (p6_03)',
    start: `A McMillan-egyenlőtlenség szerint minden egyértelműen megfejthető kód hosszaira $\\sum 2^{-l_i}\\le1$. Ha az összeg nagyobb 1-nél, a kód biztosan rossz, a kódszavakat meg sem kell nézni.

- a) Előbb az összeg a hosszakból (1, 2, 1). Utána keress kétféle olvasatot: a $10$ kódszó és az $a\\,c$ sorozat betűre ugyanaz.
- b) Számold újra az összeget $l_c=2$-vel. Vigyázz: ha a feltétel teljesül, az csak annyit mond, hogy **létezik** ilyen hosszú jó kód, a konkrét kódot külön kell vizsgálni.`,
    steps: [
      {
        id: 'osszeg1',
        prompt: 'a) Mennyi a McMillan-összeg, $\\sum 2^{-l_i}$ az $\\{1,10,0\\}$ kódra?',
        hints: ['A hosszak: $l_a=1$, $l_b=2$, $l_c=1$.', '$2^{-1}+2^{-2}+2^{-1}$'],
        expected: { kind: 'number', value: 1.25, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a hosszak összege. A McMillan-összegben $2^{-l_i}$ tagok vannak: $\\tfrac12+\\tfrac14+\\tfrac12$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a $c\\to00$ változaté. Most $c\\to0$, tehát $l_c=1$, a tagja $\\tfrac12$.' },
        ],
        explain: `**Képlet:** $\\sum_i 2^{-l_i}$

**Behelyettesítés:** $l_a\\mapsto1$, $l_b\\mapsto2$, $l_c\\mapsto1$

**Számolva:** $\\tfrac12+\\tfrac14+\\tfrac12=1{,}25>1$, a feltétel **nem** teljesül.`,
      },
      {
        id: 'kovetkeztetes',
        prompt: 'a) Mi következik az $1{,}25>1$ eredményből?',
        hints: ['A McMillan-feltétel minden egyértelműen megfejthető kódra teljesül. Mi van, ha sérül?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A kód biztosan nem egyértelműen megfejthető', correct: true },
            { text: 'A kód egyértelmű, de nem azonnal dekódolható', why: 'Ehhez az összegnek legfeljebb 1-nek kellene lennie. Ha az összeg 1 fölött van, semmilyen ilyen hosszú kód nem lehet egyértelmű.' },
            { text: 'Nem dönthető el, a kódszavakat is meg kell nézni', why: 'Ez az $\\le1$ esetre igaz (a feltétel csak szükséges). Ha sérül, a döntés kész: a kód biztosan rossz.' },
            { text: 'A kód prefixmentes, mert van 1 bites kódszava', why: 'Az $1$ eleje a $10$ kódszónak, tehát nem prefixmentes. Az összeg 1 fölött pedig eleve kizárja az egyértelműséget.' },
          ],
        },
        explain: 'Ha $\\sum2^{-l_i}>1$, a kód **nem lehet** egyértelműen megfejthető (McMillan). Ehhez a kódszavakat meg sem kell nézni.',
      },
      {
        id: 'felbontasok',
        prompt: 'a) Hányféleképpen bontható fel a 10101010 sorozat az $\\{a\\to1,\\ b\\to10,\\ c\\to0\\}$ kóddal?',
        hints: [
          'A sorozat négy darab $10$-ból áll. Egy-egy $10$ hányféleképpen olvasható?',
          'Minden $10$ lehet $b$ vagy $a\\,c$, egymástól függetlenül.',
        ],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Nem csak $bbbb$ és $acacacac$ van: a négy $10$ mindegyike **külön-külön** lehet $b$ vagy $ac$, pl. $b\\,ac\\,b\\,b$ is jó. Ez $2^4$ eset.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Négy darab $10$ van a sorozatban, nem három: $2^4$.' },
        ],
        explain: `**Képlet:** (független döntések száma) $2^{\\text{darab}}$

**Behelyettesítés:** 4 darab $10$, mindegyik $b$ vagy $a\\,c$

**Számolva:** $2^4=16$ felbontás, pl. $bbbb$ és $acacacac$. A kód kétértelmű.`,
      },
      {
        id: 'osszeg2',
        prompt: 'b) Mennyi a McMillan-összeg, ha $c\\to00$ (a kód $\\{1,10,00\\}$)?',
        hints: ['Most $l_c=2$.', '$2^{-1}+2^{-2}+2^{-2}$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.25, unit: '' }, msg: 'Ez az eredeti kódé. A $c$ kódszava most 2 bites, a tagja $\\tfrac14$.' },
          { when: { kind: 'number', value: 0.75, unit: '' }, msg: 'Három tag van: $\\tfrac12+\\tfrac14+\\tfrac14$. Lemaradt egy $\\tfrac14$.' },
        ],
        explain: `**Behelyettesítés:** $l_a\\mapsto1$, $l_b\\mapsto2$, $l_c\\mapsto2$

**Számolva:** $\\tfrac12+\\tfrac14+\\tfrac14=1\\le1$, a feltétel teljesül.`,
      },
      {
        id: 'szukseges',
        prompt: 'b) Mit mond a teljesülő ($=1$) McMillan-feltétel?',
        hints: ['A feltétel csak a **hosszakról** szól, a konkrét kódszavakról nem.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Létezik ilyen hosszú prefixmentes kód (Kraft)', correct: true },
            { text: 'Az $\\{1,10,00\\}$ kód biztosan prefixmentes', why: 'Nem az: az $1$ eleje a $10$-nek. A feltétel a hosszakról szól, a konkrét kódszavakról nem mond semmit.' },
            { text: 'Minden ilyen hosszú kód egyértelmű', why: 'A feltétel csak **szükséges**. Pl. $\\{1,11,10\\}$ hosszai is 1, 2, 2 (összeg 1), mégis az $11$ olvasható $b$-nek és $a\\,a$-nak is.' },
            { text: 'A kód átlagos hossza éppen az entrópia', why: 'Ehhez valószínűségek kellenének. A Kraft–McMillan-összeg csak a hosszak összeférhetőségét vizsgálja.' },
          ],
        },
        explain: 'A Kraft-tétel szerint ha $\\sum2^{-l_i}\\le1$, **létezik** ilyen hosszú prefixmentes kód. Az $\\{1,10,00\\}$ kód nem attól egyértelmű, hogy az összeg jó, hanem a szerkezetétől (lásd 4. feladat): egyértelmű, de nem azonnal dekódolható.',
      },
      {
        id: 'prefix',
        prompt: 'b) Melyik prefixmentes kód tartozik ugyanezekhez a hosszakhoz (1, 2, 2)?',
        hints: ['Prefixmentes: egyik kódszó sem eleje egy másiknak. Ha az 1 bites szó $1$, a 2 biteseknek $0$-val kell kezdődniük.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a\\to1,\\ b\\to00,\\ c\\to01$', correct: true },
            { text: '$a\\to1,\\ b\\to10,\\ c\\to00$', why: 'Ez a feladat kódja: az $1$ eleje a $10$-nek, tehát nem prefixmentes.' },
            { text: '$a\\to1,\\ b\\to10,\\ c\\to11$', why: 'Itt az $1$ mindkét 2 bites szónak eleje.' },
            { text: '$a\\to0,\\ b\\to01,\\ c\\to10$', why: 'A $0$ eleje a $01$-nek, nem prefixmentes.' },
          ],
        },
        explain: 'A tábla jobb szélén: $a\\to1$, $b\\to00$, $c\\to01$. Egyik sem eleje a másiknak, ezért azonnal dekódolható. Összege szintén $\\tfrac12+\\tfrac14+\\tfrac14=1$.',
      },
    ],
    summary: `| kód | $\\sum2^{-l_i}$ | egyértelmű? |
|---|---|---|
| $\\{1,10,0\\}$ | 1,25 | nem (10101010: 16 felbontás) |
| $\\{1,10,00\\}$ | 1 | igen, de nem azonnal |
| $\\{1,00,01\\}$ | 1 | igen, prefixmentes |

**Csapda:** a McMillan-feltétel csak **szükséges**: teljesülése nem bizonyítja, hogy a konkrét kód jó.`,
  },
  // ------------------------------------------------------------------ 4.
  {
    id: 'tk03_04',
    exam: 'TK 3.4',
    topic: 'tk03',
    title: 'Egyértelmű, de nem azonnal dekódolható kód',
    statement: `A kód: $a\\to1$, $b\\to10$, $c\\to00$. A vett sorozat: 1011110000001.

- a) Dekódold!
- b) Azonnal dekódolható a kód?`,
    source: 'Tankönyv 3. fejezet, 4. feladat · Kódolás előadás, tábla 4; koma E2, javítva (p6_04)',
    start: `Az $1$ kódszó eleje a $10$ kódszónak: előlről olvasva egy egyes után még nem tudod, kész $a$ jött-e, vagy egy $b$ első bitje.

- Kezdd a sorozat **végéről**: a kódszavak megfordítva $1$, $01$, $00$, és ezek prefixmentesek, így hátulról minden lépésben biztosan dönthetsz.
- Az utolsó bit után nézd a nullákat: páronként mi lehet belőlük?
- A maradék elején figyeld, hol áll $10$.
- Végül vizsgáld a prefixfeltételt.`,
    steps: [
      {
        id: 'utolso',
        prompt: 'a) A sorozat utolsó bitje 1. Melyik szimbólum ez?',
        hints: ['Melyik kódszó végződhet 1-re? A $b=10$ nullára végződik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a$, mert $b$ nullára végződik', correct: true },
            { text: '$b$ második fele, mert előtte 0 áll', why: 'A $b=10$ kódszó **nullára** végződik, az utolsó 1-es nem lehet a vége.' },
            { text: 'Nem dönthető el a többi bit nélkül', why: 'Hátulról olvasva a kód prefixmentes ($1$, $01$, $00$): egy záró 1-es csak $a$ lehet.' },
            { text: '$c$ része, mert nullák előzik meg', why: 'A $c=00$ csak nullákból áll, 1-est nem tartalmaz.' },
          ],
        },
        explain: 'A sorozat vége $\\dots0\\,|\\,1$: az 1-es csak $a$ lehet, mert $b=10$ nullára, $c=00$ szintén nullára végződik.',
      },
      {
        id: 'c_db',
        prompt: 'a) Az utolsó $a$ előtt hat nulla áll. Hány $c$ szimbólumot jelentenek?',
        hints: ['A nulla csak $c=00$-ban vagy $b=10$ végén állhat. Az egyesek előtti nullákhoz nincs 1-es, ami $b$ eleje lenne.', 'Hat nulla páronként.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Egy $c$ **két** nullából áll ($00$). Hat nulla páronként.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ha a nullák egyikét $b$ végének veszed, páratlan nulla marad, amiből nem lesz kódszó. Mind a hat nulla $c$-kbe kerül: $6/2$.' },
        ],
        explain: '$\\dots00\\,|\\,00\\,|\\,00\\,|\\,1\\Rightarrow c\\,c\\,c\\,a$. Maradt az eleje: $101111$.',
      },
      {
        id: 'dekod',
        prompt: 'a) Mi a teljes dekódolt sorozat?',
        hints: [
          'A maradék $101111$: a végén álló egyesek után nincs nulla, így egyenként $a$-k.',
          'Az elején álló $10$ csak $b$ lehet ($c=00$ nem kezdődhet 1-gyel).',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '$b\\,a\\,a\\,a\\,a\\,c\\,c\\,c\\,a$', correct: true },
            { text: '$b\\,a\\,a\\,a\\,b\\,c\\,c\\,a$', why: 'Ez a mohó olvasás: a 6. és 7. bitet $b$-nek veszi. Ekkor a végén $01$ marad, ami nem kódszó: zsákutca.' },
            { text: '$a\\,c\\,a\\,a\\,a\\,a\\,c\\,c\\,a$', why: 'A $c=00$ két nulla. Az elején a $10$-ban csak egy nulla van, abból nem lesz $c$.' },
            { text: '$b\\,a\\,a\\,a\\,a\\,c\\,c\\,a$', why: 'Visszakódolva ez csak 11 bit. Hat nulla van a végén, az három $c$.' },
          ],
        },
        explain: `$10\\,|\\,1\\,|\\,1\\,|\\,1\\,|\\,1\\,|\\,00\\,|\\,00\\,|\\,00\\,|\\,1\\to b\\,a\\,a\\,a\\,a\\,c\\,c\\,c\\,a$

Visszakódolva: $10\\,1\\,1\\,1\\,1\\,00\\,00\\,00\\,1$ = 1011110000001 ✓. A mohó olvasás (6–7. bit $=b$) a végén $01$-et hagyna, ami nem kódszó.`,
      },
      {
        id: 'felbontas_db',
        prompt: 'a) Hány különböző érvényes felbontása van ennek a 13 bites sorozatnak?',
        hints: ['Hátulról olvasva minden lépésben egyetlen lehetőség volt. A mohó, előlről induló próbálkozás zsákutcába vitt.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A mohó olvasat ($b\\,a\\,a\\,a\\,b\\dots$) nem felbontás: a végén $01$ marad, ami nem kódszó. Csak egy érvényes felbontás van.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Van érvényes felbontás: $b\\,a\\,a\\,a\\,a\\,c\\,c\\,c\\,a$. Csak előlről, mohón olvasva jutsz zsákutcába.' },
        ],
        explain: 'Pontosan **egy** felbontás van (a független szkript minden darabolást végignézett). A kód tehát egyértelműen megfejthető.',
      },
      {
        id: 'azonnal',
        prompt: 'b) Azonnal dekódolható a kód?',
        hints: ['Azonnal dekódolható = prefixmentes: egyik kódszó sem eleje egy másiknak. Nézd az $1$ és a $10$ kódszót.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: az $1$ eleje a $10$-nek, de a kód egyértelmű', correct: true },
            { text: 'Igen: egyértelmű, tehát azonnal is dekódolható', why: 'Az egyértelműség nem jelent azonnali dekódolhatóságot. Itt egy 1-es után néha sok bittel később derül ki, $a$ volt-e vagy $b$ eleje.' },
            { text: 'Nem, és nem is egyértelműen megfejthető', why: 'Ez koma E2 téves állítása. Csak egy felbontás létezik, a kód egyértelmű; nem prefixmentes, ezért nem azonnal dekódolható.' },
            { text: 'Igen, mert a Kraft-összeg pontosan 1', why: 'Az összeg ($\\tfrac12+\\tfrac14+\\tfrac14=1$) csak azt mondja, hogy **létezik** ilyen hosszú prefixmentes kód. Ez a konkrét kód nem az.' },
          ],
        },
        explain: 'Az $1$ eleje a $10$ kódszónak, így a kód **nem prefixmentes**, nem dekódolható azonnal. Mégis egyértelmű, mert **visszafelé** olvasva ($1$, $01$, $00$) prefixmentes. A prefixmentes kód mindig egyértelmű, de fordítva nem igaz.',
      },
    ],
    summary: `- 1011110000001 → $b\\,a\\,a\\,a\\,a\\,c\\,c\\,c\\,a$ (egyetlen felbontás).
- A kód **egyértelmű, de nem azonnal dekódolható** (az $1$ eleje a $10$-nek).

**Csapda:** a mohó olvasás (mindig a leghosszabb illeszkedő szó) zsákutcába visz; olvass hátulról. Koma E2 „nem egyértelmű” állítása téves.`,
  },
  // ------------------------------------------------------------------ 5.
  {
    id: 'tk03_05',
    exam: 'TK 3.5',
    topic: 'tk03',
    title: 'Szimbólumpárok entrópiája',
    statement: `Mutassuk meg, hogy független szimbólumokból álló pár entrópiája az egyes szimbólum entrópiájának kétszerese: $H(\\mathcal F^2)=2H(\\mathcal F)$.

Mi következik ebből az átlagos kódszóhosszra?`,
    source: 'Tankönyv 3. fejezet, 5. feladat · Kódolás előadás, tábla 5 és 6; koma E2 (p6_05)',
    start: `Írd fel a párok halmazára az entrópia definícióját: $H=\\sum p\\,\\mathrm{ld}\\frac1p$, a pár valószínűségével.

- A pár valószínűsége a **függetlenség** miatt a két valószínűség szorzata.
- A logaritmus a szorzatot összeggé alakítja: a kettős összeg két tagra esik szét.
- Mindkét tagban a „másik” index szerinti összeg $\\sum p=1$, így eltűnik.
- Végül a párok kódjára felírt korlátot oszd kettővel.`,
    steps: [
      {
        id: 'par_p',
        prompt: 'Mennyi az $(a_i,a_j)$ pár valószínűsége független szimbólumoknál?',
        hints: ['Független eseményeknél az együttes valószínűség…'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$p_i\\,p_j$', correct: true },
            { text: '$p_i+p_j$', why: 'Összeadni egymást kizáró eseményeknél kell („vagy”). A pár „és” kapcsolat: független eseményeknél a valószínűségek szorzódnak.' },
            { text: '$p_i\\cdot p_i$', why: 'Ez a táblán szereplő elírás. A pár második tagja $a_j$, valószínűsége $p_j$.' },
            { text: '$\\min(p_i,p_j)$', why: 'A pár valószínűsége független szimbólumoknál a szorzat, nem a kisebbik.' },
          ],
        },
        explain: 'Függetlenség: $P(a_i,a_j)=p_i\\,p_j$. Így $H(\\mathcal F^2)=\\sum_i\\sum_j p_ip_j\\,\\mathrm{ld}\\dfrac1{p_ip_j}$. (A táblán $p_i\\cdot p_i$ áll, ez elírás.)',
      },
      {
        id: 'log',
        prompt: 'Mivel egyenlő $\\mathrm{ld}\\dfrac{1}{p_ip_j}$?',
        hints: ['A szorzat logaritmusa: $\\mathrm{ld}(xy)=\\mathrm{ld}\\,x+\\mathrm{ld}\\,y$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\mathrm{ld}\\frac1{p_i}+\\mathrm{ld}\\frac1{p_j}$', correct: true },
            { text: '$\\mathrm{ld}\\frac1{p_i}\\cdot\\mathrm{ld}\\frac1{p_j}$', why: 'A logaritmus a szorzatot **összeggé** alakítja, nem szorzattá.' },
            { text: '$2\\,\\mathrm{ld}\\frac1{p_i}$', why: 'Ez csak $p_i=p_j$ esetén igaz (a tábla elírása is ide vezet). Általában két különböző tag.' },
            { text: '$\\mathrm{ld}\\frac1{p_i+p_j}$', why: 'A tört nevezőjében szorzat van, nem összeg; és a log szorzatból összeget csinál.' },
          ],
        },
        explain: '$\\mathrm{ld}\\dfrac1{p_ip_j}=\\mathrm{ld}\\dfrac1{p_i}+\\mathrm{ld}\\dfrac1{p_j}$. A kettős összeg így két tagra bomlik: $\\sum_j p_j\\sum_i p_i\\,\\mathrm{ld}\\frac1{p_i}+\\sum_i p_i\\sum_j p_j\\,\\mathrm{ld}\\frac1{p_j}$.',
      },
      {
        id: 'kulso',
        prompt: 'Az első tag $\\sum_j p_j\\sum_i p_i\\,\\mathrm{ld}\\frac1{p_i}$. Mennyi a külső $\\sum_j p_j$?',
        hints: ['Egy forrás összes szimbólumának valószínűségét adod össze.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A valószínűségek összege nem nulla: biztos, hogy valamelyik szimbólum jön, tehát $\\sum p_j=1$.' },
        ],
        explain: '$\\sum_j p_j=1$ (teljes eseményrendszer), a belső összeg pedig éppen $H(\\mathcal F)$. Az első tag tehát $1\\cdot H(\\mathcal F)$, és ugyanígy a második is.',
      },
      {
        id: 'H2',
        prompt: 'Írd fel $H(\\mathcal F^2)$-et $H$-val (a $H(\\mathcal F)$ jele)!',
        hints: ['Két tag, mindkettő $1\\cdot H(\\mathcal F)$.'],
        expected: { kind: 'formula', expr: '2*H', vars: { H: [0.2, 6] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'H^2', vars: { H: [0.2, 6] } }, msg: 'Tipikus hiba: a külső összeget nem vették 1-nek. Az entrópia párokra **összeadódik**, nem négyzetre emelődik.' },
        ],
        explain: '$H(\\mathcal F^2)=1\\cdot H(\\mathcal F)+1\\cdot H(\\mathcal F)=2H(\\mathcal F)$. Csak független szimbólumokra igaz; összefüggő szimbólumoknál $H(\\mathcal F^2)<2H(\\mathcal F)$.',
      },
      {
        id: 'pelda_H',
        prompt: 'Számpélda: $p=(\\tfrac12,\\tfrac14,\\tfrac18,\\tfrac18)$. Mennyi $H(\\mathcal F)$?',
        hints: ['$H=\\sum p_i\\,\\mathrm{ld}\\frac1{p_i}$', '$\\tfrac12\\cdot1+\\tfrac14\\cdot2+2\\cdot\\tfrac18\\cdot3$'],
        expected: { kind: 'number', value: 1.75, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez $\\mathrm{ld}\\,4$, az egyforma valószínűségű négy szimbólum entrópiája. Itt a valószínűségek különbözők: súlyozott átlag kell.' },
          { when: { kind: 'number', value: 3.5, unit: 'bit' }, msg: 'Ez már a **párok** entrópiája. Előbb egy szimbólumét számold.' },
        ],
        explain: `**Képlet:** $H=\\sum p_i\\,\\mathrm{ld}\\dfrac1{p_i}$

**Behelyettesítés:** $\\tfrac12\\cdot1+\\tfrac14\\cdot2+\\tfrac18\\cdot3+\\tfrac18\\cdot3$

**Számolva:** $0{,}5+0{,}5+0{,}75=1{,}75\\ \\mathrm{bit}$`,
      },
      {
        id: 'pelda_H2',
        prompt: 'Ugyanerre a forrásra mennyi a szimbólumpárok entrópiája, $H(\\mathcal F^2)$?',
        hints: ['$H(\\mathcal F^2)=2H(\\mathcal F)$'],
        expected: { kind: 'number', value: 3.5, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.0625, unit: 'bit' }, msg: 'Ez $1{,}75^2$. A párok entrópiája **kétszerese**, nem négyzete.' },
          { when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'Ez $\\mathrm{ld}\\,16$, 16 egyforma pár esetén lenne. A párok nem egyforma valószínűségűek: $2\\cdot1{,}75$.' },
        ],
        explain: '$H(\\mathcal F^2)=2\\cdot1{,}75=3{,}5\\ \\mathrm{bit}$ (16 pár). A prefixmentes $0,10,110,111$ kód itt pontosan $L=H=1{,}75$ bitet ad.',
      },
      {
        id: 'korlat',
        prompt: 'Párok kódolásánál $2H\\le L^{(2)}<1+2H$. Írd fel az egy szimbólumra jutó $L^{(1)}$ **felső** korlátját $H$-val! ($L^{(1)}<\\ ?$)',
        hints: ['$L^{(1)}=L^{(2)}/2$, ossz kettővel.'],
        expected: { kind: 'formula', expr: 'H + 1/2', vars: { H: [0.2, 6] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'H + 1', vars: { H: [0.2, 6] } }, msg: 'Ez a szimbólumonkénti kódolás korlátja. Párokra kódolva az 1 bites többlet két szimbólumra oszlik: $+\\tfrac12$.' },
          { when: { kind: 'formula', expr: '2*H + 1', vars: { H: [0.2, 6] } }, msg: 'Ez a **pár** kódszavának korlátja. Ossz kettővel.' },
        ],
        explain: '$H(\\mathcal F)\\le L^{(1)}<\\tfrac12+H(\\mathcal F)$. Ha $k$ szimbólumot kódolunk együtt, a felső korlát $H+\\tfrac1k$, azaz tetszőlegesen megközelíthető az entrópia.',
      },
    ],
    summary: `- $P(a_i,a_j)=p_ip_j$ → $\\mathrm{ld}$ szétbomlik → $\\sum p=1$ → $H(\\mathcal F^2)=2H(\\mathcal F)$.
- Kódszóhossz: $H\\le L^{(1)}<\\tfrac12+H$.
- Példa: $H=1{,}75$ bit, $H(\\mathcal F^2)=3{,}5$ bit.

**Csapda:** a külső összeg 1, ezért $2H$ jön ki, nem $H^2$. A függetlenséget ki kell mondani.`,
  },
  // ------------------------------------------------------------------ 6.
  {
    id: 'tk03_06',
    exam: 'TK 3.6',
    topic: 'tk03',
    title: 'Hibák egy 1000 bites blokkban, BSC',
    statement: `Bináris szimmetrikus csatornán $n=1000$ bitet küldünk, a bitek hibavalószínűsége $p=10^{-4}$, a hibák függetlenek.

- a) Mennyi annak a valószínűsége, hogy 0, 1, illetve 2 bit hibás?
- b) Hány hibás bit várható?`,
    source: 'Tankönyv 3. fejezet, 6. feladat · Kódolás előadás, tábla 7; koma E2, javítva (p6_06)',
    start: `Minden bit egymástól függetlenül, ugyanazzal a $p$ valószínűséggel romlik el: ez $n$ független kísérlet, a hibák száma **binomiális** eloszlású.

- $k$ hiba: a $k$ hibás hely kiválasztása $\\binom nk$-féle, a hibás bitek $p^k$, a többi $(1-p)^{n-k}$.
- Kis $p$ mellett jól használható: $(1-p)^n\\approx e^{-np}$.
- A várható érték binomiális eloszlásnál $np$.`,
    steps: [
      {
        id: 'eloszlas',
        prompt: 'Melyik képlet adja annak valószínűségét, hogy pontosan $k$ bit hibás?',
        hints: ['Hányféleképpen lehet kiválasztani a $k$ hibás helyet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\binom nk p^k(1-p)^{n-k}$', correct: true },
            { text: '$p^k(1-p)^{n-k}$', why: 'Ez egyetlen konkrét hibaminta valószínűsége. A $k$ hibás hely $\\binom nk$-féleképpen választható ki, mind egyformán valószínű.' },
            { text: '$\\binom nk p^k$', why: 'Kimaradt, hogy a többi $n-k$ bitnek hibátlannak kell lennie: $(1-p)^{n-k}$.' },
            { text: '$k\\,p\\,(1-p)^{n}$', why: 'Ez nem binomiális alak. A hibás bitek valószínűsége $p^k$, a hibátlanoké $(1-p)^{n-k}$, a helyek kiválasztása $\\binom nk$.' },
          ],
        },
        explain: 'Binomiális eloszlás: $P(k)=\\binom nk p^k(1-p)^{n-k}$. A $\\binom nk$ a hibás helyek kiválasztása, $(1-p)^{n-k}$ a többi bit hibátlansága.',
      },
      {
        id: 'P0',
        prompt: 'a) Mennyi $P(0)$, annak valószínűsége, hogy egy bit sem hibás? (4 tizedes)',
        hints: ['$P(0)=(1-p)^n$', '$(1-10^{-4})^{1000}\\approx e^{-0{,}1}$'],
        expected: { kind: 'number', value: 0.9048, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.0952, unit: '' }, msg: 'Ez $1-P(0)$, a legalább egy hiba valószínűsége. A kérdés a hibátlan blokk.' },
          { when: { kind: 'number', value: 0.9999, unit: '' }, msg: 'Ez egyetlen bit hibátlanságának valószínűsége. Mind az 1000 bitnek jónak kell lennie: $(1-p)^{1000}$.' },
          { when: { kind: 'number', value: 0.9, unit: '' }, msg: 'Ez $1-np$, az első rendű közelítés. Pontosabban: $(1-p)^n\\approx e^{-np}$.' },
        ],
        explain: `**Képlet:** $P(0)=(1-p)^n\\approx e^{-np}$

**Behelyettesítés:** $p\\mapsto10^{-4}$, $n\\mapsto1000$, $np=0{,}1$

**Számolva:** $P(0)\\approx e^{-0{,}1}=0{,}9048$

A blokkok kb. 90,5 %-a teljesen hibátlan.`,
      },
      {
        id: 'P1',
        prompt: 'a) Mennyi $P(1)$, annak valószínűsége, hogy pontosan 1 bit hibás?',
        hints: ['$P(1)=\\binom{1000}{1}p(1-p)^{999}$', '$1000\\cdot10^{-4}\\cdot0{,}9049$'],
        expected: { kind: 'number', value: 0.0905, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.0000905, unit: '' }, msg: 'Elfelejtetted a $\\binom{1000}{1}=1000$ szorzót: a hibás bit bármelyik helyen lehet.' },
          { when: { kind: 'number', value: 0.0001, unit: '' }, msg: 'Ez csak $p$, egyetlen konkrét hely hibája. Kell a $\\binom{1000}1=1000$ szorzó és a többi bit hibátlansága.' },
        ],
        explain: `**Képlet:** $P(1)=\\binom n1 p(1-p)^{n-1}$

**Behelyettesítés:** $1000\\cdot10^{-4}\\cdot(1-10^{-4})^{999}$

**Számolva:** $0{,}1\\cdot0{,}9049\\approx0{,}0905$

Arány-ellenőrzés: $P(1)/P(0)\\approx np=0{,}1$ ✓.`,
      },
      {
        id: 'P2',
        prompt: 'a) Mennyi $P(2)$, annak valószínűsége, hogy pontosan 2 bit hibás?',
        hints: ['$\\binom{1000}{2}=\\dfrac{1000\\cdot999}{2}=499\\,500$', '$499\\,500\\cdot10^{-8}\\cdot(1-10^{-4})^{998}$'],
        expected: { kind: 'number', value: 0.00452, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.00905, unit: '' }, msg: 'Kétszeres eredmény: az $1000\\cdot999$-et nem osztottad 2-vel. A két hely sorrendje nem számít: $\\binom{1000}2=499\\,500$.' },
          { when: { kind: 'number', value: 0.00000001, unit: '' }, msg: 'Ez csak $p^2$. Kell a $\\binom{1000}2=499\\,500$ szorzó és $(1-p)^{998}$.' },
        ],
        explain: `**Képlet:** $P(2)=\\binom n2 p^2(1-p)^{n-2}$

**Behelyettesítés:** $499\\,500\\cdot10^{-8}\\cdot0{,}9050$

**Számolva:** $P(2)\\approx0{,}0045$

(A táblán befejezetlen. Ellenőrzés: $P(2)/P(1)\\approx np/2=0{,}05$ ✓.)`,
      },
      {
        id: 'E',
        prompt: 'b) Hány hibás bit várható egy 1000 bites blokkban?',
        hints: ['Binomiális eloszlás várható értéke: $E=np$.'],
        expected: { kind: 'number', value: 0.1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Koma E2 „1000 közül 5…6 biztos hibás” állítása téves. $E=np=1000\\cdot10^{-4}$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez $np$ lenne $p=10^{-3}$-nál. Itt $p=10^{-4}$: $1000\\cdot10^{-4}$.' },
        ],
        explain: `**Képlet:** $E=np$

**Behelyettesítés:** $n\\mapsto1000$, $p\\mapsto10^{-4}$

**Számolva:** $E=0{,}1$ hibás bit

Átlagosan 0,1 hiba nem jelenti, hogy biztosan van hiba: kb. 90 % eséllyel egy sincs.`,
      },
      {
        id: 'Pge1',
        prompt: 'b) Mennyi annak a valószínűsége, hogy a blokkban **legalább egy** hiba van?',
        hints: ['A komplementer esemény: nincs hiba.', '$1-P(0)$'],
        expected: { kind: 'number', value: 0.0952, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.9048, unit: '' }, msg: 'Ez $P(0)$, a hibátlan blokk. A legalább egy hiba ennek a komplementere.' },
          { when: { kind: 'number', value: 0.0905, unit: '' }, msg: 'Ez csak a pontosan 1 hiba. A legalább egy hibához a 2, 3, … hibás eset is hozzájön: $1-P(0)$.' },
        ],
        explain: '$P(\\ge1)=1-P(0)\\approx1-0{,}9048=0{,}0952$: nagyjából minden 10. blokkban van hiba, és a hibás blokkok kb. 95 %-ában pontosan egy. Ezért ér sokat már egyetlen hiba javítása.',
      },
    ],
    summary: `| | érték |
|---|---|
| $P(0)$ | 0,9048 |
| $P(1)$ | 0,0905 |
| $P(2)$ | 0,0045 |
| $E=np$ | 0,1 hibás bit |
| $P(\\ge1)$ | 0,0952 |

**Csapda:** a $\\binom nk$ szorzó nem maradhat el, és a 0,1 várható érték nem „biztos hiba”.`,
  },
  // ------------------------------------------------------------------ 7.
  {
    id: 'tk03_07',
    exam: 'TK 3.7',
    topic: 'tk03',
    title: 'Kódtávolság: hány hibát jelez és javít a C(5,2) kód?',
    statement: `A kód négy kódszava: 00000, 01011, 10110, 11101.

- a) Mennyi a kódtávolság?
- b) Hány hibát jelez és hányat javít a kód?`,
    source: 'Tankönyv 3. fejezet, 7. feladat · Kódolás előadás, tábla 8, 9, 12; koma E2, G6/5 (p6_07)',
    start: `A Hamming-távolság két szó között: ahány helyen különböznek, vagyis a bitenkénti XOR egyeseinek száma. A kódtávolság a **legkisebb** páronkénti távolság.

- Négy kódszóból hat pár van; mindegyikre XOR, majd megszámolod az egyeseket.
- Lineáris kódnál rövidebb: a páronkénti XOR mindig kódszó, ezért elég a nem nulla kódszavak súlya.
- Végül: jelzés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.`,
    steps: [
      {
        id: 'd_pelda',
        prompt: 'a) Mennyi a $d(01011,\\ 10110)$ Hamming-távolság?',
        hints: ['Bitenként XOR: $01011\\oplus10110$.', 'Az eredmény $11101$; számold meg az egyeseit.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Az egyező helyeket számoltad (csak a 4. bit egyezik). A távolság a **különböző** helyek száma.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Számold újra: $01011\\oplus10110=11101$, ebben négy egyes van.' },
        ],
        explain: `**Képlet:** $d(\\mathbf a,\\mathbf b)=w(\\mathbf a\\oplus\\mathbf b)$

**Behelyettesítés:** $01011\\oplus10110=11101$

**Számolva:** $w(11101)=4$

Az XOR eredménye maga is kódszó (linearitás).`,
      },
      {
        id: 'dmin',
        prompt: 'a) Mennyi a kód $d_{\\min}$ kódtávolsága? (A hat távolság: 3, 3, 4, 4, 3, 3.)',
        hints: ['A kódtávolság a páronkénti távolságok **minimuma**.', 'Lineáris kódnál: a nem nulla kódszavak legkisebb súlya, $\\min(3,3,4)$.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a **legnagyobb** távolság. A hibák a legközelebbi két kódszó között okoznak bajt: a minimum kell.' },
        ],
        explain: `**Képlet:** $d_{\\min}=\\min_{\\mathbf c\\ne\\mathbf 0}w(\\mathbf c)$ (lineáris kód)

**Behelyettesítés:** $w(01011)=3$, $w(10110)=3$, $w(11101)=4$

**Számolva:** $d_{\\min}=3$`,
      },
      {
        id: 'jelez',
        prompt: 'b) Hány hibát jelez biztosan a kód?',
        hints: ['$d_{\\min}$ hiba egy kódszót egy másikba vihet. Ennél eggyel kevesebb biztosan feltűnik.', '$d_{\\min}-1$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: '3 hiba a 00000-t éppen a 01011 kódszóba viheti, ezt a vevő nem veszi észre. Legfeljebb $d_{\\min}-1$ hiba jelezhető.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a **javítható** hibák száma. Jelezni többet lehet: $d_{\\min}-1$.' },
        ],
        explain: `**Képlet:** $t_\\mathrm{jelz}=d_{\\min}-1$

**Behelyettesítés:** $d_{\\min}\\mapsto3$

**Számolva:** 2 hiba jelezhető: ennyitől egy kódszó még nem ér el egy másikat.`,
      },
      {
        id: 'javit',
        prompt: 'b) Hány hibát javít biztosan a kód?',
        hints: ['A dekóder a legközelebbi kódszót választja. Ez akkor biztos jó, ha a hibás szó a távolság felénél kevesebbet tért el.', '$\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'A hibák száma csak egész lehet: a képlet $\\lfloor(d_{\\min}-1)/2\\rfloor=\\lfloor 2/2\\rfloor$, lefelé kerekítve.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a **jelezhető** hibák száma. Két hibánál a vett szó közelebb kerülhet egy másik kódszóhoz, a javítás rossz lenne.' },
        ],
        explain: `**Képlet:** $t_\\mathrm{jav}=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}\\mapsto3$

**Számolva:** $\\lfloor 2/2\\rfloor=1$ hiba javítható.

Ellenőrzés: $\\mathbf H^{\\mathsf T}$ öt sora (110, 011, 100, 010, 001) különböző és nem nulla, így minden egybites hiba más szindrómát ad.`,
      },
      {
        id: 'paros',
        prompt: 'Ha egy kód $d_{\\min}=4$ lenne, hány hibát javítana biztosan?',
        hints: ['Koma E2 $\\lfloor d_{\\min}/2\\rfloor$-t ír. Mi a helyes képlet?', 'Gondold el a 0000/1111 ismétlő kódot két hibával: 1100.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a $\\lfloor d_{\\min}/2\\rfloor$ (koma E2) eredménye, páros $d_{\\min}$-nél eggyel több a helyesnél. Két hibánál (0000 → 1100) a vett szó mindkét kódszótól 2-re van, nem dönthető el.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a **jelezhető** hibák száma ($d_{\\min}-1$). Javítani ennek a felét (lefelé kerekítve) lehet.' },
        ],
        explain: '$\\lfloor(4-1)/2\\rfloor=1$. Páros $d_{\\min}$-nél a félúton lévő szó egyforma messze van két kódszótól, ezért a $\\lfloor d_{\\min}/2\\rfloor$ képlet téves.',
      },
      {
        id: 'egyszerre',
        prompt: 'Tud-e ez a kód **egyszerre** 2 hibát jelezni és 1 hibát javítani?',
        hints: ['Mit tesz a javító dekóder, ha 2 hiba van? Melyik kódszóhoz kerül közelebb a vett szó?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: 2 hibánál a javító dekóder rossz kódszóra javít', correct: true },
            { text: 'Igen: a 2 hibát jelzi, az 1 hibát javítja', why: 'A dekóder nem tudja, 1 vagy 2 hiba történt. 2 hibánál a vett szó egy **másik** kódszótól lehet 1-re, és arra javít, hibajelzés nélkül.' },
            { text: 'Igen, mert $d_{\\min}=3>2+1$', why: 'Egyidejű $t$ javításhoz és $s$ jelzéshez $d_{\\min}\\ge t+s+1$ kell ($s>t$). 1 javítás + 2 jelzés: $d_{\\min}\\ge4$ kellene.' },
            { text: 'Nem, mert a kód egyáltalán nem javít', why: 'Javít: $d_{\\min}=3$ mellett 1 hibát. Csak a két üzemmód nem fér meg egyszerre.' },
          ],
        },
        explain: 'Ugyanaz a kód vagy 2 hibát jelez (javítás nélkül), vagy 1 hibát javít. Ha javítunk és 2 hiba történt, a vett szó egy másik kódszóhoz kerülhet közelebb, és a dekóder csendben rosszra javít.',
      },
    ],
    summary: `- Páronkénti távolságok: 3, 3, 4, 4, 3, 3 → $d_{\\min}=3$ (= legkisebb nem nulla súly).
- Jelez: $d_{\\min}-1=2$; javít: $\\lfloor(d_{\\min}-1)/2\\rfloor=1$.

**Csapda:** a $\\lfloor d_{\\min}/2\\rfloor$ képlet (koma E2) páros $d_{\\min}$-nél eggyel többet ad; és a 2 hiba jelzése, 1 hiba javítása nem megy egyszerre.`,
  },
  // ------------------------------------------------------------------ 8.
  {
    id: 'tk03_08',
    exam: 'TK 3.8',
    topic: 'tk03',
    title: 'Szindróma dekódolás: C(5,2), v = 11001',
    statement: `Egy szisztematikus lineáris blokk-kód generátormátrixa
$$\\mathbf G=\\begin{bmatrix}1&0&1&1&0\\\\0&1&0&1&1\\end{bmatrix}$$

- a) Sorold fel a kódszavakat!
- b) Írd fel a $\\mathbf H^{\\mathsf T}$ mátrixot!
- c) A vett szó $\\mathbf v=11001$. Dekódold!`,
    source: 'Tankönyv 3. fejezet, 8. feladat · Kódolás előadás, tábla 10–12; koma E2 (p6_08)',
    start: `A $\\mathbf G$ első két oszlopa egységmátrix: $\\mathbf G=[\\mathbf I_2\\mid\\mathbf B]$, a kódszó első 2 bitje maga az üzenet.

- a) $\\mathbf c=\\mathbf u\\mathbf G$: azoknak a soroknak a mod 2 összege, ahol $\\mathbf u$ egyes.
- b) $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$, alatta $\\mathbf I_3$.
- c) A dekódolás 4 lépése: szindróma ($\\mathbf v$ egyeseinek megfelelő $\\mathbf H^{\\mathsf T}$-sorok összege) → hibavektor a szindrómatáblából → $\\hat{\\mathbf c}=\\mathbf v+\\hat{\\mathbf e}$ → üzenet = az első 2 bit.

Mátrixot, bitsorozatot számjegyenként írj be (szóköz, pontosvessző megengedett).`,
    steps: [
      {
        id: 'c11',
        prompt: 'a) Mi a kódszava a $\\mathbf u=11$ üzenetnek? (A 00, 01, 10 üzeneté: 00000, 01011, 10110.)',
        hints: ['$\\mathbf c=u_1\\mathbf g_1+u_2\\mathbf g_2$, mod 2.', '$10110\\oplus01011$'],
        expected: { kind: 'term', accept: ['11101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11121'] }, msg: 'Mod 2 kell összeadni: $1+1=0$, nem 2.' },
          { when: { kind: 'term', accept: ['11111'] }, msg: 'Bitenkénti VAGY-ot számoltál. Mod 2 összeadás (XOR) kell: a 4. helyen $1\\oplus1=0$.' },
        ],
        explain: '$\\mathbf c=10110\\oplus01011=11101$. A négy kódszó: $00\\to00000$, $01\\to01011$, $10\\to10110$, $11\\to11101$.',
      },
      {
        id: 'HT',
        prompt: 'b) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (5 sor, 3 oszlop, pl. `abc def …`)',
        hints: ['$\\mathbf G=[\\mathbf I_2\\mid\\mathbf B]$, ahol $\\mathbf B$ a $\\mathbf G$ utolsó 3 oszlopa: sorai 110 és 011.', '$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}\\mathbf B\\\\\\mathbf I_3\\end{bmatrix}$'],
        expected: { kind: 'term', accept: ['110011100010001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['101001101001001'] }, msg: 'Ez $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_3]$ (3 sor, 5 oszlop). A kérdés a transzponált: 5 sor, felül $\\mathbf B$, alul $\\mathbf I_3$.' },
          { when: { kind: 'term', accept: ['100010001110011'] }, msg: 'Fordított sorrend: szisztematikus $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$ esetén $\\mathbf B$ kerül **felülre**, az egységmátrix alulra.' },
        ],
        explain: `$$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&1&0\\\\0&1&1\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}$$
Ellenőrzés: $\\mathbf G\\mathbf H^{\\mathsf T}=\\mathbf B+\\mathbf B=\\mathbf 0$ mod 2, így minden kódszó szindrómája nulla. Az öt sor egyben az egybites hibák szindrómatáblája.`,
      },
      {
        id: 's',
        prompt: 'c) Mennyi a $\\mathbf v=11001$ szindrómája, $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$?',
        hints: ['$\\mathbf v$ egyesei az 1., 2. és 5. helyen vannak: ezeket a $\\mathbf H^{\\mathsf T}$-sorokat add össze.', '$110\\oplus011\\oplus001$'],
        expected: { kind: 'term', accept: ['100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['121'] }, msg: 'Mod 2 összeadás: $1+1=0$. $110\\oplus011=101$, majd $\\oplus001$.' },
          { when: { kind: 'term', accept: ['101'] }, msg: 'Kimaradt az 5. bit sora (001). $\\mathbf v$ ötödik bitje is 1-es.' },
          { when: { kind: 'term', accept: ['000'] }, msg: 'A nulla szindróma azt jelentené, hogy $\\mathbf v$ kódszó, de 11001 nincs a négy kódszó között. Számold újra: $110\\oplus011\\oplus001$.' },
        ],
        explain: `**Képlet:** $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$ (az 1-es bitek sorainak összege)

**Behelyettesítés:** $110\\oplus011\\oplus001$

**Számolva:** $\\mathbf s=100\\ne\\mathbf 0$: hiba van.`,
      },
      {
        id: 'hely',
        prompt: 'c) Hányadik bit hibás (egy hibát feltételezve)?',
        hints: ['Egy hibánál a szindróma éppen $\\mathbf H^{\\mathsf T}$ annak a sora, ahol a hiba van.', 'Melyik sor a 100?'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A szindrómát nem bináris számként kell olvasni (100 ≠ „1. hely”). Keresd meg $\\mathbf H^{\\mathsf T}$-ben a 100 sort.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a „100 = 4” bináris olvasat. A hiba helyét $\\mathbf H^{\\mathsf T}$ sorai adják: a 100 a **3.** sor.' },
        ],
        explain: '$\\mathbf s=100$ a $\\mathbf H^{\\mathsf T}$ 3. sora, tehát $\\hat{\\mathbf e}=00100$: a 3. bit hibás.',
      },
      {
        id: 'c_hat',
        prompt: 'c) Mi a javított kódszó, $\\hat{\\mathbf c}$?',
        hints: ['Mod 2 a kivonás ugyanaz, mint az összeadás: $\\hat{\\mathbf c}=\\mathbf v\\oplus\\hat{\\mathbf e}$.', '$11001\\oplus00100$'],
        expected: { kind: 'term', accept: ['11101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11001'] }, msg: 'Ez a vett szó, javítás nélkül. Fordítsd meg a 3. bitet.' },
          { when: { kind: 'term', accept: ['11011'] }, msg: 'Nem a 3. bitet fordítottad meg. $\\hat{\\mathbf e}=00100$.' },
        ],
        explain: `**Képlet:** $\\hat{\\mathbf c}=\\mathbf v\\oplus\\hat{\\mathbf e}$

**Behelyettesítés:** $11001\\oplus00100$

**Számolva:** $\\hat{\\mathbf c}=11101$. Ellenőrzés: $110\\oplus011\\oplus100\\oplus001=000$, valóban kódszó.`,
      },
      {
        id: 'u_hat',
        prompt: 'c) Mi a dekódolt üzenet, $\\hat{\\mathbf u}$?',
        hints: ['Szisztematikus kód: az üzenet a kódszó első $k$ bitje. Mennyi itt $k$?'],
        expected: { kind: 'term', accept: ['11'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11101'] }, msg: 'Ez a javított **kódszó**. A kérdés az üzenet: szisztematikus kódnál az első $k=2$ bit.' },
          { when: { kind: 'term', accept: ['101'] }, msg: 'Ez a paritásrész (utolsó 3 bit). Az üzenet az **első** 2 bit.' },
        ],
        explain: '$\\hat{\\mathbf u}=11$ (az első $k=2$ bit). Visszafelé: $11\\cdot\\mathbf G=11101=\\hat{\\mathbf c}$ ✓. (A táblán a 4. lépés „$\\hat{\\mathbf u}\\to\\hat{\\mathbf c}$” elírás, helyesen $\\hat{\\mathbf c}\\to\\hat{\\mathbf u}$.)',
      },
    ],
    summary: `| lépés | eredmény |
|---|---|
| kódszavak | 00000, 01011, 10110, 11101 |
| $\\mathbf H^{\\mathsf T}$ | 110 / 011 / 100 / 010 / 001 |
| $\\mathbf s$ | 100 |
| $\\hat{\\mathbf e}$ | 00100 (3. bit) |
| $\\hat{\\mathbf c}$ | 11101 |
| $\\hat{\\mathbf u}$ | 11 |

**Csapda:** a szindróma $\\mathbf H^{\\mathsf T}$ **sorainak** mod 2 összege; és a végeredmény az üzenet, nem a kódszó.`,
  },
  // ------------------------------------------------------------------ 9.
  {
    id: 'tk03_09',
    exam: 'TK 3.9',
    topic: 'tk03',
    title: '2 bites üzenetek, 5 bites kódszavak: G, H, szindróma',
    statement: `Egy bináris, lineáris blokk-kód a következő üzenet → kódszó hozzárendeléssel adott:

00 → 00000, 01 → 01110, 10 → 10101, 11 → 11011.

- a) Adja meg a kód generátormátrixát! Mi lehetett a legvalószínűbb küldött üzenet, amikor a vett blokk $\\underline v=(01010)$?
- b) Adja meg a kód paritásellenőrző-mátrixát! Számítsa ki, milyen szindrómát kapunk a fenti $\\underline v$ esetén!
- c) Hány bithiba detektálható ezzel a kóddal biztosan? Hány bithiba javítható ezzel a kóddal biztosan? (Válaszát egyik kérdésnél se feledje indokolni!)`,
    source: 'Tankönyv 3. fejezet, 9. feladat · 2020.05.26. elővizsga Q3 (szó szerint), 2014.01.07.; ALL-IN 3. (ai4_01)',
    start: `A kód szisztematikus: a kódszavak eleje maga az üzenet.

- a) $\\mathbf G$ sorai a **10** és a **01** üzenet kódszavai (így az eleje egységmátrix). A legvalószínűbb üzenet a $\\underline v$-hez **legközelebbi** kódszóé: számold ki a négy Hamming-távolságot.
- b) $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$-ből $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$, alul $\\mathbf I_3$. A szindróma $\\underline v$ egyeseinek megfelelő sorok mod 2 összege.
- c) $d_{\\min}$ = a nem nulla kódszavak legkisebb súlya.`,
    steps: [
      {
        id: 'G',
        prompt: 'a) Add meg a generátormátrixot szisztematikus alakban, soronként! (2 sor, 5 oszlop)',
        hints: ['$\\mathbf G$ első sora a 10, második a 01 üzenet kódszava.', '10 → 10101, 01 → 01110'],
        expected: { kind: 'term', accept: ['1010101110'] },
        mistakes: [
          { when: { kind: 'term', accept: ['0111010101'] }, msg: 'Ugyanaz a két sor, de fordított sorrendben: így $\\mathbf G$ eleje nem egységmátrix. Első sor a 10 üzenet kódszava (10101).' },
          { when: { kind: 'term', accept: ['1101101110'] }, msg: 'A 11011 a 11 üzenet kódszava, nem egy bázissor. A szisztematikus $\\mathbf G$ sorai a 10 és a 01 üzenethez tartoznak.' },
        ],
        explain: `$$\\mathbf G=\\begin{bmatrix}1&0&1&0&1\\\\0&1&1&1&0\\end{bmatrix},\\qquad \\mathbf B=\\begin{bmatrix}1&0&1\\\\1&1&0\\end{bmatrix}$$
Ellenőrzés: $11\\cdot\\mathbf G=10101\\oplus01110=11011$ ✓.`,
      },
      {
        id: 'd_01',
        prompt: 'a) Mennyi a $\\underline v=01010$ távolsága a 01110 kódszótól?',
        hints: ['$01010\\oplus01110$, majd számold az egyeseket.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Az egyező helyeket számoltad. A távolság az eltérő helyek száma: $01010\\oplus01110=00100$.' },
        ],
        explain: '$01010\\oplus01110=00100$, súlya **1**: csak a 3. bitben térnek el.',
      },
      {
        id: 'd_11',
        prompt: 'a) Mennyi a $\\underline v=01010$ távolsága a 11011 kódszótól?',
        hints: ['$01010\\oplus11011$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ezt a hibát a példatár korábbi változata is elkövette (hibajegyzék H28). $01010\\oplus11011=10001$, súlya 2.' },
        ],
        explain: `$01010\\oplus11011=10001$, súlya **2**. A négy távolság:

| kódszó | 00000 | 01110 | 10101 | 11011 |
|---|---|---|---|---|
| $d(\\underline v,\\cdot)$ | 2 | **1** | 5 | 2 |`,
      },
      {
        id: 'u',
        prompt: 'a) Mi lehetett a legvalószínűbb küldött **üzenet**?',
        hints: ['Kis bithiba-valószínűségnél az egy hiba sokkal valószínűbb, mint a kettő: a legközelebbi kódszót válaszd.', 'Az 1 távolságú kódszó a 01110.'],
        expected: { kind: 'term', accept: ['01'] },
        mistakes: [
          { when: { kind: 'term', accept: ['01110'] }, msg: 'Ez a legvalószínűbb **kódszó**. A kérdés az üzenet: az első 2 bit.' },
          { when: { kind: 'term', accept: ['00'] }, msg: 'A 00000 kódszó 2 távolságra van, a 01110 csak 1-re. A legközelebbi kódszó a legvalószínűbb.' },
        ],
        explain: '$\\hat{\\mathbf c}=01110$ (1 bitnyi eltérés, a 3. bit), így $\\hat{\\mathbf u}=01$.',
      },
      {
        id: 'HT',
        prompt: 'b) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (5 sor, 3 oszlop)',
        hints: ['$\\mathbf B$ sorai: 101 és 110.', 'Felül $\\mathbf B$, alatta $\\mathbf I_3$ (100, 010, 001).'],
        expected: { kind: 'term', accept: ['101110100010001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['111000101010001'] }, msg: 'Ez maga $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I]$ (3×5). Helyes válasz arra, hogy „paritásellenőrző mátrix”, de itt a transzponáltat kérem, mert a szindrómához azt használjuk.' },
          { when: { kind: 'term', accept: ['100010001101110'] }, msg: 'Fordított sorrend: $\\mathbf B$ kerül felülre, az egységmátrix alulra.' },
        ],
        explain: `$$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&0&1\\\\1&1&0\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix},\\qquad \\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I]=\\begin{bmatrix}1&1&1&0&0\\\\0&1&0&1&0\\\\1&0&0&0&1\\end{bmatrix}$$`,
      },
      {
        id: 's',
        prompt: 'b) Mennyi a $\\underline v=01010$ szindrómája?',
        hints: ['$\\underline v$-ben a 2. és a 4. bit 1-es.', '$110\\oplus010$'],
        expected: { kind: 'term', accept: ['100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['110'] }, msg: 'Csak a 2. bit sorát vetted. A 4. bit is 1-es, annak sora (010) is hozzáadandó.' },
          { when: { kind: 'term', accept: ['120'] }, msg: 'Mod 2 összeadás: $1+1=0$.' },
        ],
        explain: `**Képlet:** $\\mathbf s=\\underline v\\,\\mathbf H^{\\mathsf T}$

**Behelyettesítés:** 2. sor $110$, 4. sor $010$

**Számolva:** $\\mathbf s=110\\oplus010=100$. Ez $\\mathbf H^{\\mathsf T}$ 3. sora: a 3. bit hibás, $01010\\oplus00100=01110$, egyezik az a) résszel.`,
      },
      {
        id: 'dmin',
        prompt: 'c) Mennyi a kód $d_{\\min}$ kódtávolsága?',
        hints: ['Lineáris kód: a nem nulla kódszavak legkisebb súlya.', '$w(01110)$, $w(10101)$, $w(11011)$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a legnagyobb súly (11011). A kódtávolság a **legkisebb** nem nulla súly.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a $\\underline v$ távolsága a legközelebbi kódszótól. A kódtávolság **kódszavak** közötti minimum.' },
        ],
        explain: '$w(01110)=3$, $w(10101)=3$, $w(11011)=4$ → $d_{\\min}=3$.',
      },
      {
        id: 'jelez_javit',
        prompt: 'c) Hány bithibát detektál és hányat javít biztosan a kód?',
        hints: ['Jelzés: $d_{\\min}-1$; javítás: $\\lfloor(d_{\\min}-1)/2\\rfloor$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '2 hibát detektál, 1 hibát javít', correct: true },
            { text: '3 hibát detektál, 1 hibát javít', why: '3 hiba egy kódszót egy másik kódszóba vihet (pl. 00000 → 01110), ez nem tűnik fel. Jelzés: $d_{\\min}-1=2$.' },
            { text: '2 hibát detektál, 2 hibát javít', why: 'Javítani a távolság felénél kevesebbet lehet: $\\lfloor(3-1)/2\\rfloor=1$.' },
            { text: '1 hibát detektál, 0 hibát javít', why: 'Ez $d_{\\min}=2$ esetén lenne. Itt a legkisebb nem nulla súly 3.' },
          ],
        },
        explain: '$d_{\\min}=3$: legfeljebb 2 hibától egy kódszó nem ér el egy másikat (jelzés), és 1 hiba után a vett szó még az eredetihez van a legközelebb (javítás). Indoklásként a $\\mathbf H^{\\mathsf T}$ öt sora is különböző és nem nulla.',
      },
    ],
    summary: `- a) $\\mathbf G=[10101;\\ 01110]$; legközelebbi kódszó 01110 (távolság 1) → $\\hat{\\mathbf u}=01$.
- b) $\\mathbf H^{\\mathsf T}$: 101 / 110 / 100 / 010 / 001; $\\mathbf s=100$ (3. bit).
- c) $d_{\\min}=3$: 2 hibát jelez, 1-et javít.

**Csapda:** $d(01010,11011)=2$, nem 3; és az üzenet 01, nem a 01110 kódszó.`,
  },
  // ------------------------------------------------------------------ 10.
  {
    id: 'tk03_10',
    exam: 'TK 3.10',
    topic: 'tk03',
    title: 'C(5,2) kód, amely csak jelezni tud',
    statement: `A C(5,2) szisztematikus lineáris blokk-kód kódszavai között szerepel az 10101 és a 01101.

- a) Adja meg a generátor- és a paritásellenőrző mátrixot!
- b) Mekkora a minimális kódtávolság, hány hiba észlelhető és hány javítható?
- c) A vett szó $v=11001$. Mi a szindróma, javítható-e a hiba, és mi lehetett az üzenet?`,
    source: 'Tankönyv 3. fejezet, 10. feladat · 2015.12.16., 2014.01.14. vizsga; ALL-IN 34–36., 78–79. o. (ai4_02)',
    start: `A két megadott kódszó eleje 10 és 01: szisztematikus kódnál éppen ezek a $\\mathbf G$ sorai.

- a) $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$, $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$, alul $\\mathbf I_3$.
- b) A negyedik kódszó a két sor XOR-ja; utána a legkisebb nem nulla súly. **Figyelj:** ez a kód gyengébb, mint az előzők.
- c) Szindróma a szokásos módon. Gondold végig, mennyire biztos a javítás, ha a kód nem garantál javítást.`,
    steps: [
      {
        id: 'G',
        prompt: 'a) Add meg a generátormátrixot soronként! (2 sor, 5 oszlop)',
        hints: ['Szisztematikus kód: a 10 üzenet kódszava az első sor, a 01-é a második.'],
        expected: { kind: 'term', accept: ['1010101101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['0110110101'] }, msg: 'Fordított sorrend: így $\\mathbf G$ eleje nem egységmátrix. Első sor a 10101.' },
        ],
        explain: `$$\\mathbf G=\\begin{bmatrix}1&0&1&0&1\\\\0&1&1&0&1\\end{bmatrix},\\qquad\\mathbf B=\\begin{bmatrix}1&0&1\\\\1&0&1\\end{bmatrix}$$
Feltűnő: $\\mathbf B$ két sora egyforma.`,
      },
      {
        id: 'HT',
        prompt: 'a) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (5 sor, 3 oszlop)',
        hints: ['Felül $\\mathbf B$ (101, 101), alul $\\mathbf I_3$.'],
        expected: { kind: 'term', accept: ['101101100010001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['111000001011001'] }, msg: 'Ez $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I]$ (3×5). A transzponált kell: 5 sor, felül $\\mathbf B$.' },
        ],
        explain: `$$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&0&1\\\\1&0&1\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix},\\qquad\\mathbf H=\\begin{bmatrix}1&1&1&0&0\\\\0&0&0&1&0\\\\1&1&0&0&1\\end{bmatrix}$$
Az első két sor azonos: az 1. és a 2. bit hibája ugyanazt a szindrómát adja.`,
      },
      {
        id: 'c4',
        prompt: 'b) Mi a 11 üzenet kódszava (a negyedik kódszó)?',
        hints: ['$10101\\oplus01101$'],
        expected: { kind: 'term', accept: ['11000'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11101'] }, msg: 'Bitenkénti VAGY-ot számoltál. Mod 2 összeg kell: a 3. és 5. helyen $1\\oplus1=0$.' },
        ],
        explain: '$10101\\oplus01101=11000$. A kód: $\\{00000,\\ 10101,\\ 01101,\\ 11000\\}$.',
      },
      {
        id: 'dmin',
        prompt: 'b) Mekkora a minimális kódtávolság?',
        hints: ['A nem nulla kódszavak súlya: $w(10101)$, $w(01101)$, $w(11000)$.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Csak a két megadott kódszó súlyát nézted. A negyedik, 11000 súlya csak 2.' },
        ],
        explain: '$w$: 3, 3, **2** → $d_{\\min}=2$.',
      },
      {
        id: 'javit',
        prompt: 'b) Hány hibát javít biztosan a kód?',
        hints: ['$\\lfloor(d_{\\min}-1)/2\\rfloor$, $d_{\\min}=2$.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a $\\lfloor d_{\\min}/2\\rfloor$ (hibás) képlet vagy a jelezhető hibák száma. Javítás: $\\lfloor(2-1)/2\\rfloor=0$. A kód 1 hibát csak **jelezni** tud.' },
        ],
        explain: '$\\lfloor(2-1)/2\\rfloor=0$: biztosan egy hibát sem javít, $d_{\\min}-1=1$ hibát jelez.',
      },
      {
        id: 's',
        prompt: 'c) Mennyi a $v=11001$ szindrómája?',
        hints: ['$v$-ben az 1., 2. és 5. bit 1-es.', '$101\\oplus101\\oplus001$'],
        expected: { kind: 'term', accept: ['001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['101'] }, msg: 'Az 1. és 2. sor (101, 101) mod 2 kioltja egymást: $101\\oplus101=000$. Marad az 5. sor.' },
          { when: { kind: 'term', accept: ['000'] }, msg: 'Kimaradt az 5. bit sora (001). $v$ ötödik bitje is 1-es.' },
        ],
        explain: `**Behelyettesítés:** $101\\oplus101\\oplus001$

**Számolva:** $\\mathbf s=001\\ne\\mathbf 0$, hiba van. A 001 a $\\mathbf H^{\\mathsf T}$ 5. sora.`,
      },
      {
        id: 'u',
        prompt: 'c) Mi lehetett az üzenet (az 5. bit hibáját feltételezve)?',
        hints: ['$\\hat{\\mathbf c}=v\\oplus00001$', 'Szisztematikus: az első 2 bit.'],
        expected: { kind: 'term', accept: ['11'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11000'] }, msg: 'Ez a valószínű kódszó. Az üzenet az első 2 bitje.' },
        ],
        explain: '$\\hat{\\mathbf c}=11001\\oplus00001=11000$ → $\\hat{\\mathbf u}=11$.',
      },
      {
        id: 'biztos',
        prompt: 'c) Javítható-e biztosan a hiba?',
        hints: ['$d_{\\min}=2$. Melyik hibák adnának azonos szindrómát?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem garantált: $d_{\\min}=2$, a 11 csak valószínű', correct: true },
            { text: 'Igen: a 001 szindróma egyértelműen az 5. bitet jelöli', why: 'Egybites hibák közül valóban csak az 5. bit ad 001-et, de két hiba is adhatja ugyanezt. $d_{\\min}=2$ mellett a kód semmit nem javít biztosan.' },
            { text: 'Nem, mert a szindróma nem nulla', why: 'A nem nulla szindróma azt jelzi, hogy hiba van, ezt a kód észleli. A kérdés, hogy a **helyét** biztosan meg lehet-e mondani.' },
            { text: 'Igen, mert a $v$ csak 1 távolságra van a 11000-tól', why: 'De a kód $d_{\\min}=2$: a 00000-tól 3-ra, a többitől 2-re van; két hiba is ide vihetett. Ezért csak „valószínűleg 11”.' },
          ],
        },
        explain: 'A kód 1 hibát csak jelezni tud. Itt a 001 szindróma egyetlen egybites hibához (5. bit) tartozik, ezért az „üzenet valószínűleg 11” válasz indokolt, de nem garantált. Az 1. és 2. bit hibáját (mindkettő 101) már meg sem lehetne különböztetni.',
      },
    ],
    summary: `- $\\mathbf G=[10101;\\ 01101]$; $\\mathbf H^{\\mathsf T}$: 101 / 101 / 100 / 010 / 001.
- Kódszavak: 00000, 10101, 01101, **11000** → $d_{\\min}=2$: 1 hibát jelez, 0-t javít.
- $v=11001$: $\\mathbf s=001$, $\\hat{\\mathbf u}=11$ (nem garantált).

**Csapda:** ne felejtsd ki a negyedik kódszót (súlya 2!), és ne alkalmazd a $\\lfloor d_{\\min}/2\\rfloor$ képletet.`,
  },
  // ------------------------------------------------------------------ 11.
  {
    id: 'tk03_11',
    exam: 'TK 3.11',
    topic: 'tk03',
    title: 'Hamming(7,4) kód (2016.01.12.)',
    statement: `Egy lineáris, szisztematikus kód generátormátrixa: $\\mathbf G=[1000110;\\ 0100101;\\ 0010011;\\ 0001111]$.

- a) $\\mathbf H^{\\mathsf T}=?$
- b) Adja meg a szindrómát a $v=0000111$ vett szóhoz!
- c) Hány hibát jelez és hányat javít a kód, és miért?
- d) Hány bites üzenetek tartoznak a kódhoz?`,
    source: 'Tankönyv 3. fejezet, 11. feladat · 2016.01.12. vizsga; ALL-IN 42–44., 84–85. o. (ai4_03)',
    start: `$\\mathbf G=[\\mathbf I_4\\mid\\mathbf B]$: a $\\mathbf B$ a $\\mathbf G$ utolsó 3 oszlopa.

- a) $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$ (4 sor), alul $\\mathbf I_3$.
- b) A szindróma $v$ egyeseinek megfelelő $\\mathbf H^{\\mathsf T}$-sorok XOR-ja; ha egy hibát feltételezel, a szindróma megmutatja a hiba helyét.
- c) Nézd meg a $\\mathbf H^{\\mathsf T}$ sorait: különbözők és nem nullák? Hány sor összege lehet 0?
- d) Az üzenethossz $\\mathbf G$ sorainak száma.`,
    steps: [
      {
        id: 'HT',
        prompt: 'a) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (7 sor, 3 oszlop)',
        hints: ['$\\mathbf B$ sorai a $\\mathbf G$-sorok utolsó 3 bitje: 110, 101, 011, 111.', 'Alá: 100, 010, 001.'],
        expected: { kind: 'term', accept: ['110101011111100010001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['110110010110100111001'] }, msg: 'Ez $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_3]$ (3×7). A transzponált kell: 7 sor, 3 oszlop, felül $\\mathbf B$.' },
        ],
        explain: `$$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&1&0\\\\1&0&1\\\\0&1&1\\\\1&1&1\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}$$
A hét sor éppen a 7 különböző nem nulla 3 bites szó: ez Hamming-kód.`,
      },
      {
        id: 's',
        prompt: 'b) Mennyi a $v=0000111$ szindrómája?',
        hints: ['$v$-ben az 5., 6., 7. bit 1-es.', '$100\\oplus010\\oplus001$'],
        expected: { kind: 'term', accept: ['111'] },
        mistakes: [
          { when: { kind: 'term', accept: ['000'] }, msg: 'Nem nulla: $100\\oplus010\\oplus001=111$. A 0000111 nem kódszó.' },
          { when: { kind: 'term', accept: ['001'] }, msg: 'Csak az utolsó bit sorát vetted. Az 5. és 6. bit is 1-es.' },
        ],
        explain: `**Behelyettesítés:** 5., 6., 7. sor: $100\\oplus010\\oplus001$

**Számolva:** $\\mathbf s=111$`,
      },
      {
        id: 'hely',
        prompt: 'b) Egy hibát feltételezve hányadik bit hibás?',
        hints: ['Keresd meg a 111-et a $\\mathbf H^{\\mathsf T}$ sorai között.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'A 111 binárisan 7, de itt a sorok nem bináris sorrendben vannak. A 111 a $\\mathbf H^{\\mathsf T}$ **4.** sora.' },
        ],
        explain: 'A 111 a $\\mathbf H^{\\mathsf T}$ 4. sora → $\\hat{\\mathbf e}=0001000$, $\\hat{\\mathbf c}=0000111\\oplus0001000=0001111$, $\\hat{\\mathbf u}=0001$ (ez éppen $\\mathbf G$ 4. sora).',
      },
      {
        id: 'c_hat',
        prompt: 'b) Mi a javított kódszó?',
        hints: ['A 4. bitet fordítsd meg.'],
        expected: { kind: 'term', accept: ['0001111'] },
        mistakes: [
          { when: { kind: 'term', accept: ['0000110'] }, msg: 'Nem a 7. bitet kell fordítani: a 111 szindróma a $\\mathbf H^{\\mathsf T}$ 4. sora.' },
          { when: { kind: 'term', accept: ['0001'] }, msg: 'Ez az üzenet. A kérdés most a teljes, 7 bites javított kódszó.' },
        ],
        explain: '$\\hat{\\mathbf c}=0001111$, a $\\mathbf G$ 4. sora, tehát érvényes kódszó; $\\hat{\\mathbf u}=0001$.',
      },
      {
        id: 'dmin',
        prompt: 'c) Miért $d_{\\min}=3$ ennél a kódnál?',
        hints: ['Egy $w$ súlyú kódszó szindrómája nulla: $w$ darab $\\mathbf H^{\\mathsf T}$-sor összege 0. Hány sor összege lehet először 0?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A sorok különbözők és nem nullák, de 3 sor XOR-ja lehet 0', correct: true },
            { text: 'Mert $\\mathbf G$-nek 3 paritásoszlopa van', why: 'A paritásbitek száma nem azonos a kódtávolsággal. A $d_{\\min}$ azt mondja meg, hány $\\mathbf H^{\\mathsf T}$-sor összege lehet először nulla.' },
            { text: 'Mert $\\mathbf G$ legkisebb súlyú sora 3 súlyú', why: 'A $\\mathbf G$ sorainak súlya (3, 3, 3, 4) csak felső becslés: más kódszavak (sorok összegei) lehetnének kisebb súlyúak. A $\\mathbf H^{\\mathsf T}$-érv biztos.' },
            { text: 'Mert $n-k=3$, és mindig $d_{\\min}=n-k$', why: 'Nem általános szabály (Singleton-korlát: $d_{\\min}\\le n-k+1$). A 10. feladat C(5,2) kódjánál pl. $n-k=3$, mégis $d_{\\min}=2$.' },
          ],
        },
        explain: 'Egy sor sem nulla és nincs két egyforma sor → egy- és kétbites hibaminta nem ad nulla szindrómát, azaz nincs 1 vagy 2 súlyú kódszó. Három sor összege viszont lehet 0 (pl. $110\\oplus101\\oplus011=000$) → van 3 súlyú kódszó. Tehát $d_{\\min}=3$.',
      },
      {
        id: 'jelez_javit',
        prompt: 'c) Hány hibát jelez és hányat javít a kód?',
        hints: ['$d_{\\min}=3$: jelzés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '2-t jelez, 1-et javít', correct: true },
            { text: '3-at jelez, 1-et javít', why: '3 hiba kódszót kódszóba vihet (van 3 súlyú kódszó). Jelzés: $d_{\\min}-1=2$.' },
            { text: '2-t jelez, 2-t javít', why: '$\\lfloor(3-1)/2\\rfloor=1$. Két hiba után a vett szó egy másik kódszóhoz kerülhet közelebb.' },
            { text: '1-et jelez, 1-et javít', why: 'Kétbites hiba sem ad nulla szindrómát (nincs két egyforma sor), tehát 2 hibát is jelez.' },
          ],
        },
        explain: '$d_{\\min}=3$: **2 hibát jelez, 1-et javít**. Ráadásul $1+n=1+7=8=2^{n-k}=2^3$: a Hamming-korlát egyenlőséggel teljesül, a kód **perfekt**, minden nem nulla szindróma pontosan egy egybites hibához tartozik.',
      },
      {
        id: 'k',
        prompt: 'd) Hány bites üzenetek tartoznak a kódhoz?',
        hints: ['$\\mathbf G$ sorainak száma = $k$.'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'bit' }, msg: 'A 7 a kódszó hossza ($n$, $\\mathbf G$ oszlopainak száma). Az üzenet hossza a sorok száma.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'A 3 a paritásbitek száma ($n-k$). Az üzenet $\\mathbf G$ sorainak száma.' },
        ],
        explain: '$\\mathbf G$ 4×7-es: $k=4$ bites üzenet, $n=7$ bites kódszó, $n-k=3$ paritásbit. Ez a Hamming(7,4) kód.',
      },
    ],
    summary: `- a) $\\mathbf H^{\\mathsf T}$: 110 / 101 / 011 / 111 / 100 / 010 / 001.
- b) $\\mathbf s=111$ → 4. bit → $\\hat{\\mathbf c}=0001111$, $\\hat{\\mathbf u}=0001$.
- c) $d_{\\min}=3$: 2-t jelez, 1-et javít; perfekt kód ($1+7=2^3$).
- d) $k=4$ bit.

**Csapda:** a szindróma nem bináris sorszám; a hiba helyét a $\\mathbf H^{\\mathsf T}$ sorai között kell megkeresni.`,
  },
  // ------------------------------------------------------------------ 12.
  {
    id: 'tk03_12',
    exam: 'TK 3.12',
    topic: 'tk03',
    title: 'Másik (7,4) kód, v = 1100001',
    statement: `Egy lineáris, szisztematikus kód generátormátrixa: $\\mathbf G=[1000011;\\ 0100110;\\ 0010101;\\ 0001111]$.

- a) Adja meg a $\\mathbf H^{\\mathsf T}$ mátrixot!
- b) Adja meg a szindrómát a $v=[1100001]$ vett szóhoz!
- c) Hány hibát jelez és hányat javít a kód?`,
    source: 'Tankönyv 3. fejezet, 12. feladat · 2014.12.22. vizsga; ALL-IN 65–66. o. (ai4_04)',
    start: `Ugyanaz a recept, mint az előző feladatban, csak más $\\mathbf B$-vel.

- a) $\\mathbf B$ = a $\\mathbf G$ utolsó 3 oszlopa; $\\mathbf H^{\\mathsf T}$ felül $\\mathbf B$, alul $\\mathbf I_3$.
- b) $v$ egyeseinek helyén álló sorok XOR-ja; a szindrómát keresd meg a sorok között, és javíts.
- c) Ha a $\\mathbf H^{\\mathsf T}$ sorai a 7 különböző nem nulla 3 bites szó, ez is Hamming-kód.`,
    steps: [
      {
        id: 'HT',
        prompt: 'a) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (7 sor, 3 oszlop)',
        hints: ['$\\mathbf B$ sorai: 011, 110, 101, 111.', 'Alá: 100, 010, 001.'],
        expected: { kind: 'term', accept: ['011110101111100010001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['011110011011010111001'] }, msg: 'Ez $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_3]$ (3×7). A transzponált kell: 7 sor, felül $\\mathbf B$.' },
          { when: { kind: 'term', accept: ['110101011111100010001'] }, msg: 'Ez az előző (11.) feladat mátrixa. Itt $\\mathbf G$ sorainak vége: 011, 110, 101, 111.' },
        ],
        explain: `$$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}0&1&1\\\\1&1&0\\\\1&0&1\\\\1&1&1\\\\1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}$$`,
      },
      {
        id: 's',
        prompt: 'b) Mennyi a $v=1100001$ szindrómája?',
        hints: ['$v$-ben az 1., 2. és 7. bit 1-es.', '$011\\oplus110\\oplus001$'],
        expected: { kind: 'term', accept: ['100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['101'] }, msg: 'Kimaradt a 7. bit sora (001). $011\\oplus110=101$, még $\\oplus001$.' },
          { when: { kind: 'term', accept: ['121'] }, msg: 'Mod 2 összeadás: $1+1=0$.' },
        ],
        explain: `**Behelyettesítés:** $011\\oplus110\\oplus001$

**Számolva:** $\\mathbf s=100$, ez a $\\mathbf H^{\\mathsf T}$ 5. sora.`,
      },
      {
        id: 'hely',
        prompt: 'b) Egy hibát feltételezve hányadik bit hibás?',
        hints: ['Melyik sor a 100?'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A 100 binárisan 4, de a hiba helyét a $\\mathbf H^{\\mathsf T}$ sorai adják: a 100 az **5.** sor.' },
        ],
        explain: 'A 100 a $\\mathbf H^{\\mathsf T}$ 5. sora → $\\hat{\\mathbf e}=0000100$: az 5. bit (az első paritásbit) hibás.',
      },
      {
        id: 'u',
        prompt: 'b) Mi a dekódolt üzenet?',
        hints: ['$\\hat{\\mathbf c}=1100001\\oplus0000100$', 'Az üzenet az első 4 bit.'],
        expected: { kind: 'term', accept: ['1100'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1100101'] }, msg: 'Ez a javított kódszó. Az üzenet az első $k=4$ bit.' },
          { when: { kind: 'term', accept: ['1101'] }, msg: 'A hiba a paritásrészben (5. bit) volt, az üzenetbitek épek maradtak.' },
        ],
        explain: '$\\hat{\\mathbf c}=1100101$, $\\hat{\\mathbf u}=1100$. Ellenőrzés: $\\mathbf G$ 1. és 2. sorának XOR-ja $1000011\\oplus0100110=1100101$ ✓. A hiba a paritásrészt érte, az üzenet hibátlanul megérkezett.',
      },
      {
        id: 'dmin',
        prompt: 'c) Mennyi a kód $d_{\\min}$ kódtávolsága?',
        hints: ['Nézd meg $\\mathbf H^{\\mathsf T}$ sorait: mind a 7 nem nulla 3 bites szó szerepel?'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A $\\mathbf G$ 4. sora 4 súlyú, de vannak 3 súlyú kódszavak (pl. 1000011). Lineáris kódnál a legkisebb nem nulla súly számít.' },
        ],
        explain: 'A $\\mathbf H^{\\mathsf T}$ sorai a 7 különböző nem nulla 3 bites szó: ez is **Hamming(7,4)** kód, $d_{\\min}=3$ (pl. $w(1000011)=3$).',
      },
      {
        id: 'jelez_javit',
        prompt: 'c) Hány hibát jelez és hányat javít a kód?',
        hints: ['$d_{\\min}-1$ és $\\lfloor(d_{\\min}-1)/2\\rfloor$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '2-t jelez, 1-et javít', correct: true },
            { text: '3-at jelez, 1-et javít', why: 'Jelezni $d_{\\min}-1=2$ hibát lehet: 3 hiba kódszóba vihet.' },
            { text: '2-t jelez, 2-t javít', why: '$\\lfloor(3-1)/2\\rfloor=1$.' },
            { text: '3-at jelez, 2-t javít', why: 'Ez $d_{\\min}=4$ jelzése és a hibás $\\lfloor d/2\\rfloor$ képlet keveréke. $d_{\\min}=3$.' },
          ],
        },
        explain: '$d_{\\min}=3$: **2 hibát jelez, 1-et javít**. Perfekt kód: mind a 7 nem nulla szindróma egy-egy egybites hibához tartozik.',
      },
    ],
    summary: `- a) $\\mathbf H^{\\mathsf T}$: 011 / 110 / 101 / 111 / 100 / 010 / 001.
- b) $\\mathbf s=100$ → 5. bit → $\\hat{\\mathbf c}=1100101$, $\\hat{\\mathbf u}=1100$.
- c) Hamming(7,4): $d_{\\min}=3$, 2-t jelez, 1-et javít.

**Csapda:** a 100 szindróma nem a „4. bit”; és a paritásbit hibája nem érinti az üzenetet.`,
  },
]
