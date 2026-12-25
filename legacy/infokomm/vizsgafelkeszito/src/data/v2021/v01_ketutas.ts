import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f01_ketutas.tex (számok: Vizsgak_2021/szamitas/f01_ketutas.py)
// Tárgyi konvenció: E_r/E_0 = 2|sin(2π h_T h_R/(λ r))|, a szakaszcsillapítás az antennanyereségeket is tartalmazza.

export const tasks: Task[] = [
  {
    id: 'v21_K03',
    exam: '2021/K03',
    topic: 'v21_ketutas',
    title: 'Esküvő, antenna a darun (kétutas + FM)',
    statement: `Egy esküvő helyszínén (Kiskunlacháza) mobilnet nincs; a vendégek egy 10 km-re (vízszintes távolság) lévő, 50 m magas adótorony (Bugyi) jelét akarják venni. A terep sík, a földreflexió tökéletes ($\\Gamma=-1$), a térerősség a tárgy kétutas képletével számolható. **Az adó frekvenciáját nem ismerik**, azt a megfigyelésből kell meghatározni.

- a) A vevőantennát egy 100 m magas daru tetejére ($h_R=100$ m) teszik: itt egyáltalán nincs vétel (teljes kioltás). Az antennát le-fel mozgatva azt tapasztalják, hogy 0 és 100 m között nincs több kioltási pont (a talajszintet, $h_R=0$-t nem számítva). Mekkora az adó hullámhossza és frekvenciája? Mennyivel és milyen irányba kell mozgatni az antennát, hogy a vett térerősség maximális legyen? Ha több ilyen magasság van, a legalacsonyabbat adja meg!
- b) Az antenna az a)-ban kapott magasságban van. Mekkora a szakaszcsillapítás szabadtéri terjedést feltételezve (a földreflexió hatása nélkül, de mindkét 20 dB-es antennanyereséget beszámítva)? Egy tizedesre adja meg!
- c) Az adó jele FM-jel: amplitúdója 10 V, vivőfrekvenciája az a)-ban meghatározott frekvencia, kezdőfázisa 0. A moduláló jel egyetlen koszinuszos hang (sávszélessége maga a frekvenciája, $f_m$), a frekvencialöket $f_D=f_m$, a Carson-szabállyal becsült sávszélesség $B_v=1$ MHz. Írja fel a kisugárzott jel $u(t)$ időfüggvényét!

**Eltérés az eredeti (2021-es) szövegtől:**
- Az eredetiben nincs frekvencia/hullámhossz, a b) és c) mégis igényli. Csak rejtve van benne („ennél alacsonyabban nincs olyan pont, ahol ne lenne vétel”), ebből $\\lambda$ kiszámítható; a pontosított a) ezért kifejezetten kérdezi $\\lambda$-t és $f$-et.
- „körülbelül 10 km” → pontosan 10 km vízszintes távolság. A sík föld és a tökéletes reflexió hiányzott, beírtuk; a „nem vesz semmit” teljes kioltás, a $h_R=0$ kizárva.
- b) „szabadtéri csillapítás … ha az antenna nyereségek 20 dB”: háromféle szám lehetne (nyereség nélkül 101,98 dB, nyereséggel 61,98 dB, a valódi kétutas érték a maximumban 55,96 dB). A tárgy konvenciója szerint: szabadtéri, nyereségekkel együtt.
- c) A vivőfrekvencia és a kezdőfázis hiányzott: a vivő az a)-ból jön (ugyanaz az adó), a kezdőfázis 0. A „gyakorlati, becsült sávszélesség” a Carson-szabály. A modulációs index jele a tárgy szerint $\\Phi_D$.
- Az eredmények nem változtak.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K03), pontosítva',
    start: `A frekvencia nincs megadva: azt kell a megfigyelésből meghatározni. Tökéletes reflexiót feltételezve
$$\\frac{E_r}{E_0}=2\\left\\lvert\\sin\\frac{2\\pi h_Th_R}{\\lambda r}\\right\\rvert .$$

- a) A 100 m-es daru tetején **kioltás** van, és alatta nincs több: ez a legalacsonyabb kioltás, a szinusz argumentuma $\\pi$. Ebből $\\lambda$. Utána a legalacsonyabb maximum ($\\pi/2$) magassága.
- b) Szabadtéri csillapítás az a)-beli $\\lambda$-val, a nyereségeket levonva.
- c) Carson: $B_v=2(f_D+f_m)$, és $f_D=f_m$. A vivőfrekvencia az a)-ból jön.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'a) Mekkora a hullámhossz, ha a 100 m-es pont a legalacsonyabb kioltás?',
        hints: [
          'Kioltás: $\\dfrac{2\\pi h_Th_R}{\\lambda r}=n\\pi$. A legalacsonyabb kioltás $n=1$.',
          '$\\lambda=\\dfrac{2h_Th_R}{r}$',
          '$\\lambda=\\dfrac{2\\cdot50\\cdot100}{10^4}$',
        ],
        expected: { kind: 'number', value: 1, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'm' }, msg: 'Ez $n=2$-vel jönne ki, de akkor 50 m-en is kioltás lenne, a szöveg szerint pedig 100 m alatt nincs kioltás. $n=1$ kell.' },
          { when: { kind: 'number', value: 2, unit: 'm' }, msg: 'Ez a $\\pi/2$-es (maximum) feltétel lenne. 100 m-en **nincs vétel**, ott kioltás van: az argumentum $\\pi$.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac{2h_Th_{R0}}{r}$ (kioltás, $n=1$)

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_{R0}\\mapsto100\\ \\mathrm{m}$, $r\\mapsto10^4\\ \\mathrm{m}$

**Számolva:** $\\lambda=1\\ \\mathrm{m}$. A kioltások 100 m többszöröseinél vannak.`,
      },
      {
        id: 'f',
        prompt: 'a) Mekkora az adó frekvenciája?',
        hints: ['$f_v=c/\\lambda$', '$3\\cdot10^8/1$'],
        expected: { kind: 'number', value: 300, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'MHz' }, msg: 'Ez $\\lambda=0{,}5\\ \\mathrm{m}$-ből ($n=2$) jönne, de a 100 m a legalacsonyabb kioltás: $\\lambda=1\\ \\mathrm{m}$.' },
        ],
        explain: '**Képlet:** $f_v=c/\\lambda$. **Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $\\lambda\\mapsto1\\ \\mathrm{m}$. **Számolva:** $f_v=300\\ \\mathrm{MHz}$. Ez lesz a c) rész vivőfrekvenciája is.',
      },
      {
        id: 'hR',
        prompt: 'a) Milyen magasan van a legalacsonyabb maximum?',
        hints: [
          'Maximum: az argumentum $\\pi/2$.',
          '$h_R=\\dfrac{\\lambda r}{4h_T}$',
        ],
        expected: { kind: 'number', value: 50, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'm' }, msg: 'A $\\lambda r/(2h_T)$ a kioltás (argumentum $\\pi$). A maximumhoz $\\pi/2$ kell: $\\lambda r/(4h_T)$.' },
          { when: { kind: 'number', value: 150, unit: 'm' }, msg: 'A 150 m is maximum, de nem a legalacsonyabb: a maximumok 50, 150, 250 m-en vannak.' },
        ],
        explain: `**Képlet:** $h_R=\\dfrac{\\lambda r}{4h_T}$

**Behelyettesítés:** $\\lambda\\mapsto1\\ \\mathrm{m}$, $r\\mapsto10^4\\ \\mathrm{m}$, $h_T\\mapsto50\\ \\mathrm{m}$

**Számolva:** $h_R=10^4/200=50\\ \\mathrm{m}$. Itt a vett tér a szabadtéri kétszerese.`,
      },
      {
        id: 'mozgat',
        prompt: 'a) Mennyivel és merre kell mozgatni az antennát?',
        hints: ['A daru teteje 100 m, a legalacsonyabb maximum 50 m.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '50 m-rel lefelé (50 m-es magasságba)', correct: true },
            { text: '50 m-rel felfelé (150 m-es magasságba)', why: 'A 150 m is maximum, de a feladat a **legalacsonyabb** ilyen pontot kéri, az 50 m-en van.' },
            { text: '100 m-rel lefelé (a földre)', why: '$h_R=0$-nál a szinusz argumentuma 0: ott is kioltás van, nem maximum.' },
            { text: '25 m-rel lefelé (75 m-es magasságba)', why: '75 m-en az argumentum $3\\pi/4$, $2\\lvert\\sin\\rvert=1{,}41$: nem maximum. A maximum a kioltási magasság felénél, 50 m-en van.' },
          ],
        },
        explain: '**Képlet:** $\\Delta h=h_{R0}-h_R$. **Számolva:** $\\Delta h=100-50=50\\ \\mathrm{m}$, lefelé.',
      },
      {
        id: 'asz',
        prompt: 'b) Mekkora a szabadtéri szakaszcsillapítás, 20–20 dB-es antennanyereséggel?',
        hints: [
          'A tárgy konvenciója: a csillapítás az antennanyereségeket is tartalmazza, ezért levonjuk őket.',
          '$a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-G_T-G_R$, $\\lambda=1\\ \\mathrm{m}$ az a)-ból.',
          '$20\\lg(4\\pi\\cdot10^4)-40$',
        ],
        expected: { kind: 'number', value: 61.98, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 101.98, unit: 'dB' }, msg: 'Ez izotróp antennák között érvényes. A tárgy konvenciója szerint a 20–20 dB-es nyereséget le kell vonni.' },
          { when: { kind: 'number', value: 141.98, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség javítja az összeköttetést, tehát levonandó.' },
          { when: { kind: 'number', value: 55.96, unit: 'dB' }, msg: 'Ez a kétutas maximumbeli érték ($-20\\lg2$). A pontosított kérdés a **szabadtéri** értéket kéri (az eredeti szöveg ebben nem volt egyértelmű).' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-G_T-G_R$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$, $G_T,G_R\\mapsto20\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=101{,}98-40=61{,}98\\approx62{,}0\\ \\mathrm{dB}$. A maximumhelyen a kétutas terjedés még 6,02 dB-t javít (55,96 dB).`,
      },
      {
        id: 'fm',
        prompt: 'c) Mekkora a moduláló frekvencia $f_m$ (ami itt a löket is)?',
        hints: [
          'Gyakorlati sávszélesség: Carson-szabály.',
          '$B_v=2(f_D+f_m)$ és $f_D=f_m$, tehát $B_v=4f_m$.',
        ],
        expected: { kind: 'number', value: 250, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'kHz' }, msg: 'A Carson-képletben **mindkét** tag szerepel: $B_v=2(f_D+f_m)=4f_m$, nem $2f_m$.' },
          { when: { kind: 'number', value: 1000, unit: 'kHz' }, msg: 'Az 1 MHz a teljes sávszélesség, nem a löket: $B_v=2(f_D+f_m)$.' },
        ],
        explain: `**Képlet:** $B_v=2(f_D+f_m)=4f_m$

**Behelyettesítés:** $B_v\\mapsto10^6\\ \\mathrm{Hz}$

**Számolva:** $f_m=f_D=250\\ \\mathrm{kHz}$.`,
      },
      {
        id: 'phid',
        prompt: 'c) Mekkora a fázislöket (modulációs index), $\\Phi_D$?',
        hints: ['$\\Phi_D=f_D/f_m$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A $B_v/f_m$ nem a modulációs index. $\\Phi_D=f_D/f_m=250/250$.' },
        ],
        explain: '**Képlet:** $\\Phi_D=f_D/f_m$. **Behelyettesítés:** $f_D,f_m\\mapsto250\\ \\mathrm{kHz}$. **Számolva:** $\\Phi_D=1\\ \\mathrm{rad}$.',
      },
      {
        id: 'ut',
        prompt: 'c) Melyik a kisugárzott jel időfüggvénye? (vivő: az a)-ból kapott 300 MHz, kezdőfázis 0)',
        hints: [
          'Koszinuszos moduláló jelnél a fázis a löket integrálja: $\\Phi_D\\sin(2\\pi f_mt)$.',
          'Amplitúdó 10 V, $\\Phi_D=1$, $f_m=250\\ \\mathrm{kHz}$.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '$u(t)=10\\cos\\big(2\\pi\\cdot300\\cdot10^6t+\\sin(2\\pi\\cdot250\\cdot10^3t)\\big)\\ \\mathrm{V}$', correct: true },
            { text: '$u(t)=10\\cos\\big(2\\pi\\cdot300\\cdot10^6t+250\\cdot10^3\\sin(2\\pi\\cdot250\\cdot10^3t)\\big)\\ \\mathrm{V}$', why: 'A fázisban a dimenzió nélküli $\\Phi_D=f_D/f_m=1$ áll, nem a löket Hz-ben.' },
            { text: '$u(t)=10\\big(1+\\cos(2\\pi\\cdot250\\cdot10^3t)\\big)\\cos(2\\pi\\cdot300\\cdot10^6t)\\ \\mathrm{V}$', why: 'Ez AM-jel: az amplitúdó változik. FM-nél az amplitúdó állandó, a fázis modulált.' },
            { text: '$u(t)=10\\cos\\big(2\\pi\\cdot300\\cdot10^6t+\\sin(2\\pi\\cdot1\\cdot10^6t)\\big)\\ \\mathrm{V}$', why: 'Az 1 MHz a sávszélesség, a moduláló frekvencia $B/4=250\\ \\mathrm{kHz}$.' },
          ],
        },
        explain: `**Képlet:** $u(t)=U\\cos\\big(2\\pi f_vt+\\Phi_D\\sin(2\\pi f_mt)\\big)$

**Behelyettesítés:** $U\\mapsto10\\ \\mathrm{V}$, $f_v\\mapsto300\\cdot10^6\\ \\mathrm{Hz}$, $\\Phi_D\\mapsto1$, $f_m\\mapsto250\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $u(t)=10\\cos\\big(2\\pi\\cdot300\\cdot10^6t+\\sin(2\\pi\\cdot250\\cdot10^3t)\\big)\\ \\mathrm{V}$. A vivőfrekvencia az a) részből jön, a kezdőfázis 0. A pillanatnyi frekvencia 299,75 és 300,25 MHz között leng.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $\\lambda=1$ m, $f_v=300$ MHz, legalacsonyabb maximum $h_R=50$ m: **50 m-rel lefelé** |
| b) | $a_\\mathrm{sz}=101{,}98-40\\approx62{,}0$ dB |
| c) | $f_m=f_D=250$ kHz, $\\Phi_D=1$: $u(t)=10\\cos(2\\pi\\cdot300\\cdot10^6t+\\sin(2\\pi\\cdot250\\cdot10^3t))$ V |

**Csapdák:** a 100 m a legalacsonyabb **kioltás** ($n=1$), nem maximum; a maximumhoz $\\pi/2$ kell; Carsonnál $B_v=4f_m$, ha $f_D=f_m$. Az eredeti feladat a frekvenciát csak ezen a megfigyelésen keresztül adta meg (lásd az eltéréseket).`,
  },
  {
    id: 'v21_K07',
    exam: '2021/K07',
    topic: 'v21_ketutas',
    title: 'DVB-T vétel, séta a torony felé',
    statement: `Otthonában DVB-T adást akar venni saját antennájával. Az adóantenna 250 m-rel van magasabban az ön talajszintjénél ($h_T=250$ m), vízszintes távolsága 2 km. A csatorna középfrekvenciája 610 MHz, a számításban azonban **600 MHz-cel** számoljon. A terep sík, a földreflexió tökéletes ($\\Gamma=-1$).

- a) Milyen $h_R$ magasságokban lesz a vett teljesítmény maximális? Adja meg az összes megoldást!
- b) Mekkora a szakaszcsillapítás (mindkét 10 dB-es antennanyereséget beszámítva), ha az antenna az a)-beli magasságok bármelyikén van? Egy tizedesre adja meg!
- c) Az antennát a legalacsonyabb a)-beli magasságban tartva (útközben ezt a magasságot végig megtartva) egyenesen az adótorony felé sétál. Az otthonától indulva először az első, majd a második teljes kioltási ponton halad át. Milyen vízszintes távolságra van az adótól a második kioltási pont?

**Eltérés az eredeti (2021-es) szövegtől:**
- Az eredeti a középfrekvenciát „$f_{viv\\acute o}=610$ MHz”-nek adja, majd megengedi, hogy 600 MHz-nek tekintsük. A pontosított szöveg egyértelműen 600 MHz-et ír elő. 610 MHz-cel: a) $h_R=0{,}984(2k+1)$ m, b) 68,1 dB, c) változatlan ($r_n=r/(2n)$ frekvenciafüggetlen).
- „az önhöz képest 250 m magasan lévő adótorony” → az adóantenna magassága a vevő talajszintjéhez képest; $h_R$ is ettől a szinttől mérve.
- c) Nem volt kimondva, honnan számoljuk a kioltásokat és hogy az antenna magassága séta közben állandó: pontosítva az otthontól indulva, állandó $h_R$-rel; a kérdezett távolság az adótól mért vízszintes távolság.
- Az eredmények nem változtak.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K07), pontosítva',
    start: `$\\lambda=c/f$ a 600 MHz-cel. Tökéletes reflexióval $E_r/E_0=2\\lvert\\sin\\psi\\rvert$, $\\psi=2\\pi h_Th_R/(\\lambda r)$.

- a) Maximum: $\\psi=\\pi/2+k\\pi$, rendezd $h_R$-re.
- b) Maximumban $E_r/E_0=2$: a szabadtéri csillapításból $20\\lg2$ és a két nyereség jön le. Vigyázz: itt **nem** vagy a zónahatáron túl.
- c) $h_R=1$ m-rel a torony felé haladva $\\psi$ nő: kioltás $\\psi=\\pi$-nél, majd $2\\pi$-nél.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz (600 MHz)?',
        hints: ['$\\lambda=3\\cdot10^8/(600\\cdot10^6)$'],
        expected: { kind: 'number', value: 0.5, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'm' }, msg: 'Fordítva osztottál: $\\lambda=c/f=0{,}5\\ \\mathrm{m}$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $f\\mapsto600\\cdot10^6\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=0{,}5\\ \\mathrm{m}$.',
      },
      {
        id: 'h1',
        prompt: 'a) Mekkora a legalacsonyabb maximumhely magassága?',
        hints: ['$\\psi=\\pi/2$: $h_R=\\dfrac{\\lambda r}{4h_T}$', '$\\dfrac{0{,}5\\cdot2000}{4\\cdot250}$'],
        expected: { kind: 'number', value: 1, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'm' }, msg: 'A $\\lambda r/(2h_T)$ a kioltás ($\\psi=\\pi$). Maximumhoz $4h_T$ kell a nevezőbe.' },
        ],
        explain: '**Képlet:** $h_R=\\dfrac{\\lambda r}{4h_T}$. **Behelyettesítés:** $\\lambda\\mapsto0{,}5\\ \\mathrm{m}$, $r\\mapsto2000\\ \\mathrm{m}$, $h_T\\mapsto250\\ \\mathrm{m}$. **Számolva:** $h_R=1\\ \\mathrm{m}$.',
      },
      {
        id: 'osszes',
        prompt: 'a) Melyik az összes optimális magasság?',
        hints: ['$\\psi=\\pi/2+k\\pi$ → $h_R=(2k+1)\\cdot1\\ \\mathrm{m}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h_R=1,\\,3,\\,5,\\,7,\\ldots$ m ($1+2k$ m)', correct: true },
            { text: '$h_R=1,\\,2,\\,3,\\,4,\\ldots$ m', why: 'Az egész méterek közül a párosak ($\\psi=k\\pi$) kioltások, nem maximumok.' },
            { text: '$h_R=2,\\,4,\\,6,\\ldots$ m', why: 'Ezek a kioltások: $\\psi=\\pi,2\\pi,\\ldots$' },
            { text: 'Csak $h_R=1$ m', why: 'A szinusz periodikus: $\\psi=3\\pi/2,5\\pi/2,\\ldots$ is maximum, a feladat az összeset kéri.' },
          ],
        },
        explain: '**Képlet:** $h_R=(2k+1)\\dfrac{\\lambda r}{4h_T}$. **Számolva:** $h_R=(2k+1)\\cdot1\\ \\mathrm{m}$: 1, 3, 5, 7, … m.',
      },
      {
        id: 'asz',
        prompt: 'b) Mekkora a szakaszcsillapítás a maximumban (10–10 dB-es antennák)?',
        hints: [
          'Maximumban $E_r/E_0=2$. $h_R=1$ m-rel $r_0=4h_Th_R/\\lambda=2000$ m: éppen a zónahatáron vagy, a távoli zónás közelítés nem jó.',
          '$a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-20\\lg2-G_T-G_R$',
          '$94{,}03-6{,}02-20$',
        ],
        expected: { kind: 'number', value: 68.0, unit: 'dB', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 64.08, unit: 'dB' }, msg: 'Ez a távoli zónás $20\\lg\\frac{r^2}{h_Th_R}$ képlet (a képen látható hallgatói válasz, 64 dB). Az a $\\sin x\\approx x$ közelítésből jön, ami csak a zónahatáron jóval túl érvényes. Maximumban $\\sin=1$, nem $\\pi/2$: a különbség 3,92 dB.' },
          { when: { kind: 'number', value: 74.03, unit: 'dB' }, msg: 'Ez a szabadtéri érték. Maximumban a kétutas terjedés $20\\lg2=6{,}02\\ \\mathrm{dB}$-t javít.' },
          { when: { kind: 'number', value: 88.0, unit: 'dB' }, msg: 'Ez izotróp antennákkal érvényes. A tárgy konvenciója szerint a 2×10 dB-es nyereséget le kell vonni.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-20\\lg2-G_T-G_R$

**Behelyettesítés:** $r\\mapsto2000\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}5\\ \\mathrm{m}$, $G_T,G_R\\mapsto10\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=94{,}03-6{,}02-20\\approx68{,}0\\ \\mathrm{dB}$. Bármelyik a)-beli magasságra ugyanennyi.`,
      },
      {
        id: 'r1',
        prompt: 'c) $h_R=1$ m-rel a torony felé sétálva hol van az **első** kioltás (az adótól mérve)?',
        hints: [
          'Otthon $\\psi=\\pi/2$. Befelé $r$ csökken, $\\psi$ nő: az első kioltás $\\psi=\\pi$.',
          '$r_n=\\dfrac{2h_Th_R}{n\\lambda}$, $n=1$.',
        ],
        expected: { kind: 'number', value: 1000, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'm' }, msg: 'Az 500 m a $\\psi=2\\pi$-hez tartozik: az a **második** kioltás. (A képen látható hallgatói megoldás is első kioltásnak nevezte.) Az első $\\psi=\\pi$-nél, $2\\cdot250\\cdot1/0{,}5=1000\\ \\mathrm{m}$-en van.' },
        ],
        explain: '**Képlet:** $r_1=\\dfrac{2h_Th_R}{\\lambda}$. **Behelyettesítés:** $h_T\\mapsto250\\ \\mathrm{m}$, $h_R\\mapsto1\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}5\\ \\mathrm{m}$. **Számolva:** $r_1=1000\\ \\mathrm{m}$.',
      },
      {
        id: 'r2',
        prompt: 'c) Milyen messze van az adótól a **második** kioltási pont?',
        hints: ['$\\psi=2\\pi$: $r_2=\\dfrac{2h_Th_R}{2\\lambda}=\\dfrac{r_1}{2}$.'],
        expected: { kind: 'number', value: 500, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1000, unit: 'm' }, msg: 'Ez az első kioltás ($\\psi=\\pi$). A második $\\psi=2\\pi$-nél van: $r_2=r_1/2$.' },
          { when: { kind: 'number', value: 1500, unit: 'm' }, msg: 'Ez a megtett út otthonról (2000 − 500). A kérdés az **adótól** mért távolság.' },
          { when: { kind: 'number', value: 333.3, unit: 'm' }, msg: 'Ez a harmadik kioltás ($\\psi=3\\pi$).' },
        ],
        explain: `**Képlet:** $r_n=\\dfrac{2h_Th_R}{n\\lambda}$

