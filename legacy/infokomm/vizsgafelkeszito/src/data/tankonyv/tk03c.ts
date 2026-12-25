import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema03.tex, 25–35. feladat (számok Pythonnal újraellenőrizve)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 25
  {
    id: 'tk03_25',
    exam: 'TK 3.25',
    topic: 'tk03',
    title: 'Kraft és McMillan, entrópia tíz kódszóhosszból',
    statement: `Egy (szimbólumonként kódolt) forrás legtömörebb bináris kódjában a kódszavak hossza rendre 2, 3, 3, 3, 3, 4, 4, 4, 5, 5.

- a) Lehet-e ez a kód egyértelműen megfejthető kód?
- b) Mekkora a forrás entrópiája, ha tudjuk, hogy egyenlő a kód átlagos szóhosszúságával?`,
    source: 'Tankönyv 3. fejezet, 25. feladat · 2021.02.22. gyakorlat, 1. példa',
    start: `Csak hosszak vannak megadva, kódszavak nincsenek. Az a) kérdés tehát a **Kraft–McMillan-feltételre** vezet: létezik-e ilyen hosszakkal egyértelműen megfejthető kód?

- a) Csoportosítsd a hosszakat (hány 2, 3, 4, 5 bites szó van), és összegezd a $2^{-l_i}$ tagokat.
- b) Valószínűségek nincsenek megadva, de a $\\bar L=H$ egyenlőség csak akkor állhat fenn, ha minden szó **ideális hosszú**. Ebből visszafejted a $p_i$-ket, és utána már számolható az entrópia.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'a) Melyik feltétel dönti el, hogy adott hosszakkal készíthető-e egyértelműen megfejthető kód?',
        hints: ['Nincsenek kódszavak, csak hosszak. Olyan feltétel kell, ami csak a hosszakon múlik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A Kraft–McMillan-összeg: $\\sum_i 2^{-l_i}\\le 1$', correct: true },
            { text: 'A prefixfeltétel: egyik szó sem eleje a másiknak', why: 'Ez egy **konkrét** kódra vonatkozik. Itt nincsenek kódszavak, csak hosszak, így ezt nem lehet ellenőrizni.' },
            { text: 'A forráskódolási tétel: $\\bar L\\ge H$', why: 'Ez az átlagos hossz alsó korlátja, a valószínűségekhez kell. Arról nem dönt, hogy a hosszakkal létezik-e megfejthető kód.' },
            { text: 'A hosszak összege legfeljebb $2^{l_{\\max}}$', why: 'Nincs ilyen tétel. A feltétel a $2^{-l_i}$ tagok összegére szól.' },
          ],
        },
        explain: 'McMillan: egyértelműen megfejthető kódnál $\\sum_i2^{-l_i}\\le1$. Kraft: ha ez teljesül, akkor prefix kód is készíthető. A két tétel együtt csak a hosszaktól függő, szükséges és elégséges feltételt ad.',
      },
      {
        id: 'kraft',
        prompt: 'a) Mekkora a Kraft-összeg, $\\sum_i 2^{-l_i}$?',
        hints: [
          'Csoportosíts: egy 2 bites, négy 3 bites, három 4 bites és két 5 bites szó van.',
          '$2^{-2}+4\\cdot2^{-3}+3\\cdot2^{-4}+2\\cdot2^{-5}$',
        ],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.46875, unit: '' }, msg: 'Minden hosszt csak egyszer vettél. A tagokat a **darabszámmal** is szorozni kell: négy 3 bites, három 4 bites, két 5 bites szó van.' },
        ],
        explain: `**Képlet:** $K=\\sum_i 2^{-l_i}$

**Behelyettesítés:** $K=2^{-2}+4\\cdot2^{-3}+3\\cdot2^{-4}+2\\cdot2^{-5}$

**Számolva:** $K=0{,}25+0{,}5+0{,}1875+0{,}0625=1$

Az összeg pontosan 1, tehát a feltétel (egyenlőséggel) teljesül.`,
      },
      {
        id: 'lehet',
        prompt: 'a) Lehet-e ez a kód egyértelműen megfejthető? (igen / nem)',
        hints: ['$K\\le1$ teljesül? Ha igen, Kraft szerint létezik ilyen hosszú prefix kód.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A Kraft-összeg pontosan 1, ez nem sérti a $K\\le1$ feltételt. Ilyen hosszakkal létezik prefix (így egyértelműen megfejthető) kód.' }],
        explain: '**Lehet.** A feltétel a hosszakról szól, nem egy konkrét kódról: ilyen hosszú szavakból rossz kód is készíthető, ezért a pontos válasz az, hogy *lehet*.',
      },
      {
        id: 'p_kepl',
        prompt: 'b) Ha $\\bar L=H$, hogyan kapod meg a $p_i$ valószínűségeket a hosszakból?',
        hints: ['$\\bar L=H$ csak akkor, ha minden szó ideális hosszú: $l_i=\\log_2(1/p_i)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$p_i=2^{-l_i}$', correct: true },
            { text: '$p_i=l_i/\\sum_k l_k$', why: 'A hosszak arányában nem lehet valószínűséget osztani: a hosszabb szó **ritkább** szimbólumhoz tartozik, nem gyakoribbhoz.' },
            { text: '$p_i=1/10$ mindegyikre', why: 'Egyenlő valószínűségnél minden szó egyforma hosszú lenne. Itt a hosszak különböznek.' },
            { text: '$p_i=1/l_i$', why: 'Ezek összege nem 1, és nem is adja a $\\bar L=H$ egyenlőséget. Az ideális hossz $l_i=\\log_2(1/p_i)$.' },
          ],
        },
        explain: '$\\bar L=H$ $\\Rightarrow$ $l_i=\\log_2\\dfrac1{p_i}$ $\\Rightarrow$ $p_i=2^{-l_i}$. Az a) miatt ezek összege éppen 1, tehát valódi eloszlást kapunk.',
      },
      {
        id: 'p3',
        prompt: 'b) Mekkora egy 3 bites kódszóhoz tartozó szimbólum valószínűsége?',
        hints: ['$p_i=2^{-l_i}$, $l_i=3$.'],
        expected: { kind: 'number', value: 0.125, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.1, unit: '' }, msg: 'Ez az egyenletes eloszlás (1/10). A $\\bar L=H$ feltételből $p_i=2^{-l_i}=2^{-3}$.' }],
        explain: '**Képlet:** $p_i=2^{-l_i}$. **Behelyettesítés:** $l_i\\mapsto3$. **Számolva:** $p=1/8=0{,}125$. A többi: $1/4$, $1/16$, $1/32$.',
      },
      {
        id: 'H',
        prompt: 'b) Mekkora a forrás entrópiája?',
        hints: [
          '$H=\\sum_i p_i\\log_2(1/p_i)=\\sum_i p_i l_i=\\bar L$.',
          '$H=2\\cdot\\tfrac14+4\\cdot3\\cdot\\tfrac18+3\\cdot4\\cdot\\tfrac1{16}+2\\cdot5\\cdot\\tfrac1{32}$',
        ],
        expected: { kind: 'number', value: 3.0625, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3.6, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga (36/10). A hosszakat a **saját valószínűségükkel** kell súlyozni: $\\sum p_il_i$.' },
          { when: { kind: 'number', value: 3.3219, unit: 'bit' }, msg: 'Ez $\\log_2 10$, az egyenletes eloszlás entrópiája. Itt a valószínűségek $2^{-l_i}$, nem egyformák.' },
        ],
        explain: `**Képlet:** $H=\\bar L=\\sum_i p_i l_i$, $p_i=2^{-l_i}$

**Behelyettesítés:** $H=2\\cdot\\tfrac14+4\\cdot3\\cdot\\tfrac18+3\\cdot4\\cdot\\tfrac1{16}+2\\cdot5\\cdot\\tfrac1{32}$

**Számolva:** $H=0{,}5+1{,}5+0{,}75+0{,}3125=3{,}0625\\ \\mathrm{bit}$

Ez egyben a kód átlagos hossza is.`,
      },
    ],
    summary: `- a) $\\sum2^{-l_i}=1\\le1$, tehát **lehet** egyértelműen megfejthető (sőt prefix) kód.
- b) $p_i=2^{-l_i}$, így $H=\\bar L=3{,}0625\\ \\mathrm{bit}$.

**Csapda:** a feltétel a hosszakról szól, nem a kódról, ezért a válasz *lehet*, nem *biztosan az*. A Kraft-összegben a darabszámokat ne felejtsd.`,
  },
  // ------------------------------------------------------------------ 26
  {
    id: 'tk03_26',
    exam: 'TK 3.26',
    topic: 'tk03',
    title: 'Shannon-kód szerkesztése és javítása',
    statement: 'Egy forrás hat szimbólumának valószínűsége 0,4, 0,25, 0,12, 0,1, 0,08 és 0,05. Szerkesszünk Shannon-kódot! Mekkora az átlagos kódszóhossz és az entrópia? Javítható-e a kód?',
    source: 'Tankönyv 3. fejezet, 26. feladat · 2021.02.22. gyakorlat, 2. példa (rekonstruált szöveg)',
    start: `A Shannon-kód receptje soronként:

- a valószínűségek csökkenő sorrendben (itt már azok);
- hossz: $l_i=\\lceil\\log_2(1/p_i)\\rceil$ (felfelé kerekítve);
- $F_i$ = az **előző** szimbólumok valószínűségeinek összege;
- $F_i$ kettes számrendszerbeli törtjének első $l_i$ jegye a kódszó (csonkolás, nem kerekítés).

Készíts táblázatot ($p_i$, $l_i$, $F_i$, kódszó), utána jön $\\bar L$ és $H$. A javításnál azt nézd, melyik szó végéről hagyható el bit úgy, hogy a kód prefix maradjon.`,
    steps: [
      {
        id: 'l1',
        prompt: 'Milyen hosszú az első ($p_1=0{,}4$) szimbólum kódszava?',
        hints: ['$l_i=\\lceil\\log_2(1/p_i)\\rceil$', '$\\log_2(1/0{,}4)=\\log_2 2{,}5\\approx1{,}32$'],
        expected: { kind: 'number', value: 2, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: 'bit' }, msg: 'Lefelé kerekítettél. A Shannon-kódban **felfelé** kell kerekíteni: $\\lceil1{,}32\\rceil=2$.' }],
        explain: '**Képlet:** $l_1=\\lceil\\log_2(1/p_1)\\rceil$. **Behelyettesítés:** $p_1\\mapsto0{,}4$. **Számolva:** $\\lceil1{,}32\\rceil=2$ bit.',
      },
      {
        id: 'l3',
        prompt: 'Milyen hosszú a harmadik ($p_3=0{,}12$) szimbólum kódszava?',
        hints: ['$\\log_2(1/0{,}12)=\\lg(8{,}33)/0{,}301\\approx3{,}06$'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'A 3,06-ot a szokásos módon kerekítetted. A Shannon-kódban mindig **felfelé** kerekítünk, különben a Kraft-feltétel sérülhet.' }],
        explain: '**Képlet:** $l_3=\\lceil\\log_2(1/0{,}12)\\rceil$. **Számolva:** $\\lceil3{,}06\\rceil=4$ bit. Az összes hossz: 2, 2, 4, 4, 4, 5.',
      },
      {
        id: 'F3',
        prompt: 'Mekkora a harmadik szimbólumhoz tartozó $F_3$ összeg?',
        hints: ['$F_i=\\sum_{k<i}p_k$, csak az **előző** szimbólumok.', '$F_3=0{,}4+0{,}25$'],
        expected: { kind: 'number', value: 0.65, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.77, unit: '' }, msg: 'A saját valószínűségét is hozzáadtad. $F_i$ csak az **előtte** álló szimbólumok összege.' }],
        explain: '**Képlet:** $F_3=p_1+p_2$. **Behelyettesítés:** $0{,}4+0{,}25$. **Számolva:** $F_3=0{,}65$. (Az első szimbólumnál $F_1=0$.)',
      },
      {
        id: 'kod3',
        prompt: 'Mi a harmadik szimbólum kódszava? (bitsorozat)',
        hints: [
          'Váltsd át a 0,65-öt kettes törtbe: szorozz ismételten 2-vel, és írd le az egészrészeket.',
          '$0{,}65\\to1{,}3$, $0{,}3\\to0{,}6$, $0{,}6\\to1{,}2$, $0{,}2\\to0{,}4$. Ebből az első $l_3=4$ jegy kell.',
        ],
        expected: { kind: 'term', accept: ['1010'] },
        mistakes: [{ when: { kind: 'term', accept: ['101'] }, msg: 'Csak 3 jegyet írtál. A hossz $l_3=4$, tehát a kettes tört első **négy** jegye kell.' }],
        explain: '$F_3=0{,}65=0{,}1010\\ldots_2$, az első 4 jegy: **1010**. Csonkolunk, nem kerekítünk: a további jegyeket egyszerűen elhagyjuk.',
      },
      {
        id: 'kod6',
        prompt: 'Mi az utolsó ($p_6=0{,}05$, $F_6=0{,}95$) szimbólum kódszava?',
        hints: [
          '$l_6=\\lceil\\log_2 20\\rceil=\\lceil4{,}32\\rceil$',
          '$0{,}95\\to1{,}9\\to1{,}8\\to1{,}6\\to1{,}2\\to0{,}4$: az egészrészek sorban.',
        ],
        expected: { kind: 'term', accept: ['11110'] },
        mistakes: [{ when: { kind: 'term', accept: ['1111'] }, msg: 'A hossz $l_6=\\lceil4{,}32\\rceil=5$, tehát öt jegy kell: a 0,95 kettes törtjének 5. jegye 0.' }],
        explain: `$l_6=5$, $F_6=0{,}95=0{,}11110\\ldots_2$ → **11110**. A teljes kód:

