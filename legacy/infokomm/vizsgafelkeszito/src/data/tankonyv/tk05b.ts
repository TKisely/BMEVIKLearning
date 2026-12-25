import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema05.tex, 15–27. feladat.
// Kihagyva: 16. feladat (FM-jel képletből: 500 kHz, 5 rad) = 2013/6 elővizsga (f03_szogmod.ts, e13_6), azonos számokkal.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 15.
  {
    id: 'tk05_15',
    exam: 'TK 5.15',
    topic: 'tk05',
    title: 'AM/SSB-SC/LSB spektrum',
    statement: `Adott egy jel frekvenciatartománybeli képe (a táblára rajzolva): háromszög alakú spektrum, amely 100 Hz-nél a legnagyobb, 500 Hz-nél nulla, és a jel egyenszintje zérus. A vivő frekvenciája 5 kHz.

- a) Adja meg az ebből előálló AM/SSB-SC/LSB modulált jel spektrumát!
- b) Tegyen javaslatot a jel előállítására!
- c) Mi az SSB előnye és hátránya?`,
    source: 'Tankönyv 5. fejezet, 15. feladat · ALL-IN 112…113. oldal (aiD_5_19), saját megoldás',
    start: `Rajzold fel a moduláló jel spektrumát (0 és 500 Hz között, csúcs 100 Hz-en), és mellé egy frekvenciatengelyt a vivővel. Bontsd a nevet: **SSB** = egy oldalsáv, **SC** = elnyomott vivő, **LSB** = az alsó oldalsáv marad.

- a) Gondold végig, hova kerül egy $f$ frekvenciájú összetevő az alsó oldalsávban, és ebből a spektrum szélei és csúcsa.
- b) Induló pont a DSB-SC (szorzó), utána valamit el kell távolítani.
- c) Hasonlítsd össze a DSB-vel: sávszélesség, teljesítmény, vevő bonyolultsága.`,
    steps: [
      {
        id: 'hova',
        prompt: 'LSB-nél hova kerül a moduláló jel egy $f$ frekvenciájú összetevője?',
        hints: ['DSB-nél két helyre kerülne: a vivő fölé és alá. Az LSB ebből az egyiket tartja meg.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_v-f$-re (a vivő alá, tükrözve)', correct: true },
            { text: '$f_v+f$-re (a vivő fölé)', why: 'Ez a felső oldalsáv (USB). Az LSB az alsót tartja meg.' },
            { text: '$f_v-f$-re és $f_v+f$-re is', why: 'Ez a kétoldalsávos (DSB) eset. SSB-nél csak egy oldalsáv marad.' },
            { text: 'Az $f$ frekvencián marad, csak erősítve', why: 'A moduláció lényege éppen a frekvenciaeltolás a vivő környezetébe; alapsávban maradva nem lenne modulált jel.' },
          ],
        },
        explain: 'Az alsó oldalsávban az $f$ összetevő $f_v-f$-re kerül. Mivel a nagyobb $f$ kisebb frekvenciára kerül, a spektrum **tükrözve** jelenik meg a vivő alatt.',
      },
      {
        id: 'also_szel',
        prompt: 'a) Hol van az LSB spektrum alsó széle (ahová az 500 Hz-es összetevő kerül)?',
        hints: ['$f_v-f$ az $f=500\\ \\mathrm{Hz}$ összetevőre.', '$5\\ \\mathrm{kHz}-0{,}5\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 4.5, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 5.5, unit: 'kHz' }, msg: 'Ez a felső oldalsáv széle ($f_v+f$). Az LSB a vivő **alatt** van.' },
          { when: { kind: 'number', value: 4.9, unit: 'kHz' }, msg: 'Ez a csúcs helye (a 100 Hz-es összetevő). A szélét az 500 Hz-es összetevő adja.' },
        ],
        explain: `**Képlet:** $f=f_v-f_{\\max}$

**Behelyettesítés:** $f_v\\mapsto5\\ \\mathrm{kHz}$, $f_{\\max}\\mapsto0{,}5\\ \\mathrm{kHz}$

**Számolva:** $5-0{,}5=4{,}5\\ \\mathrm{kHz}$

A spektrum 4,5 és 5 kHz között van; 4,5 kHz-en nulla.`,
      },
      {
        id: 'csucs',
        prompt: 'a) Hol van az LSB spektrum maximuma?',
        hints: ['A moduláló spektrum 100 Hz-en a legnagyobb.', '$5\\ \\mathrm{kHz}-0{,}1\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 4.9, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 5.1, unit: 'kHz' }, msg: 'Ez a felső oldalsávé lenne. LSB-nél $f_v-f$.' },
          { when: { kind: 'number', value: 4.6, unit: 'kHz' }, msg: 'A spektrumot nem tükrözted: a 100 Hz-es összetevő a vivőhöz **közel**, 4,9 kHz-re kerül, nem a sáv aljára.' },
        ],
        explain: `**Képlet:** $f=f_v-100\\ \\mathrm{Hz}$

**Számolva:** $5-0{,}1=4{,}9\\ \\mathrm{kHz}$

A csúcs a vivő közelében van, a spektrum innen 4,5 kHz felé lineárisan, 5 kHz felé meredeken csökken nullára.`,
      },
      {
        id: 'vivo',
        prompt: 'a) Van-e spektrumvonal az 5 kHz-es vivőfrekvencián? (igen / nem)',
        hints: ['Mit jelent az SC rövidítés?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Az SC (suppressed carrier) éppen azt jelenti, hogy a vivőt elnyomjuk. Ráadásul a moduláló jel egyenszintje is 0, így 5 kHz-en a spektrum is nulla.' }],
        explain: 'Nincs: SC = elnyomott vivő. A moduláló jelnek nincs egyenszintje, ezért a spektrum 5 kHz-en nullára fut ki.',
      },
      {
        id: 'savsz',
        prompt: 'Mekkora az LSB jel sávszélessége?',
        hints: ['A 4,5 és 5 kHz közötti tartomány.', 'Hasonlítsd össze: DSB-nél a két oldalsáv együtt $2\\cdot500\\ \\mathrm{Hz}$ lenne.'],
        expected: { kind: 'number', value: 500, unit: 'Hz', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 1000, unit: 'Hz' }, msg: 'Ez a DSB sávszélessége (két oldalsáv). Az SSB-nek csak az egyik kell: fele akkora.' }],
        explain: '**Számolva:** $B=5-4{,}5=0{,}5\\ \\mathrm{kHz}=500\\ \\mathrm{Hz}$, ugyanannyi, mint a moduláló jel legnagyobb frekvenciája. Ez a DSB sávszélességének fele.',
      },
      {
        id: 'eloallitas',
        prompt: 'b) Hogyan állítható elő az LSB jel?',
        hints: ['Előbb állíts elő kétoldalsávos, vivő nélküli jelet, aztán szabadulj meg a fölösleges oldalsávtól.', 'Gondolj arra is, milyen közel van egymáshoz a két oldalsáv 5 kHz-nél.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Szorzó (DSB-SC), utána meredek sávszűrő a felső oldalsáv levágására', correct: true },
            { text: 'Szorzó (DSB-SC), utána aluláteresztő szűrő az alapsáv kiszűrésére', why: 'Az aluláteresztő a demodulátorba való. Itt a két oldalsáv közül kell az egyiket eltávolítani, ehhez a 5 kHz körüli sávszűrő kell.' },
            { text: 'Teljes AM (vivővel), utána burkolódetektor', why: 'A burkolódetektor demodulál, nem modulál; ráadásul az SC-hez a vivőt el kell nyomni.' },
            { text: 'Frekvenciamodulátor kis lökettel, utána sávszűrő', why: 'Az FM szögmoduláció, a spektruma nem a moduláló spektrum eltoltja. Az SSB lineáris (amplitúdó-) moduláció.' },
          ],
        },
        explain: 'Szorzó (DSB-SC), majd sávszűrő a felső oldalsáv levágására. A két oldalsáv 5 kHz-nél összeér, de ott a spektrum kicsi (0 Hz-en 0), ezért a szűrőnek kb. ±100 Hz-en belül kell áteresztésből zárásba váltania: **nagyon meredek szűrő** kell. Másik út a fázisos (Hilbert-transzformátoros) módszer.',
      },
      {
        id: 'elony',
        prompt: 'c) Melyik páros írja le helyesen az SSB előnyét és hátrányát?',
        hints: ['Előny: mit spórolunk a DSB-hez (és a vivős AM-hez) képest? Hátrány: mi kell a vevőben, ha nincs vivő?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Előny: fele sáv, nincs teljesítmény a vivőn. Hátrány: koherens vétel kell.', correct: true },
            { text: 'Előny: burkolódetektorral vehető. Hátrány: kétszeres sávszélesség.', why: 'Fordítva: az SSB-SC-t **nem** lehet burkolódetektorral venni (vivőhelyreállítás kell), és a sávja a DSB-nek csak a **fele**.' },
            { text: 'Előny: egyszerű előállítás. Hátrány: a vivőn sok teljesítmény megy el.', why: 'Az előállítás éppen bonyolultabb (meredek szűrő vagy fázisos módszer), és vivő nincs a jelben, így arra nem megy teljesítmény.' },
            { text: 'Előny: zajmentes vétel. Hátrány: csak digitális jelre alkalmas.', why: 'Az SSB analóg jelekre is jó (pl. rádióamatőr beszédátvitel), és a zajt sem szünteti meg.' },
          ],
        },
        explain: '**Előny:** fele akkora sávszélesség, és nem megy teljesítmény a vivőre és a második oldalsávra. **Hátrány:** bonyolultabb előállítás, és a vételhez vivőhelyreállítás (koherens demoduláció) kell.',
      },
    ],
    summary: `| | érték |
|---|---|
| LSB spektrum | 4,5…5 kHz, tükrözve |
| maximum | 4,9 kHz |
| vivő | nincs (SC) |
| sávszélesség | 500 Hz (DSB fele) |
| előállítás | szorzó + meredek sávszűrő (vagy fázisos módszer) |

**Csapda:** LSB-nél a spektrum **tükröződik**: a 100 Hz-es csúcs a vivő közelébe (4,9 kHz) kerül, nem a sáv aljára.`,
  },
  // ------------------------------------------------------------------ 17.
  {
    id: 'tk05_17',
    exam: 'TK 5.17',
    topic: 'tk05',
    title: 'Milyen moduláció? 250 kHz, 18 kHz-es sáv',
    statement: `Egy modulátor az $s_m(t)=3\\,[\\mathrm V]\\cos(3\\pi t[\\mathrm{ms}]+2)$ bemenő jelre
$$s(t)=4\\,[\\mathrm V]\\cos\\bigl(500\\pi t[\\mathrm{ms}]+21+5\\sin(3\\pi t[\\mathrm{ms}]+2)\\bigr)$$
jelet állít elő.

- a) Milyen modulációról van szó?
- b) Mekkora a moduláló és a modulált jel amplitúdója?
- c) Mekkora a fázis- és a frekvencialöket?
- d) Mekkora a vivőfrekvencia és a sávszélesség?`,
    source: 'Tankönyv 5. fejezet, 17. feladat · TMIT P.4.4, 2021. márc. 8-i gyakorlat, 5-ösöm 3. oldal (5o_03_1)',
    start: `Bontsd a koszinusz argumentumát három részre: a $t$-vel arányos tag a vivőé, az állandó csak kezdőfázis, a $t$-től függő maradék a modulációs tartalom $\\mu(t)$.

- a) Hasonlítsd össze $\\mu(t)$-t és a **deriváltját** a moduláló jellel: amelyik arányos vele, az dönt FM és PM között.
- b) A koszinuszok előtti szorzók.
- c) A fázislöket $\\max|\\mu|$, a frekvencialöket $\\max|\\mu'|/2\\pi$. Vigyázz: $t$ ms-ban van, így a frekvenciák kHz-ben jönnek ki.
- d) A vivő a $t$ együtthatójából, a sáv a Carson-szabályból (c)-re épül).`,
    steps: [
      {
        id: 'fajta',
        prompt: 'a) Milyen modulációról van szó?',
        hints: ['A modulációs tartalom $\\mu(t)=5\\sin(3\\pi t+2)$, a moduláló jel $3\\cos(3\\pi t+2)$.', 'Deriváld $\\mu(t)$-t: milyen függvény lesz, és mivel arányos?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'FM, mert $\\mu\'(t)$ arányos a moduláló jellel', correct: true },
            { text: 'PM, mert $\\mu(t)$ arányos a moduláló jellel', why: '$\\mu(t)$ szinusz, a moduláló jel koszinusz: nem arányosak. A derivált, $15\\pi\\cos(3\\pi t+2)$ az arányos, ez FM.' },
            { text: 'AM, mert a jel amplitúdója 4 V', why: 'Az amplitúdó állandó (4 V), csak a fázis változik: ez szögmoduláció.' },
            { text: 'PM, mert a 21 rad állandó fázist ad hozzá', why: 'A 21 rad csak kezdőfázis, nem változik az idővel, nem hordoz információt.' },
          ],
        },
        explain: `$\\mu(t)=5\\sin(3\\pi t+2)$, ennek deriváltja $\\mu'(t)=15\\pi\\cos(3\\pi t+2)=5\\pi\\cdot s_m(t)$.

A pillanatnyi frekvencia eltérése tehát a moduláló jellel arányos: **FM**. PM-nél maga a tartalom lenne koszinusz.`,
      },
      {
        id: 'ampl',
        prompt: 'b) Mekkora a modulált jel amplitúdója?',
        hints: ['A modulált jel képletében a koszinusz előtti szorzó.'],
        expected: { kind: 'number', value: 4, unit: 'V', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'V' }, msg: 'A 3 V a **moduláló** jel amplitúdója. A modulált jelé az $s(t)$ előtti szorzó.' },
          { when: { kind: 'number', value: 5, unit: 'V' }, msg: 'Az 5 a szinusz előtt a fázislöket (rad), nem amplitúdó.' },
        ],
        explain: 'A moduláló jel amplitúdója $\\hat s_m=3\\ \\mathrm V$, a modulált jelé $\\hat s=4\\ \\mathrm V$ (a koszinuszok előtti szorzók). Szögmodulációnál ez nem változik a modulációval.',
      },
      {
        id: 'fm',
        prompt: 'c) Mekkora a moduláló jel frekvenciája?',
        hints: ['A moduláló tag $3\\pi t$, és $2\\pi f_m t$ alakú.', '$f_m=3\\pi/2\\pi$, $t$ ms-ban van, ezért kHz.'],
        expected: { kind: 'number', value: 1.5, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'A $3\\pi$ együtthatót csak $\\pi$-vel osztottad. $2\\pi f_m=3\\pi$, tehát $2\\pi$-vel kell osztani.' },
          { when: { kind: 'number', value: 1.5, unit: 'Hz' }, msg: 'A $t$ ms-ban van, ezért az eredmény $1/\\mathrm{ms}=\\mathrm{kHz}$, nem Hz.' },
        ],
        explain: `**Képlet:** $2\\pi f_m=3\\pi$

**Számolva:** $f_m=\\dfrac{3\\pi}{2\\pi}=1{,}5\\ \\tfrac1{\\mathrm{ms}}=1{,}5\\ \\mathrm{kHz}$`,
      },
      {
        id: 'phid',
        prompt: 'c) Mekkora a fázislöket?',
        hints: ['$\\Phi_D=\\max|\\mu(t)|$, a szinusz legnagyobb értéke 1.'],
        expected: { kind: 'number', value: 5, unit: 'rad', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 21, unit: 'rad' }, msg: 'A 21 rad állandó kezdőfázis, nem löket: nem változik az idővel.' }],
        explain: '$\\Phi_D=\\max|5\\sin(3\\pi t+2)|=5\\ \\mathrm{rad}$.',
      },
      {
        id: 'fd',
        prompt: 'c) Mekkora a frekvencialöket?',
        hints: ['$f_D=\\max|\\mu\'|/2\\pi$, vagy szinuszos modulációnál $f_D=\\Phi_D f_m$.', '$f_D=5\\cdot1{,}5\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 7.5, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3.333, unit: 'kHz' }, msg: 'Osztottál szorzás helyett. $f_D=\\Phi_D\\cdot f_m$.' },
          { when: { kind: 'number', value: 47.12, unit: 'kHz' }, msg: 'Ez $\\max|\\mu\'|=15\\pi$, de ez körfrekvencia (rad/ms). Még $2\\pi$-vel osztani kell.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{\\max|\\mu'|}{2\\pi}=\\Phi_D f_m$

**Behelyettesítés:** $\\Phi_D\\mapsto5\\ \\mathrm{rad}$, $f_m\\mapsto1{,}5\\ \\mathrm{kHz}$

**Számolva:** $f_D=\\dfrac{5\\cdot3\\pi}{2\\pi}=7{,}5\\ \\mathrm{kHz}$`,
      },
      {
        id: 'fv',
        prompt: 'd) Mekkora a vivőfrekvencia?',
        hints: ['A vivő tagja $500\\pi t$, $t$ ms-ban.', '$f_v=500\\pi/2\\pi$ kHz.'],
        expected: { kind: 'number', value: 250, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 500, unit: 'kHz' }, msg: 'Csak $\\pi$-vel osztottál. $2\\pi f_v=500\\pi$, tehát $f_v=250$.' }],
        explain: `**Képlet:** $2\\pi f_v=500\\pi$

**Számolva:** $f_v=250\\ \\tfrac1{\\mathrm{ms}}=250\\ \\mathrm{kHz}$`,
      },
      {
        id: 'carson',
        prompt: 'd) Mekkora a sávszélesség a Carson-szabály szerint?',
        hints: ['$B_v\\approx2(f_D+f_m)$', '$2(7{,}5+1{,}5)\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 18, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'Ez csak $2f_D$. A Carson-szabályban a moduláló frekvencia is benne van: $2(f_D+f_m)$.' },
          { when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'Lemaradt a 2-es szorzó: a sáv a vivő **mindkét** oldalán kiterjed.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto7{,}5\\ \\mathrm{kHz}$, $f_m\\mapsto1{,}5\\ \\mathrm{kHz}$

**Számolva:** $B_v\\approx2\\cdot9=18\\ \\mathrm{kHz}$`,
      },
      {
        id: 'bovebb',
        prompt: 'd) A gyakorlaton használt bővebb becslés: $B_v\\approx2f_m(1+\\sqrt{\\Phi_D}+\\Phi_D)$. Mennyi ez?',
        hints: ['$2\\cdot1{,}5\\cdot(1+\\sqrt5+5)$ kHz'],
        expected: { kind: 'number', value: 24.7, unit: 'kHz', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 18, unit: 'kHz' }, msg: 'Ez a Carson-szabály eredménye. Itt a bővebb képletet kérjük, $\\sqrt{\\Phi_D}$-s taggal.' }],
        explain: `**Behelyettesítés:** $f_m\\mapsto1{,}5\\ \\mathrm{kHz}$, $\\Phi_D\\mapsto5$

**Számolva:** $2\\cdot1{,}5\\cdot(1+2{,}236+5)\\approx24{,}7\\ \\mathrm{kHz}$

A Carson-becslés (18 kHz) a teljesítmény kb. 98 %-át fedi le; ez a bővebb becslés több oldalvonalat is számol.`,
      },
    ],
    summary: `| | érték |
|---|---|
| moduláció | FM ($\\mu'$ arányos $s_m$-mel) |
| amplitúdók | 3 V (moduláló), 4 V (modulált) |
| $\\Phi_D$, $f_D$ | 5 rad, 7,5 kHz |
| $f_v$ | 250 kHz |
| $B_v$ (Carson) | 18 kHz (bővebb becsléssel 24,7 kHz) |

**Csapda:** $t$ ms-ban van, ezért minden frekvencia kHz; a 21 rad csak kezdőfázis.`,
  },
  // ------------------------------------------------------------------ 18.
  {
    id: 'tk05_18',
    exam: 'TK 5.18',
    topic: 'tk05',
    title: 'AM-DSB: 60 kHz, 20 %, 1,8 V csúcs',
    statement: `AM-DSB modulátor, 60 kHz-es vivő, 10 kHz-es szinuszos moduláló jel, $m=20\\%$, a modulált jel csúcsértéke 1,8 V.

- a) Rajzolja fel léptékhelyesen a jel legalább 200 µs-os szakaszát!
- b) Adja meg az időfüggvényt, a spektrális komponenseket és a moduláló jel amplitúdóját!
- c) Hogyan demodulálná? Adja meg a blokkvázlatot és a demodulátor specifikációját!`,
    source: 'Tankönyv 5. fejezet, 18. feladat · TMIT P.4.3, 2021. márc. 8-i gyakorlat, 5-ösöm 3. oldal (5o_03_2)',
    start: `Írd fel az AM-DSB alakot: $s(t)=[U_v+U_m\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$, $U_m=mU_v$. A kulcs: az 1,8 V a **jel csúcsértéke**, vagyis a burkoló maximuma, nem a vivő amplitúdója.

- b) Először $U_v$, abból $U_m$, aztán a három spektrumvonal ($f_v$ és $f_v\\pm f_m$).
- a) A rajzhoz a periódusidők kellenek: hány moduláló és hány vivőperiódus fér 200 µs-ba.
- c) Döntsd el $m$ alapján, jó-e a burkolódemodulátor, és add meg az RC két korlátját.`,
    steps: [
      {
        id: 'csucs',
        prompt: 'Mit jelent az 1,8 V-os csúcsérték a modell jeleivel?',
        hints: ['A burkoló $U_v-U_m$ és $U_v+U_m$ között ingadozik. Hol éri el a jel a legnagyobb értékét?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$U_v(1+m)=1{,}8\\ \\mathrm V$', correct: true },
            { text: '$U_v=1{,}8\\ \\mathrm V$', why: 'A vivő amplitúdója a burkoló **középértéke**. A jel csúcsa a burkoló maximumán van, ami $U_m$-mel nagyobb.' },
            { text: '$U_v(1-m)=1{,}8\\ \\mathrm V$', why: 'Ez a burkoló **minimuma**. A csúcsérték a maximum.' },
            { text: '$U_m=1{,}8\\ \\mathrm V$', why: '$U_m$ a burkoló kilengése a középérték körül, ez 20 %-os modulációnál jóval kisebb a csúcsnál.' },
          ],
        },
        explain: 'A burkoló maximuma $U_v+U_m=U_v(1+m)$, és ott a vivő is eléri az 1-et, ezért ez a jel csúcsértéke.',
      },
      {
        id: 'uv',
        prompt: 'b) Mekkora a vivő amplitúdója, $U_v$?',
        hints: ['$U_v(1+m)=1{,}8\\ \\mathrm V$', '$U_v=1{,}8/1{,}2$'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1.8, unit: 'V' }, msg: 'A csúcsértéket vetted vivőamplitúdónak. A csúcs $U_v(1+m)$, ebből kell visszaszámolni.' },
          { when: { kind: 'number', value: 2.25, unit: 'V' }, msg: 'Ez $1{,}8/(1-m)$: a csúcsot a burkoló minimumának vetted.' },
          { when: { kind: 'number', value: 1.44, unit: 'V' }, msg: 'Ez $1{,}8\\cdot(1-m)$: nem levonni kell 20 %-ot, hanem $(1+m)$-mel **osztani**.' },
        ],
        explain: `**Képlet:** $U_v=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto1{,}8\\ \\mathrm V$, $m\\mapsto0{,}2$

**Számolva:** $U_v=1{,}8/1{,}2=1{,}5\\ \\mathrm V$`,
      },
      {
        id: 'um',
        prompt: 'b) Mekkora a moduláló jel amplitúdója a burkolón, $U_m$?',
        hints: ['$U_m=mU_v$', '$0{,}2\\cdot1{,}5\\ \\mathrm V$'],
        expected: { kind: 'number', value: 0.3, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.36, unit: 'V' }, msg: 'A csúcsértékkel szoroztál ($0{,}2\\cdot1{,}8$). $U_m=mU_v$, a vivő amplitúdójával.' }],
        explain: `**Képlet:** $U_m=mU_v$

**Számolva:** $U_m=0{,}2\\cdot1{,}5=0{,}3\\ \\mathrm V$

Az időfüggvény: $s(t)=[1{,}5+0{,}3\\cos(2\\pi\\cdot10\\,t)]\\cos(2\\pi\\cdot60\\,t)\\ \\mathrm V$, $t$ ms-ban.`,
      },
      {
        id: 'oldal_f',
        prompt: 'b) Milyen frekvencián van az **alsó** oldalsáv vonala?',
        hints: ['Az oldalsávok $f_v\\pm f_m$-en vannak.', '$60-10$ kHz'],
        expected: { kind: 'number', value: 50, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 70, unit: 'kHz' }, msg: 'Ez a felső oldalsáv ($f_v+f_m$). Az alsót kérdeztük.' },
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Ez a moduláló frekvencia. A modulált jelben ez a vivő mellé tolódik: $f_v-f_m$.' },
        ],
        explain: '**Képlet:** $f_v-f_m$. **Számolva:** $60-10=50\\ \\mathrm{kHz}$. A felső oldalsáv $70\\ \\mathrm{kHz}$-en, a vivő $60\\ \\mathrm{kHz}$-en van.',
      },
      {
        id: 'oldal_a',
        prompt: 'b) Mekkora egy oldalsávvonal amplitúdója?',
        hints: ['A $\\cos a\\cos b=\\tfrac12[\\cos(a-b)+\\cos(a+b)]$ azonosság kettéosztja $U_m$-et.', '$U_m/2=0{,}3/2$'],
        expected: { kind: 'number', value: 0.15, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.3, unit: 'V' }, msg: 'Ez $U_m$, a két oldalsáv együtt. Az azonosság $\\tfrac12$-es szorzója miatt egy vonal $U_m/2$.' }],
        explain: `**Képlet:** $U_\\text{oldal}=U_m/2$

**Számolva:** $0{,}3/2=0{,}15\\ \\mathrm V$

| frekvencia | amplitúdó |
|---|---|
| 50 kHz | 0,15 V |
| 60 kHz | 1,5 V |
| 70 kHz | 0,15 V |`,
      },
      {
        id: 'periodus',
        prompt: 'a) A rajzhoz: hány **vivőperiódus** fér el a 200 µs-os szakaszban?',
        hints: ['$T_v=\\frac{1}{60\\,\\mathrm{kHz}}$', '$200\\ \\mathrm{\\mu s}/16{,}7\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 12, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ennyi **moduláló** periódus fér el ($T_m=100\\ \\mathrm{\\mu s}$). A vivőé $T_v=16{,}7\\ \\mathrm{\\mu s}$.' }],
        explain: `**Képlet:** $N=\\dfrac{200\\ \\mathrm{\\mu s}}{T_v}$, $T_v=1/f_v$

**Számolva:** $T_v=16{,}7\\ \\mathrm{\\mu s}$, $N=200/16{,}7=12$

A rajzon 2 moduláló és 12 vivőperiódus van; a burkoló 1,2 V és 1,8 V között ingadozik. (A gyűjtemény kézi rajzán kevesebb vivőperiódus látszik, helyesen 12.)`,
      },
      {
        id: 'demod',
        prompt: 'c) Milyen demodulátor alkalmas, és miért?',
        hints: ['Nézd meg $m$ értékét: nullára csökken-e valaha a burkoló?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Burkolódemodulátor (dióda + RC), mert $m\\le1$', correct: true },
            { text: 'Csak szinkron demodulátor, mert van vivő', why: 'A vivő jelenléte éppen lehetővé teszi az egyszerű burkolódetektort. Szinkron demodulátor is működne, de nem szükséges.' },
            { text: 'Burkolódemodulátor, mert $m>1$', why: '$m=0{,}2<1$. Ha $m>1$ volna, a burkoló nulla alá menne, és a burkolódetektor torzítana.' },
            { text: 'Számláló típusú FM-demodulátor', why: 'Ez AM-jel, a nullátmenetek sűrűsége állandó; az információ az amplitúdóban van.' },
          ],
        },
        explain: 'Mivel $m=0{,}2\\le1$, a burkoló sosem megy nulla alá, így burkolódemodulátor (dióda + párhuzamos RC) használható, a végén az egyenszintet le kell választani.',
      },
      {
        id: 'rc',
        prompt: 'c) $T_v\\ll RC\\ll T_m$. Mekkora a két határ mértani közepe (javasolt RC)?',
        hints: ['$T_v=16{,}7\\ \\mathrm{\\mu s}$, $T_m=100\\ \\mathrm{\\mu s}$', '$RC\\approx\\sqrt{16{,}7\\cdot100}\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 40.8, unit: 'us', tol: 0.03, alt: [40] },
        mistakes: [
          { when: { kind: 'number', value: 58.3, unit: 'us' }, msg: 'Ez a számtani közép. Két nagyságrendileg különböző határ közé a **mértani** közép esik jól: $\\sqrt{T_vT_m}$.' },
          { when: { kind: 'number', value: 16.7, unit: 'us' }, msg: 'Ez $T_v$, az alsó határ. Az RC legyen jóval nagyobb ennél, de jóval kisebb $T_m$-nél.' },
          { when: { kind: 'number', value: 100, unit: 'us' }, msg: 'Ez $T_m$, a felső határ. Ekkora RC mellett a detektor nem követné a burkolót.' },
        ],
        explain: `**Képlet:** $RC\\approx\\sqrt{T_vT_m}$

**Behelyettesítés:** $T_v\\mapsto16{,}7\\ \\mathrm{\\mu s}$, $T_m\\mapsto100\\ \\mathrm{\\mu s}$

**Számolva:** $RC\\approx\\sqrt{1670}\\approx40\\ \\mathrm{\\mu s}$

Így két vivőcsúcs között tartja a feszültséget, de követi a burkolót.`,
      },
    ],
    summary: `| | érték |
|---|---|
| $U_v$, $U_m$ | 1,5 V, 0,3 V |
| $s(t)$ | $[1{,}5+0{,}3\\cos(2\\pi\\cdot10t)]\\cos(2\\pi\\cdot60t)$ V, $t$ ms |
| spektrum | 60 kHz: 1,5 V; 50 és 70 kHz: 0,15 V |
| rajz | 2 moduláló, 12 vivőperiódus 200 µs alatt |
| demodulátor | burkoló, $16{,}7\\ \\mathrm{\\mu s}\\ll RC\\ll100\\ \\mathrm{\\mu s}$ (pl. 40 µs) |

**Csapda:** az 1,8 V a csúcsérték, $U_v(1+m)$, nem a vivő amplitúdója.`,
  },
  // ------------------------------------------------------------------ 19.
  {
    id: 'tk05_19',
    exam: 'TK 5.19',
    topic: 'tk05',
    title: 'AM-DSB: 80 kHz, 25 %, 2,5 V csúcs',
    statement: `AM-DSB, a vivő 80 kHz, a moduláló jel 20 kHz-es szinusz, a csúcsérték 2,5 V, $m=25\\%$.

- a) Rajzolja fel a jel legalább 50 µs-os szakaszát!
- b) Adja meg az időfüggvényt, az időegységet és a komponenseket!`,
    source: 'Tankönyv 5. fejezet, 19. feladat · 5-ösöm 8. oldal (5o_08_3)',
    start: `Ugyanaz a menet, mint minden csúcsértékes AM-feladatnál: a 2,5 V a burkoló maximuma, $U_v(1+m)$. Ebből $U_v$, abból $U_m=mU_v$.

- b) Az időfüggvényben a frekvenciákat kHz-ben írva gondold végig, milyen egységben kell $t$-t behelyettesíteni.
- b) Spektrum: vivő $f_v$-n, oldalsávok $f_v\\pm f_m$-en, $U_m/2$ amplitúdóval.
- a) A rajzhoz: periódusidők és a burkoló két szélső értéke.`,
    steps: [
      {
        id: 'uv',
        prompt: 'Mekkora a vivő amplitúdója, $U_v$?',
        hints: ['A csúcsérték $U_v(1+m)$.', '$U_v=2{,}5/1{,}25$'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.5, unit: 'V' }, msg: 'A csúcsértéket vetted vivőamplitúdónak. A csúcs $U_v(1+m)$.' },
          { when: { kind: 'number', value: 1.875, unit: 'V' }, msg: 'Ez $2{,}5\\cdot(1-m)$. Nem levonni kell 25 %-ot, hanem $(1+m)$-mel osztani.' },
          { when: { kind: 'number', value: 3.333, unit: 'V' }, msg: 'Ez $2{,}5/(1-m)$: a csúcsot a burkoló minimumának vetted.' },
        ],
        explain: `**Képlet:** $U_v=\\dfrac{\\hat s}{1+m}$

**Behelyettesítés:** $\\hat s\\mapsto2{,}5\\ \\mathrm V$, $m\\mapsto0{,}25$

**Számolva:** $U_v=2{,}5/1{,}25=2\\ \\mathrm V$`,
      },
      {
        id: 'um',
        prompt: 'Mekkora a burkoló kilengése, $U_m$?',
        hints: ['$U_m=mU_v=0{,}25\\cdot2$'],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.625, unit: 'V' }, msg: 'A csúcsértékkel szoroztál ($0{,}25\\cdot2{,}5$). $U_m=mU_v$.' }],
        explain: '**Képlet:** $U_m=mU_v$. **Számolva:** $0{,}25\\cdot2=0{,}5\\ \\mathrm V$. Az időfüggvény: $s(t)=[2+0{,}5\\sin(2\\pi\\cdot20\\,t)]\\cos(2\\pi\\cdot80\\,t)\\ \\mathrm V$ (a moduláló szinusz fázisa szabadon választható).',
      },
      {
        id: 'idoegyseg',
        prompt: 'b) Ha az időfüggvényben $2\\pi\\cdot80\\,t$ áll (a frekvencia kHz-ben), milyen egységben kell $t$-t behelyettesíteni?',
        hints: ['A szorzat $f\\cdot t$ legyen mértékegység nélküli: $\\mathrm{kHz}\\cdot ?=1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'ms-ban', correct: true },
            { text: 's-ban', why: 'Akkor a frekvenciát Hz-ben kellene írni ($2\\pi\\cdot80\\,000\\,t$). kHz mellé ms illik.' },
            { text: 'µs-ban', why: 'µs a MHz párja. kHz · µs = $10^{-3}$, nem 1.' },
            { text: 'radiánban', why: 'A radián a teljes szög ($2\\pi ft$) egysége, $t$ időt jelöl.' },
          ],
        },
        explain: '$1\\ \\mathrm{kHz}\\cdot1\\ \\mathrm{ms}=10^3\\cdot10^{-3}=1$, így $2\\pi\\cdot80\\,t$ radiánban jön ki, ha $t$ ms-ban van.',
      },
      {
        id: 'oldal_a',
        prompt: 'b) Mekkora egy oldalsávvonal amplitúdója?',
        hints: ['$U_m/2$'],
        expected: { kind: 'number', value: 0.25, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez $U_m$. A két oldalsáv között megoszlik: egy vonal $U_m/2$.' }],
        explain: '**Képlet:** $U_m/2$. **Számolva:** $0{,}5/2=0{,}25\\ \\mathrm V$. (Véletlenül éppen annyi, mint $m$ számértéke, de ez nem általános szabály.)',
      },
      {
        id: 'felso_f',
        prompt: 'b) Milyen frekvencián van a **felső** oldalsáv?',
        hints: ['$f_v+f_m$'],
        expected: { kind: 'number', value: 100, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez az alsó oldalsáv ($f_v-f_m$).' },
          { when: { kind: 'number', value: 120, unit: 'kHz' }, msg: 'Ez $f_v+2f_m$. Szinuszos modulációnál csak $f_v\\pm f_m$-en van oldalvonal.' },
        ],
        explain: `**Számolva:** $80+20=100\\ \\mathrm{kHz}$

| frekvencia | amplitúdó |
|---|---|
| 60 kHz | 0,25 V |
| 80 kHz | 2 V |
| 100 kHz | 0,25 V |`,
      },
      {
        id: 'periodus',
        prompt: 'a) Hány vivőperiódus fér el az 50 µs-os szakaszban?',
        hints: ['$T_v=\\frac{1}{80\\,\\mathrm{kHz}}=12{,}5\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Ennyi **moduláló** periódus fér el ($T_m=50\\ \\mathrm{\\mu s}$). A vivőé $12{,}5\\ \\mathrm{\\mu s}$.' }],
        explain: '**Számolva:** $T_v=12{,}5\\ \\mathrm{\\mu s}$, $50/12{,}5=4$. Az 50 µs alatt 1 moduláló és 4 vivőperiódus van.',
      },
      {
        id: 'burk_min',
        prompt: 'a) A rajzhoz: mekkora a burkoló **legkisebb** értéke?',
        hints: ['A burkoló $U_v-U_m$ és $U_v+U_m$ között ingadozik.'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez a burkoló középértéke ($U_v$). A minimum $U_v-U_m$.' },
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez $U_m$, a kilengés. A minimum $U_v-U_m$.' },
        ],
        explain: '**Képlet:** $U_v-U_m$. **Számolva:** $2-0{,}5=1{,}5\\ \\mathrm V$. A burkoló 1,5 V és 2,5 V között ingadozik; szinuszos modulálónál $t=0$-ban a középértéken (2 V) indul, és felfelé megy.',
      },
    ],
    summary: `| | érték |
|---|---|
| $U_v$, $U_m$ | 2 V, 0,5 V |
| $s(t)$ | $[2+0{,}5\\sin(2\\pi\\cdot20t)]\\cos(2\\pi\\cdot80t)$ V, $t$ ms-ban |
| spektrum | 80 kHz: 2 V; 60 és 100 kHz: 0,25 V |
| rajz | 50 µs alatt 1 moduláló, 4 vivőperiódus; burkoló 1,5…2,5 V |

**Csapda:** a csúcsérték $U_v(1+m)$; az oldalvonal $U_m/2$.`,
  },
  // ------------------------------------------------------------------ 20.
  {
    id: 'tk05_20',
    exam: 'TK 5.20',
    topic: 'tk05',
    title: 'Oszcilloszkópos FM-jel: a löket becslése',
    statement: `Az oszcilloszkóp képernyőjén (Agilent, CH1 5 V/osztás, CH2 2 V/osztás, 100 µs/osztás) felül egy moduláló szinusz, alatta egy állandó amplitúdójú, változó sűrűségű jel látható. Mérések: Freq(1) = 50 kHz, Pk-Pk(1) = 14,8 V, Freq(2) = 2,500 kHz. A képről: a moduláló egyik félperiódusa (200 µs) alatt kb. 8 ritka, a másik alatt kb. 12 sűrű vivőperiódus.

- a) Azt gyanítjuk, hogy ez nem lehet AM-DSB jel. Mik az érvek?
- b) Nem lehet AM-SSB/SC sem. Mik az érvek?
- c) Tételezze fel, hogy FM-jelről van szó! Mekkora lehet a frekvencialökete? (Másik változat: határozza meg a fázislöketét!)
- d) Hogyan demodulálná? Rajzolja fel a blokkvázlatot!
- e) Becsülje meg a sávszélességet!
- f) Mekkora a csúcstényező?`,
    source: 'Tankönyv 5. fejezet, 20. feladat · 5-ösöm 4…5. oldal (5o_04_1), ALL-IN 70…72. oldal, oktatói elemzés',
    start: `Először a jel **alakjáról** dönts: mi változik (amplitúdó vagy nullátmenet-sűrűség), és mit adna egyetlen szinusszal modulált AM-DSB, illetve SSB.

- c) Számold meg a vivőperiódusokat egy-egy félperiódusban: ebből jön a két szakasz **átlagos** frekvenciája. FM-nél a frekvencia szinuszosan ingadozik, ezért az átlagos eltérés nem a csúcslöket: a $|\\sin|$ félperiódusra vett átlaga kell.
- Az oktató szerint a generátor valójában 25 kHz-es löketre volt állítva: a d)–e) részhez ezt használd.
- f) Állandó amplitúdójú szinusz csúcstényezője.`,
    steps: [
      {
        id: 'nem_am',
        prompt: 'a) Miért nem lehet AM-DSB?',
        hints: ['Az AM-DSB jel burkolója a moduláló jellel együtt változik. Mi látszik itt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az amplitúdó állandó, a nullátmenetek sűrűsége változik', correct: true },
            { text: 'A vivő 50 kHz, ez túl magas az AM-hez', why: 'Az AM-nek nincs ilyen frekvenciakorlátja (a középhullámú rádió 1 MHz körül van).' },
            { text: 'A moduláló jel szinuszos, AM-hez négyszög kell', why: 'Szinuszos modulálóval az AM-DSB a tankönyvi alapeset.' },
            { text: 'A burkoló a moduláló jellel együtt változik', why: 'Éppen ez lenne az AM ismertetőjele, de itt a burkoló végig 7,4 V: nem változik.' },
          ],
        },
        explain: 'Az AM-DSB jel burkolója követné a moduláló jelet. Itt az amplitúdó végig $14{,}8/2=7{,}4\\ \\mathrm V$, viszont a nullátmenetek sűrűsége változik: a **frekvencia** ingadozik, nem az amplitúdó.',
      },
      {
        id: 'nem_ssb',
        prompt: 'b) Miért nem lehet AM-SSB/SC?',
        hints: ['Mivé alakít az SSB/SC egyetlen 2,5 kHz-es szinuszt?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy szinuszból egyetlen, állandó frekvenciájú szinusz lenne', correct: true },
            { text: 'Az SSB jel amplitúdója mindig nulla közelében van', why: 'Egy hanggal modulált SSB jel állandó amplitúdójú szinusz, nem nulla.' },
            { text: 'Az SSB jelnek két vivője van', why: 'Az SSB/SC-nek egy vivője sincs (elnyomott vivő), és egy oldalsávja van.' },
            { text: 'Mert a jel amplitúdója változik', why: 'Itt az amplitúdó állandó; ez az SSB-nek nem mondana ellent. Az ellentmondás a változó sűrűség.' },
          ],
        },
        explain: 'Az SSB/SC csak eltolja a moduláló jel összetevőit. Egyetlen 2,5 kHz-es szinuszból egy $f_v\\pm2{,}5\\ \\mathrm{kHz}$-es, **állandó frekvenciájú** szinusz lenne, aminek a sűrűsége nem ingadozhat.',
      },
      {
        id: 'f_ritka',
        prompt: 'c) Mekkora a ritka szakasz átlagos frekvenciája (8 periódus 200 µs alatt)?',
        hints: ['$f=N/T_0$', '$8/200\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 40, unit: 'kHz', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'A teljes moduláló periódussal (400 µs) osztottál. A 8 periódus egy **félperiódus** (200 µs) alatt van.' }],
        explain: `**Képlet:** $f_\\text{ritka}=\\dfrac{N}{T_0}$

**Számolva:** $8/200\\ \\mathrm{\\mu s}=40\\ \\mathrm{kHz}$; a sűrű szakaszé $12/200\\ \\mathrm{\\mu s}=60\\ \\mathrm{kHz}$.

Ellenőrzés: $8+12=20$ periódus 400 µs alatt = 50 kHz, egyezik a műszerrel.`,
      },
      {
        id: 'df_atl',
        prompt: 'c) Mekkora az átlagos frekvenciaeltérés a vivőtől egy félperiódusban?',
        hints: ['$60-50=50-40$'],
        expected: { kind: 'number', value: 10, unit: 'kHz', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'Ez a két szakasz különbsége (60 − 40). Az eltérést a **vivőtől** (50 kHz) mérjük.' }],
        explain: '$\\Delta f_\\text{átl}=60-50=50-40=10\\ \\mathrm{kHz}$. Ez **átlag**: a csúcslöket ennél nagyobb.',
      },
      {
        id: 'fd_becs',
        prompt: 'c) Mekkora ebből a csúcslöket ($f_D$)? ($f(t)=f_v+f_D\\sin(2\\pi f_mt)$)',
        hints: ['Egy félperióduson $|\\sin|$ átlaga $2/\\pi$, ezért $\\Delta f_\\text{átl}=\\tfrac2\\pi f_D$.', '$f_D=\\tfrac\\pi2\\cdot10\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 15.7, unit: 'kHz', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Ez az **átlagos** eltérés. A szinuszos ingadozás csúcsa ennél $\\pi/2$-szer nagyobb.' },
          { when: { kind: 'number', value: 6.37, unit: 'kHz' }, msg: 'Fordítva szoroztál: $\\Delta f_\\text{átl}=\\tfrac2\\pi f_D$, tehát $f_D=\\tfrac\\pi2\\Delta f_\\text{átl}$.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac\\pi2\\,\\Delta f_\\text{átl}$ (mert $\\tfrac1{T_0}\\int_0^{T_0}\\sin\\tfrac{\\pi t}{T_0}dt=\\tfrac2\\pi$)

**Számolva:** $f_D=1{,}571\\cdot10=15{,}7\\ \\mathrm{kHz}$, és $\\Phi_D=15{,}7/2{,}5=6{,}3\\ \\mathrm{rad}$.

Ez durva leolvasás: a beállított 25 kHz-nél a darabszám kb. 7 és 13 lenne; egy periódus tévedés is sokat változtat.`,
      },
      {
        id: 'phid',
        prompt: 'c) Az oktató a generátort $f_D=25\\ \\mathrm{kHz}$-re állította. Mekkora ezzel a fázislöket?',
        hints: ['$\\Phi_D=f_D/f_m$', '$25/2{,}5$'],
        expected: { kind: 'number', value: 10, unit: 'rad', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'rad' }, msg: 'Ez a moduláló jel voltban mért amplitúdójából jönne (4/2). A volt nem radián: a modulátor érzékenységét nem ismerjük, ez a gyűjtemény egyik hibás megoldása.' },
          { when: { kind: 'number', value: 0.1, unit: 'rad' }, msg: 'Fordítva osztottál: $\\Phi_D=f_D/f_m$.' },
        ],
        explain: `**Képlet:** $\\Phi_D=\\dfrac{f_D}{f_m}$

**Számolva:** $\\Phi_D=25/2{,}5=10\\ \\mathrm{rad}$`,
      },
      {
        id: 'demod',
        prompt: 'd) Melyik demodulátor alkalmas?',
        hints: ['Az információ a pillanatnyi frekvenciában van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Számláló: nullátmenet-detektor → impulzusgenerátor → aluláteresztő', correct: true },
            { text: 'Burkolódetektor (dióda + RC) közvetlenül a jelre', why: 'Az FM-jel burkolója állandó, a burkolódetektor kimenete egyenfeszültség lenne. Előbb deriválni kellene.' },
            { text: 'Szorzás a vivővel, utána aluláteresztő', why: 'Ez az AM szinkron demodulátora; szögmodulált jelből így nem kapjuk meg a frekvenciaeltérést.' },
            { text: 'Sávszűrő, amely csak az 50 kHz-es vivőt engedi át', why: 'A vivő nem hordoz információt; a moduláció az oldalvonalakban van.' },
          ],
        },
        explain: 'FM-demodulátor kell: **számláló típusú** (nullátmenet-detektor → impulzusgenerátor → aluláteresztő), vagy deriváló + burkolódetektor, vagy fázistolós szorzó. A számlálónál a kimenet a nullátmenetek sűrűségével, azaz a pillanatnyi frekvenciával arányos.',
      },
      {
        id: 'carson',
        prompt: 'e) Becsüld meg a sávszélességet a Carson-szabállyal, a beállított 25 kHz-es lökettel!',
        hints: ['$B_v\\approx2(f_D+f_m)$', '$2(25+2{,}5)$ kHz'],
        expected: { kind: 'number', value: 55, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 36.4, unit: 'kHz', tol: 0.02 }, msg: 'Ez a leolvasott 15,7 kHz-es lökettel jönne ki. A feladat a beállított 25 kHz-et kéri.' },
          { when: { kind: 'number', value: 50, unit: 'kHz' }, msg: 'Ez csak $2f_D$. A Carson-szabályban a moduláló frekvencia is benne van.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Behelyettesítés:** $f_D\\mapsto25\\ \\mathrm{kHz}$, $f_m\\mapsto2{,}5\\ \\mathrm{kHz}$

**Számolva:** $B_v\\approx2\\cdot27{,}5=55\\ \\mathrm{kHz}$`,
      },
      {
        id: 'csucst',
        prompt: 'f) Mekkora a jel csúcstényezője?',
        hints: ['Állandó amplitúdójú szinusz: csúcsérték / effektív érték.'],
        expected: { kind: 'number', value: 1.414, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Az 1 a négyszögjelé. Állandó amplitúdójú szinusznál az effektív érték a csúcs $1/\\sqrt2$-szerese.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A 2 az 50 %-os AM-jelé volt (21. feladat). Az FM-jel amplitúdója állandó, ezért a csúcstényező a szinuszé.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat s}{U_\\mathrm{eff}}$

**Számolva:** $C=\\dfrac{7{,}4}{7{,}4/\\sqrt2}=\\sqrt2\\approx1{,}41$

A szögmoduláció nem változtat az amplitúdón, ezért a csúcstényező a modulálatlan szinuszé.`,
      },
    ],
    summary: `| | érték |
|---|---|
| a), b) | állandó amplitúdó, változó sűrűség → nem AM-DSB, nem SSB |
| leolvasásból | 40 és 60 kHz, átlagos eltérés 10 kHz, $f_D\\approx15{,}7$ kHz |
| beállított | $f_D=25$ kHz, $\\Phi_D=10$ rad |
| d) | számláló típusú FM-demodulátor |
| e) | $B_v\\approx55$ kHz |
| f) | $C=\\sqrt2$ |

