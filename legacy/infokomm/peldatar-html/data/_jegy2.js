// A hivatalos gyakorlatjegyzet kimaradt mintapéldái, 2. rész (kép, műsorszórás, GSM).
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, abra, sor, feladat } = require('./_gyak_h.js');
const { J } = require('./_jegy1.js');
const G = [];
const uj = o => G.push(feladat(o));

uj({ id: 'j7_4', tema: 8, mod: 'sz', cim: 'Színezet és telítettség pszichofizikai értelmezése', forras: J('P.7.4', '53 és 54'),
  szoveg: R`A CIE színdiagram segítségével határozzuk meg az FCC szabvány szerinti alapszínek (a televíziózásban használt alapszínek) domináns hullámhosszát és színtartalmát! A számolás során szemléltessük a színkoordináták származtatását! Fehérnek érzékeljük-e a három alapszín azonos súlyokkal képzett eredőjét?`,
  ker: [R`$x,\ y$, $\lambda_d$ és $p$ alapszínenként`, 'fehér-e az egyenlő keverék'],
  sym: [['R', 'a vörös alapszín súlya', '', '1', 'a'], ['G', 'a zöld alapszín súlya', '', '1', 'b'], ['B', 'a kék alapszín súlya', '', '1', 'c'], ['X', 'az első CIE színösszetevő', '', '1'], ['Y', 'a második CIE színösszetevő, a világosság', '', '1'], ['Z', 'a harmadik CIE színösszetevő', '', '1'],
    ['x', 'vízszintes színkoordináta', '?', '1'], ['y', 'függőleges színkoordináta', '?', '1'], ['E', 'az egyenlő energiájú fehér pontja', '', '1'], ['\\lambda_d', 'domináns hullámhossz', '?', 'nm'], ['p', 'színtartalom (telítettség)', '?', '1']],
  test: elm(R`A CIE a Nemzetközi Világítástechnikai Bizottság, az FCC az amerikai hírközlési hatóság. A színkoordináta az $(X,\ Y,\ Z)$ pont vetítése az $X+Y+Z=1$ síkra. Az $E$ pontból a színen át húzott egyenes a patkót a domináns hullámhossznál metszi. A színtartalom az $E$-től a színig és az $E$-től a patkóig mért távolság aránya.`)
    + lep('Az átszámítás', R`Az alapszíneknél egy súly 1, a többi 0, ezért a mátrix oszlopait kapjuk.`)
    + kep(R`\begin{pmatrix}X\\Y\\Z\end{pmatrix}=\begin{pmatrix}0{,}61&0{,}17&0{,}2\\0{,}3&0{,}59&0{,}11\\0&0{,}07&1{,}12\end{pmatrix}\begin{pmatrix}\ca{R}\\\cb{G}\\\cc{B}\end{pmatrix}`) + jegy('definíció')
    + lep('Vetítés', R`Mindhárom összetevőt az összegükkel osztjuk.`)
    + kep(R`x=\frac{X}{X+Y+Z}\qquad y=\frac{Y}{X+Y+Z}`) + jegy('tétel', 'az origóból húzott egyenes és a sík metszéspontja')
    + beh('a R 1', 'b G 1', 'c B 1')
    + kep(R`\begin{array}{c|cccc|cc}&X&Y&Z&\text{összeg}&x&y\\\hline\ca{R=1}&0{,}61&0{,}30&0&0{,}91&0{,}67&0{,}33\\\cb{G=1}&0{,}17&0{,}59&0{,}07&0{,}83&0{,}20&0{,}71\\\cc{B=1}&0{,}20&0{,}11&1{,}12&1{,}43&0{,}14&0{,}08\end{array}`) + jegy('számérték', 'soronként a másik két súly nulla')
    + lep('Leolvasás a diagramról', R`Vonalzóval húzd meg a három egyenest az $E$ pontból. A két leolvasott adat közelítő.`)
    + kep(R`\begin{array}{c|ccc}&\text{vörös}&\text{zöld}&\text{kék}\\\hline\lambda_d\ [\text{nm}]&610&535&470\\p&1{,}0&0{,}8&0{,}9\end{array}`) + jegy('számérték')
    + rajz('A patkó és a szerkesztés', abra('width=9cm,height=9.5cm,xmin=0,xmax=0.82,ymin=0,ymax=0.9,xtick={0.2,0.4,0.6,0.8},ytick={0.2,0.4,0.6,0.8},xlabel={$x$},ylabel={$y$}', R`
\addplot[smooth] coordinates {(0.1741,0.005) (0.144,0.0297) (0.1241,0.0578) (0.0913,0.1327) (0.0454,0.295) (0.0082,0.5384) (0.0139,0.7502) (0.0743,0.8338) (0.1547,0.8059) (0.2296,0.7543) (0.3016,0.6923) (0.3731,0.6245) (0.4441,0.5547) (0.5125,0.4866) (0.5752,0.4242) (0.627,0.3725) (0.6658,0.334) (0.6915,0.3083) (0.7347,0.2653)};
\addplot[dashed] coordinates {(0.1741,0.005) (0.7347,0.2653)};
\addplot[line width=0.5pt] coordinates {(0.6703,0.3297) (0.2048,0.7108) (0.1399,0.0769) (0.6703,0.3297)};
\addplot[dashed] coordinates {(0.3333,0.3333) (0.668,0.3296)};
\addplot[dashed] coordinates {(0.3333,0.3333) (0.1812,0.7917)};
\addplot[dashed] coordinates {(0.3333,0.3333) (0.1254,0.0574)};
\addplot[only marks,mark=o] coordinates {(0.6703,0.3297) (0.2048,0.7108) (0.1399,0.0769) (0.3333,0.3333)};
\node[right] at (axis cs:0.675,0.335) {R, 610 nm};
\node[above right] at (axis cs:0.16,0.80) {G, 535 nm};
\node[right] at (axis cs:0.30,0.027) {B, 470 nm};
\node[below right] at (axis cs:0.3333,0.333) {$E$};`), [R`Tömör háromszög: a televízióval előállítható színek.`, R`Szaggatott sugarak: a domináns hullámhosszak szerkesztése.`])
    + rajz('A színkoordináta származtatása', tikz('x=1cm,y=1cm', R`\draw[tengely] (0,0) -- (4.2,0) node[right] {$Y$};
\draw[tengely] (0,0) -- (0,3.4) node[above] {$Z$};
\draw[tengely] (0,0) -- (-2.3,-1.6) node[left] {$X$};
\draw (3,0) -- (0,2.5) -- (-1.65,-1.15) -- cycle;
\draw[szagg,-{Stealth}] (0,0) -- (1.2,1.2) node[right] {$(X,\ Y,\ Z)$};
\draw (0.5,0.5) circle (2pt);
\draw[szagg] (0.5,0.5) -- (0.5,-0.45) node[below] {$(x,\ y)$};
\node[right] at (1.8,-0.8) {$X+Y+Z=1$};`), [R`Az origóból húzott egyenes döfi az egységsíkot, a döféspontot az $XY$ síkra vetítjük.`])
    + lep('Fehér-e az egyenlő keverék?', R`A három sor összege adja az eredőt.`)
    + kep(R`(X,\ Y,\ Z)=(0{,}98,\ 1,\ 1{,}19)\ \Rightarrow\ (x,\ y)=\res{(0{,}31,\ 0{,}32)}`) + jegy('behelyettesítés', 'az $E$ fehér $(0{,}33,\\ 0{,}33)$')
    + fig(R`Gyakorlatilag fehér, de nem pontosan az $E$ pont. A jegyzet $x\cong y\cong0{,}31$ értéket ír, és a hullámhosszakat a kék, zöld, vörös sorrendben sorolja fel. Ne párosítsd őket az R, G, B sorrenddel!`),
  ered: [R`\text{R: }(0{,}67,\ 0{,}33),\ 610\ \text{nm},\ 1{,}0`, R`\text{G: }(0{,}20,\ 0{,}71),\ 535\ \text{nm},\ 0{,}8`, R`\text{B: }(0{,}14,\ 0{,}08),\ 470\ \text{nm},\ 0{,}9`, R`\text{az egyenlő keverék majdnem fehér}`] });

