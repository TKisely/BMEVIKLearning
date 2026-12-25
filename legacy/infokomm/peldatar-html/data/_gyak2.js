// A Gyakorlat mappából pótolt példák, 2. rész: hang és kép, műsorszórás, GSM, forgalom és VoIP.
// CSAK az egykötetes tankönyv használja. A felvételekről csak a feladat és a megoldás került át, résztvevői adat nem.
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, abra, sor, feladat } = require('./_gyak_h.js');
const G = [];
const uj = o => G.push(feladat(o));
const V0419 = R`2021. április 19-i gyakorlat felvétele`, V0503 = R`2021. május 3-i gyakorlat felvétele`, V0510 = R`2021. május 10-i gyakorlat felvétele`;

// ==================== Hang, hallás, kép, látás ====================
uj({
  id: 'g7_2', tema: 8, mod: 'szerk', cim: 'A hangerőszabályozás dilemmája',
  forras: R`TMIT gyakorlatanyag P.7.2 és „A hangerőszabályozás dilemmája” videó`,
  szoveg: R`a) Miért változik meg a hallásélmény, ha egy potencióméterrel lehalkítjuk a rádiót?\par
b) Mennyivel kell csökkenteni a hangnyomásszintet 1 kHz-en, 200, 100 és 30 Hz-en, hogy 80 phonról mindenütt 40 phonra jussunk?\par
c) Hogyan működik a fiziológiai hangerőszabályozás, és mi vele a gond?`,
  ker: ['a) a hangszínváltozás oka', R`b) $D(f)$ (a szükséges csillapítás)`, 'c) a kompenzálás elve és hibái'],
  sym: [['L_{N1}', 'a kiinduló hangosságszint', R`$80$\,phon`, 'phon', 'a'], ['L_{N2}', 'a kívánt hangosságszint', R`$40$\,phon`, 'phon', 'b'],
    ['D(f)', 'a szükséges csillapítás', '?', 'dB'], ['E(f)', 'kiemelés az 1 kHz-hez képest', '', 'dB'], ['f', 'frekvencia', '', 'Hz']],
  test: elm(R`Az egyenlő hangosságú (Fletcher és Munson) görbék nem párhuzamosak. A mély hangoknál összefutnak: ott kevesebb dB jelent ugyanannyi phont.`)
    + lep('a) Miért változik a hangkép?', R`A potencióméter minden frekvencián ugyanannyi dB-lel csillapít. 1 kHz-en 10 dB éppen 10 phon, 100 Hz-en ennél több, sőt a halk összetevők a küszöb alá kerülnek. Ezért elvesznek a mélyek és kisebb mértékben a magasak.`)
    + lep('b) Csillapítás 1 kHz-en', R`Itt a phon számértéke azonos a dB értékével.`)
    + beh(R`a L_{N1} 80`, R`b L_{N2} 40`)
    + kep(R`D(1\un{kHz})=\ca{80}-\cb{40}=\res{40\un{dB}}`) + jegy('behelyettesítés')
    + lep('b) A többi frekvencia', R`A két görbe távolságát a grafikonról kell leolvasni. A videó leolvasott értékei 12, 20 és 30 dB-lel kisebb csillapítást adnak.`)
    + kep(R`D(200)=28\un{dB}\qquad D(100)=20\un{dB}\qquad D(30)=10\un{dB}`) + jegy('számérték', 'leolvasás, néhány dB pontatlansággal')
    + kep(R`E(30\un{Hz})=40-10=30\un{dB}\ \Rightarrow\ 10^{30/10}=\res{1000\text{-szeres teljesítmény}}`) + jegy('számérték', 'ennyivel több kell a mélyekből')
    + lep('c) Fiziológiai hangerőszabályozó', R`A szabályzó állásától függően kiemeli a mélyeket (40 phon körül akár 20 és 30 dB közötti értékkel) és enyhébben a magasakat. Kb. 80 phon felett nem kompenzál. Két gond van vele: a plusz szűrő fázishibát okoz, és kalibráció nélkül nem tudja, a hallgató helyén mekkora a valódi szint, mert nem ismeri a hangsugárzó érzékenységét és a távolságot.`)
    + rajz('A szükséges csillapítás 80 és 40 phon között', tikz('x=2.5cm,y=0.07cm', R`
\draw[tengely] (0,0) -- (4.3,0) node[right] {$f$ [Hz], log};\draw[tengely] (0,0) -- (0,48) node[right] {$D$ [dB]};
\draw[line width=1pt] (0.48,10) -- (1.52,20) -- (2.12,28) -- (3.5,40);
\draw[szagg] (0,40) -- (3.9,40) node[right] {potencióméter};
\foreach \x/\y/\l in {0.48/10/30,1.52/20/100,2.12/28/200,3.5/40/1000} {\draw (\x,\y) circle (1.5pt);\node[below] at (\x,0) {\l};\node[left] at (0,\y) {\y};}`),
      ['Folytonosan a szükséges, szaggatva az egyszerű szabályzó csillapítása. A kettő különbsége a szükséges kiemelés.']),
  ered: [R`\text{a) a görbék nem párhuzamosak}\qquad\text{b) }40,\ 28,\ 20,\ 10\ \text{dB}`, R`\text{c) szintfüggő mélykiemelés, kalibrálni kell}`],
});

uj({
  id: 'g7_3', tema: 8, mod: 'szerk', cim: 'A zaj pszofometrikus értékelése',
  forras: R`TMIT gyakorlatanyag P.7.3 és „A zaj pszofometrikus értékelése” videó`,
  szoveg: R`a) Miért nem jellemzi a jel-zaj viszony a hangjel minőségromlását, ha például egy 100 és 300 Hz közötti, illetve egy 1000 Hz körüli (a videóban 5 és 8 kHz közötti) zaj egyaránt 30 dB jel-zaj viszonyt ad?\par
b) Mi a pszofometrikus zajteljesítmény és a pszofometrikus szűrő?\par
c) Milyen szabványos súlyozásokat ismerünk?`,
  ker: ['a) a jel-zaj viszony hiányossága', R`b) $P_{zp}$ (pszofometrikus zajteljesítmény) és a szűrő`, 'c) a súlyozások'],
  sym: [['S', 'a súlyozatlan jel-zaj viszony', R`$30$\,dB`, 'dB', 'a'], ['W(f)', 'a súlyozás', '', 'dB', 'b'], ['s_z(f)', 'a zaj spektrális sűrűsége', '', 'W/Hz'],
    ['P_{zp}', 'pszofometrikus zajteljesítmény', '?', 'W'], ['S_p', 'súlyozott jel-zaj viszony', '', 'dB'], ['f', 'frekvencia', '', 'Hz']],
  test: elm(R`A fül a frekvenciától függően érzékeny. Azonos teljesítményű zajok ezért nagyon különbözően zavarnak.`)
    + lep('a) Miért nem elég?', R`A teljesítmény nem tudja, hol van a spektrumban a zaj. A 100 Hz körüli zajt alig halljuk, az 1 kHz körülit és a néhány kHz-est jól, pedig a hányados ugyanaz.`)
    + lep('b) Súlyozott teljesítmény', R`Minden összetevőt a zavaró hatása szerint súlyozunk, és utána összegzünk. Aki ezt megvalósítja, az a pszofometrikus szűrő.`)
    + kep(R`\res{P_{zp}=\int s_z(f)\,10^{\cb{W(f)}/10}\,df}`) + jegy('definíció')
    + lep('b) Számpélda (kiegészítés)', R`Két keskeny zaj, A súlyozással. Feltesszük, hogy a hasznos jel 1 kHz-es, így azt a súlyozás nem változtatja.`)
    + beh(R`a S 30\un{dB}`, R`b W(100) -19{,}1\un{dB}`)
    + kep(R`S_p(100\un{Hz})=\ca{30}-(\cb{-19{,}1})=\res{49{,}1\un{dB}}\qquad S_p(1\un{kHz})=\ca{30}-0=30\un{dB}`) + jegy('behelyettesítés')
    + lep('c) Szabványos súlyozások', R`\begin{itemize}
\item A: a 40 phonos görbe alapján, jele dBA, környezeti zajok mérésére.
\item C: a 100 phonos görbe alapján, laposabb, nagy szintek és csúcsok mérésére.
\item D: repülőgépzajra készült, ma már az A váltja.
\item Z: nincs súlyozás.
\item ITU-R 468: véletlenszerű hangfrekvenciás zajok mérésére.
\end{itemize}`)
    + rajz('Az A súlyozás', tikz('x=3.2cm,y=0.085cm', R`
\draw[tengely] (0,0) -- (3.6,0) node[right] {$f$ [Hz], log};\draw[tengely] (0,-43) -- (0,7) node[right] {$W$ [dB]};
\draw[line width=1pt] plot[smooth] coordinates {(0.18,-40.6) (0.4,-30.3) (0.7,-19.1) (1,-10.8) (1.18,-7.1) (1.4,-3.2) (1.7,0) (2,1.2) (2.18,1.2) (2.4,0.6) (2.6,-1.1) (2.7,-2.5) (2.9,-6.7)};
\foreach \x/\l in {0.7/100,1.7/1k,2.7/10k} {\draw[szagg] (\x,-42) -- (\x,3);\node[below] at (\x,-42) {\l};}
\foreach \y in {-40,-20,0} \node[left] at (0,\y) {$\y$};`),
      ['1 kHz-en 0 dB, 100 Hz-en $-19{,}1$ dB, 2 és 4 kHz között a legnagyobb, kb. $+1$ dB.']),
  ered: [R`P_{zp}=\int s_z\,10^{W/10}df`, R`\text{a mély zaj a példában }19{,}1\ \text{dB-lel kevésbé zavar}`],
});