| $p_i$ | 0,4 | 0,25 | 0,12 | 0,1 | 0,08 | 0,05 |
|---|---|---|---|---|---|---|
| $l_i$ | 2 | 2 | 4 | 4 | 4 | 5 |
| $F_i$ | 0 | 0,4 | 0,65 | 0,77 | 0,87 | 0,95 |
| kódszó | 00 | 01 | 1010 | 1100 | 1101 | 11110 |`,
      },
      {
        id: 'L',
        prompt: 'Mekkora a Shannon-kód átlagos kódszóhossza?',
        hints: ['$\\bar L=\\sum_i p_i l_i$', '$0{,}4\\cdot2+0{,}25\\cdot2+0{,}12\\cdot4+0{,}1\\cdot4+0{,}08\\cdot4+0{,}05\\cdot5$'],
        expected: { kind: 'number', value: 2.75, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3.5, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga (21/6). Minden hosszt a saját valószínűségével kell súlyozni.' },
          { when: { kind: 'number', value: 2.35, unit: 'bit' }, msg: 'Ez már a **javított** kód átlagos hossza. Itt még az eredeti Shannon-kódé kell (2, 2, 4, 4, 4, 5 hosszakkal).' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_i p_il_i$

**Behelyettesítés:** $0{,}4\\cdot2+0{,}25\\cdot2+0{,}12\\cdot4+0{,}1\\cdot4+0{,}08\\cdot4+0{,}05\\cdot5$

**Számolva:** $\\bar L=0{,}8+0{,}5+0{,}48+0{,}4+0{,}32+0{,}25=2{,}75\\ \\mathrm{bit}$`,
      },
      {
        id: 'H',
        prompt: 'Mekkora a forrás entrópiája?',
        hints: ['$H=\\sum_i p_i\\log_2(1/p_i)$', 'Kézzel: $\\log_2x=\\lg x/0{,}301$. A tagok: $0{,}529+0{,}5+0{,}367+0{,}332+0{,}292+0{,}216$.'],
        expected: { kind: 'number', value: 2.236, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 2.585, unit: 'bit' }, msg: 'Ez $\\log_2 6$, az egyenletes eloszlás entrópiája (a maximum). Itt a valószínűségek különböznek.' }],
        explain: `**Képlet:** $H=\\sum_i p_i\\log_2\\dfrac1{p_i}$

**Számolva:** $H\\approx2{,}236\\ \\mathrm{bit}$

A Shannon-kód $\\bar L=2{,}75$ bitje a felfelé kerekítés miatt az entrópia fölött van, de egy bitnél kevesebbel ($H\\le\\bar L<H+1$).`,
      },
      {
        id: 'javit',
        prompt: 'Javítható-e a kód, és hogyan?',
        hints: ['Nézd a négy ritka szimbólum kódszavát (1010, 1100, 1101, 11110). Mind 1-gyel kezdődik. Hány 3 bites, 1-gyel kezdődő szó van?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen: a ritka négy szó lehet 100, 101, 110, 111', correct: true },
            { text: 'Nem: a Shannon-kód mindig optimális', why: 'A Shannon-kód csak a $\\bar L<H+1$ korlátot garantálja, optimális nem feltétlenül. Itt a felesleges végbitek elhagyhatók.' },
            { text: 'Igen: a 11110 helyett elég az 1111', why: 'Ez csak egy szót rövidít egy bittel (0,05-öt nyer). Ennél sokkal több is elhagyható: a négy ritka szónak elég 3 bit.' },
            { text: 'Nem: az utolsó szó rövidítése sértené a Kraft-feltételt', why: 'A Kraft-összeg itt jóval 1 alatt van, van hely rövidebb szavaknak. A 00, 01, 100, 101, 110, 111 kódra pont 1.' },
          ],
        },
        explain: 'A felesleges utolsó bitek elhagyhatók, amíg a kód prefix marad. A négy ritka szimbólumnak elég a négy 1-gyel kezdődő 3 bites szó: **00, 01, 100, 101, 110, 111**.',
      },
      {
        id: 'Ljav',
        prompt: 'Mekkora a javított kód (00, 01, 100, 101, 110, 111) átlagos hossza?',
        hints: ['$\\bar L=(0{,}4+0{,}25)\\cdot2+(0{,}12+0{,}1+0{,}08+0{,}05)\\cdot3$'],
        expected: { kind: 'number', value: 2.35, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 2.3, unit: 'bit' }, msg: 'Ez a **Huffman-kódé** (0, 10, 1100, 1101, 1110, 1111). A kézzel javított kód hosszai 2, 2, 3, 3, 3, 3.' }],
        explain: `**Behelyettesítés:** $\\bar L=0{,}65\\cdot2+0{,}35\\cdot3$

**Számolva:** $\\bar L=1{,}3+1{,}05=2{,}35\\ \\mathrm{bit}$

Kiegészítés: a Huffman-eljárás még jobbat ad (2,30 bit), tehát a kézi rövidítés nem garantál optimumot.`,
      },
    ],
    summary: `| | kód | $\\bar L$ |
|---|---|---|
| Shannon | 00, 01, 1010, 1100, 1101, 11110 | 2,75 bit |
| javított | 00, 01, 100, 101, 110, 111 | 2,35 bit |
| Huffman | 0, 10, 1100, 1101, 1110, 1111 | 2,30 bit |

$H=2{,}236$ bit. **Csapda:** a hossz felfelé kerekítés; a tört jegyeit csonkolni kell, nem kerekíteni; $F_i$-ben csak az előző szimbólumok vannak.`,
  },
  // ------------------------------------------------------------------ 27
  {
    id: 'tk03_27',
    exam: 'TK 3.27',
    topic: 'tk03',
    title: 'Felezéses (Shannon–Fano) kód hét szimbólumra',
    statement: 'Szerkesszünk felezéses kódot az $a_1,\\ldots,a_7$ szimbólumokra, amelyek valószínűsége rendre 0,2, 0,2, 0,19, 0,12, 0,11, 0,09 és 0,09! Számítsuk ki az átlagos kódszóhosszat és az entrópiát!',
    source: 'Tankönyv 3. fejezet, 27. feladat · 2021.02.22. gyakorlat, Shannon–Fano-példa',
    start: `A felezéses (Fano-) kód felülről lefelé épít fát: a csökkenő sorba rendezett listát ott vágod ketté, ahol a két rész összege a **legközelebb** van egymáshoz. Az egyik rész 0-t, a másik 1-et kap, és ezt ismétled, amíg minden csoport egyelemű.

Előbb az első vágást keresd meg (próbáld ki a lehetséges helyeket), utána a két részt külön bontsd tovább. Végül $\\bar L=\\sum p_il_i$ és $H=\\sum p_i\\log_2(1/p_i)$.`,
    steps: [
      {
        id: 'vagas1',
        prompt: 'Hol van az első vágás?',
        hints: ['Számold ki a részösszegeket: 2 elem után 0,4 | 0,6; 3 elem után ? | ?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a_1,a_2,a_3$ | $a_4\\ldots a_7$ (0,59 | 0,41)', correct: true },
            { text: '$a_1,a_2$ | $a_3\\ldots a_7$ (0,40 | 0,60)', why: 'A 0,4 és 0,6 különbsége 0,2, a három elem utáni vágásé csak 0,18. Az utóbbi van közelebb a felezéshez.' },
            { text: '$a_1$ | $a_2\\ldots a_7$ (0,20 | 0,80)', why: 'Ez nagyon messze van a felezéstől. A két rész összege legyen minél közelebb a 0,5-höz.' },
            { text: '$a_1\\ldots a_4$ | $a_5\\ldots a_7$ (0,71 | 0,29)', why: 'Itt a különbség 0,42, ez rosszabb, mint a három elem utáni vágás (0,18).' },
          ],
        },
        explain: '2 elem után $0{,}4$ | $0{,}6$ (eltérés 0,2), 3 elem után $0{,}59$ | $0{,}41$ (eltérés 0,18). A második van közelebb a felezéshez: $\\{a_1,a_2,a_3\\}\\to0$, $\\{a_4,\\ldots,a_7\\}\\to1$.',
      },
      {
        id: 'a1',
        prompt: 'Mi az $a_1$ kódszava? (a 0,59-es csoportot is a legjobb felezéssel bontsd)',
        hints: ['A $\\{0{,}2;\\ 0{,}2;\\ 0{,}19\\}$ csoport: $0{,}2$ | $0{,}39$ vagy $0{,}4$ | $0{,}19$? Melyik egyenletesebb?'],
        expected: { kind: 'term', accept: ['00'] },
        mistakes: [{ when: { kind: 'term', accept: ['0'] }, msg: 'Az első vágás után $a_1$ még egy háromelemű csoportban van, ezért kell még legalább egy bit.' }],
        explain: 'A 0,59-es csoport legjobb bontása $0{,}2$ | $0{,}39$ (eltérés 0,19, szemben a $0{,}4$ | $0{,}19$ 0,21-ével). Így $a_1$ egyedül marad: **00**, a $\\{a_2,a_3\\}$ pár pedig 01-gyel kezdődik.',
      },
      {
        id: 'a3',
        prompt: 'Mi az $a_3$ kódszava?',
        hints: ['A $\\{a_2,a_3\\}$ csoport kódja 01…, ezt még egyszer ketté kell vágni.'],
        expected: { kind: 'term', accept: ['011'] },
        mistakes: [{ when: { kind: 'term', accept: ['01'] }, msg: 'A 01 még két szimbólumé ($a_2$ és $a_3$), egy újabb bit választja szét őket: $a_2=010$, $a_3=011$.' }],
        explain: '$a_2=010$, $a_3=011$. A felső ág tehát: 00, 010, 011.',
      },
      {
        id: 'also',
        prompt: 'Add meg $a_4,a_5,a_6,a_7$ kódszavait (vesszővel elválasztva)!',
        hints: ['Az 1-es ág: $\\{0{,}12;\\ 0{,}11;\\ 0{,}09;\\ 0{,}09\\}$, összeg 0,41. Felezés: $0{,}23$ | $0{,}18$, aztán mindkét pár szétválik.'],
        expected: { kind: 'set', items: [['100'], ['101'], ['110'], ['111']] },
        explain: `Vágás: $\\{a_4,a_5\\}=0{,}23\\to10$, $\\{a_6,a_7\\}=0{,}18\\to11$, majd mindkét pár szétválik.

| $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $a_6$ | $a_7$ |
|---|---|---|---|---|---|---|
| 00 | 010 | 011 | 100 | 101 | 110 | 111 |`,
      },
      {
        id: 'L',
        prompt: 'Mekkora az átlagos kódszóhossz?',
        hints: ['Csak $a_1$ szava kétbites, a többi hat hárombites.', '$\\bar L=2\\cdot0{,}2+3\\cdot0{,}8$'],
        expected: { kind: 'number', value: 2.8, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.857, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga (20/7). A hosszakat a valószínűségekkel kell súlyozni.' },
          { when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Nem minden szó 3 bites: $a_1$ szava (00) csak 2 bites.' },
        ],
        explain: '**Képlet:** $\\bar L=\\sum p_il_i$. **Behelyettesítés:** $2\\cdot0{,}2+3\\cdot(1-0{,}2)$. **Számolva:** $\\bar L=0{,}4+2{,}4=2{,}80\\ \\mathrm{bit}$.',
      },
      {
        id: 'H',
        prompt: 'Mekkora a forrás entrópiája?',
        hints: [
          '$H=\\sum p_i\\log_2(1/p_i)$; az egyforma valószínűségeket vond össze.',
          '$2\\cdot0{,}2\\log_2 5+0{,}19\\log_2\\tfrac1{0{,}19}+0{,}12\\log_2\\tfrac1{0{,}12}+0{,}11\\log_2\\tfrac1{0{,}11}+2\\cdot0{,}09\\log_2\\tfrac1{0{,}09}$',
        ],
        expected: { kind: 'number', value: 2.727, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.76, unit: 'bit' }, msg: 'A felvétel tábláján ez áll, de hibás. Számold újra tagonként: $0{,}929+0{,}455+0{,}367+0{,}350+0{,}625$.' },
          { when: { kind: 'number', value: 2.807, unit: 'bit' }, msg: 'Ez $\\log_2 7$, az egyenletes eloszlás entrópiája. Itt a valószínűségek különböznek.' },
        ],
        explain: `**Képlet:** $H=\\sum_ip_i\\log_2\\dfrac1{p_i}$

**Behelyettesítés:** tagonként $0{,}929$ ($a_1,a_2$), $0{,}455$ ($a_3$), $0{,}367$ ($a_4$), $0{,}350$ ($a_5$), $0{,}625$ ($a_6,a_7$)

**Számolva:** $H=2{,}727\\ \\mathrm{bit}$ (a felvétel 2,76-ja hibás)`,
      },
      {
        id: 'optimalis',
        prompt: 'Optimális-e ez a felezéses kód?',
        hints: ['Szerkessz Huffman-kódot ugyanerre a forrásra, és hasonlítsd össze az átlagos hosszakat.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a Huffman-kód 2,78 bitet ad, ez kevesebb', correct: true },
            { text: 'Igen: a felezéses kód mindig optimális', why: 'A felezéses (Fano-) kód jó, de nem mindig optimális. Optimumot a Huffman-eljárás garantál; itt az 2,78 bitet ad.' },
            { text: 'Igen, mert $\\bar L-H<1$ bit', why: 'Ez minden jó kódra teljesül, nem az optimalitás jele. Optimális az, aminél kisebb átlagos hosszú prefix kód nincs.' },
            { text: 'Nem: az optimum az entrópia, 2,727 bit', why: 'Az entrópia elvi alsó határ, szimbólumonkénti kóddal itt nem érhető el (a $p_i$-k nem 2-hatványok). A valós optimum a Huffman-kód 2,78 bitje.' },
          ],
        },
        explain: 'A Huffman-kód $\\bar L=2{,}78\\ \\mathrm{bit}$, a felezéses $2{,}80$. A felezéses kód tehát itt **nem optimális**, bár nagyon közel van hozzá.',
      },
    ],
    summary: `| $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $a_6$ | $a_7$ |
|---|---|---|---|---|---|---|
| 00 | 010 | 011 | 100 | 101 | 110 | 111 |

$\\bar L=2{,}80$ bit, $H=2{,}727$ bit (Huffman: 2,78 bit). **Csapda:** az első vágás három elem után van (0,59 | 0,41), nem kettő után; a felvétel $H=2{,}76$ értéke hibás.`,
  },
  // ------------------------------------------------------------------ 28
  {
    id: 'tk03_28',
    exam: 'TK 3.28',
    topic: 'tk03',
    title: 'Huffman-kód hat szimbólumra',
    statement: 'Az $a_1,\\ldots,a_6$ forrásszimbólumok valószínűsége rendre 7, 8, 10, 15, 20 és 40 százalék. Szerkesszünk Huffman-kódot!',
    source: 'Tankönyv 3. fejezet, 28. feladat · 2021.02.22. gyakorlat, Huffman-példa',
    start: `A Huffman-eljárás alulról épít fát: mindig a **két legkisebb** valószínűséget vonod össze egy új elemmé, aztán újrarendezed a listát, és ismétled, amíg egyetlen 100 %-os elem marad.

Dolgozz százalékban. A kódszavakat a gyökértől olvasod le (minden elágazásnál az egyik él 0, a másik 1). Hasznos trükk: az átlagos hossz az összevont elemek valószínűségeinek összege.`,
    steps: [
      {
        id: 'elso',
        prompt: 'Melyik két elemet vonod össze először?',
        hints: ['Mindig a két legkisebbet.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a_1$ és $a_2$: $7+8=15\\,\\%$', correct: true },
            { text: '$a_5$ és $a_6$: $20+40=60\\,\\%$', why: 'Fordítva: a Huffman-eljárás a két **legkisebbet** vonja össze, hogy a ritka szimbólumok kapják a hosszú szavakat.' },
            { text: '$a_1$ és $a_6$: $7+40=47\\,\\%$', why: 'Ez a felezéses gondolkodás lenne (kiegyenlítés). A Huffman mindig a két legkisebbet vonja össze.' },
            { text: '$a_3$ és $a_4$: $10+15=25\\,\\%$', why: 'Ez a második lépés lesz. Először a 7 és a 8 a két legkisebb.' },
          ],
        },
        explain: 'A két legkisebb a 7 % és a 8 %: összegük 15 %. Az új lista: 10, 15, 15, 20, 40.',
      },
      {
        id: 'masodik',
        prompt: 'Az első összevonás után a lista 10, 15, 15, 20, 40 %. Mekkora a második összevont elem?',
        hints: ['A két legkisebb: a 10 és az egyik 15 (mindegy, melyik).'],
        expected: { kind: 'number', value: 25, unit: '%', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 30, unit: '%' }, msg: 'A két 15-öst vontad össze, de a legkisebb elem a 10 %. A két legkisebb: 10 és 15.' }],
        explain: '$10+15=25\\,\\%$. A tankönyvi fában a 10 % ($a_3$) az előbb kapott 15 %-os csomóponttal vonódik össze; az átlagos hossz ugyanaz lenne, ha az $a_4$-gyel.',
      },
      {
        id: 'harmadik',
        prompt: 'A lista most 15, 20, 25, 40 %. Mekkora a harmadik összevont elem?',
        hints: ['Ismét a két legkisebb.'],
        expected: { kind: 'number', value: 35, unit: '%', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 40, unit: '%' }, msg: 'A 25 %-ot vontad össze a 15-tel, de a 20 % kisebb a 25-nél. A két legkisebb: 15 és 20.' }],
        explain: '$15+20=35\\,\\%$, majd $25+35=60\\,\\%$, végül $40+60=100\\,\\%$.',
      },
      {
        id: 'l6',
        prompt: 'Hány bites az $a_6$ (40 %) kódszava?',
        hints: ['Az $a_6$ csak a legutolsó összevonásban vesz részt ($40+60$).'],
        expected: { kind: 'number', value: 1, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Az $a_6$ közvetlenül a gyökér alatt van, egyetlen él vezet hozzá: 1 bit (pl. 0).' }],
        explain: 'Az $a_6$ egyetlen él a gyökértől: kódszava például **0**. A többi szó 1-gyel kezdődik.',
      },
      {
        id: 'l1',
        prompt: 'Hány bites az $a_1$ (7 %) kódszava?',
        hints: ['Számold meg, hány összevonásban vesz részt $a_1$: 15, 25, 60, 100.'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Az $a_1$ négy összevonásban vesz részt (15, 25, 60, 100), mindegyik egy bitet ad hozzá.' }],
        explain: `$a_1$ négy összevonásban vesz részt, ezért 4 bites. A tankönyvi fa kódjai:

| $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $a_6$ |
|---|---|---|---|---|---|
| 1010 | 1011 | 100 | 110 | 111 | 0 |`,
      },
      {
        id: 'L',
        prompt: 'Mekkora az átlagos kódszóhossz?',
        hints: [
          '$\\bar L=\\sum p_il_i$, a hosszak 4, 4, 3, 3, 3, 1.',
          'Rövidebben: az összevont elemek összege $0{,}15+0{,}25+0{,}35+0{,}60+1$.',
        ],
        expected: { kind: 'number', value: 2.35, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga (18/6). Súlyozni kell a valószínűségekkel: a gyakori $a_6$ csak 1 bit.' }],
        explain: `**Képlet:** $\\bar L=\\sum_ip_il_i$

**Behelyettesítés:** $0{,}07\\cdot4+0{,}08\\cdot4+0{,}10\\cdot3+0{,}15\\cdot3+0{,}20\\cdot3+0{,}40\\cdot1$

**Számolva:** $\\bar L=2{,}35\\ \\mathrm{bit}$ (ugyanennyi az összevont elemek összege: $0{,}15+0{,}25+0{,}35+0{,}6+1$)`,
      },
      {
        id: 'miert',
        prompt: 'Miért adja az összevont elemek valószínűségeinek összege az átlagos hosszt?',
        hints: ['Mi történik a kódszavakkal egy összevonásnál?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Minden összevonás az alatta lévő szavakat 1 bittel hosszabbítja', correct: true },
            { text: 'Mert az összevont elemek összege mindig az entrópia', why: 'Nem az entrópiát kapjuk (az itt 2,296 bit), hanem az átlagos hosszt.' },
            { text: 'Mert minden csomópont egy kódszó', why: 'A belső csomópontok nem kódszavak (prefix kódban a szavak a levelek). A csomópontok azt számolják, hány bit esik a levelekre.' },
            { text: 'Ez csak véletlen egyezés ennél a forrásnál', why: 'Nem véletlen: minden összevonás egy bitet ad az alatta lévő szimbólumok mindegyikéhez, súlyuk összegével.' },
          ],
        },
        explain: 'Egy összevont csomópont minden alatta lévő levél kódszavához egy bitet ad. Ennek várható értékhez való járuléka éppen az alatta lévő valószínűségek összege, a csomópont értéke. Összegezve: $\\bar L$.',
      },
      {
        id: 'H',
        prompt: 'Kiegészítés: mekkora a forrás entrópiája?',
        hints: ['$H=\\sum p_i\\log_2(1/p_i)$, hat tag.'],
        expected: { kind: 'number', value: 2.296, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 2.585, unit: 'bit' }, msg: 'Ez $\\log_2 6$, az egyenletes eloszlásé. Itt a valószínűségek különbözők.' }],
        explain: '**Képlet:** $H=\\sum_ip_i\\log_2(1/p_i)$. **Számolva:** $H\\approx2{,}296\\ \\mathrm{bit}$. A Huffman-kód $2{,}35$ bitje csak 0,054 bittel van fölötte.',
      },
    ],
    summary: `| $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ | $a_6$ |
|---|---|---|---|---|---|
| 7 % | 8 % | 10 % | 15 % | 20 % | 40 % |
| 1010 | 1011 | 100 | 110 | 111 | 0 |

Összevonások: 15, 25, 35, 60, 100 → $\\bar L=2{,}35$ bit, $H=2{,}296$ bit. **Csapda:** minden lépés után újrarendezni, és mindig a két legkisebbet összevonni.`,
  },
  // ------------------------------------------------------------------ 29
  {
    id: 'tk03_29',
    exam: 'TK 3.29',
    topic: 'tk03',
    title: 'Pistike kódja: jellegzetes ZH-példa',
    statement: `Egy diszkrét, emlékezetnélküli, véletlen forrás szimbólumait a $P=\\{0{,}5;\\ 0{,}25;\\ 0{,}15;\\ 0{,}1\\}$ valószínűségeloszlás szerint szolgáltatja. Pistike alkot egy kódot, amelyben a kódszavak a szimbólumok fenti sorrendjében a következőek: (01), (10), (011), (1011).

- a) Egyértelműen dekódolható-e a fenti kód? Indokolja válaszát!
- b) A fenti kódhosszúságokkal lehet-e prefixmentes kódot konstruálni?
- c) Határozza meg a várható kódszóhosszat! Milyen messze esik ez az érték a tömöríthetőség elvi alsó határától? (Adja meg az eltérést %-ban!)`,
    source: 'Tankönyv 3. fejezet, 29. feladat · 2021.02.22. gyakorlat, jellegzetes ZH-példa',
    start: `Jelöld a szimbólumokat A, B, C, D betűvel (01, 10, 011, 1011).

- a) Egy konkrét kód cáfolatához **egyetlen** kétféleképpen bontható bitsorozat elég. Keress ilyet: a 01 eleje a 011-nek, a 011 vége (11) pedig a 1011 eleje is lehet…
- b) Ez már nem Pistike kódjáról, hanem a **hosszakról** szól: Kraft-összeg.
- c) $\\bar L=\\sum p_il_i$, az elvi alsó határ az entrópia; az eltérést az entrópiához viszonyítod.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Egyértelműen dekódolható-e Pistike kódja?',
        hints: ['Próbáld meg a 011011 sorozatot kétféleképpen felbontani.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: van kétféleképpen bontható bitsorozat', correct: true },
            { text: 'Igen, mert a Kraft-összeg kisebb 1-nél', why: 'A Kraft-összeg csak azt mondja meg, hogy ilyen **hosszakkal létezik** jó kód. Egy konkrét kód lehet ettől még rossz.' },
            { text: 'Igen, mert minden kódszó különböző', why: 'A különböző kódszavak nem elegek: a kódszavak egymás után írva összemosódhatnak.' },
            { text: 'Nem, mert a 01 a 011 eleje, és ez már kizárja', why: 'A prefixfeltétel megsértése önmagában nem zárja ki az egyértelmű dekódolhatóságot (pl. 1, 10, 100 egyértelmű). Ellenpélda kell.' },
          ],
        },
        explain: '$011011=\\underbrace{01}_{A}\\,\\underbrace{1011}_{D}=\\underbrace{011}_{C}\\,\\underbrace{011}_{C}$. Egyetlen ilyen sorozat elég a cáfolathoz: a kód **nem** egyértelműen dekódolható.',
      },
      {
        id: 'ellenpelda',
        prompt: 'a) A 011011 sorozat egyik bontása 01|1011, azaz A D. Mi a másik bontás? (betűkkel)',
        hints: ['A sorozat két egyforma háromjegyű félből áll: 011|011.'],
        expected: { kind: 'term', accept: ['CC', 'C C', 'C,C'] },
        mistakes: [{ when: { kind: 'term', accept: ['DA'] }, msg: 'A D A sorozat 1011 01 lenne, ez más bitsorozat. Bontsd a 011011-et két 011-re.' }],
        explain: '$011011=011\\,|\\,011$ = **C C**. Ugyanaz a bitsorozat A D-nek és C C-nek is olvasható.',
      },
      {
        id: 'kraft',
        prompt: 'b) Mekkora a hosszak (2, 2, 3, 4) Kraft-összege?',
        hints: ['$2^{-2}+2^{-2}+2^{-3}+2^{-4}$'],
        expected: { kind: 'number', value: 0.6875, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.4375, unit: '' }, msg: 'Két 2 hosszú szó van (01 és 10), a $2^{-2}$ tag kétszer szerepel.' }],
        explain: '**Képlet:** $K=\\sum_i2^{-l_i}$. **Behelyettesítés:** $0{,}25+0{,}25+0{,}125+0{,}0625$. **Számolva:** $K=0{,}6875<1$.',
      },
      {
        id: 'prefix',
        prompt: 'b) Lehet-e ezekkel a hosszakkal prefixmentes kódot konstruálni? (igen / nem)',
        hints: ['Kraft tétele: ha $K\\le1$, létezik prefix kód.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'Pistike kódja rossz, de a kérdés a **hosszakról** szól. $K=0{,}6875\\le1$, tehát Kraft szerint van prefix kód, pl. 00, 01, 100, 1010.' }],
        explain: '**Igen.** Például 00, 01, 100, 1010. Pistike kódja tehát rossz, de nem a hosszak miatt.',
      },
      {
        id: 'L',
        prompt: 'c) Mekkora a várható kódszóhossz?',
        hints: ['$\\bar L=\\sum p_il_i$', '$0{,}5\\cdot2+0{,}25\\cdot2+0{,}15\\cdot3+0{,}1\\cdot4$'],
        expected: { kind: 'number', value: 2.35, unit: 'bit', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.05, unit: 'bit' }, msg: 'A felvétel tábláján ez áll, de összeadási hiba: $1+0{,}5+0{,}45+0{,}4=2{,}35$.' },
          { when: { kind: 'number', value: 2.75, unit: 'bit' }, msg: 'Ez a hosszak sima átlaga (11/4). Súlyozd a valószínűségekkel!' },
        ],
        explain: `**Képlet:** $\\bar L=\\sum_ip_il_i$

**Behelyettesítés:** $0{,}5\\cdot2+0{,}25\\cdot2+0{,}15\\cdot3+0{,}1\\cdot4$

**Számolva:** $\\bar L=1+0{,}5+0{,}45+0{,}4=2{,}35\\ \\mathrm{bit}$`,
      },
      {
        id: 'H',
        prompt: 'c) Mekkora a tömöríthetőség elvi alsó határa (az entrópia)?',
        hints: ['$H=\\sum p_i\\log_2(1/p_i)$', '$0{,}5\\cdot1+0{,}25\\cdot2+0{,}15\\log_2(1/0{,}15)+0{,}1\\log_2 10$'],
        expected: { kind: 'number', value: 1.743, unit: 'bit', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ez $\\log_2 4$, az egyenletes eloszlás entrópiája. Itt a valószínűségek különböznek.' }],
        explain: `**Képlet:** $H=\\sum_ip_i\\log_2\\dfrac1{p_i}$

**Behelyettesítés:** $0{,}5\\cdot1+0{,}25\\cdot2+0{,}15\\cdot2{,}737+0{,}1\\cdot3{,}322$

**Számolva:** $H=0{,}5+0{,}5+0{,}4105+0{,}3322=1{,}743\\ \\mathrm{bit}$`,
      },
      {
        id: 'delta',
        prompt: 'c) Hány százalékkal tér el a várható kódszóhossz az elvi alsó határtól?',
        hints: ['Az entrópiához viszonyítunk: $\\delta=(\\bar L-H)/H$.', '$\\delta=(2{,}35-1{,}743)/1{,}743$'],
        expected: { kind: 'number', value: 34.8, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 25.8, unit: '%' }, msg: '$\\bar L$-hez viszonyítottál. Az eltérést az elvi alsó határhoz, az **entrópiához** mérjük: $(\\bar L-H)/H$.' },
          { when: { kind: 'number', value: 17.6, unit: '%' }, msg: 'A felvétel hibás $\\bar L=2{,}05$ értékével számoltál. Helyesen $\\bar L=2{,}35$ bit.' },
        ],
        explain: `**Képlet:** $\\delta=\\dfrac{\\bar L-H}{H}$

**Behelyettesítés:** $\\bar L\\mapsto2{,}35\\ \\mathrm{bit}$, $H\\mapsto1{,}743\\ \\mathrm{bit}$

**Számolva:** $\\delta=0{,}607/1{,}743=34{,}8\\,\\%$`,
      },
    ],
    summary: `- a) **Nem** egyértelmű: $011011=$ A D $=$ C C.
