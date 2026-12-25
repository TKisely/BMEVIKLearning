import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 9. téma (Digitális moduláció: PSK, FSK, QAM), K056–K065

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K056
  {
    id: 'ka_056',
    exam: 'K 056',
    topic: 'ka09',
    title: 'MSK: frekvencialöket a két jelzőfrekvenciából',
    statement: `Egy bináris MSK-modulátor két jelzőfrekvenciája $f_1=22\\,200\\,\\mathrm{Hz}$ és $f_2=24\\,200\\,\\mathrm{Hz}$.

**Kérdés:** Mekkora az $f_D$ frekvencialöket?`,
    source: 'elővizsga 2014.12.15., 1. = vizsga 2016.06.07., 4.',
    start: `Rajzold fel a két jelzőfrekvenciát a frekvenciatengelyen. A modulált jel egy (képzeletbeli) vivő körül tér ki felfelé és lefelé, ugyanakkorát.

- A vivő a két jelzőfrekvencia **közepe**.
- A löket a vivőtől mért kitérés, vagyis a két frekvencia távolságának **fele**.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a frekvencialöketet a két jelzőfrekvenciával! (írd: `f_1`, `f_2`)',
        hints: ['A jel $f_v\\pm f_D$ között vált, tehát a két frekvencia távolsága $2f_D$.'],
        expected: { kind: 'formula', expr: '(f_2-f_1)/2', vars: { f_1: [1000, 20000], f_2: [21000, 40000] } },
        mistakes: [{ when: { kind: 'formula', expr: 'f_2-f_1', vars: { f_1: [1000, 20000], f_2: [21000, 40000] } }, msg: 'A két frekvencia távolsága $2f_D$ (a vivőtől felfelé és lefelé is $f_D$). Felezni kell.' }],
        explain: '$f_D=\\dfrac{|f_2-f_1|}{2}$: a vivő a két jelzőfrekvencia közepén van, a jel ettől $\\pm f_D$-t tér ki.',
      },
      {
        id: 'fd',
        prompt: 'Mekkora az $f_D$ frekvencialöket?',
        hints: ['$f_D=\\dfrac{24\\,200-22\\,200}{2}\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 1, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'Ez a két jelzőfrekvencia távolsága, $2f_D$. A löket ennek a fele.' },
          { when: { kind: 'number', value: 23.2, unit: 'kHz' }, msg: 'Ez a vivőfrekvencia (a két frekvencia átlaga). A löket a vivőtől mért kitérés.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{|f_2-f_1|}{2}$

**Behelyettesítés:** $f_2\\mapsto24\\,200\\ \\mathrm{Hz}$, $f_1\\mapsto22\\,200\\ \\mathrm{Hz}$

**Számolva:** $f_D=\\dfrac{2000}{2}=1\\ \\mathrm{kHz}$`,
      },
      {
        id: 'fv',
        prompt: 'Mekkora a (képzeletbeli) $f_v$ vivőfrekvencia?',
        hints: ['A vivő a két jelzőfrekvencia közepe: $\\dfrac{f_1+f_2}{2}$.'],
        expected: { kind: 'number', value: 23.2, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 46.4, unit: 'kHz' }, msg: 'Összeadtad a két frekvenciát, de az átlaguk kell: oszd 2-vel.' }],
        explain: `**Képlet:** $f_v=\\dfrac{f_1+f_2}{2}$

**Behelyettesítés:** $f_1\\mapsto22{,}2\\ \\mathrm{kHz}$, $f_2\\mapsto24{,}2\\ \\mathrm{kHz}$

**Számolva:** $f_v=23{,}2\\ \\mathrm{kHz}$, a jel ehhez képest $\\pm1\\ \\mathrm{kHz}$-et tér ki.`,
      },
    ],
    summary: `- $f_D=\\dfrac{|f_2-f_1|}{2}=$ **1 kHz**
- $f_v=23{,}2$ kHz, a jel $\\pm f_D$-t tér ki.

**Csapda:** a két frekvencia távolsága $2f_D$, nem $f_D$.`,
  },
  // ------------------------------------------------------------------ K057
  {
    id: 'ka_057',
    exam: 'K 057',
    topic: 'ka09',
    title: 'MSK: bitsebesség a löketből',
    statement: `Egy bináris MSK-modulátor két jelzőfrekvenciája $f_1=22{,}2\\,\\mathrm{kHz}$ és $f_2=24{,}2\\,\\mathrm{kHz}$.

Előző részből: a frekvencialöket $f_D=1\\,\\mathrm{kHz}$.

**Kérdés:** Mekkora az $R_b$ bitsebesség (adatsebesség)?`,
    source: 'elővizsga 2014.12.15., 1. b)',
    start: `Az MSK (Minimum Shift Keying) neve maga a feltétel: a **legkisebb** löket, amelynél a két jel egy bit alatt még ortogonális. Ez a löket és a bitidő szorzatára ad egy rögzített értéket.

- Idézd fel a feltételt ($f_D\\,T=?$).
- Rendezd $1/T$-re. Binárisnál egy szimbólum egy bit, így $R_b=R_s=1/T$ (a tankönyvben $v$).`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Mi az MSK feltétele a löketre és a $T$ bitidőre?',
        hints: ['A két jelzőfrekvencia távolsága éppen a bitsebesség fele: $|f_2-f_1|=\\dfrac1{2T}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_D\\,T=\\dfrac14$', correct: true },
            { text: '$f_D\\,T=\\dfrac12$', why: 'Ez kétszer akkora löket, a két jel ennél is ortogonális, de nem ez a **minimális** löket. MSK-nál $|f_2-f_1|=\\dfrac1{2T}$, vagyis $f_DT=\\frac14$.' },
            { text: '$f_D\\,T=1$', why: 'Ennyi löket fölösleges sávszélességet foglal. Az MSK a legkisebb ortogonális löketet használja: $f_DT=\\frac14$.' },
            { text: '$f_D=\\dfrac1T$', why: 'Ez $f_DT=1$ lenne. Az MSK-nál a két frekvencia távolsága ($2f_D$) a bitsebesség fele.' },
          ],
        },
        explain: 'MSK: $f_D\\,T=\\dfrac14$, vagyis $|f_2-f_1|=2f_D=\\dfrac1{2T}$. Ez a legkisebb löket, amelynél a két jel egy bit alatt ortogonális, ezért sávtakarékos. A GSM ennek egy változatát, a GMSK-t használja.',
      },
      {
        id: 'kepl',
        prompt: 'Írd fel az $R_b=1/T$ bitsebességet a lökettel! (írd: `f_D`)',
        hints: ['$f_D\\,T=\\dfrac14$ → $\\dfrac1T=?$'],
        expected: { kind: 'formula', expr: '4*f_D', vars: { f_D: [100, 1e5] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*f_D', vars: { f_D: [100, 1e5] } }, msg: 'Ez $|f_2-f_1|=1/T$ esetén jönne ki. MSK-nál a két frekvencia távolsága $\\dfrac1{2T}$, így $1/T=4f_D$.' },
          { when: { kind: 'formula', expr: 'f_D/4', vars: { f_D: [100, 1e5] } }, msg: 'Fordítva rendezted: $f_DT=\\frac14$-ből $T=\\dfrac1{4f_D}$, tehát $1/T=4f_D$.' },
        ],
        explain: '$f_DT=\\dfrac14\\ \\Rightarrow\\ R_b=\\dfrac1T=4f_D$.',
      },
      {
        id: 'rb',
        prompt: 'Mekkora az $R_b$ bitsebesség?',
        hints: ['$R_b=4f_D$', '$R_b=4\\cdot1\\cdot10^3\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 4, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'Ez $|f_2-f_1|$ lenne bitsebességnek véve. MSK-nál $|f_2-f_1|=\\dfrac1{2T}$, tehát $R_b=2\\cdot2=4$ kbit/s.' },
          { when: { kind: 'number', value: 1, unit: 'kbit/s' }, msg: 'A löket nem egyenlő a bitsebességgel: MSK-nál $R_b=4f_D$.' },
        ],
        explain: `**Képlet:** $R_b=\\dfrac1T=4f_D$

**Behelyettesítés:** $f_D\\mapsto1\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $R_b=4\\ \\mathrm{kbit/s}$ (binárisnál a bitsebesség a jelzési sebesség, $R_s=4$ kBd).`,
      },
    ],
    summary: `- MSK: $f_DT=\\dfrac14$, $|f_2-f_1|=\\dfrac1{2T}$
- $R_b=4f_D=$ **4 kbit/s**

**Csapda:** a két frekvencia távolsága (2 kHz) nem a bitsebesség, hanem annak a fele.`,
  },
  // ------------------------------------------------------------------ K058
  {
    id: 'ka_058',
    exam: 'K 058',
    topic: 'ka09',
    title: '16-QAM: megengedett fázishiba',
    statement: `Egy 16-QAM konstelláció pontjainak koordinátái $\\pm1$ és $\\pm3$, a döntési küszöbök mindkét tengelyen $0$ és $\\pm2$. A vevőben fázishiba lép fel, amely az egész konstellációt elforgatja. Zaj nincs.

**Kérdés:** Legfeljebb mekkora $\\Delta\\varphi_{\\max}$ fázishibát visel el a rendszer döntési hiba nélkül?`,
    source: 'YouTube-gyakorlat = TMIT gyak06, P.6.3',
    start: `Rajzold fel a konstelláció első negyedét a küszöbvonalakkal ($x=2$, $y=2$). Forgatásnál minden pont egy origó középpontú körön mozdul el.

- Keresd meg a legérzékenyebb pontot: azt, amelyik a legkisebb szögnél éri el a küszöbét.
- Írd fel a pont origótól mért távolságát ($r$) és a szögét.
- A határ az a forgatás, amelynél a pont $y$ koordinátája a küszöbre esik.`,
    steps: [
      {
        id: 'pont',
        prompt: 'Melyik pont a legérzékenyebb a forgatásra?',
        hints: ['A forgatás okozta elmozdulás arányos az origótól mért távolsággal.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $(3,3)$ sarokpont', correct: true },
            { text: 'Az $(1,1)$ belső pont', why: 'Az $(1,1)$ csak a $0$ küszöböt léphetné át, ahhoz $45^\\circ$ forgatás kell. Közel van az origóhoz, keveset mozdul.' },
            { text: 'Az $(1,3)$ szélső pont', why: 'Az $(1,3)$ az $y$ tengelyig $90^\\circ-\\operatorname{arctg}3=18{,}43^\\circ$-ot bír, ez több, mint a sarokponté.' },
            { text: 'Mindegyik egyformán', why: 'A pontok különböző távolságra és szögben vannak a küszöböktől, ezért különböző szögnél hibáznak.' },
          ],
        },
        explain: 'A $(3,3)$ pont a legtávolabbi, kis szögnél is sokat mozdul, és a küszöbe ($y=2$) csak $1$ egységre van tőle.',
      },
      {
        id: 'r',
        prompt: 'Mekkora a $(3,3)$ pont $r$ távolsága az origótól?',
        hints: ['$r=\\sqrt{x^2+y^2}$', '$r=\\sqrt{3^2+3^2}=\\sqrt{18}$'],
        expected: { kind: 'number', value: 4.243, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: '' }, msg: 'A koordinátákat nem összeadni kell, hanem Pitagorasz-tétellel: $\\sqrt{3^2+3^2}$.' }],
        explain: `**Képlet:** $r=\\sqrt{x^2+y^2}$

**Behelyettesítés:** $x\\mapsto3$, $y\\mapsto3$

**Számolva:** $r=\\sqrt{18}\\approx4{,}24$, a pont szöge $\\operatorname{arctg}\\frac33=45^\\circ$.`,
      },
      {
        id: 'delta',
        prompt: 'Mekkora a $\\Delta\\varphi_{\\max}$ megengedett fázishiba (fokban)?',
        hints: [
          'Óramutató irányú forgatásnál a pont szöge $45^\\circ-\\Delta$; hiba, ha $y=r\\sin(45^\\circ-\\Delta)<2$.',
          '$\\Delta\\varphi_{\\max}=45^\\circ-\\arcsin\\dfrac{2}{4{,}24}$',
        ],
        expected: { kind: 'number', value: 16.87, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 28.13, unit: 'fok' }, msg: 'Ez $\\arcsin(2/r)$, vagyis az a szög, ahol a pont a küszöbre esik. A pont $45^\\circ$-nál indul, a megengedett forgatás a kettő különbsége.' },
          { when: { kind: 'number', value: 18.43, unit: 'fok' }, msg: 'Ez az $(1,3)$ pont tűrése. A $(3,3)$ sarokpont kevesebbet bír, az a szűk keresztmetszet.' },
          { when: { kind: 'number', value: 45, unit: 'fok' }, msg: 'Ez a QPSK tűrése. 16-QAM-nál a $\\pm2$-es küszöbök sokkal közelebb vannak.' },
        ],
        explain: `**Képlet:** $y=r\\sin(45^\\circ-\\Delta)>k\\ \\Rightarrow\\ \\Delta<45^\\circ-\\arcsin\\dfrac kr$

**Behelyettesítés:** $k\\mapsto2$, $r\\mapsto\\sqrt{18}\\approx4{,}24$

**Számolva:** $\\Delta\\varphi_{\\max}=45^\\circ-\\arcsin0{,}471=45^\\circ-28{,}13^\\circ=16{,}87^\\circ$

Szimmetria miatt mindkét irányban ugyanennyi.`,
      },
    ],
    summary: `- Legérzékenyebb: $(3,3)$, $r=\\sqrt{18}\\approx4{,}24$
- $\\Delta\\varphi_{\\max}=45^\\circ-\\arcsin(2/r)=$ **16,87°**, mindkét irányban

**Csapda:** az $\\arcsin(2/r)=28{,}13^\\circ$ a küszöb szöge, nem a megengedett forgatás; abból még $45^\\circ$-ot kell kivonni.`,
  },
  // ------------------------------------------------------------------ K059
  {
    id: 'ka_059',
    exam: 'K 059',
    topic: 'ka09',
    title: '16-QAM: megengedett erősítéshiba',
    statement: `Egy 16-QAM konstelláció pontjainak koordinátái $\\pm1$ és $\\pm3$, a döntési küszöbök $0$ és $\\pm2$. A csatorna az egész konstellációt $g$-szeresére nagyítja vagy kicsinyíti, a vevő küszöbei nem változnak. Zaj nincs.

**Kérdés:** Milyen határok között lehet $g$, hogy ne legyen döntési hiba?`,
    source: 'TMIT gyak06, P.6.3 (erősítés)',
    start: `Elég egy tengelyt nézni: a $1$ és $3$ koordinátájú pontokat, a küszöb $2$-nél van.

- **Csillapítás** ($g<1$): melyik pont kerülhet a $2$-es küszöb rossz oldalára?
- **Erősítés** ($g>1$): melyik pont lépheti át a $2$-es küszöböt kifelé?
- A két feltételből jön az alsó és a felső határ.`,
    steps: [
      {
        id: 'gmin',
        prompt: 'Mekkora $g$ alsó határa (csillapítás)?',
        hints: ['A külső pont ($3$) nem eshet a $2$-es küszöb alá.', '$3g>2$'],
        expected: { kind: 'number', value: 0.6667, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Ez a megengedett csökkenés mértéke ($1-g$), nem maga $g$. A feltétel $3g>2$, tehát $g>2/3$.' },
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'Fordítva osztottál: $3g>2\\Rightarrow g>2/3$.' },
        ],
        explain: `**Képlet:** $3g>2$

**Számolva:** $g>\\dfrac23\\approx0{,}667$

Ennél nagyobb csillapításnál a $3$-as pont a $1$-es tartományába esik.`,
      },
      {
        id: 'gmax',
        prompt: 'Mekkora $g$ felső határa (erősítés)?',
        hints: ['A belső pont ($1$) nem lépheti át a $2$-es küszöböt.', '$1\\cdot g<2$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'A külső pont ($3$) fölött nincs küszöb, az akármennyire nőhet. A belső ($1$) pont lépheti át a $2$-t.' },
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'Ez az alsó határ. A felső határt a belső pont adja: $g<2$.' },
        ],
        explain: `**Képlet:** $1\\cdot g<2$

**Számolva:** $g<2$

Tehát $\\dfrac23<g<2$.`,
      },
      {
        id: 'szazalek',
        prompt: 'Hány százalékos csillapítást visel el legfeljebb? (negatív szám, %)',
        hints: ['$(g_{\\min}-1)\\cdot100\\,\\%$', '$\\left(\\dfrac23-1\\right)\\cdot100\\,\\%$'],
        expected: { kind: 'number', value: -33.33, unit: '%', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: -66.67, unit: '%' }, msg: 'Ez $g_{\\min}$ maga százalékban, negatív előjellel. Az eltérés $g-1$: $\\frac23-1=-\\frac13$.' }],
        explain: `**Képlet:** eltérés $=(g-1)\\cdot100\\,\\%$

**Számolva:** $\\left(\\dfrac23-1\\right)\\cdot100\\,\\%=-33\\,\\%$, felfelé $(2-1)\\cdot100\\,\\%=+100\\,\\%$.`,
      },
      {
        id: 'qam64',
        prompt: '64-QAM-nál (tengelyenként $L=8$ szint) mekkora $g$ felső határa?',
        hints: ['Általánosan: $\\dfrac{L-2}{L-1}<g<\\dfrac{L-2}{L-3}$', '$g_{\\max}=\\dfrac{6}{5}$'],
        expected: { kind: 'number', value: 1.2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.857, unit: '' }, msg: 'Ez az alsó határ, $\\dfrac{L-2}{L-1}=\\dfrac67$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a 16-QAM határa. 64-QAM-nál sokkal kisebb a tűrés: $\\dfrac{L-2}{L-3}=\\dfrac65$.' },
        ],
        explain: `**Képlet:** $g_{\\max}=\\dfrac{L-2}{L-3}$

**Behelyettesítés:** $L\\mapsto8$

**Számolva:** $g_{\\max}=\\dfrac65=1{,}2$ ($+20\\,\\%$); az alsó határ $\\dfrac67=0{,}857$ ($-14{,}3\\,\\%$). Több szintnél sokkal érzékenyebb az erősítéshibára.`,
      },
    ],
    summary: `- 16-QAM: $\\dfrac23<g<2$, vagyis $-33\\,\\%\\ldots+100\\,\\%$
- 64-QAM: $\\dfrac67<g<\\dfrac65$, vagyis $-14{,}3\\,\\%\\ldots+20\\,\\%$

**Csapda:** csillapításnál a külső, erősítésnél a belső pont a szűk keresztmetszet.`,
  },
  // ------------------------------------------------------------------ K060
  {
    id: 'ka_060',
    exam: 'K 060',
    topic: 'ka09',
    title: '16-QAM + [160,100] kód: hasznos bitsebesség',
    statement: `Egy rendszer 16-QAM modulációt és $[n,k]=[160,100]$ paraméterű blokk-kódot használ, a rendelkezésre álló sávszélesség $B=20\\,\\mathrm{MHz}$. Feltesszük, hogy az adó $\\alpha=1$ lekerekítésű emelt koszinuszos szűrőt használ.

**Kérdés:** Mekkora a $R_{b,\\text{nettó}}$ hasznos bitsebesség?`,
    source: 'Moodle 2020.06.02., Q4',
    start: `Három lépésben haladj: sávszélesség → szimbólumsebesség → bruttó bitsebesség → hasznos bitsebesség.

- Vivős (modulált) jelnél a sávszélesség $B=(1+\\alpha)R_s$, ebből $R_s$.
- Egy 16-QAM szimbólum $\\log_2M$ bitet visz.
- A kód $n$ bitjéből csak $k$ az üzenet. ($R_{b,\\text{nettó}}$ a tankönyvben $v_\\text{nettó}$.)

Írd le a feltevést ($\\alpha$), mert az eredmény ezen múlik.`,
    steps: [
      {
        id: 'rs',
        prompt: 'Mekkora az $R_s$ szimbólumsebesség?',
        hints: ['Vivős jelnél $B=(1+\\alpha)R_s$.', '$R_s=\\dfrac{20\\ \\mathrm{MHz}}{1+1}$'],
        expected: { kind: 'number', value: 10, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'MBd' }, msg: 'Ez $\\alpha=0$-val jönne ki. A feladat $\\alpha=1$-et ad meg: $R_s=B/(1+\\alpha)$.' },
          { when: { kind: 'number', value: 40, unit: 'MBd' }, msg: 'Ez az alapsávi $B=\\frac{1}{2T}$ képletből jönne, $\\alpha$ nélkül. A javító ezért pontot vont le: vivős jelnél $B=(1+\\alpha)R_s$.' },
          { when: { kind: 'number', value: 5, unit: 'MBd' }, msg: 'Ez az alapsávi $B=\\dfrac{1+\\alpha}{2T}$ képletből jön. A QAM vivős jel, ott a sávszélesség $(1+\\alpha)R_s$, nincs $1/2$-es szorzó.' },
        ],
        explain: `**Képlet:** $B=(1+\\alpha)R_s\\ \\Rightarrow\\ R_s=\\dfrac B{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto20\\cdot10^6\\ \\mathrm{Hz}$, $\\alpha\\mapsto1$

**Számolva:** $R_s=10\\ \\mathrm{MBd}$`,
      },
      {
        id: 'kepl',
        prompt: 'Írd fel a hasznos bitsebességet! (írd: `R_s`, `M`, `k`, `n`, a kettes alapú logaritmus `log2(...)`)',
        hints: ['Bruttó: $R_s\\log_2M$. A kód $n$ bitjéből $k$ hasznos.'],
        expected: { kind: 'formula', expr: 'R_s*log2(M)*k/n', vars: { R_s: [1e6, 1e8], M: [4, 256], k: [50, 100], n: [101, 200] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'R_s*log2(M)', vars: { R_s: [1e6, 1e8], M: [4, 256], k: [50, 100], n: [101, 200] } }, msg: 'Ez a bruttó bitsebesség. A kódolás miatt csak a $k/n$ része hasznos.' },
          { when: { kind: 'formula', expr: 'R_s*log2(M)*n/k', vars: { R_s: [1e6, 1e8], M: [4, 256], k: [50, 100], n: [101, 200] } }, msg: 'Fordítva: a kódsebesség $k/n<1$, a hasznos bitsebesség kisebb a bruttónál.' },
        ],
        explain: '$R_{b,\\text{nettó}}=R_s\\cdot\\log_2M\\cdot\\dfrac kn$: szimbólumsebesség × bit/szimbólum × kódsebesség.',
      },
      {
        id: 'rb',
        prompt: 'Mekkora a hasznos bitsebesség, $R_{b,\\text{nettó}}$?',
        hints: ['$\\log_216=4$, $k/n=100/160=0{,}625$', '$R_{b,\\text{nettó}}=10\\cdot10^6\\cdot4\\cdot0{,}625\\ \\mathrm{bit/s}$'],
        expected: { kind: 'number', value: 25, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'Mbit/s' }, msg: 'Ez a bruttó bitsebesség. A kód miatt csak $100/160$ része hasznos.' },
          { when: { kind: 'number', value: 50, unit: 'Mbit/s' }, msg: 'Ez $\\alpha=0$-val ($R_s=20$ MBd) jönne ki. A feladat $\\alpha=1$-et mond.' },
          { when: { kind: 'number', value: 64, unit: 'Mbit/s' }, msg: 'Fordítva szoroztál: $n/k$ helyett $k/n=0{,}625$ kell.' },
          { when: { kind: 'number', value: 100, unit: 'Mbit/s' }, msg: '40 MBd-dal számoltál. Vivős jelnél $R_s=B/(1+\\alpha)=10$ MBd.' },
        ],
        explain: `**Képlet:** $R_{b,\\text{nettó}}=R_s\\cdot\\log_2M\\cdot\\dfrac kn$

**Behelyettesítés:** $R_s\\mapsto10\\cdot10^6\\ \\mathrm{Bd}$, $M\\mapsto16$, $k/n\\mapsto100/160$

**Számolva:** bruttó $40\\ \\mathrm{Mbit/s}$, hasznos $40\\cdot0{,}625=25\\ \\mathrm{Mbit/s}$`,
      },
    ],
    summary: `| lépés | érték |
|---|---|
| $R_s=B/(1+\\alpha)$ | 10 MBd |
| bruttó $R_s\\log_2M$ | 40 Mbit/s |
| hasznos $\\cdot k/n$ | **25 Mbit/s** |

**Javítói tanulság:** aki 40 MBd-dal számolt, pontot vesztett. $\\alpha=0$-val 50 Mbit/s jönne; írd le a feltevést.`,
  },
  // ------------------------------------------------------------------ K061
  {
    id: 'ka_061',
    exam: 'K 061',
    topic: 'ka09',
    title: 'QPSK: döntés a vett pontokból',
    statement: `Egy QPSK-rendszer leképezése: $00\\to(+1,+1)$, $01\\to(-1,+1)$, $10\\to(-1,-1)$, $11\\to(+1,-1)$. A vevő egymás után ezeket a pontokat kapja: $(1{,}5;\\,-1)$, $(-1;\\,-1{,}5)$, $(-1;\\,-1{,}5)$, $(1{,}5;\\,-1)$.

**Kérdés:** Milyen bitsorozatot dönt a vevő?`,
    source: 'TMIT gyak06, G.6.3 (YouTube extra példa)',
    start: `Rajzold fel a négy konstellációs pontot a síknegyedekben, a bitpárokkal együtt. A vett pontok nem esnek pontosan a konstellációs pontokra.

- Először döntsd el, mi a QPSK döntési tartománya.
- Aztán minden vett pontot sorolj be síknegyedbe, és olvasd le a bitpárt a **feladat leképezéséből**.`,
    steps: [
      {
        id: 'tartomany',
        prompt: 'Mi egy QPSK-pont döntési tartománya?',
        hints: ['A küszöbök a két szomszédos pont közti felezővonalak.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A saját síknegyede; a küszöb a két tengely', correct: true },
            { text: 'A pont körüli egységsugarú kör', why: 'A döntési tartományok hézag nélkül lefedik a síkot. A legközelebbi pont szabálya QPSK-nál a síknegyedeket adja.' },
            { text: 'A pont körüli $\\pm22{,}5^\\circ$-os szektor', why: 'Ez 8-PSK-nál lenne. QPSK-nál négy pont van, mindegyik $90^\\circ$-os szektort (síknegyedet) kap.' },
            { text: 'Csak az $I$ koordináta előjele dönt', why: 'Egy előjel csak egy bitet ad. A QPSK két bitet visz, ehhez $I$ és $Q$ előjele is kell.' },
          ],
        },
        explain: 'QPSK-nál minden pont döntési tartománya a saját síknegyede, a küszöb a két tengely. Ezért a vevő elvisel $\\pm45^\\circ$ fázishibát és bármilyen pozitív erősítést, amíg a pont a saját síknegyedében marad.',
      },
      {
        id: 'bitek',
        prompt: 'Milyen bitsorozatot dönt a vevő? (egybeírva, 8 bit)',
        hints: ['$(1{,}5;\\,-1)$: jobbra lent, ez a $(+1,-1)$ negyede.', '$(+1,-1)\\to11$, $(-1,-1)\\to10$'],
        expected: { kind: 'term', accept: ['11101011'] },
        mistakes: [
          { when: { kind: 'term', accept: ['10111110'] }, msg: 'Felcserélted a $10$ és $11$ bitpárt. A feladat leképezése: $10\\to(-1,-1)$, $11\\to(+1,-1)$.' },
          { when: { kind: 'term', accept: ['01101001'] }, msg: 'Felcserélted a koordinátákat: az első szám az $I$ (vízszintes), a második a $Q$ (függőleges). $(1{,}5;\\,-1)$ jobbra lent van, $(-1;\\,-1{,}5)$ balra lent.' },
        ],
        explain: `| vett pont | negyed | bitpár |
|---|---|---|
| $(1{,}5;\\,-1)$ | jobbra lent | 11 |
| $(-1;\\,-1{,}5)$ | balra lent | 10 |
| $(-1;\\,-1{,}5)$ | balra lent | 10 |
| $(1{,}5;\\,-1)$ | jobbra lent | 11 |

A vevő döntése: $11\\ 10\\ 10\\ 11$, hiba nélkül.`,
      },
      {
        id: 'turesh',
        prompt: 'Legfeljebb mekkora fázishibát visel el a QPSK döntési hiba nélkül (fokban)?',
        hints: ['A pontok $45^\\circ$-ban állnak, a küszöb a tengely.'],
        expected: { kind: 'number', value: 45, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 90, unit: 'fok' }, msg: 'A $90^\\circ$ a szomszédos pontok szögtávolsága. A küszöb félúton van, $45^\\circ$-nál.' },
          { when: { kind: 'number', value: 22.5, unit: 'fok' }, msg: 'Ez a 8-PSK tűrése. QPSK-nál a pont a tengelytől $45^\\circ$-ra van.' },
        ],
        explain: 'A QPSK-pontok a tengelyektől $45^\\circ$-ra vannak, ezért $\\pm45^\\circ$ fázishiba még nem okoz hibát (zaj nélkül).',
      },
    ],
    summary: `- Döntési tartomány: síknegyed, küszöb a két tengely
- Döntés: **11 10 10 11**
- QPSK tűrése: $\\pm45^\\circ$ fázishiba, bármilyen pozitív erősítés

**Csapda:** mindig a feladat saját leképezését használd (itt nem a megszokott Gray-sorrend van).`,
  },
  // ------------------------------------------------------------------ K062
  {
    id: 'ka_062',
    exam: 'K 062',
    topic: 'ka09',
    title: 'QPSK: a fázishiba visszaszámolása',
    statement: `Egy QPSK-rendszerben a küldött $(-1,-1)$ pont helyett $(-1;\\,-1{,}5)$, a küldött $(1,-1)$ pont helyett $(1{,}5;\\,-1)$ érkezik.

**Kérdés:** Mekkora $\\Delta$ fázishiba okozza ezt az eltérést?`,
    source: 'TMIT gyak06, G.6.3 c)',
    start: `A fázishiba a vett és a küldött pont **szögének különbsége**. Mindkét párra külön számold ki, és nézd meg, egyezik-e.

- Szög: $\\varphi=\\operatorname{arctg}\\dfrac QI$ (függőleges per vízszintes), és $+180^\\circ$, ha $I<0$.
- $\\Delta=\\varphi_\\text{vett}-\\varphi_\\text{küldött}$; az előjel adja az irányt.`,
    steps: [
      {
        id: 'phi_k',
        prompt: 'Mekkora a küldött $(-1,-1)$ pont szöge a pozitív $I$ tengelytől (fokban)?',
        hints: ['$\\operatorname{arctg}\\dfrac{-1}{-1}=45^\\circ$, de $I<0$.', '$180^\\circ+45^\\circ$'],
        expected: { kind: 'number', value: 225, unit: 'fok', tol: 0.001, alt: [-135] },
        mistakes: [{ when: { kind: 'number', value: 45, unit: 'fok' }, msg: 'Az $\\operatorname{arctg}$ csak $-90^\\circ\\ldots90^\\circ$ között ad szöget. Mivel $I<0$, a pont a harmadik síknegyedben van: $+180^\\circ$.' }],
        explain: `**Képlet:** $\\varphi=180^\\circ+\\operatorname{arctg}\\dfrac QI$ (ha $I<0$)

**Behelyettesítés:** $Q\\mapsto-1$, $I\\mapsto-1$

**Számolva:** $\\varphi_\\text{küldött}=180^\\circ+45^\\circ=225^\\circ$`,
      },
      {
        id: 'phi_v',
        prompt: 'Mekkora a vett $(-1;\\,-1{,}5)$ pont szöge (fokban)?',
        hints: ['$\\operatorname{arctg}\\dfrac{-1{,}5}{-1}=\\operatorname{arctg}1{,}5$', '$180^\\circ+56{,}31^\\circ$'],
        expected: { kind: 'number', value: 236.31, unit: 'fok', tol: 0.001, alt: [-123.69] },
        mistakes: [
          { when: { kind: 'number', value: 56.31, unit: 'fok' }, msg: 'Kimaradt a $+180^\\circ$: a pont a harmadik síknegyedben van ($I<0$).' },
          { when: { kind: 'number', value: 213.69, unit: 'fok' }, msg: 'Felcserélted $I$-t és $Q$-t: a szög $\\operatorname{arctg}(Q/I)=\\operatorname{arctg}(1{,}5)$, nem $\\operatorname{arctg}(1/1{,}5)$.' },
        ],
        explain: `**Képlet:** $\\varphi=180^\\circ+\\operatorname{arctg}\\dfrac QI$

**Behelyettesítés:** $Q\\mapsto-1{,}5$, $I\\mapsto-1$

**Számolva:** $\\varphi_\\text{vett}=180^\\circ+56{,}31^\\circ=236{,}31^\\circ$`,
      },
      {
        id: 'delta',
        prompt: 'Mekkora a $\\Delta$ fázishiba (fokban, az óramutatóval ellentétes irány pozitív)?',
        hints: ['$\\Delta=\\varphi_\\text{vett}-\\varphi_\\text{küldött}$', 'Ellenőrizd a 2. párral: $\\operatorname{arctg}\\dfrac{-1}{1{,}5}-\\operatorname{arctg}\\dfrac{-1}{1}$.'],
        expected: { kind: 'number', value: 11.31, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 56.31, unit: 'fok' }, msg: 'Ez a vett pont szöge (a $180^\\circ$ nélkül). A fázishiba a vett és a küldött szög **különbsége**.' },
          { when: { kind: 'number', value: 33.69, unit: 'fok' }, msg: 'Ez a 2. vett pont szögének abszolút értéke. A különbség kell: $-33{,}69^\\circ-(-45^\\circ)$.' },
        ],
        explain: `**Képlet:** $\\Delta=\\varphi_\\text{vett}-\\varphi_\\text{küldött}$

| | küldött | $\\varphi$ | vett | $\\varphi$ |
|---|---|---|---|---|
| 1. | $(-1,-1)$ | $225^\\circ$ | $(-1;\\,-1{,}5)$ | $236{,}31^\\circ$ |
| 2. | $(1,-1)$ | $-45^\\circ$ | $(1{,}5;\\,-1)$ | $-33{,}69^\\circ$ |

**Számolva:** $236{,}31^\\circ-225^\\circ=11{,}31^\\circ$, illetve $-33{,}69^\\circ-(-45^\\circ)=11{,}31^\\circ$

$\\Delta\\approx11{,}31^\\circ$, az óramutatóval ellentétes irányban. (A vett pontok az origótól is messzebb vannak, $\\approx1{,}27$-szeres távolságra: a forgatás mellett erősítés is van.)`,
      },
      {
        id: 'miert',
        prompt: 'Miből látszik, hogy ez fázishiba, és nem véletlen zaj?',
        hints: ['Hasonlítsd össze a két pár eredményét.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkét pár ugyanannyival fordult el', correct: true },
            { text: 'A vett pontok messzebb vannak az origótól', why: 'A távolság változása erősítésre utal, nem fázishibára. A fázishibát a szögek egyező eltolódása mutatja.' },
            { text: 'Mindkét vett pont a saját negyedében maradt', why: 'Ez csak azt mutatja, hogy nincs döntési hiba; zajnál is így lehetne.' },
            { text: 'A $Q$ koordináta mindkét pontnál $-1$ maradt', why: 'Nem így van: az első pár $Q$-ja $-1$-ről $-1{,}5$-re változott. A közös jel az egyforma szögelfordulás.' },
          ],
        },
        explain: 'A két pár ugyanazt a $\\Delta=11{,}31^\\circ$-ot adja. A zaj véletlenszerűen, pontonként másként tolná el a pontokat; a közös elfordulás fázishibára utal.',
      },
    ],
    summary: `- $\\varphi$: $225^\\circ\\to236{,}31^\\circ$ és $-45^\\circ\\to-33{,}69^\\circ$
- $\\Delta\\approx$ **11,31°**, az óramutatóval ellentétes irányban

**Csapda:** $I<0$-nál az $\\operatorname{arctg}$-hez $180^\\circ$-ot kell adni; a szög $\\operatorname{arctg}(Q/I)$, nem fordítva.`,
  },
  // ------------------------------------------------------------------ K063
  {
    id: 'ka_063',
    exam: 'K 063',
    topic: 'ka09',
    title: 'Doppler-eltolódás: konstellációforgás szimbólumonként',
    statement: `Egy mobil vevő $u=30\\,\\mathrm{m/s}$ sebességgel halad az adó felé. A vivőfrekvencia $f_v=900\\,\\mathrm{MHz}$, a jelzési idő $T=10\\,\\mu\\mathrm s$.

**Kérdés:** Hány fokkal ($\\Delta\\varphi$) fordul el a konstelláció egy szimbólumidő alatt a Doppler-eltolódás miatt?`,
    source: 'TMIT gyak06, P.6.5 (YouTube 3. példa)',
    start: `A Doppler-eltolódás miatt a vett vivő $\\Delta f$-fel eltér a vevő oszcillátorától. Egy állandó frekvenciaeltérés folyamatosan növekvő fáziseltérést jelent: a konstelláció egyenletesen forog.

- Először számold ki $\\Delta f$-et ($c=3\\cdot10^8$ m/s).
- Aztán azt, hogy egy $T$ alatt mekkora fázis gyűlik össze (fokban!).
- Végül gondold meg, hány szimbólum alatt fogy el a QPSK tűrése.`,
    steps: [
      {
        id: 'df',
        prompt: 'Mekkora a $\\Delta f$ Doppler-eltolódás?',
        hints: ['$\\Delta f=f_v\\dfrac uc$', '$\\Delta f=9\\cdot10^8\\cdot\\dfrac{30}{3\\cdot10^8}\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 90, unit: 'Hz', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 180, unit: 'Hz' }, msg: 'A $2u/c$ a radar (oda-vissza) Doppler. Itt a vevő egyszer halad a hullámmal szemben: $\\Delta f=f_v\\,u/c$.' }],
        explain: `**Képlet:** $\\Delta f=f_v\\dfrac uc$

**Behelyettesítés:** $f_v\\mapsto9\\cdot10^8\\ \\mathrm{Hz}$, $u\\mapsto30\\ \\mathrm{m/s}$, $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$

**Számolva:** $\\Delta f=90\\ \\mathrm{Hz}$`,
      },
      {
        id: 'kepl',
        prompt: 'Írd fel az egy szimbólumidő alatti fázisfordulást **fokban**! (írd: `Delta_f`, `T`)',
        hints: ['Egy teljes periódus ($1/\\Delta f$ idő) $360^\\circ$; $T$ idő alatt ennek $\\Delta f\\,T$-szerese.'],
        expected: { kind: 'formula', expr: '360*Delta_f*T', vars: { Delta_f: [10, 500], T: [1e-6, 1e-4] } },
        mistakes: [{ when: { kind: 'formula', expr: '2*pi*Delta_f*T', vars: { Delta_f: [10, 500], T: [1e-6, 1e-4] } }, msg: 'Ez a fázis **radiánban**. Fokban $2\\pi$ helyett $360^\\circ$ áll.' }],
        explain: '$\\Delta\\varphi=2\\pi\\,\\Delta f\\,T$ [rad], fokban $\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$.',
      },
      {
        id: 'dphi',
        prompt: 'Hány fokkal fordul el a konstelláció egy szimbólumidő alatt?',
        hints: ['$\\Delta\\varphi=360^\\circ\\cdot90\\ \\mathrm{Hz}\\cdot10\\cdot10^{-6}\\ \\mathrm s$'],
        expected: { kind: 'number', value: 0.324, unit: 'fok', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.005655, unit: 'fok' }, msg: 'Ez a radiánban kapott érték ($2\\pi\\Delta fT$), fokként írva. Fokban $360^\\circ\\Delta fT$.' }],
        explain: `**Képlet:** $\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$

**Behelyettesítés:** $\\Delta f\\mapsto90\\ \\mathrm{Hz}$, $T\\mapsto10\\cdot10^{-6}\\ \\mathrm s$

**Számolva:** $\\Delta\\varphi=0{,}324^\\circ$ szimbólumonként`,
      },
      {
        id: 'n',
        prompt: 'Hány szimbólum alatt fogyna el a QPSK fázistűrése, ha a vevő nem követné a vivő fázisát?',
        hints: ['A QPSK tűrése $45^\\circ$.', '$N=\\dfrac{45^\\circ}{0{,}324^\\circ}$'],
        expected: { kind: 'number', value: 138.9, unit: 'szimbólum', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 277.8, unit: 'szimbólum' }, msg: 'A QPSK tűrése $\\pm45^\\circ$ (a pont és a tengely távolsága), nem $90^\\circ$.' }],
        explain: `**Képlet:** $N=\\dfrac{45^\\circ}{\\Delta\\varphi}$

**Behelyettesítés:** $\\Delta\\varphi\\mapsto0{,}324^\\circ$

**Számolva:** $N\\approx139$ szimbólum, ez $NT\\approx1{,}39\\ \\mathrm{ms}$. Kicsi forgás, de összeadódik, ezért a vevő folyamatosan követi a vivő fázisát.`,
      },
    ],
    summary: `- $\\Delta f=f_v u/c=90$ Hz
- $\\Delta\\varphi=360^\\circ\\Delta fT=$ **0,324°** szimbólumonként
- QPSK tűrése ~139 szimbólum ($\\approx1{,}39$ ms) alatt elfogyna → fáziskövetés kell.

**Csapda:** fokban $360^\\circ$, radiánban $2\\pi$ a szorzó.`,
  },
  // ------------------------------------------------------------------ K064
  {
    id: 'ka_064',
    exam: 'K 064',
    topic: 'ka09',
    title: '36-QAM: átlagteljesítmény és PAPR',
    statement: `Egy 36-QAM konstelláció pontjai $6\\times6$-os négyzetrácson vannak, a koordináták $\\pm1$, $\\pm3$ és $\\pm5$.

**Kérdés:** Mekkora a jel $P_\\text{átl}$ átlagteljesítménye, és mekkora a csúcs- és az átlagteljesítmény aránya (PAPR)?`,
    source: 'Tankönyv 7.9. (36-QAM négyzetrácson)',
    start: `Egy pont teljesítménye $I^2+Q^2$. Az átlagot egyenletes pontgyakoriságra kell venni.

- Az átlagteljesítményt vagy a négyzetes QAM képletéből, vagy tengelyenként számold (a két tengely függetlenül adódik össze).
- A csúcs a legtávolabbi, sarokpont teljesítménye.
- A PAPR a kettő hányadosa, utána dB-ben is.`,
    steps: [
      {
        id: 'patl',
        prompt: 'Mekkora az átlagteljesítmény, $P_\\text{átl}$?',
        hints: ['Négyzetes $M$-QAM-nál: $P_\\text{átl}=\\dfrac{2(M-1)}{3}$.', 'Tengelyenként: $\\dfrac{1^2+3^2+5^2}{3}=\\dfrac{35}{3}$, két tengely.'],
        expected: { kind: 'number', value: 23.33, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 11.67, unit: '' }, msg: 'Ez csak egy tengely átlaga ($35/3$). A teljesítmény $I^2+Q^2$, két tengelyre kétszer ennyi.' },
          { when: { kind: 'number', value: 70, unit: '' }, msg: 'Nem osztottál 3-mal: $P_\\text{átl}=\\dfrac{2(M-1)}{3}=\\dfrac{70}{3}$.' },
        ],
        explain: `**Képlet:** $P_\\text{átl}=\\dfrac{2(M-1)}{3}$

**Behelyettesítés:** $M\\mapsto36$

**Számolva:** $P_\\text{átl}=\\dfrac{70}{3}\\approx23{,}33$

Ellenőrzés: tengelyenként $\\dfrac{1^2+3^2+5^2}{3}=\\dfrac{35}3$, két tengelyre $\\dfrac{70}3$ ✓. (16-QAM-nál $10$.)`,
      },
      {
        id: 'pcsucs',
        prompt: 'Mekkora a csúcsteljesítmény, $P_\\text{csúcs}$?',
        hints: ['A sarokpont $(5,5)$.', '$P=5^2+5^2$'],
        expected: { kind: 'number', value: 50, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: '' }, msg: 'Ez csak az egyik koordináta négyzete. A sarokpontnál $I^2+Q^2=25+25$.' },
          { when: { kind: 'number', value: 7.071, unit: '' }, msg: 'Ez a sarokpont amplitúdója ($\\sqrt{50}$). Teljesítmény kell: $I^2+Q^2$.' },
        ],
        explain: `**Képlet:** $P_\\text{csúcs}=I_{\\max}^2+Q_{\\max}^2$

**Behelyettesítés:** $I,Q\\mapsto5$

**Számolva:** $P_\\text{csúcs}=50$`,
      },
      {
        id: 'papr',
        prompt: 'Mekkora a PAPR (arányként)?',
        hints: ['$\\mathrm{PAPR}=\\dfrac{P_\\text{csúcs}}{P_\\text{átl}}=\\dfrac{50}{23{,}33}$'],
        expected: { kind: 'number', value: 2.143, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.4667, unit: '' }, msg: 'Fordítva osztottál: a PAPR csúcs per átlag, ezért mindig $\\ge1$.' }],
        explain: `**Képlet:** $\\mathrm{PAPR}=\\dfrac{P_\\text{csúcs}}{P_\\text{átl}}$

**Behelyettesítés:** $P_\\text{csúcs}\\mapsto50$, $P_\\text{átl}\\mapsto70/3$

**Számolva:** $\\mathrm{PAPR}=\\dfrac{150}{70}\\approx2{,}14$`,
      },
      {
        id: 'papr_db',
        prompt: 'Mennyi a PAPR dB-ben?',
        hints: ['Teljesítményarány: $10\\lg\\mathrm{PAPR}$.', '$10\\lg2{,}14$'],
        expected: { kind: 'number', value: 3.31, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 6.62, unit: 'dB' }, msg: 'Teljesítményarányt $10\\lg$-mal kell dB-be váltani, nem $20\\lg$-mal.' }],
        explain: `**Képlet:** $\\mathrm{PAPR_{dB}}=10\\lg\\mathrm{PAPR}$

**Behelyettesítés:** $\\mathrm{PAPR}\\mapsto2{,}14$

**Számolva:** $10\\lg2{,}14\\approx3{,}3\\ \\mathrm{dB}$`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $P_\\text{átl}$ | $70/3\\approx23{,}33$ |
| $P_\\text{csúcs}$ | 50 |
| PAPR | 2,14 ≈ **3,3 dB** |

