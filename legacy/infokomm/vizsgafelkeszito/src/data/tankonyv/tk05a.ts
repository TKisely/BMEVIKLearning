import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema05.tex, 1–14. feladat.
// Kihagyva (az elővizsgák között ugyanazokkal a számokkal szerepel):
//   1. feladat (AM 100 kHz, 50 %, 6 V) = f06_am.ts 2020/4
//   3. feladat (AM 100 kHz, 50 %, 3 V) = f06_am.ts 2014/2

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2.
  {
    id: 'tk05_02',
    exam: 'TK 5.2',
    topic: 'tk05',
    title: 'AM: 240 kHz, 100 %, 6 V csúcs',
    statement: `AM-DSB, 240 kHz-es vivő, 30 kHz-es szinuszos moduláló jel, a modulációs mélység 100 %, a modulált jel csúcsértéke 6 V.

- a) Rajzolja fel léptékhelyesen a jel legalább 33 µs-os szakaszát!
- b) Adja meg az időfüggvényt és az időegységet!
- c) Melyek a spektrális összetevők, és mekkora az amplitúdójuk?`,
    source: 'Tankönyv 5. fejezet, 2. feladat · ALL-IN 13. oldal, ai2020_06_02_Q5 (Moodle 2020)',
    start: `Írd fel az AM-DSB jelet: $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$, ahol $U_m=mU$. A megadott 6 V a **burkoló maximuma**, $U(1+m)$, ebből jön vissza a vivő amplitúdója.

- Először $U$, aztán $U_m$ és az oldalsávok amplitúdója ($U_m/2$).
- A spektrum három vonal: $f_v$ és $f_v\\pm f_m$.
- A rajzhoz a két periódusidő aránya kell, és hogy $m=1$-nél mit csinál a burkoló.`,
    steps: [
      {
        id: 'u',
        prompt: 'Mekkora a vivő amplitúdója, $U$?',
        hints: ['A csúcsérték a burkoló maximuma: $\\hat s=U(1+m)$.', '$m=100\\,\\%=1$, tehát $\\hat s=2U$.'],
        expected: { kind: 'number', value: 3, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'A 6 V a modulált jel **csúcsa**, nem a vivő amplitúdója. $\\hat s=U(1+m)$, tehát $(1+m)=2$-vel osztani kell.' },
          { when: { kind: 'number', value: 12, unit: 'V' }, msg: 'Szoroztál osztás helyett: $U=\\hat s/(1+m)$.' },
        ],
        explain: `**Képlet:** $U=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto6\\ \\mathrm{V}$, $m\\mapsto1$

**Számolva:** $U=6/2=3\\ \\mathrm{V}$

$m=1$-nél a burkoló kilengése akkora, mint a középértéke: $U_m=U=3\\ \\mathrm{V}$.`,
      },
      {
        id: 'oldal_a',
        prompt: 'c) Mekkora egy oldalsáv amplitúdója?',
        hints: ['A $\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$ azonosság kettéosztja a burkoló kilengését.', 'Oldalsáv: $U_m/2=mU/2$.'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'Ez $U_m$, a burkoló teljes kilengése. A szorzat szétbontásakor ez **két** oldalsáv között oszlik meg: $U_m/2$.' },
          { when: { kind: 'number', value: 0.75, unit: 'V' }, msg: 'Kétszer feleztél. $U_m=mU=3\\ \\mathrm{V}$, az oldalsáv ennek a fele.' },
        ],
        explain: `**Képlet:** $A_\\text{oldal}=\\dfrac{U_m}{2}=\\dfrac{mU}{2}$

**Behelyettesítés:** $m\\mapsto1$, $U\\mapsto3\\ \\mathrm{V}$

**Számolva:** $A_\\text{oldal}=1{,}5\\ \\mathrm{V}$

A spektrum: 240 kHz-en 3 V, a két oldalsávban 1,5–1,5 V.`,
      },
      {
        id: 'f_also',
        prompt: 'c) Milyen frekvencián van az alsó oldalsáv?',
        hints: ['Az oldalsávok a vivőtől a moduláló frekvenciányira vannak.', '$f_v-f_m=240-30$ kHz'],
        expected: { kind: 'number', value: 210, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 225, unit: 'kHz' }, msg: 'Az oldalsáv $f_v\\pm f_m$-en van, nem $f_v\\pm f_m/2$-n. A 30 kHz-et teljes egészében le kell vonni.' },
          { when: { kind: 'number', value: 270, unit: 'kHz' }, msg: 'Ez a **felső** oldalsáv ($f_v+f_m$). Az alsó $f_v-f_m$.' },
        ],
        explain: `**Képlet:** $f_v\\pm f_m$

**Behelyettesítés:** $240\\pm30\\ \\mathrm{kHz}$

**Számolva:** alsó 210 kHz, felső 270 kHz.

| frekvencia | amplitúdó |
|---|---|
| 210 kHz | 1,5 V |
| 240 kHz | 3 V |
| 270 kHz | 1,5 V |`,
      },
      {
        id: 'st',
        prompt: 'b) Írd fel az időfüggvényt számokkal, $t$-t **ms-ban** véve! (pl. `(a + b*cos(c*pi*t))*cos(d*pi*t)`)',
        hints: ['$s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$', 'kHz-ben: $f_m=30$, $f_v=240$; $U=U_m=3$.'],
        expected: { kind: 'formula', expr: '(3 + 3*cos(60*pi*t))*cos(480*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(6 + 6*cos(60*pi*t))*cos(480*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A 6 V-ot vetted vivőamplitúdónak: így a csúcs 12 V lenne. $U=6/2=3\\ \\mathrm{V}$.' },
          { when: { kind: 'formula', expr: '(3 + 3*cos(480*pi*t))*cos(60*pi*t)', vars: { t: [0, 0.05] } }, msg: 'Felcserélted: a burkolóban a moduláló (30 kHz), a vivőben a 240 kHz áll.' },
        ],
        explain: `**Képlet:** $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$

**Behelyettesítés:** $U,U_m\\mapsto3\\ \\mathrm{V}$, $f_m\\mapsto30$, $f_v\\mapsto240$ (kHz)

**Számolva:** $s(t)=[3+3\\cos(60\\pi t)]\\cos(480\\pi t)\\ \\mathrm{V}$`,
      },
      {
        id: 'idoegyseg',
        prompt: 'b) Milyen egységben kell az időt behelyettesíteni az előző képletbe?',
        hints: ['A frekvenciák kHz-ben szerepelnek. Mivel szorozva lesz a kHz dimenzió nélküli?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'ms-ban', correct: true },
            { text: 's-ban', why: 'Másodpercben a frekvenciát Hz-ben kellene írni ($2\\pi\\cdot240\\,000\\,t$). A kHz-es számokhoz ms tartozik.' },
            { text: 'µs-ban', why: 'A µs a MHz párja. $1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=1$.' },
            { text: 'Mindegy, a koszinusz radiánban számol', why: 'Az argumentum radián, de csak akkor jön ki helyesen, ha $f\\cdot t$ dimenzió nélküli. kHz mellett ehhez ms kell.' },
          ],
        },
        explain: '$1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=10^3\\cdot10^{-3}=1$, ezért a kHz-ben írt frekvenciák mellett $t$ ms-ban értendő.',
      },
      {
        id: 'periodusok',
        prompt: 'a) A rajzhoz: hány vivőperiódus esik egy moduláló periódusra?',
        hints: ['$T_m=1/f_m$, $T_v=1/f_v$, a kettő aránya kell.', '$f_v/f_m=240/30$'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.125, unit: '' }, msg: 'Fordítva osztottál: $T_m/T_v=f_v/f_m=240/30$.' },
        ],
        explain: `**Képlet:** $T_m/T_v=f_v/f_m$

**Behelyettesítés:** $T_m=\\frac{1}{30\\,\\mathrm{kHz}}=33{,}3\\ \\mu\\mathrm{s}$, $T_v=\\frac{1}{240\\,\\mathrm{kHz}}=4{,}17\\ \\mu\\mathrm{s}$

**Számolva:** $8$ vivőperiódus egy 33,3 µs-os moduláló periódusban.`,
      },
      {
        id: 'burkolo',
        prompt: 'a) Mi jellemzi a rajzon a burkolót $m=100\\,\\%$-nál?',
        hints: ['A burkoló $U\\pm U_m$ között ingadozik. Mennyi $U-U_m$, ha $U_m=U$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '0 és 6 V között leng, épp eléri a nullát', correct: true },
            { text: '3 és 6 V között leng, nullát sosem ér el', why: 'Ez $m=0{,}5$-höz illene ($U=4$, $U_m=2$ esetén 2…6 V). $m=1$-nél $U-U_m=0$.' },
            { text: 'Átmegy a negatívba, a burkoló visszahajlik', why: 'Ez túlmodulált ($m>1$) jel. $m=1$ a határeset: a burkoló pont a nullát érinti.' },
            { text: '−6 és 6 V között szinuszosan változik', why: 'Ez maga a jel kilengése a vivővel együtt. A (felső) burkoló $U\\pm U_m$, azaz 0 és 6 V között mozog.' },
          ],
        },
        explain: 'A burkoló $U(1+\\cos\\omega_mt)$: maximuma $6\\ \\mathrm{V}$, minimuma $0$. Rajz: szaggatott burkoló 0…6 V, alul a tükörképe, közé 8 vivőhullám 33 µs alatt, a vivőcsúcsok érintik a burkolót.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| vivőamplitúdó | $U=6/2=3\\ \\mathrm{V}$, $U_m=3\\ \\mathrm{V}$ |
| időfüggvény | $s(t)=[3+3\\cos(60\\pi t)]\\cos(480\\pi t)\\ \\mathrm{V}$, $t$ ms-ban |
| spektrum | 210 kHz: 1,5 V; 240 kHz: 3 V; 270 kHz: 1,5 V |
| rajz | burkoló 0…6 V, 33,3 µs alatt 8 vivőperiódus |

**Csapdák:** a 6 V a csúcs, nem $U$; az oldalsáv $U_m/2$; $m=1$-nél a burkoló éppen nullát ér.`,
  },

  // ------------------------------------------------------------------ 4.
  {
    id: 'tk05_04',
    exam: 'TK 5.4',
    topic: 'tk05',
    title: 'AM: 80 kHz, 25 %, 2,5 V csúcs',
    statement: `AM-DSB modulált jel, a vivő 80 kHz, a moduláló jel 20 kHz-es szinusz, a csúcsérték 2,5 V, $m=25\\,\\%$.

- a) Rajzolja fel a jel legalább 50 µs-os szakaszát!
- b) Adja meg az időfüggvényt, a mértékegységet és a spektrális összetevőket!`,
    source: 'Tankönyv 5. fejezet, 4. feladat · ALL-IN 72–73. oldal, ai2014_01_07_4 (és 5-ösöm 8. oldal)',
    start: `Ugyanaz a recept, mint minden csúcsértékes AM-feladatnál: a 2,5 V a burkoló **maximuma**, $U(1+m)$. Ebből $U$, aztán $U_m=mU$, és az oldalsávok amplitúdója $U_m/2$.

- b) A frekvenciák kHz-ben, így $t$ ms-ban; a spektrum három vonal.
- a) A rajzhoz a burkoló két szélső értéke és a két periódusidő aránya kell.`,
    steps: [
      {
        id: 'u',
        prompt: 'Mekkora a vivő amplitúdója, $U$?',
        hints: ['$\\hat s=U(1+m)$', '$U=2{,}5/1{,}25$'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2.5, unit: 'V' }, msg: 'A 2,5 V a csúcsérték, a burkoló maximuma. $U=\\hat s/(1+m)$.' },
          { when: { kind: 'number', value: 3.3333, unit: 'V' }, msg: '$(1-m)$-mel osztottál; az a burkoló minimuma lenne. A csúcs $U(1+m)$.' },
        ],
        explain: `**Képlet:** $U=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto2{,}5\\ \\mathrm{V}$, $m\\mapsto0{,}25$

**Számolva:** $U=2{,}5/1{,}25=2\\ \\mathrm{V}$`,
      },
      {
        id: 'um',
        prompt: 'Mekkora a burkoló kilengése, $U_m$?',
        hints: ['$U_m=mU$, a vivőamplitúdóval szorozz, ne a csúccsal.'],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.625, unit: 'V' }, msg: 'A csúcsértékkel szoroztál ($0{,}25\\cdot2{,}5$). Az $m$ a **vivőamplitúdóhoz** viszonyít: $U_m=mU$.' },
          { when: { kind: 'number', value: 0.25, unit: 'V' }, msg: 'Ez már $U_m/2$, az oldalsáv amplitúdója. Itt a teljes kilengés kell.' },
        ],
        explain: `**Képlet:** $U_m=mU$

