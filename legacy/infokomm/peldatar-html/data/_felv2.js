// A 2021. 03.01-i, 03.19-i és 03.22-i felvételből pótolt példák: rádió, FM, alapsáv.
// CSAK az egykötetes tankönyv használja. Számok és lefedettség: Tankonyv_egyben/szamitas/felvetelek.py
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, abra, feladat } = require('./_gyak_h.js');
const G = [];
const uj = o => G.push(feladat(o));
const V = R`2021. március 1-jei gyakorlat felvétele`, K = R`2021. március 19-i konzultáció felvétele`, P = R`2021. március 22-i gyakorlat felvétele`;
const LAM = ['\\lambda', 'hullámhossz', '', 'm'], C0 = ['c', 'fénysebesség', R`$3\cdot10^8$\,m/s`, 'm/s'];
const A0 = ['a_0', 'szabadtéri csillapítás, antennák nélkül', '', 'dB'], ASZ = ['a_{sz}', 'szakaszcsillapítás, antennákkal együtt', '?', 'dB'];
const GAMMA = ['\\Gamma', 'a talaj reflexiós tényezője', '', '1'];
const EMAX = ['E_{\\max}', 'a legnagyobb térerősség', '', 'V/m'], EMIN = ['E_{\\min}', 'a legkisebb térerősség', '', 'V/m'];

// ==================== Rádiós összeköttetések ====================
uj({
  id: 'r1_1', tema: 4, mod: 'sz', cim: 'Szabadtéri szakasz 450 MHz-en: csillapítás és feszültség',
  forras: V + R`, 1. példa (TMIT P.2.1), és ` + K,
  szoveg: R`Számítsa ki a 10 km szakasztávolságú, 450 MHz frekvencián üzemelő rádióösszeköttetés szabadtéri csillapítását! Az adó és a vevőantenna nyeresége egyaránt 20 dB. Határozza meg a vett jel feszültségét, ha a leadott jel teljesítménye 1 watt, a vevő bemenő impedanciája (az antenna hullámimpedanciája) pedig $50\,\Omega$!`,
  ker: [R`$a_{sz}$ (szakaszcsillapítás)`, R`$U_R$ (a vett jel effektív feszültsége)`],
  sym: [['r', 'távolság', '$10^4$\\,m', 'm', 'a'], ['f', 'vivőfrekvencia', '$450$\\,MHz', 'Hz', 'b'], ['P_T', 'adóteljesítmény', '$1$\\,W', 'W', 'c'],
    ['G_T', 'az adóantenna nyeresége', '$20$\\,dB', 'dB', 'd'], ['G_R', 'a vevőantenna nyeresége', '$20$\\,dB', 'dB', 'e'], LAM, C0, A0, ASZ,
    ['EIRP', 'egyenértékű izotróp sugárzott teljesítmény', '', 'dBW'], ['P_R', 'vett teljesítmény', '', 'W'], ['R', 'a vevő bemenő ellenállása', R`$50\,\Omega$`, 'Ω'], ['U_R', 'a vett jel effektív feszültsége', '?', 'V']],
  test: elm(R`Decibelben a lánc elemei összeadódnak. A feszültség csak a végén kell, a teljesítmény és az illesztett ellenállás adja.`)
    + lep('Hullámhossz és csillapítás', R`A hullámhosszat méterben számold.`)
    + beh('a r 10^4\\un{m}', 'b f 450\\un{MHz}', 'd G_T 20\\un{dB}', 'e G_R 20\\un{dB}')
    + kep(R`\lambda=\frac{3\cdot10^8}{\cb{450\cdot10^6}}=\frac23\un{m}\qquad a_0=20\lg\frac{4\pi\cdot\ca{10^4}}{2/3}=105{,}5\un{dB}`) + jegy('behelyettesítés')
    + kep(R`a_{sz}=105{,}5-\cd{20}-\ce{20}=\res{65{,}5\un{dB}}`) + jegy('behelyettesítés')
    + lep('A vett teljesítmény', R`1 W éppen 0 dBW. A konzultáción ugyanez EIRP-vel szerepelt.`)
    + beh('c P_T 0\\un{dBW}')
    + kep(R`EIRP=\cc{P_T}+\cd{G_T}=20\un{dBW}\qquad P_R=20+\ce{20}-105{,}5=-65{,}5\un{dBW}`) + jegy('behelyettesítés')
    + lep('A feszültség', R`Visszaváltunk wattba.`)
    + kep(R`P_R=10^{-65{,}5/10}=0{,}281\un{\mu W}\qquad U_R=\sqrt{P_RR}=\res{3{,}75\un{mV}}`) + jegy('számérték')
    + fig(R`A forrás az antennákkal együtt számolt értéket hívja szabadtéri csillapításnak. A tiszta szabadtéri csillapítás 105,5 dB, a szakaszcsillapítás 65,5 dB. Írd oda, melyiket adod meg.`),
  ered: [R`a_{sz}=65{,}5\ \text{dB}\qquad P_R=0{,}281\ \mu\text{W}\qquad U_R=3{,}75\ \text{mV}`],
});