uj({ id: 'j7_6', tema: 8, mod: 'r', cim: 'A kompozit videojel és rokonai', forras: J('P.7.6', '55'),
  szoveg: R`Ismertessük és hasonlítsuk össze a háztartási képfeldolgozó eszközök jellegzetes interfészeit! Miből áll a kompozit videojel, és miért fér meg benne egymás mellett a világosság és a színesség?`,
  ker: ['az interfészek jelei', 'a kompozit jel szerkezete', 'a minőségi sorrend'],
  sym: [['Y', 'világosságjel a szinkronokkal', '', '1'], ['P_b', 'analóg kék színkülönbségi jel', '', '1'], ['P_r', 'analóg vörös színkülönbségi jel', '', '1'], ['C_b', 'digitális kék színkülönbségi jel', '', '1'], ['C_r', 'digitális vörös színkülönbségi jel', '', '1'], ['f_h', 'sorfrekvencia', '', 'Hz', 'a'], ['B_Y', 'a világosságjel sávszélessége', '', 'Hz', 'b'], ['n', 'a fésűfog sorszáma', '', '1']],
  test: elm(R`A videojel soronként majdnem ismétlődik, ezért a spektruma fésűs: a sorfrekvencia többszörösei körül keskeny fogak vannak, közöttük üres helyek. A színesség fogait ezekbe az üres helyekbe tolják.`)
    + lep('Az interfészek', R`Minél kevesebb vezetéken osztoznak a jelek, annál jobban zavarják egymást.`)
    + kep(R`\begin{array}{l|l|l}\text{név}&\text{külön jelek}&\text{megjegyzés}\\\hline\text{RGB}&R,\ G,\ B&\text{a }G\text{ viszi a szinkront}\\\text{komponens}&Y,\ P_b,\ P_r&\text{három RCA, a legjobb analóg}\\\text{S-video}&Y,\ \text{színesség}&\text{négypólusú csatlakozó}\\\text{CVBS}&\text{egyetlen összegjel}&\text{egy RCA}\\\text{HDMI}&Y,\ C_b,\ C_r&\text{digitális, három soros folyam}\end{array}`) + jegy('definíció')
    + lep('A betűszavak', R`CVBS: Composite Video Blanking and Synchron, kompozit jel kioltással és szinkronnal. RCA: egyeres koaxiális dugó. HDMI: High Definition Multimedia Interface. A 21 pólusú SCART csatlakozón RGB, CVBS és S-video is mehet, de nem minden készülék használja mindet.`)
    + lep('A kompozit jel', R`A világosságjelben van a sor és a kép szinkronja, a sávja kb. 5 MHz. A két színkülönbségi jelből készül a színesség (krominancia).`) + beh('b B_Y 5\\un{MHz}', 'a f_h 15{,}625\\un{kHz}')
    + kep(R`\text{fogak: }n\ca{f_h}\le\cb{B_Y}\ \Rightarrow\ n\le\frac{\cb{5000}}{\ca{15{,}625}}=320`) + jegy('számérték', 'kiegészítés 625 soros rendszerre')
    + rajz('A két fésű egymásban', tikz('x=1cm,y=1cm', R`\draw[tengely] (0,0) -- (9,0) node[right] {$f$};
\foreach \i in {1,...,7}{\draw (\i-0.12,0) -- (\i,1.5) -- (\i+0.12,0);}
\foreach \i in {3.5,4.5,5.5,6.5}{\draw[szagg] (\i-0.12,0) -- (\i,0.8) -- (\i+0.12,0);}
\draw[<->,vekony] (1,1.7) -- (2,1.7) node[midway,above] {$f_h$};`), [R`Tömören a világosság, szaggatva a színesség fogai. Nem esnek egymásra.`])
    + fig(R`Az S-video képe valamivel jobb, mint a CVBS-é, mert a két összetevőt nem adják össze. A komponens még jobb, mert a két színkülönbségi jel is külön megy.`),
  ered: [R`\text{analóg minőség: CVBS}<\text{S-video}<\text{komponens}`, R`\text{CVBS}=\text{világosság, szinkron és színesség egy jelben}`] });