**Behelyettesítés:** $m\\mapsto0{,}25$, $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_m=0{,}5\\ \\mathrm{V}$. A burkoló $2\\pm0{,}5$, azaz 1,5…2,5 V között leng.`,
      },
      {
        id: 'oldal_a',
        prompt: 'b) Mekkora egy oldalsáv amplitúdója?',
        hints: ['A burkoló kilengése két oldalsávra oszlik.'],
        expected: { kind: 'number', value: 0.25, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez $U_m$. A spektrumban két oldalsáv van, mindkettő $U_m/2$.' },
        ],
        explain: `**Képlet:** $A_\\text{oldal}=U_m/2$

**Behelyettesítés:** $U_m\\mapsto0{,}5\\ \\mathrm{V}$

**Számolva:** $0{,}25\\ \\mathrm{V}$ a 60 és a 100 kHz-es vonalon; a vivő 80 kHz-en 2 V.`,
      },
      {
        id: 'f_also',
        prompt: 'b) Milyen frekvencián van az alsó oldalsáv?',
        hints: ['$f_v-f_m$'],
        expected: { kind: 'number', value: 60, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 70, unit: 'kHz' }, msg: 'Az oldalsáv $f_v-f_m$-en van, nem $f_v-f_m/2$-n.' },
          { when: { kind: 'number', value: 100, unit: 'kHz' }, msg: 'Ez a felső oldalsáv. Az alsó $80-20$ kHz.' },
        ],
        explain: `**Képlet:** $f_v\\pm f_m$

**Behelyettesítés:** $80\\pm20\\ \\mathrm{kHz}$

**Számolva:** 60 és 100 kHz (0,25 V), közöttük a vivő 80 kHz-en (2 V).`,
      },
      {
        id: 'st',
        prompt: 'b) Írd fel az időfüggvényt számokkal, $t$-t ms-ban véve!',
        hints: ['$s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$', '$U=2$, $U_m=0{,}5$, $f_m=20$, $f_v=80$ (kHz)'],
        expected: { kind: 'formula', expr: '(2 + 0.5*cos(40*pi*t))*cos(160*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(2.5 + 0.625*cos(40*pi*t))*cos(160*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A 2,5 V-os csúcsot vetted vivőamplitúdónak. $U=2{,}5/1{,}25=2\\ \\mathrm{V}$.' },
          { when: { kind: 'formula', expr: '(2 + 0.25*cos(40*pi*t))*cos(160*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A burkolóban a teljes kilengés ($U_m=0{,}5$) áll; az $U_m/2$ csak a spektrumvonal amplitúdója.' },
        ],
        explain: `**Képlet:** $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$

**Behelyettesítés:** $U\\mapsto2$, $U_m\\mapsto0{,}5$ (V), $f_m\\mapsto20$, $f_v\\mapsto80$ (kHz)

**Számolva:** $s(t)=[2+0{,}5\\cos(40\\pi t)]\\cos(160\\pi t)\\ \\mathrm{V}$, $t$ ms-ban.`,
      },
      {
        id: 'periodusok',
        prompt: 'a) Hány vivőperiódus fér egy 50 µs-os moduláló periódusba?',
        hints: ['$T_v=\\frac{1}{80\\,\\mathrm{kHz}}$', '$50\\ \\mu\\mathrm{s}/12{,}5\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az 5 a 100 kHz-es vivőhöz tartozna. Itt $f_v=80$ kHz, $T_v=12{,}5\\ \\mu\\mathrm{s}$.' },
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Fordítva osztottál: $T_m/T_v=f_v/f_m$.' },
        ],
        explain: `**Képlet:** $T_m/T_v=f_v/f_m$

**Behelyettesítés:** $T_m=50\\ \\mu\\mathrm{s}$, $T_v=12{,}5\\ \\mu\\mathrm{s}$

**Számolva:** 4 vivőperiódus.`,
      },
      {
        id: 'burk_min',
        prompt: 'a) Mekkora a burkoló legkisebb értéke a rajzon?',
        hints: ['$U-U_m$'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.875, unit: 'V' }, msg: 'Ez $2{,}5\\cdot(1-m)$: a csúcsból számoltál. A burkoló a vivőamplitúdó körül leng: $U-U_m=2-0{,}5$.' },
          { when: { kind: 'number', value: 1.75, unit: 'V' }, msg: 'Az oldalsáv-amplitúdót ($0{,}25$) vontad le. A burkoló kilengése $U_m=0{,}5\\ \\mathrm{V}$.' },
        ],
        explain: `**Képlet:** $u_{\\min}=U-U_m$

**Behelyettesítés:** $2-0{,}5$

**Számolva:** $1{,}5\\ \\mathrm{V}$. Rajz: szaggatott burkoló 2,5 V → 1,5 V → 2,5 V (25 µs-nál a minimum), alul tükörkép, közé 4 vivőhullám.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| amplitúdók | $U=2\\ \\mathrm{V}$, $U_m=0{,}5\\ \\mathrm{V}$ |
| időfüggvény | $s(t)=[2+0{,}5\\cos(40\\pi t)]\\cos(160\\pi t)\\ \\mathrm{V}$, $t$ ms-ban |
| spektrum | 60 kHz: 0,25 V; 80 kHz: 2 V; 100 kHz: 0,25 V |
| rajz | burkoló 1,5…2,5 V, 50 µs alatt 4 vivőperiódus |

**Csapda:** $U_m=mU$, nem $m\\cdot\\hat s$; az oldalsáv $U_m/2$.`,
  },

  // ------------------------------------------------------------------ 5.
  {
    id: 'tk05_05',
    exam: 'TK 5.5',
    topic: 'tk05',
    title: 'AM-spektrum dBV-ben, oldalsávok teljesítménye',
    statement: `Egy AM-DSB jel spektrumán a vivő 100 kHz-en 3 dBV, a két oldalsáv 80 és 120 kHz-en $-9$ dBV (effektív értékek).

- a) Írja fel a jel időfüggvényét!
- b) Mekkora a modulációs mélység?
- c) Hogyan aránylik az oldalsávok teljesítménye a jel összteljesítményéhez?
- d) Milyen demodulátorral állítható vissza a moduláló jel?`,
    source: 'Tankönyv 5. fejezet, 5. feladat · ALL-IN 20., 23–24. oldal, ai2016_01_05_5, ai2016_06_07_1',
    start: `A dBV **effektív** értéket ad 1 V-hoz viszonyítva, feszültségről lévén szó $20\\lg$-gal. Az időfüggvényben viszont amplitúdó (csúcsérték) áll, ezért a visszafordítás után még $\\sqrt2$-vel szorozni kell.

- Előbb a vivő amplitúdója, aztán az oldalsávé; az oldalsáv a burkoló kilengésének **fele**.
- Az oldalsávok helyéből jön $f_m$, az amplitúdókból $m$.
- c)-hez a vonalak teljesítményét kell összeadni; d)-hez nézd meg, nullát ér-e a burkoló.`,
    steps: [
      {
        id: 'dbv',
        prompt: 'Mit jelent, hogy a vivő 3 dBV?',
        hints: ['A dBV feszültségszint. Teljesítményarányhoz $10\\lg$, feszültségarányhoz $20\\lg$ tartozik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$20\\lg(U_\\mathrm{eff}/1\\ \\mathrm{V})=3$', correct: true },
            { text: '$10\\lg(U_\\mathrm{eff}/1\\ \\mathrm{V})=3$', why: 'Feszültség szintjéhez $20\\lg$ kell (mert $P\\sim U^2$). A $10\\lg$ teljesítményarányhoz tartozik.' },
            { text: '$20\\lg(\\hat U/1\\ \\mathrm{V})=3$', why: 'A feladat kimondja: a dBV-értékek **effektív** értékek. Az amplitúdó ennek $\\sqrt2$-szerese.' },
            { text: '$10\\lg(P/1\\ \\mathrm{mW})=3$', why: 'Ez a dBm definíciója (teljesítményszint 1 mW-hoz). A dBV feszültségszint 1 V-hoz.' },
          ],
        },
        explain: 'A dBV feszültségszint 1 V-hoz: $20\\lg(U_\\mathrm{eff}/1\\ \\mathrm{V})$. Visszafelé $U_\\mathrm{eff}=10^{L/20}$ V, és szinusznál $\\hat U=\\sqrt2\\,U_\\mathrm{eff}$.',
      },
      {
        id: 'u',
        prompt: 'Mekkora a vivő amplitúdója (csúcsértéke), $U$?',
        hints: ['$U_\\mathrm{eff}=10^{3/20}\\ \\mathrm{V}$', 'Aztán $\\times\\sqrt2$.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.4125, unit: 'V' }, msg: 'Ez az **effektív** érték. Az időfüggvénybe amplitúdó kell: $\\times\\sqrt2$.' },
          { when: { kind: 'number', value: 2.822, unit: 'V' }, msg: '$10\\lg$-gal fordítottál vissza. Feszültségszintnél $10^{L/20}$ a helyes.' },
        ],
        explain: `**Képlet:** $U=\\sqrt2\\cdot10^{L/20}\\ \\mathrm{V}$

**Behelyettesítés:** $L\\mapsto3\\ \\mathrm{dBV}$

**Számolva:** $U=1{,}41\\cdot1{,}41\\approx2{,}0\\ \\mathrm{V}$`,
      },
      {
        id: 'oldal',
        prompt: 'Mekkora egy oldalsáv amplitúdója?',
        hints: ['$10^{-9/20}\\ \\mathrm{V}$ effektív érték, utána $\\times\\sqrt2$.'],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.3548, unit: 'V' }, msg: 'Ez az effektív érték. Amplitúdóhoz $\\times\\sqrt2$.' },
          { when: { kind: 'number', value: 0.1774, unit: 'V' }, msg: 'Negatív dBV-nél is $10^{L/20}$, és nem kell felezni: a dBV-érték már egy vonalé.' },
        ],
        explain: `**Képlet:** $\\dfrac{U_m}{2}=\\sqrt2\\cdot10^{L/20}\\ \\mathrm{V}$

**Behelyettesítés:** $L\\mapsto-9\\ \\mathrm{dBV}$

**Számolva:** $0{,}355\\cdot1{,}41\\approx0{,}5\\ \\mathrm{V}$, így a burkoló kilengése $U_m=1\\ \\mathrm{V}$.`,
      },
      {
        id: 'm',
        prompt: 'b) Mekkora a modulációs mélység, $m$?',
        hints: ['$m=U_m/U$, és $U_m$ az oldalsáv-amplitúdó **kétszerese**.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Az oldalsáv amplitúdóját osztottad $U$-val. Az oldalsáv $U_m/2$, tehát $m=2\\cdot0{,}5/2$.' },
          { when: { kind: 'number', value: 0.0625, unit: '' }, msg: 'Teljesítményeket osztottál. Az $m$ amplitúdóarány: $U_m/U$.' },
        ],
        explain: `**Képlet:** $m=\\dfrac{U_m}{U}=\\dfrac{2A_\\text{oldal}}{U}$

**Behelyettesítés:** $A_\\text{oldal}\\mapsto0{,}5\\ \\mathrm{V}$, $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $m=1/2=0{,}5$`,
      },
      {
        id: 'st',
        prompt: 'a) Írd fel az időfüggvényt számokkal, $t$-t ms-ban véve!',
        hints: ['Az oldalsávok $100\\pm20$ kHz-en vannak, tehát $f_m=20$ kHz.', '$U=2$, $U_m=1$ V'],
        expected: { kind: 'formula', expr: '(2 + cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(2 + 0.5*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A burkolóba $U_m=1\\ \\mathrm{V}$ kell, nem az oldalsáv $0{,}5$ V-os amplitúdója.' },
          { when: { kind: 'formula', expr: '(1.4125 + 0.7071*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }, msg: 'Effektív értékekkel írtad fel. Az időfüggvényben amplitúdók állnak ($\\times\\sqrt2$).' },
        ],
        explain: `**Képlet:** $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$

**Behelyettesítés:** $U\\mapsto2$, $U_m\\mapsto1$ (V), $f_m\\mapsto20$, $f_v\\mapsto100$ (kHz)

**Számolva:** $s(t)=[2+\\cos(40\\pi t)]\\cos(200\\pi t)\\ \\mathrm{V}$, $t$ ms-ban.`,
      },
      {
        id: 'arany',
        prompt: 'c) Mekkora az oldalsávok (együttes) teljesítményének aránya a teljes teljesítményhez?',
        hints: ['Vonalanként $A^2/2$ (1 Ω-on).', 'Vivő $2^2/2=2$ W, oldalsávok együtt $2\\cdot0{,}5^2/2$.'],
        expected: { kind: 'number', value: 0.11111, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.125, unit: '' }, msg: 'Ez az oldalsávok és a **vivő** aránya ($0{,}25/2$). A kérdés az összteljesítményhez viszonyít: $0{,}25/2{,}25$.' },
          { when: { kind: 'number', value: 0.05556, unit: '' }, msg: 'Csak egy oldalsávot vettél. Mindkettő viszi az információt: $2\\cdot0{,}125=0{,}25\\ \\mathrm{W}$.' },
        ],
        explain: `**Képlet:** $\\dfrac{P_\\text{oldal}}{P}=\\dfrac{2\\cdot A_\\text{oldal}^2/2}{U^2/2+2\\cdot A_\\text{oldal}^2/2}=\\dfrac{m^2}{C^2+m^2}$ ($C=\\sqrt2$)