uj({
  id: 'r1_2', tema: 4, mod: 'sz', cim: 'Kétutas szakasz: hullámhossz a maximumból', forras: V + R`, 2. példa`,
  szoveg: R`Egy földfelszíni rádióösszeköttetésről ismert: szakasztávolság 10 km, vevőantennájának magassága maximális vételi jelszint mellett 10 m, adóantenna magassága 20 m, mindkét antenna nyeresége 10 dB.\par a) Mekkora az üzemi hullámhossz?\par b) Mekkora a szakaszcsillapítás?`,
  ker: [R`a) $\lambda$ (hullámhossz)`, R`b) $a_{sz}$ (szakaszcsillapítás)`],
  sym: [['h_T', 'az adóantenna magassága', '$20$\\,m', 'm', 'a'], ['h_R', 'a vevőantenna magassága', '$10$\\,m', 'm', 'b'], ['r', 'távolság', '$10^4$\\,m', 'm', 'c'],
    ['G_T', 'az adóantenna nyeresége', '$10$\\,dB', 'dB', 'd'], ['G_R', 'a vevőantenna nyeresége', '$10$\\,dB', 'dB', 'e'],
    ['\\lambda', 'hullámhossz', '?', 'm'], ['k', 'a maximum sorszáma, 0 az első', '', '1'], ['f_k', 'a $k$ sorszámhoz tartozó frekvencia', '', 'Hz'], C0, A0, ASZ],
  test: elm(R`A maximális vétel azt jelenti, hogy a kétutas képletben a szinusz abszolút értéke 1 (\ref{sec:ketutas}. szakasz). A térerősség ilyenkor a szabadtérinek a duplája.`)
    + lep('a) A maximum feltétele', R`A legkisebb magasságú, vagyis első maximumot feltételezzük.`)
    + kep(R`\frac{2\pi\ca{h_T}\cb{h_R}}{\lambda\cc{r}}=\frac\pi2+k\pi\ \Rightarrow\ \lambda=\frac{4\ca{h_T}\cb{h_R}}{(2k+1)\cc{r}}`) + jegy('átrendezés')
    + beh('a h_T 20\\un{m}', 'b h_R 10\\un{m}', 'c r 10^4\\un{m}')
    + kep(R`\lambda=\frac{4\cdot\ca{20}\cdot\cb{10}}{\cc{10^4}}=\res{0{,}08\un{m}}\qquad f_0=3{,}75\un{GHz}`) + jegy('behelyettesítés', '$k=0$')
    + kep(R`k=1:\quad f_1=3f_0=11{,}25\un{GHz}`) + jegy('számérték', 'a következő lehetséges megoldás')
    + lep('b) Szakaszcsillapítás', R`A kétszeres térerősség négyszeres teljesítmény, vagyis 6 dB nyereség.`)
    + kep(R`a_0=20\lg\frac{4\pi\cdot\cc{10^4}}{0{,}08}=123{,}9\un{dB}`) + jegy('behelyettesítés')
    + kep(R`a_{sz}=123{,}9-\cd{10}-\ce{10}-6{,}0=\res{97{,}9\un{dB}}`) + jegy('behelyettesítés')
    + javitas(R`A dián $k=1$-hez 7,5 GHz áll. A maximumok a $\pi/2$ páratlan többszörösei, ezért a frekvencia háromszoros: 11,25 GHz. A dián nyomtatott 104 dB csak a szabadtéri érték, a felvételen ezt javították 98 dB-re.`),
  ered: [R`\text{a) }\lambda=8\ \text{cm}\ (3{,}75\ \text{GHz})\qquad\text{b) }a_{sz}=97{,}9\ \text{dB}`],
});

uj({
  id: 'r1_3', tema: 4, mod: 'sz', cim: 'Kétutas terjedés, ha a reflexió nem teljes', forras: V + R`, 3. példa`,
  szoveg: R`A 450 MHz-es sávban működő adótól 3 km távolságban azt tapasztaljuk, hogy a vett jel teljesítménye a vevőantenna magasságának függvényében 10 és 90 nW között változik. Ha a magasságváltozás 5 méter, akkor a vett jel teljesítménye eredeti értékére áll vissza. (A vevőantenna nyeresége tekinthető 3 dB-nek.)\par a) Adja meg a jelenség magyarázatát!\par b) Becsülje meg az adóantenna magasságát, továbbá a földreflexiós tényező értékét!`,
  ker: ['a) a magyarázat', R`b) $h_T$ (az adóantenna magassága) és $\Gamma$`],
  sym: [['P_{\\max}', 'a legnagyobb vett teljesítmény', '$90$\\,nW', 'W', 'a'], ['P_{\\min}', 'a legkisebb vett teljesítmény', '$10$\\,nW', 'W', 'b'], ['r', 'távolság', '$3000$\\,m', 'm', 'c'],
    ['\\Delta h', 'a magasság szerinti periódus', '$5$\\,m', 'm', 'd'], ['f', 'vivőfrekvencia', '$450$\\,MHz', 'Hz', 'e'], LAM,
    ['\\Gamma', 'a talaj reflexiós tényezője', '?', '1'], ['h_T', 'az adóantenna magassága', '?', 'm'], ['h_R', 'a vevőantenna magassága', '', 'm']],
  test: elm(R`A közvetlen hullám egységnyi, a visszavert $|\Gamma|$ nagyságú. Egyező fázisban a térerősségük $1+|\Gamma|$, ellentétesben $1-|\Gamma|$. A teljesítmény ennek a négyzete.`)
    + lep('a) Magyarázat', R`A közvetlen és a talajról visszavert hullám interferál. A vevő magasságával változik az útkülönbség, vele a fáziskülönbség. A minimum nem nulla, tehát a visszavert hullám gyengébb, $|\Gamma|<1$.`)
    + lep('b) A reflexiós tényező', R`A teljesítményarányból gyököt vonunk.`)
    + beh('a P_{\\max} 90\\un{nW}', 'b P_{\\min} 10\\un{nW}')
    + kep(R`\frac{1+|\Gamma|}{1-|\Gamma|}=\sqrt{\frac{\ca{90}}{\cb{10}}}=3\ \Rightarrow\ |\Gamma|=\frac{3-1}{3+1}=0{,}5\qquad\res{\Gamma=-0{,}5}`) + jegy('behelyettesítés', 'a lapos talajreflexió fázist fordít')
    + lep('b) Az adó magassága', R`Egy periódus alatt a szinusz argumentuma $\pi$-vel nő.`)
    + kep(R`\frac{2\pi h_T\cd{\Delta h}}{\lambda\cc{r}}=\pi\ \Rightarrow\ h_T=\frac{\lambda\cc{r}}{2\cd{\Delta h}}`) + jegy('átrendezés')
    + beh('c r 3000\\un{m}', 'd \\Delta{}h 5\\un{m}', 'e f 450\\un{MHz}')
    + kep(R`\lambda=\frac{300}{\ce{450}}=\frac23\un{m}\qquad h_T=\frac{\frac23\cdot\cc{3000}}{2\cdot\cd{5}}=\res{200\un{m}}`) + jegy('behelyettesítés')
    + rajz('A vett teljesítmény a magasság függvényében', abra('width=10cm,height=5cm,xlabel={$h_R$ [m]},ylabel={$P_R$ [nW]},xmin=0,xmax=10.3,ymin=0,ymax=100,xtick={0,2.5,5,7.5,10},ytick={10,50,90}',
      R`\addplot[black,domain=0:10,samples=90] {50-40*cos(72*x)};`),
      ['Az első maximum 2,5 m-nél van, az 5 m két azonos helyzetű pont távolsága.'])
    + fig(R`Az 5 m a teljes periódus, nem az optimális magasság. Az 5 m-t a $h_{opt}=\lambda r/4h_T$ képletbe írva fele akkora, 100 m jönne ki. A megadott 3 dB a kérdésekhez nem kell.`),
  ered: [R`\text{a) interferencia }|\Gamma|<1\text{ mellett}\qquad\text{b) }h_T=200\ \text{m},\ \ \Gamma=-0{,}5`],
});