**Behelyettesítés:** $h_T\\mapsto250\\ \\mathrm{m}$, $h_R\\mapsto1\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}5\\ \\mathrm{m}$, $n\\mapsto2$

**Számolva:** $r_2=500\\ \\mathrm{m}$. Mivel $h_R=\\lambda r/(4h_T)$, $r_n=r/(2n)$: a kioltások helye a frekvenciától független.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $\\lambda=0{,}5$ m, $h_R=1,3,5,\\ldots$ m |
| b) | $a_\\mathrm{sz}=94{,}03-6{,}02-20\\approx68{,}0$ dB |
| c) | 1. kioltás 1000 m, **2. kioltás 500 m** az adótól |

**A képen látható hallgatói megoldás (3/3 pont):** b) 64 dB-t írt a távoli zónás képlettel, de a maximumban (a zónahatáron) ez 3,92 dB-lel téves; c) az 500 m-t „első kioltásnak” ($k=0$) nevezte, holott az a második, az első 1000 m-en van.`,
  },
  {
    id: 'v21_K13',
    exam: '2021/K13 (K20)',
    topic: 'v21_ketutas',
    title: 'Kétutas szakasz, 10 km, 900 MHz, Γ = −0,8',
    statement: `Sík föld feletti kétutas rádió-összeköttetés: az adóantenna magassága $h_T=100$ m, nyeresége $G_T=5$ dB; a vevőantenna magassága $h_R=2$ m, nyeresége $G_R=3$ dB; a szakasztávolság $r=10$ km, az üzemi frekvencia $f=900$ MHz. Az a) és b) részben a földreflexió tökéletes ($\\Gamma=-1$).

