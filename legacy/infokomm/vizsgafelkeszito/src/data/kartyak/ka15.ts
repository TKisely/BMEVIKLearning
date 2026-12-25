import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 15. téma (K111–K118): Elmélet: hallás, látás, beszéd

export const tasks: Task[] = [
  {
    id: 'ka_111',
    exam: 'K 111',
    topic: 'ka15',
    title: 'A phon és az izofonok',
    statement: `A fül érzékenysége függ a hang frekvenciájától.

**Kérdés:** Mi a phon, és miért van rá szükség a decibel mellett?`,
    start: `A dB SPL csak a fizikai hangnyomást méri, a fül viszont nem minden frekvencián egyformán érzékeny. A phon egy **hangossági** szint, amely egy referenciahanghoz mér. Gondold végig: mi a referencia, és mit kötnek össze az egyforma hangosságú görbék.`,
    steps: [
      {
        id: 'def',
        prompt: 'Mi a phon definíciója?',
        hints: ['A referencia egy adott frekvenciájú szinusz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Ahány dB-es az ugyanolyan hangos 1 kHz-es szinusz', correct: true },
            { text: 'A hangnyomásszint dB-ben, bármely frekvencián', why: 'Ez a dB SPL. A phon a **hallott** hangosság, egy 1 kHz-es referenciához mérve.' },
            { text: 'Ahány dB-es az ugyanolyan hangos 100 Hz-es szinusz', why: 'A referencia az 1 kHz-es szinusz, nem 100 Hz.' },
            { text: 'A hallásküszöb feletti hangnyomás pascalban', why: 'A phon szintmérték (dB-alapú), nem nyomás.' },
          ],
        },
        explain: 'Egy hang annyi phon, ahány dB-es az az $1\\ \\mathrm{kHz}$-es szinusz, amelyet ugyanolyan hangosnak hallunk. $1\\ \\mathrm{kHz}$-en ezért a phon számértéke egyenlő a dB SPL-lel.',
      },
      {
        id: 'izofon',
        prompt: 'Hogy hívják az egyforma hangosságú pontokat összekötő görbéket? (egy szó)',
        hints: ['Görögül „egyenlő hang”; Fletcher–Munson-görbéknek is nevezik.'],
        expected: { kind: 'term', accept: ['izofon', 'izofonok', 'izofon görbe', 'Fletcher-Munson', 'Fletcher-Munson görbe', 'egyenlő hangosságú görbe'] },
        explain: 'Az **izofonok** (Fletcher–Munson-görbék) az egyforma hangosságú pontokat kötik össze. A hallásküszöb a 0 phonos izofon.',
      },
      {
        id: 'szam',
        prompt: 'Egy 1 kHz-es szinusz hangnyomásszintje 60 dB SPL. Hány phon?',
        hints: ['1 kHz a referencia.'],
        expected: { kind: 'number', value: 60, unit: 'phon', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0, unit: 'phon' }, msg: 'A 0 phon a hallásküszöb. 1 kHz-en a phon számértéke éppen a dB SPL.' }],
        explain: '1 kHz-en a phon számértéke egyenlő a dB SPL-lel: **60 phon**. Más frekvencián ez nem igaz: mély hangnál ugyanakkora dB halkabbnak hangzik.',
      },
      {
        id: 'miert',
        prompt: 'Miért kell a phon a decibel mellett?',
        hints: ['Ugyanakkora hangnyomásszint mély hangnál ugyanolyan hangos-e, mint 1–4 kHz-en?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A fül érzékenysége frekvenciafüggő, a dB ezt nem követi', correct: true },
            { text: 'A dB nem logaritmikus, a phon igen', why: 'Mindkettő logaritmikus szint. A különbség, hogy a phon a fül frekvenciafüggését is figyelembe veszi.' },
            { text: 'A phon a teljesítményt, a dB a feszültséget méri', why: 'A dB itt hangnyomásszint; a phon hallott hangosság, nem teljesítmény.' },
            { text: 'A phon lineáris skálán méri a hangosságot', why: 'A phon dB-alapú (logaritmikus) szint; a lényeg a frekvenciafüggés.' },
          ],
        },
        explain: 'Ugyanakkora hangnyomásszint mély vagy nagyon magas hangnál halkabbnak hangzik, mint $1\\ldots4\\ \\mathrm{kHz}$ körül. A dB csak a fizikai szintet méri, a phon a hallott hangosságot.',
      },
    ],
    summary: `- **phon:** ahány dB-es az ugyanolyan hangos 1 kHz-es szinusz; 1 kHz-en phon = dB SPL
- **izofonok** (Fletcher–Munson): egyforma hangosságú görbék; hallásküszöb = 0 phon

**Csapda:** a phon nem dB SPL más frekvenciákon.`,
    source: 'hallás-látás tétel, Tankönyv 8. fejezet',
  },
  {
    id: 'ka_112',
    exam: 'K 112',
    topic: 'ka15',
    title: 'A loudness kapcsoló',
    statement: `Sok erősítőn van loudness kapcsoló, amelyet halk zenehallgatáskor kapcsolnak be.

**Kérdés:** Mi a hallási oka annak, hogy szükség van rá, és mit csinál a kapcsoló?`,
    start: `Idézd fel az izofonokat: hogyan változik az alakjuk, ha a hangerő kicsi? Ebből következik, hogy halkan melyik frekvenciatartomány „tűnik el” arányaiban, és ezt kell a kapcsolónak pótolnia.`,
    steps: [
      {
        id: 'ok',
        prompt: 'Mi a hallási ok?',
        hints: ['Hogyan néznek ki az izofonok halk szinten a nagy szinthez képest?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Halkan a fül a mélyekre még kevésbé érzékeny', correct: true },
            { text: 'Halkan a fül a középső hangokra érzéketlen', why: 'A fül 2–4 kHz körül mindig a legérzékenyebb. Halkan a **mélyek** (és a nagyon magasak) vesznek el.' },
            { text: 'Az izofonok halkan laposabbak', why: 'Fordítva: halk szinten az izofonok **meredekebbek**.' },
            { text: 'Az erősítő halkan torzít', why: 'Nem az erősítő, hanem a hallás az ok: az izofonok halkan meredekebbek.' },
          ],
        },
        explain: 'Az izofonok halk szinten meredekebbek: halkan a fül a mély (és a nagyon magas) hangokra még kevésbé érzékeny, mint hangosan. Halkra véve a zenét a mélyek arányosan jobban eltűnnek, a hangzás vékony lesz.',
      },
      {
        id: 'mit',
        prompt: 'Mit csinál a loudness kapcsoló?',
        hints: ['Azt kell pótolni, ami halkan arányaiban elveszett.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Halk hangerőnél kiemeli a mélyeket (és a magasakat)', correct: true },
            { text: 'Halk hangerőnél kiemeli a középső frekvenciákat', why: 'A közép (2–4 kHz) halkan is jól hallható. A mélyek és a magasak vesznek el arányaiban.' },
            { text: 'Minden frekvenciát egyformán felerősít', why: 'Az csak hangerő-növelés lenne. A loudness frekvenciafüggő kiemelés.' },
            { text: 'Levágja a mélyeket, hogy tisztább legyen', why: 'Éppen fordítva: a halkan elvesző mélyeket kell kiemelni.' },
          ],
        },
        explain: 'A loudness halk hangerőnél kiemeli a mélyeket (és a magasakat), hogy az arányok olyanok maradjanak, mint hangosan.',
      },
      {
        id: 'erzekeny',
        prompt: 'Melyik tartományban a legérzékenyebb a fül?',
        hints: ['Ez a beszéd érthetőségéhez fontos tartomány.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '2–4 kHz körül', correct: true },
            { text: '50–200 Hz körül', why: 'A mélyekre a fül kevésbé érzékeny; ezért kell a loudness.' },
            { text: '15–20 kHz körül', why: 'A hallás felső határa felé az érzékenység erősen csökken.' },
            { text: 'Minden frekvencián egyformán', why: 'Ha így lenne, nem kellene phon, izofon és loudness sem.' },
          ],
        },
        explain: 'A fül $2\\ldots4\\ \\mathrm{kHz}$ körül a legérzékenyebb; ez a beszéd érthetőségéhez fontos tartomány.',
      },
    ],
    summary: `- Ok: halk szinten az izofonok meredekebbek, a mélyek arányosan jobban elvesznek.
- Loudness: halkan kiemeli a mélyeket (és a magasakat).
- Legérzékenyebb tartomány: 2–4 kHz.`,
    source: 'hallás-látás tétel',
  },
  {
    id: 'ka_113',
    exam: 'K 113',
    topic: 'ka15',
    title: 'Elfedés és hangtömörítés',
    statement: `A hangtömörítők (például az MP3) a hallás egyik tulajdonságát, az elfedést használják ki.

**Kérdés:** Mi az elfedés, milyen fajtái vannak, és hogyan épít rá a tömörítés?`,
    start: `Az elfedésnél egy erős hang miatt egy halkabbat nem hallunk. Két dimenzióban történhet: a frekvenciatengelyen (a szomszédos frekvenciákon) és az időtengelyen (az erős hang előtt és után). Ebből következik, mit hagyhat el a kódoló.`,
    steps: [
      {
        id: 'fajtak',
        prompt: 'Sorold fel az elfedés két fajtáját!',
        hints: ['Az egyik a frekvenciatengelyen, a másik az időtengelyen hat.'],
        expected: {
          kind: 'set',
          items: [
            ['frekvenciabeli', 'frekvencia', 'frekvenciaelfedés', 'frekvenciabeli elfedés', 'szimultán', 'egyidejű'],
            ['időbeli', 'idő', 'időbeli elfedés', 'temporális'],
          ],
        },
        explain: '**Frekvenciabeli:** egy erős hang megemeli a környező frekvenciákon a hallásküszöböt, a halk szomszédot nem halljuk. **Időbeli:** az erős hang előtt és után rövid ideig a halk hangok elvesznek.',
      },
      {
        id: 'uto',
        prompt: 'Egy erős hang után kb. meddig nem halljuk a halk hangokat (utóelfedés)?',
        hints: ['Nagyságrendileg tized másodperc; az előelfedés ennél jóval rövidebb (5–20 ms).'],
        expected: { kind: 'number', value: 100, unit: 'ms', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'ms' }, msg: 'Az 5–20 ms az **elő**elfedés (az erős hang előtt). Az utóelfedés hosszabb, kb. 100 ms.' }],
        explain: 'Utóelfedés: kb. $100\\ \\mathrm{ms}$ az erős hang után; előelfedés: $5\\ldots20\\ \\mathrm{ms}$ előtte.',
      },
      {
        id: 'hasznalat',
        prompt: 'Hogyan épít erre a hangtömörítő (MP3, AAC)?',
        hints: ['Mit érdemes kódolni abból, amit úgysem hallunk?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A nem hallható összetevőket nem kódolja', correct: true },
            { text: 'Az elfedett hangokat felerősíti', why: 'Fordítva: amit úgysem hallunk, azt el lehet hagyni, ez spórol bitet.' },
            { text: 'Veszteségmentesen kódol, Huffman-kóddal', why: 'Az elfedésre építő tömörítés **veszteséges**: a nem hallható részt eldobja.' },
            { text: 'Csökkenti a mintavételi frekvenciát 4 kHz-re', why: 'Az nem az elfedést használja ki, és elvesztené a hallható magasakat is.' },
          ],
        },
        explain: 'A hangtömörítők (MP3, AAC) a nem hallható (elfedett) összetevőket nem kódolják, így sok bitet spórolnak.',
      },
    ],
    summary: `- Frekvenciabeli elfedés: erős hang megemeli a környező küszöböt.
- Időbeli: utóelfedés kb. 100 ms, előelfedés 5–20 ms.
- MP3/AAC: az elfedett összetevőket nem kódolja.`,
    source: 'hallás-látás tétel, Koma ea08',
  },
  {
    id: 'ka_114',
    exam: 'K 114',
    topic: 'ka15',
    title: 'Pálcikák és csapok',
    statement: `A szem ideghártyáján kétféle fényérzékelő sejt van, a pálcikák és a csapok.

**Kérdés:** Miben különbözik a két sejtfajta, és mi következik ebből a színes képátvitelre?`,
    start: `Gondold végig mindkét sejtfajtára: mit érzékel (világosság vagy szín), mennyire érzékeny, mikor dolgozik (nappal vagy sötétben). A csapfajták száma adja a színes képátvitel alapját.`,
    steps: [
      {
        id: 'szin',
        prompt: 'Melyik sejtfajta érzékeli a színt? (egy szó)',
        hints: ['Sötétben minden szürke: a sötétben dolgozó sejt színt nem lát.'],
        expected: { kind: 'term', accept: ['csap', 'csapok', 'csapsejt', 'csapsejtek', 'cone'] },
        mistakes: [{ when: { kind: 'term', accept: ['pálcika', 'pálcikák', 'pálcikasejt'] }, msg: 'A pálcikák a világosságot érzékelik, nagyon érzékenyek, sötétben dolgoznak, de színt nem látnak.' }],
        explain: 'A **csapok** érzékelik a színt, világosban dolgoznak. A pálcikák a világosságot, nagyon érzékenyek, sötétben dolgoznak, színt nem látnak: ezért sötétben minden szürke.',
      },
      {
        id: 'harom',
        prompt: 'Hányféle csap van?',
        hints: ['Ezért elég ennyi alapszín a színes képhez.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: 'A csapok háromfélék (vörös, zöld, kék tartomány); a pálcikát nem számoljuk a színérzékelők közé.' }],
        explain: 'Háromféle csap van: vörös, zöld és kék tartományra érzékeny. Ezért elég három alapszín a színes képhez: a három csapfajtát kell gerjeszteni.',
      },
      {
        id: 'nm',
        prompt: 'Nappal melyik hullámhosszon a legérzékenyebb a szem?',
        hints: ['Zöld szín; sötétben ez a kék felé tolódik.'],
        expected: { kind: 'number', value: 555, unit: 'nm', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 450, unit: 'nm' }, msg: 'Ez a kék tartomány. Nappal a szem a zöldben (555 nm) a legérzékenyebb; csak sötétben tolódik a kék felé.' }],
        explain: 'Nappal a szem $555\\ \\mathrm{nm}$-en (zöld) a legérzékenyebb; sötétben (pálcikás látás) a maximum a kék felé tolódik.',
      },
    ],
    summary: `| | pálcika | csap |
|---|---|---|
| érzékel | világosság | szín (3 fajta: R, G, B) |
| érzékenység | nagy | kisebb |
| mikor | sötétben | világosban |

Nappal 555 nm (zöld) a legérzékenyebb. Következmény: három alapszín elég.`,
    source: 'hallás-látás tétel, Tankönyv 8. fejezet',
  },
  {
    id: 'ka_115',
    exam: 'K 115',
    topic: 'ka15',
    title: 'Metamer színek',
    statement: `Két fényforrás spektruma különbözik, a szem mégis egyformának látja a színüket.

**Kérdés:** Hogyan nevezzük az ilyen színeket, mi az oka, és hogyan használja ki ezt a képátvitel?`,
    start: `A szem nem a teljes spektrumot méri, csak annyi számot, ahányféle csap van. Ha két különböző spektrum ugyanazokat a számokat adja, a szem nem tudja megkülönböztetni őket. Ebből következik, hogyan lehet a képernyőn „utánozni” egy valódi színt.`,
    steps: [
      {
        id: 'nev',
        prompt: 'Hogyan nevezzük az ilyen színeket?',
        hints: ['Görög eredetű szó, kémiából is ismerős (azonos összetétel, más szerkezet).'],
        expected: { kind: 'term', accept: ['metamer', 'metamer színek', 'metamerek', 'metameria'] },
        explain: '**Metamer színek:** különböző spektrumú fények, amelyeket a szem mégis azonos színűnek lát.',
      },
      {
        id: 'ok',
        prompt: 'Mi az oka?',
        hints: ['Hány számot mér a szem a teljes spektrumból?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak háromféle csap van, a szem három számot mér', correct: true },
            { text: 'A szem a teljes spektrumot átlagolja egy számmá', why: 'Egy szám csak világosságot adna, színt nem. A három csapfajta három számot mér.' },
            { text: 'A két fény spektruma valójában egyforma', why: 'A spektrumok különböznek; csak a három csapra adott inger egyezik.' },
            { text: 'A pálcikák elfedik a színkülönbséget', why: 'A színt a csapok érzékelik; a pálcikák nem játszanak szerepet a metameriában.' },
          ],
        },
        explain: 'A szemben csak háromféle csap van, a teljes spektrumból csak három számot mér. Ha két fény ugyanazt a három ingert adja, egyformának látjuk.',
      },
      {
        id: 'hasznalat',
        prompt: 'Hogyan használja ki ezt a színes TV és a monitor?',
        hints: ['Hány alapszín kell, és melyek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'R, G, B keverékével ugyanazt az érzetet kelti', correct: true },
            { text: 'Folytonos spektrumot sugároz minden pixelből', why: 'Éppen ez nem kell: a metameria miatt elég három alapszín.' },
            { text: 'Csak a világosságot viszi át, a színt a szem pótolja', why: 'A szem nem pótolja a színt; a színinformációt három alapszínnel (vagy színkülönbségi jellel) át kell vinni.' },
          ],
        },
        explain: 'A színes TV és a monitor $R$, $G$, $B$ keverékével ugyanazt az érzetet kelti, mint a valódi, folytonos spektrumú szín.',
      },
    ],
    summary: `- **Metamer színek:** más spektrum, azonos színérzet.
- Ok: háromféle csap, három szám.
- Képátvitel: R, G, B keverékkel ugyanaz az érzet.`,
    source: 'Tankönyv 8.10. feladat',
  },
  {
    id: 'ka_116',
    exam: 'K 116',
    topic: 'ka15',
    title: 'Mozgókép: mozgásérzet, villogás, váltott soros letapogatás',
    statement: `A mozgókép egymás után vetített állóképekből áll.

**Kérdés:** Hány kép/s kell a mozgás érzetéhez, mekkora képváltás kell a villogásmentességhez, és mire jó a váltott soros letapogatás?`,
    start: `Két különböző határ van: a **mozgásérzethez** kevesebb kép is elég, a **villogásmentességhez** nagyobb képváltási frekvencia kell (fúziós frekvencia). A váltott soros letapogatás a kettő közti ellentmondást oldja fel: a szem a félképek frekvenciáját látja, a sávszélesség a teljes képekét követi.`,
    steps: [
      {
        id: 'mozgas',
        prompt: 'Kb. hány kép/s-tól keletkezik mozgásérzet?',
        hints: ['A határ valahol 16 és 20 kép/s között van.'],
        expected: { kind: 'number', value: 18, unit: 'kép/s', tol: 0.12 },
        mistakes: [{ when: { kind: 'number', value: 50, unit: 'kép/s' }, msg: 'Az 50 Hz a villogásmentesség határa. A mozgásérzethez kevesebb, kb. 16–20 kép/s elég.' }],
        explain: 'Mozgásérzet: kb. $16\\ldots20$ kép/s-tól.',
      },
      {
        id: 'villogas',
        prompt: 'Mi kell a villogásmentességhez?',
        hints: ['A fúziós frekvencia felett már nem látjuk a villogást.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kb. 50–60 Hz-es képváltás (világos képnél több)', correct: true },
            { text: 'Kb. 16–20 Hz-es képváltás', why: 'Ez a mozgásérzet határa; ennyinél a kép még erősen villog.' },
            { text: 'Kb. 25 Hz-es képváltás, sötét képnél több', why: 'A 25 kép/s villog. És fordítva: **világosabb** képnél kell nagyobb frekvencia.' },
            { text: 'Kb. 200 Hz felett, különben mindig villog', why: 'A fúziós frekvencia kb. 50–60 Hz; ennyi elég.' },
          ],
        },
        explain: 'Villogásmentesség: a fúziós frekvencia felett, kb. $50\\ldots60\\ \\mathrm{Hz}$-től; világosabb képnél nagyobb kell.',
      },
      {
        id: 'interlace',
        prompt: 'Váltott soros letapogatás 50 félkép/s-mal: hány teljes kép/s sávszélessége kell?',
        hints: ['Egy félkép a páros vagy a páratlan sorokat tartalmazza.', '$\\dfrac{50\\ \\text{félkép/s}}{2}$.'],
        expected: { kind: 'number', value: 25, unit: 'kép/s', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 100, unit: 'kép/s' }, msg: 'Nem szorozni, hanem osztani kell: két félkép ad ki egy teljes képet.' }],
        explain: `**Képlet:** teljes kép/s $=\\dfrac{\\text{félkép/s}}{2}$

**Behelyettesítés:** $\\dfrac{50\\ \\text{félkép/s}}{2}$

**Számolva:** $25$ teljes kép/s

A szem 50 Hz-et lát, ezért nem villog, a sávszélesség viszont csak 25 teljes képhez kell.`,
      },
    ],
    summary: `| | érték |
|---|---|
| mozgásérzet | 16–20 kép/s |
| villogásmentesség | 50–60 Hz (világosabb képnél több) |
| interlace | 50 félkép/s = 25 teljes kép/s sávszélessége |

**Csapda:** a mozgásérzet és a villogásmentesség két külön határ.`,
    source: '02 régi vizsgák 9., Tankönyv 8.10.',
  },
  {
    id: 'ka_117',
    exam: 'K 117',
    topic: 'ka15',
    title: 'Miért elég két színkülönbségi jel?',
    statement: `A TV a világosságjelet ($Y=0{,}3R+0{,}59G+0{,}11B$) és két színkülönbségi jelet visz át, a harmadikat nem.

**Kérdés:** Miért elég két színkülönbségi jel, és miért éppen az $R-Y$ és a $B-Y$?`,
    start: `Írd fel a három színkülönbségi jel súlyozott összegét az $Y$ együtthatóival: kiderül, hogy mindig nulla, tehát a harmadik a másik kettőből számolható. Ezután fejezd ki $G-Y$-t, és nézd meg, mekkora együtthatók jönnek ki.`,
    steps: [
      {
        id: 'osszeg',
        prompt: 'Mennyi a $0{,}3(R-Y)+0{,}59(G-Y)+0{,}11(B-Y)$ súlyozott összeg?',
        hints: ['Bontsd fel: $0{,}3R+0{,}59G+0{,}11B-(0{,}3+0{,}59+0{,}11)Y$.', 'Az első rész $Y$, a súlyok összege 1.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'A súlyok összege 1, de a kifejezés $Y-1\\cdot Y$.' }],
        explain: `$$0{,}3(R-Y)+0{,}59(G-Y)+0{,}11(B-Y)=Y-Y=0$$
Ezért a harmadik színkülönbségi jel a másik kettőből kiszámolható.`,
      },
      {
        id: 'elhagyott',
        prompt: 'Melyik színkülönbségi jelet hagyják el?',
        hints: ['Annak kiszámolásakor osztunk a legnagyobb együtthatóval.'],
        expected: { kind: 'term', accept: ['G-Y', 'GY', 'G - Y', 'zöld'] },
        mistakes: [
          { when: { kind: 'term', accept: ['R-Y'] }, msg: 'Az $R-Y$-t átviszik. Ha ezt kellene visszaszámolni, $0{,}3$-del osztanánk, nagy együtthatók, nagy zaj.' },
          { when: { kind: 'term', accept: ['B-Y'] }, msg: 'A $B-Y$-t átviszik. Visszaszámolásához $0{,}11$-gyel kellene osztani: nagyon nagy együtthatók, nagy zaj.' },
        ],
        explain: 'A **$G-Y$**-t hagyják el: $G-Y=-\\frac{0{,}3}{0{,}59}(R-Y)-\\frac{0{,}11}{0{,}59}(B-Y)$.',
      },
      {
        id: 'egyutthato',
        prompt: 'Mekkora az $(R-Y)$ együtthatója a $G-Y$ kifejezésében? (előjellel)',
        hints: ['$G-Y=-\\frac{0{,}3}{0{,}59}(R-Y)-\\frac{0{,}11}{0{,}59}(B-Y)$.'],
        expected: { kind: 'number', value: -0.5085, unit: '' },
        mistakes: [
          { when: { kind: 'number', value: 0.5085, unit: '' }, msg: 'Elmaradt a negatív előjel: a nullára rendezésből $-0{,}3/0{,}59$ jön.' },
          { when: { kind: 'number', value: -1.967, unit: '' }, msg: 'Fordítva osztottál: $-0{,}3/0{,}59$, nem $-0{,}59/0{,}3$.' },
        ],
        explain: `**Képlet:** $-\\dfrac{0{,}3}{0{,}59}$

**Számolva:** $\\approx-0{,}51$

Az együtthatók abszolút értéke 1 alatti, ezért a visszaállított $G-Y$ zaja kicsi. Ha $R-Y$-t vagy $B-Y$-t hagynák el, $0{,}3$-del vagy $0{,}11$-gyel kellene osztani.`,
      },
    ],
    summary: `- A súlyozott összeg mindig 0, ezért két színkülönbségi jel elég.
- A $G-Y$-t hagyják el: kis együtthatók ($-0{,}51$ és $-0{,}19$), kis zaj.
- Szürke képnél $R=G=B$, mindkét színkülönbségi jel nulla.`,
    source: 'Marosi 2016 mg9_7',
  },
  {
    id: 'ka_118',
    exam: 'K 118',
    topic: 'ka15',
    title: 'Telefonbeszéd: 8 kHz és 64 kbit/s',
    statement: `A digitális telefonhálózat a beszédet $8\\,\\mathrm{kHz}$-cel mintavételezi, és csatornánként $64\\,\\mathrm{kbit/s}$-os jelet visz.

**Kérdés:** Honnan jön a $8\\,\\mathrm{kHz}$-es mintavételi frekvencia és a $64\\,\\mathrm{kbit/s}$?`,
    start: `Indulj a telefonos beszédsávból: mekkora sávkorlát kell az érthetőséghez? Ebből Nyquist szerint a mintavételi frekvencia, abból pedig a mintánkénti bitszámmal a bitsebesség. A végén vesd össze a GSM beszédkódolójával.`,
    steps: [
      {
        id: 'sav',
        prompt: 'Mekkora a telefonos beszédsáv?',
        hints: ['Az érthetőséghez elég sáv, kb. 0,3 és 3,4 kHz között.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kb. 300–3400 Hz', correct: true },
            { text: 'Kb. 20–20 000 Hz', why: 'Ez a teljes hallható tartomány (Hi-Fi). A telefon csak az érthetőséghez szükséges sávot viszi.' },
            { text: 'Kb. 50–7000 Hz', why: 'Ez a szélessávú (HD voice) beszéd sávja, nem a hagyományos telefoné.' },
            { text: 'Kb. 0–8000 Hz', why: 'A 8 kHz a mintavételi frekvencia, nem a beszédsáv.' },
          ],
        },
        explain: 'A telefonos beszédsáv kb. $300\\ldots3400\\ \\mathrm{Hz}$. Ez az érthetőséghez elég; a sávkorlát $B=4\\ \\mathrm{kHz}$ (tartalékkal).',
      },
      {
        id: 'fs',
        prompt: 'Mekkora a mintavételi frekvencia $B=4$ kHz-es sávkorláthoz?',
        hints: ['Nyquist: $f_s\\ge2B$.', '$2\\cdot4\\ \\mathrm{kHz}$.'],
        expected: { kind: 'number', value: 8, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Ez maga a sávkorlát. Nyquist szerint legalább kétszerese kell.' },
          { when: { kind: 'number', value: 6.8, unit: 'kHz' }, msg: 'Ez $2\\cdot3{,}4$ kHz, az elméleti minimum. A gyakorlatban a $B=4$ kHz-es sávkorláttal számolnak (szűrőtartalék).' },
        ],
        explain: '**Képlet:** $f_s\\ge2B$. **Behelyettesítés:** $2\\cdot4\\ \\mathrm{kHz}$. **Számolva:** $f_s=8\\ \\mathrm{kHz}$.',
      },
      {
        id: 'Rb',
        prompt: 'Mekkora a bitsebesség $b=8$ bit/minta mellett?',
        hints: ['$R_b=f_s\\cdot b$.', '$8000\\ \\tfrac{\\text{minta}}{\\mathrm s}\\cdot8\\ \\text{bit}$.'],
        expected: { kind: 'number', value: 64, unit: 'kbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'kbit/s' }, msg: 'Elmaradt a szorzás a mintánkénti 8 bittel.' },
          { when: { kind: 'number', value: 32, unit: 'kbit/s' }, msg: '$4$ kHz-cel szoroztál; a mintavételi frekvencia 8 kHz.' },
        ],
        explain: `**Képlet:** $R_b=f_s\\cdot b$

**Behelyettesítés:** $8000\\ \\tfrac{\\text{minta}}{\\mathrm s}\\cdot8\\ \\text{bit}$

**Számolva:** $R_b=64\\ \\mathrm{kbit/s}$ (G.711, PCM, logaritmikus kvantálással)`,
      },
      {
        id: 'gsm',
        prompt: 'GSM-ben a beszédkódoló 20 ms-onként 260 bitet ad. Mekkora a bitsebesség?',
        hints: ['$R_b=\\dfrac{260\\ \\mathrm{bit}}{20\\ \\mathrm{ms}}$.'],
        expected: { kind: 'number', value: 13, unit: 'kbit/s', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 5.2, unit: 'kbit/s' }, msg: 'Ez $260\\cdot20$: szoroztál, és a 20 ms nem 20 keret/s. Másodpercenként $1/0{,}02\\ \\mathrm s=50$ keret van: $260\\cdot50=13\\,000$ bit/s.' }],
        explain: `**Képlet:** $R_b=\\dfrac{\\text{bit/keret}}{\\text{keretidő}}$

**Behelyettesítés:** $\\dfrac{260\\ \\mathrm{bit}}{20\\ \\mathrm{ms}}$

**Számolva:** $13\\ \\mathrm{kbit/s}$. Ez jóval kevesebb a 64 kbit/s-nál, mert a beszéd jól jósolható.`,
      },
    ],
    summary: `| | érték |
|---|---|
| beszédsáv | 300–3400 Hz, $B=4$ kHz |
| $f_s=2B$ | 8 kHz |
| $R_b=f_s\\cdot8$ bit | 64 kbit/s (G.711) |
| GSM | $260\\ \\mathrm{bit}/20\\ \\mathrm{ms}=13$ kbit/s |

**Csapda:** a 8 kHz a mintavételi frekvencia, nem a beszédsáv.`,
    source: 'Tankönyv 2. fejezet, összefoglaló 01 §9 és §11',
  },
]
