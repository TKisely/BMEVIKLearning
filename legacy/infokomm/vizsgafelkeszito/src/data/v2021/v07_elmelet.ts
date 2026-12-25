import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f07_elmelet.tex (számok: Vizsgak_2021/szamitas/f07_elmelet.py)
// 2021-es Moodle-vizsgák elméleti feladatai: K10 (látás, zöld lámpa), K28 (GSM), K31 (FM-sztereó).
// Tárgyi konvenciók: GSM 900: 124 vivő (névlegesen 125), vivőnként 8 időrés; FM-sztereó: M 0,05…15 kHz, pilot 19 kHz, S 23–53 kHz, RDS 57 kHz.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K10
  {
    id: 'v21_K10',
    exam: '2021/K10',
    topic: 'v21_elmelet',
    title: 'Zöld lámpa a kórházban (luminancia, megtakarítás)',
    statement: `Rezsifelügyelőnk legújabb ötlete: a kórházakban világításra fordított energia tekintélyes hányada megtakarítható lenne, ha a (lényegében) fehér fényt szolgáltató fényforrások helyett mindenütt zöld fényű lámpákat használnánk.

- a) Az $Y=0{,}3R+0{,}59G+0{,}11B$ világossági összefüggés alapján ($R$, $G$, $B$ a vörös, zöld és kék összetevő mennyisége, 0 és 1 között) magyarázza meg, miféle fiziológiai alapja van az ötletnek!
- b) Számítsa ki, hány százalékkal kevesebb villamos teljesítményt venne fel a világítás a zöld lámpákkal, ha a fehér fény az $R=G=B=1$ keverék; a zöld lámpa csak zöld összetevőt sugároz ($R=B=0$), és **ugyanakkora világosságot** ($Y$) kell adnia, mint a fehérnek; és az alapszínek előállításának hatásfoka egyforma (egységnyi $R$, $G$ vagy $B$ ugyanannyi villamos teljesítménybe kerül)!
- c) Milyen bizonytalansági tényezői vannak ennek a számításnak?

**Eltérés az eredeti (2021-es) szövegtől:**
- b) Az eredeti („hány százalék lenne a megtakarítás”) nem adta meg a számítás alapját, és a feltevéstől függően más szám jön ki: ha csak elhagyjuk a vöröst és a kéket, 66,7 % (de sötétebb lesz); a világosság vesztesége 41 %; azonos világosságnál 43,5 %. Pontosítva: kimondtuk a három feltételt (fehér $=R=G=B=1$, azonos $Y$, egyforma hatásfok). Ugyanígy számol a tárgy „Színösszegzés, láthatóság” gyakorlófeladata is.
- a) Az $R$, $G$, $B$ jelentése hiányzott; pontosítva: az összetevők mennyisége 0 és 1 között.
- A végeredmény nem változott (43,5 %), de most a feladatszövegből következik, nem a megoldó feltevéséből.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K10), pontosítva',
    start: `Az $Y$ képlet súlyai azt mutatják, mennyi **világosságérzetet** ad egységnyi vörös, zöld és kék. Az a)-hoz azt gondold végig, melyik súly a legnagyobb, és miért.

A b)-hez a feladat három feltételét használd: a zöld lámpa **ugyanakkora világosságot** ($Y=1$) adjon, mint a fehér ($R=G=B=1$), és egységnyi $R$, $G$, $B$ ugyanannyi villamos teljesítménybe kerüljön. Számold ki a fehér teljesítményét, utána azt, mennyi zöld kell ugyanahhoz az $Y$-hoz, végül a kettő arányából a megtakarítást.

A c)-nél azt nézd meg, melyik feltétel mennyire igaz a valóságban.`,
    steps: [
      {
        id: 'a_fiz',
        prompt: 'a) Mi az ötlet fiziológiai alapja?',
        hints: ['Hasonlítsd össze a három súlyt: 0,3; 0,59; 0,11.', 'A nappali látás spektrális érzékenységi görbéjének ($V(\\lambda)$) hol van a maximuma?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A szem (nappali látás) a zöldre a legérzékenyebb: egységnyi zöld adja a legtöbb világosságot (súlya 0,59).', correct: true },
            { text: 'A zöld fény fotonjai nagyobb energiájúak, ezért kevesebb kell belőlük.', why: 'A foton energiája a kék felé nő, nem a zöldnél a legnagyobb. Az ötlet a **szem érzékenységén** alapul: $V(\\lambda)$ maximuma 555 nm-en, a sárgászöldben van.' },
            { text: 'A zöld lámpák hatásfoka eleve jobb, mint a fehéreké.', why: 'Ez technikai, nem fiziológiai érv, és nem is általánosan igaz. Éppen a hatásfokok eltérése a számítás egyik **bizonytalansága** (c).' },
            { text: 'A szem a kékre a legérzékenyebb, ezért a fehérből a kéket kellene elhagyni.', why: 'A kék súlya a legkisebb (0,11): egységnyi kék adja a **legkevesebb** világosságot. A legnagyobb súly a zöldé (0,59).' },
          ],
        },
        explain: 'A retina csapjainak együttes érzékenysége ($V(\\lambda)$) 555 nm-en, a sárgászöldben a legnagyobb. Az $Y$ súlyai ezt tükrözik: egységnyi zöld 0,59, vörös 0,3, kék csak 0,11 világosságot ad. Ugyanaz a világosság tehát zöld fénnyel kisebb teljesítményből jön ki.',
      },
      {
        id: 'b_pf',
        prompt: 'b) Hány egység a fehér lámpa teljesítménye ($R=G=B=1$, csatornánként egységnyi teljesítmény)? És mennyi a világossága?',
        placeholder: 'egység',
        hints: ['A fehér a három alapszín egyforma keveréke.', '$P_f=R+G+B$', '$P_f=1+1+1$; közben $Y=0{,}3+0{,}59+0{,}11$.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a fehér **világossága** ($Y=0{,}3+0{,}59+0{,}11=1$). A teljesítmény a három csatorna összege: $1+1+1$.' }],
        explain: `**Képlet:** $Y=0{,}3R+0{,}59G+0{,}11B$, $P_f=R+G+B$

