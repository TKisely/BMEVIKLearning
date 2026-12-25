import type { QuizItem } from '../../engine/types'

// Vizsgakérdés-láncok (W1 csomag): a 2024–26-os vizsgák leggyakoribb feladatai, egy lánc = egy konkrét vizsgafeladat,
// a részek a megoldás lépései sorrendben (4–5 rész).
// Források: Vizsgak_2024_26/fejezetek/a_radio.tex és b_digit.tex (ellenőrzött kidolgozások), az app lépésenkénti
// változatai (src/data/v2426/ga_radio.ts, gb_digit.ts) célzott hibaüzenetei.
// Témák: 11 szuperheterodin (LW_01), 7 FM/PM (LW_02–03), 8 PAM (LW_04–06), 9 digitális moduláció (LW_07).
// Azonosítók: kvTT_5NN (az 5xx tartomány ennek a fájlnak foglalt).
// Rossz opció: valódi tartalom (gyakran ugyanannak a feladatnak egy másik lépése), az `is` megmondja, hová tartozik.

const JEL_SZUPERHET: [string, string][] = [
  ['f_\\mathrm{be}', 'a vett adó frekvenciája ($4\\ldots5\\,\\mathrm{MHz}$)'],
  ['f_\\mathrm{KF}', 'középfrekvencia ($1{,}5\\,\\mathrm{MHz}$)'],
  ['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [MHz]'],
  ['f_t', 'tükörfrekvencia [MHz]'],
]

