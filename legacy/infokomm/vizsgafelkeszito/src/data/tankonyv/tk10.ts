import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema10.tex (Cellás mobilhálózat, GSM), 1–17. feladat.
// Kihagyva (az elővizsgák közt már bent van ugyanazokkal a számokkal):
//   1. feladat (N = 7 klaszter, 70 csatorna) = 2020/6 (f01_forgalom.ts, e20_6)
//   4. feladat (két alfa-előfizető, Moodle 2020) = 2020/8 (f02_gsm.ts, e20_8)

/** hálózatelem az alfa / béta hálózatban, KaTeX-ben */
const a = (x: string) => `$\\mathrm{${x}}_\\alpha$`
const b = (x: string) => `$\\mathrm{${x}}_\\beta$`

const VALASZ = `**Válasz formája:** elem + hálózat, pl. \`HLR_beta\`, \`béta-HLR\` vagy \`HLR β\`; több elemet vesszővel válassz el.`

const SZABALYOK = `| elem | hálózata |
|---|---|
| HLR, AuC, SMSC (küldéskor) | mindig az előfizető **honos** hálózatáé (hívásnál a hívotté, SMS-nél a küldőé) |
| BTS, BSC, MSC/VLR, EIR | mindig azé a hálózaté, ahol a készülék **éppen van** |`

