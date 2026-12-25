import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 8. téma (Digitális alapsávi átvitel, PAM), K048–K055

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K048
  {
    id: 'ka_048',
    exam: 'K 048',
    topic: 'ka08',
    title: 'Háromszög spektrum: ISI-mentes jelzési sebesség',
    statement: `Egy négyszintű szinkron PAM-rendszerben az elemi jel spektruma a mintavevő bemenetén háromszög alakú:
$$A(f)=\\frac{1-|f/B|}{B},\\ \\ |f|<B,\\qquad B=100\\,\\mathrm{kHz}$$

**Kérdés:** Mekkora $R_s=1/T$ jelzési sebességgel adhatunk szimbólumközi áthallás (ISI) nélkül?`,
    source: 'vizsga 2010.01.06., 3. a)',
    start: `Rajzold fel a háromszöget a frekvenciatengelyen: $f=0$-nál a csúcs, $B$-nél nulla. A Nyquist-feltétel nem a spektrum végét nézi, hanem azt a pontot, amelyre a lecsengő (ferde) szakasz **szimmetrikus**.

- Először keresd meg ezt a szimmetriapontot (ahol a spektrum a csúcs felére esett).
- Ez a pont az $\\dfrac1{2T}$ frekvencia, ebből rendezd ki $R_s=1/T$-t.

$T$ a jelzési idő, $R_s$ egysége a baud (szimbólum/s); a bitsebesség ($R_b$) majd a következő kártyán jön.`,
    steps: [
      {
        id: 'nyquist',
        prompt: 'A Nyquist-feltétel szerint melyik pontra kell szimmetrikusnak lennie a spektrum ferde szakaszának?',
        hints: ['Az ISI-mentes elemi jelek (pl. emelt koszinusz) spektruma a felére esés pontjára páratlan szimmetrikus.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az $f=\\dfrac1{2T}$ pontra', correct: true },
            { text: 'Az $f=\\dfrac1{T}$ pontra', why: 'Az $1/T$ a jelzési sebesség maga. A szimmetriapont ennek a fele, a Nyquist-frekvencia $\\dfrac1{2T}$.' },
            { text: 'A spektrum végére, $f=B$-re', why: 'A spektrum vége a sávszélesség, nem a szimmetriapont. A háromszög $B$-nél már nulla, ott nem lehet a lecsengés közepe.' },
            { text: 'Az origóra, $f=0$-ra', why: 'A valós jel spektruma mindig páros az origóra, ez nem feltétel. A Nyquist-feltétel a lecsengő szakasz szimmetriájáról szól.' },
          ],
        },
        explain: 'Nincs ISI, ha a spektrum lecsengő szakasza az $\\dfrac1{2T}$ pontra szimmetrikus (ott a spektrum éppen a csúcsérték fele). Ekkor az elemi jel a többi mintavételi pillanatban nulla.',
      },
      {
        id: 'szimm',
        prompt: 'Hol van a háromszög spektrum szimmetriapontja (ahol éppen a felére esett)?',
        hints: ['A háromszög lineárisan csökken $0$-tól $B$-ig.', 'A felére a sáv közepén esik: $B/2$.'],
        expected: { kind: 'number', value: 50, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'kHz' }, msg: 'Ez a spektrum vége ($B$), ott a spektrum már nulla. A felére esés pontja a sáv közepén van.' },
          { when: { kind: 'number', value: 25, unit: 'kHz' }, msg: 'Itt a háromszög még a csúcs háromnegyedén áll. Lineáris csökkenésnél a fele $B/2$-nél van.' },
        ],
        explain: `**Képlet:** $A(f)=\\dfrac{1-f/B}{B}=\\dfrac12\\cdot\\dfrac1B\\ \\Rightarrow\\ f=\\dfrac B2$

**Behelyettesítés:** $B\\mapsto100\\ \\mathrm{kHz}$

**Számolva:** $f=50\\ \\mathrm{kHz}$

A ferde szakasz erre a pontra szimmetrikus, tehát ez lesz $\\dfrac1{2T}$.`,
      },
      {
        id: 'rs',
        prompt: 'Mekkora az ISI-mentes $R_s=1/T$ jelzési sebesség?',
        hints: ['$\\dfrac1{2T}=\\dfrac B2$', 'Szorozd meg mindkét oldalt 2-vel: $\\dfrac1T=B$.'],
        expected: { kind: 'number', value: 100, unit: 'kBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'kBd' }, msg: 'Az 50 kHz az $\\dfrac1{2T}$, nem az $\\dfrac1T$. A jelzési sebesség ennek a kétszerese.' },
          { when: { kind: 'number', value: 200, unit: 'kBd' }, msg: 'A spektrum végét ($B$) vetted $\\dfrac1{2T}$-nek. A szimmetriapont $B/2$, tehát $1/T=B$.' },
        ],
        explain: `**Képlet:** $\\dfrac1{2T}=\\dfrac B2\\ \\Rightarrow\\ R_s=\\dfrac1T=B$

**Behelyettesítés:** $B\\mapsto100\\ \\mathrm{kHz}$

**Számolva:** $R_s=1/T=100\\ \\mathrm{kBd}$

Kisebb vagy nagyobb sebességnél a szimmetria elromlik, és ISI lép fel.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| szimmetriapont $\\frac1{2T}$ | 50 kHz |
| $R_s=1/T$ | **100 kBd** |

**Csapda:** a szimmetriapont nem a spektrum vége, hanem a felére esés helye; $R_s$ ennek a **kétszerese**.`,
  },
  // ------------------------------------------------------------------ K049
  {
    id: 'ka_049',
    exam: 'K 049',
    topic: 'ka08',
    title: 'Négyszintű PAM: bitsebesség',
    statement: `Egy négyszintű ($M=4$) PAM-rendszerről tudjuk, hogy ISI nélkül működik.

Előző részből: a jelzési sebesség $R_s=1/T=100\\,\\mathrm{kBd}$.

**Kérdés:** Mekkora az $R_b$ bitsebesség (adatátviteli sebesség)?`,
    source: 'vizsga 2010.01.06., 3. b)',
    start: `Különítsd el a kétféle sebességet: $R_s$ a szimbólumok (szintek) száma másodpercenként, $R_b$ a biteké (a tankönyvben $v$).

- Előbb gondold végig, hány bitet visz egy szimbólum, ha $M$ szint közül választhatunk.
- Aztán szorozd meg ezzel a jelzési sebességet.`,
    steps: [
      {
        id: 'bit_szimb',
        prompt: 'Hány bitet visz egy szimbólum négyszintű PAM-nál?',
        hints: ['$M$ szintet $\\log_2M$ bittel lehet megcímezni.'],
        expected: { kind: 'number', value: 2, unit: 'bit/szimbólum', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'bit/szimbólum' }, msg: 'A 4 a szintek száma ($M$). Egy szimbólum $\\log_2M$ bitet visz.' }],
        explain: `**Képlet:** bit/szimbólum $=\\log_2M$

**Behelyettesítés:** $M\\mapsto4$

**Számolva:** $\\log_24=2$ bit/szimbólum (a 4 szint: 00, 01, 10, 11).`,
      },
      {
        id: 'rb_kepl',
        prompt: 'Írd fel a bitsebességet $R_s$-sel és $M$-mel! (írd: `R_s`, `M`, a kettes alapú logaritmus `log2(...)`)',
        hints: ['Másodpercenként $R_s$ szimbólum, mindegyik $\\log_2M$ bit.'],
        expected: { kind: 'formula', expr: 'R_s*log2(M)', vars: { R_s: [1e3, 1e6], M: [2, 64] } },
        mistakes: [{ when: { kind: 'formula', expr: 'R_s*M', vars: { R_s: [1e3, 1e6], M: [2, 64] } }, msg: 'Nem $M$-mel, hanem az egy szimbólumban hordozott bitek számával, $\\log_2M$-mel kell szorozni.' }],
        explain: '$R_b=R_s\\log_2M$: a szimbólumsebesség szorozva az egy szimbólumban hordozott bitek számával.',
      },
      {
        id: 'rb',
        prompt: 'Mekkora az $R_b$ bitsebesség?',
        hints: ['$R_b=R_s\\log_2M$', '$R_b=100\\ \\mathrm{kBd}\\cdot\\log_24$'],
        expected: { kind: 'number', value: 200, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 400, unit: 'kbit/s' }, msg: '$M=4$-gyel szoroztál. Egy szimbólum $\\log_24=2$ bitet visz, nem 4-et.' },
          { when: { kind: 'number', value: 100, unit: 'kbit/s' }, msg: 'Ez a jelzési sebesség. Bitsebesség csak binárisnál egyezik vele; négyszintűnél egy szimbólum 2 bit.' },
          { when: { kind: 'number', value: 300, unit: 'kbit/s' }, msg: 'Ez nyolcszintű jelnél ($\\log_28=3$) lenne. Itt $M=4$.' },
        ],
        explain: `**Képlet:** $R_b=R_s\\log_2M$

**Behelyettesítés:** $R_s\\mapsto100\\cdot10^3\\ \\mathrm{Bd}$, $M\\mapsto4$

**Számolva:** $R_b=100\\cdot10^3\\cdot2=200\\ \\mathrm{kbit/s}$

Nyolcszintűvel 300 kbit/s lenne, de a szintek számát a zaj korlátozza: azonos teljesítménynél a szintek közelebb kerülnek egymáshoz.`,
      },
    ],
    summary: `- $\\log_24=2$ bit/szimbólum
- $R_b=R_s\\log_2M=$ **200 kbit/s**

**Csapda:** nem $M$-mel, hanem $\\log_2M$-mel szorzunk; $R_s$ (Bd) és $R_b$ (bit/s) csak binárisnál egyenlő.`,
  },
  // ------------------------------------------------------------------ K050
  {
    id: 'ka_050',
    exam: 'K 050',
    topic: 'ka08',
    title: 'Bináris PAM: van-e ISI, okoz-e hibát?',
    statement: `Egy bináris PAM-rendszer szimbólumai $d_k=\\pm1$. Az elemi jel értéke $1{,}15$ a $(0,T)$ és $0{,}25$ a $(T,2T)$ szakaszon, máshol nulla. A vevő a $t_0=3T/4$ időpontban mintavételez, a döntési küszöb $0$.

**Kérdés:** Van-e szimbólumközi áthallás (ISI), és okoz-e döntési hibát?`,
    source: 'elővizsga 2013.12.16., 9. b)',
    start: `Rajzold fel egymás alá a $k$-adik és a $(k-1)$-edik impulzust! A $k$-adik impulzus $kT$-nél indul, a minta a $kT+t_0$ pillanatban készül.

- Nézd meg, a saját impulzus melyik szakaszán van ekkor a mintavétel, és az előző impulzus melyikén.
- Írd fel a mintát a két szimbólum súlyozott összegeként.
- Végül keresd meg a **legrosszabb** esetet (az előző szimbólum ellentétes előjelű), és vesd össze a küszöbbel.`,
    steps: [
      {
        id: 'minta',
        prompt: 'Melyik kifejezés adja a $k$-adik mintát ($t=kT+3T/4$)?',
        hints: ['A saját impulzus $3T/4$-nél, az előző $T+3T/4=7T/4$-nél tart.', 'A $(0,T)$ szakaszon $1{,}15$, a $(T,2T)$ szakaszon $0{,}25$ az érték.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$y_k=1{,}15\\,d_k+0{,}25\\,d_{k-1}$', correct: true },
            { text: '$y_k=1{,}15\\,d_k+0{,}25\\,d_{k+1}$', why: 'A következő impulzus csak $(k+1)T$-nél indul, a mintavétel pillanatában még nem szól. Az előző szimbólum „farka” lóg bele.' },
            { text: '$y_k=1{,}15\\,d_k$', why: 'Az előző impulzus $7T/4$-nél még a $(T,2T)$ szakaszán van, ahol $0{,}25$ az értéke. Ezt nem lehet elhagyni.' },
            { text: '$y_k=1{,}40\\,d_k$', why: 'A két tag más-más szimbólumhoz tartozik. Csak akkor adódnak így össze, ha $d_{k-1}=d_k$.' },
          ],
        },
        explain: `**Saját** ($d_k$): $t_0=3T/4$ a $(0,T)$ szakaszon, értéke $1{,}15$. **Előző** ($d_{k-1}$): $T+t_0=7T/4$ a $(T,2T)$ szakaszon, értéke $0{,}25$. A korábbiak már $2T$ után tartanak, ott $0$.

Szakaszonként állandó elemi jelnél bármely $0<t_0<T$ ugyanezt adja.`,
      },
      {
        id: 'legrosszabb',
        prompt: 'Mekkora a legrosszabb (küszöbhöz legközelebbi) minta, ha $d_k=+1$?',
        hints: ['A legrosszabb, ha az előző szimbólum ellentétes: $d_{k-1}=-1$.', '$y_k=1{,}15\\cdot1+0{,}25\\cdot(-1)$'],
        expected: { kind: 'number', value: 0.9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.4, unit: '' }, msg: 'Ez a **legjobb** eset ($d_{k-1}=+1$). A legrosszabbnál az előző szimbólum ellentétes előjelű.' },
          { when: { kind: 'number', value: 1.15, unit: '' }, msg: 'Ez az ISI nélküli érték. Az előző szimbólum $\\pm0{,}25$-öt hozzáad vagy elvesz.' },
        ],
        explain: `**Képlet:** $y_k=1{,}15\\,d_k+0{,}25\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+1$, $d_{k-1}\\mapsto\\pm1$

**Számolva:** $y_k=1{,}4$ vagy $0{,}9$ (és $d_k=-1$-nél ezek negatívjai)

A legrosszabb minta is $0{,}9>0$, tehát a küszöb jó oldalán marad.`,
      },
      {
        id: 'dontes',
        prompt: 'Mi a végkövetkeztetés?',
        hints: ['ISI: függ-e a minta más szimbólumtól is? Hiba: átlépi-e a minta a $0$ küszöböt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Van ISI, de döntési hibát nem okoz', correct: true },
            { text: 'Nincs ISI, mert a minta mindig pozitív', why: 'Az ISI azt jelenti, hogy a minta más szimbólumtól is függ ($1{,}4$ vagy $0{,}9$). Az előjel a hibáról szól, nem az ISI létéről.' },
            { text: 'Van ISI, és döntési hibát is okoz', why: 'A legrosszabb minta $0{,}9$, ez a $0$ küszöb jó oldalán van, tehát nincs döntési hiba.' },
            { text: 'Nincs ISI, mert $3T/4$-nél mintavételezünk', why: 'A mintavételi pont csak azt dönti el, melyik szakaszt olvassuk le. A $(T,2T)$ szakasz $0{,}25$-ös értéke bármely $0<t_0<T$-nél belelóg.' },
          ],
        },
        explain: 'Van ISI, mert a minta az előző szimbólumtól is függ. Hiba viszont nincs: a legrosszabb minta is $0{,}9>0$ (a szem nyitva van, csak szűkebb).',
      },
    ],
    summary: `- $y_k=1{,}15\\,d_k+0{,}25\\,d_{k-1}$: mintái $\\pm1{,}4$ és $\\pm0{,}9$
- **Van ISI, de nincs döntési hiba** ($0{,}9>0$).

**Csapda:** az ISI léte és a döntési hiba két külön kérdés.`,
  },
  // ------------------------------------------------------------------ K051
  {
    id: 'ka_051',
    exam: 'K 051',
    topic: 'ka08',
    title: 'Négyszintű PAM, h₀ = 1,15, h₁ = 0,25: nyitva a szem?',
    statement: `Egy négyszintű PAM-rendszer szimbólumai $d_k\\in\\{-3,-1,+1,+3\\}$. Az elemi jel mintái: $h_0=1{,}15$ a saját időrésben, $h_1=0{,}25$ a következőben (vagyis a $d_{k-1}$ előző szimbólum ennyivel szól bele a $k$-adik mintába), a többi nulla. A döntési küszöbök $0$ és $\\pm2{,}3$.

**Kérdés:** Alkalmas-e ez az elemi jel négyszintű átvitelre, vagyis nyitva marad-e a szem?`,
    source: 'elővizsga 2013.12.16., 9. c)',
    start: `A minta $y_k=h_0\\,d_k+h_1\\,d_{k-1}$. A szimmetria miatt elég a pozitív szimbólumokat ($+1$, $+3$) nézni, mindegyiket mind a négy lehetséges előző szimbólummal.

- Minden $d_k$-hoz keresd meg a minták **szélső** értékeit (az előző szimbólum $\\pm3$).
- Nézd meg, hogy a $+1$-hez tartozó minták $0$ és $2{,}3$ között, a $+3$-hoz tartozók $2{,}3$ fölött maradnak-e.
- Végül fogalmazd meg az általános feltételt $h_0$, $h_1$ és $M$ között.`,
    steps: [
      {
        id: 'plus1_min',
        prompt: 'Mekkora a $d_k=+1$ szimbólum legkisebb mintája (a legrosszabb előző szimbólummal)?',
        hints: ['A legrosszabb előző szimbólum a legnagyobb abszolút értékű ellentétes: $d_{k-1}=-3$.', '$y=1{,}15+0{,}25\\cdot(-3)$'],
        expected: { kind: 'number', value: 0.4, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.9, unit: '' }, msg: 'Ez $d_{k-1}=-1$-gyel jön ki. Négyszintű jelnél az előző szimbólum $-3$ is lehet, az a legrosszabb.' },
          { when: { kind: 'number', value: 1.9, unit: '' }, msg: 'Ez a **legnagyobb** minta ($d_{k-1}=+3$). A $0$ küszöb felé a $d_{k-1}=-3$ visz.' },
        ],
        explain: `**Képlet:** $y_k=h_0\\,d_k+h_1\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+1$, $d_{k-1}\\mapsto-3$

**Számolva:** $y=1{,}15-0{,}75=0{,}40$

A $+1$ mintái: $0{,}40;\\ 0{,}90;\\ 1{,}40;\\ 1{,}90$, mind $0$ és $2{,}3$ között.`,
      },
      {
        id: 'plus3_min',
        prompt: 'Mekkora a $d_k=+3$ szimbólum legkisebb mintája?',
        hints: ['Most a $2{,}3$-as küszöb felé kell nézni: $d_{k-1}=-3$.', '$y=3\\cdot1{,}15+0{,}25\\cdot(-3)$'],
        expected: { kind: 'number', value: 2.7, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.2, unit: '' }, msg: 'Ez $d_{k-1}=-1$-gyel jön ki. A legrosszabb előző szimbólum $-3$.' },
          { when: { kind: 'number', value: 0.4, unit: '' }, msg: 'A $d_k=+3$ szimbólum saját része $3h_0=3{,}45$, nem $1{,}15$.' },
        ],
        explain: `**Képlet:** $y_k=h_0\\,d_k+h_1\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+3$, $d_{k-1}\\mapsto-3$

**Számolva:** $y=3{,}45-0{,}75=2{,}70>2{,}3$ ✓

| $d_{k-1}$ | $-3$ | $-1$ | $+1$ | $+3$ |
|---|---|---|---|---|
| $d_k=+1$ | 0,40 | 0,90 | 1,40 | 1,90 |
| $d_k=+3$ | 2,70 | 3,20 | 3,70 | 4,20 |`,
      },
      {
        id: 'feltetel',
        prompt: 'Mi az általános feltétele annak, hogy az $M$-szintű szem nyitva maradjon?',
        hints: ['A legrosszabb sor szélei $h_0\\pm(M-1)h_1$; ez nem lépheti át a $0$-t.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h_0>(M-1)\\,h_1$', correct: true },
            { text: '$h_0>h_1$', why: 'Ez csak kétszintű jelnél elég ($M-1=1$). Négyszintűnél az előző szimbólum $\\pm3$ is lehet, ezért $3h_1$-gyel kell összevetni.' },
            { text: '$h_0>M\\,h_1$', why: 'A legnagyobb szimbólum abszolút értéke $M-1=3$, nem $M=4$. Ez túl szigorú feltétel.' },
            { text: '$h_0>2\\,h_1$', why: 'A 2-es szorzó a küszöbök távolságából jöhetne, de a zavaró tag legfeljebb $(M-1)h_1=3h_1$.' },
          ],
        },
        explain: '**Feltétel:** $h_0>(M-1)\\,h_1$. **Itt:** $1{,}15>3\\cdot0{,}25=0{,}75$ ✓. A legrosszabb sor szélei $h_0\\pm(M-1)h_1$, és ezek nem léphetik át a $0$-t, illetve a $2h_0$-nál lévő küszöböt.',
      },
      {
        id: 'alkalmas',
        prompt: 'Alkalmas-e az elemi jel négyszintű átvitelre? (igen/nem)',
        hints: ['Minden $+1$-es minta $0$ és $2{,}3$ közé, minden $+3$-as $2{,}3$ fölé esett?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'Nézd meg újra a táblázatot: a $+1$ mintái $0{,}40\\ldots1{,}90$, a $+3$-éi $2{,}70\\ldots4{,}20$. Egyik sem lépi át a küszöböt.' }],
        explain: 'Igen, alkalmas: a szem nyitva marad. A negatív szimbólumok a pozitívak tükörképei, ott is ugyanígy teljesül.',
      },
    ],
    summary: `- $+1$ mintái: $0{,}40\\ldots1{,}90$ (küszöbök: $0$ és $2{,}3$ között) ✓
- $+3$ mintái: $2{,}70\\ldots4{,}20$ ($2{,}3$ fölött) ✓
- **Alkalmas**, mert $h_0=1{,}15>(M-1)h_1=0{,}75$.

**Csapda:** négyszintűnél az előző szimbólum $\\pm3$ is lehet, nem elég $\\pm1$-gyel számolni.`,
  },
  // ------------------------------------------------------------------ K052
  {
    id: 'ka_052',
    exam: 'K 052',
    topic: 'ka08',
    title: 'Négyszintű PAM, h₀ = 1,25, h₁ = 0,45: bezárul a szem',
    statement: `Egy PAM-rendszer elemi jele $1{,}25$ a $(0,T)$ és $0{,}45$ a $(T,2T)$ szakaszon, a mintavétel $3T/4$-nél van. Így a minták: $h_0=1{,}25$ a saját szimbólumtól, $h_1=0{,}45$ az előzőtől ($d_{k-1}$). A jel négyszintű: $d_k\\in\\{-3,-1,+1,+3\\}$.

**Kérdés:** Alkalmas-e ez az elemi jel négyszintű átvitelre?`,
    source: 'Moodle 2020.05.26., Q2 c)',
    start: `Itt a küszöböket neked kell meghatároznod: ISI nélkül a vett szintek $h_0d_k$, és a küszöb két szomszédos szint közepén van.

- Számold ki a felső küszöböt.
- Aztán írd fel $y_k=h_0d_k+h_1d_{k-1}$-et a legrosszabb előző szimbólumokkal ($\\pm3$), és nézd meg, átlépi-e valamelyik a küszöböt.
- Gyors próba: $h_0>(M-1)h_1$ teljesül-e?`,
    steps: [
      {
        id: 'kuszob',
        prompt: 'Hol van a $+1$ és $+3$ szimbólumot elválasztó döntési küszöb?',
        hints: ['ISI nélkül a vett szintek $h_0\\cdot1=1{,}25$ és $h_0\\cdot3=3{,}75$.', 'A küszöb a kettő közepén: $\\dfrac{1{,}25+3{,}75}{2}$.'],
        expected: { kind: 'number', value: 2.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a küszöb a szimbólumok skáláján ($\\pm1$, $\\pm3$ között). A vett szintek $h_0$-szorosak, a küszöb is: $2h_0$.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Összeadtad a két szintet, de felezni is kell: a küszöb a két szint közepén van.' },
        ],
        explain: `**Képlet:** küszöb $=\\dfrac{h_0\\cdot1+h_0\\cdot3}{2}=2h_0$

**Behelyettesítés:** $h_0\\mapsto1{,}25$

**Számolva:** $\\dfrac{1{,}25+3{,}75}{2}=2{,}5$

Döntés: $y>2{,}5\\to+3$, $0<y<2{,}5\\to+1$ (és tükrösen a negatív oldalon).`,
      },
      {
        id: 'plus1_rossz',
        prompt: 'Mekkora a minta, ha $d_k=+1$ és $d_{k-1}=-3$?',
        hints: ['$y=1{,}25\\cdot1+0{,}45\\cdot(-3)$'],
        expected: { kind: 'number', value: -0.1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.8, unit: '' }, msg: 'Ez $d_{k-1}=-1$-gyel jön ki. A kérdés a $-3$-as előző szimbólumra vonatkozik.' },
          { when: { kind: 'number', value: 2.6, unit: '' }, msg: 'Ez $d_{k-1}=+3$-mal jön ki. Itt az előző szimbólum $-3$.' },
        ],
        explain: `**Képlet:** $y_k=h_0\\,d_k+h_1\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+1$, $d_{k-1}\\mapsto-3$

**Számolva:** $y=1{,}25-1{,}35=-0{,}10<0$

A vevő negatív szimbólumot dönt: **hiba**. (A másik irányban $+1$ után $+3$ jön: $1{,}25+1{,}35=2{,}60>2{,}5$, a vevő $+3$-at dönt, ez is hiba.)`,
      },
      {
        id: 'plus3_rossz',
        prompt: 'Mekkora a minta, ha $d_k=+3$ és $d_{k-1}=-3$?',
        hints: ['$y=1{,}25\\cdot3+0{,}45\\cdot(-3)$'],
        expected: { kind: 'number', value: 2.4, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.3, unit: '' }, msg: 'Ez $d_{k-1}=-1$-gyel jön ki. Az előző szimbólum itt $-3$.' },
          { when: { kind: 'number', value: -0.1, unit: '' }, msg: 'A saját tag $3h_0=3{,}75$, nem $1{,}25$: a $d_k=+3$ szimbólumot számoljuk.' },
        ],
        explain: `**Képlet:** $y_k=h_0\\,d_k+h_1\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+3$, $d_{k-1}\\mapsto-3$

**Számolva:** $y=3{,}75-1{,}35=2{,}40<2{,}5$: a vevő $+1$-et dönt, **hiba**.

| $d_{k-1}$ | $-3$ | $-1$ | $+1$ | $+3$ |
|---|---|---|---|---|
| $d_k=+1$ | −0,10 | 0,80 | 1,70 | 2,60 |
| $d_k=+3$ | 2,40 | 3,30 | 4,20 | 5,10 |`,
      },
      {
        id: 'alkalmas',
        prompt: 'Alkalmas-e az elemi jel négyszintű átvitelre? (igen/nem)',
        hints: ['Gyors próba: $h_0>(M-1)h_1$, vagyis $1{,}25>3\\cdot0{,}45$?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Kétszintű jelnél valóban jó lenne ($1{,}25\\pm0{,}45>0$), de négyszintűnél három esetben is rossz döntés születik: $1{,}25<3\\cdot0{,}45=1{,}35$.' }],
        explain: 'Nem alkalmas, a szem bezárul: $h_0=1{,}25<(M-1)h_1=1{,}35$. Kétszintű jelnél viszont jó lenne: $y=1{,}25\\pm0{,}45$, vagyis $0{,}8$ vagy $1{,}7$, mindig a $0$ jó oldalán.',
      },
    ],
    summary: `- Küszöbök: $0$ és $\\pm2{,}5$
- Hibás minták: $-0{,}10$ ($+1$ után $-3$), $2{,}60$ ($+1$ után $+3$), $2{,}40$ ($+3$ után $-3$)
- **Nem alkalmas** négyszintűre ($1{,}25<1{,}35$), kétszintűre igen.

**Csapda:** a küszöb a vett szintek ($h_0d_k$) között van, nem a $\\pm2$-n.`,
  },
  // ------------------------------------------------------------------ K053
  {
    id: 'ka_053',
    exam: 'K 053',
    topic: 'ka08',
    title: 'Bithiba-valószínűség Gauss-zajban, 2 és 4 szint',
    statement: `Egy bináris PAM-rendszerben a minta távolsága a döntési küszöbtől $h_0$. A vevőben Gauss-eloszlású zaj van, a szórása $\\sigma$, és $h_0/\\sigma=4$. Táblázatból: $\\Phi(-4)\\approx3{,}17\\cdot10^{-5}$, ahol $\\Phi$ a standard normális eloszlásfüggvény.

**Kérdés:** Mekkora a $p$ bithiba-valószínűség, és mekkora lenne négyszintű PAM-nál ugyanekkora $h_0$ mellett?`,
    source: 'tárgyi képletgyűjtemény (Infokommunikáció-képletek-FINAL)',
    start: `Hiba akkor van, ha a zaj a mintát a küszöb rossz oldalára viszi: $h_0$-nál nagyobb és ellentétes előjelű. Ennek valószínűsége a normális eloszlás farka.

- Kétszintű jelnél minden szimbólum csak **egy** irányba tévedhet.
- Többszintűnél a belső szintek **két** irányba is, a szélsők csak egybe: ezt átlagold a szintekre.

Figyelj, melyik $\\Phi$-t használod: itt $\\Phi$ az eloszlásfüggvény, tehát a farok $\\Phi(-4)$.`,
    steps: [
      {
        id: 'p2',
        prompt: 'Mekkora a bithiba-valószínűség kétszintű jelnél? (pl. `3,17e-5`)',
        hints: ['$p=\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$', '$h_0/\\sigma=4$, tehát $p=\\Phi(-4)$.'],
        expected: { kind: 'number', value: 3.17e-5, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 0.9999683, unit: '' }, msg: 'Ez $\\Phi(+4)$, a helyes döntés valószínűsége. A hiba a farok: $\\Phi(-4)$. (A TMIT-gyakorlat $\\Phi$-je a komplementer függvény, ott ugyanez $\\Phi(4)$; írd le, melyiket használod.)' },
          { when: { kind: 'number', value: 6.34e-5, unit: '' }, msg: 'Kétszintű jelnél egy szimbólum csak egy irányba tévedhet (a küszöb felé), ezért nem kell 2-vel szorozni.' },
        ],
        explain: `**Képlet:** $p=\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$

**Behelyettesítés:** $h_0/\\sigma\\mapsto4$

**Számolva:** $p=\\Phi(-4)\\approx3{,}2\\cdot10^{-5}$`,
      },
      {
        id: 'pl_kepl',
        prompt: 'Írd fel az $L$ szintű hibavalószínűséget a kétszintű $p_2=\\Phi(-h_0/\\sigma)$ értékkel! (írd: `L`, `p_2`)',
        hints: ['$L$ szintből 2 szélső (egy irányba téved), $L-2$ belső (két irányba).', 'Átlagosan $\\dfrac{2\\cdot1+(L-2)\\cdot2}{L}$ irány.'],
        expected: { kind: 'formula', expr: '2*(L-1)/L*p_2', vars: { L: [2, 16], p_2: [1e-6, 1e-3] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*p_2', vars: { L: [2, 16], p_2: [1e-6, 1e-3] } }, msg: 'Ez akkor igaz, ha **minden** szint két irányba tévedhet. A két szélső szint csak egy irányba: ezért $2\\cdot\\dfrac{L-1}{L}$ a szorzó.' },
          { when: { kind: 'formula', expr: '(L-1)/L*p_2', vars: { L: [2, 16], p_2: [1e-6, 1e-3] } }, msg: 'Hiányzik a 2-es szorzó: $L=2$-re ennek $p_2$-t kellene adnia, de $p_2/2$ jön ki.' },
        ],
        explain: '$p_L=2\\cdot\\dfrac{L-1}{L}\\cdot\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$. Ellenőrzés: $L=2$-re $2\\cdot\\frac12=1$, visszakapjuk a kétszintűt.',
      },
      {
        id: 'p4',
        prompt: 'Mekkora a hibavalószínűség négyszintű jelnél ugyanekkora $h_0$ mellett?',
        hints: ['$p=2\\cdot\\dfrac{L-1}{L}\\cdot\\Phi(-4)$, $L=4$', '$p=1{,}5\\cdot3{,}17\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 4.755e-5, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 6.34e-5, unit: '' }, msg: 'Ez a $2\\Phi(-4)$: úgy számoltál, mintha mind a négy szint két irányba tévedhetne. A két szélső csak egybe.' },
          { when: { kind: 'number', value: 3.17e-5, unit: '' }, msg: 'Ez a kétszintű eredmény. Négyszintűnél a belső szintek két irányba is tévedhetnek, ezért nagyobb a hiba.' },
          { when: { kind: 'number', value: 2.3775e-5, unit: '' }, msg: 'Kimaradt a 2-es szorzó: $2\\cdot\\frac{3}{4}=1{,}5$, nem $0{,}75$.' },
        ],
        explain: `**Képlet:** $p=2\\cdot\\dfrac{L-1}{L}\\cdot\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$

**Behelyettesítés:** $L\\mapsto4$, $\\Phi(-4)\\mapsto3{,}17\\cdot10^{-5}$

**Számolva:** $p=1{,}5\\cdot3{,}17\\cdot10^{-5}\\approx4{,}8\\cdot10^{-5}$

Miért $1{,}5$-szörös: a két szélső szint csak egy irányba tévedhet, a két belső mindkét irányba ($\\frac{1+2+2+1}{4}=1{,}5$).`,
      },
    ],
    summary: `| szintszám | $p$ |
|---|---|
| 2 | $\\Phi(-4)\\approx3{,}2\\cdot10^{-5}$ |
| 4 | $1{,}5\\,\\Phi(-4)\\approx4{,}8\\cdot10^{-5}$ |

**Csapda:** a TMIT-gyakorlat $\\Phi$-je a komplementer függvény, ott ugyanez $\\Phi(4)$. Írd le, melyiket használod.`,
  },
  // ------------------------------------------------------------------ K054
  {
    id: 'ka_054',
    exam: 'K 054',
    topic: 'ka08',
    title: 'Duobináris átvitel prekódolással',
    statement: `Duobináris (Nyquist II.) átvitelnél az adó előbb prekódol: $b_k=a_k\\oplus b_{k-1}$, a kezdőérték $b_0=0$. Az átvitt szint $c_k=b_k+b_{k-1}\\in\\{0,1,2\\}$. Az elküldendő bitsor $a=1011001$.

**Kérdés:** Milyen $c_k$ szintsorozat megy át a vonalon, és hogyan kapja vissza a vevő a biteket?`,
    source: 'összefoglaló 01 §6, ellenőrzött duobináris példa',
    start: `Készíts táblázatot $k=1\\ldots7$ oszlopokkal, három sorral: $a_k$, $b_k$, $c_k$.

- Először a $b_k$ sort töltsd ki balról jobbra ($b_0=0$-ból indulva, XOR az előző $b$-vel).
- Aztán a $c_k$ sort: két szomszédos $b$ összege (közönséges összeadás, nem XOR!).
- Végül nézd meg, milyen egyszerű szabállyal kapod vissza $a_k$-t $c_k$-ból.`,
    steps: [
      {
        id: 'b',
        prompt: 'Add meg a prekódolt $b_k$ sorozatot ($k=1\\ldots7$), egybeírva!',
        hints: ['$b_1=a_1\\oplus b_0=1\\oplus0=1$, $b_2=a_2\\oplus b_1=0\\oplus1=1$', 'Folytasd: $b_3=1\\oplus1=0$, $b_4=1\\oplus0=1$, …'],
        expected: { kind: 'term', accept: ['1101110'] },
        mistakes: [{ when: { kind: 'term', accept: ['1011001'] }, msg: 'Ez az eredeti $a$ bitsor. A prekódolás: minden bitet XOR-olj az **előző $b$**-vel.' }],
        explain: `**Képlet:** $b_k=a_k\\oplus b_{k-1}$, $b_0=0$

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $a_k$ | 1 | 0 | 1 | 1 | 0 | 0 | 1 |
| $b_k$ | 1 | 1 | 0 | 1 | 1 | 1 | 0 |`,
      },
      {
        id: 'c',
        prompt: 'Milyen $c_k$ szintsorozat megy át a vonalon? (egybeírva, pl. `1221…`)',
        hints: ['$c_k=b_k+b_{k-1}$, közönséges összeadás, $b_0=0$.', '$c_1=1+0=1$, $c_2=1+1=2$, $c_3=0+1=1$, …'],
        expected: { kind: 'term', accept: ['1211221'] },
        mistakes: [
          { when: { kind: 'term', accept: ['1112101'] }, msg: 'Ez $a_k+a_{k-1}$, vagyis prekódolás nélküli duobináris. Itt a prekódolt $b$ sorozat szomszédos elemeit kell összeadni.' },
          { when: { kind: 'term', accept: ['1011001'] }, msg: 'Ez $b_k\\oplus b_{k-1}$ (XOR), ami visszaadja $a$-t. A vonalon közönséges összeg megy: $c_k\\in\\{0,1,2\\}$.' },
        ],
        explain: `**Képlet:** $c_k=b_k+b_{k-1}$

**Számolva:**

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $b_k$ | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| $c_k$ | 1 | 2 | 1 | 1 | 2 | 2 | 1 |

A vonalon $c=1,2,1,1,2,2,1$ megy át.`,
      },
      {
        id: 'vevo',
        prompt: 'Hogyan dönt a vevő $c_k$-ból?',
        hints: ['Vesd össze a $c_k$ és az $a_k$ sort: mikor $1$ az $a_k$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a_k=c_k\\bmod2$: az $1\\to1$, a $0$ és $2\\to0$', correct: true },
            { text: '$a_k=c_k-a_{k-1}$, az előző döntésből', why: 'Ez a prekódolás nélküli duobináris dekódolása: egy hibás döntés így végigterjed. A prekódolás éppen ezt kerüli el.' },
            { text: '$a_k=c_k/2$: a $2\\to1$, a többi $\\to0$', why: 'Vesd össze a táblázattal: $c=1$-nél $a=1$, $c=2$-nél $a=0$. Fordítva van.' },
            { text: '$a_k=1$, ha $c_k\\ge1$, különben $0$', why: 'A $c=2$-höz $a=0$ tartozik ($k=2,5,6$), ez a szabály ott hibázna.' },
          ],
        },
        explain: 'A vevő $a_k=c_k\\bmod2$ alapján dönt: $1\\to1$, $0$ és $2\\to0$, így $1011001$ jön vissza. A vevő minden szimbólumról **önállóan** dönt, egy hibás döntés nem terjed tovább. Ára: két szint helyett három van, ezért azonos csúcsértéknél kisebb a zajtartalék; cserébe a sávszélesség $1/(2T)$ lehet.',
      },
    ],
    summary: `- $b=1101110$, $c=1,2,1,1,2,2,1$
- Vevő: $a_k=c_k\\bmod2$ → $1011001$ ✓

**Csapda:** $c_k$ közönséges összeg ($0,1,2$), nem XOR; prekódolás nélkül a vevő az előző döntésére támaszkodna, és a hiba terjedne.`,
  },
  // ------------------------------------------------------------------ K055
  {
    id: 'ka_055',
    exam: 'K 055',
    topic: 'ka08',
    title: 'Lekerekített spektrum: R_s, R_b és α',
    statement: `Egy elemi jel spektruma $0{,}8\\,\\mathrm{MHz}$-ig állandó, onnan $1{,}2\\,\\mathrm{MHz}$-ig nullára csökken, és $1\\,\\mathrm{MHz}$-en éppen a fele. A rendszer négyszintű.

**Kérdés:** Mekkora $R_s=1/T$ jelzési sebességgel nincs ISI, mekkora így az $R_b$ bitsebesség, és mekkora az $\\alpha$ lekerekítés?`,
    source: '5-ösöm 11. oldal (Tankönyv o3.3)',
    start: `Rajzold fel a spektrumot: vízszintes szakasz $0{,}8$ MHz-ig, ferde lecsengés $1{,}2$ MHz-ig. A felére esés pontja a Nyquist-frekvencia, $\\dfrac1{2T}$.

- Ebből $R_s=1/T$.
- A bitsebességhez kell, hány bitet visz egy négyszintű szimbólum.
- A lekerekítéshez a spektrum végét (a sávszélességet) vesd össze a Nyquist-frekvenciával: $B=\\dfrac{1+\\alpha}{2T}$.`,
    steps: [
      {
        id: 'rs',
        prompt: 'Mekkora az ISI-mentes $R_s=1/T$ jelzési sebesség?',
        hints: ['A felére esés pontja $\\dfrac1{2T}=1\\ \\mathrm{MHz}$.', '$\\dfrac1T=2\\cdot1\\ \\mathrm{MHz}$'],
        expected: { kind: 'number', value: 2, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'MBd' }, msg: 'Az 1 MHz az $\\dfrac1{2T}$. A jelzési sebesség $1/T$, ennek kétszerese.' },
          { when: { kind: 'number', value: 2.4, unit: 'MBd' }, msg: 'A spektrum végét ($1{,}2$ MHz) vetted $\\dfrac1{2T}$-nek. A szimmetriapont a felére esés helye, 1 MHz.' },
          { when: { kind: 'number', value: 1.6, unit: 'MBd' }, msg: 'A lapos szakasz végét ($0{,}8$ MHz) vetted $\\dfrac1{2T}$-nek. A szimmetriapont a felére esés helye, 1 MHz.' },
        ],
        explain: `**Képlet:** $\\dfrac1{2T}=f_\\text{fél}\\ \\Rightarrow\\ R_s=\\dfrac1T=2f_\\text{fél}$

**Behelyettesítés:** $f_\\text{fél}\\mapsto1\\ \\mathrm{MHz}$

**Számolva:** $R_s=1/T=2\\ \\mathrm{MBd}$`,
      },
      {
        id: 'rb',
        prompt: 'Mekkora az $R_b$ bitsebesség?',
        hints: ['$R_b=R_s\\log_2M$, $M=4$', '$R_b=2\\ \\mathrm{MBd}\\cdot2$'],
        expected: { kind: 'number', value: 4, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'Mbit/s' }, msg: '$M=4$-gyel szoroztál. Egy négyszintű szimbólum $\\log_24=2$ bitet visz.' },
          { when: { kind: 'number', value: 2, unit: 'Mbit/s' }, msg: 'Ez a jelzési sebesség. Négyszintű jelnél egy szimbólum 2 bit.' },
        ],
        explain: `**Képlet:** $R_b=R_s\\log_2M$

**Behelyettesítés:** $R_s\\mapsto2\\cdot10^6\\ \\mathrm{Bd}$, $M\\mapsto4$

**Számolva:** $R_b=2\\cdot10^6\\cdot2=4\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'alfa',
        prompt: 'Mekkora az $\\alpha$ lekerekítési tényező?',
        hints: ['Alapsávban $B=\\dfrac{1+\\alpha}{2T}$, és $B$ a spektrum vége: $1{,}2$ MHz.', '$\\alpha=\\dfrac{B}{1/(2T)}-1=\\dfrac{1{,}2}{1}-1$'],
        expected: { kind: 'number', value: 0.2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.2, unit: '' }, msg: 'Ez $1+\\alpha$. Vonj ki belőle 1-et.' },
          { when: { kind: 'number', value: 0.4, unit: '' }, msg: 'A $0{,}4$ MHz a teljes lecsengő szakasz szélessége ($1{,}2-0{,}8$). Az $\\alpha$ a félszélesség aránya a Nyquist-frekvenciához: $0{,}2/1$.' },
        ],
        explain: `**Képlet:** $B=\\dfrac{1+\\alpha}{2T}\\ \\Rightarrow\\ \\alpha=\\dfrac{B}{1/(2T)}-1$

**Behelyettesítés:** $B\\mapsto1{,}2\\ \\mathrm{MHz}$, $\\dfrac1{2T}\\mapsto1\\ \\mathrm{MHz}$

**Számolva:** $\\alpha=1{,}2-1=0{,}2$ ($20\\,\\%$)

Ellenőrzés: a lapos rész vége $\\dfrac{1-\\alpha}{2T}=0{,}8\\ \\mathrm{MHz}$ ✓.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $R_s=1/T$ | 2 MBd |
| $R_b$ | 4 Mbit/s |
| $\\alpha$ | 0,2 (20 %) |

**Csapda:** a Nyquist-frekvencia a felére esés pontja (1 MHz), nem a spektrum vége és nem a lapos rész vége.`,
  },
]