**Behelyettesítés:** $R,G,B\\mapsto1$

**Számolva:** $Y=1{,}00$, $P_f=3$ egység. A fehér lámpa 3 egységnyi teljesítményből ad 1 egységnyi világosságot.`,
      },
      {
        id: 'b_g',
        prompt: 'b) Mekkora zöld intenzitás ($G\'$) kell, hogy a csak zöld lámpa ugyanakkora világosságot ($Y=1$) adjon?',
        hints: ['A zöld lámpában $R=B=0$, így $Y=0{,}59\\,G\'$.', '$G\'=Y/0{,}59$', '$G\'=1/0{,}59$'],
        expected: { kind: 'number', value: 1.695, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.59, unit: '' }, msg: 'Ez a $G=1$-es zöld **világossága**. Azonos világossághoz $0{,}59\\,G\'=1$, tehát $G\'=1/0{,}59$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: '$G=1$-gyel a világosság csak 0,59 lenne, a kórház sötétebb lesz. Azonos $Y$-hoz a zöldet $1/0{,}59$-szeresére kell növelni.' },
        ],
        explain: `**Képlet:** $G'=\\dfrac{Y}{0{,}59}$

**Behelyettesítés:** $Y\\mapsto1$

**Számolva:** $G'=1/0{,}59\\approx1{,}695$. A zöld lámpa teljesítménye tehát $P_z\\approx1{,}695$ egység.`,
      },
      {
        id: 'b_eta',
        prompt: 'b) Hány százalék a megtakarítás?',
        placeholder: '%',
        hints: ['A megtakarítás a fehér teljesítményéhez viszonyított különbség.', '$\\eta=1-P_z/P_f$', '$\\eta=1-1{,}695/3$'],
        expected: { kind: 'number', value: 43.5, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 41, unit: '%' }, msg: 'Ez $1-0{,}59$: ennyit **veszít a világosság**, ha csak a $G=1$ zöld marad. Azonos világosságnál $\\eta=1-\\dfrac{1/0{,}59}{3}$.' },
          { when: { kind: 'number', value: 66.7, unit: '%' }, msg: 'Ezt kapod, ha a fehérből csak elhagyod a vöröst és a kéket ($P=1$ a 3 helyett). Akkor viszont a világosság 0,59-re csökken. Azonos $Y$-hoz $G\'=1{,}695$ kell.' },
          { when: { kind: 'number', value: 56.5, unit: '%' }, msg: 'Ez a zöld lámpa teljesítménye a fehérhez képest ($1{,}695/3$). A megtakarítás ennek a kiegészítése: $1-0{,}565$.' },
        ],
        explain: `**Képlet:** $\\eta=1-\\dfrac{P_z}{P_f}$

**Behelyettesítés:** $P_z\\mapsto1{,}695$, $P_f\\mapsto3$

**Számolva:** $\\eta=1-0{,}565=0{,}435\\approx43{,}5\\,\\%$. Azonos világosság és egyforma csatornánkénti hatásfok mellett a világítási energia kb. 43,5 %-a megtakarítható.`,
      },
      {
        id: 'c_bizonytalan',
        prompt: 'c) Melyik felsorolás adja a számítás valódi bizonytalansági tényezőit?',
        hints: ['Nézd végig a b) feltételeit: egyforma hatásfok, $Y$ súlyai, „azonos világosság”.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Eltérő csatornahatásfok, TV-alapszínekre normált súlyok, szürkületi látás, elvesző színlátás.', correct: true },
            { text: 'Csak a súlyok kerekítése: több tizedesjeggyel a 43,5 % már pontos érték lenne.', why: 'A kerekítés elhanyagolható. A nagy bizonytalanság a **feltételekből** jön: a hatásfokok nem egyformák, és a súlyok a TV foszforaira vonatkoznak (a tárgy anyagán túli példa: HDTV-súlyokkal 53,4 % jönne ki).' },
            { text: 'A hálózati feszültség ingadozása, a lámpák öregedése és a környezet hőmérséklete.', why: 'Ezek minden lámpát egyformán érintenek, nem a zöld–fehér összehasonlítást. A becslés gyenge pontjai a hatásfok, a súlyok érvényessége, a látás állapota és a színvisszaadás.' },
            { text: 'Nincs bizonytalanság, mert az $Y$ képlet a szem pontos fizikai modellje.', why: 'Az $Y$ képlet a TV-technika közelítése a nappali látásra, adott alapszínekkel. Más alapszínekkel, gyenge fényben vagy más spektrumú lámpánál eltér.' },
          ],
        },
        explain: 'Bizonytalanságok: (1) egységnyi $R$, $G$, $B$ nem ugyanannyi teljesítménybe kerül; (2) a 0,3/0,59/0,11 a TV-alapszínekre és a referenciafehérre van normálva (a tárgy anyagán túli példa: HDTV-ben $0{,}2126/0{,}7152/0{,}0722$, ezzel 53,4 % jönne ki); (3) az $Y$ és a $V(\\lambda)$ 555 nm-es maximuma nappali látásra érvényes, szürkületben az érzékenység kb. 507 nm-re tolódik (a tárgy anyagán túl), az adaptáció is számít; (4) a világítás csak a fogyasztás része.',
      },
      {
        id: 'c_korhaz',
        prompt: 'c) Miért elfogadhatatlan a zöld világítás éppen kórházban, ha a számítás jó is lenne?',
        hints: ['Mit nem lehet látni egyszínű fényben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egyszínű fényben eltűnnek a színek, pedig a bőr és a vér színe diagnosztikai jel.', correct: true },
            { text: 'A zöld fény hosszabb távon ártalmas a szemre és a bőrre.', why: 'A zöld fény nem ártalmasabb a fehérnél. A gond az, hogy **eltűnnek a színek**: a színvisszaadás tönkremegy.' },
            { text: 'A zöld fény nem elég világos az olvasáshoz és az íráshoz.', why: 'Azonos $Y$-ra méreteztük, tehát világosságban egyforma. A baj a **színlátással** van.' },
          ],
        },
        explain: 'Az „azonos világosság” nem jelent azonos használhatóságot: zöld fényben a színvisszaadás tönkremegy. Kórházban a színek (bőr, vér, gyógyszerek) diagnosztikai információt hordoznak, és a betegek közérzetét is rontaná.',
      },
    ],
    summary: `- a) A szem a zöldre a legérzékenyebb ($V(\\lambda)$ maximuma 555 nm), ezért a zöld súlya a legnagyobb (0,59).
- b) Fehér: $P_f=3$, $Y=1$; zöld: $G'=1/0{,}59\\approx1{,}695$. **Megtakarítás ≈ 43,5 %** (a pontosított feladat feltételeivel: azonos világosság, egyforma csatornánkénti hatásfok).
- c) Eltérő hatásfokok, TV-alapszínekre normált súlyok, szürkületi látás, elvész a színvisszaadás (kórházban elfogadhatatlan).

**Csapda:** az $1-0{,}59=41\\,\\%$ és a $1-1/3=66{,}7\\,\\%$ nem azonos világosságot hasonlít össze.`,
  },

  // ------------------------------------------------------------------ K28
  {
    id: 'v21_K28',
    exam: '2021/K28',
    topic: 'v21_elmelet',
    title: 'GSM: VAD és komfortzaj, handover, duplex, FDMA+TDMA',
    statement: `Válaszolja meg az alábbi kérdéseket a GSM témakörből!

- i) Mi a lényege a GSM-ben a beszédaktivitás-érzékelésnek (Voice Activity Detection, VAD) és az ehhez tartozó szakaszos adásnak, milyen előnnyel jár, és a beszédszünetben melyik oldal (az adó vagy a vevő oldal) állítja elő és játssza be a *komfortzajt*, milyen információ alapján?
- ii) Mi a különbség a hívásátadás (*handover*) és a helyzetfrissítés (*location update*) között: mikor történik, mi váltja ki, és mi a célja?
- iii) Mit jelent, hogy a GSM 900 rendszer *full duplex*, illetve hogy *frekvencia-* és *időosztásos* többszörös hozzáférést is használ? Számszerűen is: mekkora a duplextávolság, hány vivő van, vivőnként hány időrés, és így összesen hány beszédcsatorna (vivő + időrés) van a sávban? Adatok: a felfelé irányú (mobil → bázisállomás) sáv 890–915 MHz, a lefelé irányú 935–960 MHz, a vivőtávolság 200 kHz, és a sáv szélén egy vivőnyi hely védősáv.

**Eltérés az eredeti (2021-es) szövegtől:**
- i) „melyik eszköz játssza be a komfortzajt”: a beszélgetés kétirányú, az eszköz irányonként más (lefelé a mobil, felfelé a hálózati oldal). Pontosítva: melyik **oldal**, és milyen információ alapján (a tárgy szerint: a vevő, a szünet elején átküldött zajjellemzők alapján). Az előnyt is kérdezzük, mert a tárgy a VAD-ot mindig az előnyeivel együtt tárgyalja.
- ii) Pontosítva, mire kell kitérni (mikor, kiváltó ok, cél).
- iii) A sávhatárok hiányoztak, és a tárgy anyagában sincsenek benne, így a duplextávolság csak fejből volt tudható. Pontosítva: a sávhatárokat, a vivőtávolságot és a védősávot megadtuk, és a számszerű részt kifejezetten kérdezzük. „Multiplexálás” helyett „többszörös hozzáférés” (FDMA, TDMA; a tárgyban FDM, TDM).
- Az eredmény nem változott (45 MHz, 124 vivő, 8 időrés, 992 csatorna); a számszerű rész eddig a kidolgozás kiegészítése volt, most a feladat része.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K28), pontosítva',
    start: `Elméleti kérdések, de a iii)-hoz számokat is érdemes mondani.