uj({
  id: 'r1_4', tema: 4, mod: 'sz', cim: 'Mikrohullámú szakasz tápvonalakkal és tartalékkal', forras: V + R`, gyakorló példák 1`,
  szoveg: R`Adott egy mikrohullámú összeköttetés a következő paraméterekkel: az adóteljesítmény 2 W, az adó- és vevőantenna nyeresége 20 dB, a vivőfrekvencia 4 GHz, az adóantenna és az adó közti tápvonal hossza 2 m, a vevőantenna és a vevő közti tápvonal hossza 3 m, a tápvonalak csillapítása 0,9 dB/m, és a vevő érzékenysége 6 mV(eff). Az adó és a vevő $50\,\Omega$-os hullámimpedanciára van illesztve.\par
a) Mekkora lehet a maximális szakasztávolság, ha a szabadtéri csillapításon felül 30 dB tartalékot követelünk meg?\par
b) Hogyan változik a lehetséges szakasztáv, ha a régiek helyett új antennákat szerelünk fel, melyek 0,45 m átmérőjű forgásparaboloidok, s ezek hatásos felülete a geometriai felület 75\%-a?`,
  ker: [R`a) $r_{\max}$ (a legnagyobb távolság)`, R`b) $r'_{\max}$ az új antennákkal`],
  sym: [['P_T', 'adóteljesítmény', '$2$\\,W', 'W', 'a'], ['G', 'egy antenna nyeresége', '$20$\\,dB', 'dB', 'b'], ['L_k', 'a két tápvonal csillapítása', '', 'dB', 'c'],
    ['M_t', 'tartalék', '$30$\\,dB', 'dB', 'd'], ['D', 'az új antenna átmérője', '$0{,}45$\\,m', 'm', 'e'],
    ['U_{\\min}', 'a vevő érzékenysége, effektív érték', '$6$\\,mV', 'V'], ['P_{R,\\min}', 'a legkisebb szükséges vett teljesítmény', '', 'W'], ['R', 'a vevő ellenállása', R`$50\,\Omega$`, 'Ω'],
    LAM, A0, ['A_h', 'hatásos felület', '', 'm²'], ['G\'', 'az új antenna nyeresége', '', 'dB'],
    ['r_{\\max}', 'a legnagyobb távolság', '?', 'm'], ['r\'_{\\max}', 'a legnagyobb távolság az új antennákkal', '?', 'm']],
  test: elm(R`A teljesítménymérlegből megkapod a megengedhető szabadtéri csillapítást, abból a távolságot. Az antennacsere csak a két nyereséget változtatja.`)
    + lep('a) Minden tag decibelben', R`Az érzékenység feszültség, ezért előbb teljesítmény lesz belőle.`)
    + kep(R`\ca{P_T}=10\lg2=3{,}01\un{dBW}\qquad\cc{L_k}=(2+3)\cdot0{,}9=4{,}5\un{dB}`) + jegy('számérték')
    + kep(R`P_{R,\min}=\frac{(6\cdot10^{-3})^2}{50}=7{,}2\cdot10^{-7}\un{W}=-61{,}43\un{dBW}`) + jegy('átváltás')
    + lep('a) A mérleg', R`A 30 dB tartalékot is le kell vonni.`)
    + beh('a P_T 3{,}01', 'b G 20', 'c L_k 4{,}5', 'd M_t 30')
    + kep(R`a_0=\ca{3{,}01}+2\cdot\cb{20}-\cc{4{,}5}-\cd{30}+61{,}43=69{,}94\un{dB}`) + jegy('behelyettesítés')
    + kep(R`\lambda=0{,}075\un{m}\qquad r_{\max}=\frac{\lambda}{4\pi}10^{69{,}94/20}=\res{18{,}7\un{m}}`) + jegy('átrendezés')
    + lep('b) Az új antenna', R`A 0,45 m az átmérő, a sugár ennek a fele.`)
    + beh('e D 0{,}45\\un{m}')
    + kep(R`A_h=0{,}75\cdot\frac{\pi\cdot\ce{0{,}45}^2}{4}=0{,}119\un{m^2}\qquad G'=10\lg\frac{4\pi A_h}{\lambda^2}=24{,}26\un{dB}`) + jegy('behelyettesítés')
    + lep('b) Az új távolság', R`Két antenna cserélődik, a nyereség kétszer 4,26 dB-lel nő.`)
    + kep(R`\frac{r'_{\max}}{r_{\max}}=10^{2\cdot4{,}26/20}=2{,}67\qquad r'_{\max}=\res{49{,}9\un{m}}`) + jegy('számérték')
    + fig(R`A megadott adatokkal valóban méterek jönnek ki. Ez mikrohullámú szakasznak irreálisan rövid, mert a 6 mV nagyon rossz érzékenység. Ha elírás, és $6\,\mu$V a szándékolt adat, akkor 18,7 km és 49,9 km az eredmény (kiegészítés, feltevés).`),
  ered: [R`\text{a) }r_{\max}=18{,}7\ \text{m}\qquad\text{b) }r'_{\max}=49{,}9\ \text{m}\ \ (2{,}67\text{-szoros})`],
});