export const tasks: Task[] = [
  // ==================================================================
  {
    id: 'tk10_02',
    exam: 'TK 10.2',
    topic: 'tk10',
    title: 'Győr: klaszter, egyidejű hívások, VAD, FNR',
    statement: `Győr területe kb. 170 km², FRF = 12. A szolgáltatók nagyjából 85 GSM-cellát használnak.

- a) Mekkora egy átlagos klaszter a 900 MHz-es sávban?
- b) Becsülje meg nagyságrendileg, hányan telefonálhatnak egyszerre!
- c) Egy szolgáltató 40 FDM-csatornát használ. Egy cellában hányan telefonálhatnak egyszerre nála?
- d) Mi a VAD, és milyen előnyökkel jár a GSM-ben?
- e) Mire szolgál az FNR és az AuC?`,
    source: 'Tankönyv 10. fejezet, 2. feladat · ALL-IN 25–27., 145. oldal (ai2016_06_07_3)',
    start: `Az a) kérdés a klaszter **területére** vonatkozik: előbb számold ki, mekkora egy cella (város területe / cellák száma), aztán szorozd a klaszter cellaszámával (FRF).

A b)-hez a GSM 900 kapacitása kell: **124 vivő, vivőnként 8 időrés**, és egy klaszter minden vivőt pontosan egyszer használ. Ebből egy cellára a $1/N$ rész jut, ezt szorzod a cellák számával.

A c) ugyanez, csak a teljes 124 vivő helyett egy szolgáltató 40 vivőjével. A d), e) fogalmi kérdések.`,
    steps: [
      {
        id: 'a_cella',
        prompt: 'a) Mekkora egy átlagos cella területe? (km²-ben, csak a számot írd)',
        hints: ['A város területe oszlik meg a cellák között.', '$T_\\mathrm{cella}=170/85$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Fordítva osztottál: a **területet** osztjuk a cellák számával, $170/85$.' }],
        explain: `**Képlet:** $T_\\mathrm{cella}=T_\\mathrm{város}/N_\\mathrm{cella}$

**Behelyettesítés:** $T_\\mathrm{város}\\mapsto170\\ \\mathrm{km^2}$, $N_\\mathrm{cella}\\mapsto85$

**Számolva:** $T_\\mathrm{cella}=2\\ \\mathrm{km^2}$

Egy cella átlagosan 2 km²-t fed le.`,
      },
      {
        id: 'a_klaszter',
        prompt: 'a) Mekkora egy klaszter területe? (km²-ben, csak a számot írd)',
        hints: ['A klaszter $N$ = FRF cellából áll.', '$T_\\mathrm{klaszter}=12\\cdot T_\\mathrm{cella}$'],
        expected: { kind: 'number', value: 24, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 14.17, unit: '' }, msg: 'A város területét osztottad 12-vel. A klaszter 12 **cellából** áll, tehát a cella területét kell 12-vel szorozni.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez egy cella területe. A klaszter 12 cellából áll.' },
        ],
        explain: `**Képlet:** $T_\\mathrm{klaszter}=N\\cdot T_\\mathrm{cella}$

**Behelyettesítés:** $N\\mapsto12$, $T_\\mathrm{cella}\\mapsto2\\ \\mathrm{km^2}$

**Számolva:** $T_\\mathrm{klaszter}=24\\ \\mathrm{km^2}$

Győrt így kb. $170/24\\approx7$ klaszter fedi le.`,
      },
      {
        id: 'b_cella',
        prompt: 'b) Hány beszélgetés jut átlagosan egy cellára (mind a 124 vivőt számítva)?',
        hints: [
          'Egy klaszter mind a 124 vivőt egyszer használja, ezek oszlanak meg a 12 cella között.',
          'Egy vivőn 8 időrés, egy időrés egy beszélgetés: $124\\cdot8/12$.',
        ],
        expected: { kind: 'number', value: 82.67, unit: 'fő', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 10.33, unit: 'fő' }, msg: 'Ez csak a cellára jutó **vivők** száma ($124/12$). Vivőnként 8 időrés van, ezt is szorozni kell.' },
          { when: { kind: 'number', value: 992, unit: 'fő' }, msg: 'Ez egy egész **klaszter** kapacitása ($124\\cdot8$). Egy cellára ennek a tizenketted része jut.' },
        ],
        explain: `**Képlet:** $n_\\mathrm{cella}=\\dfrac{C\\cdot8}{N}$

**Behelyettesítés:** $C\\mapsto124$ vivő, $N\\mapsto12$

**Számolva:** $n_\\mathrm{cella}=992/12\\approx82{,}7$ beszélgetés

A jelzési időréseket elhanyagoltuk, ez felső becslés.`,
      },
      {
        id: 'b_varos',
        prompt: 'b) Nagyságrendileg hányan telefonálhatnak egyszerre Győrben?',
        hints: ['Egy cellában kb. 82,7 beszélgetés, és 85 cella van.', '$85\\cdot82{,}7$, vagy ugyanez: $85/12\\approx7$ klaszter $\\cdot992$.'],
        expected: { kind: 'number', value: 7000, unit: 'fő', tol: 0.05 },
        mistakes: [
          { when: { kind: 'number', value: 84320, unit: 'fő' }, msg: 'Minden cellába mind a 124 vivőt beszámoltad ($85\\cdot992$). Egy cella csak a vivők $1/12$ részét kapja, különben a szomszédos cellák zavarnák egymást.' },
          { when: { kind: 'number', value: 992, unit: 'fő' }, msg: 'Ez egyetlen klaszter kapacitása. A városban kb. $85/12\\approx7$ klaszter van.' },
        ],
        explain: `**Képlet:** $n=N_\\mathrm{cella}\\cdot\\dfrac{124\\cdot8}{N}$

**Behelyettesítés:** $N_\\mathrm{cella}\\mapsto85$, $N\\mapsto12$

**Számolva:** $n=85\\cdot82{,}7\\approx7000$ egyidejű beszélgetés

Nagyságrendi becslés: kb. hétezer ember telefonálhat egyszerre (az összes szolgáltatót együtt véve).`,
      },
      {
        id: 'c_szolg',
        prompt: 'c) Egy szolgáltató 40 vivőt használ. Egy cellában kb. hányan telefonálhatnak egyszerre nála? (egész vivőszámmal számolj)',
        hints: [
          'A 40 vivő oszlik meg a klaszter 12 cellája között: $40/12=3{,}33$ vivő, ez cellánként 3 vagy 4 egész vivő.',
          'Vivőnként 8 időrés.',
        ],
        expected: { kind: 'number', value: 24, unit: 'fő', tol: 0.005, alt: [32, 26.67] },
        mistakes: [
          { when: { kind: 'number', value: 320, unit: 'fő' }, msg: 'Mind a 40 vivőt egy cellába tetted. A szolgáltató vivői a klaszter 12 cellája között oszlanak meg.' },
          { when: { kind: 'number', value: 3.33, unit: 'fő' }, msg: 'Ez a cellára jutó **vivők** száma. Vivőnként 8 beszélgetés fér el.' },
        ],
        explain: `**Képlet:** $n=\\lfloor 40/12\\rfloor\\cdot8$ (vagy felfelé kerekítve)

**Behelyettesítés:** $40/12=3{,}33$ vivő cellánként, így 3 vagy 4 vivő

**Számolva:** $3\\cdot8=24$, illetve $4\\cdot8=32$ fő (átlagosan $\\approx26{,}7$)

Feltevés: a 40 vivő az egész klaszterre vonatkozik (a gyűjteményben erre nincs megoldás).`,
      },
      {
        id: 'd_vad',
        prompt: 'd) Mi a VAD, és mire jó a GSM-ben?',
        hints: ['Voice Activity Detection. Mi történik a beszédszünetekben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Beszédszünetben leállítja az adást: kisebb fogyasztás és interferencia', correct: true },
            { text: 'A beszéd hangerejét szabályozza, hogy a vevő ne torzítson', why: 'A VAD nem hangerő-szabályozó. Azt érzékeli, **van-e** beszéd; szünetben a DTX leállítja az adást.' },
            { text: 'Ha nincs beszéd, a csatornát azonnal bontja a hálózat', why: 'A hívás nem bomlik: csak az adás szünetel, a vevő közben komfortzajt generál, hogy a vonal ne tűnjön megszakadtnak.' },
            { text: 'Titkosítja a beszédet a rádiós szakaszon', why: 'A rádiós titkosítás az A5 algoritmus dolga (Kc kulccsal), nem a VAD-é.' },
          ],
        },
        explain: 'A **VAD** (Voice Activity Detection, hangaktivitás-érzékelő) felismeri a beszédszünetet, ilyenkor a **DTX** (szakaszos adás) leállítja az adást. Előny: kisebb akkumulátor-fogyasztás és kevesebb rádiós interferencia. A vevő komfortzajt generál.',
      },
      {
        id: 'e_fnr',
        prompt: 'e) Mire szolgál az FNR?',
        hints: ['Ha egy előfizető szolgáltatót vált, a hívószáma megmarad.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Számhordozhatósági adatbázis: melyik szolgáltatóhoz került egy szám', correct: true },
            { text: 'A készülékek IMEI-számait tárolja fehér, fekete és szürke listán', why: 'Ez az **EIR** (Equipment Identity Register) feladata.' },
            { text: 'A SIM titkos kulcsát tárolja és a hitelesítési adatokat állítja elő', why: 'Ez az **AuC** feladata (Ki, RAND, SRES, Kc).' },
            { text: 'A területen tartózkodó látogató előfizetők ideiglenes adatait tárolja', why: 'Ez a **VLR** (látogatói helyregiszter).' },
          ],
        },
        explain: 'Az **FNR** (Flexible Number Register) a számhordozhatóság adatbázisa: megmondja, melyik szolgáltatóhoz került egy hívószám, mert az előhívó ezt már nem árulja el. Az **AuC** a SIM titkos kulcsát (Ki) tárolja, és a hitelesítési adatokat (RAND, SRES, Kc) állítja elő.',
      },
    ],
    summary: `| alkérdés | eredmény |
|---|---|
| a) cella / klaszter | 2 km² / **24 km²** |
| b) egyszerre | $85\\cdot124\\cdot8/12\\approx$ **7000** |
| c) egy szolgáltató, egy cella | $40/12\\to3$ vagy 4 vivő: **24…32 fő** |
| d) VAD | szünetben nincs adás: kevesebb fogyasztás és interferencia |
| e) FNR, AuC | számhordozhatóság; hitelesítés |

**Csapda:** egy cellára nem a teljes 124 vivő jut, hanem csak a $1/N$ része, vivőnként 8 időréssel.`,
  },
  // ==================================================================
  {
    id: 'tk10_03',
    exam: 'TK 10.3',
    topic: 'tk10',
    title: 'Két roamingoló előfizető hívása és SMS-e',
    statement: `Két GSM-szolgáltató ($\\alpha$ és $\\beta$) hálózatelemei láthatók az ábrán. MS-A az $\\alpha$ előfizetője, MS-B a $\\beta$ előfizetője, és épp egymás hálózatában barangolnak. MS-A felhívja MS-B-t.

- a) Melyik HLR kerül lekérdezésre?
- b) Melyik GMSC értesül előbb a hívásról?
- c) MS-A hálózaton belüli, beszélgetés közbeni mozgásáról mely elemek szereznek tudomást?
- d) A hívás bontása után MS-B SMS-t küld MS-A-nak. Melyik SMSC kézbesíti ki?
- Plusz kérdés: egy pillanatra kikapcsolja MS-A a mobilt, majd újra bekapcsolja. Mi történik a HLR$_\\alpha$-ban és a HLR$_\\beta$-ban?

${VALASZ}`,
    source: 'Tankönyv 10. fejezet, 3. feladat · ALL-IN 21–22., 41. oldal (ai2016_01_05_7), 5-ösöm 27. oldal',
    start: `Az a)–d) rész ugyanaz, mint a 2013/8 elővizsgafeladat; itt gyorsan végigmész rajta, és a **plusz kérdés** az új.

Írd fel, ki kinek az előfizetője és ki hol van: MS-A ($\\alpha$-előfizető) a $\\beta$-ban, MS-B ($\\beta$-előfizető) az $\\alpha$-ban. Utána a szabályok:

${SZABALYOK}

A plusz kérdésnél gondold végig: mit tárol a honos HLR az előfizetőről, és mikor kell ezt frissíteni?`,
    steps: [
      {
        id: 'a_hlr',
        prompt: 'a) Melyik HLR kerül lekérdezésre?',
        hints: ['A hívásnál azt kell kideríteni, hol van a **hívott**. Kinek az előfizetője MS-B?'],
        expected: { kind: 'term', accept: ['HLR_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['HLR_alfa'] }, msg: 'Az alfa HLR a hívó MS-A-t ismeri. A hívott MS-B béta-előfizető, az ő helyét a HLR$_\\beta$ tudja.' }],
        explain: 'A hívott MS-B $\\beta$-előfizető, ezért a **HLR$_\\beta$**-t kérdezik; ez tudja, hogy MS-B a VLR$_\\alpha$ területén van.',
      },
      {
        id: 'b_gmsc',
        prompt: 'b) Melyik GMSC értesül előbb a hívásról?',
        hints: ['MS-A a béta hálózatban indítja a hívást, és a hívott szám béta-szám.'],
        expected: { kind: 'term', accept: ['GMSC_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['GMSC_alfa'] }, msg: 'Az alfa átjáró csak **később**, az MSRN-re irányított hívást kapja. Előbb a béta GMSC kérdezi le a HLR$_\\beta$-t.' }],
        explain: 'A hívás útja: BTS$_\\beta$ → BSC$_\\beta$ → MSC$_\\beta$ → **GMSC$_\\beta$** → HLR$_\\beta$ (MSRN a VLR$_\\alpha$-tól), innen tovább az alfa hálózatba.',
      },
      {
        id: 'c_mozgas',
        prompt: 'c) Mely elemek tudnak MS-A **beszélgetés közbeni** mozgásáról? (vesszővel)',
        hints: ['Beszélgetés közben hívásátadás (handover) van, ezt a kiszolgáló hálózat intézi.', 'MS-A a béta hálózatban van: rádiós elemek + kapcsolóközpont.'],
        expected: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] }, msg: 'Ezt írja a gyűjtemény is, de hívás közben nincs helyzetfrissítés: a VLR$_\\beta$ és a HLR$_\\alpha$ csak **hívás nélküli** mozgásról értesül.' },
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa']] }, msg: 'MS-A alfa-előfizető, de a **béta** hálózatban van; a handovert a kiszolgáló hálózat elemei intézik.' },
        ],
        explain: '**BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$** (3. szabály). A tankönyv javítása szerint a gyűjtemény HLR$_\\alpha$ és VLR$_\\beta$ válasza hibás: ezek csak helyzetfrissítéskor értesülnek.',
      },
      {
        id: 'd_smsc',
        prompt: 'd) MS-B SMS-t küld MS-A-nak. Melyik SMSC kézbesíti?',
        hints: ['Az SMS-t mindig a **küldő** honos SMSC-je kezeli.'],
        expected: { kind: 'term', accept: ['SMSC_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['SMSC_alfa'] }, msg: 'Ez a címzett (MS-A) honos SMSC-je, vagy annak a hálózatnak az SMSC-je, ahol MS-B van. Egyik sem számít: a **küldő** MS-B honos SMSC-je kézbesít.' }],
        explain: 'A küldő MS-B $\\beta$-előfizető, a SIM-jén a béta SMSC címe van, ezért az **SMSC$_\\beta$** fogadja, tárolja és kézbesíti (2. szabály).',
      },
      {
        id: 'plusz_beta',
        prompt: 'Plusz kérdés: MS-A ki- és bekapcsol. Mi történik a **HLR$_\\beta$**-ban?',
        hints: ['A HLR$_\\beta$ kiknek az adatait tárolja? Benne van-e MS-A?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Semmi, mert MS-A nem a béta hálózat előfizetője', correct: true },
            { text: 'Bejegyzi MS-A-t, mert a béta hálózatban kapcsolt be', why: 'A látogatót a béta hálózat **VLR**-je jegyzi be ideiglenesen. A HLR csak a saját előfizetőit tartja nyilván.' },
            { text: 'Törli MS-A-t, majd újra felveszi a listájára', why: 'MS-A sosem volt a HLR$_\\beta$-ban, mert nem béta-előfizető. A ki-bekapcsolást a VLR$_\\beta$ jegyzi fel.' },
            { text: 'Új hitelesítési adatokat állít elő MS-A számára', why: 'A hitelesítési adatokat a **honos** AuC$_\\alpha$ állítja elő (csak az ismeri MS-A Ki kulcsát).' },
          ],
        },
        explain: 'A HLR$_\\beta$ csak a béta előfizetőit tárolja, MS-A nincs benne, így **semmi sem történik**. A ki- és bekapcsolást (IMSI detach/attach) a kiszolgáló VLR$_\\beta$ jegyzi fel.',
      },
      {
        id: 'plusz_alfa',
        prompt: 'Plusz kérdés: és a **HLR$_\\alpha$**-ban?',
        hints: ['A honos HLR azt tárolja, melyik VLR (MSC) alatt van az előfizető. Változik-e ez a ki-bekapcsolástól?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak akkor frissül, ha MS-A másik MSC/VLR alatt jelentkezik be', correct: true },
            { text: 'Minden bekapcsoláskor új helybejegyzés készül benne', why: 'A HLR nem a cellát vagy a helyterületet tárolja, hanem a kiszolgáló VLR címét. Ha az nem változik, a HLR-ben sem változik semmi.' },
            { text: 'Semmi, mert MS-A most a béta hálózatban van', why: 'A HLR$_\\alpha$ MS-A honos HLR-je, akárhol van MS-A. Ha VLR-t vált (pl. másik MSC alatt kapcsol be), a HLR$_\\alpha$-nak tudnia kell róla.' },
            { text: 'Törli MS-A adatait, mert a készülék elérhetetlen volt', why: 'Egy rövid kikapcsolástól az előfizetői adatok nem törlődnek; legfeljebb az elérhetőségi állapot változik a VLR-ben.' },
          ],
        },
        explain: 'A HLR$_\\alpha$ azt tárolja, **melyik VLR** alatt van MS-A. Ha visszakapcsoláskor másik MSC/VLR körzetében jelentkezik be, a HLR$_\\alpha$ frissül; ha ugyanott, a bejelentkezést csak a VLR$_\\beta$ jegyzi fel.',
      },
    ],
    summary: `| alkérdés | válasz | szabály |
|---|---|---|
| a) | HLR$_\\beta$ | a hívott honos HLR-je |
| b) | GMSC$_\\beta$ | a hívott honos hálózatának átjárója |
| c) | BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$ | handover a kiszolgáló hálózatban |
| d) | SMSC$_\\beta$ | a küldő honos SMSC-je |
| plusz | HLR$_\\beta$: semmi; HLR$_\\alpha$: csak VLR-váltáskor | a HLR a VLR címét tárolja |

**Csapda:** beszélgetés közbeni mozgásnál a VLR és a HLR nem értesül.`,
  },
  // ==================================================================
  {
    id: 'tk10_05',
    exam: 'TK 10.5',
    topic: 'tk10',
    title: 'GSM-hitelesítés: A3, A8, A5',
    statement: `GSM-hitelesítés („valami ilyesmi volt”): az ábrán az AuC/HLR, az MSC/VLR és az MS látható, köztük A, B, C jelű adatcserékkel és szürke dobozokkal.

- Milyen adatokat adnak egymásnak (A, B, C)?
- A szürke négyszögek milyen algoritmusok?
- Mire való a Kc kulcs?

*Az ábra szavakkal:* A = az MSC/VLR üzenete az MS felé; B = az AuC/HLR adata az MSC/VLR felé (a várt válasz); C = az MS válasza az MSC/VLR felé. A szürke dobozok a SIM-ben és az AuC-ben futó algoritmusok.`,
    source: 'Tankönyv 10. fejezet, 5. feladat · ALL-IN 87–88. oldal (ai2016_01_12c_5), emlékezetből leírt feladat',
    start: `A kulcsgondolat: a SIM titkos kulcsa (**Ki**) soha nem megy át a rádión, csak a SIM és a honos AuC ismeri. A hitelesítés **kihívás–válasz** alapú: a hálózat véletlen számot küld, a SIM és az AuC ugyanazzal az algoritmussal kiszámolja belőle a választ, és az MSC/VLR összeveti a kettőt.

Haladj sorban: mit küld a hálózat (A), mit kap az MSC az AuC-tól (B), mit küld vissza a készülék (C), melyik algoritmus mit számol, végül a Kc szerepe.`,
    steps: [
      {
        id: 'A',
        prompt: 'Mi az A üzenet, amelyet a hálózat a készüléknek küld? (rövidítés)',
        hints: ['Kihívás–válasz: a hálózat egy 128 bites véletlen számot küld.'],
        expected: { kind: 'term', accept: ['RAND', 'véletlen szám', 'random'] },
        mistakes: [
          { when: { kind: 'term', accept: ['Ki'] }, msg: 'A Ki a SIM titkos kulcsa, **soha** nem megy át a rádiós szakaszon. A hálózat csak egy véletlen számot küld.' },
          { when: { kind: 'term', accept: ['SRES'] }, msg: 'Az SRES a **válasz**, ezt a készülék küldi vissza (C). A hálózat a kihívást küldi.' },
        ],
        explain: 'Az **A = RAND** (128 bites véletlen szám). Ezt az AuC állítja elő, az MSC/VLR továbbítja a készüléknek.',
      },
      {
        id: 'A3',
        prompt: 'Melyik algoritmus számolja ki a RAND-ból és a Ki-ből a várt választ (SRES)?',
        hints: ['Három algoritmus van: A3, A5, A8. A hitelesítésé az, amelyik a legkisebb számot viseli.'],
        expected: { kind: 'term', accept: ['A3'] },
        mistakes: [
          { when: { kind: 'term', accept: ['A8'] }, msg: 'Az A8 a rejtjelező kulcsot (Kc) állítja elő. A hitelesítési válasz (SRES) az **A3** eredménye.' },
          { when: { kind: 'term', accept: ['A5'] }, msg: 'Az A5 maga a rejtjelező algoritmus a rádiós szakaszon. Az SRES-t az **A3** számolja.' },
        ],
        explain: '**A3**: $\\mathrm{SRES}=A3(\\mathrm{Ki},\\mathrm{RAND})$, 32 bit. Ugyanezt számolja az AuC és a SIM is.',
      },
      {
        id: 'C',
        prompt: 'Mi a C üzenet, amelyet a készülék visszaküld az MSC/VLR-nek?',
        hints: ['A SIM ugyanazzal az A3-mal kiszámolja a saját válaszát.'],
        expected: { kind: 'term', accept: ['SRES', 'signed response'] },
        mistakes: [
          { when: { kind: 'term', accept: ['Kc'] }, msg: 'A Kc a rejtjelező kulcs, ez sem megy át a rádión: mindkét oldal maga számolja ki az A8-cal.' },
          { when: { kind: 'term', accept: ['Ki'] }, msg: 'A Ki soha nem hagyja el a SIM-et. A készülék csak a belőle számolt választ (SRES) küldi vissza.' },
        ],
        explain: 'A **C = SRES** a készülék válasza. A **B = SRES** ugyanez az érték, amelyet az AuC számolt és a RAND-dal együtt az MSC/VLR-nek adott. Ha B és C egyezik, a SIM valódi.',
      },
      {
        id: 'hol',
        prompt: 'Melyik elem hasonlítja össze a két SRES-t (B és C)?',
        hints: ['Az AuC előre kiszámolja a RAND–SRES párt, és odaadja annak az elemnek, amelyik a készüléket kiszolgálja.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az MSC/VLR', correct: true },
            { text: 'Az AuC', why: 'Az AuC csak előállítja a RAND–SRES(–Kc) hármast és átadja; az összevetés a kiszolgáló MSC/VLR-ben történik, így nem kell minden hitelesítéskor a honos hálózatig menni.' },
            { text: 'A SIM-kártya', why: 'A SIM csak kiszámolja és visszaküldi a saját SRES-ét. Azt, hogy jó-e, a hálózat dönti el.' },
            { text: 'A BTS', why: 'A BTS csak rádiós adó-vevő, a hitelesítés üzeneteit átlátszóan továbbítja.' },
          ],
        },
        explain: 'Az **MSC/VLR** veti össze az AuC-tól kapott (B) és a készüléktől jött (C) SRES-t. Egyezés esetén a SIM hiteles.',
      },
      {
        id: 'A8',
        prompt: 'Melyik algoritmus állítja elő a RAND-ból és a Ki-ből a rejtjelező kulcsot (Kc)?',
        hints: ['A hitelesítés az A3, a titkosítás az A5. A kulcsot a harmadik állítja elő.'],
        expected: { kind: 'term', accept: ['A8'] },
        mistakes: [
          { when: { kind: 'term', accept: ['A3'] }, msg: 'Az A3 az SRES-t számolja (hitelesítés). A Kc az **A8** eredménye.' },
          { when: { kind: 'term', accept: ['A5'] }, msg: 'Az A5 **felhasználja** a Kc-t a titkosításhoz, de nem ez állítja elő. A Kc-t az A8 számolja.' },
        ],
        explain: '**A8**: $K_c=A8(\\mathrm{Ki},\\mathrm{RAND})$, 64 bit. Mindkét oldalon (SIM és AuC) előáll, ezért a Kc-t nem kell átküldeni a rádión.',
      },
      {
        id: 'kc_bit',
        prompt: 'Hány bites a Kc rejtjelező kulcs?',
        hints: ['A három érték hossza: RAND 128 bit, SRES 32 bit, Kc …'],
        expected: { kind: 'number', value: 64, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 128, unit: 'bit' }, msg: 'A 128 bit a RAND (és a Ki) hossza. A Kc 64 bites.' },
          { when: { kind: 'number', value: 32, unit: 'bit' }, msg: 'A 32 bit az SRES hossza. A Kc 64 bites.' },
        ],
        explain: '| érték | hossz | előállítja |\n|---|---|---|\n| RAND | 128 bit | AuC (véletlen) |\n| SRES | 32 bit | A3 |\n| Kc | **64 bit** | A8 |',
      },
      {
        id: 'kc_mire',
        prompt: 'Mire való a Kc kulcs?',
        hints: ['A Kc-ből az A5 rejtjelező bitsorozatot képez.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A rádiós szakasz titkosítására (A5 algoritmussal)', correct: true },
            { text: 'A SIM hitelesítésére (ezt veti össze az MSC)', why: 'A hitelesítéshez az SRES kell. A Kc a hitelesítés **után**, a titkosításhoz kell.' },
            { text: 'A maghálózati (MSC–GMSC) forgalom titkosítására', why: 'A GSM-titkosítás csak a rádiós szakaszra (MS–BTS) vonatkozik; a maghálózat nem a Kc-vel titkosít.' },
            { text: 'A készülék IMEI-számának ellenőrzésére', why: 'Az IMEI-t az EIR ellenőrzi, ehhez nem kell kulcs.' },
          ],
        },
        explain: 'Az A5 a Kc-ből rejtjelező bitsorozatot képez, ezt a rádiós burstök 114 adatbitjével **XOR**-olják. A Kc soha nem megy át a rádiós szakaszon.',
      },
    ],
    summary: `| | érték / algoritmus |
|---|---|
| A | RAND (128 bit) |
| B | SRES az AuC-tól |
| C | SRES a készüléktől |
| dobozok | A3 (SRES), A8 (Kc), A5 (titkosítás) |
| Kc | 64 bit, a rádiós szakasz titkosítása |

**Csapda:** sem a Ki, sem a Kc nem megy át a rádión; csak a RAND és az SRES.`,
  },
  // ==================================================================
  {
    id: 'tk10_06',
    exam: 'TK 10.6',
    topic: 'tk10',
    title: 'VAD, EIR, FNR, AuC röviden',
    statement: `- a) Hogyan működik a VAD? Milyen erőforrások tekintetében érhető el vele nyereség a GSM-ben és a VoIP-ban?
- b) Mi az EIR szerepe a GSM-ben?
- c) Mire szolgál az FNR és az AuC?`,
    source: 'Tankönyv 10. fejezet, 6. feladat · ALL-IN 27., 54–55., 82. oldal (ai2016_06_07_3, ai2014_12_15_3, ai2014_01_14_3)',
    start: `Fogalmi beugró: minden betűszónál két dolgot mondj ki: **mi tárolja / mit csinál**, és **mire jó**.

- a) A VAD a beszédszünetre figyel. Gondold végig, mit takarít meg, ha szünetben nem adunk: rádión (GSM) más a szűk erőforrás, mint csomagkapcsolt hálózaton (VoIP).
- b) Az EIR a **készüléket** (IMEI), nem a SIM-et nézi; három listája van.
- c) FNR: számhordozhatóság; AuC: hitelesítés.`,
    steps: [
      {
        id: 'vad',
        prompt: 'a) Mit csinál a VAD (a DTX-szel együtt)?',
        hints: ['Voice Activity Detection: hangaktivitás-érzékelés.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Felismeri a beszédszünetet, ilyenkor nem adunk', correct: true },
            { text: 'Folyamatosan méri a jelszintet és ehhez állítja az adóteljesítményt', why: 'Ez a teljesítményszabályozás, nem a VAD. A VAD azt nézi, van-e **beszéd**.' },
            { text: 'Kiszűri a háttérzajt a beszédből', why: 'A zajszűrés más funkció. A VAD a beszéd jelenlétét érzékeli, és szünetben leállíttatja az adást.' },
            { text: 'Tömöríti a beszédet 13 kbit/s-ra', why: 'Ez a beszédkodek feladata. A VAD a kodek mellett dönti el, kell-e egyáltalán adni.' },
          ],
        },
        explain: 'A **VAD** felismeri a beszédszünetet, ilyenkor a **DTX** (Discontinuous Transmission) leállítja az adást. A vevő komfortzajt generál, hogy a vonal ne tűnjön megszakadtnak.',
      },
      {
        id: 'vad_nyereseg',
        prompt: 'a) Milyen erőforrás tekintetében nyerünk a VAD-dal a GSM-ben, és milyenben a VoIP-ban?',
        hints: ['GSM-ben a rádiós adás a „drága”: akkumulátor és zavarás. VoIP-ban a csomagok száma.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'GSM: akkumulátor és interferencia; VoIP: sávszélesség', correct: true },
            { text: 'GSM: sávszélesség; VoIP: akkumulátor és interferencia', why: 'Fordítva: GSM-ben a vivő és az időrés akkor is foglalt, ha nem adunk, így a nyereség az akkumulátor és a kisebb interferencia. VoIP-ban kevesebb csomag megy, ez sávot takarít meg.' },
            { text: 'Mindkettőben a késleltetés csökken', why: 'A VAD nem a késleltetést csökkenti; azt takarítja meg, amit a szünetben az adás fogyasztana.' },
            { text: 'GSM: több időrés jut másoknak; VoIP: semmi', why: 'GSM-ben a beszélgetés időrése a szünetben is foglalt marad. VoIP-ban viszont van nyereség: kevesebb csomag, kisebb sáv.' },
          ],
        },
        explain: 'GSM-ben szünetben nem ad a készülék: kisebb **akkumulátor-fogyasztás** és kisebb **rádiós interferencia** (ez közvetve a kapacitást is növeli). VoIP-ban kevesebb csomagot küldünk: kisebb **sávszélesség**.',
      },
      {
        id: 'eir_fekete',
        prompt: 'b) Az EIR melyik listáján van egy ellopottként bejelentett készülék? (szín)',
        hints: ['Három lista: fehér, fekete, szürke.'],
        expected: { kind: 'term', accept: ['fekete', 'fekete lista', 'feketelista', 'black', 'blacklist', 'black list'] },
        mistakes: [{ when: { kind: 'term', accept: ['szürke', 'szürke lista', 'grey', 'gray'] }, msg: 'A szürke lista a **megfigyelt** készülékeké (használhatók). A tiltott, pl. lopott készülék a fekete listán van.' }],
        explain: 'Az **EIR** (Equipment Identity Register) az IMEI-ket tartja nyilván: **fehér** = engedélyezett, **fekete** = tiltott (pl. lopott), **szürke** = megfigyelt.',
      },
      {
        id: 'eir_szurke',
        prompt: 'b) Mi történik a szürke listás készülékkel?',
        hints: ['A gyűjtemény itt hibázik. A „szürke” a fehér és a fekete közötti állapot.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Használható, de a hálózat megfigyeli', correct: true },
            { text: 'Minden lépése blokkolva van', why: 'Ezt írja a gyűjtemény, de hibásan: a blokkolás a **fekete** lista. A szürke listás készülék használható, csak megfigyelt.' },
            { text: 'Csak segélyhívást indíthat', why: 'Ez sem a szürke lista jelentése. A szürke listás készülék normálisan használható, csak a hálózat figyeli.' },
            { text: 'Az EIR törli, és újra regisztrálni kell', why: 'Az EIR nem töröl készüléket; a három lista egyike szerint engedélyez, tilt vagy megfigyel.' },
          ],
        },
        explain: 'Szürke lista: a készülék **használható, de megfigyelt** (pl. gyanús vagy hibás típus). A tankönyv javítása: a gyűjtemény „minden lépése blokkolva” válasza a fekete listára igaz.',
      },
      {
        id: 'fnr',
        prompt: 'c) Melyik elem (adatbázis) mondja meg, hogy egy hívószám melyik szolgáltatóhoz került át? (rövidítés)',
        hints: ['Számhordozhatóság: Flexible Number Register.'],
        expected: { kind: 'term', accept: ['FNR', 'Flexible Number Register', 'számhordozhatósági adatbázis'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR az előfizető adatait és helyét tárolja, de azt, hogy **melyik szolgáltató** HLR-jét kell kérdezni egy hordozott számnál, az FNR mondja meg.' },
          { when: { kind: 'term', accept: ['eir'] }, msg: 'Az EIR a készülékek (IMEI) listája. A számhordozhatóság adatbázisa az FNR.' },
        ],
        explain: 'Az **FNR** (Flexible Number Register) a számhordozhatósági adatbázis: a hívószám előhívója már nem mutatja a szolgáltatót, ezért ebből derül ki, hová került a szám.',
      },
      {
        id: 'auc',
        prompt: 'c) Melyik elem tárolja a SIM titkos kulcsát (Ki), és állítja elő a RAND, SRES, Kc hármast?',
        hints: ['Authentication Centre.'],
        expected: { kind: 'term', accept: ['auc'] },
        mistakes: [{ when: { kind: 'term', accept: ['vlr'] }, msg: 'A VLR csak **megkapja** és felhasználja a hármasokat (összeveti az SRES-t). A Ki-t csak a honos AuC ismeri.' }],
        explain: 'Az **AuC** (Authentication Centre) a honos hálózatban tárolja a Ki-t, és ebből az A3/A8 algoritmussal előállítja a hitelesítési adatokat (RAND, SRES, Kc).',
      },
    ],
    summary: `- **VAD + DTX:** szünetben nincs adás. GSM: akkumulátor, interferencia; VoIP: sávszélesség. A vevő komfortzajt generál.
- **EIR:** IMEI-listák: fehér (engedélyezett), fekete (tiltott), szürke (megfigyelt, de használható).
- **FNR:** számhordozhatóság. **AuC:** Ki tárolása, RAND/SRES/Kc előállítása.

**Csapda:** a szürke lista nem tiltást jelent.`,
  },
  // ==================================================================
  {
    id: 'tk10_07',
    exam: 'TK 10.7',
    topic: 'tk10',
    title: 'Budapest: hány klaszter, hányan beszélhetnek?',
    statement: `Mennyi felhasználó telefonálhat átlagosan egy budapesti GSM-klaszterben a 900 MHz-es sávban? Budapest területe 525 km², az FRF $N=12$.

- Ha 525 cellát használnak, hány klaszterrel lehet lefedni a várost?
- Hányan beszélhetnek egyszerre Budapesten?
- Egy átlagos cellában hányan telefonálhatnak egyszerre egy szolgáltatónál, amely kb. 40 csatornát használ?`,
    source: 'Tankönyv 10. fejezet, 7. feladat · 2021. április 26-i gyakorlat (P.9.3.), 5-ösöm 25. oldal',
    start: `Három szint van: **cella → klaszter → város**. A klaszter $N=12$ cellából áll, és a GSM 900 mind a **124 vivőjét** pontosan egyszer használja fel, vivőnként 8 időréssel.

Először a klaszterek száma (cellák / $N$), aztán egy klaszter kapacitása, ezek szorzata a város. A szolgáltatós kérdésnél a 40 vivőt osztod szét a klaszter 12 cellája között.`,
    steps: [
      {
        id: 'klaszterek',
        prompt: 'Hány klaszter fedi le a várost?',
        hints: ['Minden klaszter 12 cellából áll.', '$525/12$'],
        expected: { kind: 'number', value: 43.75, unit: '', tol: 0.01, alt: [44] },
        mistakes: [{ when: { kind: 'number', value: 6300, unit: '' }, msg: 'Szoroztál osztás helyett. A 525 cella **12-es csoportokba** rendeződik: $525/12$.' }],
        explain: `**Képlet:** $N_\\mathrm{klaszter}=N_\\mathrm{cella}/N$

**Behelyettesítés:** $N_\\mathrm{cella}\\mapsto525$, $N\\mapsto12$

**Számolva:** $43{,}75\\approx44$ klaszter`,
      },
      {
        id: 'klaszter_kap',
        prompt: 'Hányan beszélhetnek egyszerre egy klaszterben?',
        hints: ['A klaszter minden vivőt egyszer használ.', '$124\\cdot8$'],
        expected: { kind: 'number', value: 992, unit: 'fő', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 124, unit: 'fő' }, msg: 'Ez a vivők száma. Minden vivőn 8 időrés van, mindegyik egy beszélgetés.' },
          { when: { kind: 'number', value: 1000, unit: 'fő' }, msg: 'A 25 MHz-es sávban nem 125, hanem **124** vivő van (az egyik a védősáv).' },
        ],
        explain: `**Képlet:** $n_\\mathrm{klaszter}=C\\cdot8$

**Behelyettesítés:** $C\\mapsto124$ vivő

**Számolva:** $n_\\mathrm{klaszter}=992$ beszélgetés

Ez felső becslés: néhány időrés jelzésre megy el.`,
      },
      {
        id: 'varos',
        prompt: 'Hányan beszélhetnek egyszerre Budapesten?',
        hints: ['Klaszterek száma × egy klaszter kapacitása.', '$43{,}75\\cdot992$'],
        expected: { kind: 'number', value: 43400, unit: 'fő', tol: 0.01, alt: [43648] },
        mistakes: [
          { when: { kind: 'number', value: 520800, unit: 'fő' }, msg: 'Minden cellába mind a 992 csatornát beszámoltad ($525\\cdot992$). Egy klaszter (12 cella) osztozik a 992 csatornán.' },
          { when: { kind: 'number', value: 992, unit: 'fő' }, msg: 'Ez egyetlen klaszter. A várost kb. 44 klaszter fedi le.' },
        ],
        explain: `**Képlet:** $n=N_\\mathrm{klaszter}\\cdot992$

**Behelyettesítés:** $N_\\mathrm{klaszter}\\mapsto43{,}75$

**Számolva:** $n\\approx43\\,400$ (egész 44 klaszterrel 43 648; mindkettő jó nagyságrendi becslés)`,
      },
      {
        id: 'vivo_cella',
        prompt: 'A 40 vivős szolgáltatónál átlagosan hány vivő jut egy cellára?',
        hints: ['A 40 vivő a klaszter 12 cellája között oszlik meg.'],
        expected: { kind: 'number', value: 3.33, unit: '', tol: 0.02 },
        mistakes: [{ when: { kind: 'number', value: 40, unit: '' }, msg: 'Egy cella nem kaphatja meg a szolgáltató összes vivőjét, mert a klaszter 12 cellája ugyanezen osztozik.' }],
        explain: '**Képlet:** $C/N$. **Behelyettesítés:** $40/12$. **Számolva:** $3{,}33$ vivő, a valóságban cellánként 3 vagy 4 egész vivő.',
      },
      {
        id: 'szolg_fo',
        prompt: 'Egy cellában hányan telefonálhatnak egyszerre ennél a szolgáltatónál? (egész vivőszámmal)',
        hints: ['Cellánként 3 vagy 4 vivő, vivőnként 8 időrés.'],
        expected: { kind: 'number', value: 24, unit: 'fő', tol: 0.005, alt: [32, 26.67] },
        mistakes: [
          { when: { kind: 'number', value: 320, unit: 'fő' }, msg: 'Ez a szolgáltató **egész klaszterének** kapacitása ($40\\cdot8$). Egy cellára ennek a tizenketted része jut.' },
          { when: { kind: 'number', value: 82.67, unit: 'fő' }, msg: 'Ez a három szolgáltató **együttes** cellánkénti értéke ($124\\cdot8/12$). Itt csak egy, 40 vivős szolgáltató kell.' },
        ],
        explain: `**Képlet:** $n=(\\text{vivő/cella})\\cdot8$

**Behelyettesítés:** 3 vagy 4 vivő

**Számolva:** $3\\cdot8=24$, illetve $4\\cdot8=32$ fő`,
      },
      {
        id: 'bovites',
        prompt: 'Mit lehet tenni, ha kevés a kapacitás?',
        hints: ['Három irány: kevesebb bit egy beszélgetésre, több frekvencia, kisebb cellák/szektorok.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Félsebességű kodek, 1800 MHz-es sáv, szektorantennák', correct: true },
            { text: 'Nagyobb FRF (pl. $N=21$) a kevesebb interferenciáért', why: 'Nagyobb $N$-nél egy cellára **kevesebb** vivő jut, a kapacitás csökken.' },
            { text: 'Nagyobb adóteljesítmény, hogy egy cella többeket érjen el', why: 'A nagyobb teljesítmény nagyobb cellát és több interferenciát jelent; a vivők száma ettől nem nő.' },
            { text: 'Kevesebb időrés vivőnként, hogy rövidebbek legyenek a keretek', why: 'Kevesebb időrés kevesebb beszélgetést jelent vivőnként.' },
          ],
        },
        explain: 'Több hely: **félsebességű (Half Rate) vagy AMR kodek** (egy időrésen két beszélgetés), **további frekvenciasáv** (1,8 / 1,9 / 2,1 GHz; az 1800-as sáv 75 MHz, 374 vivő), illetve **60 vagy 120 fokos szektorantennák**.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| klaszterek | $525/12=43{,}75\\approx44$ |