const FK = ['F', 'a venni kívánt adó vivője', '', 'kHz', 'a'];
uj({ id: 'j8_2', tema: 9, mod: 'r', cim: 'Hol van a Kossuth Rádió tükörfrekvenciája?', forras: J('P.8.2', '76'),
  szoveg: R`Hol van a Kossuth Rádió tükörfrekvenciája? A középhullámú adó vivője 540 kHz, a szuperheterodin vevő középfrekvenciája 455 kHz. Vizsgáljuk a felső és az alsó keverést is!`,
  ker: [R`$f_o$ és $f_t$ mindkét keveréssel`],
  sym: [FK, ['f_{KF}', 'középfrekvencia', '', 'kHz', 'b'], ['f_o', 'helyi oszcillátor frekvenciája', '?', 'kHz'], ['f_t', 'tükörfrekvencia', '?', 'kHz']],
  test: elm(R`A keverő után minden olyan adó a középfrekvenciára kerül, amely az oszcillátortól $f_{KF}$ távolságra van. Ilyen kettő van, a nem kívánt a tükör. Ezt csak a keverő előtti, rádiófrekvenciás (RF) szűrő tudja kivenni.`)
    + lep('Felső keverés', R`Az oszcillátor az adó felett jár.`) + beh('a F 540', 'b f_{KF} 455')
    + kep(R`f_o=\ca{540}+\cb{455}=\res{995\un{kHz}}`) + jegy('behelyettesítés')
    + kep(R`f_t=\ca{540}+2\cdot\cb{455}=\res{1450\un{kHz}}`) + jegy('számérték', 'bőven a középhullámú sávban van')
    + lep('Alsó keverés', R`A negatív frekvencia ugyanaz a valós jel, mint az abszolút értéke.`)
    + kep(R`f_o=\ca{540}-\cb{455}=\res{85\un{kHz}}\qquad f_t=|\ca{540}-2\cdot\cb{455}|=\res{370\un{kHz}}`) + jegy('behelyettesítés')
    + rajz('A felső keverés', tikz('x=0.0062cm,y=1cm', R`\draw[tengely] (0,0) -- (1700,0) node[right] {$f$ [kHz]};
\foreach \f/\h/\l in {455/1/KF,540/1.3/adó,995/1.6/oszcillátor,1450/1.3/tükör}{\draw (\f,0) -- (\f,\h) node[above,font=\scriptsize] {\l};}
\node[below left,font=\scriptsize] at (475,0) {455};
\node[below right,font=\scriptsize] at (520,0) {540};
\node[below,font=\scriptsize] at (995,0) {995};
\node[below,font=\scriptsize] at (1450,0) {1450};
\draw[<->,vekony] (540,0.6) -- (995,0.6) node[midway,above] {455};
\draw[<->,vekony] (995,0.6) -- (1450,0.6) node[midway,above] {455};`), [R`Az adó és a tükör szimmetrikus az oszcillátorra.`])
    + rajz('A vevő blokkvázlata', tikz('x=1cm,y=1cm', R`\node[blokk] (r) at (0,0) {RF szűrő};
\node[draw,circle] (x) at (2.2,0) {$\times$};
\node[blokk] (k) at (4.3,0) {KF szűrő};
\node[blokk] (d) at (6.9,0) {demodulátor};
\node[blokk] (o) at (2.2,-1.7) {oszcillátor};
\draw[nyil] (-1.9,0) -- (r); \draw[nyil] (r) -- (x); \draw[nyil] (x) -- (k); \draw[nyil] (k) -- (d); \draw[nyil] (d) -- (9.2,0) node[right] {hang};
\draw[nyil] (o) -- (x);
\draw[szagg] (o) -| (r);`), [R`Az RF szűrő laza és az oszcillátorral együtt hangolódik (szaggatva).`, R`A KF szűrő meredek és rögzített. A szomszéd adók 9 kHz-re vannak.`])
    + fig(R`A gyakorlatban felső keverést használnak, mert így az oszcillátornak kisebb relatív tartományt kell átfognia.`),
  ered: [R`\text{felső: }f_o=995,\ f_t=1450\ \text{kHz}\qquad\text{alsó: }f_o=85,\ f_t=370\ \text{kHz}`] });