**Csapda:** az átlagos eltérés nem a csúcslöket ($\\times\\pi/2$); a moduláló jel voltban mért amplitúdója nem fázislöket.`,
  },
  // ------------------------------------------------------------------ 21.
  {
    id: 'tk05_21',
    exam: 'TK 5.21',
    topic: 'tk05',
    title: 'Oszcilloszkópos AM-jel',
    statement: `Az oszcilloszkóp képernyőjén (Agilent) egy AM-jel és a moduláló szinusz látható: Pk-Pk(1) = 12 V, Pk-Pk(2) = 4 V, Freq(2) = 2,5 kHz. (A képen egy moduláló periódusra 20 vivőperiódus esik.)

- a) Nem lehet szögmodulált jel. Mik az érvek?
- b) Nem lehet AM-SSB/SC sem. Miért?
- c) Tételezze fel, hogy AM-DSB! Mekkora a modulációs mélység?
- d) Lehet-e burkolódemodulátorral demodulálni? Rajzolja be a kimenő jelet!
- e) Mekkora a spektrális komponensek frekvenciája és nagysága?
- f) Mekkora a csúcstényező?`,
    source: 'Tankönyv 5. fejezet, 21. feladat · 5-ösöm 5…6. oldal (5o_05_1), hivatalos válaszok',
    start: `A képernyő mérései csúcstól csúcsig értékek: először alakítsd át őket amplitúdóvá. A moduláló jel amplitúdója adja a burkoló kilengését ($U_m$), az AM-jel csúcsa a burkoló maximumát ($U_v+U_m$).

