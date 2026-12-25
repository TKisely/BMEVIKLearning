import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f04_analog.tex (számok: Vizsgak_2021/szamitas/f04_analog.py)
// Képek: Forrasok/Regi_vizsgak_kepek, K05 (oszcilloszkópkép kivágva: public/v2021/K05.png), K11

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K05
  {
    id: 'v21_K05',
    exam: '2021/K05',
    topic: 'v21_analog',
    title: 'FM vagy PM? Löketek az oszcilloszkópképről',
    statement: `Az oszcilloszkópképen egy szinuszos moduláló jel és a hozzá tartozó szögmodulált jel látható, közös időtengelyen. A két csatorna között nincs késleltetés.

- **Felső görbe: 2. csatorna**, 2 V/osztás, a *moduláló jel*. A műszer szerint a frekvenciája Freq(2) = 2,5 kHz.
- **Alsó görbe: 1. csatorna**, 5 V/osztás, a *modulált jel*. A műszer szerint az átlagos frekvenciája, vagyis a vivőfrekvencia Freq(1) = 50 kHz, a csúcstól csúcsig értéke Pk-Pk(1) = 14,8 V.
- Időalap: 100 µs/osztás; a képernyő vízszintesen 10 osztás (1 ms), függőlegesen 8 osztás.

![Oszcilloszkópkép a feladatból](/v2021/K05.png)

- a) Frekvencia- vagy fázismodulált jelről van szó? Indokolja a két görbe összevetésével!
- b) Becsülje meg a képről a modulált jel frekvencialöketét és fázislöketét! A frekvencialöket ($f_D$) a pillanatnyi frekvencia legnagyobb eltérése a vivőfrekvenciától. A fázislöket ($\\Phi_D$, radiánban) a pillanatnyi fázis legnagyobb eltérése a modulálatlan vivőétől.
- c) Rajzolja fel egy ehhez a jelhez alkalmas demodulátor blokkvázlatát, és írja le, melyik blokk mit csinál!

**Eltérés az eredeti (2021-es) szövegtől:**
- Az eredeti nem mondta meg, melyik görbe melyik csatorna, és mire vonatkozik a Freq/Pk-Pk kijelzés. Felmerült, hogy a csatornák fel vannak cserélve, de a kép következetes. A felső görbe periódusa 4 osztás = 400 µs (2,5 kHz = Freq(2)), csúcstól csúcsig 2 osztás · 2 V. Az alsó görbe kb. 3 osztás · 5 V ≈ 14,8 V = Pk-Pk(1), és 1 ms alatt 50 periódusa van (50 kHz = Freq(1)). Ezt most a szöveg kimondja.
- A képen elmosódott „100µs/” időalapot a 2,5 kHz-es moduláló jel 4 osztásos periódusa megerősíti.
- Kimondatlan feltevés volt, hogy a két csatorna között nincs késleltetés; enélkül FM és PM nem különböztethető meg a képről.
- A „fázis- és frekvencialöket” a tárgy definíciója szerint pontosítva. A moduláló jel voltban mért csúcsa nem fázislöket.
- A c)-re több jó válasz van (diszkriminátoros demodulátor vagy PLL); ezt nem szűkítettük.
- Az eredmény nem változott: FM, $f_D\\approx20$ kHz, $\\Phi_D\\approx8$ rad.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K05), pontosítva',
    start: `A műszer kiírja a két frekvenciát: a modulált jel átlagosan 50 kHz-es (ez a vivő), a moduláló 2,5 kHz-es. Ezekből a löket még nem jön ki.

- a) Nézd meg, a moduláló jel melyik pontjánál a legsűrűbb a modulált jel: a maximumánál vagy a legmeredekebb emelkedő szakaszánál (nullátmenet)?
- b) Olvasd le a legsűrűbb és a legritkább helyen, hány periódus esik egy osztásra (100 µs). Ebből jön a legnagyobb és a legkisebb pillanatnyi frekvencia, a különbségük fele a frekvencialöket, és ezt osztva $f_m$-mel kapod a fázislöketet.
- c) Gondold végig, hogyan lesz a frekvenciaváltozásból feszültségváltozás.`,
    steps: [
      {
        id: 'tm',
        prompt: 'Hány osztás (100 µs/osztás) egy moduláló periódus a képen?',
        hints: ['A moduláló frekvenciát a műszer kiírja: Freq(2).', '$T_m=1/f_m=1/2{,}5\\ \\mathrm{kHz}$, ezt oszd 100 µs-mal.'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.2, unit: '' }, msg: 'Ez a vivőperiódus (20 µs) osztásban. A **moduláló** jel periódusa $1/2{,}5\\ \\mathrm{kHz}=400\\ \\mathrm{\\mu s}$.' },
          { when: { kind: 'number', value: 2.5, unit: '' }, msg: 'Ennyi moduláló periódus látszik a 10 osztásos képernyőn. Egy periódus hossza osztásban: $400/100$.' },
        ],
        explain: `**Képlet:** $T_m=\\dfrac{1}{f_m}$

