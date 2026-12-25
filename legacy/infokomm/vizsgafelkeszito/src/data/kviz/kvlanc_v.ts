import type { QuizItem } from '../../engine/types'

// Vizsgakérdés-láncok (V csomag): egy lánc = egy konkrét vizsgafeladat, a részek a feladat lépései sorrendben.
// Források: az app elővizsga-feladatai (src/data/f*.ts) és a tanulókártyák vizsgakártyái (kartyak.csv).
// Témák: 14 forgalom (LV_01–03), 12 GSM/cellás (LV_04–07), 7 FM/AM (LV_08–10), 9 digitális moduláció (LV_11–13),
// 8 PAM (LV_14–15), 6 kétutas (LV_16), 11 szuperheterodin (LV_17), 2 mintavétel (LV_18–19), 3 forráskódolás (LV_20), 13 VoIP (LV_21).
// Rossz opció: valódi tartalom (gyakran ugyanannak a feladatnak egy másik lépése), az `is` megmondja, hová tartozik.
export const items: QuizItem[] = [
  // ───────────── LV_01: 2013/4 Üzlet mint veszteséges rendszer ─────────────
  {
    id: 'kv14_201', tema: 14, kind: 'lépés',
    chain: { id: 'LV_01', part: 1, title: '2013/4 vizsga · Üzlet mint veszteséges rendszer' },
    q: 'Az átlagos kiszolgálási idő kiszámításához mivel kezdesz?',
    feladat: 'Egy üzletbe átlagosan $10$ percenként érkezik vásárló, $4$ fér el, a többi nem vár. Átlagosan $0{,}6$ vásárló van bent, az elutasítás valószínűsége $0{,}2\\,\\%$.',
    correct: 'Az érkezési intenzitással: $\\lambda=1/10$ per perc',
    wrong: [
      { text: 'A kiszolgálási idővel: $h=A/\\lambda$', tema: 14, is: 'Ez a feladat utolsó lépése: ehhez már a forgalom ($A$) és az érkezési intenzitás is kell.' },
      { text: 'Erlang-B-vel: $P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$', tema: 14, is: 'Ez az Erlang-B képlet: a végén ellenőrzésre jó, a kapott $A$-val és $N=4$ hellyel.' },
    ],
    why: 'Az érkezések közötti átlagos idő ($10$ perc) reciproka az érkezési intenzitás: percenként átlagosan $0{,}1$ vásárló jön. Ez az $A=\\lambda h$ egyik tényezője; $A$-t a másik ismert adatból, a bent lévők számából kapod, és a kettőből jön $h$.',
    jel: [['\\lambda', 'érkezési intenzitás [1/perc]'], ['A', 'felajánlott forgalom [Erl]'], ['h', 'átlagos kiszolgálási (tartási) idő [perc]'], ['P_B', 'elutasítási (blokkolási) valószínűség [–]'], ['N', 'helyek (kiszolgálók) száma [db]'], ['k', 'futó index: a foglalt helyek száma, $0\\ldots N$ [db]']],
    source: '2013.12.16. elővizsga, 4. feladat (app); ugyanez 2012.01.03. A csoport 6.',
  },
  {
    id: 'kv14_202', tema: 14, kind: 'fogalom',
    chain: { id: 'LV_01', part: 2, title: '2013/4 vizsga · Üzlet mint veszteséges rendszer' },
    q: 'Mit jelent forgalmi szempontból, hogy átlagosan $0{,}6$ vásárló tartózkodik az üzletben?',
    correct: 'A lebonyolított forgalmat: $Y=A(1-P_B)$',
    wrong: [
      { text: 'Egy hely kihasználtságát: $a=\\dfrac YN$', tema: 14, is: 'Ez egy kiszolgáló (hely) átlagos foglaltsága: a lebonyolított forgalom szétosztva az $N$ hely között (itt $a=0{,}6/4=0{,}15$).' },
      { text: 'Az elveszett forgalmat: $A-Y=A\\,P_B$', tema: 14, kozeli: true, is: 'Ez a blokkolt forgalom: a felajánlottból ennyi Erl nem jut be (itt kb. $0{,}6\\cdot0{,}002=0{,}0012$ Erl).' },
    ],
    why: 'Az egyszerre bent lévő vásárlók átlagos száma az egyszerre foglalt kiszolgálók átlagos száma, vagyis a ténylegesen lebonyolított forgalom: $Y=0{,}6$ Erl. A blokkolt vásárló nem jut be, ezért $Y$ a felajánlott $A$-nak csak $(1-P_B)$-szerese.',
    jel: [['Y', 'lebonyolított (kiszolgált) forgalom, itt $0{,}6$ [Erl]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség: a vásárló nem fér be (itt $0{,}002$) [–]'], ['a', 'egy hely átlagos kihasználtsága [–]'], ['N', 'helyek (kiszolgálók) száma [db]']],
    source: '2013.12.16. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_203', tema: 14, kind: 'lépés',
    chain: { id: 'LV_01', part: 3, title: '2013/4 vizsga · Üzlet mint veszteséges rendszer' },
    q: 'Megvan a lebonyolított forgalom ($Y=0{,}6$ Erl). Hogyan kapod a felajánlott forgalmat?',
    correct: '$A=\\dfrac{Y}{1-P_B}$, kis $P_B$ mellett $A\\approx Y$',
    wrong: [
      { text: '$A=\\lambda h$, ha az intenzitás és a tartási idő ismert', tema: 14, is: 'Ez a forgalom definíciója, a legtöbb Erlang-feladat első lépése; itt $h$ a kérdés, ezért $A$-t a bent lévők számából kapod.' },
      { text: '$A-Y=A\\,P_B$: az elveszett rész', tema: 14, kozeli: true, is: 'Ez az elveszett forgalom: a felajánlott és a lebonyolított forgalom különbsége.' },
    ],
    why: 'A blokkolt vásárlók nem jutnak be, ezért a bent lévők száma $Y=A(1-P_B)$; ebből $A=\\dfrac{Y}{1-P_B}=\\dfrac{0{,}6}{0{,}998}\\approx0{,}601$ Erl. $P_B=0{,}002$ mellett a különbség elhanyagolható, $A\\approx0{,}6$ Erl.',
    jel: [['Y', 'lebonyolított (kiszolgált) forgalom, itt $0{,}6$ [Erl]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség (itt $0{,}002$) [–]'], ['\\lambda', 'érkezési intenzitás [1/perc]'], ['h', 'átlagos kiszolgálási (tartási) idő [perc]']],
    source: '2013.12.16. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_204', tema: 14, kind: 'képlet',
    chain: { id: 'LV_01', part: 4, title: '2013/4 vizsga · Üzlet mint veszteséges rendszer' },
    q: 'Megvan a felajánlott forgalom és az érkezési intenzitás. Melyik képlet adja az átlagos kiszolgálási időt?',
    correct: '$h=A/\\lambda$',
    wrong: [
      { text: '$\\lambda=1/T_a$', tema: 14, is: 'Ez az érkezési intenzitás az érkezések közötti átlagos időből: a feladat első lépése.' },
      { text: '$P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$', tema: 14, is: 'Ez az Erlang-B képlet: itt csak ellenőrzésre jó ($A\\approx0{,}6$, $N=4$ kb. $0{,}3\\,\\%$-ot ad a megadott $0{,}2\\,\\%$ helyett).' },
    ],
    why: 'A forgalom definíciója $A=\\lambda h$: egységnyi idő alatt érkező hívások száma szorozva egy hívás átlagos idejével. Ebből $h=A/\\lambda$; mivel $\\lambda$ 1/percben van, $h$ percben jön ki: $0{,}6/0{,}1\\approx6$ perc.',
    jel: [['h', 'átlagos kiszolgálási (tartási) idő [perc]'], ['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'érkezési intenzitás [1/perc]'], ['T_a', 'két érkezés közti átlagos idő [perc]'], ['P_B', 'elutasítási (blokkolási) valószínűség [–]'], ['N', 'helyek (kiszolgálók) száma [db]'], ['k', 'futó index: a foglalt helyek száma, $0\\ldots N$ [db]']],
    source: '2013.12.16. elővizsga, 4. feladat (app)',
  },

  // ───────────── LV_02: 2014/9 GSM-cella óránkénti hívásszáma ─────────────
  {
    id: 'kv14_205', tema: 14, kind: 'lépés',
    chain: { id: 'LV_02', part: 1, title: '2014/9 vizsga · GSM-cella óránkénti hívásszáma' },
    q: 'Mivel kezdesz, ha azt keresed, óránként átlagosan hányan telefonálhatnak egy cellában?',
    feladat: 'GSM 900, egyetlen szolgáltató, a klaszterméret (FRF) $12$, a hívások átlagosan $2$ percesek, a blokkolás legfeljebb $1\\,\\%$.',
    correct: 'A sáv vivőszámával: $K=124$ vivő',
    wrong: [
      { text: 'A cella beszédcsatornáival: $K/N\\cdot8$', tema: 12, is: 'Ez a második lépés: a cellánkénti vivők száma szorozva $8$ időréssel; ehhez előbb a vivőszám kell.' },
      { text: 'Az Erlang-B táblázattal, $1\\,\\%$-ra', tema: 14, is: 'Ez a harmadik lépés: a cella csatornaszámához keresi a megengedett forgalmat.' },
    ],
    why: `A cella kapacitását a rendelkezésre álló vivők adják: $25\\,\\mathrm{MHz}/200\\,\\mathrm{kHz}=125$, ebből egy a védősáv, így $124$ marad. Egyetlen szolgáltató van, így mind az övé.

**Az út a válaszig:** vivőszám → a cella beszédcsatornái → Erlang-B-vel a megengedett forgalom → óránkénti hívásszám. A „hányan?” kérdésre a szám a lánc utolsó, **d)** lépésében jön ki.`,
    jel: [['K', 'vivők száma a sávban [db]'], ['N', 'klaszterméret (FRF) [db cella]']],
    source: '2014.12.15. elővizsga, 9. feladat (app); ugyanez 2014.01.14., 9.',
  },
  {
    id: 'kv14_206', tema: 14, kind: 'lépés',
    chain: { id: 'LV_02', part: 2, title: '2014/9 vizsga · GSM-cella óránkénti hívásszáma' },
    q: 'Megvan a $124$ vivő. Hogyan kapod egy cella beszédcsatornáinak számát?',
    correct: 'Elosztom a vivőket $12$ cellára, és szorzok $8$ időréssel',
    wrong: [
      { text: 'A vivők számát szorzom $8$ időréssel, osztás nélkül', tema: 12, is: 'Ez egy egész klaszter egyidejű beszédcsatornáinak száma: a klaszterben minden vivő egyszer szerepel.' },
      { text: 'Az Erlang-B táblázatban kikeresem a forgalmat $1\\,\\%$-ra', tema: 14, is: 'Ez a következő lépés: a cella csatornaszámához a megengedett forgalmat adja.' },
    ],
    why: 'Egy klaszterben minden vivő egyszer szerepel, így egy cellára $124/12\\approx10{,}3$ vivő jut, és mind a $8$ időrése vele megy: $10{,}33\\cdot8=82{,}7$, lefelé kerekítve $82$ beszédcsatorna cellánként.',
    source: '2014.12.15. elővizsga, 9. feladat (app)',
  },
  {
    id: 'kv14_207', tema: 14, kind: 'lépés',
    chain: { id: 'LV_02', part: 3, title: '2014/9 vizsga · GSM-cella óránkénti hívásszáma' },
    q: 'Megvan a cella kb. $82$ beszédcsatornája. Mi a következő lépés?',
    correct: 'Táblázatból: mekkora forgalom ad $82$ csatornával $1\\,\\%$-ot',
    wrong: [
      { text: 'Táblázatból: a legkisebb csatornaszám, amellyel a blokkolás $\\le1\\,\\%$', tema: 14, is: 'Ez a méretezés iránya (adott forgalomhoz keresed a csatornaszámot, pl. a DTMF-vevőknél); itt a csatornaszám adott.' },
      { text: 'A forgalmat elosztom az átlagos hívásidővel', tema: 14, is: 'Ez a feladat utolsó lépése ($\\lambda=A/h$): előbb a cella megengedett forgalma kell.' },
    ],
    why: `Az Erlang-B három mennyisége a forgalom, a csatornaszám és a blokkolás; kettő ismert. A $82$ csatornás sorban az $1\\,\\%$-hoz tartozó forgalmat keresed.

**Így néz ki az Erlang-B táblázat (részlet).** Soronként a csatornaszám ($N$), oszloponként a blokkolás, a cellában a legnagyobb forgalom ($A$, Erl):

| $N$ | $0{,}1\\,\\%$ | $1\\,\\%$ | $2\\,\\%$ |
|---|---|---|---|
| 81 | 58,67 | 66,29 | 69,65 |
| **82** | 59,54 | **67,22** | 70,61 |
| 83 | 60,40 | 68,15 | 71,57 |

**Leolvasás:** a $82$-es sor és az $1\\,\\%$-os oszlop metszéspontja: $A\\approx67{,}2$ Erl. Ennyi forgalmat visz el a cella úgy, hogy legfeljebb minden századik hívás akad el.`,
    jel: [['\\lambda', 'hívásintenzitás [hívás/óra]'], ['A', 'a cella megengedett forgalma [Erl]'], ['h', 'átlagos hívásidő [óra]'], ['N', 'a cella beszédcsatornáinak száma [db]']],
    source: '2014.12.15. elővizsga, 9. feladat (app)',
  },
  {
    id: 'kv14_208', tema: 14, kind: 'lépés',
    chain: { id: 'LV_02', part: 4, title: '2014/9 vizsga · GSM-cella óránkénti hívásszáma' },
    q: 'Megvan a cella megengedett forgalma (Erl). Hogyan lesz belőle óránkénti hívásszám?',
    correct: '$\\lambda=A/h$, $h$-t órában véve ($2$ perc $=\\frac{1\\,\\text{óra}}{30}$)',
    wrong: [
      { text: '$a=\\dfrac AN(1-P_B)$: egy csatorna kihasználtsága', tema: 14, is: 'Ez egy csatorna átlagos foglaltsága (az ügyfélszolgálatos vizsgafeladat kérdezi), nem a hívásszám.' },
      { text: '$A\\,P_B$: a blokkolás miatt elveszett forgalom', tema: 14, is: 'Ez a blokkolt forgalom: a felajánlottból ennyi Erl nem jut át.' },
    ],
    why: `A forgalom $A=\\lambda h$ (intenzitás × átlagos hívásidő), ebből $\\lambda=A/h$. Ha $h$ percben marad, hívás/percet kapsz, és még $60$-nal szorozni kell.

**Számolva:** a $82$ csatornás sorban $1\\,\\%$-nál $A\\approx67{,}2$ Erl, így $\\lambda=\\dfrac{67{,}2}{\\frac{1\\,\\text{óra}}{30}}=67{,}2\\cdot30\\,\\tfrac{1}{\\text{óra}}\\approx2016\\,\\text{hívás/óra}$.

**Válasz:** óránként átlagosan **kb. 2000-en** telefonálhatnak egy cellában.`,
    jel: [['\\lambda', 'óránkénti hívásszám (érkezési intenzitás) [1/óra]'], ['A', 'a cella megengedett forgalma [Erl]'], ['h', 'átlagos hívásidő [óra]'], ['a', 'egy csatorna átlagos kihasználtsága [–]'], ['N', 'a cella csatornáinak száma [db]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: '2014.12.15. elővizsga, 9. feladat (app)',
  },

  // ───────────── LV_03: 2016.01.05. DTMF-vevők ─────────────
  {
    id: 'kv14_209', tema: 14, kind: 'fogalom',
    chain: { id: 'LV_03', part: 1, title: '2016.01.05. vizsga · DTMF-vevők száma' },
    q: 'Mi itt a kiszolgáló és a tartási idő?',
    feladat: 'Egy központban minden tárcsázáshoz egy DTMF-vevő kell, a tárcsázás átlagosan $10\\,\\mathrm{s}$. Óránként $60\\,000$ hívás jön, a blokkolás legfeljebb $0{,}2\\,\\%$; a DTMF-vevők számát kell méretezni.',
    correct: 'A DTMF-vevő, és a $10\\,\\mathrm{s}$-os tárcsázás',
    wrong: [
      { text: 'A vonal, és a teljes beszélgetés hossza', tema: 14, is: 'Ez a szokásos vonalméretezés: a vonalat a hívás a beszélgetés végéig foglalja.' },
      { text: 'A munkatárs, és egy hívás kezelési ideje', tema: 14, is: 'Ez az ügyfélszolgálat méretezése: ott a munkatárs a kiszolgáló.' },
    ],
    why: 'A hívás csak tárcsázás közben foglal DTMF-vevőt, ezért itt a kiszolgáló a vevő, és $h=10\\,\\mathrm{s}$, nem a beszélgetés hossza.',
    jel: [['h', 'átlagos tartási idő: a tárcsázás hossza [s]']],
    source: 'vizsga 2016.01.05., 3. (kártya K110)',
  },
  {
    id: 'kv14_210', tema: 14, kind: 'mértékegység',
    chain: { id: 'LV_03', part: 2, title: '2016.01.05. vizsga · DTMF-vevők száma' },
    q: 'A forgalomhoz a hívásszám óránként, a tárcsázás ideje másodpercben adott. Mit teszel?',
    correct: 'Közös időegységre váltok: $60\\,000/3600$ hívás/s',
    wrong: [
      { text: 'A blokkolást törtre váltom: $0{,}2\\,\\%=0{,}002$', tema: 14, is: 'Ez a táblázat vagy az Erlang-B képlet használatához kell, nem a forgalom kiszámításához.' },
      { text: 'A byte-ot bitre váltom: $\\cdot8$', tema: 13, is: 'Ez a VoIP-sávigény lépése: a csomagméret byte-ban adott, a sávigény bit/s-ban kell.' },
    ],
    why: 'Az $A=\\lambda h$ dimenziótlan (Erl), ezért az intenzitás és a tartási idő ugyanabban az időegységben kell: $16{,}67$ hívás/s $\\cdot\\,10\\,\\mathrm{s}\\approx166{,}7$ Erl.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás [hívás/s]'], ['h', 'átlagos tartási idő (tárcsázás) [s]']],
    source: 'vizsga 2016.01.05., 3. (kártya K110)',
  },
  {
    id: 'kv14_211', tema: 14, kind: 'lépés',
    chain: { id: 'LV_03', part: 3, title: '2016.01.05. vizsga · DTMF-vevők száma' },
    q: 'A táblázatnak csak egész Erl-értékekhez van sora, a számolt forgalom kb. $166{,}7$ Erl. Mit kerekítesz, és merre?',
    correct: 'A forgalmat felfelé: a $167$ Erl-es sort nézem',
    wrong: [
      { text: 'A vevők számát felfelé: a korlátot teljesítő legkisebbet', tema: 14, is: 'Ez a következő lépés: a sorban a $0{,}2\\,\\%$-ot nem lépő legkisebb vevőszámot választod.' },
      { text: 'A műsorok számát lefelé: csak egész fér el', tema: 9, is: 'Ez a DVB-C feladat utolsó lépése: tört műsor nem fér a csatornába.' },
    ],
    why: `Felfelé kerekítve a biztonságos oldalon maradsz: kisebb forgalommal számolva kevesebb vevő jönne ki, mint ami kell.

**Így néz ki ez a táblázat (részlet).** Soronként a forgalom ($A$), oszloponként a vevők száma ($N$), a cellában a blokkolás:

| | $N=197$ | $N=198$ | $N=199$ |
|---|---|---|---|
| $A=166$ Erl | $0{,}187\\,\\%$ | $0{,}157\\,\\%$ | $0{,}130\\,\\%$ |
| $A=167$ Erl | $0{,}225\\,\\%$ | **$0{,}189\\,\\%$** | $0{,}159\\,\\%$ |
| $A=168$ Erl | $0{,}269\\,\\%$ | $0{,}228\\,\\%$ | $0{,}192\\,\\%$ |

**Leolvasás:** a $166{,}7$ Erl-hez a $167$-es sort nézed (felfelé kerekítve). A $166$-os sor kevesebb vevőt ($197$) adna, mint ami a valódi forgalomhoz kell.`,
    jel: [['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók (DTMF-vevők) száma [db]'], ['P_B', 'megengedett blokkolási valószínűség [–]']],
    source: 'vizsga 2016.01.05., 3. (kártya K110)',
  },
  {
    id: 'kv14_212', tema: 14, kind: 'lépés',
    chain: { id: 'LV_03', part: 4, title: '2016.01.05. vizsga · DTMF-vevők száma' },
    q: 'A $167$ Erl-es sorban $197$ vevővel $0{,}225\\,\\%$, $198$-cal $0{,}189\\,\\%$ a blokkolás. Mi dönti el a vevők számát?',
    correct: 'A legkisebb vevőszám, amellyel a blokkolás $\\le0{,}2\\,\\%$',
    wrong: [
      { text: 'A legnagyobb forgalom, amellyel a blokkolás $\\le1\\,\\%$', tema: 14, is: 'Ez a fordított irány (a GSM-cellás feladatban): adott csatornaszámhoz a megengedett forgalom.' },
      { text: 'A vevők kihasználtsága: lebonyolított forgalom per vevő', tema: 14, is: 'Ez a méretezés utáni jellemző (itt $166{,}7\\cdot(1-0{,}0019)/198\\approx0{,}84$, azaz $84\\,\\%$); a vevőszámot nem ez dönti el.' },
    ],
    why: `Kevesebb vevővel a blokkolás nő, ezért a korlátot nem lépő legkisebb vevőszám kell: $197$-tel már $0{,}225\\,\\%$ lenne, így $198$ vevő.

**Így néz ki ez a táblázat (részlet).** Soronként a forgalom ($A$), oszloponként a vevők száma ($N$), a cellában a blokkolás:

| | $N=197$ | $N=198$ | $N=199$ |
|---|---|---|---|
| $A=166$ Erl | $0{,}187\\,\\%$ | $0{,}157\\,\\%$ | $0{,}130\\,\\%$ |
| $A=167$ Erl | $0{,}225\\,\\%$ | **$0{,}189\\,\\%$** | $0{,}159\\,\\%$ |
| $A=168$ Erl | $0{,}269\\,\\%$ | $0{,}228\\,\\%$ | $0{,}192\\,\\%$ |

**Leolvasás:** a $167$-es sorban balról jobbra az első cella, amelyik $\\le0{,}2\\,\\%$: $197$-nél még $0{,}225\\,\\%$, $198$-nál már $0{,}189\\,\\%$, tehát $198$ vevő.`,
    jel: [['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók (DTMF-vevők) száma [db]'], ['P_B', 'megengedett blokkolási valószínűség [–]']],
    source: 'vizsga 2016.01.05., 3. (kártya K110)',
  },

  // ───────────── LV_04: 2013/8 Kölcsönös barangolás ─────────────
  {
    id: 'kv12_201', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_04', part: 1, title: '2013/8 vizsga · Kölcsönös barangolás' },
    q: 'MS-A felhívja MS-B-t. Melyik HLR-t kérdezik le?',
    feladat: 'Két GSM-hálózat: MS-A az $\\alpha$, MS-B a $\\beta$ előfizetője, és épp egymás hálózatában barangolnak.',
    correct: 'A hívott MS-B honos HLR-jét: $\\mathrm{HLR}_\\beta$',
    wrong: [
      { text: 'A hívó MS-A honos HLR-jét: $\\mathrm{HLR}_\\alpha$', tema: 12, is: 'A $\\mathrm{HLR}_\\alpha$-t a feladat SMS-es kérdésénél kérdezik le: az SMS címzettje MS-A, az $\\mathrm{SMSC}_\\beta$ tőle tudja meg, hol van.' },
      { text: 'A hívó helyén lévő VLR-t: $\\mathrm{VLR}_\\beta$', tema: 12, is: 'A $\\mathrm{VLR}_\\beta$ tárolja a bétában barangoló MS-A adatait; hívásindításkor a hívó ellenőrzéséhez ezt használja az $\\mathrm{MSC}_\\beta$.' },
    ],
    why: 'Mindig a hívott fél honos HLR-jét kérdezik: csak ott van meg, melyik VLR alatt van éppen. MS-B a $\\beta$ előfizetője, ezért $\\mathrm{HLR}_\\beta$, akármelyik hálózatban van.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2013.12.16. elővizsga, 8. feladat (app)',
  },
  {
    id: 'kv12_202', tema: 12, kind: 'lépés',
    chain: { id: 'LV_04', part: 2, title: '2013/8 vizsga · Kölcsönös barangolás' },
    q: 'Melyik GMSC értesül előbb a hívásról?',
    correct: '$\\mathrm{GMSC}_\\beta$: ő kérdezi le a hívott HLR-jét',
    wrong: [
      { text: '$\\mathrm{GMSC}_\\alpha$: az MSRN-nel irányított hívást veszi át', tema: 12, is: 'A $\\mathrm{GMSC}_\\alpha$ később kap szerepet: az MSRN birtokában a hívás rajta át jut az alfa hálózatba MS-B-hez.' },
      { text: '$\\mathrm{VLR}_\\alpha$: MSRN-t oszt MS-B-nek', tema: 12, is: 'A $\\mathrm{VLR}_\\alpha$ a $\\mathrm{HLR}_\\beta$ kérésére ad ideiglenes barangolási számot (MSRN); ez a hívásirányítás következő lépése.' },
    ],
    why: 'MS-A fizikailag a bétában van, és a hívott szám is béta-szám, ezért a hívás a béta MSC-jén át a $\\mathrm{GMSC}_\\beta$-hoz jut; az kérdezi a $\\mathrm{HLR}_\\beta$-t, és csak az MSRN birtokában indul tovább az alfa felé.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2013.12.16. elővizsga, 8. feladat (app)',
  },
  {
    id: 'kv12_203', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_04', part: 3, title: '2013/8 vizsga · Kölcsönös barangolás' },
    q: 'MS-A beszélgetés közben cellát vált. Hogy hívják ezt, és mely elemek tudnak róla?',
    correct: 'Handover: $\\mathrm{BTS}_\\beta$, $\\mathrm{BSC}_\\beta$, $\\mathrm{MSC}_\\beta$',
    wrong: [
      { text: 'Helyzetfrissítés: $\\mathrm{VLR}_\\beta$, VLR-váltáskor $\\mathrm{HLR}_\\alpha$', tema: 12, is: 'Ez a location update: hívás nélküli mozgásnál, helyterület- vagy VLR-váltáskor fut.' },
      { text: 'Hitelesítés: MS-A SIM-je és az $\\mathrm{AuC}_\\alpha$', tema: 12, is: 'Ez a bejelentkezéskor és hívásfelépítéskor futó hitelesítés: MS-A SIM-jét a honos $\\mathrm{AuC}_\\alpha$ adataival ellenőrzik.' },
    ],
    why: 'Hívás közben a cellaváltást (handover) a látogatott hálózat rádiós része és MSC-je intézi. A VLR és a HLR csak hívás után, helyterület-váltáskor frissül.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2013.12.16. elővizsga, 8. feladat (app); kártya K086',
  },
  {
    id: 'kv12_204', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_04', part: 4, title: '2013/8 vizsga · Kölcsönös barangolás' },
    q: 'A hívás bontása után MS-B küld SMS-t MS-A-nak. Melyik elem tárolja és kézbesíti?',
    correct: 'A küldő honos SMSC-je: $\\mathrm{SMSC}_\\beta$',
    wrong: [
      { text: 'A címzett honos HLR-je: $\\mathrm{HLR}_\\alpha$', tema: 12, is: 'A $\\mathrm{HLR}_\\alpha$-t az SMSC kérdezi le kézbesítés előtt: tőle tudja meg, melyik MSC alatt van MS-A.' },
      { text: 'A címzett kiszolgáló MSC-je: $\\mathrm{MSC}_\\beta$', tema: 12, is: 'Az SMS ezen az MSC-n át jut el MS-A-hoz (a kézbesítés útja), de nem ez tárolja és kézbesíti.' },
    ],
    why: 'Az SMS a küldő honos SMSC-jébe megy (az van a SIM-en beállítva). MS-B béta-előfizető, így az $\\mathrm{SMSC}_\\beta$; az kérdezi a címzett HLR-jét, és onnan kézbesít.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2013.12.16. elővizsga, 8. feladat (app)',
  },

  // ───────────── LV_05: 2020/8 Hívás barangoló előfizetőnek ─────────────
  {
    id: 'kv12_205', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_05', part: 1, title: '2020/8 vizsga · Hívás barangoló előfizetőnek' },
    q: 'MS-A1 (otthon) hívja MS-A2-t. Melyik eszközhöz érkezik először információ a hívásindításról?',
    feladat: 'MS-A1 és MS-A2 is az $\\alpha$ előfizetője, MS-A2 a $\\beta$-ban barangol.',
    correct: 'A hívó cellájának bázisállomásához: $\\mathrm{BTS}_\\alpha$',
    wrong: [
      { text: 'A hívó kiszolgáló központjához: $\\mathrm{MSC}_\\alpha$', tema: 12, is: 'Az $\\mathrm{MSC}_\\alpha$ a BTS és a BSC után kapja a hívásindítást; ő kérdezi le a $\\mathrm{HLR}_\\alpha$-t.' },
      { text: 'A hívott cellájának bázisállomásához: $\\mathrm{BTS}_\\beta$', tema: 12, is: 'A $\\mathrm{BTS}_\\beta$ a hívás végén kerül sorra: ezen át csengetik ki MS-A2-t.' },
    ],
    why: 'A hívás a rádiós interfészen indul: a mobil először a saját cellájának BTS-ével beszél, onnan BSC, majd MSC. MS-A1 otthon van, így ez az alfa-BTS.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2020.05.26. elővizsga, 8. feladat (app)',
  },
  {
    id: 'kv12_206', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_05', part: 2, title: '2020/8 vizsga · Hívás barangoló előfizetőnek' },
    q: 'Melyik HLR-t kérdezik le a hívás felépítésekor?',
    correct: '$\\mathrm{HLR}_\\alpha$: a hívott MS-A2 honos HLR-je',
    wrong: [
      { text: '$\\mathrm{VLR}_\\beta$: MS-A2 ideiglenes adatai', tema: 12, is: 'A $\\mathrm{VLR}_\\beta$-t a $\\mathrm{HLR}_\\alpha$ kérdezi meg: ő ad MSRN-t MS-A2-nek, és a címét a HLR tárolja.' },
      { text: '$\\mathrm{SMSC}_\\alpha$: az alfa-előfizetők SMS-tárolója', tema: 12, is: 'Az $\\mathrm{SMSC}_\\alpha$ az alfa-előfizetők által küldött SMS-eket tárolja és kézbesíti; hívásnál nem kérdezik.' },
    ],
    why: 'Mindig a hívott fél honos HLR-jét kérdezik. MS-A2 az alfa előfizetője, akkor is, ha a bétában barangol; a $\\mathrm{HLR}_\\alpha$ tudja, hogy a $\\mathrm{VLR}_\\beta$ alatt van.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2020.05.26. elővizsga, 8. feladat (app); kártya K085',
  },
  {
    id: 'kv12_207', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_05', part: 3, title: '2020/8 vizsga · Hívás barangoló előfizetőnek' },
    q: 'MS-A2 hívás nélkül mozog a béta hálózatban. Mely eszközök szereznek erről tudomást?',
    correct: 'Béta BTS, BSC, MSC/VLR, VLR-váltáskor a $\\mathrm{HLR}_\\alpha$',
    wrong: [
      { text: 'Csak a béta BTS, BSC és MSC, a VLR és a HLR nem', tema: 12, is: 'Ez a beszélgetés közbeni mozgás (handover): ott a VLR és a HLR nem kap frissítést.' },
      { text: 'A $\\mathrm{GMSC}_\\alpha$ és a $\\mathrm{GMSC}_\\beta$', tema: 12, is: 'A GMSC-k a hálózatok közötti hívást irányítják; a mobil mozgásáról nem kapnak hírt.' },
    ],
    why: 'Cellaváltáskor a béta BTS-ek és BSC-k látják a készüléket, helyterület-váltáskor az $\\mathrm{MSC}_\\beta$/$\\mathrm{VLR}_\\beta$ helyzetfrissítést kap, VLR-váltáskor a honos $\\mathrm{HLR}_\\alpha$ is frissül (ott a VLR címe van).',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['\\beta', 'a béta (β) szolgáltató hálózata']],
    source: '2020.05.26. elővizsga, 8. feladat (app); a hallgató itt pontot vesztett',
  },
  {
    id: 'kv12_208', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_05', part: 4, title: '2020/8 vizsga · Hívás barangoló előfizetőnek' },
    q: 'Melyik eszköz segítségével azonosítják MS-A1 SIM-kártyáját?',
    correct: 'A honos hitelesítő központ: $\\mathrm{AuC}_\\alpha$',
    wrong: [
      { text: 'A készülékregiszter: $\\mathrm{EIR}_\\alpha$', tema: 12, is: 'Az $\\mathrm{EIR}_\\alpha$ MS-A1 készülékét (IMEI) ellenőrzi tiltólistán, nem a SIM-et.' },
      { text: 'A honos előfizetői regiszter: $\\mathrm{HLR}_\\alpha$', tema: 12, is: 'A $\\mathrm{HLR}_\\alpha$ MS-A1 előfizetői adatait és helyét tárolja; a hitelesítő RAND–SRES párt az AuC adja.' },
    ],
    why: 'A SIM titkos $K_i$ kulcsát csak a SIM és a honos AuC ismeri. MS-A1 alfa-előfizető, ezért az $\\mathrm{AuC}_\\alpha$ állítja elő a RAND–SRES párt, amit az MSC/VLR összevet a SIM válaszával.',
    jel: [['\\alpha', 'az alfa (α) szolgáltató hálózata'], ['K_i', 'a SIM (és az AuC) titkos kulcsa [bit]']],
    source: '2020.05.26. elővizsga, 8. feladat (app)',
  },

  // ───────────── LV_06: 2016.01.12. GSM-hitelesítés ─────────────
  {
    id: 'kv12_209', tema: 12, kind: 'lépés',
    chain: { id: 'LV_06', part: 1, title: '2016.01.12. vizsga · GSM-hitelesítés' },
    q: 'Az ábrán az AuC/HLR, az MSC/VLR és a mobil (SIM) van; meg kell nevezni a hitelesítés üzeneteit és algoritmusait. Mi indítja a hitelesítést?',
    correct: 'Az AuC véletlen RAND-ot állít elő',
    wrong: [
      { text: 'A SIM kiszámolja a választ (SRES)', tema: 12, is: 'Ez a második lépés: a SIM a kapott RAND-ból és a saját $K_i$ kulcsából számol A3-mal.' },
      { text: 'Az MSC/VLR összeveti a két SRES-t', tema: 12, is: 'Ez a harmadik lépés: a döntés a látogatott MSC/VLR-ben születik.' },
    ],
    why: 'A hitelesítés kihívás–válasz: az AuC véletlen RAND-ot generál, a SIM és az AuC ugyanazzal a $K_i$-vel számol rá választ, és a kettőt vetik össze.',
    jel: [['K_i', 'a SIM (és az AuC) titkos kulcsa [bit]']],
    source: 'vizsga 2016.01.12., 5. (kártya K088)',
  },
  {
    id: 'kv12_210', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_06', part: 2, title: '2016.01.12. vizsga · GSM-hitelesítés' },
    q: 'A SIM megkapja a RAND-ot. Melyik algoritmus adja a hitelesítő választ, és mi a kimenete?',
    correct: 'A3: $K_i$-ből és RAND-ból SRES ($32$ bit)',
    wrong: [
      { text: 'A8: $K_i$-ből és RAND-ból $K_c$ ($64$ bit)', tema: 12, is: 'Ez a kulcsképzés, a következő lépés: a titkosító kulcsot adja, nem a hitelesítő választ.' },
      { text: 'A5: $K_c$-ből kulcsfolyam a burstökhöz', tema: 12, is: 'Ez a titkosítás, a feladat utolsó lépése: a hitelesítés után a rádiós szakaszt rejtjelezi.' },
    ],
    why: 'Az A3 adja a „választ” (Signed RESponse): a $128$ bites $K_i$-ből és a $128$ bites RAND-ból $32$ bites SRES-t. A SIM és az AuC is kiszámolja, a kettőt vetik össze.',
    jel: [['K_i', 'a SIM titkos egyéni kulcsa ($128$ bit), csak a SIM és a honos AuC ismeri'], ['K_c', 'titkosító kulcs (64 bit), az A8 kimenete [bit]']],
    source: 'vizsga 2016.01.12., 5. (kártya K088)',
  },
  {
    id: 'kv12_211', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_06', part: 3, title: '2016.01.12. vizsga · GSM-hitelesítés' },
    q: 'Hol vetik össze a mobil SRES-ét az AuC által előre kiszámolt SRES-sel?',
    correct: 'Az MSC/VLR-ben',
    wrong: [
      { text: 'Az AuC-ben', tema: 12, is: 'Az AuC-ben van a $K_i$, és itt keletkezik a RAND, a várt SRES és a $K_c$; az összevetés nem itt történik.' },
      { text: 'A SIM-kártyán', tema: 12, is: 'A SIM-en számolódik a mobil saját SRES-e és $K_c$-je (A3, A8); döntést nem hoz.' },
    ],
    why: 'Az AuC a RAND–SRES–$K_c$ hármasokat előre átadja a látogatott MSC/VLR-nek, így az helyben dönt, és a $K_i$ nem megy át a hálózaton.',
    jel: [['K_c', 'titkosító kulcs (64 bit) [bit]'], ['K_i', 'a SIM (és az AuC) titkos kulcsa [bit]']],
    source: 'vizsga 2016.01.12., 5. (kártya K088)',
  },
  {
    id: 'kv12_212', tema: 12, kind: 'lépés',
    chain: { id: 'LV_06', part: 4, title: '2016.01.12. vizsga · GSM-hitelesítés' },
    q: 'Sikeres hitelesítés után a rádiós szakaszt titkosítják. Melyik kulcs és algoritmus kell?',
    correct: '$K_c$ (A8-ból), az A5 kulcsfolyamával XOR-olva',
    wrong: [
      { text: '$K_i$ és RAND, az A3 algoritmussal', tema: 12, is: 'Ez a hitelesítés: a SIM a $K_i$-ből és a RAND-ból A3-mal számolja az SRES-t.' },
      { text: 'Az IMEI, az EIR tiltólistájával', tema: 12, is: 'Ez a készülék ellenőrzése: az MSC/VLR az IMEI-t az EIR-ben nézi meg.' },
    ],
    why: 'Az A8 a $K_i$-ből és a RAND-ból $64$ bites $K_c$-t képez; az A5 ebből kulcsfolyamot ad, amit a burst bitjeihez XOR-olnak.',
    jel: [['K_c', 'titkosító (cipher) kulcs ($64$ bit), az A8 kimenete'], ['K_i', 'a SIM (és az AuC) titkos kulcsa [bit]']],
    source: 'vizsga 2016.01.12., 5. (kártya K088)',
  },

  // ───────────── LV_07: 2020/6 N = 7 klaszter, 70 vivő ─────────────
  {
    id: 'kv12_213', tema: 12, kind: 'képlet',
    chain: { id: 'LV_07', part: 1, title: '2020/6 vizsga · N = 7 klaszter, 70 FDM-csatorna' },
    q: 'Mi biztosítja, hogy az $N=7$-es klaszter hézag nélkül lefedje a síkot?',
    correct: '$N=i^2+ij+j^2$: $7$-nél $i=2$, $j=1$',
    wrong: [
      { text: '$D/R=\\sqrt{3N}$: azonos vivők távolsága', tema: 12, is: 'Ez az azonos vivőt használó cellák relatív távolsága; az FRF szerepének magyarázatához kell.' },
      { text: '$K/N$: vivők száma cellánként', tema: 12, is: 'Ez egy cellára jutó vivők száma (pl. a GSM-cellás Erlang-feladat második lépése).' },
    ],
    why: 'Hatszögrácson csak $i^2+ij+j^2$ alakú klaszter ismételhető hézag nélkül ($1, 3, 4, 7, 9, 12\\ldots$): a szomszéd klaszter azonos cellájához $i$ cellát lépsz egyenesen, majd $60^\\circ$-ot fordulva $j$-t. Az $N=7$-es klaszter egy középső cellából és hat szomszédjából áll.',
    pelda: '$i=2$, $j=1$: $N=2^2+2\\cdot1+1^2=4+2+1=7$.',
    jel: [['N', 'klaszterméret: cellák száma egy klaszterben (FRF)'], ['i', 'lépésszám egyenesen a hatszögrácson (egész)'], ['j', 'lépésszám $60^\\circ$-os fordulás után (egész)'], ['D', 'társcsatornás távolság: két azonos vivőjű cella között [m]'], ['R', 'cellasugár [m]'], ['K', 'vivők száma [db]']],
    source: '2020.05.26. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv12_214', tema: 12, kind: 'lépés',
    chain: { id: 'LV_07', part: 2, title: '2020/6 vizsga · N = 7 klaszter, 70 FDM-csatorna' },
    q: 'A szolgáltatónak $70$ vivője (FDM-csatornája) van. Hogyan kapod, hányan telefonálhatnak egyszerre a klaszterben?',
    correct: 'A vivők számát szorzom $8$ időréssel',
    wrong: [
      { text: 'A vivőket elosztom a $7$ cella között', tema: 12, is: 'Ez egy cellára jutó vivők száma ($10$): egy cella kapacitásához kell, nem a klaszteréhez.' },
      { text: 'Az Erlang-B táblázatból $1\\,\\%$-ra', tema: 14, is: 'Ez a GSM-cellás Erlang-feladat lépése, ahol átlagos óránkénti hívásszámot kérdeznek; itt az egyidejű maximum a kérdés.' },
    ],
    why: 'Egy klaszterben minden vivő pontosan egyszer szerepel, és GSM-ben mindegyik $8$ időrést (beszédcsatornát) visz; a klaszterméret itt nem kell.',
    source: '2020.05.26. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv12_215', tema: 12, kind: 'fogalom',
    chain: { id: 'LV_07', part: 3, title: '2020/6 vizsga · N = 7 klaszter, 70 FDM-csatorna' },
    q: 'Mi a frekvencia-újrahasznosítási tényező (FRF) szerepe a GSM-modellben?',
    correct: 'Ennyi cellán oszlanak szét a vivők',
    wrong: [
      { text: 'Ennyi időrés van egy vivőn', tema: 12, is: 'Ez a GSM $8$-as időrésszáma (TDMA): egy vivő ennyi beszédcsatornát visz.' },
      { text: 'Ennyi vivő fér a sávba', tema: 12, is: 'Ez a vivőszám (GSM 900-ban $124$): a sáv és a $200\\,\\mathrm{kHz}$-es vivőosztás adja.' },
    ],
    why: 'Az FRF a klaszter cellaszáma: ennyi cellás csoportonként ismétlődhet ugyanaz a vivő; azonos vivő legközelebb $D=R\\sqrt{3N}$ távolságban van.',
    jel: [['D', 'társcsatornás távolság [m]'], ['R', 'cellasugár [m]'], ['N', 'klaszterméret (FRF) [db cella]']],
    source: '2020.05.26. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv12_216', tema: 12, kind: 'összefüggés',
    chain: { id: 'LV_07', part: 4, title: '2020/6 vizsga · N = 7 klaszter, 70 FDM-csatorna' },
    q: 'Mi a nagy FRF előnye és hátránya a kicsihez képest?',
    correct: 'Kisebb azonos csatornás zavar, de kevesebb vivő cellánként',
    wrong: [
      { text: 'Nagyobb kapacitás, de több bázisállomás', tema: 12, is: 'Ez a cellaméret csökkentésének kompromisszuma: kisebb cellákkal ugyanaz a vivőkészlet több előfizetőt szolgál ki, de több bázisállomás kell.' },
      { text: 'Kisebb sávigény, de nagyobb késleltetés', tema: 13, is: 'Ez a VoIP csomagolás kompromisszuma: több szegmens csomagonként kevesebb fejrész, de hosszabb várakozás.' },
    ],
    why: 'Nagy $N$-nél az azonos vivők messzebb vannak ($D/R=\\sqrt{3N}$ nő), kisebb az interferencia; de ugyanazt a vivőkészletet több cellára kell szétosztani.',
    jel: [['N', 'klaszterméret (FRF) [db cella]'], ['D', 'társcsatornás távolság [m]'], ['R', 'cellasugár [m]']],
    source: '2020.05.26. elővizsga, 6. feladat (app)',
  },

  // ───────────── LV_08: 2009/2 FM-modulátor ─────────────
  {
    id: 'kv07_201', tema: 7, kind: 'képlet',
    chain: { id: 'LV_08', part: 1, title: '2009/2 vizsga · FM-modulátor: mi hogyan változik' },
    q: 'Melyik képlettel kapod a fázislöketet?',
    feladat: 'Szinuszos, $1\\,\\mathrm{kHz}$-es jel vezérel egy FM-modulátort: vivő $100\\,\\mathrm{kHz}$, teljesítmény $2\\,\\mathrm{W}$ ($50\\,\\mathrm{\\Omega}$), frekvencialöket $5\\,\\mathrm{kHz}$.',
    correct: '$\\Phi_D=\\dfrac{f_D}{f_m}$',
    wrong: [
      { text: '$B\\approx2(f_D+f_m)$', tema: 7, is: 'Ez a Carson-szabály: az FM-jel sávszélességét adja; ebben a feladatban nem kérdezik.' },
      { text: '$m=\\dfrac{U_{\\max}-U_{\\min}}{U_{\\max}+U_{\\min}}$', tema: 7, is: 'Ez az AM modulációs mélysége a burkoló legnagyobb és legkisebb értékéből (AM-DSB).' },
    ],
    why: 'Szinuszos modulálónál a fázis a frekvenciaeltérés integrálja: $2\\pi\\int f_D\\cos(2\\pi f_mt)\\,\\mathrm{d}t=\\dfrac{f_D}{f_m}\\sin(2\\pi f_mt)$. Ennek csúcsértéke a fázislöket (modulációs index), itt $5\\,\\mathrm{kHz}/1\\,\\mathrm{kHz}=5\\,\\mathrm{rad}$.',
    jel: [['\\Phi_D', 'fázislöket (modulációs index) [rad]'], ['f_D', 'frekvencialöket [Hz]'], ['f_m', 'moduláló frekvencia [Hz]'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]'], ['t', 'idő [s]'], ['B', 'az FM-jel sávszélessége [Hz]'], ['m', 'AM modulációs mélység [–]'], ['U_{\\max}', 'az AM-burkoló legnagyobb értéke [V]'], ['U_{\\min}', 'az AM-burkoló legkisebb értéke [V]']],
    source: '2009.12.15. elővizsga, 2. feladat (app)',
  },
  {
    id: 'kv07_202', tema: 7, kind: 'összefüggés',
    chain: { id: 'LV_08', part: 2, title: '2009/2 vizsga · FM-modulátor: mi hogyan változik' },
    q: 'Mit tudsz FM-nél a modulált jel amplitúdójáról és teljesítményéről?',
    correct: 'Állandó: $P=U^2/(2R)$, a modulációtól független',
    wrong: [
      { text: 'A mélységgel nő: $P=P_v(1+m^2/2)$', tema: 7, is: 'Ez az AM-DSB teljesítménye: ott az oldalsávok teljesítménye a vivőé mellé adódik.' },
      { text: 'A modulálóval változik: $U_v(1+m\\cos\\omega_mt)$', tema: 7, is: 'Ez az AM-DSB burkolója: ott az amplitúdó követi a moduláló jelet.' },
    ],
    why: 'Az FM a moduláló jelet a fázisba (frekvenciába) teszi, a burkoló állandó. Ezért a teljesítmény a modulálatlan vivőé, $U^2/(2R)$; csak a spektrumvonalak között oszlik szét ($\\sum_kJ_k^2(\\beta)=1$).',
    jel: [['P', 'a modulált jel átlagteljesítménye [W]'], ['U', 'a modulált jel amplitúdója (csúcsérték) [V]'], ['R', 'terhelő ellenállás [Ω]'], ['J_k', '$k$-adrendű elsőfajú Bessel-függvény: a $k$-adik spektrumvonal relatív amplitúdója [–]'], ['\\beta', 'FM modulációs index (fázislöket) [rad]'], ['P_v', 'a modulálatlan vivő teljesítménye [W]'], ['m', 'AM modulációs mélység [–]'], ['U_v', 'a vivő amplitúdója [V]'], ['\\omega_m', 'a moduláló jel körfrekvenciája [rad/s]'], ['t', 'idő [s]']],
    source: '2009.12.15. elővizsga, 2. feladat (app); kártya K044',
  },
  {
    id: 'kv07_203', tema: 7, kind: 'összefüggés',
    chain: { id: 'LV_08', part: 3, title: '2009/2 vizsga · FM-modulátor: mi hogyan változik' },
    q: 'A moduláló jel effektív értéke a felére csökken. Mi változik?',
    correct: 'A frekvencia- és a fázislöket is feleződik',
    wrong: [
      { text: 'Csak a fázislöket változik, a frekvencialöket nem', tema: 7, is: 'Ez a feladat egy másik kérdésének esete: ha a moduláló frekvenciája változik, a frekvencialöket marad, csak a fázislöket változik.' },
      { text: 'A modulációs mélység feleződik', tema: 7, is: 'Ez az AM-DSB esete: ott a moduláló amplitúdójával a mélység ($m$) arányos.' },
    ],
    why: 'FM-ben a frekvencialöket a moduláló amplitúdójával arányos ($f_D=k_f\\,U_m$), a fázislöket $f_D/f_m$, így az is feleződik. Az amplitúdó és a teljesítmény marad.',
    jel: [['f_D', 'frekvencialöket [Hz]'], ['k_f', 'a modulátor meredeksége [Hz/V]'], ['U_m', 'a moduláló jel amplitúdója [V]'], ['f_m', 'moduláló frekvencia [Hz]'], ['m', 'AM modulációs mélység [–]']],
    source: '2009.12.15. elővizsga, 2. feladat (app); kártya K044',
  },
  {
    id: 'kv07_204', tema: 7, kind: 'képlet',
    chain: { id: 'LV_08', part: 4, title: '2009/2 vizsga · FM-modulátor: mi hogyan változik' },
    q: 'A moduláló jel frekvenciája másfélszeresére nő, az amplitúdója marad. Melyik összefüggés mutatja, hogy a frekvencialöket nem változik?',
    correct: '$f_D=k_f\\,U_m$',
    wrong: [
      { text: '$\\Phi_D=f_D/f_m$', tema: 7, is: 'Ez a fázislöket: ez függ a moduláló frekvenciától, ezért itt csökken (másfélszer kisebb lesz).' },
      { text: '$B\\approx2(f_D+f_m)$', tema: 7, is: 'Ez a Carson-szabály, a sávszélesség: ez itt nő, mert $f_m$ nő.' },
    ],
    why: 'Az FM-modulátor a pillanatnyi frekvenciát a moduláló feszültséggel arányosan téríti el: az arányossági tényező a modulátor meredeksége. A löket tehát csak az amplitúdótól függ, a moduláló frekvenciájától nem.',
    pelda: '$k_f=2{,}5\\,\\mathrm{kHz/V}$, $U_m=2\\,\\mathrm{V}$: $f_D=2{,}5\\cdot2=5\\,\\mathrm{kHz}$, $f_m$ $1$ vagy $1{,}5\\,\\mathrm{kHz}$ mellett is.',
    jel: [['f_D', 'frekvencialöket [Hz]'], ['k_f', 'a modulátor meredeksége [Hz/V]'], ['U_m', 'a moduláló jel amplitúdója [V]'], ['\\Phi_D', 'fázislöket (modulációs index) [rad]'], ['f_m', 'moduláló frekvencia [Hz]'], ['B', 'az FM-jel sávszélessége (Carson) [Hz]']],
    source: '2009.12.15. elővizsga, 2. feladat (app); kártya K045',
  },

  // ───────────── LV_09: 2013/6 Szögmodulált jel és demodulátora ─────────────
  {
    id: 'kv07_205', tema: 7, kind: 'lépés',
    chain: { id: 'LV_09', part: 1, title: '2013/6 vizsga · Szögmodulált jel és demodulátora' },
    q: 'Honnan olvasod ki a vivőfrekvenciát?',
    feladat: 'A modulátor az $s_m(t)=3\\cos(3\\pi t+2)$ bemenetre az $s(t)=5\\cos\\bigl(1000\\pi t+9+5\\sin(3\\pi t+2)\\bigr)$ jelet adja ($t$ ms-ban).',
    correct: 'Az időarányos tagból: $1000\\pi t=2\\pi f_vt$',
    wrong: [
      { text: 'A szinuszos tagból: $5\\sin(3\\pi t+2)$', tema: 7, is: 'Ebből a tagból olvasod a fázislöketet ($5$ rad) és a moduláló frekvenciát ($3\\pi t=2\\pi\\cdot1{,}5t$, azaz $1{,}5\\,\\mathrm{kHz}$): ez ugyanennek a kérdésnek a másik fele.' },
      { text: 'Az állandó tagból: $+9$', tema: 7, is: 'A $9$ rad a vivő kezdőfázisa: a $t=0$ pillanatbeli fázishoz kell, frekvenciát nem hordoz.' },
    ],
    why: 'A vivő fázisa egyenletesen nő: $2\\pi f_vt$. Ezt az $1000\\pi t$-vel összevetve $f_v=500$ /ms, azaz $500\\,\\mathrm{kHz}$, mert $t$ ms-ban van.',
    jel: [['s_m', 'moduláló jel [V]'], ['s', 'modulált jel [V]'], ['t', 'idő [ms]'], ['\\pi', 'a π szám ($\\approx3{,}14$)'], ['f_v', 'vivőfrekvencia [kHz]']],
    source: '2013.12.16. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv07_206', tema: 7, kind: 'fogalom',
    chain: { id: 'LV_09', part: 2, title: '2013/6 vizsga · Szögmodulált jel és demodulátora' },
    q: 'Mi dönti el, hogy FM vagy PM ez a jel?',
    correct: 'FM: a fázisban a moduláló jel integrálja (szinusza) áll',
    wrong: [
      { text: 'PM: a fázisban maga a moduláló jel áll', tema: 7, is: 'Ez a PM ismérve: akkor a fázisban ugyanaz a $\\cos(3\\pi t+2)$ állna, nem a szinusza.' },
      { text: 'AM: a burkoló a modulálóval együtt változik', tema: 7, is: 'Ez az AM ismérve: ott a burkoló változik, itt az amplitúdó állandó $5\\,\\mathrm{V}$.' },
    ],
    why: 'A bemenet koszinusz, a fázisban szinusz van: ez az integrálja. Ha a fázis a moduláló integrálja, a pillanatnyi frekvencia (a fázis deriváltja) követi a moduláló jelet: frekvenciamoduláció.',
    jel: [['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]'], ['t', 'idő [s]']],
    source: '2013.12.16. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv07_207', tema: 7, kind: 'lépés',
    chain: { id: 'LV_09', part: 3, title: '2013/6 vizsga · Szögmodulált jel és demodulátora' },
    q: 'Mi a demodulátor első blokkja, és mi méretezi?',
    correct: 'Sávszűrő a vivőn, Carson-sávszélességgel',
    wrong: [
      { text: 'Amplitúdóhatároló, az amplitúdózaj ellen', tema: 7, is: 'Ez a második blokk: a sávszűrő után vágja le az amplitúdó-ingadozást.' },
      { text: 'Burkolódetektor, a burkoló kiolvasására', tema: 7, is: 'Ez az AM-demodulátor; FM-nél csak a deriválás után, a demodulátor végén jön.' },
    ],
    why: 'A sávszűrő a modulált jelet átengedi, a sávon kívüli zajt és a szomszéd adókat levágja; FM-nél a sáv $B\\approx2(f_D+f_m)$.',
    jel: [['B', 'a sávszűrő (Carson-) sávszélessége [Hz]'], ['f_D', 'frekvencialöket [Hz]'], ['f_m', 'moduláló frekvencia [Hz]']],
    source: '2013.12.16. elővizsga, 6. feladat (app)',
  },
  {
    id: 'kv07_208', tema: 7, kind: 'lépés',
    chain: { id: 'LV_09', part: 4, title: '2013/6 vizsga · Szögmodulált jel és demodulátora' },
    q: 'A sávszűrő után milyen blokkok jönnek az FM-demodulátorban, sorban?',
    correct: 'Amplitúdóhatároló, deriváló, burkolódetektor',
    wrong: [
      { text: 'Vivővel szorzó, aluláteresztő szűrő', tema: 7, is: 'Ez a szinkron (koherens) AM-demodulátor: a vett jelet a visszaállított vivővel szorozza.' },
      { text: 'Keverő, KF-szűrő, KF-erősítő', tema: 11, is: 'Ez a szuperheterodin vevő eleje, a demodulátor előtt.' },
    ],
    why: 'A határoló levágja az amplitúdózajt, a deriválás a frekvenciaváltozást amplitúdóváltozássá alakítja, a burkolódetektor ezt kiolvassa.',
    source: '2013.12.16. elővizsga, 6. feladat (app)',
  },

  // ───────────── LV_10: 2020/4 AM-DSB, csúcsérték 6 V ─────────────
  {
    id: 'kv07_209', tema: 7, kind: 'fogalom',
    chain: { id: 'LV_10', part: 1, title: '2020/4 vizsga · AM-DSB, csúcsérték 6 V' },
    q: 'Mit jelent a $6\\,\\mathrm{V}$-os csúcsérték?',
    feladat: 'AM-DSB: vivő $100\\,\\mathrm{kHz}$, moduláló $20\\,\\mathrm{kHz}$-es szinusz, $m=50\\,\\%$, a modulált jel csúcsértéke $6\\,\\mathrm{V}$.',
    correct: 'A burkoló maximumát: $U_v(1+m)$',
    wrong: [
      { text: 'Az oldalsávok teljesítményét: $P_v\\,m^2/2$', tema: 7, is: 'Ez a két oldalsáv együttes teljesítménye (az átlagteljesítmény egyik tagja).' },
      { text: 'A vivő amplitúdóját: $U_v$', tema: 7, is: 'A vivő amplitúdója a következő lépés: a csúcsértékből $(1+m)$-mel osztva kapod ($6/1{,}5=4\\,\\mathrm{V}$).' },
    ],
    why: 'Az AM-DSB jel $U_v(1+m\\cos\\omega_mt)\\cos\\omega_vt$: a vivőt a burkoló szorozza. A jel ott a legnagyobb, ahol a burkoló maximális, és a koszinusz maximuma $1$, ezért $U_v(1+m)$.',
    jel: [['U_v', 'vivő amplitúdója [V]'], ['m', 'modulációs mélység (itt $0{,}5$) [–]'], ['\\omega_m', 'a moduláló jel körfrekvenciája [rad/s]'], ['t', 'idő [s]'], ['\\omega_v', 'a vivő körfrekvenciája [rad/s]'], ['P_v', 'a vivő teljesítménye [W]']],
    source: '2020.05.26. elővizsga (Moodle), 4. feladat (app)',
  },
  {
    id: 'kv07_210', tema: 7, kind: 'lépés',
    chain: { id: 'LV_10', part: 2, title: '2020/4 vizsga · AM-DSB, csúcsérték 6 V' },
    q: 'A léptékhelyes rajzhoz mi adja, hány vivőperiódus esik egy moduláló periódusra?',
    correct: '$f_v/f_m$: a vivő és a moduláló aránya',
    wrong: [
      { text: '$f_D/f_m$: a fázislöket', tema: 7, is: 'Ez az FM fázislökete.' },
      { text: '$f_v/R_s$: vivőperiódusok bitenként', tema: 9, is: 'Ez a BPSK-jel léptékhelyes rajzának kulcsa: egy bitre eső vivőperiódusok száma.' },
    ],
    why: 'Egy $1/20\\,\\mathrm{kHz}=50\\,\\mu\\mathrm{s}$-os moduláló periódus alatt a $1/100\\,\\mathrm{kHz}=10\\,\\mu\\mathrm{s}$-os vivő $f_v/f_m=100/20=5$-ször fut le; ennyi rezgés kell a burkoló egy hullámába.',
    jel: [['f_v', 'vivőfrekvencia [kHz]'], ['f_m', 'moduláló frekvencia [kHz]'], ['f_D', 'FM frekvencialöket [Hz]'], ['R_s', 'szimbólumsebesség [Bd]']],
    source: '2020.05.26. elővizsga (Moodle), 4. feladat (app)',
  },
  {
    id: 'kv07_211', tema: 7, kind: 'fogalom',
    chain: { id: 'LV_10', part: 3, title: '2020/4 vizsga · AM-DSB, csúcsérték 6 V' },
    q: 'Milyen frekvenciákon vannak a spektrum vonalai?',
    correct: '$f_v$ és $f_v\\pm f_m$: három vonal',
    wrong: [
      { text: '$f_v\\pm kf_m$: végtelen sok vonal', tema: 7, is: 'Ez az FM-spektrum: a vonalak amplitúdóját a Bessel-függvények adják.' },
      { text: '$kf_s\\pm f$: a mintavétel képei', tema: 2, is: 'Ez a mintavételezett jel spektruma.' },
    ],
    why: 'Szinuszos modulálónál $\\cos\\omega_mt\\cos\\omega_vt$ két koszinuszra bomlik az összeg- és a különbségfrekvencián. Így a vivő mellett két oldalsáv van, mindkettő $mU_v/2$ amplitúdójú.',
    jel: [['f_v', 'vivőfrekvencia [kHz]'], ['f_m', 'moduláló frekvencia [kHz]'], ['\\omega_m', 'a moduláló jel körfrekvenciája [rad/s]'], ['t', 'idő [s]'], ['\\omega_v', 'a vivő körfrekvenciája [rad/s]'], ['m', 'modulációs mélység [–]'], ['U_v', 'a vivő amplitúdója [V]'], ['k', 'a spektrumvonal (kép) sorszáma, egész [–]'], ['f_s', 'mintavételi frekvencia [Hz]'], ['f', 'a mintavételezett jel frekvenciája [Hz]']],
    source: '2020.05.26. elővizsga (Moodle), 4. feladat (app); kártya K040',
  },
  {
    id: 'kv07_212', tema: 7, kind: 'képlet',
    chain: { id: 'LV_10', part: 4, title: '2020/4 vizsga · AM-DSB, csúcsérték 6 V' },
    q: 'Hogyan számolod az átlagteljesítményt ($1\\,\\mathrm{\\Omega}$-on)?',
    correct: 'A három vonal $A^2/2$-jét összeadom',
    wrong: [
      { text: 'Bessel-vonalak: $\\sum_kJ_k^2(\\beta)=1$', tema: 7, is: 'Ez az FM-spektrum teljesítménymérlege: a vonalak együtt a modulálatlan vivő teljesítményét adják.' },
      { text: '$P=\\frac18\\sum_i(I_i^2+Q_i^2)$: konstellációpontokból', tema: 9, is: 'Ez egy 8 pontos QAM-konstelláció átlagteljesítménye.' },
    ],
    why: 'Egy $A$ amplitúdójú szinusz $1\\,\\mathrm{\\Omega}$-on $A^2/2$ teljesítményű, és a különböző frekvenciájú vonalak teljesítménye összeadódik: $P=\\dfrac{U_v^2}{2}+2\\cdot\\dfrac{(mU_v/2)^2}{2}$.',
    pelda: '$U_v=6/(1+0{,}5)=4\\,\\mathrm{V}$, $m=0{,}5$: $P=\\dfrac{4^2}{2}+2\\cdot\\dfrac{(0{,}5\\cdot4/2)^2}{2}=8+1=9\\,\\mathrm{W}$.',
    jel: [['A', 'egy spektrumvonal amplitúdója [V]'], ['P', 'átlagteljesítmény [W]'], ['U_v', 'a vivő amplitúdója [V]'], ['m', 'modulációs mélység [–]'], ['J_k', '$k$-adrendű Bessel-függvény: a $k$-adik FM-vonal relatív amplitúdója [–]'], ['\\beta', 'FM modulációs index [rad]'], ['I_i', 'az $i$-edik konstellációpont fázisban lévő koordinátája [V]'], ['Q_i', 'az $i$-edik konstellációpont kvadratúra koordinátája [V]']],
    source: '2020.05.26. elővizsga (Moodle), 4. feladat (app); kártya K041',
  },

  // ───────────── LV_11: 2014/1 Bináris MSK ─────────────
  {
    id: 'kv09_201', tema: 9, kind: 'fogalom',
    chain: { id: 'LV_11', part: 1, title: '2014/1 vizsga · Bináris MSK' },
    q: 'Mi a frekvencialöket?',
    feladat: 'Bináris MSK, a jelzőfrekvenciák $22\\,200$ és $24\\,200\\,\\mathrm{Hz}$.',
    correct: 'A két jelzőfrekvencia különbségének fele',
    wrong: [
      { text: 'A két jelzőfrekvencia számtani közepe', tema: 9, is: 'Ez a vivő- (közép)frekvencia: a két jelzőfrekvencia ettől $\\pm f_D$-re van.' },
      { text: 'Az oszcillátor és a vett jel különbsége', tema: 11, is: 'Ez a szuperheterodin vevő középfrekvenciája.' },
    ],
    why: 'A két jelzőfrekvencia a vivő körül szimmetrikus: $f_{1,2}=f_v\\mp f_D$, tehát $f_D=(f_2-f_1)/2=1000\\,\\mathrm{Hz}$.',
    jel: [['f_{1,2}', 'a két jelzőfrekvencia [Hz]'], ['f_v', 'vivő- (közép)frekvencia [Hz]'], ['f_D', 'frekvencialöket [Hz]'], ['f_2', 'a felső jelzőfrekvencia [Hz]'], ['f_1', 'az alsó jelzőfrekvencia [Hz]']],
    source: '2014.12.15. elővizsga, 1. feladat (app); = vizsga 2016.06.07., 4.',
  },
  {
    id: 'kv09_202', tema: 9, kind: 'fogalom',
    chain: { id: 'LV_11', part: 2, title: '2014/1 vizsga · Bináris MSK' },
    q: 'Melyik MSK-feltétel köti össze a löketet a bitidővel?',
    correct: 'Bitidő alatt $\\pi$ fáziskülönbség: $h=0{,}5$',
    wrong: [
      { text: 'Vivős Nyquist-sáv: $B=R_s(1+\\alpha)$', tema: 9, is: 'Ez a vivős digitális jel sávszélessége emelt koszinuszos elemi jellel (pl. a DVB-C feladatban).' },
      { text: 'Alapsávi Nyquist-határ: $R_s\\le2B$', tema: 8, is: 'Ez az ISI-mentes alapsávi átvitel legnagyobb jelzési sebessége.' },
    ],
    why: 'Az MSK a legkisebb löketű folytonos fázisú FSK: a két jelzőfrekvencia fázisa egy bitidő alatt $2\\pi\\cdot2f_D\\cdot T=\\pi$-vel tér el, így éppen ortogonálisak. Ebből $h=2f_DT=0{,}5$.',
    jel: [['\\pi', 'fél periódusnyi fázis ($180^\\circ$) [rad]'], ['h', 'modulációs index: $2f_DT$ [–]'], ['f_D', 'frekvencialöket [Hz]'], ['T', 'bitidő [s]'], ['B', 'sávszélesség [Hz]'], ['R_s', 'szimbólumsebesség [Bd]'], ['\\alpha', 'lekerekítési tényező [–]']],
    source: '2014.12.15. elővizsga, 1. feladat (app); kártya K057',
  },
  {
    id: 'kv09_203', tema: 9, kind: 'képlet',
    chain: { id: 'LV_11', part: 3, title: '2014/1 vizsga · Bináris MSK' },
    q: 'A $h=2f_DT=0{,}5$ feltételből hogyan kapod a bitsebességet?',
    correct: '$R_b=4f_D$',
    wrong: [
      { text: '$f_D=(f_2-f_1)/2$', tema: 9, is: 'Ez a feladat első lépése: a löket a két jelzőfrekvenciából.' },
      { text: '$R_b=R_s\\log_2M$', tema: 9, is: 'Ez többszintű modulációnál a bitsebesség; bináris MSK-nál $M=2$, így $R_b=R_s$.' },
    ],
    why: '$2f_DT=0{,}5$, ebből $T=1/(4f_D)$: a bitsebesség a löket négyszerese, itt $4\\cdot1000\\,\\mathrm{Hz}=4000\\,\\mathrm{bit/s}$.',
    jel: [['R_b', 'bitsebesség [bit/s]'], ['f_D', 'frekvencialöket [Hz]'], ['T', 'bitidő [s]'], ['h', 'modulációs index [–]'], ['f_2', 'a felső jelzőfrekvencia [Hz]'], ['f_1', 'az alsó jelzőfrekvencia [Hz]'], ['R_s', 'szimbólumsebesség [Bd]'], ['M', 'a konstelláció pontjainak száma [–]']],
    source: '2014.12.15. elővizsga, 1. feladat (app); kártya K057',
  },

  // ───────────── LV_12: 2013/2 16-PSK ─────────────
  {
    id: 'kv09_204', tema: 9, kind: 'lépés',
    chain: { id: 'LV_12', part: 1, title: '2013/2 vizsga · 16-PSK hibatűrése és sávigénye' },
    q: 'Az elméleti amplitúdó- és fázishiba-tűréshez mivel kezdesz?',
    feladat: '16-PSK moduláció; $500\\,\\mathrm{kbit/s}$-ot kell ISI-mentesen, a lehető legkisebb sávban átvinni.',
    correct: 'A szomszédos pontok szögtávolságával: $360^\\circ/16$',
    wrong: [
      { text: 'A pontok átlagteljesítményével: $\\frac1M\\sum_i d_i^2$', tema: 9, is: 'Ez a QAM-konstellációk összevetése; PSK-nál minden pont egyforma sugarú.' },
      { text: 'A szimbólumsebességgel: $R_b/\\log_2M$', tema: 9, is: 'Ez a sávszélesség-számítás első lépése.' },
    ],
    why: 'A 16 pont egyenletesen ül egy körön, a szomszédok $360^\\circ/16=22{,}5^\\circ$-ra vannak. A fázishiba-tűrés ennek fele, $\\pm11{,}25^\\circ$: a döntési határ félúton van.',
    jel: [['M', 'a konstelláció pontjainak száma [–]'], ['d_i', 'az $i$-edik pont távolsága az origótól [–]'], ['R_b', 'bitsebesség [bit/s]']],
    source: '2013.12.16. elővizsga, 2. feladat (app)',
  },
  {
    id: 'kv09_205', tema: 9, kind: 'fogalom',
    chain: { id: 'LV_12', part: 2, title: '2013/2 vizsga · 16-PSK hibatűrése és sávigénye' },
    q: 'Mekkora a 16-PSK elméleti amplitúdóhiba-tűrése, és miért?',
    correct: 'Korlátlan: a döntés csak a fázistól függ',
    wrong: [
      { text: 'Fél pontköz: a döntési határig', tema: 9, is: 'Ez QAM-nál igaz, ahol amplitúdóban is vannak szomszédos pontok.' },
      { text: 'Fél szögtávolság: $\\pm11{,}25^\\circ$', tema: 9, is: 'Ez a 16-PSK fázishiba-tűrése (ugyanennek a kérdésnek a másik fele): a döntési határ a szomszédos pontok között félúton van.' },
    ],
    why: 'Minden 16-PSK pont egy körön van, a vevő csak a szöget nézi, így elméletben bármekkora amplitúdóhibát elvisel.',
    source: '2013.12.16. elővizsga, 2. feladat (app)',
  },
  {
    id: 'kv09_206', tema: 9, kind: 'fogalom',
    chain: { id: 'LV_12', part: 3, title: '2013/2 vizsga · 16-PSK hibatűrése és sávigénye' },
    q: 'Mi korlátozza a gyakorlatban az amplitúdóhiba-tűrést?',
    correct: 'A zaj és a vevő túlvezérlése',
    wrong: [
      { text: 'A szomszédos pontok szögtávolsága', tema: 9, is: 'Ez a fázishiba-tűrést korlátozza: $16$ pontnál $\\pm11{,}25^\\circ$.' },
      { text: 'A lekerekítési tényező ($\\alpha$)', tema: 9, is: 'Ez a sávszélességet szabja meg: $B=R_s(1+\\alpha)$.' },
    ],
    why: 'Kis amplitúdónál a zaj már nagy szöghibát okoz, nagy amplitúdónál a vevő telítődik (túlvezérlés).',
    jel: [['\\alpha', 'lekerekítési tényező [–]'], ['B', 'a vivős jel sávszélessége [Hz]'], ['R_s', 'szimbólumsebesség [Bd]']],
    source: '2013.12.16. elővizsga, 2. feladat (app)',
  },
  {
    id: 'kv09_207', tema: 9, kind: 'fogalom',
    chain: { id: 'LV_12', part: 4, title: '2013/2 vizsga · 16-PSK hibatűrése és sávigénye' },
    q: 'Mit jelent együtt az „ISI-mentes” és a „minimális” a sávszélesség számításában?',
    correct: 'Nyquist-elemi jel $\\alpha=0$ lekerekítéssel',
    wrong: [
      { text: 'MSK: $h=0{,}5$, folytonos fázissal', tema: 9, is: 'Ez a minimális löketű FSK: ott a „minimális” a frekvencialöketre vonatkozik.' },
      { text: 'Nyitott szem: $h_0-(M-1)h_1>0$', tema: 8, is: 'Ez a PAM-szem nyitottságának feltétele, ha az elemi jelnek van ISI-je.' },
    ],
    why: 'Vivős jelnél $B=R_s(1+\\alpha)$; a legkisebb ISI-mentes sáv $\\alpha=0$-nál $B=R_s$, ahol $R_s=R_b/\\log_216=500/4=125\\,\\mathrm{kBd}$.',
    jel: [['\\alpha', 'lekerekítési (roll-off) tényező [–]'], ['B', 'a vivős jel sávszélessége [Hz]'], ['R_s', 'szimbólumsebesség [Bd]'], ['R_b', 'bitsebesség [bit/s]'], ['h', 'MSK modulációs index, $2f_DT$ [–]'], ['h_0', 'PAM elemi jel értéke a saját időrésében [V]'], ['M', 'a szintek (pontok) száma [–]'], ['h_1', 'PAM elemi jel belógó értéke a következő időrésben [V]']],
    source: '2013.12.16. elővizsga, 2. feladat (app)',
  },

  // ───────────── LV_13: 2014/7 DVB-C ─────────────
  {
    id: 'kv09_208', tema: 9, kind: 'lépés',
    chain: { id: 'LV_13', part: 1, title: '2014/7 vizsga · DVB-C: TV-csatornák 8 MHz-ben' },
    q: 'Mivel kezdesz, ha azt keresed, hány műsor fér a csatornába?',
    feladat: '64QAM, $15\\,\\%$-os emelt koszinuszos elemi jel, RS(204,188) kód (a forrásbitek a csatornabitek kb. $90\\,\\%$-a). Egy $8\\,\\mathrm{MHz}$-es csatornába $1{,}5\\,\\mathrm{Mbit/s}$-os műsorokat teszünk.',
    correct: 'A sávból a szimbólumsebesség: $R_s=B/(1+\\alpha)$',
    wrong: [
      { text: 'Az alapsávi Nyquist-határ: $R_s\\le2B$', tema: 8, is: 'Ez alapsávi jelre igaz; vivős jelnél a két oldalsáv miatt nincs kettes szorzó.' },
      { text: 'A műsorszám: nettó $R_b$ per $1{,}5\\,\\mathrm{Mbit/s}$', tema: 9, is: 'Ez az utolsó lépés: előbb a nettó bitsebesség kell.' },
    ],
    why: 'Emelt koszinuszos elemi jellel a vivős jel sávja $B=R_s(1+\\alpha)$: a minimális $R_s$ szélességet a lekerekítés $(1+\\alpha)$-szorosra növeli. Ebből jön a $8\\,\\mathrm{MHz}$-be férő legnagyobb szimbólumsebesség.',
    jel: [['R_s', 'szimbólumsebesség [Bd]'], ['B', 'a csatorna sávszélessége ($8\\,\\mathrm{MHz}$)'], ['\\alpha', 'lekerekítési tényező (itt $0{,}15$) [–]'], ['R_b', 'nettó bitsebesség [bit/s]']],
    source: '2014.12.15. elővizsga, 7. feladat (app)',
  },
  {
    id: 'kv09_209', tema: 9, kind: 'képlet',
    chain: { id: 'LV_13', part: 2, title: '2014/7 vizsga · DVB-C: TV-csatornák 8 MHz-ben' },
    q: 'Megvan $R_s$. Hogyan kapod a bruttó bitsebességet?',
    correct: '$R_b=R_s\\log_264=6R_s$',
    wrong: [
      { text: '$B=R_s(1+\\alpha)$', tema: 9, is: 'Ez az előző lépés összefüggése: a vivős jel sávszélessége.' },
      { text: '$R_b=f_s\\,b$', tema: 2, is: 'Ez a PCM bitsebessége: mintavételi frekvencia × bit/minta (pl. G.711: $8000\\cdot8$).' },
    ],
    why: 'Egy $M$ pontos konstelláció szimbóluma $\\log_2M$ bitet visz; 64QAM-nál $\\log_264=6$.',
    pelda: '$R_s=8\\,\\mathrm{MHz}/1{,}15\\approx6{,}957\\,\\mathrm{MBd}$: $R_b=6\\cdot6{,}957\\approx41{,}74\\,\\mathrm{Mbit/s}$.',
    jel: [['R_b', 'bruttó (csatorna-) bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség [Bd]'], ['M', 'a konstelláció pontjainak száma [–]'], ['B', 'a csatorna sávszélessége [Hz]'], ['\\alpha', 'lekerekítési tényező [–]'], ['f_s', 'mintavételi frekvencia [Hz]'], ['b', 'bitek száma mintánként [bit]']],
    source: '2014.12.15. elővizsga, 7. feladat (app)',
  },
  {
    id: 'kv09_210', tema: 9, kind: 'lépés',
    chain: { id: 'LV_13', part: 3, title: '2014/7 vizsga · DVB-C: TV-csatornák 8 MHz-ben' },
    q: 'Megvan a bruttó bitsebesség. Mi a következő lépés?',
    correct: 'Szorzom $0{,}9$-cel: ennyi a hasznos rész',
    wrong: [
      { text: 'Osztom $1{,}5\\,\\mathrm{Mbit/s}$-mal: műsorszám', tema: 9, is: 'Ez az utolsó lépés: előbb le kell vonni a hibavédő kódolás többletét.' },
      { text: 'Osztom $\\log_264$-gyel: szimbólumsebesség', tema: 9, is: 'Ez az előző lépés visszafelé: bitsebességből szimbólumsebesség, pl. a 16-PSK feladatban.' },
    ],
    why: 'Az RS(204,188) kód és a vezérlőbitek a csatornabitek kb. $10\\,\\%$-át viszik el; a műsorokra csak a nettó rész jut.',
    source: '2014.12.15. elővizsga, 7. feladat (app)',
  },
  {
    id: 'kv09_211', tema: 9, kind: 'lépés',
    chain: { id: 'LV_13', part: 4, title: '2014/7 vizsga · DVB-C: TV-csatornák 8 MHz-ben' },
    q: 'Megvan a nettó bitsebesség. Mit osztasz mivel a műsorok számához?',
    correct: 'A nettó bitsebességet egy műsor $1{,}5\\,\\mathrm{Mbit/s}$-jával',
    wrong: [
      { text: 'A bitsebességet a sávszélességgel: $R_b/B$', tema: 9, is: 'Ez a spektrális hatékonyság [bit/s/Hz]: a moduláció jóságát méri, nem a műsorszámot.' },
      { text: 'A vivők számát a klaszterméretre: $K/N$', tema: 12, is: 'Ez a cellánkénti vivőszám.' },
    ],
    why: 'Minden műsor $1{,}5\\,\\mathrm{Mbit/s}$-ot kér a nettó bitsebességből. A hányadost lefelé kerekíted: tört műsor nem fér el.',
    jel: [['R_b', 'bitsebesség [bit/s]'], ['B', 'a csatorna sávszélessége [Hz]'], ['K', 'vivők száma [db]'], ['N', 'klaszterméret [db cella]']],
    source: '2014.12.15. elővizsga, 7. feladat (app)',
  },

  // ───────────── LV_14: 2020/2 PAM ISI-vel ─────────────
  {
    id: 'kv08_201', tema: 8, kind: 'képlet',
    chain: { id: 'LV_14', part: 1, title: '2020/2 vizsga · PAM ISI-vel, 1,25 / 0,45' },
    q: 'Mi a $k$-adik időrés mintája?',
    feladat: 'Bináris alapsávi PAM: az elemi jel $1{,}25\\,\\mathrm{V}$ a $(0,T)$, $0{,}45\\,\\mathrm{V}$ a $(T,2T)$ szakaszon, mintavétel $3T/4$-nél.',
    correct: '$y_k=h_0d_k+h_1d_{k-1}$',
    wrong: [
      { text: '$y_k=h_0d_k$', tema: 8, is: 'Ez ISI-mentes (Nyquist-) elemi jelnél igaz, ahol az elemi jel a többi mintavételi pontban nulla.' },
      { text: '$s(t)=U_v(1+m\\cos\\omega_mt)\\cos\\omega_vt$', tema: 7, is: 'Ez az AM-DSB jel időfüggvénye.' },
    ],
    why: 'A $k$-adik mintavételi pillanatban a saját elemi jel $h_0=1{,}25\\,\\mathrm{V}$-ot ad, az előző szimbólum elemi jele még belóg, $h_1=0{,}45\\,\\mathrm{V}$-tal; a kettő a szimbólumokkal szorozva összeadódik.',
    pelda: '$d_k=+1$, $d_{k-1}=-1$: $y_k=1{,}25\\cdot1+0{,}45\\cdot(-1)=0{,}8\\,\\mathrm{V}$.',
    jel: [['y_k', 'a $k$-adik mintavételi érték [V]'], ['h_0', 'az elemi jel értéke a saját időrésében, $3T/4$-nél [V]'], ['d_k', 'a $k$-adik szimbólum ($\\pm1$)'], ['h_1', 'az elemi jel értéke a következő időrésben (belógás) [V]'], ['d_{k-1}', 'az előző szimbólum'], ['k', 'az időrés sorszáma'], ['T', 'szimbólumidő [s]'], ['s(t)', 'az AM-DSB jel időfüggvénye [V]'], ['U_v', 'a vivő amplitúdója [V]'], ['m', 'modulációs mélység [–]'], ['\\omega_m', 'a moduláló jel körfrekvenciája [rad/s]'], ['\\omega_v', 'a vivő körfrekvenciája [rad/s]']],
    source: '2020.05.26. elővizsga (Moodle), 2. feladat (app)',
  },
  {
    id: 'kv08_202', tema: 8, kind: 'összefüggés',
    chain: { id: 'LV_14', part: 2, title: '2020/2 vizsga · PAM ISI-vel, 1,25 / 0,45' },
    q: 'Van-e ISI a kétszintű rendszerben, és okoz-e hibás döntést?',
    correct: 'Van ISI, de hibát nem okoz: a legkisebb minta is pozitív',
    wrong: [
      { text: 'Van ISI, és hibát okoz: a szem bezárul', tema: 8, is: 'Ez a feladat négyszintű esete: ott $h_0-3h_1<0$, a szem zárt.' },
      { text: 'Nincs ISI: a minta csak a saját szimbólumtól függ', tema: 8, is: 'Ez Nyquist-elemi jelnél igaz, ahol a többi mintavételi pontban az elemi jel nulla.' },
    ],
    why: 'A minta $\\pm h_0\\pm h_1$; $+1$-es szimbólumnál a legrosszabb $h_0-h_1=1{,}25-0{,}45=0{,}8\\,\\mathrm{V}$ még pozitív, így a $0\\,\\mathrm{V}$-os küszöbnél jó a döntés.',
    jel: [['h_0', 'az elemi jel értéke a saját időrésében [V]'], ['h_1', 'az elemi jel belógó értéke a következő időrésben [V]']],
    source: '2020.05.26. elővizsga (Moodle), 2. feladat (app)',
  },
  {
    id: 'kv08_203', tema: 8, kind: 'lépés',
    chain: { id: 'LV_14', part: 3, title: '2020/2 vizsga · PAM ISI-vel, 1,25 / 0,45' },
    q: 'Négy szintnél ($d_k\\in\\{-3,-1,+1,+3\\}$) hová kerül a $+1$ és $+3$ közötti döntési küszöb?',
    correct: 'A két szint felezőpontjába: $2h_0$',
    wrong: [
      { text: 'A $-1$ és $+1$ közé: $0\\,\\mathrm{V}$', tema: 8, is: 'A $0\\,\\mathrm{V}$ a középső küszöb, a $-1$ és $+1$ szint között.' },
      { text: 'A $+1$-es szint aljára: $h_0-3h_1$', tema: 8, is: 'Ez a $+1$-es szimbólum legkisebb mintája (ha az előző $-3$ volt): a szemnyitottság vizsgálatához kell.' },
    ],
    why: 'ISI nélkül a $+1$-es szint mintája $h_0$, a $+3$-asé $3h_0$; a küszöb a kettő közepén, $2h_0$-nál van, így mindkét irányban ugyanakkora a tűrés.',
    jel: [['h_0', 'az elemi jel értéke a saját időrésében ($1{,}25\\,\\mathrm{V}$)'], ['d_k', 'a $k$-adik szimbólum értéke'], ['h_1', 'az elemi jel belógó értéke a következő időrésben [V]']],
    source: '2020.05.26. elővizsga (Moodle), 2. feladat (app); kártya K052',
  },
  {
    id: 'kv08_204', tema: 8, kind: 'összefüggés',
    chain: { id: 'LV_14', part: 4, title: '2020/2 vizsga · PAM ISI-vel, 1,25 / 0,45' },
    q: 'Mitől függ, alkalmas-e ez az elemi jel négyszintű üzemre?',
    correct: 'A szem nyílásától: $h_0-(M-1)h_1>0$',
    wrong: [
      { text: 'A jelzési sebességtől: $R_s\\le2B$', tema: 8, is: 'Ez a sávkorlátos csatornán elérhető legnagyobb ISI-mentes jelzési sebesség; itt az elemi jel adott.' },
      { text: 'A foglalt sávtól: $B=R_s(1+\\alpha)$', tema: 9, is: 'Ez a vivős digitális jel sávszélessége emelt koszinuszos elemi jellel.' },
    ],
    why: 'A legrosszabb esetben a $+1$-es szimbólumot egy $-3$-as előző húzza le: $h_0-3h_1$. Ha ez negatív (itt $1{,}25-3\\cdot0{,}45=1{,}25-1{,}35<0$), a szem zárt, a rendszer alkalmatlan.',
    jel: [['h_0', 'az elemi jel értéke a saját időrésében [V]'], ['M', 'a szintek száma (itt $4$)'], ['h_1', 'az előző elemi jel belógó értéke [V]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]'], ['B', 'sávszélesség [Hz]'], ['\\alpha', 'lekerekítési tényező [–]']],
    source: '2020.05.26. elővizsga (Moodle), 2. feladat (app); kártya K052',
  },

  // ───────────── LV_15: 2010.01.06. Négyszintű PAM háromszög-spektrummal ─────────────
  {
    id: 'kv08_205', tema: 8, kind: 'fogalom',
    chain: { id: 'LV_15', part: 1, title: '2010.01.06. vizsga · Négyszintű PAM, háromszög-spektrum' },
    q: 'Melyik feltétel adja, mekkora jelzési sebességgel nincs ISI?',
    feladat: 'Négyszintű szinkron PAM; az elemi jel spektruma a mintavevőnél háromszög alakú, $B=100\\,\\mathrm{kHz}$-nél ér nullára.',
    correct: 'Nyquist: szimmetria az $1/(2T)$ pontra',
    wrong: [
      { text: 'Nyitott szem: $h_0-(M-1)h_1>0$', tema: 8, is: 'Ez a szemábra feltétele, ha az elemi jel időtartományban adott és van ISI-je.' },
      { text: 'Mintavételi tétel: $f_s\\ge2f_{\\max}$', tema: 2, is: 'Ez az átlapolódásmentes mintavétel feltétele; az ISI-mentességet nem ez adja.' },
    ],
    why: 'ISI-mentes az elemi jel, ha spektruma az $1/(2T)$ pontra páratlan szimmetrikus. A háromszög $B/2$-nél épp a felére esik: ott a szimmetriapont, így $1/(2T)=50\\,\\mathrm{kHz}$.',
    jel: [['T', 'szimbólumidő [s]'], ['B', 'a háromszög-spektrum szélessége [Hz]'], ['h_0', 'az elemi jel értéke a saját időrésében [V]'], ['M', 'a szintek száma [–]'], ['h_1', 'az elemi jel belógó értéke a következő időrésben [V]'], ['f_s', 'mintavételi frekvencia [Hz]'], ['f_{\\max}', 'a jel legnagyobb frekvenciája [Hz]']],
    source: 'vizsga 2010.01.06., 3. a) (kártya K048)',
  },
  {
    id: 'kv08_206', tema: 8, kind: 'képlet',
    chain: { id: 'LV_15', part: 2, title: '2010.01.06. vizsga · Négyszintű PAM, háromszög-spektrum' },
    q: 'Megvan $R_s=1/T$. Hogyan kapod a bitsebességet négy szintnél?',
    correct: '$R_b=R_s\\log_24$: szimbólumonként $2$ bit',
    wrong: [
      { text: '$R_s\\le2B$: alapsávi Nyquist-határ', tema: 8, is: 'Ez a sávkorlátos alapsávi csatorna legnagyobb ISI-mentes jelzési sebessége.' },
      { text: '$R_b=f_s\\,b$: PCM-bitsebesség', tema: 2, is: 'Ez a PCM bitsebessége: mintavételi frekvencia × bit/minta.' },
    ],
    why: 'Egy $M$-szintű szimbólum $\\log_2M$ bitet visz ($2^{\\log_2M}=M$ különböző bitkombináció), négy szintnél kettőt.',
    pelda: '$R_s=100\\,\\mathrm{kBd}$: $R_b=100\\cdot\\log_24=200\\,\\mathrm{kbit/s}$.',
    jel: [['R_b', 'bitsebesség [bit/s]'], ['R_s', 'jelzési (szimbólum)sebesség [Bd]'], ['M', 'a szintek száma [–]'], ['T', 'szimbólumidő [s]'], ['B', 'a csatorna sávszélessége [Hz]'], ['f_s', 'mintavételi frekvencia [Hz]'], ['b', 'bitek száma mintánként [bit]']],
    source: 'vizsga 2010.01.06., 3. b) (kártya K049)',
  },
  {
    id: 'kv08_207', tema: 8, kind: 'összefüggés',
    chain: { id: 'LV_15', part: 3, title: '2010.01.06. vizsga · Négyszintű PAM, háromszög-spektrum' },
    q: 'Mi korlátozza, hogy ugyanezzel az elemi jellel nyolc vagy tizenhat szinttel vigyünk több bitet?',
    correct: 'A zaj: azonos teljesítménynél közelebb kerülnek a szintek',
    wrong: [
      { text: 'A sáv: a jelzési sebesség nem lehet nagyobb $2B$-nél', tema: 8, is: 'Ez a jelzési sebességet korlátozza; a szintszám növelése a sávot és a jelzési sebességet nem változtatja.' },
      { text: 'A kvantálás: bitenként kb. $6\\,\\mathrm{dB}$ SNR', tema: 2, is: 'Ez a kvantáló jel-zaj viszonya: minden további bit kb. $6\\,\\mathrm{dB}$-t javít.' },
    ],
    why: 'Több szintnél a jelzési sebesség, így a sáv sem változik, de a szintek távolsága csökken, és a zaj hamarabb okoz téves döntést.',
    jel: [['B', 'a csatorna sávszélessége [Hz]']],
    source: 'vizsga 2010.01.06., 3. b) (kártya K049)',
  },

  // ───────────── LV_16: 2009/3 Melyik szerelő? ─────────────
  {
    id: 'kv06_201', tema: 6, kind: 'lépés',
    chain: { id: 'LV_16', part: 1, title: '2009/3 vizsga · Melyik szerelő?' },
    q: 'Mivel kezdesz, ha el kell döntened, melyik szerelő mért?',
    feladat: 'GSM 900 bázisállomás, antennamagasság $33\\tfrac13\\,\\mathrm{m}$, $\\Gamma=-1$, $3\\,\\mathrm{km}$-es bekötőút. Az első térerősség-maximumot a kereszteződéstől $2160\\,\\mathrm{m}$-re mérte egy $150$ vagy egy $210\\,\\mathrm{cm}$ magas szerelő.',
    correct: 'A hullámhosszal: $\\lambda=c/f$',
    wrong: [
      { text: 'A zónahatárral: $r_0=4h_Th_R/\\lambda$', tema: 6, is: 'Ez a legtávolabbi maximum helye: a harmadik–negyedik lépésben kell, és már használja $\\lambda$-t.' },
      { text: 'A szakaszcsillapítással: $a_\\mathrm{sz}=10\\lg\\dfrac{P_T}{P_R}$', tema: 6, is: 'Ez a vizsgafeladat egy másik kérdésének képlete a mért $80\\,\\mathrm{nW}$-ból; a szerelő kiválasztásához nem kell.' },
    ],
    why: 'A kétutas képletek mind $\\lambda$-t használnak (a fáziskülönbség az útkülönbség és $\\lambda$ aránya). $900\\,\\mathrm{MHz}$-en $\\lambda=\\dfrac{3\\cdot10^8}{9\\cdot10^8}=\\dfrac13\\,\\mathrm{m}$.',
    jel: [['\\lambda', 'hullámhossz [m]'], ['c', 'fénysebesség, $3\\cdot10^8\\,\\mathrm{m/s}$'], ['f', 'vivőfrekvencia [Hz]'], ['\\Gamma', 'talajreflexiós tényező [–]'], ['r_0', 'zónahatár: a legtávolabbi maximum távolsága [m]'], ['h_T', 'adóantenna magassága [m]'], ['h_R', 'vevő (mérőfej) magassága [m]'], ['a_\\mathrm{sz}', 'szakaszcsillapítás [dB]'], ['P_T', 'adóteljesítmény [W]'], ['P_R', 'vett teljesítmény [W]']],
    source: '2009.12.15. elővizsga, 3. feladat (app)',
  },
  {
    id: 'kv06_202', tema: 6, kind: 'lépés',
    chain: { id: 'LV_16', part: 2, title: '2009/3 vizsga · Melyik szerelő?' },
    q: 'A maximum helyét a kereszteződéstől adták meg. Mire figyelsz?',
    correct: 'A toronytól mért távolság kell: $3000-2160\\,\\mathrm{m}$',
    wrong: [
      { text: 'A vevőmagasság a szerelő fejmagassága', tema: 6, is: 'Ez a másik fordítási lépés: a mérőfej a szerelő fejénél van, így a vevőmagasság a testmagasság (a negyedik lépésben kell).' },
      { text: 'Nagy távolságon a föld görbülete számít', tema: 5, is: 'Ez a rádióhorizont: nagy távolságnál korlátoz; $3\\,\\mathrm{km}$-en sík földdel számolunk.' },
    ],
    why: 'A kétutas képletben $r$ az adó és a vevő vízszintes távolsága; a torony a bekötőút végén van, így $r=840\\,\\mathrm{m}$.',
    jel: [['r', 'az adó és a vevő vízszintes távolsága [m]']],
    source: '2009.12.15. elővizsga, 3. feladat (app)',
  },
  {
    id: 'kv06_203', tema: 6, kind: 'lépés',
    chain: { id: 'LV_16', part: 3, title: '2009/3 vizsga · Melyik szerelő?' },
    q: 'A kereszteződéstől a torony felé haladva melyik maximumot találjuk elsőként, és hol van?',
    correct: 'A legtávolabbit, a zónahatáron: $r_0=4h_Th_R/\\lambda$',
    wrong: [
      { text: 'Zónahatáron túl nincs: a teljesítmény $r^{-4}$-nel csökken', tema: 6, is: 'Ez a zónahatáron túli tartomány (a kereszteződés felőli rész): ott már nincs maximum.' },
      { text: 'A minimumok helyén: $\\psi=k\\pi$', tema: 6, is: 'Itt a két hullám kioltja egymást ($\\sin\\psi=0$): ezek a maximumok közötti minimumok.' },
    ],
    why: 'A térerősség $|\\sin\\psi|$-vel arányos, $\\psi=2\\pi h_Th_R/(\\lambda r)$. Nagy $r$-nél $\\psi$ kicsi, a toronyhoz közeledve nő; elsőként a $\\psi=\\pi/2$-es maximumot éred el, ez a legtávolabbi, $r_0$.',
    jel: [['r_0', 'zónahatár: a legtávolabbi maximum távolsága [m]'], ['h_T', 'adóantenna magassága [m]'], ['h_R', 'vevő (mérőfej) magassága [m]'], ['\\lambda', 'hullámhossz [m]'], ['\\psi', 'fázisszög, $2\\pi h_Th_R/(\\lambda r)$ [rad]'], ['\\pi', 'a kör kerületének és átmérőjének aránya, $\\approx3{,}14$ [–]'], ['r', 'adó–vevő távolság [m]'], ['k', 'egész szám (a minimum sorszáma) [–]']],
    source: '2009.12.15. elővizsga, 3. feladat (app)',
  },
  {
    id: 'kv06_204', tema: 6, kind: 'lépés',
    chain: { id: 'LV_16', part: 4, title: '2009/3 vizsga · Melyik szerelő?' },
    q: 'Az első maximum a zónahatár, ott a szinusz argumentuma $\\psi=\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{2}$. Ismert: $\\lambda=\\tfrac13\\,\\mathrm{m}$, $h_T=33\\tfrac13\\,\\mathrm{m}$, $r=840\\,\\mathrm{m}$. Melyik mennyiséget fejezed ki ebből, és hogyan derül ki, melyik szerelő mért?',
    correct: '$h_R=\\dfrac{\\lambda r}{4h_T}=2{,}1\\,\\mathrm{m}$: ez a szerelő fejmagassága, tehát a magas szerelő mért',
    wrong: [
      { text: '$h_R=\\dfrac{\\lambda r}{2h_T}=4{,}2\\,\\mathrm{m}$: ilyen magasan van a mérőfej, egyik szerelő sem ilyen magas', tema: 6, kozeli: true, is: 'Ez $\\psi=\\pi$ volna: ott a két hullám kioltja egymást (minimum), nem maximum.' },
      { text: '$r=\\dfrac{4h_Th_R}{\\lambda}$ a $h_R=1{,}5\\,\\mathrm{m}$-rel: $600\\,\\mathrm{m}$, tehát az alacsony szerelő mért', tema: 6, kozeli: true, is: 'A képlet jó, de a következtetés fordított: a $600\\,\\mathrm{m}$ nem egyezik a mért $840\\,\\mathrm{m}$-rel, tehát éppen nem az alacsony szerelő mért.' },
    ],
    why: 'Az egyetlen ismeretlen a képletben $h_R$, és a mérőfej a szerelő fejmagasságában van: a vevőmagasság tehát maga a szerelő magassága. $\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{2}$-ből $h_R=\\dfrac{\\lambda r}{4h_T}=\\dfrac{280}{133{,}3}=2{,}1\\,\\mathrm{m}$. Ellenőrzés: az alacsony szerelőnél ($h_R=1{,}5\\,\\mathrm{m}$) a zónahatár $r=4h_Th_R/\\lambda=600\\,\\mathrm{m}$-re lenne, nem $840\\,\\mathrm{m}$-re.',
    jel: [['h_R', 'vevő (mérőfej) magassága [m]'], ['\\lambda', 'hullámhossz [m]'], ['r', 'adó–vevő távolság (itt $840\\,\\mathrm{m}$)'], ['h_T', 'adóantenna magassága [m]'], ['\\pi', 'a π szám'], ['\\psi', 'fázisszög, $2\\pi h_Th_R/(\\lambda r)$: a két hullám fáziskülönbségének fele [rad]'], ['E_{\\max}', 'a térerősség legnagyobb értéke [V/m]'], ['E_{\\min}', 'a térerősség legkisebb értéke [V/m]'], ['\\Gamma', 'talajreflexiós tényező [–]']],
    source: '2009.12.15. elővizsga, 3. feladat (app)',
  },

  // ───────────── LV_17: 2009/5 Vevő 4–32 MHz ─────────────
  {
    id: 'kv11_201', tema: 11, kind: 'képlet',
    chain: { id: 'LV_17', part: 1, title: '2009/5 vizsga · Vevő 4–32 MHz, KF 3,5 MHz' },
    q: 'Felső keverésnél hol van az oszcillátor frekvenciája?',
    feladat: 'Szuperheterodin vevő a $4\\ldots32\\,\\mathrm{MHz}$ sávra, a középfrekvencia $3{,}5\\,\\mathrm{MHz}$.',
    correct: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$: a vett jel fölött',
    wrong: [
      { text: '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$: a tükör', tema: 11, is: 'Ez a tükörfrekvencia felső keverésnél: az oszcillátor másik oldalán, $f_\\mathrm{KF}$-nyivel feljebb.' },
      { text: '$f_\\mathrm{LO,max}/f_\\mathrm{LO,min}$: hangolási arány', tema: 11, is: 'Ez a következő lépés: ezzel döntöd el, melyik keverés jobb.' },
    ],
    why: 'A keverő a különbségi frekvenciát adja a KF-re; felső keverésnél az oszcillátor KF-nyivel a vett adó fölött van. A sáv két végéhez tartozó oszcillátorfrekvencia adja a tartományt ($4+3{,}5\\ldots32+3{,}5$, azaz $7{,}5\\ldots35{,}5\\,\\mathrm{MHz}$).',
    jel: [['f_\\mathrm{LO}', 'helyi oszcillátor frekvenciája [MHz]'], ['f_\\mathrm{be}', 'vett (bemeneti) jel frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]'], ['f_t', 'tükörfrekvencia [MHz]'], ['f_\\mathrm{LO,max}', 'az oszcillátor legnagyobb frekvenciája [MHz]'], ['f_\\mathrm{LO,min}', 'az oszcillátor legkisebb frekvenciája [MHz]']],
    source: '2009.12.15. elővizsga, 5. feladat (app)',
  },
  {
    id: 'kv11_202', tema: 11, kind: 'összefüggés',
    chain: { id: 'LV_17', part: 2, title: '2009/5 vizsga · Vevő 4–32 MHz, KF 3,5 MHz' },
    q: 'Mi alapján döntöd el, melyik keverés a jobb?',
    correct: 'Kis hangolási arány: $f_\\mathrm{LO,max}/f_\\mathrm{LO,min}$',
    wrong: [
      { text: 'Tükörelnyomás: a tükör essen a bemeneti szűrőn kívül', tema: 11, is: 'Ez a középfrekvencia megválasztásának szempontja: nagyobb KF-nél a tükör messzebb esik a vett jeltől.' },
      { text: 'Szelektivitás: a KF-szűrő vágja le a szomszéd adót', tema: 11, is: 'Ez a KF-szűrő feladata (fix frekvencián szűr); a keverési irány ezen nem változtat.' },
    ],
    why: 'Az oszcillátort egy hangolóelemmel kell végigvinni a tartományon; felső keverésnél az arány $35{,}5/7{,}5\\approx4{,}7$, alsónál ($32-3{,}5$ és $4-3{,}5$) $28{,}5/0{,}5=57$ lenne. A kisebb arány valósítható meg.',
    jel: [['f_\\mathrm{LO,max}', 'az oszcillátor legnagyobb frekvenciája [MHz]'], ['f_\\mathrm{LO,min}', 'az oszcillátor legkisebb frekvenciája [MHz]']],
    source: '2009.12.15. elővizsga, 5. feladat (app)',
  },
  {
    id: 'kv11_203', tema: 11, kind: 'képlet',
    chain: { id: 'LV_17', part: 3, title: '2009/5 vizsga · Vevő 4–32 MHz, KF 3,5 MHz' },
    q: 'Alsó keveréssel $5{,}5\\,\\mathrm{MHz}$-es adót veszünk. Hol van az oszcillátor?',
    correct: '$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$: a vett jel alatt',
    wrong: [
      { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$: a vett jel fölött', tema: 11, kozeli: true, is: 'Ez a felső keverés: ott az oszcillátor a vett jel fölött van.' },
      { text: '$f_t=|f_\\mathrm{be}-2f_\\mathrm{KF}|$: a tükör', tema: 11, is: 'Ez a tükörfrekvencia alsó keverésnél, a következő lépés.' },
    ],
    why: 'Alsó keverésnél az oszcillátor KF-nyivel a vett jel alatt van ($5{,}5-3{,}5=2\\,\\mathrm{MHz}$); a keverő különbségi terméke így is a KF-re esik.',
    jel: [['f_\\mathrm{LO}', 'helyi oszcillátor frekvenciája [MHz]'], ['f_\\mathrm{be}', 'vett (bemeneti) jel frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]'], ['f_t', 'tükörfrekvencia [MHz]']],
    source: '2009.12.15. elővizsga, 5. feladat (app)',
  },
  {
    id: 'kv11_204', tema: 11, kind: 'képlet',
    chain: { id: 'LV_17', part: 4, title: '2009/5 vizsga · Vevő 4–32 MHz, KF 3,5 MHz' },
    q: 'Alsó keverésnél melyik képlettel keresed, van-e tüköradó?',
    correct: '$f_t=|f_\\mathrm{be}-2f_\\mathrm{KF}|$, abszolút értékkel',
    wrong: [
      { text: '$f_t=f_\\mathrm{be}+2f_\\mathrm{KF}$, felső keverésnél', tema: 11, kozeli: true, is: 'Ez a tükörfrekvencia felső keverésnél: ott a tükör a vett jel fölött van.' },
      { text: '$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$, alsó keverésnél', tema: 11, is: 'Ez az oszcillátor helye alsó keverésnél; a tükör ettől még KF-nyivel lejjebb van.' },
    ],
    why: 'Alsó keverésnél a tükör az oszcillátor másik oldalán, $2f_\\mathrm{KF}$-fel a vett jel alatt van. Ha a különbség negatív, az abszolút értéke a tükör: ott az összegtermék ($f_\\mathrm{be}+f_\\mathrm{LO}$) esik a KF-re.',
    pelda: '$f_\\mathrm{be}=5{,}5\\,\\mathrm{MHz}$, $f_\\mathrm{KF}=3{,}5\\,\\mathrm{MHz}$: $f_t=|5{,}5-2\\cdot3{,}5|=1{,}5\\,\\mathrm{MHz}$.',
    jel: [['f_t', 'tükörfrekvencia [MHz]'], ['f_\\mathrm{be}', 'vett (bemeneti) jel frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]'], ['f_\\mathrm{LO}', 'helyi oszcillátor frekvenciája [MHz]']],
    source: '2009.12.15. elővizsga, 5. feladat (app)',
  },

  // ───────────── LV_18: 2014/4 Kvantáló √3 csúcstényezőjű jelre ─────────────
  {
    id: 'kv02_201', tema: 2, kind: 'lépés',
    chain: { id: 'LV_18', part: 1, title: '2014/4 vizsga · Kvantáló √3 csúcstényezőjű jelre' },
    q: 'Az átlapolódásmentes mintavételi frekvenciák kereséséhez mivel kezdesz?',
    feladat: 'Valós, $\\sqrt3$ csúcstényezőjű jel a $60\\ldots108\\,\\mathrm{kHz}$ sávban; egyenletes kvantáló, legalább $70\\,\\mathrm{dB}$ jel-zaj viszony.',
    correct: 'Sávszélesség és $k_{\\max}=\\lfloor f_H/B\\rfloor$',
    wrong: [
      { text: 'Aluláteresztő eset: $f_s\\ge2f_H$', tema: 2, is: 'Ez csak a $k=1$-es tartomány; sávjelnél alatta is lehetnek jó mintavételi frekvenciák.' },
      { text: 'Bitszám: $6{,}02n\\ge70$', tema: 2, is: 'Ez a feladat másik kérdése: a kvantáló bitszáma ($C=\\sqrt3$ miatt a $4{,}77-20\\lg C$ tag nulla).' },
    ],
    why: 'Sáváteresztő mintavételnél $B=f_H-f_L=48\\,\\mathrm{kHz}$, és a zónaszám legfeljebb $\\lfloor f_H/B\\rfloor=\\lfloor108/48\\rfloor=\\lfloor2{,}25\\rfloor=2$ lehet; minden $k$ egy mintavételi tartományt ad.',
    jel: [['k_{\\max}', 'a legnagyobb megengedett zónaszám (egész)'], ['f_H', 'a sáv felső határa ($108\\,\\mathrm{kHz}$)'], ['B', 'a jel sávszélessége, $f_H-f_L$ [kHz]'], ['f_L', 'a sáv alsó határa [kHz]'], ['k', 'zónaszám (egész) [–]'], ['f_s', 'mintavételi frekvencia [kHz]'], ['n', 'a kvantáló bitszáma [bit]'], ['C', 'csúcstényező: csúcsérték / effektív érték [–]']],
    source: '2014.12.15. elővizsga, 4. feladat (app); kártya K006',
  },
  {
    id: 'kv02_202', tema: 2, kind: 'képlet',
    chain: { id: 'LV_18', part: 2, title: '2014/4 vizsga · Kvantáló √3 csúcstényezőjű jelre' },
    q: 'Melyik képlet adja egy adott zónához tartozó megengedett mintavételi tartományt?',
    correct: '$\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$',
    wrong: [
      { text: '$f_s\\ge2f_{\\max}$', tema: 2, is: 'Ez az aluláteresztő jel mintavételi tétele; sávjelnél ez csak a $k=1$-es tartomány.' },
      { text: '$\\mathrm{SNR}=6{,}02n+1{,}76\\,\\mathrm{dB}$', tema: 2, is: 'Ez a szinuszjel kvantálási jel-zaj viszonya: szinusznál $C=\\sqrt2$, így $10\\lg\\frac{3}{2}=1{,}76\\,\\mathrm{dB}$.' },
    ],
    why: 'A mintavételezett spektrum képei ne fedjék egymást: a $k$-adik kép a jel fölött, a $(k-1)$-edik alatta maradjon. Az alsó korlát a $k$-adik, a felső a $(k-1)$-edik zónahatárból jön.',
    pelda: '$f_L=60\\,\\mathrm{kHz}$, $f_H=108\\,\\mathrm{kHz}$, $k=2$: $\\dfrac{2\\cdot108}{2}=108\\,\\mathrm{kHz}\\le f_s\\le\\dfrac{2\\cdot60}{1}=120\\,\\mathrm{kHz}$.',
    jel: [['f_H', 'a sáv felső határa [kHz]'], ['k', 'zónaszám (egész, $1\\ldots k_{\\max}$)'], ['f_s', 'mintavételi frekvencia [kHz]'], ['f_L', 'a sáv alsó határa [kHz]'], ['f_{\\max}', 'a jel legnagyobb frekvenciája [kHz]'], ['n', 'a kvantáló bitszáma [bit]'], ['C', 'csúcstényező: csúcsérték / effektív érték [–]']],
    source: '2014.12.15. elővizsga, 4. feladat (app); kártya K004',
  },
  {
    id: 'kv02_203', tema: 2, kind: 'lépés',
    chain: { id: 'LV_18', part: 3, title: '2014/4 vizsga · Kvantáló √3 csúcstényezőjű jelre' },
    q: 'Ha a $k=2$-es, alacsony mintavételi tartományból választunk, milyen visszaállító szűrő kell?',
    correct: 'Sávszűrő a $60\\ldots108\\,\\mathrm{kHz}$-es sávra',
    wrong: [
      { text: 'Aluláteresztő $f_s/2$-ig', tema: 2, is: 'Ez a $k=1$-es esetben elég ($f_s\\ge2f_H$); $k=2$-nél a jel a második zónába esik.' },
      { text: 'Deriváló és burkolódetektor', tema: 7, is: 'Ez az FM-demodulátor magja, a határoló után.' },
    ],
    why: 'Kis mintavételi frekvenciánál a jel a magasabb zónában van, alatta a képei; csak sávszűrő választja ki az eredeti $60\\ldots108\\,\\mathrm{kHz}$-es részt.',
    jel: [['k', 'zónaszám'], ['f_s', 'mintavételi frekvencia [kHz]'], ['f_H', 'a sáv felső határa [kHz]']],
    source: '2014.12.15. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv02_204', tema: 2, kind: 'képlet',
    chain: { id: 'LV_18', part: 4, title: '2014/4 vizsga · Kvantáló √3 csúcstényezőjű jelre' },
    q: 'Melyik képlettel számolod a bitszámot a $\\sqrt3$ csúcstényezőjű jelre?',
    correct: '$\\mathrm{SNR}=6{,}02n+4{,}77-20\\lg C\\,\\mathrm{dB}$',
    wrong: [
      { text: '$\\mathrm{SNR}=6{,}02n+1{,}76\\,\\mathrm{dB}$', tema: 2, is: 'Ez a szinuszjel kvantálási SNR-je: szinusznál $C=\\sqrt2$, így $10\\lg\\frac{3}{2}=4{,}77-20\\lg\\sqrt2=1{,}76\\,\\mathrm{dB}$.' },
      { text: '$N_q=\\Delta^2/12$', tema: 2, is: 'Ez a kvantálási zaj teljesítménye egyenletes kvantálónál.' },
    ],
    why: 'A kvantálási zaj $\\Delta^2/12$, a jel teljesítménye a csúcsértékből és a csúcstényezőből jön; ebből adódik a $4{,}77-20\\lg C$ tag. $C=\\sqrt3$-nál ($20\\lg\\sqrt3=4{,}77$, háromszögjel) ez épp $0$, így $6{,}02n\\ge70$ adja a bitszámot: $70/6{,}02=11{,}6$, felfelé kerekítve $12$.',
    jel: [['n', 'bitszám (bit/minta)'], ['C', 'csúcstényező: csúcsérték / effektív érték (itt $\\sqrt3$)'], ['\\Delta', 'kvantálási lépcső [V]'], ['N_q', 'kvantálási zajteljesítmény [V²]']],
    source: '2014.12.15. elővizsga, 4. feladat (app); kártya K006',
  },

  // ───────────── LV_19: 2013/1 Mintavételezés 8 kHz-cel ─────────────
  {
    id: 'kv02_205', tema: 2, kind: 'mértékegység',
    chain: { id: 'LV_19', part: 1, title: '2013/1 vizsga · Mintavételezés 8 kHz-cel, 40 dB-es szűrők' },
    q: 'Mit jelent a $40\\,\\mathrm{dB}$-es csillapítás a feszültségamplitúdóra?',
    feladat: 'Mintavétel $8\\,\\mathrm{kHz}$-cel; az elő- és a visszaállító szűrő $4\\,\\mathrm{kHz}$-es aluláteresztő, a zárótartományban $40\\,\\mathrm{dB}$ csillapítással.',
    correct: 'Századára csökkenti: $20\\lg100=40$',
    wrong: [
      { text: 'Tízezredére (teljesítményben): $10\\lg10^4=40$', tema: 2, is: 'Ez ugyanennek a $40\\,\\mathrm{dB}$-nek a teljesítményaránya: teljesítményre $10\\lg$ kell.' },
      { text: 'Felére csökkenti: $20\\lg2\\approx6$', tema: 5, is: 'Ez a $6\\,\\mathrm{dB}$: a feszültség felezése (pl. a távolság kétszerezése szabadtéri terjedésnél).' },
    ],
    why: 'Feszültség- (amplitúdó-) arányra $20\\lg$, mert a teljesítmény a feszültség négyzetével arányos: $40\\,\\mathrm{dB}$ $=10^{40/20}=100$-szoros csillapítás.',
    source: '2013.12.16. elővizsga, 1. feladat (app)',
  },
  {
    id: 'kv02_206', tema: 2, kind: 'fogalom',
    chain: { id: 'LV_19', part: 2, title: '2013/1 vizsga · Mintavételezés 8 kHz-cel, 40 dB-es szűrők' },
    q: '$3{,}5\\,\\mathrm{kHz}$-es szinusz a bemeneten. Mi jelenik meg a kimeneten?',
    correct: 'A $3{,}5\\,\\mathrm{kHz}$, és kicsiben a képei ($8\\pm3{,}5\\ldots$)',
    wrong: [
      { text: 'A $4{,}5\\,\\mathrm{kHz}$-es harmonikus, $3{,}5\\,\\mathrm{kHz}$-re lapolódva', tema: 2, is: 'Ez a feladat következő esete: a négyszögjel $4{,}5\\,\\mathrm{kHz}$-es harmonikusa lapolódik $8-4{,}5=3{,}5\\,\\mathrm{kHz}$-re.' },
      { text: 'Csak a $3{,}5\\,\\mathrm{kHz}$, képek nélkül', tema: 2, is: 'Ez ideális (végtelen meredek, végtelen csillapítású) visszaállító szűrővel lenne így.' },
    ],
    why: 'A $3{,}5\\,\\mathrm{kHz}$ a $4\\,\\mathrm{kHz}$-es határ alatt van, nincs átlapolódás. A visszaállító szűrő a képeit ($8-3{,}5=4{,}5$; $8+3{,}5=11{,}5\\,\\mathrm{kHz}\\ldots$) csak $40\\,\\mathrm{dB}$-lel csillapítja, ezért kicsiben megjelennek.',
    source: '2013.12.16. elővizsga, 1. feladat (app)',
  },
  {
    id: 'kv02_207', tema: 2, kind: 'fogalom',
    chain: { id: 'LV_19', part: 3, title: '2013/1 vizsga · Mintavételezés 8 kHz-cel, 40 dB-es szűrők' },
    q: '$1{,}5\\,\\mathrm{kHz}$-es négyszögjel a bemeneten. Milyen összetevőkből áll?',
    correct: 'Páratlan harmonikusok: $\\dfrac{4U}{\\pi k}$, $k=1,3,5\\ldots$',
    wrong: [
      { text: 'Páratlan harmonikusok, $1/k^2$-tel csökkenő amplitúdóval', tema: 1, is: 'Ez a háromszögjel Fourier-sora: ott is csak páratlan harmonikusok vannak, de gyorsabban csökkennek.' },
      { text: 'Vonalak $kf_s\\pm f$-nél, a mintavétel képei', tema: 2, is: 'Ez a mintavételezett jel spektruma: minden összetevő képei a mintavételi frekvencia többszörösei körül.' },
    ],
    why: 'A szimmetrikus négyszögjel Fourier-sora csak páratlan harmonikusokat tartalmaz ($1{,}5$; $4{,}5$; $7{,}5\\,\\mathrm{kHz}\\ldots$), amplitúdójuk $1/k$-val csökken.',
    jel: [['U', 'a négyszögjel amplitúdója [V]'], ['\\pi', 'a π szám'], ['k', 'a harmonikus sorszáma'], ['f_s', 'mintavételi frekvencia [kHz]'], ['f', 'a jelösszetevő frekvenciája [kHz]']],
    source: '2013.12.16. elővizsga, 1. feladat (app)',
  },
  {
    id: 'kv02_208', tema: 2, kind: 'összefüggés',
    chain: { id: 'LV_19', part: 4, title: '2013/1 vizsga · Mintavételezés 8 kHz-cel, 40 dB-es szűrők' },
    q: 'Elhagyjuk az előszűrőt, a bemeneten a $1{,}5\\,\\mathrm{kHz}$-es négyszögjel. Mi változik?',
    correct: 'A felső harmonikusok csillapítatlanul a sávba lapolódnak',
    wrong: [
      { text: 'A képek csillapítatlanul megjelennek a kimeneten', tema: 2, is: 'Ez a visszaállító szűrő elhagyásának következménye: a $kf_s\\pm f$ képek is kijutnak.' },
      { text: 'Hallható lesz a tükörfrekvenciás adó', tema: 11, is: 'Ez a szuperheterodin vevő gondja, ha a keverő elől elmarad a bemeneti szűrő.' },
    ],
    why: 'Az előszűrő $40\\,\\mathrm{dB}$-lel csillapította a $4\\,\\mathrm{kHz}$ fölötti harmonikusokat; nélküle teljes amplitúdóval lapolódnak a $0\\ldots4\\,\\mathrm{kHz}$-es sávba, a kimenet erősen torz.',
    jel: [['k', 'egész szám (a kép sorszáma) [–]'], ['f_s', 'mintavételi frekvencia [kHz]'], ['f', 'a jelösszetevő frekvenciája [kHz]']],
    source: '2013.12.16. elővizsga, 1. feladat (app)',
  },

  // ───────────── LV_20: 2013/10 A tartály állapotának kódolása ─────────────
  {
    id: 'kv03_201', tema: 3, kind: 'lépés',
    chain: { id: 'LV_20', part: 1, title: '2013/10 vizsga · A tartály állapotának kódolása' },
    q: 'A feljegyzések kódolásához mivel kezdesz?',
    feladat: 'Kétrészes tartályban kék és piros szemcsék mozognak; óránként fel kell jegyezni, melyik féltartályban milyen színű szemcsék vannak.',
    correct: 'Megszámolom a tartály lehetséges állapotait',
    wrong: [
      { text: 'Kiszámolom az állapotok entrópiáját', tema: 3, is: 'Ez a második lépés: az entrópiához előbb az állapotok és a valószínűségük kell.' },
      { text: 'Felírom a kódszóhosszak Kraft-összegét', tema: 3, is: 'Ez a feladat végén az ellenőrzés: kész kódszóhosszakra mutatja meg, létezik-e prefix kód.' },
    ],
    why: 'Az állapotokat kell kódolni: egy szín lehet csak balra, csak jobbra vagy mindkét oldalon ($3$ eset), két színnel $3\\cdot3=9$ állapot.',
    source: '2013.12.16. elővizsga, 10. feladat (app)',
  },
  {
    id: 'kv03_202', tema: 3, kind: 'fogalom',
    chain: { id: 'LV_20', part: 2, title: '2013/10 vizsga · A tartály állapotának kódolása' },
    q: 'Mi az átlagos kódszóhossz alsó korlátja?',
    correct: 'Az entrópia: $H=-\\sum_ip_i\\operatorname{ld}p_i$',
    wrong: [
      { text: 'A fix hosszú kód: $\\lceil\\operatorname{ld}M\\rceil$ bit', tema: 3, is: 'Ez az egyenletes kód hossza: felső korlát, ennél a Huffman-kód nem rosszabb.' },
      { text: 'A Kraft-összeg: $\\sum_i2^{-l_i}\\le1$', tema: 3, is: 'Ez a prefix kód létezésének feltétele adott kódszóhosszakra.' },
    ],
    why: 'Shannon forráskódolási tétele: egyértelműen megfejthető kód átlagos hossza nem lehet kisebb az entrópiánál. Az entrópia az állapotok információtartalmának ($-\\operatorname{ld}p_i$) várható értéke; egyforma valószínűségnél $H=\\operatorname{ld}M$.',
    jel: [['H', 'a forrás entrópiája [bit/állapot]'], ['p_i', 'az $i$-edik állapot valószínűsége'], ['M', 'az állapotok száma [db]'], ['l_i', 'az $i$-edik szimbólum kódszavának hossza [bit]']],
    source: '2013.12.16. elővizsga, 10. feladat (app)',
  },
  {
    id: 'kv03_203', tema: 3, kind: 'lépés',
    chain: { id: 'LV_20', part: 3, title: '2013/10 vizsga · A tartály állapotának kódolása' },
    q: 'Hogyan szerkeszted a legrövidebb átlagos hosszú kódot?',
    correct: 'Huffman: a két legkisebb valószínűséget összevonom',
    wrong: [
      { text: 'Részösszegekből: $S_i=\\sum_{j<i}2^{-l_j}$', tema: 3, is: 'Ez prefix kód szerkesztése előre adott kódszóhosszakból; itt a hosszakat is meg kell találni.' },
      { text: 'Paritásbitet adok minden kódszóhoz', tema: 4, is: 'Ez hibavédő kódolás: hosszabb lesz tőle a kód, cserébe hibát jelez.' },
    ],
    why: 'A Huffman-eljárás optimális prefix kódot ad: ismételten összevonja a két legritkább állapotot, így a ritkább állapotok kapják a hosszabb kódszavakat.',
    jel: [['S_i', 'az $i$-edik kódszó részösszege (kumulált Kraft-összeg) [–]'], ['l_j', 'a $j$-edik kódszó hossza [bit]']],
    source: '2013.12.16. elővizsga, 10. feladat (app)',
  },
  {
    id: 'kv03_204', tema: 3, kind: 'képlet',
    chain: { id: 'LV_20', part: 4, title: '2013/10 vizsga · A tartály állapotának kódolása' },
    q: 'Mit számolsz, hogy ellenőrizd: a kapott kódszóhosszakkal létezik-e prefix kód?',
    correct: 'Kraft-összeg: $\\sum_i2^{-l_i}\\le1$',
    wrong: [
      { text: 'Átlagos hossz: $\\bar L=\\sum_ip_il_i$', tema: 3, is: 'Ez a kód átlagos hossza: az entrópiával vetjük össze, nem a prefix tulajdonsággal.' },
      { text: 'Kódtávolság: $d_{\\min}$', tema: 4, is: 'Ez a hibavédő kód jellemzője: $d_{\\min}-1$ hibát jelez.' },
    ],
    why: 'Egy $l_i$ hosszú kódszó a kódfa $2^{-l_i}$ részét foglalja le; ha ezek összege legfeljebb $1$, elférnek egymás alatt, van ilyen prefix kód. A Huffman-kódnál pontosan $1$ jön ki.',
    pelda: '$9$ állapot, hét $3$ bites és két $4$ bites kódszó: $7\\cdot2^{-3}+2\\cdot2^{-4}=0{,}875+0{,}125=1\\le1$.',
    jel: [['l_i', 'az $i$-edik kódszó hossza [bit]'], ['\\bar L', 'átlagos kódszóhossz [bit/állapot]'], ['p_i', 'az $i$-edik állapot valószínűsége [–]'], ['d_{\\min}', 'a kód legkisebb Hamming-távolsága [bit]']],
    source: '2013.12.16. elővizsga, 10. feladat (app)',
  },

  // ───────────── LV_21: 2010.01.20. VoIP-kodek és csomagolás ─────────────
  {
    id: 'kv13_201', tema: 13, kind: 'képlet',
    chain: { id: 'LV_21', part: 1, title: '2010.01.20. vizsga · VoIP-kodek és csomagolás' },
    q: 'Melyik képlettel kapod a kodek bitsebességét?',
    feladat: 'Egy VoIP-kodek $5\\,\\mathrm{ms}$-onként ad egy $10\\,\\mathrm{byte}$-os szegmenst, a fejrész (2. réteg + IP + UDP + RTP) $47\\,\\mathrm{byte}$.',
    correct: '$R_\\text{kodek}=L_{sz}/t_{sz}$, byte-ot bitre váltva',
    wrong: [
      { text: '$B_c=L_{cs}\\,r_{cs}$, a fejrésszel együtt', tema: 13, is: 'Ez egy hívásirány teljes sávigénye, a feladat egy későbbi lépése.' },
      { text: '$r_{cs}=1/(n\\,t_{sz})$, csomag per másodperc', tema: 13, is: 'Ez a csomagsebesség: a sávigényhez kell.' },
    ],
    why: 'A kodek sebessége csak a beszédszegmensből jön ($10\\cdot8$ bit $5\\,\\mathrm{ms}$ alatt, $16\\,\\mathrm{kbit/s}$); nem függ attól, hány szegmens kerül egy csomagba.',
    jel: [['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['t_{sz}', 'szegmensidő [s]'], ['B_c', 'egy hívásirány sávigénye [bit/s]'], ['L_{cs}', 'egy csomag mérete fejrésszel [bit]'], ['r_{cs}', 'csomagsebesség [csomag/s]'], ['n', 'egy csomagba tett beszédszegmensek száma [db]']],
    source: 'vizsga 2010.01.20., 3. a) (kártya K092)',
  },
  {
    id: 'kv13_202', tema: 13, kind: 'lépés',
    chain: { id: 'LV_21', part: 2, title: '2010.01.20. vizsga · VoIP-kodek és csomagolás' },
    q: 'Minden szegmens külön csomagba megy. Mekkora egy csomag?',
    correct: 'Teher + fejrész: $(L_{sz}+L_\\text{fej})\\cdot8$ bit',
    wrong: [
      { text: 'Csomagolási késleltetés: $n\\,t_{sz}$', tema: 13, is: 'Ez egy csomagnyi beszéd összegyűjtésének ideje.' },
      { text: 'Sávigény: $B_c=L_{cs}\\,r_{cs}$', tema: 13, is: 'Ez a következő lépés: a csomagméretből és a csomagsebességből.' },
    ],
    why: 'A hálózaton minden csomag a teljes fejrészt is viszi; a $10\\,\\mathrm{byte}$ beszédhez $47\\,\\mathrm{byte}$ fej jár, összesen $57\\,\\mathrm{byte}=456$ bit.',
    jel: [['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['L_\\text{fej}', 'fejrész (2. réteg + IP + UDP + RTP) [byte]'], ['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]'], ['B_c', 'egy hívásirány sávigénye [bit/s]'], ['L_{cs}', 'egy csomag mérete fejrésszel [bit]'], ['r_{cs}', 'csomagsebesség [csomag/s]']],
    source: 'vizsga 2010.01.20., 3. b) (kártya K093)',
  },
  {
    id: 'kv13_203', tema: 13, kind: 'képlet',
    chain: { id: 'LV_21', part: 3, title: '2010.01.20. vizsga · VoIP-kodek és csomagolás' },
    q: 'Megvan a csomagméret. Melyik két képlet adja egy hívásirány sávigényét?',
    correct: '$r_{cs}=1/(n\\,t_{sz})$, és $B_c=L_{cs}\\,r_{cs}$',
    wrong: [
      { text: '$R_\\text{kodek}=L_{sz}/t_{sz}$, byte-ot bitre váltva', tema: 13, is: 'Ez a kodek bitsebessége, a feladat első lépése: fejrész nélkül, csak a beszéd.' },
      { text: '$A=\\lambda h$, és $a=\\dfrac AN(1-P_B)$', tema: 14, is: 'Ez a forgalom és egy kiszolgáló kihasználtsága (Erlang-méretezés).' },
    ],
    why: 'Egy csomag $n\\,t_{sz}$ ideig gyűlő beszédet visz, ennyi időnként indul egy: ez a csomagsebesség. A sávigény a csomagméret és a csomagsebesség szorzata (itt $n=1$, $r_{cs}=1/5\\,\\mathrm{ms}=200$ csomag/s, így $456\\cdot200=91{,}2\\,\\mathrm{kbit/s}$).',
    jel: [['r_{cs}', 'csomagsebesség [csomag/s]'], ['n', 'szegmensek száma csomagonként'], ['t_{sz}', 'szegmensidő [s]'], ['B_c', 'egy hívásirány sávigénye [bit/s]'], ['L_{cs}', 'csomagméret (fejrésszel) [bit]'], ['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['h', 'átlagos tartási idő [időegység]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['N', 'kiszolgálók száma [db]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: 'vizsga 2010.01.20., 3. b) (kártya K093)',
  },
  {
    id: 'kv13_204', tema: 13, kind: 'összefüggés',
    chain: { id: 'LV_21', part: 4, title: '2010.01.20. vizsga · VoIP-kodek és csomagolás' },
    q: 'Két szegmens kerül egy csomagba. Mi változik?',
    correct: 'Kisebb sávigény, de kétszer akkora csomagolási késleltetés',
    wrong: [
      { text: 'Kisebb késleltetés, de nagyobb sávigény', tema: 13, is: 'Ez a fordított irány: kevesebb szegmens csomagonként (pl. az egyszegmenses csomag a kétszegmenseshez képest).' },
      { text: 'Kisebb azonos csatornás zavar, de kevesebb vivő', tema: 12, is: 'Ez a nagy klaszterméret (FRF) kompromisszuma a cellás rendszerben.' },
    ],
    why: 'A fejrész csomagonként egyszer jár, ritkább csomagokkal kevesebb a többlet ($2\\cdot10+47=67\\,\\mathrm{byte}$ $10\\,\\mathrm{ms}$-onként: $67\\cdot8\\cdot100=53{,}6\\,\\mathrm{kbit/s}$). Cserébe egy csomag $n\\,t_{sz}=10\\,\\mathrm{ms}$-ig gyűlik, és egy elveszett csomag több beszédet visz el.',
    jel: [['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]']],
    source: 'vizsga 2010.01.20., 3. c) (kártya K094)',
  },
]