| egy klaszter | $124\\cdot8=992$ |
| a város | $\\approx43\\,400$ beszélgetés |
| egy szolgáltató, egy cella | $40/12\\to3$ vagy 4 vivő: **24…32 fő** |

**Csapda:** 124 vivő (nem 125), és a cellára csak a vivők $1/N$ része jut.`,
  },
  // ==================================================================
  {
    id: 'tk10_08',
    exam: 'TK 10.8',
    topic: 'tk10',
    title: 'Roaming: hívás, bontás, SMS',
    statement: `Az ábrán két GSM-szolgáltató (alfa, béta) elemei láthatók, mindkét oldalon AuC, HLR, FNR, EIR, GMSC, VLR, MSC, SMSC, BSC, BTS. MS-A az alfa, MS-B a béta előfizetője, és mindketten roamingolnak: MS-A a bétánál, MS-B az alfánál.

MS-A felhívja MS-B-t.
- a) Melyik HLR kerül lekérdezésre?
- b) Melyik elem kerül lekérdezésre a hívó készülék letiltásával kapcsolatban?

MS-B kézzel bontja a hívást.
- c) Melyik hálózati elem értesül erről először?
- d) Mely elemek értesülnek a bontásról?

MS-A SMS-t küld MS-B-nek.
- e) Melyik SMSC-nek adja fel?
- f) Melyik SMSC próbálja kézbesíteni?

