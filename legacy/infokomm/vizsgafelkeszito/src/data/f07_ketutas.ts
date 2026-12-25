import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f07_ketutas.tex (számok: szamitas/f07_ketutas.py)
// Tárgyi konvenció: a szakaszcsillapítás az antennanyereségeket is tartalmazza, a_sz = 10 lg(P_be/P_R) = a − G_T − G_R.

export const tasks: Task[] = [
  {
    id: 'e09_3',
    exam: '2009/3',
    topic: 'ketutas',
    title: 'Melyik szerelő? (kétutas terjedés, 900 MHz)',
    statement: `Ön egy, a 900 MHz-es sávban működő GSM-szolgáltató vezető mérnöke mellett tölti szakmai gyakorlatát. A főnöke próbára akarván tenni az Ön tudását, egy furcsa kérdéssel lepi meg: a mérési adatok alapján meg kell mondania, hogy a cég két Kovács János nevű szerelője közül melyik végezte el egy, az Alföldön található bázisállomás karbantartását. A két szerelő között szembetűnő különbség, hogy egyikük nagyon alacsony, nagyjából 150 cm, míg a másik nagyon magas, kb. 210 cm. A bázisállomáshoz, amelynek antennája $33\\tfrac13$ méter magasan helyezkedik el, a pontosan É–D irányú főútról egy pontosan K-re vezető aszfaltozott, 3 km hosszúságú bekötőúton juthatunk el. A talajreflexiós tényező értéke $-1$.

- a) Melyik szerelő dolgozott, ha a bekötőúton a kereszteződéstől számítva az első térerősségmaximumot 2160 m-nél tapasztalta? (4 pont)
- b) Mekkora a szakaszcsillapítás decibelben kifejezve az a) pontban meghatározott helyen a karbantartó fejmagasságában, ha tudjuk, hogy az adóteljesítmény 10 W, a bázisállomás antennájának nyeresége 6 dB, a karbantartó által használt mérőfejé pedig 0 dB, és vele 80 nW vett teljesítményt mérünk? (5 pont)
- c) Mekkora lesz a vett jel teljesítménye a karbantartó fejmagasságában, ha a toronyig hátralevő távolság egyharmadát megtesszük? (6 pont)
- d) Mekkora lesz a szakaszcsillapítás, ha a b) feladatrészhez képest a hátralevő távolság további egynegyedét megtesszük? (5 pont)
- e) Bónusz kérdés: Milyen megoldást javasolna arra, hogy a b) pontban említett helyzetben a szabadtéri terjedés esetén mérhető vett teljesítményt vizsgálni tudjuk? (+5 pont)`,
    source: '2009.12.15. elővizsga, 3. feladat (VikWiki, szó szerint)',
    start: `Rajzold fel: torony a bekötőút végén ($h_T=33\\tfrac13$ m), a mérőfej a szerelő fejmagasságában ($h_R$ = testmagasság). Tökéletes reflexiónál ($\\Gamma=-1$) a vett tér a szabadtérinek
$$\\frac{E_r}{E_0}=2\\left\\lvert\\sin\\psi\\right\\rvert,\\qquad \\psi=\\frac{2\\pi h_Th_R}{\\lambda r},$$
ahol $r$ a **toronytól** mért távolság (a feladat a kereszteződéstől méri!).

- a) Az első maximum, amit a kereszteződéstől befelé haladva találunk, a $\\psi=\\pi/2$-es (legtávolabbi) maximum. Ebből $h_R$.
- b) A szakaszcsillapítás a tárgy konvenciója szerint az antennanyereségeket is tartalmazza: csak a mért teljesítményarány kell.
- c), d) Mivel $\\psi\\propto1/r$ és $E_0\\propto1/r$, a vett teljesítmény új helyen: $P\\propto\\sin^2\\psi/r^2$. Arányt számolj a b) pontbeli helyhez képest.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz 900 MHz-en?',
        hints: ['$\\lambda=c/f$, $c=3\\cdot10^8\\ \\mathrm{m/s}$.'],
        expected: { kind: 'number', value: 0.3333, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'm' }, msg: 'Fordítva osztottál ($f/c$ jellegű hiba) vagy rossz a prefix: $3\\cdot10^8/(900\\cdot10^6)=1/3$.' },
          { when: { kind: 'number', value: 333333, unit: 'm' }, msg: 'A 900-at Hz-ként helyettesítetted. $f=900\\ \\mathrm{MHz}=9\\cdot10^8\\ \\mathrm{Hz}$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto900\\cdot10^6\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=1/3\\ \\mathrm{m}\\approx0{,}333\\ \\mathrm{m}$.',
      },
      {
        id: 'rb',
        prompt: 'a) Milyen messze van a maximum helye a **toronytól**?',
        hints: ['A 2160 m-t a kereszteződéstől mérték, a 3 km-es út a toronyig vezet.'],
        expected: { kind: 'number', value: 840, unit: 'm', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2160, unit: 'm' }, msg: 'A 2160 m a **kereszteződéstől** mért távolság. A kétutas képletben $r$ a toronytól (adótól) mért távolság: $3000-2160$.' },
          { when: { kind: 'number', value: 5160, unit: 'm' }, msg: 'A bekötőút a toronyhoz vezet, tehát a toronyig hátralevő út $3000-2160$, nem az összegük.' },
        ],
        explain: '**Képlet:** $r_b=L-x$. **Behelyettesítés:** $L\\mapsto3000\\ \\mathrm{m}$, $x\\mapsto2160\\ \\mathrm{m}$. **Számolva:** $r_b=840\\ \\mathrm{m}$ a toronytól.',
      },
      {
        id: 'melyik_max',
        prompt: 'a) A kereszteződéstől a torony felé haladva melyik maximumot találjuk meg **elsőként**?',
        hints: [
          '$\\psi=2\\pi h_Th_R/(\\lambda r)$: a torony felé haladva $r$ csökken, tehát $\\psi$ nő.',
          'A kereszteződésnél (3000 m) $\\psi$ még kicsi (210 cm-es fejnél $0{,}14\\pi$). Melyik maximumot éri el először, ahogy nő?',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $\\psi=\\pi/2$-höz tartozót', correct: true },
            { text: 'A $\\psi=3\\pi/2$-höz tartozót', why: 'A $3\\pi/2$-es maximum a toronyhoz **közelebb** van ($r$ harmada). Kívülről befelé haladva előbb a $\\pi/2$-est érjük el.' },
            { text: 'A $\\psi=\\pi$-hez tartozót', why: '$\\sin\\pi=0$: ott **kioltás** (minimum) van, nem maximum.' },
            { text: 'A $\\psi=0$-hoz tartozót', why: '$\\sin0=0$: nagyon messze a tér nullához tart. Maximum ott van, ahol $\\lvert\\sin\\psi\\rvert=1$.' },
          ],
        },
        explain: 'A kereszteződéstől befelé $\\psi$ $0{,}14\\pi$-ről nő; az első maximum a $\\psi=\\pi/2$-es, a legtávolabbi maximum ($r_0=4h_Th_R/\\lambda$).',
      },
      {
        id: 'hr_kepl',
        prompt: 'a) Fejezd ki a vevőmagasságot a $\\psi=\\pi/2$ feltételből! (jelek: `lambda`, `r`, `h_T`)',
        hints: ['$\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{2}$; rendezd $h_R$-re.'],
        expected: { kind: 'formula', expr: 'lambda*r/(4*h_T)', vars: { lambda: [0.1, 2], r: [100, 5000], h_T: [5, 50] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'lambda*r/(2*h_T)', vars: { lambda: [0.1, 2], r: [100, 5000], h_T: [5, 50] } }, msg: 'Ez a $\\psi=\\pi$ (kioltás) feltételből jönne. A maximumhoz $\\psi=\\pi/2$ kell: $2\\pi h_Th_R/(\\lambda r)=\\pi/2$ → $4h_T$ a nevezőben.' },
          { when: { kind: 'formula', expr: '4*h_T/(lambda*r)', vars: { lambda: [0.1, 2], r: [100, 5000], h_T: [5, 50] } }, msg: 'Fordítva rendezted. $h_R=\\lambda r/(4h_T)$.' },
        ],
        explain: '**Képlet:** $h_R=\\dfrac{\\lambda\\,r_b}{4h_T}$ — a legtávolabbi maximum ($r_0=4h_Th_R/\\lambda$) $h_R$-re rendezve.',
      },
      {
        id: 'hr',
        prompt: 'a) Mekkora a vevő (fej) magassága?',
        hints: ['$\\lambda=1/3\\ \\mathrm{m}$, $r_b=840\\ \\mathrm{m}$, $h_T=100/3\\ \\mathrm{m}$.', '$h_R=\\dfrac{(1/3)\\cdot840}{4\\cdot100/3}=\\dfrac{280}{133{,}3}$'],
        expected: { kind: 'number', value: 2.1, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4.2, unit: 'm' }, msg: 'Ez a $\\psi=\\pi$ feltétellel jönne ki ($2h_T$ a nevezőben), az viszont kioltás. Maximumhoz $4h_T$ kell.' },
          { when: { kind: 'number', value: 5.4, unit: 'm' }, msg: 'A kereszteződéstől mért 2160 m-rel számoltál. A toronytól mért $r_b=840\\ \\mathrm{m}$ kell.' },
        ],
        explain: `**Képlet:** $h_R=\\dfrac{\\lambda\\,r_b}{4h_T}$

**Behelyettesítés:** $\\lambda\\mapsto\\tfrac13\\ \\mathrm{m}$, $r_b\\mapsto840\\ \\mathrm{m}$, $h_T\\mapsto\\tfrac{100}{3}\\ \\mathrm{m}$

**Számolva:** $h_R=\\dfrac{280}{133{,}3}=2{,}1\\ \\mathrm{m}$`,
      },
      {
        id: 'szerelo',
        prompt: 'a) Melyik szerelő dolgozott?',
        hints: ['Számold ki mindkettőre az első maximum helyét: $r_0=4h_Th_R/\\lambda$, a kereszteződéstől $3000-r_0$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A magas, kb. 210 cm-es', correct: true },
            { text: 'Az alacsony, kb. 150 cm-es', why: '1,5 m-es fejjel $r_0=4\\cdot\\tfrac{100}{3}\\cdot1{,}5/\\tfrac13=600\\ \\mathrm{m}$, ez a kereszteződéstől 2400 m lenne, nem 2160 m.' },
            { text: 'Nem dönthető el, mert a reflexió miatt mindkettőnél ugyanott van a maximum', why: 'A maximum helye $r_0=4h_Th_R/\\lambda$, egyenesen arányos a vevőmagassággal, tehát a két szerelőnél máshol van.' },
          ],
        },
        explain: `| szerelő | $h_R$ | $r_0=4h_Th_R/\\lambda$ | a kereszteződéstől |
|---|---|---|---|
| alacsony | 1,5 m | 600 m | 2400 m |
| magas | 2,1 m | 840 m | **2160 m** |

A **magas** szerelő dolgozott.`,
      },
      {
        id: 'asz_b',
        prompt: 'b) Mekkora a szakaszcsillapítás a maximumhelyen ($P_T=10\\ \\mathrm{W}$, $P_R=80\\ \\mathrm{nW}$, $G_T=6\\ \\mathrm{dB}$, $G_R=0\\ \\mathrm{dB}$)?',
        hints: [
          'A tárgy konvenciója: a szakaszcsillapítás az antennanyereségeket is tartalmazza, $a_\\mathrm{sz}=10\\lg(P_T/P_R)$. A mért 80 nW már az antennákon át jött.',
          '$10\\lg\\dfrac{10}{80\\cdot10^{-9}}=10\\lg(1{,}25\\cdot10^8)$',
        ],
        expected: { kind: 'number', value: 80.97, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 74.97, unit: 'dB' }, msg: 'Levontad a 6 dB-es antennanyereséget. A tárgy konvenciója szerint a szakaszcsillapítás a nyereségeket **tartalmazza**: csak $10\\lg(P_T/P_R)$ kell.' },
          { when: { kind: 'number', value: 86.97, unit: 'dB' }, msg: 'Hozzáadtad a 6 dB-t. A szakaszcsillapítás $10\\lg(P_T/P_R)$, a nyereségek már benne vannak a mért 80 nW-ban.' },
          { when: { kind: 'number', value: 161.94, unit: 'dB' }, msg: 'Teljesítményarányhoz $10\\lg$ kell, nem $20\\lg$.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=10\\lg\\dfrac{P_T}{P_R}$

**Behelyettesítés:** $P_T\\mapsto10\\ \\mathrm{W}$, $P_R\\mapsto80\\cdot10^{-9}\\ \\mathrm{W}$

**Számolva:** $a_\\mathrm{sz}=10\\lg(1{,}25\\cdot10^8)=80{,}97\\ \\mathrm{dB}$ $\\big(=40\\ \\mathrm{dBm}-(-40{,}97\\ \\mathrm{dBm})\\big)$

Az ideális kétutas elmélet itt $90{,}01-6{,}02-6=78{,}0\\ \\mathrm{dB}$-t adna; a feladat a mért adattal dolgoztat.`,
      },
      {
        id: 'rc',
        prompt: 'c) A toronyig hátralevő 840 m egyharmadát megtesszük. Milyen messze vagyunk ekkor a toronytól?',
        hints: ['$r_c=840\\cdot(1-1/3)$'],
        expected: { kind: 'number', value: 560, unit: 'm', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 280, unit: 'm' }, msg: 'A 280 m a **megtett** út (840 harmada). A toronytól hátralevő: $840-280$.' },
        ],
        explain: '**Számolva:** $r_c=840\\cdot\\tfrac23=560\\ \\mathrm{m}$.',
      },
      {
        id: 'psi_c',
        prompt: 'c) Mekkora itt a szinusz argumentuma, $\\psi_c$ (fokban)? (a b)-pontban $\\psi=90°$ volt)',
        hints: ['$\\psi\\propto1/r$: $\\psi_c=\\psi_b\\cdot\\dfrac{r_b}{r_c}$.', '$90°\\cdot840/560$'],
        expected: { kind: 'number', value: 135, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'fok' }, msg: 'Fordított arányossággal kell: $\\psi\\propto1/r$, közelebb a torony felé $\\psi$ **nő**: $90°\\cdot840/560$.' },
          { when: { kind: 'number', value: 90, unit: 'fok' }, msg: 'A $\\psi$ függ a távolságtól ($\\psi=2\\pi h_Th_R/(\\lambda r)$), új helyen új értéke van.' },
        ],
        explain: '**Képlet:** $\\psi_c=\\dfrac{\\pi}{2}\\cdot\\dfrac{r_b}{r_c}$. **Behelyettesítés:** $r_b\\mapsto840\\ \\mathrm{m}$, $r_c\\mapsto560\\ \\mathrm{m}$. **Számolva:** $\\psi_c=\\tfrac{\\pi}{2}\\cdot1{,}5=3\\pi/4=135°$, $\\sin^2\\psi_c=0{,}5$: már nem maximumban vagyunk.',
      },
      {
        id: 'pc',
        prompt: 'c) Mekkora itt a vett teljesítmény?',
        hints: [
          '$P_R\\propto\\sin^2\\psi/r^2$, a b)-beli helyen $\\sin^2\\psi=1$: $q_c=\\Big(\\dfrac{r_b}{r_c}\\Big)^2\\sin^2\\psi_c$.',
          '$q_c=1{,}5^2\\cdot0{,}5$, $P_{R,c}=q_c\\cdot80\\ \\mathrm{nW}$.',
        ],
        expected: { kind: 'number', value: 90, unit: 'nW', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 180, unit: 'nW' }, msg: 'Csak a szabadtéri $1/r^2$-es növekedést ($2{,}25$) vetted. A kétutas tényező is változik: $\\sin^2(3\\pi/4)=0{,}5$.' },
          { when: { kind: 'number', value: 405, unit: 'nW' }, msg: 'A $1/r^4$-es (távoli zónás) közelítés itt nem érvényes: a maximum közelében vagyunk, a szinuszt pontosan kell számolni.' },
          { when: { kind: 'number', value: 120, unit: 'nW' }, msg: 'A teljesítmény a térerősség **négyzetével** arányos: $(r_b/r_c)^2=2{,}25$, nem $1{,}5$.' },
        ],
        explain: `**Képlet:** $q_c=\\Big(\\dfrac{r_b}{r_c}\\Big)^2\\sin^2\\psi_c$, $P_{R,c}=q_c\\,P_R$

**Behelyettesítés:** $r_b/r_c\\mapsto840/560=1{,}5$, $\\sin^2\\psi_c\\mapsto0{,}5$, $P_R\\mapsto80\\ \\mathrm{nW}$

**Számolva:** $q_c=2{,}25\\cdot0{,}5=1{,}125$, $P_{R,c}=90\\ \\mathrm{nW}$

A szabadtéri tér 2,25-szörösére nő, de a kétutas tényező csökken, így csak 12,5 %-kal nő a vett teljesítmény.`,
      },
      {
        id: 'rd',
        prompt: 'd) A **b) feladatrészhez képest** a hátralevő távolság egynegyedét tesszük meg. Milyen messze vagyunk a toronytól?',
        hints: ['A b)-beli hely 840 m-re van; ennek negyede 210 m.'],
        expected: { kind: 'number', value: 630, unit: 'm', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 420, unit: 'm' }, msg: 'Ez a c)-beli 560 m-ből számolt olvasat. A szöveg „a b) feladatrészhez képest” méri, tehát 840 m-ből: $840\\cdot3/4$. (A 420 m-es hely ráadásul kioltásba esne.)' },
          { when: { kind: 'number', value: 350, unit: 'm' }, msg: 'Ez az $1/3+1/4$ együtt olvasat. A fő megoldás a b)-beli 840 m-ből a negyedet veszi: $840-210$.' },
          { when: { kind: 'number', value: 210, unit: 'm' }, msg: 'A 210 m a megtett út. A toronyig hátralevő: $840-210$.' },
        ],
        explain: '**Számolva:** $r_d=840\\cdot\\tfrac34=630\\ \\mathrm{m}$. A „hátralevő távolság” kétértelmű; a fő megoldás a szöveg „a b) feladatrészhez képest” fordulatát követi. A dolgozatban érdemes leírni az értelmezést.',
      },
      {
        id: 'asz_d',
        prompt: 'd) Mekkora itt a szakaszcsillapítás?',
        hints: [
          '$\\psi_d=\\dfrac{\\pi}{2}\\cdot\\dfrac{840}{630}=\\dfrac{2\\pi}{3}$, $q_d=\\Big(\\dfrac{840}{630}\\Big)^2\\sin^2\\dfrac{2\\pi}{3}$.',
          '$q_d=1{,}778\\cdot0{,}75=4/3$. Az adóteljesítmény nem változik: $a_{sz,d}=a_{sz,b}-10\\lg q_d$.',
        ],
        expected: { kind: 'number', value: 79.72, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 82.22, unit: 'dB' }, msg: 'Rossz irányba korrigáltál: több vett teljesítmény → **kisebb** csillapítás: $80{,}97-1{,}25$.' },
          { when: { kind: 'number', value: 80.97, unit: 'dB' }, msg: 'Ez a b)-beli érték. Az új helyen a vett teljesítmény $4/3$-szoros, a csillapítás $10\\lg(4/3)=1{,}25\\ \\mathrm{dB}$-lel kisebb.' },
          { when: { kind: 'number', value: 77.98, unit: 'dB' }, msg: 'Ez a 350 m-es ($1/3+1/4$) olvasat eredménye. A fő megoldás 630 m-rel számol.' },
          { when: { kind: 'number', value: 78.47, unit: 'dB' }, msg: 'Csak a $(840/630)^2$-es szabadtéri tényezőt vetted. A kétutas tényező is változik: $\\sin^2(2\\pi/3)=0{,}75$.' },
        ],
        explain: `**Képlet:** $q_d=\\Big(\\dfrac{r_b}{r_d}\\Big)^2\\sin^2\\psi_d$, $a_{sz,d}=a_{sz,b}-10\\lg q_d$

**Behelyettesítés:** $r_b/r_d\\mapsto840/630$, $\\psi_d\\mapsto2\\pi/3$, $a_{sz,b}\\mapsto80{,}97\\ \\mathrm{dB}$

**Számolva:** $q_d=1{,}778\\cdot0{,}75=1{,}333$, $a_{sz,d}=80{,}97-1{,}25=79{,}72\\ \\mathrm{dB}$ ($P_R\\approx106{,}7\\ \\mathrm{nW}$)

| értelmezés | $r$ | $\\psi$ | $a_\\mathrm{sz}$ |
|---|---|---|---|
| 840 m-ből a negyed (fő) | 630 m | $2\\pi/3$ | 79,7 dB |
| a c)-beli 560 m-ből a negyed | 420 m | $\\pi$ | $\\infty$ (kioltás) |
| 840 m-ből $\\tfrac13+\\tfrac14$ | 350 m | $1{,}2\\pi$ | 78,0 dB |`,
      },
      {
        id: 'e',
        prompt: 'e) Bónusz: hogyan mérhető ugyanott (840 m-en) a **szabadtéri** vett teljesítmény?',
        hints: ['A kétutas tér a szabadtérinek $2\\lvert\\sin\\psi\\rvert$-szerese. Mikor 1 ez a szorzó? Vagy: hogyan lehet a visszavert hullámot kiszűrni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A mérőfejet 0,7 m-re engedjük, ahol $2\\sin\\psi=1$.', correct: true },
            { text: 'A mérőfejet 2,1 m-en hagyjuk, és a mért 80 nW-ot vesszük szabadtérinek.', why: 'A 2,1 m-es fej épp maximumban van: ott a tér a szabadtéri **kétszerese**, a teljesítmény négyszerese.' },
            { text: 'A mérőfejet 4,2 m-re emeljük.', why: '4,2 m-nél $\\psi=\\pi$: kioltás, ott a vett teljesítmény (ideálisan) nulla.' },
            { text: 'Közelebb megyünk a toronyhoz, ahol a reflexió megszűnik.', why: 'A reflektált hullám közelebb is ott van; csak $\\psi$ változik, a tér kioltások és maximumok között ingadozik.' },
          ],
        },
        explain: 'A $2\\sin\\psi=1$ feltétel $\\psi=\\pi/6$, a maximumbeli $\\pi/2$ harmada. **Képlet:** $h_R\'=\\dfrac{\\lambda r_b}{12h_T}$. **Számolva:** $h_R\'=\\dfrac{280}{400}=0{,}7\\ \\mathrm{m}$ (vagy $\\psi=5\\pi/6$-tal 3,5 m). Másik út: irányított mérőantenna vagy elnyelő a reflexiós pontban, így csak a direkt hullám marad.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $r_b=840$ m, $h_R=\\lambda r_b/(4h_T)=2{,}1$ m: a **magas** szerelő |