- i) Gondold végig, mi történik beszédszünetben az adó és a vevő oldalán, és miért kell a vevőnek valamit „hallania”.
- ii) A döntő kérdés: van-e folyamatban hívás.
- iii) A feladat adatai: felfelé 890–915 MHz, lefelé 935–960 MHz, 200 kHz-es vivők, egy vivőnyi védősáv; a tárgy szerint vivőnként 8 időrés. Ebből jön a duplextávolság, a vivők és a beszédcsatornák száma.`,
    steps: [
      {
        id: 'i_vad',
        prompt: 'i) Mi a VAD lényege a GSM-ben?',
        hints: ['Egy irányban a beszélgetés idejének nagy része csend.', 'Mit nem érdemes ilyenkor adni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Felismeri a beszédszünetet, és ilyenkor a DTX leállítja az adást: kisebb fogyasztás és interferencia.', correct: true },
            { text: 'A beszéd hangerejét szabályozza, hogy a vevő ne torzítson.', why: 'A VAD nem hangerő-szabályozó. Azt érzékeli, **van-e** beszéd; szünetben a DTX leállítja az adást.' },
            { text: 'Beszédszünetben a hálózat bontja a hívást, hogy felszabaduljon a csatorna.', why: 'A hívás nem bomlik: csak az adás szünetel, a csatorna megmarad, a vevő közben komfortzajt játszik.' },
            { text: 'Folyamatosan méri a jelszintet, és ehhez állítja az adóteljesítményt.', why: 'Ez a teljesítményszabályozás. A VAD a **beszéd jelenlétét** figyeli.' },
          ],
        },
        explain: 'A **VAD** (Voice Activity Detection) minden beszédkeretről eldönti, van-e benne beszéd. Szünetben a **DTX** (szakaszos adás) nem ad. Nyereség: kisebb akkumulátor-fogyasztás és kisebb rádiós interferencia.',
      },
      {
        id: 'i_komfort',
        prompt: 'i) Melyik eszköz játssza be a komfortzajt, és mi alapján?',
        hints: ['A szünetben az adó nem ad, a hallgató mégis zajt hall. Ki állítja elő?', 'A szünet elején az adó egy különleges keretet küld (SID).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A vevő oldali eszköz generálja, az adó SID-keretében kapott zajjellemzők alapján.', correct: true },
            { text: 'Az adó készülék a szünetben is folyamatosan átküldi a valódi háttérzajt.', why: 'Akkor nem takarítanánk meg semmit, hiszen végig adni kellene. Az adó csak a szünet elején (és ritkán frissítve) küld egy **SID**-keretet a zaj jellemzőivel.' },
            { text: 'A BTS állandó fehérzajt kever be, az adótól függetlenül.', why: 'A komfortzaj a **vevő oldalon** készül, és a beszélő környezetének háttérzajához illeszkedik (a SID-keret írja le), nem egy állandó fehérzaj.' },
            { text: 'Az MSC minden hívásnál ugyanazt a felvett zajt játssza be.', why: 'Az MSC kapcsolóközpont, nem foglalkozik a beszéd jelfeldolgozásával. A komfortzajt a vevő oldali dekóder állítja elő.' },
          ],
        },
        explain: 'A szünet elején az adó egy **SID**-keretben (Silence Descriptor) elküldi a háttérzaj jellemzőit, utána nem ad. A **vevő oldali** dekóder ebből **komfortzajt** generál: lefelé irányban a hallgató mobilja, felfelé irányban a hálózati oldal beszéddekódere (ez az irányonkénti bontás a tárgy anyagán túli kiegészítés). A képen lévő hallgatói válasz („a vevő oldali eszköz … az adó oldali komfortzaj parancs hatására”) tehát **helyes**; csak a „fehérzaj” pontatlan, és nem a beszélőnek, hanem a hallgatónak jelzi, hogy él a vonal.',
      },
      {
        id: 'ii_kulonbseg',
        prompt: 'ii) Mi a különbség a handover és a location update között?',
        hints: ['A döntő kérdés: van-e folyamatban hívás.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Handover: folyó hívás átvitele másik cellába. Location update: hívás nélkül frissül a mobil helye.', correct: true },
            { text: 'Handover: helyterület-váltás hívás nélkül. Location update: cellaváltás hívás közben.', why: 'Felcserélted. A **handover** hívás közben van (a hívás folytonossága), a **location update** hívás nélkül (az elérhetőség).' },
            { text: 'Nincs különbség, két név ugyanarra a folyamatra.', why: 'Két külön folyamat: a handover a folyó hívást viszi át (BTS, BSC, MSC), a location update a VLR-t (és VLR-váltáskor a HLR-t) frissíti.' },
            { text: 'Handover csak másik szolgáltatóhoz váltáskor van, location update minden cellaváltáskor.', why: 'Handover a saját hálózaton belül is van, és location update csak **helyterület-** (LAC-) váltáskor és periodikusan jön, nem minden cellaváltáskor.' },
          ],
        },
        explain: '| | handover | location update |\n|---|---|---|\n| mikor | folyó hívás közben | hívás nélkül |\n| kiváltó ok | gyenge jel, rossz minőség (jobb szomszédcella) | LAC-váltás, periodikusan (15–120 percenként) |\n| kik intézik | BTS, BSC, (MSC) | MSC/VLR, VLR-váltáskor HLR |\n| cél | a hívás folytonossága | elérhetőség bejövő hívásnál |',
      },
      {
        id: 'ii_lu',
        prompt: 'ii) A mobil hívás nélkül átlép egy másik helyterületre (más LAC). Mi a folyamat neve?',
        hints: ['Hívás nélkül nincs mit átadni.'],
        expected: { kind: 'term', accept: ['helyzetfrissítés', 'location update', 'helyfrissítés', 'location updating', 'helyzet frissítés'] },
        mistakes: [{ when: { kind: 'term', accept: ['handover', 'hívásátadás', 'handoff'] }, msg: 'Handover csak **folyó hívás** közben van. Hívás nélkül a mobil helyzetfrissítést (location update) végez.' }],
        explain: 'Hívás nélküli LAC-váltáskor **location update** (helyfrissítés) fut: a VLR (és ha másik VLR alá kerül, a HLR is) megtudja, hol keresse a mobilt bejövő hívásnál.',
      },
      {
        id: 'iii_duplex',
        prompt: 'iii) Mit jelent, hogy a GSM 900 full duplex?',
        hints: ['Felfelé 890–915 MHz, lefelé 935–960 MHz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A két fél egyszerre beszélhet: felfelé és lefelé külön frekvenciasáv van (vivőpárok).', correct: true },
            { text: 'Egy frekvencián felváltva ad a mobil és a bázisállomás.', why: 'Ez a félduplex (szimplex) működés. A GSM-ben külön sáv van a két irányra.' },
            { text: 'Minden mobil két vivőn ad egyszerre, hogy kétszer gyorsabb legyen.', why: 'A duplex a **két irányt** választja szét (felfelé és lefelé sáv), nem a sebességet növeli.' },
            { text: 'Felfelé FDMA-t, lefelé TDMA-t használ.', why: 'FDMA és TDMA mindkét irányban együtt van. A két irányt a duplex (külön sáv) választja szét.' },
          ],
        },
        explain: 'Full duplex: egyszerre kétirányú beszélgetés. A GSM ezt két külön sávval oldja meg: a mobil 890–915 MHz-en ad, 935–960 MHz-en vesz. (A tárgy anyagán túli kiegészítés: a mobil a vételhez képest 3 időréssel később ad, így nem kell egyszerre adnia és vennie.)',
      },
      {
        id: 'iii_df',
        prompt: 'iii) Mekkora a duplextávolság (egy vivőpár lefelé és felfelé frekvenciájának különbsége)?',
        placeholder: 'MHz',
        hints: ['Vedd a két sáv alsó szélét.', '$\\Delta f_d=f_\\mathrm{le,min}-f_\\mathrm{fel,min}$', '$935-890$'],
        expected: { kind: 'number', value: 45, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'MHz' }, msg: 'Ez egy irány **sávszélessége** ($915-890$). A duplextávolság a két sáv megfelelő pontjainak különbsége: $935-890$.' },
          { when: { kind: 'number', value: 20, unit: 'MHz' }, msg: 'Ez a két sáv közötti rés ($935-915$). A vivőpár két tagja között $935-890=45$ MHz van.' },
        ],
        explain: `**Képlet:** $\\Delta f_d=f_\\mathrm{le,min}-f_\\mathrm{fel,min}$