- a), b) A változó amplitúdó és az állandó nullátmenet-sűrűség a döntő.
- c) $m=U_m/U_v$; d) ebből dől el a burkolódemodulátor.
- e) Három vonal: $U_v$ és $U_m/2$.
- f) Csúcstényező = csúcs / effektív érték; az effektív érték a három vonal teljesítményéből.`,
    steps: [
      {
        id: 'nem_szog',
        prompt: 'a) Miért nem lehet szögmodulált jel?',
        hints: ['Mi állandó a szögmodulált jelben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az amplitúdó változik, a nullátmenetek sűrűsége állandó', correct: true },
            { text: 'A moduláló jel szinuszos, szögmodulációhoz négyszög kell', why: 'Szinuszos modulálóval a szögmoduláció is az alapeset.' },
            { text: 'Az amplitúdó állandó, a sűrűség változik', why: 'Ez éppen a szögmodulált jel képe lenne (20. feladat). Itt fordítva van.' },
            { text: 'A vivő 50 kHz, szögmodulációhoz GHz kell', why: 'A szögmodulációnak nincs ilyen frekvenciakorlátja.' },
          ],
        },
        explain: 'A szögmodulált jel amplitúdója állandó. Itt a nullátmenetek sűrűsége (frekvencia) állandó, az amplitúdó változik a moduláló ütemében. SSB/SC sem lehet: egy szinusszal modulált SSB/SC állandó amplitúdójú eltolt szinusz.',
      },
      {
        id: 'um',
        prompt: 'c) Mekkora a burkoló kilengése, $U_m$ (a moduláló jel amplitúdója)?',
        hints: ['Pk-Pk(2) = 4 V a moduláló jel csúcstól csúcsig értéke.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'V' }, msg: 'A 4 V csúcstól csúcsig érték. Az amplitúdó ennek a fele.' }],
        explain: '$U_m=4/2=2\\ \\mathrm V$. A képen a burkoló minimuma 2 V, ez megerősíti.',
      },
      {
        id: 'uv',
        prompt: 'c) Mekkora a vivő amplitúdója, $U_v$?',
        hints: ['Az AM-jel csúcsa $12/2=6\\ \\mathrm V$, ez $U_v+U_m$.'],
        expected: { kind: 'number', value: 4, unit: 'V', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'V' }, msg: 'Ez a jel csúcsa, $U_v+U_m$. Vond le belőle $U_m$-et.' },
          { when: { kind: 'number', value: 10, unit: 'V' }, msg: 'A 12 V csúcstól csúcsig érték: előbb felezd (6 V), és abból vond le $U_m$-et.' },
        ],
        explain: `**Képlet:** $U_v=\\hat s-U_m$