- b) **Igen**: $K=0{,}6875\\le1$, pl. 00, 01, 100, 1010.
- c) $\\bar L=2{,}35$ bit, $H=1{,}743$ bit, $\\delta=34{,}8\\,\\%$.

**Csapda:** a Kraft-összeg a hosszakról szól, nem Pistike konkrét kódjáról; a felvétel $\\bar L=2{,}05$ értéke összeadási hiba.`,
  },
  // ------------------------------------------------------------------ 30
  {
    id: 'tk03_30',
    exam: 'TK 3.30',
    topic: 'tk03',
    title: 'A (23,12) Golay-kód',
    statement: `A bináris, lineáris és szisztematikus (23,12) Golay kód 6 hiba jelzésére képes.

- a) Mekkora lehet e kód minimális távolsága?
- b) Hány hiba javítására lehet alkalmas ez a kód?
- c) Hány kódszava van ennek a kódnak?
- d) Hányféle szindróma képződhet e kód alkalmazásánál? Hány szindróma jelez egy-, két- és háromhibás hibamintát?
- e) Felismerhető-e, ha a valamelyik kódszót négy hiba éri?
- f) Mely elemei hibásodhattak meg a kódszónak, ha a dekódolásnál számolt szindróma $s=(0\\,0\\,1\\,0\\,0\\,0\\,0\\,0\\,1\\,0\\,0)$?`,
    source: 'Tankönyv 3. fejezet, 30. feladat · 2021.02.22. gyakorlat, 3.5. példa',
    start: `Minden a kódtávolságból indul: a $d_{\\min}$ távolságú kód $d_{\\min}-1$ hibát **jelez** és $\\lfloor(d_{\\min}-1)/2\\rfloor$ hibát **javít**.

