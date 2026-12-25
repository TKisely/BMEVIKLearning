import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f06_am.tex (számok: szamitas/f06_am.py)

export const tasks: Task[] = [
  {
    id: 'e14_2',
    exam: '2014/2',
    topic: 'am',
    title: 'AM-DSB, csúcsérték 3 V',
    statement: `Egy AM-DSB modulátor 100 kHz vivőfrekvenciájú jelet állít elő. A moduláló jel 20 kHz-es szinuszos jel, a modulációs mélység 50%. A modulált jel csúcsértéke 3 V!

- a) Rajzolja fel léptékhelyesen a modulált jel valamely legalább 50 µs terjedelmű szakaszát!
- b) Írja fel a modulált jel időfüggvényét! Milyen egységben kell a felírt képletben az időt behelyettesíteni? Milyen frekvenciájú spektrális összetevői vannak e jelnek? Mekkora ezen összetevők amplitúdója?
- c) Mekkora a jel átlagteljesítménye?`,
    source: '2014.12.15. elővizsga, 2. feladat (VikWiki, szó szerint)',
    start: `Írd fel az AM-DSB jel általános alakját: $s(t)=U_v\\big(1+m\\cos\\omega_m t\\big)\\cos\\omega_v t$. A kulcs az első lépés: a feladat a **modulált jel csúcsértékét** adja meg, nem a vivő amplitúdóját! A csúcs ott van, ahol a burkoló maximális, ez $U_v(1+m)$, tehát $U_v$-t ebből kell visszaszámolni.

- a) A rajzhoz a periódusidők kellenek: hány vivőperiódus fér egy moduláló periódusba.
- b) A szorzatot szétbontva a spektrum három vonal: vivő és két oldalsáv.
- c) A teljesítmény a **három vonal** teljesítményének összege, nem csak a vivőé.`,
    steps: [
      {
        id: 'csucs_mi',
        prompt: 'Mit jelent a feladatban megadott 3 V-os csúcsérték?',
        hints: ['Rajzold fel a burkolót: $U_v(1+m\\cos\\omega_m t)$. Hol a legnagyobb a modulált jel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A burkoló maximumát: $\\hat s=U_v(1+m)$', correct: true },
            { text: 'A vivő amplitúdóját: $U_v=3\\ \\mathrm{V}$', why: 'Ez a leggyakoribb hiba. A vivő amplitúdója a burkoló **középértéke**; a modulált jel ennél $m$-szeresével nagyobbra is kileng, a csúcs tehát $U_v(1+m)$.' },
            { text: 'Az oldalsávok amplitúdóját', why: 'Az oldalsávok amplitúdója $mU_v/2$, ez a spektrum egy vonala, nem az időfüggvény csúcsa.' },
            { text: 'Az effektív értéket', why: 'A csúcsérték a jel legnagyobb pillanatértéke, nem effektív érték. A teljesítményt majd a spektrumvonalakból számoljuk.' },
          ],
        },
        explain: 'A burkoló $U_v(1+m\\cos\\omega_m t)$; ennek maximuma ($\\cos=1$) $U_v(1+m)$, és itt éri el a vivő is a csúcsát. Tehát $3\\ \\mathrm{V}=U_v(1+m)$.',
      },
      {
        id: 'uv_kepl',
        prompt: 'Írd fel a vivő amplitúdóját a csúcsértékkel ($U_{\\max}$, írd `U_max`-ként) és a modulációs mélységgel ($m$)!',
        hints: ['A csúcsérték $U_{\\max}=U_v(1+m)$; ezt kell $U_v$-re rendezni.'],
        expected: { kind: 'formula', expr: 'U_max/(1+m)', vars: { U_max: [1, 10], m: [0.1, 0.9] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'U_max/(1-m)', vars: { U_max: [1, 10], m: [0.1, 0.9] } }, msg: 'Az $U_v(1-m)$ a burkoló **minimuma**. A csúcsérték a maximum, $U_v(1+m)$, ezzel kell osztani.' },
          { when: { kind: 'formula', expr: 'U_max*(1+m)', vars: { U_max: [1, 10], m: [0.1, 0.9] } }, msg: 'Fordítva rendezted: $U_{\\max}=U_v(1+m)$-ből $U_v=U_{\\max}/(1+m)$, osztani kell.' },
        ],
        explain: '$U_v=\\dfrac{U_{\\max}}{1+m}$: a csúcsérték a vivőamplitúdó $(1+m)$-szerese.',
      },
      {
        id: 'uv',
        prompt: 'Mekkora a vivő amplitúdója, $U_v$?',
        hints: ['$U_{\\max}=3\\ \\mathrm{V}$, $m=50\\,\\%=0{,}5$.', '$U_v=3/(1+0{,}5)$'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'A 3 V a modulált jel **csúcsa**, nem a vivő amplitúdója. Osztani kell $(1+m)$-mel.' },
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: '$(1-m)$-mel osztottál. A csúcs a burkoló maximuma, $U_v(1+m)$.' },
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Ez $m\\cdot3$. A csúcsérték $U_v(1+m)$, ezért $U_v=3/1{,}5$.' },
        ],
        explain: `**Képlet:** $U_v=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto3\\ \\mathrm{V}$, $m\\mapsto0{,}5$

**Számolva:** $U_v=\\dfrac{3}{1{,}5}=2\\ \\mathrm{V}$

A burkoló tehát $U_v(1-m)=1\\ \\mathrm{V}$ és $U_v(1+m)=3\\ \\mathrm{V}$ között ingadozik.`,
      },
      {
        id: 'tv',
        prompt: 'a) A rajzhoz: mekkora a vivő periódusideje, $T_v$?',
        hints: ['$T_v=1/f_v$, $f_v=100\\ \\mathrm{kHz}$.'],
        expected: { kind: 'number', value: 10, unit: 'µs', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'µs' }, msg: 'Ez a **moduláló** jel periódusideje ($1/20\\ \\mathrm{kHz}$). A vivő 100 kHz-es.' },
        ],
        explain: `**Képlet:** $T_v=1/f_v$, $T_m=1/f_m$

**Behelyettesítés:** $f_v\\mapsto100\\cdot10^3\\ \\mathrm{Hz}$, $f_m\\mapsto20\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $T_v=10\\ \\mu\\mathrm{s}$, $T_m=50\\ \\mu\\mathrm{s}$

Az 50 µs-os szakasz így pontosan egy burkolóperiódus.`,
      },
      {
        id: 'periodusok',
        prompt: 'a) Hány vivőperiódus esik az 50 µs-os (egy moduláló periódusnyi) szakaszra?',
        hints: ['$T_m/T_v=50\\ \\mu\\mathrm{s}/10\\ \\mu\\mathrm{s}$, vagy $f_v/f_m$.'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a **moduláló** periódusok száma. A vivő 5-ször gyorsabb ($100/20$).' },
          { when: { kind: 'number', value: 0.2, unit: '' }, msg: 'Fordítva osztottál: $T_m/T_v=50/10$.' },
        ],
        explain: `$T_m/T_v=50/10=5$. A léptékhelyes rajz:

- szaggatott burkoló: $t=0$-ban 3 V, $t=25\\ \\mu\\mathrm{s}$-nál 1 V (minimum), $t=50\\ \\mu\\mathrm{s}$-nál újra 3 V; alul a tükörképe;
- bele 5 vivőhullám, 10 µs-onként; a vivő csúcsai érintik a burkolót, $t=25\\ \\mu\\mathrm{s}$-nál a jel $-1\\ \\mathrm{V}$.`,
      },
      {
        id: 'burk_min',
        prompt: 'a) Mekkora a burkoló minimuma (a rajz legkisebb kilengése)?',
        hints: ['A burkoló $U_v(1+m\\cos\\omega_m t)$, minimuma $\\cos=-1$-nél.', '$U_v(1-m)=2\\cdot(1-0{,}5)$'],
        expected: { kind: 'number', value: 1, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Ez a 3 V-os csúcsból számolt $3(1-m)$. A burkoló a **vivőamplitúdó** körül ingadozik: $U_v(1-m)=2\\cdot0{,}5$.' },
          { when: { kind: 'number', value: 0, unit: 'V' }, msg: 'Nulla csak $m=100\\,\\%$-nál lenne. Itt $m=0{,}5$, a minimum $U_v(1-m)$.' },
        ],
        explain: '**Képlet:** $U_{\\min}=U_v(1-m)$. **Behelyettesítés:** $2\\ \\mathrm{V}\\cdot(1-0{,}5)$. **Számolva:** $1\\ \\mathrm{V}$. A burkoló 1 és 3 V között leng, középértéke a 2 V-os vivőamplitúdó.',
      },
      {
        id: 'st',
        prompt: 'b) Írd fel a modulált jel időfüggvényét számokkal, $t$-t **ms-ban** véve! (pl. `(a + b*cos(c*pi*t))*cos(d*pi*t)`)',
        hints: [
          'Általános alak: $s(t)=U_v\\big(1+m\\cos2\\pi f_m t\\big)\\cos2\\pi f_v t$.',
          'kHz-ben: $f_m=20$, $f_v=100$; $U_v=2$, $m=0{,}5$.',
        ],
        expected: { kind: 'formula', expr: '(2 + cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(3 + 1.5*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A 3 V-ot vetted vivőamplitúdónak. $U_v=3/(1+m)=2\\ \\mathrm{V}$.' },
          { when: { kind: 'formula', expr: '(2 + cos(200*pi*t))*cos(40*pi*t)', vars: { t: [0, 0.05] } }, msg: 'Felcserélted: a **burkolóban** a moduláló (20 kHz) van, a vivő (100 kHz) szorozza a burkolót.' },
        ],
        explain: `**Képlet:** $s(t)=U_v\\big(1+m\\cos2\\pi f_m t\\big)\\cos2\\pi f_v t$

**Behelyettesítés:** $U_v\\mapsto2\\ \\mathrm{V}$, $m\\mapsto0{,}5$, $f_m\\mapsto20\\ \\mathrm{kHz}$, $f_v\\mapsto100\\ \\mathrm{kHz}$

**Számolva:** $s(t)=\\big[2+\\cos(40\\pi t)\\big]\\cos(200\\pi t)\\ \\mathrm{V}$, $t$ ms-ban.`,
      },
      {
        id: 't_egyseg',
        prompt: 'b) A fenti képletben milyen egységben kell az időt behelyettesíteni? (egység neve)',
        hints: ['A frekvenciákat kHz-ben írtuk be. A koszinusz argumentuma mértékegység nélküli kell legyen: $\\mathrm{kHz}\\cdot\\,?=1$.'],
        expected: { kind: 'term', accept: ['ms', 'milliszekundum', 'milliszekundumban', 'millisecundum'] },
        mistakes: [
          { when: { kind: 'term', accept: ['s', 'sec', 'másodperc', 'szekundum', 's-ban'] }, msg: 'Másodpercben csak akkor, ha a frekvenciákat Hz-ben írod ($2\\pi\\cdot20\\cdot10^3t$). Itt kHz-ben vannak, ezért $t$ ms-ban kell: $1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=1$.' },
          { when: { kind: 'term', accept: ['µs', 'us', 'mikroszekundum'] }, msg: 'µs-ot MHz-hez kellene párosítani ($1\\ \\mathrm{MHz}\\cdot1\\ \\mu\\mathrm{s}=1$). kHz-hez ms tartozik.' },
        ],
        explain: '$1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=10^3\\cdot10^{-3}=1$, ezért kHz-ben írt frekvenciákhoz $t$ **ms-ban** kerül a képletbe. Hz-ben írt frekvenciákkal $t$ s-ban.',
      },
      {
        id: 'f_also',
        prompt: 'b) A spektrumnak három vonala van: a vivő 100 kHz-en és két oldalsáv. Hol van az **alsó** oldalsáv?',
        hints: ['$\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$: a moduláció a vivő **két oldalára** tesz egy-egy vonalat.', '$f_v-f_m=100-20$'],
        expected: { kind: 'number', value: 80, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'A 20 kHz a moduláló jel, de az AM-jelben önmagában nem jelenik meg: a vivő köré tolódik, $f_v\\pm f_m$-re.' },
          { when: { kind: 'number', value: 120, unit: 'kHz' }, msg: 'Ez a **felső** oldalsáv ($100+20$). Az alsó $100-20$.' },
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Egyszer kell levonni $f_m$-et: $100-20$. (Kétszeres eltolás csak harmonikusnál lenne.)' },
        ],
        explain: `| összetevő | frekvencia |
|---|---|
| alsó oldalsáv | $100-20=80\\ \\mathrm{kHz}$ |
| vivő | $100\\ \\mathrm{kHz}$ |
| felső oldalsáv | $100+20=120\\ \\mathrm{kHz}$ |`,
      },
      {
        id: 'a_oldal',
        prompt: 'b) Mekkora egy oldalsáv amplitúdója? (a vivőé $U_v=2\\ \\mathrm{V}$)',
        hints: ['A burkoló $mU_v$ kilengése két oldalsávra oszlik: egy oldalsáv $mU_v/2$.', '$mU_v/2=0{,}5\\cdot2/2$'],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'V' }, msg: 'Ez $mU_v$, a burkoló kilengése. Ez **két** oldalsávra oszlik el, mindegyik $mU_v/2$-t kap (a $\\cos a\\cos b$ szorzat ½-e).' },
          { when: { kind: 'number', value: 0.75, unit: 'V' }, msg: 'A 3 V-os csúcsból számoltál ($0{,}5\\cdot3/2$). Az oldalsáv a **vivőamplitúdóval** arányos: $mU_v/2$, $U_v=2\\ \\mathrm{V}$.' },
        ],
        explain: `**Képlet:** $A_{\\mathrm{oldal}}=\\dfrac{mU_v}{2}$

**Behelyettesítés:** $m\\mapsto0{,}5$, $U_v\\mapsto2\\ \\mathrm{V}$

**Számolva:** $A_{\\mathrm{oldal}}=0{,}5\\ \\mathrm{V}$

Spektrum: 80 kHz: 0,5 V; 100 kHz: 2 V; 120 kHz: 0,5 V. Ellenőrzés: $0{,}5+2+0{,}5=3\\ \\mathrm{V}$, éppen a csúcsérték ($t=0$-ban mindhárom koszinusz 1).`,
      },
      {
        id: 'p_modszer',
        prompt: 'c) Hogyan számolod a jel átlagteljesítményét (1 Ω-on)?',
        hints: ['A jel nem egyetlen szinusz, hanem három különböző frekvenciájú szinusz összege.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A három vonal $A^2/2$ teljesítményét összeadom: $P=\\dfrac{U_v^2}{2}+2\\cdot\\dfrac{(mU_v/2)^2}{2}$', correct: true },
            { text: 'Csak a vivőét: $P=U_v^2/2$', why: 'Ez a hallgatói megoldás hibája: kimaradt a két oldalsáv. A javító szavaival: „minden komponensé számít”.' },
            { text: 'A csúcsértékből: $P=\\hat s^2/2$', why: 'A $\\hat s^2/2$ csak tiszta szinuszra igaz. Az AM-jel csúcsa ritkán fordul elő, az átlagteljesítmény ennél jóval kisebb.' },
            { text: 'Az amplitúdókat összeadom, és azt négyzetre emelem: $(0{,}5+2+0{,}5)^2/2$', why: 'Különböző frekvenciájú szinuszok egymásra merőlegesek: a **teljesítményeik** adódnak össze, nem az amplitúdóik. (Ez ráadásul ugyanaz, mint $\\hat s^2/2$.)' },
          ],
        },
        explain: 'Különböző frekvenciájú szinuszok átlagban merőlegesek egymásra, ezért a teljesítményük összeadódik; mindegyiké $A^2/(2R)$.',
      },
      {
        id: 'p',
        prompt: 'c) Mekkora a jel átlagteljesítménye 1 Ω-on?',
        hints: ['Vivő: $U_v^2/2=2^2/2$; oldalsávok: $2\\cdot0{,}5^2/2$.'],
        expected: { kind: 'number', value: 2.25, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'W' }, msg: 'Ez csak a **vivő** teljesítménye (a lapra írt hallgatói megoldás is ezt adta). Hozzá kell adni a két oldalsáv $2\\cdot0{,}5^2/2=0{,}25\\ \\mathrm{W}$-ját.' },
          { when: { kind: 'number', value: 4.5, unit: 'W' }, msg: 'Ez $3^2/2$: a csúcsértéket vetted egy szinusz amplitúdójának. Számolj vonalanként.' },
          { when: { kind: 'number', value: 3, unit: 'W' }, msg: 'Az oldalsávokat $mU_v=1\\ \\mathrm{V}$ amplitúdóval vetted. Egy oldalsáv amplitúdója $mU_v/2=0{,}5\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: 2.125, unit: 'W' }, msg: 'Csak egy oldalsávot vettél. Kettő van (80 és 120 kHz), mindkettő 0,125 W.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{U_v^2}{2R}+2\\cdot\\dfrac{(mU_v/2)^2}{2R}$

**Behelyettesítés:** $U_v\\mapsto2\\ \\mathrm{V}$, $mU_v/2\\mapsto0{,}5\\ \\mathrm{V}$, $R\\mapsto1\\ \\Omega$

**Számolva:** $P=2\\ \\mathrm{W}+0{,}25\\ \\mathrm{W}=2{,}25\\ \\mathrm{W}$

A teljesítmény 2 W-ja a vivőé, csak 0,25 W (11 %) jut az információt hordozó oldalsávokra.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| vivőamplitúdó | $U_v=3/1{,}5=2\\ \\mathrm{V}$ |
| burkoló | 1 V … 3 V; 50 µs = 1 moduláló = 5 vivőperiódus |
| időfüggvény | $s(t)=[2+\\cos(40\\pi t)]\\cos(200\\pi t)\\ \\mathrm{V}$, $t$ ms-ban |
| spektrum | 80 kHz: 0,5 V; 100 kHz: 2 V; 120 kHz: 0,5 V |
| átlagteljesítmény | $P=2+0{,}25=2{,}25\\ \\mathrm{W}$ (1 Ω) |

**Csapdák:** a csúcsérték nem a vivő amplitúdója (osztani kell $1+m$-mel); az oldalsáv $mU_v/2$, nem $mU_v$; a teljesítmény mindhárom vonalé (2 W csak a vivő).`,
  },
  {
    id: 'e20_4',
    exam: '2020/4',
    topic: 'am',
    title: 'AM-DSB, csúcsérték 6 V',
    statement: `Egy AM-DSB modulátor 100 kHz vivőfrekvenciájú jelet állít elő. A moduláló jel 20 kHz-es szinuszos jel, a modulációs mélység 50%. A modulált jel csúcsértéke 6 V!

- a) Rajzolja fel léptékhelyesen a modulált jel valamely legalább 50 µs terjedelmű szakaszát! (ábráját csatolja vagy illessze a válaszba)
- b) Írja fel a modulált jel időfüggvényét! Milyen egységben kell a felírt képletben az időt behelyettesíteni? Milyen frekvenciájú spektrális összetevői vannak e jelnek? Mekkora ezen összetevők amplitúdója? (minden részkérdésre válaszoljon…!)
- c) Mekkora a jel átlagteljesítménye?`,
    source: '2020.05.26. elővizsga (Moodle), 4. feladat (ALL-IN gyűjtemény, szó szerint)',
    start: `Ugyanaz a feladat, mint 2014-ben, csak a csúcsérték 6 V. Először a **vivő amplitúdóját** számold ki: a 6 V a burkoló maximuma, $U_v(1+m)$, nem $U_v$!