**Behelyettesítés:** $\\dfrac{0{,}25}{2+0{,}25}$

**Számolva:** $1/9\\approx11\\,\\%$. A teljesítmény kilenctizede a vivőben „ül”, ami nem visz információt.`,
      },
      {
        id: 'demod',
        prompt: 'd) Milyen demodulátor használható?',
        hints: ['Ér-e nullát a burkoló? $U-U_m=?$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Burkolódemodulátor (dióda + RC)', correct: true },
            { text: 'Csak koherens (szorzós) demodulátor', why: 'Koherens demodulátor is működne, de nem szükséges: $m=0{,}5<1$, a burkoló 1…3 V, sosem nulla, a moduláló jel egyszerű csúcsegyenirányítóval visszanyerhető.' },
            { text: 'Frekvenciadiszkriminátor', why: 'Ez FM-hez való. AM-nél az információ az amplitúdóban (a burkolóban) van.' },
            { text: 'Négyzetes detektor és deriváló', why: 'A deriválás FM-demodulátor eleme. AM-nél a burkolót kell kiolvasni.' },
          ],
        },
        explain: '$m=0{,}5<1$, ezért a burkoló ($1\\ldots3\\ \\mathrm{V}$) sosem éri el a nullát és nem hajlik vissza: burkolódemodulátor (dióda + RC) elég.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| amplitúdók | $U=\\sqrt2\\cdot10^{3/20}\\approx2\\ \\mathrm{V}$, oldalsáv $\\approx0{,}5\\ \\mathrm{V}$ |
| a) | $s(t)=[2+\\cos(40\\pi t)]\\cos(200\\pi t)\\ \\mathrm{V}$, $t$ ms-ban |
| b) | $m=0{,}5$ |
| c) | $P_\\text{oldal}/P=1/9\\approx11\\,\\%$ |
| d) | burkolódemodulátor |

**Csapdák:** dBV-nél $20\\lg$ és effektív érték, tehát $\\times\\sqrt2$; az oldalsáv $U_m/2$; az arány az összteljesítményhez, nem a vivőhöz mért.`,
  },

  // ------------------------------------------------------------------ 6.
  {
    id: 'tk05_06',
    exam: 'TK 5.6',
    topic: 'tk05',
    title: 'Oszcilloszkópos AM: 12 V csúcstól csúcsig',
    statement: `AM-DSB moduláció oszcilloszkópon. A képernyőn (mindkét csatornán 2 V/osztás, 100 µs/osztás) az egyik csatornán egy szinusz, a másikon egy AM-jel látható. Mérések: Pk-Pk(1) = 12,00 V, Pk-Pk(2) = 4,00 V, Freq(2) = 2,500 kHz. A moduláló jel egy periódusa 4 osztás, a modulált jelen egy osztáson belül 5 csúcs van. (A képről: a modulált jel burkolója 6 V és 2 V között mozog.)

- a) Melyik a moduláló és melyik a modulált jel?
- b) Mekkora a modulációs mélység?
- c) Mekkora az átlagteljesítmény?
- d) Mekkora a vivő és a moduláló jel frekvenciája?
- e) Milyen demodulátor használható?`,
    source: 'Tankönyv 5. fejezet, 6. feladat · ALL-IN 49–51., 86–87. oldal, ai2016_01_12_4 (és 5-ösöm 5–6. oldal)',
    start: `Itt nincs képlet a kezedben, mindent a képernyőről olvasol le. A modulált jel burkolójának **legnagyobb és legkisebb** értékéből jön a középérték ($U$) és a kilengés ($U_m$): $U=(u_{\\max}+u_{\\min})/2$, $U_m=(u_{\\max}-u_{\\min})/2$.

- A Pk-Pk a csúcstól csúcsig érték, a csúcsérték ennek a fele.
- A teljesítményhez a három spektrumvonal kell.
- A frekvenciákhoz a periódusidőket az időalapból (100 µs/osztás) számold.`,
    steps: [
      {
        id: 'melyik',
        prompt: 'a) Melyik csatornán van a moduláló jel?',
        hints: ['A moduláló jel állandó amplitúdójú, lassú szinusz; a modulált jel burkolója ezt követi.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 2. csatornán (4 V pk-pk, 2,5 kHz)', correct: true },
            { text: 'Az 1. csatornán (12 V pk-pk)', why: 'Az 1. csatorna jelének amplitúdója változik (a burkoló 2 és 6 V között): ez a modulált jel.' },
            { text: 'Mindkettő modulált, csak más mélységgel', why: 'A 2. csatorna állandó amplitúdójú szinusz, ennek nincs burkolóváltozása. Ez a moduláló.' },
          ],
        },
        explain: 'A 2. csatorna állandó amplitúdójú, 2,5 kHz-es szinusz: ez a moduláló. Az 1. csatorna gyors rezgés, aminek a burkolója a 2. csatorna ütemében változik: ez a modulált jel.',
      },
      {
        id: 'u',
        prompt: 'b) Mekkora a vivő amplitúdója (a burkoló középértéke), $U$?',
        hints: ['A burkoló 6 V és 2 V között mozog.', '$U=(u_{\\max}+u_{\\min})/2$'],
        expected: { kind: 'number', value: 4, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'A 6 V a burkoló **maximuma** (a csúcsérték). A vivőamplitúdó a burkoló középértéke: $(6+2)/2$.' },
          { when: { kind: 'number', value: 12, unit: 'V' }, msg: 'A 12 V csúcstól csúcsig mért érték, a csúcs ennek a fele. A vivőamplitúdó a burkoló középértéke.' },
        ],
        explain: `**Képlet:** $U=\\dfrac{u_{\\max}+u_{\\min}}{2}$

**Behelyettesítés:** $u_{\\max}\\mapsto6\\ \\mathrm{V}$, $u_{\\min}\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U=4\\ \\mathrm{V}$, és $U_m=(6-2)/2=2\\ \\mathrm{V}$ (egyezik a moduláló jel amplitúdójával: $4/2$).`,
      },
      {
        id: 'm',
        prompt: 'b) Mekkora a modulációs mélység?',
        hints: ['$m=U_m/U$, $U_m=(6-2)/2$.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'A csúcsértékhez (6 V) viszonyítottál. Az $m$ a vivőamplitúdóhoz mér: $U_m/U=2/4$.' },
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'A moduláló csúcstól csúcsig értékét (4 V) osztottad a 6 V-tal. $m=U_m/U=2/4$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A moduláló 4 V-os pk-pk értékét osztottad $U=4$-gyel. A kilengés a pk-pk fele, 2 V.' },
        ],
        explain: `**Képlet:** $m=\\dfrac{U_m}{U}$

**Behelyettesítés:** $U_m\\mapsto2\\ \\mathrm{V}$, $U\\mapsto4\\ \\mathrm{V}$

**Számolva:** $m=0{,}5$`,
      },
      {
        id: 'p',
        prompt: 'c) Mekkora az átlagteljesítmény (1 Ω-on)?',
        hints: ['Három vonal: vivő $U$, oldalsávok $U_m/2$.', '$P=U^2/2+2\\cdot(U_m/2)^2/2$'],
        expected: { kind: 'number', value: 9, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'W' }, msg: 'Ez csak a vivő teljesítménye. Az oldalsávok is hozzájárulnak: $2\\cdot1^2/2=1\\ \\mathrm{W}$.' },
          { when: { kind: 'number', value: 12, unit: 'W' }, msg: 'Az oldalsávok amplitúdója $U_m/2=1\\ \\mathrm{V}$, nem $U_m=2\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: 18, unit: 'W' }, msg: 'Szinusz teljesítménye $A^2/2$; a $/2$ kimaradt.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{U^2}{2}+2\\cdot\\dfrac{(U_m/2)^2}{2}$

**Behelyettesítés:** $U\\mapsto4\\ \\mathrm{V}$, $U_m/2\\mapsto1\\ \\mathrm{V}$

**Számolva:** $P=8+0{,}5+0{,}5=9\\ \\mathrm{W}$. Csúcstényező ellenőrzésnek: $6/\\sqrt9=2$.`,
      },
      {
        id: 'fm',
        prompt: 'd) Mekkora a moduláló jel frekvenciája?',
        hints: ['Egy periódus 4 osztás, egy osztás 100 µs.'],
        expected: { kind: 'number', value: 2.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Egy osztást vettél periódusnak. A moduláló periódusa 4 osztás: $400\\ \\mu\\mathrm{s}$.' },
        ],
        explain: `**Képlet:** $f_m=1/T_m$

**Behelyettesítés:** $T_m\\mapsto4\\cdot100\\ \\mu\\mathrm{s}=400\\ \\mu\\mathrm{s}$

**Számolva:** $f_m=2{,}5\\ \\mathrm{kHz}$, egyezik a Freq(2) méréssel.`,
      },
      {
        id: 'fv',
        prompt: 'd) Mekkora a vivőfrekvencia?',
        hints: ['Egy osztáson (100 µs) belül 5 csúcs: ennyi vivőperiódus.', '$T_v=100\\ \\mu\\mathrm{s}/5$'],
        expected: { kind: 'number', value: 50, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'Szoroztál osztás helyett: 5 periódus fér **egy** osztásba, tehát $T_v=100/5=20\\ \\mu\\mathrm{s}$.' },
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Egy osztásra egy periódust vettél; abban 5 csúcs van.' },
        ],
        explain: `**Képlet:** $f_v=1/T_v$

**Behelyettesítés:** $T_v\\mapsto100\\ \\mu\\mathrm{s}/5=20\\ \\mu\\mathrm{s}$

**Számolva:** $f_v=50\\ \\mathrm{kHz}$. A spektrum: 47,5 kHz (1 V), 50 kHz (4 V), 52,5 kHz (1 V).`,
      },
      {
        id: 'demod',
        prompt: 'e) Milyen demodulátor használható?',
        hints: ['$m<1$? Ér-e nullát a burkoló?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Burkolódemodulátor, $20\\ \\mu\\mathrm{s}\\ll RC\\ll400\\ \\mu\\mathrm{s}$', correct: true },
            { text: 'Burkolódemodulátor, $RC\\gg400\\ \\mu\\mathrm{s}$', why: 'Túl nagy időállandóval a kondenzátor nem tudja követni a burkoló csökkenését. $RC$ a moduláló periódusnál jóval kisebb legyen.' },
            { text: 'Csak PLL-es demodulátor', why: 'A PLL FM/PM-hez való. Itt $m=0{,}5<1$, a burkoló sosem nulla, a burkolódetektor elég.' },
            { text: 'Burkolódemodulátor, $RC\\ll20\\ \\mu\\mathrm{s}$', why: 'Ilyen kis időállandónál a kimenet a vivőt is követi (nem simít). $RC$ a vivőperiódusnál jóval nagyobb legyen.' },
          ],
        },
        explain: '$m=0{,}5<1$, a burkoló 2…6 V között mozog: burkolódemodulátor (dióda + RC). Az $RC$ a vivőperiódust (20 µs) simítsa ki, de a moduláló periódust (400 µs) kövesse. Koherens demodulátor is jó, de vivőszinkron kell hozzá.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | 2. csatorna a moduláló, 1. a modulált |
| b) | $U=4\\ \\mathrm{V}$, $U_m=2\\ \\mathrm{V}$, $m=0{,}5$ |
| c) | $P=9\\ \\mathrm{W}$ (1 Ω) |
| d) | $f_m=2{,}5\\ \\mathrm{kHz}$, $f_v=50\\ \\mathrm{kHz}$ |
| e) | burkolódemodulátor |

**Csapdák:** a 12 V csúcstól csúcsig érték; $U$ a burkoló középértéke, nem a csúcsa; a teljesítmény mindhárom vonalé.`,
  },

  // ------------------------------------------------------------------ 7.
  {
    id: 'tk05_07',
    exam: 'TK 5.7',
    topic: 'tk05',
    title: 'Oszcilloszkópos AM, RMS-értékkel',
    statement: `Az oszcilloszkópon AM-DSB jel látható (1 V/osztás, 20 µs/osztás). A műszer mérései: Avg(1) = 8 mV, RMS(1) = 1,500 V, Pk-Pk(1) = 5,91 V. A moduláló jel egy periódusa 2,5 osztás, ez alatt 5 vivőperiódus látható.

- a) $f_c$, $f_m$ = ?
- b) Mekkora a modulációs mélység?`,
    source: 'Tankönyv 5. fejezet, 7. feladat · ALL-IN 63–64. oldal, ai2014_12_22_2',
    start: `A frekvenciák a képernyőről jönnek (időalap × osztás). A modulációs mélységhez két ismeretlen kell, $U$ és $U_m$, ezért **két egyenlet**: a csúcsérték ($\\approx$ Pk-Pk/2) és a teljesítmény ($\\mathrm{RMS}^2$, 1 Ω-on), mindkettő felírható $U$-val és $U_m$-mel.

- a) Előbb $T_m$, abból $f_m$; a vivő 5-ször gyorsabb.
- b) $U+U_m\\approx3$, $P=U^2/2+U_m^2/4$; behelyettesítéssel egyismeretlenes egyenlet.`,
    steps: [
      {
        id: 'fm',
        prompt: 'a) Mekkora a moduláló jel frekvenciája, $f_m$?',
        hints: ['$T_m=2{,}5\\cdot20\\ \\mu\\mathrm{s}$'],
        expected: { kind: 'number', value: 20, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'kHz' }, msg: 'Egy osztást (20 µs) vettél periódusnak. A moduláló periódusa 2,5 osztás.' },
        ],
        explain: `**Képlet:** $f_m=1/T_m$

**Behelyettesítés:** $T_m\\mapsto2{,}5\\cdot20\\ \\mu\\mathrm{s}=50\\ \\mu\\mathrm{s}$

**Számolva:** $f_m=20\\ \\mathrm{kHz}$`,
      },
      {
        id: 'fc',
        prompt: 'a) Mekkora a vivőfrekvencia, $f_c$?',
        hints: ['Egy moduláló periódus alatt 5 vivőperiódus van.'],
        expected: { kind: 'number', value: 100, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Osztottál szorzás helyett. A vivő a gyorsabb: $f_c=5f_m$.' },
        ],
        explain: `**Képlet:** $f_c=5f_m$

**Behelyettesítés:** $f_m\\mapsto20\\ \\mathrm{kHz}$

**Számolva:** $f_c=100\\ \\mathrm{kHz}$ ($T_v=10\\ \\mu\\mathrm{s}$)`,
      },
      {
        id: 'p',
        prompt: 'b) Mekkora a jel átlagteljesítménye 1 Ω-on a műszer RMS-értékéből?',
        hints: ['$P=U_\\mathrm{eff}^2/R$'],
        expected: { kind: 'number', value: 2.25, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'W' }, msg: 'Az effektív értéket négyzetre kell emelni: $P=U_\\mathrm{eff}^2/R$.' },
          { when: { kind: 'number', value: 1.125, unit: 'W' }, msg: 'Az RMS már effektív érték, nem kell még 2-vel osztani: $P=1{,}5^2$.' },
        ],
        explain: `**Képlet:** $P=U_\\mathrm{eff}^2/R$

**Behelyettesítés:** $U_\\mathrm{eff}\\mapsto1{,}5\\ \\mathrm{V}$, $R\\mapsto1\\ \\Omega$

**Számolva:** $P=2{,}25\\ \\mathrm{W}$`,
      },
      {
        id: 'p_kepl',
        prompt: 'b) Írd fel az AM-jel teljesítményét $U$-val és $U_m$-mel (1 Ω-on; írd `U`, `U_m`)!',
        hints: ['Vivő: $U^2/2$. Két oldalsáv, mindkettő $U_m/2$ amplitúdójú.'],
        expected: { kind: 'formula', expr: 'U^2/2 + U_m^2/4', vars: { U: [1, 5], U_m: [0.1, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'U^2/2 + U_m^2/2', vars: { U: [1, 5], U_m: [0.1, 1] } }, msg: 'Az oldalsávok amplitúdója $U_m/2$, így együttes teljesítményük $2\\cdot(U_m/2)^2/2=U_m^2/4$.' },
          { when: { kind: 'formula', expr: 'U^2/2 + U_m^2/8', vars: { U: [1, 5], U_m: [0.1, 1] } }, msg: 'Csak egy oldalsávot vettél. Kettő van: $2\\cdot U_m^2/8$.' },
        ],
        explain: '$P=\\dfrac{U^2}{2}+2\\cdot\\dfrac{(U_m/2)^2}{2}=\\dfrac{U^2}{2}+\\dfrac{U_m^2}{4}$. A második egyenlet a csúcsértékből: $U+U_m\\approx5{,}91/2\\approx3\\ \\mathrm{V}$.',
      },
      {
        id: 'u',
        prompt: 'b) Oldd meg az $U+U_m=3$, $U^2/2+U_m^2/4=2{,}25$ egyenletrendszert! Mekkora $U$?',
        hints: ['$U_m=3-U$ helyettesítés, és szorozd végig 4-gyel.', '$2U^2+(3-U)^2=9\\Rightarrow3U^2-6U=0$'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'A 3 V a csúcsérték ($U+U_m$). Ha $U=3$ lenne, $U_m=0$, és a jel nem lenne modulált.' },
          { when: { kind: 'number', value: 0, unit: 'V' }, msg: 'Az $U=0$ a másodfokú egyenlet másik gyöke, fizikailag nem értelmes (akkor $U_m=3$, $m=\\infty$).' },
        ],
        explain: `**Képlet:** $U_m=3-U$, $\\ 2U^2+(3-U)^2=9$

**Behelyettesítés:** $3U^2-6U=0\\Rightarrow U(U-2)=0$

**Számolva:** $U=2\\ \\mathrm{V}$, $U_m=1\\ \\mathrm{V}$. Ellenőrzés: $\\sqrt{2^2/2+1^2/4}=1{,}5\\ \\mathrm{V}$, egyezik a műszerrel.`,
      },
      {
        id: 'm',
        prompt: 'b) Mekkora a modulációs mélység?',
        hints: ['$m=U_m/U$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'A csúcsértékhez (3 V) viszonyítottál. $m=U_m/U=1/2$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Fordítva osztottál: $m=U_m/U$, nem $U/U_m$.' },
        ],
        explain: `**Képlet:** $m=U_m/U$

**Behelyettesítés:** $U_m\\mapsto1\\ \\mathrm{V}$, $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $m=0{,}5$`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $f_m=20\\ \\mathrm{kHz}$, $f_c=100\\ \\mathrm{kHz}$ |
| b) | $U=2\\ \\mathrm{V}$, $U_m=1\\ \\mathrm{V}$, $m=0{,}5$ |