uj({ id: 'j8_6', tema: 9, mod: 'sz', cim: 'Játék a sakktáblával a TV képén', forras: J('P.8.6', '79 és 80'),
  szoveg: R`Tévénk képernyőjén épp' egy üres (FeFe) sakktábla látszódik.\par (a) Hogyan néz ki a továbbítandó jel időfüggvénye közvetlenül az AM-VSB moduláció előtt?\par (b) Hogyan változik ez a jel, ha a sötét négyzetek nem feketék, hanem 50\%-os szürkék?\par (c) És hogyan változik, ha a világos négyzetek fehér helyett sárga (RGB = [1 1 0]) színűek? Mit lát ebből egy FeFe néző?`,
  ker: ['a) egy sor időfüggvénye', 'b) a szürke szintje', 'c) a sárga szintje és a látvány'],
  sym: [['Y', 'világosság 0 és 1 között', '', '1', 'a'], ['\\gamma', 'a képcső kitevője', '', '1', 'b'], ['s', 'a moduláció előtti jel', '?', '1'], ['f_k', 'képfrekvencia', '', 'Hz', 'c'], ['N_s', 'sorok száma', '', '1', 'd'], ['T_s', 'egy sor ideje', '?', 's'], ['t', 'idő', '', 's'], ['R', 'vörös összetevő', '', '1'], ['G', 'zöld összetevő', '', '1'], ['B', 'kék összetevő', '', '1']],
  test: elm(R`FeFe: fekete-fehér. AM-VSB: csonka oldalsávos amplitúdómoduláció. A fekete szint 0,3, a fehér 1, a szinkron 0. A képcső fénye a vezérlés $\gamma\approx2{,}2$ hatványával arányos, ezért az adó előre gyököt von (gammaelőtorzítás).`)
    + lep('a) Az időzítés', R`A 64 mikroszekundumból 52 a kép, 12 a szünet a sorszinkronnal.`) + beh('c f_k 25', 'd N_s 625')
    + kep(R`T_s=\frac{1}{\cc{f_k}\cd{N_s}}=\frac{1}{\cc{25}\cdot\cd{625}}=\res{64\un{\mu s}}`) + jegy('behelyettesítés')
    + kep(R`\frac{52\un{\mu s}}{8}=6{,}5\un{\mu s}\ \text{négyzetenként}`) + jegy('számérték', 'ha a tábla kitölti a képet')
    + rajz('Egy sor a sakktábla képéből', abra('width=14cm,height=5cm,xmin=0,xmax=68,ymin=0,ymax=1.2,xtick={1.5,6.2,12,25,38,51,64},xticklabels={{1{,}5},{6{,}2},12,25,38,51,64},ytick={0.3,0.811,1},yticklabels={{0{,}3},{0{,}811},1},xlabel={$t$ [$\\mu$s]},ylabel={$s$}', R`
\addplot[mark=none] coordinates {(0,0.3) (1.5,0.3) (1.5,0) (6.2,0) (6.2,0.3) (12,0.3) (12,1) (18.5,1) (18.5,0.3) (25,0.3) (25,1) (31.5,1) (31.5,0.3) (38,0.3) (38,1) (44.5,1) (44.5,0.3) (51,0.3) (51,1) (57.5,1) (57.5,0.3) (64,0.3) (65.5,0.3) (65.5,0) (68,0)};
\addplot[dashed] coordinates {(18.5,0.811) (25,0.811)};
\addplot[dashed] coordinates {(31.5,0.811) (38,0.811)};
\addplot[dashed] coordinates {(44.5,0.811) (51,0.811)};
\addplot[dashed] coordinates {(57.5,0.811) (64,0.811)};`), [R`Tömören az a) jel, szaggatva a b) szürke négyzetei.`, R`Szünet: 1,5 utóváll, 4,7 szinkron, 5,8 előváll, mind mikroszekundumban, a jegyzet elnevezésével.`, R`Félképenként kb. 36 egyforma sor, utána a világos és a sötét helyet cserél.`])
    + lep('b) 50 százalékos szürke', R`Nem 0,65 lesz, mert előbb jön az előtorzítás.`) + beh('a Y 0{,}5', 'b \\gamma 2{,}2')
    + kep(R`s=0{,}3+0{,}7\,\ca{Y}^{1/\cb{\gamma}}=0{,}3+0{,}7\cdot\ca{0{,}5}^{1/\cb{2{,}2}}=\res{0{,}811}`) + jegy('behelyettesítés')
    + lep('c) Sárga (kiegészítés)', R`A jegyzet ezt szóbeli kiegészítésre hagyta. Az előtorzítás az RGB jeleken történik, a 0 és az 1 nem változik. Ezért a világosságjel egyszerű súlyozott összeg.`)
    + kep(R`Y_{\text{jel}}=0{,}3R+0{,}59G+0{,}11B=0{,}3+0{,}59=0{,}89`) + jegy('számérték', '$R=1$, $G=1$, $B=0$')
    + kep(R`s=0{,}3+0{,}7\cdot0{,}89=\res{0{,}923}`) + jegy('számérték', 'erre ül rá a színsegédvivő')
    + fig(R`A színt a PAL rendszer kvadratúramodulációval (QAM), a SECAM két frekvenciamodulált segédvivővel viszi. A FeFe néző világosszürke négyzeteket lát, esetleg finom pöttyözéssel a segédvivőtől. Az AM-VSB előtt a jelet $1-s$ alakra fordítják (negatív moduláció).`),
  ered: [R`\text{a) }0{,}3\ \text{és}\ 1\ \text{váltakozik}\quad\text{b) }0{,}811\quad\text{c) }0{,}923,\ \text{világosszürke}`] });