- a) A periódusidőkből: hány vivőhullám esik egy burkolóperiódusra, és mekkora a burkoló a periódus közepén.
- b) Írd fel $s(t)$-t, bontsd szét a szorzatot: vivő $f_v$-n, oldalsávok $f_v\\pm f_m$-en, $mU_v/2$ amplitúdóval.
- c) Add össze a **három** vonal teljesítményét (a hallgató itt csak a vivőét vette, és pontot vesztett).`,
    steps: [
      {
        id: 'uv',
        prompt: 'Mekkora a vivő amplitúdója, $U_v$?',
        hints: ['A 6 V a modulált jel csúcsa, a burkoló maximuma: $\\hat s=U_v(1+m)$.', '$U_v=6/(1+0{,}5)$'],
        expected: { kind: 'number', value: 4, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'A 6 V a modulált jel **csúcsa**, nem a vivő amplitúdója. Osztani kell $(1+m)$-mel.' },
          { when: { kind: 'number', value: 12, unit: 'V' }, msg: '$(1-m)$-mel osztottál; az a burkoló minimuma. A csúcs $U_v(1+m)$.' },
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'Ez $m\\cdot6$. A csúcsérték $U_v(1+m)$, ezért $U_v=6/1{,}5$.' },
        ],
        explain: `**Képlet:** $U_v=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto6\\ \\mathrm{V}$, $m\\mapsto0{,}5$