- c), d) $n=23$, $k=12$: a kódszavak száma $2^k$, a szindróma $n-k$ bites.
- d) A hibaminták számát kombinációval kapod: $j$ hiba $\\binom{23}{j}$-féleképpen eshet a 23 helyre.
- f) Szisztematikus kódnál $H^{\\mathsf T}$ alsó 11 sora egységmátrix: egy hibánál a szindróma $H^{\\mathsf T}$ egy sora.`,
    steps: [
      {
        id: 'dmin',
        prompt: 'a) Mekkora a kód minimális távolsága?',
        hints: ['Jelezhető hibák száma: $d_{\\min}-1$.'],
        expected: { kind: 'number', value: 7, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'A 6 a jelezhető hibák száma, ami $d_{\\min}-1$. A távolság eggyel több.' },
          { when: { kind: 'number', value: 13, unit: '' }, msg: 'A $2t+1$ képletet használtad a jelzésre. Jelzésnél $d_{\\min}-1=6$, tehát $d_{\\min}=7$.' },
        ],
        explain: '**Képlet:** jelzés: $d_{\\min}-1$. **Behelyettesítés:** $d_{\\min}-1=6$. **Számolva:** $d_{\\min}=7$.',
      },
      {
        id: 't',
        prompt: 'b) Hány hibát javít a kód?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: '' }, msg: 'A 6 a **jelezhető** hibák száma. Javítani ennek a felét lehet.' }],
        explain: '**Képlet:** $t=\\lfloor(d_{\\min}-1)/2\\rfloor$. **Behelyettesítés:** $d_{\\min}\\mapsto7$. **Számolva:** $t=3$.',
      },
      {
        id: 'kodszavak',
        prompt: 'c) Hány kódszava van a kódnak?',
        hints: ['Minden $k$ bites üzenethez egy kódszó tartozik.'],
        expected: { kind: 'number', value: 4096, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2048, unit: '' }, msg: 'Ez $2^{n-k}=2^{11}$, a szindrómák száma. A kódszavaké $2^k=2^{12}$.' },
          { when: { kind: 'number', value: 8388608, unit: '' }, msg: 'Ez $2^{23}$, az összes 23 bites szó. Kódszó csak $2^k=2^{12}$ van köztük.' },
        ],
        explain: '**Képlet:** $2^k$. **Behelyettesítés:** $k\\mapsto12$. **Számolva:** $2^{12}=4096$ kódszó.',
      },
      {
        id: 'szindromak',
        prompt: 'd) Hányféle szindróma képződhet?',
        hints: ['A szindróma $n-k$ bites.'],
        expected: { kind: 'number', value: 2048, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4096, unit: '' }, msg: 'Ez a kódszavak száma ($2^k$). A szindróma $n-k=11$ bites, tehát $2^{11}$ féle.' }],
        explain: '**Képlet:** $2^{n-k}$. **Behelyettesítés:** $n\\mapsto23$, $k\\mapsto12$. **Számolva:** $2^{11}=2048$ (a csupa nulla is köztük van: ez a hibátlan eset).',
      },
      {
        id: 'ketto',
        prompt: 'd) Hány szindróma tartozik kéthibás hibamintához?',
        hints: ['Hányféleképpen eshet 2 hiba a 23 helyre? A sorrend nem számít.', '$\\binom{23}{2}=\\dfrac{23\\cdot22}{2}$'],
        expected: { kind: 'number', value: 253, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 506, unit: '' }, msg: 'Ez $23\\cdot22$, a sorrendet is számolja. A két hibahely sorrendje közömbös: osztani kell 2-vel.' }],
        explain: '**Képlet:** $\\binom{n}{2}$. **Behelyettesítés:** $n\\mapsto23$. **Számolva:** $23\\cdot22/2=253$.',
      },
      {
        id: 'harom',
        prompt: 'd) Hány szindróma tartozik háromhibás hibamintához?',
        hints: ['$\\binom{23}{3}=\\dfrac{23\\cdot22\\cdot21}{3!}$'],
        expected: { kind: 'number', value: 1771, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 10626, unit: '' }, msg: 'Ez $23\\cdot22\\cdot21$: a sorrend nem számít, osztani kell $3!=6$-tal.' }],
        explain: `**Képlet:** $\\binom{23}{3}$. **Számolva:** $10626/6=1771$.