uj({ id: 'j8_7', tema: 9, mod: 'sz', cim: 'A teletext sorai', forras: J('P.8.7', '81'),
  szoveg: R`Várhatóan mennyit kell várnunk egy kiválasztott teletext oldal megjelenésére, ha minden félkép 10 sorát használjuk a teletext jel továbbítására?`,
  ker: [R`$t_{\max}$ és $\bar t$`],
  sym: [['f_f', 'félképfrekvencia', '', '1/s', 'a'], ['N_t', 'teletextre használt sor félképenként', '', '1', 'b'], ['L', 'egy oldal sorainak száma', '', '1', 'c'], ['N_o', 'az oldalak száma', '', '1', 'd'], ['R_o', 'átvitt oldal másodpercenként', '', '1/s'], ['t_{\\max}', 'a leghosszabb várakozás', '?', 's'], ['\\bar t', 'az átlagos várakozás', '?', 's']],
  test: elm(R`Az oldalak körbe járnak. Legrosszabb esetben egy teljes kört várunk, véletlen választásnál átlagosan a felét. Felvett adatok a jegyzetből: 50 félkép másodpercenként, oldalanként 24 sor, összesen 500 oldal.`)
    + lep('Hány oldal jön másodpercenként?', R`Egy teletextsor egy TV-sorban megy át, 40 karakter, kerettel együtt 45 bájt.`) + beh('a f_f 50', 'b N_t 10', 'c L 24')
    + kep(R`R_o=\frac{\ca{f_f}\cb{N_t}}{\cc{L}}=\frac{\ca{50}\cdot\cb{10}}{\cc{24}}=20{,}83\un{\tfrac1s}`) + jegy('behelyettesítés')
    + lep('A várakozás', R`Az egész kört osztjuk az oldalsebességgel.`) + beh('d N_o 500')
    + kep(R`t_{\max}=\frac{\cd{500}}{20{,}83}=\res{24\un{s}}\qquad\bar t=\frac{t_{\max}}{2}=\res{12\un{s}}`) + jegy('számérték')
    + fig(R`Becslés: az üres sorok kihagyhatók, az ékezetekhez külön sorok kellhetnek, a 100-as oldalt sűrűbben adják, és a készülék előre is tárolhat oldalakat, ekkor szinte nincs várakozás.`),
  ered: [R`t_{\max}=24\ \text{s}\qquad\bar t=12\ \text{s}`] });