uj({
  id: 'g7_5', tema: 8, mod: 'sz', cim: 'Színösszegzés, láthatóság',
  forras: R`TMIT gyakorlatanyag P.7.5 és „Színösszegzés, láthatóság” videó`,
  szoveg: R`Milyen arányban kell a CIE zöld és kék alapszínét összeadni, hogy azonos világosságérzetet keltő, különböző színezetű enciánokat állítsunk elő? Az azonos világosságérzetet keltő efféle keverékek közül melyiknek az előállítása igényli a legkisebb teljesítményt? Mi a domináns hullámhossza annak a színnek, amelynél ez a keverék minimális színtartalmú?`,
  ker: [R`$G$ és $B$ aránya azonos világossághoz`, 'a legkisebb teljesítményű keverék', R`$\lambda_d$ (domináns hullámhossz) a legkisebb színtartalomnál`],
  sym: [['k_G', 'a zöld súlya a világosságban', R`$0{,}59$`, '1', 'a'], ['k_B', 'a kék súlya a világosságban', R`$0{,}11$`, '1', 'b'], ['\\alpha', 'a kék részesedése a világosságból, 0 és 1 között', '', '1', 'c'],
    ['G', 'a zöld alapszín mennyisége', '', '1'], ['B', 'a kék alapszín mennyisége', '', '1'], ['Y', 'világosság', '$1$', '1'], ['\\lambda_d', 'domináns hullámhossz', '?', 'nm'],
    ['E', 'fehérpont a színdiagramon', '$(1/3,\\,1/3)$', '1'], ['P', 'a keverék pontja', '', '1'], ['S', 'a hozzá tartozó spektrálszín pontja', '', '1'], ['p', R`színtartalom, $EP/ES$`, '', '1']],
  test: elm(R`A világosság lineáris: $Y=0{,}59G+0{,}11B$. A színtartalom a színdiagramon a fehértől mért távolság a spektrálszínéhez viszonyítva.`)
    + lep('Egységnyi világosság', R`A világosság $\alpha$ részét a kék adja, a többit a zöld.`)
    + beh(R`a k_G 0{,}59`, R`b k_B 0{,}11`)
    + kep(R`\res{B=\frac{\cc{\alpha}}{\cb{0{,}11}}=9{,}09\,\cc{\alpha}\qquad G=\frac{1-\cc{\alpha}}{\ca{0{,}59}}=1{,}69(1-\cc{\alpha})}`) + jegy('behelyettesítés')
    + lep('A legkisebb teljesítmény', R`Feltesszük, hogy a fényforrások egyforma hatásfokúak.`)
    + kep(R`B+G=1{,}69+7{,}40\,\cc{\alpha}\ \Rightarrow\ \res{\cc{\alpha}=0}`) + jegy('számérték', 'tiszta zöld, mert arra a legérzékenyebb a szem')
    + lep('A legkisebb színtartalom', R`A $P$ pont a $GB$ szakaszon jár. Az $EP/ES$ ott a legkisebb, ahol a színpatkó érintője párhuzamos $GB$-vel. Az érintési pont a keresett spektrálszín.`)
    + kep(R`\res{\lambda_d\approx510\un{nm}}`) + jegy('geometria', 'grafikus szerkesztés')
    + lep('A színtartalom értéke (kiegészítés)', R`Az FCC alapszínek $(0{,}20,\,0{,}71)$ és $(0{,}14,\,0{,}08)$, a CIE RGB alapszíneké $(0{,}27,\,0{,}72)$ és $(0{,}17,\,0{,}01)$.`)
    + kep(R`p_\text{FCC}\approx46\%\qquad p_\text{CIE}\approx31\%`) + jegy('számérték', 'a táblázatos színpatkóval számolva')
    + rajz('Szerkesztés a színdiagramon', tikz('x=7.5cm,y=7.5cm', R`
\draw[tengely] (0,0) -- (0.83,0) node[right] {$x$};\draw[tengely] (0,0) -- (0,0.9) node[above] {$y$};
\draw plot[smooth] coordinates {(0.174,0.005) (0.144,0.030) (0.110,0.087) (0.069,0.201) (0.045,0.295) (0.0082,0.538) (0.0039,0.655) (0.0139,0.750) (0.039,0.812) (0.074,0.834) (0.155,0.806) (0.230,0.754) (0.373,0.625) (0.513,0.487) (0.627,0.373) (0.735,0.265)};
\draw (0.735,0.265) -- (0.174,0.005);
\draw[line width=1pt] (0.205,0.711) node[right] {$G$} -- (0.140,0.077) node[right] {$B$};
\draw[szagg] (-0.029,0.357) -- (0.027,0.906);
\draw (0.333,0.333) node[right] {$E$} -- (0.0066,0.705) node[left] {$S$, kb. 510 nm};
\draw (0.333,0.333) circle (0.007);\draw (0.183,0.504) circle (0.007) node[right=2pt] {$P$};`),
      [R`Szaggatva a $GB$-vel párhuzamos érintő. Az $ES$ egyenes a $GB$ szakaszt a keresett $P$ pontban metszi.`])
    + javitas(R`A forrás kb. 25\% színtartalmat ír. Számolva FCC alapszínekkel 46\%, CIE RGB alapszínekkel 31\%. A videó szerint a domináns hullámhossz a legnagyobb energiájú hullámhossz. Ez téves: a domináns hullámhossz az $E$ pontból $P$-n át húzott egyenes és a színpatkó metszéspontja.`),
  ered: [R`B=9{,}09\alpha,\ \ G=1{,}69(1-\alpha)\qquad\text{legolcsóbb: }\alpha=0`, R`\lambda_d\approx510\ \text{nm}`],
});

