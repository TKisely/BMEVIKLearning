import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f10_forraskod.tex (számok: szamitas/f10_forraskod.py)

export const tasks: Task[] = [
  {
    id: 'e13_10',
    exam: '2013/10',
    topic: 'forraskod',
    title: 'A tartály állapotának kódolása',
    statement: `Egy, az űrben végzett kísérletről kell hatékony kódolással információt küldenie. A legrövidebb kód megszerkesztése a feladat.

A kísérletben áthatolható hártyával két (fél)részre választott tartályban kék és piros szemcsék vannak. A szemcsék egymástól függetlenül, véletlenszerűen mozognak a tartályban. Az Ön feladata, hogy jegyzetfüzetébe minden órában feljegyezze a tartály állapotát, azaz hogy melyik részében milyen színű szemcsék vannak. (Az egyes szemcsék száma nem lényeges, csak az, hogy melyik féltartályban milyen színűek vannak jelen.)

- a) Adjon alsó korlátot a legrövidebb átlagos kódszóhosszra, amellyel le tudja írni a tartály állapotát!
- b) Szerkessze meg a kódot!

**[HIÁNYOS ADAT]** A feladat nem adja meg sem a szemcsék számát, sem az állapotok valószínűségét. A megoldás (a VikWiki-kidolgozással egyezően) **egyformán valószínű állapotokat** feltételez.`,
    source: '2013.12.16. elővizsga, 10. feladat (VikWiki, szkennelt)',
    start: `Először számold össze, hány különböző feljegyzés lehetséges. Színenként gondolkodj: egy szín lehet csak a bal félben (B), csak a jobb félben (J) vagy mindkettőben (BJ); „sehol” nem lehet, mert a szemcsék a tartályban vannak. A két szín független, a lehetőségek szorzódnak.

- a) Az átlagos kódszóhossz alsó korlátja a forrás **entrópiája**; egyforma valószínűségeknél $H=\\operatorname{ld}M$.
- b) Egyforma valószínűségű állapotokra Huffman-kódot szerkesztesz: a fa kiegyensúlyozott lesz, a kódszavak hossza legfeljebb 1-gyel tér el. Ellenőrizd a Kraft-összeggel, és számold ki az átlagos hosszt.`,
    steps: [
      {
        id: 'szin',
        prompt: 'Egyetlen szín (pl. a kék) szemcséi hányféle módon lehetnek jelen a két féltartályban?',
        hints: ['Sorold fel: csak bal, csak jobb, … Lehet-e, hogy egyik félben sincs kék szemcse?'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Kimaradt, hogy egy szín **mindkét** félben is jelen lehet (BJ): a szemcsék egymástól függetlenül mozognak.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Az „egyik félben sincs” nem lehetséges: a szemcsék a tartályban vannak, tehát valamelyik félben ott vannak.' },
        ],
        explain: 'Három lehetőség: **B** (csak bal), **J** (csak jobb), **BJ** (mindkettő). A szemcsék számát nem kell feljegyezni, csak a jelenlétet.',
      },
      {
        id: 'M',
        prompt: 'Hány különböző állapota ($M$) van a tartálynak?',
        hints: ['A két szín független: a kék 3 lehetősége szabadon párosítható a piros 3 lehetőségével.', '$M=3\\cdot3$'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a gyakori hiba: csak azt nézted, melyik félben van a kék és melyikben a piros. Egy szín mindkét félben is jelen lehet, így színenként 3 lehetőség van.' },
          { when: { kind: 'number', value: 16, unit: '' }, msg: '16 = 4·4 féltartály-tartalom, de ebben benne van, hogy egy szín egyik félben sincs. Csak az a 9 pár lehetséges, ahol mindkét szín valahol jelen van.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'A független lehetőségek szorzódnak, nem összeadódnak: $3\\cdot3$.' },
        ],
        explain: `**Képlet:** $M=(\\text{kék lehetőségei})\\cdot(\\text{piros lehetőségei})$

**Behelyettesítés:** $3\\cdot3$

**Számolva:** $M=9$

| kék | piros | bal / jobb |
|---|---|---|
| BJ | BJ | kék, piros / kék, piros |
| BJ | B | kék, piros / kék |
| BJ | J | kék / kék, piros |
| B | BJ | kék, piros / piros |
| J | BJ | piros / kék, piros |
| B | J | kék / piros |
| J | B | piros / kék |
| B | B | kék, piros / – |
| J | J | – / kék, piros |`,
      },
      {
        id: 'korlat',
        prompt: 'a) Mi az átlagos kódszóhossz alsó korlátja?',
        hints: ['Shannon forráskódolási tétele: egyértelműen megfejthető kódra $\\bar L\\ge\\,?$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A forrás entrópiája, $H=-\\sum p_i\\operatorname{ld}p_i$', correct: true },
            { text: 'Az egyenletes kód hossza, $\\lceil\\operatorname{ld}M\\rceil$', why: 'Ez egy **elérhető** hossz (felső becslés), nem alsó korlát. Változó hosszú kóddal ennél rövidebb átlag is elérhető.' },
            { text: 'Az állapotok száma, $M$', why: 'Az $M$ darabszám, nem bit. A szükséges bitek száma logaritmikusan nő az állapotszámmal.' },
            { text: '$\\operatorname{ld}M$ lefelé kerekítve (3 bit)', why: '3 bittel csak 8 állapot írható le egyértelműen, és az alsó korlátot nem kell egészre kerekíteni: az **átlagos** hossz lehet tört.' },
          ],
        },
        explain: 'Bármely egyértelműen megfejthető kódra $\\bar L\\ge H$. A valószínűségek ismeretlenek; egyformát feltételezve $H=\\operatorname{ld}M$, ez a legnagyobb lehetséges entrópia, tehát bármely eloszlásra elegendő.',
      },
      {
        id: 'H',
        prompt: 'a) Mekkora az entrópia egyformán valószínű állapotokkal?',
        placeholder: 'bit',
        hints: ['$p_i=1/9$ mind, így $H=\\operatorname{ld}M$.', '$\\operatorname{ld}9=\\dfrac{\\lg9}{\\lg2}$'],
        expected: { kind: 'number', value: 3.17, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'Ez az egyenletes (fix hosszú) kód hossza. Az alsó korlát az entrópia, $\\operatorname{ld}9$, ez nem egész.' },
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez 4 állapot entrópiája. Az állapotok száma 9.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: '$\\operatorname{ld}8=3$, de 9 állapot van: $\\operatorname{ld}9$ valamivel több 3-nál.' },
          { when: { kind: 'number', value: 0.954, unit: 'bit' }, msg: 'Ez $\\lg9$ (tízes alapú). A bit kettes alapú logaritmust kér: osztani kell $\\lg2$-vel.' },
        ],
        explain: `**Képlet:** $H=\\operatorname{ld}M$ (egyforma valószínűségek)

**Behelyettesítés:** $M\\mapsto9$

**Számolva:** $H=\\dfrac{\\lg9}{\\lg2}=\\dfrac{0{,}9542}{0{,}3010}=3{,}17\\ \\mathrm{bit}$

a) válasz: $\\bar L\\ge3{,}17$ bit/feljegyzés.`,
      },
      {
        id: 'hosszak',
        prompt: 'b) Milyen kódszóhosszakat ad a Huffman-eljárás 9 egyformán valószínű állapotra?',
        hints: [
          'Mindig a két legkisebb valószínűségű elemet vond össze: előbb négy pár ($2/9$-esek), aztán a maradék $1/9$ egy $2/9$-essel…',
          'Egyforma valószínűségeknél a fa kiegyensúlyozott: a hosszak legfeljebb 1-gyel térnek el. Ellenőrizd a Kraft-összeggel ($=1$).',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Hét darab 3 bites és két darab 4 bites kódszó', correct: true },
            { text: 'Nyolc darab 3 bites és egy darab 4 bites kódszó', why: 'Kraft-összeg: $8\\cdot\\tfrac18+\\tfrac1{16}=1{,}0625>1$: ilyen prefix kód nincs. A nyolc 3 bites szó már a teljes kódfát elfoglalja.' },
            { text: 'Kilenc darab 4 bites kódszó', why: 'Ez működik, de nem a legrövidebb: Kraft-összege csak $9/16$, a kódfa közel fele kihasználatlan. Átlag 4 bit > 3,22 bit.' },
            { text: '1, 2, 3, 4, 5, 6, 7, 8, 8 bites kódszavak', why: 'Ilyen „láncos” fa erősen eltérő (pl. feleződő) valószínűségeknél jön ki. Egyforma valószínűségeknél a Huffman-fa kiegyensúlyozott.' },
          ],
        },
        explain: `| lépés | összevonás | új elem |
|---|---|---|
| 1–4 | $1/9+1/9$ négyszer | A, B, C, D ($2/9$) |
| 5 | maradék $1/9$ + A | E ($3/9$) |
| 6 | B + C | F ($4/9$) |
| 7 | D + E | G ($5/9$) |
| 8 | F + G | gyökér (1) |

Az A alatti két állapot 4 mélyen, a többi hét 3 mélyen van.`,
      },
      {
        id: 'kraft',
        prompt: 'b) Ellenőrzés: mennyi a Kraft-összeg ($\\sum 2^{-l_i}$) a hét 3 bites és két 4 bites kódszóra?',
        hints: ['$7\\cdot2^{-3}+2\\cdot2^{-4}$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 29, unit: '' }, msg: 'Ez a hosszak összege. A Kraft-összegben $2^{-l_i}$ tagok állnak: $7/8+2/16$.' },
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Kimaradt a két 4 bites kódszó ($2\\cdot\\tfrac1{16}$).' },
        ],
        explain: `**Képlet:** $K=\\sum_i2^{-l_i}$

**Behelyettesítés:** $l_i\\mapsto3$ (7×), $4$ (2×)

**Számolva:** $K=\\tfrac78+\\tfrac2{16}=1$

A Kraft-feltétel teljesül, és egyenlőséggel: a kód **teljes** prefix kód, a kódfában nincs szabad ág.`,
      },
      {
        id: 'kod',
        prompt: 'b) Melyik kódszókészlet jó (prefix) kód a 9 állapotra a fenti hosszakkal?',
        hints: ['Prefix: egyik kódszó sem lehet egy másik eleje. Nézd meg a 3 bites szavakat: valamelyik eleje-e egy 4 bitesnek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\texttt{000, 001, 010, 011, 100, 101, 110, 1110, 1111}$', correct: true },
            { text: '$\\texttt{000, 001, 010, 011, 100, 101, 111, 1110, 1111}$', why: 'A $\\texttt{111}$ eleje az $\\texttt{1110}$-nak és az $\\texttt{1111}$-nek: a kód nem prefix, a dekódoló $\\texttt{111}$ után nem tudja, vége-e a szónak.' },
            { text: '$\\texttt{000, 001, 010, 011, 100, 101, 110, 1000, 1001}$', why: 'A $\\texttt{100}$ eleje az $\\texttt{1000}$-nak és az $\\texttt{1001}$-nek. A 4 bites szavaknak a szabadon maradt $\\texttt{111}$ ág alá kell kerülniük.' },
            { text: '$\\texttt{000, 001, 010, 011, 100, 101, 110, 111, 1111}$', why: 'Nyolc 3 bites szó van benne (Kraft-összeg $>1$), és a $\\texttt{111}$ eleje az $\\texttt{1111}$-nek.' },
          ],
        },
        explain: 'A hét 3 bites szó a $\\texttt{000}\\ldots\\texttt{110}$ ágakat foglalja el, a szabadon maradt $\\texttt{111}$ ágat két 4 bites szó ($\\texttt{1110}$, $\\texttt{1111}$) osztja fel. Egyik szó sem eleje a másiknak.',
      },
      {
        id: 'atl',
        prompt: 'b) Mekkora a kód átlagos kódszóhossza?',
        placeholder: 'bit',
        hints: ['$\\bar L=\\sum p_i l_i$, minden $p_i=1/9$.', '$\\bar L=\\dfrac{7\\cdot3+2\\cdot4}{9}$'],
        expected: { kind: 'number', value: 3.222, unit: 'bit', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.17, unit: 'bit' }, msg: 'Ez az entrópia (alsó korlát). A kód átlagos hossza ennél kicsit több.' },
          { when: { kind: 'number', value: 3.5, unit: 'bit' }, msg: 'A két hossz egyszerű átlagát vetted ($(3+4)/2$). Súlyozni kell: 7 szó 3 bites, csak 2 szó 4 bites.' },
          { when: { kind: 'number', value: 29, unit: 'bit' }, msg: 'Ez a hosszak összege. Még osztani kell 9-cel (minden állapot $1/9$ valószínűségű).' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_i p_i l_i$

**Behelyettesítés:** $p_i\\mapsto1/9$, $l_i\\mapsto3$ (7×), $4$ (2×)

**Számolva:** $\\bar L=\\dfrac{21+8}{9}=\\dfrac{29}{9}=3{,}22\\ \\mathrm{bit}$

Csak 0,05 bittel több az alsó korlátnál. (Öt feljegyzést együtt kódolva $9^5\\le2^{16}$: 16 bit, azaz 3,2 bit/feljegyzés is elérhető.)`,
      },
    ],
    summary: `*(Egyformán valószínű állapotokat feltételezve.)*

| | eredmény |
|---|---|
| állapotok | $M=3\\cdot3=9$ |
| a) alsó korlát | $H=\\operatorname{ld}9\\approx3{,}17$ bit/feljegyzés |
| b) Huffman-kód | 000, 001, 010, 011, 100, 101, 110, 1110, 1111 |
| átlagos hossz | $29/9\\approx3{,}22$ bit/feljegyzés |
| 5 feljegyzés együtt | 16 bit → 3,2 bit/feljegyzés |

