import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 7. téma (Analóg moduláció (AM, FM) számolás), K039–K047

export const tasks: Task[] = [
  {
    id: 'ka_039',
    exam: 'K 039',
    topic: 'ka07',
    title: 'AM-DSB: vivőamplitúdó a csúcsértékből',
    statement: `Egy AM-DSB adó vivőfrekvenciája $f_v=100\\,\\mathrm{kHz}$, a moduláló jel $f_m=20\\,\\mathrm{kHz}$-es szinusz, a modulációs mélység $m=50\\,\\%$. A modulált jel csúcsértéke $\\hat x=3\\,\\mathrm V$.

Kérdés: Mekkora az $U_v$ vivőamplitúdó?`,
    source: 'elővizsga 2014.12.15., 2.',
    start: `Írd fel a jelet: $s(t)=(U_v+A\\cos2\\pi f_mt)\\cos2\\pi f_vt$, ahol $A=m\\,U_v$ a moduláló amplitúdó. A kulcs: a megadott 3 V a **modulált jel** csúcsértéke, nem a vivőé. Döntsd el, hol van ez a csúcs a burkolón, írd fel $U_v$-vel és $m$-mel, aztán rendezd $U_v$-re. A végén a moduláló amplitúdót is számold ki.`,
    steps: [
      {
        id: 'csucs',
        prompt: 'Mit jelent a megadott $\\hat x=3\\ \\mathrm V$?',
        hints: ['A burkoló $U_v+A\\cos2\\pi f_mt$. Hol a legnagyobb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A burkoló maximumát: $\\hat x=U_v+A=U_v(1+m)$', correct: true },
            { text: 'A vivő amplitúdóját: $U_v=\\hat x$', why: 'A vivő amplitúdója a burkoló **középértéke**. A modulált jel ennél $A=mU_v$-vel nagyobbra is kileng.' },
            { text: 'A moduláló jel amplitúdóját: $A=\\hat x$', why: 'A moduláló jel csak a burkoló ingadozását adja ($A=mU_v$), a csúcsban a vivőamplitúdó is benne van.' },
            { text: 'A burkoló minimumát: $\\hat x=U_v(1-m)$', why: 'A csúcsérték a legnagyobb kitérés, az a burkoló **maximuma**: $U_v(1+m)$.' },
          ],
        },
        explain: 'A burkoló maximuma $U_v+A$, és $A=mU_v$, ezért $\\hat x=U_v(1+m)$.',
      },
      {
        id: 'kepl',
        prompt: 'Rendezd $\\hat x=U_v(1+m)$-et $U_v$-re! (a csúcsértéket írd x-ként)',
        hints: ['Oszd el mindkét oldalt $(1+m)$-mel.'],
        expected: { kind: 'formula', expr: 'x/(1+m)', vars: { x: [0.5, 10], m: [0.1, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'x*(1+m)', vars: { x: [0.5, 10], m: [0.1, 1] } }, msg: 'Szoroztál osztás helyett. A vivő kisebb, mint a csúcs: $U_v=\\hat x/(1+m)$.' },
          { when: { kind: 'formula', expr: 'x/m', vars: { x: [0.5, 10], m: [0.1, 1] } }, msg: 'A csúcsérték $U_v+mU_v$, nem $mU_v$ (az csak a moduláló amplitúdó).' },
        ],
        explain: '$U_v=\\dfrac{\\hat x}{1+m}$',
      },
      {
        id: 'uv',
        prompt: 'Mekkora $U_v$?',
        hints: ['$m=50\\,\\%=0{,}5$.', '$U_v=3/1{,}5$ V.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.005 },
        placeholder: 'V',
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'Ez a leggyakoribb hiba: a 3 V a **modulált jel** csúcsa, nem a vivő amplitúdója. $U_v=\\hat x/(1+m)$.' },
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'A csúcsot $m$-mel osztottad. A csúcs $U_v(1+m)$, tehát $(1+m)$-mel kell osztani.' },
          { when: { kind: 'number', value: 4.5, unit: 'V' }, msg: 'Szoroztál $(1+m)$-mel. A vivő a csúcsnál kisebb: $3/1{,}5$.' },
        ],
        explain: `**Képlet:** $U_v=\\dfrac{\\hat x}{1+m}$

**Behelyettesítés:** $\\hat x\\mapsto3\\ \\mathrm V$, $m\\mapsto0{,}5$

**Számolva:** $U_v=\\dfrac{3}{1{,}5}=2\\ \\mathrm V$`,
      },
      {
        id: 'a',
        prompt: 'Mekkora a moduláló amplitúdó, $A$?',
        hints: ['$A=m\\,U_v$.'],
        expected: { kind: 'number', value: 1, unit: 'V', tol: 0.005 },
        placeholder: 'V',
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'A csúcsértéket szoroztad $m$-mel. $A=m\\,U_v$, a **vivő**amplitúdóval.' },
        ],
        explain: `**Képlet:** $A=m\\,U_v$

**Behelyettesítés:** $0{,}5\\cdot2\\ \\mathrm V$

**Számolva:** $A=1\\ \\mathrm V$

Így $s(t)=(2+\\cos2\\pi\\cdot20t)\\cos2\\pi\\cdot100t$ [V, $t$ ms-ban]; ellenőrzés: csúcs $2+1=3\\ \\mathrm V$ ✓.`,
      },
    ],
    summary: `- $U_v=\\hat x/(1+m)=3/1{,}5=$ **2 V**, $A=mU_v=$ **1 V**
- $s(t)=(2+\\cos2\\pi\\cdot20t)\\cos2\\pi\\cdot100t$ [V, $t$ ms-ban]

**Csapda:** a megadott csúcsérték nem a vivőamplitúdó.`,
  },
  {
    id: 'ka_040',
    exam: 'K 040',
    topic: 'ka07',
    title: 'AM-DSB spektruma',
    statement: `Egy AM-DSB jel vivőfrekvenciája $f_v=100\\,\\mathrm{kHz}$, a moduláló jel $f_m=20\\,\\mathrm{kHz}$-es szinusz, a modulációs mélység $m=0{,}5$.
Előző részből: a vivőamplitúdó $U_v=2\\,\\mathrm V$, a moduláló amplitúdó $A=1\\,\\mathrm V$.

Kérdés: Milyen frekvenciájú összetevők vannak a jel spektrumában, és mekkora az amplitúdójuk?`,
    source: 'elővizsga 2014.12.15., 2. b)',
    start: `Bontsd fel a szorzatot: $(U_v+A\\cos\\omega_mt)\\cos\\omega_vt$. Az első tag maga a vivő, a második tag egy $\\cos\\cdot\\cos$ szorzat, amely két, fele akkora amplitúdójú tagra bomlik a különbségi és az összegfrekvencián. Előbb a frekvenciákat írd fel, aztán az amplitúdókat.`,
    steps: [
      {
        id: 'frekv',
        prompt: 'Sorold fel a spektrumvonalak frekvenciáit kHz-ben (vesszővel elválasztva)!',
        hints: ['Vivő és két oldalsáv: $f_v$, $f_v-f_m$, $f_v+f_m$.', '$100$, $100-20$, $100+20$.'],
        expected: { kind: 'set', items: [['80'], ['100'], ['120']] },
        mistakes: [
          { when: { kind: 'set', items: [['20'], ['100']] }, msg: 'A 20 kHz a moduláló jel frekvenciája, ilyen vonal nincs a modulált jelben. Az oldalsávok a vivő két oldalán vannak: $f_v\\mp f_m$.' },
          { when: { kind: 'set', items: [['80'], ['120']] }, msg: 'Hiányzik a vivő. AM-DSB-ben (vivővel) a $100\\ \\mathrm{kHz}$-es vonal is megvan; vivő nélkül az AM-DSB-SC lenne.' },
        ],
        explain: '**Képlet:** $f_v$ és $f_v\\mp f_m$. **Behelyettesítés:** $100\\mp20$. **Számolva:** $80$, $100$, $120\\ \\mathrm{kHz}$.',
      },
      {
        id: 'vivo',
        prompt: 'Mekkora a 100 kHz-es (vivő-) vonal amplitúdója?',
        hints: ['A felbontás első tagja: $U_v\\cos\\omega_vt$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '2 V ($U_v$)', correct: true },
            { text: '3 V (a csúcsérték)', why: 'A 3 V a modulált jel csúcsa ($U_v+A$). A vivővonal amplitúdója $U_v=2\\ \\mathrm V$.' },
            { text: '1 V ($A$)', why: '$A$ a moduláló amplitúdó; ez az oldalsávokban jelenik meg (megfelezve), nem a vivőben.' },
            { text: '1 V ($U_v/2$)', why: 'A felezés az oldalsávokra vonatkozik (a $\\cos\\cdot\\cos$ szorzatból). A vivőtag felezés nélkül marad.' },
          ],
        },
        explain: 'A felbontás első tagja $U_v\\cos\\omega_vt$, tehát a vivővonal amplitúdója $U_v=2\\ \\mathrm V$.',
      },
      {
        id: 'oldal',
        prompt: 'Mekkora egy oldalsáv-vonal (80 vagy 120 kHz) amplitúdója?',
        hints: ['$\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$.', '$A/2=1/2$ V.'],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.005 },
        placeholder: 'V',
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'V' }, msg: 'A $\\cos\\cdot\\cos$ szorzat két, **fele** akkora tagra bomlik: oldalsávonként $A/2$.' },
          { when: { kind: 'number', value: 0.25, unit: 'V' }, msg: 'Kétszer szoroztál $m$-mel. Egy oldalsáv $mU_v/2=A/2$, és $A=1\\ \\mathrm V$ már tartalmazza $m$-et.' },
        ],
        explain: `**Képlet:** $\\dfrac A2=\\dfrac{mU_v}{2}$

**Behelyettesítés:** $\\dfrac{1\\ \\mathrm V}{2}=\\dfrac{0{,}5\\cdot2\\ \\mathrm V}{2}$

**Számolva:** $0{,}5\\ \\mathrm V$ mindkét oldalsávban.`,
      },
    ],
    summary: `| frekvencia | amplitúdó | |
|---|---|---|
| 80 kHz | 0,5 V | alsó oldalsáv |
| 100 kHz | 2 V | vivő |
| 120 kHz | 0,5 V | felső oldalsáv |

**Csapda:** az oldalsáv amplitúdója $A/2$, nem $A$; a moduláló 20 kHz nem vonal a spektrumban.`,
  },
  {
    id: 'ka_041',
    exam: 'K 041',
    topic: 'ka07',
    title: 'AM-DSB jel átlagteljesítménye',
    statement: `Egy AM-DSB jel spektruma három szinuszos összetevőből áll: $100\\,\\mathrm{kHz}$-en $2\\,\\mathrm V$, $80\\,\\mathrm{kHz}$-en és $120\\,\\mathrm{kHz}$-en egyaránt $0{,}5\\,\\mathrm V$ amplitúdóval.

Kérdés: Mekkora a jel $P$ átlagteljesítménye $1\\,\\Omega$-on?`,
    source: 'elővizsga 2014.12.15., 2. c)',
    start: `Különböző frekvenciájú szinuszok teljesítménye összeadódik (keresztszorzatuk átlaga nulla). Egy $A$ amplitúdójú szinusz teljesítménye $1\\ \\Omega$-on $A^2/2$. Számold ki külön a vivő és az oldalsávok teljesítményét, és add össze **mindet**.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik képlettel számolsz?',
        hints: ['Egy szinusz effektív értéke $A/\\sqrt2$, teljesítménye $1\\ \\Omega$-on ennek négyzete.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P=\\sum_i A_i^2/2$', correct: true },
            { text: '$P=\\big(\\sum_i A_i\\big)^2/2$', why: 'Különböző frekvenciájú összetevőknél a **teljesítmények** adódnak össze, nem az amplitúdók.' },
            { text: '$P=U_v^2/2$', why: 'Ez csak a vivő teljesítménye. Javítói tanulság: „minden komponensé számít”, aki csak a vivőt számolta, nem kapott pontot.' },
            { text: '$P=\\sum_i A_i^2$', why: 'Az amplitúdó csúcsérték; a teljesítményhez az effektív érték négyzete kell: $A^2/2$.' },
          ],
        },
        explain: 'Különböző frekvenciájú összetevőknél $P=\\sum_i A_i^2/2$ ($1\\ \\Omega$-on).',
      },
      {
        id: 'pv',
        prompt: 'Mekkora a vivő teljesítménye?',
        hints: ['$2^2/2$ W.'],
        expected: { kind: 'number', value: 2, unit: 'W', tol: 0.005 },
        placeholder: 'W',
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'W' }, msg: 'Kimaradt a 2-vel osztás: szinusznál $P=A^2/2$.' },
        ],
        explain: '**Képlet:** $P_v=U_v^2/2$. **Behelyettesítés:** $2^2/2$. **Számolva:** $2\\ \\mathrm W$.',
      },
      {
        id: 'p',
        prompt: 'Mekkora a jel teljes átlagteljesítménye?',
        hints: ['Egy oldalsáv: $0{,}5^2/2=0{,}125\\ \\mathrm W$, és kettő van.'],
        expected: { kind: 'number', value: 2.25, unit: 'W', tol: 0.005 },
        placeholder: 'W',
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'W' }, msg: 'Ez csak a vivő. Javítói tanulság: „minden komponensé számít”, a két oldalsáv teljesítményét is hozzá kell adni.' },
          { when: { kind: 'number', value: 2.125, unit: 'W' }, msg: 'Csak egy oldalsávot vettél. Két oldalsáv van (80 és 120 kHz).' },
          { when: { kind: 'number', value: 4.5, unit: 'W' }, msg: 'Vagy a 2-vel osztás maradt ki, vagy az amplitúdókat adtad össze ($3^2/2$). Helyesen: $\\sum A_i^2/2$.' },
        ],
        explain: `**Képlet:** $P=\\sum_i\\dfrac{A_i^2}{2}$

**Behelyettesítés:** $\\dfrac{2^2}2+\\dfrac{0{,}5^2}2+\\dfrac{0{,}5^2}2=2+0{,}125+0{,}125$

**Számolva:** $P=2{,}25\\ \\mathrm W$`,
      },
    ],
    summary: `- vivő: 2 W, oldalsávok: 2 × 0,125 W
- $P=$ **2,25 W**

**Csapda:** (2020.05.26., Q4 javítói tanulság) minden komponens teljesítménye számít, nem csak a vivőé.`,
  },
  {
    id: 'ka_042',
    exam: 'K 042',
    topic: 'ka07',
    title: 'AM-DSB: oldalsávok teljesítményhányada',
    statement: `Egy AM-DSB jelet szinuszos moduláló jel modulál, a modulációs mélység $m=0{,}5$.

Kérdés: A teljes teljesítmény hányad része jut a két oldalsávra ($P_\\text{oldalsáv}/P_\\text{össz}$)?`,
    source: 'vizsga 2016.06.07., 1.',
    start: `Írd fel külön a vivő és a két oldalsáv teljesítményét $U_v$-vel és $m$-mel (oldalsávonként az amplitúdó $mU_v/2$). A teljes teljesítmény a kettő összege. A hányadosban $U_v$ kiesik, így csak $m$ marad. Végül gondold meg, mit jelent az eredmény a hatásfokra.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel $P_\\text{oldalsáv}/P_\\text{össz}$ képletét $m$-mel!',
        hints: [
          '$P_v=U_v^2/2$, a két oldalsáv együtt $2\\cdot\\dfrac{(mU_v/2)^2}{2}=\\dfrac{m^2U_v^2}{4}$.',
          'Oszd el az oldalsávokét a kettő összegével; $U_v^2$ kiesik.',
        ],
        expected: { kind: 'formula', expr: 'm^2/(2+m^2)', vars: { m: [0.1, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'm^2/2', vars: { m: [0.1, 1] } }, msg: 'Ez az oldalsávok és a **vivő** aránya. A kérdés a teljes teljesítményhez (vivő + oldalsávok) viszonyít.' },
          { when: { kind: 'formula', expr: 'm^2/(1+m^2)', vars: { m: [0.1, 1] } }, msg: 'Az oldalsávok amplitúdója $mU_v/2$, nem $mU_v$: a két oldalsáv együtt $m^2U_v^2/4$, a vivő $U_v^2/2$.' },
        ],
        explain: `$\\dfrac{P_\\text{oldalsáv}}{P_\\text{össz}}=\\dfrac{m^2U_v^2/4}{U_v^2/2+m^2U_v^2/4}=\\dfrac{m^2}{2+m^2}$`,
      },
      {
        id: 'ertek',
        prompt: 'Mekkora ez a hányad $m=0{,}5$ esetén?',
        hints: ['$\\dfrac{0{,}25}{2{,}25}$'],
        expected: { kind: 'number', value: 0.1111, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.125, unit: '' }, msg: 'Ez a vivőhöz viszonyított arány ($m^2/2$). A teljes teljesítményhez kell viszonyítani: $m^2/(2+m^2)$.' },
          { when: { kind: 'number', value: 0.2, unit: '' }, msg: 'Az oldalsáv amplitúdóját $mU_v$-nek vetted. Helyesen $mU_v/2$, így a képlet $m^2/(2+m^2)$.' },
          { when: { kind: 'number', value: 0.8889, unit: '' }, msg: 'Ez a **vivő** részesedése ($8/9$). A kérdés az oldalsávoké.' },
        ],
        explain: `**Képlet:** $\\dfrac{m^2}{2+m^2}$

**Behelyettesítés:** $m\\mapsto0{,}5$ ↦ $\\dfrac{0{,}25}{2{,}25}$

**Számolva:** $\\dfrac19\\approx0{,}111$ (11,1 %)`,
      },
      {
        id: 'jelentes',
        prompt: 'Mit mutat ez az eredmény?',
        hints: ['Melyik összetevő viszi az információt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A teljesítmény 8/9 része a vivőben van, ami nem visz információt: pazarló.', correct: true },
            { text: 'Az oldalsávok kapják a teljesítmény nagyobb részét, ezért hatékony.', why: 'Fordítva: az oldalsávokra csak 1/9 jut, a többi a vivőé.' },
            { text: 'A vivő viszi az információt, ezért jó, hogy ott van a teljesítmény.', why: 'A vivő amplitúdója és frekvenciája állandó, információt nem hordoz; az információ az oldalsávokban van.' },
            { text: 'A $m=1$ esetén már minden teljesítmény az oldalsávokba kerül.', why: '$m=1$-nél is csak $1/(2+1)=1/3$ jut az oldalsávokra.' },
          ],
        },
        explain: 'Az információ az oldalsávokban van, a vivő csak a teljesítmény $1-\\tfrac19=\\tfrac89$ részét viszi el haszon nélkül. Ezért pazarló az AM-DSB (még $m=1$-nél is csak 1/3 jut az oldalsávokra).',
      },
    ],
    summary: `- $P_\\text{oldalsáv}/P_\\text{össz}=m^2/(2+m^2)=0{,}25/2{,}25=$ **1/9 ≈ 0,111**
- a teljesítmény 8/9 része a vivőben van → az AM-DSB pazarló

**Csapda:** az oldalsáv amplitúdója $mU_v/2$; a teljes teljesítményhez viszonyíts.`,
  },
  {
    id: 'ka_043',
    exam: 'K 043',
    topic: 'ka07',
    title: 'FM: fázislöket a frekvencialöketből',
    statement: `Egy FM-adó vivőfrekvenciája $f_v=100\\,\\mathrm{kHz}$, a moduláló jel $f_m=1\\,\\mathrm{kHz}$-es szinusz. A modulált jel teljesítménye $P=2\\,\\mathrm W$ ($50\\,\\Omega$-on), a frekvencialöket $f_D=5\\,\\mathrm{kHz}$.

Kérdés: Mekkora a $\\Phi_D$ fázislöket?`,
    source: 'elővizsga 2009.12.15., 2. a)',
    start: `A fázis a pillanatnyi frekvencia integrálja. Szinuszos moduláló jelnél ez egy egyszerű hányadost ad a frekvencialöket és a moduláló frekvencia között. A feladat több adatot is megad (vivőfrekvencia, teljesítmény), ezekre itt nincs szükség.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a fázislöket képletét! (jelek: f_D, f_m)',
        hints: ['A $\\sin\\omega_mt$ integrálásakor $\\omega_m$-mel osztunk.'],
        expected: { kind: 'formula', expr: 'f_D/f_m', vars: { f_D: [1, 100], f_m: [0.5, 20] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'f_m/f_D', vars: { f_D: [1, 100], f_m: [0.5, 20] } }, msg: 'Fordítva: a löket van a számlálóban. Nagyobb frekvencialöket nagyobb fázislöketet ad.' },
          { when: { kind: 'formula', expr: 'f_D*f_m', vars: { f_D: [1, 100], f_m: [0.5, 20] } }, msg: 'Az integrálás oszt $\\omega_m$-mel, nem szoroz. A $\\Phi_D=f_D\\cdot f_m$ dimenziója sem stimmel.' },
        ],
        explain: '$\\Phi_D=\\dfrac{f_D}{f_m}$ (radiánban, szinuszos moduláló jelnél).',
      },
      {
        id: 'phi',
        prompt: 'Mekkora $\\Phi_D$?',
        hints: ['$\\Phi_D=5\\ \\mathrm{kHz}/1\\ \\mathrm{kHz}$.'],
        expected: { kind: 'number', value: 5, unit: 'rad', tol: 0.005 },
        placeholder: 'rad',
        mistakes: [
          { when: { kind: 'number', value: 0.2, unit: 'rad' }, msg: 'Fordítva osztottál: $\\Phi_D=f_D/f_m$.' },
          { when: { kind: 'number', value: 0.05, unit: 'rad' }, msg: 'A vivőfrekvenciával osztottál. A képletben a **moduláló** frekvencia van: $f_D/f_m$.' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{f_D}{f_m}$

**Behelyettesítés:** $f_D\\mapsto5\\ \\mathrm{kHz}$, $f_m\\mapsto1\\ \\mathrm{kHz}$

**Számolva:** $\\Phi_D=5\\ \\mathrm{rad}$`,
      },
      {
        id: 'miert',
        prompt: 'Miért $f_m$-mel kell osztani?',
        hints: ['Hogyan kapjuk a fázist a pillanatnyi frekvenciából?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A fázis a frekvencia integrálja, és $\\int\\cos\\omega_mt\\,dt$ $\\omega_m$-mel oszt.', correct: true },
            { text: 'A fázis a frekvencia deriváltja, és a deriválás $\\omega_m$-mel oszt.', why: 'Fordítva: a frekvencia a fázis deriváltja, a fázis a frekvencia integrálja. A deriválás szorozna $\\omega_m$-mel.' },
            { text: 'Ez definíció, a fázislöketnek nincs köze a frekvencialökethez.', why: 'Van: FM-nél a fázislöket a frekvencialöketből integrálással adódik, ebből jön az $f_D/f_m$.' },
          ],
        },
        explain: 'A pillanatnyi fázis a pillanatnyi (kör)frekvencia integrálja. A $2\\pi f_D\\cos\\omega_mt$ integrálja $\\dfrac{2\\pi f_D}{\\omega_m}\\sin\\omega_mt=\\dfrac{f_D}{f_m}\\sin\\omega_mt$.',
      },
    ],
    summary: `- $\\Phi_D=f_D/f_m=5/1=$ **5 rad**
- A vivőfrekvencia és a teljesítmény ehhez nem kell.

**Csapda:** $f_m$-mel osztunk, nem $f_v$-vel.`,
  },
  {
    id: 'ka_044',
    exam: 'K 044',
    topic: 'ka07',
    title: 'FM: a moduláló jel felére csökken',
    statement: `Egy FM-jelet $f_m=1\\,\\mathrm{kHz}$-es szinusz modulál. A frekvencialöket $f_D=5\\,\\mathrm{kHz}$, a fázislöket $\\Phi_D=5\\,\\mathrm{rad}$, a jel teljesítménye $P=2\\,\\mathrm W$. A moduláló jel effektív értékét a felére csökkentjük, a frekvenciáját nem változtatjuk.

Kérdés: Hogyan változik a modulált jel amplitúdója és teljesítménye, valamint a $\\Phi_D$ fázislöket és az $f_D$ frekvencialöket?`,
    source: 'elővizsga 2009.12.15., 2. b)',
    start: `Két dolgot gondolj végig. (1) FM-ben a moduláló jel **amplitúdója** a frekvencialöketet szabja meg ($f_D\\sim U_m$), és $\\Phi_D=f_D/f_m$. (2) Az FM-jel burkolója állandó: a moduláló jel csak a frekvenciát (fázist) változtatja, az amplitúdót nem. Ebből minden mennyiség változása kijön.`,
    steps: [
      {
        id: 'melyik',
        prompt: 'Mely mennyiségek csökkennek a felére? (sorold fel vesszővel)',
        hints: ['FM-ben $f_D\\sim U_m$, és $\\Phi_D=f_D/f_m$, $f_m$ nem változik.'],
        expected: { kind: 'set', items: [['frekvencialoket'], ['fazisloket', 'Φ_D', 'PhiD', 'Phi_D']] },
        mistakes: [
          { when: { kind: 'set', items: [['frekvencialoket'], ['fazisloket', 'Φ_D', 'PhiD', 'Phi_D'], ['teljesítmény', 'P']] }, msg: 'A teljesítmény nem változik: az FM-jel burkolója állandó, a moduláló jel csak a frekvenciát változtatja.' },
          { when: { kind: 'set', items: [['frekvencialoket']] }, msg: 'A fázislöket is csökken: $\\Phi_D=f_D/f_m$, és $f_m$ nem változik.' },
        ],
        explain: 'Az $f_D$ frekvencialöket és a $\\Phi_D=f_D/f_m$ fázislöket felére csökken; az amplitúdó és a teljesítmény nem változik.',
      },
      {
        id: 'fd',
        prompt: 'Mekkora lesz az új frekvencialöket, $f_D\'$?',
        hints: ['$f_D\\sim U_m$, a moduláló amplitúdó a felére csökken.'],
        expected: { kind: 'number', value: 2.5, unit: 'kHz', tol: 0.005 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'FM-ben a frekvencialöket a moduláló jel amplitúdójával arányos, ezért az is felére csökken.' },
          { when: { kind: 'number', value: 1.25, unit: 'kHz' }, msg: 'Negyedeltél, mintha a löket a teljesítménnyel lenne arányos. $f_D$ a moduláló **amplitúdóval** (effektív értékkel) arányos.' },
        ],
        explain: '**Képlet:** $f_D\\sim U_m$, tehát $f_D\'=f_D/2$. **Behelyettesítés:** $5\\ \\mathrm{kHz}/2$. **Számolva:** $f_D\'=2{,}5\\ \\mathrm{kHz}$.',
      },
      {
        id: 'phi',
        prompt: 'Mekkora lesz az új fázislöket, $\\Phi_D\'$?',
        hints: ['$\\Phi_D\'=f_D\'/f_m$.'],
        expected: { kind: 'number', value: 2.5, unit: 'rad', tol: 0.005 },
        placeholder: 'rad',
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'Ez PM-nél maradna állandó, ha $f_m$ változna. Itt $f_D$ felére csökkent, $f_m$ maradt, tehát $\\Phi_D=f_D/f_m$ is felére csökken.' },
        ],
        explain: '**Képlet:** $\\Phi_D\'=\\dfrac{f_D\'}{f_m}$. **Behelyettesítés:** $\\dfrac{2{,}5\\ \\mathrm{kHz}}{1\\ \\mathrm{kHz}}$. **Számolva:** $2{,}5\\ \\mathrm{rad}$.',
      },
      {
        id: 'p',
        prompt: 'Mekkora lesz a modulált jel teljesítménye?',
        hints: ['Változik-e az FM-jel burkolója a modulációval?'],
        expected: { kind: 'number', value: 2, unit: 'W', tol: 0.005 },
        placeholder: 'W',
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'W' }, msg: 'AM-szerűen gondolkodtál. Az FM-jel amplitúdója állandó, ezért a teljesítménye sem függ a moduláló jeltől.' },
          { when: { kind: 'number', value: 1, unit: 'W' }, msg: 'Az FM-jel burkolója állandó: a moduláló jel csak a frekvenciát változtatja, a teljesítmény marad 2 W.' },
        ],
        explain: 'Az FM-jel burkolója állandó, ezért az amplitúdója és a teljesítménye változatlan: $P=2\\ \\mathrm W$.',
      },
    ],
    summary: `| mennyiség | új érték |
|---|---|
| $f_D$ | 2,5 kHz (felére) |
| $\\Phi_D$ | 2,5 rad (felére) |
| amplitúdó | változatlan |
| $P$ | 2 W (változatlan) |

**Csapda:** az FM-jel teljesítménye nem függ a moduláló jeltől.`,
  },
  {
    id: 'ka_045',
    exam: 'K 045',
    topic: 'ka07',
    title: 'FM: másfélszeres moduláló frekvencia',
    statement: `Egy FM-jelet $f_m=1\\,\\mathrm{kHz}$-es szinusz modulál, a frekvencialöket $f_D=5\\,\\mathrm{kHz}$, a fázislöket $\\Phi_D=5\\,\\mathrm{rad}$. A moduláló jel frekvenciáját másfélszeresére növeljük, az amplitúdóját nem változtatjuk.

Kérdés: Mekkora lesz a $\\Phi_D$ fázislöket?`,
    source: 'elővizsga 2009.12.15., 2. c)',
    start: `Először döntsd el, mi történik a frekvencialökettel: FM-ben az csak a moduláló jel amplitúdójától függ. Utána a $\\Phi_D=f_D/f_m$ képletbe az új moduláló frekvenciát írd. Végül érdemes összevetni a PM-mel, ahol épp fordítva van.`,
    steps: [
      {
        id: 'fd',
        prompt: 'Mi történik az $f_D$ frekvencialökettel?',
        hints: ['FM-ben $f_D$ mitől függ?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Marad 5 kHz, mert csak a moduláló amplitúdótól függ.', correct: true },
            { text: '7,5 kHz lesz, mert arányos a moduláló frekvenciával.', why: 'Ez PM-nél lenne így ($f_D=\\Phi_Df_m$). FM-ben $f_D$ csak a moduláló **amplitúdótól** függ, az pedig nem változott.' },
            { text: '3,33 kHz lesz, mert fordítva arányos $f_m$-mel.', why: 'Nem $f_D$, hanem $\\Phi_D$ fordítottan arányos $f_m$-mel. $f_D$ FM-ben csak az amplitúdótól függ.' },
          ],
        },
        explain: 'FM-ben $f_D\\sim U_m$; az amplitúdó változatlan, ezért $f_D=5\\ \\mathrm{kHz}$ marad. Az új moduláló frekvencia $f_m\'=1{,}5\\cdot1=1{,}5\\ \\mathrm{kHz}$.',
      },
      {
        id: 'phi',
        prompt: 'Mekkora lesz az új fázislöket, $\\Phi_D\'$?',
        hints: ['$\\Phi_D\'=f_D/f_m\'$', '$5\\ \\mathrm{kHz}/1{,}5\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 3.333, unit: 'rad', tol: 0.01 },
        placeholder: 'rad',
        mistakes: [
          { when: { kind: 'number', value: 7.5, unit: 'rad' }, msg: 'Szoroztál 1,5-del. $\\Phi_D=f_D/f_m$, a nagyobb $f_m$ a nevezőben van, tehát $\\Phi_D$ csökken.' },
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'PM-nél maradna állandó a fázislöket. FM-ben $f_D$ állandó, és $\\Phi_D=f_D/f_m$ csökken.' },
        ],
        explain: `**Képlet:** $\\Phi_D\'=\\dfrac{f_D}{f_m\'}$

**Behelyettesítés:** $f_D\\mapsto5\\ \\mathrm{kHz}$, $f_m\'\\mapsto1{,}5\\ \\mathrm{kHz}$

**Számolva:** $\\Phi_D\'=3{,}33\\ \\mathrm{rad}$, vagyis $\\dfrac{\\Phi_D\'}{\\Phi_D}=\\dfrac23$-ára csökken.`,
      },
      {
        id: 'pm',
        prompt: 'Hogyan lenne ugyanez fázismodulációnál (PM)?',
        hints: ['PM-ben a moduláló amplitúdó mit szab meg közvetlenül?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\Phi_D$ maradna 5 rad, és $f_D=\\Phi_Df_m$ nőne 7,5 kHz-re.', correct: true },
            { text: '$\\Phi_D$ itt is 3,33 rad lenne, $f_D$ maradna 5 kHz.', why: 'Ez az FM-es viselkedés. PM-ben a moduláló amplitúdó a **fázislöketet** szabja meg, az marad állandó.' },
            { text: '$\\Phi_D$ és $f_D$ is változatlan maradna.', why: 'A kettő össze van kötve: $f_D=\\Phi_Df_m$. Ha $f_m$ változik, legalább az egyiknek változnia kell.' },
          ],
        },
        explain: 'PM-ben $\\Phi_D\\sim U_m$, tehát $\\Phi_D=5\\ \\mathrm{rad}$ marad, és $f_D=\\Phi_Df_m=5\\cdot1{,}5=7{,}5\\ \\mathrm{kHz}$ nő. FM-ben fordítva: $f_D$ állandó, $\\Phi_D$ csökken.',
      },
    ],
    summary: `- FM: $f_D=5\\ \\mathrm{kHz}$ marad, $\\Phi_D\'=5/1{,}5=$ **3,33 rad** (2/3-ára csökken)
- PM-nél fordítva: $\\Phi_D$ állandó, $f_D$ nő.

**Csapda:** FM-ben $f_D$, PM-ben $\\Phi_D$ függ csak a moduláló amplitúdótól.`,
  },
  {
    id: 'ka_046',
    exam: 'K 046',
    topic: 'ka07',
    title: 'FM-jel sávszélessége Carson-szabállyal',
    statement: `Egy FM-adó vivőfrekvenciája $f_v=100\\,\\mathrm{kHz}$, a moduláló jel $f_m=1\\,\\mathrm{kHz}$-es szinusz, a frekvencialöket $f_D=5\\,\\mathrm{kHz}$.

Kérdés: Mekkora a modulált jel $B$ sávszélessége a Carson-szabály szerint?`,
    source: 'elővizsga 2009.12.15., 2. (kiegészítés)',
    start: `A Carson-szabály a löketből és a moduláló frekvenciából becsüli a sávszélességet: a vivő körül mindkét irányban (löket + moduláló frekvencia) szélességű sáv kell. Figyeld meg, melyik megadott adat **nem** kell hozzá.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a Carson-szabályt! (jelek: f_D, f_m, f_v)',
        hints: ['A vivő két oldalán egyaránt $f_D+f_m$ szélesség.'],
        expected: { kind: 'formula', expr: '2*(f_D+f_m)', vars: { f_D: [1, 100], f_m: [0.5, 20], f_v: [50, 1000] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*(f_D+f_v)', vars: { f_D: [1, 100], f_m: [0.5, 20], f_v: [50, 1000] } }, msg: 'Gyakori hiba: a vivőfrekvenciát írtad $f_m$ helyére. A vivőfrekvencia nem kerül a képletbe.' },
          { when: { kind: 'formula', expr: '2*f_D', vars: { f_D: [1, 100], f_m: [0.5, 20], f_v: [50, 1000] } }, msg: 'Kimaradt a moduláló frekvencia: $B\\approx2(f_D+f_m)$.' },
          { when: { kind: 'formula', expr: 'f_D+f_m', vars: { f_D: [1, 100], f_m: [0.5, 20], f_v: [50, 1000] } }, msg: 'Ez csak az egyik oldal. A sáv a vivő mindkét oldalán kiterjed: $2(f_D+f_m)$.' },
        ],
        explain: '$B\\approx2\\,(f_D+f_m)$ (Carson-szabály).',
      },
      {
        id: 'b',
        prompt: 'Mekkora $B$?',
        hints: ['$2\\,(5+1)$ kHz.'],
        expected: { kind: 'number', value: 12, unit: 'kHz', tol: 0.005 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 210, unit: 'kHz' }, msg: 'A vivőfrekvenciát (100 kHz) írtad $f_m$ helyére. $f_v$ nem kerül a képletbe.' },
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Kimaradt a moduláló frekvencia: $2(f_D+f_m)$.' },
          { when: { kind: 'number', value: 6, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: a sáv a vivő mindkét oldalán kiterjed.' },
        ],
        explain: `**Képlet:** $B\\approx2\\,(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto5\\ \\mathrm{kHz}$, $f_m\\mapsto1\\ \\mathrm{kHz}$

**Számolva:** $B\\approx12\\ \\mathrm{kHz}$ (a 100 kHz-es vivő körül 94–106 kHz).`,
      },
    ],
    summary: `- $B\\approx2(f_D+f_m)=2(5+1)=$ **12 kHz**

**Csapda:** a vivőfrekvencia (100 kHz) nem kerül a képletbe; gyakori hiba $f_v$-t írni $f_m$ helyére.`,
  },
  {
    id: 'ka_047',
    exam: 'K 047',
    topic: 'ka07',
    title: 'FM sávszélesség: Carson és Bessel-becslés',
    statement: `Egy FM-jel fázislökete (modulációs indexe) $\\Phi_D=3{,}4\\,\\mathrm{rad}$, a moduláló jel $f_m=20\\,\\mathrm{kHz}$-es szinusz.

Kérdés: Mekkora a jel $B$ sávszélessége a Carson-szabály és a pontosabb (Bessel-függvényes) becslés szerint?`,
    source: 'Marosi 2016, mg6_6',
    start: `A Carson-szabályhoz frekvencialöket kell, de most a fázislöket adott: először számold vissza $f_D$-t ($\\Phi_D=f_D/f_m$). Utána két képlet: Carson $2(f_D+f_m)$, illetve a pontosabb $2f_m(1+\\Phi_D+\\sqrt{\\Phi_D})$. Hasonlítsd össze a kettőt.`,
    steps: [
      {
        id: 'fd',
        prompt: 'Mekkora a frekvencialöket, $f_D$?',
        hints: ['$\\Phi_D=f_D/f_m$, tehát $f_D=\\Phi_Df_m$.', '$3{,}4\\cdot20$ kHz.'],
        expected: { kind: 'number', value: 68, unit: 'kHz', tol: 0.005 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 5.882, unit: 'kHz' }, msg: 'Osztottál szorzás helyett. $\\Phi_D=f_D/f_m$-ből $f_D=\\Phi_D\\cdot f_m$.' },
        ],
        explain: '**Képlet:** $f_D=\\Phi_Df_m$. **Behelyettesítés:** $3{,}4\\cdot20\\ \\mathrm{kHz}$. **Számolva:** $f_D=68\\ \\mathrm{kHz}$.',
      },
      {
        id: 'carson',
        prompt: 'Mekkora $B$ a Carson-szabály szerint?',
        hints: ['$B\\approx2\\,(f_D+f_m)=2\\,(68+20)$ kHz.'],
        expected: { kind: 'number', value: 176, unit: 'kHz', tol: 0.005 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 88, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: a sáv a vivő mindkét oldalán kiterjed.' },
          { when: { kind: 'number', value: 46.8, unit: 'kHz' }, msg: 'A fázislöketet (3,4) írtad a frekvencialöket helyére. Előbb számold ki $f_D=\\Phi_Df_m=68\\ \\mathrm{kHz}$.' },
        ],
        explain: '**Képlet:** $B\\approx2\\,(f_D+f_m)$. **Behelyettesítés:** $2\\,(68+20)\\ \\mathrm{kHz}$. **Számolva:** $B\\approx176\\ \\mathrm{kHz}$.',
      },
      {
        id: 'bessel',
        prompt: 'Mekkora $B$ a pontosabb becsléssel, $B\\approx2f_m\\left(1+\\Phi_D+\\sqrt{\\Phi_D}\\right)$?',
        hints: ['$\\sqrt{3{,}4}\\approx1{,}84$.', '$40\\cdot(4{,}4+1{,}84)$ kHz.'],
        expected: { kind: 'number', value: 249.8, unit: 'kHz', tol: 0.01, alt: [250] },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 124.9, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: $2f_m=40\\ \\mathrm{kHz}$.' },
          { when: { kind: 'number', value: 176, unit: 'kHz' }, msg: 'Ez a Carson-becslés. A pontosabb képletben a $\\sqrt{\\Phi_D}$ tag is benne van.' },
        ],
        explain: `**Képlet:** $B\\approx2f_m\\left(1+\\Phi_D+\\sqrt{\\Phi_D}\\right)$

**Behelyettesítés:** $f_m\\mapsto20\\ \\mathrm{kHz}$, $\\Phi_D\\mapsto3{,}4$ ↦ $40\\cdot(4{,}4+1{,}84)$

**Számolva:** $B\\approx250\\ \\mathrm{kHz}$`,
      },
      {
        id: 'osszevetes',
        prompt: 'Mit mutat a két eredmény összevetése?',
        hints: ['Melyik nagyobb, és melyik a pontosabb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A Carson-szabály durvább, kisebb sávszélességet ad.', correct: true },
            { text: 'A Carson-szabály a pontosabb, a Bessel-becslés túlbecsül.', why: 'Fordítva: a Bessel-függvényes becslés a pontosabb, a Carson-szabály a durvább közelítés, és itt kisebbet ad.' },
            { text: 'A két becslés mindig ugyanazt adja.', why: '176 és 250 kHz: lényegesen eltérnek, a pontosabb becslés nagyobb.' },
            { text: 'Ez a jel keskenysávú FM, mert $\\Phi_D<10$.', why: 'Keskenysávú az FM, ha $\\Phi_D<0{,}1$; szélessávú, ha $\\Phi_D>10$. A 3,4 a kettő között van.' },
          ],
        },
        explain: 'Carson szerint 176 kHz, a pontosabb becsléssel kb. 250 kHz: a Carson-szabály durvább, kisebb értéket ad. Keskenysávú FM: $\\Phi_D<0{,}1$, szélessávú: $\\Phi_D>10$.',
      },
    ],
    summary: `| | képlet | $B$ |
|---|---|---|
| löket | $f_D=\\Phi_Df_m$ | 68 kHz |
| Carson | $2(f_D+f_m)$ | **176 kHz** |
| pontosabb | $2f_m(1+\\Phi_D+\\sqrt{\\Phi_D})$ | **≈ 250 kHz** |

**Csapda:** a Carson-képletbe frekvencialöket kell, nem fázislöket.`,
  },
]