**Behelyettesítés:** $f_m\\mapsto2{,}5\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $T_m=400\\ \\mathrm{\\mu s}=4$ osztás.

A képen is: a moduláló jel maximumai kb. 4 osztásnyira vannak, és egy moduláló periódusra $50/2{,}5=20$ vivőperiódus jut.`,
      },
      {
        id: 'fm_pm',
        prompt: 'a) FM vagy PM? Melyik indoklás helyes a képre?',
        hints: ['FM-nél a pillanatnyi frekvencia magával a moduláló jellel arányos, PM-nél a deriváltjával.', 'Hol a legsűrűbb az alsó görbe: a felső görbe csúcsánál vagy a nullátmeneténél?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'FM, mert a modulált jel a moduláló jel **maximumánál** a legsűrűbb, a minimumánál a legritkább', correct: true },
            { text: 'PM, mert a modulált jel sűrűsödik és ritkul', why: 'Sűrűsödés és ritkulás FM-nél és PM-nél is van. A döntő az, **hol** a legsűrűbb: PM-nél a moduláló jel emelkedő nullátmeneténél (1 osztással a maximum előtt), itt viszont a maximumnál.' },
            { text: 'FM, mert a modulált jel amplitúdója állandó', why: 'Az állandó amplitúdó csak azt mutatja, hogy szögmodulációról van szó (FM vagy PM). A kettőt a sűrűsödés helye különbözteti meg.' },
            { text: 'PM, mert a legsűrűbb rész a moduláló jel legmeredekebb szakaszára esik', why: 'Ez PM-nél lenne így, de a képen nem így van: a legsűrűbb rész a felső görbe csúcsa alatt van (kb. a 2. és a 6. osztásnál), nem a nullátmenetnél.' },
          ],
        },
        explain: `| moduláció | legsűrűbb szakasz | a képen |
|---|---|---|
| FM | a moduláló jel maximumánál | **itt van** |
| PM | az emelkedő nullátmenetnél, 1 osztással korábban | nem |

A pillanatnyi frekvencia a moduláló jelet követi, nem a deriváltját: **frekvenciamoduláció**.`,
      },
      {
        id: 'fmax',
        prompt: 'b) A legsűrűbb helyen kb. 7 periódus esik egy osztásra (100 µs). Mekkora a legnagyobb pillanatnyi frekvencia?',
        placeholder: 'kHz',
        hints: ['A periódusidő itt $1/7$ osztás.', '$f_{\\max}=1/T_{\\min}$, $T_{\\min}=100\\ \\mathrm{\\mu s}/7$'],
        expected: { kind: 'number', value: 70, unit: 'kHz', tol: 0.03 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'kHz' }, msg: 'Egy osztás 100 µs, nem 1 ms: 7 periódus 100 µs alatt $7/(100\\cdot10^{-6}\\ \\mathrm{s})=70\\ \\mathrm{kHz}$.' },
          { when: { kind: 'number', value: 50, unit: 'kHz' }, msg: 'Ez az átlagos (vivő)frekvencia, a műszer Freq(1) értéke. A legsűrűbb helyen ennél nagyobb.' },
        ],
        explain: `**Képlet:** $f_{\\max}=\\dfrac{1}{T_{\\min}}$

**Behelyettesítés:** $T_{\\min}\\mapsto\\tfrac17\\cdot100\\ \\mathrm{\\mu s}=14{,}3\\cdot10^{-6}\\ \\mathrm{s}$