**Csapda:** a teljesítmény $I^2+Q^2$ (két tengely), és teljesítményarányt $10\\lg$-mal váltunk dB-be.`,
  },
  // ------------------------------------------------------------------ K065
  {
    id: 'ka_065',
    exam: 'K 065',
    topic: 'ka09',
    title: 'Többszörös hozzáférés: FDMA, TDMA, CDMA, OFDMA',
    statement: `Egy rádiós rendszerben sok felhasználó osztozik ugyanazon a frekvenciasávon.

**Kérdés:** Hogyan választja szét a felhasználókat az FDMA, a TDMA, a CDMA és az OFDMA?`,
    source: 'Koma ea05 (többszörös hozzáférés)',
    start: `Gondold végig, milyen „erőforrást” lehet felosztani a felhasználók között: frekvenciát, időt, kódot, vagy ortogonális alvivőket.

- Az **F**, **T**, **C** betű a névben pontosan megmondja, mi szerint osztunk.
- Az OFDMA a frekvenciaosztás okos változata: az alvivők sűrűn, védősáv nélkül követik egymást.`,
    steps: [
      {
        id: 'tdma',
        prompt: 'Melyik eljárásnál adnak a felhasználók ugyanazon a vivőn felváltva, mindenki a saját időrésében? (rövidítés)',
        hints: ['Time Division Multiple Access. A GSM így osztja a vivőt 8 időrésre.'],
        expected: { kind: 'term', accept: ['TDMA', 'időosztás', 'időosztásos többszörös hozzáférés'] },
        mistakes: [{ when: { kind: 'term', accept: ['FDMA'] }, msg: 'Az FDMA frekvenciában oszt: mindenki saját sávot kap, és folyamatosan ad. Az időrésekre osztás a TDMA.' }],
        explain: 'TDMA: ugyanazon a vivőn felváltva adnak, mindenki a saját időrésében. Pontos időzítés kell (GSM: 8 időrés).',
      },
      {
        id: 'cdma',
        prompt: 'Hogyan választja ki a CDMA-vevő a saját jelét?',
        hints: ['A CDMA-nál mindenki egyszerre és ugyanabban a sávban ad.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A saját szórókódjával szorozza, majd szűri', correct: true },
            { text: 'A saját időrésében mintavételez', why: 'Ez a TDMA. A CDMA-nál mindenki egyszerre ad, az idő nem választja szét őket.' },
            { text: 'Sáváteresztő szűrővel kivágja a sávját', why: 'Ez az FDMA. A CDMA-nál mindenki ugyanabban a sávban ad.' },
            { text: 'FFT-vel szétválasztja az alvivőket', why: 'Ez az OFDMA. A CDMA a felhasználókat kóddal különbözteti meg.' },
          ],
        },
        explain: 'CDMA: mindenki egyszerre és ugyanabban a sávban ad, de más szórókóddal. A vevő a saját kódjával szorozva és szűrve választja ki a jelét, a többiek jele zajszerű marad.',
      },
      {
        id: 'ofdma',
        prompt: 'Miért nem kell védősáv az OFDMA alvivői között?',
        hints: ['Az alvivők egymástól $1/T_0$ távolságra vannak ($T_0$ a hasznos szimbólumidő).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert az alvivők egymásra ortogonálisak', correct: true },
            { text: 'Mert az alvivők spektruma nem fed át', why: 'Az OFDM-alvivők spektruma igenis átfed (sinc alakú). Azért választhatók szét, mert $1/T_0$ távolságnál egy szimbólumidő alatt ortogonálisak.' },
            { text: 'Mert mindenki más időrésben ad', why: 'Az időrésekre osztás a TDMA. Az OFDMA-ban az alvivőket osztják ki a felhasználók között.' },
            { text: 'Mert minden alvivő más szórókódot kap', why: 'A szórókód a CDMA eszköze. Az OFDMA alvivőit az ortogonalitás és az FFT választja szét.' },
          ],
        },
        explain: 'OFDMA: sok, egymásra ortogonális alvivő, ezeket osztják ki a felhasználók között. Az alvivők egymástól $1/T_0$ távolságra vannak, FFT-vel szétválaszthatók, ezért nem kell köztük védősáv (az FDMA sávjai között kell).',
      },
      {
        id: 'frekvencia',
        prompt: 'Melyik kettő osztja a felhasználókat frekvenciában (sávra vagy alvivőre)? (vesszővel)',
        hints: ['Az egyik saját sávot ad mindenkinek, a másik alvivőket oszt ki.'],
        expected: { kind: 'set', items: [['FDMA'], ['OFDMA']] },
        explain: 'Az **FDMA** saját frekvenciasávot ad (védősávval), az **OFDMA** ortogonális alvivőket oszt ki (védősáv nélkül). Ökölszabály: FDMA frekvenciában, TDMA időben, CDMA kóddal, OFDMA alvivőkkel oszt.',
      },
    ],
    summary: `| eljárás | mi szerint oszt | megjegyzés |
|---|---|---|
| FDMA | frekvenciasáv | védősáv kell |
| TDMA | időrés | pontos időzítés (GSM: 8 időrés) |
| CDMA | szórókód | egyszerre, egy sávban |
| OFDMA | ortogonális alvivők | $1/T_0$ távolság, FFT, nincs védősáv |

**Csapda:** az OFDM-alvivők spektruma átfed; az ortogonalitás miatt mégis szétválaszthatók.`,
  },
]
