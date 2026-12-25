import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 1. téma (Jelek, csúcstényező), K001–K003

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K001
  {
    id: 'ka_001',
    exam: 'K 001',
    topic: 'ka01',
    title: 'Négyszög, szinusz, háromszög: effektív érték és csúcstényező',
    statement: `Egy négyszögjel, egy háromszögjel és egy szinuszjel csúcsértéke egyaránt $\\hat U$, egyenszintjük nulla.

**Kérdés:** Mekkora az egyes jelek $U_\\mathrm{eff}$ effektív értéke és $C$ csúcstényezője?`,
    source: 'összefoglaló 01 §3 és §7 (csúcstényezők; kg01, tg00)',
    start: `A csúcstényező definíciója $C=\\hat U/U_\\mathrm{eff}$, tehát mindhárom jelnél előbb az effektív értéket kell tudni. $1\\ \\Omega$-on az átlagteljesítmény $P=U_\\mathrm{eff}^2$, vagyis az effektív érték négyzete a jel négyzetének időátlaga.

- Négyszögnél a négyzet végig ugyanakkora, ezért az átlag is az.
- Szinusznál a $\\sin^2$ átlaga ismert.
- Háromszögnél a lineáris szakasz négyzetének átlaga kell.

Ezeket az eredményeket fejből kell tudni, mert a kvantálási képletben a $3/C^2$ tag ezekből jön.`,
    steps: [
      {
        id: 'szinusz_eff',
        prompt: 'Írd fel a szinuszjel effektív értékét a csúcsértékkel! (A $\\hat U$ helyett írj `U`-t.)',
        hints: [
          'A $\\sin^2$ időátlaga $1/2$, ezért $U_\\mathrm{eff}^2=\\hat U^2/2$.',
          'Vonj gyököt: $U_\\mathrm{eff}=\\sqrt{\\hat U^2/2}$.',
        ],
        expected: { kind: 'formula', expr: 'U/sqrt(2)', vars: { U: [0.5, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'U/sqrt(3)', vars: { U: [0.5, 10] } }, msg: 'Ez a háromszögjel effektív értéke. Szinusznál a $\\sin^2$ átlaga $1/2$, tehát $\\sqrt2$-vel kell osztani.' },
          { when: { kind: 'formula', expr: 'U/2', vars: { U: [0.5, 10] } }, msg: 'A teljesítmény feleződik ($P=\\hat U^2/2$), nem az effektív érték. Az effektív érték ennek a gyöke: $\\hat U/\\sqrt2$.' },
        ],
        explain: `**Képlet:** $U_\\mathrm{eff}^2=\\overline{x^2(t)}=\\hat U^2\\,\\overline{\\sin^2\\omega t}$

**Behelyettesítés:** $\\overline{\\sin^2\\omega t}\\mapsto\\tfrac12$

**Számolva:** $U_\\mathrm{eff}=\\hat U/\\sqrt2\\approx0{,}707\\,\\hat U$, és $1\\ \\Omega$-on $P=\\hat U^2/2$.`,
      },
      {
        id: 'szinusz_c',
        prompt: 'Mekkora a szinuszjel csúcstényezője, $C$? (szám)',
        hints: ['$C=\\hat U/U_\\mathrm{eff}$', '$C=\\hat U\\big/\\tfrac{\\hat U}{\\sqrt2}$, a $\\hat U$ kiesik.'],
        expected: { kind: 'number', value: 1.4142, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.7071, unit: '' }, msg: 'Fordítva osztottál: ez $U_\\mathrm{eff}/\\hat U$. A csúcstényező a csúcs és az effektív érték hányadosa, $C\\ge1$.' },
          { when: { kind: 'number', value: 1.7321, unit: '' }, msg: 'Ez $\\sqrt3$, a háromszögjelé. Szinusznál $U_\\mathrm{eff}=\\hat U/\\sqrt2$, tehát $C=\\sqrt2$.' },
        ],
        explain: `**Képlet:** $C=\\hat U/U_\\mathrm{eff}$

**Behelyettesítés:** $U_\\mathrm{eff}\\mapsto\\hat U/\\sqrt2$

**Számolva:** $C=\\sqrt2\\approx1{,}41$. A BPSK-jel csúcstényezője is ennyi, mert az is szinuszos vivő.`,
      },
      {
        id: 'harom_c',
        prompt: 'Mekkora a háromszögjel csúcstényezője? (A négyszögé $C=1$, mert $U_\\mathrm{eff}=\\hat U$.)',
        hints: ['A háromszögjel effektív értéke $\\hat U/\\sqrt3$.', '$C=\\hat U\\big/\\tfrac{\\hat U}{\\sqrt3}$'],
        expected: { kind: 'number', value: 1.7321, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.4142, unit: '' }, msg: 'Ez a szinuszé. A háromszögjel négyzetének átlaga $\\hat U^2/3$, tehát $C=\\sqrt3$.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez $C^2$. A csúcstényező ennek a gyöke: $\\sqrt3\\approx1{,}73$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a négyszögjelé. A háromszög többnyire a csúcsánál kisebb, ezért az effektív értéke kisebb, $C>1$.' },
        ],
        explain: `**Képlet:** $C=\\hat U/U_\\mathrm{eff}$

**Behelyettesítés:** $U_\\mathrm{eff}\\mapsto\\hat U/\\sqrt3$

**Számolva:** $C=\\sqrt3\\approx1{,}73$, $P=\\hat U^2/3$.

| jel | $U_\\mathrm{eff}$ | $C$ | $P$ ($1\\ \\Omega$) |
|---|---|---|---|
| négyszög | $\\hat U$ | 1 | $\\hat U^2$ |
| szinusz | $\\hat U/\\sqrt2$ | $\\sqrt2$ | $\\hat U^2/2$ |
| háromszög | $\\hat U/\\sqrt3$ | $\\sqrt3$ | $\\hat U^2/3$ |`,
      },
      {
        id: 'kvant_tag',
        prompt: 'A kvantálási jel-zaj képletben $10\\lg(3/C^2)$ szerepel. Mekkora ez a tag szinuszjelre?',
        hints: ['$C^2=(\\sqrt2)^2=2$', '$10\\lg(3/2)=10\\lg1{,}5$'],
        expected: { kind: 'number', value: 1.761, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: 'dB' }, msg: 'Ez a háromszögjelé ($3/C^2=3/3=1$, $10\\lg1=0$). Szinusznál $C^2=2$.' },
          { when: { kind: 'number', value: 3.522, unit: 'dB' }, msg: 'Teljesítményarányból $10\\lg$ kell, nem $20\\lg$: $10\\lg1{,}5\\approx1{,}76\\ \\mathrm{dB}$.' },
        ],
        explain: `**Képlet:** $10\\lg\\dfrac{3}{C^2}$

**Behelyettesítés:** $C\\mapsto\\sqrt2$

**Számolva:** $10\\lg1{,}5\\approx1{,}76\\ \\mathrm{dB}$. Ebből a jól ismert „$6{,}02n+1{,}76$” képlet szinuszra; háromszögnél ez a tag 0.`,
      },
    ],
    summary: `| jel | $U_\\mathrm{eff}$ | $C$ | $10\\lg(3/C^2)$ |
|---|---|---|---|
| négyszög | $\\hat U$ | 1 | 4,77 dB |
| szinusz | $\\hat U/\\sqrt2$ | $\\sqrt2\\approx1{,}41$ | 1,76 dB |
| háromszög | $\\hat U/\\sqrt3$ | $\\sqrt3\\approx1{,}73$ | 0 dB |

**Csapda:** a csúcstényező $\\hat U/U_\\mathrm{eff}$, nem fordítva (mindig $\\ge1$); a +1,76 dB csak szinuszra érvényes.`,
  },
  // ------------------------------------------------------------------ K002
  {
    id: 'ka_002',
    exam: 'K 002',
    topic: 'ka01',
    title: 'Fűrészjel effektív értéke és csúcstényezője',
    statement: `Egy periodikus fűrészjel minden $T$ hosszú periódusban $0$-ról lineárisan nő $\\hat U$-ra, majd hirtelen visszaesik $0$-ra: $x(t)=\\hat U\\,\\dfrac tT$, ha $0\\le t<T$.

**Kérdés:** Mekkora a jel $U_\\mathrm{eff}$ effektív értéke és $C$ csúcstényezője?`,
    source: 'saját gyakorló példa (összefoglaló 01 §3)',
    start: `Az effektív érték négyzete a jel négyzetének egy periódusra vett átlaga: $U_\\mathrm{eff}^2=\\frac1T\\int_0^T x^2(t)\\,\\mathrm dt$. Egy periódus elég, mert a jel periodikus.

- Helyettesítsd be a lineáris szakaszt, emeld négyzetre, és integráld $t^2$-et.
- Ebből gyökvonással jön $U_\\mathrm{eff}$, majd $C=\\hat U/U_\\mathrm{eff}$.
- A végén vesd össze a háromszögjellel: miért lehet ugyanannyi?`,
    steps: [
      {
        id: 'ueff2',
        prompt: 'Mennyi $U_\\mathrm{eff}^2$ a csúcsérték négyzetének hányadrésze? Add meg $U_\\mathrm{eff}^2/\\hat U^2$ értékét!',
        hints: [
          '$U_\\mathrm{eff}^2=\\frac1T\\int_0^T\\hat U^2\\frac{t^2}{T^2}\\,\\mathrm dt$',
          '$\\int_0^T t^2\\,\\mathrm dt=T^3/3$, így $U_\\mathrm{eff}^2=\\frac{\\hat U^2}{T^3}\\cdot\\frac{T^3}{3}$.',
        ],
        expected: { kind: 'number', value: 0.33333, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Az $1/2$ a $\\sin^2$ átlaga. A lineáris szakasz négyzetének átlaga $\\frac1T\\int_0^T (t/T)^2\\,\\mathrm dt=1/3$.' },
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Ez $(\\overline{x}/\\hat U)^2=(1/2)^2$: az átlag négyzete, nem a négyzet átlaga. Előbb emeld négyzetre, aztán átlagolj.' },
        ],
        explain: `**Képlet:** $U_\\mathrm{eff}^2=\\dfrac1T\\displaystyle\\int_0^T x^2(t)\\,\\mathrm dt$

**Behelyettesítés:** $x(t)\\mapsto\\hat U\\,t/T$: $\\ \\dfrac1T\\displaystyle\\int_0^T\\hat U^2\\frac{t^2}{T^2}\\,\\mathrm dt=\\frac{\\hat U^2}{T^3}\\cdot\\frac{T^3}{3}$

**Számolva:** $U_\\mathrm{eff}^2=\\hat U^2/3$, tehát $U_\\mathrm{eff}=\\hat U/\\sqrt3\\approx0{,}577\\,\\hat U$.`,
      },
      {
        id: 'ueff',
        prompt: 'Írd fel $U_\\mathrm{eff}$-et képlettel! (A $\\hat U$ helyett írj `U`-t.)',
        hints: ['Vonj gyököt az előző eredményből.'],
        expected: { kind: 'formula', expr: 'U/sqrt(3)', vars: { U: [0.5, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'U/3', vars: { U: [0.5, 10] } }, msg: 'Ez a négyzet aránya volt ($U_\\mathrm{eff}^2=\\hat U^2/3$). Az effektív érték ennek a gyöke.' },
          { when: { kind: 'formula', expr: 'U/sqrt(2)', vars: { U: [0.5, 10] } }, msg: 'Ez a szinuszé. A fűrészjel négyzetének átlaga $\\hat U^2/3$.' },
        ],
        explain: '$U_\\mathrm{eff}=\\sqrt{\\hat U^2/3}=\\hat U/\\sqrt3\\approx0{,}577\\,\\hat U$.',
      },
      {
        id: 'c',
        prompt: 'Mekkora a fűrészjel csúcstényezője, $C$?',
        hints: ['$C=\\hat U/U_\\mathrm{eff}$', '$C=\\hat U\\big/\\tfrac{\\hat U}{\\sqrt3}$'],
        expected: { kind: 'number', value: 1.7321, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.57735, unit: '' }, msg: 'Fordítva osztottál ($U_\\mathrm{eff}/\\hat U$). A csúcstényező $\\hat U/U_\\mathrm{eff}\\ge1$.' },
          { when: { kind: 'number', value: 1.4142, unit: '' }, msg: 'Ez a szinuszé. A fűrésznél $U_\\mathrm{eff}=\\hat U/\\sqrt3$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez $\\hat U$ osztva a jel **középértékével** ($\\hat U/2$). A csúcstényezőhöz az effektív érték kell.' },
        ],
        explain: `**Képlet:** $C=\\hat U/U_\\mathrm{eff}$

**Behelyettesítés:** $U_\\mathrm{eff}\\mapsto\\hat U/\\sqrt3$

**Számolva:** $C=\\sqrt3\\approx1{,}73$.`,
      },
      {
        id: 'osszevet',
        prompt: 'Miért ugyanannyi a fűrészjel csúcstényezője, mint a háromszögjelé?',
        hints: ['Rajzold fel a háromszögjel egy periódusát: milyen szakaszokból áll?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkettő lineáris szakaszokból áll, és a négyzet átlaga nem függ attól, hogy a szakasz nő vagy csökken.', correct: true },
            { text: 'Mert mindkettőnek ugyanannyi a periódusideje, és a csúcstényező csak a periódustól függ.', why: 'A csúcstényező a jel alakjától függ, a periódusidőtől nem: $T$ az integrálban kiesik.' },
            { text: 'Mert mindkét jel középértéke $\\hat U/2$, és a csúcstényező a középértékből jön.', why: 'A csúcstényezőhöz az effektív érték (a négyzet átlagának gyöke) kell, nem a középérték.' },
            { text: 'Véletlen egybeesés: a háromszögjelé valójában $\\sqrt2$, csak kerekítve ugyanannyi.', why: 'A háromszögjelé pontosan $\\sqrt3$, a szinuszé $\\sqrt2$. Az egyezés nem véletlen.' },
          ],
        },
        explain: 'A háromszög két fele egy-egy ilyen lineáris szakasz (az egyik nő, a másik csökken). A négyzet átlaga mindkettőn $\\hat U^2/3$, ezért az egész jelre is annyi, és $C=\\sqrt3$.',
      },
    ],
    summary: `- $U_\\mathrm{eff}^2=\\hat U^2/3$, $\\ U_\\mathrm{eff}=\\hat U/\\sqrt3\\approx0{,}577\\,\\hat U$
- $C=\\sqrt3\\approx1{,}73$, ugyanannyi, mint a háromszögjelé.

**Csapda:** a négyzet átlaga kell, nem az átlag négyzete; és a csúcstényező $\\hat U/U_\\mathrm{eff}$, nem fordítva.`,
  },
  // ------------------------------------------------------------------ K003
  {
    id: 'ka_003',
    exam: 'K 003',
    topic: 'ka01',
    title: '3 sin + 4 cos: csúcsérték és teljesítmény',
    statement: `Egy jel két, azonos $\\omega$ körfrekvenciájú összetevőből áll: $x(t)=3\\sin(\\omega t)+4\\cos(\\omega t)$, voltban.

**Kérdés:** Mekkora a jel $\\hat x$ csúcsértéke és $P$ átlagteljesítménye $1\\ \\Omega$-os ellenálláson?`,
    source: 'Marosi 2016, mgP\\_1',
    start: `A két tag frekvenciája azonos, ezért **egyetlen szinusszá** vonhatók össze: $a\\sin\\omega t+b\\cos\\omega t=A\\sin(\\omega t+\\varphi)$. Gondolj két egymásra merőleges fazorra.

- Előbb a csúcsérték: az eredő fazor hossza.
- Utána a teljesítmény: egy szinusz teljesítménye $1\\ \\Omega$-on $A^2/2$. Ugyanez kijön úgy is, hogy a két tag teljesítményét összeadod.
- Vigyázz: az amplitúdók nem adódnak össze egyszerűen.`,
    steps: [
      {
        id: 'csucs',
        prompt: 'Mekkora a jel csúcsértéke, $\\hat x$?',
        hints: ['A $\\sin$ és a $\\cos$ között 90° a fáziskülönbség: Pitagorasz.', '$\\hat x=\\sqrt{a^2+b^2}=\\sqrt{3^2+4^2}\\ \\mathrm V$'],
        expected: { kind: 'number', value: 5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'V' }, msg: 'Az amplitúdókat összeadtad ($a+b$). A két tag nem egyszerre éri el a csúcsát, ezért $\\hat x=\\sqrt{a^2+b^2}$.' },
          { when: { kind: 'number', value: 3.5355, unit: 'V' }, msg: 'Ez az effektív érték ($5/\\sqrt2$). A kérdés a csúcsértékre vonatkozik.' },
          { when: { kind: 'number', value: 4, unit: 'V' }, msg: 'Ez csak a nagyobbik tag amplitúdója. Az eredő fazor hosszabb: $\\sqrt{a^2+b^2}$.' },
        ],
        explain: `**Képlet:** $\\hat x=A=\\sqrt{a^2+b^2}$

**Behelyettesítés:** $a\\mapsto3\\ \\mathrm V$, $b\\mapsto4\\ \\mathrm V$

**Számolva:** $\\hat x=\\sqrt{9+16}=5\\ \\mathrm V$. A jel $x(t)=5\\sin(\\omega t+\\varphi)$ alakú.`,
      },
      {
        id: 'teljesitmeny',
        prompt: 'Mekkora a jel átlagteljesítménye $1\\ \\Omega$-on?',
        hints: ['Egy szinusz teljesítménye $1\\ \\Omega$-on $P=A^2/2$.', '$P=5^2/2\\ \\mathrm W$, vagy tagonként $\\frac92+\\frac{16}2$.'],
        expected: { kind: 'number', value: 12.5, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'W' }, msg: 'Kimaradt az $1/2$: egy szinusz teljesítménye $A^2/2$, nem $A^2$ (az effektív érték $A/\\sqrt2$).' },
          { when: { kind: 'number', value: 24.5, unit: 'W' }, msg: 'Ez $7^2/2$: az összeadott amplitúdóval számoltál. A helyes csúcs $5\\ \\mathrm V$.' },
          { when: { kind: 'number', value: 49, unit: 'W' }, msg: 'Ez $(3+4)^2$: az amplitúdókat összeadtad, és az $1/2$ is kimaradt.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{A^2}{2}$ ($1\\ \\Omega$-on)

**Behelyettesítés:** $A\\mapsto5\\ \\mathrm V$

**Számolva:** $P=25/2=12{,}5\\ \\mathrm W$.

Ellenőrzés tagonként: a $\\sin$ és a $\\cos$ között 90° van, ezért a teljesítmények összeadódnak: $\\frac92+\\frac{16}2=4{,}5+8=12{,}5\\ \\mathrm W$.`,
      },
      {
        id: 'miert',
        prompt: 'Mi adódik össze a két tagnál, és mi nem?',
        hints: ['A $\\sin\\omega t\\cdot\\cos\\omega t$ szorzat átlaga nulla.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A teljesítmények összeadódnak, az amplitúdók nem.', correct: true },
            { text: 'Az amplitúdók összeadódnak, a teljesítmények nem.', why: 'Fordítva: a két tag nem egyszerre éri el a csúcsát, ezért $\\hat x\\ne a+b$. A keresztszorzat átlaga viszont nulla, így a teljesítmények összeadódnak.' },
            { text: 'Mindkettő összeadódik, mert a frekvencia azonos.', why: 'Az amplitúdók csak azonos fázisú tagoknál adódnának össze. Itt 90° a fáziskülönbség: $\\hat x=5\\ \\mathrm V$, nem $7\\ \\mathrm V$.' },
            { text: 'Egyik sem: azonos frekvenciánál a tagok kioltják egymást.', why: 'Kioltás csak ellentétes fázisnál (180°) lenne. 90°-nál az eredő amplitúdó $\\sqrt{a^2+b^2}$.' },
          ],
        },
        explain: 'A $90^\\circ$ fáziskülönbség miatt a keresztszorzat ($\\sin\\cdot\\cos$) átlaga nulla, ezért $P=\\frac{a^2}{2}+\\frac{b^2}{2}$. A csúcs viszont nem $a+b=7\\ \\mathrm V$, mert a két tag nem egyszerre éri el a maximumát.',
      },
    ],
    summary: `- $\\hat x=\\sqrt{3^2+4^2}=5\\ \\mathrm V$
- $P=5^2/2=12{,}5\\ \\mathrm W$ ($=4{,}5+8$)

**Csapda:** a csúcs nem $3+4=7\\ \\mathrm V$; a teljesítmény nem $A^2$, hanem $A^2/2$.`,
  },
]