**Számolva:** $f_{\\max}\\approx70\\ \\mathrm{kHz}$`,
      },
      {
        id: 'fmin',
        prompt: 'b) A legritkább helyen kb. 3 periódus esik egy osztásra. Mekkora a legkisebb pillanatnyi frekvencia?',
        placeholder: 'kHz',
        hints: ['A periódusidő itt $1/3$ osztás.', '$f_{\\min}=1/T_{\\max}$, $T_{\\max}=100\\ \\mathrm{\\mu s}/3$'],
        expected: { kind: 'number', value: 30, unit: 'kHz', tol: 0.03 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Egy osztás 100 µs: 3 periódus 100 µs alatt 30 kHz.' },
        ],
        explain: `**Képlet:** $f_{\\min}=\\dfrac{1}{T_{\\max}}$

**Behelyettesítés:** $T_{\\max}\\mapsto\\tfrac13\\cdot100\\ \\mathrm{\\mu s}=33{,}3\\cdot10^{-6}\\ \\mathrm{s}$

**Számolva:** $f_{\\min}\\approx30\\ \\mathrm{kHz}$

Ellenőrzés: $(70+30)/2=50\\ \\mathrm{kHz}$, éppen a műszer Freq(1) értéke.`,
      },
      {
        id: 'fd',
        prompt: 'b) Mekkora a frekvencialöket?',
        placeholder: 'kHz',
        hints: ['A pillanatnyi frekvencia $f_v\\pm f_D$ között leng.', '$f_D=(f_{\\max}-f_{\\min})/2$'],
        expected: { kind: 'number', value: 20, unit: 'kHz', tol: 0.05 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'kHz' }, msg: 'Ez a teljes kilengés, $f_{\\max}-f_{\\min}$. A löket ennek a fele: a vivőtől mért legnagyobb eltérés.' },
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'Az 5 kHz ($\\Phi_D=2$ rad-ot feltételezve) nem egyezik a képpel: akkor a frekvencia csak 45 és 55 kHz között változna. A képen a legritkább periódus kb. 2,3-szorosa a legsűrűbbnek.' },
          { when: { kind: 'number', value: 800, unit: 'kHz' }, msg: 'Ez a képen látható hallgatói válasz, és lehetetlen: nagyobb, mint maga az 50 kHz-es vivő. FM-nél a löket a pillanatnyi frekvencia szélsőértékeiből jön: $(70-30)/2$.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{f_{\\max}-f_{\\min}}{2}$

**Behelyettesítés:** $f_{\\max}\\mapsto70\\ \\mathrm{kHz}$, $f_{\\min}\\mapsto30\\ \\mathrm{kHz}$

**Számolva:** $f_D=20\\ \\mathrm{kHz}$

A képről pixelpontosan leolvasott völgyhelyekből számolt pillanatnyi frekvenciára illesztett szinusz is ezt adja: $f_v\\approx50{,}1$ kHz, $f_D\\approx20{,}0$ kHz. A frekvenciamaximum kb. 13 µs-ra van a moduláló maximumától; PM-nél 100 µs lenne.`,
      },
      {
        id: 'phid',
        prompt: 'b) Mekkora a fázislöket?',
        placeholder: 'rad',
        hints: ['Szinuszos modulációnál a fázislöket a modulációs index.', '$\\Phi_D=f_D/f_m$'],
        expected: { kind: 'number', value: 8, unit: 'rad', tol: 0.05 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'rad' }, msg: 'A hallgató a moduláló jel 2 V-os csúcsát vette fázislöketnek. Ehhez 1 rad/V érzékenységet kellene feltételezni, ami nincs megadva. A fázislöket $f_D/f_m=20/2{,}5$.' },
          { when: { kind: 'number', value: 0.4, unit: 'rad' }, msg: 'A vivőfrekvenciával osztottál ($20/50$). A fázislöket a **moduláló** frekvenciával osztott frekvencialöket.' },
          { when: { kind: 'number', value: 50.27, unit: 'rad' }, msg: 'A $2\\pi$ fölösleges: $\\Phi_D=f_D/f_m$ (a $2\\pi$ az integrálásnál kiesik).' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{f_D}{f_m}$

**Behelyettesítés:** $f_D\\mapsto20\\cdot10^3\\ \\mathrm{Hz}$, $f_m\\mapsto2{,}5\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $\\Phi_D=8\\ \\mathrm{rad}$

A fázis tehát kb. $\\pm1{,}3$ periódussal tér el a modulálatlan vivőétől.`,
      },
      {
        id: 'demod',
        prompt: 'c) Melyik demodulátor-felépítés jó ehhez az FM-jelhez?',
        hints: ['A frekvenciaváltozást először amplitúdóváltozássá kell alakítani.', 'Mi teszi ezt meg: egy frekvenciafüggő átvitelű tag (differenciáló, hangolt kör lejtője).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'határoló → diszkriminátor (HPF-lejtő) → burkolódetektor → aluláteresztő szűrő', correct: true },
            { text: 'közvetlenül burkolódetektor (dióda + RC-tag), utána aluláteresztő szűrő', why: 'Az FM-jel burkolója állandó (Pk-Pk 14,8 V végig), a burkolódetektor kimenetén nincs információ. Előbb diszkriminátorral AM-szerűvé kell alakítani.' },
            { text: 'szorzás a visszaállított, modulálatlan vivővel, majd aluláteresztő szűrő', why: 'Ez a koherens AM-demodulátor (DSB-SC, SSB). FM-nél a szorzat a fázist adja, és a fáziskülönbség ±8 rad-ot is elér, nem a moduláló jelet.' },
            { text: 'egyetlen aluláteresztő szűrő 2,5 kHz-es határfrekvenciával', why: 'Az FM-jel spektruma az 50 kHz körül van, 2,5 kHz-en nincs összetevője; a szűrő kimenete nulla lenne.' },
          ],
        },
        explain: `A diszkriminátor a frekvenciaváltozást amplitúdóváltozássá alakítja (a kimenet burkolója követi a pillanatnyi frekvenciát), ezt veszi le a burkolódetektor. A határoló az amplitúdózajt vágja le. Másik jó megoldás a **PLL** (fázisdetektor, hurokszűrő, VCO): a VCO vezérlőfeszültsége maga a moduláló jel.

A hallgató c) válasza (felüláteresztő szűrés, majd AM-demodulátor) helyes, csak a határoló hiányzik belőle.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | **FM**: a legsűrűbb rész a moduláló jel maximumánál van (PM-nél 1 osztással korábban lenne) |
| b) | $f_{\\max}\\approx70$ kHz, $f_{\\min}\\approx30$ kHz, $f_D\\approx20\\ \\mathrm{kHz}$, $\\Phi_D=f_D/f_m\\approx8\\ \\mathrm{rad}$ |
| c) | határoló → diszkriminátor → burkolódetektor → szűrő, vagy PLL |