**Behelyettesítés:** $\\hat s\\mapsto12/2=6\\ \\mathrm V$, $U_m\\mapsto2\\ \\mathrm V$

**Számolva:** $U_v=6-2=4\\ \\mathrm V$`,
      },
      {
        id: 'm',
        prompt: 'c) Mekkora a modulációs mélység?',
        hints: ['$m=U_m/U_v$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'A csúcsértékkel osztottál (2/6). $m=U_m/U_v$, a vivő amplitúdójával.' },
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'Ez $U_v/\\hat s$ (4/6). $m=U_m/U_v=2/4$.' },
        ],
        explain: '**Képlet:** $m=U_m/U_v$. **Számolva:** $m=2/4=0{,}5$. A jel: $s(t)=[4+2\\cos(2\\pi f_mt)]\\cos(2\\pi f_vt)$.',
      },
      {
        id: 'burkolo',
        prompt: 'd) Lehet-e burkolódemodulátorral demodulálni? (igen / nem)',
        hints: ['Lemegy-e a burkoló nullára? Nézd meg $m$-et.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '$m=0{,}5<1$: a burkoló 2 V és 6 V között mozog, sosem éri el a nullát, így a burkolódetektor torzítás nélkül működik.' }],
        explain: 'Igen. Mivel $m=0{,}5<1$, a burkoló 2 és 6 V között mozog; a detektor kimenete $4+2\\cos(2\\pi f_mt)$, az egyenszint leválasztása után a moduláló jel.',
      },
      {
        id: 'fv',
        prompt: 'e) Mekkora a vivőfrekvencia ($f_v=20f_m$)?',
        hints: ['$20\\cdot2{,}5\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 50, unit: 'kHz', tol: 0.002 },
        explain: '$f_v=20\\cdot2{,}5=50\\ \\mathrm{kHz}$; az oldalsávok $47{,}5$ és $52{,}5\\ \\mathrm{kHz}$-en vannak.',
      },
      {
        id: 'oldal',
        prompt: 'e) Mekkora egy oldalvonal amplitúdója (47,5 és 52,5 kHz-en)?',
        hints: ['$U_m/2$'],
        expected: { kind: 'number', value: 1, unit: 'V', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez $U_m$. Egy oldalvonal $U_m/2$.' }],
        explain: `| frekvencia | amplitúdó |