${VALASZ}`,
    source: 'Tankönyv 10. fejezet, 8. feladat · 5-ösöm 27. oldal (5o_27_1)',
    start: `Írd fel: MS-A ($\\alpha$-előfizető) a $\\beta$-ban van, MS-B ($\\beta$-előfizető) az $\\alpha$-ban. Rajzold fel a hívás útját: BTS$_\\beta$ → BSC$_\\beta$ → MSC$_\\beta$ → GMSC$_\\beta$ (HLR$_\\beta$ lekérdezése) → MSC$_\\alpha$ → BSC$_\\alpha$ → BTS$_\\alpha$ → MS-B.

${SZABALYOK}

A bontásnál: egy eseményről először az a BTS tud, amellyel a kezdeményező közvetlenül beszél; a bontás aztán a teljes összeköttetésen végigfut.`,
    steps: [
      {
        id: 'a_hlr',
        prompt: 'a) Melyik HLR kerül lekérdezésre?',
        hints: ['A **hívott** honos HLR-je. MS-B kinek az előfizetője?'],
        expected: { kind: 'term', accept: ['HLR_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['HLR_alfa'] }, msg: 'MS-B az alfa hálózatban van, de **béta**-előfizető: a helyét a HLR$_\\beta$ tárolja.' }],
        explain: 'A hívott MS-B $\\beta$-előfizető: **HLR$_\\beta$** (1. szabály). Ez tudja, hogy MS-B a VLR$_\\alpha$ területén van.',
      },
      {
        id: 'b_eir',
        prompt: 'b) Melyik EIR-t kérdezik le a hívó (MS-A) készülékének tiltásáról?',
        hints: ['A készüléket az a hálózat ellenőrzi, amelyik éppen **kiszolgálja**. Hol van MS-A?'],
        expected: { kind: 'term', accept: ['EIR_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['EIR_alfa'] }, msg: 'Ezt írja a gyűjtemény, de MS-A a **béta** hálózatban van: a kiszolgáló MSC$_\\beta$ a saját EIR-jénél ellenőrzi az IMEI-t.' }],
        explain: 'A kiszolgáló MSC$_\\beta$ ellenőrzi az IMEI-t a saját **EIR$_\\beta$**-jánál (3. szabály). A tankönyv javítása: a gyűjtemény EIR$_\\alpha$ válasza hibás.',
      },
      {
        id: 'c_elso',
        prompt: 'c) MS-B bont. Melyik elem értesül erről először?',
        hints: ['MS-B rádión közvetlenül melyik elemmel beszél, és melyik hálózatban van?'],
        expected: { kind: 'term', accept: ['BTS_alfa'] },
        mistakes: [
          { when: { kind: 'term', accept: ['BTS_beta'] }, msg: 'MS-B béta-előfizető, de az **alfa** hálózatban van; a rádiós kapcsolata a BTS$_\\alpha$-val van.' },
          { when: { kind: 'term', accept: ['MSC_alfa'] }, msg: 'Az MSC$_\\alpha$ is értesül, de nem elsőként: a készülék közvetlenül a BTS-sel beszél.' },
        ],
        explain: 'A bontást kezdeményező MS-B közvetlenül a **BTS$_\\alpha$**-val beszél, így ez értesül először (5. szabály).',
      },
      {
        id: 'd_bontas',
        prompt: 'd) Mely elemek értesülnek a bontásról? (a hívás útjának elemei, vesszővel)',
        hints: [
          'A bontás végigfut a teljes összeköttetésen: minden elem felszabadítja az erőforrásait.',
          'MS-B oldala (alfa): BTS, BSC, MSC; az átjáró a béta oldalon; MS-A oldala (béta): MSC, BSC, BTS.',
        ],
        expected: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa'], ['GMSC_beta'], ['MSC_beta'], ['BSC_beta'], ['BTS_beta']], optional: [['GMSC_alfa'], ['MS-A', 'MSA']] },
        mistakes: [
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa']] }, msg: 'Ez csak MS-B oldala. A bontás a **teljes** összeköttetésen végigfut, MS-A oldalán is fel kell szabadítani a csatornát.' },
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa'], ['GMSC_beta'], ['MSC_beta'], ['BSC_beta'], ['BTS_beta'], ['HLR_beta']] }, msg: 'A HLR$_\\beta$ csak a hívás felépítésekor (MSRN-kérés) vett részt, a beszédúton nincs rajta; a bontásról nem kell tudnia.' },
        ],
        explain: '**BTS$_\\alpha$, BSC$_\\alpha$, MSC$_\\alpha$, GMSC$_\\beta$, MSC$_\\beta$, BSC$_\\beta$, BTS$_\\beta$**, végül MS-A: a hívás útjának minden eleme felszabadítja az erőforrásait.',
      },
      {
        id: 'e_felad',
        prompt: 'e) MS-A SMS-t küld MS-B-nek. Melyik SMSC-nek adja fel?',
        hints: ['A küldő SIM-jén a **honos** SMSC címe van beállítva.'],
        expected: { kind: 'term', accept: ['SMSC_alfa'] },
        mistakes: [{ when: { kind: 'term', accept: ['SMSC_beta'] }, msg: 'Az SMSC$_\\beta$ a címzett honos SMSC-je, és annak a hálózatnak az SMSC-je is, ahol MS-A van. Egyik sem számít: a **küldő** honos SMSC-je kapja.' }],
        explain: 'A küldő MS-A $\\alpha$-előfizető: az **SMSC$_\\alpha$**-nak adja fel, akárhol van is (2. szabály).',
      },
      {
        id: 'f_kezb',
        prompt: 'f) Melyik SMSC próbálja kézbesíteni az üzenetet?',
        hints: ['Az SMS-t ugyanaz az SMSC fogadja, tárolja és kézbesíti.'],
        expected: {
          kind: 'choice',
          options: [
            { text: `${a('SMSC')}, a küldő honos SMSC-je`, correct: true },
            { text: `${b('SMSC')}, a címzett honos SMSC-je`, why: 'A címzett SMSC-je semmilyen szerepet nem kap. A küldő SMSC-je kikérdezi a HLR$_\\beta$-t, és közvetlenül a kiszolgáló MSC-nek küldi.' },
            { text: 'Annak a hálózatnak az SMSC-je, ahol MS-B éppen van', why: 'MS-B az alfában van, így ez véletlenül szintén SMSC$_\\alpha$, de rossz indokkal: nem a címzett helye, hanem a **küldő** előfizetése dönt.' },
            { text: 'Egyik sem: az MSC$_\\beta$ közvetlenül kézbesíti', why: 'Az SMS mindig az SMSC-n át megy (tárol és továbbít); az MSC csak a kézbesítés útja.' },
          ],
        },
        explain: 'Az **SMSC$_\\alpha$** fogadja, tárolja és kézbesíti is. A gyűjtemény egy másik változatában (MS-B küld MS-A-nak) a válasz SMSC$_\\beta$ volna, mert akkor MS-B a küldő.',
      },
    ],
    summary: `| alkérdés | válasz | szabály |
|---|---|---|
| a) | HLR$_\\beta$ | a hívott honos HLR-je |
| b) | EIR$_\\beta$ | a kiszolgáló hálózat EIR-je |
| c) | BTS$_\\alpha$ | a bontó saját BTS-e |
| d) | a hívás útjának minden eleme | BTS$_\\alpha$ … BTS$_\\beta$ |
| e), f) | SMSC$_\\alpha$ | a küldő honos SMSC-je |

**Csapda:** az EIR a kiszolgáló hálózaté (a gyűjtemény itt EIR$_\\alpha$-t ír, hibásan).`,
  },
  // ==================================================================
  {
    id: 'tk10_09',
    exam: 'TK 10.9',
    topic: 'tk10',
    title: 'Két alfa-előfizető, az egyik béta-ban: VLR, MSC, SMS',
    statement: `MS-A1 és MS-A2 is az alfa előfizetője, MS-A2 a béta hálózatban barangol.

- a) MS-A1 hívja MS-A2-t. Melyik VLR-t kérdezi le a HLR$_\\alpha$?
- b) Melyik MSC értesül erről?
- c) Mely elemek értesülnek MS-A2 beszélgetés közbeni mozgásáról?
- d) A hívás bontása után MS-A2 SMS-t ír MS-A1-nek, aki a tengerbe dobta a készülékét. Melyik elem tárolja az SMS-t a kézbesítéséig vagy a lejártáig?

${VALASZ}`,
    source: 'Tankönyv 10. fejezet, 9. feladat · 5-ösöm 28. oldal (5o_28_1)',
    start: `Hasonló a 2014/8 és 2020/8 elővizsgához, de a c) itt **beszélgetés közbeni** mozgásra kérdez.

MS-A1 otthon ($\\alpha$), MS-A2 ($\\alpha$-előfizető) a $\\beta$-ban. A hívásnál a hívott honos HLR-je ($\\alpha$) tudja, melyik VLR-nél van a hívott; onnan kér barangolási számot.

${SZABALYOK}`,
    steps: [
      {
        id: 'hlr',
        prompt: 'Melyik HLR-t kérdezik a hívás felépítésekor?',
        hints: ['A hívott (MS-A2) kinek az előfizetője?'],
        expected: { kind: 'term', accept: ['HLR_alfa'] },
        mistakes: [{ when: { kind: 'term', accept: ['HLR_beta'] }, msg: 'MS-A2 a béta hálózatban van, de **alfa**-előfizető; a béta HLR-ben nincs bejegyezve.' }],
        explain: 'A hívott MS-A2 $\\alpha$-előfizető, ezért a **HLR$_\\alpha$**-t kérdezik (1. szabály).',
      },
      {
        id: 'a_vlr',
        prompt: 'a) Melyik VLR-t kérdezi le a HLR$_\\alpha$?',
        hints: ['A HLR azt tárolja, melyik VLR alatt van éppen az előfizető. Hol van MS-A2?'],
        expected: { kind: 'term', accept: ['VLR_beta'] },
        mistakes: [{ when: { kind: 'term', accept: ['VLR_alfa'] }, msg: 'A VLR mindig a **kiszolgáló** hálózaté. MS-A2 a béta hálózatban van, a VLR$_\\beta$ tud róla.' }],
        explain: 'MS-A2 a béta hálózat VLR-jénél van bejelentkezve; a HLR$_\\alpha$ a **VLR$_\\beta$**-tól kér barangolási számot (MSRN).',
      },
      {
        id: 'b_msc',
        prompt: 'b) Melyik MSC értesül a hívásról?',
        hints: ['A kérdés kétértelmű: van a hívó MSC-je, és van, amelyik a hívottat kiszolgálja.'],
        expected: {
          kind: 'choice',
          options: [
            { text: `Előbb ${a('MSC')} (a hívóé), majd ${b('MSC')}`, correct: true },
            { text: `Csak ${a('MSC')}, mert mindketten alfa-előfizetők`, why: 'MS-A2 a béta hálózatban van; a hívást végül a béta MSC-nek kell kézbesítenie, amely MS-A2-t kiszolgálja.' },
            { text: `Csak ${b('MSC')}, mert ott van a hívott`, why: 'A hívást MS-A1 az alfa hálózatban indítja, ezért elsőként a saját kiszolgáló MSC$_\\alpha$-ja értesül.' },
            { text: `${a('HLR')}, mert ez irányítja a hívást`, why: 'A HLR adatbázis, nem MSC; csak megmondja, hol van a hívott.' },
          ],
        },
        explain: 'A hívást MS-A1 indítja az $\\alpha$-ban, így elsőként az **MSC$_\\alpha$** értesül; a hívás az MSRN alapján az **MSC$_\\beta$**-hoz jut, amely MS-A2-t kiszolgálja. A kérdés kétértelmű, vizsgán írd le, melyiket érted.',
      },
      {
        id: 'c_mozgas',
        prompt: 'c) Mely elemek értesülnek MS-A2 **beszélgetés közbeni** mozgásáról? (vesszővel)',
        hints: ['Beszélgetés közben handover van, nem helyzetfrissítés.', 'A kiszolgáló hálózat rádiós elemei és a kapcsolóközpont.'],
        expected: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] }, msg: 'Ez a **hívás nélküli** mozgás válasza (2020/8). Beszélgetés közben nincs helyzetfrissítés, a VLR és a HLR nem értesül. A gyűjtemény is ezt a hibát követi el.' },
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa']] }, msg: 'MS-A2 a **béta** hálózatban mozog; a handovert az ottani elemek intézik.' },
        ],
        explain: '**BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$**: hívásátadás a kiszolgáló hálózatban.',
      },
      {
        id: 'd_tarol',
        prompt: 'd) MS-A2 SMS-t ír MS-A1-nek, aki nem érhető el. Melyik elem tárolja az SMS-t?',
        hints: ['A küldő honos SMSC-je fogadja és tárolja, amíg nem sikerül a kézbesítés.'],
        expected: { kind: 'term', accept: ['SMSC_alfa'] },
        mistakes: [{ when: { kind: 'term', accept: ['SMSC_beta'] }, msg: 'MS-A2 a béta hálózatból küldi, de **alfa**-előfizető: a SIM-jén az alfa SMSC címe van.' }],
        explain: 'A küldő MS-A2 $\\alpha$-előfizető, ezért az **SMSC$_\\alpha$** fogadja; mivel MS-A1 elérhetetlen, ott várakozik a kézbesítésig vagy a lejáratig.',
      },
    ],
    summary: `| alkérdés | válasz |
|---|---|
| a) | VLR$_\\beta$ (a HLR$_\\alpha$ kérdezi) |
| b) | MSC$_\\alpha$ (a hívóé), majd MSC$_\\beta$ |
| c) | BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$ |
| d) | SMSC$_\\alpha$ |

**Csapda:** beszélgetés közbeni mozgás ≠ helyzetfrissítés; a VLR és a HLR itt nem értesül.`,
  },
  // ==================================================================
  {
    id: 'tk10_10',
    exam: 'TK 10.10',
    topic: 'tk10',
    title: 'AuC, FDM és TDM, VAD, a betűszavak',
    statement: `- a) Mi az AuC szerepe?
