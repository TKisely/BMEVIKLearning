import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f02_hibavedo.tex (számok: Vizsgak_2021/szamitas/f02_hibavedo.py)
// Képek: Forrasok/Regi_vizsgak_kepek, K06, K17 (+K16 hallgatói c) rész), K22 (+K19 kézírásos változat)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K06
  {
    id: 'v21_K06',
    exam: '2021/K06',
    topic: 'v21_hibavedo',
    title: 'Szisztematikus (7,3) kód, szindróma-dekódolás',
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K06), pontosítva',
    statement: `Egy bináris, lineáris, szisztematikus $(7,3)$ blokk-kód generátormátrixa ($k=3$ bites üzenet, $n=7$ bites kódszó, $\\mathbf c=\\mathbf u\\mathbf G$ mod 2):

$$\\mathbf G=\\begin{bmatrix}1&0&0&1&0&1&0\\\\0&1&0&1&0&0&1\\\\0&0&1&0&1&1&0\\end{bmatrix}=[\\mathbf I_3\\mid\\mathbf B]$$

- a) Sorolja fel a kód mind a nyolc kódszavát (üzenet ↦ kódszó)!
- b) Mekkora a kód kódtávolsága ($d_{\\min}$), és hány bithibát képes **biztosan** javítani? (Indokolja!)
- c) Adja meg a $\\mathbf G$-hez tartozó paritásellenőrző mátrixot szisztematikus alakban, $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_4]$, valamint a transzponáltját, $\\mathbf H^{\\mathsf T}$-t!
- d) A csatorna bináris szimmetrikus, a bithiba-valószínűség $p<1/2$ (a kevesebb hiba valószínűbb). A vett szó $\\mathbf v=1111011$.
  - d1) Számítsa ki a szindrómát, $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$!
  - d2) Okozhatta-e ezt a szindrómát egyetlen bithiba? (Indokolja a $\\mathbf H^{\\mathsf T}$ soraival!)
  - d3) Adja meg az összes olyan kódszót (és üzenetét), amely a $\\mathbf v$-hez a legközelebb van, és a távolságukat! Javítható-e egyértelműen a vett szó, vagy a hiba csak jelezhető?

**Eltérés az eredeti (2021-es) szövegtől:**
- d) Eredetileg: „mutassa meg, mi lehetett a legvalószínűbb, adott kódszó”. A $\\mathbf v$-hez **két** kódszó van egyformán közel (0111111 és 1100011, mindkettő 2 távolságra), egyetlen legvalószínűbb nincs. A $\\mathbf G$ és a $\\mathbf v$ a képpel számjegyenként egyezik, tehát nem átírási hiba. Helyette a d2)–d3) a szindróma értelmezését, az összes legközelebbi kódszót és a döntést kérdezi.
- d) „A hibajavító kódolás menete” valójában a dekódolás menete; ezt a d1)–d3) lépései adják ki. A „Rajzot is illeszthet…” megjegyzés a Moodle-válaszmezőre vonatkozott, elhagytuk.
- d) A „legvalószínűbb” csak csatornamodellel értelmes, ezért hozzáadtuk: bináris szimmetrikus csatorna, $p<1/2$.
- c) Eredetileg „hibajavító mátrix”. Ez a $\\mathbf H$ paritásellenőrző mátrix. Mivel $\\mathbf H$ nem egyértelmű (sorai átrendezhetők, kombinálhatók), a szisztematikus alakot írtuk elő.
- b) Eredetileg „Hány bithiba javítására képes”. A szindróma-dekóder néhány kétbites hibát is javít, ezért „biztosan” javítható hibákat kérdezünk, és a $d_{\\min}$-t is kérjük.`,
    start: `$\\mathbf G$ 3 sorú és 7 oszlopú: $k=3$ bites üzenet, $n=7$ bites kódszó, 4 paritásbit. Az első 3 oszlop egységmátrix, tehát $\\mathbf G=[\\mathbf I_3\\mid\\mathbf B]$.

- a) $\\mathbf c=\\mathbf u\\mathbf G$: azoknak a soroknak az XOR-ja, ahol az üzenet egyes; 8 kódszó.
- b) Lineáris kód: $d_{\\min}$ = a legkisebb nem nulla súly, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.
- c) A „hibajavító mátrix” a paritásellenőrző mátrix: $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_4]$, a szindrómához $\\mathbf H^{\\mathsf T}$ kell (felül $\\mathbf B$, alul $\\mathbf I_4$).
- d) Szindróma = a $\\mathbf v$ egyeseinek megfelelő $\\mathbf H^{\\mathsf T}$-sorok XOR-ja. Utána nézd meg figyelmesen, megtalálod-e a $\\mathbf H^{\\mathsf T}$ sorai között. Ha nem, két sor XOR-ját keresd, és nézd meg, hány kódszó jön ki.

Bitsorozatot, mátrixot számjegyenként írj be (szóköz megengedett, a mátrixot soronként egymás után).`,
    steps: [
      {
        id: 'c011',
        prompt: 'a) Mi a $\\mathbf u=011$ üzenet kódszava?',
        hints: ['$\\mathbf c=u_1\\mathbf g_1\\oplus u_2\\mathbf g_2\\oplus u_3\\mathbf g_3$: itt a 2. és a 3. sor kell.', '$0101001\\oplus0010110$'],
        expected: { kind: 'term', accept: ['0111111'] },
        mistakes: [
          { when: { kind: 'term', accept: ['0101001'] }, msg: 'Ez csak a 2. sor ($\\mathbf g_2$). A 011 üzenetben a 3. bit is 1-es, ezért $\\mathbf g_3$-at is hozzá kell adni (XOR).' },
          { when: { kind: 'term', accept: ['0010110'] }, msg: 'Ez csak a 3. sor ($\\mathbf g_3$). A 011 üzenetben a 2. bit is 1-es: $\\mathbf g_2\\oplus\\mathbf g_3$.' },
        ],
        explain: `**Képlet:** $\\mathbf c=\\mathbf u\\mathbf G$

**Behelyettesítés:** $\\mathbf u=011$ ↦ $\\mathbf g_2\\oplus\\mathbf g_3=0101001\\oplus0010110$

**Számolva:** $\\mathbf c=0111111$ (súlya 6). Az első három bit maga az üzenet: a kód szisztematikus.`,
      },
      {
        id: 'c111',
        prompt: 'a) Mi a $\\mathbf u=111$ üzenet kódszava?',
        hints: ['Mindhárom sor kell, mod 2 összeadva.', '$1001010\\oplus0101001\\oplus0010110$, oszloponként: páratlan sok 1-es → 1.'],
        expected: { kind: 'term', accept: ['1110101'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1111111'] }, msg: 'Bitenkénti VAGY-ot számoltál. Mod 2 összeg (XOR) kell: a 4. és a 6. oszlopban két 1-es van, $1\\oplus1=0$.' },
          { when: { kind: 'term', accept: ['1112121'] }, msg: 'Mod 2 kell összeadni: $1+1=0$, nem 2.' },
        ],
        explain: `**Képlet:** $\\mathbf c=\\mathbf g_1\\oplus\\mathbf g_2\\oplus\\mathbf g_3$

**Behelyettesítés:** $1001010\\oplus0101001\\oplus0010110$

**Számolva:** $\\mathbf c=1110101$. Mind a nyolc kódszó:

| $\\mathbf u$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $\\mathbf c$ | 0000000 | 0010110 | 0101001 | 0111111 | 1001010 | 1011100 | 1100011 | 1110101 |
| $w(\\mathbf c)$ | 0 | 3 | 3 | 6 | 3 | 4 | 4 | 5 |`,
      },
      {
        id: 'dmin',
        prompt: 'b) Mennyi a kód $d_{\\min}$ kódtávolsága?',
        hints: ['Lineáris kód: nem kell mind a 28 párt nézni, elég a nem nulla kódszavak súlya.', 'A súlyok: 3, 3, 6, 3, 4, 4, 5.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A csupa nulla kódszó súlyát (0) nem szabad figyelembe venni: az nem két kódszó távolsága. A **nem nulla** kódszavak legkisebb súlya kell.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez a legnagyobb súly (0111111). A hibák a legközelebbi kódszavak között okoznak bajt: a **minimum** kell.' },
        ],
        explain: `**Képlet:** $d_{\\min}=\\min_{\\mathbf c\\ne\\mathbf 0}w(\\mathbf c)$

**Behelyettesítés:** $w(\\mathbf c)$ ↦ 3, 3, 6, 3, 4, 4, 5

**Számolva:** $d_{\\min}=3$. Lineáris kódnál ez egyben a legkisebb páronkénti távolság, mert két kódszó XOR-ja is kódszó.`,
      },
      {
        id: 't',
        prompt: 'b) Hány bithibát javít biztosan a kód?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$', '$\\lfloor(3-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a **jelezhető** hibák száma ($d_{\\min}-1$). Javítani ennek a felét lehet, lefelé kerekítve.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez maga a $d_{\\min}$. Javítani $\\lfloor(d_{\\min}-1)/2\\rfloor$ hibát lehet.' },
        ],
        explain: `**Képlet:** $t=\\left\\lfloor\\dfrac{d_{\\min}-1}{2}\\right\\rfloor$

**Behelyettesítés:** $d_{\\min}$ ↦ 3

**Számolva:** $t=\\lfloor2/2\\rfloor=1$. Egy hiba után a vett szó az eredeti kódszótól 1, minden mástól legalább 2 távolságra van, így a legközelebbi kódszó az eredeti.`,
      },
      {
        id: 'HT',
        prompt: 'c) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (7 sor, 4 oszlop)',
        hints: ['$\\mathbf B$ = $\\mathbf G$ utolsó 4 oszlopa: sorai 1010, 1001, 0110.', '$\\mathbf H^{\\mathsf T}=\\begin{bmatrix}\\mathbf B\\\\\\mathbf I_4\\end{bmatrix}$: felül $\\mathbf B$ három sora, alatta 1000, 0100, 0010, 0001.'],
        expected: { kind: 'term', accept: ['1010100101101000010000100001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1101000001010010100100100001'] }, msg: 'Ez maga $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_4]$ (4 sor, 7 oszlop): helyes válasz a c) kérdésre, de itt a transzponáltat kérem, mert a szindrómához azt használjuk. 7 sor, felül $\\mathbf B$.' },
          { when: { kind: 'term', accept: ['1000010000100001101010010110'] }, msg: 'Fordított sorrend: szisztematikus $\\mathbf G=[\\mathbf I\\mid\\mathbf B]$ esetén $\\mathbf B$ kerül **felülre**, az egységmátrix alulra.' },
        ],
        explain: `**Képlet:** $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_4]$, $\\mathbf H^{\\mathsf T}=\\begin{bmatrix}\\mathbf B\\\\\\mathbf I_4\\end{bmatrix}$

$$\\mathbf H=\\begin{bmatrix}1&1&0&1&0&0&0\\\\0&0&1&0&1&0&0\\\\1&0&1&0&0&1&0\\\\0&1&0&0&0&0&1\\end{bmatrix},\\qquad \\mathbf H^{\\mathsf T}\\text{ sorai: }1010,\\ 1001,\\ 0110,\\ 1000,\\ 0100,\\ 0010,\\ 0001$$

Ellenőrzés: $\\mathbf G\\mathbf H^{\\mathsf T}=\\mathbf B\\oplus\\mathbf B=\\mathbf 0$. A hét sor különböző és nem nulla: ez is mutatja, hogy minden egybites hiba javítható.`,
      },
      {
        id: 's',
        prompt: 'd1) Mennyi a $\\mathbf v=1111011$ szindrómája, $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$? (4 bit)',
        hints: ['$\\mathbf v$ egyesei az 1., 2., 3., 4., 6. és 7. helyen vannak: ezeknek a $\\mathbf H^{\\mathsf T}$-soroknak az XOR-ja kell.', '$1010\\oplus1001\\oplus0110\\oplus1000\\oplus0010\\oplus0001$, lépésenként: $0011$, $0101$, $1101$, …'],
        expected: { kind: 'term', accept: ['1110'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1111'] }, msg: 'Kimaradt a 7. bit sora (0001). $\\mathbf v$ utolsó bitje is 1-es.' },
          { when: { kind: 'term', accept: ['1100'] }, msg: 'Kimaradt a 6. bit sora (0010).' },
          { when: { kind: 'term', accept: ['0000'] }, msg: 'A nulla szindróma azt jelentené, hogy $\\mathbf v$ kódszó, de 1111011 nincs a nyolc kódszó között. Számold újra az XOR-t.' },
        ],
        explain: `**Képlet:** $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$

**Behelyettesítés:** 1., 2., 3., 4., 6., 7. sor ↦ $1010,\\ 1001,\\ 0110,\\ 1000,\\ 0010,\\ 0001$

**Számolva:** $1010\\oplus1001=0011$, $\\oplus0110=0101$, $\\oplus1000=1101$, $\\oplus0010=1111$, $\\oplus0001=1110$, tehát $\\mathbf s=1110\\ne\\mathbf 0$: hiba történt.`,
      },
      {
        id: 'egyhiba',
        prompt: 'd2) Okozhatta-e az $\\mathbf s=1110$ szindrómát egyetlen bithiba?',
        hints: ['Egy hibánál a szindróma éppen $\\mathbf H^{\\mathsf T}$ egyik sora. Hasonlítsd össze mind a hét sorral: 1010, 1001, 0110, 1000, 0100, 0010, 0001.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem egyezik egyik sorral sem: legalább 2 bit hibás', correct: true },
            { text: 'A 14. bit hibás, mert $1110_2=14$', why: 'A szindróma nem a hiba helyének bináris sorszáma (és 14. bit nincs is). A hiba helyét a $\\mathbf H^{\\mathsf T}$ sorai adják.' },
            { text: 'A 3. bit hibás, mert a 0110 sor hasonlít rá a legjobban', why: 'Egybites hibánál a szindróma **pontosan** egyezik egy sorral. Hasonlóság nem elég: a 0110 sor a 3. bit hibájának szindrómája, a 1110 nem az.' },
            { text: 'Nincs hiba, a vett szó kódszó', why: 'Kódszó szindrómája 0000. Itt $\\mathbf s=1110\\ne\\mathbf 0$, tehát hiba történt.' },
          ],
        },
        explain: 'A 1110 nincs a hét sor között, így egyetlen bithiba nem adhat ilyen szindrómát. Legalább két hiba történt, ezért két sor XOR-ját keressük: $1010\\oplus0100=1110$ (1. és 5. bit) vagy $0110\\oplus1000=1110$ (3. és 4. bit).',
      },
      {
        id: 'jeloltek',
        prompt: 'd3) Melyik kódszavak vannak a $\\mathbf v=1111011$-hez a legközelebb? (Sorold fel vesszővel.)',
        hints: ['A két legkisebb súlyú hibaminta: $\\hat{\\mathbf e}=1000100$ és $\\hat{\\mathbf e}=0011000$.', '$\\hat{\\mathbf c}=\\mathbf v\\oplus\\hat{\\mathbf e}$ mindkettőre.'],
        expected: { kind: 'set', items: [['0111111'], ['1100011']] },
        mistakes: [
          { when: { kind: 'set', items: [['0111111']] }, msg: 'Ez az egyik, de van egy másik kódszó is ugyanilyen távolságra: $1111011\\oplus0011000=1100011$.' },
          { when: { kind: 'set', items: [['1100011']] }, msg: 'Ez az egyik, de van egy másik kódszó is ugyanilyen távolságra: $1111011\\oplus1000100=0111111$.' },
        ],
        explain: `**Képlet:** $\\hat{\\mathbf c}=\\mathbf v\\oplus\\hat{\\mathbf e}$

**Behelyettesítés:** $\\hat{\\mathbf e}$ ↦ 1000100, illetve 0011000

**Számolva:** $1111011\\oplus1000100=0111111$ és $1111011\\oplus0011000=1100011$. A távolságok a nyolc kódszótól:

| $\\mathbf c$ | 0000000 | 0010110 | 0101001 | 0111111 | 1001010 | 1011100 | 1100011 | 1110101 |
|---|---|---|---|---|---|---|---|---|
| $d(\\mathbf v,\\mathbf c)$ | 6 | 5 | 3 | **2** | 3 | 4 | **2** | 3 |`,
      },
      {
        id: 'dontes',
        prompt: 'd3) Javítható-e egyértelműen a vett szó?',
        hints: ['Hány hibát feltételez az egyik, és hányat a másik jelölt? Hány hibát javít a kód biztosan?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a 0111111 és az 1100011 egyformán valószínű (2-2 hiba), a hiba csak jelezhető', correct: true },
            { text: 'Igen, a 0111111-re, mert az a kisebb sorszámú üzenet (011)', why: 'A sorrend nem számít. Mindkét jelölt pontosan 2 bithibát feltételez, egyformán valószínűek.' },
            { text: 'Igen, az 1110101-re, mert ahhoz egy bitet kell javítani', why: 'Az 1110101 a $\\mathbf v$-től 3 távolságra van (4., 5., 6. bit), nem 1-re. Egy bittel egyetlen kódszó sem érhető el, ezt mutatja a nem egybites szindróma.' },
            { text: 'Nincs mit javítani, az 1111011 maga a küldött kódszó', why: 'A $\\mathbf v$ nem kódszó (a szindróma nem nulla), így nem lehetett a küldött kódszó.' },
          ],
        },
        explain: `A kód csak $t=1$ hibát javít biztosan; itt két hiba történt, és két kódszó is 2 távolságra van. Egy szindróma-táblázatos dekóder az 1110-hoz önkényesen egyetlen hibamintát rendelne (1000100-t vagy 0011000-t), és fele eséllyel tévedne. A válasz: mindkét jelölt (011 → 0111111, 110 → 1100011), a hiba csak jelezhető.

Az eredeti feladat „a legvalószínűbb kódszót” kérdezte; erre nincs egyetlen válasz, ezért pontosítottuk a kérdést.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) kódszavak | 0000000, 0010110, 0101001, 0111111, 1001010, 1011100, 1100011, 1110101 |
| b) | $d_{\\min}=3$ → 1 hibát javít (2-t jelez) |
| c) $\\mathbf H$ | 1101000 / 0010100 / 1010010 / 0100001 |
| d1) $\\mathbf s$ | 1110 |
| d2) | nem egybites hiba (1110 nem $\\mathbf H^{\\mathsf T}$-sor) |
| d3) legközelebbi | 0111111 (u = 011) és 1100011 (u = 110), mindkettő 2 távolságra: csak jelezhető |

**Csapda:** az 1110 egyik $\\mathbf H^{\\mathsf T}$-sorral sem egyezik, ezért nem szabad egy bitet „javítani”; két hiba történt, és a döntés nem egyértelmű.`,
  },
  // ------------------------------------------------------------------ K17 (+K16)
  {
    id: 'v21_K17',
    exam: '2021/K17',
    topic: 'v21_hibavedo',
    title: '(4,2) kód két megadott kódszóból: G, H, szindróma',
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K17), pontosítva',
    statement: `Egy bináris, lineáris $(4,2)$ blokk-kódban ($\\mathbf c=\\mathbf u\\mathbf G$ mod 2) két üzenet $\\mapsto$ kódszó hozzárendelés ismert:

$01\\mapsto0111,$ $\\quad10\\mapsto1011.$

A csatorna bináris szimmetrikus, a bithiba-valószínűség $p<1/2$.

- a) Adja meg a kód generátormátrixát szisztematikus alakban, $\\mathbf G=[\\mathbf I_2\\mid\\mathbf B]$, és a kód mind a négy kódszavát! Mi lehetett a legvalószínűbb küldött üzenet, ha a vett blokk $\\underline v=[1\\,0\\,1\\,0]$?
- b) Adja meg a kód paritásellenőrző mátrixát szisztematikus alakban, $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_2]$! Számítsa ki a fenti $\\underline v$ szindrómáját, $\\mathbf s=\\underline v\\,\\mathbf H^{\\mathsf T}$!
- c) Mekkora a kód kódtávolsága ($d_{\\min}$)? Hány bithiba detektálható ezzel a kóddal biztosan, és hány javítható biztosan? (Mindkét választ indokolja!)

**Eltérés az eredeti (2021-es) szövegtől:**
- Az adatok a képpel számjegyenként egyeznek; csak a kérdéseket pontosítottuk.
- a) Eredetileg „Adja meg a kód generátormátrixát!”. A generátormátrix nem egyértelmű, és a megadott sorrendben felírva ($\\mathbf G=[0111;\\,1011]$) $\\mathbf u\\mathbf G$ a 01-ből 1011-et adna, ellentmondva a hozzárendelésnek. Ezért előírtuk a $\\mathbf c=\\mathbf u\\mathbf G$ konvenciót és a szisztematikus alakot.
- b) A paritásellenőrző mátrixot is szisztematikus alakban kérjük, mert anélkül nem egyértelmű.
- a) A „legvalószínűbb” csak csatornamodellel értelmes, ezért hozzáadtuk: bináris szimmetrikus csatorna, $p<1/2$.
- c) A $d_{\\min}$-t külön is kérjük, mert az indoklás erre épül.
- Egyik végeredmény sem változott; a hallgató c) válasza (K16 kép, 3/3 pont) továbbra is helyes.`,
    start: `A két megadott üzenet (10 és 01) az egységmátrix két sora, így a kódszavaik közvetlenül a szisztematikus $\\mathbf G$ sorai.

- a) $\\mathbf G$: első sor a 10, második a 01 kódszava. A negyedik kódszó a két sor XOR-ja. A legvalószínűbb üzenet a $\\underline v$-hez **legközelebbi** kódszóé.
- b) $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_2]$, $\\mathbf H^{\\mathsf T}$: felül $\\mathbf B$, alul $\\mathbf I_2$. Szindróma: a $\\underline v$ egyeseihez tartozó sorok XOR-ja.
- c) $d_{\\min}$ = legkisebb nem nulla súly; jelzés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$.`,
    steps: [
      {
        id: 'G',
        prompt: 'a) Add meg a generátormátrixot szisztematikus alakban, soronként! (2 sor, 4 oszlop)',
        hints: ['Az első sor a 10 üzenet kódszava, a második a 01-é: így az eleje egységmátrix.'],
        expected: { kind: 'term', accept: ['10110111'] },
        mistakes: [
          { when: { kind: 'term', accept: ['01111011'] }, msg: 'Ugyanaz a két sor, de a feladat sorrendjében: így $\\mathbf G$ eleje nem egységmátrix, és $\\mathbf u\\mathbf G$ a 01 üzenetből az 1011-et adná. Első sor a 10 üzenet kódszava (1011).' },
        ],
        explain: `$$\\mathbf G=\\begin{bmatrix}1&0&1&1\\\\0&1&1&1\\end{bmatrix}=[\\mathbf I_2\\mid\\mathbf B],\\qquad \\mathbf B=\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$$
A negyedik kódszó: $11\\mapsto1011\\oplus0111=1100$. A kód: $\\{0000,\\ 0111,\\ 1011,\\ 1100\\}$.`,
      },
      {
        id: 'd1011',
        prompt: 'a) Mennyi a $\\underline v=1010$ távolsága az 1011 kódszótól?',
        hints: ['$1010\\oplus1011$, majd számold meg az egyeseket.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Az egyező helyeket számoltad. A Hamming-távolság az **eltérő** helyek száma: $1010\\oplus1011=0001$.' },
        ],
        explain: `**Képlet:** $d(\\underline v,\\mathbf c)=w(\\underline v\\oplus\\mathbf c)$

**Behelyettesítés:** $1010\\oplus1011=0001$

**Számolva:** $d=1$. A négy kódszóval:

| $\\mathbf c$ | 0000 | 0111 | 1011 | 1100 |
|---|---|---|---|---|
| $d(\\underline v,\\mathbf c)$ | 2 | 3 | **1** | 2 |`,
      },
      {
        id: 'u',
        prompt: 'a) Mi lehetett a legvalószínűbb küldött **üzenet**?',
        hints: ['$p<1/2$ mellett a kevesebb hiba a valószínűbb: a legközelebbi kódszó üzenete kell.'],
        expected: { kind: 'term', accept: ['10'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1011'] }, msg: 'Ez a legvalószínűbb **kódszó**. A kérdés az üzenet: szisztematikus kódnál az első 2 bit.' },
          { when: { kind: 'term', accept: ['00'] }, msg: 'A 0000 kódszó 2 távolságra van, az 1011 csak 1-re. A legközelebbi kódszó a legvalószínűbb.' },
          { when: { kind: 'term', accept: ['11'] }, msg: 'Az 1100 kódszó 2 távolságra van, az 1011 csak 1-re.' },
        ],
        explain: '$\\hat{\\mathbf c}=1011$ (csak a 4. bitben tér el), így $\\hat{\\mathbf u}=10$. Ez az egyetlen 1 távolságú kódszó.',
      },
      {
        id: 'HT',
        prompt: 'b) Add meg a $\\mathbf H^{\\mathsf T}$ mátrixot soronként! (4 sor, 2 oszlop)',
        hints: ['$\\mathbf B$ sorai: 11 és 11.', 'Felül $\\mathbf B$, alatta $\\mathbf I_2$ (10, 01).'],
        expected: { kind: 'term', accept: ['11111001'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11101101'] }, msg: 'Ez maga $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_2]$ (2 sor, 4 oszlop): ez a b) kérdés válasza. Itt a transzponált kell, mert a szindrómát $\\underline v\\mathbf H^{\\mathsf T}$-ként számoljuk.' },
          { when: { kind: 'term', accept: ['10011111'] }, msg: 'Fordított sorrend: $\\mathbf B$ kerül felülre, az egységmátrix alulra.' },
        ],
        explain: `**Képlet:** $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_2]$, $\\mathbf H^{\\mathsf T}=\\begin{bmatrix}\\mathbf B\\\\\\mathbf I_2\\end{bmatrix}$

$$\\mathbf H=\\begin{bmatrix}1&1&1&0\\\\1&1&0&1\\end{bmatrix},\\qquad \\mathbf H^{\\mathsf T}=\\begin{bmatrix}1&1\\\\1&1\\\\1&0\\\\0&1\\end{bmatrix}$$
Ellenőrzés: $1011\\cdot\\mathbf H^{\\mathsf T}=11\\oplus10\\oplus01=00$. A hallgató (K16 kép) is ezt a $\\mathbf H^{\\mathsf T}$-t írta.`,
      },
      {
        id: 's',
        prompt: 'b) Mennyi a $\\underline v=1010$ szindrómája?',
        hints: ['$\\underline v$-ben az 1. és a 3. bit 1-es.', '$11\\oplus10$'],
        expected: { kind: 'term', accept: ['01'] },
        mistakes: [
          { when: { kind: 'term', accept: ['11'] }, msg: 'Csak az 1. bit sorát vetted. A 3. bit is 1-es, annak sora (10) is hozzáadandó.' },
          { when: { kind: 'term', accept: ['21'] }, msg: 'Mod 2 összeadás: $1+1=0$.' },
          { when: { kind: 'term', accept: ['00'] }, msg: 'A nulla szindróma azt jelentené, hogy 1010 kódszó, pedig nincs a négy kódszó között.' },
        ],
        explain: `**Képlet:** $\\mathbf s=\\underline v\\,\\mathbf H^{\\mathsf T}$

**Behelyettesítés:** 1. sor ↦ $11$, 3. sor ↦ $10$

**Számolva:** $\\mathbf s=11\\oplus10=01$. Ez csak a $\\mathbf H^{\\mathsf T}$ 4. sorával egyezik: a 4. bit hibás, $1010\\oplus0001=1011$, egyezik az a) résszel.`,
      },
      {
        id: 'dmin',
        prompt: 'c) Mennyi a kód $d_{\\min}$ kódtávolsága?',
        hints: ['Lineáris kód: a nem nulla kódszavak legkisebb súlya.', '$w(0111)$, $w(1011)$, $w(1100)$ — a negyedik kódszót se felejtsd.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Csak a két megadott kódszót nézted. A 11 üzenet kódszava, $1011\\oplus0111=1100$ is kódszó, súlya 2.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A csupa nulla kódszó súlyát nem szabad figyelembe venni.' },
        ],
        explain: `**Képlet:** $d_{\\min}=\\min_{\\mathbf c\\ne\\mathbf 0}w(\\mathbf c)$

**Behelyettesítés:** $w(0111)=3$, $w(1011)=3$, $w(1100)=2$

**Számolva:** $d_{\\min}=2$.`,
      },
      {
        id: 'jelez_javit',
        prompt: 'c) Hány bithibát detektál és hányat javít biztosan a kód?',
        hints: ['Jelzés: $d_{\\min}-1$; javítás: $\\lfloor(d_{\\min}-1)/2\\rfloor$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '1 hibát detektál, 0 hibát javít', correct: true },
            { text: '1 hibát detektál, 1 hibát javít (hiszen az a)-ban javítottunk)', why: 'Az a) szerencsés eset volt: a 01 szindróma csak a 4. bithez tartozik. De $\\mathbf H^{\\mathsf T}$ 1. és 2. sora azonos (11), így az 1. vagy 2. bit hibája nem javítható. „Biztosan” = minden hibahelyre: $\\lfloor(2-1)/2\\rfloor=0$.' },
            { text: '2 hibát detektál, 1 hibát javít', why: 'Ez $d_{\\min}=3$ esetén lenne. A 1100 kódszó súlya 2, tehát $d_{\\min}=2$.' },
            { text: '1 hibát detektál, 0,5 hibát javít', why: 'A hibák száma egész: $\\lfloor0{,}5\\rfloor=0$.' },
          ],
        },
        explain: `**Képlet:** jelez $d_{\\min}-1$, javít $\\lfloor(d_{\\min}-1)/2\\rfloor$

**Behelyettesítés:** $d_{\\min}$ ↦ 2

**Számolva:** jelez $2-1=1$, javít $\\lfloor0{,}5\\rfloor=0$.

Egy hiba egy kódszót sem visz át másikba (ahhoz 2 kellene), ezért mindig feltűnik. Javítani nem lehet biztosan: pl. 0000 egy hibával 1000, ez az 1100-tól is 1 távolságra van. A hallgató (K16) pontosan így válaszolt, és megkapta a 3/3 pontot.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) $\\mathbf G$ | 1011 / 0111; kódszavak 0000, 0111, 1011, 1100 |
| a) üzenet | $\\underline v=1010$ → 1011 (távolság 1) → **10** |
| b) $\\mathbf H$ | 1110 / 1101 ($\\mathbf H^{\\mathsf T}$: 11, 11, 10, 01) |
| b) $\\mathbf s$ | 01 (4. bit) |
| c) | $d_{\\min}=2$: 1 hibát detektál, 0-t javít biztosan |

**Csapda:** a 11 → 1100 kódszót is számolni kell a $d_{\\min}$-hez; és az a) „javítása” szerencsés eset, nem jelenti, hogy a kód biztosan javít.`,
  },
  // ------------------------------------------------------------------ K22 (+K19)
  {
    id: 'v21_K22',
    exam: '2021/K22',
    topic: 'v21_hibavedo',
    title: 'Két hibát javító kód kiegészítése',
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K22), pontosítva',
    statement: `Egy bináris blokk-kód a 2 bites üzenetekhez (00, 01, 10, 11) 8 bites kódszavakat rendel, összesen 4 kódszót. A kódnak minden legfeljebb kétbites hibát biztosan javítania kell. Két hozzárendelés ismert:

$10\\to01101110$

$11\\to10011010$

- i) Lehet-e a $00000000$ a kód egyik kódszava? (Indokolja a Hamming-távolságokkal!)
- ii) Lehet-e a kód a fenti feltételekkel lineáris? (Indokolja!)
- iii) Adja meg a 00 és a 01 üzenet kódszavát úgy, hogy a kód minden legfeljebb kétbites hibát biztosan javítson, és a két új kódszó a lineáris kiegészítéstől ($00\\to00000000$, $01\\to01101110\\oplus10011010$) összesen a lehető legkevesebb bitben térjen el! A hat páronkénti Hamming-távolsággal igazolja, hogy a kód megfelel!
- iv) Hány bithiba biztos észlelésére képes a iii)-ban kapott kód?

**Eltérés az eredeti (2021-es) szövegtől:**
- iii) Eredetileg „Határozza meg az összes többi kódszót!”. Erre nincs egyetlen válasz: 10 megfelelő kódszópár van, mindegyik kétféle sorrendben. Ezért kiegészítettük: a lineáris kiegészítéstől (00000000, 11110100) a lehető legkevesebb bitben térjen el. Így egyetlen válasz marad, és a hat távolságot is kérjük, mert ez az ellenőrzés kritériuma.
- Az eredeti szöveg nem mondta ki, hogy a 2 bites üzenetek miatt 4 kódszó van; ezt kiírtuk.
- „Legfeljebb két bithibát biztos javítani képes” helyett „minden legfeljebb kétbites hibát biztosan javít” ($d_{\\min}\\ge5$). Mivel a két adott kódszó távolsága 5, az eredmény egyik olvasattól sem függ.
- iv) „Ön által szerkesztett kód” helyett „a iii)-ban kapott kód”. A válasz (4) bármely helyes kiegészítésre ugyanaz.
- A kódszavak a képpel számjegyenként egyeznek. Az i), ii) és iv) eredménye nem változott, és a hallgatói megoldás értékelése sem.`,
    start: `Kulcsgondolat: két hiba biztos javításához **minden** kódszópár között legalább $2t+1$ távolság kell. Minden alkérdés erre a feltételre épül.

- Először nézd meg a két adott kódszó távolságát: ez felülről korlátozza a $d_{\\min}$-t.
- i) A $00000000$ távolsága egy szótól egyszerűen a szó súlya: mindkét adott kódszóra nézd meg!
- ii) Mi következik a linearitásból a csupa nulla szóra?
- iii) Indulj a lineáris kiegészítésből (00000000, 11110100), és változtass rajta a lehető legkevesebb bitet úgy, hogy minden távolság legalább 5 legyen.
- iv) Jelzés: $d_{\\min}-1$ a iii)-ban kapott kódra.`,
    steps: [
      {
        id: 'dkell',
        prompt: 'Legalább mekkora kódtávolság kell, hogy a kód 2 bithibát biztosan javítson?',
        hints: ['$t$ hiba javításához $d_{\\min}\\ge2t+1$.'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: '$d_{\\min}=4$ mellett két hiba után a vett szó két kódszótól is 2-re lehet: nem dönthető el. $2t+1$ kell, nem $2t$.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez $t+1$, a 2 hiba **jelzéséhez** elég. Javításhoz $2t+1$ kell.' },
        ],
        explain: `**Képlet:** $d_{\\min}\\ge2t+1$

**Behelyettesítés:** $t$ ↦ 2

**Számolva:** $d_{\\min}\\ge5$, minden kódszópárra.`,
      },
      {
        id: 'dab',
        prompt: 'Mennyi a két adott kódszó, 01101110 és 10011010 Hamming-távolsága?',
        hints: ['$01101110\\oplus10011010$, majd számold az egyeseket.'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Az egyező helyeket számoltad. $01101110\\oplus10011010=11110100$, ebben öt egyes van.' },
        ],
        explain: `**Képlet:** $d(\\mathbf a,\\mathbf b)=w(\\mathbf a\\oplus\\mathbf b)$

**Behelyettesítés:** $01101110\\oplus10011010=11110100$

**Számolva:** $d=5$. A kód minimuma ennél nem lehet nagyobb, kisebb sem lehet (2 hiba javítása miatt): $d_{\\min}=5$ pontosan.`,
      },
      {
        id: 'dmin6',
        prompt: 'Mekkora lehet a kód $d_{\\min}$-je?',
        hints: ['Alsó korlát: a javítás feltétele. Felső korlát: a két már ismert kódszó távolsága.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Pontosan 5', correct: true },
            { text: '5 vagy 6', why: 'Ezt írta a hallgató. A 6 nem lehet: a két adott kódszó már 5 távolságra van, a minimum ennél nem nagyobb.' },
            { text: 'Legalább 5, akármekkora', why: 'A minimum nem lehet nagyobb egy már létező pár távolságánál: $d(01101110,10011010)=5$.' },
            { text: '4', why: '4 mellett csak 1 hiba javítható biztosan ($\\lfloor3/2\\rfloor=1$), a feladat 2-t ír elő.' },
          ],
        },
        explain: '$5\\le d_{\\min}\\le d(\\mathbf a,\\mathbf b)=5$, tehát $d_{\\min}=5$. Ebből a iv) válasza is következik, bármely helyes kiegészítésre.',
      },
      {
        id: 'w0b',
        prompt: 'i) Mekkora a $00000000$ szó távolsága a $10011010$ kódszótól?',
        hints: ['A csupa nulla szótól mért távolság a súly: számold az egyeseket.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az 5 a másik kódszótól (01101110) mért távolság; a hallgató is csak azt nézte. A 10011010-ban négy egyes van.' },
        ],
        explain: `**Képlet:** $d(\\mathbf 0,\\mathbf b)=w(\\mathbf b)$

**Behelyettesítés:** $\\mathbf b$ ↦ 10011010

**Számolva:** $w=4<5$. (A másik kódszótól: $w(01101110)=5$, az rendben volna.)`,
      },
      {
        id: 'nulla',
        prompt: 'i) Lehet-e a $00000000$ kódszó? (igen / nem)',
        hints: ['Minden kódszópárnak legalább 5 távolságra kell lennie.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [
          { when: { kind: 'term', accept: ['igen'] }, msg: 'Ezt írta a hallgató (0 pont), mert csak a 01101110-hoz mérte (5). A 10011010-tól csak 4 távolságra van, ez sérti a $d_{\\min}\\ge5$ feltételt.' },
        ],
        explain: '**Nem.** $d(00000000,10011010)=4<5$: négy hiba az egyiket a másikba vinné, és két hiba után a vett szó mindkettőtől 2-re kerülhetne, nem javítható biztosan.',
      },
      {
        id: 'linearis',
        prompt: 'ii) Lehetséges-e a feltételekkel lineáris kódot alkotni?',
        hints: ['Lineáris kódban bármely két kódszó XOR-ja kódszó. Mi $\\mathbf c\\oplus\\mathbf c$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: lineáris kódban a $00000000$ mindig kódszó, ez pedig az i) szerint kizárt', correct: true },
            { text: 'Igen, mert akkor lineáris a kód, ha bármely két kódszó XOR-ja kódszó', why: 'Ezt írta a hallgató (0 pont). Ez csak a definíció, nem bizonyítja, hogy itt teljesíthető. A definícióból $\\mathbf c\\oplus\\mathbf c=\\mathbf 0$ kódszó kell legyen, ami itt nem lehet.' },
            { text: 'Igen, a 01 kódszava legyen $01101110\\oplus10011010=11110100$', why: 'Így a kód zárt lenne, de $d(11110100,01101110)=w(10011010)=4<5$, és a $\\mathbf 0$-t is be kellene venni: a kód csak 1 hibát javítana.' },
            { text: 'Nem, mert a két adott kódszó súlya különböző', why: 'A súlyok különbözősége nem akadály (lineáris kódban is vannak különböző súlyú kódszavak). Az ok a csupa nulla kódszó.' },
          ],
        },
        explain: 'Lineáris kódban $\\mathbf c\\oplus\\mathbf c=\\mathbf 0$, tehát a $00000000$ kódszó; az i) szerint viszont a 10011010-tól csak 4 távolságra van. Ugyanez másképp: a zárt kódban $01101110\\oplus10011010=11110100$ is kódszó lenne, ez az $01101110$-tól csak 4-re van.',
      },
      {
        id: 'hall01',
        prompt: 'iii) A hallgató a 01 üzenethez a $11110100$-t (az XOR-t) rendelte. Mekkora ennek a távolsága a $01101110$ kódszótól?',
        hints: ['$11110100\\oplus01101110$', 'Az eredmény éppen a 10011010; számold az egyeseit.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az 5 a 10011010-tól mért távolság. A 01101110-tól: $11110100\\oplus01101110=10011010$, súlya 4.' },
        ],
        explain: `**Képlet:** $d(\\mathbf a\\oplus\\mathbf b,\\mathbf a)=w(\\mathbf b)$

**Behelyettesítés:** $11110100\\oplus01101110=10011010$

**Számolva:** $d=4<5$. A hallgatói kód (00000000, 11110100, 01101110, 10011010) tehát $d_{\\min}=4$, csak 1 hibát javít: a feltételt sérti (1 pontot kapott a iii)-ra, valószínűleg a helyes XOR-ért).`,
      },
      {
        id: 'par',
        prompt: 'iii) Melyik kiegészítés ad 2 hibát javító kódot, a lineáris kiegészítéstől a legkevesebb eltéréssel? (00 → első szó, 01 → második szó)',
        hints: ['Mind a hat kódszópár távolsága legalább 5 kell legyen.', 'Szavanként egy bit átbillentése akkor segít, ha azon a helyen a 01101110 és a 10011010 bitje is 0.', 'Írd egymás alá a két adott kódszót: csak a 8. helyen áll mindkettőben 0.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$00\\to00000001$, $01\\to11110101$', correct: true },
            { text: '$00\\to00000000$, $01\\to11110100$', why: 'Ez a hallgatói (lineáris) kiegészítés: $d(00000000,10011010)=4$ és $d(11110100,01101110)=4$, tehát $d_{\\min}=4$.' },
            { text: '$00\\to00000000$, $01\\to11110101$', why: 'Az $11110101$ jó, de a $00000000$ a 10011010-tól továbbra is csak 4 távolságra van.' },
            { text: '$00\\to00000001$, $01\\to11110100$', why: 'A $00000001$ jó, de az $11110100$ a 01101110-tól csak 4 távolságra van.' },
          ],
        },
        explain: `A hat távolság:

| $d$ | 00000001 | 11110101 | 01101110 | 10011010 |
|---|---|---|---|---|
| 00000001 | – | 5 | 6 | 5 |
| 11110101 | 5 | – | 5 | 6 |
| 01101110 | 6 | 5 | – | 5 |

$d_{\\min}=5$, a kód 2 hibát javít, és a lineáris kiegészítéstől összesen 2 bitben tér el (mindkét szó 8. bitje). Kevesebb nem lehet, mert az i)–ii) szerint mindkét lineáris szón változtatni kell; és csak a 8. bit jó, mert csak ott 0 mindkét adott kódszó. A minimális eltérés feltétele nélkül 10 megfelelő pár lenne (pl. 00000101 és 11110001), ezért pontosítottuk a kérdést. A kód nemlineáris.`,
      },
      {
        id: 'eszlel',
        prompt: 'iv) Hány bithiba biztos észlelésére képes a iii)-ban kapott kód?',
        hints: ['Jelzés: $d_{\\min}-1$.', 'A helyes kódban $d_{\\min}=5$.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez a hallgatói ($d_{\\min}=4$-es) kódé lenne. Egy helyesen kiegészített kódban $d_{\\min}=5$, így $5-1=4$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a **javítható** hibák száma. Észlelni $d_{\\min}-1$ hibát lehet.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: '5 hiba egy kódszót egy másikba vihet (pl. 01101110 → 10011010), ezt a vevő nem veszi észre. $d_{\\min}-1$.' },
        ],
        explain: `**Képlet:** észlel $=d_{\\min}-1$

**Behelyettesítés:** $d_{\\min}$ ↦ 5

**Számolva:** $5-1=4$ bithiba. A hallgató is 4-et írt, de 0 pontot kapott: a saját kódjáról ($d_{\\min}=4$) állította, hogy $d_{\\min}=5$; az ő kódja csak 3 hibát észlelt volna biztosan.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| feltétel | $d_{\\min}\\ge2t+1=5$; $d(01101110,10011010)=5$ → $d_{\\min}=5$ pontosan |
| i) | **nem**: $d(00000000,10011010)=4<5$ |
| ii) | **nem**: lineáris kódban a $00000000$ mindig kódszó |
| iii) | $00\\to00000001$, $01\\to11110101$ (a lineáris kiegészítéstől 2 bit eltérés; nemlineáris) |
| iv) | $d_{\\min}-1=4$ hibát észlel (2-t javít) |

**A hallgatói megoldás (1/4 pont, „0 + 0 + 1 + 0”):** i) csak az egyik kódszóhoz mért, és $d_{\\min}=6$-ot is megengedett; ii) a linearitás definícióját írta indoklás helyett; iii) lineárisan egészített ki, így $d_{\\min}=4$ lett; iv) a 4 a saját (hibás) kódjára nem igaz, az csak 3-at észlel. Ugyanez a hibás gondolatmenet a K19 kézírásos, 9 bites változatban is.`,
  },
]