uj({
  id: 'r1_5', tema: 4, mod: 'sz', cim: 'Mobil bázisállomás 900 MHz-en: zóna és arányok', forras: V + R`, gyakorló példák 2`,
  szoveg: R`Egy mobil rádiórendszerben a bázisállomás antennájának magassága 50 m, az üzemi frekvencia 900 MHz. Az ismeretlen adatokat, ha szükséges, megválaszthatja.\par
a) Kétutas terjedést feltételezve becsülje meg, a bázisállomástól milyen távolságra lehet az interferencia zóna határa (a legtávolabbi térerősségmaximum helye)! ($h_v\approx1{,}5$ m pl.)\par
b) A vevőantenna magasságának változtatásával mekkora lesz a maximális és minimális vételi térerősség abszolút értéke közötti arány?\par
c) Hogyan módosul ez az arány, ha a földreflexiós tényező nem $-1$, hanem $-0{,}9$?\par
d) Becsülje meg, mekkora a szakaszcsillapítás az interferencia zóna határán! (A földreflexiós tényező $-1$.) ($h_v\approx1{,}5$ m és $G_v\approx3$ dB)`,
  ker: [R`a) $r_0$ (zónahatár)`, R`b), c) $E_{\max}/E_{\min}$`, R`d) $a_{sz}$`],
  sym: [['h_T', 'a bázisállomás antennamagassága', '$50$\\,m', 'm', 'a'], ['h_v', 'a vevő magassága', '$1{,}5$\\,m', 'm', 'b'],
    ['G_v', 'a vevőantenna nyeresége', '$3$\\,dB', 'dB', 'c'], ['G_T', 'az adóantenna nyeresége, nincs megadva', '', 'dB', 'd'], LAM,
    ['r_0', 'zónahatár', '?', 'm'], EMAX, EMIN, GAMMA, A0, ASZ],
  test: elm(R`A zónahatár a legtávolabbi maximum. Itt a szinusz 1, tehát a vétel 6 dB-lel jobb a szabadtérinél.`)
    + lep('a) Zónahatár', R`900 MHz-en a hullámhossz egyharmad méter.`)
    + beh('a h_T 50\\un{m}', 'b h_v 1{,}5\\un{m}')
    + kep(R`r_0=\frac{4\ca{h_T}\cb{h_v}}{\lambda}=\frac{4\cdot\ca{50}\cdot\cb{1{,}5}}{1/3}=\res{900\un{m}}`) + jegy('behelyettesítés')
    + lep('b) és c) Az arány', R`Teljes reflexiónál a minimum nulla.`)
    + kep(R`\Gamma=-1:\ \frac{E_{\max}}{E_{\min}}=\frac20\to\infty\qquad\Gamma=-0{,}9:\ \frac{1+0{,}9}{1-0{,}9}=\res{19}`) + jegy('tétel', 'teljesítményben 361')
    + lep('d) Csillapítás a határon', R`Az adóantenna nyeresége nincs megadva, ezért képletben hagyjuk, majd választunk.`)
    + kep(R`a_0=20\lg\frac{4\pi\cdot900}{1/3}=90{,}61\un{dB}`) + jegy('számérték')
    + beh('c G_v 3\\un{dB}')
    + kep(R`a_{sz}=90{,}61-6{,}02-\cc{3}-\cd{G_T}=81{,}59-\cd{G_T}`) + jegy('behelyettesítés')
    + beh('d G_T 0\\un{dB}')
    + kep(R`a_{sz}=81{,}59-\cd{0}=\res{81{,}6\un{dB}}`) + jegy('behelyettesítés', 'kiegészítés: izotróp adót választottunk'),
  ered: [R`\text{a) }900\ \text{m}\qquad\text{b) }\infty\qquad\text{c) }19\qquad\text{d) }81{,}6\ \text{dB}-G_T`],
});

uj({
  id: 'r1_7', tema: 4, mod: 'sz', cim: 'Kétutas szakasz 1 km-en, részleges reflexióval',
  forras: V + R`, gyakorló példák 4, a megoldás saját kidolgozás (kiegészítés). Rokon feladat más adatokkal: \ref{ai3_01}. szakasz`,
  szoveg: R`Egy sík föld feletti kétutas rádióösszeköttetés adóantennájának magassága 10 m, a szakasztávolság 1 km, az üzemi frekvencia 300 MHz, az adóantenna nyeresége 5 dB.\par
a) A vevőantenna magasságának változtatásával mekkora lesz a minimális és maximális vételi térerősség abszolút értéke közötti arány?\par
b) Hogyan módosul ez az arány, ha a földreflexiós tényező nem $-1$, hanem $-0{,}7$?\par
c) Mekkora a szakaszcsillapítás, ha a vevőantenna magassága is 10 m és a vevőantenna nyeresége 3 dB (a földreflexiós tényező $-1$)?`,
  ker: [R`a), b) $E_{\min}/E_{\max}$`, R`c) $a_{sz}$`],
  sym: [['h_T', 'az adóantenna magassága', '$10$\\,m', 'm', 'a'], ['h_R', 'a vevőantenna magassága', '$10$\\,m', 'm', 'b'], ['r', 'távolság', '$1000$\\,m', 'm', 'c'],
    ['G_T', 'az adóantenna nyeresége', '$5$\\,dB', 'dB', 'd'], ['G_R', 'a vevőantenna nyeresége', '$3$\\,dB', 'dB', 'e'],
    ['\\lambda', 'hullámhossz', '$1$\\,m', 'm'], ['x', 'a két hullám fáziskülönbségének fele', '', 'rad'], ['r_0', 'zónahatár', '', 'm'], EMAX, EMIN, GAMMA, A0, ASZ],
  test: elm(R`Előbb mindig nézd meg, mennyivel van a vevő a zónahatáron túl. Ha nem sokkal, a pontos szinuszos képlet kell.`)
    + lep('a) és b) Az arány', R`A kérdés a minimumot osztja a maximummal.`)
    + kep(R`\Gamma=-1:\ \frac02=\res{0}\qquad\Gamma=-0{,}7:\ \frac{1-0{,}7}{1+0{,}7}=\res{0{,}176}`) + jegy('tétel', 'fordítva végtelen, illetve 5,67')
    + lep('c) Hol van a vevő?', R`A hullámhossz 1 m.`)
    + beh('a h_T 10', 'b h_R 10', 'c r 1000')
    + kep(R`r_0=\frac{4\cdot\ca{10}\cdot\cb{10}}{1}=400\un{m}\qquad x=\frac{2\pi\cdot\ca{10}\cdot\cb{10}}{1\cdot\cc{1000}}=0{,}628\un{rad}`) + jegy('behelyettesítés', 'a szög radiánban')
    + lep('c) Pontos csillapítás', R`A kétutas tag $-20\lg(2|\sin x|)$.`)
    + kep(R`a_0=20\lg\frac{4\pi\cdot\cc{1000}}{1}=81{,}98\un{dB}`) + jegy('számérték')
    + beh('d G_T 5', 'e G_R 3')
    + kep(R`a_{sz}=81{,}98-20\lg(2\sin0{,}628)-\cd{5}-\ce{3}=\res{72{,}6\un{dB}}`) + jegy('behelyettesítés', 'a távoli képlet 72,0 dB-t adna'),
  ered: [R`\text{a) }0\qquad\text{b) }0{,}176\qquad\text{c) }72{,}6\ \text{dB}`],
});

