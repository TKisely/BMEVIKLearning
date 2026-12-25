import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 82–91. kártya (12. téma: cellás rendszer, GSM)
// Jelölés: vivő = egy 200 kHz-es frekvenciapár (régi vizsgákon „FDM-csatorna”), számuk K;
// beszédcsatorna = egy vivő egy időrése; N a klaszterméret. Cellák között egész vivőket osztunk szét.

export const tasks: Task[] = [
  {
    id: 'ka_082',
    exam: 'K 082',
    topic: 'ka12',
    title: 'Hány klaszter fedi le Budapestet?',
    statement: `Budapest területe $525\\,\\mathrm{km^2}$. Egy GSM-hálózat $525$ cellával fedi le, a klaszterméret (frekvencia-újrahasznosítási tényező, FRF) $N=12$.

**Kérdés:** Hány klaszter kell a terület lefedéséhez?`,
    source: 'vizsga 2011.12.20., B csoport 2.',
    start: `Jelölés: cella = egy bázisállomás lefedett területe; klaszter = $N$ szomszédos cella, amelyen belül egy vivő csak egyszer szerepel. Egy klaszter tehát $N$ cellából áll: a cellák számát kell elosztani a klaszter méretével. Lefedésnél a töredék klaszter is kell, ezért felfelé kerekíts.`,
    steps: [
      {
        id: 'klaszter',
        prompt: 'Hány klaszter kell a lefedéshez (egészre kerekítve)?',
        hints: ['$\\text{klaszterek}=\\dfrac{\\text{cellák}}{N}$', '$\\dfrac{525}{12}$, és a lefedéshez felfelé kerekítünk.'],
        expected: { kind: 'number', value: 44, unit: '', tol: 0.001, alt: [43.75] },
        mistakes: [
          { when: { kind: 'number', value: 43, unit: '' }, msg: 'Lefelé kerekítettél. A lefedéshez a töredék klaszter is kell, ezért $43{,}75\\to44$.' },
          { when: { kind: 'number', value: 6300, unit: '' }, msg: 'Szoroztál $N$-nel. Egy klaszter $N$ **cellából** áll, tehát a cellák számát osztani kell $N$-nel.' },
        ],
        explain: `**Képlet:** $\\text{klaszterek}=\\dfrac{\\text{cellák}}{N}$

**Behelyettesítés:** $\\text{cellák}\\mapsto525$, $N\\mapsto12$

**Számolva:** $\\dfrac{525}{12}=43{,}75\\approx44$ klaszter (felfelé kerekítve)`,
      },
      {
        id: 'terulet',
        prompt: 'Mekkora területet fed le egy klaszter?',
        hints: ['Egy cella átlagosan $\\dfrac{525\\,\\mathrm{km^2}}{525}=1\\,\\mathrm{km^2}$.', 'Egy klaszter $N$ cella.'],
        expected: { kind: 'number', value: 12, unit: 'km²', tol: 0.001 },
        placeholder: 'km²',
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'km²' }, msg: 'Ez egy **cella** területe. A klaszter $N=12$ cellából áll.' },
          { when: { kind: 'number', value: 43.75, unit: 'km²' }, msg: 'Ez a klaszterek száma, nem terület. Egy klaszter területe $N\\cdot1\\,\\mathrm{km^2}$.' },
        ],
        explain: `**Képlet:** $A_\\text{klaszter}=N\\cdot\\dfrac{\\text{terület}}{\\text{cellák}}$

**Behelyettesítés:** $12\\cdot\\dfrac{525\\,\\mathrm{km^2}}{525}$

**Számolva:** $12\\cdot1=12\\,\\mathrm{km^2}$`,
      },
    ],
    summary: `- $525/12=43{,}75\\approx$ **44 klaszter**; cella $1\\,\\mathrm{km^2}$, klaszter $12\\,\\mathrm{km^2}$.
- **Csapda:** a lefedéshez felfelé kerekíts; a klaszter $N$ cellából áll (osztás, nem szorzás).`,
  },
  {
    id: 'ka_083',
    exam: 'K 083',
    topic: 'ka12',
    title: 'Egyidejű beszélgetések egy GSM 900 klaszterben',
    statement: `Egy GSM 900-as hálózatban a klaszter $N=12$ cellából áll.

**Kérdés:** Hány beszélgetés lehet folyamatban egyszerre egy klaszterben?`,
    source: 'vizsga 2011.12.20., B csoport 2.',
    start: `Jelölés: vivő = egy $200\\,\\mathrm{kHz}$-es frekvenciapár (a régi vizsgákon „FDM-csatorna”), számuk $K$; beszédcsatorna = egy vivő egy időrése. A GSM 900 adatait fejből kell tudni: sávszélesség, vivőtávolság, időrések száma. Előbb a vivők számát add meg, aztán gondold végig: egy klaszterben minden vivő pontosan egyszer szerepel.`,
    steps: [
      {
        id: 'k',
        prompt: 'Hány vivő ($K$) van a GSM 900 sávjában?',
        hints: ['A sáv $25\\,\\mathrm{MHz}$, a vivőtávolság $200\\,\\mathrm{kHz}$.', '$\\dfrac{25\\,\\mathrm{MHz}}{200\\,\\mathrm{kHz}}=125$, és ebből egy elmegy védősávnak.'],
        expected: { kind: 'number', value: 124, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 125, unit: '' }, msg: 'A $25\\,\\mathrm{MHz}/200\\,\\mathrm{kHz}=125$-ből egy vivőnyi hely **védősáv** marad, így $K=124$.' },
          { when: { kind: 'number', value: 62, unit: '' }, msg: 'A vivő egy frekvenciapár (fel- és lefelé irány), de a $25\\,\\mathrm{MHz}$ **egy** irány sávja. Nem kell kettővel osztani.' },
        ],
        explain: `**Képlet:** $K=\\dfrac{B_\\text{sáv}}{\\Delta f}-1$

**Behelyettesítés:** $B_\\text{sáv}\\mapsto25\\,\\mathrm{MHz}$, $\\Delta f\\mapsto200\\,\\mathrm{kHz}$

**Számolva:** $125-1=124$ vivő (egy a védősávé)`,
      },
      {
        id: 'beszelg',
        prompt: 'Hány egyidejű beszélgetés lehet egy klaszterben?',
        hints: ['Egy beszédcsatorna = egy vivő egy időrése; vivőnként 8 időrés.', '$K\\cdot8=124\\cdot8$'],
        expected: { kind: 'number', value: 992, unit: '', tol: 0.001, alt: [1000] },
        mistakes: [
          { when: { kind: 'number', value: 82.67, unit: '' }, msg: 'Elosztottad $N$-nel: ez egy **cellára** jut. Egy klaszterben minden vivő pontosan egyszer szerepel, ezért a klaszter az összes vivőt használja.' },
          { when: { kind: 'number', value: 11904, unit: '' }, msg: 'Szoroztál $N$-nel is. A klaszter $N$ cellája **szétosztja** a vivőket, nem mindegyik kapja meg az összeset.' },
          { when: { kind: 'number', value: 124, unit: '' }, msg: 'Ez a vivők száma. Vivőnként 8 időrés van, mindegyik egy beszélgetés.' },
        ],
        explain: `**Képlet:** $\\text{beszédcsatornák klaszterenként}=K\\cdot8$

**Behelyettesítés:** $K\\mapsto124$

**Számolva:** $124\\cdot8=992$ egyidejű beszélgetés (kb. 1000)

Felső becslés: cellánként néhány időrést a vezérlőcsatornák (BCCH stb.) foglalnak. Budapest $43{,}75$ klaszterével $43{,}75\\cdot992\\approx43\\,400$.`,
      },
      {
        id: 'miert_n',
        prompt: 'Miért nem kellett az $N=12$ ehhez az eredményhez?',
        hints: ['Hányszor kerül ki egy vivő egy klaszterben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy klaszterben minden vivő pontosan egyszer kerül ki.', correct: true },
            { text: 'Mert GSM-ben minden cella megkapja mind a 124 vivőt.', why: 'Szomszédos cellák nem használhatják ugyanazt a frekvenciát. A klaszter $N$ cellája szétosztja a vivőket.' },
            { text: 'Mert az $N$ csak az időrések számát befolyásolja.', why: 'Az időrések száma (8) a GSM keretszerkezetéből jön. Az $N$ azt mondja meg, hány cellára osztjuk a vivőket.' },
            { text: 'Kellett volna: az eredmény $992/12$.', why: 'A $992/12\\approx82{,}7$ egy **cellára** jutó beszélgetés. A kérdés a klaszterre vonatkozik.' },
          ],
        },
        explain: 'Egy klaszterben minden vivő pontosan egyszer kerül ki, akárhány cellára osztják. Az eredmény csak a sávtól, a vivőtávolságtól és az időrések számától függ. Az $N$ ahhoz kell, hány klaszter fér a területre, és mennyi jut egy cellára.',
      },
    ],
    summary: `- $K=124$ vivő, $124\\cdot8=$ **992 egyidejű beszélgetés** klaszterenként (kb. 1000).
- **Csapda:** a klaszterre nem kell $N$-nel osztani; $N$ a cellánkénti részhez kell.`,
  },
  {
    id: 'ka_084',
    exam: 'K 084',
    topic: 'ka12',
    title: 'Beszélgetések cellánként egy szolgáltatónál',
    statement: `A GSM 900-as sávban $K=124$ vivő van, vivőnként $8$ időrés, a klaszterméret $N=12$. A vivőkön három szolgáltató osztozik egyenlő arányban.

**Kérdés:** Egy cellában egyszerre hány beszélgetés lehet egy szolgáltatónál?`,
    source: 'vizsga 2011.12.20., B csoport 2. c); 2016.06.07., 3. c); TMIT P.9.3',
    start: `Mit osztunk szét: a szolgáltató vivőit, egész $200\\,\\mathrm{kHz}$-es frekvenciapárokat. Előbb a szolgáltató vivőszámát számold, aztán ossz a klaszter celláira, és végül szorozz az időrésekkel. Figyelj: egy cella csak **egész** vivőt kaphat, az időrései vele mennek. Ezért az átlag mellett a ténylegesen előforduló két értéket is meg kell adni.`,
    steps: [
      {
        id: 'kszolg',
        prompt: 'Hány vivő jut egy szolgáltatóra ($K_\\text{szolg}$)?',
        hints: ['A 124 vivőn hárman osztoznak egyenlően.'],
        expected: { kind: 'number', value: 41.33, unit: '', tol: 0.01, alt: [41] },
        mistakes: [
          { when: { kind: 'number', value: 10.33, unit: '' }, msg: 'Ez $124/12$, a klaszterméret szerinti osztás. Előbb a **szolgáltatók** között osztjuk szét a vivőket: $124/3$.' },
        ],
        explain: '**Képlet:** $K_\\text{szolg}=K/3$. **Behelyettesítés:** $124/3$. **Számolva:** $\\approx41{,}3$ vivő (a valóságban 41 vagy 42 egész vivő).',
      },
      {
        id: 'atlag',
        prompt: 'Átlagosan hány beszélgetés jut egy cellára ennél a szolgáltatónál?',
        hints: ['$\\text{vivő/cella}=\\dfrac{K_\\text{szolg}}{N}$, $\\ \\text{beszélgetés/cella}=\\text{vivő/cella}\\cdot8$', '$\\dfrac{41{,}3}{12}\\approx3{,}44$ vivő/cella'],
        expected: { kind: 'number', value: 27.56, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 82.67, unit: '' }, msg: 'Ez mindhárom szolgáltató együtt ($124\\cdot8/12$). Egy szolgáltatónak a vivők harmada jut.' },
          { when: { kind: 'number', value: 330.67, unit: '' }, msg: 'Kihagytad a klaszterméretet: a szolgáltató vivői a klaszter 12 cellája között oszlanak meg.' },
          { when: { kind: 'number', value: 3.444, unit: '' }, msg: 'Ez a vivő/cella. Vivőnként 8 időrés van, mindegyik egy beszélgetés: szorozz 8-cal.' },
        ],
        explain: `**Képlet:** $\\text{beszélgetés/cella}=\\dfrac{K_\\text{szolg}}{N}\\cdot8$

**Behelyettesítés:** $K_\\text{szolg}\\mapsto41{,}3$, $N\\mapsto12$

**Számolva:** $3{,}44\\cdot8\\approx27{,}6$, vagyis átlagosan kb. 27–28 beszélgetés.`,
      },
      {
        id: 'egesz',
        prompt: 'Egy cella egész vivőket kap. Milyen két értéke lehet a beszélgetések számának egy cellában? (két szám vesszővel)',
        hints: ['$3{,}44$ vivő/cella: van, ahol 3, van, ahol 4 vivő jut egy cellára.', 'Vivőnként 8 beszélgetés.'],
        expected: { kind: 'set', items: [['24'], ['32']] },
        mistakes: [
          { when: { kind: 'set', items: [['27'], ['28']] }, msg: 'Időréseket nem lehet cellák között szétosztani: egy cella **egész vivőt** kap a 8 időrésével együtt. Ezért 3 vagy 4 vivő, azaz 24 vagy 32 beszélgetés.' },
          { when: { kind: 'set', items: [['3'], ['4']] }, msg: 'Ez a vivők száma cellánként. Vivőnként 8 beszélgetés: szorozz 8-cal.' },
        ],
        explain: 'Egy cella $3$ vagy $4$ vivőt kap, vagyis $3\\cdot8=24$ vagy $4\\cdot8=32$ beszélgetést. Az átlag ($27{,}6$) csak a klaszterre vett középérték. Győri változat ($40$ vivő): $40/12=3{,}33$, így $4$ cella kap $4$ vivőt, $8$ cella $3$-at ($4\\cdot4+8\\cdot3=40$): $32$ vagy $24$, átlagosan $26{,}7$.',
      },
      {
        id: 'miert',
        prompt: 'Miért egész vivőket osztunk szét a cellák között, és nem időréseket?',
        hints: ['Gondolj arra, mit nem használhat két szomszédos cella egyszerre.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert szomszédos cellák nem használhatják ugyanazt a frekvenciát.', correct: true },
            { text: 'Mert egy cella legfeljebb 8 időrést kezelhet.', why: 'Egy cellának több vivője is lehet, mindegyik 8 időréssel. A korlát a frekvencián van: egy vivő egy klaszterben csak egy cellához kerülhet.' },
            { text: 'Mert az időrések száma szolgáltatónként eltér.', why: 'A GSM-ben minden vivőn 8 időrés van. A lényeg a frekvencia-újrahasznosítás: egy vivőt a klaszterben csak egy cella használhat.' },
            { text: 'Valójában időréseket is szét lehet osztani.', why: 'Nem: ha egy vivő két szomszédos cellában is szólna, egymást zavarnák. A vivő az összes időrésével egy cellához tartozik.' },
          ],
        },
        explain: 'Szomszédos cellák nem használhatják ugyanazt a frekvenciát, ezért a klaszterben minden vivő egyetlen cellához kerül, és a 8 időrése vele megy.',
      },
    ],
    summary: `- $K_\\text{szolg}=124/3\\approx41{,}3$ vivő, $41{,}3/12\\approx3{,}44$ vivő/cella, átlagosan $\\approx27{,}6$ beszélgetés.
- Valójában **24 vagy 32** beszélgetés (3 vagy 4 egész vivő).
- Mindhárom szolgáltató együtt: $124\\cdot8/12\\approx82{,}7$ beszélgetés/cella.
- **Csapda:** időréseket nem lehet cellák között szétosztani.`,
  },
  {
    id: 'ka_085',
    exam: 'K 085',
    topic: 'ka12',
    title: 'Melyik HLR-t kérdezik le?',
    statement: `Az MS-A1 és az MS-A2 mobil egyaránt az $\\alpha$ hálózat előfizetője. MS-A2 a $\\beta$ hálózatban barangol (roaming), és onnan felhívja MS-A1-et.

**Kérdés:** Melyik HLR-t kérdezik le a hívás felépítésekor?`,
    source: 'vizsga 2014.12.22., 8. a)',
    start: `Gondold végig, mi a hívásfelépítés célja: meg kell találni a **hívott** felet. Hol tárolják, hogy egy előfizető éppen melyik MSC/VLR alatt van? A hívó helye itt csak zavaró részlet.`,
    steps: [
      {
        id: 'szabaly',
        prompt: 'Melyik ökölszabály dönti el, melyik HLR-t kérdezik le?',
        hints: ['A hálózatnak a hívottat kell megtalálnia.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindig a hívott fél honos HLR-jét.', correct: true },
            { text: 'Mindig a hívó fél honos HLR-jét.', why: 'A hívó adatai itt nem segítenek: a hívottat kell megtalálni, az ő helye pedig az ő honos HLR-jében van.' },
            { text: 'Annak a hálózatnak a HLR-jét, ahol a hívó tartózkodik.', why: 'A hívó helye nem számít. A $\\beta$ hálózat HLR-jében $\\alpha$-előfizetők nincsenek bejegyezve.' },
            { text: 'Egyiket sem, a VLR elég.', why: 'A hívó VLR-je nem tudja, hol van a hívott. Az MSISDN–IMSI összerendelés és a hívott aktuális MSC/VLR-je a hívott honos HLR-jében van.' },
          ],
        },
        explain: 'Mindig a **hívott** fél honos HLR-jét kérdezik le: csak ott van meg az MSISDN (hívószám) és az IMSI összerendelése, és az, hogy a hívott melyik MSC/VLR alatt van.',
      },
      {
        id: 'hlr',
        prompt: 'Melyik HLR-t kérdezik le? (pl. `HLR_alfa` vagy `béta HLR`)',
        hints: ['A hívott MS-A1, ő melyik hálózat előfizetője?'],
        expected: { kind: 'set', items: [['HLR_alfa']] },
        mistakes: [
          { when: { kind: 'set', items: [['HLR_beta']] }, msg: 'A hívó a $\\beta$ hálózatból hív, de ez nem számít. A hívott (MS-A1) $\\alpha$-előfizető, az adatai az $\\alpha$-HLR-ben vannak.' },
          { when: { kind: 'set', items: [['VLR_beta']] }, msg: 'A $\\beta$-VLR a hívó (MS-A2) adatait tartja. A hívott helyét a honos HLR tudja: $\\alpha$-HLR.' },
        ],
        explain: 'Az **$\\alpha$-HLR**-t, a hívott fél (MS-A1) honos HLR-jét. A hívó helye nem számít: MS-A2 $\\beta$-ból hív, a válasz mégis az $\\alpha$-HLR.',
      },
    ],
    summary: `- **$\\alpha$-HLR** (a hívott MS-A1 honos HLR-je).
- **Ökölszabály:** mindig a hívott fél honos HLR-jét kérdezik le; a hívó helye nem számít.`,
  },
  {
    id: 'ka_086',
    exam: 'K 086',
    topic: 'ka12',
    title: 'Mozgás beszélgetés közben, barangolva',
    statement: `MS-A2 az $\\alpha$ hálózat előfizetője, de a $\\beta$ hálózatban barangol. Beszélgetés közben mozog, és a $\\beta$ hálózat több cellájába is átkerül.

**Kérdés:** Mely hálózati elemek szereznek tudomást a mozgásáról?`,
    source: 'vizsga 2014.12.22., 8. c) = Moodle 2020.05.26., Q8',
    start: `Először nevezd meg a folyamatot: mi történik, ha **hívás közben** cellát vált a mobil? Utána menj végig a látogatott hálózat elemein alulról felfelé: rádiós rész (BTS, BSC), kapcsolóközpont (MSC). Végül gondold meg, hogy a VLR és a HLR mikor kap helyzetfrissítést.`,
    steps: [
      {
        id: 'handover',
        prompt: 'Hogy hívják a hívás közbeni cellaváltást?',
        hints: ['Angol szakszó, magyarul hívásátadás.'],
        expected: { kind: 'term', accept: ['hívásátadás', 'handover', 'handoff', 'hand over', 'átadás', 'hívás átadás'] },
        mistakes: [
          { when: { kind: 'term', accept: ['helyzetfrissítés', 'location update', 'location updating'] }, msg: 'Helyzetfrissítés (location update) **hívás nélkül** van. Beszélgetés közben **hívásátadás (handover)** zajlik.' },
          { when: { kind: 'term', accept: ['roaming', 'barangolás'] }, msg: 'A barangolás azt jelenti, hogy MS-A2 idegen ($\\beta$) hálózatban van. A hívás közbeni cellaváltás neve hívásátadás (handover).' },
        ],
        explain: 'Hívás közben cellaváltáskor **handover** (hívásátadás) történik. Ezt a látogatott hálózat rádiós része (BTS, BSC) és kapcsolóközpontja (MSC/VLR) intézi.',
      },
      {
        id: 'elemek',
        prompt: 'Sorold fel a látogatott hálózat azon elemeit, amelyek **biztosan** tudnak a mozgásról! (pl. `BTS_beta, ...`)',
        hints: ['A rádiós részt se hagyd ki: a mozgást elsőként a bázisállomás és a vezérlője érzékeli.', 'Rádiós rész: BTS, BSC; kapcsolóközpont: MSC (a VLR-rel).'],
        expected: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] }, msg: 'A VLR$_\\beta$ és a HLR$_\\alpha$ a **hívás nélküli** mozgásról (helyzetfrissítés) értesül. Beszélgetés közben handover van, ezt a BTS, a BSC és az MSC intézi. (Egy régi hallgatói megoldás felsorolta őket, de a kidolgozások szerint nem kellenek.)' },
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta']] }, msg: 'A VLR$_\\beta$ helyzetfrissítéskor (hívás nélkül) értesül, beszélgetés közben nem. Hagyd ki.' },
          { when: { kind: 'set', items: [['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] }, msg: 'Javítói tanulság (2020): aki kihagyta a **BSC**-t és a **BTS**-t, pontot vesztett. A mozgást elsőként a rádiós hálózat érzékeli.' },
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa']] }, msg: 'MS-A2 $\\alpha$-előfizető, de most a **$\\beta$** hálózatban van. A rádiós és kapcsoló elemek mindig a kiszolgáló hálózatéi.' },
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['HLR_beta']] }, msg: 'MS-A2 $\\alpha$-előfizető, a $\\beta$-HLR-ben nincs bejegyezve. Ha a honos hálózat is értesül, az az $\\alpha$-HLR.' },
        ],
        explain: 'Beszélgetés közben handover van: **$\\beta$-BTS, $\\beta$-BSC, $\\beta$-MSC** intézi (BTS-váltásnál a BSC, BSC-váltásnál az MSC is). A VLR és a HLR ilyenkor nem kap helyzetfrissítést, csak a hívás után, ha a mobil közben másik helyterületre került.',
      },
      {
        id: 'hlr_mikor',
        prompt: 'Mikor értesül a mozgásról az $\\alpha$-HLR?',
        hints: ['A HLR azt tárolja, melyik MSC/VLR alatt van az előfizető.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A hívás után, ha közben másik MSC/VLR területére került.', correct: true },
            { text: 'Minden egyes cellaváltáskor.', why: 'A HLR csak azt tartja nyilván, melyik MSC/VLR alatt van a mobil, a cellát nem. Cellaváltáskor nem kell értesíteni.' },
            { text: 'Soha, mert barangoláskor a HLR nem érintett.', why: 'Barangoláskor is a honos ($\\alpha$) HLR tudja, melyik VLR alatt van az előfizető. VLR-váltáskor ezt frissíteni kell.' },
            { text: 'Rögtön, a hívás közbeni VLR-váltáskor.', why: 'Hívás közben handover van, helyzetfrissítés nincs. A HLR csak a hívás után, helyzetfrissítéskor tudja meg, ha a mobil másik MSC/VLR alá került.' },
          ],
        },
        explain: 'A HLR azt tárolja, melyik MSC/VLR alatt van az előfizető. Hívás közben ez nem frissül; ha MS-A2 közben másik MSC/VLR területére került, a hívás után helyzetfrissítés jön, és akkor értesül az $\\alpha$-HLR.',
      },
    ],
    summary: `- Hívás közbeni cellaváltás = **handover**.
- Tudnak róla: **$\\beta$-BTS, $\\beta$-BSC, $\\beta$-MSC**. A VLR és a HLR csak a hívás után, helyzetfrissítéskor.
- **Javítói tanulság:** a BTS és a BSC kihagyása pontlevonás.`,
  },
  {
    id: 'ka_087',
    exam: 'K 087',
    topic: 'ka12',
    title: 'SMS kikapcsolt címzettnek: hol a feljegyzés?',
    statement: `MS-A2 az $\\alpha$ hálózat előfizetője, és a $\\beta$ hálózatban barangol. SMS-t küld MS-A1-nek, aki szintén $\\alpha$-előfizető, de a telefonja éppen lemerült.

**Kérdés:** Melyik hálózati elemben jegyzik fel, hogy MS-A1 bejelentkezésekor szólni kell az SMS-központnak (SMSC)?`,
    source: 'vizsga 2014.12.22., 8. d)',
    start: `Kövesd végig az SMS útját: a küldőtől melyik SMSC-hez kerül, az kit kérdez meg a címzett helyéről, és mi történik, ha a kézbesítés nem sikerül. Az a hálózati elem jegyzi fel a várakozó üzenetet, amelyik **először tud** a címzett bejelentkezéséről, és amelyet az SMSC úgyis lekérdez.`,
    steps: [
      {
        id: 'smsc',
        prompt: 'Melyik SMSC tárolja az üzenetet?',
        hints: ['Az SMS mindig a küldő saját (honos) SMSC-jén keresztül megy.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az $\\alpha$-SMSC, a küldő honos SMSC-je.', correct: true },
            { text: 'A $\\beta$-SMSC, mert a küldő ott barangol.', why: 'A barangolás nem változtat ezen: a küldő SMS-e a saját, honos ($\\alpha$) SMSC-jéhez megy.' },
            { text: 'A címzett telefonja, amíg be nem kapcsol.', why: 'A lemerült telefon nem tud tárolni. Az üzenetet az SMSC őrzi, amíg a kézbesítés sikerül.' },
            { text: 'A $\\beta$-VLR, ahol a küldő regisztrálva van.', why: 'A VLR nem tárol üzeneteket. A tárolás az SMS-központ (SMSC) feladata, mégpedig a küldő honos SMSC-jéé.' },
          ],
        },
        explain: 'Az út: MS-A2 → a küldő honos SMSC-je ($\\alpha$-SMSC) tárolja → lekérdezi a címzett HLR-jét → a kézbesítés nem sikerül.',
      },
      {
        id: 'hol',
        prompt: 'Melyik elemben jegyzik fel, hogy MS-A1 bejelentkezésekor szólni kell az SMSC-nek? (pl. `HLR_alfa`)',
        hints: ['Melyik elemet kérdezi le az SMSC a címzett helyéről?', 'MS-A1 melyik hálózat előfizetője?'],
        expected: { kind: 'set', items: [['HLR_alfa']] },
        mistakes: [
          { when: { kind: 'set', items: [['SMSC_alfa']] }, msg: 'Az SMSC tárolja az **üzenetet**, de nem tudja, mikor jelentkezik be a címzett. A feljegyzés a címzett honos HLR-jében van, az szól majd az SMSC-nek.' },
          { when: { kind: 'set', items: [['HLR_beta']] }, msg: 'A küldő barangol $\\beta$-ban, de a **címzett** (MS-A1) $\\alpha$-előfizető. Az ő adatai az $\\alpha$-HLR-ben vannak.' },
          { when: { kind: 'set', items: [['VLR_beta']] }, msg: 'A $\\beta$-VLR a küldőt tartja nyilván. A címzett bejelentkezéséről a honos $\\alpha$-HLR értesül.' },
        ],
        explain: 'Az **$\\alpha$-HLR**-ben (MS-A1 honos HLR-jében). A HLR feljegyzi, hogy üzenet vár. Amikor MS-A1 bejelentkezik, a HLR értesíti az SMSC-t, és az SMSC újra megpróbálja kézbesíteni az üzenetet.',
      },
    ],
    summary: `- Út: MS-A2 → $\\alpha$-SMSC (tárolja) → lekérdezi a címzett HLR-jét → sikertelen kézbesítés.
- A feljegyzés helye: **$\\alpha$-HLR** (a címzett honos HLR-je); bejelentkezéskor ez szól az SMSC-nek.`,
  },
  {
    id: 'ka_088',
    exam: 'K 088',
    topic: 'ka12',
    title: 'GSM-biztonság: A3, A8, A5',
    statement: `A GSM a hitelesítéshez és a rádiós szakasz titkosításához három algoritmust használ: az A3-at, az A8-at és az A5-öt.

**Kérdés:** Mi az egyes algoritmusok feladata, mi a bemenetük és mi a kimenetük?`,
    source: 'vizsga 2016.01.12., 5. (ritka)',
    start: `Két közös bemenet van: a SIM titkos kulcsa ($K_i$, soha nem megy át a levegőn) és az AuC által generált véletlen szám (RAND). Ezekből két dolog készül: egy válasz a hitelesítéshez és egy kulcs a titkosításhoz. Végül a kulcsból egy harmadik algoritmus kulcsfolyamot készít. Haladj sorban: A3 → A8 → A5.`,
    steps: [
      {
        id: 'a3_ki',
        prompt: 'Mi az A3 (hitelesítés) kimenete? (rövidítés)',
        hints: ['$K_i+\\mathrm{RAND}\\to\\;?$ (32 bit), ezt veti össze az MSC/VLR.', 'Signed RESponse.'],
        expected: { kind: 'term', accept: ['SRES', 'S_RES', 'signed response'] },
        mistakes: [
          { when: { kind: 'term', accept: ['Kc', 'K_c'] }, msg: 'A $K_c$ az **A8** kimenete (titkosító kulcs). Az A3 a hitelesítési választ adja: SRES.' },
          { when: { kind: 'term', accept: ['RAND'] }, msg: 'A RAND a **bemenet** (az AuC generálja). A kimenet a válasz: SRES.' },
        ],
        explain: 'A3: hitelesítés. $K_i+\\mathrm{RAND}\\to\\mathrm{SRES}$ (32 bit). A SIM és az AuC is kiszámolja, az MSC/VLR összeveti a kettőt.',
      },
      {
        id: 'a8',
        prompt: 'Melyik algoritmus képzi a $K_c$ titkosító kulcsot $K_i$-ből és RAND-ból?',
        hints: ['A kulcsképzés a hitelesítés „párja”: ugyanazok a bemenetek.'],
        expected: { kind: 'term', accept: ['A8', 'A 8'] },
        mistakes: [
          { when: { kind: 'term', accept: ['A3'] }, msg: 'Az A3 ugyanezekből a bemenetekből a hitelesítési választ (SRES) adja. A $K_c$-t az **A8** képzi.' },
          { when: { kind: 'term', accept: ['A5'] }, msg: 'Az A5 már **használja** a $K_c$-t (kulcsfolyamot készít belőle), nem ő képzi. A kulcsképző az A8.' },
        ],
        explain: 'A8: kulcsképzés. $K_i+\\mathrm{RAND}\\to K_c$ (64 bit), ez a titkosító kulcs.',
      },
      {
        id: 'a5',
        prompt: 'Mit csinál az A5?',
        hints: ['A bemenete a $K_c$; a rádiós szakasz titkosítása a feladata.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$K_c$-ből kulcsfolyamot képez, ezt XOR-olják a burst bitjeivel.', correct: true },
            { text: '$K_i$-ből és RAND-ból kiszámolja az SRES-t.', why: 'Ez az **A3** (hitelesítés). Az A5 a titkosítás: a $K_c$-ből kulcsfolyamot képez.' },
            { text: 'RAND-ot generál a hitelesítéshez.', why: 'A RAND-ot ($128$ bit) az AuC generálja véletlenszerűen, nem algoritmus „számolja”. Az A5 a titkosítás.' },
            { text: 'A $K_i$-t titkosítva elküldi a hálózatnak.', why: 'A $K_i$ **soha** nem megy át a levegőn. Az A5 a $K_c$-ből képzett kulcsfolyammal a beszéd/adat biteket titkosítja.' },
          ],
        },
        explain: 'A5: titkosítás. $K_c$-ből kulcsfolyam lesz, ezt XOR-olják a rádiós burst bitjeivel. $K_i$ a SIM titkos kulcsa, soha nem megy át a levegőn; a RAND-ot ($128$ bit) az AuC generálja.',
      },
    ],
    summary: `| algoritmus | feladat | bemenet → kimenet |
|---|---|---|
| A3 | hitelesítés | $K_i$ + RAND → SRES (32 bit) |
| A8 | kulcsképzés | $K_i$ + RAND → $K_c$ (64 bit) |
| A5 | titkosítás | $K_c$ → kulcsfolyam, XOR a burst bitjeivel |

Ritka téma: egyszer volt teljes feladat (2016.01.12.), kétszer részkérdés az AuC szerepéről.`,
  },
  {
    id: 'ka_089',
    exam: 'K 089',
    topic: 'ka12',
    title: 'Klaszter felépítése, a klaszterméret szerepe',
    statement: `Egy GSM-szolgáltató sík terepen $N=7$-es klaszterekkel tervez ($N$: klaszterméret, frekvencia-újrahasznosítási tényező, FRF).

**Kérdés:** Hogyan épül fel egy klaszter, mire való az $N$, és mi a nagy $N$ előnye és hátránya a kicsihez képest?`,
    source: 'Koma 2021, ea13 (vizsgafelkészítő) 6. példa',
    start: `Rajzold fel a hatszögletű cellákat: egy középső, körülötte a szomszédai. A klaszter cellái **különböző** vivőket kapnak, a szomszéd klaszter ugyanígy ismétli a kiosztást. Gondold végig: ha nő $N$, mi lesz a társcsatornás (azonos frekvenciájú) cella távolságával, és mi az egy cellára jutó vivők számával?`,
    steps: [
      {
        id: 'felepites',
        prompt: '$N=7$-nél a középső cella körül hány cella van a klaszterben?',
        hints: ['A hatszögnek hány oldala van?'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'A 7 az egész klaszter, a középső cellával együtt. Körülötte 6 cella van.' },
        ],
        explain: 'A klaszter $7$ szomszédos hatszögletű cella: egy középső és körülötte hat. Mindegyik más vivőket kap. A szomszéd klaszterben az azonos sorszámú cella ugyanazokat a frekvenciákat használja.',
      },
      {
        id: 'n_jelent',
        prompt: 'Mit ad meg az $N$?',
        hints: ['A $K$ vivőt hány részre osztjuk?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Hány részre osztjuk a vivőket: egy cellára $K/N$ vivő jut.', correct: true },
            { text: 'Hány időrés van egy vivőn.', why: 'Az időrések száma (8) a GSM keretszerkezetéből jön, független $N$-től.' },
            { text: 'Hány klaszter fedi le a szolgáltatási területet.', why: 'A klaszterek száma a cellák száma osztva $N$-nel. Az $N$ maga a klaszter celláinak száma.' },
            { text: 'Egy cellában hány vivő van.', why: 'Fordítva: egy cellára $K/N$ vivő jut. Az $N$ a klaszter celláinak száma.' },
          ],
        },
        explain: '$N$ megadja, hány részre osztjuk a vivőket: egy cellára $K/N$ vivő jut.',
      },
      {
        id: 'elony',
        prompt: 'Mi a nagy $N$ **előnye** a kicsihez képest?',
        hints: ['Ha egy klaszterben több cella van, milyen messze van a legközelebbi, ugyanazt a frekvenciát használó cella?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Messzebb a társcsatornás cella, jobb a jel/interferencia viszony.', correct: true },
            { text: 'Egy cellára több vivő jut, több a beszélgetés.', why: 'Fordítva: nagy $N$-nél egy cellára **kevesebb** vivő ($K/N$) jut. Ez a hátránya.' },
            { text: 'Kevesebb bázisállomás kell ugyanarra a területre.', why: 'A bázisállomások száma a cellák méretétől függ, nem $N$-től. $N$ csak azt mondja meg, hogyan osztjuk szét a vivőket.' },
            { text: 'Kisebb lesz a cellák sugara.', why: 'A cellasugarat a tervező választja (forgalom, terjedés). $N$ az újrahasznosítás távolságát szabja meg.' },
          ],
        },
        explain: 'Nagy $N$-nél messzebb van a legközelebbi azonos frekvenciájú (társcsatornás) cella, kisebb a zavar, jobb a jel/interferencia viszony.',
      },
      {
        id: 'hatrany',
        prompt: 'Mi a nagy $N$ **hátránya**?',
        hints: ['$K/N$ vivő jut egy cellára.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy cellára kevesebb vivő, így kevesebb beszélgetés jut.', correct: true },
            { text: 'Nagyobb a társcsatornás zavar.', why: 'Ez a **kis** $N$ hátránya. Nagy $N$-nél a társcsatornás cella messzebb van, a zavar kisebb.' },
            { text: 'Kevesebb vivő lesz összesen a sávban.', why: 'A sáv vivőszáma ($K$) $N$-től független. Csak a cellánkénti rész ($K/N$) csökken.' },
            { text: 'Több időrés kell vivőnként.', why: 'Az időrések száma rögzített (8). A gond a cellánkénti vivőszám csökkenése.' },
          ],
        },
        explain: `Nagy $N$-nél egy cellára kevesebb vivő ($K/N$), így kevesebb egyidejű beszélgetés jut. Az előadás szerint $N=3$ a gyakorlatban nem jellemző, $N=7$ és $N=12$ igen.

*Kiegészítés, nem vizsgaanyag:* a hatszögek geometriájából $N$ csak $i^2+ij+j^2$ alakú lehet ($1,3,4,7,12,\\ldots$), és a társcsatornás cellák távolsága $D=R\\sqrt{3N}$ ($R$ a cellasugár): $N=7$-nél $D\\approx4{,}58\\,R$, $N=12$-nél $D=6R$.`,
      },
    ],
    summary: `- Klaszter ($N=7$): egy középső + 6 környező cella, mind más vivőkkel; a minta ismétlődik.
- $N$: hány részre osztjuk a vivőket, egy cellára $K/N$ jut.
- Nagy $N$ **előnye:** messzebb a társcsatornás cella, jobb $S/I$. **Hátránya:** kevesebb vivő/beszélgetés cellánként.
- Kiegészítés (nem vizsgaanyag): $D=R\\sqrt{3N}$.`,
  },
  {
    id: 'ka_090',
    exam: 'K 090',
    topic: 'ka12',
    title: 'GSM beszédkódolás bitsebességei',
    statement: `A GSM-mobil a beszédet $8\\,\\mathrm{kHz}$-cel mintavételezi, $13$ bites mintákkal. A beszédkódoló $20\\,\\mathrm{ms}$-onként $260$ bitet ad, a hibavédő kódolás ezt $456$ bitre növeli.

**Kérdés:** Mekkora a bitsebesség a mintavétel után, a beszédkódoló kimenetén és a hibavédő kódolás után?`,
    source: 'Marosi 2016 mgM\\_0, Koma ea10',
    start: `Három bitsebesség, sorban a lánc mentén. A mintavétel után: minta/s szorozva bit/mintával. Utána mindkét kódoló **keretekben** dolgozik: a keretenkénti bitszámot osztod a keretidővel ($20\\,\\mathrm{ms}$). Ügyelj a ms → s átváltásra.`,
    steps: [
      {
        id: 'pcm',
        prompt: 'Mekkora a bitsebesség a mintavétel után?',
        hints: ['$R_b=f_s\\cdot b$ ($b$: bit/minta)', '$8000\\,\\tfrac1{\\mathrm s}\\cdot13\\,\\text{bit}$'],
        expected: { kind: 'number', value: 104, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez a telefonos PCM (8 bit/minta). Itt 13 bites minták vannak: $8000\\cdot13$.' },
          { when: { kind: 'number', value: 208, unit: 'kbit/s' }, msg: 'A mintavételi frekvencia $8\\,\\mathrm{kHz}$, nem kell kétszerezni (az a Nyquist-feltétel, itt már adott).' },
        ],
        explain: `**Képlet:** $R_b=f_s\\cdot b$

**Behelyettesítés:** $f_s\\mapsto8000\\,\\tfrac1{\\mathrm s}$, $b\\mapsto13\\,\\text{bit}$

**Számolva:** $R_b=104\\,000\\,\\mathrm{bit/s}=104\\,\\mathrm{kbit/s}$`,
      },
      {
        id: 'kodolo',
        prompt: 'Mekkora a bitsebesség a beszédkódoló kimenetén?',
        hints: ['$R_b=\\dfrac{\\text{bitek}}{\\text{keretidő}}$', '$\\dfrac{260\\,\\mathrm{bit}}{20\\cdot10^{-3}\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 13, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 22.8, unit: 'kbit/s' }, msg: 'Ez már a hibavédő kódolás **utáni** sebesség (456 bit). A beszédkódoló kimenetén 260 bit van keretenként.' },
          { when: { kind: 'number', value: 5.2, unit: 'kbit/s' }, msg: '$260\\cdot20$-at számoltál. Osztani kell a keretidővel: $260/0{,}02$.' },
        ],
        explain: `**Képlet:** $R_b=\\dfrac{\\text{bitek}}{\\text{keretidő}}$

**Behelyettesítés:** $\\dfrac{260\\,\\mathrm{bit}}{0{,}02\\,\\mathrm s}$

**Számolva:** $13\\,\\mathrm{kbit/s}$: a beszédkódoló a $104\\,\\mathrm{kbit/s}$-ot nyolcadára tömöríti.`,
      },
      {
        id: 'fec',
        prompt: 'Mekkora a bitsebesség a hibavédő kódolás után?',
        hints: ['Ugyanaz a keretidő, de most $456$ bit.', '$\\dfrac{456\\,\\mathrm{bit}}{0{,}02\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 22.8, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 9.8, unit: 'kbit/s' }, msg: 'Ez csak a hibavédelem **többlete** ($(456-260)/20\\,\\mathrm{ms}$). A kérdés a teljes kimeneti sebesség: $456/20\\,\\mathrm{ms}$.' },
          { when: { kind: 'number', value: 35.8, unit: 'kbit/s' }, msg: 'Összeadtad a két sebességet. A $456$ bit már **tartalmazza** a 260 beszédbitet.' },
        ],
        explain: `**Képlet:** $R_b=\\dfrac{\\text{bitek}}{\\text{keretidő}}$

**Behelyettesítés:** $\\dfrac{456\\,\\mathrm{bit}}{0{,}02\\,\\mathrm s}$

**Számolva:** $22{,}8\\,\\mathrm{kbit/s}$`,
      },
      {
        id: 'burst',
        prompt: 'A $456$ bit $4$ burstbe kerül. Hány bit jut egy burstre?',
        hints: ['$456/4$'],
        expected: { kind: 'number', value: 114, unit: 'bit', tol: 0.001 },
        placeholder: 'bit',
        mistakes: [
          { when: { kind: 'number', value: 65, unit: 'bit' }, msg: 'A 260 beszédbitet osztottad. A burstökbe a hibavédett 456 bit kerül.' },
          { when: { kind: 'number', value: 57, unit: 'bit' }, msg: '8-cal osztottál (időrések száma). A 456 bit 4 burstbe kerül: $456/4$.' },
        ],
        explain: '**Képlet:** $\\text{bit/burst}=456/4$. **Számolva:** $114$ bit. Egy TDMA-keret $4{,}615\\,\\mathrm{ms}$, egy időrés $4{,}615/8\\approx577\\,\\mu\\mathrm s$.',
      },
    ],
    summary: `| pont | képlet | érték |
|---|---|---|
| mintavétel után | $8000\\cdot13$ | 104 kbit/s |
| beszédkódoló | $260/20\\,\\mathrm{ms}$ | 13 kbit/s |
| hibavédelemmel | $456/20\\,\\mathrm{ms}$ | 22,8 kbit/s |

Burstönként $456/4=114$ bit; TDMA-keret $4{,}615\\,\\mathrm{ms}$, időrés $\\approx577\\,\\mu\\mathrm s$.`,
  },
  {
    id: 'ka_091',
    exam: 'K 091',
    topic: 'ka12',
    title: 'Ékezetes SMS: hány részbe kerül?',
    statement: `Egy SMS hasznos része $140\\,\\mathrm{byte}$. Egy $160$ karakteres, ékezetes betűket is tartalmazó üzenetet küldünk, ezért karakterenként $16$ bites kódolás kell. Összefűzött üzenetnél egy rész $67$ karaktert visz.

**Kérdés:** Hány SMS-be kerül az üzenet?`,
    source: 'Marosi 2016, mgM\\_3',
    start: `Először nézd meg, belefér-e egyetlen SMS-be: a hasznos bitek számát oszd a karakterenkénti bitszámmal. Ha nem fér bele, összefűzött üzenet lesz, ahol minden rész elején fejléc van, ezért egy rész kevesebb karaktert visz. A részek számánál felfelé kerekíts.`,
    steps: [
      {
        id: 'kar_sms',
        prompt: 'Hány ékezetes (16 bites) karakter fér egyetlen SMS-be?',
        hints: ['$\\text{karakter/SMS}=\\dfrac{\\text{hasznos bitek}}{\\text{bit/karakter}}$', '$\\dfrac{140\\cdot8}{16}$'],
        expected: { kind: 'number', value: 70, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 160, unit: '' }, msg: 'Ez 7 bites (ékezet nélküli) karakterekkel lenne így. Ékezetes karakterhez 16 bit kell.' },
          { when: { kind: 'number', value: 8.75, unit: '' }, msg: 'Elfelejtetted bitre váltani a byte-ot: $140\\,\\mathrm{byte}=1120\\,\\mathrm{bit}$.' },
        ],
        explain: `**Képlet:** $\\text{karakter/SMS}=\\dfrac{\\text{hasznos bitek}}{\\text{bit/karakter}}$

**Behelyettesítés:** $\\dfrac{140\\cdot8}{16}=\\dfrac{1120}{16}$

**Számolva:** $70$ karakter. A $160$ karakter ebbe nem fér bele.`,
      },
      {
        id: 'reszek',
        prompt: 'Hány SMS-be kerül az összefűzött üzenet?',
        hints: ['Egy rész a fejléc miatt csak $67$ karaktert visz.', '$\\left\\lceil\\dfrac{160}{67}\\right\\rceil$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: '$160/67\\approx2{,}39$-et lefelé kerekítetted. A maradék karaktereknek is kell egy rész: felfelé kerekíts.' },
          { when: { kind: 'number', value: 2.39, unit: '' }, msg: 'Részből csak egész van: $\\lceil2{,}39\\rceil=3$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez 7 bites karakterekkel lenne így ($1120/7=160$). Ékezetekkel egy SMS-be csak 70 karakter fér.' },
        ],
        explain: `**Képlet:** $\\text{részek}=\\left\\lceil\\dfrac{\\text{karakterek}}{67}\\right\\rceil$

**Behelyettesítés:** $\\left\\lceil\\dfrac{160}{67}\\right\\rceil=\\lceil2{,}39\\rceil$

**Számolva:** $3$ SMS. Összefűzéskor minden rész elején fejléc van, ezért nem $70$, hanem $67$ karakter fér egy részbe.`,
      },
    ],
    summary: `- Ékezetesen $1120/16=70$ karakter/SMS, összefűzve $67$/rész → $\\lceil160/67\\rceil=$ **3 SMS**.
- Ékezet nélkül (7 bit): $1120/7=160$ karakter, **1 SMS** lenne.
- **Csapda:** felfelé kerekíts; összefűzéskor a fejléc miatt csak 67 karakter/rész.`,
  },
]