uj({ id: 'j8_8', tema: 9, mod: 'sz', cim: 'A pilotjelek szerepe az OFDM-nél', forras: J('P.8.8', '81 és 82'),
  szoveg: R`Vezetéknélküli alkalmazásokban nem alapsávi OFDM jelet használnak – hiszen annak igen nagy a relatív sávszélessége – hanem annak minden összetevőjét ugyanazzal a frekvenciával eltolva hozzák létre az antennán leadott jelet. Gondoljuk át, mi ennek a következménye az alkalmazandó pilotjelekre!`,
  ker: ['hány pilot kell legalább', 'mit tud meg belőlük a vevő'],
  sym: [['T_0', 'az OFDM időablaka', '', 's'], ['F_0', 'a vivők rasztere', '?', 'Hz'], ['F', 'a közös frekvenciaeltolás', '?', 'Hz'], ['k_1', 'az első pilot sorszáma', '', '1', 'a'], ['k_2', 'a második pilot sorszáma', '', '1', 'b'], ['f_1', 'az első pilot vett frekvenciája', '', 'Hz', 'c'], ['f_2', 'a második pilot vett frekvenciája', '', 'Hz', 'd'], ['N_p', 'a segédvivők száma DVB-T-nél', '?', '1']],
  test: elm(R`A pilot ismert, modulálatlan vivő. A DVB-T földfelszíni digitális televízió, az OFDM ortogonális frekvenciaosztásos multiplexelés, az ADSL aszimmetrikus digitális előfizetői vonal. Ahány ismeretlen, legalább annyi mérés kell.`)
    + lep('Alapsávban', R`Vezetéken, például ADSL-nél nincs eltolás, egy ismeretlen van.`)
    + kep(R`f_1=\ca{k_1}F_0\ \Rightarrow\ F_0=\frac{\cc{f_1}}{\ca{k_1}}=\frac1{T_0}`) + jegy('definíció', 'egy pilot elég')
    + lep('Eltolva', R`Két ismeretlen van, az eltolás és a raszter. Ezért legalább két pilot kell.`)
    + kep(R`\cc{f_1}=F+\ca{k_1}F_0\qquad\cd{f_2}=F+\cb{k_2}F_0`) + jegy('modell')
    + kep(R`\res{F_0=\frac{\cd{f_2}-\cc{f_1}}{\cb{k_2}-\ca{k_1}}}\qquad\res{F=\cc{f_1}-\ca{k_1}F_0}`) + jegy('átalakítás', 'a különbség a rasztert, az érték az eltolást adja')
    + lep('A valóságban', R`Sok pilot kell, mert a csatorna torzítását is üzem közben mérik velük. Ezek folyamatosak vagy időnként bekapcsolódók. A TPS (Transmission Parameters Signalling) szolgálati jelzőcsatorna.`)
    + kep(R`N_p=\underbrace{177}_{\text{folyamatos}}+\underbrace{524}_{\text{időnkénti}}+\underbrace{68}_{\text{TPS}}=\res{769}=6817-6048`) + jegy('számérték', 'a DVB-T példa adatai'),
  ered: [R`\text{alapsávban 1, eltolva legalább 2 pilot}\qquad N_p=769\ \text{(DVB-T)}`] });

uj({ id: 'j8_9', tema: 9, mod: 'sz', cim: 'A többutas terjedés hatása OFDM jelekre', forras: J('P.8.9', '82'),
  szoveg: R`Vizsgálja meg, mi a hatása az 1.8 MHz sávszélességű, vivőjű DAB jelre annak a lineáris torzításnak, amely egy 125 \textmu{}s mikrosec (többlet)késleltetésű, 12 dB (többlet)csillapítású jelút következtében lép fel!`,
  ker: ['a két jelenség', R`$|H|$ határai és periódusa`],
  sym: [['a_2', 'a visszhang többletcsillapítása', '', 'dB', 'a'], ['\\tau', 'a visszhang többletkésése', '', 's', 'b'], ['A', 'a visszhang relatív amplitúdója', '', '1', 'c'], ['H', 'a csatorna átviteli függvénye', '?', '1'], ['f', 'frekvencia', '', 'Hz'], ['f_P', 'az átvitel periódusa', '?', 'Hz'], ['F_0', 'a vivők távolsága', '', 'Hz', 'd']],
  test: elm(R`A DAB digitális hangműsorszórás. A vett jel az eredeti és egy kisebb, későbbi másolat összege. A késés a frekvenciatartományban forgó egységvektor: $e^{-j2\pi f\tau}$. Ha ez az 1-gyel egyirányú, összeadódnak, ha szembeáll, kivonódnak.`)
    + lep('Első jelenség: átfedő szimbólumok', R`A szimbólum eleje az előző késő másolatával keveredik. Ezt a szakaszt eldobjuk, csak azt értékeljük, ahol mindkét út ugyanazt a szimbólumot hozza.`)
    + lep('Második jelenség: az átviteli függvény', R`A csillapítást feszültségarányra váltjuk.`) + beh('a a_2 12')
    + kep(R`H(f)=1+\cc{A}e^{-j2\pi f\cb{\tau}}\qquad\cc{A}=10^{-\ca{12}/20}=\cc{0{,}25}`) + jegy('tétel')
    + lep('Periódus és határok', R`Egy teljes fordulat $f\tau=1$ esetén van.`) + beh('b \\tau 125\\cdot10^{-6}', 'c A 0{,}25')
    + kep(R`f_P=\frac{1}{\cb{\tau}}=\frac{1}{\cb{125\cdot10^{-6}}}=\res{8\un{kHz}}`) + jegy('behelyettesítés')
    + kep(R`|H|=1\mp\cc{0{,}25}=\res{0{,}75\ldots1{,}25}`) + jegy('számérték', '$-2{,}5$ és $+1{,}9$ dB')
    + rajz('Az átvitel nagysága', abra('width=13cm,height=4.6cm,xmin=0,xmax=17,ymin=0,ymax=1.5,xtick={4,8,12,16},ytick={0.75,1,1.25},yticklabels={{0{,}75},1,{1{,}25}},xlabel={$f$ [kHz]},ylabel={$|H|$}', R`
\addplot[domain=0:16,samples=161] {sqrt(1.0625+0.5*cos(45*x))};
\addplot[only marks,mark=o,samples at={0,1,...,16}] {sqrt(1.0625+0.5*cos(45*x))};`), [R`A körök az 1 kHz közű vivők, egy periódusra nyolc jut.`])
    + lep('A vivők', R`A visszhang vektora vivőnként nyolcad fordulatot fordul, az eredő fázis legfeljebb $\arcsin A$ szöggel tér el.`) + beh('d F_0 10^3')
    + kep(R`360^\circ\cd{F_0}\cb{\tau}=45^\circ\qquad|\Delta\varphi|\le\arcsin0{,}251=14{,}5^\circ`) + jegy('számérték', 'kiegészítés')
    + fig(R`Nincs nagy baj: a négyállapotú moduláció (4QAM) robusztus, és a csatorna vivőnként kimérhető és javítható. A „jelentős” eltérés a vivők közötti különbségre vonatkozik, mert a 8 kHz-es periódus mindössze nyolc vivőköz.`),
  ered: [R`|H|=0{,}75\ldots1{,}25\qquad f_P=8\ \text{kHz}`, R`\text{átfedő szakasz eldobva, a torzítás vivőnként javítható}`] });