- b) Mit jelent, hogy a GSM FDM-et és TDM-et is használ?
- c) Mi a VAD? Milyen előnnyel jár a GSM-ben, és milyennel a VoIP-ban? A VAD aktiválásakor hogyan tartják fenn a csatorna működésének élményét?
- d) Ismertesse röviden a következő elemeket: HLR, VLR, EIR, MSC, BSC, BTS, FNR!`,
    source: 'Tankönyv 10. fejezet, 10. feladat · 5-ösöm 21., 27–28. oldal (5o_21_2, 5o_27_1, 5o_28_1)',
    start: `Rövid, indokolt válaszok. Az a)-nál a hitelesítés menetét (Ki, RAND, SRES, Kc) mondd el. A b)-nél gondold végig, hogyan jelöl ki a GSM egy beszélgetést: **frekvenciában** (melyik vivő) és **időben** (melyik időrés). A c) harmadik kérdése a vevőoldali trükkre vonatkozik. A d)-nél minden betűszóhoz egy mondat.`,
    steps: [
      {
        id: 'auc',
        prompt: 'a) Mi az AuC szerepe?',
        hints: ['Authentication Centre: a SIM titkos kulcsa.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Tárolja a Ki-t, és előállítja a RAND, SRES, Kc hármast', correct: true },
            { text: 'Tárolja, melyik VLR alatt van éppen az előfizető', why: 'Ez a **HLR** feladata.' },
            { text: 'Az IMEI alapján ellenőrzi, nem lopott-e a készülék', why: 'Ez az **EIR** feladata.' },
            { text: 'Az MS-től kapott SRES-t összeveti a várt értékkel', why: 'Az összevetést a kiszolgáló **MSC/VLR** végzi; az AuC csak előállítja a várt értéket.' },
          ],
        },
        explain: 'Az **AuC** a SIM titkos kulcsát (Ki) tárolja. Véletlen számot (RAND) állít elő, ebből és a Ki-ből az A3-mal a várt választ (SRES), az A8-cal a rejtjelező kulcsot (Kc). Ha a SIM ugyanazt az SRES-t adja, valódi.',
      },
      {
        id: 'fdm_tdm',
        prompt: 'b) Mit jelent, hogy a GSM FDM-et és TDM-et is használ?',
        hints: ['FDM: frekvenciaosztás, TDM: időosztás. Mi a frekvenciaosztás egysége, és mi az időosztásé?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '200 kHz-es vivők, és minden vivőn 8 időrés', correct: true },
            { text: '8 vivő, és minden vivőn 200 kHz-es időrés', why: 'Felcserélted: a 200 kHz a vivők **frekvenciaköze** (FDM), a 8 az egy vivőn lévő **időrések** száma (TDM).' },
            { text: 'Felfelé FDM-et, lefelé TDM-et használ', why: 'Az irányokat a duplex (felfelé/lefelé külön sáv) választja szét; FDM és TDM mindkét irányban együtt van.' },
            { text: 'Városban TDM-et, vidéken FDM-et használ', why: 'Nincs ilyen felosztás; minden cellában ugyanúgy vivő + időrés jelöl ki egy beszélgetést.' },
          ],
        },
        explain: '**FDM:** a sáv 200 kHz-es vivőkre van osztva (GSM 900: 124 vivő). **TDM:** minden vivőn egy keret 8 időrésből áll. Egy beszélgetést tehát egy **vivő és egy időrés** jelöl ki.',
      },
      {
        id: 'idores',
        prompt: 'b) Hány időrés van egy GSM-vivő TDMA-keretében?',
        hints: ['Egy keret kb. 4,615 ms, egy időrés kb. 0,577 ms.'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'Félsebességű kodekkel 16 beszélgetés fér egy vivőre, de a keretben akkor is 8 időrés van.' },
          { when: { kind: 'number', value: 124, unit: '' }, msg: 'A 124 a vivők száma a GSM 900 sávban, nem az időréseké.' },
        ],
        explain: '**8 időrés**: $8\\cdot0{,}577\\ \\mathrm{ms}\\approx4{,}615\\ \\mathrm{ms}$ egy TDMA-keret.',
      },
      {
        id: 'voip',
        prompt: 'c) Milyen előnnyel jár a VAD a VoIP-ban?',
        hints: ['VoIP-ban a beszédet csomagokban küldjük.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kevesebb csomag megy, kisebb sávszélesség kell', correct: true },
            { text: 'Kisebb lesz a rádiós interferencia', why: 'Ez a GSM-beli előny (rádiós szakasz). VoIP-ban a csomagok számán, azaz a sávon nyerünk.' },
            { text: 'Kisebb lesz a csomagok késleltetése', why: 'A VAD nem a késleltetésen javít; szünetben egyszerűen nem küld csomagot.' },
            { text: 'Nincs előnye, mert a VoIP mindig folyamatosan küld', why: 'A VoIP-ban is használnak VAD-ot (szünetelnyomás); éppen így nem küld folyamatosan.' },
          ],
        },
        explain: 'GSM-ben: kisebb akkumulátor-fogyasztás és interferencia. **VoIP-ban: kevesebb csomag, kisebb sávszélesség.**',
      },
      {
        id: 'komfortzaj',
        prompt: 'c) Mit generál a vevőoldal beszédszünetben, hogy a vonal ne tűnjön megszakadtnak?',
        hints: ['A szünet elején a küldő átküldi a háttérzaj jellemzőit.'],
        expected: { kind: 'term', accept: ['komfortzaj', 'comfort noise', 'kényelmi zaj', 'komfort zaj', 'CNG'] },
        mistakes: [{ when: { kind: 'term', accept: ['csend', 'teljes csend', 'semmit'] }, msg: 'Pont a teljes csend zavaró: a hallgató azt hinné, megszakadt a vonal. Ezért mesterséges háttérzajt kever be a vevő.' }],
        explain: 'A vevő **komfortzajt** generál a szünet elején átküldött zajjellemzők (SID-keret) alapján, így a csatorna „élőnek” tűnik.',
      },
      {
        id: 'vlr',
        prompt: 'd) Melyik elem tárolja a területén éppen tartózkodó előfizetők ideiglenes adatait?',
        hints: ['Visitor Location Register.'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [{ when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR a honos (állandó) előfizetői adatbázis. Az ideiglenes, látogatói adatok a **VLR**-ben vannak.' }],
        explain: '**VLR:** a területén tartózkodók ideiglenes adatai. **HLR:** honi előfizetői adatbázis (és hogy melyik VLR alatt van az előfizető).',
      },
      {
        id: 'bsc',
        prompt: 'd) Melyik elem a bázisállomás-vezérlő, amely több BTS-t irányít?',
        hints: ['Base Station Controller.'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['bts'] }, msg: 'A BTS maga a rádiós adó-vevő egy cellában. A vezérlője a **BSC**.' },
          { when: { kind: 'term', accept: ['msc'] }, msg: 'Az MSC kapcsolóközpont, több BSC fölött. A BTS-eket közvetlenül a **BSC** irányítja.' },
        ],
        explain: '| elem | szerep |\n|---|---|\n| BTS | rádiós adó-vevő |\n| **BSC** | bázisállomás-vezérlő (csatornakiosztás, handover egy része) |\n| MSC | kapcsolóközpont, hívásirányítás |\n| EIR | IMEI-listák (fehér, fekete, szürke) |\n| FNR | számhordozhatósági adatbázis |',
      },
    ],
    summary: `- **AuC:** Ki tárolása, RAND → SRES (A3), Kc (A8).
- **FDM + TDM:** 200 kHz-es vivők, vivőnként 8 időrés; egy beszélgetés = vivő + időrés.
- **VAD:** GSM: akkumulátor, interferencia; VoIP: sávszélesség; a vevő **komfortzajt** generál.
- **Betűszavak:** HLR honi, VLR látogatói adatbázis; EIR IMEI-listák; MSC kapcsolóközpont; BSC vezérlő; BTS adó-vevő; FNR számhordozhatóság.`,
  },
  // ==================================================================
  {
    id: 'tk10_11',
    exam: 'TK 10.11',
    topic: 'tk10',
    title: 'CDMA: szórás és visszaállítás (2022, 2016)',
    statement: `*2022. május 24., 6. d):* A CDMA-t 3G rendszerekben alkalmazzák kiterjedten. Az ábrán a legfelső jel két adó jelének összege.
- A vevő „szórókód1”-ének alkalmazásával milyen (logikai/aritmetikai) művelettel jutunk a „vett jel1”-hez?
- Ebből hogyan alakul ki a legalsó sorban látható „jel1”?

*2016. június 7., 6.:* Az alábbi jelet kódosztásos többszörös csatorna-hozzáféréssel (CDMA) szeretnénk adni.
- a) Állítsa elő a forrásjel és a szórókód segítségével ennek az adónak a kimeneti jelét!
- b) A vevőnél megjelenő összetett jelből a szórókód segítségével dekódolja a vett jelet!

**Az ábrák számokkal** (egy bit = 4 negyedbites szelet):

| bit | szórókód1 | összegzett jel $y$ | forrásjel (2016) |
|---|---|---|---|
| 1. | $+1,+1,-1,-1$ | $0,-2,0,2$ | $-1$ |
| 2. | $+1,+1,-1,-1$ | $2,0,-2,0$ | $+1$ |
| 3. | $+1,+1,-1,-1$ | $0,2,0,-2$ | $+1$ |
| 4. | $+1,+1,-1,-1$ | $-2,0,2,0$ | $-1$ |
| 5. | $+1,+1,-1,-1$ | $2,0,-2,0$ | $+1$ |
| 6. (csonka) | $+1,+1$ | $0,-2$ | $-1$ |`,
    source: 'Tankönyv 10. fejezet, 11. feladat · 2022. május 24-i vizsga 6. d), 2016. június 7-i vizsga 6. (ALL-IN 29. oldal), saját kidolgozás',
    start: `CDMA-ban minden adó ugyanabban az időben és sávban ad, mindegyik a **saját szórókódjával szorozza** a bitjeit. A vevő a saját kódjával újra szoroz, és **bitidőnként összegez**: a saját adó jele ekkor összeadódik, a másik adóé (ortogonális kód) kiesik.

Sorrend: adó (bit × kód) → vevő: szeletenkénti szorzás → bitenkénti összeg $Z$ → döntés $Z$ előjele szerint. Ne szeletenként dönts!`,
    steps: [
      {
        id: 'ado',
        prompt: '2016 a) Mi az adó kimenete egy $-1$-es bit idején (a kód bitenként $+,+,-,-$)?',
        hints: ['Pillanatonként összeszorozzuk a forrásjelet és a kódot: $x_1=b\\cdot c_1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$-,-,+,+$ (a kód ellentettje)', correct: true },
            { text: '$+,+,-,-$ (maga a kód)', why: 'Ez a $+1$-es bit kimenete. A $-1$-es bit a kód **ellentettjét** adja.' },
            { text: '$-1,-1,-1,-1$ (maga a bit)', why: 'A szórás lényege, hogy a bitet a kóddal **szorozzuk**; a bit változatlanul nem kerül az adásba.' },
            { text: '$0,0,-2,-2$ (a bit és a kód összege)', why: 'Nem összeadás, hanem szorzás kell: $x_1=b\\cdot c_1$.' },
          ],
        },
        explain: '$x_1=b\\cdot c_1$: a $+1$-es bit a kódot adja ($+,+,-,-$), a $-1$-es az ellentettjét ($-,-,+,+$). Logikai 0/1 értékekkel ugyanez a kizáró vagy tagadása (XNOR).',
      },
      {
        id: 'muvelet',
        prompt: '2022: milyen művelettel kapjuk a szórókód1-ből és az összegzett jelből a „vett jel1”-et?',
        hints: ['Az összegzett jel többszintű: $0$, $\\pm2$. Működik-e rajta egy kétértékű logikai művelet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Aritmetikai szorzással, szeletenként', correct: true },
            { text: 'Logikai XOR-ral, szeletenként', why: 'Az XOR kétértékű jelekre működik. Az összegzett jel háromszintű ($0,\\pm2$), ezért **aritmetikai** szorzás kell.' },
            { text: 'Aritmetikai összeadással', why: 'Az összeadás nem különíti el az adókat. A saját kóddal **szorozni** kell, hogy a saját adó jele „kiegyenesedjen”.' },
            { text: 'Kivonással: összeg mínusz kód', why: 'A kód kivonása nem szünteti meg a másik adó hatását. A korrelációs vevő **szoroz**, majd összegez.' },
          ],
        },
        explain: '$w=y\\cdot c_1$ szeletenként. Az összegzett jel értékei $0,\\pm2$, a kódé $\\pm1$, így a szorzat is $0,\\pm2$ lesz.',
      },
      {
        id: 'z1',
        prompt: 'Mekkora az 1. bitre a szorzatösszeg, $Z=\\sum y_i c_{1,i}$? ($y=0,-2,0,2$; kód $+,+,-,-$)',
        hints: ['Szeletenként szorozz: $0\\cdot1$, $-2\\cdot1$, $0\\cdot(-1)$, $2\\cdot(-1)$.', 'Add össze a négy szorzatot.'],
        expected: { kind: 'number', value: -4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Az összegzett jelet a kóddal való szorzás **nélkül** adtad össze ($0-2+0+2$). Előbb szorozz szeletenként a kóddal.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Előjelhiba: a 4. szeletben $2\\cdot(-1)=-2$, a 2.-ban $-2\\cdot1=-2$. Az összeg negatív.' },
        ],
        explain: `**Képlet:** $Z=\\sum_{i=1}^{4}y_i\\,c_{1,i}$

**Behelyettesítés:** $0\\cdot1+(-2)\\cdot1+0\\cdot(-1)+2\\cdot(-1)$

**Számolva:** $Z=0-2+0-2=-4$, a döntés: $\\hat b=-1$`,
      },
      {
        id: 'z2',
        prompt: 'Mekkora a 2. bitre a szorzatösszeg? ($y=2,0,-2,0$)',
        hints: ['$2\\cdot1+0\\cdot1+(-2)\\cdot(-1)+0\\cdot(-1)$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Szorzás nélkül összegeztél ($2+0-2+0$). A 3. szeletben a kód $-1$: $(-2)\\cdot(-1)=+2$.' },
          { when: { kind: 'number', value: -4, unit: '' }, msg: 'Előjelhiba: $(-2)\\cdot(-1)=+2$, így az összeg pozitív.' },
        ],
        explain: '$Z=2+0+2+0=+4$, a döntés: $\\hat b=+1$.',
      },
      {
        id: 'jel1',
        prompt: 'Mi a visszaállított bitsorozat (jel1) az öt teljes bitre?',
        hints: ['Minden bitre $Z=\\pm4$; a döntés $Z$ előjele. Az 1. és 2. bit már megvan.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$-1,+1,+1,-1,+1$', correct: true },
            { text: '$+1,-1,-1,+1,-1$', why: 'Ez a helyes sorozat ellentettje: valahol a $Z$ előjelét fordítva vetted. Az 1. bitre $Z=-4$, tehát $-1$.' },
            { text: '$-1,+1,-1,-1,+1$', why: 'A 3. bitnél $y=0,2,0,-2$, a szorzat $0,2,0,2$, $Z=+4$, tehát $+1$.' },
            { text: '$+1,+1,+1,+1,+1$', why: 'Nem minden bit $+1$: a szorzatösszegek előjele váltakozik ($-4,+4,+4,-4,+4$).' },
          ],
        },
        explain: `| bit | szorzat | $Z$ | döntés |
|---|---|---|---|
| 1. | $0,-2,0,-2$ | $-4$ | $-1$ |
| 2. | $2,0,2,0$ | $+4$ | $+1$ |
| 3. | $0,2,0,2$ | $+4$ | $+1$ |
| 4. | $-2,0,-2,0$ | $-4$ | $-1$ |
| 5. | $2,0,2,0$ | $+4$ | $+1$ |
| 6. (csonka) | $0,-2$ | $-2$ | $(-1)$ |