uj({
  id: 'r1_8', tema: 4, mod: 'sz', cim: 'Szükséges adóteljesítmény 500 MHz-en',
  forras: V + R`, az utolsó gyakorló példa, a megoldás saját kidolgozás (kiegészítés)`,
  szoveg: R`Egy kétutas rádióösszeköttetés adó és vevőantennájának nyeresége 5 dB, szakasztávolsága 10 km, az üzemi frekvencia 500 MHz. Az adó és a vevőantenna magassága 30, illetve 10 m.\par
a) Határozza meg a szükséges adóteljesítményt, ha a vevő érzékenysége $-56$ dBm!\par b) Hányszorosára kell az adóteljesítményt változtatni, ha $-50$ dBm érzékenységű vevőt alkalmazunk?`,
  ker: [R`a) $P_T$ (adóteljesítmény)`, 'b) a változás szorzója'],
  sym: [['h_T', 'az adóantenna magassága', '$30$\\,m', 'm', 'a'], ['h_R', 'a vevőantenna magassága', '$10$\\,m', 'm', 'b'], ['r', 'távolság', '$10^4$\\,m', 'm', 'c'],
    ['G', 'egy antenna nyeresége', '$5$\\,dB', 'dB', 'd'], ['P_{R,\\min}', 'a vevő érzékenysége', '$-56$\\,dBm', 'dBm', 'e'],
    ['\\lambda', 'hullámhossz', '$0{,}6$\\,m', 'm'], ['r_0', 'zónahatár', '', 'm'], ['x', 'a két hullám fáziskülönbségének fele', '', 'rad'], ASZ, ['P_T', 'adóteljesítmény', '?', 'W']],
  test: elm(R`A szükséges adószint az érzékenység és a szakaszcsillapítás összege. A dBm a milliwatthoz viszonyít.`)
    + lep('A zóna', R`A hullámhossz 0,6 m.`)
    + beh('a h_T 30', 'b h_R 10', 'c r 10^4')
    + kep(R`r_0=\frac{4\cdot\ca{30}\cdot\cb{10}}{0{,}6}=2000\un{m}\qquad\cc{r}=5r_0`) + jegy('behelyettesítés', 'már a távoli zóna')
    + lep('Szakaszcsillapítás', R`A távoli képlet elég.`)
    + beh('d G 5')
    + kep(R`a_{sz}=20\lg\frac{(\cc{10^4})^2}{\ca{30}\cdot\cb{10}}-2\cdot\cd{5}=110{,}46-10=100{,}46\un{dB}`) + jegy('behelyettesítés')
    + lep('a) Adóteljesítmény', R`A végén váltunk wattba.`)
    + beh('e P_{R,\\min} -56\\un{dBm}')
    + kep(R`P_T=\ce{-56}+100{,}46=44{,}46\un{dBm}=\res{27{,}9\un{W}}`) + jegy('behelyettesítés', 'a pontos szinuszos képlettel 28,8 W')
    + lep('b) A másik vevő', R`A $-50$ dBm nagyobb szükséges szint, vagyis rosszabb vevő.`)
    + kep(R`10^{(-50-(-56))/10}=10^{0{,}6}=\res{3{,}98}\approx4`) + jegy('számérték', 'négyszer akkora teljesítmény kell')
    + fig(R`A kisebb (negatívabb) érzékenység a jobb vevő. A $-50$ dBm miatt az adót növelni kell.`),
  ered: [R`\text{a) }P_T\approx27{,}9\ \text{W}\qquad\text{b) kb. 4-szeresére}`],
});