|---|---|
| 47,5 kHz | 1 V |
| 50 kHz | 4 V |
| 52,5 kHz | 1 V |`,
      },
      {
        id: 'p',
        prompt: 'f) Mekkora a jel átlagteljesítménye 1 Ω-on?',
        hints: ['Vonalanként $U^2/2$, és összeadjuk.', '$4^2/2+1^2/2+1^2/2$'],
        expected: { kind: 'number', value: 9, unit: 'W', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'W' }, msg: 'Ez csak a vivő teljesítménye. Az oldalvonalakét is hozzá kell adni.' },
          { when: { kind: 'number', value: 18, unit: 'W' }, msg: 'Lemaradt az $1/2$: egy $U$ amplitúdójú szinusz teljesítménye $U^2/2$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{U_v^2}2+2\\cdot\\dfrac{(U_m/2)^2}2$

**Számolva:** $P=8+0{,}5+0{,}5=9\\ \\mathrm W$, $U_\\mathrm{eff}=\\sqrt9=3\\ \\mathrm V$`,
      },
      {
        id: 'c',
        prompt: 'f) Mekkora a csúcstényező?',
        hints: ['$C=\\hat s/U_\\mathrm{eff}$', '$6/3$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1.414, unit: '' }, msg: 'Ez a tiszta szinuszé. Az AM-jel csúcsa (6 V) a burkoló maximumán van, nagyobb az átlagoshoz képest.' },
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'Ez $\\hat s/U_v$ (6/4). A nevezőben az **effektív** érték kell, $\\sqrt P=3\\ \\mathrm V$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{\\hat s}{U_\\mathrm{eff}}$

**Számolva:** $C=6/3=2$

A hivatalos megoldás ugyanezt $A=2\\ \\mathrm V$-tal írja: $C=3A/(A\\sqrt{4/2+1/8+1/8})=2$.`,
      },
    ],
    summary: `| | érték |
|---|---|
| $U_m$, $U_v$ | 2 V, 4 V |
| $m$ | 0,5 → burkolódemodulátor jó |
| spektrum | 47,5 kHz: 1 V; 50 kHz: 4 V; 52,5 kHz: 1 V |
| $P$, $U_\\mathrm{eff}$ | 9 W, 3 V |
| $C$ | 2 |

**Csapda:** a Pk-Pk értékeket felezni kell; a csúcstényezőhöz az effektív érték a **három** vonal teljesítményéből jön.`,
  },
  // ------------------------------------------------------------------ 22.
  {
    id: 'tk05_22',
    exam: 'TK 5.22',
    topic: 'tk05',
    title: 'PM-jel: fázisfüggvény, löket, sávszélesség',
    statement: `Adott egy szinuszos moduláló jel:
$$s_{mod}(t)=4^{[\\mathrm V]}\\cos(4\\pi\\cdot t^{[\\mathrm{ms}]}+\\pi/4^{[\\mathrm{rad}]})$$
melynek segítségével előállítunk egy fázismodulált jelet. A modulált jel amplitúdója 8 V, fázislökete 6 rad. A modulátor kimenetének időfüggvénye:
$$s_{PM}(t)=U_V\\cos(500\\pi\\cdot t^{[\\mathrm{ms}]}+\\pi/4^{[\\mathrm{rad}]}+\\varphi(t))$$

- a) Adja meg a $\\varphi(t)$ időfüggvényt!
- b) Becsülje meg a modulált jel sávszélességét.
- c) Határozza meg a modulált jel frekvencialöketét.
- d) Hányszorosára nő a modulált jel frekvencialökete, ha a moduláló jel frekvenciája a másfélszeresére nő?`,
    source: 'Tankönyv 5. fejezet, 22. feladat · 2022. május 24-i vizsga, 4. feladat',
    start: `PM-nél a fáziseltérés **magával a moduláló jellel** arányos: $\\varphi(t)=k_p\\,s_{mod}(t)$. Az alakja tehát ugyanaz a koszinusz (ugyanazzal a kezdőfázissal), csak a csúcsa 4 V helyett 6 rad.

- A moduláló frekvenciát a $t$ együtthatójából kapod ($t$ ms-ban → kHz).
- c) A frekvencialöket a fázis deriváltjából; a b) erre épül, ezért előbb a c)-t számold.
- d) Gondold végig, PM-nél mi marad állandó, ha csak a moduláló frekvencia változik.`,
    steps: [
      {
        id: 'phi',
        prompt: 'a) Melyik a helyes $\\varphi(t)$?',
        hints: ['PM: $\\varphi(t)=k_p\\,s_{mod}(t)$, $k_p=\\Phi_D/U_m$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\varphi(t)=6\\cos(4\\pi t+\\pi/4)$ rad', correct: true },
            { text: '$\\varphi(t)=6\\sin(4\\pi t+\\pi/4)$ rad', why: 'A szinuszos alak (a moduláló integrálja) FM-nél lenne. PM-nél a fázis magával a moduláló jellel arányos.' },
            { text: '$\\varphi(t)=4\\cos(4\\pi t+\\pi/4)$ rad', why: 'A 4 a moduláló jel amplitúdója voltban. A fázislöket 6 rad, ez a csúcs.' },
            { text: '$\\varphi(t)=1{,}5\\cos(4\\pi t+\\pi/4)$ rad', why: '1,5 rad/V a modulátor érzékenysége, $k_p$. Még a 4 V-os amplitúdóval szorozni kell.' },
          ],
        },
        explain: `**Képlet:** $\\varphi(t)=k_p\\,s_{mod}(t)$, $k_p=\\Phi_D/U_m$

**Behelyettesítés:** $k_p=6/4=1{,}5\\ \\mathrm{rad/V}$

**Eredmény:** $\\varphi(t)=6\\cos(4\\pi t+\\pi/4)\\ \\mathrm{rad}$ (a kezdőfázis is öröklődik).`,
      },
      {
        id: 'fv',
        prompt: 'Mekkora a vivőfrekvencia?',
        hints: ['$2\\pi f_v=500\\pi$, $t$ ms-ban.'],
        expected: { kind: 'number', value: 250, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 500, unit: 'kHz' }, msg: 'Csak $\\pi$-vel osztottál. $f_v=500\\pi/2\\pi$.' }],
        explain: '$f_v=500\\pi/2\\pi=250\\ \\mathrm{kHz}$ ($t$ ms-ban, ezért kHz).',
      },
      {
        id: 'fm',
        prompt: 'Mekkora a moduláló frekvencia?',
        hints: ['$2\\pi f_m=4\\pi$'],
        expected: { kind: 'number', value: 2, unit: 'kHz', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Csak $\\pi$-vel osztottál. $f_m=4\\pi/2\\pi$.' }],
        explain: '$f_m=4\\pi/2\\pi=2\\ \\mathrm{kHz}$.',
      },
      {
        id: 'fd',
        prompt: 'c) Mekkora a frekvencialöket?',
        hints: ['$\\Delta f(t)=\\frac1{2\\pi}\\frac{d\\varphi}{dt}=-\\Phi_Df_m\\sin(\\ldots)$', '$f_D=\\Phi_Df_m=6\\cdot2\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 12, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Osztottál szorzás helyett. $f_D=\\Phi_D\\cdot f_m$.' },
          { when: { kind: 'number', value: 75.4, unit: 'kHz' }, msg: 'Ez $\\max|\\varphi\'|=6\\cdot4\\pi$ rad/ms, körfrekvencia. Még $2\\pi$-vel osztani kell.' },
        ],
        explain: `**Képlet:** $f_D=\\max\\left|\\dfrac1{2\\pi}\\dfrac{d\\varphi}{dt}\\right|=\\Phi_Df_m$

**Behelyettesítés:** $\\Phi_D\\mapsto6\\ \\mathrm{rad}$, $f_m\\mapsto2\\ \\mathrm{kHz}$

**Számolva:** $f_D=12\\ \\mathrm{kHz}$; $\\Delta f(t)=-12\\sin(4\\pi t+\\pi/4)\\ \\mathrm{kHz}$.`,
      },
      {
        id: 'b',
        prompt: 'b) Becsüld meg a sávszélességet a Carson-szabállyal!',
        hints: ['$B_v\\approx2(f_D+f_m)$', '$2(12+2)$ kHz'],
        expected: { kind: 'number', value: 28, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 24, unit: 'kHz' }, msg: 'Ez csak $2f_D$. A moduláló frekvencia is kell: $2(f_D+f_m)$.' },
          { when: { kind: 'number', value: 16, unit: 'kHz' }, msg: 'A frekvencialöket helyett a fázislöketet (6) írtad be. Előbb $f_D=\\Phi_Df_m=12\\ \\mathrm{kHz}$.' },
        ],
        explain: `**Képlet:** $B_v\\approx2(f_D+f_m)$

**Számolva:** $B_v\\approx2(12+2)=28\\ \\mathrm{kHz}$`,
      },
      {
        id: 'd',
        prompt: 'd) Hányszorosára nő a frekvencialöket, ha a moduláló frekvencia másfélszeresére nő?',
        hints: ['PM-nél a fázislöketet csak a moduláló **amplitúdója** szabja meg.', '$f_D=\\Phi_Df_m$, $\\Phi_D$ változatlan.'],
        expected: { kind: 'number', value: 1.5, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez FM-nél lenne igaz (ott $f_D$ csak az amplitúdótól függ). PM-nél $\\Phi_D$ állandó, így $f_D=\\Phi_Df_m$ a frekvenciával nő.' },
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'Ez az FM-es fázislöket változása lenne ($\\Phi_D=f_D/f_m$). PM-nél $\\Phi_D$ marad, $f_D$ nő.' },
        ],
        explain: `**Képlet:** $f_D'=\\Phi_Df_m'$

**Számolva:** $f_m'=3\\ \\mathrm{kHz}$, $f_D'=6\\cdot3=18\\ \\mathrm{kHz}$, $f_D'/f_D=1{,}5$