uj({
  id: 'g7_7', tema: 8, mod: 'r', cim: 'Hallás és hangosság: kiegészítő kérdések',
  forras: R`„Hallás és hangosság, extra gyakorlat” videó. A hallásra vonatkozó válaszok saját kiegészítések, tájékoztató értékekkel`,
  szoveg: R`a) Hogyan kapcsolódik a hangteljesítmény, az intenzitás és a hangnyomás? Mekkora nyomás a 94 dB?\par
b) Mi a hangsugárzó hatásfoka és érzékenysége?\par
c) Miért a 3 és 5 kHz közötti tartományban a legérzékenyebb a hallásunk?\par
d) Miért lehet előnyös, hogy a mély hangokra érzéketlenebb?\par
e) Miért kb. 200 ms a hallás időállandója?\par
f) Milyen pontosan érzékeljük egy szinusz magasságát, és hány zenei hangot különböztetünk meg másodpercenként?\par
g) Mekkora a zenei dinamika, és hogyan hat a felhangtartalom a hangosságra?`,
  ker: [R`a) $I$ (intenzitás) és $p$ (hangnyomás)`, 'b) hatásfok és érzékenység', 'c) az érzékenységi maximum oka', 'd) a mélyhangi érzéketlenség előnye', 'e) az időállandó oka', 'f) magasság- és időfelbontás', 'g) dinamika és felhangok'],
  sym: [['L', 'hangnyomásszint', R`$94$\,dB`, 'dB', 'a'], ['U', 'az érzékenységmérés feszültsége', R`$2{,}83$\,V`, 'V', 'b'], ['l', 'a hallójárat hossza, felvett érték', R`$2{,}5$\,cm`, 'm', 'c'],
    ['P_h', 'hangteljesítmény', '', 'W'], ['r', 'távolság a forrástól', '', 'm'], ['I', 'intenzitás', '?', 'W/m²'], ['p', 'hangnyomás', '?', 'Pa'], ['p_0', 'a hallásküszöb nyomása', R`$20$\,\textmu{}Pa`, 'Pa'],
    ['R_t', 'a hangsugárzó névleges ellenállása', R`$8\,\Omega$`, 'Ω'], ['c_h', 'hangsebesség', R`$343$\,m/s`, 'm/s'], ['f_r', 'a hallójárat rezonanciája', '', 'Hz']],
  test: elm(R`A teljesítmény a forrást, az intenzitás és a nyomás a tér egy pontját jellemzi. A phon érzetet mér, a dB SPL fizikai mennyiséget.`)
    + lep('a) Teljesítmény, intenzitás, nyomás', R`Az intenzitás a gömbfelületen eloszló teljesítmény. A nyomást a szintből kapjuk.`)
    + beh(R`a L 94\un{dB}`)
    + kep(R`I=\frac{P_h}{4\pi r^2}\qquad p=p_0\,10^{\ca{94}/20}=\res{1{,}0\un{Pa}}`) + jegy('behelyettesítés', 'két egyforma független forrás $+3$ dB')
    + lep('b) Hatásfok és érzékenység', R`A hatásfok az akusztikai és a villamos teljesítmény hányadosa, dinamikus hangszórónál 1 és 2\% között. Az érzékenység az 1 m-en, süket térben, megadott bemenő jellel mért szint.`)
    + beh(R`b U 2{,}83\un{V}`)
    + kep(R`\frac{\cb{U}^2}{R_t}=\frac{\cb{2{,}83}^2}{8}=1\un{W}`) + jegy('behelyettesítés', 'innen a szokásos 2,83 V')
    + lep('c) 3 és 5 kHz között', R`A hallójárat egyik végén zárt cső, negyedhullámú rezonátorként felerősíti ezt a sávot.`)
    + beh(R`c l 2{,}5\un{cm}`)
    + kep(R`f_r=\frac{c_h}{4\cc{l}}=\frac{343}{4\cdot\cc{0{,}025}}=\res{3{,}4\un{kHz}}`) + jegy('behelyettesítés')
    + lep('d) Mély hangok', R`Nem halljuk folyamatosan a saját testünk zajait (szívverés, véráram, izmok, lépés) és a szél morajlását.`)
    + lep('e) Időállandó', R`A hallórendszer kb. ennyi ideig összegzi az energiát. Így a halk, tartós hang is észlelhető, a rövid hanghoz viszont nagyobb szint kell.`)
    + lep('f) Felbontás', R`Egy szinusz magasságában 1 kHz körül néhány Hz, azaz néhány ezrelék különbség vehető észre. Egymás utáni zenei hangból másodpercenként nagyjából 10 és 20 közötti különíthető el, felette összefolynak.`)
    + lep('g) Dinamika és felhangok', R`A forrás szerint 5 és 6 dB közötti változás egy dinamikai árnyalat. Egy hangszer 30 és 36 dB közötti tartománya így 5 vagy 6 árnyalat, egy zenekaré akár 80 és 90 dB közötti. A torzításból eredő felhangok az érzékenyebb sávba esnek, ezért több teljesítmény nélkül is hangosabbnak halljuk őket. Az analóg távközlés így takarított meg 50 és 100 közötti szorzónyi energiát.`)
    + kep(R`\frac{30}{6}=5\qquad\frac{36}{6}=6\qquad10\lg50=17\un{dB}\qquad10\lg100=20\un{dB}`) + jegy('számérték'),
  ered: [R`94\ \text{dB}=1\ \text{Pa}\qquad f_r\approx3{,}4\ \text{kHz}`, R`\text{hatásfok }1\ldots2\%\qquad\text{árnyalat }5\ldots6\ \text{dB}`],
});

// ==================== Műsorszórás ====================
uj({
  id: 'g8_3', tema: 9, mod: 'sz', cim: 'A sztereó multiplex jel demodulálása',
  forras: R`TMIT gyakorlatanyag P.8.3 és ` + V0419,
  szoveg: R`Tervezzünk – blokkvázlat szinten – demodulátort a sztereo multiplex jel JOBB és BAL összetevőinek visszaállítására! Gondoljuk át, milyen nehézségek léphetnek fel az eljárás végrehajtása során! Gondoljuk át azt is, mi indokolja, hogy a 38 kHz frekvenciájú vivő helyett pontosan félekkora frekvenciájú (19 kHz-es) pilotjelet alkalmaznak! Vizsgáljuk meg a mintavételezős megoldás lehetőségét is!`,
  ker: ['a demodulátor blokkvázlata', 'a lehetséges nehézségek', 'a 19 kHz indoklása', 'a mintavételezős megoldás'],
  sym: [['F', 'a különbségi jel segédvivője', R`$38$\,kHz`, 'Hz', 'a'], ['f_p', 'pilotfrekvencia', R`$19$\,kHz`, 'Hz', 'b'], ['J', 'a jobb csatorna jele', '', 'V'], ['B', 'a bal csatorna jele', '', 'V'],
    ['\\Delta', 'a helyi vivő fázishibája', '', '°'], ['q', 'az S ág hibaszorzója', '', '1'], ['t_0', 'mintavételi fázis', '', 's'], ['T', R`mintavételi idő, $1/F$`, '', 's'], ['k', 'a minta sorszáma', '', '1'], ['y', 'a multiplex jel pilot és RDS nélkül', '', 'V']],
  test: elm(R`A jelben $J+B$ alapsávban, $J-B$ vivő nélküli AM-DSB alakban a 38 kHz körül utazik. Az előjel megállapodás kérdése, itt a TMIT jelölését követjük.`)
    + lep('A demodulátor', R`Az összeget 15 kHz-es aluláteresztő adja. A különbséget a 38 kHz-cel szorzás, majd ugyanilyen szűrés. A két jel összege és különbsége a két csatorna.`)
    + kep(R`(J+B)+(J-B)=2J\qquad(J+B)-(J-B)=2B`) + jegy('átalakítás')
    + rajz('Blokkvázlat', tikz('x=1cm,y=1cm', R`
\node (be) at (0,0) {multiplex};
\node[blokk] (l1) at (4.6,1.5) {aluláteresztő, 15 kHz};
\node[blokk] (p) at (3,-1.7) {sávszűrő, 19 kHz};\node[blokk] (k) at (6.5,-1.7) {$\times2$};
\node[draw,circle] (x) at (6.5,0) {$\times$};\node[blokk,align=center] (l2) at (8.5,0) {aluláteresztő\\15 kHz};
\node[draw,circle] (o) at (11,1.5) {$+$};\node[draw,circle] (m) at (11,0) {$-$};
\draw[nyil] (be) -- (x);\draw[nyil] (1.2,0) |- (l1);\draw[nyil] (1.2,0) |- (p);
\draw[nyil] (p) -- (k);\draw[nyil] (k) -- node[right] {38 kHz} (x);\draw[nyil] (x) -- (l2);
\draw[nyil] (l1) -- (o);\draw[nyil] (l2) -- (m);\draw[nyil] (l2.east) -- (o);\draw[nyil] (l1.east) -- (m);
\draw[nyil] (o) -- (12.2,1.5) node[right] {$2J$};\draw[nyil] (m) -- (12.2,0) node[right] {$2B$};`),
      ['Felül az összeg ága, középen a különbségé (a szorzás utáni szint beállításával), alul a vivő visszaállítása.'])
    + lep('Nehézségek', R`Ha az $S$ ág erősítése vagy a vivő fázisa hibás, a csatornák áthallanak. A szűrők késleltetésének és a lineáris torzításnak ugyanez a hatása. A fázishiba $q=\cos\Delta$ erősítéshibaként jelenik meg.`)
    + kep(R`\Delta=10^\circ:\ q=0{,}985\qquad20\lg\frac{1+q}{1-q}=\res{42\un{dB}}\ \text{szétválasztás}`) + jegy('számérték', 'kiegészítés, hibátlan esetben végtelen')
    + lep('Miért 19 kHz?', R`A 38 kHz körül mindkét oldalon műsor van, csak nagyon keskeny szűrő választaná le, annak pedig kis elhangolása is nagy fázishiba. A 19 kHz 4 kHz-es üres rés közepén áll.`)
    + beh(R`b f_p 19\un{kHz}`)
    + kep(R`\cb{19}-15=23-\cb{19}=4\un{kHz}\qquad2\cdot\cb{19}=\ca{38}\un{kHz}`) + jegy('behelyettesítés')
    + lep('Mintavételezős megoldás', R`A segédvivő frekvenciájával mintavételezünk, így a koszinusz minden mintában $+1$ vagy minden mintában $-1$.`)
    + beh(R`a F 38\un{kHz}`)
    + kep(R`y=(J+B)+(J-B)\cos2\pi\ca{F}t`) + jegy('definíció')
    + kep(R`\res{y(t_0+kT)=\begin{cases}2J,&t_0=0\\2B,&t_0=T/2\end{cases}}`) + jegy('behelyettesítés', 'az időzítés hibája itt is áthallás'),
  ered: [R`\text{szorzó demodulátor }+\ \text{összeg és különbség}`, R`\text{pilot: }19\ \text{kHz, üres résben}\qquad t_0=0:\ 2J,\ \ t_0=T/2:\ 2B`],
});