uj({
  id: 'r19_2', tema: 4, mod: 'szerk', cim: 'ZH-konzultáció: zónahatár és antennamagasság', forras: K,
  szoveg: R`Kétutas terjedésnél az adóantenna 50 m, a vevőantenna 2 m magasan van, a frekvencia 900 MHz, a vevőantenna nyeresége 3 dB, az adóé nincs megadva.\par
a) Hol van az interferenciazóna határa?\par b) Mekkora a legnagyobb és a legkisebb vett teljesítmény aránya, és adott távolságban milyen vevőmagasságnál lépnek fel?\par c) Mekkora a szakaszcsillapítás a zónán kívül?`,
  ker: [R`a) $r_0$`, R`b) az arány, $h_{\max}$ és $h_{\min}$`, R`c) $a_{sz}$`],
  sym: [['h_T', 'az adóantenna magassága', '$50$\\,m', 'm', 'a'], ['h_R', 'a vevőantenna magassága', '$2$\\,m', 'm', 'b'], ['r', 'távolság', '', 'm', 'c'],
    ['G_R', 'a vevőantenna nyeresége', '$3$\\,dB', 'dB', 'd'], ['G_T', 'az adóantenna nyeresége', '', 'dB', 'e'],
    ['\\lambda', 'hullámhossz', '$1/3$\\,m', 'm'], ['r_0', 'zónahatár', '?', 'm'], GAMMA, EMAX, EMIN,
    ['h_{\\max}', 'az első maximum magassága', '?', 'm'], ['h_{\\min}', 'a föld feletti első minimum magassága', '?', 'm'], ASZ],
  test: elm(R`Ugyanabból az argumentumból jön minden válasz: $x=2\pi h_Th_R/\lambda r$. Maximum $\pi/2$-nél, minimum $\pi$-nél van.`)
    + lep('a) Zónahatár', R`A legtávolabbi maximum.`)
    + beh('a h_T 50\\un{m}', 'b h_R 2\\un{m}')
    + kep(R`r_0=\frac{4\cdot\ca{50}\cdot\cb{2}}{1/3}=\res{1200\un{m}}`) + jegy('behelyettesítés')
    + lep('b) Az arány és a magasságok', R`Rögzített $r$ mellett $h_R$ a változó.`)
    + kep(R`\frac{|E_{\max}|^2}{|E_{\min}|^2}=\frac{(1+|\Gamma|)^2}{(1-|\Gamma|)^2}\ \xrightarrow{\ \Gamma=-1\ }\ \infty`) + jegy('tétel')
    + kep(R`h_{\max}=\frac{\lambda\cc{r}}{4\ca{h_T}}=\res{\frac{\cc{r}}{600}}\qquad h_{\min}=\frac{\lambda\cc{r}}{2\ca{h_T}}=\res{\frac{\cc{r}}{300}}`) + jegy('átrendezés', 'méterben')
    + lep('c) A zónán kívül', R`Ha $r\gg1200$ m, a szinusz az argumentumával közelíthető. A távolság és az adó nyeresége nincs megadva, ezért képlet a válasz.`)
    + beh('d G_R 3\\un{dB}')
    + kep(R`a_{sz}=20\lg\frac{\cc{r}^2}{\ca{50}\cdot\cb{2}}-\cd{3}-\ce{G_T}=\res{40\lg\cc{r}-43-\ce{G_T}}`) + jegy('behelyettesítés', R`$r$ méterben`),
  ered: [R`\text{a) }1200\ \text{m}\qquad\text{b) }\infty,\ \ h_{\max}=r/600,\ \ h_{\min}=r/300`, R`\text{c) }a_{sz}=40\lg r-43-G_T\ \ \text{dB}`],
});

// ==================== Analóg moduláció ====================
uj({
  id: 'r19_3', tema: 5, mod: 'szerk', cim: 'FM-rendszer 50 kHz-es sávban',
  forras: K + R` és ` + P + R`. Ugyanez 40 kHz-es sávval: \ref{ai5_11}. szakasz`,
  szoveg: R`Egy FM-rendszer alapsávi jelének legnagyobb frekvenciája 8 kHz, a vivő 1,5 GHz, a modulált jel sávszélessége 50 kHz. A modulált jel $s(t)=5\cos(a\pi t+\varphi+b\sin(c\pi t))$, ahol $t$ ms-ban értendő. Mekkora $a$, $b$ és $c$?`,
  ker: [R`$a$, $b$, $c$`],
  sym: [['f_m', 'a legnagyobb moduláló frekvencia', '$8$\\,kHz', 'Hz', 'a'], ['f_v', 'vivőfrekvencia', '$1{,}5$\\,GHz', 'Hz', 'b'], ['B_v', 'a modulált jel sávszélessége', '$50$\\,kHz', 'Hz', 'c'],
    ['f_D', 'frekvencialöket', '', 'Hz'], ['\\varphi', 'kezdőfázis', '', 'rad'], ['t', 'idő, a képletben ms-ban', '', 'ms'],
    ['a', 'a vivő tagjának szorzója', '?', '1'], ['b', 'fázislöket', '?', 'rad'], ['c', 'a moduláló tag szorzója', '?', '1']],
  test: elm(R`A $t$ együtthatója mindig $2\pi f$. Ha $t$ ms-ban áll, $f$ kHz-ben kell. A $b$ a fázislöket, a frekvencialöket ebből $bf_m$.`)
    + lep('A két frekvencia', R`Az 1,5 GHz $1{,}5\cdot10^6$ kHz.`)
    + beh('b f_v 1{,}5\\cdot10^6', 'a f_m 8')
    + kep(R`a\pi=2\pi\cdot\cb{1{,}5\cdot10^6}\Rightarrow a=\res{3\cdot10^6}\qquad c\pi=2\pi\cdot\ca{8}\Rightarrow c=\res{16}`) + jegy('behelyettesítés')
    + lep('A löket és a fázis kapcsolata', R`A fázis deriváltjának legnagyobb értéke adja a löketet.`)
    + kep(R`f_D=\frac1{2\pi}\max\left|\frac{d}{dt}\,b\sin(16\pi t)\right|=8b\un{kHz}`) + jegy('deriválás', 'a koszinusz legnagyobb értéke 1')
    + lep('A Carson-szabály', R`A sávból a löket, abból $b$.`)
    + beh('c B_v 50\\un{kHz}')
    + kep(R`\cc{50}=2(\ca{8}+f_D)\ \Rightarrow\ f_D=17\un{kHz}\qquad b=\frac{17}{\ca{8}}=\res{2{,}125}`) + jegy('átrendezés'),
  ered: [R`a=3\cdot10^6\qquad b=2{,}125\qquad c=16`],
});