export const items: QuizItem[] = [
  // ───────────── LW_01: 2026.06.02 Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő ─────────────
  {
    id: 'kv11_501', tema: 11, kind: 'összefüggés',
    chain: { id: 'LW_01', part: 1, title: '2026.06.02 vizsga · Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő' },
    q: 'Alsó keverésnél hová esne a tükörsáv, és mit kezd vele az aluláteresztő RF-szűrő?',
    feladat: 'Szuperheterodin vevő a $4\\,\\mathrm{MHz}$ és $5\\,\\mathrm{MHz}$ közötti sztereó FM adásokra, a középfrekvencia $1500\\,\\mathrm{kHz}$, az RF-szűrő nagyon jó minőségű aluláteresztő szűrő. Egy ismerős szerint a készülék alsó keveréssel működik.',
    correct: '$1\\ldots2\\,\\mathrm{MHz}$-re, a sáv alá: a szűrő átengedi',
    wrong: [
      { text: '$7\\ldots8\\,\\mathrm{MHz}$-re, a sáv fölé: a szűrő elnyomja', tema: 11, is: 'Ez a felső keverés tükörsávja ($f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$): ezt az aluláteresztő szűrő meg tudja fogni, ezért a készülék felső keverésű.' },
      { text: '$2{,}5\\ldots3{,}5\\,\\mathrm{MHz}$-re, ide hangol az oszcillátor', tema: 11, is: 'Ez az alsó keverés oszcillátortartománya ($f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$); a tükör ettől még egy KF-fel lejjebb van.' },
    ],
    why: 'Alsó keverésnél $f_t=f_\\mathrm{be}-2f_\\mathrm{KF}$: $4-3=1$ és $5-3=2\\,\\mathrm{MHz}$, a vételi sáv alatt. Az aluláteresztő szűrő a határa alatt mindent átenged, a tüköradók a keverő után ugyanarra a KF-re kerülnek, és onnan már nem választhatók le: az ismerősnek nincs igaza.',
    jel: JEL_SZUPERHET,
    source: '2026.06.02. elővizsga, 1. feladat; szó szerint a 2026.12.14-i elővizsgán is',
  },
  {
    id: 'kv11_502', tema: 11, kind: 'lépés',
    chain: { id: 'LW_01', part: 2, title: '2026.06.02 vizsga · Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő' },
    q: 'A készülék tehát felső keverésű. Milyen tartományban kell hangolni a helyi oszcillátort?',
    correct: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$: $5{,}5\\ldots6{,}5\\,\\mathrm{MHz}$',
    wrong: [
      { text: '$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$: $2{,}5\\ldots3{,}5\\,\\mathrm{MHz}$', tema: 11, kozeli: true, is: 'Ez az alsó keverés oszcillátortartománya, éppen az ismerős állítása; aluláteresztő RF-szűrő mellett ezt az előző lépés kizárta.' },
      { text: '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$: $7\\ldots8\\,\\mathrm{MHz}$', tema: 11, is: 'Ez a felső keverés tükörsávja (a feladat utolsó kérdése): az oszcillátortól még egy KF-fel feljebb van.' },
    ],
    why: 'Felső keverésnél az oszcillátor egy KF-fel a vett adó fölött van. A sáv két végére: $4+1{,}5=5{,}5$ és $5+1{,}5=6{,}5\\,\\mathrm{MHz}$.',
    jel: JEL_SZUPERHET,
    source: '2026.06.02. elővizsga, 1. feladat b)',
  },
  {
    id: 'kv11_503', tema: 11, kind: 'lépés',
    chain: { id: 'LW_01', part: 3, title: '2026.06.02 vizsga · Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő' },
    q: 'Hová teheted az aluláteresztő RF-szűrő határfrekvenciáját?',
    correct: '$5\\,\\mathrm{MHz}<f_h<7\\,\\mathrm{MHz}$ közé, pl. $6\\,\\mathrm{MHz}$-re',
    wrong: [
      { text: '$2\\,\\mathrm{MHz}<f_h<4\\,\\mathrm{MHz}$ közé, felüláteresztővel', tema: 11, is: 'Ez alsó keverésnél, felüláteresztő RF-szűrővel lenne a határ helye: a $1\\ldots2\\,\\mathrm{MHz}$-es tükörsáv teteje és a $4\\,\\mathrm{MHz}$-es sávalj közé.' },
      { text: '$B\\approx2(\\Delta f+f_m)\\approx256\\,\\mathrm{kHz}$, egy adás sávja', tema: 7, is: 'Ez egy sztereó FM adás Carson-sávja ($\\Delta f=75$, $f_m=53\\,\\mathrm{kHz}$): a KF-szűrő szélessége, nem az RF-szűrő határa.' },
    ],
    why: 'A szűrő engedje át a vételi sávot ($5\\,\\mathrm{MHz}$-ig), és nyomja el a legalsó tükröt ($4+2\\cdot1{,}5=7\\,\\mathrm{MHz}$). A nagyon meredek szűrő a $2\\,\\mathrm{MHz}$-es résbe bárhová kerülhet; egy adás fél sávja ($\\approx128\\,\\mathrm{kHz}$) ehhez képest kicsi.',
    jel: [['f_h', 'az RF-szűrő határfrekvenciája [MHz]'], ['B', 'egy FM adás (Carson-)sávszélessége [kHz]'], ['\\Delta f', 'frekvencialöket [kHz]'], ['f_m', 'a moduláló jel legnagyobb frekvenciája [kHz]']],
    source: '2026.06.02. elővizsga, 1. feladat c)',
  },
  {
    id: 'kv11_504', tema: 11, kind: 'lépés',
    chain: { id: 'LW_01', part: 4, title: '2026.06.02 vizsga · Szuperhet 4–5 MHz, KF 1500 kHz, aluláteresztő RF-szűrő' },
    q: 'Mekkora a rádiós sáv tükörfrekvencia-sávja számszerűen?',
    correct: '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$: $7\\ldots8\\,\\mathrm{MHz}$',
    wrong: [
      { text: '$f_t=f_\\mathrm{be}-2f_\\mathrm{KF}$: $1\\ldots2\\,\\mathrm{MHz}$', tema: 11, kozeli: true, is: 'Ez az alsó keverés tükörsávja (a feladat első kérdése): a vételi sáv alá esne, az aluláteresztő szűrő átengedné.' },
      { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$: $5{,}5\\ldots6{,}5\\,\\mathrm{MHz}$', tema: 11, is: 'Ez az oszcillátor tartománya (második kérdés): a tükör ettől még egy KF-fel feljebb van.' },
    ],
    why: 'Felső keverésnél a tükör az oszcillátor túloldalán, a vett adótól két KF-nyire fölfelé van: $4+3=7$ és $5+3=8\\,\\mathrm{MHz}$. Ez a szűrő határa fölé esik, a szűrő elnyomja.',
    jel: JEL_SZUPERHET,
    source: '2026.06.02. elővizsga, 1. feladat d)',
  },

  // ───────────── LW_02: 2025.06.06/1 Szögmodulált jel „+9”-cel ─────────────
  {
    id: 'kv07_501', tema: 7, kind: 'fogalom',
    chain: { id: 'LW_02', part: 1, title: '2025.06.06 vizsga · Szögmodulált jel „+9”-cel: FM, vivő, kezdőfázis, löket' },
    q: 'Miféle modulációról van szó, és miért?',
    feladat: 'Egy modulátor az $s_m(t)=3\\cos(3\\pi t+2)\\,\\mathrm{V}$ bemenő jelre az $s_\\mathrm{FM}(t)=5\\cos\\bigl(1000\\pi t+9+5\\sin(3\\pi t+2)\\bigr)\\,\\mathrm{V}$ modulált jelet adja; $t$ ms-ban értendő.',
    correct: 'FM: a fázisban a bemenet integrálja áll ($\\cos\\to\\sin$)',
    wrong: [
      { text: 'PM: a fázisban maga a bemenő jel áll', tema: 7, is: 'Ez a PM ismérve: ott $s_m(t)$ változatlan ($\\cos$) alakban jelenne meg a fázisban, mint a 2024.06.21-i műholdas feladatban.' },
      { text: 'AM: a burkoló követi a bemenő jelet', tema: 7, is: 'Ez az AM ismérve: ott a csúcsérték változik; itt az amplitúdó állandó, $5\\,\\mathrm{V}$.' },
    ],
    why: '$\\int3\\cos(3\\pi t+2)\\,\\mathrm{d}t=\\frac{1}{\\pi}\\sin(3\\pi t+2)$: a fázisban álló $\\sin$ a bemenet integrálja. A pillanatnyi frekvencia eltérése $\\frac{1}{2\\pi}\\frac{\\mathrm{d}\\varphi}{\\mathrm{d}t}=7{,}5\\cos(3\\pi t+2)\\,\\mathrm{kHz}$, arányos $s_m(t)$-vel ($2{,}5\\,\\mathrm{kHz/V}$).',
    jel: [['s_m(t)', 'a bemenő (moduláló) jel [V]'], ['s_\\mathrm{FM}(t)', 'a modulált jel [V]'], ['t', 'idő [ms]'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]'], ['\\varphi', 'a vivőhöz képesti fázis, itt $5\\sin(3\\pi t+2)$ [rad]']],
    source: '2025.06.06. vizsga, 1. feladat a); ugyanez a jel: 2013.12.16. elővizsga, 6. f. és a 2026.12.14-i elővizsga',
  },
  {
    id: 'kv07_502', tema: 7, kind: 'lépés',
    chain: { id: 'LW_02', part: 2, title: '2025.06.06 vizsga · Szögmodulált jel „+9”-cel: FM, vivő, kezdőfázis, löket' },
    q: 'Mekkora a modulált jel vivőfrekvenciája?',
    correct: '$f_v=\\dfrac{1000\\pi}{2\\pi}\\,\\dfrac{1}{\\mathrm{ms}}=500\\,\\mathrm{kHz}$',
    wrong: [
      { text: '$f_m=\\dfrac{3\\pi}{2\\pi}\\,\\dfrac{1}{\\mathrm{ms}}=1{,}5\\,\\mathrm{kHz}$', tema: 7, is: 'Ez a moduláló jel frekvenciája, a $\\sin(3\\pi t+2)$-ből: a fázislöket kiszámításához kell.' },
      { text: '$\\omega_v=1000\\pi\\,\\mathrm{rad/ms}$, ez a vivő', tema: 7, is: 'Ez a vivő körfrekvenciája, a $t$ együtthatója a koszinuszban; a frekvenciához még $2\\pi$-vel osztani kell.' },
    ],
    why: 'A koszinusz argumentumában a $t$-vel arányos tag a vivő. $t$ ms-ban van, ezért $1/\\mathrm{ms}=\\mathrm{kHz}$: a vivő $500\\,\\mathrm{kHz}$, nem $500\\,\\mathrm{Hz}$.',
    jel: [['f_v', 'vivőfrekvencia [kHz]'], ['f_m', 'a moduláló jel frekvenciája [kHz]'], ['\\omega_v', 'a vivő körfrekvenciája [rad/ms]'], ['t', 'idő [ms]'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]']],
    source: '2025.06.06. vizsga, 1. feladat b)',
  },
  {
    id: 'kv07_503', tema: 7, kind: 'lépés',
    chain: { id: 'LW_02', part: 3, title: '2025.06.06 vizsga · Szögmodulált jel „+9”-cel: FM, vivő, kezdőfázis, löket' },
    q: 'Mekkora a modulált jel kezdőfázisa?',
    correct: '$\\varphi_0=9\\,\\mathrm{rad}$ ($\\equiv2{,}72\\,\\mathrm{rad}\\approx155{,}7^\\circ$)',
    wrong: [
      { text: '$2\\,\\mathrm{rad}$: a $\\sin(3\\pi t+2)$-ben álló állandó', tema: 7, is: 'Ez a moduláló jel kezdőfázisa, nem a vivőé.' },
      { text: '$\\Phi_D=5\\,\\mathrm{rad}$: a $\\sin$ előtti szorzó', tema: 7, is: 'Ez a fázislöket (a vivőhöz képesti legnagyobb fáziseltérés); a következő lépés ebből indul.' },
    ],
    why: 'A koszinusz argumentumában az állandó tag a vivő kezdőfázisa: $9\\,\\mathrm{rad}$, ami $2\\pi$-vel csökkentve $2{,}72\\,\\mathrm{rad}$. A $+2$ a moduláló jelhez tartozik, az $5$ a fázislöket.',
    jel: [['\\varphi_0', 'a vivő kezdőfázisa [rad]'], ['\\Phi_D', 'fázislöket [rad]'], ['t', 'idő [ms]'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]']],
    source: '2025.06.06. vizsga, 1. feladat b)',
  },
  {
    id: 'kv07_504', tema: 7, kind: 'lépés',
    chain: { id: 'LW_02', part: 4, title: '2025.06.06 vizsga · Szögmodulált jel „+9”-cel: FM, vivő, kezdőfázis, löket' },
    q: 'Mekkora lesz a fázislöket, ha a bemenő jel amplitúdója a duplájára nő?',
    correct: '$\\Phi_D=\\dfrac{\\Delta f}{f_m}=\\dfrac{15}{1{,}5}=10\\,\\mathrm{rad}$',
    wrong: [
      { text: '$\\Phi_D=2{,}5\\,\\mathrm{rad}$, a fele', tema: 7, is: 'Ez akkor jön ki, ha a bemenő jel frekvenciája duplázódik: FM-nél $\\Delta f$ marad, $f_m$ kétszeres, a löket feleződik.' },
      { text: '$\\Delta f=15\\,\\mathrm{kHz}$, a frekvencialöket', tema: 7, is: 'Ez az új frekvencialöket ($2\\cdot7{,}5\\,\\mathrm{kHz}$), a számolás közbenső lépése; a fázislökethez még $f_m$-mel osztani kell.' },
    ],
    why: 'FM-nél a frekvencialöket a bemenő amplitúdóval arányos: $\\Delta f=2\\cdot7{,}5=15\\,\\mathrm{kHz}$, a moduláló frekvencia marad $f_m=1{,}5\\,\\mathrm{kHz}$. Eredetileg $\\Phi_D=7{,}5/1{,}5=5\\,\\mathrm{rad}$ volt, éppen a $\\sin$ előtti szorzó.',
    jel: [['\\Phi_D', 'fázislöket [rad]'], ['\\Delta f', 'frekvencialöket [kHz]'], ['f_m', 'a moduláló jel frekvenciája [kHz]']],
    source: '2025.06.06. vizsga, 1. feladat c)',
  },

  // ───────────── LW_03: 2024.06.21/7 PM műholdas vétel ─────────────
  {
    id: 'kv07_505', tema: 7, kind: 'fogalom',
    chain: { id: 'LW_03', part: 1, title: '2024.06.21 vizsga · PM műholdas vétel, 12 GHz, első KF 950 MHz' },
    q: 'Milyen modulációt ír le a jel, és miért?',
    feladat: 'Műholdról vett (downlink) jel: $s(t)=5\\cos\\bigl(2\\pi F_ct+\\varphi_c+m(t)\\bigr)$, $F_c=12\\,\\mathrm{GHz}$. A frekvencialöket $9\\,\\mathrm{MHz}$, a moduláló jel sávszélessége $7\\,\\mathrm{MHz}$. Az első KF $950\\,\\mathrm{MHz}$; a lekeverendő sáv fölött lokátorsáv van, alatta üres a tartomány.',
    correct: 'PM: a fázisban maga $m(t)$ áll, nem az integrálja',
    wrong: [
      { text: 'FM: a fázisban a moduláló jel integrálja áll', tema: 7, is: 'Ez az FM ismérve (pl. a 2025.06.06-i „+9”-es feladatban $\\cos$ bemenetből $\\sin$ lett a fázisban); itt $m(t)$ közvetlenül adódik a fázishoz.' },
      { text: 'AM-DSB: a burkoló követi a moduláló jelet', tema: 7, is: 'Ez az AM ismérve; itt az amplitúdó állandó, $5$.' },
    ],
    why: 'Az amplitúdó állandó ($5$), a koszinusz argumentumához közvetlenül $m(t)$ adódik: a fázis a moduláló jellel arányos, ez fázismoduláció (szögmoduláció).',
    jel: [['s(t)', 'a vett modulált jel'], ['F_c', 'a vivő frekvenciája ($12\\,\\mathrm{GHz}$)'], ['\\varphi_c', 'a vivő kezdőfázisa [rad]'], ['m(t)', 'a moduláló jel'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]']],
    source: '2024.06.21. vizsga, 7. feladat a); ugyanez: 2025.01.09., 1. feladat',
  },
  {
    id: 'kv07_506', tema: 7, kind: 'képlet',
    chain: { id: 'LW_03', part: 2, title: '2024.06.21 vizsga · PM műholdas vétel, 12 GHz, első KF 950 MHz' },
    q: 'Mekkora a modulált jel gyakorlati sávszélessége?',
    correct: '$B\\approx2(\\Delta f+f_m)=32\\,\\mathrm{MHz}$',
    wrong: [
      { text: '$B=2f_m=14\\,\\mathrm{MHz}$, mint AM-DSB-nél', tema: 7, is: 'Ez ugyanennek a $7\\,\\mathrm{MHz}$-es jelnek az AM-DSB sávja; szögmodulációnál a löket is számít.' },
      { text: '$f_t=F_c-2f_\\mathrm{KF}=10{,}1\\,\\mathrm{GHz}$', tema: 11, is: 'Ez a tükörfrekvencia alsó keverésnél, a feladat utolsó számolása.' },
    ],
    why: 'Carson-szabály: $B\\approx2(9+7)\\,\\mathrm{MHz}=32\\,\\mathrm{MHz}$. Szögmodulációnál a sáv a löket és a moduláló sáv összegének kétszerese.',
    jel: [['B', 'gyakorlati (Carson-)sávszélesség [MHz]'], ['\\Delta f', 'frekvencialöket ($9\\,\\mathrm{MHz}$)'], ['f_m', 'a moduláló jel sávszélessége ($7\\,\\mathrm{MHz}$)'], ['f_t', 'tükörfrekvencia [GHz]'], ['F_c', 'a vivő frekvenciája ($12\\,\\mathrm{GHz}$)'], ['f_\\mathrm{KF}', 'első középfrekvencia ($950\\,\\mathrm{MHz}$)']],
    source: '2024.06.21. vizsga, 7. feladat b)',
  },
  {
    id: 'kv07_507', tema: 7, kind: 'összefüggés',
    chain: { id: 'LW_03', part: 3, title: '2024.06.21 vizsga · PM műholdas vétel, 12 GHz, első KF 950 MHz' },
    q: 'Milyen keverést választasz, hogy az első KF-et elérd?',
    correct: 'Alsó keverést: a tükör az üres alsó tartományba esik',
    wrong: [
      { text: 'Felső keverést, mint aluláteresztő RF-szűrőnél', tema: 11, is: 'Ez a 2026.06.02-i szuperhet-feladat szabálya: aluláteresztő szűrő csak a fölötti tükröt fogja meg. Itt fölül a lokátor ad, a tükör nem kerülhet oda.' },
      { text: 'Alsó oldalsávosat (SSB): csak a vivő alatti sáv megy át', tema: 7, is: 'Ez az AM-SSB moduláció: az adó csak az egyik oldalsávot sugározza. A keveréshez nincs köze, a vevőben az LO helyét ettől függetlenül kell megválasztani.' },
    ],
    why: 'A tükröt a keverő után már semmi nem választja le, ezért oda kell tenni, ahol nincs adó. Fölül a lokátor nagy teljesítménnyel ad, alul üres a sáv: a tükör legyen alul, $f_\\mathrm{LO}<F_c$, ez az alsó keverés.',
    jel: [['f_\\mathrm{KF}', 'első középfrekvencia ($950\\,\\mathrm{MHz}$)'], ['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [GHz]'], ['F_c', 'a vivő frekvenciája ($12\\,\\mathrm{GHz}$)']],
    source: '2024.06.21. vizsga, 7. feladat c); a 2025.01.09-i füzetmegoldás itt felső keverést választott',
  },
  {
    id: 'kv07_508', tema: 7, kind: 'lépés',
    chain: { id: 'LW_03', part: 4, title: '2024.06.21 vizsga · PM műholdas vétel, 12 GHz, első KF 950 MHz' },
    q: 'Hol van az oszcillátor és a tükörfrekvencia?',
    correct: '$f_\\mathrm{LO}=11{,}05\\,\\mathrm{GHz}$, $f_t=10{,}1\\,\\mathrm{GHz}$',
    wrong: [
      { text: '$f_\\mathrm{LO}=12{,}95\\,\\mathrm{GHz}$, $f_t=13{,}9\\,\\mathrm{GHz}$', tema: 11, kozeli: true, is: 'Ez felső keverésnél adódna ($F_c+f_\\mathrm{KF}$ és $F_c+2f_\\mathrm{KF}$): a 2025.01.09-i füzet így számolt, de a tükör így a lokátorsávba esik.' },
      { text: '$B\\approx32\\,\\mathrm{MHz}$ körül, $950\\,\\mathrm{MHz}$-en', tema: 7, is: 'Ez az első KF-szűrő: a $950\\,\\mathrm{MHz}$ körül a Carson-sávnyi ($32\\,\\mathrm{MHz}$) jelet engedi át.' },
    ],
    why: 'Alsó keverés: $f_\\mathrm{LO}=F_c-f_\\mathrm{KF}=12-0{,}95=11{,}05\\,\\mathrm{GHz}$, a tükör még egy KF-fel lejjebb: $f_t=F_c-2f_\\mathrm{KF}=12-1{,}9=10{,}1\\,\\mathrm{GHz}$, az üres tartományban.',
    jel: [['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [GHz]'], ['f_t', 'tükörfrekvencia [GHz]'], ['F_c', 'a vivő frekvenciája ($12\\,\\mathrm{GHz}$)'], ['f_\\mathrm{KF}', 'első középfrekvencia ($0{,}95\\,\\mathrm{GHz}$)'], ['B', 'gyakorlati (Carson-)sávszélesség [MHz]']],
    source: '2024.06.21. vizsga, 7. feladat d)',
  },
  {
    id: 'kv07_509', tema: 7, kind: 'fogalom',
    chain: { id: 'LW_03', part: 5, title: '2024.06.21 vizsga · PM műholdas vétel, 12 GHz, első KF 950 MHz' },
    q: 'Miért érdemes a műholdon szögmodulációt választani?',
    correct: 'Állandó burkoló: a végerősítő telítésben, jó hatásfokkal mehet',
    wrong: [
      { text: 'Kis sávigény: a moduláló sáv kétszerese elég', tema: 7, is: 'Ez az AM-DSB tulajdonsága; a szögmoduláció éppen több sávot kér (itt $32\\,\\mathrm{MHz}$ a $14\\,\\mathrm{MHz}$ helyett).' },
      { text: 'Küszöbjelenség: kis vett jelnél romlik a kimeneti SNR', tema: 7, is: 'Ez a szögmoduláció hátránya: a küszöb alatt a kimeneti jel-zaj viszony hirtelen leromlik.' },
    ],
    why: 'Szögmodulációnál az amplitúdó állandó: a műhold teljesítményerősítője telítésben, jó hatásfokkal mehet, a nemlinearitás nem torzít, az amplitúdózajt a határoló levágja. Az ár a nagy sávszélesség, ami a gyenge downlinken jó csere.',
    source: '2024.06.21. vizsga, 7. feladat e)',
  },

  // ───────────── LW_04: 2024.06.21/1 PAM ISI-mentes vevőszűrő ─────────────
  {
    id: 'kv08_501', tema: 8, kind: 'képlet',
    chain: { id: 'LW_04', part: 1, title: '2024.06.21 vizsga · PAM ISI-mentes vevőszűrő, 120 kBd, 500 kbit/s' },
    q: 'Legalább mekkora lehet a vevő aluláteresztő szűrőjének sávhatára?',
    feladat: 'PAM rendszerben a jelzési sebesség $120\\,\\mathrm{kBd}$, a vételi ponton nincs jelentős szimbólumközi áthallás. A rendszeren $500\\,\\mathrm{kbit/s}$ sebességgel kell adatot továbbítani.',
    correct: '$B_{\\min}=R_s/2=60\\,\\mathrm{kHz}$ (Nyquist, $\\alpha=0$)',
    wrong: [
      { text: '$B=(1+\\alpha)R_s/2=90\\,\\mathrm{kHz}$, $\\alpha=0{,}5$-tel', tema: 8, is: 'Ez a gyakorlati emelt koszinuszos szűrő sávja $\\alpha=0{,}5$-tel; a legkisebb sáv $\\alpha=0$-val adódik.' },
      { text: '$R_b=R_s\\log_2M=480\\,\\mathrm{kbit/s}$, 16 szinttel', tema: 8, is: 'Ez a 16 szintű PAM bitsebessége (a következő kérdés): kevés az $500\\,\\mathrm{kbit/s}$-hoz.' },
    ],
    why: 'ISI-mentes átvitel a legkisebb sávval az ideális ($\\alpha=0$) aluláteresztővel valósul meg: $B_{\\min}=1/(2T)=R_s/2=120/2=60\\,\\mathrm{kHz}$. A gyakorlatban $(1+\\alpha)\\cdot60\\,\\mathrm{kHz}$.',
    jel: [['B_{\\min}', 'a vevőszűrő legkisebb sávhatára [Hz]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]'], ['\\alpha', 'lekerekítési tényező [–]'], ['B', 'a vevőszűrő sávhatára [Hz]'], ['R_b', 'bitsebesség [bit/s]'], ['M', 'szintszám [–]'], ['T', 'jelzési idő [s]']],
    source: '2024.06.21. vizsga, 1. feladat a); ugyanez: 2025.01.09., 6. f.; 2020.06.16. (Moodle), Q7',
  },
  {
    id: 'kv08_502', tema: 8, kind: 'lépés',
    chain: { id: 'LW_04', part: 2, title: '2024.06.21 vizsga · PAM ISI-mentes vevőszűrő, 120 kBd, 500 kbit/s' },
    q: 'Hány bitet kell egy szimbólumnak vinnie az $500\\,\\mathrm{kbit/s}$-hoz?',
    correct: '$\\log_2M\\ge500/120=4{,}17$, felfelé kerekítve $5$ bitet',
    wrong: [
      { text: '$4$ bitet: $4\\cdot120=480\\,\\mathrm{kbit/s}$', tema: 8, is: 'Ez a 2025.01.09-i hallgatói válasz: $480<500\\,\\mathrm{kbit/s}$, kevés. $130\\,\\mathrm{kBd}$-dal (2026.12.14-i elővizsga) viszont $4$ bit elég: $520\\,\\mathrm{kbit/s}$.' },
      { text: '$B_{\\min}=R_s/2=60\\,\\mathrm{kHz}$ sávot', tema: 8, is: 'Ez a vevőszűrő legkisebb sávhatára, az előző lépés eredménye.' },
    ],
    why: 'A jelzési sebesség (és vele a szűrő) adott, a bitsebességet csak a szimbólumonkénti bitszám növelheti. $500/120=4{,}17$; a bitszám egész, ezért felfelé kerekítünk: $5$ bit.',
    jel: [['M', 'szintszám [–]'], ['B_{\\min}', 'a vevőszűrő legkisebb sávhatára [Hz]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]']],
    source: '2024.06.21. vizsga, 1. feladat b)',
  },
  {
    id: 'kv08_503', tema: 8, kind: 'lépés',
    chain: { id: 'LW_04', part: 3, title: '2024.06.21 vizsga · PAM ISI-mentes vevőszűrő, 120 kBd, 500 kbit/s' },
    q: 'Hány szintű PAM kell tehát, és mekkora lesz a bitsebesség?',
    correct: '$M=2^5=32$ szint, $R_b=5\\cdot120=600\\,\\mathrm{kbit/s}$',
    wrong: [
      { text: '$M=16$ szint, $R_b=480\\,\\mathrm{kbit/s}$', tema: 8, kozeli: true, is: 'Ez a 16 szintű PAM: $120\\,\\mathrm{kBd}$-on kevés; $130\\,\\mathrm{kBd}$-dal $520\\,\\mathrm{kbit/s}$-ot adna, ott ez a válasz.' },
      { text: '$B=(1+\\alpha)R_s/2=90\\,\\mathrm{kHz}$, $\\alpha=0{,}5$', tema: 8, is: 'Ez a gyakorlati vevőszűrő sávja emelt koszinusszal, nem a szintszám.' },
    ],
    why: '$5$ bit/szimbólum $2^5=32$ szintet jelent; $5\\cdot120\\,\\mathrm{kBd}=600\\,\\mathrm{kbit/s}\\ge500\\,\\mathrm{kbit/s}$. A $100\\,\\mathrm{kbit/s}$ többlet pl. hibavédő kódolásra jó; az ár: sűrűbb szintek, nagyobb jel-zaj viszony kell.',
    jel: [['M', 'szintszám [–]'], ['R_b', 'bitsebesség [bit/s]'], ['B', 'a vevőszűrő sávhatára [Hz]'], ['\\alpha', 'lekerekítési tényező [–]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]']],
    source: '2024.06.21. vizsga, 1. feladat b)',
  },
  {
    id: 'kv08_504', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_04', part: 4, title: '2024.06.21 vizsga · PAM ISI-mentes vevőszűrő, 120 kBd, 500 kbit/s' },
    q: 'Milyen frekvenciatartománybeli elemi jel felel meg a feladatra?',
    correct: 'Emelt koszinusz: félérték $R_s/2=60\\,\\mathrm{kHz}$-nél, arra szimmetrikus',
    wrong: [
      { text: 'Négyszögimpulzus: $\\mathrm{sinc}$ alakú, végtelen spektrum', tema: 8, is: 'Ez a $T$ hosszú négyszög elemi jel spektruma: végtelen sávú, a sávkorlátos vevőszűrő torzítaná.' },
      { text: 'Gauss-szűrt impulzus, mint a GSM GMSK-jában', tema: 9, is: 'A GMSK Gauss-szűrője a sávot szűkíti, és szándékosan némi ISI-t enged meg; nem Nyquist-elemi jel.' },
    ],
    why: 'Nyquist-feltétel: a $1/T$-vel eltolt példányok összege állandó. Az emelt koszinusz félértéke $R_s/2=60\\,\\mathrm{kHz}$-nél van, erre pontszimmetrikus; $\\alpha=0{,}5$-tel $30\\,\\mathrm{kHz}$-ig lapos, $90\\,\\mathrm{kHz}$-nél nulla.',
    jel: [['R_s', 'jelzési (szimbólum)sebesség [Bd]'], ['T', 'jelzési idő [s]'], ['\\alpha', 'lekerekítési tényező [–]']],
    source: '2024.06.21. vizsga, 1. feladat c)',
  },

  // ───────────── LW_05: cos²-spektrumú elemi jel, T = 0,5 ms (4 sorban) ─────────────
  {
    id: 'kv08_505', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_05', part: 1, title: '2024.05.03 PZH vizsga · PAM cos²-spektrumú elemi jel, T = 0,5 ms' },
    q: 'Milyen ismert elemi jel ez a spektrum?',
    feladat: 'Bináris alapsávi PAM, $T=0{,}5\\,\\mathrm{ms}$. Az elemi jel spektruma $H(f)=h_0T\\cos^2\\!\\left(\\frac{\\pi}{2}fT\\right)$, ha $|f|<1/T$, egyébként $0$.',
    correct: '$\\alpha=1$-es emelt koszinusz, sáv $1/T=2\\,\\mathrm{kHz}$',
    wrong: [
      { text: 'Ideális aluláteresztő ($\\alpha=0$), $\\mathrm{sinc}$ időfüggvénnyel', tema: 8, is: 'Ez a legkisebb sávú Nyquist-elemi jel, sávja $\\frac{1}{2T}$; a $\\cos^2$ ennél kétszer szélesebb.' },
      { text: '$\\alpha=0{,}5$-ös emelt koszinusz, lapos résszel', tema: 8, is: 'Ilyen a 2024.06.21-i $120\\,\\mathrm{kBd}$-os feladat elemi jele: $|f|\\le(1-\\alpha)/(2T)$-ig lapos. A $\\cos^2$-nek nincs lapos része.' },
    ],
    why: '$\\cos^2x=\\frac{1+\\cos2x}{2}$, így $H(f)=\\frac{h_0T}{2}(1+\\cos\\pi fT)$, ha $|f|<1/T$: betű szerint az $\\alpha=1$-es emelt koszinusz, sáv $1/T=2\\,\\mathrm{kHz}$, félérték $1\\,\\mathrm{kHz}$-nél.',
    jel: [['H(f)', 'az elemi jel spektruma'], ['h_0', 'az elemi jel csúcsértéke'], ['T', 'jelzési idő ($0{,}5\\,\\mathrm{ms}$)'], ['\\alpha', 'lekerekítési tényező [–]'], ['x', 'tetszőleges szög (azonosság)'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]']],
    source: '2024.05.03. PZH, 8. f.; ugyanez: 2018.04.09. ZH 5. f., 2024.05.30. PPZH 8. f., 2026.05.26. PZH 5. f.',
  },
  {
    id: 'kv08_506', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_05', part: 2, title: '2024.05.03 PZH vizsga · PAM cos²-spektrumú elemi jel, T = 0,5 ms' },
    q: 'Elkerülhető-e ebben a rendszerben a szimbólumközi áthallás?',
    correct: 'Igen: $H(f)+H(f-1/T)=h_0T$ állandó (Nyquist)',
    wrong: [
      { text: 'Van ISI, de binárisan nem okoz hibát', tema: 8, is: 'Ez a 2025.05.20-i lépcsős elemi jel ($1{,}05/0{,}15$) esete: ott a második lépcső belóg a következő résbe.' },
      { text: 'Nem: a mintában $\\frac{h_0}{2}(d_k+d_{k+1})$ áll', tema: 8, is: 'Ez $T/2$-es mintavételi csúszásnál igaz (a feladat utolsó kérdése); ideális mintavételnél $h(kT)=0$, ha $k\\neq0$.' },
    ],
    why: 'A $\\cos^2$ a félértékpontjára pontszimmetrikus: $H(f)+H(f-1/T)=h_0T\\bigl(\\cos^2\\frac{\\pi fT}{2}+\\sin^2\\frac{\\pi fT}{2}\\bigr)=h_0T$. A Nyquist-feltétel teljesül, $h(kT)=0$, ha $k\\neq0$: ideális mintavételnél nincs ISI.',
    jel: [['H(f)', 'az elemi jel spektruma'], ['h_0', 'az elemi jel csúcsértéke'], ['T', 'jelzési idő ($0{,}5\\,\\mathrm{ms}$)'], ['h(kT)', 'az elemi jel értéke a $k$-adik mintavételi pontban'], ['d_k', 'a $k$-adik szimbólum'], ['d_{k+1}', 'a következő szimbólum'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]']],
    source: '2024.05.03. PZH, 8. feladat a)',
  },
  {
    id: 'kv08_507', tema: 8, kind: 'képlet',
    chain: { id: 'LW_05', part: 3, title: '2024.05.03 PZH vizsga · PAM cos²-spektrumú elemi jel, T = 0,5 ms' },
    q: 'Mekkora a bitsebesség 16 szintű jel esetén?',
    correct: '$R_b=\\dfrac{\\log_2M}{T}=\\dfrac{4}{0{,}5\\,\\mathrm{ms}}=8\\,\\mathrm{kbit/s}$',
    wrong: [
      { text: '$R_b=2B\\log_2M=16\\,\\mathrm{kbit/s}$', tema: 8, is: 'Ez a $2B$ Nyquist-sebességre épül, ami csak $\\alpha=0$-ra igaz; itt $R_s=1/T=2\\,\\mathrm{kBd}$ adott.' },
      { text: '$R_s=1/T=2\\,\\mathrm{kBd}$, a jelzési sebesség', tema: 8, is: 'Ez a jelzési sebesség, a számolás közbenső lépése; a bitsebességhez még $\\log_2 16=4$-gyel szorozni kell.' },
    ],
    why: 'A jelzési idő adott, egy szimbólum $\\log_2 16=4$ bitet visz: $R_b=4/(0{,}5\\cdot10^{-3})\\,\\mathrm{bit/s}=8000\\,\\mathrm{bit/s}$.',
    jel: [['R_b', 'bitsebesség [bit/s]'], ['M', 'szintszám ($16$)'], ['T', 'jelzési idő ($0{,}5\\,\\mathrm{ms}$)'], ['B', 'sávszélesség [Hz]'], ['\\alpha', 'lekerekítési tényező [–]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]']],
    source: '2024.05.03. PZH, 8. feladat b)',
  },
  {
    id: 'kv08_508', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_05', part: 4, title: '2024.05.03 PZH vizsga · PAM cos²-spektrumú elemi jel, T = 0,5 ms' },
    q: 'Mekkora sávot foglal a jel egy $2\\,\\mathrm{kHz}$-es ideális aluláteresztő szűrő előtt?',
    correct: '$B=(1+\\alpha)\\frac{1}{2T}=2\\,\\mathrm{kHz}$: a szűrő nem vág',
    wrong: [
      { text: '$B_{\\min}=\\frac{1}{2T}=1\\,\\mathrm{kHz}$, a félérték helye', tema: 8, is: 'Ez a félérték helye és az $\\alpha=0$-s Nyquist-minimum; a $\\cos^2$-spektrum ennél kétszer tovább tart.' },
      { text: '$B=R_s(1+\\alpha)=4\\,\\mathrm{kHz}$, vivőre ültetve', tema: 9, is: 'Ennyi sávot foglalna ez az elemi jel vivőre ültetve (QAM, PSK); alapsávban a fele.' },
    ],
    why: 'A $H(f)$ már $|f|\\ge1/T=2\\,\\mathrm{kHz}$-nél nulla, így az ideális $2\\,\\mathrm{kHz}$-es aluláteresztő semmit nem vág le belőle: a szűrő nem okoz áthallást.',
    jel: [['B', 'a jel sávszélessége [Hz]'], ['\\alpha', 'lekerekítési tényező (itt $1$)'], ['T', 'jelzési idő ($0{,}5\\,\\mathrm{ms}$)'], ['B_{\\min}', 'a Nyquist-féle legkisebb sáv [Hz]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]'], ['H(f)', 'az elemi jel spektruma'], ['f', 'frekvencia [Hz]']],
    source: '2024.05.03. PZH, 8. feladat c)',
  },
  {
    id: 'kv08_509', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_05', part: 5, title: '2024.05.03 PZH vizsga · PAM cos²-spektrumú elemi jel, T = 0,5 ms' },
    q: 'A mintavétel stabilan $0{,}25\\,\\mathrm{ms}$-ot csúszik. Van-e döntést befolyásoló áthallás 16 szintnél?',
    correct: 'Van: $y_k=\\frac{h_0}{2}(d_k+d_{k+1})$, a szem teljesen zárt',
    wrong: [
      { text: 'Nincs: $h(kT)=0$, ha $k\\neq0$', tema: 8, is: 'Ez ideális mintavételnél igaz (Nyquist); $T/2$-es csúszásnál $h(\\pm T/2)=0{,}5h_0$.' },
      { text: 'Van ISI, de a szem nyitva: $h_0-(M-1)h_1>0$', tema: 8, is: 'Ez a nyitott szem feltétele (pl. a lépcsős $1{,}05/0{,}15$-ös elemi jel 4 szintnél); itt a legrosszabb áthallás $7{,}5h_0$, a fél szintköz $0{,}5h_0$.' },
    ],
    why: '$0{,}25\\,\\mathrm{ms}=T/2$: a minták $h(\\pm T/2)=0{,}5h_0$, a többi $0$ ($\\alpha=1$-nél). A saját és a következő szimbólum egyforma súllyal adódik: 16 szintnél az áthallás legfeljebb $\\frac{h_0}{2}\\cdot15=7{,}5h_0\\gg0{,}5h_0$; már binárisan is lehet $y_k=0$.',
    jel: [['y_k', 'a $k$-adik minta'], ['h_0', 'az elemi jel csúcsértéke'], ['d_k', 'a $k$-adik szimbólum ($\\pm1,\\pm3,\\ldots,\\pm15$)'], ['d_{k+1}', 'a következő szimbólum'], ['h(kT)', 'az elemi jel értéke a $k$-adik mintavételi pontban'], ['T', 'jelzési idő ($0{,}5\\,\\mathrm{ms}$)'], ['M', 'szintszám [–]'], ['h_1', 'az elemi jel belógó értéke a következő időrésben'], ['\\alpha', 'lekerekítési tényező [–]']],
    source: '2024.05.03. PZH, 8. feladat c); 2018 és 2026: „16 szintű jel esetén”',
  },

  // ───────────── LW_06: 2025.05.20 PZH/4 Lépcsős elemi jel 1,05 / 0,15 ─────────────
  {
    id: 'kv08_510', tema: 8, kind: 'képlet',
    chain: { id: 'LW_06', part: 1, title: '2025.05.20 PZH vizsga · PAM lépcsős elemi jel, 1,05 / 0,15, nyolc szint?' },
    q: 'Mi a PAM-jel értéke a $k$-adik jelzési időben?',
    feladat: 'Bináris alapsávi PAM, jelzési idő $T$. Az elemi jel $1{,}05$ a $(0,T)$, $0{,}15$ a $(T,2T)$ szakaszon, máshol $0$. Bitsor: $0,1,0,0,1,1$; az 1-et $+1$, a 0-t $-1$ amplitúdó ($d_k$) jelenti.',
    correct: '$s_k=h_0d_k+h_1d_{k-1}$',
    wrong: [
      { text: '$s_k=h_0d_k$', tema: 8, is: 'Ez ISI-mentes elemi jelnél igaz, amely egy jelzési időn belül véget ér (vagy a többi mintavételi pontban nulla).' },
      { text: '$y_k=\\frac{h_0}{2}(d_k+d_{k+1})$', tema: 8, is: 'Ez a $\\cos^2$-spektrumú elemi jel mintája $T/2$-es csúszásnál: ott a következő szimbólum lóg be.' },
    ],
    why: 'Az elemi jel két jelzési idő hosszú: minden résben a saját szimbólum $h_0=1{,}05$-szörösen és az előző $h_1=0{,}15$-szörösen adódik össze.',
    pelda: 'Bitsor $0,1,0,0,1,1$: $s_k=-1{,}05;\\ 0{,}9;\\ -0{,}9;\\ -1{,}2;\\ 0{,}9;\\ 1{,}2$, majd a farok $0{,}15$.',
    jel: [['s_k', 'a PAM-jel értéke a $k$-adik jelzési időben'], ['k', 'a jelzési idő sorszáma'], ['h_0', 'az elemi jel első lépcsője ($1{,}05$)'], ['d_k', 'a $k$-adik szimbólum ($\\pm1$)'], ['h_1', 'az elemi jel második lépcsője ($0{,}15$)'], ['d_{k-1}', 'az előző szimbólum'], ['y_k', 'a $k$-adik minta'], ['d_{k+1}', 'a következő szimbólum'], ['T', 'jelzési idő [s]']],
    source: '2025.05.20. PZH, 4. feladat a)',
  },
  {
    id: 'kv08_511', tema: 8, kind: 'összefüggés',
    chain: { id: 'LW_06', part: 2, title: '2025.05.20 PZH vizsga · PAM lépcsős elemi jel, 1,05 / 0,15, nyolc szint?' },
    q: 'Keletkezik-e szimbólumközi áthallás, és okoz-e hibát binárisan?',
    correct: 'Van ISI, de hibát nem okoz: a minták $\\pm0{,}9$ vagy $\\pm1{,}2$',
    wrong: [
      { text: 'Van ISI, és a szem bezárul', tema: 8, is: 'Ez a feladat nyolcszintű esete (a következő lépések): ott $7\\cdot0{,}15=1{,}05$, a szem nyílása $0$.' },
      { text: 'Nincs ISI: a minta csak a saját szimbólumtól függ', tema: 8, is: 'Ez Nyquist-elemi jelnél (pl. a $\\cos^2$-spektrumúnál ideális mintavétellel) igaz; itt a $0{,}15$-ös farok belóg.' },
    ],
    why: 'A második lépcső ($0{,}15\\neq0$) a következő résbe lóg: van ISI. Binárisan a legkisebb minta $1{,}05-0{,}15=0{,}9>0$, az előjel mindig a saját bité, a szem nyitva ($0{,}9/1{,}05=86\\,\\%$).',
    source: '2025.05.20. PZH, 4. feladat b)',
  },
  {
    id: 'kv08_512', tema: 8, kind: 'lépés',
    chain: { id: 'LW_06', part: 3, title: '2025.05.20 PZH vizsga · PAM lépcsős elemi jel, 1,05 / 0,15, nyolc szint?' },
    q: 'Nyolc szintnél ($d_k\\in\\{\\pm1,\\pm3,\\pm5,\\pm7\\}$) mivel kell összevetni a legrosszabb áthallást?',
    correct: 'A fél szintközzel: $h_0=1{,}05$',
    wrong: [
      { text: 'A teljes szintközzel: $2h_0=2{,}1$', tema: 8, is: 'Ez a szomszédos szintek távolsága; a küszöb a felezőpontban van, a tűrés ennek a fele.' },
      { text: 'A $0$-s küszöbbel: csak az előjel számít', tema: 8, is: 'Ez a bináris döntés (előző lépés); nyolc szintnél a küszöbök $0$, $\\pm2{,}1$, $\\pm4{,}2$, $\\pm6{,}3$.' },
    ],
    why: 'A névleges szintek $1{,}05\\,d_k$, a szomszédok távolsága $2\\cdot1{,}05$, a küszöbök a felezőpontokban vannak ($0$, $\\pm2{,}1$, $\\pm4{,}2$, $\\pm6{,}3$). A döntés akkor biztos, ha a legnagyobb áthallás kisebb a fél szintköznél.',
    jel: [['d_k', 'a $k$-adik szimbólum'], ['h_0', 'az elemi jel első lépcsője ($1{,}05$)']],
    source: '2025.05.20. PZH, 4. feladat c)',
  },
  {
    id: 'kv08_513', tema: 8, kind: 'lépés',
    chain: { id: 'LW_06', part: 4, title: '2025.05.20 PZH vizsga · PAM lépcsős elemi jel, 1,05 / 0,15, nyolc szint?' },
    q: 'Alkalmas-e az elemi jel nyolcszintű üzemre?',
    correct: 'Nem: $(M-1)h_1=7\\cdot0{,}15=1{,}05=h_0$, a szem nyílása $0$',
    wrong: [
      { text: 'Igen: $(M-1)h_1=3\\cdot0{,}15=0{,}45<h_0$', tema: 8, kozeli: true, is: 'Ez ugyanennek az elemi jelnek a négyszintű esete: ott a szem nyitva, a tartalék $1{,}05-0{,}45=0{,}6$.' },
      { text: 'Nem: $1{,}25-3\\cdot0{,}45<0$, a szem zárt', tema: 8, is: 'Ez a 2020/2-es $1{,}25/0{,}45$-ös elemi jel négyszintű esete: ott a szem negatív nyílással zárt.' },
    ],
    why: 'A legrosszabb farok az előző $\\mp7$-es szimbólumé: $7\\cdot0{,}15=1{,}05$, pontosan a fél szintköz. Pl. $d_k=+1$, $d_{k-1}=-7$: $s_k=1{,}05-1{,}05=0$, éppen a küszöbön. A határeset nem alkalmas: a legkisebb zaj is hibát okoz.',
    jel: [['M', 'szintszám ($8$)'], ['h_1', 'az elemi jel második lépcsője ($0{,}15$)'], ['h_0', 'az elemi jel első lépcsője, a fél szintköz ($1{,}05$)'], ['d_k', 'a $k$-adik szimbólum'], ['d_{k-1}', 'az előző szimbólum'], ['s_k', 'a PAM-jel értéke a $k$-adik jelzési időben']],
    source: '2025.05.20. PZH, 4. feladat c)',
  },

  // ───────────── LW_07: 2025.06.13/2 32-QAM visszafelé ─────────────
  {
    id: 'kv09_501', tema: 9, kind: 'képlet',
    chain: { id: 'LW_07', part: 1, title: '2025.06.13 vizsga · 32-QAM sávszélességből visszafelé, kereszt-konstelláció' },
    q: 'Mekkora az elérhető legnagyobb szimbólumsebesség?',
    feladat: '32QAM, $40\\,\\%$-os emelt koszinuszos lekerekítés, a csatorna sávszélessége $140\\,\\mathrm{kHz}$, hibajelzésre C(206, 188) Reed–Solomon kód.',
    correct: '$R_s=\\dfrac{B}{1+\\alpha}=\\dfrac{140}{1{,}4}=100\\,\\mathrm{kBd}$',
    wrong: [
      { text: '$R_s=\\dfrac{2B}{1+\\alpha}=200\\,\\mathrm{kBd}$', tema: 8, kozeli: true, is: 'Ez alapsávi (PAM) jelre igaz, ahol $B=R_s(1+\\alpha)/2$; a QAM vivős jel, kétszer annyi sávot foglal.' },
      { text: '$v_\\mathrm{n}=R_s\\log_2M\\cdot\\frac{k}{n}$', tema: 9, is: 'Ez a nettó bitsebesség képlete, két lépéssel később.' },
    ],
    why: 'Vivős jel emelt koszinusszal $B=R_s(1+\\alpha)$ sávot foglal, ebből $R_s=140\\,\\mathrm{kHz}/1{,}4=100\\,\\mathrm{kBd}$.',
    jel: [['R_s', 'szimbólumsebesség [Bd]'], ['B', 'a csatorna sávszélessége ($140\\,\\mathrm{kHz}$)'], ['\\alpha', 'lekerekítési tényező ($0{,}4$)'], ['v_\\mathrm{n}', 'nettó bitsebesség [bit/s]'], ['M', 'a konstelláció pontjainak száma ($32$)'], ['k', 'a kódszó hasznos bájtjai ($188$)'], ['n', 'a kódszó hossza bájtban ($206$)']],
    source: '2025.06.13. vizsga, 2. feladat a); ilyen típus volt a 2026.12.14-i elővizsgán',
  },
  {
    id: 'kv09_502', tema: 9, kind: 'lépés',
    chain: { id: 'LW_07', part: 2, title: '2025.06.13 vizsga · 32-QAM sávszélességből visszafelé, kereszt-konstelláció' },
    q: 'Hány bitet visz egy szimbólum, és mekkora a bruttó bitsebesség?',
    correct: '$\\log_2 32=5$ bitet, $v_\\mathrm{br}=500\\,\\mathrm{kbit/s}$',
    wrong: [
      { text: '$\\log_2 32=5$ bitet, $v_\\mathrm{n}\\approx456{,}3\\,\\mathrm{kbit/s}$', tema: 9, is: 'Ez már a nettó, a kód $188/206$-os arányával szorozva (következő lépés).' },
      { text: '$\\log_2 8=3$ bitet, 8-QAM-mel', tema: 9, is: 'Ez a 2024.06.14-i 8-QAM feladat szimbólumonkénti bitszáma.' },
    ],
    why: '$2^5=32$, egy szimbólum $5$ bitet visz: $v_\\mathrm{br}=100\\,\\mathrm{kBd}\\cdot5=500\\,\\mathrm{kbit/s}$.',
    jel: [['v_\\mathrm{br}', 'bruttó (kódolt) bitsebesség [bit/s]'], ['v_\\mathrm{n}', 'nettó bitsebesség [bit/s]']],
    source: '2025.06.13. vizsga, 2. feladat b)',
  },
  {
    id: 'kv09_503', tema: 9, kind: 'lépés',
    chain: { id: 'LW_07', part: 3, title: '2025.06.13 vizsga · 32-QAM sávszélességből visszafelé, kereszt-konstelláció' },
    q: 'Mekkora a felhasználók számára elérhető nettó bitsebesség?',
    correct: '$v_\\mathrm{n}=v_\\mathrm{br}\\cdot\\frac{188}{206}\\approx456{,}3\\,\\mathrm{kbit/s}$',
    wrong: [
      { text: '$v_\\mathrm{br}=v_\\mathrm{n}\\cdot\\frac{206}{188}$, nettóból bruttó', tema: 9, kozeli: true, is: 'Ez az előre irányú feladat (2024.06.14, 8-QAM) első lépése: ott a nettó adott, abból jön a bruttó.' },
      { text: '$R_s=\\dfrac{B}{1+\\alpha}=100\\,\\mathrm{kBd}$', tema: 9, is: 'Ez a szimbólumsebesség, a feladat első lépésének eredménye.' },
    ],
    why: 'A Reed–Solomon kód $206$ átvitt bájtból $188$-at hagy a felhasználóknak: $v_\\mathrm{n}=500\\cdot0{,}9126\\approx456{,}3\\,\\mathrm{kbit/s}$. A „hibajelzésre” használt kód is helyet foglal.',
    jel: [['v_\\mathrm{n}', 'nettó bitsebesség [bit/s]'], ['v_\\mathrm{br}', 'bruttó (kódolt) bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség [Bd]'], ['B', 'a csatorna sávszélessége ($140\\,\\mathrm{kHz}$)'], ['\\alpha', 'lekerekítési tényező ($0{,}4$)']],
    source: '2025.06.13. vizsga, 2. feladat b)',
  },
  {
    id: 'kv09_504', tema: 9, kind: 'fogalom',
    chain: { id: 'LW_07', part: 4, title: '2025.06.13 vizsga · 32-QAM sávszélességből visszafelé, kereszt-konstelláció' },
    q: 'Milyen konstellációt rajzolsz jó hibatűréssel, energiatakarékosan?',
    correct: 'Keresztet: $6\\times6$-os rács a $4$ sarokpont nélkül',
    wrong: [
      { text: 'Téglalapot: $8\\times4$-es rács', tema: 9, is: 'Ez is 32 pont ugyanakkora $d_{\\min}$-nel, de az átlagteljesítmény $26$ a kereszt $20$-a helyett ($1{,}14\\,\\mathrm{dB}$), a csúcs $58$ a $34$ helyett.' },
      { text: 'Kört: 32 pont egy körön (32-PSK)', tema: 9, is: 'Ez a 32-PSK: azonos amplitúdó, de a pontok sokkal közelebb vannak egymáshoz, rosszabb a hibatűrés.' },
    ],
    why: '32 nem négyzetszám: a $6\\times6$-os rácsból elhagyjuk a 4 legnagyobb energiájú sarokpontot ($\\pm5,\\pm5$). Azonos legkisebb távolság mellett az átlagteljesítmény $20$, a $8\\times4$-es téglalapé $26$: $10\\lg\\frac{26}{20}=1{,}14\\,\\mathrm{dB}$ megtakarítás.',
    jel: [['d_{\\min}', 'a konstellációs pontok legkisebb távolsága']],
    source: '2025.06.13. vizsga, 2. feladat c)',
  },
  {
    id: 'kv09_505', tema: 9, kind: 'lépés',
    chain: { id: 'LW_07', part: 5, title: '2025.06.13 vizsga · 32-QAM sávszélességből visszafelé, kereszt-konstelláció' },
    q: 'Hová kerülnek a döntési küszöbök a kereszt-konstellációban?',
    correct: '$I,Q=0,\\pm2,\\pm4$, a sarkokban átló',
    wrong: [
      { text: '$I=0,\\pm2,\\pm4,\\pm6$ és $Q=0,\\pm2$', tema: 9, kozeli: true, is: 'Ez a $8\\times4$-es téglalap-konstelláció küszöbrendszere.' },
      { text: '$I=0$ és $Q=0$: négy negyed', tema: 9, kozeli: true, is: 'Ez a 4-QAM (QPSK) döntési határa: a két tengely.' },
    ],
    why: 'A pontok $I,Q\\in\\{\\pm1,\\pm3,\\pm5\\}$; a küszöbök a szomszédos pontok felezőpontjaiban vannak: $0,\\pm2,\\pm4$ mindkét tengelyen. A $(\\pm5,\\pm5)$ üres sarokban az átló dönt a két szomszéd, pl. $(5,3)$ és $(3,5)$ között.',
    jel: [['I', 'a konstellációs pont fázisban lévő (vízszintes) koordinátája'], ['Q', 'a konstellációs pont kvadratúra (függőleges) koordinátája']],
    source: '2025.06.13. vizsga, 2. feladat c)',
  },
]