uj({
  id: 'g8_4', tema: 9, mod: 'sz', cim: 'Zenei A hang a bal mikrofonban: időfüggvény és spektrum',
  forras: R`TMIT gyakorlatanyag P.8.4 és ` + V0419 + R`. A multiplex vonalai más kérdésekkel: \ref{ai9_05}. szakasz`,
  szoveg: R`Rajzoljuk fel, hogyan néz ki a Sláger Rádió éterben megjelenő jele, (időfüggvény, spektrum), amikor Voga János egy zenei “A” hangot fütyül a baloldali mikrofonba! Mit hall ebből egy “monó” hallgató?`,
  ker: ['az éterbeli jel időfüggvényének rajza', 'a spektrum a modulátor előtt és az éterben', 'mit hall a monó hallgató'],
  sym: [['f_a', 'a zenei A hang frekvenciája', R`$440$\,Hz`, 'Hz', 'a'], ['F', 'segédvivő', R`$38$\,kHz`, 'Hz', 'b'], ['a', 'a fütty amplitúdója', '', 'V'], ['L', 'a bal csatorna jele', '', 'V'],
    ['M', 'összegjel', '', 'V'], ['S', 'különbségi jel', '', 'V'], ['f_v', 'az FM-adó vivője', R`$100{,}8$\,MHz`, 'Hz'], ['f_D', 'frekvencialöket', R`legfeljebb $75$\,kHz`, 'Hz']],
  test: elm(R`Csak a bal csatornában van jel, ezért $M=S=L$. Az éterbe a multiplex jellel frekvenciamodulált vivő kerül.`)
    + lep('A modulátor bemenete', R`Az $S$ két oldalvonalat ad a segédvivő körül, fele amplitúdóval. Hozzájön a pilot.`)
    + beh(R`a f_a 0{,}44\un{kHz}`, R`b F 38\un{kHz}`)
    + kep(R`\res{\ca{0{,}44},\quad19,\quad\cb{38}\pm\ca{0{,}44}=37{,}56\ \text{és}\ 38{,}44\un{kHz}}`) + jegy('behelyettesítés')
    + lep('Az éterben', R`FM-jel: állandó amplitúdó, változó sűrűség. A spektruma elvileg végtelen, a teljesítmény zöme a vivő körül kb. 300 kHz-en belül van.`)
    + lep('A monó hallgató', R`Csak az $M$ jut a hangszóróra, így a 440 Hz-es füttyöt hallja.`)
    + kep(R`\res{M=L=a\cos(2\pi\cdot\ca{440}\,t)}`) + jegy('definíció')
    + rajz('Multiplex spektrum, az éterbeli időfüggvény és spektrum', tikz('x=0.27cm,y=1.1cm', R`
\draw[tengely] (0,0) -- (43,0) node[right] {$f$ [kHz]};
\draw (1,0) -- (1,1.2) node[above] {$a$};\draw (19,0) -- (19,0.45) node[above] {pilot};
\draw (36.8,0) -- (36.8,0.6) node[above] {$a/2$};\draw (39.2,0) -- (39.2,0.6) node[above] {$a/2$};
\draw[szagg] (38,0) -- (38,1.2);
\foreach \x/\l in {1/{0,44},19/19,35.2/{37,56},40.8/{38,44}} \node[below,font=\scriptsize] at (\x,0) {\l};`)
      + abra('width=13cm,height=3.8cm,xmin=0,xmax=2.08,ymin=-1.4,ymax=1.5,xtick=\\empty,ytick={1},yticklabels={$U$},xlabel={$t$}', R`
\addplot[domain=0:2,samples=451] {cos(deg(2*pi*12*x+5*sin(360*x)))};`)
      + tikz('x=0.8cm,y=1.1cm', R`
\draw[tengely] (0,0) -- (11,0) node[right] {$f$};
\foreach \x/\h in {1/0.08,2/0.25,2.6/0.5,3.2/0.7,3.8/0.45,4.4/0.8,5/0.6,5.6/0.8,6.2/0.45,6.8/0.7,7.4/0.5,8/0.25,9/0.08} \draw (\x,0) -- (\x,\h);
\node[below] at (5,0) {100,8 MHz};\draw[nyil] (2,1.15) -- (8,1.15) node[midway,above] {kb. 300 kHz};\draw[nyil] (8,1.15) -- (2,1.15);`),
      ['Felül a négy vonal (nem léptékhelyes az alsó szélen).', 'Középen az FM-jel: a csúcsok egy magasságban vannak, csak a sűrűségük változik.', 'Alul az éterbeli spektrum vázlata, sok vonal a vivő körül.']),
  ered: [R`0{,}44;\ 19;\ 37{,}56;\ 38{,}44\ \text{kHz},\ \text{ezzel FM}`, R`\text{monó: }440\ \text{Hz-es hang}`],
});

uj({
  id: 'g8_5', tema: 9, mod: 'sz', cim: 'Rádióadók a CCIR sávban',
  forras: R`TMIT gyakorlatanyag P.8.5 és ` + V0419,
  szoveg: R`Hány rádióadó élhet egymás mellett a CCIR (87.5-108 MHz) sávjában Budapesten?`,
  ker: [R`$N$ (a beférő adók száma)`],
  sym: [['f_D', 'a legnagyobb frekvencialöket', R`$75$\,kHz`, 'Hz', 'a'], ['f_{\\max}', 'a multiplex jel legnagyobb frekvenciája', R`$53$\,kHz`, 'Hz', 'b'],
    ['B_s', 'a sáv szélessége', R`$20{,}5$\,MHz`, 'Hz', 'c'], ['B_a', 'egy adónak kiosztott sáv', R`$300$\,kHz`, 'Hz', 'd'], ['B_v', 'Carson szerinti sávszélesség', '', 'Hz'], ['N', 'a beférő adók száma', '?', '1']],
  test: elm(R`Egy FM-adó sávját a Carson-szabály becsüli, a kiosztást az előírás kerekíti felfelé.`)
    + lep('Egy adó sávja', R`Az előírt löket 75 kHz, a sztereó multiplex 53 kHz-ig ér.`)
    + beh(R`a f_D 75\un{kHz}`, R`b f_{\max} 53\un{kHz}`)
    + kep(R`B_v\approx2(\ca{75}+\cb{53})=256\un{kHz}\ \to\ \cd{B_a=300\un{kHz}}`) + jegy('behelyettesítés', 'a felvételen 60 kHz-cel: 270 kHz')
    + lep('Hány adó fér el?', R`A sávot osztjuk, és lefelé kerekítünk.`)
    + beh(R`c B_s 20{,}5\un{MHz}`, R`d B_a 0{,}3\un{MHz}`)
    + kep(R`N=\left\lfloor\frac{\cc{20{,}5}}{\cd{0{,}3}}\right\rfloor=\res{68}`) + jegy('behelyettesítés', R`$20{,}5=108-87{,}5$`)
    + fig(R`Ez elvi szám. A gyakorlatban szomszédos adókat nem tesznek egy telephelyre egymás mellé, egy városban ezért jóval kevesebb szól.`),
  ered: [R`N=68\ \text{(elvileg)}`],
});

// ==================== GSM ====================
const GSMJEL = [['\\mathrm{MSISDN}', 'az előfizető hívószáma', '', 'nincs'], ['\\mathrm{IMSI}', 'a SIM nemzetközi azonosítója', '', 'nincs']];