**Számolva:** $U_v=\\dfrac{6}{1{,}5}=4\\ \\mathrm{V}$

A burkoló $U_v(1-m)=2\\ \\mathrm{V}$ és $U_v(1+m)=6\\ \\mathrm{V}$ között ingadozik.`,
      },
      {
        id: 'periodusok',
        prompt: 'a) Hány vivőperiódus esik egy moduláló periódusra (50 µs-ra)?',
        hints: ['$T_v=1/100\\ \\mathrm{kHz}$, $T_m=1/20\\ \\mathrm{kHz}$.', '$T_m/T_v=f_v/f_m$'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.2, unit: '' }, msg: 'Fordítva osztottál: a vivő a gyorsabb, $f_v/f_m=100/20$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Egy **moduláló** periódus van az 50 µs-ban; a vivőből ennél ötször több.' },
        ],
        explain: '**Képlet:** $T_m/T_v=f_v/f_m$. **Behelyettesítés:** $100\\ \\mathrm{kHz}/20\\ \\mathrm{kHz}$. **Számolva:** $5$. $T_v=10\\ \\mu\\mathrm{s}$, $T_m=50\\ \\mu\\mathrm{s}$: az 50 µs-os szakasz egy teljes burkolóperiódus öt vivőhullámmal.',
      },
      {
        id: 's25',
        prompt: 'a) A rajzon $t=0$-ban a jel 6 V. Mekkora a jel pillanatértéke $t=25\\ \\mu\\mathrm{s}$-nál?',
        hints: [
          '$t=25\\ \\mu\\mathrm{s}$ a moduláló fél periódusa: a burkoló itt minimális, $U_v(1-m)$.',
          'A vivő itt $\\cos(2\\pi\\cdot100\\ \\mathrm{kHz}\\cdot25\\ \\mu\\mathrm{s})=\\cos(5\\pi)$. Mennyi ez?',
        ],
        expected: { kind: 'number', value: -2, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A burkoló valóban 2 V, de a vivő itt 2,5 periódusnál tart: $\\cos5\\pi=-1$, ezért a jel az **alsó** burkolón van.' },
          { when: { kind: 'number', value: -6, unit: 'V' }, msg: '25 µs-nál a burkoló a **minimumán** van ($\\cos\\pi=-1$), nem a csúcsán: $U_v(1-m)=2\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: -4, unit: 'V' }, msg: 'A burkoló itt nem a középértéken ($U_v$) van, hanem a minimumán: $4(1-0{,}5)=2\\ \\mathrm{V}$.' },
        ],
        explain: `**Képlet:** $s(t)=U_v\\big(1+m\\cos2\\pi f_m t\\big)\\cos2\\pi f_v t$

