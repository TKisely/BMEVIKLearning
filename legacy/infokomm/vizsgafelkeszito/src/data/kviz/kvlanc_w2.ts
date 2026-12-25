import type { QuizItem } from '../../engine/types'

// Vizsgakérdés-láncok (W2 csomag): a 2024–26-os vizsgák leggyakoribb feladatai, egy lánc = egy konkrét vizsgafeladat,
// a részek a megoldás lépései sorrendben. Források: Vizsgak_2024_26/fejezetek/{b_digit,c_kod,d_mobil,e_halo}.tex
// (ellenőrzött kidolgozások) és az app lépésenkénti változatai (src/data/v2426/g*.ts).
// Témák: 12 GSM (LW_08–10), 4 blokk-kód (LW_11), 3 forráskódolás (LW_12), 11 DVB-T + FM-sztereó (LW_13), 10 kép/szín (LW_14).
// Item id-k: kvTT_6NN. Rossz opció: valódi tartalom (a feladat másik lépése vagy a téma másik képlete), az `is` megmondja, hová tartozik.
export const items: QuizItem[] = [
  // ───────────── LW_08: 2025.06.06/4 GSM-cellák Győrben ─────────────
  {
    id: 'kv12_601', tema: 12, kind: 'lépés',
    chain: { id: 'LW_08', part: 1, title: '2025.06.06. vizsga · GSM-cellák Győrben' },
    q: 'Mivel kezdesz, ha a klaszter méretét keresed?',
    feladat: 'Győr területe kb. $170\\,\\mathrm{km^2}$, az FRF $12$, a szolgáltatók kb. $85$ GSM-cellát használnak a $900\\,\\mathrm{MHz}$-es sávban. Kérdés: mekkora egy klaszter, hányan telefonálhatnak egyszerre a városban, és hányan egy $40$ FDM-csatornás szolgáltatónál egy cellában.',
    correct: 'A cella területével: $T_c=T/N_c=170/85=2\\,\\mathrm{km^2}$',
    wrong: [
      { text: 'A klaszter területével: $T_k=N\\,T_c$', tema: 12, is: 'Ez a második lépés: a klaszter $N=12$ szomszédos cellából áll, ehhez előbb a cella területe kell.' },
      { text: 'Az $1\\,\\mathrm{km^2}$-es cellával, mint a budapesti példában', tema: 12, is: 'Az $1\\,\\mathrm{km^2}$ a gyakorlat budapesti példájának adata ($525\\,\\mathrm{km^2}$, $525$ cella). Itt a cellát a megadott adatokból számolod; a 2025.01.09-i hallgatói megoldás ezzel kétszer túl sok hívót kapott.' },
    ],
    why: `A $85$ cella fedi le a $170\\,\\mathrm{km^2}$-t, így egy átlagos cella $2\\,\\mathrm{km^2}$.

**Az út a válaszig:** cellaterület → klaszterterület → klaszterenkénti beszélgetések → a klaszterek számával a város → egy szolgáltató egy cellában.`,
    jel: [['T_c', 'egy cella területe [km²]'], ['T', 'a város területe, $170$ [km²]'], ['N_c', 'a cellák száma, $85$ [db]'], ['T_k', 'egy klaszter területe [km²]'], ['N', 'FRF: cellák száma egy klaszterben, $12$ [db]']],
    source: '2025.06.06. vizsga, 4. feladat (= 2025.01.09/2 = VikWiki 2016.06.07/3; a 2026.12.14-i elővizsgán is); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_602', tema: 12, kind: 'képlet',
    chain: { id: 'LW_08', part: 2, title: '2025.06.06. vizsga · GSM-cellák Győrben' },
    q: 'Megvan a $2\\,\\mathrm{km^2}$-es cella. Mekkora egy klaszter?',
    correct: '$T_k=N\\,T_c=12\\cdot2=24\\,\\mathrm{km^2}$',
    wrong: [
      { text: '$n_k=N_c/N=85/12\\approx7{,}1$', tema: 12, is: 'Ez a klaszterek száma a városban: a következő részben kell, darabszámot ad, nem területet.' },
      { text: '$T_c=T/N_c=170/85=2\\,\\mathrm{km^2}$', tema: 12, is: 'Ez egy cella területe, az előző lépés eredménye; a klaszter $N$ ilyen cellából áll.' },
    ],
    why: 'Egy klaszter FRF-nyi szomszédos cella, amelyek együtt a teljes sávot egyszer használják: $12$ cella, egyenként $2\\,\\mathrm{km^2}$, összesen $24\\,\\mathrm{km^2}$. Csapda: $170/12\\approx14{,}2$ a várost osztaná az FRF-fel, de a klaszter cellákból áll.',
    jel: [['T_k', 'egy klaszter területe [km²]'], ['N', 'FRF: cellák száma egy klaszterben [db]'], ['T_c', 'egy cella területe [km²]'], ['n_k', 'a klaszterek száma [db]'], ['N_c', 'a cellák száma [db]'], ['T', 'a város területe [km²]']],
    source: '2025.06.06. vizsga, 4. feladat a); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_603', tema: 12, kind: 'lépés',
    chain: { id: 'LW_08', part: 3, title: '2025.06.06. vizsga · GSM-cellák Győrben' },
    q: 'Hány beszélgetés mehet egyszerre egy klaszterben a teljes GSM 900-as sávval?',
    correct: '$124\\cdot8=992$: minden vivő egyszer, $8$ időréssel',
    wrong: [
      { text: '$40\\cdot8=320$: egy szolgáltató a klaszterben', tema: 12, is: 'Ez egy $40$ vivős szolgáltató klaszterenkénti kapacitása; a város összes telefonálójához mind a $124$ vivő kell.' },
      { text: '$25\\,\\mathrm{MHz}/200\\,\\mathrm{kHz}=125$: a vivők száma', tema: 12, is: 'Ez a sáv vivőosztása: egy védősávot levonva $124$ vivő marad, és még hiányzik a vivőnkénti $8$ időrés.' },
    ],
    why: 'Egy klaszterben minden GSM 900-as vivő pontosan egyszer szerepel, és vivőnként $8$ időrés = $8$ beszélgetés megy (TDMA). A tárgy konvenciója: $124$ vivő ($125$-ből egy védősáv).',
    source: '2025.06.06. vizsga, 4. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_604', tema: 12, kind: 'lépés',
    chain: { id: 'LW_08', part: 4, title: '2025.06.06. vizsga · GSM-cellák Győrben' },
    q: 'Megvan a klaszterenkénti $992$ beszélgetés. Hogyan lesz belőle az egész város?',
    correct: 'Szorzom a klaszterek számával: $85/12\\cdot992\\approx7000$',
    wrong: [
      { text: 'Az Erlang-B táblázatból keresem ki $1\\,\\%$-ra', tema: 14, is: 'Ez az átlagos forgalom és a blokkolás kérdése (pl. a 2014-es „GSM-cella óránkénti hívásszáma”); itt az egyidejű legnagyobb szám a kérdés.' },
      { text: 'Elosztom a vivőket a cellák között: $40/12\\approx3{,}3$', tema: 12, is: 'Ez a feladat utolsó lépése: egy $40$ vivős szolgáltató vivői cellánként.' },
    ],
    why: 'A klaszterek száma $n_k=N_c/N=85/12\\approx7{,}08$ (ugyanaz, mint $T/T_k=170/24$), és mindegyikben újra a teljes sáv megy: $M=7{,}08\\cdot992\\approx7027$, vagyis kb. **7000** egyidejű beszélgetés. Csapda: $1\\,\\mathrm{km^2}$-es cellával $14$ klaszter és $13\\,888$ jönne ki, kétszer túl sok.',
    jel: [['n_k', 'a klaszterek száma [db]'], ['N_c', 'a cellák száma, $85$ [db]'], ['N', 'FRF: cellák száma egy klaszterben, $12$ [db]'], ['T', 'a város területe [km²]'], ['T_k', 'egy klaszter területe [km²]'], ['M', 'egyidejű beszélgetések száma a városban [db]']],
    source: '2025.06.06. vizsga, 4. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_605', tema: 12, kind: 'lépés',
    chain: { id: 'LW_08', part: 5, title: '2025.06.06. vizsga · GSM-cellák Győrben' },
    q: 'Egy szolgáltatónak $40$ FDM-csatornája (vivője) van. Hányan telefonálhatnak nála egyszerre egy cellában?',
    correct: '$40/12\\approx3{,}3$ vivő/cella: $24$ vagy $32$ (átlag kb. $27$)',
    wrong: [
      { text: '$40\\cdot8=320$: a szolgáltató egy klaszterben', tema: 12, is: 'Ez a szolgáltató egész klaszterének egyidejű kapacitása: ezen a $12$ cella osztozik.' },
      { text: '$124/12\\cdot8\\approx82$: a teljes sáv cellánként', tema: 12, is: 'Ez a teljes GSM 900-as sáv egy cellára, minden szolgáltató együtt (a 2014-es GSM-cellás Erlang-feladat lépése).' },
    ],
    why: 'A $40$ vivőt a klaszter $12$ cellája között osztják szét, egy cellára egész számú vivő jut: $40=8\\cdot3+4\\cdot4$, így $8$ cellában $3\\cdot8=24$, $4$ cellában $4\\cdot8=32$ beszélgetés (átlag $26{,}7$). Az egész városban ez a szolgáltató $40\\cdot8\\cdot85/12\\approx2267$ hívást vihet.',
    source: '2025.06.06. vizsga, 4. feladat c); kidolgozás: d_mobil.tex',
  },

  // ───────────── LW_09: 2026.06.02/4 SIM-funkciók, TMSI, IMEI (+ IMSI) ─────────────
  {
    id: 'kv12_606', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_09', part: 1, title: '2026.06.02. elővizsga · SIM-funkciók, TMSI, IMEI' },
    q: 'Melyik hármas sorol fel csupa GSM-specifikus SIM-képességet?',
    feladat: 'A SIM kártya egy smartcard különböző GSM-specifikus funkciókkal: le kell írni legalább hármat. Ezután: mire és hol használják a TMSI-t, illetve az IMEI-t. (A 2026.12.14-i elővizsgán: TMSI, IMSI, IMEI összevetése.)',
    correct: '$K_i$ és IMSI tárolása, A3-hitelesítés, A8-kulcsképzés',
    wrong: [
      { text: 'A5-titkosítás, IMEI tárolása, EIR-lekérdezés', tema: 12, is: 'Ezek a készülék és a hálózat dolgai: az A5-öt a készülék futtatja a $K_c$-vel, az IMEI a készüléké, az EIR-t az MSC kérdezi.' },
      { text: 'MSISDN tárolása, TMSI-kiosztás, VLR-frissítés', tema: 12, is: 'Ezek hálózati feladatok: az MSISDN-t a HLR rendeli az IMSI-hez, a TMSI-t a kiszolgáló VLR osztja ki (a SIM csak tárolja).' },
    ],
    why: `A SIM tárol, számol és véd:
- **tárol:** IMSI és a titkos $K_i$ (soha nem hagyja el a kártyát), továbbá TMSI, utolsó LAI, $K_c$, SMSC-cím, SMS-ek, telefonkönyv;
- **számol:** A3 (RAND-ból és $K_i$-ből SRES), A8 (ugyanebből $K_c$);
- **véd:** PIN (3 hibás próba után zár), PUK-kal oldható fel.`,
    jel: [['K_i', 'a SIM titkos kulcsa (128 bit), csak a SIM és a honos AuC ismeri'], ['K_c', 'rejtjelező kulcs, az A8 kimenete [bit]']],
    source: '2026.06.02. elővizsga, 4. feladat a); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_607', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_09', part: 2, title: '2026.06.02. elővizsga · SIM-funkciók, TMSI, IMEI' },
    q: 'Mire való a TMSI a rádiós szakaszon?',
    correct: 'Az IMSI helyett küldik: az előfizető névtelenségét védi',
    wrong: [
      { text: 'A készüléket azonosítja, a lopott telefonok kiszűrésére', tema: 12, is: 'Ez az IMEI szerepe: a kiszolgáló MSC a saját EIR-jének listáin ellenőrzi.' },
      { text: 'Az előfizető hívószáma: ezt tárcsázza a hívó fél', tema: 12, is: 'Ez az MSISDN: nincs a SIM-en, a HLR rendeli az IMSI-hez.' },
    ],
    why: 'Keresésnél (paging), helyzetfrissítésnél és hívásindításnál a levegőben a $32$ bites TMSI megy az IMSI helyett, így lehallgatással nem követhető, ki hol van. Az IMSI csak akkor megy ki, ha nincs érvényes TMSI (pl. első bejelentkezés).',
    source: '2026.06.02. elővizsga, 4. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_608', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_09', part: 3, title: '2026.06.02. elővizsga · SIM-funkciók, TMSI, IMEI' },
    q: 'Az előfizető új helyterületre lép. Ki ad neki új TMSI-t, és hol lesz meg?',
    correct: 'A kiszolgáló VLR; a VLR-ben és a SIM-en',
    wrong: [
      { text: 'A honos HLR; a HLR-ben és az AuC-ben', tema: 12, is: 'Ezek az IMSI helyei a honos hálózatban: a HLR az előfizetési adatokat, az AuC a $K_i$-t tartja az IMSI-hez.' },
      { text: 'A gyártó; a készülékben és az EIR listáin', tema: 12, is: 'Így van az IMEI: a gyártó adja, az EIR fehér, fekete és szürke listáin szerepel.' },
    ],
    why: 'A TMSI-t a kiszolgáló VLR osztja ki (a titkosítás bekapcsolása után, rejtjelezve), és rendszeresen, pl. helyterület-váltáskor újat ad. A VLR az IMSI mellett tárolja, a mobil a SIM-en; csak az adott VLR területén értelmes.',
    jel: [['K_i', 'a SIM titkos kulcsa, az AuC az IMSI-hez rendelve tárolja']],
    source: '2026.06.02. elővizsga, 4. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_609', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_09', part: 4, title: '2026.06.02. elővizsga · SIM-funkciók, TMSI, IMEI' },
    q: 'Barangoláskor ki ellenőrzi az IMEI-t, és hol?',
    correct: 'A kiszolgáló MSC, a saját hálózata EIR-jénél',
    wrong: [
      { text: 'A honos AuC, a $K_i$ alapján', tema: 12, is: 'Így hitelesítik az előfizetőt (a SIM-et): az AuC az IMSI-hez tartozó $K_i$-vel számol; ez mindig a honos hálózatban van.' },
      { text: 'A honos HLR, az előfizetési adatok között', tema: 12, is: 'A HLR az IMSI-hez rendelt előfizetési adatokat tartja (MSISDN, jogosultságok, melyik VLR alatt van); készüléklistát nem.' },
    ],
    why: 'Az IMEI a készülék (nem az előfizető) 15 jegyű azonosítója, a gyártó adja. A kiszolgáló (barangolásnál a látogatott) hálózat MSC/VLR-je lekéri, és a saját EIR-jénél nézi meg: fehér lista = engedélyezett, fekete = tiltott (pl. lopott), szürke = megfigyelt. Az EIR tehát a kiszolgáló hálózaté, az AuC mindig a honos hálózaté.',
    jel: [['K_i', 'a SIM titkos kulcsa (az AuC is tárolja)']],
    source: '2026.06.02. elővizsga, 4. feladat c); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_610', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_09', part: 5, title: '2026.06.02. elővizsga · SIM-funkciók, TMSI, IMEI' },
    q: 'A rokon 2026.12.14-i kérdés az IMSI-t is kéri. Melyik azonosítóval kér a VLR hitelesítési adatot a honos AuC-től?',
    correct: 'Az IMSI-vel: az AuC ehhez keresi ki a $K_i$-t',
    wrong: [
      { text: 'A TMSI-vel: ezt csak a kiosztó VLR ismeri', tema: 12, is: 'A TMSI csak az adott VLR területén értelmes; a rádiós szakaszon helyettesíti az IMSI-t, a honos hálózat nem ismeri.' },
      { text: 'Az IMEI-vel: ez a készülék azonosítója', tema: 12, is: 'Az IMEI-vel a készüléket ellenőrzik az EIR-ben; az előfizető hitelesítéséhez nincs köze.' },
    ],
    why: `Az IMSI (15 jegy: MCC + MNC + MSIN) az előfizető állandó azonosítója: a honos szolgáltató adja a SIM kiadásakor, a SIM, a HLR és az AuC tárolja (ideiglenesen a VLR is). Hitelesítéskor az AuC az IMSI alapján kikeresi a $K_i$-t, RAND-ot sorsol, és SRES-t, $K_c$-t számol.

| | mit azonosít | ki adja / hol van |
|---|---|---|
| IMSI | előfizető | honos szolgáltató; SIM, HLR, AuC |
| TMSI | előfizető, ideiglenesen | kiszolgáló VLR; SIM, VLR |
| IMEI | készülék | gyártó; készülék, EIR-listák |`,
    jel: [['K_i', 'a SIM titkos kulcsa, az AuC az IMSI-hez rendelve tárolja'], ['K_c', 'rejtjelező kulcs, az A8 kimenete']],
    source: '2026.12.14. elővizsga TMSI–IMSI–IMEI kérdése (a 2026.06.02/4 rokona); kidolgozás: d_mobil.tex',
  },

  // ───────────── LW_10: 2026, 2. vizsga/2 Barangolás jelölőnégyzetekkel ─────────────
  {
    id: 'kv12_611', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_10', part: 1, title: '2026, 2. vizsga · Barangolás jelölőnégyzetekkel' },
    q: 'MS-A (Alfa-előfizető) a Beta hálózatban van. Mely elemek szolgálják ki a rádión és a kapcsolásban?',
    feladat: 'Alfa-GSM és Beta-GSM: MS-A Alfa-előfizető, MS-B Beta-előfizető, és épp egymás hálózatában barangolnak. Jelölőnégyzetekkel kell megjelölni az igaz elemeket: MS-A hívja MS-B-t, hívás közben cellát vált, utána újraindítják, majd MS-B SMS-t küld MS-A-nak. Csak a teljesen jó jelölés ér pontot.',
    correct: 'Beta-BTS, Beta-BSC, Beta-MSC/VLR',
    wrong: [
      { text: 'Alfa-HLR és Alfa-AuC', tema: 12, is: 'Ezek MS-A honos elemei: előfizetési adatai és $K_i$-je ott van, bárhol barangol, de a hívást nem ezek kapcsolják.' },
      { text: 'Alfa-BSC, Alfa-MSC/VLR', tema: 12, is: 'Ezek szolgálnák ki MS-A-t, ha otthon lenne; most az Alfa hálózatban barangoló MS-B-t szolgálják ki.' },
    ],
    why: `**A szabály az egész feladathoz:**
- rádiós elemek, MSC, VLR, EIR: annak a hálózatnak az elemei, ahol a készülék **van**;
- HLR, AuC: ahol **előfizető**;
- SMSC: a **küldő** honos hálózatáé; hívásnál a **hívott** HLR-jét kérdezik.

Tipikus tévedés: „MS-A Alfa-előfizető, tehát minden Alfa”.`,
    jel: [['K_i', 'a SIM titkos kulcsa, a honos AuC tárolja']],
    source: '2026, 2. vizsga, 2. feladat (rokon: 2013.12.16/8); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_612', tema: 12, kind: 'lépés',
    chain: { id: 'LW_10', part: 2, title: '2026, 2. vizsga · Barangolás jelölőnégyzetekkel' },
    q: 'MS-A felhívja MS-B-t. A felsoroltak közül ki értesül legelőbb, és melyik HLR-t kérdezik?',
    correct: 'Beta-BSC; a hívott MS-B honos Beta-HLR-jét',
    wrong: [
      { text: 'Alfa-BSC; az Alfa-HLR-t', tema: 12, is: 'Az Alfa-BSC akkor értesülne elsőként, ha MS-A otthon lenne; az Alfa-HLR-t akkor kérdeznék, ha a hívott Alfa-előfizető lenne (pl. MS-B hívná MS-A-t).' },
      { text: 'Beta-GMSC; a Beta-HLR-t', tema: 12, is: 'A Beta-HLR jó, de a Beta-GMSC csak a Beta-BSC és a Beta-MSC után, a HLR lekérdezésekor kerül sorra.' },
    ],
    why: 'MS-A hívásigénye a kiszolgáló Beta-BTS-en át elsőként a Beta-BSC-hez fut (a BTS nincs a listán). A hívott MS-B barangol, a helyét csak a honos Beta-HLR ismeri: tőle kérnek MSRN-t, ezzel jut el a hívás az MS-B-t kiszolgáló Alfa-MSC-hez. A hívó honos HLR-jét a hívás irányításához nem kérdezik.',
    source: '2026, 2. vizsga, 2. feladat a); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_613', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_10', part: 3, title: '2026, 2. vizsga · Barangolás jelölőnégyzetekkel' },
    q: 'Az 5 perces hívás közben MS-A a buszon cellát vált. A felsoroltak közül ki tud róla?',
    correct: 'Beta-BSC és Beta-MSC (handover)',
    wrong: [
      { text: 'Beta-HLR és Beta-FNR', tema: 12, is: 'A Beta-HLR a Beta-előfizetők honos regisztere, a hívás közbeni cellaváltásról amúgy sem kap hírt; a Beta-FNR a számhordozhatóság adatbázisa.' },
      { text: 'Alfa-BSC és Alfa-MSC', tema: 12, is: 'Ezek az Alfa hálózatban lévő MS-B-t szolgálják ki; szolgáltatók között nincs handover.' },
    ],
    why: 'Beszélgetés közbeni cellaváltás = handover: a kiszolgáló (Beta) BSC méri a jelszinteket és vezérli, BSC-k közötti váltásnál a Beta-MSC vezényel (BSC-n belülinél utólag értesítik). HLR-hez beszélgetés közben nem megy hír.',
    source: '2026, 2. vizsga, 2. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_614', tema: 12, kind: 'fogalom',
    chain: { id: 'LW_10', part: 4, title: '2026, 2. vizsga · Barangolás jelölőnégyzetekkel' },
    q: 'A hívás után MS-A-t újraindítják. A felsoroltak közül melyeket kérdezik le a bejelentkezéskor?',
    correct: 'Beta-VLR és Beta-EIR',
    wrong: [
      { text: 'Beta-VLR és Alfa-VLR', tema: 12, is: 'A Beta-VLR jó, az Alfa-VLR nem: MS-A nem az Alfa területén van (az Alfa-HLR frissülhet, a VLR-je nem). A lapon a hallgató ezt jelölte.' },
      { text: 'Alfa-FNR és Beta-EIR', tema: 12, is: 'A Beta-EIR jó (IMEI-ellenőrzés a kiszolgáló hálózatban), az Alfa-FNR nem: az a számhordozás miatti hívószám-irányításhoz kell.' },
    ],
    why: 'Újraindításkor a készülék bejelentkezik (IMSI attach, helyzetfrissítés) a kiszolgáló hálózatban: a Beta-VLR veszi fel, és ő kér hitelesítési adatot az Alfa-HLR/AuC-től; a Beta-MSC a készülék IMEI-jét a saját hálózata EIR-jénél ellenőrzi. (A Beta-EIR bejelölése a tárgy konvenciója; hivatalos kulcs nincs.)',
    source: '2026, 2. vizsga, 2. feladat b); kidolgozás: d_mobil.tex',
  },
  {
    id: 'kv12_615', tema: 12, kind: 'lépés',
    chain: { id: 'LW_10', part: 5, title: '2026, 2. vizsga · Barangolás jelölőnégyzetekkel' },
    q: 'MS-B SMS-t küld MS-A-nak, aki nem tudja fogadni. Melyik SMSC kapja, és ki kér később értesítést az Alfa-HLR-től?',
    correct: 'Mindkettő a Beta-SMSC (a küldő honos SMSC-je)',
    wrong: [
      { text: 'Mindkettő az Alfa-SMSC (a címzett honos SMSC-je)', tema: 12, is: 'Az Alfa-SMSC akkor kezelné, ha egy Alfa-előfizető (pl. MS-A) küldene SMS-t; a címzett hálózata ezt nem befolyásolja.' },
      { text: 'Beta-SMSC, de az értesítést a Beta-MSC kéri', tema: 12, is: 'A Beta-MSC a címzett MS-A-t kiszolgáló központ: rajta át kézbesítenek, sikertelenségnél csak hibát jelez az SMSC-nek, üzenetet nem tárol.' },
    ],
    why: 'Út: MS-B (az Alfa rádiós hálózatán és Alfa-MSC-jén át) → Beta-SMSC (a küldő honos SMSC-je) → Alfa-HLR (a címzett HLR-je: MS-A a Beta-MSC alatt van) → Beta-MSC → MS-A. Ha nem sikerül, a Beta-SMSC megőrzi az üzenetet, és jelzést kér az Alfa-HLR-től, amely szól, amikor MS-A újra elérhető. A teljes jelölés c)-ben: Beta-SMSC, Beta-MSC; értesítést a Beta-SMSC kér.',
    source: '2026, 2. vizsga, 2. feladat c); kidolgozás: d_mobil.tex',
  },

  // ───────────── LW_11: PZH 2026.05.26/1 (8,3) kód, szindróma-dekódolás ─────────────
  {
    id: 'kv04_601', tema: 4, kind: 'lépés',
    chain: { id: 'LW_11', part: 1, title: '2026.05.26. vizsga (PZH) · (8,3) kód, szindróma-dekódolás' },
    q: 'Mi a generátormátrix harmadik sora, vagyis a $001$ üzenet kódszava?',
    feladat: '(8,3) lineáris blokk-kód: a $100$, $011$, $010$ üzenetek kódszavai sorrendben $11010001$, $11100100$, $10111110$. A vett szó $10110101$. Lépések: generátormátrix, szisztematikus alak, paritásellenőrző mátrix, javítható hibák, szindróma és a legvalószínűbb küldött kódszó.',
    correct: 'A $011$ és a $010$ kódszavának XOR-ja: $01011010$',
    wrong: [
      { text: 'A $011$ kódszava: $11100100$', tema: 4, is: 'Ez a feladatban megadott kódszó; a $011$ üzenetben a 2. és a 3. bit is 1-es, így ez a 2. és a 3. sor összege.' },
      { text: 'A $011$ és a $100$ kódszavának XOR-ja: $00110101$', tema: 4, is: 'Ez a $111$ üzenet kódszava (mindhárom sor összege); a végén ez lesz a javított kódszó.' },
    ],
    why: `$G$ $i$-edik sora az $i$-edik egységüzenet kódszava. A $100$ és a $010$ kódszava adott, a $001$-é a linearitásból: $001=011$ XOR $010$, tehát $11100100$ XOR $10111110=01011010$.

**A generátormátrix sorai:** $11010001$, $10111110$, $01011010$.`,
    jel: [['G', 'generátormátrix ($3\\times8$): soronként az egységüzenetek kódszavai'], ['i', 'sorindex, $1\\ldots3$']],
    source: 'PZH 2026.05.26., 1. feladat (a 2026.12.14-i elővizsga (6,3)-as feladatának rokona); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv04_602', tema: 4, kind: 'lépés',
    chain: { id: 'LW_11', part: 2, title: '2026.05.26. vizsga (PZH) · (8,3) kód, szindróma-dekódolás' },
    q: 'Szisztematikus-e a kapott generátormátrix, és ha nem, mit teszel?',
    correct: 'Nem; sorok XOR-olásával hozom $[I_3\\mid B]$ alakra',
    wrong: [
      { text: 'Nem; oszlopcserével hozom $[I_3\\mid B]$ alakra', tema: 4, kozeli: true, is: 'Oszlopcserével ekvivalens, de más kód jön ki: a bitek sorrendje változik, így a vett szó szindrómája mást jelentene. Akkor jó, ha csak a kód tulajdonságai (pl. $d_{\\min}$) kellenek.' },
      { text: 'A paritásellenőrző mátrixot írom fel: $H=[B^\\mathrm{T}\\mid I_5]$', tema: 4, is: 'Ez a következő lépés: a szisztematikus $G_\\mathrm{sz}=[I_3\\mid B]$-ből írható fel.' },
    ],
    why: `Az első három oszlop $110$, $101$, $010$: nem egységmátrix. Sorcsere és sorösszeadás a kódszavak halmazát nem változtatja; olyan kódszavakat keresel, amelyek $100$-val, $010$-val, $001$-gyel kezdődnek:
- $10001011$ (1. és 3. sor XOR),
- $01011010$ (3. sor),
- $00110101$ (mindhárom sor XOR).

Így $G_\\mathrm{sz}=[I_3\\mid B]$, $B$ sorai $01011$, $11010$, $10101$.`,
    jel: [['I_3', '$3\\times3$-as egységmátrix'], ['B', 'a szisztematikus generátormátrix paritásrésze ($3\\times5$)'], ['d_{\\min}', 'kódtávolság: a legkisebb Hamming-távolság két kódszó között'], ['H', 'paritásellenőrző mátrix ($5\\times8$)'], ['I_5', '$5\\times5$-ös egységmátrix'], ['G_\\mathrm{sz}', 'szisztematikus generátormátrix']],
    source: 'PZH 2026.05.26., 1. feladat b); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv04_603', tema: 4, kind: 'képlet',
    chain: { id: 'LW_11', part: 3, title: '2026.05.26. vizsga (PZH) · (8,3) kód, szindróma-dekódolás' },
    q: 'Megvan a paritásrész (sorai $01011$, $11010$, $10101$). Hogyan épül fel a paritásellenőrző mátrix transzponáltja?',
    correct: '$H^\\mathrm{T}$: felül $B$ (3 sor), alatta $I_5$',
    wrong: [
      { text: '$H^\\mathrm{T}$: felül $I_5$, alatta $B$', tema: 4, kozeli: true, is: 'Ez a $G=[B\\mid I_3]$ alakú (paritásbitekkel kezdődő) szisztematikus kódhoz tartozna; itt $G_\\mathrm{sz}=[I_3\\mid B]$, ezért $B$ kerül felülre.' },
      { text: '$s=v\\,H^\\mathrm{T}$: a vett szó szindrómája', tema: 4, is: 'Ez a következő lépés: a kész $H^\\mathrm{T}$-vel számolod a vett szó szindrómáját.' },
    ],
    why: '$G_\\mathrm{sz}=[I_3\\mid B]$ esetén $H=[B^\\mathrm{T}\\mid I_5]$, transzponálva $H^\\mathrm{T}$ sorai: $01011$, $11010$, $10101$, $10000$, $01000$, $00100$, $00010$, $00001$. Ellenőrzés: mind a $8$ kódszó szindrómája $00000$.',
    jel: [['H^\\mathrm{T}', 'a paritásellenőrző mátrix transzponáltja ($8\\times5$)'], ['H', 'paritásellenőrző mátrix ($5\\times8$)'], ['B', 'a szisztematikus generátormátrix paritásrésze ($3\\times5$)'], ['I_5', '$5\\times5$-ös egységmátrix'], ['I_3', '$3\\times3$-as egységmátrix'], ['G', 'generátormátrix'], ['G_\\mathrm{sz}', 'szisztematikus generátormátrix'], ['s', 'szindróma (5 bit)'], ['v', 'vett szó (8 bit)']],
    source: 'PZH 2026.05.26., 1. feladat c); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv04_604', tema: 4, kind: 'lépés',
    chain: { id: 'LW_11', part: 4, title: '2026.05.26. vizsga (PZH) · (8,3) kód, szindróma-dekódolás' },
    q: 'Hány bithibát javít a kód biztosan?',
    correct: '$d_{\\min}=4$, így $t=\\lfloor(4-1)/2\\rfloor=1$ hibát',
    wrong: [
      { text: '$d_{\\min}-1=3$ hibát: ennyit jelez biztosan', tema: 4, is: 'Ez a biztosan jelezhető hibák száma; javítani csak $\\lfloor(d_{\\min}-1)/2\\rfloor$-et tud.' },
      { text: '$2^{n-k}-1=31$ hibamintát: ennyi a nem nulla szindróma', tema: 4, is: 'Ennyi különböző hibamintához rendelhető saját szindróma (a Hamming-korlát egyik oldala); a biztosan javítható hibák számát a kódtávolság adja.' },
    ],
    why: 'Lineáris kódnál $d_{\\min}$ a legkisebb nem nulla súly. A $8$ kódszó súlyai $0, 4, 6, 4, 4, 4, 6, 4$, tehát $d_{\\min}=4$: $1$ hibát javít, $3$-at jelez.',
    jel: [['d_{\\min}', 'kódtávolság: a legkisebb nem nulla kódszósúly'], ['t', 'biztosan javítható hibák száma'], ['n', 'kódszóhossz, $8$ [bit]'], ['k', 'üzenethossz, $3$ [bit]']],
    source: 'PZH 2026.05.26., 1. feladat d); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv04_605', tema: 4, kind: 'lépés',
    chain: { id: 'LW_11', part: 5, title: '2026.05.26. vizsga (PZH) · (8,3) kód, szindróma-dekódolás' },
    q: 'A vett szó $v=10110101$. Mi a szindróma, és mi a legvalószínűbb küldött kódszó?',
    correct: '$s=01011$, a $H^\\mathrm{T}$ 1. sora: kódszó $00110101$',
    wrong: [
      { text: '$s=00000$ esetén $v$ maga a kódszó', tema: 4, is: 'Nulla szindrómánál a vett szó kódszó (nincs észlelhető hiba); itt a $10110101$ nincs a $8$ kódszó között.' },
      { text: '$s=01011$, a $H^\\mathrm{T}$ 1. sora: üzenet $001$', tema: 4, kozeli: true, is: 'Ez a javított kódszó üzenete a szisztematikus mátrix szerint (az eredetivel $111$); a kérdés a $8$ bites kódszó.' },
    ],
    why: '$v$ egyesei az 1., 3., 4., 6. és 8. helyen vannak, így $s$ a $H^\\mathrm{T}$ ezen sorainak XOR-ja: $01011$ XOR $10101$ XOR $10000$ XOR $00100$ XOR $00001=01011$. Ez $H^\\mathrm{T}$ 1. sora: egyetlen hiba, az 1. bitben, a javított kódszó $00110101$. Ellenőrzés: a vett szó távolsága a $8$ kódszótól $1, 3, 3, 3, 5, 5, 5, 7$.',
    jel: [['v', 'vett szó (8 bit)'], ['s', 'szindróma: $s=v\\,H^\\mathrm{T}$ (5 bit)'], ['H^\\mathrm{T}', 'a paritásellenőrző mátrix transzponáltja ($8\\times5$)']],
    source: 'PZH 2026.05.26., 1. feladat e); kidolgozás: c_kod.tex',
  },

  // ───────────── LW_12: 2024.06.21/3 = 2025.06.06/3 Huffman, legfeljebb 3 azonos bit ─────────────
  {
    id: 'kv03_601', tema: 3, kind: 'lépés',
    chain: { id: 'LW_12', part: 1, title: '2024.06.21. vizsga · Huffman-kód, legfeljebb 3 azonos bit' },
    q: 'Milyen Huffman-kódot kapsz a forráshoz?',
    feladat: 'Memóriamentes forrás: A, B, C, D szimbólumok, pontosan $10\\,000$ szimbólum/s, a valószínűségek rendre $50\\,\\%$, $25\\,\\%$, $12{,}5\\,\\%$, $12{,}5\\,\\%$. Kérdés: hány bit/s jön Huffman-kóddal, mennyire közelíti meg az alsó határt, és mi a legtömörebb prefixmentes kód, ha legfeljebb 3 egyforma bit jöhet egymás után.',
    correct: 'A = 0, B = 10, C = 110, D = 111 (hosszak 1, 2, 3, 3)',
    wrong: [
      { text: 'A = 01, B = 10, C = 001, D = 110 (hosszak 2, 2, 3, 3)', tema: 3, is: 'Ez a feladat utolsó részének kódja: legfeljebb 3 egyforma bit jöhet egymás után.' },
      { text: 'A = 00, B = 01, C = 10, D = 11 (fix 2 bit)', tema: 3, is: 'Ez a fix hosszú kód: 4 szimbólumhoz $\\log_2 4=2$ bit, a valószínűségeket nem használja.' },
    ],
    why: 'Összevonás: C + D $=0{,}25$; ez + B $=0{,}5$; ez + A $=1$. A hosszak $1, 2, 3, 3$ bit.',
    source: '2024.06.21. vizsga, 3. feladat (szó szerint 2025.06.06/3); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv03_602', tema: 3, kind: 'képlet',
    chain: { id: 'LW_12', part: 2, title: '2024.06.21. vizsga · Huffman-kód, legfeljebb 3 azonos bit' },
    q: 'Hány bit érkezik másodpercenként a Huffman-kóddal?',
    correct: '$R_b=R_s\\,\\bar L=10\\,000\\cdot1{,}75=17\\,500$ bit/s',
    wrong: [
      { text: '$R_b=R_s\\cdot2=20\\,000$ bit/s', tema: 3, is: 'Ez a fix 2 bites kód bitsebessége.' },
      { text: "$R_b=R_s\\,\\bar L'=22\\,500$ bit/s", tema: 3, kozeli: true, is: "Ez az utolsó rész (legfeljebb 3 azonos bit) kódjának bitsebessége, $\\bar L'=2{,}25$ bittel." },
    ],
    why: '$\\bar L=\\sum_i p_i l_i=0{,}5\\cdot1+0{,}25\\cdot2+0{,}125\\cdot3+0{,}125\\cdot3=1{,}75$ bit/szimbólum, és $10\\,000$ szimbólum jön másodpercenként: $R_b=17\\,500$ bit/s.',
    jel: [['R_b', 'bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség: kibocsátott szimbólum másodpercenként [1/s]'], ['\\bar L', 'átlagos kódszóhossz [bit/szimbólum]'], ["\\bar L'", 'a futáshossz-korlátos kód átlagos kódszóhossza [bit/szimbólum]'], ['p_i', 'az $i$-edik szimbólum valószínűsége [–]'], ['l_i', 'az $i$-edik kódszó hossza [bit]'], ['i', 'szimbólumindex']],
    source: '2024.06.21. vizsga, 3. feladat a); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv03_603', tema: 3, kind: 'lépés',
    chain: { id: 'LW_12', part: 3, title: '2024.06.21. vizsga · Huffman-kód, legfeljebb 3 azonos bit' },
    q: 'Mennyire közelíti meg a kód a veszteségmentes kódolás alsó határát?',
    correct: '$H=1{,}75$ bit $=\\bar L$: pontosan eléri ($100\\,\\%$)',
    wrong: [
      { text: "$\\eta=H/\\bar L'=1{,}75/2{,}25\\approx77{,}8\\,\\%$", tema: 3, is: 'Ez a futáshossz-korlátos kód (utolsó rész) hatásfoka.' },
      { text: '$H=\\log_2 4=2$ bit: egyenletes eloszlással', tema: 3, is: 'Ez a 4 szimbólumos forrás legnagyobb entrópiája (egyenlő valószínűségeknél); itt a valószínűségek nem egyenlők.' },
    ],
    why: 'Az alsó határ az entrópia: $H=-\\sum_i p_i\\log_2 p_i=0{,}5\\cdot1+0{,}25\\cdot2+2\\cdot0{,}125\\cdot3=1{,}75$ bit, vagyis $17\\,500$ bit/s. Minden $p_i$ 2 egész kitevős hatványa, ezért $l_i=-\\log_2 p_i$ pontosan teljesül, és $\\bar L=H$.',
    jel: [['H', 'a forrás entrópiája [bit/szimbólum]'], ['\\bar L', 'átlagos kódszóhossz [bit/szimbólum]'], ["\\bar L'", 'a futáshossz-korlátos kód átlagos kódszóhossza [bit/szimbólum]'], ['\\eta', 'a forráskód hatásfoka [–]'], ['p_i', 'az $i$-edik szimbólum valószínűsége [–]'], ['l_i', 'az $i$-edik kódszó hossza [bit]'], ['i', 'szimbólumindex']],
    source: '2024.06.21. vizsga, 3. feladat b); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv03_604', tema: 3, kind: 'összefüggés',
    chain: { id: 'LW_12', part: 4, title: '2024.06.21. vizsga · Huffman-kód, legfeljebb 3 azonos bit' },
    q: 'Legfeljebb 3 egyforma bit jöhet egymás után. Mi zárja ki az 1 bites kódszót?',
    correct: 'Az ismétlés: csupa egyforma bitű kódszóból hosszú futás lesz',
    wrong: [
      { text: 'A Kraft-egyenlőtlenség a hosszakra: $\\sum_i 2^{-l_i}\\le1$', tema: 3, is: 'Ez a prefix kód létezésének feltétele a hosszakra; az 1, 2, 3, 3-as hosszak teljesítik (az összeg pontosan 1).' },
      { text: 'Shannon entrópiakorlátja az átlagos hosszra: $\\bar L\\ge H$', tema: 3, is: 'Ez Shannon korlátja az átlagos hosszra; 1 bites kódszót nem tilt (a Huffman-kód 1 bittel el is éri).' },
    ],
    why: 'A „0” kódszóval négy A egymás után már $0000$, négy egyforma bit; ugyanígy tilos minden 00, 11, 111 stb. kódszó (két D egymás után: $111111$). Így minden kódszó legalább 2 bites, és 2 bites csak a 01 és a 10 lehet. A korlátot a kódszavak határán is ellenőrizni kell.',
    jel: [['l_i', 'az $i$-edik kódszó hossza [bit]'], ['i', 'szimbólumindex'], ['\\bar L', 'átlagos kódszóhossz [bit/szimbólum]'], ['H', 'a forrás entrópiája [bit/szimbólum]']],
    source: '2024.06.21. vizsga, 3. feladat c); kidolgozás: c_kod.tex',
  },
  {
    id: 'kv03_605', tema: 3, kind: 'lépés',
    chain: { id: 'LW_12', part: 5, title: '2024.06.21. vizsga · Huffman-kód, legfeljebb 3 azonos bit' },
    q: 'Mi a legtömörebb kód ezzel a korláttal, és hány bit/s jön vele?',
    correct: 'A = 01, B = 10, C = 001, D = 110: $22\\,500$ bit/s',
    wrong: [
      { text: 'A = 0, B = 10, C = 110, D = 111: $17\\,500$ bit/s', tema: 3, is: 'Ez a korlát nélküli Huffman-kód (első rész); a korlátot sérti: négy A egymás után $0000$, két D $111111$.' },
      { text: 'A = 00, B = 01, C = 10, D = 11: $20\\,000$ bit/s', tema: 3, is: 'Ez a fix 2 bites kód; a korlátot is sérti (két A egymás után $0000$).' },
    ],
    why: `2 bites kódszó csak a 01 és a 10 lehet, így a legjobb hosszkészlet $2, 2, 3, 3$; a gyakoribb A és B kapja a 2 biteseket. $\\bar L'=0{,}5\\cdot2+0{,}25\\cdot2+2\\cdot0{,}125\\cdot3=2{,}25$ bit, $R_b=22\\,500$ bit/s ($77{,}8\\,\\%$).

**Határokon:** 0-ból legfeljebb $1$ (10, 110 vége) $+\\,2$ (001 eleje) $=3$, 1-ből $1$ (01, 001 vége) $+\\,2$ (110 eleje) $=3$.`,
    jel: [["\\bar L'", 'a futáshossz-korlátos kód átlagos kódszóhossza [bit/szimbólum]'], ['R_b', 'bitsebesség [bit/s]']],
    source: '2024.06.21. vizsga, 3. feladat c); kidolgozás: c_kod.tex',
  },

  // ───────────── LW_13: 2024.06.21/5 Bergengócia: gombfoci DVB-T-n és FM-sztereón ─────────────
  {
    id: 'kv11_601', tema: 11, kind: 'képlet',
    chain: { id: 'LW_13', part: 1, title: '2024.06.21. vizsga · Gombfoci DVB-T-n és FM-sztereón' },
    q: 'Hogyan kapod az összes OFDM-vivő együttes szimbólumsebességét?',
    feladat: 'Bergengócia: a párhuzamos mérkőzéseket egy DVB-T multiplexen közvetítik, egy TV-adás $2\\,\\mathrm{Mbit/s}$. $6048$ adatvivő, hasznos szimbólumidő $896\\,\\mu\\mathrm{s}$, GI $1/8$, 64QAM, FEC $5/6$, RS(255,223). Az éremátadást FM-sztereó rádió is közvetíti: a bal mikrofonba csak $659{,}25\\,\\mathrm{Hz}$, a jobba csak $392\\,\\mathrm{Hz}$ szól.',
    correct: '$R_s=\\dfrac{N}{T_u(1+GI)}=6\\,\\mathrm{MBd}$',
    wrong: [
      { text: '$R_s=\\dfrac{B}{1+\\alpha}$', tema: 9, is: 'Ez egyvivős QAM szimbólumsebessége a sávszélességből és a lekerekítésből (pl. a 4-QAM, $300\\,\\mathrm{MHz}$-es feladat); OFDM-nél a vivőszámból és a szimbólumidőből számolsz.' },
      { text: '$\\Delta f=1/T_u\\approx1116\\,\\mathrm{Hz}$', tema: 11, is: 'Ez az OFDM-vivők távolsága, az ortogonalitás feltétele; a sebességhez nem kell.' },
    ],
    why: 'Egy OFDM-szimbólum a védőintervallummal együtt $T_u(1+GI)=896\\,\\mu\\mathrm{s}\\cdot1{,}125=1008\\,\\mu\\mathrm{s}$ ideig tart, ez alatt mind a $6048$ vivő visz egy 64QAM-szimbólumot: $R_s=6048/1008\\,\\mu\\mathrm{s}=6\\,\\mathrm{MBd}$. A GI a szimbólumot hosszabbítja.',
    jel: [['R_s', 'szimbólumsebesség, az összes vivőre [Bd]'], ['N', 'adatvivők száma, $6048$ [db]'], ['T_u', 'hasznos OFDM-szimbólumidő [s]'], ['GI', 'védőintervallum aránya a hasznos szimbólumidőhöz, itt $1/8$ [–]'], ['B', 'sávszélesség [Hz]'], ['\\alpha', 'lekerekítési tényező [–]'], ['\\Delta f', 'az OFDM-vivők távolsága [Hz]']],
    source: '2024.06.21. vizsga, 5. feladat a) (szó szerint 2025.01.09/4); kidolgozás: b_digit.tex',
  },
  {
    id: 'kv11_602', tema: 11, kind: 'képlet',
    chain: { id: 'LW_13', part: 2, title: '2024.06.21. vizsga · Gombfoci DVB-T-n és FM-sztereón' },
    q: 'Megvan a $6\\,\\mathrm{MBd}$. Mi a bruttó bitsebesség?',
    correct: '$R_b=R_s\\log_2 64=6\\cdot6=36\\,\\mathrm{Mbit/s}$',
    wrong: [
      { text: '$R_b=R_s\\log_2 4=12\\,\\mathrm{Mbit/s}$', tema: 11, kozeli: true, is: 'Ennyi lenne QPSK (4-QAM) vivőkkel; itt 64QAM van, szimbólumonként $6$ bit.' },
      { text: '$B\\approx N\\,\\Delta f\\approx6{,}75\\,\\mathrm{MHz}$', tema: 11, is: 'Ez az adatvivők által elfoglalt sáv (vivőszám × vivőtávolság); a bitsebességhez nem kell.' },
    ],
    why: 'Minden 64QAM-szimbólum $\\log_2 64=6$ bitet visz, így $R_b=6\\,\\mathrm{MBd}\\cdot6=36\\,\\mathrm{Mbit/s}$. Ez még a hibavédő kódok redundanciájával együtt értendő.',
    jel: [['R_b', 'bruttó bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség [Bd]'], ['B', 'az OFDM-jel sávszélessége [Hz]'], ['N', 'adatvivők száma [db]'], ['\\Delta f', 'az OFDM-vivők távolsága [Hz]']],
    source: '2024.06.21. vizsga, 5. feladat a); kidolgozás: b_digit.tex',
  },
  {
    id: 'kv11_603', tema: 11, kind: 'lépés',
    chain: { id: 'LW_13', part: 3, title: '2024.06.21. vizsga · Gombfoci DVB-T-n és FM-sztereón' },
    q: 'Megvan a $36\\,\\mathrm{Mbit/s}$ bruttó sebesség. Hogyan kapod a nettót?',
    correct: 'Mindkét kódaránnyal szorzok: $36\\cdot\\frac56\\cdot\\frac{223}{255}\\approx26{,}24\\,\\mathrm{Mbit/s}$',
    wrong: [
      { text: 'Csak a FEC-aránnyal: $36\\cdot\\frac56=30\\,\\mathrm{Mbit/s}$', tema: 11, is: 'Ez csak a belső (FEC) kód utáni sebesség; az RS-kód is redundanciát visz.' },
      { text: 'A szokásos DVB-aránnyal: $36\\cdot\\frac{188}{204}$', tema: 11, is: 'A valódi DVB-T RS(204,188) kódjával számolnál így; a bergengóc feladat RS(255,223)-at ír elő, azzal kell számolni.' },
    ],
    why: 'Mindkét hibavédő kód redundanciát visz, ezért mindkét aránnyal szorzunk: $36\\cdot\\frac56\\cdot\\frac{223}{255}=30\\cdot0{,}8745\\approx26{,}24\\,\\mathrm{Mbit/s}$.',
    source: '2024.06.21. vizsga, 5. feladat a); kidolgozás: b_digit.tex',
  },
  {
    id: 'kv11_604', tema: 11, kind: 'lépés',
    chain: { id: 'LW_13', part: 4, title: '2024.06.21. vizsga · Gombfoci DVB-T-n és FM-sztereón' },
    q: 'Megvan a $26{,}24\\,\\mathrm{Mbit/s}$ nettó sebesség. Hány mérkőzés fér el a multiplexben?',
    correct: '$\\lfloor26{,}24/2\\rfloor=13$: lefelé kerekítek',
    wrong: [
      { text: '$\\lceil26{,}24/2\\rceil=14$: felfelé kerekítek', tema: 11, is: 'Felfelé akkor kerekítünk, ha egy követelményt kell teljesíteni (pl. hány bit vagy szint kell egy adott sebességhez); itt csak egész adás fér el.' },
      { text: '$36/2=18$: a bruttó sebességből', tema: 11, is: 'Ez a bruttó sebességből jönne; a hibavédelem redundanciája nem visz műsort.' },
    ],
    why: '$26{,}24/2=13{,}12$; a 14. adásnak már nem jutna teljes $2\\,\\mathrm{Mbit/s}$, ezért **13 mérkőzés**.',
    source: '2024.06.21. vizsga, 5. feladat a); kidolgozás: b_digit.tex',
  },
  {
    id: 'kv11_605', tema: 11, kind: 'fogalom',
    chain: { id: 'LW_13', part: 5, title: '2024.06.21. vizsga · Gombfoci DVB-T-n és FM-sztereón' },
    q: 'Milyen komponensek vannak ekkor az FM-sztereó multiplex jelben?',
    correct: 'Alapsávban a két hang, $19\\,\\mathrm{kHz}$-es pilot, és $38\\,\\mathrm{kHz}$ körül 4 oldalsávvonal',
    wrong: [
      { text: 'Alapsávban a két hang, $19\\,\\mathrm{kHz}$-es pilot, és a $38\\,\\mathrm{kHz}$-es segédvivő', tema: 11, is: 'A vivős AM-DSB-ben lenne ott a segédvivő; az FM-sztereó elnyomja, a vevő a pilotból kétszerezéssel állítja vissza. Az oldalsávok kellenének helyette.' },
      { text: 'Csak a két hang alapsávban: $392$ és $659{,}25\\,\\mathrm{Hz}$', tema: 11, is: 'Ez az $L+R$ összegjel, amit a monó vevő hasznosít; a sztereó multiplexben a pilot és az $L-R$ is benne van.' },
    ],
    why: `A multiplex jel: $L+R$ alapsávban, $19\\,\\mathrm{kHz}$-es pilot, és $L-R$ vivő nélküli AM-DSB-vel a $38\\,\\mathrm{kHz}$-es (elnyomott) segédvivő körül. Mindkét hang megjelenik $L+R$-ben és $L-R$-ben is:
- $L+R$: $392\\,\\mathrm{Hz}$ és $659{,}25\\,\\mathrm{Hz}$;
- pilot: $19\\,\\mathrm{kHz}$;
- $L-R$: $37{,}34075$; $37{,}608$; $38{,}392$; $38{,}65925\\,\\mathrm{kHz}$.

Összesen $7$ komponens; a $38\\,\\mathrm{kHz}$ nincs a jelben, az RDS ($57\\,\\mathrm{kHz}$) nem a sztereó jel része.`,
    jel: [['L', 'bal csatorna hangja (itt $659{,}25\\,\\mathrm{Hz}$)'], ['R', 'jobb csatorna hangja (itt $392\\,\\mathrm{Hz}$)']],
    source: '2024.06.21. vizsga, 5. feladat b); kidolgozás: b_digit.tex',
  },

  // ───────────── LW_14: 2025.06.06/7 Fekete-fehér kép: melyik szín milyen szürke ─────────────
  {
    id: 'kv10_601', tema: 10, kind: 'képlet',
    chain: { id: 'LW_14', part: 1, title: '2025.06.06. vizsga · Fekete-fehér kép: melyik szín milyen szürke' },
    q: 'Mit jelenít meg a fekete-fehér kép a színes adásból?',
    feladat: 'A tévé hiba miatt fekete-fehér képet ad. A mieink tiszta piros, az ellenfél tiszta kék mezben játszik, a játékvezető zöld felsőben van, a labda sárga. Kérdés: melyik csapat a világosabb, milyen szürke a játékvezető, és hova esik a sárga labda.',
    correct: 'Csak a világosságjelet: $Y=0{,}3R+0{,}59G+0{,}11B$',
    wrong: [
      { text: 'A színkülönbségi jeleket: $R-Y$ és $B-Y$', tema: 10, is: 'Ezek viszik a színinformációt (a színes vevő ezekből és $Y$-ból állítja vissza az alapszíneket); fekete-fehérben épp ezek hiányoznak.' },
      { text: 'A metamer színeket: eltérő spektrumú, azonos színérzetű színeket', tema: 15, is: 'Ez a metamer színek fogalma (a 2024.06.14-i színes feladat része); a szürkeárnyalathoz nincs köze.' },
    ],
    why: 'A fekete-fehér kép csak a világosságjelet jeleníti meg; a színkülönbségi jelek itt a hiba miatt kiesnek. Ezért kompatibilis a színes adás a fekete-fehér készülékkel. Egy szín szürkéje annál világosabb, minél nagyobb az $Y$-ja ($Y=0$ fekete, $Y=1$ fehér).',
    jel: [['Y', 'világosságjel (fénysűrűség), $0$ = fekete, $1$ = fehér [–]'], ['R', 'vörös alapszín-összetevő, $0\\ldots1$ [–]'], ['G', 'zöld alapszín-összetevő, $0\\ldots1$ [–]'], ['B', 'kék alapszín-összetevő, $0\\ldots1$ [–]']],
    source: '2025.06.06. vizsga, 7. feladat (a)–b) szó szerint: 2026, 2. vizsga/8); kidolgozás: e_halo.tex',
  },
  {
    id: 'kv10_602', tema: 10, kind: 'összefüggés',
    chain: { id: 'LW_14', part: 2, title: '2025.06.06. vizsga · Fekete-fehér kép: melyik szín milyen szürke' },
    q: 'Mekkora $Y$ tartozik egy tiszta (telített, teljes fényerejű) alapszínhez?',
    correct: 'A saját együtthatója: pirosra $0{,}3$, zöldre $0{,}59$, kékre $0{,}11$',
    wrong: [
      { text: 'Mindháromra $1$, ahogy a fehérre ($R=G=B=1$)', tema: 10, is: 'Ez a fehér: mindhárom alapszín teljes, $Y=0{,}3+0{,}59+0{,}11=1$.' },
      { text: 'Pirosra $0{,}7$, kékre $0{,}89$: ezek a színkülönbségi jelek', tema: 10, is: 'Tiszta pirosra $R-Y=0{,}7$, tiszta kékre $B-Y=0{,}89$; ezek színinformációt visznek, a szürkét csak $Y$ adja.' },
    ],
    why: 'Tiszta színnél a megfelelő alapszín $1$, a többi $0$, így $Y$ épp az együttható: piros $0{,}3$, zöld $0{,}59$, kék $0{,}11$. A szem a zöldre a legérzékenyebb, a kékre a legkevésbé: ezt tükrözik az együtthatók.',
    jel: [['Y', 'világosságjel, $0$ = fekete, $1$ = fehér [–]'], ['R', 'vörös alapszín-összetevő [–]'], ['G', 'zöld alapszín-összetevő [–]'], ['B', 'kék alapszín-összetevő [–]']],
    source: '2025.06.06. vizsga, 7. feladat; kidolgozás: e_halo.tex',
  },
  {
    id: 'kv10_603', tema: 10, kind: 'lépés',
    chain: { id: 'LW_14', part: 3, title: '2025.06.06. vizsga · Fekete-fehér kép: melyik szín milyen szürke' },
    q: 'Melyik összevetés dönti el, hogy a világosabb vagy a sötétebb mezesek a mieink?',
    correct: '$Y_\\text{piros}=0{,}3>Y_\\text{kék}=0{,}11$: a piros a világosabb',
    wrong: [
      { text: '$B-Y=0{,}89>R-Y=0{,}7$: a kék jele a nagyobb', tema: 10, is: 'Ezek a színkülönbségi jelek tiszta kékre és pirosra; a fekete-fehér kép ezeket nem mutatja.' },
      { text: '$Y_\\text{zöld}=0{,}59$: a játékvezető szürkéje', tema: 10, is: 'Ez a zöld játékvezető világossága, a következő rész: ő mindkét csapatnál világosabb.' },
    ],
    why: 'Fekete-fehérben csak $Y$ látszik: a piros ($0{,}3$) kb. $2{,}7$-szer világosabb a kéknél ($0{,}11$), tehát **a világosabb mezben játszók a mieink**. A kéket ne gondold „erős” színnek: fekete-fehérben szinte fekete.',
    jel: [['Y_\\text{piros}', 'a tiszta piros világosságjele [–]'], ['Y_\\text{kék}', 'a tiszta kék világosságjele [–]'], ['Y_\\text{zöld}', 'a tiszta zöld világosságjele [–]'], ['Y', 'világosságjel [–]'], ['R', 'vörös alapszín-összetevő [–]'], ['B', 'kék alapszín-összetevő [–]']],
    source: '2025.06.06. vizsga, 7. feladat a); kidolgozás: e_halo.tex',
  },
  {
    id: 'kv10_604', tema: 10, kind: 'lépés',
    chain: { id: 'LW_14', part: 4, title: '2025.06.06. vizsga · Fekete-fehér kép: melyik szín milyen szürke' },
    q: 'Hova esik a zöld játékvezető és a sárga labda a szürkék sorában?',
    correct: 'Zöld $0{,}59$, sárga $0{,}3+0{,}59=0{,}89$: kék < piros < zöld < sárga',
    wrong: [
      { text: 'Sárgára $B-Y=-0{,}89$: a sárga színkülönbségi jele', tema: 10, is: 'Tiszta sárgánál ($R=G=1$, $B=0$) a $B-Y$ jel $-0{,}89$; ez színinformáció, a szürkét az $Y=0{,}89$ adja.' },
      { text: 'Sárgára $R-Y=G-Y=0{,}11$: a vörös és a zöld különbségi jel', tema: 10, is: 'Ezek a sárga $R-Y$ és $G-Y$ színkülönbségi jelei ($1-0{,}89$); a szürkeárnyalatot nem ezek adják.' },
    ],
    why: 'A sárga a piros és a zöld keveréke ($R=G=1$, $B=0$), a két világosságjárulék összeadódik: $Y=0{,}3+0{,}59=0{,}89$, majdnem fehér. Sorrend: kék ($0{,}11$) < piros ($0{,}3$) < zöld ($0{,}59$) < sárga ($0{,}89$). A szabványos $0{,}299/0{,}587/0{,}114$-es együtthatókkal a sorrend ugyanez.',
    jel: [['Y', 'világosságjel [–]'], ['R', 'vörös alapszín-összetevő [–]'], ['G', 'zöld alapszín-összetevő [–]'], ['B', 'kék alapszín-összetevő [–]']],
    source: '2025.06.06. vizsga, 7. feladat b)–c); kidolgozás: e_halo.tex',
  },
]