Ellenőrzés: $1+23+253+1771=2048$, pontosan a szindrómák száma. Minden szindróma egy legfeljebb háromhibás mintához tartozik: a Golay-kód **perfekt**.`,
      },
      {
        id: 'negy',
        prompt: 'e) Felismerhető-e, ha egy kódszót négy hiba ér?',
        hints: ['Vigyhet-e 4 hiba egy másik kódszóba? És mit kezd vele egy javító dekóder?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Jelezhető ($s\\ne0$), de javító dekóder félrejavítja', correct: true },
            { text: 'Nem ismerhető fel, mert $4>t=3$', why: 'A $t=3$ a **javítás** határa. Jelezni $d_{\\min}-1=6$ hibát lehet, a 4 ezen belül van.' },
            { text: 'Javítható, mert $4<d_{\\min}=7$', why: 'Javítani csak $t=3$ hibát lehet. Négy hibánál a szindróma egy háromhibás mintáéval egyezik, rossz kódszóra javítana.' },
            { text: 'Nem, mert négy hiba másik kódszóba visz', why: 'Másik kódszóba legalább $d_{\\min}=7$ hiba vihet. Négy hiba után a szó nem kódszó, a szindróma nem nulla.' },
          ],
        },
        explain: '$4\\le d_{\\min}-1=6$: a hiba **jelezhető**. De $4>t=3$: nem javítható, sőt a perfekt kód miatt a szindróma biztosan egy legfeljebb háromhibás mintáéval egyezik, így a javító dekóder **félrejavít**. A tábla válasza („jelez”) csak tiszta hibajelző használatra igaz.',
      },
      {
        id: 'hely',
        prompt: 'f) Mely bitek hibásodtak meg, ha $s=(0\\,0\\,1\\,0\\,0\\,0\\,0\\,0\\,1\\,0\\,0)$? (a helyek sorszáma, vesszővel)',
        hints: [
          'Szisztematikus kódnál $H^{\\mathsf T}=\\begin{bmatrix}B\\\\I_{11}\\end{bmatrix}$: az alsó 11 sor egységmátrix, a 13–23. bit hibáját jelzi.',
          'A szindróma 3. és 9. jegye 1. Melyik kódszóbitnek felel meg az egységmátrix 3. és 9. sora?',
        ],
        expected: { kind: 'set', items: [['15'], ['21']] },
        mistakes: [{ when: { kind: 'set', items: [['3'], ['9']] }, msg: 'Ezek a szindróma helyei. Az egységmátrix a 12 üzenetbit **után** kezdődik: a kódszóban 12-vel később.' }],
        explain: 'A $H^{\\mathsf T}$ alsó 11 sora (13.–23. bit) egységmátrix. A szindróma 3. és 9. jegye a $12+3=$ **15.** és a $12+9=$ **21.** bitnek felel meg. Legfeljebb három hibánál ez az egyetlen ilyen minta: két paritásbit hibásodott.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) $d_{\\min}$ | 7 |
| b) $t$ | 3 |
| c) kódszó | $2^{12}=4096$ |
| d) szindróma | $2^{11}=2048=1+23+253+1771$ (perfekt kód) |
| e) 4 hiba | jelezhető, de nem javítható (félrejavít) |
| f) hibás bitek | 15. és 21. |

**Csapda:** jelzés $d_{\\min}-1$, javítás $\\lfloor(d_{\\min}-1)/2\\rfloor$; a szindróma helyéhez hozzá kell adni a $k=12$-t.`,
  },
  // ------------------------------------------------------------------ 31
  {
    id: 'tk03_31',
    exam: 'TK 3.31',
    topic: 'tk03',
    title: 'Hibajavítás (8,4) lineáris kóddal',
    statement: `Vizsgáljuk azt a bináris (8,4) kódot, amelynek generátormátrixa

$$G=\\begin{bmatrix}1&0&0&0&0&0&1&1\\\\0&1&0&0&0&1&1&0\\\\0&0&1&1&0&1&0&1\\\\0&0&0&1&1&0&0&1\\end{bmatrix}$$

Állapítsuk meg, szisztematikus-e ez a kód. Próbáljuk meg kitalálni, hány hiba jelzésére, javítására lehet alkalmas! Képezzük az $u=[0\\ 1\\ 1\\ 0]$ üzenethez tartozó kódszót, s tételezzük fel, hogy e kódszó első bitje meghibásodik! Demonstráljuk a (táblázatos) hibajavítás folyamatát!`,
    source: 'Tankönyv 3. fejezet, 31. feladat · 2021.02.22. gyakorlat, 6. példa',
    start: `Először nézd meg a bal oldali $4\\times4$-es részt: egységmátrix-e? Ha nem, **sorműveletekkel** (modulo 2 összeadás) $[I_4\\,|\\,B]$ alakra hozható, ez a kódszavak halmazát nem változtatja meg.

Utána:
- $d_{\\min}$ = a legkisebb nem nulla súlyú kódszó súlya (sorok és összegeik);
- kódszó: az üzenet 1-esei kiválasztják $G_{sz}$ sorait, ezeket összeadod;
- $H^{\\mathsf T}=\\begin{bmatrix}B\\\\I_4\\end{bmatrix}$, a szindróma a vett szó 1-eseihez tartozó sorok összege;
- egy hibánál a szindróma $H^{\\mathsf T}$ egy sora: ebből a hiba helye.`,
    steps: [
      {
        id: 'sziszt',
        prompt: 'Szisztematikus-e a kód ebben a $G$-vel?',
        hints: ['Nézd a bal oldali $4\\times4$-es részt. A 3. sor 4. eleme 1.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Így nem, de sorművelettel $[I_4|B]$ alakra hozható', correct: true },
            { text: 'Igen, mert minden sor első 1-ese az átlóban van', why: 'Ez lépcsős alak, nem egységmátrix: a 3. sor 4. eleme is 1. Szisztematikus alakhoz a bal rész pontosan $I_4$ kell legyen.' },
            { text: 'Nem, és nem is hozható szisztematikus alakra', why: 'Sorművelettel (a 4. sort a 3.-hoz adva) azonnal $[I_4|B]$ alakot kapsz, ugyanazzal a kódszóhalmazzal.' },
            { text: 'Igen, mert a kód lineáris', why: 'A linearitás nem jelent szisztematikus alakot. A kérdés az, hogy az üzenetbitek változatlanul megjelennek-e a kódszó elején.' },
          ],
        },
        explain: 'A bal oldali rész nem egységmátrix (3. sor, 4. oszlop = 1), de sorművelettel azzá tehető. A sorok összeadása a kódszavak **halmazát** nem változtatja, csak a hozzárendelést.',
      },
      {
        id: 'sormuvelet',
        prompt: 'Melyik sorművelet hozza $[I_4|B]$ alakra?',
        hints: ['A 3. sor 4. elemét kell kinullázni. Melyik sorban van 1-es a 4. oszlopban, máshol nem a bal részben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 4. sort hozzáadjuk a 3. sorhoz', correct: true },
            { text: 'A 3. sort hozzáadjuk a 4. sorhoz', why: 'Így a 4. sor bal része 0011 lesz, az nem egységmátrix-sor. A 3. sort kell javítani, a 4.-et kell hozzáadni.' },
            { text: 'Felcseréljük a 3. és a 4. oszlopot', why: 'Az oszlopcsere **más** kódot ad (ekvivalenset, de más kódszóhalmazzal). Sorművelettel a kód változatlan marad.' },
            { text: 'Az 1. sort hozzáadjuk a 3. sorhoz', why: 'Az 1. sor 4. eleme 0, így nem nullázza ki a 3. sor 4. elemét, és elrontja az 1. oszlopot.' },
          ],
        },
        explain: `$00110101\\oplus00011001=00101100$. A szisztematikus mátrix:

$$G_{sz}=\\left[\\begin{array}{cccc|cccc}1&0&0&0&0&0&1&1\\\\0&1&0&0&0&1&1&0\\\\0&0&1&0&1&1&0&0\\\\0&0&0&1&1&0&0&1\\end{array}\\right]$$`,
      },
      {
        id: 'dmin',
        prompt: 'Mekkora a kódtávolság?',
        hints: ['Lineáris kódnál $d_{\\min}$ = a legkisebb nem nulla súlyú kódszó súlya.', '$G_{sz}$ sorainak súlya mind 3. A páronkénti összegek 4 vagy 6 súlyúak, a hármasok 5, mind a négy összege 4.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'Az összegek közt van 4 súlyú, de maguk a sorok is kódszavak, és azok 3 súlyúak. A legkisebb számít.' }],
        explain: 'A sorok súlya 3, az összegeké 4, 5 vagy 6, tehát $d_{\\min}=3$.',
      },
      {
        id: 'jelez',
        prompt: 'Hány hibát **javít** a kód? (jelezni $d_{\\min}-1=2$-t tud)',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'A 2 a jelezhető hibák száma. Javítani $\\lfloor(3-1)/2\\rfloor=1$-et lehet.' }],
        explain: '**Képlet:** $t=\\lfloor(d_{\\min}-1)/2\\rfloor$. **Behelyettesítés:** $d_{\\min}\\mapsto3$. **Számolva:** $t=1$. A kód 2 hibát jelez, 1-et javít.',
      },
      {
        id: 'c',
        prompt: 'Mi az $u=0110$ üzenet kódszava $G_{sz}$-szel?',
        hints: ['Az üzenet a 2. és a 3. sort választja ki.', '$01000110\\oplus00101100$'],
        expected: { kind: 'term', accept: ['01101010'] },
        mistakes: [{ when: { kind: 'term', accept: ['01110011'] }, msg: 'Ezt az **eredeti** $G$ adja. Ugyanaz a kódszóhalmaz, de más hozzárendelés; a megoldás $G_{sz}$-szel kódol.' }],
        explain: '$c=uG_{sz}=01000110\\oplus00101100=$ **01101010**. Az eleje (0110) maga az üzenet, a vége (1010) a paritás.',
      },
      {
        id: 'v',
        prompt: 'Mi a vett szó, ha a kódszó első bitje meghibásodik?',
        hints: ['Az első bit a bal szélső.'],
        expected: { kind: 'term', accept: ['11101010'] },
        mistakes: [{ when: { kind: 'term', accept: ['01101011'] }, msg: 'A jobb szélső bitet fordítottad át. Az első bit a bal szélső.' }],
        explain: '$v=c\\oplus10000000=$ **11101010**.',
      },
      {
        id: 's',
        prompt: 'Mekkora a szindróma, $s=vH^{\\mathsf T}$? (4 bit)',
        hints: [
          '$H^{\\mathsf T}=\\begin{bmatrix}B\\\\I_4\\end{bmatrix}$; azokat a sorait add össze, ahol $v$-ben 1 áll (1., 2., 3., 5., 7.).',
          '$0011\\oplus0110\\oplus1100\\oplus1000\\oplus0010$',
        ],
        expected: { kind: 'term', accept: ['0011'] },
        mistakes: [{ when: { kind: 'term', accept: ['0000'] }, msg: 'Nulla szindróma hibátlan vételt jelentene. Valószínűleg a hibátlan $c$-vel számoltál; a vett $v=11101010$ kell.' }],
        explain: '$s=0011\\oplus0110\\oplus1100\\oplus1000\\oplus0010=$ **0011**. Nem nulla: hiba történt.',
      },
      {
        id: 'hely',
        prompt: 'Hányadik bit hibás a táblázat szerint?',
        hints: ['Egy hibánál a szindróma $H^{\\mathsf T}$ megfelelő sora. Melyik sor a 0011?'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 8, unit: '' }, msg: 'A 8. bit szindrómája 0001 (az egységmátrix utolsó sora). A 0011 a $B$ első sora.' }],
        explain: `| hibás bit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $s$ | 0011 | 0110 | 1100 | 1001 | 1000 | 0100 | 0010 | 0001 |

A 0011 az **1.** bité: $\\hat e=10000000$, $\\hat c=v\\oplus\\hat e=01101010$.`,
      },
      {
        id: 'u',
        prompt: 'Mi a dekódolt üzenet, $\\hat u$?',
        hints: ['Szisztematikus kódnál a javított kódszó első 4 bitje.'],
        expected: { kind: 'term', accept: ['0110'] },
        mistakes: [{ when: { kind: 'term', accept: ['1110'] }, msg: 'Ez a **javítatlan** vett szó eleje. Előbb javítsd ki az 1. bitet: $\\hat c=01101010$.' }],
        explain: '$\\hat c=01101010$ → $\\hat u=$ **0110**, megegyezik a küldött üzenettel: a javítás sikerült.',
      },
    ],
    summary: `- $G$ sorművelettel (4. sor + 3. sor) szisztematikus: $G_{sz}=[I_4|B]$.
- $d_{\\min}=3$: **2 hibát jelez, 1-et javít**.
- $c=01101010$, $v=11101010$, $s=0011$ → 1. bit → $\\hat u=0110$.

**Csapda:** az eredeti $G$ ugyanezt az üzenetet 01110011-be vinné; a két mátrix kódszóhalmaza azonos, a hozzárendelés más.`,
  },
  // ------------------------------------------------------------------ 32
  {
    id: 'tk03_32',
    exam: 'TK 3.32',
    topic: 'tk03',
    title: 'C(5,2) kód a ZH-konzultáción',
    statement: 'Egy C(5,2) kód generátormátrixa $G=\\begin{bmatrix}1&0&1&1&0\\\\0&1&1&0&1\\end{bmatrix}$. Adjuk meg a kódszavakat, a kód hibajelző és javító képességét! A negyedik kódszó 3. bitje meghibásodik. Mutassuk be a javítást a hibaminták és szindrómák táblázatával!',
    source: 'Tankönyv 3. fejezet, 32. feladat · 2021.03.19. konzultáció',
    start: `A négy kódszót a négy üzenet (00, 01, 10, 11) és $G$ szorzata adja. $d_{\\min}$ a legkisebb nem nulla súly.

A javításhoz: $G=[I_2\\,|\\,B]$, így $H^{\\mathsf T}=\\begin{bmatrix}B\\\\I_3\\end{bmatrix}$. Mivel $s=vH^{\\mathsf T}=eH^{\\mathsf T}$, a szindróma csak a hibamintától függ, ezért **előre** elkészíthető a táblázat (egyhibás minták → $H^{\\mathsf T}$ sorai). Aztán: vett szó → szindróma → táblázatból a hibaminta → javítás.`,
    steps: [
      {
        id: 'kodszavak',
        prompt: 'Add meg a négy kódszót (vesszővel)!',
        hints: ['Az üzenetek: 00, 01, 10, 11. A 11 üzenet a két sor összege.'],
        expected: { kind: 'set', items: [['00000'], ['01101'], ['10110'], ['11011']] },
        explain: '$00\\to00000$, $01\\to01101$, $10\\to10110$, $11\\to10110\\oplus01101=11011$. A nullszó is kódszó!',
      },
      {
        id: 'dmin',
        prompt: 'Mekkora a kódtávolság?',
        hints: ['A nem nulla kódszavak súlya: 01101, 10110, 11011.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A 11011 súlya 4, de a 01101 és a 10110 csak 3 súlyú. A legkisebb számít.' }],
        explain: 'Súlyok: 3, 3, 4 → $d_{\\min}=3$. Jelez $d_{\\min}-1=2$, javít $\\lfloor2/2\\rfloor=1$ hibát.',
      },
      {
        id: 't',
        prompt: 'Hány hibát javít a kód?',
        hints: ['$t=\\lfloor(d_{\\min}-1)/2\\rfloor$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'A 2 a jelezhető hibák száma ($d_{\\min}-1$). Javítani ennek a felét lehet.' }],
        explain: '**Képlet:** $t=\\lfloor(d_{\\min}-1)/2\\rfloor$. **Számolva:** $t=\\lfloor(3-1)/2\\rfloor=1$.',
      },
      {
        id: 's1',
        prompt: 'A szindrómatáblában: mi az $e=10000$ (első bit hibás) hibaminta szindrómája?',
        hints: ['Egy hibánál a szindróma $H^{\\mathsf T}$ megfelelő sora. $H^{\\mathsf T}$ felső két sora $B$, azaz $G$ jobb oldali 3 oszlopa soronként.'],
        expected: { kind: 'term', accept: ['110'] },
        mistakes: [{ when: { kind: 'term', accept: ['100'] }, msg: 'Ez a 3. bit szindrómája (az $I_3$ első sora). Az 1. bithez $B$ első sora tartozik: $G$ első sorának utolsó 3 jegye.' }],
        explain: `| $e$ | 10000 | 01000 | 00100 | 00010 | 00001 |
|---|---|---|---|---|---|
| $s$ | 110 | 101 | 100 | 010 | 001 |

Az első két sor $B$ (110, 101), a többi az egységmátrix.`,
      },
      {
        id: 'v',
        prompt: 'Mi a vett szó, ha a negyedik kódszó 3. bitje meghibásodik?',
        hints: ['A negyedik kódszó a 11 üzeneté: 11011. Fordítsd át balról a 3. bitet.'],
        expected: { kind: 'term', accept: ['11111'] },
        mistakes: [{ when: { kind: 'term', accept: ['10010'] }, msg: 'A 10110-ból indultál, de az a harmadik kódszó. A negyedik a 11 üzeneté: 11011.' }],
        explain: '$11011\\oplus00100=$ **11111**.',
      },
      {
        id: 's',
        prompt: 'Mekkora a vett szó szindrómája?',
        hints: ['$v$ minden helyén 1 áll, ezért $H^{\\mathsf T}$ mind az öt sorát össze kell adni.', '$110\\oplus101\\oplus100\\oplus010\\oplus001$'],
        expected: { kind: 'term', accept: ['100'] },
        mistakes: [{ when: { kind: 'term', accept: ['000'] }, msg: 'Nulla szindróma hibátlan vételt jelentene. Add össze újra a $H^{\\mathsf T}$ öt sorát modulo 2.' }],
        explain: '$s=110\\oplus101\\oplus100\\oplus010\\oplus001=$ **100**. A táblában ez a 3. bit hibája: $e=00100$.',
      },
      {
        id: 'c',
        prompt: 'Mi a javított kódszó?',
        hints: ['$\\hat c=v\\oplus e$, $e=00100$.'],
        expected: { kind: 'term', accept: ['11011'] },
        mistakes: [{ when: { kind: 'term', accept: ['11111'] }, msg: 'Ez a vett szó, még javítatlanul. Add hozzá (XOR) a táblából kapott $e=00100$ hibamintát.' }],
        explain: '$\\hat c=11111\\oplus00100=$ **11011**, az üzenet $\\hat u=11$. Helyreállt a negyedik kódszó.',
      },
      {
        id: 'nemtabla',
        prompt: 'Mit jelent, ha a szindróma 011 vagy 111?',
        hints: ['Szerepelnek ezek az egyhibás táblában?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Többszörös hiba, nem javítható egyértelműen', correct: true },
            { text: 'Hibátlan vétel', why: 'Hibátlan vételnél a szindróma 000. A 011 és 111 nem nulla, tehát hiba történt.' },
            { text: 'Az 1. és a 2. bit hibás egyszerre', why: 'A 011 a 00011 és a 11000 mintából is adódik, nem dönthető el egyértelműen.' },
            { text: 'Egyetlen paritásbit hibája', why: 'Az egyes paritásbitek szindrómái 100, 010, 001. A 011 és 111 nincs köztük.' },
          ],
        },
        explain: 'A 011 és a 111 nincs az egyhibás táblában: csak többszörös hibából jöhet, és nem javítható egyértelműen (a 011 a 00011 és a 11000 mintából is adódik). A hiba ténye viszont látszik.',
      },
    ],
    summary: `- Kódszavak: 00000, 01101, 10110, 11011; $d_{\\min}=3$: **jelez 2, javít 1**.
- Szindrómatábla (egy hiba): 110, 101, 100, 010, 001.
- $v=11111\\to s=100\\to e=00100\\to\\hat c=11011$, $\\hat u=11$.

**Csapda:** a negyedik kódszó a 11 üzeneté (11011), és a bitszámozás balról indul.`,
  },
  // ------------------------------------------------------------------ 33
  {
    id: 'tk03_33',
    exam: 'TK 3.33',
    topic: 'tk03',
    title: 'Hibavédelem blokk kóddal',
    statement: `Adott egy lineáris kód a kódszavaival: $c_1=00000$, $c_2=10100$, $c_3=01110$, $c_4=11010$.

- a) Adja meg a kód generátormátrixát!
- b) Határozza meg az egyhibás átvitelhez tartozó szindrómákat!
- c) Létrehozható-e egyetlen kódszó módosításával olyan lineáris kód, amely minden egyhibát javít?`,
    source: 'Tankönyv 3. fejezet, 33. feladat · TMIT gyakorlatanyag 5.4',
    start: `- a) Négy kódszó → $2^k=4$, tehát $k=2$, $n=5$. A $G$ két sora két kódszó, amelyekből a többi előáll; szisztematikus alakhoz azokat válaszd, amelyek eleje 10, illetve 01.
- b) $G=[I\\ P]$ → $H=[P^{\\mathsf T}\\ I]$. Egy hiba szindrómája $H$ megfelelő **oszlopa**. Egyhiba akkor javítható, ha az oszlopok nem nullák és mind különbözők.
- c) Gondold végig, mi a linearitás feltétele: két kódszó összege is kódszó.`,
    steps: [
      {
        id: 'k',
        prompt: 'a) Hány bites az üzenet ($k$)?',
        hints: ['$2^k$ = a kódszavak száma.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A 4 a kódszavak száma, ez $2^k$. Ebből $k=2$.' }],
        explain: '$2^k=4\\Rightarrow k=2$; $n=5$, így $n-k=3$ paritásbit van.',
      },
      {
        id: 'G',
        prompt: 'a) Mely két kódszó legyen a szisztematikus $G=[I\\ P]$ két sora?',
        hints: ['A $G$ bal része $I_2$: az első sor 10-val, a második 01-gyel kezdődjön.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$c_2=10100$ és $c_3=01110$', correct: true },
            { text: '$c_1=00000$ és $c_2=10100$', why: 'A nullszó nem lehet bázisvektor: nem független, semmit sem ad hozzá.' },
            { text: '$c_3=01110$ és $c_4=11010$', why: 'Ez is bázis (generálja a kódot), de a bal része $\\begin{smallmatrix}0&1\\\\1&1\\end{smallmatrix}$, nem $I_2$, tehát nem szisztematikus alak.' },
            { text: '$c_2$, $c_3$ és $c_4$', why: 'Három sor $k=3$-at jelentene, de $c_4=c_2+c_3$ nem független. $k=2$, tehát két sor kell.' },
          ],
        },
        explain: '$G=\\begin{bmatrix}1&0&1&0&0\\\\0&1&1&1&0\\end{bmatrix}=[I\\ P]$, $P=\\begin{bmatrix}1&0&0\\\\1&1&0\\end{bmatrix}$. Ellenőrzés: $c_4=c_2+c_3=11010$ ✓.',
      },
      {
        id: 'szindromak',
        prompt: 'b) Add meg az öt egyhibás szindrómát az 1–5. hely sorrendjében, vesszővel elválasztva!',
        hints: [
          '$H=[P^{\\mathsf T}\\ I_3]$: $P$ sorai $H$ első két oszlopa, utána $I_3$.',
          '$H=\\begin{bmatrix}1&1&1&0&0\\\\0&1&0&1&0\\\\0&0&0&0&1\\end{bmatrix}$; a szindróma $H$ oszlopa, felülről olvasva.',
        ],
        expected: { kind: 'term', accept: ['100,110,100,010,001'] },
        mistakes: [{ when: { kind: 'term', accept: ['001,010,100,110,100'] }, msg: 'Ez a jegyzet fordított sorrendje. Az 1. hely szindrómája $H$ első oszlopa (100), az 5. helyé az utolsó (001).' }],
        explain: `| hibás hely | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $s_i=e_iH^{\\mathsf T}$ | 100 | 110 | 100 | 010 | 001 |`,
      },
      {
        id: 'egyezik',
        prompt: 'b) Mely két hibahely nem különböztethető meg a szindróma alapján?',
        hints: ['Keresd az egyforma szindrómákat.'],
        expected: { kind: 'set', items: [['1'], ['3']] },
        mistakes: [{ when: { kind: 'set', items: [['2'], ['4']] }, msg: 'A 2. hely szindrómája 110, a 4.-é 010, ezek különböznek. Keresd a két 100-at.' }],
        explain: 'Az **1.** és a **3.** hely szindrómája egyaránt 100. Ezért a kód nem javít minden egyhibát (a $d_{\\min}$ itt 2: a $c_2=10100$ súlya 2).',
      },
      {
        id: 'c',
        prompt: 'c) Létrehozható-e **egyetlen** kódszó módosításával lineáris, minden egyhibát javító kód? (igen / nem)',
        hints: ['A nullszó maradni köteles. A másik három szóra: $c_2+c_3+c_4=?$'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Ha csak egy szót változtatsz, a $c_2+c_3=c_4$ összefüggés sérül, és a kód nem lesz lineáris. Legalább két szót kell módosítani.' }],
        explain: '**Nem.** A nullszó nem módosítható; a másik három összege $c_2+c_3+c_4=00000$. Ha csak egy változik, az összeg már nem nulla, a kód nem zárt az összeadásra, tehát nem lineáris.',
      },
      {
        id: 'ketto',
        prompt: 'c) Kiegészítés: ha az első hely szindrómáját 101-re javítjuk ($c_2\'=10101$), mi lesz az új negyedik kódszó, $c_4\'$?',
        hints: ['A linearitás miatt $c_4\'=c_2\'+c_3$.', '$10101\\oplus01110$'],
        expected: { kind: 'term', accept: ['11011'] },
        mistakes: [{ when: { kind: 'term', accept: ['11010'] }, msg: 'Ez a régi $c_4$. Ha $c_2$ változik, $c_4=c_2+c_3$ is változik, különben a kód nem lineáris.' }],
        explain: '$c_4\'=10101\\oplus01110=$ **11011**. Az új kód: 00000, 10101, 01110, 11011, $d_{\\min}=3$: már minden egyhibát javít, de **két** szót kellett módosítani.',
      },
    ],
    summary: `- a) $G=\\begin{bmatrix}1&0&1&0&0\\\\0&1&1&1&0\\end{bmatrix}$ ($c_2$ és $c_3$; $c_4=c_2+c_3$).
- b) $s_i$: 100, 110, 100, 010, 001 – az 1. és 3. hely egyforma, ezért nem javít minden egyhibát.
- c) **Nem**, legalább két szót kell módosítani (pl. $c_2\'=10101$, $c_4\'=11011$).

**Csapda:** a jegyzetben a $H^{\\mathsf T}$ sorai fordított sorrendben állnak, és a c) magyarázata a rossz szót változtatja: helyesen $c_4=c_2+c_3$ változik.`,
  },
  // ------------------------------------------------------------------ 34
  {
    id: 'tk03_34',
    exam: 'TK 3.34',
    topic: 'tk03',
    title: 'Hibajelzés polinomkóddal',
    statement: `Tekintsük a (7,3) bináris polinomkódot, amelynek generátorpolinomja $g(x)=x^4+x^3+x^2+1$!

Állapítsuk meg, ciklikus-e az a kód, amelyet ez a generátorpolinom állít elő! Kövessük végig a szisztematikus kód kódszavának előállítását, feltéve, hogy az üzenetvektor $u=0\\ 1\\ 0$!

Vizsgáljuk meg a hibajelzés folyamatát is, a kódszó első bitjének meghibásodását feltételezve!`,
    source: 'Tankönyv 3. fejezet, 34. feladat · TMIT gyakorlatanyag 5.7',
    start: `Modulo 2 a kivonás ugyanaz, mint az összeadás, a polinomosztás tehát XOR-okból áll: mindig a legnagyobb kitevőt ejted ki $g$ eltolt példányával.

1. **Ciklikus-e:** osztható-e $x^n+1=x^7+1$ a $g(x)$-szel?
2. **Kódolás:** az üzenetpolinomot eltolod $x^{n-k}$-val, a maradék $g$-vel osztva a paritás; a kódszó = eltolt üzenet + maradék.
3. **Hibajelzés:** a vett szót osztod $g$-vel; ha a maradék (szindróma) nem nulla, hiba történt.

A bal szélső bit a legnagyobb kitevő ($x^6$).`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Mikor ciklikus egy $(n,k)$ polinomkód?',
        hints: ['Ciklikus eltolás = szorzás $x$-szel modulo $x^n+1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ha $g(x)$ maradék nélkül osztja $x^n+1$-et', correct: true },
            { text: 'Ha $g(x)$ maradék nélkül osztja $x^k+1$-et', why: 'Az eltolás a teljes $n$ hosszú kódszón történik, ezért $x^n+1$ kell, nem $x^k+1$.' },
            { text: 'Ha $g(x)$ foka $n-k$', why: 'Ez minden $(n,k)$ polinomkódra igaz, ettől még nem lesz ciklikus.' },
            { text: 'Ha $g(x)$ irreducibilis', why: 'Az irreducibilitás nem feltétel. A döntő az, hogy $g(x)\\mid x^n+1$.' },
          ],
        },
        explain: 'A polinomkód akkor ciklikus, ha $g(x)$ osztója az $x^n+1$ polinomnak; itt $x^7+1$-et kell osztani.',
      },
      {
        id: 'q',
        prompt: 'Mi az $(x^7+1)/g(x)$ osztás hányadosa, $q(x)$?',
        hints: [
          'Első lépés: $x^3g=x^7+x^6+x^5+x^3$, a maradék $x^6+x^5+x^3+1$.',
          'Második: $x^2g=x^6+x^5+x^4+x^2$, a maradék $x^4+x^3+x^2+1=g$. Harmadik: $1\\cdot g$.',
        ],
        expected: { kind: 'formula', expr: 'x^3+x^2+1', vars: { x: [1.5, 3] } },
        mistakes: [{ when: { kind: 'formula', expr: 'x^3+x^2', vars: { x: [1.5, 3] } }, msg: 'Az utolsó lépést kihagytad: a maradék $x^4+x^3+x^2+1$ éppen $g$, ezt még egyszer ki kell vonni ($+1$ a hányadosban).' }],
        explain: `| amit levonunk | ami marad |
|---|---|
| | $x^7+1$ |
| $x^3g=x^7+x^6+x^5+x^3$ | $x^6+x^5+x^3+1$ |
| $x^2g=x^6+x^5+x^4+x^2$ | $x^4+x^3+x^2+1$ |
| $1\\cdot g$ | $0$ |

$q(x)=x^3+x^2+1$, a maradék 0.`,
      },
      {
        id: 'ciklikus',
        prompt: 'Ciklikus-e tehát a kód? (igen / nem)',
        hints: ['Mi lett az osztás maradéka?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'Az osztás maradéka 0, tehát $g(x)\\mid x^7+1$: a kód ciklikus.' }],
        explain: '**Igen**, ciklikus: $x^7+1=g(x)\\,(x^3+x^2+1)$.',
      },
      {
        id: 'eltolt',
        prompt: 'Az $u=010$ üzenet polinomja $u(x)=x$. Mi az eltolt üzenet, $x^{n-k}u(x)$? (írd $x$-szel)',
        hints: ['$n-k=4$.'],
        expected: { kind: 'formula', expr: 'x^5', vars: { x: [1.5, 3] } },
        mistakes: [{ when: { kind: 'formula', expr: 'x^4', vars: { x: [1.5, 3] } }, msg: 'Ez $x^{n-k}$ magában. Az üzenet polinomja $u(x)=x$, ezzel még szorozni kell.' }],
        explain: '**Képlet:** $x^{n-k}u(x)$. **Behelyettesítés:** $x^4\\cdot x$. **Számolva:** $x^5$, bitekben 0100000: az üzenet elöl, 4 üres hely a paritásnak.',
      },
      {
        id: 'p',
        prompt: 'Mi a paritáspolinom, $p(x)=x^5\\bmod g(x)$?',
        hints: [
          'Első lépés: $x^5+x\\,g=x^4+x^3+x$.',
          'Ennek foka még 4, vonj ki még egy $g$-t: $x^4+x^3+x+g$.',
        ],
        expected: { kind: 'formula', expr: 'x^2+x+1', vars: { x: [1.5, 3] } },
        mistakes: [{ when: { kind: 'formula', expr: 'x^4+x^3+x', vars: { x: [1.5, 3] } }, msg: 'Félúton megálltál: a maradék foka kisebb kell legyen $g$ fokánál (4). Vonj ki még egy $g$-t.' }],
        explain: '$x^5+xg=x^4+x^3+x$, majd $x^4+x^3+x+g=x^2+x+1=p(x)$. Bitekben (4 hely): 0111.',
      },
      {
        id: 'c',
        prompt: 'Mi a kódszó bitjei balról jobbra (7 bit)?',
        hints: ['$c(x)=x^5+x^2+x+1$; a bal szélső bit az $x^6$ együtthatója.'],
        expected: { kind: 'term', accept: ['0100111'] },
        mistakes: [{ when: { kind: 'term', accept: ['0111010'] }, msg: 'A paritást tetted előre. Szisztematikus kódszóban itt elöl az üzenet (010), hátul a paritás (0111).' }],
        explain: '$c(x)=x^5+x^2+x+1\\longleftrightarrow$ **0100111**: elöl az üzenet (010), hátul a paritás (0111). Ellenőrzés: $c(x)$ osztható $g$-vel.',
      },
      {
        id: 'v',
        prompt: 'Mi a vett szó, ha az első bit meghibásodik?',
        hints: ['Az első bit a bal szélső, az $x^6$ együtthatója.'],
        expected: { kind: 'term', accept: ['1100111'] },
        mistakes: [{ when: { kind: 'term', accept: ['0100110'] }, msg: 'Az utolsó bitet (az $x^0$ együtthatóját) fordítottad át. Az első bit a bal szélső, $x^6$.' }],
        explain: '$\\hat c(x)=x^6+x^5+x^2+x+1\\longleftrightarrow$ **1100111**.',
      },
      {
        id: 's',
        prompt: 'Mi a szindrómapolinom, $s(x)=\\hat c(x)\\bmod g(x)$?',
        hints: [
          'Első lépés: $\\hat c+x^2g=x^4+x+1$.',
          'Még egy $g$: $x^4+x+1+g$.',
        ],
        expected: { kind: 'formula', expr: 'x^3+x^2+x', vars: { x: [1.5, 3] } },
        mistakes: [{ when: { kind: 'formula', expr: 'x^4+x+1', vars: { x: [1.5, 3] } }, msg: 'Ennek foka még 4, nem lehet maradék. Vonj ki még egy $g$-t.' }],
        explain: '$\\hat c+x^2g=x^4+x+1$, majd $x^4+x+1+g=x^3+x^2+x=s(x)$, bitekben 1110. Ugyanez $x^6\\bmod g$, mert a hibátlan kódszó maradéka 0.',
      },
      {
        id: 'jelentes',
        prompt: 'Mit jelent, hogy $s(x)\\ne0$?',
        hints: ['A hibátlan kódszó mindig osztható $g$-vel.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A vett szó nem kódszó: hiba történt, a vevő jelez', correct: true },
            { text: 'A kód nem ciklikus', why: 'A ciklikusság a $g$ és $x^n+1$ viszonyán múlik, ezt már eldöntöttük. A szindróma a vett szóról szól.' },
            { text: 'Az üzenet hibás, a paritás jó', why: 'A szindróma csak azt mutatja, hogy a vett szó nem kódszó. Itt valóban az első (üzenet-) bit hibás, de ezt a nem nulla szindróma magában nem mondja meg.' },
            { text: 'A kódolásnál rossz volt a maradék', why: 'A kódszó helyesen osztható $g$-vel; a nem nulla maradékot a csatornahiba okozza.' },
          ],
        },
        explain: 'A kódszavak mind oszthatók $g$-vel, ezért $s(x)\\ne0$ csak hiba miatt lehet: a vevő **jelzi** a hibát.',
      },
    ],
    summary: `- $x^7+1=g(x)(x^3+x^2+1)$, maradék 0 → **ciklikus**.
- $x^4u(x)=x^5$, $p(x)=x^2+x+1$ → $c=0100111$.
- Vett szó 1100111, $s(x)=x^3+x^2+x\\ (1110)\\ne0$ → hibajelzés.

**Csapda:** a bal szélső bit a legnagyobb kitevő; a maradékképzést addig kell folytatni, amíg a fok 4 alá esik.`,
  },
  // ------------------------------------------------------------------ 35
  {
    id: 'tk03_35',
    exam: 'TK 3.35',
    topic: 'tk03',
    title: 'Tömörítés a gyakorlatban: szeletelés (LZ78)',
    statement: `Tekintsük a

\`00011100010001011110011010100010100000001\`

üzenetet! Végezzük el a szeletelést, állítsuk elő a kódolt szöveget jelentő táblázatot!`,
    source: 'Tankönyv 3. fejezet, 35. feladat · TMIT gyakorlatanyag 5.8',
    start: `Balról jobbra haladj, és mindig a **legrövidebb olyan szeletet** vágd le, amely még nem szerepelt. Ez mindig egy korábbi szeletből (vagy az üres szeletből) és egy új bitből áll.

A kód ezért soronként egy pár: (a korábbi szelet sorszáma, az új bit); az üres szelet sorszáma 0. Készíts táblázatot: sorszám, szelet, $r_i$, $b_i$. A végén a táblázat méretét hasonlítsd össze az eredeti üzenet hosszával.`,
    steps: [
      {
        id: 'elv',
        prompt: 'Mi a szeletelés szabálya?',
        hints: ['Az üzenet eleje: 0, 0, 0, 1, 1, 1… Az első 0 új. A második 0 már volt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindig a legrövidebb, eddig még nem szerepelt szelet', correct: true },
            { text: 'Mindig a leghosszabb, eddig már szerepelt szelet', why: 'Ez az LZ77-es (csúszóablakos) gondolkodás. A szeletelésnél (LZ78) a legrövidebb **új** szeletet vágjuk le.' },
            { text: 'Egyforma hosszú, pl. 3 bites darabok', why: 'Fix darabolásnál nem lenne igaz, hogy minden szelet egy korábbi szelet + 1 bit, és nem használná ki az ismétlődéseket.' },
            { text: 'Az azonos bitek futamai (000, 111, …)', why: 'Ez futamhossz-kódolás lenne, nem szeletelés.' },
          ],
        },
        explain: 'Az első 0 új szelet. A következő 0 már volt, ezért hozzávesszük a következő bitet: 00. Utána 1 új, majd az 1 már volt: 11. Így indul: 0 | 00 | 1 | 11 | …',
      },
      {
        id: 'otodik',
        prompt: 'Az első négy szelet 0 | 00 | 1 | 11. Mi az ötödik szelet?',
        hints: ['A maradék eleje: 0001000101… A 0 és a 00 már volt.'],
        expected: { kind: 'term', accept: ['000'] },
        mistakes: [{ when: { kind: 'term', accept: ['00'] }, msg: 'A 00 már a 2. szelet volt. Addig kell hozzávenni biteket, amíg új szeletet kapsz: 000.' }],
        explain: 'A 0 és a 00 már szerepelt, a **000** új. A teljes szeletelés:\n\n0 | 00 | 1 | 11 | 000 | 10 | 001 | 01 | 111 | 0011 | 010 | 100 | 0101 | 0000 | 0001',
      },
      {
        id: 'cs',
        prompt: 'Hány szelet keletkezik összesen?',
        hints: ['Folytasd: … | 000 | 10 | 001 | 01 | 111 | 0011 | 010 | 100 | 0101 | …'],
        expected: { kind: 'number', value: 15, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 14, unit: '' }, msg: 'Az utolsó szeletet (0001) is számold: az üzenet pont egy új szelettel ér véget.' }],
        explain: '$c_s=15$ szelet, a 41 bit pontosan elfogy: 0 | 00 | 1 | 11 | 000 | 10 | 001 | 01 | 111 | 0011 | 010 | 100 | 0101 | 0000 | 0001.',
      },
      {
        id: 'par4',
        prompt: 'Mi a 4. szelet (11) kódja $(r_i, b_i)$ alakban?',
        hints: ['A 11 előtagja az 1, ez hányadik szelet volt? Az új bit az utolsó bit.'],
        expected: { kind: 'term', accept: ['3,1', '(3,1)', '(3, 1)'] },
        mistakes: [{ when: { kind: 'term', accept: ['1,3'] }, msg: 'Fordított sorrend: előbb a korábbi szelet sorszáma, utána az új bit.' }],
        explain: 'A 11 = (3. szelet: 1) + új 1 bit → **(3, 1)**.',
      },
      {
        id: 'par10',
        prompt: 'Mi a 10. szelet (0011) kódja $(r_i, b_i)$ alakban?',
        hints: ['Az előtag a 001: ez hányadik szelet volt?'],
        expected: { kind: 'term', accept: ['7,1', '(7,1)', '(7, 1)'] },
        mistakes: [{ when: { kind: 'term', accept: ['1,7'] }, msg: 'Fordított sorrend: előbb a korábbi szelet sorszáma (7), utána az új bit (1).' }],
        explain: 'A 0011 = (7. szelet: 001) + új 1 bit → **(7, 1)**.',
      },
      {
        id: 'par13',
        prompt: 'Mi a 13. szelet (0101) kódja $(r_i, b_i)$ alakban?',
        hints: ['Az előtag az utolsó bit nélküli rész, 010. Hányadik szelet volt a 010?'],
        expected: { kind: 'term', accept: ['11,1', '(11,1)', '(11, 1)'] },
        mistakes: [{ when: { kind: 'term', accept: ['8,1'] }, msg: 'A 8. szelet a 01, de az előtag az utolsó bit nélküli **teljes** rész: 010, ez a 11. szelet.' }],
        explain: `A 0101 = (11. szelet: 010) + 1 → **(11, 1)**. A teljes kód:

| $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| szelet | 0 | 00 | 1 | 11 | 000 | 10 | 001 | 01 | 111 | 0011 | 010 | 100 | 0101 | 0000 | 0001 |
| $r_i$ | 0 | 1 | 0 | 3 | 2 | 3 | 2 | 1 | 4 | 7 | 8 | 6 | 11 | 5 | 5 |
| $b_i$ | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 |`,
      },
      {
        id: 'Nb',
        prompt: 'Mekkora a táblázat mérete bitben, $N_b\\approx c_s(\\log_2 c_s+1)$?',
        hints: ['Soronként $\\log_2c_s$ bit a hivatkozás, és 1 bit az új bit.', '$15\\cdot(\\log_2 15+1)=15\\cdot4{,}91$'],
        expected: { kind: 'number', value: 73.6, unit: 'bit', tol: 0.01, alt: [75] },
        mistakes: [
          { when: { kind: 'number', value: 58.6, unit: 'bit' }, msg: 'Kimaradt soronként az új bit (+1). Egy sor: hivatkozás ($\\log_2c_s$ bit) + 1 bit.' },
          { when: { kind: 'number', value: 41, unit: 'bit' }, msg: 'Ez az eredeti üzenet hossza. A tábla méretét a szeletszámból kell számolni.' },
        ],
        explain: `**Képlet:** $N_b\\approx c_s(\\log_2c_s+1)$

**Behelyettesítés:** $c_s\\mapsto15$

**Számolva:** $N_b=15\\cdot(3{,}91+1)=73{,}6\\ \\mathrm{bit}$ (egész bitekkel $15\\cdot5=75$)`,
      },
      {
        id: 'tomorit',
        prompt: 'Tömörített-e a szeletelés ennél az üzenetnél?',
        hints: ['Hasonlítsd össze a tábla méretét az üzenet 41 bitjével.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a tábla (~74 bit) nagyobb a 41 bitnél', correct: true },
            { text: 'Igen: 15 szelet kevesebb, mint 41 bit', why: 'A szeletek száma nem bitszám: minden szelet kódja kb. 5 bit, összesen ~74 bit.' },
            { text: 'Igen: a módszer mindig tömörít', why: 'Az LZ-tömörítés hatékonysága **határérték**: rövid üzeneten ront. Csak $n\\to\\infty$-ben közelíti az entrópiát.' },
            { text: 'Nem: az LZ78 sosem tömörít bináris üzenetet', why: 'Hosszú üzeneten tömörít: $c_s(\\log_2c_s+1)/n\\to H$, ha $n\\to\\infty$. Csak ez az üzenet túl rövid.' },
          ],
        },
        explain: '$73{,}6>41$: ilyen rövid üzeneten a módszer **ront**. Az állítás határértékről szól: tisztességes forrásnál $c_s(\\log_2c_s+1)/n\\to H$, ha $n\\to\\infty$.',
      },
    ],
    summary: `- Szeletek (15 db): 0 | 00 | 1 | 11 | 000 | 10 | 001 | 01 | 111 | 0011 | 010 | 100 | 0101 | 0000 | 0001
- Kód: (0,0) (1,0) (0,1) (3,1) (2,0) (3,0) (2,1) (1,1) (4,1) (7,1) (8,0) (6,0) (11,1) (5,0) (5,1)
- $N_b\\approx73{,}6$ bit $>41$ bit.

**Csapda:** az előtag a szelet utolsó bit nélküli **teljes** része; rövid üzeneten az LZ78 nem tömörít.`,
  },
]