**Csapdák:** 4 állapottal számolni (kimarad, hogy egy szín mindkét félben lehet) vagy 16-tal (egy szín sehol sem lehet); az alsó korlát az entrópia (3,17 bit), nem a 4 bites egyenletes kód.`,
  },
  {
    id: 'e14_10',
    exam: '2014/10',
    topic: 'forraskod',
    title: 'Kraft-egyenlőtlenség, prefix kód',
    statement: `- a) A Kraft-egyenlőtlenség felhasználásával mutassa meg, hogy a 2,2,3,3,3,4,4,4,4 kódszóhosszakkal lehet-e egyértelműen megfejthető kódot készíteni!
- b) Készítsen prefix kódot a 2,2,3,3,3,5,5,5,5 kódszóhosszakkal!`,
    source: '2014.12.15. elővizsga, 10. feladat (VikWiki, fényképezett lap hallgatói megoldással)',
    start: `Mindkét részben először a **Kraft-összeget** számold: $K=\\sum_i2^{-l_i}$. Csoportosíts hossz szerint (pl. „kétszer $2^{-2}$”), és hozd közös nevezőre ($2^{-l_{\\max}}$).

- a) Ha $K>1$, McMillan tétele szerint **semmilyen** egyértelműen megfejthető kód nincs ezekkel a hosszakkal.
- b) Ha $K\\le1$, Kraft tétele szerint létezik prefix kód. Szerkesztés: a hosszakat növekvő sorrendben véve minden kódszó a kódfa még szabad, legfelső $l_i$ mélységű csomópontja (számolva: a $\\sum_{j<i}2^{-l_j}$ részösszeg kettedes tört alakjának első $l_i$ jegye). Végül ellenőrizd, hogy egyik szó sem eleje a másiknak.`,
    steps: [
      {
        id: 'a_K',
        prompt: 'a) Mennyi a Kraft-összeg a 2,2,3,3,3,4,4,4,4 hosszakra?',
        hints: [
          '$K=\\sum_i2^{-l_i}$; csoportosítva: $2\\cdot2^{-2}+3\\cdot2^{-3}+4\\cdot2^{-4}$.',
          'Közös nevezőre (16): $\\dfrac{8}{16}+\\dfrac{6}{16}+\\dfrac{4}{16}$',
        ],
        expected: { kind: 'number', value: 1.125, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 96, unit: '' }, msg: 'A kitevő negatív: $2^{-l_i}$, nem $2^{l_i}$. Egy $l$ bites kódszó a kódfa $1/2^l$ részét foglalja le.' },
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Kimaradtak a 4 bites kódszavak ($4\\cdot\\tfrac1{16}$).' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a b) rész hosszainak összege. Itt négy **4** bites kódszó van: $4\\cdot\\tfrac1{16}=\\tfrac4{16}$, nem $\\tfrac4{32}$.' },
        ],
        explain: `**Képlet:** $K=\\sum_i2^{-l_i}$