**Behelyettesítés:** $t\\mapsto25\\ \\mu\\mathrm{s}$: $\\cos(2\\pi\\cdot20\\ \\mathrm{kHz}\\cdot25\\ \\mu\\mathrm{s})=\\cos\\pi=-1$, $\\cos(5\\pi)=-1$

**Számolva:** $s=4\\cdot(1-0{,}5)\\cdot(-1)=-2\\ \\mathrm{V}$

A rajz: szaggatott burkoló 6 V → 2 V (25 µs) → 6 V (50 µs), alul a tükörképe; bele 5 vivőhullám, a 25 µs-os pont az alsó burkolót érinti.`,
      },
      {
        id: 'st',
        prompt: 'b) Írd fel a modulált jel időfüggvényét számokkal, $t$-t **ms-ban** véve! (pl. `(a + b*cos(c*pi*t))*cos(d*pi*t)`)',
        hints: [
          '$s(t)=U_v\\big(1+m\\cos2\\pi f_m t\\big)\\cos2\\pi f_v t$, a frekvenciák kHz-ben.',
          '$U_v=4$, $mU_v=2$, $2\\pi\\cdot20=40\\pi$, $2\\pi\\cdot100=200\\pi$.',
        ],
        expected: { kind: 'formula', expr: '(4 + 2*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(6 + 3*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A 6 V-ot vetted vivőamplitúdónak. $U_v=6/(1+m)=4\\ \\mathrm{V}$.' },
          { when: { kind: 'formula', expr: '(4 + 0.5*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A modulációs tag $mU_v\\cos(\\ldots)=0{,}5\\cdot4\\cos(\\ldots)$, nem $0{,}5\\cos(\\ldots)$: $U_v$ az egész zárójelet szorozza.' },
        ],
        explain: `**Képlet:** $s(t)=U_v\\big(1+m\\cos2\\pi f_m t\\big)\\cos2\\pi f_v t$

