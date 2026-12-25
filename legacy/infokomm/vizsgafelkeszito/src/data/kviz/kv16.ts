import type { QuizItem } from '../../engine/types'

// 16. téma: Elmélet: telefónia, hívásfolyamatok
export const items: QuizItem[] = [
  {
    id: 'kv16_001', tema: 16, kind: 'fogalom',
    q: 'Mit tárol a GSM HLR-je?',
    correct: 'Az előfizetők törzsadatát és az aktuális VLR-jüket',
    wrong: [
      { text: 'A területén lévő mobilok ideiglenes adatait', tema: 16, is: 'Ez a VLR, a látogatói adatbázis (TMSI, helyterület).' },
      { text: 'A SIM titkos kulcsát és a hitelesítő hármasokat', tema: 16, is: 'Ez az AuC: tárolja a $K_i$-t, és előállítja a RAND, SRES, $K_c$ hármast.' },
    ],
    why: 'A HLR a honi adatbázis: csak itt van meg az IMSI és a hívószám összerendelése, és innen tudja a hálózat, melyik MSC/VLR felé kell irányítani a hívást.',
    jel: [['K_i', 'a SIM titkos kulcsa [bit]'], ['K_c', 'titkosító kulcs [bit]']],
    source: 'kártya K124',
  },
  {
    id: 'kv16_002', tema: 16, kind: 'fogalom',
    q: 'Mit tárol a VLR?',
    correct: 'A területén lévő mobilok ideiglenes adatait (TMSI, helyterület)',
    wrong: [
      { text: 'Az előfizetők törzsadatát és az aktuális VLR-jüket', tema: 16, is: 'Ez a HLR, a honi adatbázis.' },
      { text: 'A készülékek IMEI-jét fehér, fekete és szürke listán', tema: 16, is: 'Ez az EIR, a készülék-nyilvántartás.' },
    ],
    why: 'A VLR a látogatói adatbázis az MSC mellett: aki éppen ott van, annak ideiglenes adatai. VLR-váltáskor a HLR is frissül.',
    source: 'kártya K124',
  },
  {
    id: 'kv16_003', tema: 16, kind: 'fogalom',
    q: 'Mi az AuC feladata?',
    correct: 'Tárolja a $K_i$ kulcsot, előállítja a RAND, SRES, $K_c$ hármast',
    wrong: [
      { text: 'Tárolja a készülékek IMEI-listáit: fehér, fekete, szürke', tema: 16, is: 'Ez az EIR, a készülék-nyilvántartás.' },
      { text: 'Tárolja az IMSI és a hívószám (MSISDN) összerendelését', tema: 16, is: 'Ez a HLR: csak ott van meg ez az összerendelés.' },
    ],
    why: 'Az AuC a hitelesítési központ: a SIM titkos kulcsával ($K_i$) és egy véletlen számmal (RAND) kiszámolja a várt választ (SRES) és a titkosítási kulcsot ($K_c$).',
    jel: [['K_i', 'az előfizető titkos kulcsa (a SIM-en és az AuC-ben)'], ['K_c', 'a rádiós titkosítás kulcsa']],
    source: 'kártya K124',
  },
  {
    id: 'kv16_004', tema: 16, kind: 'fogalom',
    q: 'Mit ellenőriz az EIR?',
    correct: 'A készülék IMEI-jét fehér, fekete és szürke listán',
    wrong: [
      { text: 'Az előfizetőt a SIM titkos kulcsával (hitelesítés)', tema: 16, is: 'Ezt az AuC adataival végzik (RAND, SRES).' },
      { text: 'Hogy melyik szolgáltatóhoz került át a hívószám', tema: 16, is: 'Ezt az FNR, a számhordozhatósági adatbázis mondja meg.' },
    ],
    why: 'Az EIR a készülék-nyilvántartás: a lopott (fekete listás) készüléket kitilthatja. Mindig a kiszolgáló hálózat EIR-je ellenőriz.',
    source: 'kártya K124, K128',
  },
  {
    id: 'kv16_005', tema: 16, kind: 'összefüggés',
    q: 'Miért TMSI-t küldenek a rádiós szakaszon az IMSI helyett?',
    correct: 'Hogy az előfizető ne legyen követhető',
    wrong: [
      { text: 'Hogy a hordozott szám a jó HLR-hez jusson', tema: 16, is: 'Erre az FNR adatbázis való (számhordozhatóság).' },
      { text: 'Hogy a lopott készüléket ki lehessen tiltani', tema: 16, is: 'Erre az EIR fekete listája való (IMEI alapján).' },
    ],
    why: 'A TMSI ideiglenes, 32 bites azonosító, amelyet a VLR oszt ki. Kívülről nem köthető az előfizetőhöz.',
    source: 'kártya K126',
  },
  {
    id: 'kv16_006', tema: 16, kind: 'fogalom',
    q: 'Mi az MSISDN?',
    correct: 'Az előfizető hívószáma, ezt tárcsázzák',
    wrong: [
      { text: 'Az előfizető nemzetközi azonosítója a SIM-en', tema: 16, is: 'Ez az IMSI.' },
      { text: 'A készülék gyári azonosítója', tema: 16, is: 'Ez az IMEI, az EIR ellenőrzi.' },
    ],
    why: 'Az MSISDN a telefonszám. A HLR rendeli hozzá az IMSI-t, ezért bejövő hívásnál a HLR-t kell kérdezni.',
    source: 'kártya K126',
  },
  {
    id: 'kv16_007', tema: 16, kind: 'lépés',
    q: 'Bejövő GSM-hívásnál kihez fordul először a GMSC?',
    correct: 'A hívott honos HLR-jéhez (SRI)',
    wrong: [
      { text: 'A hívott látogatott MSC/VLR-jéhez', tema: 16, is: 'Ez a második lépés: a HLR válasza után jut ide a hívás, a VLR adja meg a helyterületet.' },
      { text: 'A küldő honos SMSC-jéhez', tema: 16, is: 'Ez az SMS útja: a küldött üzenetet a küldő honos SMSC-je fogadja.' },
    ],
    why: 'Csak a HLR tudja, melyik MSC/VLR alatt van a hívott. Utána az MSC-hez jut a hívás, és paging keresi meg a mobilt.',
    source: 'kártya K119',
  },
  {
    id: 'kv16_008', tema: 16, kind: 'fogalom',
    q: 'Mi a paging?',
    correct: 'A hálózat a helyterület minden cellájában szólítja a mobilt',
    wrong: [
      { text: 'A mobil új helyterületre lépve bejelenti a helyét', tema: 16, is: 'Ez a helyfrissítés (location update, LU).' },
      { text: 'A hálózat hívás közben átadja a mobilt a szomszéd cellának', tema: 16, is: 'Ez a hívásátadás (handover, HO).' },
    ],
    why: 'A VLR csak a helyterületet tudja, a cellát nem. Ezért bejövő hívásnál vagy SMS-nél a helyterület minden BTS-e kiküldi a TMSI-t.',
    source: 'kártya K119, K121',
  },
  {
    id: 'kv16_009', tema: 16, kind: 'fogalom',
    q: 'Mikor van hívásátadás (handover)?',
    correct: 'Folyamatban lévő hívás cellaváltásakor, szakadás nélkül',
    wrong: [
      { text: 'Hívás nélkül, új helyterületre lépve', tema: 16, is: 'Ilyenkor helyfrissítés (LU) van.' },
      { text: 'Bejövő hívásnál, ha a mobil cellája nem ismert', tema: 16, is: 'Ilyenkor paging van: a helyterület minden cellája szólítja a mobilt.' },
    ],
    why: 'A HO aktív hívást visz át egyik cellából a másikba. A BSC és az MSC intézi.',
    source: 'kártya K121',
  },
  {
    id: 'kv16_010', tema: 16, kind: 'fogalom',
    q: 'Mikor küld a mobil helyfrissítést (location update)?',
    correct: 'Hívás nélkül, új helyterületre lépve (és periodikusan)',
    wrong: [
      { text: 'Hívás közben, amikor másik cellába ér', tema: 16, is: 'Ilyenkor hívásátadás (HO) van, nem helyfrissítés.' },
      { text: 'Amikor a hálózat bejövő hívásnál keresi', tema: 16, is: 'Ez a paging: a mobil erre válaszol, de ez nem helyfrissítés.' },
    ],
    why: 'Az LU frissíti a VLR-t (VLR-váltáskor a HLR-t is). Bekapcsoláskor és periodikusan is van, de helyterületen belüli cellaváltás nem jár LU-val.',
    source: 'kártya K121',
  },
  {
    id: 'kv16_011', tema: 16, kind: 'fogalom',
    q: 'Roamingnál melyik hálózati elem fogadja és kézbesíti a küldött SMS-t?',
    correct: 'A küldő honos SMSC-je, akárhol van a küldő',
    wrong: [
      { text: 'A címzett honos HLR-je, akárhol van a címzett', tema: 16, is: 'Ezt kérdezi le az SMSC (SRI4SM), hogy megtudja, hol van a címzett; nem kézbesít.' },
      { text: 'A küldőt éppen kiszolgáló hálózat EIR-je', tema: 16, is: 'Ez ellenőrzi a küldő készülékét: az EIR mindig a kiszolgáló hálózaté.' },
    ],
    why: 'Ökölszabály: a HLR mindig a hívott (címzett) honos hálózatáé, az SMSC a küldőé, az EIR pedig a mobilt éppen kiszolgáló hálózaté.',
    source: 'kártya K120, K128',
  },
  {
    id: 'kv16_012', tema: 16, kind: 'lépés',
    q: 'Milyen sorrendben mennek az üzenetek egy VoIP-hívás SIP-es felépítésénél?',
    correct: 'INVITE, 100 Trying, 180 Ringing, 200 OK, ACK',
    wrong: [
      { text: 'SUBMIT, SRI4SM, ForwardSM, kézbesítési jelentés', tema: 16, is: 'Ez a GSM SMS útja: küldés az SMSC-be, HLR-lekérdezés, továbbítás, nyugta.' },
      { text: 'SRI a HLR-hez, útvonal, paging, hitelesítés', tema: 16, is: 'Ez a bejövő GSM-hívás menete: a hívott megkeresése.' },
    ],
    why: 'Az INVITE viszi az SDP-t (kodek, IP-cím, port), a 200 OK jelzi, hogy a hívott felvette, az ACK után indul a beszéd RTP-ben. Bontás: BYE, majd 200 OK.',
    source: 'kártya K122',
  },
  {
    id: 'kv16_013', tema: 16, kind: 'mértékegység',
    q: 'Hány beszédcsatornát visz az E1?',
    correct: '$30$',
    wrong: [
      { text: '$32$', tema: 16, is: 'Ennyi időrés van egy E1-keretben; ebből a TS0 szinkron, a TS16 jelzés.' },
      { text: '$8$', tema: 16, is: 'Ennyi bit van egy E1-időrésben (egy PCM-minta).' },
    ],
    why: '32 időrésből a TS0 keretszinkron, a TS16 jelzés, a maradék $32-2=30$ visz beszédet, egyenként $64\\,\\mathrm{kbit/s}$-mal.',
    source: 'kártya K131',
  },
  {
    id: 'kv16_014', tema: 16, kind: 'fogalom',
    q: 'Mi jelöl ki egy GSM-beszélgetést a rádiós szakaszon?',
    correct: 'Egy vivő és rajta egy időrés (FDM + TDM)',
    wrong: [
      { text: 'Egy E1-keret egy időrése (TDM)', tema: 16, is: 'Ez egy beszédcsatorna a vezetékes E1-en, $64\\,\\mathrm{kbit/s}$.' },
      { text: 'Egy $200\\,\\mathrm{kHz}$-es vivő mind a 8 időrése', tema: 12, is: 'Ez egy teljes vivő (frekvenciapár): 8 beszélgetés osztozik rajta.' },
    ],
    why: 'A sáv $200\\,\\mathrm{kHz}$-es vivőkre van osztva (FDM), minden vivőn 8 időrés van (TDM). Egy beszélgetés egy vivő egy időrése.',
    source: 'kártya K127',
  },
  {
    id: 'kv16_015', tema: 16, kind: 'fogalom',
    q: 'Mit jelent a PDH-ban a „pleziokron”?',
    correct: 'A központok órái közel egyformák, de nem közösek',
    wrong: [
      { text: 'A központok egy közös órához vannak szinkronizálva', tema: 14, is: 'Ez a keretcsúszás ellenszere: közös órával nincs csúszás.' },
      { text: 'A 30 csatorna jelzése egy közös időrésben megy', tema: 16, is: 'Ez az E1 TS16 időrése: 16 keretes multikeretben viszi a jelzést.' },
    ],
    why: 'A „plezio” közelit jelent: az órák csak közel egyformák, ezért időnként keretcsúszás történik ($\\pm1\\,\\mathrm{ppm}$-nél, $8\\,\\mathrm{kHz}$-es keretfrekvenciával $\\frac{1}{2\\cdot10^{-6}\\cdot8000}=62{,}5\\,\\mathrm{s}$-onként).',
    source: 'kártya K131, K108',
  },
  {
    id: 'kv16_016', tema: 16, kind: 'összefüggés',
    q: 'Miért szorozzuk 2-vel a GSM A→B beszédkésleltetését?',
    correct: 'A beszéd kétszer megy át a rádiós szakaszon',
    wrong: [
      { text: 'Az átlapolás 8 TDMA-keretre szórja a biteket', tema: 16, is: 'Ebből jön ugyanebben a képletben a $8\\,T_\\text{TDMA}$ tag.' },
      { text: 'Két óra ellentétes irányba téved, így az eltérés $2\\delta$', tema: 14, is: 'Ez a keretcsúszás legrosszabb esete két E1-központ között: $T=1/(2\\delta f_0)$.' },
    ],
    why: 'Felfelé (A adása) és lefelé (B vétele) is ugyanaz a lánc: $20\\,\\mathrm{ms}$ beszédkeret + $1\\,\\mathrm{ms}$ kódolás + 8 TDMA-keret átlapolás ($8\\cdot4{,}615\\,\\mathrm{ms}$) $=57{,}9\\,\\mathrm{ms}$ egy irányban, kétszer kb. $116\\,\\mathrm{ms}$.',
    jel: [['T_\\text{TDMA}', 'egy GSM TDMA-keret hossza [s]'], ['\\delta', 'az órák relatív pontossága [–]'], ['T', 'két keretcsúszás közti idő [s]'], ['f_0', 'E1-keretfrekvencia [Hz]']],
    source: 'kártya K123',
  },
  {
    id: 'kv16_017', tema: 16, kind: 'fogalom',
    q: 'Mire való az FNR adatbázis?',
    correct: 'Megmondja, melyik szolgáltatóhoz került egy hívószám',
    wrong: [
      { text: 'Megmondja, melyik VLR alatt van éppen az előfizető', tema: 16, is: 'Ezt a HLR tudja.' },
      { text: 'Megmondja, hogy a készülék lopott-e (IMEI)', tema: 16, is: 'Ezt az EIR tudja (fekete lista).' },
    ],
    why: 'Az FNR a számhordozhatóság adatbázisa: a hívás és az SMS így a jó HLR-hez jut.',
    source: 'kártya K127',
  },
]