uj({
  id: 'g10_1', tema: 10, mod: 'r', cim: 'Hívásfogadás GSM-készülékkel',
  forras: V0503 + R`, P.10.1`,
  szoveg: R`Hívás érkezik egy GSM-készülékre. Kövessük végig, milyen üzeneteket váltanak az MS, BTS, BSC, MSC/VLR, HLR és GMSC elemek a beszélgetés kezdetéig!`,
  ker: ['a) útvonalkeresés', 'b) a készülék megkeresése és csatornakiosztás', 'c) hívásfelépítés'],
  sym: GSMJEL.concat([['\\mathrm{MSRN}', 'ideiglenes barangolási hívószám', '', 'nincs'], ['\\mathrm{TMSI}', 'ideiglenes azonosító a rádiós szakaszon', '', 'nincs']]),
  test: elm(R`A GMSC nem tudja, hol van a hívott. A honos HLR tudja, melyik VLR-nél van, a VLR körzetében pedig személyhívással (paging) keresik meg.`)
    + lep('a) Útvonalkeresés', R`A GMSC az MSISDN alapján kérdezi a HLR-t. A HLR az IMSI-vel kér a VLR-től barangolási számot, és ezt adja vissza. A GMSC az MSRN-re továbbítja a hívást.`)
    + rajz('1. szakasz: hol van a hívott?', sor(['MSC/VLR', 'HLR', 'GMSC'], [[2, 1, 'útvonalkérés (MSISDN)'], [1, 0, 'számkérés (IMSI)'], [0, 1, 'MSRN'], [1, 2, 'VLR, MSRN'], [2, 0, 'hívás (IAM, MSRN)']], 11),
      ['A nyilak fentről lefelé időrendben követik egymást. A bejövő hívás a GMSC-be érkezik.'])
    + lep('b) Keresés és csatorna', R`A TMSI-vel keresik a készüléket a helyzeti körzet összes cellájában. A készülék csatornát kér, kap, majd ezen válaszol.`)
    + rajz('2. szakasz: személyhívás', sor(['MS', 'BTS', 'BSC', 'MSC/VLR'], [[3, 2, 'paging (TMSI)'], [2, 1, 'paging'], [1, 0, 'paging'], [0, 1, 'csatornakérés'], [1, 2, 'csatornakérés'], [2, 1, 'kiosztás'], [1, 0, 'kiosztás'], [0, 1, 'válasz'], [1, 2, 'válasz'], [2, 3, 'válasz'], [1, 0, 'nyugta']], 11),
      ['A csatornát a BSC osztja ki, a BTS csak továbbít.'])
    + lep('c) Felépítés', R`Titkosítás után az MSC felépíti a hívást. A csengetésről és a felvételről a hívó oldal is értesül.`)
    + rajz('3. szakasz: felépítés', sor(['MS', 'MSC/VLR', 'GMSC'], [[1, 0, 'titkosítás kérése'], [0, 1, 'titkosítás rendben'], [1, 0, 'hívásfelépítés (SETUP)'], [0, 1, 'hívás elfogadva'], [0, 1, 'csengetek (ALERTING)'], [1, 2, 'cím rendben (ACM)'], [0, 1, 'felvették (CONNECT)'], [1, 2, 'felvették (ANSWER)']], 11),
      ['Az MS és az MSC közötti üzenetek a BTS-en és a BSC-n átlátszóan mennek át.']),
  ered: [R`\text{GMSC}\to\text{HLR}\to\text{VLR}:\ \text{MSRN}`, R`\text{paging}\to\text{csatorna}\to\text{titkosítás}\to\text{csengetés}\to\text{beszélgetés}`],
});

uj({
  id: 'g10_2', tema: 10, mod: 'r', cim: 'Híváskezdeményezés GSM-hálózaton',
  forras: V0503 + R`, P.10.2`,
  szoveg: R`Egy GSM-előfizető hívást indít. Kövessük végig az üzeneteket a tárcsázástól a beszélgetés kezdetéig!`,
  ker: ['a) csatornakérés', 'b) hitelesítés és titkosítás', 'c) hívásfelépítés'],
  sym: GSMJEL.concat([['\\mathrm{RAND}', 'véletlen kihívás', '', 'nincs'], ['\\mathrm{SRES}', 'a hitelesítés válasza', '', 'nincs'], ['K_c', 'titkosító kulcs', '', 'nincs']]),
  test: elm(R`Itt nincs paging, a készülék kezd. A hitelesítés adatait a honos HLR és AuC adja, az ellenőrzést az MSC/VLR végzi (\ref{ai10_05}. szakasz).`)
    + lep('a) Csatorna', R`A készülék először a BTS-hez szól, a csatornát a BSC osztja ki. Ezen megy fel a híváskezdeményezés.`)
    + lep('b) Hitelesítés, titkosítás', R`Ha a VLR-nek nincs tartalék adata, a HLR/AuC-től kér (RAND, SRES, $K_c$). Egyezés után bekapcsolják a titkosítást.`)
    + lep('c) Felépítés', R`A hívott szám csak ezután, titkosítva megy át. Az MSC beszédcsatornát rendel és a GMSC felé indítja a hívást.`)
    + rajz('1. szakasz: csatorna és hitelesítés', sor(['MS', 'BTS', 'BSC', 'MSC/VLR', 'HLR/AuC'], [[0, 1, 'csatornakérés'], [1, 2, 'csatornakérés'], [2, 1, 'kiosztás'], [1, 0, 'kiosztás'], [0, 1, 'indítás'], [1, 2, 'indítás'], [2, 3, 'indítás'], [3, 4, 'adatkérés', 1], [4, 3, 'RAND, SRES', 1], [3, 0, 'RAND'], [0, 3, 'SRES'], [3, 0, 'titkosítás kérése'], [0, 3, 'titkosítás rendben']]),
      ['Szaggatva az, ami elmarad, ha a VLR-nek még van hitelesítő adata.'])
    + rajz('2. szakasz: felépítés', sor(['MS', 'MSC/VLR', 'GMSC'], [[0, 1, 'SETUP, hívott szám'], [1, 0, 'hívás folyamatban'], [1, 0, 'beszédcsatorna'], [0, 1, 'csatorna rendben'], [1, 2, 'hívás (IAM)'], [2, 1, 'cím rendben (ACM)'], [1, 0, 'csengetés (ALERTING)'], [2, 1, 'felvették (ANSWER)'], [1, 0, 'kapcsolat (CONNECT)']], 11),
      ['A hívó a visszhangot az ALERTING, a beszélgetést a CONNECT után kapja.']),
  ered: [R`\text{BTS}\to\text{BSC}\to\text{MSC/VLR}\to(\text{HLR/AuC})`, R`\text{hitelesítés}\to\text{titkosítás}\to\text{hívott szám}\to\text{GMSC}`],
});

uj({
  id: 'g10_3', tema: 10, mod: 'sz', cim: 'SMS-küldés és fogadás hordozott számra',
  forras: V0503 + R`, P.10.3`,
  szoveg: R`Nézzük végig, hogyan jut el egy jókívánság SMS az Ausztriában síelő Telekom (+36-30) előfizető készülékéről a Görögországban karácsonyozó “06-70”-es Telenor (+36-20) előfizető készülékére!\par
\textit{A dia jelölései:} Telekom W, Telenor P, Vodafone V. A címzett száma vodafonos körzetű, de átvitte a Telenorhoz.`,
  ker: ['a) beküldés', 'b) útvonalkeresés hordozott számnál', 'c) kézbesítés és a sikertelen eset'],
  sym: GSMJEL.concat([['A', 'a küldő előfizető (Telekom, Ausztriában)', '', 'nincs'], ['B', 'a címzett előfizető (Telenor, Görögországban)', '', 'nincs']]),
  test: elm(R`Az SMS mindig a küldő honos SMSC-jébe megy. Az dolga megtalálni és kézbesíteni, és ő tárolja, amíg nem sikerül.`)
    + lep('a) Beküldés', R`Az osztrák MSC a Telekom SMSC-jének adja, nem a saját hálózatáénak.`)
    + lep('b) Útvonalkeresés', R`A 70-es előhívó alapján a Vodafone HLR-jét kérdezi. Az FNR megmondja, hogy a szám a Telenoré, ezért a kérdés továbbmegy. A Telenor HLR-je az IMSI-t és a görög MSC címét adja vissza.`)
    + lep('c) Kézbesítés', R`Az SMSC közvetlenül a görög MSC-nek küldi. Ha nem sikerül, jelenti a HLR-nek. Amikor a címzett elérhető lesz, a HLR szól, és az SMSC újra próbálja.`)
    + rajz('Az SMS útja', sor(['MSC\\\\Ausztria', 'SMSC\\\\Telekom', 'HLR, FNR\\\\Vodafone', 'HLR, FNR\\\\Telenor', 'MSC\\\\görög'], [[0, 1, 'SMS'], [1, 0, 'OK'], [1, 2, 'hol van B?'], [2, 3, 'hordozott'], [3, 1, 'IMSI, MSC címe'], [1, 4, 'kézbesítés (IMSI, szöveg)'], [4, 1, 'OK'], [4, 1, 'vagy: nem sikerült', 1], [1, 3, 'jelentés', 1], [4, 3, 'elérhető', 1], [3, 1, 'próbáld újra', 1]]),
      ['Az első két nyíl a beküldés, a többi a kézbesítés. Szaggatva a sikertelen eset.'])
    + fig(R`A hívószám előhívója nem mondja meg a szolgáltatót, ezért kell az FNR. A címzett SMSC-je semmilyen szerepet nem kap.`),
  ered: [R`\text{MSC}_{\text{osztrák}}\to\text{SMSC}_W\to\text{HLR}_V(\text{FNR})\to\text{HLR}_P`, R`\text{majd }\text{SMSC}_W\to\text{MSC}_{\text{görög}}\to\text{címzett}`],
});