**Kulcs:** két ismeretlenhez két mérés kell: a csúcs ($U+U_m\\approx3$) és az RMS ($P=U^2/2+U_m^2/4=2{,}25$). Az Avg ≈ 0 csak azt mutatja, hogy nincs egyenszint.`,
  },

  // ------------------------------------------------------------------ 8.
  {
    id: 'tk05_08',
    exam: 'TK 5.8',
    topic: 'tk05',
    title: 'Kéthangos AM, 30 %',
    statement: `Adott $x(t)=0{,}1\\cos(2\\pi f_1t)+0{,}5\\cos(2\\pi f_2t)$ és $s(t)=A\\,(U_0+x(t))\\cos(2\\pi Ft)$, ahol $f_1=1$ kHz, $f_2=2$ kHz, $F=900$ kHz, $U_0=2$ V, $A=100$ V.

- a) Milyen fajta a moduláció?
- b) Mekkora a modulációs mélység?
- c) Mely frekvenciákon nem nulla a teljesítmény?`,
    source: 'Tankönyv 5. fejezet, 8. feladat · ALL-IN 110. oldal, aiD_5_6 (beugró)',
    start: `Nézd meg a szerkezetet: (állandó + moduláló jel) × koszinusz. Ez AM vivővel. Több hangnál a modulációs mélység $m=\\max|x(t)|/U_0$, vagyis azt kell megkeresni, mekkorára nő a két hang **összege** a legrosszabb pillanatban.

- b) Mikor 1 mindkét koszinusz egyszerre?
- c) Minden hang külön oldalsávpárt ad a vivő körül.`,
    steps: [
      {
        id: 'fajta',
        prompt: 'a) Milyen fajta a moduláció?',
        hints: ['A szorzóban van egyenszint ($U_0$) is.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'AM-DSB vivővel', correct: true },
            { text: 'AM-DSB-SC (vivő nélküli)', why: 'Vivő nélküli AM-nél a koszinuszt csak $x(t)$ szorozná. Itt $U_0+x(t)$ áll: az $U_0$ adja a vivőt.' },
            { text: 'Frekvenciamoduláció', why: 'FM-nél a moduláló a koszinusz **argumentumában** állna. Itt az amplitúdót változtatja.' },
            { text: 'SSB (egy oldalsáv)', why: 'Az $(U_0+x)\\cos$ szorzat mindkét oldalsávot előállítja; SSB-hez szűrés vagy fázistolás kellene.' },
          ],
        },
        explain: 'Az alak $[\\text{állandó}+x(t)]\\cdot\\cos(2\\pi Ft)$: kétoldalsávos AM vivővel. Az $A=100$ csak skálázza a jelet, a mélységet nem befolyásolja.',
      },
      {
        id: 'xmax',
        prompt: 'b) Mekkora $\\max|x(t)|$?',
        hints: ['$t=0$-ban mindkét koszinusz 1.'],
        expected: { kind: 'number', value: 0.6, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Csak a nagyobbik hangot vetted. A két koszinusz $t=0$-ban egyszerre 1, ezért a csúcsok összeadódnak.' },
          { when: { kind: 'number', value: 0.4, unit: 'V' }, msg: 'Kivontad a két amplitúdót. $t=0$-ban mindkét tag pozitív maximumán van: $0{,}1+0{,}5$.' },
          { when: { kind: 'number', value: 0.5099, unit: 'V' }, msg: 'Négyzetesen adtad össze; az a teljesítményekhez való. A pillanatértékek maximuma $t=0$-ban $0{,}1+0{,}5$.' },
        ],
        explain: `**Képlet:** $\\max|x|=x(0)$

**Behelyettesítés:** $x(0)=0{,}1\\cos0+0{,}5\\cos0$

**Számolva:** $0{,}6\\ \\mathrm{V}$`,
      },
      {
        id: 'm',
        prompt: 'b) Mekkora a modulációs mélység?',
        hints: ['$m=\\max|x|/U_0$'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Csak a 0,5-ös hangot vetted. $m=\\max|x|/U_0=0{,}6/2$.' },
          { when: { kind: 'number', value: 0.006, unit: '' }, msg: 'Az $A=100$-zal osztottál. Az $A$ az egész jelet skálázza; a mélység $x$ és $U_0$ aránya.' },
          { when: { kind: 'number', value: 0.3, unit: '%' }, msg: 'Az $m=0{,}3$ százalékban 30 %, nem 0,3 %.' },
        ],
        explain: `**Képlet:** $m=\\dfrac{\\max|x(t)|}{U_0}$

**Behelyettesítés:** $\\max|x|\\mapsto0{,}6$, $U_0\\mapsto2$

**Számolva:** $m=0{,}3=30\\,\\%$`,
      },
      {
        id: 'vonalak',
        prompt: 'c) Hány spektrumvonalon nem nulla a teljesítmény?',
        hints: ['Vivő, és minden moduláló hang két oldalsávot ad.'],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Kimaradt a vivő: az $U_0$ miatt $F$-en is van vonal.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Minden hang **két** oldalsávot ad ($F\\pm f_i$), így $1+2\\cdot2$ vonal van.' },
        ],
        explain: '$F$, $F\\pm f_1$, $F\\pm f_2$: összesen $1+2\\cdot2=5$ vonal.',
      },
      {
        id: 'f_min',
        prompt: 'c) Melyik a legalacsonyabb frekvencia, amelyen van teljesítmény?',
        hints: ['$F-f_2$'],
        expected: { kind: 'number', value: 898, unit: 'kHz', tol: 0.0003 },
        mistakes: [
          { when: { kind: 'number', value: 899, unit: 'kHz' }, msg: 'Ez $F-f_1$. A 2 kHz-es hang oldalsávja van messzebb: $900-2$.' },
          { when: { kind: 'number', value: 1, unit: 'kHz' }, msg: 'A moduláló hangok önmagukban nem jelennek meg a kimeneten; a szorzás a vivő köré tolja őket.' },
        ],
        explain: `**Képlet:** $F\\pm f_1,\\ F\\pm f_2$

**Behelyettesítés:** $900\\pm1$, $900\\pm2$ kHz

**Számolva:** 898, 899, 900, 901, 902 kHz.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | AM-DSB vivővel |
| b) | $m=0{,}6/2=30\\,\\%$ |
| c) | 898, 899, 900, 901, 902 kHz |