**Behelyettesítés:** $f_\\mathrm{le,min}\\mapsto935\\ \\mathrm{MHz}$, $f_\\mathrm{fel,min}\\mapsto890\\ \\mathrm{MHz}$

**Számolva:** $\\Delta f_d=45\\ \\mathrm{MHz}$. Például az 1. vivő felfelé 890,2 MHz, lefelé 935,2 MHz.`,
      },
      {
        id: 'iii_k',
        prompt: 'iii) Frekvenciaosztás (FDMA): hány 200 kHz-es vivő van a GSM 900 sávban?',
        hints: ['Egy irány 25 MHz széles.', '$K=B/\\Delta f_v-1$ (egy vivőnyi védősáv)', '$25\\cdot10^6/(200\\cdot10^3)-1$'],
        expected: { kind: 'number', value: 124, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 125, unit: '' }, msg: 'A $25\\ \\mathrm{MHz}/200\\ \\mathrm{kHz}=125$-ből egy vivőnyi hely **védősáv** marad, így $K=124$.' },
          { when: { kind: 'number', value: 250, unit: '' }, msg: 'A két irányt nem kell összeadni: egy vivő egy **frekvenciapár** (felfelé + lefelé). $K=124$.' },
        ],
        explain: `**Képlet:** $K=\\dfrac{B}{\\Delta f_v}-1$