uj({
  id: 'g10_4', tema: 10, mod: 'sz', cim: 'Késleltetés a GSM-rendszerben',
  forras: V0503 + R`, P.10.4`,
  szoveg: R`30 C°, Balaton közepén vitorlás. 200 méterre sógor\ldots mondjuk horgászik. Beszélgethetnékünk támad\ldots\par
Sógor elhajt minket, mondván: „Ne zavarj, horgászás közben”\par
1.) GSM mobiltelefonon beszélünk, azonos szolgáltatónál\par
2.) De halljuk is (enyhén ideges és hangos) válaszát közvetlenül\par
Mégis, melyik irányból halljuk meg előbb ami a mobiltelefonon át érkezik, vagy ami a nyílt, alapsávi terjedéssel jön?`,
  ker: [R`$t_l$ (a hang ideje levegőben)`, R`$t_{GSM}$ (a GSM egyirányú késleltetése), és hogy melyik a kisebb`],
  sym: [['d', 'a két ember távolsága', R`$200$\,m`, 'm', 'a'], ['c_h', 'hangsebesség 30 fokon, kerekítve', R`$350$\,m/s`, 'm/s', 'b'],
    ['t_k', 'kódolás és csomagolás, legrosszabb eset', R`$40$\,ms`, 's', 'c'], ['t_f', 'keretezés, legrosszabb eset', R`$37{,}5$\,ms`, 's', 'd'], ['t_m', 'maghálózati késleltetés', R`$5$\,ms`, 's', 'e'],
    ['d_r', 'a rádiós szakasz hossza', R`$10$\,km`, 'm'], ['t_r', 'rádiós terjedési idő', '', 's'], ['t_l', 'a hang ideje levegőben', '?', 's'], ['t_{GSM}', 'a GSM késleltetése', '?', 's'], ['c', 'fénysebesség', R`$3\cdot10^8$\,m/s`, 'm/s']],
  test: elm(R`A GSM késleltetését a beszédkeret összevárása, a kódolás és a TDMA-keretezés adja, nem a rádióhullám terjedése.`)
    + lep('A hang levegőben', R`Egyszerű út per sebesség.`)
    + beh(R`a d 200\un{m}`, R`b c_h 350\un{m/s}`)
    + kep(R`t_l=\frac{\ca{200}}{\cb{350}}=0{,}571\un{s}=\res{571\un{ms}}`) + jegy('behelyettesítés')
    + lep('Kódolás', R`A kodek 160 mintát vár össze 8 kHz-en, a feldolgozás további 5 és 20 ms közötti idő. A legrosszabb eset 40 ms.`)
    + kep(R`\frac{160}{8\un{kHz}}=20\un{ms}\qquad20+20=\cc{40\un{ms}}`) + jegy('számérték', '13 bites minták')
    + lep('Keretezés', R`Legrosszabb esetben 8 TDMA-keret és egy időrés.`)
    + kep(R`8\cdot4{,}615+0{,}577=\cd{37{,}5\un{ms}}`) + jegy('számérték')
    + lep('Rádiós terjedés', R`10 km-es szakasszal is elhanyagolható.`)
    + kep(R`t_r=\frac{10^4}{3\cdot10^8}=33\ \mu\mathrm{s}`) + jegy('számérték')
    + lep('Végponttól végpontig', R`Fel és le is kódolunk és keretezünk, közte a maghálózat.`)
    + beh(R`c t_k 40`, R`d t_f 37{,}5`, R`e t_m 5`)
    + kep(R`t_{GSM}=2(\cc{40}+\cd{37{,}5})+\ce{5}=\res{160\un{ms}}`) + jegy('behelyettesítés')
    + kep(R`160\un{ms}<571\un{ms}\ \Rightarrow\ \res{\text{a telefonban halljuk előbb}}`) + jegy('ellenőrzés', '411 ms előnnyel')
    + fig(R`A dia rövid megoldása 150 ms-mal számol, ez a kényelmes beszélgetés ajánlott határa. A GSM 03.50 határértéke 180 ms. A részletes összeg 160 ms, a válasz ugyanaz.`),
  ered: [R`t_l=571\ \text{ms}\qquad t_{GSM}\le160\ \text{ms}`, R`\text{a telefon az előbbi}`],
});

// ==================== Forgalom és VoIP ====================
uj({
  id: 'g11_1', tema: 11, mod: 'sz', cim: 'VoIP sávszélesség G.723.1 kodekkel',
  forras: V0510 + R`, 1. feladat`,
  szoveg: R`VoIP-átviteli megvalósításunkhoz a G.723.1 kodek 5.3kbps bitsebességű változatát (ACELP, Algebraic Code Excited Linear Prediction) használjuk. Ennél a kodeknél:\par
- egy beszédszegmens mérete: $l_{sz}=20$ byte\par
- egy csomagba egy beszédszegmenst csomagolunk\par
- átvitel során használt csomagfejrészek önmagukban (a beszédszegmensek nélkül) 47 byte-ot tesznek ki\par
a) Mennyi a beszéd csomagsebessége?\par
b) Mennyi a hívásonkénti sávszélesség?`,
  ker: [R`a) $v_{cs}$ (csomagsebesség)`, R`b) $B_c$ (hívásonkénti sávszélesség)`],
  sym: [['v_f', 'a kodek bitsebessége', R`$5{,}3$\,kbit/s`, 'bit/s', 'a'], ['l_{sz}', 'egy szegmens hossza', R`$20$\,byte`, 'byte', 'b'], ['n', 'szegmens csomagonként', '$1$', '1', 'c'],
    ['l_f', 'a fejrészek együtt', R`$47$\,byte`, 'byte', 'd'], ['v_{cs}', 'csomagsebesség', '?', 'csomag/s'], ['B_c', 'hívásonkénti sávszélesség', '?', 'bit/s']],
  test: elm(R`A csomagsebesség a kodek bitsebessége osztva egy csomag hasznos bitjeivel. A vonalon a fejrész is minden csomaggal utazik.`)
    + lep('a) Csomagsebesség', R`Byte-ról bitre váltunk.`)
    + beh(R`a v_f 5300\un{bit/s}`, R`b l_{sz} 20`, 'c n 1')
    + kep(R`v_{cs}=\frac{\ca{5300}}{\cc{1}\cdot\cb{20}\cdot8}=\res{33{,}125\un{csomag/s}}`) + jegy('behelyettesítés')
    + lep('b) Sávszélesség', R`A teljes csomag bitjei szorozva a csomagsebességgel.`)
    + beh(R`b l_{sz} 20`, R`d l_f 47`)
    + kep(R`B_c=(\cb{20}+\cd{47})\cdot8\cdot33{,}125=\res{17{,}755\un{kbit/s}}`) + jegy('behelyettesítés', 'több mint háromszorosa a kodekének')
    + fig(R`Az 5,3 kbit/s kerekített érték. A kodek kerete valójában 30 ms, ezzel 33,3 csomag/s és 17,87 kbit/s jönne ki. Vizsgán a megadott adattal számolj.`),
  ered: [R`\text{a) }33{,}125\ \text{csomag/s}\qquad\text{b) }17{,}755\ \text{kbit/s}`],
});