// ==================== Alapsávi átvitel ====================
uj({
  id: 'r22_1', tema: 6, mod: 'r', cim: 'Szemábra: négyszög és trapéz elemi jel', forras: P + R`, 7.1. példa`,
  szoveg: R`Rajzoljuk fel az 1011 sorozat PAM-jelét és a szemábrát\par a) $T$ szélességű négyszög elemi jellel,\par b) olyan trapézzal, amely $T/2$ alatt fut fel, $T$-ig állandó, és $3T/2$-re tűnik el!\par Hová tegyük a mintavételt?`,
  ker: ['a két PAM-jel', 'a két szemábra és a jó mintavételi hely'],
  sym: [['T', 'jelzési idő', '', 's'], ['h(t)', 'elemi jel', '', 'V'], ['h_0', 'az elemi jel csúcsa', '', 'V', 'a'], ['d_k', R`szimbólum: az 1 bit $+1$, a 0 bit $-1$`, '', '1', 'b'],
    ['k', 'az időrés sorszáma', '', '1'], ['t_0', 'a mintavétel helye az időrésen belül', '?', 's'], ['s(t)', 'PAM-jel', '', 'V']],
  test: elm(R`A PAM-jel az eltolt és előjelezett elemi jelek összege. A szemábra az összes lehetséges időrés egymásra rajzolva. Ott vegyél mintát, ahol a szem a legnyitottabb.`)
    + lep('A szimbólumok', R`Az 1011 sorozatból előjelek lesznek.`)
    + kep(R`s(t)=\textstyle\sum_k\cb{d_k}\,h(t-kT)\qquad\cb{d_k}=+1,\,-1,\,+1,\,+1`) + jegy('definíció')
    + rajz('A két PAM-jel', tikz('x=2.1cm,y=.75cm', R`
\draw[tengely] (0,0) -- (4.8,0) node[right] {$t/T$};\draw[tengely] (0,-1.3) -- (0,1.5) node[left] {$s$};
\draw[line width=1pt] (0,1) -- (1,1) -- (1,-1) -- (2,-1) -- (2,1) -- (4,1) -- (4,0);
\foreach \x in {1,2,3,4} \node[below,font=\scriptsize] at (\x,-1.1) {\x};
\begin{scope}[yshift=-3.1cm]
\draw[tengely] (0,0) -- (4.8,0) node[right] {$t/T$};\draw[tengely] (0,-1.3) -- (0,1.5) node[left] {$s$};
\draw[line width=1pt] (0,0) -- (.5,1) -- (1,1) -- (1.5,-1) -- (2,-1) -- (2.5,1) -- (4,1) -- (4.5,0);
\foreach \x in {1,2,3,4} \node[below,font=\scriptsize] at (\x,-1.1) {\x};
\end{scope}`),
      ['Felül a négyszög, alul a trapéz. A trapéz minden időrés első felében összeér az előző jellel.'])
    + '\\clearpage\n' + lep('A szemábrák', R`Két időrésnyi szakaszt rajzolunk minden lehetséges bitváltással.`)
    + rajz('A két szemábra', tikz('x=2.2cm,y=.85cm', R`
\foreach \o in {0,3} {\draw[tengely] (\o,0) -- (\o+2.3,0) node[below] {$t$};\draw (\o,1) -- (\o+2,1);\draw (\o,-1) -- (\o+2,-1);\node[left] at (\o,1) {$h_0$};\node[left] at (\o,-1) {$-h_0$};}
\foreach \x in {0,1,2} \draw[szagg] (\x,-1) -- (\x,1);
\foreach \x in {3,4} {\draw (\x,1) -- (\x+.5,-1);\draw (\x,-1) -- (\x+.5,1);\draw[szagg] (\x+.75,-1.35) -- (\x+.75,1.35);\node[above] at (\x+.75,1.3) {minta};}`),
      ['A négyszög szeme mindenhol nyitott. A trapézé a felfutás közepén bezárul, a második félidőben teljesen nyitott.'])
    + lep('A mintavétel helye', R`A trapéznál csak a lapos részen nincs áthallás az előző bitből.`)
    + kep(R`t=kT+t_0\qquad\res{T/2\le t_0\le T}\ \Rightarrow\ s=\pm\ca{h_0}`) + jegy('tétel', R`középen, $3T/4$-nél a legbiztosabb`),
  ered: [R`\text{négyszög: végig nyitott}\qquad\text{trapéz: }T/2\le t_0\le T\ \text{között áthallásmentes}`],
});