Az új sáv $2(18+3)=42\\ \\mathrm{kHz}$. FM-nél fordítva: $f_D$ maradna, $\\Phi_D$ $2/3$-ára csökkenne.`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $\\varphi(t)$ | $6\\cos(4\\pi t+\\pi/4)$ rad |
| $f_v$, $f_m$ | 250 kHz, 2 kHz |
| c) $f_D$ | 12 kHz |
| b) $B_v$ | ≈ 28 kHz |
| d) | 1,5-szeresére |

**Csapda:** PM-nél $\\varphi\\propto s_{mod}$ (koszinusz marad), és $\\Phi_D$ állandó, ha csak a frekvencia változik; FM-nél éppen fordítva.`,
  },
  // ------------------------------------------------------------------ 23.
  {
    id: 'tk05_23',
    exam: 'TK 5.23',
    topic: 'tk05',
    title: 'AM 50 és 150 százalékkal, hatásfok',
    statement: `Szinuszos moduláló jelet feltételezve írjuk és rajzoljuk fel egy 50 és egy 150 százalékosan kimodulált kétoldalsávos AM jel időfüggvényét! Adjuk meg mindkét esetben képletben és rajzban is, milyen jel keletkezik, ha a demodulációt burkoló detektorra bízzuk! Számítsuk ki mindkét esetre az oldalsávokban megjelenő jelösszetevők és a teljes modulált jel teljesítményének arányát! Mi változik, ha a szinuszos moduláló jel helyett szimmetrikus háromszögjelet alkalmazunk? Vegyük számba, ábrázoljuk a modulált jel spektrális összetevőit!`,
    source: 'Tankönyv 5. fejezet, 23. feladat · TMIT gyakorlatanyag P.4.1, 2021. márc. 8-i gyakorlat',
    start: `Írd fel: $s=U(1+m\\cos2\\pi f_mt)\\cos2\\pi Ft$. A burkolódetektor a pillanatnyi amplitúdó **abszolút értékét** adja, ezért a kérdés az, hogy a zárójel negatív lesz-e.

- 50 %: a zárójel mindig pozitív. 150 %: egy szakaszon negatív, ezt a detektor visszahajtja.
- Hatásfok: hasznos (oldalsáv) / teljes teljesítmény, a moduláló jel csúcstényezőjével kifejezve.
- Háromszögjel: más a csúcstényező, és több spektrumvonal van.`,
    steps: [
      {
        id: 'detektor',
        prompt: 'Mi a burkolódetektor kimenete, $e(t)$?',
        hints: ['A detektor a pillanatnyi amplitúdó nagyságát követi, előjelet nem lát.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$e=U\\,|1+m\\cos2\\pi f_mt|$', correct: true },
            { text: '$e=U(1+m\\cos2\\pi f_mt)$', why: 'Ez csak $m\\le1$ esetén igaz. 150 %-nál a zárójel negatív is lesz, a detektor ezt abszolút értékként adja.' },
            { text: '$e=U\\,m\\cos2\\pi f_mt$', why: 'Ez a kimenet az egyenszint leválasztása után, és csak torzítatlan esetben.' },
            { text: '$e=U\\,|m\\cos2\\pi f_mt|$', why: 'A vivőből származó $U$ egyenszint is a burkoló része; a 150 %-os torzítás a $1+m\\cos$ előjelváltásából jön.' },
          ],
        },
        explain: '$e=U\\,|1+m\\cos2\\pi f_mt|$. 50 %-nál a zárójel $0{,}5\\ldots1{,}5$ között van, mindig pozitív: a kimenet a moduláló jel + egyenszint. 150 %-nál negatív is lesz, ezt a detektor visszahajtja.',
      },
      {
        id: 'kuszob',
        prompt: '$m=1{,}5$-nél a zárójel ($1+m\\cos2\\pi f_mt$) negatív, ha $\\cos2\\pi f_mt$ kisebb, mint …?',
        hints: ['$1+1{,}5x<0$', '$x<-1/1{,}5$'],
        expected: { kind: 'number', value: -0.6667, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: -1.5, unit: '' }, msg: 'Ez $-m$. A feltétel $1+mx<0$, azaz $x<-1/m$.' }],
        explain: `**Feltétel:** $1+1{,}5\\cos\\alpha<0\\Rightarrow\\cos\\alpha<-\\tfrac23$

Ez a szög 132° és 228° között teljesül. Itt a detektor kimenetén a moduláló jel alsó csúcsa helyén egy **hamis púp** jelenik meg: torzítás.`,
      },
      {
        id: 'pup',
        prompt: 'A hamis púp a detektor kimenetén $U$ hányszorosáig ér fel ($m=1{,}5$)?',
        hints: ['A zárójel legkisebb értéke $1-m$; a detektor ennek abszolút értékét adja.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2.5, unit: '' }, msg: 'Ez a burkoló maximuma, $1+m$. A hamis púp a minimumnál van: $|1-m|$.' }],
        explain: '**Számolva:** $|1-1{,}5|\\cdot U=0{,}5U$. Ez a púp már nem a moduláló jel: a 150 %-os jel burkolódetektorral torzítva jön vissza.',
      },
      {
        id: 'eta_kepl',
        prompt: 'Írd fel az oldalsávok teljesítményhányadát ($\\eta$) a modulációs mélységgel ($m$) és a moduláló jel csúcstényezőjével ($C$)!',
        hints: ['A hasznos teljesítmény $\\propto(mU/C)^2$, a vivőé $\\propto U^2$, ugyanazzal a szorzóval.', '$\\eta=P_\\text{oldal}/(P_\\text{vivő}+P_\\text{oldal})$'],
        expected: { kind: 'formula', expr: 'm^2/(C^2+m^2)', vars: { m: [0.1, 2], C: [1, 2] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'm^2/C^2', vars: { m: [0.1, 2], C: [1, 2] } }, msg: 'Ez az oldalsáv és a **vivő** aránya. A teljes teljesítményhez viszonyítunk: a nevezőben a vivő + oldalsávok.' },
          { when: { kind: 'formula', expr: 'm^2/(1+m^2)', vars: { m: [0.1, 2], C: [1, 2] } }, msg: 'A moduláló jel csúcstényezője kimaradt. Szinusznál $C^2=2$, ezért $\\eta=m^2/(2+m^2)$.' },
        ],
        explain: '$\\eta=\\dfrac{(mU/C)^2}{U^2+(mU/C)^2}=\\dfrac{m^2}{C^2+m^2}$. Szinusznál $C=\\sqrt2$, háromszögnél $C=\\sqrt3$.',
      },
      {
        id: 'eta05',
        prompt: 'Szinuszos moduláló, $m=0{,}5$: mekkora $\\eta$?',
        hints: ['$C^2=2$', '$0{,}25/(2+0{,}25)$'],
        expected: { kind: 'number', value: 11.11, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 12.5, unit: '%' }, msg: 'Ez $m^2/C^2$: a vivőhöz viszonyítottál, nem a teljes teljesítményhez.' },
          { when: { kind: 'number', value: 20, unit: '%' }, msg: 'Kimaradt a csúcstényező ($C^2=2$).' },
        ],
        explain: `**Képlet:** $\\eta=\\dfrac{m^2}{C^2+m^2}$

**Behelyettesítés:** $m\\mapsto0{,}5$, $C^2\\mapsto2$

**Számolva:** $\\eta=0{,}25/2{,}25=11{,}1\\ \\%$`,
      },
      {
        id: 'eta15',
        prompt: 'Szinuszos moduláló, $m=1{,}5$: mekkora $\\eta$?',
        hints: ['$2{,}25/(2+2{,}25)$'],
        expected: { kind: 'number', value: 52.94, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 112.5, unit: '%' }, msg: 'Ez $m^2/C^2$, 100 % fölött: nem lehet teljesítményhányad. A nevezőbe a teljes teljesítmény kell.' },
          { when: { kind: 'number', value: 69.23, unit: '%' }, msg: 'Kimaradt a csúcstényező ($C^2=2$).' },
        ],
        explain: '**Számolva:** $\\eta=2{,}25/4{,}25=52{,}9\\ \\%$. Nagyobb a hatásfok, de a jel burkolódetektorral torzítva demodulálódik.',
      },
      {
        id: 'eta_haromszog',
        prompt: 'Szimmetrikus háromszögjel ($C=\\sqrt3$), $m=0{,}5$: mekkora $\\eta$?',
        hints: ['$C^2=3$', '$0{,}25/(3+0{,}25)$'],
        expected: { kind: 'number', value: 7.69, unit: '%', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 11.11, unit: '%' }, msg: 'Ez a szinuszos érték. Háromszögnél $C^2=3$, nem 2.' }],
        explain: `**Behelyettesítés:** $m\\mapsto0{,}5$, $C^2\\mapsto3$

**Számolva:** $\\eta=0{,}25/3{,}25=7{,}7\\ \\%$; $m=1{,}5$-nél $2{,}25/5{,}25=42{,}9\\ \\%$.

A nagyobb csúcstényező miatt a hatásfok rosszabb.`,
      },
      {
        id: 'spektrum',
        prompt: 'Milyen spektrumvonalai vannak a háromszögjellel modulált AM-jelnek?',
        hints: ['A szimmetrikus háromszög Fourier-sorában milyen felharmonikusok vannak, és hogyan csökkennek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$F\\pm kf_m$, $k$ páratlan, amplitúdó $\\propto1/k^2$', correct: true },
            { text: '$F\\pm kf_m$, minden $k$, amplitúdó $\\propto1/k$', why: 'Ez a fűrészjelé. A szimmetrikus háromszögben csak páratlan felharmonikusok vannak, és $1/k^2$ szerint csökkennek.' },
            { text: 'Csak $F$ és $F\\pm f_m$, mint szinusznál', why: 'A háromszögjelnek felharmonikusai is vannak, mindegyik egy-egy oldalvonalpárt ad.' },
            { text: '$F\\pm kf_m$, $k$ páros, amplitúdó $\\propto1/k^2$', why: 'Szimmetrikus (félhullám-szimmetrikus) jelben a **páros** felharmonikusok hiányoznak.' },
          ],
        },
        explain: 'A háromszög Fourier-sora szerint az oldalvonalak $F\\pm kf_m$-en vannak, $k=1,3,5,\\ldots$, amplitúdójuk $\\dfrac{4mU}{\\pi^2k^2}$. A vivő $F$-en $U$.',
      },
    ],
    summary: `| | szinusz ($C^2=2$) | háromszög ($C^2=3$) |
|---|---|---|
| $m=0{,}5$ | 11,1 % | 7,7 % |
| $m=1{,}5$ | 52,9 % | 42,9 % |

- Detektor: $e=U|1+m\\cos2\\pi f_mt|$; 150 %-nál $\\cos<-2/3$ szakaszon hamis púp ($0{,}5U$-ig).
- Háromszög: oldalvonalak $F\\pm kf_m$, $k$ páratlan, $\\propto1/k^2$.

**Csapda:** az $\\eta$ nevezője a **teljes** teljesítmény, és a csúcstényező a szinusznál is $\\sqrt2$.`,
  },
  // ------------------------------------------------------------------ 24.
  {
    id: 'tk05_24',
    exam: 'TK 5.24',
    topic: 'tk05',
    title: 'AM-jel vizsgálata három összetevőből',
    statement: `Egy AM modulátor kimenő jele:
$$s_{AM}(t)=3\\cos(1800\\pi t)+10\\cos(2000\\pi t)+3\\cos(2200\\pi t).$$
Határozza meg

- a) az AM moduláció típusát,
- b) az $s_m(t)$ moduláló jelet,
- c) az $f_v$ vivőfrekvenciát,
- d) $s_{AM}(t)$ maximális és minimális értékét,
- e) a modulációs mélységet,
- f) a vivőfrekvenciás komponensben és az oldalsávokban lévő teljesítmények arányát!`,
    source: 'Tankönyv 5. fejezet, 24. feladat · TMIT gyakorlatanyag P.4.2, 2021. márc. 8-i gyakorlat',
    start: `Nézd a három vonalat: a középső nagy (vivő), a két szélső egyforma és szimmetrikus (oldalsávok). $t$ másodpercben van.

- c) A frekvenciák a $t$ együtthatóiból ($/2\\pi$).
- b) A két oldalvonalat a $\\cos a\\cos b$ azonossággal szorzattá vonod össze: ebből a burkoló.
- d)–e) A burkoló szélső értékeiből; f) vonalanként a négyzet fele.`,
    steps: [
      {
        id: 'tipus',
        prompt: 'a) Milyen típusú AM?',
        hints: ['Van-e vivő? Hány oldalsáv van, és milyen az előjelük?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'AM-DSB vivővel', correct: true },
            { text: 'AM-DSB/SC (elnyomott vivő)', why: 'A középső, 10 amplitúdójú vonal éppen a vivő, tehát nincs elnyomva.' },
            { text: 'AM-SSB', why: 'Két egyforma oldalvonal van a vivő két oldalán: ez kétoldalsávos.' },
            { text: 'Kislöketű FM', why: 'Kislöketű szögmodulációnál a két oldalvonal ellentétes előjelű lenne; itt mindkettő +3.' },
          ],
        },
        explain: 'Vonalak: 3, 10, 3, egyenlő távolságra, azonos előjellel: **kétoldalsávos AM vivővel** (AM-DSB).',
      },
      {
        id: 'fv',
        prompt: 'c) Mekkora a vivőfrekvencia?',
        hints: ['A középső tag: $2000\\pi t=2\\pi f_vt$.'],
        expected: { kind: 'number', value: 1000, unit: 'Hz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2000, unit: 'Hz' }, msg: 'Csak $\\pi$-vel osztottál. $f_v=2000\\pi/2\\pi$.' }],
        explain: '$f_v=2000\\pi/2\\pi=1000\\ \\mathrm{Hz}$.',
      },
      {
        id: 'fm',
        prompt: 'Mekkora a moduláló frekvencia?',
        hints: ['A felső oldalvonal és a vivő különbsége: $(2200\\pi-2000\\pi)/2\\pi$.'],
        expected: { kind: 'number', value: 100, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 200, unit: 'Hz' }, msg: 'Csak $\\pi$-vel osztottál ($200\\pi/\\pi$). $2\\pi f_m=200\\pi$, tehát $f_m=100\\ \\mathrm{Hz}$.' },
          { when: { kind: 'number', value: 1100, unit: 'Hz' }, msg: 'Ez a felső oldalvonal frekvenciája. A moduláló frekvencia a vivőtől mért távolság.' },
        ],
        explain: '$f_m=\\dfrac{2200\\pi-2000\\pi}{2\\pi}=100\\ \\mathrm{Hz}$. Az oldalvonalak 900 és 1100 Hz-en vannak.',
      },
      {
        id: 'sm_ampl',
        prompt: 'b) Mekkora az $s_m(t)$ moduláló jel amplitúdója?',
        hints: ['$3\\cos(a-b)+3\\cos(a+b)=2\\cdot3\\cos a\\cos b$', 'Tehát $s_{AM}=[10+2\\cdot3\\cos(200\\pi t)]\\cos(2000\\pi t)$.'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez egy oldalvonal amplitúdója. A két oldalvonal együtt adja a burkoló kilengését: $2\\cdot3$.' },
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'Ez a burkoló maximuma. A vivő (10) egyenszintje nem része a moduláló jelnek.' },
        ],
        explain: `**Átalakítás:** $3\\cos(1800\\pi t)+3\\cos(2200\\pi t)=6\\cos(200\\pi t)\\cos(2000\\pi t)$

**Eredmény:** $s_{AM}=[10+6\\cos(200\\pi t)]\\cos(2000\\pi t)$, így $s_m(t)=6\\cos(200\\pi t)$.`,
      },
      {
        id: 'smax',
        prompt: 'd) Mekkora $s_{AM}(t)$ maximuma?',
        hints: ['$t=0$-ban minden koszinusz 1.'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Ez a vivő amplitúdója. A burkoló csúcsán az oldalvonalak is hozzáadódnak.' },
          { when: { kind: 'number', value: 13, unit: '' }, msg: 'Csak az egyik oldalvonalat adtad hozzá. $10+3+3$.' },
        ],
        explain: '$s_{\\max}=10+2\\cdot3=16$, $t=0$-ban, ahol a burkoló és a vivő is a csúcsán van.',
      },
      {
        id: 'smin',
        prompt: 'd) Mekkora $s_{AM}(t)$ minimuma (közelítőleg)?',
        hints: ['A jel a burkoló és a tükörképe között rezeg.', 'A burkoló maximuma 16; a tükörképe?'],
        expected: { kind: 'number', value: -16, unit: '', tol: 0.005, alt: [-15.71] },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez a burkoló minimuma ($10-6$). A jel minimuma a negatív oldalon van: a burkoló tükörképének alja.' }],
        explain: `Vizsgán a várt válasz $s_{\\min}\\approx-16$ (a burkoló tükörképe).

Pontosan: $f_v/f_m=10$ páros egész, ezért a burkoló csúcsán a vivő mindig $+1$; a jel csak $-15{,}71$-ig megy le ($t\\approx0{,}5\\ \\mathrm{ms}$). Mindkettőt elfogadjuk.`,
      },
      {
        id: 'm',
        prompt: 'e) Mekkora a modulációs mélység?',
        hints: ['$m=U_m/U$', '$6/10$'],
        expected: { kind: 'number', value: 0.6, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'Egy oldalvonal (3) nem a teljes kilengés. $U_m=2\\cdot3=6$.' },
          { when: { kind: 'number', value: 0.375, unit: '' }, msg: 'A maximummal osztottál (6/16). $m=U_m/U$, a vivő amplitúdójával.' },
        ],
        explain: '**Képlet:** $m=U_m/U$. **Számolva:** $m=6/10=0{,}6$.',
      },
      {
        id: 'p',
        prompt: 'f) Mekkora a vivő és a két oldalsáv teljesítményének aránya, $P_v/P_o$?',
        hints: ['Vonalanként $U^2/2$.', '$\\dfrac{10^2/2}{2\\cdot3^2/2}$'],
        expected: { kind: 'number', value: 5.556, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 11.11, unit: '' }, msg: 'Csak egy oldalsávval számoltál. A nevezőben **mindkét** oldalvonal teljesítménye van.' },
          { when: { kind: 'number', value: 1.667, unit: '' }, msg: 'Amplitúdókat osztottál (10/6). Teljesítményarányhoz négyzetek kellenek.' },
        ],
        explain: `**Képlet:** $\\dfrac{P_v}{P_o}=\\dfrac{U^2/2}{2\\cdot U_o^2/2}$

**Behelyettesítés:** $U\\mapsto10$, $U_o\\mapsto3$

**Számolva:** $\\dfrac{50}{9}=5{,}56$; az oldalsávok részesedése $9/59=15{,}3\\ \\%$.`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) | AM-DSB vivővel |
| b) | $s_m=6\\cos(200\\pi t)$ |
| c) | $f_v=1000$ Hz ($f_m=100$ Hz) |
| d) | max 16, min ≈ −16 (pontosan −15,71) |
| e) | $m=0{,}6$ |
| f) | $P_v/P_o=50/9=5{,}56$ |