Egyezik a 2016-os forrásjellel.`,
      },
      {
        id: 'dontes',
        prompt: 'Hogyan alakul ki a „vett jel1”-ből a „jel1”?',
        hints: ['A vett jel1 sok helyen 0, és bitidőn belül is ingadozik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Bitidőnként összegezzük, és az összeg előjele dönt', correct: true },
            { text: 'Szeletenként döntünk a vett jel1 előjele alapján', why: 'Sok szeletben a vett jel1 0, ott nincs előjel. A döntés a **bitidőre** összegzett (integrált) értékből születik.' },
            { text: 'A vett jel1 első szeletét vesszük minden bitben', why: 'Egyetlen szelet lehet 0 is (pl. az 1. bit első szelete). A teljes bitidőre kell összegezni.' },
            { text: 'Kivonjuk belőle a másik adó jelét', why: 'A vevő nem ismeri a másik adó jelét; az összegzés miatt az ortogonális kódú adó magától kiesik.' },
          ],
        },
        explain: 'Korrelációs vevő: $Z=\\sum_{i=1}^{4}y_i c_{1,i}$ (folytonos jelnél integrálás vagy aluláteresztős átlagolás), majd $\\hat b=\\mathrm{sgn}(Z)$. A 6. bitből csak a fele látszik, ott a döntés csak az ábrázolt szakaszra vonatkozik.',
      },
      {
        id: 'ortog',
        prompt: 'A másik adó kódja $c_2=+,-,-,+$. Mekkora $\\sum_{i=1}^{4}c_{1,i}c_{2,i}$ egy bitidőre?',
        hints: ['$c_1=+,+,-,-$; szorozd szeletenként és add össze.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A 4 a kód önmagával vett szorzatösszege ($\\sum c_{1,i}^2$). A két **különböző** kód szorzatösszege kell.' }],
        explain: '$\\sum c_{1,i}c_{2,i}=1-1+1-1=0$: a két kód **ortogonális**. Ezért a vevő a saját kódjával szorozva és összegezve csak a saját adóját látja; a másik adó ($b_2=+1,+1,-1,-1,+1$) hozzájárulása bitenként kiesik.',
      },
    ],
    summary: `- **Adó:** $x_1=b\\cdot c_1$; $+1\\to(+,+,-,-)$, $-1\\to(-,-,+,+)$.
- **Vevő:** aritmetikai szorzás $w=y\\cdot c_1$, bitidőnkénti összeg $Z=\\pm4$, döntés előjel szerint.
- **jel1:** $-1,+1,+1,-1,+1,(-1)$.
- **Miért működik:** $c_1$ és $c_2$ ortogonális ($\\sum c_1c_2=0$).

**Csapda:** nem szeletenként kell dönteni, és nem logikai művelettel (a jel háromszintű).`,
  },
  // ==================================================================
  {
    id: 'tk10_12',
    exam: 'TK 10.12',
    topic: 'tk10',
    title: 'Hívásfogadás GSM-készülékkel',
    statement: 'Hívás érkezik egy GSM-készülékre. Kövessük végig, milyen üzeneteket váltanak az MS, BTS, BSC, MSC/VLR, HLR és GMSC elemek a beszélgetés kezdetéig!',
    source: 'Tankönyv 10. fejezet, 12. feladat · 2021. május 3-i gyakorlat, P.10.1 (rekonstruált szöveg)',
    start: `Három szakasz:
1. **Útvonalkeresés:** hol van a hívott? A GMSC nem tudja; a honos HLR tudja, melyik VLR-nél van, és onnan kér barangolási számot.
2. **Keresés (paging) és csatorna:** a VLR körzetében az összes cellában keresik a készüléket, az csatornát kér.
3. **Felépítés:** titkosítás, hívásfelépítés, csengetés, felvétel.

Minden lépésnél kérdezd: ki küldi, kinek, milyen azonosítóval?`,
    steps: [
      {
        id: 'gmsc',
        prompt: 'Melyik elemhez érkezik be először a kívülről jövő hívás? (rövidítés)',
        hints: ['Az átjáró MSC.'],
        expected: { kind: 'term', accept: ['gmsc'] },
        mistakes: [{ when: { kind: 'term', accept: ['msc'] }, msg: 'A hívott kiszolgáló MSC-je még ismeretlen; a kívülről jövő hívást az **átjáró** (GMSC) fogadja.' }],
        explain: 'A bejövő hívás a **GMSC**-be érkezik, amely a hívott hívószáma (MSISDN) alapján lekérdezi a HLR-t.',
      },
      {
        id: 'hlr',
        prompt: 'Melyik adatbázistól kérdezi a GMSC, hol van a hívott?',
        hints: ['A honos adatbázis tudja, melyik VLR alatt van az előfizető.'],
        expected: { kind: 'term', accept: ['hlr'] },
        mistakes: [{ when: { kind: 'term', accept: ['vlr'] }, msg: 'A GMSC még nem tudja, melyik VLR-t kellene kérdezni. Ezt a **HLR** mondja meg.' }],
        explain: 'A GMSC az MSISDN alapján a **HLR**-t kérdezi; a HLR az IMSI-vel kér a kiszolgáló VLR-től barangolási számot.',
      },
      {
        id: 'msrn',
        prompt: 'Milyen ideiglenes számot ad vissza a VLR, amely alapján a GMSC továbbítja a hívást? (rövidítés)',
        hints: ['Mobile Station Roaming Number.'],
        expected: { kind: 'term', accept: ['msrn'] },
        mistakes: [
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI a SIM állandó azonosítója (ezzel kér a HLR a VLR-től), a TMSI pedig a rádiós szakasz ideiglenes azonosítója. A hívás irányításához visszaadott ideiglenes hívószám az **MSRN**.' },
        ],
        explain: 'Útvonalkeresés: GMSC →(MSISDN)→ HLR →(IMSI)→ VLR →**MSRN**→ HLR → GMSC, majd a GMSC az MSRN-re továbbítja a hívást (IAM).',
      },
      {
        id: 'tmsi',
        prompt: 'Milyen azonosítóval keresik (paging) a készüléket a helyzeti körzet celláiban?',
        hints: ['A rádión nem az állandó azonosítót küldik, hanem egy ideiglenest.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'TMSI (ideiglenes azonosító)', correct: true },
            { text: 'IMSI (a SIM állandó azonosítója)', why: 'Az IMSI-t védeni kell, ezért a rádión az ideiglenes **TMSI**-t használják.' },
            { text: 'MSRN (barangolási szám)', why: 'Az MSRN a maghálózati irányításhoz kell (GMSC → MSC). A rádiós kereséshez a **TMSI**-t használják.' },
            { text: 'MSISDN (a hívószám)', why: 'A hívószámot csak a GMSC használja a HLR lekérdezésére; a rádión a **TMSI** megy.' },
          ],
        },
        explain: 'A **TMSI**-vel keresik a készüléket a helyzeti körzet összes cellájában: MSC/VLR → BSC → BTS → MS.',
      },
      {
        id: 'csatorna',
        prompt: 'A készülék csatornát kér. Melyik elem osztja ki a csatornát?',
        hints: ['A BTS csak továbbítja a kérést.'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['bts'] }, msg: 'A BTS csak rádiós adó-vevő, a kérést továbbítja. A csatornát a **BSC** osztja ki.' },
          { when: { kind: 'term', accept: ['msc'] }, msg: 'Az MSC a pagingot indítja, de a rádiós csatornát a **BSC** osztja ki.' },
        ],
        explain: 'Csatornakérés: MS → BTS → **BSC**; kiosztás: BSC → BTS → MS. Ezen a csatornán válaszol a készülék a pagingre.',
      },
      {
        id: 'sorrend',
        prompt: 'Milyen sorrendben jön a 3. szakasz (felépítés)?',
        hints: ['A titkosítás mindig a hívásfelépítés előtt kell, hogy a további üzenetek már védettek legyenek.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'titkosítás → SETUP → ALERTING → CONNECT', correct: true },
            { text: 'SETUP → titkosítás → ALERTING → CONNECT', why: 'A hívásfelépítés (SETUP) már titkosított csatornán megy; a titkosítást előbb kapcsolják be.' },
            { text: 'titkosítás → ALERTING → SETUP → CONNECT', why: 'A készülék csak a SETUP **után** kezd csengetni (ALERTING).' },
            { text: 'SETUP → CONNECT → ALERTING → titkosítás', why: 'A CONNECT a felvétel, ez a legutolsó; csengetés nélkül nincs felvétel.' },
          ],
        },
        explain: 'MSC → MS: titkosítás kérése, MS: rendben; MSC → MS: **SETUP**; MS: hívás elfogadva, **ALERTING** (csenget) → MSC → GMSC: ACM; MS: **CONNECT** (felvették) → MSC → GMSC: ANSWER. A BTS és a BSC ezeket átlátszóan továbbítja.',
      },
    ],
    summary: `| szakasz | üzenetek |
|---|---|
| útvonalkeresés | GMSC →(MSISDN) HLR →(IMSI) VLR → MSRN vissza → hívás (IAM) az MSRN-re |
| keresés | paging (TMSI) MSC → BSC → BTS → MS; csatornakérés, kiosztás (BSC) |
| felépítés | titkosítás → SETUP → ALERTING (ACM) → CONNECT (ANSWER) |

**Csapda:** a GMSC nem tudja, hol a hívott; a csatornát a BSC osztja ki, nem a BTS.`,
  },
  // ==================================================================
  {
    id: 'tk10_13',
    exam: 'TK 10.13',
    topic: 'tk10',
    title: 'Híváskezdeményezés GSM-hálózaton',
    statement: 'Egy GSM-előfizető hívást indít. Kövessük végig az üzeneteket a tárcsázástól a beszélgetés kezdetéig!',
    source: 'Tankönyv 10. fejezet, 13. feladat · 2021. május 3-i gyakorlat, P.10.2 (rekonstruált szöveg)',
    start: `Itt nincs paging: a **készülék kezd**. Három szakasz:
1. **Csatorna:** a készülék a BTS-hez szól, a csatornát a BSC osztja ki, ezen megy fel a híváskezdeményezés az MSC/VLR-ig.
2. **Hitelesítés, titkosítás:** RAND–SRES (ha a VLR-nek nincs tartalék adata, a HLR/AuC-től kér), majd titkosítás.
3. **Felépítés:** csak most, titkosítva megy át a hívott szám; az MSC a GMSC felé indítja a hívást.`,
    steps: [
      {
        id: 'elso',
        prompt: 'Melyik elemhez szól először a készülék?',
        hints: ['Rádión közvetlenül.'],
        expected: { kind: 'term', accept: ['bts'] },
        mistakes: [{ when: { kind: 'term', accept: ['bsc'] }, msg: 'A BSC a csatornát osztja ki, de a készülék rádión a **BTS**-sel beszél közvetlenül.' }],
        explain: 'A készülék a **BTS**-hez küldi a csatornakérést, amely a BSC-nek továbbítja.',
      },
      {
        id: 'kioszt',
        prompt: 'Melyik elem osztja ki a jelzési csatornát?',
        hints: ['Bázisállomás-vezérlő.'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [{ when: { kind: 'term', accept: ['msc'] }, msg: 'Az MSC ekkor még nem is tud a hívásról. A rádiós csatornát a **BSC** osztja ki.' }],
        explain: 'Csatornakérés MS → BTS → **BSC**, kiosztás BSC → BTS → MS. Ezen megy fel a híváskezdeményezés az MSC/VLR-ig.',
      },
      {
        id: 'auc',
        prompt: 'Ha a VLR-nek nincs tartalék hitelesítő adata, honnan kér RAND-ot és SRES-t?',
        hints: ['A hitelesítési adatokat a honos hálózat állítja elő a Ki-ből.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az előfizető honos HLR/AuC-jétől', correct: true },
            { text: 'A készüléktől (SIM-től)', why: 'A SIM csak a **választ** (SRES) számolja ki; a várt értéket a hálózatnak függetlenül kell ismernie.' },
            { text: 'A kiszolgáló hálózat EIR-jétől', why: 'Az EIR a készülék IMEI-jét ellenőrzi, a SIM hitelesítéséhez nincs köze.' },
            { text: 'A GMSC-től', why: 'A GMSC a hívás továbbításában vesz részt, hitelesítési adatai nincsenek.' },
          ],
        },
        explain: 'A VLR a **HLR/AuC**-től kér hármasokat (RAND, SRES, Kc). Ha van még tartalék, ez a lépés elmarad. Ezután RAND → MS, SRES ← MS, egyezés esetén titkosítás.',
      },
      {
        id: 'sorrend',
        prompt: 'Milyen sorrendben jön a hitelesítés, a titkosítás és a hívott szám átküldése?',
        hints: ['A hívott számot már védetten kell átküldeni.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'hitelesítés → titkosítás → hívott szám (SETUP)', correct: true },
            { text: 'hívott szám (SETUP) → hitelesítés → titkosítás', why: 'A hívott szám csak a titkosítás **után** megy át, hogy a rádión ne legyen lehallgatható.' },
            { text: 'titkosítás → hitelesítés → hívott szám (SETUP)', why: 'A titkosító kulcs (Kc) a hitelesítéskor kapott RAND-ból áll elő, ezért előbb hitelesítés kell.' },
            { text: 'hitelesítés → hívott szám (SETUP) → titkosítás', why: 'A titkosítást a SETUP előtt bekapcsolják, így a hívott szám már titkosítva megy.' },
          ],
        },
        explain: 'Hitelesítés (RAND, SRES) → titkosítás kérése / rendben → **SETUP a hívott számmal**, titkosítva. Az MSC ezután beszédcsatornát rendel.',
      },
      {
        id: 'iam',
        prompt: 'Milyen üzenettel indítja az MSC a hívást a GMSC felé? (rövidítés)',
        hints: ['Initial Address Message.'],
        expected: { kind: 'term', accept: ['IAM', 'Initial Address Message'] },
        mistakes: [
          { when: { kind: 'term', accept: ['SETUP'] }, msg: 'A SETUP a készülék és az MSC közti üzenet. A maghálózatban (MSC → GMSC) az **IAM** indítja a hívást.' },
          { when: { kind: 'term', accept: ['ACM'] }, msg: 'Az ACM (cím rendben) a **válasz** a GMSC felől. Az indító üzenet az IAM.' },
        ],
        explain: 'MSC → GMSC: **IAM**; vissza ACM (cím rendben), majd az MSC ALERTING-et küld a hívónak; felvételkor ANSWER, majd CONNECT a hívónak.',
      },
      {
        id: 'alerting',
        prompt: 'Melyik üzenet után hallja a hívó a csengetési (visszhang) hangot? (az MS felé menő üzenet neve)',
        hints: ['Csengetés = angolul …'],
        expected: { kind: 'term', accept: ['ALERTING', 'alert', 'csengetés'] },
        mistakes: [{ when: { kind: 'term', accept: ['CONNECT'] }, msg: 'A CONNECT után már **beszélgetés** van. A csengetési hang az ALERTING után szól.' }],
        explain: 'A hívó a visszhangot az **ALERTING**, a beszélgetést a CONNECT után kapja.',
      },
    ],
    summary: `| szakasz | lépések |
|---|---|
| csatorna | MS → BTS → BSC (kiosztás) → indítás az MSC/VLR-ig |
| hitelesítés | (HLR/AuC: RAND, SRES) → RAND → MS, SRES ← MS → titkosítás |
| felépítés | SETUP (hívott szám) → beszédcsatorna → IAM → ACM → ALERTING → ANSWER → CONNECT |