**Csapdák:** a hallgatói b) PM-logikával a 2 V-os csúcsot vette 2 rad-nak, és 800 kHz-es löketet kapott, ami nagyobb a vivőnél. A régi gyűjtemény 2 rad / 5 kHz értéke sem egyezik a képpel: 5 kHz-nél a periódusidő csak ±10 %-ot változna, a képen viszont több mint kétszeres a különbség.`,
  },

  // ------------------------------------------------------------------ K11
  {
    id: 'v21_K11',
    exam: '2021/K11',
    topic: 'v21_analog',
    title: 'AM-DSB: 240 kHz, 60 %, 16 V csúcs',
    statement: `Egy hagyományos (vivős) AM-DSB modulátor 240 kHz vivőfrekvenciájú jelet állít elő. A moduláló jel 30 kHz-es szinuszos jel, a modulációs mélység $m=60\\,\\%$. A modulált jel csúcsértéke 16 V. Ez a burkoló legnagyobb értéke, egyben a jel legnagyobb pillanatértéke. A vivő és a moduláló jel is koszinuszos, $t=0$-ban nulla kezdőfázissal. A modulált jel 1 Ω-os ellenállásra jut.

- a) Rajzolja fel léptékhelyesen a modulált jelet a $t=0$ pillanattól legalább 66,7 µs-ig (két moduláló periódus), a burkolóval együtt!
- b) Írja fel a modulált jel időfüggvényét számértékekkel! Ha a képletben a frekvenciákat kHz-ben írja be, milyen egységben kell az időt behelyettesíteni? Milyen frekvenciájú spektrális összetevői vannak a jelnek, és mekkora ezek amplitúdója?
- c) Mekkora a modulált jel átlagteljesítménye az 1 Ω-os ellenálláson?