| b) | $a_\\mathrm{sz}=10\\lg(10\\ \\mathrm{W}/80\\ \\mathrm{nW})\\approx81{,}0$ dB |
| c) | $r_c=560$ m, $q=2{,}25\\cdot0{,}5=1{,}125$: $P_R=90$ nW |
| d) | $r_d=630$ m, $q=4/3$: $a_\\mathrm{sz}\\approx79{,}7$ dB |
| e) | mérőfej 0,7 m-en, vagy a reflektált hullám kiszűrése |

**Csapdák:** a távolság a toronytól mérendő (840 m, nem 2160 m); a szakaszcsillapítás tartalmazza a nyereségeket; új helyen a kétutas tényező ($\\sin^2\\psi$) is változik, nem csak $1/r^2$.`,
  },
  {
    id: 'e20_1',
    exam: '2020/1',
    topic: 'ketutas',
    title: 'Kétutas szakasz, 10 km, 300 MHz',
    statement: `Egy sík föld feletti kétutas rádióösszeköttetés adóantennájának magassága 10 m, a szakasztávolság 10 km, az üzemi frekvencia 300 MHz, az adóantenna nyeresége 5 dB; a vevőantenna magassága 10 m és a vevőantenna nyeresége 3 dB, a reflexió tökéletes.