uj({
  id: 'r22_2', tema: 6, mod: 'sz', cim: 'Áthallásmentes sebességek háromszög spektrumnál', forras: P + R`, 7.2. példa`,
  szoveg: R`Gondoljuk át, milyen jelzési sebességek esetén nincs szimbólumközti áthallás, ha az elemi jel spektruma
\[H(f)=\begin{cases}\frac1B(1-|f/B|),&\text{ha }|f|\le B\\0,&\text{egyébként}\end{cases}\]
Gondoljuk át azt is, mi a következménye annak, ha a jelzési sebesség kicsi az elemi jel sávszélességéhez képest!`,
  ker: ['az áthallásmentes jelzési sebességek', 'a kis sebesség következménye'],
  sym: [['B', 'az elemi jel sávszélessége', '', 'Hz', 'a'], ['n', 'pozitív egész szám', '', '1', 'b'], ['H(f)', 'az elemi jel spektruma', '', 'V/Hz'], ['h(t)', 'az elemi jel', '', 'V'],
    ['T', 'jelzési idő', '?', 's'], ['R_s', 'jelzési sebesség', '?', 'Bd'], ['k', 'a szomszédos időrés sorszáma', '', '1']],
  test: elm(R`Nincs áthallás, ha $h(kT)=0$ minden $k\ne0$-ra. A háromszög spektrum időfüggvénye négyzetes $\sin x/x$.`)
    + lep('Az időfüggvény', R`A spektrum területe 1, ezért $h(0)=1$.`)
    + kep(R`h(t)=\left(\frac{\sin\pi\ca{B}t}{\pi\ca{B}t}\right)^2`) + jegy('tétel', 'inverz Fourier-transzformáció')
    + lep('A nullhelyek', R`A számláló ott nulla, ahol $\pi Bt$ a $\pi$ egész többszöröse. A $T$ minden többszörösének ilyen helyre kell esnie.`)
    + kep(R`T=\frac{\cb{n}}{\ca{B}}\ \Rightarrow\ \res{R_s=\frac{\ca{B}}{\cb{n}}},\qquad\cb{n}=1,\ 2,\ 3,\ \ldots`) + jegy('átrendezés')
    + rajz('Az elemi jel és a nullhelyei', abra('width=11cm,height=5cm,xlabel={$Bt$},ylabel={$h$},xmin=-3.2,xmax=3.2,ymin=0,ymax=1.1,xtick={-3,-2,-1,0,1,2,3}',
      R`\addplot[black,domain=-3.1:3.1,samples=160] {(abs(x)<0.001) ? 1 : (sin(180*x)/(pi*x))^2};`),
      ['A leggyorsabb áthallásmentes mintavétel minden egész $Bt$ helyen van, ez $R_s=B$.'])
    + lep('Ha a sebesség kicsi', R`Áthallás most sincs, de a sáv kihasználása $n$-szer rosszabb.`)
    + kep(R`\frac{R_s}{\ca{B}}=\frac1{\cb{n}}`) + jegy('átalakítás', 'ugyanakkora sávban kevesebb szimbólum megy át')
    + fig(R`A $B$-nél gyorsabb jelzés biztosan áthallásos. A lassabb csak akkor jó, ha $B$ egész osztója: például $0{,}8B$ nem jó.`),
  ered: [R`R_s=B/n\quad(n=1,\ 2,\ \ldots)\qquad\text{kis }R_s\text{: pazarló sávkihasználás}`],
});

uj({
  id: 'r22_4', tema: 6, mod: 'sz', cim: 'Hibavalószínűség Gauss-zajban, 2, 4 és 8 szinten', forras: P + R`, 7.4. példa`,
  szoveg: R`Egy szimbólumközti áthallástól mentes bináris szinkron PAM jel mintái a vevőszűrő utáni ponton $\pm1{,}2$ V értékűek. A vonali jelet szélessávú additív Gauss zaj zavarja, amely miatt a vevő döntő áramkörének bemenetén a jelmintákhoz nulla várható értékű, 0,3 V szórású, normális eloszlású zaj adódik.\par
Határozzuk meg az átvitel hibavalószínűségét! Hogyan alakul a hibavalószínűség négy-, illetve nyolcszintű rendszer esetében, ha feltételezzük, hogy az egyes szintek előfordulási valószínűsége azonos? Hogyan változik a jelteljesítmény a szintek számának függvényében?`,
  ker: [R`$P_e$ két, négy és nyolc szinten`, R`$P$ (jelteljesítmény)`],
  sym: [['h_0', 'a küszöbtől mért fél szinttávolság', '$1{,}2$\\,V', 'V', 'a'], ['\\sigma', 'a zaj szórása', '$0{,}3$\\,V', 'V', 'b'], ['L', 'a szintek száma', '', '1', 'c'],
    ['\\Phi', 'a normális eloszlásfüggvény', '', '1'], ['P_e', 'szimbólumhiba valószínűsége', '?', '1'], ['P', R`a minták átlagteljesítménye $1\,\Omega$-on`, '?', 'W'], ['d', R`szint: $\pm1,\pm3,\ldots,\pm(L-1)$`, '', '1']],
  test: elm(R`Hiba akkor van, ha a zaj nagyobb, mint a legközelebbi küszöb távolsága. A szélső szintek csak egy irányban, a belsők két irányban hibázhatnak. A könyvben $\Phi$ eloszlásfüggvény, ezért $\Phi(-4)$ a felső farok is.`)
    + lep('Két szint', R`A két szimmetrikus eset valószínűsége azonos.`)
    + beh('a h_0 1{,}2\\un{V}', 'b \\sigma 0{,}3\\un{V}')
    + kep(R`P_e=\Phi\!\left(-\frac{\ca{1{,}2}}{\cb{0{,}3}}\right)=\Phi(-4)=\res{3{,}17\cdot10^{-5}}`) + jegy('behelyettesítés', 'táblázatból')
    + lep('Négy és nyolc szint', R`A szinttávolságot megtartjuk, az $L$ szint között $L-1$ küszöb van.`)
    + kep(R`P_e=2\frac{\cc{L}-1}{\cc{L}}\Phi\!\left(-\frac{\ca{h_0}}{\cb{\sigma}}\right)`) + jegy('tétel')
    + kep(R`\cc{L=4}:\ \res{4{,}75\cdot10^{-5}}\qquad\cc{L=8}:\ \res{5{,}54\cdot10^{-5}}`) + jegy('számérték', 'alig romlik')
    + lep('A jelteljesítmény', R`Az egyenlő valószínűségű páratlan szintek négyzetátlaga $(L^2-1)/3$.`)
    + kep(R`P=\ca{h_0}^2\,\overline{d^2}=\ca{1{,}2}^2\cdot\frac{\cc{L}^2-1}{3}`) + jegy('átalakítás')
    + kep(R`\cc{L=2}:\ 1{,}44\qquad\cc{L=4}:\ 7{,}2\qquad\cc{L=8}:\ 30{,}24\un{W}`) + jegy('számérték', R`$1:5:21$ arány`)
    + fig(R`A felvétel diája a $\Phi(x)$ jellel a felső farok integrálját jelöli, ezért ír $\Phi(h_0/\sigma)$-t. A szám ugyanaz, csak a jelölés más. A közel azonos hibaarány ára az 5-szörös, illetve 21-szeres teljesítmény.`),
  ered: [R`P_e=3{,}17\cdot10^{-5},\ \ 4{,}75\cdot10^{-5},\ \ 5{,}54\cdot10^{-5}`, R`P=1{,}44,\ \ 7{,}2,\ \ 30{,}24\ \text{W}`],
});

module.exports = { G };