**Csapda:** több hangnál a csúcsok összeadódnak ($t=0$-ban), $m=\\max|x|/U_0$; az $A$ szorzó nem számít bele.`,
  },

  // ------------------------------------------------------------------ 9.
  {
    id: 'tk05_09',
    exam: 'TK 5.9',
    topic: 'tk05',
    title: 'Kéthangos AM 50 Ω-on',
    statement: `Egy illesztett lezárású AM-DSB modulátor kimenete $s(t)=A\\,[2+x(t)]\\cos(2\\pi Ft)$, a bemeneten $x(t)=0{,}1\\sin(2\\pi f_1t)+\\cos(2\\pi f_2t)$, a kimeneten $R$ ellenállás ($f_1=1$ kHz, $f_2=2$ kHz, $F=900$ kHz, $A=100$ V, $R=50\\ \\Omega$).

- a) Mekkora a modulációs mélység?
- b) Milyen frekvenciák jelennek meg a terhelésen, és mekkora a teljesítményük?
- c) Mekkora az oldalsávok teljesítményének aránya az összteljesítményhez?
- d) Mekkora a minimális és
- e) a maximális pillanatnyi teljesítmény?`,
    source: 'Tankönyv 5. fejezet, 9. feladat · ALL-IN 111–112. oldal, aiD_5_17 (hivatalos megoldás)',
    start: `A burkoló $100\\,[2+x(t)]$ V, középértéke 200 V. A mélységhez $\\max|x|$ kell, de vigyázz: itt egy **szinusz** és egy **koszinusz** adódik össze, nem $t=0$-ban van a szélsőérték. Keresd meg, mikor $-1$ mindkettő egyszerre.

- b) Vonalanként $A^2/(2R)$, az oldalsáv amplitúdója a hang amplitúdójának fele (×100).
- d), e) A hivatalos megoldás a **burkoló** szélső értékéből számol $u^2/R$-rel.`,
    steps: [
      {
        id: 'xmax',
        prompt: 'a) Mekkora $\\max|x(t)|$?',
        hints: ['A legnagyobb abszolút érték a negatív oldalon van: kell olyan $t$, ahol $\\sin=-1$ és $\\cos=-1$ egyszerre.', '$t=0{,}75$ ms: $\\sin(1{,}5\\pi)=-1$, $\\cos(3\\pi)=-1$.'],
        expected: { kind: 'number', value: 1.1, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'V' }, msg: 'A pozitív oldalon a két tag nem lehet egyszerre maximális, ott tényleg csak kb. 1,001 jön ki. A negatív oldalon viszont $t=0{,}75$ ms-ban mindkettő $-1$: $|x|=1{,}1$.' },
          { when: { kind: 'number', value: 0.9, unit: 'V' }, msg: 'Kivontad a két amplitúdót. Van olyan pillanat ($t=0{,}75$ ms), amikor mindkét tag $-1$-szeres.' },
        ],
        explain: `**Képlet:** $\\max|x|=|x(0{,}75\\ \\mathrm{ms})|$

**Behelyettesítés:** $0{,}1\\sin(1{,}5\\pi)+\\cos(3\\pi)=-0{,}1-1$

**Számolva:** $|x|=1{,}1$`,
      },
      {
        id: 'm',
        prompt: 'a) Mekkora a modulációs mélység?',
        hints: ['$m=\\max|x|/2$'],
        expected: { kind: 'number', value: 0.55, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'A pozitív maximumból (≈1) számoltál. A legnagyobb **abszolút** érték a negatív oldalon van: 1,1.' },
        ],
        explain: `**Képlet:** $m=\\max|x|/U_0$

**Behelyettesítés:** $1{,}1/2$

**Számolva:** $m=0{,}55=55\\,\\%$`,
      },
      {
        id: 'p_viv',
        prompt: 'b) Mekkora a vivő (900 kHz) teljesítménye az 50 Ω-os terhelésen?',
        hints: ['Vivőamplitúdó: $100\\cdot2=200\\ \\mathrm{V}$.', '$P=A^2/(2R)$'],
        expected: { kind: 'number', value: 400, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 800, unit: 'W' }, msg: 'Amplitúdóval számoltál, de a $/2$ kimaradt: $P=\\hat U^2/(2R)$.' },
          { when: { kind: 'number', value: 20000, unit: 'W' }, msg: '1 Ω-ra számoltál ($200^2/2$). Itt $R=50\\ \\Omega$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{\\hat U^2}{2R}$

**Behelyettesítés:** $\\hat U\\mapsto200\\ \\mathrm{V}$, $R\\mapsto50\\ \\Omega$

**Számolva:** $P=40\\,000/100=400\\ \\mathrm{W}$`,
      },
      {
        id: 'p_cos',
        prompt: 'b) Mekkora egy oldalsáv teljesítménye a 898 (és 902) kHz-es vonalon?',
        hints: ['A $\\cos(2\\pi f_2t)$ tag amplitúdója 1, az oldalsávé ennek fele, ×100.', '$\\hat U=50\\ \\mathrm{V}$'],
        expected: { kind: 'number', value: 25, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'W' }, msg: 'A 100 V-ot vetted oldalsáv-amplitúdónak. A szorzás kettéosztja: $100\\cdot1/2=50\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: 50, unit: 'W' }, msg: 'A $/2$ kimaradt: $P=50^2/(2\\cdot50)$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{\\hat U^2}{2R}$

**Behelyettesítés:** $\\hat U\\mapsto100\\cdot\\tfrac12=50\\ \\mathrm{V}$

**Számolva:** $P=2500/100=25\\ \\mathrm{W}$ mindkét vonalon.`,
      },
      {
        id: 'p_sin',
        prompt: 'b) Mekkora egy oldalsáv teljesítménye a 899 (és 901) kHz-es vonalon?',
        hints: ['A szinuszos tag amplitúdója 0,1, az oldalsávé $100\\cdot0{,}1/2=5\\ \\mathrm{V}$.'],
        expected: { kind: 'number', value: 0.25, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'W' }, msg: 'A felezés kimaradt: az oldalsáv amplitúdója $100\\cdot0{,}1/2=5\\ \\mathrm{V}$, nem 10 V.' },
          { when: { kind: 'number', value: 0.5, unit: 'W' }, msg: 'A $/2$ kimaradt a teljesítményből: $5^2/(2\\cdot50)$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{\\hat U^2}{2R}$

**Behelyettesítés:** $\\hat U\\mapsto5\\ \\mathrm{V}$

**Számolva:** $P=25/100=0{,}25\\ \\mathrm{W}$. A sin és cos fázisa nem számít a teljesítménybe.`,
      },
      {
        id: 'arany',
        prompt: 'c) Mekkora az oldalsávok teljesítményének aránya az összteljesítményhez?',
        hints: ['Oldalsávok: $2\\cdot25+2\\cdot0{,}25$.', 'Összes: $400+50{,}5$.'],
        expected: { kind: 'number', value: 0.1121, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.12625, unit: '' }, msg: 'A vivőhöz viszonyítottál ($50{,}5/400$). A kérdés az összteljesítményhez: $50{,}5/450{,}5$.' },
          { when: { kind: 'number', value: 0.05605, unit: '' }, msg: 'Csak az egyik oldal vonalait vetted. Mind a négy oldalsáv számít.' },
        ],
        explain: `**Képlet:** $\\dfrac{P_\\text{oldal}}{P}=\\dfrac{\\sum P_\\text{oldalsáv}}{P_\\text{vivő}+\\sum P_\\text{oldalsáv}}$

**Behelyettesítés:** $\\dfrac{50+0{,}5}{400+50{,}5}$

**Számolva:** $50{,}5/450{,}5=11{,}21\\,\\%$`,
      },
      {
        id: 'pmin',
        prompt: 'd) Mekkora a legkisebb pillanatnyi teljesítmény (a burkoló minimumánál, $u^2/R$)?',
        hints: ['A burkoló minimuma: $100\\,(2-1{,}1)$.', '$P_{\\min}=u_{\\min}^2/R$'],
        expected: { kind: 'number', value: 162, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 200, unit: 'W' }, msg: '$x_{\\min}=-1$-gyel számoltál. A minimum $-1{,}1$ (a) rész), így $u_{\\min}=90\\ \\mathrm{V}$.' },
          { when: { kind: 'number', value: 81, unit: 'W' }, msg: 'Pillanatnyi teljesítménynél nincs $/2$: $P=u^2/R$ (a $/2$ az átlagolásból jön).' },
        ],
        explain: `**Képlet:** $P_{\\min}=\\dfrac{u_{\\min}^2}{R}$, $u_{\\min}=A(2+x_{\\min})$

**Behelyettesítés:** $u_{\\min}\\mapsto100\\cdot0{,}9=90\\ \\mathrm{V}$, $R\\mapsto50\\ \\Omega$

**Számolva:** $P_{\\min}=8100/50=162\\ \\mathrm{W}$ (a hivatalos megoldás értelmezése: a burkolón mért pillanatnyi teljesítmény).`,
      },
      {
        id: 'pmax',
        prompt: 'e) Mekkora a legnagyobb pillanatnyi teljesítmény (a burkoló maximumánál)?',
        hints: ['$\\theta=2\\pi f_1t$, $s=\\sin\\theta$: $x=1+0{,}1s-2s^2$.', '$dx/ds=0\\Rightarrow s=0{,}025$, $x_{\\max}=1{,}00125$.', '$u_{\\max}=100\\cdot3{,}00125$'],
        expected: { kind: 'number', value: 1801.5, unit: 'W', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1922, unit: 'W' }, msg: '$x_{\\max}=1{,}1$-gyel számoltál, de a pozitív oldalon a két tag nem lehet egyszerre maximális. Deriválással $x_{\\max}\\approx1{,}001$.' },
          { when: { kind: 'number', value: 900.75, unit: 'W' }, msg: 'Pillanatnyi teljesítménynél nincs $/2$: $P=u^2/R$.' },
        ],
        explain: `**Képlet:** $P_{\\max}=\\dfrac{u_{\\max}^2}{R}$, $u_{\\max}=A(2+x_{\\max})$

**Behelyettesítés:** $x_{\\max}=1+0{,}1\\cdot0{,}025-2\\cdot0{,}025^2=1{,}00125$, $u_{\\max}\\mapsto300{,}1\\ \\mathrm{V}$

**Számolva:** $P_{\\max}=300{,}1^2/50\\approx1801{,}5\\ \\mathrm{W}$ (a hivatalos becslés: $1800<P<1922$ W).`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $m=1{,}1/2=55\\,\\%$ |
| b) | 900 kHz: 400 W; 898, 902 kHz: 25 W; 899, 901 kHz: 0,25 W |
| c) | $50{,}5/450{,}5=11{,}21\\,\\%$ |
| d) | $90^2/50=162\\ \\mathrm{W}$ |
| e) | $300{,}1^2/50\\approx1801{,}5\\ \\mathrm{W}$ |

**Csapdák:** sin + cos összegénél a negatív és a pozitív szélsőérték nem egyforma (1,1 és 1,001); az 50 Ω-ot ne felejtsd; átlagteljesítmény $\\hat U^2/(2R)$, pillanatnyi $u^2/R$. A szó szerinti pillanatnyi teljesítmény minimuma 0 lenne (vivő-nullátmenet), a kérdés a burkolóra vonatkozik.`,
  },

  // ------------------------------------------------------------------ 10.
  {
    id: 'tk05_10',
    exam: 'TK 5.10',
    topic: 'tk05',
    title: 'FM 1,5 GHz-en, 40 kHz-es sávban',
    statement: `FM rendszerrel 20 Hz és 8 kHz közötti jelet kell továbbítani 1,5 GHz-es vivőn, a rendelkezésre álló sávszélesség 40 kHz (számoljunk a legnagyobb, 8 kHz-es frekvenciával).

- a) Mekkora lehet a frekvencialöket?
- b) Az $s(t)=5\\,[\\mathrm V]\\cos\\big(A\\pi t[\\mathrm{ms}]+\\varphi+B\\sin(C\\pi t[\\mathrm{ms}])\\big)$ alakban mi az $A$, $B$, $C$?
- c) Rajzolja fel a demodulátor blokkvázlatát!`,
    source: 'Tankönyv 5. fejezet, 10. feladat · ALL-IN 109. oldal, aiD_5_1',
    start: `A sávszélesség és a löket kapcsolata a **Carson-szabály**: $B_v\\approx2(f_D+f_m)$; ezt rendezd $f_D$-re a legnagyobb moduláló frekvenciával.