**Csapda:** a moduláló jel amplitúdója a két oldalvonal **összege** (6), nem egy oldalvonal (3).`,
  },
  // ------------------------------------------------------------------ 25.
  {
    id: 'tk05_25',
    exam: 'TK 5.25',
    topic: 'tk05',
    title: 'Kislöketű fázismodulátor torzítása',
    statement: `Tanultuk, hogy kislöketű szögmodulált (fázismodulált) jelek előállításának kézenfekvő módszere a
$$s(t)=U\\cos(2\\pi Ft+\\Phi)-U\\cdot m(t)\\sin(2\\pi Ft+\\Phi)$$
szabály megvalósítása (AM-DSB/SC és 90 fokkal eltolt vivő). Ez a kifejezés nyilván a modulált jel kvadratúrafelbontása. Vizsgáljuk meg közelebbről, milyen is ez a modulált jel! (Számoljunk $m=0{,}1$ és $m=0{,}5$ rad szánt fáziseltéréssel.)`,
    source: 'Tankönyv 5. fejezet, 25. feladat · TMIT gyakorlatanyag P.4.5, 2021. márc. 8-i gyakorlat',
    start: `A módszer a $\\cos m\\approx1$, $\\sin m\\approx m$ közelítésből jön. Vond össze a koszinuszt és a szinuszt egyetlen koszinusszá: a két együttható ($U$ és $Um$) egymásra merőleges fazor.

- Az eredő amplitúdó a fazorok hosszából (Pitagorasz), a fázis az arcus tangensből.
- Ebből két hiba: az amplitúdó nem állandó (járulékos AM), és a fázis $m$ helyett $\\arctg m$ (nemlineáris torzítás).
- Számold ki mindkettőt $m=0{,}1$ és $0{,}5$ rad esetén.`,
    steps: [
      {
        id: 'a_kepl',
        prompt: 'Írd fel a valódi amplitúdót ($a$) $U$ és $m$ segítségével!',
        hints: ['Két merőleges fazor: $U$ és $Um$.', 'Pitagorasz-tétel.'],
        expected: { kind: 'formula', expr: 'U*sqrt(1+m^2)', vars: { U: [1, 5], m: [0.05, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'U', vars: { U: [1, 5], m: [0.05, 1] } }, msg: 'Ez az ideális PM amplitúdója. Itt a két merőleges fazor eredője hosszabb: $U\\sqrt{1+m^2}$.' },
          { when: { kind: 'formula', expr: 'U*(1+m)', vars: { U: [1, 5], m: [0.05, 1] } }, msg: 'A két fazor merőleges, nem egyirányú: nem összeadni, hanem Pitagorasszal kell.' },
        ],
        explain: '$s=U\\sqrt{1+m^2}\\cos(2\\pi Ft+\\Phi+\\arctg m)$, tehát $a=U\\sqrt{1+m^2}$: az amplitúdó $m(t)$-vel együtt változik (járulékos AM).',
      },
      {
        id: 'psi_kepl',
        prompt: 'Írd fel a valódi fáziseltérést ($\\psi$) $m$ függvényeként!',
        hints: ['A merőleges fazor és az alapfazor hányadosa a szög tangense.'],
        expected: { kind: 'formula', expr: 'atan(m)', vars: { m: [0.05, 1] } },
        mistakes: [{ when: { kind: 'formula', expr: 'm', vars: { m: [0.05, 1] } }, msg: 'Ez a szándékolt fázis. A valódi $\\arctg m$, ami nagyobb $m$-nél észrevehetően kisebb.' }],
        explain: '$\\psi=\\arctg m\\approx m-\\dfrac{m^3}3$. Csak kis $m$-re igaz, hogy $\\psi\\approx m$.',
      },
      {
        id: 'am01',
        prompt: '$m=0{,}1$ rad: hány százalékkal nagyobb az amplitúdó $U$-nál?',
        hints: ['$\\sqrt{1+0{,}01}-1$'],
        expected: { kind: 'number', value: 0.499, unit: '%', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '%' }, msg: 'Ez $m^2$. A gyök miatt kb. a fele: $\\sqrt{1+m^2}\\approx1+m^2/2$.' },
          { when: { kind: 'number', value: 10, unit: '%' }, msg: 'Ez $m$ maga. Az amplitúdó $\\sqrt{1+m^2}$-szeres, ez sokkal kisebb többlet.' },
        ],
        explain: `**Képlet:** $\\dfrac aU-1=\\sqrt{1+m^2}-1\\approx\\dfrac{m^2}2$

**Számolva:** $\\sqrt{1{,}01}=1{,}005$, azaz kb. 0,5 % többlet.`,
      },
      {
        id: 'am05',
        prompt: '$m=0{,}5$ rad: hány százalékkal nagyobb az amplitúdó $U$-nál?',
        hints: ['$\\sqrt{1+0{,}25}-1$'],
        expected: { kind: 'number', value: 11.8, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: '%' }, msg: 'Ez $m^2$. Még gyököt kell vonni: $\\sqrt{1{,}25}$.' },
          { when: { kind: 'number', value: 12.5, unit: '%' }, msg: 'Ez az $m^2/2$ közelítés. $m=0{,}5$-nél már pontosan számolj: $\\sqrt{1{,}25}-1$.' },
        ],
        explain: '**Számolva:** $\\sqrt{1{,}25}=1{,}118$, azaz 11,8 % amplitúdótöbblet a szélső értéknél: jelentős járulékos AM.',
      },
      {
        id: 'fazis01',
        prompt: '$m=0{,}1$ rad: hány százalékos a fázis relatív hibája, $(m-\\arctg m)/m$?',
        hints: ['$\\arctg0{,}1=0{,}09967$', 'Vagy közelítve: $m^2/3$.'],
        expected: { kind: 'number', value: 0.331, unit: '%', tol: 0.02 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '%' }, msg: 'Ez az amplitúdóhiba volt. A fázishiba $(m-\\arctg m)/m\\approx m^2/3$.' }],
        explain: `**Képlet:** $\\dfrac{m-\\arctg m}{m}\\approx\\dfrac{m^2}3$

**Számolva:** $(0{,}1-0{,}09967)/0{,}1=0{,}33\\ \\%$`,
      },
      {
        id: 'fazis05',
        prompt: '$m=0{,}5$ rad: hány százalékos a fázis relatív hibája?',
        hints: ['$\\arctg0{,}5=0{,}4636$', '$(0{,}5-0{,}4636)/0{,}5$'],
        expected: { kind: 'number', value: 7.27, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '%' }, msg: 'A forrás „kb. 10 százalék”-ot ír, de ez pontatlan: $0{,}5-\\arctg0{,}5=0{,}036\\ \\mathrm{rad}$, azaz 7,3 %.' },
          { when: { kind: 'number', value: 8.33, unit: '%' }, msg: 'Ez az $m^2/3$ sorfejtési közelítés; $m=0{,}5$-nél már pontatlan. Számold közvetlenül $\\arctg0{,}5$-tel.' },
        ],
        explain: `**Számolva:** $\\arctg0{,}5=0{,}4636$, $(0{,}5-0{,}4636)/0{,}5=7{,}3\\ \\%$

A forrás „kb. 10 %”-a túlbecslés; pontosan 0,036 rad, azaz 7,3 %.`,
      },
      {
        id: 'torzitas',
        prompt: 'Milyen torzítás a $\\psi=\\arctg m$ fázishiba?',
        hints: ['A hibatag $m$ harmadik hatványával arányos.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nemlineáris torzítás (harmadfokú hibatag)', correct: true },
            { text: 'Lineáris torzítás (frekvenciafüggő csillapítás)', why: 'A hiba nem a frekvenciától, hanem az $m$ értékétől függ nemlineárisan ($m^3/3$). A felvétel táblaképén álló „lin. torzítás” elírás.' },
            { text: 'Nincs torzítás, csak állandó fáziseltolás', why: 'A hiba $m(t)$-vel együtt változik, ezért nem állandó eltolás: felharmonikusokat kelt.' },
            { text: 'Csak amplitúdótorzítás, a fázis pontos', why: 'Mindkettő hibás: az amplitúdó $\\sqrt{1+m^2}$-szeres, a fázis $\\arctg m$.' },
          ],
        },
        explain: 'A fázis $m-m^3/3+\\ldots$: a harmadfokú tag **nemlineáris** torzítás. A fazorábrán a vektor vége egyenesen mozog, nem köríven: ebből lesz a járulékos AM és a fázishiba.',
      },
    ],
    summary: `| $m$ | amplitúdótöbblet | fázishiba |
|---|---|---|
| 0,1 rad | 0,5 % | 0,33 % |
| 0,5 rad | 11,8 % | 7,3 % |

- $a=U\\sqrt{1+m^2}$, $\\psi=\\arctg m$.

**Csapda:** a módszer csak kis lökethez jó; a fázishiba nemlineáris torzítás, 0,5 rad-nál nem 10 %, hanem 7,3 %.`,
  },
  // ------------------------------------------------------------------ 26.
  {
    id: 'tk05_26',
    exam: 'TK 5.26',
    topic: 'tk05',
    title: 'FM-rendszer 50 kHz-es sávban',
    statement: `Egy FM-rendszer alapsávi jelének legnagyobb frekvenciája 8 kHz, a vivő 1,5 GHz, a modulált jel sávszélessége 50 kHz. A modulált jel $s(t)=5\\cos(a\\pi t+\\varphi+b\\sin(c\\pi t))$, ahol $t$ ms-ban értendő. Mekkora $a$, $b$ és $c$?`,
    source: 'Tankönyv 5. fejezet, 26. feladat · 2021. márc. 19-i konzultáció és márc. 22-i gyakorlat felvétele',
    start: `A $t$ együtthatója mindig $2\\pi f$; mivel $t$ ms-ban van, $f$-et **kHz-ben** kell beírni.