**Behelyettesítés:** $l_i\\mapsto2$ (2×), $3$ (3×), $4$ (4×)

**Számolva:** $K=\\dfrac{8+6+4}{16}=\\dfrac{18}{16}=1{,}125$

Szemléletesen: a 2 és 3 bites szavak már a kódfa $14/16$ részét lefoglalják, a négy 4 bites szónak $4/16$ kellene, de csak $2/16$ maradt.`,
      },
      {
        id: 'a_lehet',
        prompt: 'a) Készíthető-e ezekkel a hosszakkal egyértelműen megfejthető kód? (igen / nem)',
        hints: ['A Kraft–McMillan-egyenlőtlenség: $K\\le1$ szükséges. Teljesül?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: '$K=18/16>1$: a Kraft–McMillan-egyenlőtlenség nem teljesül, ezért nemcsak prefix, hanem semmilyen egyértelműen megfejthető kód sem készíthető.' }],
        explain: '$K=18/16>1$, ezért **nem** készíthető egyértelműen megfejthető kód.',
      },
      {
        id: 'a_tetel',
        prompt: 'a) Melyik tétel mondja ki, hogy $K>1$ esetén **semmilyen** egyértelműen megfejthető kód (nem csak prefix kód) nem létezik?',
        hints: ['A Kraft-egyenlőtlenség két „iránya” két névhez kötődik: az egyik a prefix kód létezéséről, a másik minden egyértelműen megfejthető kódról szól.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'McMillan tétele', correct: true },
            { text: 'Kraft tétele', why: 'Kraft tétele a **prefix** kódokról szól (és arról, hogy $K\\le1$ esetén létezik prefix kód). Hogy egyetlen egyértelműen megfejthető kód sem létezhet, azt McMillan bizonyította.' },
            { text: 'Shannon forráskódolási tétele', why: 'Az az átlagos kódszóhossz alsó korlátjáról ($\\bar L\\ge H$) szól, nem a hosszak megvalósíthatóságáról.' },
            { text: 'A Huffman-eljárás optimalitása', why: 'A Huffman-eljárás adott valószínűségekhez ad optimális kódot; itt nincsenek valószínűségek, csak hosszak.' },
          ],
        },
        explain: 'McMillan: minden egyértelműen megfejthető kódra $\\sum2^{-l_i}\\le1$. Kraft: ha $\\sum2^{-l_i}\\le1$, létezik ilyen hosszú prefix kód. A „nem lehet” következtetéshez McMillan kell.',
      },
      {
        id: 'b_K',
        prompt: 'b) Mennyi a Kraft-összeg a 2,2,3,3,3,5,5,5,5 hosszakra?',
        hints: ['$2\\cdot2^{-2}+3\\cdot2^{-3}+4\\cdot2^{-5}$', 'Közös nevező 32: $\\dfrac{16}{32}+\\dfrac{12}{32}+\\dfrac{4}{32}$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.125, unit: '' }, msg: 'Ez az a) rész összege. Itt a négy utolsó kódszó **5** bites: $4\\cdot\\tfrac1{32}$.' },
          { when: { kind: 'number', value: 0.875, unit: '' }, msg: 'Kimaradtak az 5 bites kódszavak ($4\\cdot\\tfrac1{32}=\\tfrac18$).' },
        ],
        explain: `**Képlet:** $K=\\sum_i2^{-l_i}$