- b) A képletben $t$ **ms-ban** van, ezért a frekvenciákat kHz-ben (1/ms) kell beírni. $A\\pi t=2\\pi f_vt$, $C\\pi t=2\\pi f_mt$.
- $B$ a fázisban álló szinusz amplitúdója, azaz a fázislöket: $\\Phi_D=f_D/f_m$.
- c) Az FM-demodulátor a frekvenciaváltozást alakítja amplitúdóváltozássá.`,
    steps: [
      {
        id: 'fd',
        prompt: 'a) Mekkora lehet a frekvencialöket?',
        hints: ['Carson: $B_v\\approx2(f_D+f_m)$.', '$2(f_D+8)=40$'],
        expected: { kind: 'number', value: 12, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'Ez $B_v/2$, csak $2f_D$-vel számoltál. Carson szerint a moduláló frekvencia is benne van: $f_D=B_v/2-f_m$.' },
          { when: { kind: 'number', value: 32, unit: 'kHz' }, msg: 'A sávszélességet nem osztottad 2-vel: $2(f_D+f_m)=40$-ből $f_D=40/2-8$.' },
          { when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Kétszer vontad le a moduláló frekvenciát. $f_D=B_v/2-f_m=20-8$.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)\\Rightarrow f_D=\\dfrac{B_v}{2}-f_m$

**Behelyettesítés:** $B_v\\mapsto40\\ \\mathrm{kHz}$, $f_m\\mapsto8\\ \\mathrm{kHz}$

**Számolva:** $f_D=20-8=12\\ \\mathrm{kHz}$`,
      },
      {
        id: 'a',
        prompt: 'b) Mekkora az $A$ (a vivő tagja, $A\\pi t$, $t$ ms-ban)?',
        hints: ['$A\\pi t=2\\pi f_vt$, tehát $A=2f_v$, ahol $f_v$ 1/ms-ban (kHz-ben) értendő.', '$1{,}5\\ \\mathrm{GHz}=1{,}5\\cdot10^6\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 3e6, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3e9, unit: '' }, msg: 'Hz-ben (1/s) írtad a frekvenciát, de $t$ ms-ban van: kHz kell, $1{,}5\\cdot10^6$ kHz.' },
          { when: { kind: 'number', value: 1.5e6, unit: '' }, msg: 'Kimaradt a 2-es: $A\\pi=2\\pi f_v$, tehát $A=2f_v$.' },
        ],
        explain: `**Képlet:** $A\\pi=2\\pi f_v\\Rightarrow A=2f_v$ ($f_v$ kHz-ben)

**Behelyettesítés:** $f_v\\mapsto1{,}5\\cdot10^6\\ \\mathrm{kHz}$

**Számolva:** $A=3\\cdot10^6$`,
      },
      {
        id: 'c',
        prompt: 'b) Mekkora a $C$ (a moduláló tag, $C\\pi t$, $t$ ms-ban)?',
        hints: ['$C=2f_m$, $f_m$ kHz-ben.'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Kimaradt a 2-es: $C\\pi=2\\pi f_m$.' },
          { when: { kind: 'number', value: 16000, unit: '' }, msg: 'Hz-ben írtad, de $t$ ms-ban van: $f_m=8$ (1/ms).' },
        ],
        explain: `**Képlet:** $C=2f_m$

**Behelyettesítés:** $f_m\\mapsto8\\ \\mathrm{kHz}$

**Számolva:** $C=16$`,
      },
      {
        id: 'b',
        prompt: 'b) Mekkora a $B$ (a fázisban álló szinusz amplitúdója)?',
        hints: ['$B$ a fázislöket: $\\Phi_D=f_D/f_m$.'],
        expected: { kind: 'number', value: 1.5, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.6667, unit: 'rad' }, msg: 'Fordítva osztottál: $\\Phi_D=f_D/f_m=12/8$.' },
          { when: { kind: 'number', value: 12, unit: 'rad' }, msg: 'A frekvencialöketet írtad be. A fázisban a **fázislöket** áll: $f_D/f_m$.' },
          { when: { kind: 'number', value: 2.5, unit: 'rad' }, msg: 'A 20 kHz ($B_v/2$) nem a löket. $\\Phi_D=f_D/f_m=12/8$.' },
        ],
        explain: `**Képlet:** $B=\\Phi_D=\\dfrac{f_D}{f_m}$

**Behelyettesítés:** $f_D\\mapsto12\\ \\mathrm{kHz}$, $f_m\\mapsto8\\ \\mathrm{kHz}$

**Számolva:** $B=1{,}5\\ \\mathrm{rad}$`,
      },
      {
        id: 'demod',
        prompt: 'c) Melyik blokksorrend ad egy egyszerű FM-demodulátort?',
        hints: ['Az amplitúdóingadozást előbb le kell vágni; a frekvenciaváltozásból deriválással lesz amplitúdóváltozás.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'határoló → deriváló → burkolódetektor → aluláteresztő', correct: true },
            { text: 'burkolódetektor → határoló → deriváló → aluláteresztő', why: 'Az FM-jel burkolója (ideálisan) állandó; a burkolódetektor csak a deriválás **után** lát hasznos jelet.' },
            { text: 'deriváló → határoló → burkolódetektor → aluláteresztő', why: 'A határoló a deriváló után éppen azt az amplitúdóváltozást vágná le, ami az információt hordozza.' },
            { text: 'határoló → integráló → burkolódetektor → aluláteresztő', why: 'Az integrálás a frekvenciával fordítottan arányos amplitúdót adna; deriválás kell (amplitúdó ∝ pillanatnyi frekvencia).' },
          ],
        },
        explain: 'Határoló (az amplitúdó-ingadozás le) → deriváló (a derivált amplitúdója ∝ pillanatnyi frekvencia) → burkolódetektor → aluláteresztő (8 kHz). PLL-es demodulátor is jó: ott a hurokszűrő kimenete arányos a frekvenciaeltéréssel.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $f_D=40/2-8=12\\ \\mathrm{kHz}$ |
| b) | $A=3\\cdot10^6$, $B=1{,}5$ rad, $C=16$ |
| c) | határoló → deriváló → burkolódetektor → aluláteresztő (vagy PLL) |

**Csapdák:** Carsonban a moduláló frekvencia is benne van; $t$ ms-ban, tehát a frekvenciák kHz-ben; $B$ fázislöket, nem frekvencialöket.`,
  },

  // ------------------------------------------------------------------ 11.
  {
    id: 'tk05_11',
    exam: 'TK 5.11',
    topic: 'tk05',
    title: 'FM rádióadó: 9 kHz-es löket, 1 kHz-es moduláló',
    statement: `Egy FM rádióadóról tudjuk: ha a moduláló jel 1 V csúcsértékű, 1 ms periódusidejű szinusz, akkor a modulált jel amplitúdója 9 V, frekvencialökete 9 kHz.

- a) Mekkora a fázislöket?
- b) Mekkora a sávszélesség?
- c) Hogyan változik a modulált jel teljesítménye, ha a moduláló jel teljesítménye kétszeresére nő?
- d) És ha a frekvenciája duplázódik?
- e) Milyen demodulátor használható?`,
    source: 'Tankönyv 5. fejezet, 11. feladat · ALL-IN 109–110., 112. oldal, aiD_5_5, aiD_5_18 (hivatalos)',
    start: `Szinuszos FM-nél $f_D=\\Phi_Df_m$, és FM-nél a frekvencialöket a moduláló **amplitúdójával** arányos (a frekvenciájától független). A sávszélességet Carson-szabállyal becsüld.

- c), d) kulcsa: a szögmodulált jel **amplitúdója állandó**, a teljesítménye ezért nem függ a modulációtól. Ami változik, az a löket és a sávszélesség.
- e) Bármelyik FM-demodulátor jó.`,
    steps: [
      {
        id: 'phid',
        prompt: 'a) Mekkora a fázislöket?',
        hints: ['$f_m=1/T_m=1\\ \\mathrm{kHz}$', '$\\Phi_D=f_D/f_m$'],
        expected: { kind: 'number', value: 9, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.1111, unit: 'rad' }, msg: 'Fordítva osztottál: $\\Phi_D=f_D/f_m$.' },
          { when: { kind: 'number', value: 9000, unit: 'rad' }, msg: 'Egységkeverés: a löketet Hz-ben, a moduláló frekvenciát kHz-ben írtad. Azonos egységben: $9/1$.' },
          { when: { kind: 'number', value: 1.432, unit: 'rad' }, msg: 'Fölösleges $2\\pi$-vel osztottál. $\\Phi_D=f_D/f_m$ (mindkettő Hz-ben).' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{f_D}{f_m}$

**Behelyettesítés:** $f_D\\mapsto9\\ \\mathrm{kHz}$, $f_m\\mapsto1/1\\ \\mathrm{ms}=1\\ \\mathrm{kHz}$

**Számolva:** $\\Phi_D=9\\ \\mathrm{rad}$`,
      },
      {
        id: 'bv',
        prompt: 'b) Mekkora a sávszélesség a Carson-szabállyal?',
        hints: ['$B_v\\approx2(f_D+f_m)$'],
        expected: { kind: 'number', value: 20, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 18, unit: 'kHz' }, msg: 'Ez csak $2f_D$. Carsonban a moduláló frekvencia is benne van: $2(9+1)$.' },
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'A 2-es szorzó kimaradt: a sáv a vivő **mindkét** oldalára kiterjed.' },
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'A $2f_m$ a keskenysávú ($\\Phi_D\\ll1$) közelítés. Itt $\\Phi_D=9$, szélessávú FM.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto9\\ \\mathrm{kHz}$, $f_m\\mapsto1\\ \\mathrm{kHz}$

**Számolva:** $B_v\\approx20\\ \\mathrm{kHz}$. A hivatalos megoldás pontosabb becslése $2(1+\\sqrt{\\Phi_D}+\\Phi_D)f_m=26\\ \\mathrm{kHz}$.`,
      },
      {
        id: 'p',
        prompt: 'c) Mekkora a modulált jel teljesítménye (1 Ω-on)?',
        hints: ['A szögmodulált jel állandó amplitúdójú szinuszként viselkedik a teljesítmény szempontjából.'],
        expected: { kind: 'number', value: 40.5, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 81, unit: 'W' }, msg: 'Szinusz teljesítménye $\\hat U^2/2$, a $/2$ kimaradt.' },
          { when: { kind: 'number', value: 0.5, unit: 'W' }, msg: 'Ez a **moduláló** jel teljesítménye ($1^2/2$). A modulált jel amplitúdója 9 V.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{\\hat U^2}{2}$

**Behelyettesítés:** $\\hat U\\mapsto9\\ \\mathrm{V}$

**Számolva:** $P=40{,}5\\ \\mathrm{W}$`,
      },
      {
        id: 'c_p',
        prompt: 'c) A moduláló jel teljesítménye kétszeresére nő. Mi történik a modulált jel teljesítményével?',
        hints: ['Változik-e a szögmodulált jel amplitúdója a modulációtól?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem változik', correct: true },
            { text: 'Kétszeresére nő', why: 'AM-nél az oldalsávok teljesítménye nőne. FM-nél az amplitúdó állandó, a teljesítmény $\\hat U^2/2$ marad; csak eloszlik több oldalsávra.' },
            { text: '$\\sqrt2$-szeresére nő', why: 'A moduláló **amplitúdója** nő $\\sqrt2$-szeresére, és vele a frekvencialöket. A modulált jel teljesítménye nem.' },
            { text: 'Négyszeresére nő', why: 'Az FM-jel amplitúdója a modulációtól független, ezért a teljesítménye sem változik.' },
          ],
        },
        explain: 'A szögmodulált jel amplitúdója állandó (9 V), ezért $P=40{,}5\\ \\mathrm{W}$ marad. A moduláló amplitúdója $\\sqrt2$-szeres lesz, ezért $f_D$ és $\\Phi_D$ is $\\sqrt2$-szeresére nő, a sávszélesség is nő.',
      },
      {
        id: 'c_fd',
        prompt: 'c) Mekkora lesz ekkor (kétszeres moduláló teljesítménynél) a frekvencialöket?',
        hints: ['FM-nél $f_D$ a moduláló **amplitúdójával** arányos.', 'Kétszeres teljesítmény = $\\sqrt2$-szeres amplitúdó.'],
        expected: { kind: 'number', value: 12.728, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 18, unit: 'kHz' }, msg: 'A löket az **amplitúdóval** arányos, nem a teljesítménnyel. Kétszeres teljesítmény $\\sqrt2$-szeres amplitúdó.' },
          { when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'A modulált jel teljesítménye nem változik, de a löket igen: arányos a moduláló amplitúdójával.' },
        ],
        explain: `**Képlet:** $f_D'=\\sqrt2\\,f_D$

**Behelyettesítés:** $f_D\\mapsto9\\ \\mathrm{kHz}$

**Számolva:** $f_D'\\approx12{,}7\\ \\mathrm{kHz}$ (a teljesítmény közben 40,5 W marad).`,
      },
      {
        id: 'd',
        prompt: 'd) A moduláló jel frekvenciája duplázódik (amplitúdója marad). Melyik igaz?',
        hints: ['FM-nél $f_D\\sim$ moduláló amplitúdó; $\\Phi_D=f_D/f_m$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P$ marad, $f_D$ marad, $\\Phi_D$ felére csökken', correct: true },
            { text: '$P$ marad, $f_D$ duplázódik, $\\Phi_D$ marad', why: 'Ez PM-re igaz. FM-nél a frekvencialöket a moduláló amplitúdójától függ, a frekvenciájától nem.' },
            { text: '$P$ duplázódik, $f_D$ marad, $\\Phi_D$ felére csökken', why: 'A szögmodulált jel teljesítménye a modulációtól független: $\\hat U^2/2$.' },
            { text: '$P$ marad, $f_D$ felére csökken, $\\Phi_D$ marad', why: 'FM-nél $f_D$ nem függ $f_m$-től; a fázislöket $f_D/f_m$, az csökken.' },
          ],
        },
        explain: 'FM: $f_D=9\\ \\mathrm{kHz}$ marad, $\\Phi_D=9/2=4{,}5\\ \\mathrm{rad}$, a teljesítmény 40,5 W marad. A Carson-sáv $2(9+2)=22\\ \\mathrm{kHz}$-re nő.',
      },
      {
        id: 'demod',
        prompt: 'e) Melyik demodulátor használható?',
        hints: ['A jel FM: a pillanatnyi frekvenciát kell kiolvasni.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Késleltetővonalas (kvadratúra) demodulátor vagy PLL', correct: true },
            { text: 'Burkolódemodulátor (dióda + RC)', why: 'Az FM-jel burkolója állandó, nincs benne információ. Előbb deriválni kellene.' },
            { text: 'Négyzetes detektor szűrő nélkül', why: 'Állandó amplitúdójú jel négyzete egyenszint + $2f_v$, a moduláló jel nem jelenik meg.' },
            { text: 'Koherens szorzós AM-demodulátor', why: 'A vivővel szorozva a $\\cos\\mu(t)$ jönne ki, ami nem arányos a moduláló jellel.' },
          ],
        },
        explain: 'Késleltetővonalas (kvadratúra) demodulátor: $s(t)$ szorozva a késleltetett, 90°-kal eltolt példányával, aluláteresztő után $\\mu\'(t)$-vel, azaz a moduláló jellel arányos. PLL vagy számláló típusú demodulátor is jó.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $\\Phi_D=9/1=9\\ \\mathrm{rad}$ |