uj({ id: 'j10_5', tema: 10, mod: 'sz', cim: 'SMS kódolási sémák', forras: J('P.10.5', '94'),
  szoveg: R`Mennyit kell fizetni ezért az SMS-ért:\par „Teszteljük, hogy az árvíztűrő tükörfúrógép és the quick brown fox jumps over the lazy dog mennyi \texteuro{} értékben küldhető át SMS-ben.”`,
  ker: ['hány SMS lesz belőle'],
  sym: [['N_k', 'a szöveg karaktereinek száma', '', '1', 'a'], ['L_7', 'férőhely egy SMS-ben, 7 biten', '', '1', 'b'], ['L_{16}', 'férőhely egy SMS-ben, 16 biten', '', '1', 'c'], ['L_r', 'férőhely részenként, darabolt 16 bites üzenetben', '', '1', 'd'], ['N_{SMS}', 'a számlázott üzenetek száma', '?', '1']],
  test: elm(R`Az SMS tartalma legfeljebb 1120 bit. A GSM 7 bites táblája (GSM-7) csak néhány ékezetes betűt ismer. Ha akár egy betű kilóg belőle, az egész üzenet 16 bites UCS-2 (Universal Character Set) kódolású lehet. Létezik 8 bites adat és nemzeti eltolótábla is.`)
    + lep('A férőhelyek', R`Ugyanaz az 1120 bit, más betűszélességgel.`)
    + kep(R`\cb{L_7}=\frac{1120}{7}=\cb{160}\qquad\cc{L_{16}}=\frac{1120}{16}=\cc{70}`) + jegy('definíció')
    + lep('A szöveg', R`Idézőjelek nélkül 128 karakter. Nincs a GSM-7 alaptáblában: á, í, ó, ú, ő, ű. Benne van: é, ö, ü. Az euró a kiegészítő táblában van, két helyet foglal.`)
    + lep('Ha a készülék megtartja a betűket (kiegészítés)', R`UCS-2 kell. Daraboláskor részenként 6 bájt fejrész miatt 67 karakter marad.`) + beh('a N_k 128', 'd L_r 67')
    + kep(R`N_{SMS}=\left\lceil\frac{\ca{N_k}}{\cd{L_r}}\right\rceil=\left\lceil\frac{\ca{128}}{\cd{67}}\right\rceil=\res{2}`) + jegy('behelyettesítés')
    + lep('Ha átírja a betűket (kiegészítés)', R`Sok készülék a hasonló GSM-7 betűre cserél. Az euró miatt egy hellyel több kell.`)
    + kep(R`\ca{128}+1=129\le\cb{160}\ \Rightarrow\ N_{SMS}=\res{1}`) + jegy('számérték')
    + fig(R`A jegyzet válasza: attól függ. Függ a készüléktől, a szolgáltatótól és a barangolástól. Vizsgán mondd ki a feltevést, és úgy add meg a darabszámot. A díj a darabszám és az egységár szorzata.`),
  ered: [R`\text{UCS-2: 2 SMS}\qquad\text{átírva GSM-7: 1 SMS}`] });