uj({
  id: 'g11_2', tema: 11, mod: 'sz', cim: 'VoIP-tervezés késleltetési korláttal',
  forras: V0510 + R`, 2. feladat`,
  szoveg: R`Cégünk egyik telephelyére hagyományos telefon-alközpont helyett VoIP megvalósítást választunk. Ismerjük a következő kritériumokat:\par
- Kodek: G.729\par - Egy beszédminta mérete: ls = 10 byte\par - Egy beszédminta szegmens hossza: ts = 10 ms\par
- A kódolási és csomagolási késleltetés csomagonként az adó és a vevő oldalon is egyaránt: dp = 5 ms\par
Tudjuk emellett, hogy a csomagfejrészek a következő többlet-információval terhelik a beszédinformációt hordozó csomagokat:\par
- Layer2 alagutazás (tunneling) overhead (CRC-t is tartalmazza): 6 byte\par - IP header: 20 byte\par - UDP header: 8 byte\par - RTP header: 12 byte\par - (Frame flag: 1 byte)\par
A vevő oldalon a sorbanállási késleltetés nem haladja meg a 10ms-t.\par
a) Mekkora a forrássebesség?\par b) Mennyi a beszéd csomagsebessége?\par c) Mennyi a hívásonkénti sávszélesség?\par
d) Hogyan módosul ez, ha a hívásfelépítési/karbantartási vezérlőüzenetek miatt még további 5\% forgalmi terheléssel számolunk?`,
  ker: [R`a) $v_s$ (forrássebesség)`, R`b) $n$ és $v_{cs}$ (szegmensszám, csomagsebesség)`, R`c) $B_c$ (sávszélesség)`, R`d) $B_c'$ (vezérléssel együtt)`],
  sym: [['l_s', 'egy szegmens hossza', R`$10$\,byte`, 'byte', 'a'], ['t_s', 'egy szegmens időtartama', R`$10$\,ms`, 's', 'b'], ['p_d', 'csomagolás, illetve kicsomagolás', R`$5$\,ms`, 's', 'c'],
    ['t_r', 'sorban állás a vevőnél', R`$10$\,ms`, 's', 'd'], ['\\gamma', 'jelterjedési idő', R`$100$\,ms`, 's', 'e'], ['T', 'egy csomag kiküldési ideje', R`$0{,}4$\,ms`, 's'],
    ['\\delta', 'teljes egyirányú késleltetés', R`legfeljebb $150$\,ms`, 's'], ['l_f', 'a fejrészek együtt', R`$47$\,byte`, 'byte'], ['n', 'szegmens csomagonként', '?', '1'],
    ['v_s', 'forrássebesség', '?', 'bit/s'], ['v_{cs}', 'csomagsebesség', '?', 'csomag/s'], ['B_c', 'hívásonkénti sávszélesség', '?', 'bit/s'], ['B_c\'', 'sávszélesség vezérléssel', '?', 'bit/s']],
  test: elm(R`Több szegmens egy csomagban kevesebb fejrészt, de több késleltetést jelent. Az $n$-et a 150 ms-os korlát szabja meg. A terjedési időhöz a megoldás a legrosszabb esetet veszi: 20\,000 km üvegszálon, 200\,000 km/s sebességgel.`)
    + lep('a) Forrássebesség', R`Egy szegmens bitjei osztva az idejével.`)
    + beh(R`a l_s 10`, R`b t_s 10\un{ms}`)
    + kep(R`v_s=\frac{8\cdot\ca{10}}{\cb{10}\un{ms}}=\res{8\un{kbit/s}}`) + jegy('behelyettesítés')
    + lep('b) A késleltetés összege', R`Összevárás, csomagolás, küldés, terjedés, sorban állás, kicsomagolás.`)
    + beh(R`b t_s 10`, R`c p_d 5`, R`d t_r 10`, R`e \gamma 100`)
    + kep(R`\delta=n\cb{t_s}+\cc{p_d}+T+\ce{\gamma}+\cd{t_r}+\cc{p_d}=\cb{10}n+120{,}4\un{ms}`) + jegy('behelyettesítés')
    + kep(R`10n+120{,}4\le150\ \Rightarrow\ n=\lfloor2{,}96\rfloor=\res{2}`) + jegy('átalakítás', 'lefelé kerekítve, ekkor 140,4 ms')
    + lep('b) Csomagsebesség', R`Két szegmens megy egy csomagban.`)
    + beh(R`a l_s 10`)
    + kep(R`v_{cs}=\frac{8000}{2\cdot\ca{10}\cdot8}=\res{50\un{csomag/s}}`) + jegy('behelyettesítés')
    + lep('c) Sávszélesség', R`A fejrész $6+20+8+12+1=47$ byte.`)
    + beh(R`a l_s 10`)
    + kep(R`B_c=(2\cdot\ca{10}+47)\cdot8\cdot50=\res{26{,}8\un{kbit/s}}`) + jegy('behelyettesítés')
    + lep('d) Vezérlés', R`Öt százalék többlet.`)
    + kep(R`B_c'=1{,}05\cdot26{,}8=\res{28{,}1\un{kbit/s}}`) + jegy('számérték')
    + rajz('A késleltetés összetevői', tikz('x=0.092cm,y=1cm', R`
\draw (0,0) rectangle (140.4,0.7);
\foreach \x in {20,25,25.4,125.4,135.4} \draw (\x,0) -- (\x,0.7);
\foreach \x/\l in {10/{$2t_s$},22.5/{$p_d$},75/{$\gamma$},130.4/{$t_r$},137.9/{$p_d$}} \node[font=\scriptsize] at (\x,0.35) {\l};
\draw[szagg] (150,-0.2) -- (150,1) node[above] {150 ms};
\node[below] at (0,0) {0};\node[below] at (140.4,0) {140,4};\draw[nyil] (25.2,1.1) node[above] {$T$} -- (25.2,0.75);`),
      ['Léptékhelyesen. Egy harmadik szegmens már túllógna a 150 ms-on.'])
    + javitas(R`A dia felsorolásában $\gamma=70$ ms is szerepel, a számolás 100 ms-ot használ. 70 ms-mal $n=5$ is beleférne, ezért írd oda, melyikkel számolsz.`),
  ered: [R`\text{a) }8\ \text{kbit/s}\qquad\text{b) }n=2,\ 50\ \text{csomag/s}`, R`\text{c) }26{,}8\ \text{kbit/s}\qquad\text{d) }28{,}1\ \text{kbit/s}`],
});

uj({
  id: 'g11_3', tema: 11, mod: 'szerk', cim: 'A tartási idő eloszlása és a percalapú díj',
  forras: V0510 + R`, 3. feladat`,
  szoveg: R`Perc alapú tarifacsomagban minden megkezdett perc 30 forint. A beszélgetések átlagos tartási ideje 2 perc, a híváshosszak eloszlása exponenciálisnak tekinthető. A hívások hány százaléka után fizetnek 30, 60, 90, illetve annál több forintot?`,
  ker: [R`$p_{30}$, $p_{60}$, $p_{90}$ és $p_+$ (a négy díjsáv gyakorisága)`],
  sym: [['h', 'átlagos tartási idő', R`$2$\,perc`, 's', 'a'], ['\\mu', R`az eloszlás paramétere, $1/h$`, '', '1/s'], ['X', 'egy hívás hossza', '', 's'], ['F(x)', 'eloszlásfüggvény', '', '1'],
    ['p_{30}', '30 forintos hívások aránya', '?', '1'], ['p_{60}', '60 forintos hívások aránya', '?', '1'], ['p_{90}', '90 forintos hívások aránya', '?', '1'], ['p_+', '90 forintnál drágábbak aránya', '?', '1']],
  test: elm(R`Exponenciális eloszlásnál $F(x)=1-e^{-x/h}$. Egy díjsáv valószínűsége az eloszlásfüggvény két értékének különbsége.`)
    + lep('Egy percen belül', R`Aki egy percnél rövidebben beszél, 30 forintot fizet.`)
    + beh(R`a h 2\un{perc}`)
    + kep(R`p_{30}=1-e^{-1/\ca{2}}=\res{39{,}35\%}`) + jegy('behelyettesítés')
    + lep('1 és 2 perc között', R`A két maradék különbsége.`)
    + beh('a h 2')
    + kep(R`p_{60}=e^{-1/\ca{2}}-e^{-2/\ca{2}}=\res{23{,}87\%}`) + jegy('behelyettesítés')
    + lep('2 és 3 perc között', R`Ugyanígy.`)
    + beh('a h 2')
    + kep(R`p_{90}=e^{-2/\ca{2}}-e^{-3/\ca{2}}=\res{14{,}47\%}`) + jegy('behelyettesítés')
    + lep('3 percnél hosszabb', R`A 3 perc feletti maradék.`)
    + beh('a h 2')
    + kep(R`p_+=e^{-3/\ca{2}}=\res{22{,}31\%}`) + jegy('behelyettesítés', 'a négy szám összege 100\\%')
    + rajz('A sűrűségfüggvény a díjsávokkal', abra('width=10cm,height=4.4cm,xmin=0,xmax=7.4,ymin=0,ymax=0.6,xtick={1,2,3},ytick={0.5},xlabel={$x$ [perc]},ylabel={$f(x)$}', R`
\addplot[domain=0:7,samples=100] {0.5*exp(-x/2)};
\addplot[szagg] coordinates {(1,0) (1,0.303)};\addplot[szagg] coordinates {(2,0) (2,0.184)};\addplot[szagg] coordinates {(3,0) (3,0.112)};
\node[font=\scriptsize] at (axis cs:0.5,0.12) {30};\node[font=\scriptsize] at (axis cs:1.5,0.1) {60};
\node[font=\scriptsize] at (axis cs:2.5,0.07) {90};\node[font=\scriptsize] at (axis cs:4.2,0.03) {több};`),
      ['A görbe alatti négy terület a négy valószínűség.']),
  ered: [R`30:\ 39{,}35\%\qquad60:\ 23{,}87\%`, R`90:\ 14{,}47\%\qquad\text{több: }22{,}31\%`],
});