**Behelyettesítés:** $l_i\\mapsto2$ (2×), $3$ (3×), $5$ (4×)

**Számolva:** $K=\\dfrac{16+12+4}{32}=1$

$K\\le1$, tehát Kraft tétele szerint **létezik** prefix kód; mivel pontosan 1, a kód teljes lesz (nem marad szabad ág).`,
      },
      {
        id: 'b_letezik',
        prompt: 'b) Létezik-e prefix kód ezekkel a hosszakkal? (igen / nem)',
        hints: ['Kraft tétele: ha $K\\le1$, akkor …'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A Kraft-feltétel $K\\le1$; itt $K=1$, ami **teljesíti** (egyenlőséggel). Tehát létezik prefix kód.' }],
        explain: '$K=1\\le1$: Kraft tétele szerint létezik ilyen hosszú prefix kód, és teljes: a kódfa minden ága kódszóban végződik.',
      },
      {
        id: 'b_S6',
        prompt: 'b) Szerkesztés részösszegekkel: mennyi az $S_6=\\sum_{j<6}2^{-l_j}$ részösszeg (a hatodik, első 5 bites kódszó előtt)?',
        hints: ['Az első öt hossz: 2, 2, 3, 3, 3.', '$S_6=2\\cdot\\tfrac14+3\\cdot\\tfrac18$'],
        expected: { kind: 'number', value: 0.875, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.75, unit: '' }, msg: 'Ez $S_5$ (az ötödik kódszó előtti összeg). $S_6$-ba az ötödik, 3 bites szó $\\tfrac18$-a is beletartozik.' },
          { when: { kind: 'number', value: 0.90625, unit: '' }, msg: 'Ez már $S_7$: a hatodik szó saját $\\tfrac1{32}$-ét nem kell hozzáadni.' },
        ],
        explain: `**Képlet:** $S_i=\\sum_{j<i}2^{-l_j}$