**Behelyettesítés:** $B\\mapsto25\\cdot10^6\\ \\mathrm{Hz}$, $\\Delta f_v\\mapsto200\\cdot10^3\\ \\mathrm{Hz}$

**Számolva:** $K=125-1=124$ vivő (frekvenciapár). Ezeket osztják szét a szolgáltatók és a cellák között.`,
      },
      {
        id: 'iii_n',
        prompt: 'iii) Időosztás (TDMA): hány beszédcsatorna (vivő + időrés), azaz egyidejű beszélgetés fér a teljes GSM 900 sávba (egy klaszterben)?',
        hints: ['Egy vivőn egy keret 8 időrésből áll.', '$N=K\\cdot8$', '$124\\cdot8$'],
        expected: { kind: 'number', value: 992, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 124, unit: '' }, msg: 'Ez a vivők száma. Vivőnként 8 időrés van, mindegyik egy beszélgetés.' },
          { when: { kind: 'number', value: 1000, unit: '' }, msg: 'A 125 névleges vivővel számoltál. Egy vivőnyi védősáv miatt $124\\cdot8$.' },
        ],
        explain: `**Képlet:** $N=K\\cdot n_\\mathrm{ir}$

**Behelyettesítés:** $K\\mapsto124$, $n_\\mathrm{ir}\\mapsto8$