uj({
  id: 'g11_4', tema: 11, mod: 'sz', cim: 'Az Erlang-B formula és diagram bevezetése',
  forras: V0510 + R`, P.11.4`,
  szoveg: R`Egy szerver állomáshoz a kliensek a nyilvános telefonhálózaton keresztül csatlakozhatnak. Egy forgalmas órában átlagosan 120 hívás érkezik és egy-egy hívás kiszolgálásának várható értéke 20 perc.\par
a) Mekkora a felajánlott forgalom?\par
b) Hány telefonos interfészre van szükség, ha azt akarjuk, hogy a foglaltság valószínűsége ne haladja meg a 2\%-ot?\par
c) Hány \%-os egy interfész kihasználtsága?\par
d) Mekkora az egyidejűleg foglalt interfészek darabszámának várható értéke?`,
  ker: [R`a) $A$ (felajánlott forgalom)`, R`b) $N$ (interfészek száma)`, R`c) $a$ (kihasználtság)`, R`d) $\bar N_f$ (a foglaltak várható száma)`],
  sym: [['\\lambda', 'hívásintenzitás', R`$2$/perc`, 'hívás/s', 'a'], ['h', 'átlagos tartási idő', R`$20$\,perc`, 's', 'b'], ['p', 'megengedett blokkolás', R`$2\%$`, '1', 'c'],
    ['A', 'felajánlott forgalom', '?', 'Erl'], ['N', 'interfészek száma', '?', '1'], ['P_b', 'tényleges blokkolás', '', '1'], ['a', 'kihasználtság', '?', '1'], ['\\bar N_f', 'az egyszerre foglaltak várható száma', '?', '1']],
  test: elm(R`Erlang-B: $E_0=1$, $E_n=AE_{n-1}/(n+AE_{n-1})$. A lebonyolított forgalom $A(1-P_b)$, ennyi interfész foglalt átlagosan.`)
    + lep('a) Forgalom', R`120 hívás óránként 2 hívás percenként.`)
    + beh(R`a \lambda 2`, 'b h 20')
    + kep(R`A=\ca{2}\cdot\cb{20}=\res{40\un{Erl}}`) + jegy('behelyettesítés')
    + lep('b) Interfészek', R`A rekurzióval (vagy a puska táblájából) az első elég nagy $N$.`)
    + beh(R`c p 0{,}02`)
    + kep(R`E_{49}=0{,}0238>\cc{0{,}02}\qquad E_{50}=0{,}0187\le\cc{0{,}02}\ \Rightarrow\ \res{N=50}`) + jegy('számérték')
    + lep('c) Kihasználtság', R`A tényleges blokkolással számolunk.`)
    + kep(R`a=\frac{A(1-P_b)}{N}=\frac{40\cdot0{,}9813}{50}=\res{78{,}5\%}`) + jegy('behelyettesítés')
    + lep('d) Foglalt interfészek', R`Ez maga a lebonyolított forgalom.`)
    + kep(R`\bar N_f=A(1-P_b)=40\cdot0{,}9813=\res{39{,}25}`) + jegy('tétel')
    + javitas(R`A dia $50\cdot0{,}784$ értékét 40-nek veszi, és azt írja, hogy megegyezik a felajánlott forgalommal. A szorzat 39,2, és nem is lehet 40: a blokkolt hívások senkit nem foglalnak le. A diagramról leolvasott 51 is jó becslés, de 50 már elég.`),
  ered: [R`\text{a) }40\ \text{Erl}\qquad\text{b) }50`, R`\text{c) }78{,}5\%\qquad\text{d) }39{,}25`],
});

uj({
  id: 'g11_5', tema: 11, mod: 'sz', cim: 'Hívástartási valószínűség és Erlang-B',
  forras: V0510 + R`, 5. feladat`,
  szoveg: R`Egy tömegkiszolgáló rendszerben (ahol a felhasználók száma jóval nagyobb a kiszolgáló egységek számánál) mérésekkel megállapítottuk, hogy a hívásintenzitás értéke a forgalmas órában 2.48 hívás félpercenként, valamint hogy a másfél percnél hosszabb ideig tartó hívások gyakorisága (előfordulási valószínűsége) 0.6.\par
a) Mekkora a felajánlott forgalom?\par
b) Hány kiszolgáló egységet kell telepíteni, ha a torlódás valószínűsége nem haladhatja meg a 0.01\% szintet?\par
c) Mennyi lesz így a rendszer átlagos kihasználtsága?`,
  ker: [R`a) $A$ (felajánlott forgalom)`, R`b) $N$ (kiszolgálók száma)`, R`c) $a$ (kihasználtság)`],
  sym: [['\\lambda', 'hívásintenzitás', R`$4{,}96$/perc`, 'hívás/s', 'a'], ['x', 'a mért időkorlát', R`$1{,}5$\,perc`, 's', 'b'], ['q', 'az ennél hosszabb hívások aránya', R`$0{,}6$`, '1', 'c'],
    ['p', 'megengedett blokkolás', R`$0{,}01\%$`, '1', 'd'], ['h', 'átlagos tartási idő', '', 's'], ['A', 'felajánlott forgalom', '?', 'Erl'], ['N', 'kiszolgálók száma', '?', '1'], ['a', 'kihasználtság', '?', '1']],
  test: elm(R`Exponenciális tartási időnél $P(X>x)=e^{-x/h}$. Ebből visszaszámolható az átlag.`)
    + lep('a) Tartási idő', R`A maradékfüggvényt $h$-ra rendezzük.`)
    + beh(R`b x 1{,}5`, R`c q 0{,}6`)
    + kep(R`h=\frac{-\cb{x}}{\ln\cc{q}}=\frac{\cb{1{,}5}}{0{,}5108}=2{,}936\un{perc}`) + jegy('átalakítás')
    + lep('a) Forgalom', R`Félpercenként 2,48 hívás percenként 4,96.`)
    + beh(R`a \lambda 4{,}96`)
    + kep(R`A=\ca{4{,}96}\cdot2{,}936=\res{14{,}56\un{Erl}}`) + jegy('behelyettesítés')
    + lep('b) Kiszolgálók', R`A rekurzió első olyan értéke, amely a határ alatt van.`)
    + beh(R`d p 10^{-4}`)
    + kep(R`E_{30}=1{,}41\cdot10^{-4}>\cd{10^{-4}}\qquad E_{31}=0{,}66\cdot10^{-4}\le\cd{10^{-4}}\ \Rightarrow\ \res{N=31}`) + jegy('számérték')
    + lep('c) Kihasználtság', R`A blokkolás itt elhanyagolható.`)
    + kep(R`a=\frac{14{,}56(1-0{,}66\cdot10^{-4})}{31}=\res{47{,}0\%}`) + jegy('behelyettesítés')
    + fig(R`Egy E1 csak 30 beszédcsatornás, ehhez a határhoz éppen nem elég. A dia 14,58 Erlangja a 2,94-re kerekített tartási időből adódik.`),
  ered: [R`\text{a) }14{,}56\ \text{Erl}\qquad\text{b) }31\qquad\text{c) }47{,}0\%`],
});

uj({
  id: 'g11_6', tema: 11, mod: 'sz', cim: 'Kiszolgálók számának tervezése bankfiókban',
  forras: V0510 + R`, 6. feladat`,
  szoveg: R`Egy új bankfiók tervezésénél arra számítanak:\par
- bankban óránként 40 ügyfél fordul majd meg\par
- átlagosan mindenkivel 15 percet foglalkozik az illetékes ügyintéző\par
Mennyi ügyintézőnek kell helyet biztosítani\par
- nincs várakozásra lehetőség\par
- több ügyfélnek kell úgy érkeznie a bankba, hogy azonnal kiszolgálják, mint olyannak, aki nem talál magának kiszolgálót`,
  ker: [R`$N$ (az ügyintézők száma)`],
  sym: [['\\lambda', 'érkezési intenzitás', R`$40$/óra`, 'hívás/s', 'a'], ['h', 'átlagos kiszolgálási idő', R`$0{,}25$\,óra`, 's', 'b'], ['p', 'a blokkolás korlátja', R`$0{,}5$`, '1', 'c'],
    ['A', 'felajánlott forgalom', '', 'Erl'], ['E_n', R`blokkolás $n$ ügyintézővel`, '', '1'], ['N', 'ügyintézők száma', '?', '1']],
  test: elm(R`Nincs várakozás, tehát Erlang-B. Többen kapnak kiszolgálást, mint ahányan nem, vagyis $P_b<0{,}5$.`)
    + lep('Forgalom', R`Mindkettő órában.`)
    + beh(R`a \lambda 40`, R`b h 0{,}25`)
    + kep(R`A=\ca{40}\cdot\cb{0{,}25}=10\un{Erl}`) + jegy('behelyettesítés')
    + lep('Rekurzió', R`$E_0=1$-től indulva, $E_n=10E_{n-1}/(n+10E_{n-1})$.`)
    + kep(R`E_1=0{,}909\quad E_2=0{,}820\quad E_3=0{,}732`) + jegy('számérték')
    + kep(R`E_4=0{,}647\quad E_5=0{,}564\quad E_6=0{,}485`) + jegy('számérték')
    + lep('Döntés', R`Az első $0{,}5$ alatti érték kell.`)
    + beh(R`c p 0{,}5`)
    + kep(R`E_5>\cc{0{,}5}>E_6\ \Rightarrow\ \res{N=6}`) + jegy('ellenőrzés')
    + javitas(R`A dián $P_5(10)=0{,}546$ áll. Helyesen $833{,}3/1477{,}7=0{,}564$. A végeredmény ettől még 6.`),
  ered: [R`A=10\ \text{Erl}\qquad N=6\quad(P_b=0{,}485)`],
});

module.exports = { G };