**Eltérés az eredeti (2021-es) szövegtől:**
- „A modulált jel csúcsértéke 16 V!”: kétértelmű, hogy minek a csúcsa. Ha a vivő amplitúdója lenne, $U_m=9{,}6$ V, 4,8 V-os oldalsávok és 151 W jönne ki. Pontosítva: a burkoló maximuma, $U(1+m)$, a tárgy anyaga szerint.
- A terhelés hiányzott, pontosítva: 1 Ω (a tárgy szokása).
- A kezdőfázisok hiányoztak, pontosítva: koszinusz, nulla fázis.
- „AM-DSB”: vivős AM, mert DSB-SC-nél nincs értelme a modulációs mélységnek.
- „Milyen egységben kell az időt behelyettesíteni?”: a frekvencia egységétől függ; pontosítva: kHz-ben írt frekvenciákhoz.
- „legalább 66µs” → 66,7 µs (két moduláló periódus) $t=0$-tól.
- Az eredmény nem változott: $U=10$ V, $U_m=6$ V, 3/10/3 V-os vonalak 210/240/270 kHz-en, $P=59$ W.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K11), pontosítva',
    start: `Írd fel az AM-DSB jelet: $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$, ahol $U_m=mU$. A megadott 16 V a **burkoló maximuma**, $U(1+m)$, ebből jön vissza a vivő amplitúdója.

- Először $U$, aztán $U_m$ és az oldalsávok amplitúdója ($U_m/2$).
- A spektrum három vonal: $f_v$ és $f_v\\pm f_m$.
- A rajzhoz a két periódusidő aránya kell; a 66,7 µs két moduláló periódus.
- Az átlagteljesítmény a három vonal teljesítményének összege (1 Ω-on).`,
    steps: [
      {
        id: 'u',
        prompt: 'b) Mekkora a vivő amplitúdója, $U$?',
        placeholder: 'V',
        hints: ['A csúcsérték a burkoló maximuma: $\\hat s=U(1+m)$.', '$U=16/(1+0{,}6)$'],
        expected: { kind: 'number', value: 10, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'V' }, msg: 'A 16 V a modulált jel **csúcsa**, $U(1+m)$. A vivő amplitúdójához $1{,}6$-tal osztani kell.' },
          { when: { kind: 'number', value: 9.6, unit: 'V' }, msg: 'Ez $0{,}6\\cdot16$. A csúcs $U(1+m)$, tehát $U=16/1{,}6$.' },
          { when: { kind: 'number', value: 40, unit: 'V' }, msg: 'Ez $16/(1-0{,}6)$: a burkoló minimumával számoltál. A 16 V a maximum: $U(1+m)$.' },
        ],
        explain: `**Képlet:** $U=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto16\\ \\mathrm{V}$, $m\\mapsto0{,}6$

**Számolva:** $U=16/1{,}6=10\\ \\mathrm{V}$`,
      },
      {
        id: 'um',
        prompt: 'b) Mekkora a burkoló kilengése, $U_m$?',
        placeholder: 'V',
        hints: ['$m=U_m/U$'],
        expected: { kind: 'number', value: 6, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 9.6, unit: 'V' }, msg: 'A modulációs mélységet a **vivő** amplitúdójára kell vetíteni, nem a csúcsra: $U_m=0{,}6\\cdot10$.' },
        ],
        explain: `**Képlet:** $U_m=mU$

**Behelyettesítés:** $m\\mapsto0{,}6$, $U\\mapsto10\\ \\mathrm{V}$

**Számolva:** $U_m=6\\ \\mathrm{V}$

A burkoló $10-6=4$ V és $10+6=16$ V között leng.`,
      },
      {
        id: 'st',
        prompt: 'b) Írd fel az időfüggvényt számokkal, $t$-t **ms-ban** véve! (pl. `(a + b*cos(c*pi*t))*cos(d*pi*t)`)',
        hints: ['$s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$', 'kHz-ben: $f_m=30$, $f_v=240$; $U=10$, $U_m=6$.'],
        expected: { kind: 'formula', expr: '(10 + 6*cos(60*pi*t))*cos(480*pi*t)', vars: { t: [0, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: '(16 + 9.6*cos(60*pi*t))*cos(480*pi*t)', vars: { t: [0, 0.05] } }, msg: 'A 16 V-ot vetted vivőamplitúdónak: így a csúcs 25,6 V lenne. $U=16/1{,}6=10\\ \\mathrm{V}$.' },
          { when: { kind: 'formula', expr: '(10 + 6*cos(480*pi*t))*cos(60*pi*t)', vars: { t: [0, 0.05] } }, msg: 'Felcserélted: a burkolóban a moduláló (30 kHz), a vivőben a 240 kHz áll.' },
        ],
        explain: `**Képlet:** $s(t)=[U+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$

**Behelyettesítés:** $U\\mapsto10\\ \\mathrm{V}$, $U_m\\mapsto6\\ \\mathrm{V}$, $f_m\\mapsto30$, $f_v\\mapsto240$ (kHz)

**Számolva:** $s(t)=[10+6\\cos(60\\pi t)]\\cos(480\\pi t)\\ \\mathrm{V}$`,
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
        explain: '$1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=10^3\\cdot10^{-3}=1$, ezért a kHz-ben írt frekvenciák mellett $t$ ms-ban értendő. A hallgató is így válaszolt („kHz ⇒ ms”).',
      },
      {
        id: 'oldal_a',
        prompt: 'b) Mekkora egy oldalsáv amplitúdója?',
        placeholder: 'V',
        hints: ['A $\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$ azonosság kettéosztja a burkoló kilengését.', 'Oldalsáv: $U_m/2$.'],
        expected: { kind: 'number', value: 3, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'Ez $U_m$, a burkoló teljes kilengése. A szorzat szétbontásakor ez **két** oldalsáv között oszlik meg: $U_m/2$.' },
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Kétszer feleztél. $U_m=6\\ \\mathrm{V}$, az oldalsáv ennek a fele.' },
        ],
        explain: `**Képlet:** $A_\\text{oldal}=\\dfrac{U_m}{2}$

**Behelyettesítés:** $U_m\\mapsto6\\ \\mathrm{V}$

**Számolva:** $A_\\text{oldal}=3\\ \\mathrm{V}$`,
      },
      {
        id: 'f_also',
        prompt: 'b) Milyen frekvencián van az alsó oldalsáv?',
        placeholder: 'kHz',
        hints: ['Az oldalsávok a vivőtől a moduláló frekvenciányira vannak.', '$f_v-f_m=240-30$ kHz'],
        expected: { kind: 'number', value: 210, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 225, unit: 'kHz' }, msg: 'Az oldalsáv $f_v\\pm f_m$-en van, nem $f_v\\pm f_m/2$-n.' },
          { when: { kind: 'number', value: 270, unit: 'kHz' }, msg: 'Ez a **felső** oldalsáv ($f_v+f_m$). Az alsó $f_v-f_m$.' },
        ],
        explain: `**Képlet:** $f_v\\pm f_m$

**Behelyettesítés:** $240\\pm30\\ \\mathrm{kHz}$

**Számolva:** alsó 210 kHz, felső 270 kHz.

| frekvencia | amplitúdó |
|---|---|
| 210 kHz | 3 V |
| 240 kHz | 10 V |
| 270 kHz | 3 V |`,
      },
      {
        id: 'periodusok',
        prompt: 'a) A rajzhoz: hány vivőperiódus esik a kért 66,7 µs-os (két moduláló periódusnyi) szakaszra?',
        hints: ['Egy moduláló periódusra $f_v/f_m$ vivőperiódus jut.', '$240/30=8$, és két moduláló periódust rajzolunk.'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ez egy moduláló periódusra (33,3 µs) jut. A 66,7 µs kettő.' },
          { when: { kind: 'number', value: 0.125, unit: '' }, msg: 'Fordítva osztottál: $T_m/T_v=f_v/f_m=240/30$.' },
        ],
        explain: `**Képlet:** $\\dfrac{2T_m}{T_v}=\\dfrac{2f_v}{f_m}$

**Behelyettesítés:** $T_v=\\frac{1}{240\\,\\mathrm{kHz}}=4{,}17\\ \\mathrm{\\mu s}$, $T_m=\\frac{1}{30\\,\\mathrm{kHz}}=33{,}3\\ \\mathrm{\\mu s}$

**Számolva:** $2\\cdot8=16$ vivőhullám 66,7 µs alatt. Rajz: szaggatott burkoló $\\pm[10+6\\cos(2\\pi f_mt)]$ 4 és 16 V között; $t=0$-ban a csúcs 16 V, $t=16{,}7\\ \\mathrm{\\mu s}$-nál a legkisebb csúcs 4 V.`,
      },
      {
        id: 'burkolo_min',
        prompt: 'a) Mekkora a rajzon a legkisebb vivőcsúcs (a burkoló minimuma)?',
        placeholder: 'V',
        hints: ['A burkoló $U\\pm U_m$ között leng.'],
        expected: { kind: 'number', value: 4, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: 'V' }, msg: 'Nulla csak $m=100\\,\\%$-nál lenne. Itt $U-U_m=10-6$.' },
          { when: { kind: 'number', value: 6.4, unit: 'V' }, msg: 'Ez $16\\cdot(1-0{,}6)$. A burkoló minimuma $U(1-m)=10\\cdot0{,}4$.' },
        ],
        explain: `**Képlet:** $U_{\\min}=U-U_m$

**Behelyettesítés:** $U\\mapsto10\\ \\mathrm{V}$, $U_m\\mapsto6\\ \\mathrm{V}$

**Számolva:** $U_{\\min}=4\\ \\mathrm{V}$: a jel sosem megy nullára (nincs túlmoduláció).`,
      },
      {
        id: 'p',
        prompt: 'c) Mekkora a jel átlagteljesítménye 1 Ω-on?',
        placeholder: 'W',
        hints: ['A különböző frekvenciájú koszinuszok teljesítményei összeadódnak.', '$P=U^2/2+2\\cdot(U_m/2)^2/2$'],
        expected: { kind: 'number', value: 59, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 128, unit: 'W' }, msg: 'Ez $16^2/2$: a csúcsértéket vetted egy szinusz amplitúdójának. Az AM-jel csúcsa ritkán fordul elő; számolj vonalanként.' },
          { when: { kind: 'number', value: 50, unit: 'W' }, msg: 'Ez csak a **vivő** teljesítménye. Hozzá kell adni a két oldalsáv $2\\cdot3^2/2=9\\ \\mathrm{W}$-ját.' },
          { when: { kind: 'number', value: 86, unit: 'W' }, msg: 'Az oldalsávokat $U_m=6\\ \\mathrm{V}$-tal számoltad. Egy oldalsáv amplitúdója $U_m/2=3\\ \\mathrm{V}$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{U^2}{2}+2\\cdot\\dfrac{(U_m/2)^2}{2}$

**Behelyettesítés:** $U\\mapsto10\\ \\mathrm{V}$, $U_m/2\\mapsto3\\ \\mathrm{V}$

**Számolva:** $P=50+9=59\\ \\mathrm{W}$

A teljesítmény kb. 85 %-a a vivőben van, az oldalsávokban csak kb. 15 %.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| vivőamplitúdó | $U=16/1{,}6=10$ V, $U_m=6$ V |
| időfüggvény | $s(t)=[10+6\\cos(60\\pi t)]\\cos(480\\pi t)$ V, $t$ ms-ban |
| spektrum | 210 kHz: 3 V; 240 kHz: 10 V; 270 kHz: 3 V |
| rajz | 66,7 µs = 2 moduláló periódus, 16 vivőhullám, burkoló 4…16 V |
| átlagteljesítmény | $P=50+9=59$ W (1 Ω) |

**Csapdák:** a 16 V a csúcs, nem $U$; az oldalsáv $U_m/2$; a teljesítményt nem a csúcsból ($16^2/2$) számoljuk. A hallgatói megoldás számai helyesek, az általános képletben két elírás van, a c) rész nem látszik.`,
  },
]