| b) | $B_v\\approx2(9+1)=20\\ \\mathrm{kHz}$ (pontosabban 26 kHz) |
| c) | $P=40{,}5\\ \\mathrm{W}$, nem változik ($f_D\\to12{,}7$ kHz) |
| d) | $P$ nem változik ($f_D$ marad, $\\Phi_D\\to4{,}5$ rad) |
| e) | kvadratúra demodulátor, PLL |

**Fő gondolat:** a szögmodulált jel amplitúdója állandó, a teljesítménye nem függ a modulációtól; csak a löket és a sávszélesség változik.`,
  },

  // ------------------------------------------------------------------ 12.
  {
    id: 'tk05_12',
    exam: 'TK 5.12',
    topic: 'tk05',
    title: 'Gitár tremolókarral',
    statement: `A gitáros egyetlen húrját használja, amely 220 Hz-es alaphangon szól. A tremolókarral a hang magasságában 5,5 Hz-es szinuszos változást tud előidézni, másodpercenként ötször és félszer legfeljebb $\\pm10\\,\\%$-kal megváltoztatva a hangmagasságot.

- a) Az alaphang milyen modulációjával állítható elő ez a hang?
- b) Mekkora sávszélesség kell?
- c) Milyen mintavételezést javasolna a felvételhez, figyelembe véve, hogy a húr sok felharmonikussal szól?`,
    source: 'Tankönyv 5. fejezet, 12. feladat · ALL-IN 111. oldal, aiD_5_7 (javítással)',
    start: `Fordítsd le a zenei nyelvet modulációsra: a 220 Hz-es alaphang a **vivő**, az 5,5 Hz-es tremoló a **moduláló jel**, a $\\pm10\\,\\%$-os hangmagasság-eltérés a **frekvencialöket**.

- b) Carson-szabály: $B_v\\approx2(f_D+f_m)$. Ne csak a szélső frekvenciák különbségét vedd!
- c) A mintavételhez nem a 220 Hz körüli sáv számít, hanem a felharmonikusok, egészen a hallható tartomány tetejéig.`,
    steps: [
      {
        id: 'fajta',
        prompt: 'a) Milyen modulációval állítható elő a hang?',
        hints: ['Mi változik szinuszosan: a hangerő vagy a hangmagasság?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Frekvenciamoduláció', correct: true },
            { text: 'Amplitúdómoduláció', why: 'AM-nél a hangerő (amplitúdó) változna. A tremolókar a **hangmagasságot**, a frekvenciát változtatja.' },
            { text: 'Vivő nélküli DSB-SC', why: 'Ez is amplitúdómoduláció. Itt a frekvencia változik szinuszosan.' },
            { text: 'Impulzus-amplitúdómoduláció', why: 'A PAM mintavételezett jelre vonatkozik; itt egy folytonos hang frekvenciája változik.' },
          ],
        },
        explain: 'A hangmagasság, azaz a pillanatnyi frekvencia változik szinuszosan 220 Hz körül: frekvenciamoduláció, $f_v=220\\ \\mathrm{Hz}$, $f_m=5{,}5\\ \\mathrm{Hz}$.',
      },
      {
        id: 'fd',
        prompt: 'b) Mekkora a frekvencialöket, $f_D$?',
        hints: ['A löket a pillanatnyi frekvencia legnagyobb eltérése a vivőtől.', '$0{,}1\\cdot220\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 22, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 44, unit: 'Hz' }, msg: 'Ez a teljes kilengés (198…242 Hz). A löket az **egyoldali** eltérés: $\\pm22$ Hz.' },
          { when: { kind: 'number', value: 0.55, unit: 'Hz' }, msg: 'A 10 % a **hangmagasságra** (220 Hz) vonatkozik, nem a tremoló frekvenciájára.' },
        ],
        explain: `**Képlet:** $f_D=0{,}1\\cdot f_v$

**Behelyettesítés:** $f_v\\mapsto220\\ \\mathrm{Hz}$

