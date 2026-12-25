import type { QuizItem } from '../../engine/types'

// Kvízláncok (A csomag): a leggyakoribb elővizsga-feladatok menete lépésenként.
// 14. téma Erlang (LA_01–LA_03), 12. téma cellás kapacitás (LA_04–LA_05) és GSM-barangolás (LA_06–LA_07),
// 13. téma VoIP (LA_08–LA_09), 11. téma szuperheterodin (LA_10), 3. téma Huffman (LA_11).
// Rossz opció: mindig valódi tartalom (a feladat egy másik lépése vagy a téma egy másik képlete), az `is` megmondja, hová tartozik.
export const items: QuizItem[] = [
  // ───────────── LA_01: Erlang-B, szükséges kiszolgálószám ─────────────
  {
    id: 'kv14_101', tema: 14, kind: 'lépés',
    chain: { id: 'LA_01', part: 1, title: 'Hány vonal kell? (Erlang-B)' },
    q: 'Mivel kezdesz, ha azt keresed, hány vonal kell?',
    feladat: 'Egy központba percenként átlagosan $5$ hívás érkezik, egy hívás átlagosan $3$ percig tart, a blokkolás legfeljebb $0{,}1\\,\\%$ lehet.',
    correct: 'A felajánlott forgalommal: $A=\\lambda h$',
    wrong: [
      { text: 'A kihasználtsággal: $a=\\dfrac AN(1-P_B)$', tema: 14, is: 'Ez a feladat utolsó lépése: egy vonal átlagos kihasználtsága, ehhez már kell a vonalszám.' },
      { text: 'A lebonyolított forgalommal: $Y=A(1-P_B)$', tema: 14, is: 'Ez a ténylegesen kiszolgált forgalom (az egyszerre foglalt vonalak átlagos száma); a vonalszám és a blokkolás ismeretében számolod.' },
    ],
    why: 'Az Erlang-táblázat és az Erlang-B képlet bemenete a felajánlott forgalom, ezért minden méretezés ezzel indul. Az $A$ azt mondja meg, átlagosan hány hívás folyna egyszerre, ha senkit sem utasítanánk el: $5\\cdot3=15\\,\\mathrm{Erl}$.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás: időegységenként érkező hívások átlagos száma [hívás/perc]'], ['h', 'átlagos tartási idő (hívásidő) [perc]'], ['a', 'egy vonal átlagos kihasználtsága [–]'], ['N', 'vonalak (kiszolgálók) száma [db]'], ['P_B', 'blokkolási valószínűség [–]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]']],
    source: 'kártya K103, K104',
  },
  {
    id: 'kv14_102', tema: 14, kind: 'mértékegység',
    chain: { id: 'LA_01', part: 2, title: 'Hány vonal kell? (Erlang-B)' },
    q: 'A felajánlott forgalom kiszámításakor mire figyelsz?',
    correct: 'A hívásintenzitás és a tartási idő azonos időegységben legyen',
    wrong: [
      { text: 'A vonalszámot felfelé kerekítem, hogy a korlát teljesüljön', tema: 14, is: 'Ez a táblázat leolvasásának szabálya, a feladat egy későbbi lépése: a korlátot teljesítő legkisebb vonalszám kell.' },
      { text: 'Várakozásos rendszerben a vonalszám nagyobb a forgalomnál', tema: 14, is: 'Ez az Erlang-C (várakozásos) rendszer stabilitási feltétele, $N>A$: különben a sor a végtelenségig nő.' },
    ],
    why: 'A hívás/perc és a perc szorzata dimenzió nélküli szám: ez az Erlang. Ha $\\lambda$ hívás/órában, $h$ pedig percben adott, előbb az egyiket át kell váltani, különben $60$-szoros hiba jön ki.',
    jel: [['\\lambda', 'hívásintenzitás [hívás/időegység]'], ['h', 'átlagos tartási idő [időegység]'], ['N', 'kiszolgálók (vonalak) száma [db]'], ['A', 'felajánlott forgalom [Erl]']],
    source: 'kártya K099, K110',
  },
  {
    id: 'kv14_103', tema: 14, kind: 'lépés',
    chain: { id: 'LA_01', part: 3, title: 'Hány vonal kell? (Erlang-B)' },
    q: 'Megvan a felajánlott forgalom. Mi a következő lépés az Erlang-B táblázattal?',
    correct: 'A legkisebb $N$-t keresem, amelyre $B(N,A)\\le P_B$',
    wrong: [
      { text: 'Az $N$ sorában kikeresem a $P_B$-hez tartozó $A$-t', tema: 14, is: 'Ez a fordított feladat menete: ha a kiszolgálók száma adott (pl. 21 munkatárs), és a megengedett forgalmat keresed.' },
      { text: 'Kiszámolom a kiszolgált forgalmat: $Y=A(1-P_B)$', tema: 14, is: 'Ez a lebonyolított forgalom; csak a vonalszám és a tényleges blokkolás ismeretében számolható.' },
    ],
    why: `A forgalom és a blokkolási korlát ismert, a vonalszám a kérdés. Táblázat nélkül a rekurzió adja ugyanezt: $B(0)=1$-ből addig lépsz, amíg $B(k)\\le P_B$.

**Így néz ki egy Erlang-B táblázat (részlet).** Soronként a vonalszám ($N$), oszloponként a blokkolási korlát ($P_B$), a cellában a legnagyobb forgalom ($A$, Erl), amit az $N$ vonal még a korláton belül elvisz:

| $N$ | $0{,}1\\,\\%$ | $1\\,\\%$ | $2\\,\\%$ |
|---|---|---|---|
| 27 | 14,44 | 17,80 | 19,26 |
| **28** | **15,18** | 18,64 | 20,15 |
| 29 | 15,93 | 19,49 | 21,04 |

**Leolvasás ebben a feladatban:** $A=5\\cdot3=15\\,\\mathrm{Erl}$, $P_B=0{,}1\\,\\%$. Menj le a $0{,}1\\,\\%$-os oszlopban az első olyan sorig, ahol a cella **legalább** $15$: a $27$-es sor ($14{,}44<15$) még kevés, a $28$-as ($15{,}18\\ge15$) már elég, tehát $N=28$.`,
    jel: [['N', 'kiszolgálók (vonalak) száma [db]'], ['B(N,A)', 'Erlang-B blokkolási valószínűség $N$ vonalnál és $A$ forgalomnál [–]'], ['B(k)', 'Erlang-B blokkolás $k$ vonallal (rekurzió) [–]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'megengedett blokkolási valószínűség (korlát) [–]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]']],
    source: 'kártya K104',
  },
  {
    id: 'kv14_104', tema: 14, kind: 'lépés',
    chain: { id: 'LA_01', part: 4, title: 'Hány vonal kell? (Erlang-B)' },
    q: 'A táblázat szerint $27$ vonalnál a blokkolás $0{,}16\\,\\%$, $28$ vonalnál $0{,}086\\,\\%$. Melyik szabály dönt?',
    correct: 'Felfelé lépek: $28$ vonal, mert $27$-nél túllépjük a korlátot',
    wrong: [
      { text: 'Várakozásos rendszernél a vonalszám nagyobb a forgalomnál', tema: 14, is: 'Ez az Erlang-C stabilitási feltétele ($N>A$); itt a hívó nem vár, Erlang-B a modell.' },
      { text: 'Lefelé kerekítek, hogy a késleltetés a korlát alatt maradjon', tema: 13, is: 'Ez a VoIP-késleltetéses feladat szabálya: ott a több szegmens növeli a késleltetést, ezért a szegmensszámot kerekítjük lefelé.' },
    ],
    why: `Kevesebb vonallal a blokkolás nő. A $0{,}1\\,\\%$-os korlátot csak $28$ vonal tartja ($0{,}086\\,\\%$), $27$-tel ($0{,}16\\,\\%$) már túllépjük. A méretezés mindig a korlátot teljesítő legkisebb vonalszámot adja.

**Így néz ki ez a táblázat (részlet).** Soronként a vonalszám ($N$), oszloponként a forgalom ($A$), a cellában a blokkolás:

| | $A=14$ Erl | $A=15$ Erl | $A=16$ Erl |
|---|---|---|---|
| $N=27$ | $0{,}067\\,\\%$ | $0{,}16\\,\\%$ | $0{,}34\\,\\%$ |
| $N=28$ | $0{,}034\\,\\%$ | **$0{,}086\\,\\%$** | $0{,}19\\,\\%$ |
| $N=29$ | $0{,}016\\,\\%$ | $0{,}044\\,\\%$ | $0{,}11\\,\\%$ |

**Leolvasás:** az $A=15$ Erl-es oszlopban a $27$-es sor még a korlát fölött van, a $28$-as az első, amelyik alatta.`,
    jel: [['N', 'vonalak (kiszolgálók) száma [db]'], ['A', 'felajánlott forgalom [Erl]']],
    source: 'kártya K104',
  },
  {
    id: 'kv14_105', tema: 14, kind: 'képlet',
    chain: { id: 'LA_01', part: 5, title: 'Hány vonal kell? (Erlang-B)' },
    q: 'Végül egy vonal átlagos kihasználtságát kérdezik. Melyik képlet kell?',
    correct: '$a=\\dfrac AN\\,(1-P_B)$',
    wrong: [
      { text: '$Y=A(1-P_B)$', tema: 14, is: 'Ez az összes lebonyolított forgalom: átlagosan ennyi vonal foglalt egyszerre, még nincs a vonalak között szétosztva.' },
      { text: '$P_B=\\dfrac{A}{1+A}$', tema: 14, is: 'Ez az Erlang-B blokkolás egyetlen kiszolgálóra (pl. 50 mobil egy közös rádiós csatornán).' },
    ],
    why: 'Az $A(1-P_B)$ a ténylegesen lebonyolított forgalom, vagyis az egyszerre foglalt vonalak átlagos száma. Ezt osztod szét az $N$ vonal között. Kis veszteséghez sok tartalék kell, ezért a kihasználtság itt csak kb. $\\frac{15}{28}\\cdot(1-0{,}00086)\\approx0{,}535$, azaz $53{,}5\\,\\%$ ($A=15\\,\\mathrm{Erl}$, $N=28$).',
    jel: [['a', 'egy vonal átlagos kihasználtsága (foglaltsága) [–]'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'vonalak (kiszolgálók) száma [db]'], ['P_B', 'blokkolási valószínűség a választott $N$-nél [–]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]']],
    source: 'kártya K101, K104',
  },

  // ───────────── LA_02: Ügyfélszolgálat, N adott → λ, foglaltság ─────────────
  {
    id: 'kv14_106', tema: 14, kind: 'fogalom',
    chain: { id: 'LA_02', part: 1, title: 'Ügyfélszolgálat: N-ből a forgalom' },
    q: 'Egy ügyfélszolgálaton $21$ munkatárs dolgozik, a hívót nem várakoztatják, a blokkolás $0{,}1\\,\\%$. Melyik modellel dolgozol?',
    correct: 'Erlang-B, $21$ kiszolgálóval: a foglaltságba ütköző hívás elvész',
    wrong: [
      { text: 'Erlang-C: a foglaltságba ütköző hívás sorba áll és vár', tema: 14, is: 'Ez a várakozásos rendszer modellje (pl. operátoros sor); ott a kiszolgálók számának nagyobbnak kell lennie a forgalomnál.' },
      { text: 'Erlang-B egy kiszolgálóval: $P_B=A/(1+A)$', tema: 14, is: 'Ez a veszteséges rendszer egyetlen kiszolgálóval (pl. közös rádiós csatorna); itt 21 kiszolgáló van.' },
    ],
    why: 'A munkatársak a kiszolgálók, és akinek nem jut szabad munkatárs, az nem vár, a hívása elvész. Ez a veszteséges, Erlang-B modell: a forgalom, a kiszolgálószám és a blokkolás közül kettőből a harmadik kikereshető.',
    jel: [['P_B', 'blokkolási valószínűség [–]'], ['A', 'felajánlott forgalom [Erl]']],
    source: '2009.12.15. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_107', tema: 14, kind: 'lépés',
    chain: { id: 'LA_02', part: 2, title: 'Ügyfélszolgálat: N-ből a forgalom' },
    q: 'Most a kiszolgálók száma adott, és a hívásintenzitás a kérdés. Mit keresel a táblázatban?',
    correct: 'A $21$-es sorban a $0{,}1\\,\\%$-hoz tartozó forgalmat',
    wrong: [
      { text: 'A legkisebb vonalszámot, amelynél a blokkolás a korlát alatt van', tema: 14, is: 'Ez a méretezés iránya: akkor kell, ha a forgalom adott és a kiszolgálók száma a kérdés (ennek a feladatnak egy későbbi kérdésében is).' },
      { text: 'A $21$-es sorban az ismert forgalomhoz tartozó blokkolást', tema: 14, is: 'Így kapod a blokkolást, ha a kiszolgálók száma és a forgalom is adott (pl. forgalomnövekedés után ellenőrzéshez).' },
    ],
    why: `Ez a fordított irány: ismert a kiszolgálók száma és a blokkolás, a táblázat ebből a még megengedhető felajánlott forgalmat adja. A hívásintenzitás ebből jön a következő lépésben.

**Így néz ki az Erlang-B táblázat (részlet).** Soronként a kiszolgálók száma ($N$), oszloponként a blokkolási korlát ($P_B$), a cellában a legnagyobb forgalom ($A$, Erl), amit az $N$ kiszolgáló még a korláton belül elvisz:

| $N$ | $0{,}1\\,\\%$ | $1\\,\\%$ | $2\\,\\%$ |
|---|---|---|---|
| 20 | 9,41 | 12,03 | 13,18 |
| **21** | **10,11** | 12,84 | 14,04 |
| 22 | 10,81 | 13,65 | 14,90 |

**Leolvasás ebben a feladatban:** itt nem lépkedsz a sorok között. Rögtön a $21$-es sorba mész, és a $0{,}1\\,\\%$-os oszlopban kiolvasod: $A\\approx10{,}1\\,\\mathrm{Erl}$. Ennél több forgalomnál a $21$ munkatárs már $0{,}1\\,\\%$-nál többet utasítana el.`,
    jel: [['N', 'kiszolgálók (munkatársak) száma [db]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'megengedett blokkolási valószínűség (korlát) [–]']],
    source: '2009.12.15. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_108', tema: 14, kind: 'lépés',
    chain: { id: 'LA_02', part: 3, title: 'Ügyfélszolgálat: N-ből a forgalom' },
    q: 'Megvan a megengedett forgalom, és ismert az átlagos beszélgetési idő. Hogyan kapod a hívásintenzitást?',
    correct: 'Átrendezem: $\\lambda=A/h$',
    wrong: [
      { text: 'Paramétert számolok: $\\mu=1/h$', tema: 14, is: 'Ez az exponenciális tartási idő paramétere (a lezárási intenzitás); a díjszámítós feladatokban kell.' },
      { text: 'Kihasználtságot számolok: $a=\\dfrac AN(1-P_B)$', tema: 14, is: 'Ez egy munkatárs átlagos foglaltsága, a feladat következő lépése.' },
    ],
    why: 'A forgalom definíciója $A=\\lambda h$: időegységenként érkező hívások száma szorozva egy hívás hosszával. Ha $A$ és $h$ ismert, $\\lambda$-ra rendezed. Az időegységet tartsd: $h$ percben adott, akkor $\\lambda$ hívás/perc lesz.',
    jel: [['\\lambda', 'hívásintenzitás [hívás/perc]'], ['A', 'felajánlott forgalom [Erl]'], ['h', 'átlagos tartási (beszélgetési) idő [perc]'], ['\\mu', 'a tartási idő eloszlásának paramétere (lezárási intenzitás), $1/h$ [1/perc]'], ['a', 'egy munkatárs átlagos foglaltsága [–]'], ['N', 'munkatársak (kiszolgálók) száma [fő]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: '2009.12.15. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_109', tema: 14, kind: 'képlet',
    chain: { id: 'LA_02', part: 4, title: 'Ügyfélszolgálat: N-ből a forgalom' },
    q: 'Melyik képlettel kapod egy munkatárs átlagos foglaltságát?',
    correct: 'Lebonyolított forgalom egy főre: $\\dfrac{A(1-P_B)}{N}$',
    wrong: [
      { text: 'Összes lebonyolított forgalom: $A(1-P_B)$', tema: 14, is: 'Ez az egyszerre beszélő munkatársak átlagos száma az egész ügyfélszolgálaton, még nem egy főre.' },
      { text: 'Blokkolás, zárt alak: $\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$', tema: 14, is: 'Ez az Erlang-B képlet: a táblázat helyett ebből számolható a blokkolás.' },
    ],
    why: 'A munkatársak csak a kiszolgált hívásokkal foglalkoznak, a blokkolt hívás senkit sem foglal. Ezért $A$ helyett az $A(1-P_B)$ lebonyolított forgalmat osztod el az $N$ munkatárs között.',
    pelda: '$N=21$, $P_B=0{,}001$, a táblázatból $A\\approx10{,}1\\,\\mathrm{Erl}$: $\\dfrac{10{,}1\\cdot(1-0{,}001)}{21}\\approx0{,}48$, azaz kb. $48\\,\\%$.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség [–]'], ['N', 'munkatársak (kiszolgálók) száma [fő]'], ['k', 'futó index: a foglalt kiszolgálók száma, $0\\ldots N$ [db]']],
    source: '2009.12.15. elővizsga, 4. feladat (app)',
  },
  {
    id: 'kv14_110', tema: 14, kind: 'összefüggés',
    chain: { id: 'LA_02', part: 5, title: 'Ügyfélszolgálat: N-ből a forgalom' },
    q: 'Bekapcsolnak egy $12\\,\\mathrm{s}$-os automatikus tájékoztatót, mielőtt a hívás munkatárshoz jut. Mit okoz ez?',
    correct: 'Csak a vonalakat foglalja tovább, a munkatársak száma marad',
    wrong: [
      { text: 'A $20\\,\\%$-kal nagyobb hívásintenzitáshoz több munkatárs kell', tema: 14, is: 'Ez ugyanennek a vizsgafeladatnak egy másik kérdése: ott a hívásintenzitás nő, ezért a munkatársak forgalma is.' },
      { text: 'A szigorúbb, $0{,}05\\,\\%$-os blokkoláshoz egy új munkatárs kell', tema: 14, is: 'Ez ugyanennek a vizsgafeladatnak egy másik kérdése: a kisebb blokkolási korláthoz eggyel több kiszolgáló kell.' },
    ],
    why: 'A tájékoztatót automata játssza le, mielőtt a hívás munkatárshoz kerül. A munkatárs felé menő forgalom ($\\lambda$ és a munkatársnál töltött idő) nem változik. A $12\\,\\mathrm{s}$-ot csak a bejövő vonalak tartási idejéhez adod hozzá.',
    jel: [['\\lambda', 'hívásintenzitás [hívás/perc]']],
    source: '2009.12.15. elővizsga, 4. feladat f) (app)',
  },

  // ───────────── LA_03: Kis rendszer kézzel (autókölcsönző) ─────────────
  {
    id: 'kv14_111', tema: 14, kind: 'lépés',
    chain: { id: 'LA_03', part: 1, title: 'Autókölcsönző: kézi Erlang-B' },
    q: 'Egy kölcsönzőnek $2$ autója van, naponta átlagosan $4$ ügyfél jön, egy bérlés átlagosan $1{,}5$ napig tart, akinek nem jut autó, elmegy. Mivel kezdesz?',
    correct: 'A forgalom, mindkét adat napban: $A=\\lambda h$',
    wrong: [
      { text: 'Az elutasítás valószínűsége: $P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$', tema: 14, is: 'Ez a következő lépés: az elutasítás valószínűségéhez már kell a forgalom.' },
      { text: 'A kint lévő autók átlagos száma: $Y=A(1-P_B)$', tema: 14, is: 'Ez egy későbbi lépés, a lebonyolított forgalom; ehhez a forgalom és a blokkolás is kell.' },
    ],
    why: 'Itt is a felajánlott forgalom az első lépés: ügyfél/nap szorozva nappal, $A=4\\cdot1{,}5=6\\,\\mathrm{Erl}$. Az autók a kiszolgálók ($2$ db), az elmenő ügyfél a blokkolt hívás.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'érkezési intenzitás [ügyfél/nap]'], ['h', 'átlagos bérlési (tartási) idő [nap]'], ['P_B', 'elutasítási (blokkolási) valószínűség [–]'], ['N', 'autók (kiszolgálók) száma [db]'], ['k', 'futó index: a foglalt autók száma, $0\\ldots N$ [db]'], ['Y', 'lebonyolított forgalom: a kint lévő autók átlagos száma [Erl]']],
    source: 'kártya K099',
  },
  {
    id: 'kv14_112', tema: 14, kind: 'lépés',
    chain: { id: 'LA_03', part: 2, title: 'Autókölcsönző: kézi Erlang-B' },
    q: 'Az elutasítás valószínűségét kérdezik, és nincs táblázat. Hogyan számolsz két autóra?',
    correct: 'Az Erlang-B zárt alakjával: $\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$',
    wrong: [
      { text: 'Az egy kiszolgálós alakkal: $\\dfrac{A}{1+A}$', tema: 14, is: 'Ez az Erlang-B képlet $N=1$-re; itt két kiszolgáló (autó) van.' },
      { text: 'Az exponenciális tartási idővel: $e^{-t/h}$', tema: 14, is: 'Ez annak valószínűsége, hogy egy bérlés (hívás) $t$-nél tovább tart.' },
    ],
    why: 'A számláló annak súlya, hogy mind az $N$ kiszolgáló foglalt, a nevező az összes lehetséges állapot ($0\\ldots N$ foglalt) súlyának összege. Kis $N$-re fejben is kiszámolható, pl. $N=2$, $A=6$ esetén $\\dfrac{18}{1+6+18}=0{,}72$.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók (autók) száma [db]'], ['k', 'futó index: a foglalt kiszolgálók száma, $0\\ldots N$ [db]'], ['t', 'a vizsgált időtartam [nap]'], ['h', 'átlagos bérlési (tartási) idő [nap]']],
    source: 'kártya K100',
  },
  {
    id: 'kv14_113', tema: 14, kind: 'fogalom',
    chain: { id: 'LA_03', part: 3, title: 'Autókölcsönző: kézi Erlang-B' },
    q: 'Melyik mennyiség adja, átlagosan hány autó van kint?',
    correct: 'A lebonyolított forgalom: $Y=A(1-P_B)$',
    wrong: [
      { text: 'A felajánlott forgalom: $A=\\lambda h$', tema: 14, is: 'Ez az összes igény, az elutasított ügyfelekkel együtt; ennyi autó lenne kint, ha senkit sem utasítanánk el.' },
      { text: 'Egy autó kihasználtsága: $a=\\dfrac AN(1-P_B)$', tema: 14, is: 'Ez az egy autóra jutó rész: a kint lévő autók átlagos számának $N$-ed része.' },
    ],
    why: 'A kint lévő autók átlagos száma a ténylegesen kiszolgált forgalom: a felajánlottból csak az $1-P_B$ rész jut autóhoz. Itt az előző lépés $P_B=0{,}72$-jével $6\\cdot(1-0{,}72)=1{,}68$, jóval kevesebb a felajánlott $6\\,\\mathrm{Erl}$-nél.',
    jel: [['Y', 'lebonyolított forgalom: átlagosan egyszerre foglalt kiszolgálók [Erl]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási (elutasítási) valószínűség [–]'], ['\\lambda', 'érkezési intenzitás [ügyfél/nap]'], ['h', 'átlagos bérlési idő [nap]'], ['a', 'egy autó kihasználtsága [–]'], ['N', 'autók (kiszolgálók) száma [db]']],
    source: 'kártya K101, K109',
  },
  {
    id: 'kv14_114', tema: 14, kind: 'lépés',
    chain: { id: 'LA_03', part: 4, title: 'Autókölcsönző: kézi Erlang-B' },
    q: 'Adott a napi bérleti díj és az autónkénti fenntartási költség, a hasznot kérdezik. Mire figyelsz?',
    correct: 'Bevétel csak a kint lévő autókból, költség minden autóra',
    wrong: [
      { text: 'Az érkezés és a bérlési idő azonos időegységben legyen', tema: 14, is: 'Erre a feladat elején, a forgalom kiszámításakor kell figyelni.' },
      { text: 'Akinek nem jut autó, nem vár: veszteséges rendszer', tema: 14, is: 'Ez a modellválasztás (Erlang-B): ebből tudod, hogy a blokkolás a kérdés, nem a várakozás.' },
    ],
    why: 'A bevétel a lebonyolított forgalomtól függ ($1{,}68$ autó/nap szorozva a napi díjjal), a fenntartás viszont az álló autóra is jár ($2$ autó). Haszon = bevétel − költség.',
    source: 'kártya K102',
  },

  // ───────────── LA_04: Cellás kapacitás, klaszter és terület ─────────────
  {
    id: 'kv12_101', tema: 12, kind: 'lépés',
    chain: { id: 'LA_04', part: 1, title: 'GSM-kapacitás: vivő, klaszter, terület' },
    q: 'Mivel kezdesz, ha azt keresed, hány beszélgetés lehet egyszerre a városban?',
    feladat: 'Egy GSM 900-as hálózat $525$ cellával fedi le a várost, a klaszterméret $N=12$.',
    correct: 'A vivőszámmal: sáv / vivőtávolság, mínusz védősáv',
    wrong: [
      { text: 'A társcsatornás távolsággal: $D=R\\sqrt{3N}$', tema: 12, is: 'Ez az azonos vivőt használó cellák távolsága; a zavarhoz kell, a kapacitáshoz nem.' },
      { text: 'A cellánkénti csatornaszámmal: $\\lfloor K\\cdot8/N\\rfloor$', tema: 12, is: 'Ez egy cella átlagos csatornaszáma; ehhez előbb kell a vivőszám.' },
    ],
    why: 'Minden cellás kapacitásfeladat a vivőszámból indul: $25\\,\\mathrm{MHz}/200\\,\\mathrm{kHz}=125$, ebből egy a védősáv, így $124$ vivő marad. Ez fejből tudandó adat.',
    jel: [['N', 'klaszterméret: egy klaszter celláinak száma [db]'], ['D', 'társcsatornás távolság [m]'], ['R', 'cellasugár [m]'], ['K', 'vivők száma [db]']],
    source: 'kártya K082, K083',
  },
  {
    id: 'kv12_102', tema: 12, kind: 'lépés',
    chain: { id: 'LA_04', part: 2, title: 'GSM-kapacitás: vivő, klaszter, terület' },
    q: 'Megvan a vivők száma, $K$. Hány beszélgetés fér egy klaszterbe?',
    correct: '$K\\cdot 8$, a klaszterméret nem kell hozzá',
    wrong: [
      { text: '$\\lfloor K\\cdot8/N\\rfloor$ beszélgetés egy cellában', tema: 12, is: 'Ez egy cella átlagos csatornaszáma: a klaszter kapacitását osztod szét az $N$ cella között.' },
      { text: '$K/3$ vivő egy szolgáltatónál', tema: 12, is: 'Ez a szolgáltatónkénti vivőszám, ha három szolgáltató egyenlően osztozik.' },
    ],
    why: 'A klaszterben minden vivő pontosan egyszer szerepel, akárhány cellára osztják. Minden vivő $8$ időrést, azaz $8$ beszédcsatornát visz, így a klaszter kapacitása $124\\cdot8=992$, a klaszterméret ezt nem befolyásolja.',
    jel: [['K', 'vivők száma: $200\\,\\mathrm{kHz}$-es frekvenciapárok, GSM 900-ban $124$ [db]'], ['N', 'klaszterméret [db cella]']],
    source: 'kártya K083',
  },
  {
    id: 'kv12_103', tema: 12, kind: 'lépés',
    chain: { id: 'LA_04', part: 3, title: 'GSM-kapacitás: vivő, klaszter, terület' },
    q: 'Mire használod a következő lépésben a klaszterméretet ($N=12$)?',
    correct: 'A városi klaszterek számához: cellák / $N$',
    wrong: [
      { text: 'A társcsatornás távolsághoz: $D=R\\sqrt{3N}$', tema: 12, is: 'Ez az azonos vivőt használó cellák távolsága, a társcsatornás zavar becsléséhez kell.' },
      { text: 'A zavaró cellák számához: első gyűrűben $6$', tema: 12, is: 'Hatszögrácson az első gyűrűben $6$ azonos vivős cella zavar; $120^\\circ$-os szektorálással csak $2$.' },
    ],
    why: 'Az $N$ azt adja meg, hány cella alkot egy klasztert, így a cellák számából a klaszterek száma jön ki: $525/12=43{,}75$. Ha csak teljes klasztert számolsz, $43$; írd le, melyiket választod.',
    jel: [['N', 'klaszterméret: egy klaszter celláinak száma [db]'], ['D', 'társcsatornás távolság [m]'], ['R', 'cellasugár [m]']],
    source: 'kártya K082',
  },
  {
    id: 'kv12_104', tema: 12, kind: 'összefüggés',
    chain: { id: 'LA_04', part: 4, title: 'GSM-kapacitás: vivő, klaszter, terület' },
    q: 'Hogyan kapod a város összes egyidejű beszélgetését?',
    correct: '$C_{\\text{város}}=\\dfrac{N_c}{N}\\cdot 8K$: klaszterek száma × klaszterkapacitás',
    wrong: [
      { text: 'Cellánkénti átlag: $\\lfloor K\\cdot8/N\\rfloor$ csatorna', tema: 12, is: 'Ez egy cella átlagos csatornaszáma; a város összeséhez még a cellák számával kellene szorozni.' },
      { text: 'Lebonyolított forgalom: $A(1-P_B)$', tema: 14, is: 'Ez az átlagosan egyszerre folyó hívások száma, ha a forgalom és a blokkolás ismert (14. téma).' },
    ],
    why: 'Minden klaszter újra felhasználja mind a $K$ vivőt, és minden vivő $8$ időrést visz, így egy klaszter kapacitása $8K$. Ez annyiszor jön, ahány klaszter van ($N_c/N$).\n\n**Behelyettesítés:** $N_c=525$, $N=12$, $K=124$:\n$$C_{\\text{város}}=\\frac{525}{12}\\cdot8\\cdot124=43{,}75\\cdot992=43\\,400$$\nEz felső becslés, mert cellánként néhány időrést a vezérlőcsatornák (BCCH stb.) foglalnak.',
    jel: [['C_{\\text{város}}', 'a város egyidejű beszélgetéseinek maximális száma [db]'], ['N_c', 'a város celláinak száma, itt $525$ [db]'], ['K', 'vivők száma, GSM 900-ban $124$ [db]'], ['N', 'klaszterméret, itt $12$ [db cella]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: 'kártya K083',
  },

  // ───────────── LA_05: Szolgáltatónkénti cellakapacitás, egész vivők ─────────────
  {
    id: 'kv12_105', tema: 12, kind: 'lépés',
    chain: { id: 'LA_05', part: 1, title: 'Cellánként egész vivők' },
    q: 'Mit osztasz szét először, ha azt keresed, egy cellában hány beszélgetés lehet egy szolgáltatónál?',
    feladat: 'A GSM 900 $124$ vivőjén három szolgáltató osztozik egyenlően, a klaszter $12$ cellás.',
    correct: 'A vivőket a szolgáltatók között: $K_\\text{szolg}=K/3$',
    wrong: [
      { text: 'A klaszter vivőit a cellák között: $K/N$', tema: 12, is: 'Ez egyetlen szolgáltatónál a cellánkénti vivőszám; itt ez a második lépés, a szolgáltató saját vivőivel.' },
      { text: 'A cellákat klaszterekbe: cellák / $N$', tema: 12, is: 'Ez a klaszterek száma: a város összes beszélgetéséhez kell, egy cella kapacitásához nem.' },
    ],
    why: 'Egy szolgáltató csak a saját vivőit oszthatja ki a celláira, ezért előbb azt kell tudni, hány vivő az övé: $124/3\\approx41$ (az egyik kidolgozott példa egész vivőkkel számol: $40+40+40+4$).',
    jel: [['K_\\text{szolg}', 'egy szolgáltató vivőinek száma [db]'], ['K', 'a sáv összes vivője, GSM 900-ban $124$ [db]'], ['N', 'klaszterméret [db cella]']],
    source: 'kártya K084',
  },
  {
    id: 'kv12_106', tema: 12, kind: 'lépés',
    chain: { id: 'LA_05', part: 2, title: 'Cellánként egész vivők' },
    q: 'Megvan a szolgáltató vivőszáma. Mi a következő lépés?',
    correct: 'A klaszter $N$ cellája között osztom szét: $K_\\text{szolg}/N$',
    wrong: [
      { text: 'A cellák számát osztom $N$-nel: klaszterek száma', tema: 12, is: 'Ez a városi összkapacitás lépése; egy cella kapacitásához nem kell.' },
      { text: 'Erlang-B-vel blokkolást számolok a cella csatornáira', tema: 14, is: 'Ez a forgalmi méretezés (14. téma): csak akkor jön, ha a cellához hívásforgalom is adott.' },
    ],
    why: 'A klaszterben minden vivő egyetlen cellához kerül. Egy cellára így átlagosan a szolgáltató vivőinek $N$-ed része jut: kb. $41/12\\approx3{,}4$.',
    jel: [['N', 'klaszterméret [db]'], ['K_\\text{szolg}', 'egy szolgáltató vivőinek száma [db]']],
    source: 'kártya K084',
  },
  {
    id: 'kv12_107', tema: 12, kind: 'lépés',
    chain: { id: 'LA_05', part: 3, title: 'Cellánként egész vivők' },
    q: 'Az osztás nem egész (kb. $3{,}44$ vivő/cella). Mire figyelsz, ha azt kérdezik, mit kap egy cella?',
    correct: 'Egy cella egész vivőt kap: $3$ vagy $4$',
    wrong: [
      { text: 'Továbbszámoláshoz az átlagot lefelé kerekítem', tema: 12, is: 'Ez a továbbszámolás szabálya: ha a cella csatornaszámával Erlang-B-vel számolsz tovább, az átlag kell.' },
      { text: 'A klaszterek számát felfelé kerekítem a lefedéshez', tema: 12, is: 'Ez a városi lefedés kerekítése: a töredék klaszterhez is kell bázisállomás.' },
    ],
    why: 'Időréseket nem lehet cellák között szétosztani, a $8$ időrés a vivővel együtt megy. Ezért egy cella $3$ vagy $4$ vivőt, azaz $24$ vagy $32$ beszédcsatornát kap, az átlag kb. $3{,}44\\cdot8=27{,}6$.',
    source: 'kártya K084',
  },
  {
    id: 'kv12_108', tema: 12, kind: 'összefüggés',
    chain: { id: 'LA_05', part: 4, title: 'Cellánként egész vivők' },
    q: 'Mi a nagyobb klaszterméret ára és haszna?',
    correct: 'Kevesebb vivő jut egy cellára, de kisebb a társcsatornás zavar',
    wrong: [
      { text: 'Kevesebb zavaró cella, de cellánként három irányított antenna kell', tema: 12, is: 'Ez a $120^\\circ$-os szektorálás: $6$ helyett $2$ zavaró társcsatornás cella, így kisebb klaszter is elég.' },
      { text: 'Kisebb sávigény, de nagyobb késleltetés', tema: 13, is: 'Ez a VoIP kompromisszuma (13. téma): több szegmens egy csomagban.' },
    ],
    why: 'Nagyobb $N$-nél a vivők több cellára oszlanak, ezért egy cellára kevesebb jut. Az azonos vivőt használó cellák viszont távolabb kerülnek ($D=R\\sqrt{3N}$), így kisebb a társcsatornás zavar.',
    jel: [['N', 'klaszterméret [db]'], ['D', 'társcsatornás távolság [km]'], ['R', 'cellasugár [km]']],
    source: 'kártya K084, K089',
  },
  {
    id: 'kv12_117', tema: 12, kind: 'lépés',
    chain: { id: 'LA_05', part: 5, title: 'Cellánként egész vivők' },
    q: 'Ha a cella csatornaszámával tovább kell számolni (pl. Erlang-B-vel a hívásszámot), melyik értéket használod?',
    correct: 'Az átlagot, lefelé kerekítve: $\\left\\lfloor\\dfrac{K_\\text{szolg}\\cdot8}{N}\\right\\rfloor$',
    wrong: [
      { text: 'Az egész vivős értéket: $3$ vagy $4$ vivő', tema: 12, is: 'Ez a „mit kap egy cella?” kérdésre a válasz, egy korábbi lépésben.' },
      { text: 'A klaszter kapacitását: $K\\cdot8$', tema: 12, is: 'Ez egy klaszter összes beszélgetése: a városi összkapacitáshoz kell.' },
    ],
    why: 'Így számol a GSM-cella óránkénti hívásszámáról szóló vizsgafeladat is: $\\lfloor124\\cdot8/12\\rfloor=82$ csatorna, holott a valóságban $124=4\\cdot11+8\\cdot10$ miatt 4 cella 11 vivőt (88 csatorna), 8 cella 10 vivőt (80 csatorna) kap. Továbbszámoláshoz az átlag kell, a „mit kap egy cella?” kérdésre az egész vivős válasz.',
    jel: [['K_\\text{szolg}', 'a szolgáltató vivőinek száma [db]'], ['N', 'klaszterméret [db]'], ['K', 'a sáv összes vivője [db]']],
    source: '2014.12.15. elővizsga, 9. feladat; kártya K084; TMIT P.9.3',
  },

  // ───────────── LA_06: Barangoló hívása (HLR, MSRN, handover) ─────────────
  {
    id: 'kv12_109', tema: 12, kind: 'lépés',
    chain: { id: 'LA_06', part: 1, title: 'Hívás barangoló előfizetőnek' },
    q: 'MS-A1 és MS-A2 is az $\\alpha$ előfizetője. MS-A1 otthon van, MS-A2 a $\\beta$ hálózatban barangol. MS-A1 felhívja MS-A2-t. Mivel kezdesz?',
    correct: 'Felírom, ki kinek az előfizetője, és most hol van',
    wrong: [
      { text: 'Megkeresem a hívott honos HLR-jét', tema: 12, is: 'Ez a következő lépés; ehhez előbb tudni kell, ki melyik hálózatban honos.' },
      { text: 'A látogatott VLR-től barangolási számot kérek', tema: 12, is: 'Ez egy későbbi lépés (MSRN); a HLR kéri, miután tudja, melyik VLR alatt van a hívott.' },
    ],
    why: 'A HLR a honos hálózathoz, a BTS, BSC, MSC és VLR a tartózkodási helyhez tartozik. Ha nem írod fel egy kis táblázatba, ki kinek az előfizetője és hol van most, ezeket könnyű összekeverni.',
    jel: [['\\alpha', 'a két előfizető honos hálózata'], ['\\beta', 'a látogatott hálózat, ahol MS-A2 barangol']],
    source: '2014.12.15. elővizsga, 8. feladat (app)',
  },
  {
    id: 'kv12_110', tema: 12, kind: 'lépés',
    chain: { id: 'LA_06', part: 2, title: 'Hívás barangoló előfizetőnek' },
    q: 'Melyik adatbázist kérdezi le elsőként a hívó fél MSC-je a hívás felépítésekor?',
    correct: 'A hívott honos HLR-jét, itt az $\\alpha$-HLR-t',
    wrong: [
      { text: 'A hívott látogatott VLR-jét, itt a $\\beta$-VLR-t', tema: 12, is: 'Ez a következő lépés: a $\\beta$-VLR adja az MSRN-t, de őt a HLR kérdezi, nem a hívó MSC.' },
      { text: 'A látogatott hálózat EIR-jét, itt a $\\beta$-EIR-t', tema: 12, is: 'Ez a készülék (IMEI) ellenőrzése: az EIR-t a mobilt éppen kiszolgáló MSC kérdezi.' },
    ],
    why: 'Csak a hívott honos HLR-je tudja az MSISDN–IMSI összerendelést és azt, melyik VLR alatt van a mobil. A hívó helye nem számít: mindig a hívott fél honos HLR-jét kérdezik.',
    jel: [['\\alpha', 'MS-A1 és MS-A2 honos hálózata'], ['\\beta', 'a látogatott hálózat, ahol MS-A2 barangol']],
    source: 'kártya K085, K119',
  },
  {
    id: 'kv12_111', tema: 12, kind: 'fogalom',
    chain: { id: 'LA_06', part: 3, title: 'Hívás barangoló előfizetőnek' },
    q: 'Az $\\alpha$-HLR tudja, hogy MS-A2 a $\\beta$-VLR alatt van. Mi alapján jut át a hívás a $\\beta$ hálózatba?',
    correct: 'A $\\beta$-VLR ideiglenes barangolási számot ad (MSRN)',
    wrong: [
      { text: 'Az $\\alpha$-HLR a hívószámból kikeresi az IMSI-t', tema: 12, is: 'Ez az előző lépés: a HLR az MSISDN-ből azonosítja az előfizetőt, és így tudja, melyik VLR alatt van.' },
      { text: 'A $\\beta$-MSC TMSI-vel kikeresi (pagingeli) a mobilt', tema: 12, is: 'Ez a következő lépés: a hívás már a $\\beta$-MSC-nél van, ott keresi meg a mobilt.' },
    ],
    why: 'A HLR a látogatott VLR-től kér MSRN-t, ezt kapja vissza a hívó MSC, és ez alapján irányítja a hívást a $\\beta$-MSC-hez. Ott paging keresi meg a mobilt.',
    jel: [['\\alpha', 'MS-A2 honos hálózata'], ['\\beta', 'a látogatott hálózat']],
    source: '2013.12.16. elővizsga, 8. feladat (app); kártya K119',
  },
  {
    id: 'kv12_112', tema: 12, kind: 'lépés',
    chain: { id: 'LA_06', part: 4, title: 'Hívás barangoló előfizetőnek' },
    q: 'MS-A2 beszélgetés közben cellát vált a $\\beta$ hálózatban. Mely elemek tudnak erről?',
    correct: '$\\beta$-BTS, $\\beta$-BSC, $\\beta$-MSC (handover)',
    wrong: [
      { text: '$\\beta$-VLR és $\\alpha$-HLR (helyzetfrissítés)', tema: 12, is: 'Ezek hívás nélkül, helyterület-váltáskor (LU) értesülnek; ha a mobil hívás közben mozgott, csak a hívás után.' },
      { text: '$\\alpha$-AuC (hitelesítés)', tema: 12, is: 'A honos AuC adja a hitelesítéshez a RAND–SRES párokat; ezt az eredeti vizsgafeladat egy másik kérdése kérdezi.' },
    ],
    why: 'Hívás közben handover van, ezt a látogatott hálózat rádiós része (BTS, BSC) és MSC-je intézi. A VLR és a HLR csak a hívás után, helyzetfrissítéskor értesül.',
    jel: [['\\alpha', 'MS-A2 honos hálózata'], ['\\beta', 'a látogatott hálózat']],
    source: 'kártya K086',
  },

  // ───────────── LA_07: Barangoló SMS-e és EIR ─────────────
  {
    id: 'kv12_113', tema: 12, kind: 'lépés',
    chain: { id: 'LA_07', part: 1, title: 'SMS és EIR barangoláskor' },
    q: 'A $\\beta$-ban barangoló MS-A2 ($\\alpha$-előfizető) SMS-t küld MS-A1-nek ($\\alpha$-előfizető, kikapcsolt telefon). Hova kerül az üzenet tárolásra?',
    correct: 'A küldő honos SMSC-jéhez, az $\\alpha$-SMSC-hez',
    wrong: [
      { text: 'A hívott honos HLR-jéhez, az $\\alpha$-HLR-hez', tema: 12, is: 'Hívásnál ide megy az első lekérdezés; SMS-nél az SMSC kérdezi később a címzett helyét.' },
      { text: 'A látogatott VLR-hez, a $\\beta$-VLR-hez', tema: 12, is: 'Ez ad MSRN-t, ha a barangolót hívják.' },
    ],
    why: 'Az SMS-t mindig a küldő honos SMSC-je fogadja, tárolja és kézbesíti, akárhol is van a küldő. A $\\beta$-MSC csak továbbítja oda.',
    jel: [['\\alpha', 'mindkét előfizető honos hálózata'], ['\\beta', 'a látogatott hálózat, ahol MS-A2 van']],
    source: 'kártya K087, K120',
  },
  {
    id: 'kv12_114', tema: 12, kind: 'lépés',
    chain: { id: 'LA_07', part: 2, title: 'SMS és EIR barangoláskor' },
    q: 'Kit kérdez meg ezután az SMSC?',
    correct: 'A címzett honos HLR-jét, hogy hol van a címzett',
    wrong: [
      { text: 'A címzett látogatott MSC-jét, hogy kézbesítsen', tema: 12, is: 'Ez a következő lépés (ForwardSM): miután a HLR megmondta, melyik MSC alatt van a címzett.' },
      { text: 'Az EIR-t, hogy a készülék nincs-e tiltva', tema: 12, is: 'Ez a készülék (IMEI) ellenőrzése; az EIR-t a mobilt kiszolgáló MSC kérdezi.' },
    ],
    why: 'A címzett helyét csak a címzett honos HLR-je tudja, ahogy a hívásnál is. Ezt a lekérdezést SRI4SM-nek hívják.',
    source: 'kártya K087, K120',
  },
  {
    id: 'kv12_115', tema: 12, kind: 'összefüggés',
    chain: { id: 'LA_07', part: 3, title: 'SMS és EIR barangoláskor' },
    q: 'MS-A1 telefonja ki van kapcsolva. Hol tárolódik az üzenet, és hol jegyzik fel, hogy üzenet vár?',
    correct: 'Az $\\alpha$-SMSC tárolja, az $\\alpha$-HLR jegyzi fel',
    wrong: [
      { text: 'A $\\beta$-VLR ad MSRN-t, az $\\alpha$-HLR kéri', tema: 12, is: 'Ez a barangoló hívott fél elérése hívásnál.' },
      { text: 'Az $\\alpha$-AuC adja a RAND-ot, a SIM számolja az SRES-t', tema: 12, is: 'Ez a hitelesítés: a SIM és az AuC a $K_i$-ből és a RAND-ból számolja az SRES-t (A3).' },
    ],
    why: 'Amikor MS-A1 bejelentkezik, a HLR értesíti az SMSC-t, és az újra megpróbálja a kézbesítést.',
    jel: [['\\alpha', 'mindkét előfizető honos hálózata'], ['\\beta', 'a látogatott hálózat'], ['K_i', 'a SIM (és az AuC) titkos kulcsa [bit]']],
    source: 'kártya K087',
  },
  {
    id: 'kv12_116', tema: 12, kind: 'lépés',
    chain: { id: 'LA_07', part: 4, title: 'SMS és EIR barangoláskor' },
    q: 'Hol ellenőrzik a barangoló MS-A2 készülékét (IMEI)?',
    correct: 'A $\\beta$-EIR-ben: a kiszolgáló MSC kérdezi',
    wrong: [
      { text: 'Az $\\alpha$-AuC-ban: ez a SIM hitelesítése', tema: 12, is: 'Az előfizetőt (SIM) a honos AuC hitelesíti; ez nem a készülék ellenőrzése.' },
      { text: 'Az $\\alpha$-HLR-ben: ez az előfizető helye', tema: 12, is: 'A honos HLR tudja, melyik VLR alatt van az előfizető; ezt kérdezik hívásnál és SMS-nél.' },
    ],
    why: 'A HLR-szabállyal ellentétben az EIR-t a kiszolgáló MSC kérdezi, és az a látogatott hálózaté. Az IMEI a készüléket azonosítja, nem az előfizetőt.',
    jel: [['\\beta', 'a látogatott hálózat, ahol MS-A2 van'], ['\\alpha', 'a honos hálózat']],
    source: 'kártya K128; 2014.12.15. elővizsga, 8. feladat (app)',
  },

  // ───────────── LA_08: VoIP sávigény ─────────────
  {
    id: 'kv13_101', tema: 13, kind: 'lépés',
    chain: { id: 'LA_08', part: 1, title: 'VoIP-sávigény' },
    q: 'A sávigény kiszámításához mivel kezdesz?',
    feladat: 'G.711 kodek: $10\\,\\mathrm{ms}$ alatt $80\\,\\mathrm{byte}$ beszédet ad; egy csomagba $2$ szegmens kerül, a fejrész $47\\,\\mathrm{byte}$.',
    correct: 'A csomagmérettel: $L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$',
    wrong: [
      { text: 'A sávigénnyel: $B_c=L_{cs}\\cdot r_{cs}$', tema: 13, is: 'Ez a feladat utolsó lépése: ehhez már kell a csomagméret és a csomagsebesség.' },
      { text: 'A kodek sebességével: $R_\\text{kodek}=L_{sz}\\cdot8/t_{sz}$', tema: 13, is: 'Ez a kodek saját bitsebessége, fejrész nélkül; a sávigényhez nem kell.' },
    ],
    why: 'Egy csomag $n$ szegmenst és egy fejrészt visz: $2\\cdot80+47=207\\,\\mathrm{byte}$. A méret byte-ban adott, a $\\cdot8$ váltja bitre.',
    jel: [['L_{cs}', 'egy csomag mérete [bit]'], ['n', 'szegmensek száma csomagonként [db]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['L_\\text{fej}', 'a csomag fejrésze (IP/UDP/RTP + 2. réteg) [byte]'], ['B_c', 'egy hívásirány sávigénye [bit/s]'], ['r_{cs}', 'csomagsebesség [csomag/s]'], ['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]']],
    source: 'kártya K095, K096',
  },
  {
    id: 'kv13_102', tema: 13, kind: 'képlet',
    chain: { id: 'LA_08', part: 2, title: 'VoIP-sávigény' },
    q: 'Hogyan kapod meg ezután, hány csomag megy másodpercenként?',
    correct: '$r_{cs}=\\dfrac{1}{n\\,t_{sz}}$',
    wrong: [
      { text: '$R_\\text{kodek}=\\dfrac{L_{sz}\\cdot 8}{t_{sz}}$', tema: 13, is: 'Ez a kodek bitsebessége: szegmensméret bitben osztva a szegmensidővel.' },
      { text: '$B_c=L_{cs}\\cdot r_{cs}$', tema: 13, is: 'Ez a sávigény, a feladat következő lépése.' },
    ],
    why: 'Egy csomag $n\\,t_{sz}$ ideig gyűjti a beszédet ($2\\cdot10=20\\,\\mathrm{ms}$), ezért ennyi időnként indul egy csomag: másodpercenként $1/(20\\,\\mathrm{ms})=50$.',
    jel: [['r_{cs}', 'csomagsebesség [csomag/s]'], ['n', 'szegmensek száma csomagonként [db]'], ['t_{sz}', 'szegmensidő: ennyi beszéd van egy szegmensben [s]'], ['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['B_c', 'egy hívásirány sávigénye [bit/s]'], ['L_{cs}', 'egy csomag mérete fejrésszel [bit]']],
    source: 'kártya K095',
  },
  {
    id: 'kv13_103', tema: 13, kind: 'képlet',
    chain: { id: 'LA_08', part: 3, title: 'VoIP-sávigény' },
    q: 'Megvan a csomagméret és a csomagsebesség. Melyik képlet adja egy hívásirány sávigényét?',
    correct: '$B_c=L_{cs}\\cdot r_{cs}$',
    wrong: [
      { text: '$R_\\text{kodek}=L_{sz}\\cdot8/t_{sz}$', tema: 13, is: 'Ez a kodek bitsebessége fejrész nélkül; kisebb a sávigénynél.' },
      { text: '$L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$', tema: 13, is: 'Ez a csomagméret, a feladat első lépése.' },
    ],
    why: 'Csomagonként $L_{cs}$ bit, másodpercenként $r_{cs}$ csomag: a szorzat bit/s. Ebben a fejrész is benne van, ezért több a kodek bitsebességénél ($207\\cdot8\\cdot50=82{,}8\\,\\mathrm{kbit/s}$ a $64\\,\\mathrm{kbit/s}$ helyett).',
    jel: [['B_c', 'egy hívásirány sávigénye [bit/s]'], ['L_{cs}', 'csomagméret [bit]'], ['r_{cs}', 'csomagsebesség [csomag/s]'], ['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]'], ['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['L_\\text{fej}', 'a csomag fejrésze (2. réteg, IP, UDP, RTP) [byte]']],
    source: 'kártya K093, K096',
  },
  {
    id: 'kv13_104', tema: 13, kind: 'lépés',
    chain: { id: 'LA_08', part: 4, title: 'VoIP-sávigény' },
    q: 'A feladat egy kétirányú hívás vagy több egyidejű hívás sávigényét kérdezi. Mire figyelsz?',
    correct: '$B_c$ csak egy irány: szorzok az irány- és a hívásszámmal',
    wrong: [
      { text: 'A fejrész byte-ban adott: bitre $8$-cal szorozva váltom', tema: 13, is: 'Erre a csomagméret számolásánál (a feladat első lépése) kell figyelni.' },
      { text: 'A kodek bitsebessége nem tartalmazza a fejrészt', tema: 13, is: 'Ezért nagyobb a sávigény a kodek bitsebességénél.' },
    ],
    why: 'A $B_c$ egyetlen hívásirány sávigénye. Egy beszélgetés két irányból áll, $k$ egyidejű hívás pedig $k$-szoros sávot igényel.',
    jel: [['B_c', 'egy hívásirány sávigénye [bit/s]'], ['k', 'egyidejű hívások száma [db]']],
    source: 'kártya K093–K096; saját',
  },
  {
    id: 'kv13_105', tema: 13, kind: 'összefüggés',
    chain: { id: 'LA_08', part: 5, title: 'VoIP-sávigény' },
    q: 'Mi történik, ha több szegmenst teszel egy csomagba?',
    correct: 'Kisebb sávigény, de nagyobb késleltetés',
    wrong: [
      { text: 'A szünetekben nem megy csomag, kb. $30$–$50\\,\\%$-kal kisebb sáv', tema: 13, is: 'Ez a VAD (hangaktivitás-érzékelés) hatása: a beszédszünetekben nem küld csomagot.' },
      { text: 'Kevesebb vivő jut egy cellára, de kisebb a zavar', tema: 12, is: 'Ez a nagyobb klaszterméret hatása a cellás tervezésben (12. téma).' },
    ],
    why: 'A fejrész ritkábban megy, ezért csökken a többlet, de a csomag $n\\,t_{sz}$ ideig vár a beszédre. Ezt a kompromisszumot a késleltetési korlát dönti el.',
    jel: [['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]']],
    source: 'kártya K094, K098',
  },

  // ───────────── LA_09: VoIP késleltetés-költségvetés ─────────────
  {
    id: 'kv13_106', tema: 13, kind: 'lépés',
    chain: { id: 'LA_09', part: 1, title: 'VoIP-késleltetés: hány szegmens?' },
    q: 'Mivel kezdesz, ha azt keresed, legfeljebb hány szegmens mehet egy csomagba?',
    feladat: 'G.729 kodek, $10\\,\\mathrm{ms}$-os szegmensidő; adott a kódolás, a továbbítás, a terjedés, a sorban állás és a dekódolás ideje. A teljes késleltetés $150\\,\\mathrm{ms}$ alatt maradjon.',
    correct: 'Felírom a teljes késleltetés összetevőit',
    wrong: [
      { text: 'Kiszámolom a csomagsebességet: $1/(n\\,t_{sz})$', tema: 13, is: 'Ez a sávigény-számítás lépése; itt a szegmensszám még ismeretlen, ezért csak a végén jön.' },
      { text: 'Kiszámolom a csomagméretet: $(n\\,L_{sz}+L_\\text{fej})\\cdot8$', tema: 13, is: 'Ez a sávigény-számítás első lépése; itt a szegmensszám kiszámolása után kell.' },
    ],
    why: 'Az ismeretlen szegmensszám a késleltetésben szerepel, ezért a késleltetés-költségvetéssel kezdesz: $t_\\text{össz}=n\\,t_{sz}+t_\\text{kódolás}+t_\\text{továbbítás}+t_\\text{terjedés}+t_\\text{sor}+t_\\text{dekódolás}$. Koma jelölésével ugyanez $\\delta=n\\,t_{sz}+p_d+T+\\tau+t_r+p_d$.',
    jel: [['t_\\text{össz}', 'a teljes egyirányú késleltetés [s]'], ['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]'], ['t_\\text{kódolás}', 'kódolási késleltetés [s]'], ['t_\\text{továbbítás}', 'a csomag kiküldése a vonalra (továbbítási idő) [s]'], ['t_\\text{terjedés}', 'terjedési késleltetés [s]'], ['t_\\text{sor}', 'sorban állás a routerekben [s]'], ['t_\\text{dekódolás}', 'dekódolási késleltetés [s]'], ['\\delta', 'a teljes egyirányú késleltetés Koma jelölésével [s]'], ['p_d', 'kódolási (és dekódolási) késleltetés Koma jelölésével [s]'], ['T', 'továbbítási idő Koma jelölésével [s]'], ['\\tau', 'terjedési késleltetés Koma jelölésével [s]'], ['t_r', 'sorban állás Koma jelölésével [s]'], ['L_{sz}', 'egy beszédszegmens mérete [byte]'], ['L_\\text{fej}', 'a csomag fejrésze (2. réteg, IP, UDP, RTP) [byte]']],
    source: 'kártya K098',
  },
  {
    id: 'kv13_107', tema: 13, kind: 'fogalom',
    chain: { id: 'LA_09', part: 2, title: 'VoIP-késleltetés: hány szegmens?' },
    q: 'A késleltetés összetevői közül melyik függ a csomagonkénti szegmensszámtól?',
    correct: 'A csomagolási késleltetés: $n\\,t_{sz}$',
    wrong: [
      { text: 'A terjedési késleltetés: $t_\\text{terjedés}$', tema: 13, is: 'Ez a távolságtól függ (itt $20\\,000\\,\\mathrm{km}$, $2\\cdot10^8\\,\\mathrm{m/s}$-mal $100\\,\\mathrm{ms}$), a csomag tartalmától független.' },
      { text: 'A sorban állási késleltetés: $t_\\text{sor}$', tema: 13, is: 'Ez a hálózat terhelésétől függ; a feladatban adott szám (itt $10\\,\\mathrm{ms}$).' },
    ],
    why: 'A küldő megvárja, amíg $n$ szegmens összegyűlik, ez $n\\,t_{sz}$ idő. A többi tag a feladatban adott szám, ezért az egyenlőtlenségben csak ez a tag tartalmazza $n$-et.',
    jel: [['n', 'szegmensek száma csomagonként [db]'], ['t_{sz}', 'szegmensidő [ms]'], ['t_\\text{terjedés}', 'terjedési késleltetés [s]'], ['t_\\text{sor}', 'sorban állás a routerekben [s]']],
    source: 'kártya K098',
  },
  {
    id: 'kv13_108', tema: 13, kind: 'lépés',
    chain: { id: 'LA_09', part: 3, title: 'VoIP-késleltetés: hány szegmens?' },
    q: 'Behelyettesítés után $120{,}4+10n<150$ adódik (ms-ban). Mi a következő lépés?',
    correct: '$n$-re rendezem, és lefelé kerekítek egészre',
    wrong: [
      { text: 'A kapott értékkel kiszámolom: $r_{cs}=1/(n\\,t_{sz})$', tema: 13, is: 'Ez a rendezés és kerekítés utáni lépés: az egész $n$-nel jön a csomagsebesség és a sávigény.' },
      { text: 'A vonalszámot felfelé kerekítem a korláthoz', tema: 14, is: 'Ez az Erlang-méretezés szabálya (14. téma): ott a több vonal csökkenti a blokkolást.' },
    ],
    why: '$10n<29{,}6$, tehát $n<2{,}96$; $n$ egész, ezért $n\\le2$. Felfelé kerekítve ($n=3$) már $150{,}4\\,\\mathrm{ms}$ lenne, túllépnénk a korlátot.',
    jel: [['n', 'szegmensek száma csomagonként [db]'], ['r_{cs}', 'csomagsebesség [csomag/s]'], ['t_{sz}', 'egy beszédszegmens hossza (szegmensidő) [s]']],
    source: 'kártya K098',
  },
  {
    id: 'kv13_109', tema: 13, kind: 'összefüggés',
    chain: { id: 'LA_09', part: 4, title: 'VoIP-késleltetés: hány szegmens?' },
    q: 'Megvan a legnagyobb megengedett szegmensszám. Mit jelent ez?',
    correct: 'A legkisebb sávigény, amely a késleltetési korlátot még tartja',
    wrong: [
      { text: 'A legnagyobb jitter, amelyet a de-jitter puffer még kiegyenlít', tema: 13, is: 'Ez a puffer mérete: legalább a jitter csúcstól csúcsig értéke, $D_{\\max}-D_{\\min}$.' },
      { text: 'A legnagyobb forgalom, amelyet a vonalak a korláton belül visznek', tema: 14, is: 'Ez a fordított Erlang-feladat eredménye: adott vonalszámhoz a megengedett forgalom.' },
    ],
    why: 'Nagyobb $n$ ritkább fejrészt, kisebb többletet ad, ezért a késleltetés által megengedett legnagyobb $n$-nel a legkisebb a sávigény: itt $n=2$-vel (G.729: $10\\,\\mathrm{byte}$ szegmensenként, $47\\,\\mathrm{byte}$ fej, $1/(2\\cdot10\\,\\mathrm{ms})=50$ csomag/s) $(2\\cdot10+47)\\cdot8\\cdot50=26{,}8\\,\\mathrm{kbit/s}$.',
    jel: [['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['D_{\\max}', 'a legnagyobb csomagkésleltetés [s]'], ['D_{\\min}', 'a legkisebb csomagkésleltetés [s]']],
    source: 'kártya K098',
  },

  // ───────────── LA_10: Szuperheterodin vevő ─────────────
  {
    id: 'kv11_101', tema: 11, kind: 'lépés',
    chain: { id: 'LA_10', part: 1, title: 'Szuperheterodin: LO és tükör' },
    q: 'Egy FM-vevő középfrekvenciája $10{,}7\\,\\mathrm{MHz}$, felső keverést használ, egy $97{,}6\\,\\mathrm{MHz}$-es adót vesz. Hol van a helyi oszcillátor?',
    correct: 'A vett adó fölött, egy középfrekvenciányira',
    wrong: [
      { text: 'A vett adótól két középfrekvenciányira', tema: 11, is: 'Ez a tükörfrekvencia helye, egy későbbi lépés: az oszcillátor túloldalán van.' },
      { text: 'Rögzített frekvencián, a vett sáv alatt', tema: 11, is: 'Ez a műholdas LNB: egyetlen, állandó oszcillátorral (pl. $9{,}7\\,\\mathrm{GHz}$) alsó keveréssel keveri le az egész sávot.' },
    ],
    why: 'Felső keverés: $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}=97{,}6+10{,}7=108{,}3\\,\\mathrm{MHz}$. Rajzolj frekvenciatengelyt, és jelöld rá az adót és az oszcillátort.',
    jel: [['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [MHz]'], ['f_\\mathrm{be}', 'a vett adó frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]']],
    source: '2013.12.16. elővizsga, 5. feladat (app); kártya K073',
  },
  {
    id: 'kv11_102', tema: 11, kind: 'fogalom',
    chain: { id: 'LA_10', part: 2, title: 'Szuperheterodin: LO és tükör' },
    q: 'Mi a középfrekvenciás szűrő feladata a keverő után?',
    correct: 'Csak az $f_\\mathrm{LO}-f_\\mathrm{be}=f_\\mathrm{KF}$ különbségi terméket engedi át',
    wrong: [
      { text: 'A keverő előtt kiszűri a tükörfrekvenciás adót', tema: 11, is: 'Ez a bemeneti (keverő előtti) sáváteresztő szűrő feladata; erről egy későbbi lépés szól.' },
      { text: 'A demodulátor előtt levágja az amplitúdóingadozást', tema: 7, is: 'Ez az FM-demodulátor amplitúdóhatárolója (7. téma).' },
    ],
    why: 'A keverő az oszcillátor és a vett jel különbségét és összegét is előállítja. A középfrekvencia rögzített, az oszcillátort hangolják úgy, hogy a különbség mindig $f_\\mathrm{KF}$ legyen; így a szelektív szűrést mindig ugyanazon a frekvencián végzik.',
    jel: [['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [MHz]'], ['f_\\mathrm{be}', 'a vett adó frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]']],
    source: 'kártya K073',
  },
  {
    id: 'kv11_103', tema: 11, kind: 'képlet',
    chain: { id: 'LA_10', part: 3, title: 'Szuperheterodin: LO és tükör' },
    q: 'Hol van a tükörfrekvencia felső keverésnél?',
    correct: '$f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f_\\mathrm{be}+2f_\\mathrm{KF}$',
    wrong: [
      { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$', tema: 11, is: 'Ez a helyi oszcillátor frekvenciája felső keverésnél, a feladat első lépése.' },
      { text: '$k_o=\\dfrac{f_{o,\\max}}{f_{o,\\min}}$', tema: 11, is: 'Ez az oszcillátor hangolási aránya; ez dönt a felső és az alsó keverés között (a feladat utolsó lépése).' },
    ],
    why: 'A tükör az oszcillátor másik oldalán van, onnan is $f_\\mathrm{KF}$ különbség jön ki, ezért a vett adótól $2f_\\mathrm{KF}$-re esik: $97{,}6+21{,}4=119\\,\\mathrm{MHz}$.',
    jel: [['f_t', 'tükörfrekvencia [MHz]'], ['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]'], ['f_\\mathrm{be}', 'a vett adó frekvenciája [MHz]'], ['f_{o,\\max}', 'az oszcillátor legnagyobb frekvenciája (hangolási tartomány) [MHz]'], ['f_{o,\\min}', 'az oszcillátor legkisebb frekvenciája [MHz]'], ['k_o', 'az oszcillátor hangolási aránya [–]']],
    source: 'kártya K074',
  },
  {
    id: 'kv11_104', tema: 11, kind: 'összefüggés',
    chain: { id: 'LA_10', part: 4, title: 'Szuperheterodin: LO és tükör' },
    q: 'Mi a baj a tükörfrekvenciával, és mi védi ellene a vevőt?',
    correct: 'Az ott szóló adót is halljuk; keverő előtti szűrő kell',
    wrong: [
      { text: 'Az oszcillátort túl széles arányban kell hangolni; felső keverés kell', tema: 11, is: 'Ez a hangolási arány problémája széles sávú vevőnél (a következő lépés).' },
      { text: 'A két sztereó csatorna felcserélődik; a segédvivő fázisát kell tartani', tema: 11, is: 'Ez az FM-sztereó dekóder hibája, ha a $38\\,\\mathrm{kHz}$-es segédvivő $180^\\circ$-kal elcsúszik.' },
    ],
    why: 'A keverő a tükörből is $f_\\mathrm{KF}$-et csinál, utána már nem választható szét a hasznos jeltől. Ezért a keverő előtt sáváteresztő (bemeneti) szűrő vágja le.',
    jel: [['f_\\mathrm{KF}', 'középfrekvencia [MHz]']],
    source: 'kártya K074',
  },
  {
    id: 'kv11_105', tema: 11, kind: 'összefüggés',
    chain: { id: 'LA_10', part: 5, title: 'Szuperheterodin: LO és tükör' },
    q: 'Széles sávú vevőnél mi dönti el, hogy a felső vagy az alsó keverés a jobb?',
    correct: 'Az oszcillátor hangolási aránya: $f_{o,\\max}/f_{o,\\min}$',
    wrong: [
      { text: 'A tükör távolsága a vett adótól: $2f_\\mathrm{KF}$', tema: 11, is: 'Ez mindkét keverésnél ugyanannyi, ezért nem dönt közöttük; a bemeneti szűrő méretezéséhez kell.' },
      { text: 'A szabványos középfrekvencia: FM-ben $10{,}7\\,\\mathrm{MHz}$', tema: 11, is: 'Ez az FM-műsorszóró vevők középfrekvenciája; adott érték, nem a keverés irányán múlik.' },
    ],
    why: 'Az LC-oszcillátor csak korlátos arányban hangolható. A 4–32 MHz-es, $3{,}5\\,\\mathrm{MHz}$ KF-ű vevőnél felső keveréssel az arány $\\frac{32+3{,}5}{4+3{,}5}=\\frac{35{,}5}{7{,}5}\\approx4{,}7$, alsóval $\\frac{32-3{,}5}{4-3{,}5}=\\frac{28{,}5}{0{,}5}=57$, ezért a felső a jobb.',
    jel: [['f_{o,\\max}', 'az oszcillátor legnagyobb frekvenciája [MHz]'], ['f_{o,\\min}', 'az oszcillátor legkisebb frekvenciája [MHz]'], ['f_\\mathrm{KF}', 'középfrekvencia [MHz]']],
    source: '2009.12.15. elővizsga, 5. feladat (app)',
  },

  // ───────────── LA_11: Huffman-kód menete ─────────────
  {
    id: 'kv03_101', tema: 3, kind: 'lépés',
    chain: { id: 'LA_11', part: 1, title: 'Huffman-kód lépésről lépésre' },
    q: 'Egy forrás három szimbóluma $0{,}66$, $0{,}20$ és $0{,}14$ valószínűségű. Huffman-kódot kell szerkeszteni. Mi az első lépés?',
    correct: 'A két legkisebb valószínűséget összevonom',
    wrong: [
      { text: 'A gyökértől az ágakra $0$-t és $1$-et írok', tema: 3, is: 'Ez egy későbbi lépés: a kész fán osztod ki a biteket.' },
      { text: 'Kiszámolom az átlagos kódszóhosszat', tema: 3, is: 'Ez egy későbbi lépés: ehhez már kellenek a kódszavak.' },
    ],
    why: 'A Huffman-eljárás mindig a két legkisebb valószínűséget vonja össze, itt $0{,}20+0{,}14=0{,}34$. A ritka szimbólumok így kerülnek a fa mélyére, és kapják a hosszabb kódszót.',
    source: 'kártya K011',
  },
  {
    id: 'kv03_102', tema: 3, kind: 'lépés',
    chain: { id: 'LA_11', part: 2, title: 'Huffman-kód lépésről lépésre' },
    q: 'Megvan az első összevonás. Mi a következő lépés?',
    correct: 'Az összeg új elemként visszakerül; ismétlem, amíg $1$ nem lesz',
    wrong: [
      { text: 'A gyökértől az ágakra $0$-t és $1$-et írok', tema: 3, is: 'Ez egy későbbi lépés: csak akkor jön, ha a fa kész (az összeg már 1).' },
      { text: 'Két csoportra vágok, közel egyenlő összeggel', tema: 3, is: 'Ez a Shannon–Fano-kód lépése: felülről lefelé osztja a listát, nem alulról von össze.' },
    ],
    why: 'A $0{,}34$ a $0{,}66$ mellé kerül, újra a két legkisebbet vonod össze, amíg az összeg $1$ nem lesz. Az összevonások sorozata adja a kódfát.',
    source: 'kártya K011, K016',
  },
  {
    id: 'kv03_103', tema: 3, kind: 'lépés',
    chain: { id: 'LA_11', part: 3, title: 'Huffman-kód lépésről lépésre' },
    q: 'Kész a fa. Hogyan kapod a kódszavakat?',
    correct: 'A gyökértől a levelekig olvasom az ágak $0$/$1$ jelét',
    wrong: [
      { text: 'A kumulált valószínűség bináris törtjének első $l_i$ bitjét veszem', tema: 3, is: 'Ez a Shannon-kód: $l_i=\\lceil\\log_2(1/p_i)\\rceil$ hosszal.' },
      { text: 'A rövidtől a hosszú felé a következő szabad bináris számot veszem', tema: 3, is: 'Így készül prefix kód adott kódszóhosszakból (Kraft szerint létező hosszakkal).' },
    ],
    why: 'Minden összevonás egy elágazás, az egyik ága $0$, a másik $1$. A gyökértől a levélig olvasott bitek adják a kódszót: gyerek $\\to0$, nő $\\to10$, férfi $\\to11$.',
    jel: [['l_i', 'az $i$-edik szimbólum kódszavának hossza [bit]'], ['p_i', 'az $i$-edik szimbólum valószínűsége [–]']],
    source: 'kártya K011',
  },
  {
    id: 'kv03_104', tema: 3, kind: 'képlet',
    chain: { id: 'LA_11', part: 4, title: 'Huffman-kód lépésről lépésre' },
    q: 'Az átlagos kódszóhosszat kérdezik. Melyik képlet kell?',
    correct: '$\\bar L=\\sum_i p_i\\,l_i$',
    wrong: [
      { text: '$H=-\\sum_i p_i\\log_2 p_i$', tema: 3, is: 'Ez a forrás entrópiája, a következő lépés: az átlagos kódszóhossz alsó korlátja.' },
      { text: '$\\sum_i 2^{-l_i}\\le1$', tema: 3, is: 'Ez a Kraft–McMillan-egyenlőtlenség: adott kódszóhosszakkal létezik-e prefix kód.' },
    ],
    why: 'Ez a kódszóhosszak valószínűséggel súlyozott összege: minden kódszó hosszát azzal súlyozod, milyen gyakran fordul elő. Itt a $0{,}66$-os szimbólum $1$, a $0{,}20$-as és a $0{,}14$-es $2$ bites: $0{,}66\\cdot1+(0{,}20+0{,}14)\\cdot2=1{,}34\\,\\mathrm{bit}$.',
    jel: [['\\bar L', 'átlagos kódszóhossz [bit/szimbólum]'], ['p_i', 'az $i$-edik szimbólum valószínűsége [–]'], ['l_i', 'az $i$-edik szimbólum kódszavának hossza [bit]'], ['H', 'a forrás entrópiája [bit/szimbólum]']],
    source: 'kártya K011',
  },
  {
    id: 'kv03_105', tema: 3, kind: 'összefüggés',
    chain: { id: 'LA_11', part: 5, title: 'Huffman-kód lépésről lépésre' },
    q: 'Mihez hasonlítod az eredményt, hogy lásd, mennyire jó a kód?',
    correct: 'Az entrópiához: $H=-\\sum_i p_i\\log_2 p_i\\le\\bar L$',
    wrong: [
      { text: 'A Kraft-összeghez: $\\sum_i 2^{-l_i}\\le1$', tema: 3, is: 'Ez azt dönti el, létezik-e prefix kód adott kódszóhosszakkal; a kód jóságát nem méri.' },
      { text: 'A csatornakapacitáshoz: $C=B\\log_2(1+S/N)$', tema: 3, is: 'Ez a Shannon–Hartley-tétel: egy zajos csatorna átviteli korlátja, nem a forráskódé.' },
    ],
    why: 'Az entrópia az átlagos kódszóhossz elvi alsó korlátja, egyetlen kód sem lehet nála rövidebb. Itt $H=0{,}66\\log_2\\frac{1}{0{,}66}+0{,}20\\log_2\\frac{1}{0{,}20}+0{,}14\\log_2\\frac{1}{0{,}14}\\approx1{,}257\\,\\mathrm{bit}$, a Huffman $1{,}34\\,\\mathrm{bit}$, a hatásfok $H/\\bar L=1{,}257/1{,}34\\approx94\\,\\%$.',
    jel: [['H', 'a forrás entrópiája [bit/szimbólum]'], ['p_i', 'az $i$-edik szimbólum valószínűsége [–]'], ['\\bar L', 'átlagos kódszóhossz [bit/szimbólum]'], ['l_i', 'az $i$-edik szimbólum kódszavának hossza [bit]'], ['C', 'csatornakapacitás [bit/s]'], ['B', 'a csatorna sávszélessége [Hz]'], ['S', 'jelteljesítmény [W]'], ['N', 'zajteljesítmény [W]']],
    source: 'kártya K012, K013',
  },
]