**Számolva:** $N=992$ egyidejű beszélgetés. Egy beszélgetést egy **vivő és egy időrés** jelöl ki (keret 4,615 ms, időrés kb. 577 µs).`,
      },
      {
        id: 'iii_fdma_tdma',
        prompt: 'iii) Melyik mondat írja le pontosan, mit jelent az FDMA + TDMA a GSM-ben?',
        hints: ['Mi a frekvenciaosztás egysége, és mi az időosztásé?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A sáv 200 kHz-es vivőkre van osztva (FDMA), és minden vivőn 8 időrés van (TDMA); egy beszélgetés = vivő + időrés.', correct: true },
            { text: 'Az FDMA azt jelenti, hogy minden szolgáltató meghatározott számú csatornát kap, amellyel a cellában gazdálkodik.', why: 'Ez frekvenciagazdálkodás (a képen a hallgató is így írta). Az **FDMA** maga a sáv 200 kHz-es vivőkre osztása; a vivők szétosztása ettől független lépés.' },
            { text: '8 vivő van, és minden vivőn 200 kHz-es időrések.', why: 'Felcserélted: a 200 kHz a **vivőtávolság** (FDMA), a 8 az egy vivőn lévő **időrések** száma (TDMA).' },
            { text: 'Egy vivőt mindig pontosan 8 készülék foglal le egyszerre.', why: 'Egy vivőn **legfeljebb** 8 beszélgetés megy (teljes sebességű kodekkel), mindegyik a saját időrésében; kevesebb is lehet.' },
          ],
        },
        explain: '**FDMA:** 124 darab 200 kHz-es vivő (frekvenciapár). **TDMA:** minden vivőn 8 időrés, a mobil csak a saját időrésében ad löketben (burst). A **duplex** a két irányt választja szét. A hallgatói válasz iii) része lényegében jó, de hiányzik a 45 MHz és a 124 vivő (ezeket az eredeti kérdés nem kérte kifejezetten, a pontosított igen), és az FDMA-t a frekvenciagazdálkodással keveri.',
      },
    ],
    summary: `- i) VAD + DTX: beszédszünetben nincs adás (kisebb fogyasztás és interferencia). A komfortzajt a **vevő oldali** dekóder generálja az adó SID-kerete alapján (a hallgatói válasz ebben helyes).
- ii) Handover: folyó hívás átvitele másik cellába; location update: hívás nélkül, LAC-váltáskor/periodikusan frissül a mobil helye.
- iii) Full duplex: 890–915 / 935–960 MHz, $\\Delta f_d=$ **45 MHz**. FDMA: **124** vivő × 200 kHz; TDMA: 8 időrés → **992** egyidejű beszélgetés.

**Csapda:** 125 helyett 124 vivő (védősáv); az FDMA nem a szolgáltatók közti frekvenciakiosztás.`,
  },

  // ------------------------------------------------------------------ K31
  {
    id: 'v21_K31',
    exam: '2021/K31',
    topic: 'v21_elmelet',
    title: 'FM-sztereó multiplex spektrum, monó vétel, AM-sztereó',
    statement: `- a) Milyen összetevői vannak az FM-sztereó adó alapsávi multiplex jelének (az FM-modulátor bemenetére kerülő jelnek) a frekvenciatartományban? Adja meg, melyik frekvenciatartományban milyen összetevő van, és a különbségi jel milyen modulációval kerül a helyére. (Magának le is rajzolhatja, de itt **a rajz szöveges leírását kérjük**.)
- b) Miért halljuk a monó FM-vevőkészülékkel mindkét (bal és jobb) csatorna jelét?
- c) Mi a fő oka annak, hogy az „AM-sztereó” nem terjedt el, az FM-sztereó viszont nagyon sikeres lett? Indoklásként becsülje meg, mekkora sávszélességű AM-jel kellene, ha az FM-sztereó mintájára (frekvenciaosztással) vinnénk át a sztereó jelet, és vesse össze a középhullámú AM-műsorszórás 9 kHz-es csatornaosztásával!