- a) Mekkora a szakaszcsillapítás értéke?
- b) A vevőantenna magasságának változtatásával mekkora lesz a minimális és maximális vételi térerősség abszolút értéke közötti arány, ha a földreflexiós tényező nem $-1$, hanem $-0{,}8$?`,
    source: '2020.05.26. elővizsga (Moodle), 1. feladat (ALL-IN gyűjtemény, szó szerint)',
    start: `Először a hullámhossz.

- a) A kétutas csillapítás = szabadtéri csillapítás − $20\\lg(E_r/E_0)$, tökéletes reflexióval $E_r/E_0=2\\lvert\\sin(2\\pi h_Th_R/(\\lambda r))\\rvert$. A tárgy konvenciója szerint a **szakaszcsillapításból az antennanyereségeket levonjuk**.
- b) Itt a reflexió már nem tökéletes: $\\Gamma=-0{,}8$ (a b) rész felülírja az a)-beli $-1$-et). Egyből: $E_{\\max}/E_{\\min}=(1+\\lvert\\Gamma\\rvert)/(1-\\lvert\\Gamma\\rvert)$.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz 300 MHz-en?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/(300\\cdot10^6)$'],
        expected: { kind: 'number', value: 1, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1000000, unit: 'm' }, msg: 'A 300-at Hz-ként helyettesítetted. $300\\ \\mathrm{MHz}=3\\cdot10^8\\ \\mathrm{Hz}$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto300\\cdot10^6\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=1\\ \\mathrm{m}$.',
      },
      {
        id: 'a0',
        prompt: 'a) Mekkora a szabadtéri csillapítás izotróp antennák között, $a_0$?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$, $r$ méterben!', '$20\\lg(4\\pi\\cdot10^4)$'],
        expected: { kind: 'number', value: 101.98, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 41.98, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $\\lambda$ méterben van, ezért $r=10^4\\ \\mathrm{m}$ kell.' },
          { when: { kind: 'number', value: 50.99, unit: 'dB' }, msg: 'Térerősség-/távolságarányhoz $20\\lg$ kell (a teljesítmény a négyzettel arányos), nem $10\\lg$.' },
        ],
        explain: '**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$. **Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$. **Számolva:** $a_0=20\\lg125\\,664=101{,}98\\ \\mathrm{dB}$.',
      },
      {
        id: 'F',
        prompt: 'a) Mekkora a kétutas tényező, $F=E_r/E_0$ (tökéletes reflexió, $\\Gamma=-1$)?',
        hints: [
          '$F=2\\left\\lvert\\sin\\dfrac{2\\pi h_Th_R}{\\lambda r}\\right\\rvert$, a szög radiánban!',
          '$2\\sin\\dfrac{2\\pi\\cdot10\\cdot10}{1\\cdot10^4}=2\\sin0{,}06283$',
        ],
        expected: { kind: 'number', value: 0.1256, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.0628, unit: '' }, msg: 'Kimaradt a 2-es szorzó: $F=2\\lvert\\sin(\\ldots)\\rvert$ (két egyforma amplitúdójú hullám).' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A 2 a maximum értéke (a $\\psi=\\pi/2$-es helyen). Itt, 10 km-en, $\\psi=0{,}0628$ rad, a szinusz kicsi.' },
          { when: { kind: 'number', value: 0.002193, unit: '' }, msg: 'A szinuszt fokban számoltad. A $2\\pi h_Th_R/(\\lambda r)$ radiánban van.' },
        ],
        explain: `**Képlet:** $F=2\\left\\lvert\\sin\\dfrac{2\\pi h_Th_R}{\\lambda r}\\right\\rvert$

**Behelyettesítés:** $h_T,h_R\\mapsto10\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$, $r\\mapsto10^4\\ \\mathrm{m}$

**Számolva:** $F=2\\sin0{,}06283=0{,}1256$, $20\\lg F=-18{,}02\\ \\mathrm{dB}$

A két hullám majdnem kioltja egymást: a vett tér a szabadtérinek csak 12,6 %-a.`,
      },
      {
        id: 'a_iz',
        prompt: 'a) Mekkora a kétutas csillapítás **izotróp** antennák között, $a=a_0-20\\lg F$?',
        hints: ['$101{,}98-(-18{,}02)$'],
        expected: { kind: 'number', value: 120, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 83.96, unit: 'dB' }, msg: 'Előjelhiba: $20\\lg F=-18{,}02$, ezt **kivonva** a csillapítás nő: $101{,}98+18{,}02$.' },
        ],
        explain: '**Képlet:** $a=a_0-20\\lg F$. **Behelyettesítés:** $a_0\\mapsto101{,}98\\ \\mathrm{dB}$, $20\\lg F\\mapsto-18{,}02\\ \\mathrm{dB}$. **Számolva:** $a=120{,}0\\ \\mathrm{dB}$. (Mivel a vevő messze a 400 m-es zónahatáron túl van, $40\\lg r-20\\lg h_T-20\\lg h_R=160-20-20$ is egyből ezt adja.)',
      },
      {
        id: 'asz',
        prompt: 'a) Mekkora a szakaszcsillapítás ($G_T=5\\ \\mathrm{dB}$, $G_R=3\\ \\mathrm{dB}$)?',
        hints: ['A tárgy konvenciója: $a_\\mathrm{sz}=10\\lg(P_{be}/P_R)=a-G_T-G_R$ — az antennanyereség csökkenti a szakaszcsillapítást.'],
        expected: { kind: 'number', value: 112, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 120, unit: 'dB' }, msg: 'Ez az izotróp antennák közötti érték. A tárgy konvenciója szerint a szakaszcsillapítás az antennanyereségeket is tartalmazza: $120-5-3$.' },
          { when: { kind: 'number', value: 128, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség **javítja** az összeköttetést, tehát levonandó: $120-5-3$.' },
          { when: { kind: 'number', value: 93.98, unit: 'dB' }, msg: 'Ez a szabadtéri csillapításból számolt érték. A kétutas tényező ($-18{,}02$ dB) itt 18 dB-lel rontja a szakaszt.' },
          { when: { kind: 'number', value: 101.98, unit: 'dB' }, msg: 'Ez a szabadtéri csillapítás izotróp antennákkal. Hiányzik a kétutas tényező és a nyereségek.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a-G_T-G_R$

**Behelyettesítés:** $a\\mapsto120\\ \\mathrm{dB}$, $G_T\\mapsto5\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=120-5-3=112\\ \\mathrm{dB}$

Ez egyezik a teljes pontos hallgatói megoldással.`,
      },
      {
        id: 'gamma',
        prompt: 'b) Melyik reflexiós tényezővel számolsz a b) részben?',
        hints: ['Olvasd el pontosan a b) szövegét.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\Gamma=-0{,}8$: a b) rész kifejezetten felülírja a tökéletes reflexiót', correct: true },
            { text: '$\\Gamma=-1$, mert a feladat első mondata szerint a reflexió tökéletes', why: 'A tökéletes reflexió az a) részre vonatkozik. A b) szövege: „ha a földreflexiós tényező nem $-1$, hanem $-0{,}8$”. $\\Gamma=-1$-gyel ráadásul $E_{\\min}=0$, az arány végtelen.' },
            { text: '$\\Gamma=+0{,}8$', why: 'A feladat $-0{,}8$-at ad. (Az arányban csak $\\lvert\\Gamma\\rvert$ számít, de a fázis miatt az előjel dönti el, hol van maximum.)' },
          ],
        },
        explain: 'A b) részben $\\Gamma=-0{,}8$. Ez nem ellentmondás: az a) tökéletes reflexióval, a b) részleges reflexióval számol.',
      },
      {
        id: 'arany_kepl',
        prompt: 'b) Írd fel az $E_{\\max}/E_{\\min}$ arányt a reflexiós tényező abszolút értékével! (írd $\\lvert\\Gamma\\rvert$ helyett `G`-t)',
        hints: ['A két hullám amplitúdójának aránya 1 : $\\lvert\\Gamma\\rvert$; azonos fázisban összeadódnak, ellentétesben kivonódnak.'],
        expected: { kind: 'formula', expr: '(1+G)/(1-G)', vars: { G: [0.1, 0.9] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(1-G)/(1+G)', vars: { G: [0.1, 0.9] } }, msg: 'Ez $E_{\\min}/E_{\\max}$ (fordítva). A kérdés a max/min arányra vonatkozik; érdemes mindkettőt leírni.' },
        ],
        explain: '**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+\\lvert\\Gamma\\rvert}{1-\\lvert\\Gamma\\rvert}$ — ezt írjuk fel egyből.',
      },
      {
        id: 'arany',
        prompt: 'b) Mekkora a maximális és a minimális térerősség aránya?',
        hints: ['$\\dfrac{1+0{,}8}{1-0{,}8}$'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.1111, unit: '' }, msg: 'Ez $E_{\\min}/E_{\\max}$, ugyanaz fordítva. Itt a max/min arányt kérjük: $1{,}8/0{,}2$.' },
          { when: { kind: 'number', value: 1.8, unit: '' }, msg: 'Ez csak a számláló ($1+\\lvert\\Gamma\\rvert$). Még el kell osztani $1-\\lvert\\Gamma\\rvert=0{,}2$-vel.' },
          { when: { kind: 'number', value: 81, unit: '' }, msg: 'Ez a **teljesítmények** aránya ($9^2$). A térerősségeké 9.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+\\lvert\\Gamma\\rvert}{1-\\lvert\\Gamma\\rvert}$

**Behelyettesítés:** $\\lvert\\Gamma\\rvert\\mapsto0{,}8$

**Számolva:** $\\dfrac{1{,}8}{0{,}2}=9$ ($20\\lg9=19{,}1\\ \\mathrm{dB}$)

Tökéletes reflexiónál ez végtelen volna (teljes kioltás a minimumban). A maximum $h_R=\\lambda r/(4h_T)=250$ m-nél lenne: a 9-es arány elméleti határ.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| hullámhossz | $\\lambda=1$ m |
| a) izotróp | $a=101{,}98+18{,}02=120$ dB |
| a) szakaszcsillapítás | $a_\\mathrm{sz}=120-5-3=112$ dB |
| b) | $E_{\\max}/E_{\\min}=(1+0{,}8)/(1-0{,}8)=9$ (19,1 dB) |

**Csapdák:** a szakaszcsillapításból a nyereségeket levonjuk (tárgyi konvenció); a b) részben $\\Gamma=-0{,}8$ (nem $-1$, különben végtelen az arány); térerősség-arány, nem teljesítményarány.`,
  },
]