- $a$ a vivőből, $c$ a moduláló frekvenciából jön közvetlenül.
- $b$ a fázislöket: a Carson-szabályból kiszámolod a frekvencialöketet, aztán $b=f_D/f_m$.`,
    steps: [
      {
        id: 'a',
        prompt: 'Mekkora $a$?',
        hints: ['$a\\pi=2\\pi f_v$, $f_v$ kHz-ben.', '$1{,}5\\ \\mathrm{GHz}=1{,}5\\cdot10^6\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 3e6, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1.5e6, unit: '' }, msg: 'Kimaradt a 2-es: $a\\pi=2\\pi f_v$, tehát $a=2f_v$.' },
          { when: { kind: 'number', value: 3e9, unit: '' }, msg: 'Hz-ben írtad be a frekvenciát, de $t$ ms-ban van: $f_v$ kHz-ben kell, $1{,}5\\cdot10^6$.' },
          { when: { kind: 'number', value: 3000, unit: '' }, msg: 'MHz-ben írtad be. ms-hoz kHz illik: $1{,}5\\ \\mathrm{GHz}=1{,}5\\cdot10^6\\ \\mathrm{kHz}$.' },
        ],
        explain: `**Képlet:** $a\\pi=2\\pi f_v\\Rightarrow a=2f_v$ ($f_v$ kHz-ben)

**Számolva:** $a=2\\cdot1{,}5\\cdot10^6=3\\cdot10^6$`,
      },
      {
        id: 'c',
        prompt: 'Mekkora $c$?',
        hints: ['$c\\pi=2\\pi f_m$, $f_m=8\\ \\mathrm{kHz}$.'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Kimaradt a 2-es: $c=2f_m$.' },
          { when: { kind: 'number', value: 16000, unit: '' }, msg: 'Hz-ben írtad be, de $t$ ms-ban van: kHz kell.' },
        ],
        explain: '$c\\pi=2\\pi\\cdot8\\Rightarrow c=16$.',
      },
      {
        id: 'fd_kepl',
        prompt: 'Írd fel a frekvencialöketet ($f_D$) $b$-vel és $f_m$-mel!',
        hints: ['$f_D=\\frac1{2\\pi}\\max\\left|\\frac{d}{dt}b\\sin(2\\pi f_mt)\\right|$'],
        expected: { kind: 'formula', expr: 'b*f_m', vars: { b: [0.5, 5], f_m: [1, 20] } },
        mistakes: [{ when: { kind: 'formula', expr: 'b/f_m', vars: { b: [0.5, 5], f_m: [1, 20] } }, msg: 'Deriváláskor a belső függvény deriváltja ($2\\pi f_m$) **szorzóként** jön ki.' }],
        explain: '$f_D=\\dfrac{b\\cdot2\\pi f_m}{2\\pi}=bf_m$, itt $f_D=8b\\ \\mathrm{kHz}$. $b$ maga a fázislöket.',
      },
      {
        id: 'fd',
        prompt: 'Mekkora a frekvencialöket a Carson-szabályból?',
        hints: ['$B_v=2(f_D+f_m)$', '$50=2(f_D+8)$'],
        expected: { kind: 'number', value: 17, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'kHz' }, msg: 'Ez $B_v/2$. Még le kell vonni $f_m$-et: $25-8$.' },
          { when: { kind: 'number', value: 42, unit: 'kHz' }, msg: 'A 2-es szorzót elfelejtetted: $B_v/2-f_m=25-8$.' },
        ],
        explain: `**Képlet:** $B_v=2(f_D+f_m)\\Rightarrow f_D=\\dfrac{B_v}2-f_m$

**Számolva:** $f_D=25-8=17\\ \\mathrm{kHz}$`,
      },
      {
        id: 'b',
        prompt: 'Mekkora $b$ (a fázislöket)?',
        hints: ['$b=f_D/f_m=17/8$'],
        expected: { kind: 'number', value: 2.125, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 3.125, unit: '' }, msg: 'A $B_v/2$-vel számoltál ($25/8$). Előbb vond le $f_m$-et: $f_D=17\\ \\mathrm{kHz}$.' },
          { when: { kind: 'number', value: 0.4706, unit: '' }, msg: 'Fordítva osztottál: $b=f_D/f_m$.' },
        ],
        explain: `**Képlet:** $b=\\Phi_D=\\dfrac{f_D}{f_m}$

**Számolva:** $b=17/8=2{,}125\\ \\mathrm{rad}$`,
      },
    ],
    summary: `| | érték |
|---|---|
| $a$ | $3\\cdot10^6$ |
| $b$ | 2,125 (rad) |
| $c$ | 16 |
| $f_D$ | 17 kHz |

**Csapda:** $t$ ms-ban → a frekvenciák kHz-ben; a $t$ együtthatója $2\\pi f$, nem $\\pi f$.`,
  },
  // ------------------------------------------------------------------ 27.
  {
    id: 'tk05_27',
    exam: 'TK 5.27',
    topic: 'tk05',
    title: 'Szögmodulált jel demodulálása fázistolós szorzóval',
    statement: `A szögmodulált jelek demodulálásának egyik kedvelt módszere, hogy a modulált jelet és $T$-vel késleltetett származékát összeszorozzák, majd a szorzatot aluláteresztő szűrővel szűrik. Mutassuk meg, hogy ekként elő lehet állítani magát a modulációs tartalmat!`,
    source: 'Tankönyv 5. fejezet, 27. feladat · TMIT gyakorlatanyag P.4.6 (Infokom jegyzet, 39. oldal)',
    start: `Írd fel a két bemenetet: $U\\cos(2\\pi Ft+m(t))$ és a késleltetett, $\\varphi$-vel fázistolt változat $U\\cos(2\\pi Ft-\\varphi+m(t-T))$.

- A szorzatot bontsd különbségi és összegfrekvenciás tagra; a szűrő az összegtagot (2F körül) levágja.
- A megmaradt tag $\\cos(\\varphi+\\Delta m)$: válaszd meg $\\varphi$-t úgy, hogy ebből kis $\\Delta m$-re lineáris függvény legyen.
- Végül $\\Delta m=m(t)-m(t-T)\\approx Tm'(t)$.`,
    steps: [
      {
        id: 'szurt',
        prompt: 'Melyik tag marad meg az aluláteresztő szűrő után? ($\\Delta m=m(t)-m(t-T)$)',
        hints: ['$\\cos A\\cos B=\\tfrac12\\cos(A-B)+\\tfrac12\\cos(A+B)$', 'Melyik tag van $2F$ körül?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\frac{U^2}2\\cos(\\varphi+\\Delta m)$', correct: true },
            { text: '$\\frac{U^2}2\\cos(4\\pi Ft-\\varphi+m(t)+m(t-T))$', why: 'Ez az összegtag, a kétszeres vivő körül: éppen ezt vágja le az aluláteresztő szűrő.' },
            { text: '$U^2\\cos(\\varphi+\\Delta m)$', why: 'Az azonosságban $\\tfrac12$-es szorzó van, ezért $U^2/2$.' },
            { text: '$\\frac{U^2}2\\cos(\\varphi)$', why: 'Akkor a kimenet nem függne a modulációtól. A különbségi tagban a két fázis különbsége, $\\Delta m$ is benne marad.' },
          ],
        },
        explain: '$A-B=\\varphi+\\Delta m$, $A+B=2\\pi\\cdot2Ft-\\varphi+m(t)+m(t-T)$. Az összegtag $2F$ körül van, kiesik: $y=\\dfrac{U^2}2\\cos(\\varphi+\\Delta m)$.',
      },
      {
        id: 'phi',
        prompt: 'Hány fokos fázistolás kell, hogy a kimenet $+\\frac{U^2}2\\sin\\Delta m$ legyen?',
        hints: ['A koszinuszból szinuszt kell csinálni, mert az nulla körül egyenes.', '$\\cos(\\varphi+x)=\\sin x$, ha $\\varphi=3\\pi/2$.'],
        expected: { kind: 'number', value: 270, unit: 'fok', tol: 0.002, alt: [-90] },
        mistakes: [
          { when: { kind: 'number', value: 90, unit: 'fok' }, msg: '90°-kal $\\cos(90^\\circ+x)=-\\sin x$: szintén egyenes, de **fordított előjelű** kimenet. A $+\\sin$-hez 270° kell.' },
          { when: { kind: 'number', value: 0, unit: 'fok' }, msg: 'Fázistolás nélkül $\\cos\\Delta m\\approx1-\\Delta m^2/2$: kis $\\Delta m$-re négyzetes, és az előjelet sem adja vissza.' },
        ],
        explain: `**Feltétel:** $\\cos(\\varphi+x)=\\sin x$

**Megoldás:** $\\varphi=3\\pi/2=270^\\circ$

Így $y=\\dfrac{U^2}2\\sin\\Delta m$, ami $\\Delta m=0$ körül lineáris.`,
      },
      {
        id: 'arany',
        prompt: 'Kis $T$-re mivel arányos a kimenet, $y\\approx\\frac{U^2}2\\Delta m$?',
        hints: ['$m(t)-m(t-T)$ a különbségi hányados $T$-szerese.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$T\\,m\'(t)$-vel, a modulációs tartalom deriváltjával', correct: true },
            { text: '$m(t)$-vel, magával a fázissal', why: 'A két ág fáziskülönbsége a $T$ alatti **változás**, nem maga a fázis: ez a derivált.' },
            { text: '$\\int m\\,dt$-vel, a fázis integráljával', why: 'Fordítva: a különbség a deriváltat közelíti, nem az integrált.' },
            { text: '$m(t-T)$-vel, a késleltetett fázissal', why: 'Mindkét ág fázisa szerepel, és csak a különbségük marad meg.' },
          ],
        },
        explain: '$\\Delta m=m(t)-m(t-T)\\approx T\\,m\'(t)$, így $y\\approx\\dfrac{U^2}2\\,T\\,m\'(t)$: a pillanatnyi frekvencia eltérésével arányos.',
      },
      {
        id: 'fm_pm',
        prompt: 'Mi a kimenet FM-, illetve PM-jel esetén?',
        hints: ['FM-nél a pillanatnyi frekvencia, PM-nél a fázis arányos a moduláló jellel.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'FM: maga a moduláló jel; PM: még integrálni kell', correct: true },
            { text: 'FM: még integrálni kell; PM: maga a moduláló jel', why: 'Fordítva: PM-nél $m(t)$ a moduláló jel, a kimenet ennek deriváltja, ezért integrálni kell.' },
            { text: 'Mindkettőnél közvetlenül a moduláló jel', why: 'A kimenet $m\'(t)$-vel arányos; ez csak FM-nél a moduláló jel.' },
            { text: 'Mindkettőnél még deriválni kell', why: 'A kimenet már derivált; FM-nél éppen ez kell, PM-nél vissza kell integrálni.' },
          ],
        },
        explain: 'FM-nél $m\'(t)$ maga a moduláló jel (a demodulátor közvetlenül adja). PM-nél $m(t)$ a moduláló jel, ezért a kimenetet még integrálni kell.',
      },
      {
        id: 'linearitas',
        prompt: 'Ha $\\Delta m=0{,}5$ rad, hány százalékkal kisebb $\\sin\\Delta m$, mint $\\Delta m$?',
        hints: ['$\\sin0{,}5=0{,}4794$', '$(0{,}5-0{,}4794)/0{,}5$'],
        expected: { kind: 'number', value: 4.11, unit: '%', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 7.27, unit: '%' }, msg: 'Ez az $\\arctg$ hibája volt (25. feladat). Itt a szinusz: $(0{,}5-\\sin0{,}5)/0{,}5$.' }],
        explain: `**Képlet:** $\\dfrac{\\Delta m-\\sin\\Delta m}{\\Delta m}\\approx\\dfrac{\\Delta m^2}6$

**Számolva:** $(0{,}5-0{,}4794)/0{,}5=4{,}1\\ \\%$

A közelítés tehát csak kis $|Tm'|$ mellett jó.`,
      },
      {
        id: 'negyszog',
        prompt: 'Kiegészítés: ha előbb négyszögesítünk (egységnyi $\\pm1$-es négyszögek), $y_\\square=k\\,\\Delta m$. Mekkora $k$?',
        hints: ['Két négyszög szorzatának átlaga a fáziskülönbség háromszög alakú függvénye: $1-2|\\psi|/\\pi$.', 'A 270°-os munkapont körül a meredekség $2/\\pi$.'],
        expected: { kind: 'number', value: 0.6366, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez a szinuszos eset $U^2/2$-es szorzója $U=1$-re. Négyszögeknél a háromszögfüggvény meredeksége $2/\\pi$.' }],
        explain: '$y_\\square=\\dfrac2\\pi\\Delta m$, $|\\Delta m|\\le\\pi/2$ tartományban **pontosan** egyenes, nem csak közelítőleg, mint a szinuszos esetben.',
      },
    ],
    summary: `- Szűrés után: $y=\\dfrac{U^2}2\\cos(\\varphi+\\Delta m)$.
- $\\varphi=270^\\circ$-kal: $y=\\dfrac{U^2}2\\sin\\Delta m\\approx\\dfrac{U^2}2\\,T\\,m'(t)$.
- FM-nél ez a moduláló jel, PM-nél integrálni kell.
- 0,5 rad-nál a szinusz 4,1 %-kal kisebb; négyszögesítve $y=\\tfrac2\\pi\\Delta m$ pontosan egyenes.

**Csapda:** fázistolás nélkül ($\\cos$) a kimenet négyzetes; a 90° is egyenes, de előjelet fordít.`,
  },
]