**Csapda:** a hívott szám csak a titkosítás után megy át; itt nincs paging.`,
  },
  // ==================================================================
  {
    id: 'tk10_14',
    exam: 'TK 10.14',
    topic: 'tk10',
    title: 'SMS-küldés és fogadás hordozott számra',
    statement: `Nézzük végig, hogyan jut el egy jókívánság SMS az Ausztriában síelő Telekom (+36-30) előfizető készülékéről a Görögországban karácsonyozó „06-70”-es Telenor (+36-20) előfizető készülékére!

*A dia jelölései:* Telekom W, Telenor P, Vodafone V. A címzett száma vodafonos körzetű, de átvitte a Telenorhoz.`,
    source: 'Tankönyv 10. fejezet, 14. feladat · 2021. május 3-i gyakorlat, P.10.3',
    start: `Két szabály dönti el az utat:
- Az SMS mindig a **küldő honos SMSC-jébe** megy; ennek dolga megtalálni és kézbesíteni a címzettet, és ő tárolja, amíg nem sikerül.
- A hívószám előhívója (70 = Vodafone) **nem** mondja meg a szolgáltatót, ha a számot hordozták: ehhez kell az **FNR**.

Sorrend: beküldés → útvonalkeresés (melyik HLR?) → kézbesítés → a sikertelen eset.`,
    steps: [
      {
        id: 'smsc',
        prompt: 'Az osztrák MSC melyik SMSC-nek adja az üzenetet?',
        hints: ['A küldő SIM-jén a honos SMSC címe van beállítva. Ki a küldő szolgáltatója?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A Telekom (W) SMSC-jének', correct: true },
            { text: 'Az osztrák szolgáltató SMSC-jének', why: 'A kiszolgáló (osztrák) hálózat SMSC-je nem kap szerepet: az MSC a küldő **honos** SMSC-jének adja.' },
            { text: 'A Telenor (P) SMSC-jének', why: 'A címzett SMSC-je semmilyen szerepet nem kap az SMS útjában.' },
            { text: 'A Vodafone (V) SMSC-jének', why: 'A Vodafone csak az előhívó miatt kerül képbe (HLR/FNR lekérdezés), az SMSC-je nem.' },
          ],
        },
        explain: 'Beküldés: osztrák MSC → **SMSC$_W$** (Telekom), amely nyugtázza (OK). Innen a Telekom SMSC-je felel a kézbesítésért.',
      },
      {
        id: 'hlr_v',
        prompt: 'Az SMSC a 70-es előhívó alapján melyik szolgáltató HLR-jét kérdezi először?',
        hints: ['A 70-es előhívó eredetileg melyik szolgáltatóé?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A Vodafone (V) HLR-jét', correct: true },
            { text: 'Rögtön a Telenor (P) HLR-jét', why: 'Az SMSC az előhívóból nem tudhatja, hogy a számot hordozták; a 70-es előhívó a Vodafone-é.' },
            { text: 'A Telekom (W) HLR-jét', why: 'A Telekom HLR-je a küldőt ismeri, a címzettet nem.' },
            { text: 'A görög szolgáltató HLR-jét', why: 'Azt, hogy a címzett Görögországban van, épp a honos HLR-ből tudjuk meg.' },
          ],
        },
        explain: 'A 70-es előhívó a Vodafone-é, ezért az SMSC a **HLR$_V$**-t kérdezi („hol van B?”).',
      },
      {
        id: 'fnr',
        prompt: 'Melyik adatbázis mondja meg, hogy a számot a Telenorhoz hordozták? (rövidítés)',
        hints: ['Számhordozhatóság.'],
        expected: { kind: 'term', accept: ['FNR', 'Flexible Number Register', 'számhordozhatósági adatbázis'] },
        mistakes: [
          { when: { kind: 'term', accept: ['eir'] }, msg: 'Az EIR a készülékek (IMEI) listája. A hordozott számot az **FNR** tartja nyilván.' },
          { when: { kind: 'term', accept: ['vlr'] }, msg: 'A VLR a területen tartózkodó látogatókat tárolja. A számhordozást az **FNR** tartja nyilván.' },
        ],
        explain: 'A Vodafone **FNR**-je megmondja, hogy a szám a Telenoré, ezért a kérdés továbbmegy a HLR$_P$-hez.',
      },
      {
        id: 'hlr_valasz',
        prompt: 'Mit ad vissza a Telenor HLR-je az SMSC-nek?',
        hints: ['A kézbesítéshez az SMSC-nek tudnia kell, kinek (azonosító) és hová (melyik MSC) küldje.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A címzett IMSI-jét és a görög MSC címét', correct: true },
            { text: 'A címzett MSRN-jét (barangolási számát)', why: 'MSRN a **hívás** irányításához kell. SMS-nél a HLR az IMSI-t és a kiszolgáló MSC címét adja.' },
            { text: 'A Telenor SMSC címét, hogy az kézbesítsen', why: 'A címzett SMSC-je nem kap szerepet; a Telekom SMSC-je kézbesít közvetlenül.' },
            { text: 'A címzett TMSI-jét', why: 'A TMSI a rádiós szakasz ideiglenes azonosítója, azt a görög MSC/VLR kezeli.' },
          ],
        },
        explain: 'A HLR$_P$ az **IMSI**-t és a **görög MSC címét** adja vissza; ezzel az SMSC közvetlenül a görög MSC-nek küldi az üzenetet.',
      },
      {
        id: 'sikertelen',
        prompt: 'Mi történik, ha a kézbesítés nem sikerül (pl. a címzett ki van kapcsolva)?',
        hints: ['Ki tárolja az üzenetet, és honnan tudja meg, mikor próbálja újra?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A Telekom SMSC jelzi a HLR$_P$-nek, és újrapróbál, ha az szól', correct: true },
            { text: 'Az SMS a görög MSC-ben vár, amíg a címzett bekapcsol', why: 'Az MSC nem tárol üzenetet; a tárolás a küldő SMSC-jének dolga.' },
            { text: 'A Telenor SMSC-je átveszi és tárolja', why: 'A címzett SMSC-je semmilyen szerepet nem kap.' },
            { text: 'Az SMS azonnal elveszik, a küldő hibaüzenetet kap', why: 'Az SMSC a lejáratig tárolja, és újrapróbálja.' },
          ],
        },
        explain: 'Görög MSC → SMSC$_W$: nem sikerült; SMSC$_W$ → HLR$_P$: jelentés. Amikor a címzett elérhető, a görög MSC szól a HLR$_P$-nek, az az SMSC$_W$-nek, és az **újra próbálja**.',
      },
    ],
    summary: `| szakasz | út |
|---|---|
| beküldés | MSC$_\\text{osztrák}$ → SMSC$_W$ (Telekom) |
| útvonalkeresés | SMSC$_W$ → HLR$_V$ (FNR: hordozott) → HLR$_P$ → IMSI + görög MSC címe |
| kézbesítés | SMSC$_W$ → MSC$_\\text{görög}$ → címzett |
| sikertelen | jelentés a HLR$_P$-nek, értesítéskor újrapróbálás |

**Csapda:** az előhívó nem mondja meg a szolgáltatót (FNR kell), és a címzett SMSC-je semmilyen szerepet nem kap.`,
  },
  // ==================================================================
  {
    id: 'tk10_15',
    exam: 'TK 10.15',
    topic: 'tk10',
    title: 'Késleltetés a GSM-rendszerben',
    statement: `30 °C, Balaton közepén vitorlás. 200 méterre sógor… mondjuk horgászik. Beszélgethetnékünk támad…

Sógor elhajt minket, mondván: „Ne zavarj, horgászás közben”
1. GSM mobiltelefonon beszélünk, azonos szolgáltatónál.
2. De halljuk is (enyhén ideges és hangos) válaszát közvetlenül.

Mégis, melyik irányból halljuk meg előbb: ami a mobiltelefonon át érkezik, vagy ami a nyílt, alapsávi terjedéssel jön?

*Adatok a megoldáshoz:* hangsebesség 30 °C-on kerekítve 350 m/s; GSM-kodek: 160 minta 8 kHz-en, plusz legfeljebb 20 ms feldolgozás; TDMA-keret 4,615 ms, időrés 0,577 ms; maghálózati késleltetés 5 ms; a rádiós szakasz kb. 10 km.`,
    source: 'Tankönyv 10. fejezet, 15. feladat · 2021. május 3-i gyakorlat, P.10.4',
    start: `Két idő összehasonlítása: a hang **levegőben** ($t=d/c_h$) és a GSM **végponttól végpontig** tartó késleltetése.

A GSM késleltetését **nem** a rádióhullám terjedése adja (az fénysebességű), hanem a beszédkeret összevárása, a kódolás és a TDMA-keretezés. Számold ki ezeket egy irányra, aztán vedd figyelembe, hogy **fel és le** is kódolunk és keretezünk, közte a maghálózat.`,
    steps: [
      {
        id: 't_l',
        prompt: 'Mennyi idő alatt ér át a hang a levegőben 200 m-en?',
        hints: ['$t_l=d/c_h$', '$200\\ \\mathrm{m}/350\\ \\mathrm{m/s}$'],
        expected: { kind: 'number', value: 571.4, unit: 'ms', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 1750, unit: 'ms' }, msg: 'Fordítva osztottál: idő = út / sebesség, $200/350$.' }],
        explain: `**Képlet:** $t_l=d/c_h$

**Behelyettesítés:** $d\\mapsto200\\ \\mathrm{m}$, $c_h\\mapsto350\\ \\mathrm{m/s}$

**Számolva:** $t_l=0{,}571\\ \\mathrm{s}=571\\ \\mathrm{ms}$`,
      },
      {
        id: 'keret',
        prompt: 'Mennyi ideig tart a kodeknek 160 mintát összevárnia 8 kHz-es mintavételnél?',
        hints: ['$160/8\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 20, unit: 'ms', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1280, unit: 'ms' }, msg: 'Szoroztál osztás helyett: 160 minta, másodpercenként 8000 minta, $160/8000\\ \\mathrm{s}$.' }],
        explain: `**Képlet:** $T=N/f_s$

**Behelyettesítés:** $N\\mapsto160$, $f_s\\mapsto8000\\ \\mathrm{Hz}$

**Számolva:** $T=20\\ \\mathrm{ms}$. Plusz legfeljebb 20 ms feldolgozás: a kódolás legrosszabb esetben $t_k=40\\ \\mathrm{ms}$.`,
      },
      {
        id: 't_f',
        prompt: 'Mennyi a TDMA-keretezés legrosszabb késleltetése (8 TDMA-keret és egy időrés)?',
        hints: ['$8\\cdot4{,}615\\ \\mathrm{ms}+0{,}577\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 37.5, unit: 'ms', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 4.615, unit: 'ms' }, msg: 'Ez egyetlen TDMA-keret. A beszédkeret 8 TDMA-keretre van szétosztva (interleaving).' },
          { when: { kind: 'number', value: 36.92, unit: 'ms' }, msg: 'Lemaradt az időrés ($0{,}577\\ \\mathrm{ms}$): $8\\cdot4{,}615+0{,}577$.' },
        ],
        explain: `**Képlet:** $t_f=8\\cdot T_\\mathrm{keret}+T_\\mathrm{időrés}$

**Behelyettesítés:** $T_\\mathrm{keret}\\mapsto4{,}615\\ \\mathrm{ms}$, $T_\\mathrm{időrés}\\mapsto0{,}577\\ \\mathrm{ms}$

**Számolva:** $t_f=36{,}92+0{,}577\\approx37{,}5\\ \\mathrm{ms}$`,
      },
      {
        id: 't_r',
        prompt: 'Mennyi a rádiós terjedési idő 10 km-es szakaszon?',
        hints: ['$t_r=d_r/c$, $c=3\\cdot10^8\\ \\mathrm{m/s}$'],
        expected: { kind: 'number', value: 33.3, unit: 'µs', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.667, unit: 'µs' }, msg: 'Ez a 200 m-es távolság fénysebességgel. A rádióhullám a bázisállomásig megy (kb. 10 km), nem közvetlenül a sógorig.' }],
        explain: `**Képlet:** $t_r=d_r/c$

**Behelyettesítés:** $d_r\\mapsto10^4\\ \\mathrm{m}$, $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$

**Számolva:** $t_r\\approx33\\ \\mu\\mathrm{s}$: a ms-os tagok mellett elhanyagolható.`,
      },
      {
        id: 'kepl',
        prompt: 'Írd fel a GSM végponttól végpontig tartó késleltetését a kódolás ($t_k$), a keretezés ($t_f$) és a maghálózat ($t_m$) idejével! (írd `t_k`, `t_f`, `t_m` alakban)',
        hints: ['A hívó oldalon kódolunk és keretezünk, a hívott oldalon ugyanez visszafelé; közte egyszer a maghálózat.'],
        expected: { kind: 'formula', expr: '2*(t_k + t_f) + t_m', vars: { t_k: [10, 50], t_f: [10, 50], t_m: [1, 10] } },
        mistakes: [
          { when: { kind: 'formula', expr: 't_k + t_f + t_m', vars: { t_k: [10, 50], t_f: [10, 50], t_m: [1, 10] } }, msg: 'Ez csak az egyik rádiós szakasz. A sógor oldalán is van kódolás és keretezés: $2(t_k+t_f)$.' },
          { when: { kind: 'formula', expr: '2*(t_k + t_f + t_m)', vars: { t_k: [10, 50], t_f: [10, 50], t_m: [1, 10] } }, msg: 'A maghálózaton csak egyszer megy át a beszéd; a kódolás és a keretezés kétszer.' },
        ],
        explain: '$t_{GSM}=2(t_k+t_f)+t_m$: fel- és lefelé is kódolunk és keretezünk, közte egyszer a maghálózat. A rádiós terjedést elhanyagoljuk.',
      },
      {
        id: 't_gsm',
        prompt: 'Mennyi a GSM egyirányú (szájtól fülig) késleltetése?',
        hints: ['$t_k=40$, $t_f=37{,}5$, $t_m=5$ ms.', '$2\\cdot(40+37{,}5)+5$'],
        expected: { kind: 'number', value: 160, unit: 'ms', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 82.5, unit: 'ms' }, msg: 'Csak az egyik oldalt számoltad. A sógor oldalán is kódolunk és keretezünk: $2(40+37{,}5)+5$.' },
          { when: { kind: 'number', value: 155, unit: 'ms' }, msg: 'Lemaradt a maghálózati 5 ms.' },
        ],
        explain: `**Képlet:** $t_{GSM}=2(t_k+t_f)+t_m$

**Behelyettesítés:** $t_k\\mapsto40\\ \\mathrm{ms}$, $t_f\\mapsto37{,}5\\ \\mathrm{ms}$, $t_m\\mapsto5\\ \\mathrm{ms}$