- a) Mekkora a szakaszcsillapítás (mindkét antennanyereséget beszámítva)? Egész dB-re kerekítve adja meg!
- b) Az adótól milyen távolságra van a megadott antennamagasságokkal az interferenciazóna határa (az adótól legtávolabbi térerősség-maximum)?
- c) A földreflexiós tényező most $\\Gamma=-0{,}8$, a többi adat változatlan. A vevőantenna magasságát változtatva a vett térerősség abszolút értéke ingadozik. Hányszorosa a legnagyobb érték a legkisebbnek ($E_{\\max}/E_{\\min}$)?

**Eltérés az eredeti (2021-es) szövegtől:**
- A K20-as kép nem külön feladat: ugyanannak a Moodle-oldalnak a lejjebb görgetett képe (eleje levágva, azonos hallgatói válasz). Minden adat a K13-ból jön.
- b) Az „interferencia-zóna határa” nem volt definiálva; a tárgy szerint a legtávolabbi maximum, ezt beírtuk.
- a) Távoli zónás közelítéssel 106,0 dB, pontos szinusszal 106,2 dB; az „egész dB-re” előírással egy válasz marad: 106 dB. A nyereségek beszámítása kiírva.
- c) „a minimális és maximális … közötti arány” szórend szerint $E_{\\min}/E_{\\max}=1/9$ is lehetne; pontosítva $E_{\\max}/E_{\\min}$ (a $0{,}111$-et is elfogadjuk). A $-0{,}8$ csak a c)-re vonatkozik.
- Az eredmények nem változtak.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K13; folytatása a hallgatói válasszal: K20), pontosítva',
    start: `Számold ki előbb a hullámhosszt és a zónahatárt ($r_0=4h_Th_R/\\lambda$, ez a b)): ebből látszik, hogy a 10 km-es vevő a zónán belül vagy kívül van.

- a) Ha $r\\gg r_0$, a szinusz az argumentumával közelíthető: $a_\\mathrm{sz}=20\\lg\\frac{r^2}{h_Th_R}-G_T-G_R$.
- c) Egyből: $E_{\\max}/E_{\\min}=(1+\\lvert\\Gamma\\rvert)/(1-\\lvert\\Gamma\\rvert)$.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz 900 MHz-en?',
        hints: ['$\\lambda=3\\cdot10^8/(900\\cdot10^6)$'],
        expected: { kind: 'number', value: 0.3333, unit: 'm', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'm' }, msg: 'Fordítva osztottál: $\\lambda=c/f=1/3\\ \\mathrm{m}$.' },
        ],
        explain: '**Képlet:** $\\lambda=c/f$. **Behelyettesítés:** $f\\mapsto900\\cdot10^6\\ \\mathrm{Hz}$. **Számolva:** $\\lambda=1/3\\ \\mathrm{m}\\approx0{,}333\\ \\mathrm{m}$.',
      },
      {
        id: 'r0',
        prompt: 'b) Milyen messze van az adótól az interferenciazóna határa?',
        hints: ['A legtávolabbi maximum, $\\psi=\\pi/2$.', '$r_0=\\dfrac{4h_Th_R}{\\lambda}=\\dfrac{4\\cdot100\\cdot2}{1/3}$'],
        expected: { kind: 'number', value: 2400, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1200, unit: 'm' }, msg: 'Ez a $\\psi=\\pi$ (az utolsó kioltás) helye. A zónahatár a legtávolabbi maximum: $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 266.7, unit: 'm' }, msg: '$\\lambda$-val szoroztál osztás helyett: $r_0=4h_Th_R/\\lambda$.' },
        ],
        explain: '**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$. **Behelyettesítés:** $h_T\\mapsto100\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$. **Számolva:** $r_0=2400\\ \\mathrm{m}$. A 10 km-es vevő tehát a zónán kívül van.',
      },
      {
        id: 'kepl',
        prompt: 'a) Melyik képlettel számolod a szakaszcsillapítást?',
        hints: ['Hol van a vevő (10 km) a zónahatárhoz (2,4 km) képest?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$ (távoli zóna)', correct: true },
            { text: '$a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-20\\lg2-G_T-G_R$', why: 'Ez a maximumhelyen érvényes ($E_r/E_0=2$). 10 km-en, a zónán kívül a tér jóval a szabadtéri alatt van.' },
            { text: '$a_\\mathrm{sz}=20\\lg\\dfrac{4\\pi r}{\\lambda}-G_T-G_R$', why: 'Ez a szabadtéri csillapítás; kétutas terjedésnél a visszavert hullám is számít.' },
          ],
        },
        explain: '$r=10\\ \\mathrm{km}\\gg r_0=2{,}4\\ \\mathrm{km}$, ezért $\\sin x\\approx x$, és a csillapítás frekvenciafüggetlen alakja használható: $20\\lg\\frac{r^2}{h_Th_R}=40\\lg r-20\\lg h_T-20\\lg h_R$.',
      },
      {
        id: 'asz',
        prompt: 'a) Mekkora a szakaszcsillapítás?',
        hints: ['$20\\lg\\dfrac{(10^4)^2}{100\\cdot2}-5-3$', '$160-40-6{,}02-8$'],
        expected: { kind: 'number', value: 106, unit: 'dB', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 114, unit: 'dB' }, msg: 'Ez izotróp antennákkal érvényes. A tárgy konvenciója szerint az 5 és 3 dB-es nyereséget le kell vonni.' },
          { when: { kind: 'number', value: 122, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség javítja az összeköttetést, levonandó.' },
          { when: { kind: 'number', value: 103.5, unit: 'dB' }, msg: 'Ez a szabadtéri csillapítás a nyereségekkel. A vevő a zónahatáron túl van, a kétutas tényező itt rontja a szakaszt.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $h_T\\mapsto100\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$, $G_T\\mapsto5\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=20\\lg(5\\cdot10^5)-8=113{,}98-8\\approx106\\ \\mathrm{dB}$. Pontos szinusszal 106,2 dB, egész dB-re ez is 106. A képen látható hallgatói megoldás ($8\\cdot20-40-6-3-5=106$) helyes.`,
      },
      {
        id: 'arany',
        prompt: 'c) Mekkora $E_{\\max}/E_{\\min}$, ha $\\Gamma=-0{,}8$?',
        hints: ['$\\dfrac{1+\\lvert\\Gamma\\rvert}{1-\\lvert\\Gamma\\rvert}$'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.005, alt: [0.1111] },
        mistakes: [
          { when: { kind: 'number', value: 1.8, unit: '' }, msg: 'Ez csak $E_{\\max}/E_0=1+\\lvert\\Gamma\\rvert$. A kérdés a maximum és a minimum aránya: osztani kell $1-\\lvert\\Gamma\\rvert=0{,}2$-vel.' },
          { when: { kind: 'number', value: 19.08, unit: '' }, msg: 'Ez az arány decibelben ($20\\lg9$). Arányszámként 9.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+\\lvert\\Gamma\\rvert}{1-\\lvert\\Gamma\\rvert}$

**Behelyettesítés:** $\\lvert\\Gamma\\rvert\\mapsto0{,}8$

**Számolva:** $\\dfrac{1{,}8}{0{,}2}=9$ (19,1 dB; fordítva $1/9=0{,}111$). Tökéletes reflexiónál végtelen lenne. A hallgatói megoldás (K20) helyes.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $a_\\mathrm{sz}=113{,}98-5-3\\approx106$ dB (pontos szinusszal 106,2 dB) |
| b) | $r_0=4h_Th_R/\\lambda=2400$ m |
| c) | $E_{\\max}/E_{\\min}=9$ (19,1 dB) |

A képeken (K13, K20) látható hallgatói megoldás mindhárom részben helyes. **Csapdák:** a távoli zónás képlet csak $r\\gg r_0$ esetén jó (ezt a b) igazolja); a nyereségeket levonjuk; $\\lvert\\Gamma\\rvert$-val számolunk.`,
  },
]