**Eltérés az eredeti (2021-es) szövegtől:**
- a) Pontosítva, hogy az FM-moduláció előtti multiplex jelről van szó (nem az URH-vivő körüli spektrumról), és a különbségi jel modulációját is kérdezzük.
- c) Az eredeti („Mi lehet a fő oka…?”) véleménykérdés volt, több elfogadható válasszal (sávszélesség, hangminőség, piac); az AM-sztereó a tárgy anyagában nem szerepel. Pontosítva: a fő ok a csatorna sávszélessége, egy becsléssel alátámasztva, a tárgyban is meglévő adatokkal (9 kHz-es KH-csatornaosztás).
- A régi kidolgozás az $M$ sávját „kb. 0,03…15 kHz”-nek írta; a tárgy anyagában $M$ 0,05 és 15 kHz között van. Javítva: 0,05…15 kHz.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K31), pontosítva',
    start: `Írd fel a multiplex jel elemeit alulról felfelé: az $M=L+R$ összegjel alapsávban (0,05…15 kHz), a 19 kHz-es pilot, az $S=L-R$ különbségi jel AM-DSB-SC-vel a 38 kHz-es segédvivő körül, és az RDS 57 kHz-en. Az $S$ sávjának szélei $38\\pm15$ kHz.

A b)-nél gondold végig, mit enged át a monó vevő 15 kHz-es aluláteresztője. A c)-nél hasonlítsd össze a két rendszer csatornaszélességét: középhullámú AM 9 kHz, URH FM 300 kHz.`,
    steps: [
      {
        id: 'a_s_also',
        prompt: 'a) Hol kezdődik az $S=L-R$ jel sávja (az alsó oldalsáv alja)?',
        placeholder: 'kHz',
        hints: ['Az $S$ AM-DSB-SC-vel a 38 kHz-es segédvivőn ül, mindkét oldalsávja 15 kHz széles.', '$f_\\mathrm{S,also}=f_s-f_{\\max}$', '$38-15$'],
        expected: { kind: 'number', value: 23, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 19, unit: 'kHz' }, msg: 'A 19 kHz a **pilot**, az $M$ és az $S$ közötti résben. Az $S$ alsó oldalsávja $38-15=23$ kHz-nél kezdődik.' },
          { when: { kind: 'number', value: 38, unit: 'kHz' }, msg: 'A 38 kHz a (elnyomott) segédvivő, a sáv közepe. Az alsó oldalsáv 15 kHz-cel lejjebb kezdődik.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{S,also}=f_s-f_{\\max}$

**Behelyettesítés:** $f_s\\mapsto38\\ \\mathrm{kHz}$, $f_{\\max}\\mapsto15\\ \\mathrm{kHz}$

**Számolva:** $23\\ \\mathrm{kHz}$. A 15 és 23 kHz között 8 kHz-es rés marad, ennek közepén van a pilot.`,
      },
      {
        id: 'a_s_felso',
        prompt: 'a) Hol ér véget az $S$ jel sávja (a felső oldalsáv teteje)?',
        placeholder: 'kHz',
        hints: ['$f_\\mathrm{S,felso}=f_s+f_{\\max}$', '$38+15$'],
        expected: { kind: 'number', value: 53, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 57, unit: 'kHz' }, msg: 'Az 57 kHz az **RDS** segédvivője ($3\\cdot19$). Az $S$ felső oldalsávja $38+15=53$ kHz-ig tart.' },
          { when: { kind: 'number', value: 38, unit: 'kHz' }, msg: 'A 38 kHz a sáv közepe (elnyomott segédvivő). A felső oldalsáv 15 kHz-cel feljebb ér véget.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{S,felso}=f_s+f_{\\max}$

**Behelyettesítés:** $f_s\\mapsto38\\ \\mathrm{kHz}$, $f_{\\max}\\mapsto15\\ \\mathrm{kHz}$

**Számolva:** $53\\ \\mathrm{kHz}$. Az $S$ tehát $23\\ldots53$ kHz között van.`,
      },
      {
        id: 'a_pilot',
        prompt: 'a) Mi van 19 kHz-en, és mire jó?',
        hints: ['$19=38/2$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A pilotjel; kétszerezésével a vevő visszaállítja a 38 kHz-es segédvivőt.', correct: true },
            { text: 'Az $M=L+R$ összegjel sávjának felső széle, a monó hang határa.', why: 'Az $M$ 15 kHz-ig tart. 19 kHz-en, a 15–23 kHz-es üres rés közepén a **pilot** van.' },
            { text: 'Az RDS adatjel segédvivője.', why: 'Az RDS 57 kHz-en ($3\\cdot19$) van. 19 kHz-en a pilot áll.' },
            { text: 'A különbségi jel ($S=L-R$) segédvivője, amelyen az $S$ ül.', why: 'A különbségi jel segédvivője 38 kHz, és az **el van nyomva**. A 19 kHz a pilot, ennek a kétszerese adja a 38 kHz-et.' },
          ],
        },
        explain: 'A **pilot** (19 kHz) hangot nem visz. A vevő kétszerezéssel ebből állítja elő a 38 kHz-et, amellyel az elnyomott vivőjű $S$ jelet demodulálja; a pilot jelenléte jelzi a sztereó adást is.',
      },
      {
        id: 'a_38',
        prompt: 'a) Van-e a spektrumban 38 kHz-es vonal?',
        hints: ['Milyen modulációval ül az $S$ a segédvivőn?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs: az $S$ elnyomott vivőjű AM-DSB (DSB-SC).', correct: true },
            { text: 'Van, mert a vevőnek szüksége van rá a demodulációhoz.', why: 'A vevőnek tényleg kell a 38 kHz, de azt a **19 kHz-es pilotból** állítja elő; maga a segédvivő el van nyomva (teljesítményt pazarolna).' },
            { text: 'Csak akkor van, ha a műsor monó.', why: 'Monó műsorban $S=0$, oldalsávok sincsenek; a 38 kHz-es vivő sosem jelenik meg.' },
          ],
        },
        explain: '| sáv | összetevő |\n|---|---|\n| $0{,}05\\ldots15$ kHz | $M=L+R$ |\n| $15\\ldots23$ kHz | üres rés, benne 19 kHz: pilot |\n| $23\\ldots38$ kHz | $S$ alsó oldalsáv |\n| 38 kHz | segédvivő, **elnyomva** |\n| $38\\ldots53$ kHz | $S$ felső oldalsáv |\n| 57 kHz | RDS |',
      },
      {
        id: 'b_mono',
        prompt: 'b) Miért hallja a monó vevő mindkét csatornát?',
        hints: ['A monó vevő a demodulátor után egy 15 kHz-es aluláteresztőt használ. Mi jut át rajta?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert csak az alapsávi $M=L+R$-et kapja, és abban mindkét csatorna benne van.', correct: true },
            { text: 'Mert az $S$-t is demodulálja, és összeadja $M$-mel.', why: 'A monó vevő nem dolgozza fel az $S$-t: a 15 kHz-es aluláteresztő levágja (23 kHz felett van).' },
            { text: 'Mert a bal és a jobb csatornát felváltva sugározzák.', why: 'Nincs időosztás: frekvenciaosztásos multiplex van, $M$ alapsávban, $S$ a 38 kHz körül.' },
            { text: 'Mert a pilotból állítja elő a jobb csatornát.', why: 'A pilot csak a 38 kHz-es segédvivő visszaállításához kell, hangot nem visz.' },
          ],
        },
        explain: 'A monó vevő a 15 kHz-es aluláteresztő után csak $M=L+R$-et kapja; ebben mindkét csatorna benne van. Ezért tették az összegjelet alapsávba: a sztereó adás **kompatibilis** a régi monó vevőkkel.',
      },
      {
        id: 'c_ok',
        prompt: 'c) Mi a fő oka, hogy az AM-sztereó nem terjedt el?',
        hints: ['Hasonlítsd össze a csatornaszélességet: középhullámú AM 9 kHz, URH FM 300 kHz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 9 kHz-es AM-csatorna túl keskeny: a sztereóhoz több sáv kellene, és a gyenge minőséghez alig ad hozzá.', correct: true },
            { text: 'Az AM-jelet nem lehet frekvenciaosztással multiplexálni.', why: 'Lehetne (a moduláló jel bármilyen multiplex lehet), csak a sáv lenne legalább háromszor szélesebb, és arra a zsúfolt KH-sávban nincs hely.' },
            { text: 'A sztereó jelhez frekvenciamoduláció kell, mert a különbségi jel ($S$) csak FM-mel vihető át.', why: 'Az $S$ jel maga is **AM-DSB-SC** a 38 kHz-es segédvivőn. Nem a moduláció fajtája, hanem a **sávszélesség** a gond.' },
            { text: 'Az AM-vevők nem tudnak 19 kHz-es pilotot venni.', why: 'Ez következmény, nem ok: a 9 kHz-es csatornában eleve nem fér el egy 19 kHz-es pilot. A gyökér a keskeny csatorna.' },
          ],
        },
        explain: 'A középhullámú AM-csatorna 9 kHz széles, a hangsáv így kb. 4,5 kHz. Az FM-sztereó mintájú multiplex legalább 27 kHz-es AM-sávot igényelne (három csatorna), arra nincs hely: ez a fő ok. (A tárgy anyagán túli további szempont: a gyenge AM-hangminőséghez, zajhoz, fadinghez a sztereó alig ad hozzá.) Az FM-ben a 300 kHz-es csatornában bőven elfért a sztereó jel, és kompatibilis maradt a monó vevőkkel.',
      },
      {
        id: 'c_am_hang',
        prompt: 'c) Mekkora a hangsáv felső határa a 9 kHz-es középhullámú AM-csatornában?',
        placeholder: 'kHz',
        hints: ['AM-DSB: a sáv a moduláló jel legnagyobb frekvenciájának kétszerese.', '$f_{\\max}=B_\\mathrm{AM}/2$'],
        expected: { kind: 'number', value: 4.5, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'A 9 kHz a csatorna (a két oldalsáv) szélessége. A hangsáv ennek a fele.' }],
        explain: `**Képlet:** $f_{\\max}=\\dfrac{B_\\mathrm{AM}}{2}$

**Behelyettesítés:** $B_\\mathrm{AM}\\mapsto9\\ \\mathrm{kHz}$

**Számolva:** $4{,}5\\ \\mathrm{kHz}$. Ez az FM 15 kHz-es hangsávjának kevesebb mint harmada.`,
      },
      {
        id: 'c_am_sav',
        prompt: 'c) FM-sztereó mintájú multiplex AM-en, rés és pilot nélkül: $M$ $0\\ldots4{,}5$ kHz, $S$ DSB-ként $4{,}5\\ldots13{,}5$ kHz. Mekkora AM-DSB sáv kellene?',
        placeholder: 'kHz',
        hints: ['A moduláló jel legnagyobb frekvenciája 13,5 kHz.', '$B=2f_{\\max,\\mathrm{mx}}$'],
        expected: { kind: 'number', value: 27, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 13.5, unit: 'kHz' }, msg: 'Ez a multiplex jel legnagyobb frekvenciája. AM-DSB-ben a sáv ennek a kétszerese.' },
          { when: { kind: 'number', value: 18, unit: 'kHz' }, msg: 'Az $S$ DSB-ként két oldalsávot foglal ($4{,}5\\ldots13{,}5$ kHz), így a multiplex 13,5 kHz-ig ér, a sáv $2\\cdot13{,}5$.' },
        ],
        explain: `**Képlet:** $B=2f_{\\max,\\mathrm{mx}}$

**Behelyettesítés:** $f_{\\max,\\mathrm{mx}}\\mapsto13{,}5\\ \\mathrm{kHz}$

**Számolva:** $B=2\\cdot13{,}5=27\\ \\mathrm{kHz}$ ($=2\\cdot3\\cdot4{,}5$ kHz), három 9 kHz-es KH-csatorna. Az FM-ben ezzel szemben a sztereó Carson-sávja $2(75+53)=256$ kHz is belefér a 300 kHz-es csatornába.`,
      },
    ],
    summary: `- a) $M=L+R$: $0{,}05\\ldots15$ kHz; rés 15–23 kHz, benne a **19 kHz-es pilot**; $S=L-R$ AM-DSB-SC: **23–53 kHz** (38 kHz elnyomva); RDS 57 kHz-en.
- b) A monó vevő csak $M=L+R$-et kapja (15 kHz-es aluláteresztő), ebben mindkét csatorna benne van: kompatibilitás.
- c) A 9 kHz-es AM-csatornában (hangsáv 4,5 kHz) nincs hely a sztereónak (legalább $2\\cdot3\\cdot4{,}5=27$ kHz, három csatorna kellene), és a gyenge AM-minőséghez a sztereó alig ad hozzá; az FM 300 kHz-es csatornájába a 256 kHz-es sztereó jel belefér.

**Csapda:** a 38 kHz-es segédvivő nincs a spektrumban, a 19 kHz-es pilot mindig ott van.`,
  },
]