**Behelyettesítés:** $U_v\\mapsto4\\ \\mathrm{V}$, $m\\mapsto0{,}5$, $f_m\\mapsto20\\ \\mathrm{kHz}$, $f_v\\mapsto100\\ \\mathrm{kHz}$

**Számolva:** $s(t)=\\big[4+2\\cos(40\\pi t)\\big]\\cos(200\\pi t)\\ \\mathrm{V}$`,
      },
      {
        id: 't_egyseg',
        prompt: 'b) Milyen egységben kell $t$-t a fenti képletbe írni? (egység neve)',
        hints: ['A frekvenciák kHz-ben vannak a képletben; $\\mathrm{kHz}\\cdot\\,?=1$.'],
        expected: { kind: 'term', accept: ['ms', 'milliszekundum', 'milliszekundumban', 'millisecundum'] },
        mistakes: [
          { when: { kind: 'term', accept: ['s', 'sec', 'másodperc', 'szekundum', 's-ban'] }, msg: 'Másodperc akkor kell, ha a frekvenciák Hz-ben vannak ($2\\pi\\cdot100\\cdot10^3t$). kHz-hez ms tartozik: $1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=1$.' },
        ],
        explain: 'A hallgató is így válaszolt: „f [kHz] miatt t [ms]”. $10^3\\cdot10^{-3}=1$, így a koszinusz argumentuma mértékegység nélküli.',
      },
      {
        id: 'a_oldal',
        prompt: 'b) A vonalak 80, 100 és 120 kHz-en vannak. Mekkora a 120 kHz-es (felső oldalsáv) vonal amplitúdója?',
        hints: ['Oldalsáv: $mU_v/2$.', '$0{,}5\\cdot4/2$'],
        expected: { kind: 'number', value: 1, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez $mU_v$, a teljes burkolókilengés; ez két oldalsávra oszlik, mindegyik a felét kapja.' },
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'A 6 V-os csúcsból számoltál. Az oldalsáv a vivőamplitúdóval arányos: $mU_v/2=0{,}5\\cdot4/2$.' },
          { when: { kind: 'number', value: 4, unit: 'V' }, msg: 'Ez a vivő (100 kHz) amplitúdója. A 120 kHz-es vonal oldalsáv: $mU_v/2$.' },
        ],
        explain: `**Képlet:** $A_{\\mathrm{oldal}}=\\dfrac{mU_v}{2}$