**Számolva:** $t_{GSM}=2\\cdot77{,}5+5=160\\ \\mathrm{ms}$ (legrosszabb eset)`,
      },
      {
        id: 'elobb',
        prompt: 'Melyiket halljuk előbb?',
        hints: ['Hasonlítsd össze: 571 ms (levegő) és 160 ms (GSM).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A telefonon érkezőt, kb. 410 ms-mal előbb', correct: true },
            { text: 'A közvetlent, mert a GSM kódolása és keretezése sokáig tart', why: 'A GSM késleltetése legrosszabb esetben is csak 160 ms, a hang a levegőben 571 ms-ig utazik.' },
            { text: 'Egyszerre, mert a rádióhullám fénysebességgel terjed', why: 'A rádiós terjedés elhanyagolható (33 µs), de a kódolás és a keretezés kb. 160 ms-ot ad, a levegő 571 ms-ot.' },
            { text: 'A közvetlent, mert a 150 ms-os határ fölött van a GSM', why: 'A 150 ms a kényelmes beszélgetés ajánlott határa, nem a hang terjedési ideje. A levegőben 571 ms kell 200 m-hez.' },
          ],
        },
        explain: '$160\\ \\mathrm{ms}<571\\ \\mathrm{ms}$: **a telefonban halljuk előbb**, kb. 411 ms előnnyel. (A dia rövid megoldása 150 ms-mal számol, a GSM 03.50 határértéke 180 ms; a válasz ugyanaz.)',
      },
    ],
    summary: `| tag | érték |
|---|---|
| hang a levegőben | $200/350=$ **571 ms** |
| kódolás $t_k$ | $20+20=40$ ms |
| keretezés $t_f$ | $8\\cdot4{,}615+0{,}577=37{,}5$ ms |
| rádiós terjedés | 33 µs (elhanyagolható) |
| GSM összesen | $2(40+37{,}5)+5=$ **160 ms** |

A telefon az előbbi. **Csapda:** a GSM késleltetését a feldolgozás adja, nem a terjedés; és kétszer kell kódolni/keretezni.`,
  },
  // ==================================================================
  {
    id: 'tk10_16',
    exam: 'TK 10.16',
    topic: 'tk10',
    title: 'SMS kódolási sémák',
    statement: `Mennyit kell fizetni ezért az SMS-ért:

„Teszteljük, hogy az árvíztűrő tükörfúrógép és the quick brown fox jumps over the lazy dog mennyi € értékben küldhető át SMS-ben.”

*(A szöveg idézőjelek nélkül 128 karakter.)*`,
    source: 'Tankönyv 10. fejezet, 16. feladat · TMIT gyakorlatanyag P.10.5 (Infokom jegyzet, 94. oldal)',
    start: `Az SMS tartalma legfeljebb **1120 bit**. Hogy ebbe hány karakter fér, a kódolás dönti el: a GSM 7 bites táblája (GSM-7) csak néhány ékezetes betűt ismer; ha akár egy betű kilóg, az egész üzenet 16 bites **UCS-2** lesz.

Haladj így: férőhely 7 és 16 biten → mely betűk lógnak ki → két eset (a készülék megtartja a betűket / átírja őket) → darabszám. A díj a darabszám és az egységár szorzata.`,
    steps: [
      {
        id: 'l7',
        prompt: 'Hány karakter fér egy SMS-be 7 bites (GSM-7) kódolással?',
        hints: ['$1120/7$'],
        expected: { kind: 'number', value: 160, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 140, unit: '' }, msg: 'A 140 a bájtok száma ($1120/8$). GSM-7-tel egy karakter 7 bit: $1120/7$.' }],
        explain: '**Képlet:** $L_7=1120/7$. **Számolva:** $L_7=160$ karakter.',
      },
      {
        id: 'l16',
        prompt: 'Hány karakter fér egy SMS-be 16 bites (UCS-2) kódolással?',
        hints: ['$1120/16$'],
        expected: { kind: 'number', value: 70, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 140, unit: '' }, msg: '8 bites karakterrel számoltál. UCS-2-ben egy karakter 16 bit: $1120/16$.' }],
        explain: '**Képlet:** $L_{16}=1120/16$. **Számolva:** $L_{16}=70$ karakter.',
      },
      {
        id: 'betuk',
        prompt: 'A szöveg ékezetes betűi közül melyek **nincsenek** benne a GSM-7 alaptáblában?',
        hints: ['A GSM-7 néhány nyugat-európai ékezetes betűt tartalmaz (pl. német, francia, svéd betűk).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'á, í, ó, ú, ő, ű', correct: true },
            { text: 'é, ö, ü', why: 'Fordítva: az é, ö, ü (francia, német betűk) **benne** vannak a GSM-7 alaptáblában.' },
            { text: 'Mind a kilenc magyar ékezetes betű', why: 'Az é, ö, ü benne van a GSM-7-ben; a többi hat nincs.' },
            { text: 'Egyik sem, a GSM-7 minden magyar betűt ismer', why: 'A GSM-7 nem ismeri pl. az ő-t és az ű-t; ezek miatt kell UCS-2 vagy átírás.' },
          ],
        },
        explain: 'Hiányzik: **á, í, ó, ú, ő, ű**. Benne van: é, ö, ü. Az euró (€) a kiegészítő táblában van, két helyet foglal.',
      },
      {
        id: 'lr',
        prompt: 'UCS-2-ben darabolt üzenetnél hány karakter fér egy részbe, ha részenként 6 bájt a fejrész?',
        hints: ['Egy SMS 140 bájt; ebből 6 bájt a fejrész, a maradék 2 bájtos karakterekre megy.', '$(140-6)/2$'],
        expected: { kind: 'number', value: 67, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 70, unit: '' }, msg: 'Ez az osztatlan üzenet férőhelye. Daraboláskor a 6 bájtos fejrész (UDH) 3 karakternyi helyet elvesz.' }],
        explain: '**Képlet:** $L_r=(140-6)/2$. **Számolva:** $L_r=67$ karakter részenként.',
      },
      {
        id: 'n_ucs',
        prompt: 'Ha a készülék megtartja az ékezetes betűket (UCS-2), hány SMS-t számláznak?',
        hints: ['$N=\\lceil128/67\\rceil$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.91, unit: '' }, msg: 'Az SMS-ek száma egész: felfelé kell kerekíteni, $\\lceil1{,}91\\rceil$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: '128 karakter UCS-2-ben nem fér el egy 70 karakteres SMS-ben.' },
        ],
        explain: `**Képlet:** $N_{SMS}=\\lceil N_k/L_r\\rceil$

**Behelyettesítés:** $N_k\\mapsto128$, $L_r\\mapsto67$

**Számolva:** $N_{SMS}=\\lceil1{,}91\\rceil=2$`,
      },
      {
        id: 'hely7',
        prompt: 'Ha a készülék átírja a betűket GSM-7-re, hány helyet foglal a szöveg (az eurót is beleértve)?',
        hints: ['128 karakter, de az euró a kiegészítő táblából két helyet foglal.'],
        expected: { kind: 'number', value: 129, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 128, unit: '' }, msg: 'Az euró (€) a kiegészítő táblában van: egy escape-karakter + maga a jel, két hely.' }],
        explain: '**Számolva:** $128+1=129$ hely, ez kisebb, mint 160.',
      },
      {
        id: 'n_gsm7',
        prompt: 'Átírt (GSM-7) betűkkel hány SMS lesz belőle?',
        hints: ['129 hely, egy SMS-be 160 fér.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez az UCS-2 eset. GSM-7-tel 160 karakter fér egy SMS-be, a 129 belefér.' }],
        explain: '$129\\le160\\Rightarrow N_{SMS}=1$. A jegyzet válasza: **attól függ** (készülék, szolgáltató, barangolás). Vizsgán mondd ki a feltevést; a díj a darabszám × egységár.',
      },
    ],
    summary: `| eset | férőhely | darabszám |
|---|---|---|
| UCS-2 (betűk megmaradnak) | 70, darabolva 67 | $\\lceil128/67\\rceil=$ **2** |
| GSM-7 (átírva) | 160 | $129\\le160$: **1** |

**Csapda:** egyetlen GSM-7-en kívüli betű (pl. ő) az egész üzenetet UCS-2-re váltja; daraboláskor a fejrész miatt 67, nem 70 karakter fér egy részbe.`,
  },
  // ==================================================================
  {
    id: 'tk10_17',
    exam: 'TK 10.17',
    topic: 'tk10',
    title: 'GSM hívásátadás és helyzetinformáció frissítése',
    statement: 'Milyen hívásátadási (handover) esetek vannak a GSM-ben, és melyiket ki vezérli? Mi történik a készülék helyzetinformációjával, ha nincs hívás, és mi történik szolgáltatóváltáskor?',
    source: 'Tankönyv 10. fejezet, 17. feladat · TMIT gyakorlatanyag P.10.6 (Infokom jegyzet, 95–96. oldal), rekonstruált szöveg',
    start: `Rajzold fel a hierarchiát: MSC → BSC → BTS → cella. A hívásátadást mindig **az a legalacsonyabb elem vezérli, amelynek a régi és az új cella is alárendeltje**.

Négy eset: azonos BTS másik cellája, azonos BSC másik BTS-e, azonos MSC másik BSC-je, másik MSC. Hívás nélkül nincs handover, ott **helyfrissítés** (location update) van.`,
    steps: [
      {
        id: 'intra_bts',
        prompt: 'Intra-BTS átadás (másik cella, azonos BTS): melyik elem vezérli?',
        hints: ['A BTS csak rádiós adó-vevő, nem dönt; ki van fölötte?'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [{ when: { kind: 'term', accept: ['bts'] }, msg: 'A BTS csak rádiós adó-vevő, a méréseket a **BSC** értékeli és a váltást is az vezérli.' }],
        explain: 'Intra-BTS: **BSC**. A BTS nem vezérel, a BSC dönti el a cellaváltást.',
      },
      {
        id: 'intra_bsc',
        prompt: 'Intra-BSC átadás (másik BTS, azonos BSC): melyik elem vezérli?',
        hints: ['A legalacsonyabb közös elem.'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [{ when: { kind: 'term', accept: ['msc'] }, msg: 'Mindkét BTS ugyanahhoz a BSC-hez tartozik, így az MSC-ig nem kell felmenni: a **BSC** vezérli.' }],
        explain: 'Intra-BSC: **BSC**, mert a régi és az új BTS is az alárendeltje.',
      },
      {
        id: 'intra_msc',
        prompt: 'Intra-MSC átadás (másik BSC, azonos MSC): melyik elem vezérli?',
        hints: ['A két BSC közös felettese.'],
        expected: { kind: 'term', accept: ['msc'] },
        mistakes: [{ when: { kind: 'term', accept: ['bsc'] }, msg: 'Két különböző BSC között egyik BSC sem dönthet; a közös felettes **MSC** vezérli (a méréseket a BSC értékeli).' }],
        explain: 'Intra-MSC: **MSC**. A fogadó BSC erőforrásai alapján engedélyezi a váltást.',
      },
      {
        id: 'inter_msc',
        prompt: 'Inter-MSC átadás (másik MSC): ki vezérli?',
        hints: ['Nincs közös felettes MSC.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A két MSC együtt (ISUP protokollal is)', correct: true },
            { text: 'A HLR, mert az tudja, hol van az előfizető', why: 'A HLR helyzetfrissítéskor értesül; a hívásátadásban nem vesz részt.' },
            { text: 'A GMSC, mert az köti össze a hálózatokat', why: 'A GMSC a kívülről jövő hívásokat fogadja; a két MSC közti átadást az MSC-k maguk intézik.' },
            { text: 'Az új BSC egyedül', why: 'A BSC csak a saját MSC-jén belül vezérelhet; MSC-váltásnál a két MSC együttműködése kell.' },
          ],
        },
        explain: 'Inter-MSC: **a két MSC együtt**; az ISUP (ISDN User Part) hívásfelépítő protokollt is használják, a helyi azonosítók megváltoznak.',
      },
      {
        id: 'nincs_hivas',
        prompt: 'Mi történik a helyzetinformációval, ha nincs hívás?',
        hints: ['Hívás nélkül nincs handover. Mikor kell a hálózatnak megtudnia, merre van a készülék?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Területváltáskor és időnként helyfrissítés fut', correct: true },
            { text: 'A hálózat cellánként folyamatosan követi', why: 'Hívás nélkül a hálózat nem követi cellánként a készüléket; csak a helyzetterületet (LA) ismeri, ezen belül pagingel.' },
            { text: 'Hívás nélkül is hívásátadás történik', why: 'Hívásátadás (handover) csak folyó hívás közben van.' },
            { text: 'Semmi: csak hívás indításakor derül ki', why: 'Akkor a bejövő hívást nem lehetne kézbesíteni. A készülék területváltáskor és periodikusan helyfrissítést küld.' },
          ],
        },
        explain: 'Területváltáskor (LAC változik) és **periodikusan** helyfrissítés (location update) fut; a periodikus időköz a jegyzet szerint jellemzően 15–120 perc, a szolgáltató állítja be.',
      },
      {
        id: 'lac',
        prompt: 'Hol tárolódik a LAC (helyzetterület kódja), és mikor értesül a HLR?',
        hints: ['A jegyzet itt pontatlan. Mit tárol a HLR az előfizető helyéről?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A VLR tárolja; a HLR VLR-váltáskor értesül', correct: true },
            { text: 'A HLR tárolja; minden területváltáskor értesül', why: 'Ezt írja a jegyzet, de hibásan: a LAC a **VLR**-ben van, a HLR csak a kiszolgáló VLR címét tárolja.' },
            { text: 'A BSC tárolja; a HLR sosem értesül', why: 'A BSC nem tárolja az előfizetők helyét. A HLR-nek tudnia kell, melyik VLR alatt van az előfizető (bejövő híváshoz).' },
            { text: 'Az EIR tárolja az IMEI mellett', why: 'Az EIR csak készülék-listákat tart, helyadatot nem.' },
          ],
        },
        explain: 'A **LAC-ot a VLR** tárolja. A **HLR** a kiszolgáló VLR címét tartja nyilván, ezért csak akkor értesül, ha a VLR változik (tankönyvi javítás a jegyzethez képest).',
      },
      {
        id: 'szolg',
        prompt: 'Mi történik, ha hívás közben a készülék csak egy másik szolgáltató területén kapna jelet?',
        hints: ['Hívásátadás csak a saját hálózaton belül van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs átadás, a hívás a kritikus szint alatt megszakad', correct: true },
            { text: 'Inter-MSC átadás történik a másik szolgáltatóhoz', why: 'Inter-MSC átadás csak egy szolgáltató saját MSC-i között van. Szolgáltatók között hívás közben nincs átadás.' },
            { text: 'A HLR átirányítja a hívást a másik hálózatba', why: 'A HLR nem vesz részt a hívás közbeni mozgásban.' },
            { text: 'A készülék automatikusan barangolni kezd, a hívás folytatódik', why: 'Barangolás (roaming) csak hívás nélkül, új bejelentkezéssel indul; a folyó hívás megszakad.' },
          ],
        },
        explain: 'Hívás közben **nincs átadás** másik szolgáltatóhoz: a hívás megszakad. Barangolásnál (hívás nélkül) az új MSC/VLR az otthoni HLR-től kér engedélyt.',
      },
    ],
    summary: `| típus | a váltás | vezérli |
|---|---|---|
| Intra-BTS | másik cella, azonos BTS | BSC |
| Intra-BSC | másik BTS, azonos BSC | BSC |
| Intra-MSC | másik BSC, azonos MSC | MSC |
| Inter-MSC | másik MSC | a két MSC együtt |

Hívás nélkül: helyfrissítés (területváltáskor és periodikusan). A LAC a VLR-ben van, a HLR VLR-váltáskor értesül. Szolgáltatók között hívás közben nincs átadás.`,
  },
]