**Számolva:** $f_D=22\\ \\mathrm{Hz}$ (a frekvencia 198 és 242 Hz között mozog).`,
      },
      {
        id: 'bv',
        prompt: 'b) Mekkora a sávszélesség (Carson)?',
        hints: ['$B_v\\approx2(f_D+f_m)$', '$2(22+5{,}5)$'],
        expected: { kind: 'number', value: 55, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 44, unit: 'Hz' }, msg: 'Ez a gyűjtemény hibás válasza: $242-198=44$ Hz csak $2f_D$. A moduláló frekvencia is kell: $2(22+5{,}5)$.' },
          { when: { kind: 'number', value: 27.5, unit: 'Hz' }, msg: 'A 2-es szorzó kimaradt: a sáv a vivő két oldalára terjed.' },
          { when: { kind: 'number', value: 11, unit: 'Hz' }, msg: 'Ez $2f_m$, a keskenysávú közelítés. Itt $\\Phi_D=22/5{,}5=4$, a löket nem hanyagolható.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto22\\ \\mathrm{Hz}$, $f_m\\mapsto5{,}5\\ \\mathrm{Hz}$

**Számolva:** $B_v\\approx55\\ \\mathrm{Hz}$ (kb. 192,5…247,5 Hz).`,
      },
      {
        id: 'fs',
        prompt: 'c) Legalább mekkora mintavételi frekvencia kell a felvételhez (a felharmonikusokat is figyelembe véve)?',
        hints: ['A felharmonikusok egészen a hallható tartomány tetejéig (kb. 20 kHz) elmennek.', 'Nyquist: $f_s\\ge2f_{\\max}$'],
        expected: { kind: 'number', value: 40, unit: 'kHz', tol: 0.005, alt: [44.1, 48] },
        mistakes: [
          { when: { kind: 'number', value: 495, unit: 'Hz' }, msg: 'Csak a 247,5 Hz-es alaphangsávot vetted. A húr felharmonikusai a hallható tartomány tetejéig (20 kHz) szólnak.' },
          { when: { kind: 'number', value: 110, unit: 'Hz' }, msg: 'Ez a sávszélesség kétszerese. A mintavételnél a **legnagyobb** frekvencia számít (aluláteresztő jelnél), és a felharmonikusok kb. 20 kHz-ig mennek.' },
          { when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'Ez a legnagyobb jelfrekvencia; Nyquist szerint ennek legalább kétszerese kell.' },
        ],
        explain: `**Képlet:** $f_s\\ge2f_{\\max}$

**Behelyettesítés:** $f_{\\max}\\mapsto20\\ \\mathrm{kHz}$ (hallható tartomány teteje)

**Számolva:** $f_s\\ge40\\ \\mathrm{kHz}$, a gyakorlatban 44,1 kHz (CD) vagy 48 kHz, előtte antialiasing (aluláteresztő) szűrővel.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | FM, $f_v=220\\ \\mathrm{Hz}$, $f_m=5{,}5\\ \\mathrm{Hz}$ |
| b) | $f_D=22\\ \\mathrm{Hz}$, $B_v\\approx2(22+5{,}5)=55\\ \\mathrm{Hz}$ |
| c) | $f_s\\ge40\\ \\mathrm{kHz}$ (pl. 44,1 kHz), antialiasing szűrővel |

**Csapda (a gyűjteményben is):** a 44 Hz ($242-198$) csak $2f_D$; Carson szerint a moduláló frekvencia is hozzáadódik.`,
  },

  // ------------------------------------------------------------------ 13.
  {
    id: 'tk05_13',
    exam: 'TK 5.13',
    topic: 'tk05',
    title: 'Szögmodulált jel 0,1 sin(2000πt)-vel',
    statement: `a) Szögmodulált jel, $F=10$ kHz, $s(t)=20\\cos(2\\pi Ft+0{,}1\\sin2000\\pi t)$. Melyik állítás igaz?

- A) A fázislöket 0,1 rad.
- B) A frekvencialöket 100 Hz.
- C) A sávszélesség nagyobb, mint 2 kHz.
- D) Az effektív érték $20/\\sqrt2$.

b) Szögmodulált jel, $F=2\\cdot10^6$ Hz, $s(t)=10\\cos(2\\pi Ft+0{,}1\\sin2000\\pi t)$. Melyik állítás igaz?

- A) A fázislöket $0{,}1/2\\pi$.
- B) A sávszélesség 2 kHz.
- C) A teljesítmény $10/\\sqrt2$.
- D) A frekvencialöket 200 Hz.`,
    source: 'Tankönyv 5. fejezet, 13. feladat · ALL-IN 111., 113. oldal, aiD_5_8 (3.2.), aiD_5_21 (5.3.) (beugró)',
    start: `Mindkét jel fázisában ugyanaz a tag áll: $0{,}1\\sin(2000\\pi t)$. Ebből olvasd le a **fázislöketet** (a szinusz amplitúdója) és a **moduláló frekvenciát** ($2\\pi f_m=2000\\pi$). A frekvencialöket $f_D=\\Phi_Df_m$, a sávszélesség Carsonnal $2(f_D+f_m)$.

Utána állításonként döntsd el: a vivőfrekvencia egyik kérdésben sem számít a lökethez és a sávszélességhez, a teljesítmény pedig csak az amplitúdótól függ.`,
    steps: [
      {
        id: 'phid',
        prompt: 'Mekkora a fázislöket?',
        hints: ['A fázisban álló szinusz amplitúdója.'],
        expected: { kind: 'number', value: 0.1, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.015915, unit: 'rad' }, msg: 'Nem kell $2\\pi$-vel osztani: a fázisban álló tag amplitúdója közvetlenül a fázislöket radiánban.' },
        ],
        explain: '$\\mu(t)=0{,}1\\sin(2000\\pi t)$, így $\\Phi_D=\\max|\\mu|=0{,}1\\ \\mathrm{rad}$ (mindkét kérdésben).',
      },
      {
        id: 'fm',
        prompt: 'Mekkora a moduláló jel frekvenciája?',
        hints: ['$2\\pi f_m=2000\\pi$'],
        expected: { kind: 'number', value: 1000, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2000, unit: 'Hz' }, msg: 'Az argumentum $2\\pi f_mt$, a 2-vel is osztani kell: $2000\\pi/2\\pi$.' },
          { when: { kind: 'number', value: 6283, unit: 'Hz' }, msg: 'Ez a körfrekvencia ($2000\\pi$ rad/s). A frekvencia ennek $1/2\\pi$-szerese.' },
        ],
        explain: `**Képlet:** $2\\pi f_m=2000\\pi$

**Számolva:** $f_m=1000\\ \\mathrm{Hz}$`,
      },
      {
        id: 'fd',
        prompt: 'Mekkora a frekvencialöket?',
        hints: ['$f_D=\\Phi_Df_m$'],
        expected: { kind: 'number', value: 100, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 10000, unit: 'Hz' }, msg: 'Fordítva: $f_D=\\Phi_D\\cdot f_m$, nem $f_m/\\Phi_D$.' },
          { when: { kind: 'number', value: 200, unit: 'Hz' }, msg: 'A moduláló frekvenciát 2000 Hz-nek vetted. $f_m=1000\\ \\mathrm{Hz}$.' },
        ],
        explain: `**Képlet:** $f_D=\\Phi_Df_m$

**Behelyettesítés:** $\\Phi_D\\mapsto0{,}1$, $f_m\\mapsto1000\\ \\mathrm{Hz}$

**Számolva:** $f_D=100\\ \\mathrm{Hz}$`,
      },
      {
        id: 'bv',
        prompt: 'Mekkora a sávszélesség a Carson-szabállyal?',
        hints: ['$B_v\\approx2(f_D+f_m)$'],
        expected: { kind: 'number', value: 2.2, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'Ez a keskenysávú közelítés ($2f_m$). Carson szerint $2(100+1000)$ Hz.' },
          { when: { kind: 'number', value: 0.2, unit: 'kHz' }, msg: 'Ez csak $2f_D$, a moduláló frekvencia kimaradt.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Behelyettesítés:** $2(100+1000)\\ \\mathrm{Hz}$

**Számolva:** $B_v\\approx2{,}2\\ \\mathrm{kHz}$, kicsit több 2 kHz-nél.`,
      },
      {
        id: 'a_resz',
        prompt: 'a) Melyik állítások igazak ($F=10$ kHz, amplitúdó 20)?',
        hints: ['Vesd össze az eddigi lépések eredményeit az állításokkal. Az effektív érték állandó amplitúdónál $\\hat U/\\sqrt2$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mind a négy (A, B, C, D)', correct: true },
            { text: 'Csak A, B és C', why: 'A D is igaz: a szögmodulált jel állandó amplitúdójú, az effektív értéke $20/\\sqrt2$.' },
            { text: 'Csak A és B', why: 'C is igaz (Carson: 2,2 kHz > 2 kHz), és D is (effektív érték $20/\\sqrt2$).' },
            { text: 'Csak A', why: 'B: $f_D=0{,}1\\cdot1000=100\\ \\mathrm{Hz}$, igaz. C és D is igaz.' },
          ],
        },
        explain: 'A) $\\Phi_D=0{,}1$ ✓. B) $f_D=100\\ \\mathrm{Hz}$ ✓. C) Carson: 2,2 kHz > 2 kHz ✓. D) állandó amplitúdó, $U_\\mathrm{eff}=20/\\sqrt2$ ✓.',
      },
      {
        id: 'p_b',
        prompt: 'b) Mekkora a b) jel teljesítménye (1 Ω-on)?',
        hints: ['$P=\\hat U^2/2$, $\\hat U=10$.'],
        expected: { kind: 'number', value: 50, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7.0711, unit: 'W' }, msg: 'Ez az **effektív érték** (V-ban), nem teljesítmény. $P=U_\\mathrm{eff}^2=10^2/2$.' },
          { when: { kind: 'number', value: 100, unit: 'W' }, msg: 'Szinusz teljesítménye $\\hat U^2/2$, a $/2$ kimaradt.' },
        ],
        explain: `**Képlet:** $P=\\hat U^2/2$

**Behelyettesítés:** $\\hat U\\mapsto10\\ \\mathrm{V}$

**Számolva:** $P=50\\ \\mathrm{W}$, tehát a C) állítás ($10/\\sqrt2$) hamis.`,
      },
      {
        id: 'b_resz',
        prompt: 'b) Melyik állítás igaz ($F=2$ MHz, amplitúdó 10)?',
        hints: ['$\\Phi_D=0{,}1\\ll1$: keskenysávú szögmoduláció. Mekkora ilyenkor közelítőleg a sáv?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak B (közelítőleg)', correct: true },
            { text: 'Csak D', why: '$f_D=\\Phi_Df_m=100\\ \\mathrm{Hz}$, nem 200 Hz.' },
            { text: 'A és B', why: 'A fázislöket 0,1 rad, nem $0{,}1/2\\pi$: a fázisban álló amplitúdó közvetlenül radián.' },
            { text: 'B és C', why: 'A $10/\\sqrt2$ az effektív érték (V); a teljesítmény $10^2/2=50\\ \\mathrm{W}$.' },
          ],
        },
        explain: 'A) hamis ($\\Phi_D=0{,}1$). B) $\\Phi_D\\ll1$, keskenysávú: a sáv kb. $2f_m=2\\ \\mathrm{kHz}$ (Carsonnal 2,2 kHz), közelítőleg igaz. C) hamis, ez az effektív érték. D) hamis, 100 Hz.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $\\Phi_D$ | 0,1 rad |
| $f_m$ | 1000 Hz |
| $f_D$ | 100 Hz |
| $B_v$ | Carson 2,2 kHz (keskenysávú közelítés 2 kHz) |
| a) | mind a négy igaz |
| b) | csak B (közelítőleg); $P=50\\ \\mathrm{W}$ |

**Csapdák:** a fázislöket nem osztandó $2\\pi$-vel; a $10/\\sqrt2$ effektív érték, nem teljesítmény. A két kérdés együtt mutatja: a 2 kHz a keskenysávú közelítés, a 2,2 kHz a Carson-érték.`,
  },

  // ------------------------------------------------------------------ 14.
  {
    id: 'tk05_14',
    exam: 'TK 5.14',
    topic: 'tk05',
    title: '10 m(t) cos(2000πt + 40): négy állítás',
    statement: `Mely állítások igazak a $10\\,m(t)\\cos(2000\\pi t+40)$ modulált jelre, ha $m(t)$ 300 Hz és 3,4 kHz között tartalmaz komponenseket, és $|m(t)|\\le0{,}6$ V?

- A) Burkolódetektorral demodulálható.
- B) A modulált jel sávszélessége 3,1 kHz.
- C) A vivő frekvenciája 2000 Hz.
- D) A fázislökete pontosan 40 rad.`,
    source: 'Tankönyv 5. fejezet, 14. feladat · ALL-IN 111. oldal, aiD_5_9 (4.4.) (beugró, saját megoldás)',
    start: `Először azonosítsd a moduláció fajtáját: a koszinuszt **csak** $m(t)$ szorozza, egyenszint nélkül. Ebből következik a demodulátor kérdése.

- A sávszélességhez: kétoldalsávos AM-nél a sáv a moduláló **legnagyobb** frekvenciájának kétszerese.
- A vivőfrekvenciát az argumentumból ($2\\pi f_v t$) olvasd ki.
- A $+40$ az argumentumban állandó: nézd meg, változik-e az időben.`,
    steps: [
      {
        id: 'fajta',
        prompt: 'Milyen modulációról van szó?',
        hints: ['Van-e egyenszint a szorzóban a moduláló jel mellett?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Vivő nélküli AM (DSB-SC)', correct: true },
            { text: 'AM-DSB vivővel', why: 'Vivős AM-nél $[U+m(t)]\\cos$ állna. Itt nincs egyenszint, a vivő el van nyomva.' },
            { text: 'Fázismoduláció 40 rad lökettel', why: 'A 40 állandó, nem függ az időtől és a moduláló jeltől: ez csak kezdőfázis.' },
            { text: 'Frekvenciamoduláció', why: 'A moduláló jel nem az argumentumban, hanem szorzóként áll: amplitúdómoduláció.' },
          ],
        },
        explain: '$s=10\\,m(t)\\cos(\\ldots)$: a szorzóban nincs egyenszint, ez vivő nélküli kétoldalsávos AM (DSB-SC). A burkolója $|m(t)|$, ami $m(t)$ előjelváltásakor „visszahajlik”.',
      },
      {
        id: 'a_all',
        prompt: 'A) Igaz vagy hamis: burkolódetektorral demodulálható? (igaz/hamis)',
        hints: ['A burkolódetektor $|m(t)|$-t adná vissza. Egyezik ez $m(t)$-vel, ha $m$ előjelet vált?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [
          { when: { kind: 'term', accept: ['igen'] }, msg: 'DSB-SC-nél a burkoló $|m(t)|$, ami előjelváltáskor eltér $m(t)$-től. Koherens (szorzós) demodulátor kell.' },
        ],
        explain: 'Hamis. A burkolódetektor $|m(t)|$-t adná, ami $m(t)$ negatív szakaszain hibás. Vivő nélküli AM-hez koherens demodulátor kell (vivőszinkronnal).',
      },
      {
        id: 'bv',
        prompt: 'B) Mekkora valójában a modulált jel sávszélessége?',
        hints: ['DSB: $B=2f_{\\max}$', '$f_{\\max}=3{,}4\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 6.8, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.1, unit: 'kHz' }, msg: 'Ez a moduláló jel sávja (3,4 − 0,3). A modulált jel két oldalsávja együtt $2f_{\\max}$ széles.' },
          { when: { kind: 'number', value: 6.2, unit: 'kHz' }, msg: 'A két oldalsáv a vivő két oldalán $f_{\\max}$-ig terjed, a 300 Hz-es lyuk középen van: a teljes sáv $2\\cdot3{,}4$.' },
          { when: { kind: 'number', value: 3.4, unit: 'kHz' }, msg: 'Ez egy oldalsáv (SSB). DSB-nél kettő van: $2\\cdot3{,}4$.' },
        ],
        explain: `**Képlet:** $B=2f_{\\max}$

**Behelyettesítés:** $f_{\\max}\\mapsto3{,}4\\ \\mathrm{kHz}$

**Számolva:** $B=6{,}8\\ \\mathrm{kHz}$, a B) állítás (3,1 kHz) hamis.`,
      },
      {
        id: 'fv',
        prompt: 'C) Mekkora valójában a vivő frekvenciája?',
        hints: ['$2\\pi f_v=2000\\pi$'],
        expected: { kind: 'number', value: 1000, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2000, unit: 'Hz' }, msg: 'A $2\\pi$-ből a 2-vel is osztani kell: $f_v=2000\\pi/2\\pi$.' },
          { when: { kind: 'number', value: 6283, unit: 'Hz' }, msg: 'Ez a körfrekvencia (rad/s), nem a frekvencia.' },
        ],
        explain: `**Képlet:** $2\\pi f_v=2000\\pi$

**Számolva:** $f_v=1000\\ \\mathrm{Hz}$, a C) állítás (2000 Hz) hamis.`,
      },
      {
        id: 'd',
        prompt: 'D) Mi a $+40$ az argumentumban?',
        hints: ['Függ-e az időtől vagy a moduláló jeltől?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Állandó kezdőfázis (rad), nem löket', correct: true },
            { text: 'A fázislöket, pontosan 40 rad', why: 'A fázislöket a fázis **változásának** maximuma a moduláló jel hatására. A 40 állandó, nem változik.' },
            { text: 'A frekvencialöket, 40 Hz', why: 'Az argumentumban álló állandó fázis, nem frekvencia; nem is függ $m(t)$-től.' },
            { text: '40°-os fázistolás', why: 'Fokjel nélkül a koszinusz argumentuma radián; és akárhogy is, állandó kezdőfázis.' },
          ],
        },
        explain: 'A $+40$ (rad) időben állandó kezdőfázis: a moduláló jel nem változtat rajta, ezért nincs fázismoduláció, a D) állítás hamis.',
      },
      {
        id: 'osszes',
        prompt: 'Összesen hány állítás igaz a négy közül?',
        hints: ['Az előző lépésekben mind a négyet megvizsgáltad.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Nézd meg újra: A) $|m|\\ne m$, B) 6,8 kHz, C) 1000 Hz, D) kezdőfázis. Mind hamis.' },
        ],
        explain: 'Egyik állítás sem igaz: A) koherens demodulátor kell, B) 6,8 kHz, C) 1000 Hz, D) a 40 állandó kezdőfázis.',
      },
    ],
    summary: `| állítás | igaz? | miért |
|---|---|---|
| A) burkolódetektor | hamis | DSB-SC, a burkoló $|m(t)|$ |
| B) 3,1 kHz | hamis | $2\\cdot3{,}4=6{,}8\\ \\mathrm{kHz}$ |
| C) 2000 Hz | hamis | $f_v=1000\\ \\mathrm{Hz}$ |
| D) 40 rad löket | hamis | állandó kezdőfázis |

**Csapdák:** a $2000\\pi$ körfrekvencia; DSB sávja $2f_{\\max}$, nem a moduláló sávja; vivő nélküli AM-hez koherens demodulátor kell.`,
  },
]
