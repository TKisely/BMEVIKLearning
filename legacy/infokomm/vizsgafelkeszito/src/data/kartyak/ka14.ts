import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 14. téma (K099–K110): Forgalmi méretezés (Erlang)

export const tasks: Task[] = [
  {
    id: 'ka_099',
    exam: 'K 099',
    topic: 'ka14',
    title: 'Autókölcsönző: felajánlott forgalom',
    statement: `Egy autókölcsönzőnek $2$ autója van. Naponta átlagosan $\\lambda=4$ ügyfél érkezik (Poisson-folyamat), egy bérlés átlagosan $h=1{,}5$ napig tart (exponenciális eloszlás). Akinek nem jut autó, elmegy.

**Kérdés:** Mekkora az $A$ felajánlott forgalom?`,
    start: `Az autók a kiszolgálók, a bérlések a „hívások”. A felajánlott forgalom az érkezési intenzitás és az átlagos tartási idő szorzata, **ugyanabban az időegységben**. Itt mindkét adat napban van megadva, így nincs átváltás. Az autók száma a felajánlott forgalomhoz még nem kell.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a felajánlott forgalom képletét $\\lambda$ (írd `lambda`-ként) és $h$ jelekkel!',
        hints: ['Az időegységnyi érkezés szorozva azzal, hogy egy érkezés mennyi ideig foglal.'],
        expected: { kind: 'formula', expr: 'lambda*h', vars: { lambda: [0.5, 10], h: [0.5, 5] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'lambda/h', vars: { lambda: [0.5, 10], h: [0.5, 5] } }, msg: 'Nem osztani kell: hosszabb bérlés **több** forgalmat jelent, ezért $h$ szorzó.' },
          { when: { kind: 'formula', expr: 'h/lambda', vars: { lambda: [0.5, 10], h: [0.5, 5] } }, msg: 'Több érkező ügyfél több forgalmat jelent, ezért $\\lambda$ is szorzó: $A=\\lambda h$.' },
        ],
        explain: '**Képlet:** $A=\\lambda\\cdot h$. A forgalom dimenzió nélküli (Erlang): ennyi kiszolgáló lenne átlagosan egyszerre foglalt, ha végtelen sok lenne.',
      },
      {
        id: 'A',
        prompt: 'Mekkora az $A$ felajánlott forgalom?',
        hints: ['$\\lambda=4$ ügyfél/nap, $h=1{,}5$ nap, az időegység azonos.', '$A=4\\cdot1{,}5$.'],
        expected: { kind: 'number', value: 6, unit: 'Erl', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.667, unit: 'Erl' }, msg: 'Ez $\\lambda/h$. A forgalom szorzat: $A=\\lambda h$.' },
          { when: { kind: 'number', value: 0.375, unit: 'Erl' }, msg: 'Ez $h/\\lambda$. A forgalom szorzat: $A=\\lambda h$.' },
          { when: { kind: 'number', value: 2, unit: 'Erl' }, msg: 'Ez az autók száma, nem a forgalom. A felajánlott forgalom nem függ a kiszolgálók számától.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto4\\,\\tfrac1{\\text{nap}}$, $h\\mapsto1{,}5\\,\\text{nap}$

**Számolva:** $A=4\\cdot1{,}5=6\\ \\mathrm{Erl}$

Végtelen sok autónál átlagosan 6 lenne egyszerre kint. Csak 2 van, ezért sok ügyfelet el kell küldeni.`,
      },
    ],
    summary: `- $A=\\lambda h=4\\cdot1{,}5=6\\ \\mathrm{Erl}$

**Csapda:** a felajánlott forgalom nem függ az autók számától, és $\\lambda$, $h$ azonos időegységben legyen.`,
    source: 'vizsga 2016.06.07., 7. a) = 2012.01.17., A 7.',
  },
  {
    id: 'ka_100',
    exam: 'K 100',
    topic: 'ka14',
    title: 'Autókölcsönző: blokkolási valószínűség',
    statement: `Egy autókölcsönzőnek $N=2$ autója van. Akinek nem jut autó, elmegy, nem vár.
Előző részből: a felajánlott forgalom $A=6\\,\\mathrm{Erl}$.

**Kérdés:** Mekkora a $P_B$ valószínűsége annak, hogy egy érkező ügyfél nem kap autót?`,
    start: `Veszteséges rendszer (aki nem kap, elmegy, nem vár), véges számú kiszolgáló, Poisson-érkezés: ez az Erlang-B modell. Számold ki a képlet számlálóját ($A^N/N!$), aztán a nevezőt ($k=0\\ldots N$ összeg), és oszd el. Ellenőrzésnek jó a rekurzív alak is.`,
    steps: [
      {
        id: 'modell',
        prompt: 'Melyik modell (képlet) adja a blokkolási valószínűséget?',
        hints: ['Aki nem kap autót, elmegy: veszteséges rendszer. Melyik Erlang-képlet ez?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Erlang-B (veszteséges rendszer)', correct: true },
            { text: 'Erlang-C (várakozós rendszer)', why: 'Az Erlang-C a **várakozós** rendszeré. Itt aki nem kap autót, elmegy: veszteséges rendszer, Erlang-B.' },
            { text: '$P_B=A/N$', why: 'Ez nem valószínűség: $A/N=3$ lenne. A blokkolást az Erlang-B képlet adja.' },
            { text: 'Poisson-eloszlás: $P(k=N)$', why: 'A Poisson-eloszlás végtelen sok kiszolgálóra igaz; véges $N$-nél a csonkított (Erlang-B) eloszlás kell.' },
          ],
        },
        explain: 'Veszteséges (blokkolásos) rendszer, $N$ kiszolgáló, Poisson-érkezés: **Erlang-B**, $P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$.',
      },
      {
        id: 'szamlalo',
        prompt: 'Mennyi az Erlang-B képlet számlálója, $A^N/N!$?',
        hints: ['$A=6$, $N=2$.', '$6^2/2!$.'],
        expected: { kind: 'number', value: 18, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 36, unit: '' }, msg: 'Elmaradt az osztás $N!=2$-vel.' }],
        explain: '**Képlet:** $A^N/N!$. **Behelyettesítés:** $6^2/2!$. **Számolva:** $36/2=18$.',
      },
      {
        id: 'nevezo',
        prompt: 'Mennyi a nevező, $\\sum_{k=0}^{N}A^k/k!$?',
        hints: ['Három tag: $k=0,1,2$. Ne felejtsd el a $k=0$ tagot ($A^0/0!=1$)!', '$1+6+18$.'],
        expected: { kind: 'number', value: 25, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 24, unit: '' }, msg: 'Kimaradt a $k=0$ tag: $6^0/0!=1$.' }],
        explain: '**Képlet:** $\\sum_{k=0}^{2}6^k/k!$. **Számolva:** $1+6+18=25$.',
      },
      {
        id: 'PB',
        prompt: 'Mekkora $P_B$?',
        hints: ['Számláló osztva nevezővel.', '$18/25$.'],
        expected: { kind: 'number', value: 0.72, unit: '' },
        mistakes: [
          { when: { kind: 'number', value: 0.75, unit: '' }, msg: 'A nevezőből kimaradt a $k=0$ tag ($18/24$). A nevező $1+6+18=25$.' },
          { when: { kind: 'number', value: 0.857, unit: '' }, msg: 'Ez $B(1)=6/7$, egyetlen autóra. A rekurziót még egy lépéssel tovább kell vinni $N=2$-ig.' },
        ],
        explain: `**Képlet:** $P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$

**Behelyettesítés:** $\\dfrac{18}{1+6+18}$

**Számolva:** $P_B=18/25=0{,}72$

Ellenőrzés rekurzióval: $B(1)=\\frac{6}{1+6}=\\frac67$, $B(2)=\\dfrac{6\\cdot\\frac67}{2+6\\cdot\\frac67}=0{,}72$ ✓. Az ügyfelek 72 %-a nem kap autót.`,
      },
    ],
    summary: `- Erlang-B: $P_B=\\dfrac{18}{25}=0{,}72$ (72 %)

**Csapda:** a nevezőben a $k=0$ tag ($=1$) is benne van. Rekurzió: $B(k)=\\dfrac{A\\,B(k-1)}{k+A\\,B(k-1)}$, $B(0)=1$.`,
    source: 'vizsga 2016.06.07., 7. a)',
  },
  {
    id: 'ka_101',
    exam: 'K 101',
    topic: 'ka14',
    title: 'Autókölcsönző: egy autó kihasználtsága',
    statement: `Egy autókölcsönzőnek $N=2$ autója van, akinek nem jut, elmegy.
Előző részből: $A=6\\,\\mathrm{Erl}$ és $P_B=0{,}72$.

**Kérdés:** Mekkora egy autó $a$ átlagos kihasználtsága?`,
    start: `A felajánlott forgalomnak csak a ki nem blokkolt része valósul meg: ez a lebonyolított forgalom. Ezt kell szétosztani az autók között. Előbb a lebonyolított forgalom, aztán az autónkénti arány.`,
    steps: [
      {
        id: 'Y',
        prompt: 'Mekkora a ténylegesen kiszolgált (lebonyolított) forgalom, $Y=A(1-P_B)$? (= átlagosan hány autó van kint)',
        hints: ['A blokkolt ügyfelek nem visznek autót, ezért $A$-t $(1-P_B)$-vel kell szorozni.', '$6\\cdot(1-0{,}72)$.'],
        expected: { kind: 'number', value: 1.68, unit: 'Erl' },
        mistakes: [
          { when: { kind: 'number', value: 4.32, unit: 'Erl' }, msg: 'Ez $A\\cdot P_B$, az elküldött forgalom. A kiszolgált rész $A(1-P_B)$.' },
          { when: { kind: 'number', value: 6, unit: 'Erl' }, msg: 'Ez a felajánlott forgalom. Csak a nem blokkolt rész valósul meg: $A(1-P_B)$.' },
        ],
        explain: '**Képlet:** $Y=A(1-P_B)$. **Behelyettesítés:** $6\\cdot(1-0{,}72)=6\\cdot0{,}28$. **Számolva:** $Y=1{,}68\\ \\mathrm{Erl}$, átlagosan 1,68 autó van kint.',
      },
      {
        id: 'a',
        prompt: 'Mekkora egy autó átlagos kihasználtsága, $a=\\dfrac AN(1-P_B)$?',
        hints: ['A kiszolgált forgalmat osztd el az autók számával.', '$1{,}68/2$.'],
        expected: { kind: 'number', value: 0.84, unit: '' },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez $A/N$: kimaradt a $(1-P_B)$ szorzó. Kihasználtság 1-nél nagyobb nem lehet.' },
          { when: { kind: 'number', value: 1.68, unit: '' }, msg: 'Ez a kint lévő autók száma; még osztani kell az autók számával ($N=2$).' },
          { when: { kind: 'number', value: 0.28, unit: '' }, msg: 'Ez $1-P_B$, de $A/N=3$-mal még szorozni kell.' },
        ],
        explain: `**Képlet:** $a=\\dfrac AN(1-P_B)$

**Behelyettesítés:** $\\dfrac62\\cdot(1-0{,}72)=3\\cdot0{,}28$

**Számolva:** $a=0{,}84$ (84 %)

Mindkét autó az idő 84 %-ában kint van; a nagy blokkolás miatt a kihasználtság magas.`,
      },
    ],
    summary: `- $Y=A(1-P_B)=1{,}68\\ \\mathrm{Erl}$ (kint lévő autók)
- $a=Y/N=0{,}84$ (84 %)

**Csapda:** $A/N=3$ nem kihasználtság; a blokkolt ügyfelek nem foglalnak autót.`,
    source: 'vizsga 2016.06.07., 7. b)',
  },
  {
    id: 'ka_102',
    exam: 'K 102',
    topic: 'ka14',
    title: 'Autókölcsönző: napi haszon',
    statement: `Egy autókölcsönző $2$ autójának bérleti díja $100\\,\\mathrm{USD}$ naponta. A fenntartás autónként napi $60\\,\\mathrm{USD}$, akkor is, ha az autó áll.
Előző részből: átlagosan $1{,}68$ autó van kint.

**Kérdés:** Mekkora a kölcsönző átlagos napi haszna?`,
    start: `Válaszd szét a bevételt és a költséget. Bevétel csak a kint lévő autókból jön (átlagosan ennyi, mint a lebonyolított forgalom), a fenntartást viszont minden autó után fizetni kell. A haszon a kettő különbsége.`,
    steps: [
      {
        id: 'bevetel',
        prompt: 'Mekkora az átlagos napi bevétel? (USD-ben, naponta)',
        hints: ['Csak a kint lévő autók hoznak díjat.', '$1{,}68\\cdot100$.'],
        expected: { kind: 'number', value: 168, unit: 'USD' },
        mistakes: [{ when: { kind: 'number', value: 200, unit: 'USD' }, msg: 'Ez akkor lenne, ha mindkét autó mindig kint lenne. Átlagosan csak 1,68 van kint.' }],
        explain: '**Képlet:** bevétel = kint lévő autók · díj. **Behelyettesítés:** $1{,}68\\cdot100\\ \\mathrm{USD/nap}$. **Számolva:** $168\\ \\mathrm{USD/nap}$.',
      },
      {
        id: 'koltseg',
        prompt: 'Mekkora a napi fenntartási költség? (USD-ben, naponta)',
        hints: ['A fenntartás minden autó után jár, akkor is, ha áll.', '$2\\cdot60$.'],
        expected: { kind: 'number', value: 120, unit: 'USD' },
        mistakes: [{ when: { kind: 'number', value: 100.8, unit: 'USD' }, msg: 'Ez csak a kint lévő autók fenntartása ($1{,}68\\cdot60$). A feladat szerint az álló autó is költ.' }],
        explain: '**Képlet:** költség = autók · fenntartás. **Behelyettesítés:** $2\\cdot60\\ \\mathrm{USD/nap}$. **Számolva:** $120\\ \\mathrm{USD/nap}$.',
      },
      {
        id: 'haszon',
        prompt: 'Mekkora az átlagos napi haszon? (USD-ben, naponta)',
        hints: ['Haszon = bevétel − költség.'],
        expected: { kind: 'number', value: 48, unit: 'USD' },
        mistakes: [
          { when: { kind: 'number', value: 67.2, unit: 'USD' }, msg: 'Ez $168-1{,}68\\cdot60$: csak a kint lévő autók fenntartását vonta le. Mindkét autó költ.' },
          { when: { kind: 'number', value: 80, unit: 'USD' }, msg: 'Ez $200-120$: mintha mindkét autó mindig kint lenne. A bevétel csak $1{,}68\\cdot100$.' },
          { when: { kind: 'number', value: 168, unit: 'USD' }, msg: 'Ez csak a bevétel; a fenntartást ($2\\cdot60$) le kell vonni.' },
        ],
        explain: `**Képlet:** haszon = bevétel − költség

**Behelyettesítés:** $168\\ \\mathrm{USD/nap}-120\\ \\mathrm{USD/nap}$

**Számolva:** $48\\ \\mathrm{USD/nap}$`,
      },
    ],
    summary: `| | érték |
|---|---|
| bevétel | $1{,}68\\cdot100=168$ USD/nap |
| költség | $2\\cdot60=120$ USD/nap |
| haszon | $48$ USD/nap |

**Csapda:** a fenntartás az álló autóra is jár, a bevétel csak a kint lévőkből jön.`,
    source: 'vizsga 2016.06.07., 7. c)',
  },
  {
    id: 'ka_103',
    exam: 'K 103',
    topic: 'ka14',
    title: 'Exponenciális tartási idő: 6 percnél hosszabb hívások',
    statement: `Egy központba percenként átlagosan $\\lambda=5$ hívás érkezik. A hívások tartási ideje exponenciális eloszlású, átlagosan $h=3$ perc.

**Kérdés:** $100$ hívásból átlagosan hány tart $6$ percnél tovább?`,
    start: `Exponenciális eloszlásnál annak a valószínűsége, hogy a tartás egy adott időnél tovább tart, egyszerű exponenciális függvény. Számold ki ezt a valószínűséget, aztán szorozd a hívások számával. Az érkezési intenzitás ehhez nem kell (csak a forgalomhoz).`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik képlet adja annak valószínűségét, hogy a tartás $t$-nél tovább tart?',
        hints: ['Exponenciális eloszlás „túlélési” függvénye.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P(\\text{tartás}>t)=e^{-t/h}$', correct: true },
            { text: '$P(\\text{tartás}>t)=1-e^{-t/h}$', why: 'Ez az eloszlásfüggvény: annak valószínűsége, hogy $t$-nél **rövidebb**.' },
            { text: '$P(\\text{tartás}>t)=e^{-h/t}$', why: 'Fordítva van a tört: a kitevő $-t/h$ (az idő az átlaghoz mérve).' },
            { text: '$P(\\text{tartás}>t)=e^{-\\lambda t}$', why: 'A $\\lambda$ az érkezési intenzitás, nem a tartásé. A tartás paramétere $1/h$.' },
          ],
        },
        explain: 'Exponenciális tartási időnél $P(\\text{tartás}>t)=e^{-t/h}=e^{-\\mu t}$, ahol $\\mu=1/h$.',
      },
      {
        id: 'P',
        prompt: 'Mekkora a valószínűsége, hogy egy hívás 6 percnél tovább tart?',
        hints: ['$t=6$ perc, $h=3$ perc.', '$e^{-6/3}=e^{-2}$.'],
        expected: { kind: 'number', value: 0.1353, unit: '' },
        mistakes: [
          { when: { kind: 'number', value: 0.8647, unit: '' }, msg: 'Ez $1-e^{-2}$, a 6 percnél rövidebb hívások aránya.' },
          { when: { kind: 'number', value: 0.6065, unit: '' }, msg: 'Ez $e^{-3/6}$: fordítva van a tört. A kitevő $-t/h=-6/3$.' },
        ],
        explain: '**Képlet:** $e^{-t/h}$. **Behelyettesítés:** $e^{-6/3}=e^{-2}$. **Számolva:** $0{,}135$.',
      },
      {
        id: 'db',
        prompt: '100 hívásból átlagosan hány tart 6 percnél tovább? (kerekítve)',
        hints: ['$100\\cdot P$.'],
        expected: { kind: 'number', value: 13.53, unit: '', tol: 0.04 },
        mistakes: [
          { when: { kind: 'number', value: 86.5, unit: '' }, msg: 'Ez a 6 percnél rövidebbek száma. A „tovább tart” $e^{-t/h}$.' },
          { when: { kind: 'number', value: 60.65, unit: '' }, msg: 'A kitevő fordítva van: $-t/h=-2$, nem $-0{,}5$.' },
        ],
        explain: `**Képlet:** $100\\cdot e^{-t/h}$

**Behelyettesítés:** $100\\cdot e^{-6/3}=100\\cdot0{,}135$

**Számolva:** $\\approx14$ hívás

(A felajánlott forgalom közben $A=\\lambda h=5\\cdot3=15\\ \\mathrm{Erl}$, de ehhez a kérdéshez nem kell.)`,
      },
    ],
    summary: `- $P(\\text{tartás}>6\\ \\text{perc})=e^{-2}=0{,}135$, azaz 100-ból kb. 14.

**Csapda:** $e^{-t/h}$ a „hosszabb”, $1-e^{-t/h}$ a „rövidebb”.`,
    source: 'vizsga 2016.01.12., 3. b)',
  },
  {
    id: 'ka_104',
    exam: 'K 104',
    topic: 'ka14',
    title: 'Kiszolgálók száma Erlang-B táblázatból (15 Erl, 0,1 %)',
    statement: `Egy központba percenként átlagosan $\\lambda=5$ hívás érkezik, az átlagos tartási idő $h=3$ perc. A blokkolás valószínűsége legfeljebb $P_B=0{,}1\\,\\%$ lehet.
Előző részből: a felajánlott forgalom $A=\\lambda h=15\\,\\mathrm{Erl}$.
Erlang-B táblázat, $A=15\\,\\mathrm{Erl}$: $N=26$: $0{,}288\\,\\%$, $\\ N=27$: $0{,}160\\,\\%$, $\\ N=28$: $0{,}086\\,\\%$.

**Kérdés:** Legalább hány kiszolgáló ($N$) kell?`,
    start: `A táblázatban a blokkolás $N$ növelésével csökken. A **legkisebb** olyan $N$ kell, amelynél a blokkolás már nem nagyobb a megengedettnél. Vesd össze soronként a táblázat értékeit a $0{,}1\\,\\%$-kal. Utána érdemes kiszámolni a kihasználtságot is.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Melyik feltétel szerint választod $N$-et?',
        hints: ['A $P_B$ felső korlát: legfeljebb ennyi lehet.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A legkisebb $N$, amelyre $B(N,A)\\le P_B$', correct: true },
            { text: 'A legnagyobb $N$, amelyre $B(N,A)\\ge P_B$', why: 'Ez éppen az utolsó **rossz** $N$ lenne. Olyan $N$ kell, ahol a blokkolás már a korlát alatt van.' },
            { text: '$N=A$, mert ennyi a forgalom', why: '$N=A$ mellett a blokkolás nagy. Kis veszteséghez jóval több kiszolgáló kell, mint a forgalom.' },
            { text: 'A táblázatban a $P_B$-hez legközelebbi $N$', why: 'Nem a legközelebbi kell, hanem az, amelyik már teljesíti a $\\le P_B$ feltételt.' },
          ],
        },
        explain: 'Méretezés: a legkisebb $N$, amelyre $B(N,A)\\le P_B$. Táblázat nélkül rekurzióval is megy: $B(0)=1$, $B(k)=\\dfrac{A\\,B(k-1)}{k+A\\,B(k-1)}$ (sok lépés, a vizsgán táblázatot adnak).',
      },
      {
        id: 'N',
        prompt: 'Legalább hány kiszolgáló kell?',
        hints: ['$P_B=0{,}1\\,\\%$. Nézd meg: $N=27$-nél $0{,}160\\,\\%$, $N=28$-nál $0{,}086\\,\\%$.'],
        expected: { kind: 'number', value: 28, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 27, unit: '' }, msg: '$N=27$-nél a blokkolás $0{,}160\\,\\%>0{,}1\\,\\%$, ez még kevés.' },
          { when: { kind: 'number', value: 15, unit: '' }, msg: 'Ez a forgalom ($A=15$ Erl). Ennyi kiszolgálóval a blokkolás sokkal nagyobb lenne a megengedettnél.' },
        ],
        explain: `**Feltétel:** legkisebb $N$, amire $B(N,A)\\le0{,}1\\,\\%$

**Behelyettesítés:** $N=27$: $0{,}160\\,\\%>0{,}1\\,\\%$ ✗, $N=28$: $0{,}086\\,\\%\\le0{,}1\\,\\%$ ✓

**Eredmény:** $N=28$`,
      },
      {
        id: 'a',
        prompt: 'Mekkora ekkor egy kiszolgáló kihasználtsága, $a=\\dfrac AN(1-P_B)$? (a megengedett $P_B$-vel számolva, ahogy a kártya)',
        hints: ['$\\dfrac{15}{28}\\cdot(1-0{,}001)$.'],
        expected: { kind: 'number', value: 0.535, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.5556, unit: '' }, msg: 'Ezt $N=27$-tel számoltad. A választott $N=28$.' }],
        explain: `**Képlet:** $a=\\dfrac AN(1-P_B)$

**Behelyettesítés:** $\\dfrac{15}{28}\\cdot(1-0{,}001)$

**Számolva:** $a\\approx0{,}535$

Kis veszteséghez sok tartalék kell: a kiszolgálók alig több mint fele foglalt átlagosan.`,
      },
    ],
    summary: `- $N=28$ (27-nél még $0{,}160\\,\\%$), kihasználtság $\\approx53{,}5\\,\\%$

**Csapda:** nem a legközelebbi táblázati érték kell, hanem az első, amely $\\le P_B$.`,
    source: 'vizsga 2016.01.12., 3. c)',
  },
  {
    id: 'ka_105',
    exam: 'K 105',
    topic: 'ka14',
    title: 'GSM-cella: hívások óránként',
    statement: `Egy GSM 900-as hálózat klasztere $N=12$ cellás, az átlagos hívásidő $h=2$ perc. A blokkolás valószínűsége legfeljebb $P_B=1\\,\\%$ lehet.
Erlang-B táblázat: $N=82$ csatornánál $P_B=1\\,\\%$-hoz $A=67{,}2\\,\\mathrm{Erl}$ tartozik.

**Kérdés:** Óránként hány hívást tud kiszolgálni egy cella?`,
    start: `Három lépés: (1) hány forgalmi csatorna jut egy cellára (GSM 900: 124 vivő, 8 időrés, a klaszter celláira szétosztva), (2) ehhez a táblázatból a megengedett forgalom, (3) a forgalomból $A=\\lambda h$ alapján a hívásintenzitás, végül átváltás órára. Figyelj: itt $N$ a klaszterméret, a csatornaszám külön mennyiség.`,
    steps: [
      {
        id: 'csat',
        prompt: 'Hány forgalmi csatorna jut egy cellára? (egészre kerekítve)',
        hints: ['GSM 900: 124 vivő (frekvenciapár), vivőnként 8 időrés, a klaszter 12 cellája osztozik.', '$\\dfrac{124\\cdot8}{12}=82{,}7$; töredék csatorna nincs.'],
        expected: { kind: 'number', value: 82, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 83, unit: '' }, msg: 'Felfelé kerekítettél. Töredék csatorna nincs: lefelé kell, 82.' },
          { when: { kind: 'number', value: 992, unit: '' }, msg: 'Ez a teljes hálózat csatornaszáma ($124\\cdot8$); még osztani kell a klaszter 12 cellájával.' },
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Ez csak a vivők száma cellánként (124/12); szorozni kell 8 időréssel.' },
        ],
        explain: '**Képlet:** csatornák/cella $=\\dfrac{K\\cdot8}{N}$. **Behelyettesítés:** $\\dfrac{124\\cdot8}{12}$. **Számolva:** $82{,}7\\to82$ csatorna (lefelé kerekítve).',
      },
      {
        id: 'lam_perc',
        prompt: 'A táblázat szerint $A=67{,}2$ Erl. Hány hívás érkezhet percenként?',
        hints: ['$A=\\lambda h\\Rightarrow\\lambda=A/h$.', '$67{,}2/2$ perc.'],
        expected: { kind: 'number', value: 33.6, unit: 'hívás/perc' },
        mistakes: [
          { when: { kind: 'number', value: 41, unit: 'hívás/perc' }, msg: 'Ez $82/2$: a csatornaszámot vetted forgalomnak. A blokkolás miatt a csatornák nem lehetnek folyamatosan foglaltak; a táblázati $A=67{,}2$ Erl kell.' },
          { when: { kind: 'number', value: 134.4, unit: 'hívás/perc' }, msg: 'Ez $A\\cdot h$. A forgalomból $\\lambda=A/h$: osztani kell.' },
        ],
        explain: '**Képlet:** $\\lambda=A/h$. **Behelyettesítés:** $67{,}2/2\\ \\text{perc}$. **Számolva:** $33{,}6$ hívás/perc.',
      },
      {
        id: 'lam_ora',
        prompt: 'Óránként hány hívást tud kiszolgálni egy cella?',
        hints: ['Egy órában 60 perc van.'],
        expected: { kind: 'number', value: 2016, unit: 'hívás/óra', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2460, unit: 'hívás/óra' }, msg: '$A=82$ Erl-lel számoltál. A blokkolás miatt a megengedett forgalom kisebb: $67{,}2$ Erl.' },
          { when: { kind: 'number', value: 0.56, unit: 'hívás/óra' }, msg: 'Órára váltásnál szorozni kell 60-nal, nem osztani.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac Ah$, órára átváltva

**Behelyettesítés:** $\\dfrac{67{,}2}{2\\ \\text{perc}}=33{,}6\\ \\tfrac{\\text{hívás}}{\\text{perc}}$, $\\cdot60$

**Számolva:** $\\lambda\\approx2016$ hívás/óra (a kártyán $\\approx2017$)`,
      },
    ],
    summary: `| | érték |
|---|---|
| csatorna/cella | $124\\cdot8/12=82{,}7\\to82$ |
| $A$ (táblázat) | $67{,}2$ Erl |
| $\\lambda$ | $33{,}6$ hívás/perc $\\approx2016$ hívás/óra |

**Csapda:** $A$ nem 82: a blokkolás miatt a csatornák nem lehetnek folyamatosan foglaltak.`,
    source: 'elővizsga 2014.12.15., 9.',
  },
  {
    id: 'ka_106',
    exam: 'K 106',
    topic: 'ka14',
    title: 'Egy rádiós csatorna 50 mobilnak',
    statement: `Egy rádiós csatornán $50$ mobil osztozik, egyszerre csak egy beszélhet. Mobilonként óránként átlagosan $0{,}4$ hívás indul, egy hívás átlagosan $1$ percig tart. Aki foglaltat kap, nem vár.

**Kérdés:** Mekkora a $P_B$ blokkolási valószínűség?`,
    start: `Egyetlen kiszolgáló (a csatorna), veszteséges rendszer: Erlang-B $N=1$-re. Előbb az összes mobil együttes hívásintenzitása, aztán a forgalom (figyelj az időegységre: óra és perc!), végül az $N=1$-es Erlang-B képlet.`,
    steps: [
      {
        id: 'lam',
        prompt: 'Mekkora az összes mobil együttes hívásintenzitása?',
        hints: ['Mobilok száma szorozva a mobilonkénti intenzitással.', '$50\\cdot0{,}4$.'],
        expected: { kind: 'number', value: 20, unit: 'hívás/óra' },
        mistakes: [{ when: { kind: 'number', value: 0.4, unit: 'hívás/óra' }, msg: 'Ez egyetlen mobilé. Mind az 50 ugyanazon a csatornán osztozik.' }],
        explain: '**Képlet:** $\\lambda=50\\cdot\\lambda_1$. **Számolva:** $50\\cdot0{,}4=20$ hívás/óra.',
      },
      {
        id: 'A',
        prompt: 'Mekkora a felajánlott forgalom $A$?',
        hints: ['$A=\\lambda h$, azonos időegységben: $h=1$ perc $=\\frac{1\\,\\text{óra}}{60}$.', '$20\\cdot\\dfrac1{60}$.'],
        expected: { kind: 'number', value: 0.3333, unit: 'Erl' },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'Erl' }, msg: 'Az órát és a percet keverted: $h=1$ perc $=\\frac{1\\,\\text{óra}}{60}$.' }],
        explain: '**Képlet:** $A=\\lambda h$. **Behelyettesítés:** $20\\ \\tfrac{1}{\\text{óra}}\\cdot\\tfrac1{60}\\ \\text{óra}$. **Számolva:** $A=\\tfrac13\\ \\mathrm{Erl}$.',
      },
      {
        id: 'kepl',
        prompt: 'Írd fel az Erlang-B képletet $N=1$ kiszolgálóra $A$-val!',
        hints: ['$P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$, $N=1$-gyel.'],
        expected: { kind: 'formula', expr: 'A/(1+A)', vars: { A: [0.1, 5] } },
        mistakes: [{ when: { kind: 'formula', expr: 'A', vars: { A: [0.1, 5] } }, msg: 'A forgalom nem azonos a blokkolással. A nevező $1+A$.' }],
        explain: '$N=1$: számláló $A$, nevező $1+A$, tehát $P_B=\\dfrac{A}{1+A}$.',
      },
      {
        id: 'PB',
        prompt: 'Mekkora a blokkolási valószínűség?',
        hints: ['$\\dfrac{1/3}{1+1/3}$.'],
        expected: { kind: 'number', value: 0.25, unit: '' },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Ez maga $A$. Erlang-B $N=1$-re: $A/(1+A)$.' },
          { when: { kind: 'number', value: 0.9524, unit: '' }, msg: '$A=20$ Erl-lel számoltál (óra/perc keverés).' },
        ],
        explain: `**Képlet:** $P_B=\\dfrac{A}{1+A}$

**Behelyettesítés:** $\\dfrac{1/3}{1+1/3}=\\dfrac{1/3}{4/3}$

**Számolva:** $P_B=\\tfrac14=25\\,\\%$

Lebonyolított forgalom: $Y=A(1-P_B)=\\tfrac13\\cdot\\tfrac34=\\tfrac14\\ \\mathrm{Erl}$, a csatorna az idő negyedében foglalt.`,
      },
    ],
    summary: `- $\\lambda=20$ hívás/óra, $A=1/3$ Erl, $P_B=A/(1+A)=25\\,\\%$, $Y=1/4$ Erl

**Csapda:** óra és perc keverése; $N=1$-nél $P_B\\ne A$.`,
    source: 'Marosi 2016, mg10_4',
  },
  {
    id: 'ka_107',
    exam: 'K 107',
    topic: 'ka14',
    title: 'Megkezdett perces számlázás',
    statement: `A hívásokat megkezdett percenként $20\\,\\mathrm{Ft}$-tal számlázzák. A hívások hossza exponenciális eloszlású, átlagosan $2$ perc ($\\mu=0{,}5$ /perc).

**Kérdés:** Átlagosan mennyibe kerül egy hívás?`,
    start: `A díj nem a hívás hosszától, hanem a **megkezdett percek** számától függ. Előbb a $\\mu$ paraméter, aztán annak valószínűsége, hogy a hívás a $k$-adik percben ér véget; ebből a megkezdett percek várható száma (mértani sor). A végén szorozd a percdíjjal, és vesd össze a másodperc alapú számlázással.`,
    steps: [
      {
        id: 'p1',
        prompt: 'Mekkora a valószínűsége, hogy a hívás az 1. percben ér véget (1 megkezdett perc)?',
        hints: ['$P(k\\text{-adik percben ér véget})=e^{-\\mu(k-1)}-e^{-\\mu k}$.', '$k=1$: $1-e^{-0{,}5}$.'],
        expected: { kind: 'number', value: 0.3935, unit: '' },
        mistakes: [{ when: { kind: 'number', value: 0.6065, unit: '' }, msg: 'Ez $e^{-0{,}5}$, annak valószínűsége, hogy **tovább** tart 1 percnél.' }],
        explain: '**Képlet:** $1-e^{-\\mu}$. **Behelyettesítés:** $1-e^{-0{,}5}$. **Számolva:** $0{,}393$.',
      },
      {
        id: 'E',
        prompt: 'Mennyi a megkezdett percek várható száma?',
        hints: ['Mértani sor: $E=\\dfrac{1}{1-e^{-\\mu}}$.', '$E=\\dfrac1{0{,}393}$.'],
        expected: { kind: 'number', value: 2.541, unit: '' },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a hívás átlagos hossza. A megkezdett percek felfelé kerekítenek, ezért több.' }],
        explain: '**Képlet:** $E=\\dfrac{1}{1-e^{-\\mu}}$. **Behelyettesítés:** $\\dfrac{1}{1-e^{-0{,}5}}=\\dfrac1{0{,}393}$. **Számolva:** $E=2{,}54$ perc.',
      },
      {
        id: 'dij',
        prompt: 'Átlagosan mennyibe kerül egy hívás?',
        hints: ['$E\\cdot20$ Ft.'],
        expected: { kind: 'number', value: 50.83, unit: 'Ft' },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'Ft' }, msg: 'Ez a másodperc alapú számlázás ($2\\cdot20$). Megkezdett percenként a felfelé kerekítés miatt drágább.' },
          { when: { kind: 'number', value: 60, unit: 'Ft' }, msg: 'Nem elég fél percet hozzáadni ($2{,}5+$ felfelé kerekítve 3 perc): a várható megkezdett percszám $1/(1-e^{-\\mu})=2{,}54$.' },
        ],
        explain: `**Képlet:** díj $=E\\cdot20\\ \\mathrm{Ft}$

**Behelyettesítés:** $2{,}54\\cdot20\\ \\mathrm{Ft}$

**Számolva:** $\\approx50{,}8\\ \\mathrm{Ft}$

Másodperc alapon $2\\cdot20=40$ Ft lenne; a különbség a megkezdett perc felfelé kerekítéséből jön.`,
      },
    ],
    summary: `- $\\mu=1/h=0{,}5$ /perc, $E=\\dfrac1{1-e^{-0{,}5}}=2{,}54$, díj $\\approx50{,}8$ Ft (másodperc alapon 40 Ft)

**Csapda:** a várható díj nem $h\\cdot20$, mert minden megkezdett perc egésznek számít.`,
    source: 'Marosi 2016, mg10_2, mg10_3',
  },
  {
    id: 'ka_108',
    exam: 'K 108',
    topic: 'ka14',
    title: 'Keretcsúszás két központ között',
    statement: `Két digitális központ E1-es vonallal kapcsolódik, mindkettőnek saját órája van. Az órák pontossága $\\delta=\\pm1\\,\\mathrm{ppm}$, a keretfrekvencia $f_0=8\\,\\mathrm{kHz}$.

**Kérdés:** Legrosszabb esetben milyen gyakran csúszik meg egy keret?`,
    start: `A két óra eltérése miatt a keretek „elcsúsznak” egymáshoz képest. A legrosszabb eset az, amikor a két óra ellentétes irányba tér el. Számold ki a relatív eltérést, aztán azt, mennyi idő alatt gyűlik össze egy teljes keretnyi különbség.`,
    steps: [
      {
        id: 'elteres',
        prompt: 'Mekkora a legrosszabb relatív eltérés a két óra között?',
        hints: ['Az egyik siethet, a másik késhet.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$2\\delta=2\\cdot10^{-6}$ (egyik siet, másik késik)', correct: true },
            { text: '$\\delta=10^{-6}$ (csak egy óra tér el)', why: 'Mindkét óra eltérhet, ellentétes irányban: a különbség $2\\delta$.' },
            { text: '$0$ (azonos pontosságú órák)', why: 'Az azonos tűrés nem jelent azonos frekvenciát: az egyik $+\\delta$-val, a másik $-\\delta$-val térhet el.' },
            { text: '$\\delta^2=10^{-12}$', why: 'Az eltérések nem szorzódnak, hanem összeadódnak: $2\\delta$.' },
          ],
        },
        explain: 'Legrosszabb eset: $+\\delta$ és $-\\delta$, a különbség $2\\delta=2\\cdot10^{-6}$.',
      },
      {
        id: 'T',
        prompt: 'Milyen időközönként csúszik meg egy keret?',
        hints: ['$T=\\dfrac{1}{2\\delta f_0}$: ennyi idő alatt gyűlik össze egy keretnyi eltérés.', '$\\dfrac1{2\\cdot10^{-6}\\cdot8000}$.'],
        expected: { kind: 'number', value: 62.5, unit: 's' },
        mistakes: [
          { when: { kind: 'number', value: 125, unit: 's' }, msg: 'Csak egy óra eltérésével számoltál. Legrosszabb esetben $2\\delta$.' },
          { when: { kind: 'number', value: 0.000125, unit: 's' }, msg: 'Ez egy keret ideje ($1/f_0=125\\ \\mu\\mathrm s$), nem a csúszások közti idő.' },
        ],
        explain: `**Képlet:** $T=\\dfrac{1}{2\\delta f_0}$

**Behelyettesítés:** $\\dfrac{1}{2\\cdot10^{-6}\\cdot8000\\ \\mathrm{Hz}}=\\dfrac1{0{,}016}\\ \\mathrm s$

**Számolva:** $T=62{,}5\\ \\mathrm s$, kb. percenként egy keretcsúszás.`,
      },
      {
        id: 'miert',
        prompt: 'Mi történik a csúszáskor, és mi a megoldás?',
        hints: ['Egy keret $1/f_0=125\\ \\mu\\mathrm s$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy keret elveszik vagy duplázódik; szinkronizálás kell', correct: true },
            { text: 'Egyetlen bit vész el; hibajavító kód kijavítja', why: 'A csúszás keretnyi (125 µs, 256 bit), nem egyetlen bit, és nem kódolással, hanem szinkronizálással kezelik.' },
            { text: 'Semmi baj, a vevő egyszerűen újramintavételez', why: 'Csúszáskor adat vész el vagy ismétlődik; ezért kell a központokat közös órához szinkronizálni.' },
          ],
        },
        explain: 'A csúszáskor egy keret ($1/f_0=125\\ \\mu\\mathrm s$) elveszik vagy megduplázódik. Ezért a központokat egy közös órához szinkronizálják.',
      },
    ],
    summary: `- $2\\delta=2\\cdot10^{-6}$, $T=\\dfrac1{2\\delta f_0}=62{,}5$ s

**Csapda:** legrosszabb esetben a két óra ellentétes irányba tér el, ezért $2\\delta$.`,
    source: 'Marosi 2016, mg10_1',
  },
  {
    id: 'ka_109',
    exam: 'K 109',
    topic: 'ka14',
    title: 'Üzlet: átlagos kiszolgálási idő',
    statement: `Egy üzletbe átlagosan $10$ percenként érkezik egy vásárló. Egyszerre $4$ vásárló fér be, aki nem fér be, nem vár. Átlagosan $0{,}6$ vásárló van bent, és a visszautasítás valószínűsége $P_B=0{,}2\\,\\%$.

**Kérdés:** Mekkora a $h$ átlagos kiszolgálási idő?`,
    start: `A bent lévők átlagos száma a **lebonyolított** forgalom. Ebből visszafelé a felajánlott forgalom, majd $A=\\lambda h$-ból $h$. Vigyázz: a „10 percenként egy” nem $\\lambda$, hanem a két érkezés közti idő.`,
    steps: [
      {
        id: 'A',
        prompt: 'Mekkora a felajánlott forgalom $A$?',
        hints: ['$Y=A(1-P_B)\\Rightarrow A=Y/(1-P_B)$.', '$0{,}6/0{,}998$.'],
        expected: { kind: 'number', value: 0.6012, unit: 'Erl', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.5988, unit: 'Erl' }, msg: 'Szoroztál $(1-P_B)$-vel; $Y=A(1-P_B)$-ből $A$-hoz osztani kell.' }],
        explain: '**Képlet:** $A=\\dfrac{Y}{1-P_B}$. **Behelyettesítés:** $\\dfrac{0{,}6}{1-0{,}002}$. **Számolva:** $A=0{,}601\\ \\mathrm{Erl}$.',
      },
      {
        id: 'lam',
        prompt: 'Mekkora az érkezési intenzitás $\\lambda$?',
        hints: ['10 percenként egy vásárló: ez a két érkezés közti átlagos idő, $1/\\lambda$.'],
        expected: { kind: 'number', value: 0.1, unit: '1/perc' },
        mistakes: [{ when: { kind: 'number', value: 10, unit: '1/perc' }, msg: 'A 10 perc nem $\\lambda$, hanem $1/\\lambda$, a két érkezés közti átlagos idő.' }],
        explain: '$\\lambda=\\dfrac{1}{10\\ \\text{perc}}=0{,}1$ /perc.',
      },
      {
        id: 'h',
        prompt: 'Mekkora az átlagos kiszolgálási idő $h$?',
        hints: ['$A=\\lambda h\\Rightarrow h=A/\\lambda$.', '$0{,}601/0{,}1$.'],
        expected: { kind: 'number', value: 6.012, unit: 'perc', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.06012, unit: 'perc' }, msg: '$\\lambda=10$-zel osztottál. A 10 perc nem $\\lambda$, hanem $1/\\lambda$.' }],
        explain: `**Képlet:** $h=\\dfrac A\\lambda$

**Behelyettesítés:** $\\dfrac{0{,}601}{0{,}1\\ \\text{/perc}}$

**Számolva:** $h\\approx6\\ \\text{perc}$`,
      },
    ],
    summary: `- $A=\\dfrac{0{,}6}{0{,}998}=0{,}601$ Erl, $\\lambda=0{,}1$ /perc, $h\\approx6$ perc

**Csapda:** a 10 perc nem $\\lambda$, hanem $1/\\lambda$; a bent lévők száma a lebonyolított forgalom.`,
    source: '5-ösöm 30. oldal (Tankönyv o10.4)',
  },
  {
    id: 'ka_110',
    exam: 'K 110',
    topic: 'ka14',
    title: 'DTMF-vevők száma',
    statement: `Egy telefonközpontban minden tárcsázáshoz egy DTMF-vevő kell, a tárcsázás átlagosan $h=10\\,\\mathrm s$-ig tart. Óránként $60\\,000$ hívás érkezik, a blokkolás legfeljebb $P_B=0{,}2\\,\\%$ lehet.
Erlang-B táblázat, $A=167\\,\\mathrm{Erl}$: $N=197$: $0{,}225\\,\\%$, $\\ N=198$: $0{,}189\\,\\%$.

**Kérdés:** Legalább hány DTMF-vevő ($N$) kell?`,
    start: `A DTMF-vevők a kiszolgálók, a tárcsázás a tartási idő. Előbb a forgalom (óra és másodperc: válts azonos időegységre!), aztán a táblázat: a forgalmat **felfelé** kerekítve keresd ki, és a legkisebb $N$ kell, amelynél a blokkolás $\\le0{,}2\\,\\%$.`,
    steps: [
      {
        id: 'A',
        prompt: 'Mekkora a felajánlott forgalom $A$?',
        hints: ['$\\lambda=60\\,000/3600\\ \\mathrm s$.', '$A=16{,}67\\ \\tfrac1{\\mathrm s}\\cdot10\\ \\mathrm s$.'],
        expected: { kind: 'number', value: 166.7, unit: 'Erl' },
        mistakes: [
          { when: { kind: 'number', value: 600000, unit: 'Erl' }, msg: 'Az időegységek nem egyeznek: óránkénti hívásszámot szoroztál másodperccel. $\\lambda=60\\,000/3600\\ \\mathrm s$.' },
          { when: { kind: 'number', value: 10000, unit: 'Erl' }, msg: 'Percenkénti intenzitást ($1000$/perc) szoroztál másodperccel. Válts azonos időegységre.' },
        ],
        explain: '**Képlet:** $A=\\lambda h$. **Behelyettesítés:** $\\dfrac{60\\,000}{3600\\ \\mathrm s}\\cdot10\\ \\mathrm s=16{,}67\\ \\tfrac1{\\mathrm s}\\cdot10\\ \\mathrm s$. **Számolva:** $A=166{,}7\\ \\mathrm{Erl}$.',
      },
      {
        id: 'kerekites',
        prompt: 'Melyik forgalomértékkel keress a táblázatban?',
        hints: ['Melyik oldalon marad biztonságos a méretezés?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Felfelé kerekítve, $167\\ \\mathrm{Erl}$', correct: true },
            { text: 'Lefelé kerekítve, $166\\ \\mathrm{Erl}$', why: 'Kisebb forgalommal kevesebb vevő jönne ki (197), ami a valódi forgalomra kevés.' },
            { text: 'A legközelebbi egészre, bármelyik irányba', why: 'Nem a közelség számít: a biztonság kedvéért felfelé kell kerekíteni.' },
          ],
        },
        explain: 'A forgalmat **felfelé** kerekítjük ($167\\ \\mathrm{Erl}$), hogy a méretezés a biztonságos oldalon maradjon.',
      },
      {
        id: 'N',
        prompt: 'Legalább hány DTMF-vevő kell?',
        hints: ['$P_B=0{,}2\\,\\%$: $N=197$-nél $0{,}225\\,\\%$, $N=198$-nál $0{,}189\\,\\%$.'],
        expected: { kind: 'number', value: 198, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 197, unit: '' }, msg: '$N=197$-nél $0{,}225\\,\\%>0{,}2\\,\\%$. (A 166 Erl-lel kapott 197 kevés.)' },
          { when: { kind: 'number', value: 167, unit: '' }, msg: 'Ez a forgalom. Ennyi vevővel a blokkolás sokkal nagyobb lenne.' },
        ],
        explain: `**Feltétel:** legkisebb $N$, amire $B(N,A)\\le0{,}2\\,\\%$

**Behelyettesítés:** $N=197$: $0{,}225\\,\\%$ ✗, $N=198$: $0{,}189\\,\\%$ ✓

**Eredmény:** $N=198$. Kihasználtság: $\\dfrac{166{,}7}{198}\\cdot(1-0{,}0018)\\approx84\\,\\%$.`,
      },
      {
        id: 'dtmf',
        prompt: 'Miből áll egy DTMF-gomb jele?',
        hints: ['A „DT” = dual tone.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy alsó (697–941 Hz) és egy felső (1209–1633 Hz) szinusz összege', correct: true },
            { text: 'Egyetlen szinusz, gombonként más frekvenciával', why: 'A DTMF két hangot ad egyszerre (dual tone); egyetlen hang könnyebben összetéveszthető a beszéddel.' },
            { text: 'Impulzussorozat, a szám annyi impulzus', why: 'Ez a régi impulzusos (tárcsás) választás, nem a DTMF.' },
          ],
        },
        explain: 'DTMF: minden gomb egy alsó ($697\\ldots941\\ \\mathrm{Hz}$) és egy felső ($1209\\ldots1633\\ \\mathrm{Hz}$) frekvencia összege.',
      },
    ],
    summary: `- $A=166{,}7$ Erl $\\to$ táblázatban 167 Erl, $N=198$, kihasználtság $\\approx84\\,\\%$

**Csapda:** a táblázatban felfelé ($167$ Erl) kell kerekíteni, a $166$-tal kapott $197$ kevés; óra és másodperc egységesítése.`,
    source: 'vizsga 2016.01.05., 3.',
  },
]