uj({ id: 'j10_6', tema: 10, mod: 'r', cim: 'GSM hívásátadás és helyzetinformáció frissítése', forras: J('P.10.6', '95 és 96'),
  szoveg: R`Milyen hívásátadási (handover) esetek vannak a GSM-ben, és melyiket ki vezérli? Mi történik a készülék helyzetinformációjával, ha nincs hívás, és mi történik szolgáltatóváltáskor?`,
  ker: ['a négy hívásátadás', 'a helyfrissítés', 'a szolgáltatóváltás'],
  sym: [['CI', 'cellaazonosító (Cell Identifier)', '', '1'], ['LAC', 'a helyzetterület kódja (Location Area Code)', '', '1'], ['T_p', 'a periodikus helyfrissítés időköze', '', 'perc']],
  test: elm(R`MS: mobil készülék. BTS: bázisállomás. BSC: bázisállomás-vezérlő, több BTS-sel. MSC: mobil kapcsolóközpont, több BSC-vel. VLR: látogatói regiszter az MSC mellett. HLR: honos előfizetői regiszter. Hívásátadás (handover) csak folyó hívás közben van. Oka gyenge jel, rossz QoS (Quality of Service, szolgáltatásminőség) vagy például alacsony töltöttség lehet.`)
    + lep('Ki vezérel?', R`Az a legalacsonyabb elem, amelynek a régi és az új cella is alárendeltje.`)
    + kep(R`\begin{array}{l|l|l}\text{típus}&\text{a váltás}&\text{vezérli}\\\hline\text{Intra-BTS}&\text{másik cella, azonos BTS}&\text{BSC}\\\text{Intra-BSC}&\text{másik BTS, azonos BSC}&\text{BSC}\\\text{Intra-MSC}&\text{másik BSC, azonos MSC}&\text{MSC}\\\text{Inter-MSC}&\text{másik MSC}&\text{a két MSC együtt}\end{array}`) + jegy('definíció')
    + lep('Mi változik?', R`Azonos MSC alatt a vivő, az időrés és a CI változik, esetleg a LAC is. Intra-MSC esetben az MSC a fogadó BSC erőforrásai alapján engedélyezi a váltást, a méréseket a BSC értékeli. Inter-MSC esetben a két központ az ISUP (ISDN User Part) hívásfelépítő protokollt is használja, és a helyi azonosítók megváltoznak.`)
    + rajz('A négy eset a hierarchián', tikz('x=1cm,y=1cm', R`\node[blokk] (m) at (2.8,0) {MSC 1};
\node[blokk] (n) at (9.3,0) {MSC 2};
\node[blokk] (a) at (1.1,-1.6) {BSC A};
\node[blokk] (b) at (4.9,-1.6) {BSC B};
\node[blokk] (c) at (9.3,-1.6) {BSC C};
\node[blokk] (p) at (0,-3.2) {BTS 1};
\node[blokk] (q) at (2.2,-3.2) {BTS 2};
\node[blokk] (r) at (4.9,-3.2) {BTS 3};
\node[blokk] (s) at (9.3,-3.2) {BTS 4};
\draw (m) -- (n); \draw (m) -- (a); \draw (m) -- (b); \draw (n) -- (c); \draw (a) -- (p); \draw (a) -- (q); \draw (b) -- (r); \draw (c) -- (s);
\draw[nyil] (-0.35,-3.75) to[bend right=70] node[below=9pt,font=\scriptsize] {Intra-BTS} (0.3,-3.75);
\draw[nyil] (0.5,-3.75) to[bend right=30] node[below,font=\scriptsize] {Intra-BSC} (2.1,-3.75);
\draw[nyil] (2.4,-3.75) to[bend right=30] node[below,font=\scriptsize] {Intra-MSC} (4.7,-3.75);
\draw[nyil] (5.2,-3.75) to[bend right=20] node[below,font=\scriptsize] {Inter-MSC} (9.1,-3.75);`), [R`Nyíllal a cellaváltás, fölötte a legközelebbi közös elem a vezérlő.`])
    + lep('Ha nincs hívás', R`A hálózat nem követi folyamatosan a készüléket. Területváltáskor és időnként helyfrissítés (location update) fut. A jegyzet szerint jellemzően 15 és 120 perc között van a periodikus időköz, a szolgáltató állítja be.`)
    + lep('Másik szolgáltató', R`Hívás közben nincs átadás másik szolgáltatóhoz, a hívás a kritikus szint alatt megszakad. Barangolásnál (roaming) az új MSC/VLR az otthoni HLR-től kér engedélyt.`)
    + javitas(R`A jegyzet szerint a LAC a HLR-ben frissül, és minden területváltásról értesül a HLR. A GSM-ben a LAC-ot a VLR tárolja. A HLR a kiszolgáló VLR címét tartja nyilván, ezért akkor értesül, ha a VLR változik.`),
  ered: [R`\text{BSC: Intra-BTS, Intra-BSC}\qquad\text{MSC: Intra-MSC}`, R`\text{két MSC: Inter-MSC}\qquad\text{hívás nélkül: helyfrissítés}`] });

module.exports = { G };
