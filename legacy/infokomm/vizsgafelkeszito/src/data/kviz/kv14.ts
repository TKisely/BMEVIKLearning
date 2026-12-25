import type { QuizItem } from '../../engine/types'

// 14. téma: Forgalmi méretezés (Erlang)
export const items: QuizItem[] = [
  {
    id: 'kv14_001', tema: 14, kind: 'képlet',
    q: 'Melyik kifejezés adja a felajánlott forgalmat?',
    correct: '$A=\\lambda\\,h$',
    wrong: [
      { text: '$Y=A\\,(1-P_B)$', tema: 14, is: 'Ez a lebonyolított (kiszolgált) forgalom, $Y$: a felajánlottból a blokkolt rész elvész.' },
      { text: '$a=\\dfrac{A}{N}\\,(1-P_B)$', tema: 14, is: 'Ez egy kiszolgáló átlagos kihasználtsága, $a$: a kiszolgált forgalom egy kiszolgálóra.' },
    ],
    why: 'Hívásintenzitás szorozva az átlagos tartási idővel, azonos időegységben: $A=\\lambda h$. Ez minden Erlang-feladat kiindulópontja, pl. $4\\,\\text{/nap}\\cdot1{,}5\\,\\text{nap}=6\\,\\mathrm{Erl}$.',
    jel: [['\\lambda', 'hívásintenzitás, érkezési intenzitás [hívás/időegység]'], ['h', 'átlagos tartási idő [ugyanabban az időegységben]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség [–]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]'], ['N', 'kiszolgálók száma [db]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]']],
    source: 'kártya K099',
  },
  {
    id: 'kv14_002', tema: 14, kind: 'mértékegység',
    q: 'Mi a forgalom mértékegysége?',
    correct: 'Erlang (Erl)',
    wrong: [
      { text: 'hívás/óra', tema: 14, is: 'Ez a hívásintenzitás ($\\lambda$) egysége, például $60\\,000$ hívás/óra.' },
      { text: 'perc', tema: 14, is: 'Ez az átlagos tartási idő ($h$) egysége, például $h=3$ perc.' },
    ],
    why: 'Az $A=\\lambda h$ hívás/idő szorozva idővel, ezért dimenziótlan. Az Erlang csak a jelentését mutatja: átlagosan ennyi kiszolgáló foglalt.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['h', 'átlagos tartási idő [időegység]']],
    source: 'kártya K099',
  },
  {
    id: 'kv14_003', tema: 14, kind: 'fogalom',
    q: 'Mit ad meg szemléletesen a felajánlott forgalom?',
    correct: 'Végtelen sok kiszolgálónál az egyszerre foglaltak átlagos számát',
    wrong: [
      { text: 'Véges számú kiszolgálónál a ténylegesen foglaltak átlagos számát', tema: 14, is: 'Ez a lebonyolított forgalom, $Y=A(1-P_B)$: a blokkolt igények nélkül.' },
      { text: 'Egy kiszolgáló idejének azt a hányadát, amikor foglalt', tema: 14, is: 'Ez a kihasználtság, $a=\\dfrac{A}{N}(1-P_B)$, pl. $2$ autónál, $A=6\\,\\mathrm{Erl}$, $P_B=0{,}72$ mellett autónként $\\frac62\\cdot0{,}28=0{,}84$.' },
    ],
    why: 'Ha senkit sem kellene elutasítani, átlagosan $A$ kiszolgáló lenne foglalt. Ha például $A=6\\,\\mathrm{Erl}$, de csak 2 autó van, sok ügyfelet el kell küldeni.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]'], ['P_B', 'blokkolási valószínűség [–]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['N', 'kiszolgálók száma [db]']],
    source: 'kártya K099',
  },
  {
    id: 'kv14_004', tema: 14, kind: 'képlet',
    q: 'Melyik az Erlang-B képlet zárt alakja?',
    correct: '$P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$',
    wrong: [
      { text: '$B(k)=\\dfrac{A\\,B(k-1)}{k+A\\,B(k-1)}$', tema: 14, is: 'Ez az Erlang-B rekurzió: $B(0)=1$-ből indul, és számológéppel a táblázatot helyettesíti.' },
      { text: '$P_B=\\dfrac{A}{1+A}$', tema: 14, is: 'Ez az Erlang-B képlet egyetlen kiszolgálóra ($N=1$).' },
    ],
    why: 'A blokkolás az $N$-edik tag aránya a $0\\ldots N$ tagok összegében. Kis $N$-re kézzel is kiszámolható ($N=2$, $A=6$: $A^2/2!=36/2=18$, így $\\dfrac{18}{1+6+18}=\\dfrac{18}{25}$).',
    jel: [['P_B', 'blokkolási valószínűség'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók száma'], ['k', 'összegzési index, $0\\ldots N$'], ['B(k)', 'Erlang-B blokkolás $k$ kiszolgálóval (rekurzió) [–]']],
    source: 'kártya K100',
  },
  {
    id: 'kv14_005', tema: 14, kind: 'fogalom',
    q: 'Milyen rendszert ír le az Erlang-B képlet?',
    correct: 'Veszteséges rendszert: akinek nem jut kiszolgáló, elmegy',
    wrong: [
      { text: 'Várakozásos rendszert: akinek nem jut kiszolgáló, sorba áll', tema: 14, is: 'Ezt az Erlang-C írja le; ott a stabilitáshoz $N>A$ kell.' },
      { text: 'Végtelen sok kiszolgálót, ahol senkit sem utasítanak el', tema: 14, is: 'Ezzel szemléltetjük a felajánlott forgalmat: ilyenkor átlagosan $A$ kiszolgáló foglalt.' },
    ],
    why: 'Az Erlang-B feltevései: Poisson-érkezés, $N$ kiszolgáló, és a blokkolt igény elvész. Ha az igény várhat, az már Erlang-C rendszer.',
    jel: [['N', 'kiszolgálók száma [db]'], ['A', 'felajánlott forgalom [Erl]']],
    source: 'kártya K099, Kidolgozás 10.',
  },
  {
    id: 'kv14_006', tema: 14, kind: 'képlet',
    q: 'Melyik az Erlang-B rekurzió, amellyel táblázat nélkül, számológéppel számolhatsz?',
    correct: '$B(k)=\\dfrac{A\\,B(k-1)}{k+A\\,B(k-1)}$, $B(0)=1$',
    wrong: [
      { text: '$P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}$', tema: 14, is: 'Ez az Erlang-B zárt alakja: kis $N$-re kézzel is kiszámolható.' },
      { text: '$Y=A\\,(1-P_B)$', tema: 14, is: 'Ez a lebonyolított forgalom: a blokkolás kiszámítása után jön.' },
    ],
    why: '$B(0)=1$-ből indulsz, és $k$-t addig növeled, amíg $B(k)\\le P_B$. Minden lépés az előző blokkolásból számol, így táblázat nélkül is megvan a szükséges $N$.',
    pelda: '$A=6\\,\\mathrm{Erl}$: $B(1)=\\dfrac{6\\cdot1}{1+6}=\\dfrac67\\approx0{,}857$, $B(2)=\\dfrac{6\\cdot6/7}{2+6\\cdot6/7}=\\dfrac{36}{50}=0{,}72$.',
    jel: [['B(k)', 'blokkolási valószínűség $k$ kiszolgálóval'], ['k', 'a kiszolgálók száma az adott lépésben'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség [–]'], ['N', 'kiszolgálók száma [db]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]']],
    source: 'kártya K100, K104',
  },
  {
    id: 'kv14_007', tema: 14, kind: 'képlet',
    q: 'Mivé egyszerűsödik az Erlang-B képlet egyetlen kiszolgálóra?',
    correct: '$P_B=\\dfrac{A}{1+A}$',
    wrong: [
      { text: '$a=\\dfrac{A}{N}\\,(1-P_B)$', tema: 14, is: 'Ez egy kiszolgáló átlagos kihasználtsága.' },
      { text: '$Y=A\\,(1-P_B)$', tema: 14, is: 'Ez a lebonyolított forgalom; $N=1$-nél ez a csatorna foglalt időaránya (pl. $\\frac13\\cdot\\frac34=\\frac14\\,\\mathrm{Erl}$).' },
    ],
    why: 'A zárt alakban $N=1$: számláló $A^1/1!=A$, nevező $1+A$. Példa: $A=\\frac13\\,\\mathrm{Erl}$ esetén $P_B=\\frac{1/3}{4/3}=\\frac14$.',
    jel: [['P_B', 'blokkolási valószínűség'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók száma [db]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['Y', 'lebonyolított (kiszolgált) forgalom, $A(1-P_B)$ [Erl]']],
    source: 'kártya K106',
  },
  {
    id: 'kv14_008', tema: 14, kind: 'képlet',
    q: 'Melyik kifejezés adja a lebonyolított (kiszolgált) forgalmat?',
    correct: '$Y=A\\,(1-P_B)$',
    wrong: [
      { text: '$A=\\lambda\\,h$', tema: 14, is: 'Ez a felajánlott forgalom, $A$: blokkolás nélkül ennyi lenne.' },
      { text: '$a=\\dfrac{A}{N}\\,(1-P_B)$', tema: 14, is: 'Ez egy kiszolgáló átlagos kihasználtsága: a kiszolgált forgalom $N$ kiszolgálóra osztva.' },
    ],
    why: 'A felajánlott forgalomból a $P_B$ hányad blokkolódik és elvész, a maradék $1-P_B$ hányadot szolgálják ki. Ez a foglalt kiszolgálók átlagos száma: $A=6\\,\\mathrm{Erl}$, $2$ autó, $P_B=\\frac{18}{25}=0{,}72$ esetén $6\\cdot(1-0{,}72)=6\\cdot0{,}28=1{,}68$ autó.',
    jel: [['Y', 'lebonyolított (kiszolgált) forgalom [Erl]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['h', 'átlagos tartási idő [időegység]'], ['N', 'kiszolgálók száma [db]']],
    source: 'kártya K106, K109',
  },
  {
    id: 'kv14_009', tema: 14, kind: 'képlet',
    q: 'Melyik kifejezés adja egy kiszolgáló átlagos kihasználtságát?',
    correct: '$a=\\dfrac{A}{N}\\,(1-P_B)$',
    wrong: [
      { text: '$Y=A\\,(1-P_B)$', tema: 14, is: 'Ez a lebonyolított forgalom: az összes kiszolgáló együtt, nem egy.' },
      { text: '$P_B\\big|_{N=1}=\\dfrac{A}{1+A}$', tema: 14, is: 'Ez a blokkolási valószínűség egyetlen kiszolgálóra ($N=1$).' },
    ],
    why: 'A kiszolgált forgalmat, $A(1-P_B)$-t, szétosztod az $N$ kiszolgáló között: $A=6\\,\\mathrm{Erl}$, $N=2$, $P_B=0{,}72$ esetén $\\frac62\\cdot0{,}28=0{,}84$.',
    jel: [['Y', 'lebonyolított (kiszolgált) forgalom [Erl]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók száma'], ['P_B', 'blokkolási valószínűség']],
    source: 'kártya K101',
  },
  {
    id: 'kv14_010', tema: 14, kind: 'lépés',
    q: 'Mivel kezdesz egy Erlang-méretezési feladatot?',
    correct: 'A forgalom kiszámításával: $A=\\lambda h$',
    wrong: [
      { text: 'A táblázatból a legkisebb megfelelő $N$ kikeresésével', tema: 14, is: 'Ez a második lépés: a már kiszámolt $A$-hoz keresed a táblázatban.' },
      { text: 'A kihasználtság kiszámításával: $a=\\dfrac{A}{N}(1-P_B)$', tema: 14, is: 'Ez az utolsó lépés, amikor $N$ és $P_B$ már megvan.' },
    ],
    why: 'Előbb a forgalom kell, mert a táblázat és a képlet is $A$-val dolgozik. Figyelj, hogy $\\lambda$ és $h$ ugyanabban az időegységben legyen.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás [hívás/időegység]'], ['h', 'átlagos tartási idő'], ['N', 'kiszolgálók száma [db]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: 'kártya K099, K110',
  },
  {
    id: 'kv14_011', tema: 14, kind: 'lépés',
    q: 'Adott forgalom és megengedett blokkolás mellett hogyan választod ki a kiszolgálók számát a táblázatból?',
    correct: 'A legkisebb $N$, amelyre $B(N,A)\\le P_B$',
    wrong: [
      { text: 'A legkisebb $N$, amelyre $N>A$', tema: 14, is: 'Ez a várakozásos (Erlang-C) rendszer stabilitási feltétele: ott ez adja a minimális kiszolgálószámot.' },
      { text: 'A legnagyobb $n$, amelyre $t_\\text{össz}<150\\,\\mathrm{ms}$', tema: 13, is: 'Ez a VoIP-késleltetési feladat: legfeljebb hány szegmens mehet egy csomagba.' },
    ],
    why: `A blokkolás $N$ növelésével csökken, ezért az első olyan $N$ kell, ahol már nem lépi túl az előírást: Pl. $A=15\\,\\mathrm{Erl}$ és $0{,}1\\,\\%$ mellett a táblázat szerint $N=27$-nél még $0{,}16\\,\\%$ a blokkolás, $N=28$-nál már $0{,}086\\,\\%$, tehát $28$ kell.

**Így néz ki ez a táblázat (részlet).** Soronként a vonalszám ($N$), oszloponként a forgalom ($A$), a cellában a blokkolás:

| | $A=14$ Erl | $A=15$ Erl | $A=16$ Erl |
|---|---|---|---|
| $N=27$ | $0{,}067\\,\\%$ | $0{,}16\\,\\%$ | $0{,}34\\,\\%$ |
| $N=28$ | $0{,}034\\,\\%$ | **$0{,}086\\,\\%$** | $0{,}19\\,\\%$ |
| $N=29$ | $0{,}016\\,\\%$ | $0{,}044\\,\\%$ | $0{,}11\\,\\%$ |

**Leolvasás:** az $A=15$ Erl-es oszlopban lefelé haladva az első sor, ahol a blokkolás $\\le0{,}1\\,\\%$: $N=27$-nél még $0{,}16\\,\\%$, $N=28$-nál már $0{,}086\\,\\%$, tehát $N=28$.`,
    jel: [['N', 'kiszolgálók száma'], ['B(N,A)', 'Erlang-B blokkolás $N$ kiszolgálóval és $A$ forgalommal'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'megengedett blokkolási valószínűség'], ['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['t_\\text{össz}', 'a VoIP teljes egyirányú késleltetése [s]']],
    source: 'kártya K104, K110',
  },
  {
    id: 'kv14_012', tema: 14, kind: 'képlet',
    q: 'GSM-cellás Erlang-feladatban hogyan kapod meg egy cella beszédcsatornáinak (kiszolgálóinak) számát?',
    correct: '$\\dfrac{K\\cdot 8}{N}$, lefelé kerekítve',
    wrong: [
      { text: '$R\\sqrt{3N}$, a cellasugárból', tema: 12, is: 'Ez a társcsatornás távolság, $D=R\\sqrt{3N}$: milyen messze van a legközelebbi azonos frekvenciás cella.' },
      { text: '$\\dfrac{A}{h}$, a táblázati forgalomból', tema: 14, is: 'Ez a hívásintenzitás: a táblázatból kapott $A$-ból ez a következő lépés.' },
    ],
    why: 'A klaszter $N$ cellája között osztod szét az összes vivőt, és minden vivőn 8 időrés van: GSM 900-ban $K=124$, $12$ cellás klaszterrel $\\dfrac{124\\cdot8}{12}=82{,}7$, tehát $82$ csatorna. Ehhez keresed a táblázatban $A$-t.',
    jel: [['K', 'vivők száma (GSM 900: 124)'], ['N', 'klaszterméret (cellák száma a klaszterben)'], ['A', 'felajánlott forgalom [Erl]'], ['R', 'cellasugár [m]'], ['D', 'társcsatornás távolság [m]'], ['h', 'átlagos hívásidő [perc]']],
    source: 'kártya K105',
  },
  {
    id: 'kv14_013', tema: 14, kind: 'összefüggés',
    q: 'Mi történik, ha adott forgalom mellett szigorúbb (kisebb) blokkolást írunk elő?',
    correct: 'Több kiszolgáló kell, és csökken a kihasználtságuk',
    wrong: [
      { text: 'Ugyanannyi kiszolgálóra több igény jut, nő a blokkolás', tema: 14, is: 'Ez akkor történik, ha a felajánlott forgalom nő, de a kiszolgálók száma nem változik.' },
      { text: 'Senki sem vész el, de az igények sorban várnak', tema: 14, is: 'Ez a várakozásos (Erlang-C) rendszer: ott a blokkolt igény nem megy el, hanem vár.' },
    ],
    why: 'Kis veszteséghez sok tartalék kell: $A=15\\,\\mathrm{Erl}$, $0{,}1\\,\\%$ mellett $N=28$ kiszolgáló kell, és a kihasználtság csak kb. $\\frac{15}{28}\\cdot(1-0{,}001)\\approx0{,}535$, azaz $53{,}5\\,\\%$.',
    jel: [['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók száma [db]']],
    source: 'kártya K104',
  },
  {
    id: 'kv14_014', tema: 14, kind: 'képlet',
    q: 'Exponenciális tartási időnél mekkora annak valószínűsége, hogy egy hívás egy adott időnél tovább tart?',
    correct: '$P(\\tau>t)=e^{-t/h}$',
    wrong: [
      { text: '$P_k=e^{-\\mu(k-1)}-e^{-\\mu k}$', tema: 14, is: 'Ez annak valószínűsége, hogy a hívás éppen a $k$-adik percben ér véget (percdíjas számlázás).' },
      { text: '$k_\\text{átl}=\\dfrac{1}{1-e^{-\\mu}}$', tema: 14, is: 'Ez a megkezdett percek várható száma: $\\mu=0{,}5$ /perc esetén $1/(1-e^{-0{,}5})\\approx2{,}54$.' },
    ],
    why: 'Ez az exponenciális eloszlás „farka”, a $t$-nél hosszabb hívások aránya: $h=3$ perc, $t=6$ perc esetén $e^{-6/3}=e^{-2}=0{,}135$. Más alakban $e^{-\\mu t}$, ahol $\\mu=1/h$.',
    jel: [['P(\\tau>t)', 'annak valószínűsége, hogy a tartási idő $\\tau$ nagyobb $t$-nél [–]'], ['P_k', 'annak valószínűsége, hogy a hívás a $k$-adik percben ér véget [–]'], ['k_\\text{átl}', 'a megkezdett percek várható száma [–]'], ['t', 'a vizsgált időtartam [perc]'], ['h', 'átlagos tartási idő [perc]'], ['\\mu', 'a tartási idő eloszlásának paramétere, $1/h$ [1/perc]'], ['k', 'a hívás ennyiedik percében ér véget [–]']],
    source: 'kártya K103, K107',
  },
  {
    id: 'kv14_015', tema: 14, kind: 'fogalom',
    q: '„Átlagosan 10 percenként érkezik egy vásárló.” Mi ez a 10 perc?',
    correct: 'Két érkezés közti átlagos idő, $1/\\lambda$',
    wrong: [
      { text: 'Egy kiszolgálás átlagos ideje, $h$', tema: 14, is: 'Ez a tartási idő: meddig van bent egy vásárló. Az üzletes Erlang-feladatban ezt keressük, kb. 6 perc.' },
      { text: 'Két keretcsúszás közti idő, $T$', tema: 14, is: 'Ez a két saját órájú E1-központ közti keretcsúszás ideje, $T=1/(2\\delta f_0)$.' },
    ],
    why: 'Ez a hívásintenzitás reciproka: $\\lambda=1/(10\\,\\text{perc})=0{,}1$ /perc. Ha 10 /perc-nek veszed, százszoros hibát vétesz.',
    jel: [['\\lambda', 'érkezési intenzitás [1/perc]'], ['h', 'átlagos kiszolgálási (tartási) idő [perc]'], ['T', 'két keretcsúszás közti idő [s]'], ['\\delta', 'az órák relatív pontossága [–]'], ['f_0', 'keretfrekvencia [Hz]']],
    source: 'kártya K109',
  },
  {
    id: 'kv14_016', tema: 14, kind: 'fogalom',
    q: 'Mi a $\\mu$ a forgalmi feladatokban?',
    correct: 'Kiszolgálási intenzitás: időegységenként hány hívás ér véget',
    wrong: [
      { text: 'Hívásintenzitás: időegységenként hány hívás érkezik', tema: 14, is: 'Ez a $\\lambda$, az $A=\\lambda h$ első tényezője.' },
      { text: 'Kihasználtság: a kiszolgáló idejének foglalt hányada', tema: 14, is: 'Ez az $a=\\dfrac{A}{N}(1-P_B)$ kihasználtság.' },
    ],
    why: 'Átlagosan $h$ ideig tart egy hívás, ezért egy foglalt kiszolgálón időegységenként $\\mu=1/h$ hívás fejeződik be. $h=2$ perc esetén $\\mu=0{,}5$ /perc.',
    jel: [['h', 'átlagos tartási idő [perc]'], ['\\mu', 'kiszolgálási intenzitás, $1/h$ [1/perc]'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['A', 'felajánlott forgalom [Erl]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['N', 'kiszolgálók száma [db]'], ['P_B', 'blokkolási valószínűség [–]']],
    source: 'kártya K107',
  },
  {
    id: 'kv14_017', tema: 14, kind: 'fogalom',
    q: 'Mi kell egy várakozásos (Erlang-C) rendszer stabilitásához?',
    correct: 'Több kiszolgáló, mint a felajánlott forgalom: $N>A$',
    wrong: [
      { text: 'Közös óra a központok között (szinkronizálás)', tema: 14, is: 'Ez a keretcsúszás ellenszere két digitális központ között.' },
      { text: 'Azonos időegység a $\\lambda$-ban és a $h$-ban', tema: 14, is: 'Ez az $A=\\lambda h$ kiszámításának feltétele.' },
    ],
    why: 'Várakozásos rendszerben nem vész el igény, ezért ha $N\\le A$, több munka érkezik, mint amennyit el lehet végezni, és a sor végtelenre nő. Pl. $9\\,\\mathrm{Erl}$-hez legalább $10$ operátor kell.',
    jel: [['N', 'kiszolgálók száma'], ['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['h', 'átlagos tartási idő [időegység]']],
    source: 'Kidolgozás 10.',
  },
  {
    id: 'kv14_018', tema: 14, kind: 'lépés',
    q: 'A táblázatból megvan a cella forgalma. Melyik kifejezéssel kapod belőle a hívásintenzitást?',
    correct: '$\\lambda=\\dfrac{A}{h}$',
    wrong: [
      { text: '$Y=A\\,(1-P_B)$', tema: 14, is: 'Ez a lebonyolított forgalom: ennyi kiszolgáló foglalt átlagosan.' },
      { text: '$N_\\text{cella}=\\dfrac{K\\cdot 8}{N}$', tema: 14, is: 'Ez a cella csatornaszáma (vivők × időrések / klaszterméret), az előző lépés.' },
    ],
    why: `Az $A=\\lambda h$ összefüggést visszafelé használod: osztod a tartási idővel, majd átváltod a kért időegységre: $N=82$, $1\\,\\%$-hoz a táblázatból $A=67{,}2\\,\\mathrm{Erl}$, így $\\frac{67{,}2}{2\\,\\text{perc}}=33{,}6$ /perc, $\\cdot60=2016$ hívás/óra.

**Így néz ki az Erlang-B táblázat (részlet).** Soronként a csatornaszám ($N$), oszloponként a blokkolás, a cellában a legnagyobb forgalom ($A$, Erl):

| $N$ | $0{,}1\\,\\%$ | $1\\,\\%$ | $2\\,\\%$ |
|---|---|---|---|
| 81 | 58,67 | 66,29 | 69,65 |
| **82** | 59,54 | **67,22** | 70,61 |
| 83 | 60,40 | 68,15 | 71,57 |

**Leolvasás:** a $82$-es sor és az $1\\,\\%$-os oszlop metszéspontja: $A\\approx67{,}2$ Erl; ebből jön a hívásintenzitás.`,
    jel: [['Y', 'lebonyolított (kiszolgált) forgalom [Erl]'], ['N_\\text{cella}', 'a cella csatornaszáma [db]'], ['A', 'a táblázatból kapott forgalom [Erl]'], ['h', 'átlagos hívásidő [perc]'], ['\\lambda', 'hívásintenzitás (érkezési intenzitás) [hívás/időegység]'], ['P_B', 'blokkolási valószínűség [–]'], ['K', 'vivők száma (GSM 900: 124) [db]'], ['N', 'klaszterméret [db cella]']],
    source: 'kártya K105',
  },
  {
    id: 'kv14_019', tema: 14, kind: 'összefüggés',
    q: 'Cellás feladatban miért kisebb a kiszolgálható forgalom (Erl) a csatornák számánál?',
    correct: 'Mert a blokkolás miatt nem lehet minden csatorna mindig foglalt',
    wrong: [
      { text: 'Mert a vivőket a klaszter cellái között osztják szét', tema: 12, is: 'Ezért kevesebb a cellánkénti csatorna az összesnél: $124\\cdot8/12=82{,}7$.' },
      { text: 'Mert a táblázatban a forgalmat felfelé kerekítjük', tema: 14, is: 'Ez a táblázat használati szabálya, ha a kiszámolt $A$ nincs benne: a biztonságos irány.' },
    ],
    why: 'Adott $P_B$-hez a táblázat $A<N$ értéket ad ($N=82$, $1\\,\\%$: a táblázatból $A=67{,}2\\,\\mathrm{Erl}$). Ha $A=N$-nel számolsz, túl sok hívást ígérsz.',
    jel: [['P_B', 'blokkolási valószínűség [–]'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'a cella csatornáinak (kiszolgálóinak) száma [db]']],
    source: 'kártya K105',
  },
  {
    id: 'kv14_020', tema: 14, kind: 'lépés',
    q: 'A kiszámolt forgalom nincs benne az Erlang-táblázatban. Merre kerekíted?',
    correct: 'Felfelé, mert nagyobb forgalomhoz több kiszolgáló kell',
    wrong: [
      { text: 'Lefelé, mert csak egész csatornát lehet kiosztani', tema: 14, is: 'Ez a cellánkénti csatornaszám kerekítése: $82{,}7$ helyett $82$ csatorna.' },
      { text: 'Lefelé, mert a késleltetési korlát nem léphető túl', tema: 13, is: 'Ez a VoIP szegmensszáma: $n<2{,}96$ esetén $n=2$.' },
    ],
    why: `Nagyobb forgalomhoz több kiszolgáló tartozik, így a $P_B$ előírás biztosan teljesül. Pl. $166{,}7$ helyett $167\\,\\mathrm{Erl}$-lel a táblázatból $N=198$ jön ki ($0{,}2\\,\\%$-ra); a $166$-tal kapott $197$ kevés lenne.

**Így néz ki ez a táblázat (részlet).** Soronként a forgalom ($A$), oszloponként a vevők száma ($N$), a cellában a blokkolás:

| | $N=197$ | $N=198$ | $N=199$ |
|---|---|---|---|
| $A=166$ Erl | $0{,}187\\,\\%$ | $0{,}157\\,\\%$ | $0{,}130\\,\\%$ |
| $A=167$ Erl | $0{,}225\\,\\%$ | **$0{,}189\\,\\%$** | $0{,}159\\,\\%$ |
| $A=168$ Erl | $0{,}269\\,\\%$ | $0{,}228\\,\\%$ | $0{,}192\\,\\%$ |

**Leolvasás:** a $166{,}7$ Erl-hez a $167$-es sort nézed. Ott a $0{,}2\\,\\%$-ot először a $198$ vevő teljesíti. A $166$-os sorból már $197$ is elég volna ($0{,}187\\,\\%$), de ez kevés: a valódi forgalom ennél nagyobb.`,
    jel: [['P_B', 'blokkolási valószínűség [–]'], ['N', 'kiszolgálók száma [db]'], ['n', 'egy csomagba tett beszédszegmensek száma [db]'], ['A', 'felajánlott forgalom [Erl]']],
    source: 'kártya K110',
  },
  {
    id: 'kv14_021', tema: 14, kind: 'fogalom',
    q: 'Mit jelent a blokkolási valószínűség?',
    correct: 'Annak esélyét, hogy egy érkező igény nem kap kiszolgálót',
    wrong: [
      { text: 'Annak esélyét, hogy egy hívás egy adott időnél tovább tart', tema: 14, is: 'Ez exponenciális tartási időnél $e^{-t/h}$.' },
      { text: 'Az idő azon hányadát, amikor egy kiszolgáló foglalt', tema: 14, is: 'Ez a kihasználtság, $a=\\dfrac{A}{N}(1-P_B)$.' },
    ],
    why: 'Erlang-B-ben a blokkolt igény elvész. A $P_B$ az előírt szolgáltatási minőség, ehhez méretezed $N$-et.',
    jel: [['P_B', 'blokkolási valószínűség [–]'], ['N', 'kiszolgálók száma [db]'], ['t', 'a vizsgált időtartam [perc]'], ['h', 'átlagos tartási idő [időegység]'], ['a', 'egy kiszolgáló átlagos kihasználtsága [–]'], ['A', 'felajánlott forgalom [Erl]']],
    source: 'kártya K100',
  },
  {
    id: 'kv14_022', tema: 14, kind: 'képlet',
    q: 'Két saját órájú E1-központ között legrosszabb esetben milyen időközönként csúszik meg egy keret?',
    correct: '$T=\\dfrac{1}{2\\delta f_0}$',
    wrong: [
      { text: '$T_\\text{keret}=\\dfrac{1}{f_0}$', tema: 16, is: 'Ez egy E1-keret hossza: $8\\,\\mathrm{kHz}$-nél $125\\,\\mu\\mathrm{s}$.' },
      { text: '$k_\\text{átl}=\\dfrac{1}{1-e^{-\\mu}}$', tema: 14, is: 'Ez a megkezdett percek várható száma exponenciális hívásidőnél (percdíjas számlázás), $\\mu=0{,}5$ /perc esetén $1/(1-e^{-0{,}5})\\approx2{,}54$ perc.' },
    ],
    why: 'Legrosszabb esetben az egyik óra $+\\delta$-val siet, a másik $-\\delta$-val késik, a relatív eltérés $2\\delta$. Egy teljes keretnyi eltérés $\\frac{1}{2\\delta f_0}$ alatt gyűlik össze: $\\delta=10^{-6}$, $f_0=8\\,\\mathrm{kHz}$ esetén $\\frac{1}{2\\cdot10^{-6}\\cdot8000}=62{,}5\\,\\mathrm{s}$.',
    jel: [['T', 'két keretcsúszás közti idő [s]'], ['T_\\text{keret}', 'egy keret ideje [s]'], ['k_\\text{átl}', 'a megkezdett percek várható száma [–]'], ['\\delta', 'az órák relatív pontossága (pl. $\\pm1\\,\\mathrm{ppm}=10^{-6}$)'], ['f_0', 'keretfrekvencia [Hz]'], ['\\mu', 'kiszolgálási intenzitás, $1/h$ [1/perc]']],
    source: 'kártya K108',
  },
]
