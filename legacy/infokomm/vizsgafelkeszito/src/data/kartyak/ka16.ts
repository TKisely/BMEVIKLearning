import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 16. téma (telefónia, hívásfolyamatok), K119–K131

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K119
  {
    id: 'ka_119',
    exam: 'K 119',
    topic: 'ka16',
    title: 'Bejövő hívás: hogyan találja meg a hálózat a mobilt?',
    statement: `Egy GSM-előfizetőt felhívnak. A hálózat előre nem tudja, melyik cellában van a hívott készülék.

**Kérdés:** Milyen lépésekben találja meg a hálózat a hívott mobilt?`,
    source: 'Tankönyv 9. és 10. fejezet, Marosi 2016 mgM',
    start: `A hívó csak a **hívószámot** (MSISDN) ismeri, a hálózatnak viszont egy cellát kell megtalálnia. Haladj a durvától a finom felé:

- melyik adatbázis tudja, melyik **MSC/VLR** alatt van a hívott (hálózati szint);
- a VLR mit tud ennél pontosabban (**helyterület**, LA);
- a helyterületen belül hogyan derül ki a pontos **cella** (keresés).

Végül gondold meg, milyen azonosítóval szólítják a mobilt a rádiós szakaszon.`,
    steps: [
      {
        id: 'hlr',
        prompt: 'A hívó MSC-je a GMSC-n át a hívott MSISDN-je alapján lekérdez egy adatbázist (SRI, Send Routing Information). Melyiket?',
        hints: ['Melyik adatbázis tudja, hogy az előfizető éppen melyik VLR területén van?', 'Csak ebben van meg az IMSI és a hívószám összerendelése: a hívott **honos** adatbázisa.'],
        expected: { kind: 'term', accept: ['hlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['vlr'] }, msg: 'A VLR csak a saját területén lévő mobilokat ismeri; a hívó MSC még azt sem tudja, melyik VLR-t kérdezze. Előbb a hívott **honos HLR**-je mondja meg, melyik MSC/VLR alatt van.' },
          { when: { kind: 'term', accept: ['eir'] }, msg: 'Az EIR a készülékek (IMEI) tiltólistája, a hívás irányításához nincs köze.' },
        ],
        explain: 'A GMSC a hívott MSISDN-jéből megállapítja a **honos HLR**-t, és SRI-vel lekérdezi. A HLR tudja, melyik MSC/VLR alatt van a hívott (és csak itt van meg az IMSI–MSISDN összerendelés), és útvonal-információt ad vissza.',
      },
      {
        id: 'vlr',
        prompt: 'A hívás a megfelelő MSC-hez jut. Melyik adatbázis adja meg itt a hívott **helyterületét** (LA)?',
        hints: ['Ez az MSC mellett működő, a területen tartózkodó mobilok ideiglenes adatait tároló adatbázis.'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR csak MSC/VLR pontossággal tudja a helyet. A helyterületet a látogatott **VLR** tárolja.' },
        ],
        explain: 'A **VLR** (látogatói adatbázis) tárolja a területén lévő mobilok ideiglenes adatait, köztük a helyterületet és a TMSI-t. Cellapontossággal viszont ő sem tudja, hol van a mobil (helyterületen belüli cellaváltáskor nincs helyfrissítés).',
      },
      {
        id: 'paging',
        prompt: 'Hogy hívják az eljárást, amikor a helyterület összes BTS-e szólítja a mobilt?',
        hints: ['Angol neve egy régi személyhívó készülékre utal.'],
        expected: { kind: 'term', accept: ['paging', 'keresés', 'személyhívás', 'hívókeresés'] },
        mistakes: [
          { when: { kind: 'term', accept: ['helyfrissítés', 'location update', 'LU'] }, msg: 'A helyfrissítést a **mobil** kezdeményezi, ha új helyterületre ér. Itt a hálózat keresi a mobilt: ez a paging.' },
          { when: { kind: 'term', accept: ['handover', 'HO', 'hívásátadás'] }, msg: 'Hívásátadás csak folyamatban lévő hívásnál van. Itt a hívás még fel sem épült: a hálózat keresi a mobilt (paging).' },
        ],
        explain: 'A **paging** (keresés) során a helyterület összes cellájában kiküldik a hívást; a mobil abban a cellában válaszol, ahol van. Ezért nem kell a hálózatnak cellapontossággal követnie a mobilt.',
      },
      {
        id: 'tmsi',
        prompt: 'Milyen azonosítóval szólítják a mobilt pagingnél a rádiós szakaszon?',
        hints: ['A rádiós szakaszt bárki lehallgathatja. Melyik azonosítóból nem lehet az előfizetőt követni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'TMSI: ideiglenes azonosító, a VLR osztja ki', correct: true },
            { text: 'IMSI: az előfizető állandó azonosítója', why: 'Az IMSI-t éppen azért nem küldik, mert állandó: a rádiós szakaszon lehallgatva követhetővé tenné az előfizetőt. Helyette a TMSI megy.' },
            { text: 'MSISDN: a hívott telefonszáma', why: 'A hívószám a hálózaton belül csak a HLR lekérdezéséig kell; a rádiós szakaszon nem ez azonosít.' },
            { text: 'IMEI: a készülék gyári azonosítója', why: 'Az IMEI a készüléket azonosítja (EIR ellenőrzi), nem az előfizetést; pagingre nem használják.' },
          ],
        },
        explain: 'A **TMSI** ideiglenes, 32 bites azonosító, a VLR osztja ki és időnként cseréli. A rádiós szakaszon az IMSI helyett ez megy, így a lehallgató nem tudja követni az előfizetőt.',
      },
      {
        id: 'sorrend',
        prompt: 'Mi a helyes sorrend a mobil megtalálásáig?',
        hints: ['A durva helytől a finom felé: hálózat → helyterület → cella.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'HLR (melyik MSC/VLR) → VLR (helyterület) → paging → a mobil válaszol', correct: true },
            { text: 'VLR (helyterület) → HLR (melyik MSC) → paging → a mobil válaszol', why: 'A hívó oldal nem tudja, melyik VLR-t kérdezze: előbb a HLR adja meg az MSC/VLR-t, csak utána jön a VLR.' },
            { text: 'Paging az egész hálózatban → HLR → VLR → a mobil válaszol', why: 'Az egész hálózatban keresni túl nagy jelzésterhelés lenne. Pagingre csak a helyterület celláiban kerül sor, a HLR és a VLR után.' },
            { text: 'HLR (melyik cella) → közvetlen hívás a cella BTS-ére', why: 'A HLR nem tudja a cellát, csak az MSC/VLR-t; a cellát a paging deríti ki.' },
          ],
        },
        explain: 'HLR (MSC/VLR szint) → VLR (helyterület) → paging a helyterület celláiban (TMSI-vel) → a mobil válaszol, utána hitelesítés, csatornakiosztás, kicsengetés.',
      },
    ],
    summary: `| lépés | ki | mit ad |
|---|---|---|
| 1. SRI | GMSC → hívott **HLR**-je | melyik MSC/VLR alatt van |
| 2. | **VLR** | helyterület (LA) |
| 3. paging | helyterület összes BTS-e | a mobil megtalálása (TMSI-vel) |
| 4. | mobil | válasz, hitelesítés, csatorna, kicsengetés |

**Csapda:** a HLR nem tudja a cellát, a VLR sem; a cellát mindig a paging deríti ki. Pagingnél TMSI megy, nem IMSI.`,
  },

  // ------------------------------------------------------------------ K120
  {
    id: 'ka_120',
    exam: 'K 120',
    topic: 'ka16',
    title: 'SMS útja a küldőtől a címzettig',
    statement: `Egy GSM-előfizető SMS-t küld egy másik előfizetőnek.

**Kérdés:** Milyen úton, mely hálózati elemeken át jut el az SMS a címzetthez?`,
    source: 'Marosi 2016 mgM_4, mgM_5',
    start: `Az SMS **tárol és továbbít** elven megy: először egy SMS-központba (SMSC) jut, és onnan kézbesítik. Két kérdést tegyél fel magadnak:

- **melyik** SMSC fogadja: a küldőé vagy a címzetté?
- honnan tudja az SMSC, hol van a címzett? (Ugyanúgy, mint egy bejövő hívásnál.)

Végül gondold végig, mi történik, ha a címzett nem érhető el.`,
    steps: [
      {
        id: 'submit_ut',
        prompt: 'SUBMIT: a küldő mobil üzenete mely hálózati elemeken át jut az SMSC-ig? (Sorold fel a mobil és az SMSC közötti elemeket, vesszővel.)',
        hints: ['Ugyanazon az úton indul, mint egy hívás: rádiós szakasz, bázisállomás-alrendszer, kapcsolóközpont.', 'Három elem: bázisállomás, vezérlője, kapcsolóközpont.'],
        expected: { kind: 'set', items: [['bts'], ['bsc'], ['msc']], optional: [['MS', 'mobil'], ['smsc']] },
        mistakes: [
          { when: { kind: 'set', items: [['bts'], ['bsc'], ['msc'], ['hlr']] }, msg: 'A HLR-t a beküldésnél nem érinti az üzenet; azt az SMSC kérdezi le később, a **kézbesítés** előtt.' },
        ],
        explain: 'MS → **BTS** → **BSC** → **MSC** → SMSC. Az MSC az üzenetet a küldő honos SMSC-jének adja, az tárolja.',
      },
      {
        id: 'melyik_smsc',
        prompt: 'Melyik SMSC fogadja és kézbesíti az SMS-t?',
        hints: ['Az SMSC címe a küldő SIM-jén van beállítva.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A küldő honos SMSC-je, akárhol van a küldő', correct: true },
            { text: 'A címzett honos SMSC-je', why: 'Nem: a küldő telefonja a saját szolgáltatója SMSC-jének küldi az üzenetet (az SMSC címe a SIM-en van). Ökölszabály: SMSC a küldőé.' },
            { text: 'A küldő által éppen látogatott hálózat SMSC-je', why: 'A barangoló küldő is a **honos** SMSC-jét használja, nem a látogatott hálózatét.' },
            { text: 'Nincs SMSC, az MSC közvetlenül továbbítja', why: 'Az SMS tárol és továbbít elven megy: mindig egy SMSC tárolja, hogy a címzett elérhetetlensége esetén se vesszen el.' },
          ],
        },
        explain: 'Az SMS-t a **küldő honos SMSC**-je fogadja és tárolja, és ez is kézbesíti, akár barangol a küldő, akár nem.',
      },
      {
        id: 'sri4sm',
        prompt: 'Kézbesítés előtt az SMSC lekérdez egy adatbázist (SRI4SM), hogy megtudja, hol van a címzett. Melyiket?',
        hints: ['Ugyanaz az adatbázis, amelyet bejövő hívásnál a GMSC kérdez le.', 'A **címzett** honos adatbázisa.'],
        expected: { kind: 'term', accept: ['hlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['vlr'] }, msg: 'Az SMSC nem tudja, melyik VLR alatt van a címzett. Ezt a címzett honos **HLR**-je mondja meg.' },
          { when: { kind: 'term', accept: ['FNR'] }, msg: 'Az FNR csak számhordozásnál kell, és csak irányít a jó HLR-hez. Magát a helyet a **HLR** adja meg.' },
        ],
        explain: 'Az SMSC a címzett **honos HLR**-jét kérdezi le (SRI4SM); a HLR megadja a látogatott MSC-t. Utána ForwardSM: az SMSC a látogatott MSC-nek küldi, onnan paging után TMSI-vel jut a készülékhez.',
      },
      {
        id: 'fnr',
        prompt: 'A címzett másik szolgáltatóhoz vitte a számát. Melyik adatbázis irányítja a lekérdezést a jó HLR-hez?',
        hints: ['Számhordozhatósági adatbázis, angol rövidítése három betű.'],
        expected: { kind: 'term', accept: ['FNR', 'Flexible Number Register', 'számhordozhatósági adatbázis'] },
        mistakes: [
          { when: { kind: 'term', accept: ['eir'] }, msg: 'Az EIR a készülékek tiltólistája (IMEI). A számhordozást az **FNR** kezeli.' },
          { when: { kind: 'term', accept: ['vlr'] }, msg: 'A VLR a területén lévő mobilokat tartja nyilván, nem azt, hogy egy szám melyik szolgáltatóhoz került. Ez az **FNR**.' },
        ],
        explain: 'Az **FNR** (számhordozhatósági adatbázis) megmondja, melyik szolgáltatóhoz került át a hívószám, így az SRI4SM a jó HLR-hez jut.',
      },
      {
        id: 'nem_erheto',
        prompt: 'Mi történik, ha a címzett nem érhető el (ki van kapcsolva)?',
        hints: ['Tárol és továbbít: ki tárol, és ki jegyzi fel, hogy várakozik egy üzenet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az SMSC tárolja, a HLR feljegyzi, hogy üzenet vár', correct: true },
            { text: 'Az üzenet elveszik, a küldő hibaüzenetet kap', why: 'Nem vész el: épp ezért van SMSC, amely tárolja az üzenetet, amíg a címzett elérhetővé nem válik.' },
            { text: 'A címzett VLR-je tárolja, amíg a mobil bekapcsol', why: 'A VLR nem tárol üzeneteket. Az **SMSC** tárolja, és a **HLR** jegyzi fel, hogy üzenet vár.' },
            { text: 'Az MSC addig ismétli a pagingot, amíg sikerül', why: 'Végtelen paging nincs. Az SMSC tárolja az üzenetet, a HLR jelzi, amikor a címzett újra elérhető.' },
          ],
        },
        explain: 'Az **SMSC** tárolja az üzenetet, a **HLR** feljegyzi, hogy üzenet vár. Amikor a címzett újra bejelentkezik, a HLR értesíti az SMSC-t, és az kézbesít. Sikeres kézbesítés után kézbesítési jelentés (delivery report) megy vissza a küldőnek.',
      },
    ],
    summary: `1. **SUBMIT:** MS → BTS → BSC → MSC → a **küldő honos SMSC**-je (tárolja).
2. **SRI4SM:** az SMSC lekérdezi a **címzett HLR**-jét (számhordozásnál az FNR irányít).
3. **ForwardSM:** SMSC → látogatott MSC → paging → TMSI-vel a készülékhez.
4. Kézbesítési jelentés vissza a küldőnek.

**Ökölszabály:** SMSC a küldőé, HLR a címzetté. Elérhetetlen címzettnél az SMSC tárol, a HLR feljegyzi.`,
  },

  // ------------------------------------------------------------------ K121
  {
    id: 'ka_121',
    exam: 'K 121',
    topic: 'ka16',
    title: 'Helyfrissítés, hívásátadás, paging',
    statement: `A GSM-hálózat háromféle eljárással követi a mobilok helyét: helyfrissítéssel (location update, LU), hívásátadással (handover, HO) és kereséssel (paging).

**Kérdés:** Mikor használja a hálózat az egyes eljárásokat, és mi történik közben?`,
    source: 'Marosi 2016 mgM_2',
    start: `A három eljárást két kérdés választja szét:

- **van-e folyamatban hívás?** Ha igen, cellaváltáskor a hívást át kell adni (HO).
- **ki kezdeményez?** Hívás nélkül a mobil jelenti be az új helyét (LU), bejövő hívásnál vagy SMS-nél a hálózat keresi a mobilt (paging).

Ügyelj arra, mely adatbázisok frissülnek LU-nál.`,
    steps: [
      {
        id: 'lu_mikor',
        prompt: 'Mikor végez a mobil helyfrissítést (LU)?',
        hints: ['A hálózat helyterület pontossággal követi a mobilt, nem cellapontossággal.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Hívás nélkül, új helyterületre érve, bekapcsoláskor és időzítve', correct: true },
            { text: 'Minden cellaváltáskor, akkor is, ha a helyterület nem változik', why: 'Helyterületen belüli cellaváltás **nem** jár LU-val; épp ezért kell pagingelni a helyterület összes cellájában.' },
            { text: 'Folyamatban lévő hívás közben, cellaváltáskor', why: 'Hívás közbeni cellaváltás a hívásátadás (HO), nem a helyfrissítés.' },
            { text: 'Amikor bejövő hívás vagy SMS érkezik a mobilra', why: 'Bejövő hívásnál a **hálózat** keresi a mobilt: ez a paging. Az LU-t a mobil kezdeményezi.' },
          ],
        },
        explain: 'LU akkor van, ha **nincs folyamatban hívás**, és a mobil új helyterületre kerül vagy bekapcsol; ezen kívül időzítve, rendszeresen is. Helyterületen belüli cellaváltás nem jár LU-val.',
      },
      {
        id: 'lu_db',
        prompt: 'Melyik adatbázis frissül LU-nál **mindig**? (VLR-váltáskor még egy másik is.)',
        hints: ['Az az adatbázis, amely a helyterületet tárolja.'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR csak **VLR-váltáskor** frissül (akkor neki is tudnia kell az új VLR-t). A helyterületet a VLR tárolja, mindig ez frissül.' },
        ],
        explain: 'A **VLR** tárolja a helyterületet, ezért LU-nál mindig ő frissül. Ha a mobil másik VLR területére kerül, a **HLR** is frissül, mert ő tartja nyilván, melyik VLR alatt van az előfizető.',
      },
      {
        id: 'ho',
        prompt: 'Folyamatban lévő hívás közben a mobil átér egy másik cellába, a hívás nem szakad meg. Melyik eljárás ez?',
        hints: ['Angol neve: a hívást „átnyújtják” a másik cellának.'],
        expected: { kind: 'term', accept: ['handover', 'HO', 'hívásátadás', 'átadás', 'handoff'] },
        mistakes: [
          { when: { kind: 'term', accept: ['helyfrissítés', 'location update', 'LU'] }, msg: 'Helyfrissítés csak akkor van, ha **nincs** folyamatban hívás. Hívás közbeni cellaváltás: hívásátadás (HO).' },
          { when: { kind: 'term', accept: ['paging', 'keresés'] }, msg: 'Pagingre csak akkor van szükség, ha a hálózat nem tudja a cellát. Hívás közben tudja; itt a hívást kell átadni (HO).' },
        ],
        explain: 'A **hívásátadás** (handover) folyamatban lévő hívásnál cellaváltáskor történik, a hívás nem szakad meg. A BSC és az MSC intézi (BSC-k közötti átadásnál az MSC).',
      },
      {
        id: 'paging',
        prompt: 'Bejövő hívásnál vagy SMS-nél a hálózat a helyterület összes cellájában keresi a mobilt. Mi ennek az eljárásnak a neve?',
        hints: ['A hálózat „szólítja” a mobilt.'],
        expected: { kind: 'term', accept: ['paging', 'keresés', 'személyhívás'] },
        mistakes: [
          { when: { kind: 'term', accept: ['helyfrissítés', 'location update', 'LU'] }, msg: 'Az LU-t a mobil kezdeményezi. Itt a **hálózat** keresi a mobilt: paging.' },
        ],
        explain: 'A **paging** a hálózat kezdeményezése: bejövő hívásnál vagy SMS-nél a helyterület (amit a VLR tud) összes cellájában szólítja a mobilt, és az abban a cellában válaszol, ahol van.',
      },
    ],
    summary: `| eljárás | mikor | ki intézi / mi frissül |
|---|---|---|
| **LU** | nincs hívás; új helyterület, bekapcsolás, időzítve | VLR (VLR-váltáskor a HLR is) |
| **HO** | folyamatban lévő hívás, cellaváltás | BSC és MSC, a hívás nem szakad meg |
| **paging** | bejövő hívás vagy SMS | a helyterület összes cellája |

**Csapda:** helyterületen belüli cellaváltás nem jár LU-val; hívás közbeni cellaváltás HO, nem LU.`,
  },

  // ------------------------------------------------------------------ K122
  {
    id: 'ka_122',
    exam: 'K 122',
    topic: 'ka16',
    title: 'SIP-hívásfelépítés VoIP-ban',
    statement: `Egy VoIP-hívást SIP protokollal építenek fel.

**Kérdés:** Milyen SIP-üzenetek mennek a hívó és a hívott között, mire a beszéd megindul?`,
    source: 'összefoglaló 01 §11 (VoIP)',
    start: `Kövesd egy hagyományos telefonhívás menetét, és mindegyik eseményhez keresd meg a SIP-üzenetet:

- a hívó **meghívja** a hívottat (és közli, milyen kodekkel, hova kéri a hangot);
- a hívott jelzi, hogy megkapta, hogy **cseng**, majd hogy **felvette**;
- a hívó **nyugtáz**, és indul a beszéd.

A végén gondold meg, miért UDP-n megy a hang.`,
    steps: [
      {
        id: 'invite',
        prompt: 'Melyik SIP-üzenettel kezdeményezi a hívó a hívást?',
        hints: ['Angolul „meghívás”.'],
        expected: { kind: 'term', accept: ['INVITE', 'invite üzenet'] },
        mistakes: [
          { when: { kind: 'term', accept: ['REGISTER'] }, msg: 'A REGISTER-rel a készülék a regisztrátornál jelenti be az elérhetőségét, nem hívást kezdeményez. A hívás az **INVITE**-tal indul.' },
        ],
        explain: 'Az **INVITE** indítja a hívást. Benne utazik az SDP-leírás: milyen kodekeket ismer a hívó, és melyik IP-címre, portra kéri a hangot.',
      },
      {
        id: 'sdp',
        prompt: 'Mit visz az INVITE-ban lévő SDP (Session Description Protocol)?',
        hints: ['A beszédhez mindkét félnek tudnia kell, hogyan kódol a másik, és hova küldje a csomagokat.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A kodeket, valamint a média IP-címét és portját', correct: true },
            { text: 'A kódolt beszéd első csomagjait', why: 'A beszéd nem a SIP-ben utazik, hanem külön, **RTP**-csomagokban, a hívás felépülése után.' },
            { text: 'A hívott felhasználónevét és jelszavát', why: 'Az SDP a médiafolyamot írja le (kodek, cím, port), nem azonosít vagy hitelesít.' },
            { text: 'A hálózat által garantált sávszélességet', why: 'Best effort IP-hálózaton nincs garantált sávszélesség; az SDP csak a média paramétereit egyezteti.' },
          ],
        },
        explain: 'Az **SDP** a médiafolyamot írja le: kodek, IP-cím, port. A hívott a válaszában (200 OK) a saját SDP-jét küldi, így egyeztetik a paramétereket.',
      },
      {
        id: 'ringing',
        prompt: 'Melyik válasz jelzi, hogy a hívott készülék **cseng**? (kód és név)',
        hints: ['1xx: tájékoztató válasz. A 100-as azt jelzi, hogy a kérés megérkezett; a csengés a következő.'],
        expected: { kind: 'term', accept: ['180 Ringing', '180', 'Ringing'] },
        mistakes: [
          { when: { kind: 'term', accept: ['100 Trying', '100', 'Trying'] }, msg: 'A **100 Trying** csak annyit jelent, hogy a kérés megérkezett és feldolgozás alatt van. A csengést a **180 Ringing** jelzi.' },
          { when: { kind: 'term', accept: ['200 OK', '200', 'OK'] }, msg: 'A **200 OK** azt jelzi, hogy a hívott **felvette**. A csengés előtte jön: 180 Ringing.' },
        ],
        explain: 'Sorrend: **100 Trying** (a kérés megérkezett) → **180 Ringing** (a hívott készülék cseng) → **200 OK** (a hívott felvette).',
      },
      {
        id: 'ack',
        prompt: 'A 200 OK után melyik üzenettel nyugtáz a hívó, mielőtt megindul a beszéd?',
        hints: ['Angol „acknowledge” rövidítése.'],
        expected: { kind: 'term', accept: ['ACK'] },
        mistakes: [
          { when: { kind: 'term', accept: ['BYE'] }, msg: 'A **BYE** a hívás **bontása** (amire 200 OK a válasz). A felépítés utolsó üzenete az ACK.' },
        ],
        explain: 'Az **ACK** zárja a háromutas kézfogást (INVITE → 200 OK → ACK). Utána indul a beszéd **RTP**-csomagokban, UDP felett. Bontás: **BYE**, majd 200 OK.',
      },
      {
        id: 'udp',
        prompt: 'Miért UDP felett megy az RTP-beszéd, és nem TCP felett?',
        hints: ['Mi történik TCP-nél egy elveszett csomaggal, és mennyi idő múlva ér célba az újraküldött?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A TCP-újraküldés késleltet, és a késés rosszabb, mint a vesztés', correct: true },
            { text: 'Az UDP megbízható, garantálja a csomagok kézbesítését', why: 'Fordítva: az UDP **nem** garantál kézbesítést. Éppen ezért nincs újraküldés, és nincs vele járó késleltetés.' },
            { text: 'A TCP nem tud valós idejű bitsebességet elérni', why: 'Nem a sebesség a gond, hanem az újraküldés és a torlódásvezérlés okozta **késleltetés**.' },
            { text: 'A SIP-üzenetek csak UDP-n mehetnek', why: 'A SIP mehet TCP-n is. A kérdés a beszédet vivő RTP-ről szól: annak a késés a kritikus.' },
          ],
        },
        explain: 'Valós idejű hangnál az újraküldött csomag már későn érne célba, a lejátszás addigra továbblépett. Egy elveszett 20 ms-os keret alig hallható, a megnőtt késleltetés viszont zavarja a beszélgetést. Ezért az RTP UDP felett megy.',
      },
    ],
    summary: `INVITE (SDP: kodek, IP, port) → 100 Trying → 180 Ringing → 200 OK → ACK → **RTP** (UDP felett). Bontás: BYE → 200 OK.

**Csapda:** a 100 Trying még nem csengés; a 200 OK a felvétel, nem a hívás vége. UDP azért, mert valós idejű hangnál a késés rosszabb, mint egy elveszett csomag.`,
  },

  // ------------------------------------------------------------------ K123
  {
    id: 'ka_123',
    exam: 'K 123',
    topic: 'ka16',
    title: 'GSM végpontok közti késleltetés (átlapolással)',
    statement: `A és B ugyanabban a GSM-hálózatban beszélnek egymással. A beszédkeret $20\\ \\mathrm{ms}$, a beszédkódolás $1\\ \\mathrm{ms}$-ig tart. Az átlapolás (interleaving) $8$ TDMA-keretre szórja szét a biteket, egy TDMA-keret $T_\\text{TDMA}=4{,}615\\ \\mathrm{ms}$.

**Kérdés:** Mekkora késleltetéssel hallja B azt, amit A mond?`,
    source: 'Marosi 2016, mgM_1',
    start: `Kövesd végig a beszéd útját A szájától B füléig. Egy rádiós szakaszon három késleltetés adódik össze: ki kell várni egy teljes beszédkeretet, le kell kódolni, és az átlapolás miatt 8 TDMA-keretnyi idő kell, mire minden bit átér.

Ezután számold meg, **hány rádiós szakaszon** halad át a beszéd. A végén vesd össze az eredményt a 150 ms-os ITU-T G.114 határral.`,
    steps: [
      {
        id: 'egy_szakasz',
        prompt: 'Mekkora a késleltetés **egy** rádiós szakaszon ($t_\\text{keret}+t_\\text{kód}+8\\,T_\\text{TDMA}$)?',
        hints: ['Három tag: a beszédkeret kivárása, a kódolás, és az átlapolás miatti 8 TDMA-keret.', '$20+1+8\\cdot4{,}615$ ms'],
        expected: { kind: 'number', value: 57.92, unit: 'ms', tol: 0.005 },
        placeholder: 'ms',
        mistakes: [
          { when: { kind: 'number', value: 25.615, unit: 'ms' }, msg: 'Csak egy TDMA-keretet számoltál. Az átlapolás **8** keretre szórja szét a biteket, ezért $8\\cdot4{,}615\\ \\mathrm{ms}$ kell.' },
          { when: { kind: 'number', value: 36.92, unit: 'ms' }, msg: 'Ez csak az átlapolás. Hozzá kell adni a 20 ms-os beszédkeret kivárását és az 1 ms-os kódolást.' },
          { when: { kind: 'number', value: 56.92, unit: 'ms' }, msg: 'Kimaradt az 1 ms-os beszédkódolás.' },
        ],
        explain: `**Képlet:** $\\tau_1=t_\\text{keret}+t_\\text{kód}+8\\,T_\\text{TDMA}$

**Behelyettesítés:** $t_\\text{keret}\\mapsto20\\ \\mathrm{ms}$, $t_\\text{kód}\\mapsto1\\ \\mathrm{ms}$, $T_\\text{TDMA}\\mapsto4{,}615\\ \\mathrm{ms}$

**Számolva:** $\\tau_1=20+1+36{,}92=57{,}92\\ \\mathrm{ms}$

Az átlapolás adja a legnagyobb részt: a hibacsomókat szétszórja, de késleltetést okoz.`,
      },
      {
        id: 'ketszer',
        prompt: 'Miért kell az egy szakaszra kapott értéket 2-vel szorozni?',
        hints: ['A és B is mobilon beszél. Hányszor megy át a beszéd a levegőn?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A beszéd két rádiós szakaszon megy át: A felfelé, B lefelé', correct: true },
            { text: 'A hang oda-vissza utat tesz meg (visszhang), ezért kétszeres', why: 'A kérdés az, mikor **hallja** B, amit A mond: ez egyirányú út. A kettes szorzó a két rádiós szakaszból jön, nem oda-visszából.' },
            { text: 'A kódolás és a dekódolás ugyanannyi ideig tart', why: 'A dekódolást a feladat nem adja meg. A szorzó oka: A felmenő és B lemenő rádiós szakasza.' },
            { text: 'Az átlapolás két keretet használ minden bithez', why: 'Az átlapolás 8 keretre szór, ez már benne van az egy szakaszos értékben. A kettes szorzó a két rádiós szakaszé.' },
          ],
        },
        explain: 'A beszéd A mobiljától a hálózatig (felmenő irány), majd a hálózattól B mobiljáig (lemenő irány) halad: **két** rádiós szakaszon, mindegyiken ugyanannyi késleltetéssel.',
      },
      {
        id: 'tau',
        prompt: 'Mekkora késleltetéssel hallja B azt, amit A mond?',
        hints: ['$\\tau=2\\,\\tau_1$', '$\\tau=2\\cdot57{,}92$ ms'],
        expected: { kind: 'number', value: 115.84, unit: 'ms', tol: 0.01 },
        placeholder: 'ms',
        mistakes: [
          { when: { kind: 'number', value: 57.92, unit: 'ms' }, msg: 'Ez egyetlen rádiós szakasz. A beszéd kettőn megy át (A felfelé, B lefelé), ezért kétszeres.' },
          { when: { kind: 'number', value: 51.23, unit: 'ms' }, msg: 'Az átlapolásnál csak egy TDMA-keretet vettél. 8 keret kell: $8\\cdot4{,}615\\ \\mathrm{ms}$ szakaszonként.' },
          { when: { kind: 'number', value: 231.68, unit: 'ms' }, msg: 'Négyszer vetted a szakaszt (oda-vissza is). B egyirányú úton hallja A-t: két rádiós szakasz.' },
        ],
        explain: `**Képlet:** $\\tau=\\big(t_\\text{keret}+t_\\text{kód}+8\\,T_\\text{TDMA}\\big)\\cdot2$

**Behelyettesítés:** $\\tau=57{,}92\\ \\mathrm{ms}\\cdot2$

**Számolva:** $\\tau=115{,}84\\ \\mathrm{ms}\\approx116\\ \\mathrm{ms}$`,
      },
      {
        id: 'g114',
        prompt: 'Elfogadható-e ez a késleltetés az ITU-T G.114 szerinti 150 ms-os határhoz képest? (igen / nem)',
        hints: ['Hasonlítsd össze: kb. 116 ms és 150 ms.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'A kb. 116 ms **kisebb**, mint a 150 ms-os határ, tehát elfogadható.' },
        ],
        explain: 'A kb. **116 ms** a 150 ms-os G.114 határon belül van, a beszélgetés elfogadható minőségű. (A gerinchálózati késleltetést itt nem számoltuk.)',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| egy rádiós szakasz | $20+1+8\\cdot4{,}615=57{,}92\\ \\mathrm{ms}$ |
| A → B (két szakasz) | $\\approx116\\ \\mathrm{ms}$ |
| G.114 határ | 150 ms → elfogadható |

**Csapda:** az átlapolás 8 TDMA-keretet kér (nem egyet), és a beszéd két rádiós szakaszon megy át.`,
  },

  // ------------------------------------------------------------------ K124
  {
    id: 'ka_124',
    exam: 'K 124',
    topic: 'ka16',
    title: 'GSM-adatbázisok: HLR, VLR, AuC, EIR',
    statement: `A GSM-hálózat négy adatbázist használ: HLR, VLR, AuC és EIR.

**Kérdés:** Mit tárolnak, és mire valók az egyes adatbázisok?`,
    source: 'Tankönyv 9.4. és 10.6. (5-ösöm, ALL-IN)',
    start: `Csoportosítsd a négy adatbázist aszerint, **mit** tartanak nyilván:

- két adatbázis az **előfizető helyét** és adatait: egy állandó (honi) és egy ideiglenes (látogatói);
- egy a **hitelesítéshez** szükséges titkot;
- egy a **készülékeket**.

A lépések egy-egy leírást adnak; nevezd meg a hozzá tartozó adatbázist.`,
    steps: [
      {
        id: 'hlr',
        prompt: 'Honi előfizetői adatbázis: az előfizető törzsadatai, és hogy éppen melyik VLR területén van. Csak itt van meg az IMSI és a hívószám összerendelése. Melyik ez?',
        hints: ['Home …'],
        expected: { kind: 'term', accept: ['hlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['vlr'] }, msg: 'A VLR csak a területén éppen tartózkodó mobilok **ideiglenes** adatait tárolja. A törzsadatok és az IMSI–MSISDN összerendelés a **HLR**-ben vannak.' },
        ],
        explain: 'A **HLR** (Home Location Register) a szolgáltató saját előfizetőinek állandó adatbázisa: törzsadatok, előfizetett szolgáltatások, és hogy melyik VLR alatt van éppen az előfizető.',
      },
      {
        id: 'vlr',
        prompt: 'Látogatói adatbázis: a területén éppen tartózkodó mobilok ideiglenes adatai (például a TMSI és a helyterület). Melyik ez?',
        hints: ['Visitor …'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR helyterületet nem tárol, csak azt, melyik VLR alatt van a mobil. A TMSI-t és a helyterületet a **VLR** tartja nyilván.' },
        ],
        explain: 'A **VLR** (Visitor Location Register) az MSC mellett működik; a területén lévő mobilok ideiglenes adatait tárolja, és ő osztja ki a TMSI-t.',
      },
      {
        id: 'auc',
        prompt: 'Hitelesítési központ: a SIM titkos kulcsát ($K_i$) tárolja, és előállítja a RAND, SRES, $K_c$ hármasokat. Melyik ez?',
        hints: ['Authentication …'],
        expected: { kind: 'term', accept: ['auc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR csak **megkapja** a hármasokat és továbbadja a VLR-nek. A $K_i$-t és az előállítást az **AuC** végzi.' },
          { when: { kind: 'term', accept: ['eir'] }, msg: 'Az EIR a készüléket (IMEI) ellenőrzi, nem az előfizetőt hitelesíti. A $K_i$ az **AuC**-ben van.' },
        ],
        explain: 'Az **AuC** a SIM titkos kulcsából ($K_i$) és egy véletlen számból (RAND) előállítja a várt választ (SRES) és a rejtjelkulcsot ($K_c$). A $K_i$ soha nem hagyja el az AuC-t és a SIM-et.',
      },
      {
        id: 'eir',
        prompt: 'Készülék-nyilvántartás: IMEI-listák (fehér, fekete, szürke). Melyik ez?',
        hints: ['Equipment …'],
        expected: { kind: 'term', accept: ['eir'] },
        mistakes: [
          { when: { kind: 'term', accept: ['auc'] }, msg: 'Az AuC az **előfizetőt** (SIM) hitelesíti. A **készüléket** (IMEI) az EIR ellenőrzi.' },
        ],
        explain: 'Az **EIR** (Equipment Identity Register) a készülékek IMEI-azonosítóit tartja nyilván listákban.',
      },
      {
        id: 'szurke',
        prompt: 'Mit jelent, ha egy készülék IMEI-je az EIR **szürke** listáján van?',
        hints: ['Három lista: engedélyezett, tiltott, és egy köztes.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Megfigyelt készülék, de továbbra is használható', correct: true },
            { text: 'Tiltott készülék, például lopott', why: 'Ez a **fekete** lista: a tiltott (pl. lopott) készülékeké.' },
            { text: 'Engedélyezett, rendben lévő készülék', why: 'Ez a **fehér** lista.' },
            { text: 'Ismeretlen gyártmány, nem kapcsolódhat', why: 'Ilyen lista nincs. A szürke lista a megfigyelt, de használható készülékeké.' },
          ],
        },
        explain: 'EIR-listák: **fehér** = engedélyezett, **fekete** = tiltott (pl. lopott), **szürke** = megfigyelt, de használható.',
      },
    ],
    summary: `| adatbázis | mit tárol |
|---|---|
| **HLR** | honi: törzsadatok, melyik VLR alatt van; IMSI–MSISDN |
| **VLR** | látogatói: ideiglenes adatok, TMSI, helyterület |
| **AuC** | $K_i$; RAND, SRES, $K_c$ hármasok |
| **EIR** | IMEI-listák: fehér / fekete / szürke |

**Csapda:** az AuC hitelesíti az előfizetőt (SIM), az EIR a készüléket (IMEI).`,
  },

  // ------------------------------------------------------------------ K125
  {
    id: 'ka_125',
    exam: 'K 125',
    topic: 'ka16',
    title: 'GSM-hálózatelemek: BTS, BSC, MSC, GMSC',
    statement: `A GSM-hálózat elemei között van a BTS, a BSC, az MSC és a GMSC.

**Kérdés:** Mi az egyes elemek feladata?`,
    source: 'Tankönyv 9.4. (betűszavak)',
    start: `Haladj a mobiltól befelé: a rádiós adó-vevő (cella) → ennek vezérlője (több cella) → kapcsolóközpont → a hálózat kapuja a külvilág felé. Minden lépés egy leírást ad, nevezd meg az elemet. A végén egy ökölszabály: melyik elem értesül elsőként egy eseményről.`,
    steps: [
      {
        id: 'bts',
        prompt: 'Bázisállomás: a rádiós adó-vevő egy cellában, ezzel beszél közvetlenül a mobil. Melyik elem?',
        hints: ['Base Transceiver …'],
        expected: { kind: 'term', accept: ['bts'] },
        mistakes: [
          { when: { kind: 'term', accept: ['bsc'] }, msg: 'A BSC a bázisállomások **vezérlője**, nincs antennája. A mobil a **BTS**-sel beszél.' },
        ],
        explain: 'A **BTS** (Base Transceiver Station) a cella rádiós adó-vevője: a rádiós szakasz végpontja a hálózat oldalán.',
      },
      {
        id: 'bsc',
        prompt: 'Bázisállomás-vezérlő: több BTS-t irányít, kiosztja a rádiós csatornákat, és intézi a hívásátadás egy részét. Melyik elem?',
        hints: ['Base Station Controller.'],
        expected: { kind: 'term', accept: ['bsc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['msc'] }, msg: 'Az MSC kapcsol és irányít, de a **rádiós** erőforrásokat (csatornákat) a **BSC** osztja ki.' },
        ],
        explain: 'A **BSC** több BTS-t vezérel, kiosztja a rádiós csatornákat, és a saját BTS-ei közötti hívásátadást maga intézi.',
      },
      {
        id: 'msc',
        prompt: 'Mobil kapcsolóközpont: hívásirányítás és kapcsolás, mellette a VLR. Melyik elem?',
        hints: ['Mobile Switching Centre.'],
        expected: { kind: 'term', accept: ['msc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['gmsc'] }, msg: 'A GMSC egy **különleges** MSC: a kívülről érkező hívások kapuja. Az általános kapcsolóközpont, mellette a VLR-rel, az **MSC**.' },
        ],
        explain: 'Az **MSC** kapcsolja és irányítja a hívásokat; a VLR mellette működik, és a BSC-k közötti átadást is ő intézi.',
      },
      {
        id: 'gmsc',
        prompt: 'Átjáró: a hálózatba kívülről érkező hívást fogadja, és lekérdezi a hívott HLR-jét. Melyik elem?',
        hints: ['Gateway …'],
        expected: { kind: 'term', accept: ['gmsc'] },
        mistakes: [
          { when: { kind: 'term', accept: ['msc'] }, msg: 'Közel jársz: ez az MSC **átjáró** szerepű változata, a **GMSC** (Gateway MSC).' },
        ],
        explain: 'A **GMSC** (Gateway MSC) a hálózat kapuja: a kívülről (pl. vezetékes hálózatból vagy másik szolgáltatótól) érkező hívást fogadja, és SRI-vel lekérdezi a hívott HLR-jét.',
      },
      {
        id: 'okol',
        prompt: 'Egy mobil bontja a hívást. Melyik elem értesül erről **elsőként**?',
        hints: ['A mobil közvetlenül csak egy hálózatelemmel beszél.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A bontó mobil saját BTS-e', correct: true },
            { text: 'A bontó mobilt kiszolgáló MSC', why: 'Az MSC csak a BTS és a BSC után értesül. A mobil közvetlenül csak a saját **BTS**-ével beszél.' },
            { text: 'A másik fél BTS-e', why: 'A bontás a **kezdeményező** mobiltól indul, tehát az ő BTS-e tudja meg elsőként.' },
            { text: 'A bontó előfizető HLR-je', why: 'A HLR a hívás bontásában nem is vesz részt; elsőként a kezdeményező mobil **BTS**-e értesül.' },
          ],
        },
        explain: '**Ökölszabály:** egy esemény (hívásindítás, bontás) először a kezdeményező mobil **saját BTS**-én jelenik meg, utána értesül a hívás útjának többi eleme.',
      },
    ],
    summary: `| elem | feladat |
|---|---|
| **BTS** | rádiós adó-vevő egy cellában |
| **BSC** | több BTS vezérlése, csatornakiosztás, átadás egy része |
| **MSC** | hívásirányítás, kapcsolás, mellette a VLR |
| **GMSC** | kívülről érkező hívás fogadása, HLR-lekérdezés |

**Ökölszabály:** egy eseményről elsőként a kezdeményező mobil saját BTS-e értesül.`,
  },

  // ------------------------------------------------------------------ K126
  {
    id: 'ka_126',
    exam: 'K 126',
    topic: 'ka16',
    title: 'GSM-azonosítók: IMSI, IMEI, MSISDN, TMSI',
    statement: `A GSM-ben egy előfizetőhöz és a készülékéhez négyféle azonosító tartozik: IMSI, IMEI, MSISDN és TMSI.

**Kérdés:** Mit azonosítanak az egyes azonosítók, és hol használják őket?`,
    source: 'összefoglaló 01 §9 (azonosítók)',
    start: `Válaszd szét a négy azonosítót két kérdéssel:

- **mit** azonosít: az előfizetést (SIM) vagy a készüléket?
- **állandó** vagy **ideiglenes**, és ki látja (a hívó, a hálózat belseje, a rádiós szakasz)?

Az IMSI és a TMSI egy betűben tér el: figyelj, melyik az állandó.`,
    steps: [
      {
        id: 'imsi',
        prompt: 'Az előfizető nemzetközi azonosítója, a SIM-en van; a hálózaton belül ez azonosítja az előfizetést. Melyik?',
        hints: ['International Mobile Subscriber Identity.'],
        expected: { kind: 'term', accept: ['IMSI', 'International Mobile Subscriber Identity'] },
        mistakes: [
          { when: { kind: 'term', accept: ['TMSI'] }, msg: 'A TMSI **ideiglenes**, a VLR osztja ki. Az állandó, SIM-en lévő azonosító az **IMSI**.' },
          { when: { kind: 'term', accept: ['MSISDN'] }, msg: 'Az MSISDN a hívószám, ezt tárcsázzák. A hálózaton belüli előfizető-azonosító az **IMSI**.' },
        ],
        explain: 'Az **IMSI** a SIM-en tárolt, állandó előfizető-azonosító; a hálózat ezzel azonosítja az előfizetést (pl. a HLR-ben, hitelesítésnél).',
      },
      {
        id: 'imei',
        prompt: 'A készülék gyári azonosítója, az EIR ezt ellenőrzi. Melyik?',
        hints: ['International Mobile Equipment Identity.'],
        expected: { kind: 'term', accept: ['IMEI', 'International Mobile Equipment Identity'] },
        mistakes: [
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI az **előfizetést** (SIM) azonosítja. A készülék gyári azonosítója az **IMEI** (Equipment).' },
        ],
        explain: 'Az **IMEI** a készüléket azonosítja, nem az előfizetést: SIM-cserével nem változik. Az EIR ez alapján tilthat le pl. egy lopott készüléket.',
      },
      {
        id: 'msisdn',
        prompt: 'A hívószám, ezt tárcsázzák. Melyik azonosító?',
        hints: ['Hat betűs rövidítés, a vége ISDN.'],
        expected: { kind: 'term', accept: ['MSISDN', 'hívószám', 'telefonszám'] },
        mistakes: [
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI-t a hívó nem ismeri. A tárcsázott hívószám az **MSISDN**; ehhez a HLR rendeli hozzá az IMSI-t.' },
        ],
        explain: 'Az **MSISDN** a hívószám. A HLR rendeli hozzá az IMSI-t, ezért bejövő hívásnál a HLR-t kell lekérdezni.',
      },
      {
        id: 'tmsi',
        prompt: 'Ideiglenes azonosító, amelyet a rádiós szakaszon (például pagingnél) küldenek az IMSI helyett. Melyik?',
        hints: ['Temporary …'],
        expected: { kind: 'term', accept: ['TMSI', 'Temporary Mobile Subscriber Identity'] },
        mistakes: [
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI-t éppen **nem** küldik a rádiós szakaszon, mert állandó, és követhetővé tenné az előfizetőt. Helyette a **TMSI** megy.' },
        ],
        explain: 'A **TMSI** ideiglenes, 32 bites azonosító. A rádiós szakaszon ezt küldik az IMSI helyett, hogy a lehallgató ne tudja követni az előfizetőt.',
      },
      {
        id: 'tmsi_ki',
        prompt: 'Melyik adatbázis osztja ki a TMSI-t?',
        hints: ['Az az adatbázis, amely a területén lévő mobilok ideiglenes adatait tárolja.'],
        expected: { kind: 'term', accept: ['vlr'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR az állandó adatokat tárolja. Az ideiglenes TMSI-t a látogatott **VLR** osztja ki.' },
          { when: { kind: 'term', accept: ['auc'] }, msg: 'Az AuC a hitelesítéshez kell ($K_i$, hármasok). A TMSI-t a **VLR** osztja ki.' },
        ],
        explain: 'A **VLR** osztja ki a TMSI-t; ezért a TMSI csak egy VLR területén belül egyértelmű, VLR-váltáskor újat kap a mobil.',
      },
    ],
    summary: `| azonosító | mit azonosít | hol használják |
|---|---|---|
| **IMSI** | előfizető (SIM), állandó | hálózaton belül, HLR, hitelesítés |
| **IMEI** | készülék | EIR ellenőrzi |
| **MSISDN** | hívószám | ezt tárcsázzák; HLR: MSISDN ↔ IMSI |
| **TMSI** | ideiglenes, 32 bit | rádiós szakasz (paging); a VLR osztja ki |

**Csapda:** a rádiós szakaszon a TMSI megy, nem az IMSI; az IMEI a készülék, nem az előfizető.`,
  },

  // ------------------------------------------------------------------ K127
  {
    id: 'ka_127',
    exam: 'K 127',
    topic: 'ka16',
    title: 'GSM: VAD, FDM + TDM, FNR',
    statement: `A GSM-ről három állítást kell megmagyarázni: hangaktivitás-érzékelést (VAD) használ, FDM-et és TDM-et is alkalmaz, és van FNR-adatbázisa.

**Kérdés:** Mit jelent a VAD, mit jelent az FDM és a TDM együttes használata, és mire való az FNR?`,
    source: 'Tankönyv 9.4. és 10.6. (VAD, FNR, FDM, TDM)',
    start: `Három külön fogalom, vedd sorra őket:

- **VAD:** mi történik beszédszünetben az adóban és a vevőben?
- **FDM + TDM:** a sávot előbb frekvenciában osztják vivőkre, a vivőt pedig időben időrésekre. Egy beszélgetést két adat jelöl ki.
- **FNR:** mi a gond, ha egy előfizető másik szolgáltatóhoz viszi a számát?`,
    steps: [
      {
        id: 'vad',
        prompt: 'Mit csinál a mobil a VAD (hangaktivitás-érzékelés) miatt beszédszünetben, és mi ennek a haszna GSM-ben?',
        hints: ['Ha nincs mit átvinni, minek adni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem ad: kíméli az akkumulátort, kisebb az interferencia', correct: true },
            { text: 'Kisebb bitsebességgel kódolja a csendet tovább', why: 'GSM-ben a VAD lényege, hogy szünetben a mobil **nem ad** (csak ritkán küld zajleírást). Ez kíméli az akkumulátort és csökkenti az interferenciát.' },
            { text: 'Átadja az időrését egy másik beszélgetésnek', why: 'Az időrés a beszélgetésé marad. A VAD csak annyit tesz, hogy szünetben a mobil nem ad.' },
            { text: 'Nagyobb teljesítménnyel adja a háttérzajt', why: 'Épp ellenkezőleg: szünetben a mobil nem ad, így csökken az interferencia és a fogyasztás.' },
          ],
        },
        explain: 'A **VAD** felismeri a beszédszünetet, ilyenkor a mobil nem ad. GSM-ben ez kíméli az akkumulátort és a rádiós interferenciát csökkenti; VoIP-ban kevesebb csomag megy.',
      },
      {
        id: 'komfort',
        prompt: 'Mit állít elő a vevő a szünetben, hogy a vonal ne tűnjön megszakadtnak?',
        hints: ['Teljes csend helyett halk háttér…'],
        expected: { kind: 'term', accept: ['komfortzaj', 'comfort noise', 'kényelmi zaj', 'háttérzaj', 'CN'] },
        mistakes: [
          { when: { kind: 'term', accept: ['csend', 'semmit', 'csendet'] }, msg: 'Teljes csendnél a hallgató azt hinné, megszakadt a vonal. Ezért a vevő **komfortzajt** állít elő.' },
        ],
        explain: 'A vevő **komfortzajt** (comfort noise) állít elő, hogy a beszédszünetben se legyen teljes csend, és a vonal ne tűnjön megszakadtnak.',
      },
      {
        id: 'fdm',
        prompt: 'FDM: a GSM-sáv vivőkre van osztva. Mekkora sávszélességű egy vivő?',
        hints: ['A kártyák jelölésében a vivő egy frekvenciapár; egy irányban ennyi a sávja.'],
        expected: { kind: 'number', value: 200, unit: 'kHz', tol: 0.001 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'kHz' }, msg: 'Ez a 200 kHz nyolcada: időrésenként „jutó” sáv. A vivő maga **200 kHz**; a nyolc beszélgetés időben osztozik rajta, nem frekvenciában.' },
        ],
        explain: 'FDM: a GSM-sáv **200 kHz**-es vivőkre van osztva (a kártyák jelölésében vivő = 200 kHz-es frekvenciapár).',
      },
      {
        id: 'tdm',
        prompt: 'TDM: hány időrésből áll egy keret egy vivőn?',
        hints: ['Egy vivőn ennyi beszélgetés osztozik (teljes sebességű beszédnél).'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 32, unit: '' }, msg: 'A 32 időrés a vezetékes **E1** keretéé. A GSM TDMA-kerete **8** időrésből áll.' },
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'A GSM TDMA-keret **8** időrésből áll (félsebességű beszédnél fér el 16 beszélgetés, de a keret attól még 8 időrés).' },
        ],
        explain: 'TDM: minden vivőn egy keret **8 időrésből** áll, egy időrés egy beszélgetésé. Egy beszélgetést tehát **egy vivő és egy időrés** jelöl ki (FDM + TDM együtt).',
      },
      {
        id: 'fnr',
        prompt: 'Melyik adatbázis mondja meg, melyik szolgáltatóhoz került át egy hívószám (számhordozás)?',
        hints: ['Három betűs rövidítés, a vége NR.'],
        expected: { kind: 'term', accept: ['FNR', 'Flexible Number Register', 'számhordozhatósági adatbázis'] },
        mistakes: [
          { when: { kind: 'term', accept: ['hlr'] }, msg: 'A HLR tárolja az előfizető adatait, de előbb meg kell találni, **melyik** szolgáltató HLR-je az. Ezt mondja meg az **FNR**.' },
        ],
        explain: 'Az **FNR** számhordozhatósági adatbázis: megmondja, melyik szolgáltatóhoz került át egy hívószám, így a hívás és az SMS a jó HLR-hez jut.',
      },
    ],
    summary: `- **VAD:** beszédszünetben a mobil nem ad (akkumulátor, interferencia); a vevő **komfortzajt** állít elő.
- **FDM:** 200 kHz-es vivők. **TDM:** vivőnként 8 időrés. Egy beszélgetés = egy vivő + egy időrés.
- **FNR:** számhordozás; a hívást/SMS-t a jó HLR-hez irányítja.

**Csapda:** a 32 időrés az E1-é, a GSM-keret 8 időrésű.`,
  },

  // ------------------------------------------------------------------ K128
  {
    id: 'ka_128',
    exam: 'K 128',
    topic: 'ka16',
    title: 'Barangolás két hálózatban: EIR, bontás, SMSC',
    statement: `MS-A az $\\alpha$ hálózat előfizetője és a $\\beta$ hálózatban van. MS-B a $\\beta$ előfizetője és az $\\alpha$ hálózatban van. MS-A felhívja MS-B-t, a beszélgetés végén MS-B bont, később MS-A SMS-t küld MS-B-nek.

**Kérdés:** Melyik EIR ellenőrzi MS-A készülékét, ki értesül elsőként a bontásról, és melyik SMSC kézbesíti az SMS-t?`,
    source: '5-ösöm 27. oldal (Tankönyv o9.2)',
    start: `Írd fel egy kis táblázatba: MS-A honos hálózata $\\alpha$, de a $\\beta$-ban van; MS-B honos hálózata $\\beta$, de az $\\alpha$-ban van. Utána alkalmazd az ökölszabályt:

- **HLR a hívotté**, **SMSC a küldőé**, **EIR a kiszolgáló hálózaté**;
- egy eseményről elsőként a kezdeményező mobil **saját BTS**-e értesül.

A választ hálózattal együtt add meg, pl. „EIR β” vagy „EIR_alfa”.`,
    steps: [
      {
        id: 'eir',
        prompt: 'Melyik EIR ellenőrzi MS-A készülékét? (elem + hálózat)',
        hints: ['A készüléket az a hálózat ellenőrzi, ahol éppen van.', 'MS-A a $\\beta$ hálózatban van.'],
        expected: { kind: 'term', accept: ['EIR_beta'] },
        mistakes: [
          { when: { kind: 'term', accept: ['EIR_alfa'] }, msg: 'Az $\\alpha$ MS-A **honos** hálózata, de a készüléket a **kiszolgáló** hálózat ellenőrzi: MS-A a $\\beta$-ban van, ezért az MSC$_\\beta$ az EIR$_\\beta$-nál ellenőriz.' },
        ],
        explain: 'Az EIR-t a **kiszolgáló** MSC kérdezi le. MS-A a $\\beta$ hálózatban van, ezért az MSC$_\\beta$ az **EIR$_\\beta$**-nál ellenőrzi az IMEI-t.',
      },
      {
        id: 'hlr',
        prompt: 'A hívás felépítésekor melyik HLR-t kérdezik le MS-B helyéért? (elem + hálózat)',
        hints: ['HLR a hívotté: a hívott **honos** HLR-je.', 'MS-B a $\\beta$ előfizetője.'],
        expected: { kind: 'term', accept: ['HLR_beta'] },
        mistakes: [
          { when: { kind: 'term', accept: ['HLR_alfa'] }, msg: 'MS-B az $\\alpha$ hálózatban **tartózkodik**, de a $\\beta$ előfizetője. A HLR mindig a honos hálózaté: **HLR$_\\beta$**.' },
        ],
        explain: 'A hívott (MS-B) honos HLR-jét kérdezik le: **HLR$_\\beta$**. Ez megmondja, hogy MS-B az $\\alpha$ hálózat egy MSC/VLR-je alatt van.',
      },
      {
        id: 'bontas',
        prompt: 'MS-B bont. Melyik elem értesül erről elsőként? (elem + hálózat)',
        hints: ['A bontást kezdeményező mobil közvetlenül csak a saját BTS-ével beszél.', 'MS-B az $\\alpha$ hálózatban van.'],
        expected: { kind: 'term', accept: ['BTS_alfa'] },
        mistakes: [
          { when: { kind: 'term', accept: ['BTS_beta'] }, msg: 'Két hiba lehet itt: vagy MS-A BTS-ét vetted (de MS-B bont), vagy MS-B honos hálózatát. MS-B fizikailag az $\\alpha$-ban van: **BTS$_\\alpha$**.' },
          { when: { kind: 'term', accept: ['MSC_alfa'] }, msg: 'Az MSC csak a BTS és a BSC után értesül. Elsőként a bontó mobil saját BTS-e: **BTS$_\\alpha$**.' },
        ],
        explain: 'MS-B bont, és ő közvetlenül a saját (kiszolgáló) BTS-ével beszél. MS-B az $\\alpha$ hálózatban van, tehát elsőként a **BTS$_\\alpha$** értesül; utána a hívás útjának minden eleme.',
      },
      {
        id: 'smsc',
        prompt: 'MS-A SMS-t küld MS-B-nek. Melyik SMSC fogadja és kézbesíti? (elem + hálózat)',
        hints: ['SMSC a küldőé: a küldő **honos** SMSC-je, akárhol van.', 'MS-A az $\\alpha$ előfizetője.'],
        expected: { kind: 'term', accept: ['SMSC_alfa'] },
        mistakes: [
          { when: { kind: 'term', accept: ['SMSC_beta'] }, msg: 'MS-A ugyan a $\\beta$-ban van (és a címzett is $\\beta$-előfizető), de az SMS-t a **küldő honos** SMSC-je fogadja: **SMSC$_\\alpha$**.' },
        ],
        explain: 'Az SMS-t a küldő (MS-A) **honos** SMSC-je fogadja és kézbesíti, akárhol van: **SMSC$_\\alpha$**.',
      },
    ],
    summary: `| kérdés | válasz | szabály |
|---|---|---|
| EIR (MS-A készüléke) | EIR$_\\beta$ | EIR a kiszolgáló hálózaté |
| HLR (hívott MS-B) | HLR$_\\beta$ | HLR a hívotté (honos) |
| bontás elsőként | BTS$_\\alpha$ | a bontó mobil saját BTS-e |
| SMS kézbesítése | SMSC$_\\alpha$ | SMSC a küldőé (honos) |

**Csapda:** a „honos” és a „tartózkodási” hálózat keverése. HLR és SMSC a honosé, EIR és BTS a kiszolgálóé.`,
  },

  // ------------------------------------------------------------------ K129
  {
    id: 'ka_129',
    exam: 'K 129',
    topic: 'ka16',
    title: 'Valós idejű média IP-n: jitter, TCP, IGMP',
    statement: `Hang- és képátvitelt akarunk megoldani best effort IP-hálózaton. A beszédet RTP-ben, UDP felett viszik, az IPTV pedig csoportos (multicast) címzést használ.

**Kérdés:** Mi nehezíti a valós idejű médiát IP-n, miért nem jó erre a TCP, és mire való az IGMP?`,
    source: 'ALL-IN, Tankönyv 11.6. (IP-média)',
    start: `A „best effort” azt jelenti: a hálózat igyekszik, de semmit nem garantál. Gondold végig, mi romolhat el egy csomagfolyammal útközben (időzítés, vesztés, sorrend, sávszélesség).

Utána: miért nem segít ezen a TCP újraküldése, mit tesz helyette az RTP, és hogyan jelzi a vevő a routernek, hogy egy multicast csatornát kér.`,
    steps: [
      {
        id: 'gondok',
        prompt: 'Sorold fel, mi nehezíti a valós idejű médiát best effort IP-hálózaton (négy dolog, vesszővel)!',
        hints: ['Időzítés, vesztés, sorrend, sávszélesség.', 'A változó késleltetés angol neve jitter.'],
        expected: {
          kind: 'set',
          items: [
            ['jitter', 'változó késleltetés', 'késleltetés-ingadozás', 'késleltetésingadozás', 'késleltetés'],
            ['csomagvesztés', 'vesztés', 'packet loss', 'csomagvesztes'],
            ['sorrendcsere', 'sorrend csere', 'sorrendcsere csomagoknál', 'átrendeződés', 'reordering'],
            ['nincs garantált sávszélesség', 'nincs garantált sáv', 'garantálatlan sávszélesség', 'sávszélesség'],
          ],
        },
        explain: 'Best effort IP-n: **változó késleltetés (jitter)**, **csomagvesztés**, **sorrendcsere**, és **nincs garantált sávszélesség**. A valós idejű média mindegyikre érzékeny: a lejátszásnak egyenletes ütemben kell jönnie.',
      },
      {
        id: 'tcp',
        prompt: 'Miért nem jó a TCP valós idejű médiára?',
        hints: ['Mikor érkezik meg az újraküldött csomag a lejátszás idejéhez képest?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Újraküld, de az addigra késő; torlódáskor lassít is', correct: true },
            { text: 'Nem tudja a csomagokat sorrendben átadni', why: 'A TCP éppen hogy sorrendben ad át. A baj az, hogy ehhez **újraküldésre** vár, és az a lejátszáshoz már késő.' },
            { text: 'Nem képes multicast címzésre, ezért semmire sem jó', why: 'A multicast valóban nem megy TCP-vel, de a beszédnél (unicast) is rossz: az újraküldés késleltet.' },
            { text: 'Túl nagy a fejléce, ezért nem fér el a beszéd', why: 'A fejléc mérete nem a fő gond. A probléma az újraküldés és a torlódásvezérlés miatti **késleltetés**.' },
          ],
        },
        explain: 'A TCP az elveszett csomagot újraküldi, de mire megérkezik, a lejátszásnál már késő; a torlódásvezérlése ráadásul visszafogja a sebességet. A vevő a későn érkező csomagot inkább **eldobja**.',
      },
      {
        id: 'rtp',
        prompt: 'Mit ad az RTP a csomagokhoz, hogy a vevő helyreállíthassa az ütemet és a sorrendet? (két dolog, vesszővel)',
        hints: ['Egy az időzítéshez, egy a sorrendhez és a vesztés észleléséhez.'],
        expected: {
          kind: 'set',
          items: [
            ['időbélyeg', 'timestamp', 'időbélyegző', 'időpecsét'],
            ['sorszám', 'sequence number', 'sorszámozás', 'sorszámot'],
          ],
          optional: [['SSRC'], ['payload type', 'kodek azonosító']],
        },
        explain: 'Az RTP **időbélyeget** (a lejátszás ütemezéséhez, a jitter kiegyenlítéséhez) és **sorszámot** (a sorrend helyreállításához és a vesztés észleléséhez) ad a csomagokhoz.',
      },
      {
        id: 'igmp',
        prompt: 'Melyik protokollal jelzi a vevő a routernek, hogy melyik multicast csoport (pl. IPTV-csatorna) forgalmát kéri?',
        hints: ['Internet Group Management Protocol.'],
        expected: { kind: 'term', accept: ['IGMP', 'Internet Group Management Protocol'] },
        mistakes: [
          { when: { kind: 'term', accept: ['RTP', 'RTCP'] }, msg: 'Az RTP/RTCP a médiafolyamot viszi és minősíti, nem kezeli a csoporttagságot. Erre az **IGMP** való.' },
          { when: { kind: 'term', accept: ['SIP'] }, msg: 'A SIP hívásfelépítő jelzés (unicast hívásokhoz). A multicast csoporttagságot az **IGMP** kezeli.' },
        ],
        explain: 'Az **IGMP** a multicast csoporttagság kezelése: a vevő ezzel jelzi a routernek, melyik csoport (pl. IPTV-csatorna) forgalmát kéri, így a router csak a kért csatornákat küldi tovább.',
      },
    ],
    summary: `- **Gondok:** jitter, csomagvesztés, sorrendcsere, nincs garantált sávszélesség.
- **TCP:** az újraküldés későn ér célba, a torlódásvezérlés lassít → UDP + **RTP** (időbélyeg, sorszám); a késő csomagot a vevő eldobja.
- **IGMP:** multicast csoporttagság, a vevő ezzel kér egy IPTV-csatornát a routertől.

**Csapda:** valós idejű médiánál a késés rosszabb, mint a vesztés.`,
  },

  // ------------------------------------------------------------------ K130
  {
    id: 'ka_130',
    exam: 'K 130',
    topic: 'ka16',
    title: 'Ütemezés: szigorú prioritás, FQ, WFQ',
    statement: `Egy router kimenetén több forgalmi folyam osztozik, és el kell dönteni, melyik csomag mehet ki előbb.

**Kérdés:** Hogyan működik a szigorú prioritás, a fair queuing és a súlyozott fair queuing (WFQ), és mi az előnyük?`,
    source: 'ALL-IN, Tankönyv 11.6. és o10.5 (ütemezés)',
    start: `Mindhárom ütemezőnél két kérdést tegyél fel: **ki megy előbb**, és **kaphat-e minden folyam valamennyit**? A szigorú prioritás egyszerű, de egy kérdésben elbukik; a fair queuing ezt javítja, a WFQ pedig ehhez súlyokat ad.`,
    steps: [
      {
        id: 'prio',
        prompt: 'Szigorú prioritás: mindig a magasabb prioritású sor megy előbb. Mi a hátránya?',
        hints: ['Mi történik az alacsony prioritású sorral, ha a magas prioritású sor sosem ürül ki?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A nagy forgalmú magas sor kiéheztetheti a többit', correct: true },
            { text: 'A magas prioritású csomagok is sokat várnak', why: 'A magas prioritású sor épp a legkevesebbet vár. A gond az **alacsony** prioritású soroké: kiéheztetés.' },
            { text: 'Minden folyam pontosan egyenlő részt kap', why: 'Ez a fair queuing tulajdonsága. A szigorú prioritásnál épp nincs ilyen garancia.' },
            { text: 'Bonyolult, folyamonként külön sort igényel', why: 'Folyamonkénti sor a fair queuing jellemzője. A szigorú prioritás egyszerű; a hátránya a kiéheztetés.' },
          ],
        },
        explain: 'Szigorú prioritásnál az alacsonyabb sor csak akkor kerül sorra, ha a magasabb üres. Ha a magas prioritású forgalom nagy, az alacsony sorok **kiéheznek** (sosem kerülnek sorra).',
      },
      {
        id: 'fq',
        prompt: 'Hogyan működik a fair queuing?',
        hints: ['Folyamonként külön sor, és az ütemező …'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Folyamonként külön sor, körbejárva kiszolgálva', correct: true },
            { text: 'Egy közös sor, érkezési sorrendben (FIFO)', why: 'Ez a sima FIFO: egy nagy forgalmú folyam ott is kiszoríthatja a többit. A fair queuing folyamonként külön sort tart.' },
            { text: 'Mindig a legrövidebb csomag megy előbb', why: 'A fair queuing nem csomaghossz szerint dönt, hanem a folyamok sorait körbejárva szolgálja ki.' },
            { text: 'A folyamok súlyuk arányában kapnak sávot', why: 'Ez már a **súlyozott** változat (WFQ). A sima fair queuing minden folyamnak egyenlő részt ad.' },
          ],
        },
        explain: 'Fair queuing: **folyamonként külön sor**, az ütemező körbejárva szolgálja ki őket. Nincs kiéheztetés, minden folyam egyenlő részt kap.',
      },
      {
        id: 'wfq',
        prompt: 'Melyik ütemező ad a folyamoknak a súlyuk arányában sávot úgy, hogy mindenkinek van garantált minimuma?',
        hints: ['A fair queuing súlyozott változata, három betűs rövidítés.'],
        expected: { kind: 'term', accept: ['WFQ', 'súlyozott fair queuing', 'weighted fair queuing', 'súlyozott fair queueing'] },
        mistakes: [
          { when: { kind: 'term', accept: ['fair queuing', 'FQ'] }, msg: 'A sima fair queuing **egyenlő** részt ad mindenkinek. Súlyarányos elosztás: **WFQ**.' },
          { when: { kind: 'term', accept: ['szigorú prioritás', 'prioritás', 'PQ'] }, msg: 'A szigorú prioritás nem garantál minimumot, kiéheztethet. Súlyarányos, garantált minimumú: **WFQ**.' },
        ],
        explain: 'A **WFQ** (súlyozott fair queuing) a fair queuing súlyokkal: a fontosabb folyam többet kap, de **mindenkinek van garantált minimuma**, nincs kiéheztetés.',
      },
    ],
    summary: `| ütemező | működés | előny / hátrány |
|---|---|---|
| szigorú prioritás | mindig a magasabb sor megy | egyszerű; **kiéheztetés** |
| fair queuing | folyamonként sor, körbejárás | nincs kiéheztetés, egyenlő rész |
| WFQ | ugyanez súlyokkal | súlyarányos sáv, garantált minimum |

**Csapda:** az egyenlő elosztás az FQ, a súlyarányos a WFQ.`,
  },

  // ------------------------------------------------------------------ K131
  {
    id: 'ka_131',
    exam: 'K 131',
    topic: 'ka16',
    title: 'E1 (PDH): csatornák, TS0, TS16, időrés',
    statement: `Az európai digitális telefonhálózat első szintje az E1: $2{,}048\\ \\mathrm{Mbit/s}$, $125\\ \\mu\\mathrm{s}$-os keret, $32$ időrés, időrésenként $8$ bit.

**Kérdés:** Hány beszédcsatornát visz az E1, mire való a TS0 és a TS16 időrés, és mekkora egy időrés hossza?`,
    source: 'ALL-IN, Tankönyv 9.11. (PDH, E1)',
    start: `A keret ritmusát a $8\\ \\mathrm{kHz}$-es mintavétel adja: $125\\ \\mu\\mathrm{s}$-onként minden csatornából egy 8 bites minta érkezik, ez egy keret. Ellenőrzés: $R_b=32\\cdot8\\cdot8000=2{,}048\\ \\mathrm{Mbit/s}$.

A 32 időrésből kettő nem beszédet visz: nézd meg, melyik mire kell. Az időrés hossza a keretidő egyenlő részre osztva. A végén a TS16 jelzéskapacitását oszd szét a csatornák között.`,
    steps: [
      {
        id: 'csatorna',
        prompt: 'Hány beszédcsatornát visz az E1?',
        hints: ['32 időrésből kettő nem beszédet visz.', '$32-2$'],
        expected: { kind: 'number', value: 30, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 32, unit: '' }, msg: 'A 32 az összes időrés. A TS0 (szinkron) és a TS16 (jelzés) nem visz beszédet: $32-2=30$.' },
          { when: { kind: 'number', value: 31, unit: '' }, msg: 'Csak a TS0-t vonod le. A TS16 is foglalt (jelzés): $32-2=30$.' },
        ],
        explain: `**Képlet:** beszédcsatornák $=32-2$

**Számolva:** $30$ csatorna. A TS0 és a TS16 szolgálati célú, a többi 30 időrés egy-egy 64 kbit/s-os beszédcsatorna ($8\\ \\mathrm{bit}\\cdot8000\\ \\mathrm{Hz}$).`,
      },
      {
        id: 'ts0',
        prompt: 'Mire való a TS0 időrés?',
        hints: ['A vevőnek tudnia kell, hol kezdődik a keret.'],
        expected: { kind: 'term', accept: ['keretszinkron', 'szinkron', 'szinkronizálás', 'keretszinkronizálás', 'frame sync', 'keretszinkronizáció'] },
        mistakes: [
          { when: { kind: 'term', accept: ['jelzés', 'jelzésátvitel', 'signalling'] }, msg: 'A jelzés a **TS16**-é. A TS0 a **keretszinkront** viszi: ebből tudja a vevő, hol kezdődik a keret.' },
        ],
        explain: 'A **TS0** a **keretszinkron**: egy ismert bitminta, amelyből a vevő megtalálja a keret elejét, és így tudja, melyik bit melyik csatornáé.',
      },
      {
        id: 'ts16',
        prompt: 'Mire való a TS16 időrés?',
        hints: ['A beszédcsatornák hívásainak állapotát (foglalt, szabad, tárcsázás) is át kell vinni.'],
        expected: { kind: 'term', accept: ['jelzés', 'jelzésátvitel', 'jelzési', 'signalling', 'signaling', 'jelzések'] },
        mistakes: [
          { when: { kind: 'term', accept: ['keretszinkron', 'szinkron', 'szinkronizálás'] }, msg: 'A keretszinkron a **TS0**-é. A TS16 a 30 beszédcsatorna **jelzését** viszi.' },
        ],
        explain: 'A **TS16** a **jelzést** viszi: egy 16 keretes multikeretben ($16\\cdot125\\ \\mu\\mathrm{s}=2\\ \\mathrm{ms}$) váltva a 30 csatorna jelzését.',
      },
      {
        id: 'idores',
        prompt: 'Mekkora egy időrés hossza?',
        hints: ['A keretidő 32 egyenlő időrésre oszlik.', '$125\\ \\mu\\mathrm{s}/32$'],
        expected: { kind: 'number', value: 3.906, unit: 'µs', tol: 0.01 },
        placeholder: 'µs',
        mistakes: [
          { when: { kind: 'number', value: 15.625, unit: 'µs' }, msg: 'A keretidőt 8-cal osztottad (bitek száma időrésenként). Időrésből **32** van: $125/32$.' },
          { when: { kind: 'number', value: 0.488, unit: 'µs' }, msg: 'Ez egy **bit** hossza ($1/2{,}048\\ \\mathrm{Mbit/s}$). Egy időrés 8 bit: $125/32\\ \\mu\\mathrm{s}$.' },
          { when: { kind: 'number', value: 4.167, unit: 'µs' }, msg: 'Csak 30 időréssel osztottál. A keretben mind a **32** időrés (TS0 és TS16 is) helyet foglal: $125/32$.' },
        ],
        explain: `**Képlet:** $T_\\text{időrés}=\\dfrac{T_\\text{keret}}{32}$, ahol $T_\\text{keret}=\\dfrac1{f_s}=\\dfrac1{8000\\ \\mathrm{Hz}}$

**Behelyettesítés:** $T_\\text{keret}\\mapsto125\\ \\mu\\mathrm{s}$

**Számolva:** $T_\\text{időrés}=3{,}906\\ \\mu\\mathrm{s}\\approx3{,}9\\ \\mu\\mathrm{s}$`,
      },
      {
        id: 'jelzes_seb',
        prompt: 'A TS16 egy 16 keretes multikeretben csatornánként 4 bit jelzést visz. Mekkora egy csatorna jelzési sebessége?',
        hints: ['Egy multikeret hossza $16\\cdot125\\ \\mu\\mathrm{s}$.', '$4\\ \\mathrm{bit}/2\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 2, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez a teljes TS16 kapacitása ($8\\ \\mathrm{bit}\\cdot8000\\ \\mathrm{Hz}$). Csatornánként 4 bit jut multikeretenként (2 ms): $4/2\\ \\mathrm{ms}$.' },
          { when: { kind: 'number', value: 32, unit: 'kbit/s' }, msg: 'A 4 bitet egyetlen keretre (125 µs) vetítetted. Egy csatorna jelzése csak **multikeretenként** (2 ms) egyszer jön.' },
        ],
        explain: `**Képlet:** $r_\\text{jelzés}=\\dfrac{4\\ \\mathrm{bit}}{16\\,T_\\text{keret}}$

**Behelyettesítés:** $16\\cdot125\\ \\mu\\mathrm{s}=2\\ \\mathrm{ms}$

**Számolva:** $r_\\text{jelzés}=\\dfrac{4\\ \\mathrm{bit}}{2\\ \\mathrm{ms}}=2\\ \\mathrm{kbit/s}$ csatornánként. (Ellenőrzés: $30\\cdot2=60\\ \\mathrm{kbit/s}<64\\ \\mathrm{kbit/s}$, belefér a TS16-ba.)`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| beszédcsatornák | $32-2=30$ |
| TS0 | keretszinkron |
| TS16 | jelzés (16 keretes multikeret, 2 ms; 2 kbit/s csatornánként) |
| időrés | $125/32\\approx3{,}9\\ \\mu\\mathrm{s}$ |

**PDH:** pleziokron digitális hierarchia: a központok órái csak közel egyformák, nem közösek.

**Csapda:** az időrés hosszánál mind a 32 időrés számít, nem csak a 30 beszédcsatorna.`,
  },
]