**Behelyettesítés:** $l_1\\ldots l_5\\mapsto2,2,3,3,3$

**Számolva:** $S_6=0{,}5+0{,}375=0{,}875=0{,}11100_2$

| $i$ | $l_i$ | $S_i$ | kettedes | kódszó |
|---|---|---|---|---|
| 1 | 2 | 0 | 0,00000 | 00 |
| 2 | 2 | 0,25 | 0,01000 | 01 |
| 3 | 3 | 0,5 | 0,10000 | 100 |
| 4 | 3 | 0,625 | 0,10100 | 101 |
| 5 | 3 | 0,75 | 0,11000 | 110 |
| 6 | 5 | 0,875 | 0,11100 | 11100 |
| 7 | 5 | 0,90625 | 0,11101 | 11101 |
| 8 | 5 | 0,9375 | 0,11110 | 11110 |
| 9 | 5 | 0,96875 | 0,11111 | 11111 |`,
      },
      {
        id: 'b_szo6',
        prompt: 'b) Ebből mi a hatodik (első 5 bites) kódszó?',
        hints: ['A kódszó az $S_6=0{,}875$ kettedes tört alakjának első 5 jegye.', '$0{,}875=\\tfrac12+\\tfrac14+\\tfrac18=0{,}111_2$'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\texttt{11100}$', correct: true },
            { text: '$\\texttt{11000}$', why: 'Ez a $0{,}75$ ($S_5$) kettedes alakja, és a $\\texttt{110}$ (ötödik kódszó) lenne az eleje: nem prefix.' },
            { text: '$\\texttt{00111}$', why: 'A kettedes jegyeket a kettedesvessző után balról jobbra kell olvasni: $0{,}875=0{,}11100_2$. Ráadásul $\\texttt{00}$ az első kódszó, ez eleje lenne.' },
            { text: '$\\texttt{10111}$', why: 'A $\\texttt{101}$ (negyedik kódszó) eleje lenne: nem prefix. A $0{,}875$ kettedes alakja $0{,}111$.' },
          ],
        },
        explain: '$0{,}875=0{,}11100_2$, az első 5 jegy: $\\texttt{11100}$. A további három: $\\texttt{11101}$, $\\texttt{11110}$, $\\texttt{11111}$; az utolsó után a részösszeg pontosan 1, ez is mutatja, hogy a kód teljes.',
      },
      {
        id: 'b_prefix',
        prompt: 'b) Melyik kódszókészlet **prefix** kód a 2,2,3,3,3,5,5,5,5 hosszakkal?',
        hints: ['Minden rövid szónál nézd meg: kezdődik-e vele valamelyik hosszabb szó?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\texttt{00, 01, 100, 101, 110, 11100, 11101, 11110, 11111}$', correct: true },
            { text: '$\\texttt{00, 01, 100, 101, 110, 11000, 11001, 11010, 11011}$', why: 'A $\\texttt{110}$ eleje a $\\texttt{110}$-val kezdődő 5 bites szavaknak. Az 5 bites szavaknak a szabadon maradt $\\texttt{111}$ ág alá kell kerülniük.' },
            { text: '$\\texttt{00, 01, 010, 011, 100, 10100, 10101, 10110, 10111}$', why: 'A $\\texttt{01}$ eleje a $\\texttt{010}$-nak és a $\\texttt{011}$-nek: nem prefix. (Ha egy 2 bites szó foglalja a $\\texttt{01}$ ágat, alatta nem lehet több kódszó.)' },
            { text: '$\\texttt{00, 01, 100, 101, 111, 11100, 11101, 11110, 11111}$', why: 'A $\\texttt{111}$ eleje mind a négy 5 bites szónak. A harmadik 3 bites szónak a $\\texttt{110}$-t kell adni, hogy a $\\texttt{111}$ ág szabad maradjon.' },
          ],
        },
        explain: `Ellenőrzés: $\\texttt{00}$, $\\texttt{01}$ 0-val, a többi 1-gyel kezdődik; a $\\texttt{100}$, $\\texttt{101}$, $\\texttt{110}$ egyike sem eleje a $\\texttt{111}$-gyel kezdődő 5 bites szavaknak; az 5 bites szavak különböznek. Mind a 36 pár rendben: a kód prefix.

Sok helyes kód van: pl. a hallgatói $\\texttt{00, 11, 100, 101, 011, 01000, 01001, 01010, 01011}$ is jó (azonos alakú fa, más 0/1 címkézés).`,
      },
    ],
    summary: `- a) $K=\\dfrac{8+6+4}{16}=\\dfrac{18}{16}=1{,}125>1$: a Kraft–McMillan-egyenlőtlenség nem teljesül → **nem** készíthető egyértelműen megfejthető kód (McMillan).
- b) $K=\\dfrac{16+12+4}{32}=1$ → létezik prefix kód, és teljes. Például: $\\texttt{00, 01, 100, 101, 110, 11100, 11101, 11110, 11111}$.

**Csapdák:** a kitevő negatív ($2^{-l_i}$); a „nem lehet egyértelműen megfejthető” következtetéshez McMillan tétele kell, nem csak Kraft; szerkesztésnél a rövid szavak ne legyenek a hosszabbak elejei (hagyd szabadon az ágat a hosszú szavaknak).`,
  },
]