**Behelyettesítés:** $m\\mapsto0{,}5$, $U_v\\mapsto4\\ \\mathrm{V}$

**Számolva:** $A_{\\mathrm{oldal}}=1\\ \\mathrm{V}$

| összetevő | frekvencia | amplitúdó |
|---|---|---|
| alsó oldalsáv | 80 kHz | 1 V |
| vivő | 100 kHz | 4 V |
| felső oldalsáv | 120 kHz | 1 V |

Ellenőrzés: $1+4+1=6\\ \\mathrm{V}$, a csúcsérték.`,
      },
      {
        id: 'p',
        prompt: 'c) Mekkora a jel átlagteljesítménye 1 Ω-on?',
        hints: [
          'Minden spektrumvonal teljesítménye $A^2/2$, és ezek összeadódnak (különböző frekvenciák).',
          'Vivő: $4^2/2$; két oldalsáv: $2\\cdot1^2/2$.',
        ],
        expected: { kind: 'number', value: 9, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'W' }, msg: 'Ez csak a **vivő** teljesítménye; a hallgató is ezt írta, és a javító: „minden komponensé számít!”. Add hozzá a két oldalsáv $2\\cdot1^2/2=1\\ \\mathrm{W}$-ját.' },
          { when: { kind: 'number', value: 18, unit: 'W' }, msg: 'Ez $6^2/2$: a csúcsértéket vetted egy szinusz amplitúdójának. A jel nem tiszta szinusz; számolj vonalanként.' },
          { when: { kind: 'number', value: 12, unit: 'W' }, msg: 'Az oldalsávokat $mU_v=2\\ \\mathrm{V}$-tal vetted. Egy oldalsáv amplitúdója $mU_v/2=1\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: 8.5, unit: 'W' }, msg: 'Csak egy oldalsávot vettél; kettő van (80 és 120 kHz), mindkettő 0,5 W.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{U_v^2}{2R}+2\\cdot\\dfrac{(mU_v/2)^2}{2R}$

**Behelyettesítés:** $U_v\\mapsto4\\ \\mathrm{V}$, $mU_v/2\\mapsto1\\ \\mathrm{V}$, $R\\mapsto1\\ \\Omega$

**Számolva:** $P=8\\ \\mathrm{W}+1\\ \\mathrm{W}=9\\ \\mathrm{W}$

A vivőre 8 W, a két oldalsávra együtt csak 1 W jut.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| vivőamplitúdó | $U_v=6/1{,}5=4\\ \\mathrm{V}$ |
| burkoló | 2 V … 6 V; 50 µs = 1 moduláló = 5 vivőperiódus; $s(25\\ \\mu\\mathrm{s})=-2\\ \\mathrm{V}$ |
| időfüggvény | $s(t)=[4+2\\cos(40\\pi t)]\\cos(200\\pi t)\\ \\mathrm{V}$, $t$ ms-ban |
| spektrum | 80 kHz: 1 V; 100 kHz: 4 V; 120 kHz: 1 V |
| átlagteljesítmény | $P=8+1=9\\ \\mathrm{W}$ (1 Ω) |

**Fő csapda:** a 8 W csak a vivőé (2 pont a 3-ból). A teljesítmény mindhárom vonalé; és a 6 V a csúcs, nem $U_v$.`,
  },
]
