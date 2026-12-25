// A hivatalos gyakorlatjegyzet (Infokom__jegyzet.pdf, 1–96. oldal) kimaradt mintapéldái, 1. rész.
// CSAK az egykötetes tankönyv használja. Számok és lefedettség: Tankonyv_egyben/szamitas/jegyzet.py
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, abra, feladat } = require('./_gyak_h.js');
const G = [];
const uj = o => G.push(feladat(o));
const J = (p, o) => 'TMIT gyakorlatanyag ' + p + ' (Infokom jegyzet, a PDF ' + o + '. oldala)';

uj({ id: 'j3_4', tema: 3, mod: 'sz', cim: 'Hibavédelem blokk kóddal', forras: J('5.4', '18'),
  szoveg: R`Adott egy lineáris kód a kódszavaival: $c_1=00000$, $c_2=10100$, $c_3=01110$, $c_4=11010$.\par
a) Adja meg a kód generátormátrixát!\par b) Határozza meg az egyhibás átvitelhez tartozó szindrómákat!\par
c) Létrehozható-e egyetlen kódszó módosításával olyan lineáris kód, amely minden egyhibát javít?`,
  ker: [R`a) $G$`, R`b) az öt egyhibás szindróma`, 'c) elég-e egy szót módosítani'],
  sym: [['c_i', 'a kód $i$-edik szava', '', 'bit'], ['i', 'a kódszó, illetve a hibahely sorszáma', '', '1'], ['n', 'a kódszó hossza', '', 'bit', 'a'], ['k', 'az üzenet hossza', '', 'bit', 'b'],
    ['G', 'generátormátrix, a sorai kódszavak', '?', '1'], ['P', 'a generátormátrix paritásrésze', '', '1'], ['I', 'egységmátrix', '', '1'], ['H', 'paritásellenőrző mátrix', '?', '1'], ['e_i', 'egyetlen hiba az $i$-edik helyen', '', 'bit'], ['s_i', 'az $e_i$ hiba szindrómája', '?', 'bit'], ['d_{\\min}', 'a kód legkisebb távolsága', '', 'bit']],
  test: elm(R`A lineáris kód bármely két szavának modulo 2 összege is kódszó. Ha $G=[I\ P]$, akkor $H=[P^T\ I]$, ahol a $T$ felső index sor és oszlop cseréjét jelenti. Minden egyhiba akkor javítható, ha a $H$ oszlopai nem nullák és mind különböznek.`)
    + lep('a) A méretek és a bázis', R`A négy szó két üzenetbitet jelent. Azt a két szót választjuk, amelynek az eleje 10, illetve 01.`)
    + beh('a n 5', 'b k 2')
    + kep(R`2^{\cb{k}}=4\ \Rightarrow\ \cb{k}=2\qquad G=\begin{bmatrix}1&0&1&0&0\\0&1&1&1&0\end{bmatrix}=[I\ P]`) + jegy('definíció', '$c_2$ és $c_3$ a két sor, a $c_4$ az összegük')
    + lep('b) A paritásellenőrző mátrix', R`A $P$ sorait oszlopnak írjuk, mögé $\ca{n}-\cb{k}=3$ méretű egységmátrix kerül.`)
    + kep(R`P=\begin{bmatrix}1&0&0\\1&1&0\end{bmatrix}\qquad H=\begin{bmatrix}1&1&1&0&0\\0&1&0&1&0\\0&0&0&0&1\end{bmatrix}`) + jegy('tétel')
    + lep('b) A szindrómák', R`Egyetlen hiba szindrómája a $H$ megfelelő oszlopa.`)
    + kep(R`\begin{array}{c|ccccc}\text{hibás hely}&1&2&3&4&5\\\hline s_i=e_iH^T&100&110&100&010&001\end{array}`) + jegy('számérték', 'az első és a harmadik hely nem különböztethető meg')
    + lep('c) Egy szó módosítása nem elég', R`A nullszó nem módosítható. A másik három szó összege nulla, ezért ha csak az egyik változik, az összeg már nem nulla, és a kód nem lineáris.`)
    + kep(R`c_2+c_3+c_4=00000\qquad c_2'\ne c_2\ \Rightarrow\ c_2'+c_3+c_4\ne00000`) + jegy('tétel', 'a válasz: nem')
    + lep('c) Két szóval már megy (kiegészítés)', R`Ha az első szindrómát 101-re javítjuk, a $c_2$ és vele a $c_4$ is változik.`)
    + kep(R`c_2'=10101\qquad c_3=01110\qquad c_4'=c_2'+c_3=11011\qquad d_{\min}=3`) + jegy('számérték', 'ez már minden egyhibát javít')
    + javitas(R`A jegyzetben a $H^T$ sorai fordított sorrendben állnak (001, 010, 100, 110, 100), miközben maga is az első és a harmadik hely egyezését írja. A c) magyarázata szerint a $c_3$ változik és a $c_1+c_2$ összeg számít. Helyesen a $c_4=c_2+c_3$ változik.`),
  ered: [R`G=\begin{bmatrix}1&0&1&0&0\\0&1&1&1&0\end{bmatrix}\qquad s_i:\ 100,\ 110,\ 100,\ 010,\ 001`, R`\text{c) nem, legalább két szót kell módosítani}`] });

uj({ id: 'j3_7', tema: 3, mod: 'sz', cim: 'Hibajelzés polinomkóddal', forras: J('5.7', '20 és 21'),
  szoveg: R`Tekintsük a (7,3) bináris polinomkódot, amelynek generátorpolinomja $g(x)=x^4+x^3+x^2+1$!\par
Állapítsuk meg, ciklikus-e az a kód, amelyet ez a generátorpolinom állít elő! Kövessük végig a szisztematikus kód kódszavának előállítását, feltéve, hogy az üzenetvektor $u=0\ 1\ 0$!\par
Vizsgáljuk meg a hibajelzés folyamatát is, a kódszó első bitjének meghibásodását feltételezve!`,
  ker: ['ciklikus-e a kód', R`$c(x)$ (a kódszó)`, R`$s(x)$ (a szindróma)`],
  sym: [['n', 'a kódszó hossza', '', 'bit', 'a'], ['k', 'az üzenet hossza', '', 'bit', 'b'], ['x', 'helyjelző változó, a kitevője a bit helye', '', '1'], ['g(x)', 'generátorpolinom', '', '1'], ['u(x)', 'az üzenet polinomja', '', '1', 'c'],
    ['q(x)', 'az osztás hányadosa', '', '1'], ['p(x)', 'a paritásbitek polinomja', '?', '1'], ['c(x)', 'a kódszó polinomja', '?', '1'], ['\\hat c(x)', 'a vett szó polinomja', '', '1'], ['s(x)', 'szindrómapolinom', '?', '1']],
  test: elm(R`Modulo 2 a kivonás ugyanaz, mint az összeadás. A polinomkód akkor ciklikus, ha $g(x)$ maradék nélkül osztja az $x^n+1$ polinomot. A kódszó mindig osztható $g$-vel.`)
    + lep('Ciklikus-e?', R`Osztunk: mindig a legnagyobb kitevőt ejtjük ki a $g$ eltolt példányával.`) + beh('a n 7', 'b k 3')
    + kep(R`\begin{array}{l|l}\text{amit levonunk}&\text{ami marad}\\\hline&x^{\ca{7}}+1\\x^3g=x^7+x^6+x^5+x^3&x^6+x^5+x^3+1\\x^2g=x^6+x^5+x^4+x^2&x^4+x^3+x^2+1\\1\cdot g&0\end{array}`) + jegy('számérték')
    + kep(R`q(x)=x^3+x^2+1,\quad\text{a maradék }0\ \Rightarrow\ \res{\text{a kód ciklikus}}`) + jegy('tétel')
    + lep('Az üzenet eltolása', R`A bal szélső bit a legnagyobb kitevő, ezért a 010 polinomja $x$. A paritásnak $n-k=4$ helyet csinálunk.`) + beh('c u(x) x')
    + kep(R`x^{\ca{n}-\cb{k}}\cc{u(x)}=x^4\cdot\cc{x}=x^5`) + jegy('behelyettesítés')
    + lep('A paritás a maradék', R`Addig vonjuk ki a $g$ többszöröseit, amíg a fokszám 4 alá esik.`)
    + kep(R`x^5+xg=x^4+x^3+x\qquad x^4+x^3+x+g=x^2+x+1=p(x)`) + jegy('átalakítás')
    + kep(R`c(x)=x^5+x^2+x+1\ \longleftrightarrow\ \res{0100111}`) + jegy('számérték', 'elöl az üzenet, hátul a paritás')
    + lep('Hiba az első bitben', R`Az első bit az $x^6$ együtthatója.`)
    + kep(R`\hat c(x)=x^6+x^5+x^2+x+1`) + jegy('definíció', 'a vett szó 1100111')
    + lep('A hibajelzés', R`A vevő a vett szót osztja $g$-vel.`)
    + kep(R`\hat c+x^2g=x^4+x+1\qquad x^4+x+1+g=\res{x^3+x^2+x}=s(x)\ne0`) + jegy('számérték', 'a szindróma 1110, tehát hiba történt'),
  ered: [R`\text{ciklikus}\qquad c=0100111\qquad s(x)=x^3+x^2+x\ne0`] });

uj({ id: 'j3_8', tema: 3, mod: 'sz', cim: 'Tömörítés a gyakorlatban: szeletelés', forras: J('5.8', '21 és 22'),
  szoveg: R`Tekintsük a\par\begin{center}\texttt{00011100010001011110011010100010100000001}\end{center} üzenetet! Végezzük el a szeletelést, állítsuk elő a kódolt szöveget jelentő táblázatot!`,
  ker: ['a szeletek', 'a kódolt táblázat', 'a tábla mérete'],
  sym: [['n', 'az üzenet hossza', '', 'bit', 'a'], ['c_s', 'a szeletek száma', '?', '1', 'b'], ['r_i', 'az $i$-edik szelet előtagjának sorszáma', '?', '1'], ['b_i', 'az $i$-edik szelet utolsó bitje', '?', 'bit'], ['i', 'a szelet sorszáma', '', '1'], ['N_b', 'a tábla mérete', '?', 'bit'], ['H', 'a forrás entrópiája szimbólumonként', '', 'bit']],
  test: elm(R`Balról jobbra mindig a legrövidebb olyan szeletet vágjuk le, amely még nem volt. Ez egy korábbi szeletből és egy új bitből áll, ezért elég a pár: a korábbi szelet sorszáma és az új bit. Az üres szelet sorszáma 0. A tömörítő neve Lempel és Ziv nyomán LZ78 (kiegészítés).`)
    + lep('Az első szeletek', R`Az első bit (0) új. A következő 0 már volt, ezért hozzávesszük a rákövetkezőt: 00. Utána az 1 új, majd az 1 már volt, így 11 lesz a negyedik.`)
    + kep(R`\texttt{0|00|1|11|000|10|001|01|111|0011|010|100|0101|0000|0001}`) + jegy('átalakítás', '15 szelet')
    + lep('A tábla', R`Például a 10. szelet 0011. Az előtagja a 7. szelet (001), az új bit 1, a pár tehát 7 és 1.`)
    + kep(R`\begin{array}{c|cccccccc}i&1&2&3&4&5&6&7&8\\\hline\text{szelet}&0&00&1&11&000&10&001&01\\r_i&0&1&0&3&2&3&2&1\\b_i&0&0&1&1&0&0&1&1\end{array}`) + jegy('definíció')
    + kep(R`\begin{array}{c|ccccccc}i&9&10&11&12&13&14&15\\\hline\text{szelet}&111&0011&010&100&0101&0000&0001\\r_i&4&7&8&6&11&5&5\\b_i&1&1&0&0&1&0&1\end{array}`) + jegy('definíció', 'a két alsó sor maga a kód')
    + lep('Dekódolás', R`Sorban haladunk: az $r_i$ sorszámú, már ismert szelet után írjuk a $b_i$ bitet, majd a szeleteket egymás után másoljuk.`)
    + lep('A tábla mérete', R`Soronként $\ld c_s$ bit a hivatkozás és egy bit a toldalék.`) + beh('a n 41', 'b c_s 15')
    + kep(R`N_b\approx\cb{c_s}(\ld\cb{c_s}+1)=\cb{15}\cdot4{,}91=\res{73{,}6\un{bit}}>\ca{41}`) + jegy('számérték', 'egész bitekkel $15\\cdot5=75$')
    + fig(R`Ilyen rövid üzeneten a módszer ront. Az állítás határértékről szól: tisztességes forrásnál $c_s(\ld c_s+1)/n\to H$, ha $n\to\infty$.`),
  ered: [R`(0,0)\ (1,0)\ (0,1)\ (3,1)\ (2,0)\ (3,0)\ (2,1)\ (1,1)`, R`(4,1)\ (7,1)\ (8,0)\ (6,0)\ (11,1)\ (5,0)\ (5,1)`, R`c_s=15\qquad N_b\approx73{,}6\ \text{bit}`] });

const C = ['c', 'fénysebesség', '', 'm/s'], LAM = ['\\lambda', 'hullámhossz', '', 'm', 'd'];
uj({ id: 'j2_4', tema: 4, mod: 'sz', cim: 'Kétutas terjedés kábellel', forras: J('P.2.4', '28'),
  szoveg: R`Milyen magasan kell elhelyezni a vevőantennát, ha a terjedés kétutas, és az antenna levezető kábelének csillapítása 0.2 dB/m? Az adóantenna magassága 20 m, a szakasztávolság 5 km, az üzemi frekvencia 450 MHz.`,
  ker: [R`$h_R$ (a legjobb vevőmagasság)`],
  sym: [['\\alpha', 'a kábel csillapítása méterenként', '', 'dB/m', 'a'], ['h_T', 'az adóantenna magassága', '', 'm', 'b'], ['r', 'szakasztávolság', '', 'm', 'c'], ['f', 'üzemi frekvencia', '', 'Hz'], C, LAM,
    ['a', 'segédmennyiség, $2h_T/(r\\lambda)$', '', '1/m', 'e'], ['h_R', 'a vevőantenna magassága, egyben a kábel hossza', '?', 'm'], ['U_v', 'a vevő bemenő feszültsége', '', 'V'], ['U_0', 'a feszültség szorzótényezője', '', 'V'], ['\\Lambda', 'a relatív feszültség természetes logaritmusa', '', '1']],
  test: elm(R`Magasabban jobb az interferencia, de hosszabb a kábel. A szorzat maximumát keressük. Szorzat helyett könnyebb a logaritmusát deriválni, a maximum helye ugyanaz. Kell hozzá: $(\ln\sin y)'=\cos y/\sin y=\operatorname{ctg}y$ és a lánc szerinti belső derivált.`)
    + lep('A két hatás szorzata', R`A decibel feszültségre húszas osztóval megy vissza arányba.`)
    + kep(R`U_v=U_0\,10^{-\ca{\alpha}h_R/20}\left|\sin(\pi\ce{a}h_R)\right|`) + jegy('modell')
    + lep('A hullámhossz és a segédmennyiség', R`Minden hossz méterben van.`) + beh('b h_T 20', 'c r 5000', 'd \\lambda 2/3')
    + kep(R`\cd{\lambda}=\frac{c}{f}=\frac23\un{m}\qquad\ce{a}=\frac{2\cb{h_T}}{\cc{r}\cd{\lambda}}=\frac{2\cdot\cb{20}}{\cc{5000}\cdot\cd{2/3}}=\ce{0{,}012}\un{\tfrac1m}`) + jegy('behelyettesítés')
    + lep('Logaritmus', R`Az első maximumig a szinusz pozitív, az abszolút érték elhagyható.`)
    + kep(R`\Lambda=\ln\frac{U_v}{U_0}=-\frac{\ca{\alpha}h_R}{8{,}686}+\ln\sin(\pi\ce{a}h_R)`) + jegy('átalakítás', '$20/\\ln10=8{,}686$')
    + lep('A derivált nulla', R`Rendezés után a tangens marad.`)
    + kep(R`-\frac{\ca{\alpha}}{8{,}686}+\pi\ce{a}\operatorname{ctg}(\pi\ce{a}h_R)=0\ \Rightarrow\ h_R=\frac{1}{\pi\ce{a}}\arctg\frac{8{,}686\pi\ce{a}}{\ca{\alpha}}`) + jegy('átalakítás')
    + lep('Számérték', R`Az arkusz tangenst radiánban számold.`) + beh('a \\alpha 0{,}2', 'e a 0{,}012')
    + kep(R`h_R=\frac{\arctg1{,}637}{\pi\cdot\ce{0{,}012}}=\frac{1{,}0225}{0{,}0377}=\res{27{,}12\un{m}}`) + jegy('behelyettesítés')
    + lep('Összevetés', R`Kábel nélkül a szinusz első csúcsa volna a legjobb, $h_R=1/(2a)=41{,}67$ m. Ott a kábel már többet visz el.`)
    + kep(R`27{,}12\un{m}:\ -6{,}80\un{dB}\qquad41{,}67\un{m}:\ -8{,}33\un{dB}`) + jegy('számérték', 'kábellel együtt 1,5 dB a nyereség')
    + javitas(R`A jegyzet végképletében az arkusz tangens előtt $1/(2\alpha)$ áll. Helyesen $1/(2\pi)$, csak így jön ki a saját 27,12 méteres eredménye.`),
  ered: [R`h_R=27{,}12\ \text{m}\qquad(\text{kábel nélkül }41{,}67\ \text{m})`] });

uj({ id: 'j2_5', tema: 4, mod: 'sz', cim: 'Műholdas összeköttetések', forras: J('P.2.5', '29'),
  szoveg: R`Mekkora lehet az 1.1 m átmérőjű, 12 GHz-s műholdas műsorsugárzás vételére szolgáló parabolaantenna nyeresége? Milyen pontossággal kell ezt az antennát a szinkronpályán mozgó (látszólag álló) műholdra irányítani? Mekkora lehet a műholdon elhelyezett antenna nyeresége, ha az adott műsort egy kb. 2000 km átmérőjű körön belül élő közönségnek szánjuk?`,
  ker: [R`$G_R$`, R`$\alpha_R$ (irányítási pontosság)`, R`$G_T$`],
  sym: [['D', 'a parabola átmérője', '', 'm', 'a'], ['f', 'frekvencia', '', 'Hz'], C, ['\\lambda', 'hullámhossz', '', 'm', 'b'], ['A_h', 'hatásos felület', '', 'm²', 'c'], ['G', 'az antenna nyeresége', '', '1'], ['\\alpha', 'a sugárzási kúp félnyílásszöge', '', 'rad'], ['r', 'távolság az antennától', '', 'm'],
    ['G_R', 'a földi antenna nyeresége', '?', '1'], ['\\alpha_R', 'a földi antenna félnyílásszöge', '?', '°'], ['R_f', 'a besugárzott kör sugara', '', 'km', 'd'], ['H_g', 'a szinkronpálya magassága', '', 'km', 'e'], ['G_T', 'a műhold antennájának nyeresége', '?', '1']],
  test: elm(R`Nagy parabola hatásos felülete közel a körlap területe. Ha az antenna csak egy keskeny kúpba sugároz, a nyeresége a teljes gömbfelület és a kúp által kimetszett felület aránya. Kis szögnél $\sin\alpha\approx\alpha$, de csak radiánban.`)
    + lep('A felület', R`A feltevés: a tengely pontosan a műholdra néz, és nincs veszteség.`) + beh('a D 1{,}1')
    + kep(R`A_h=\frac{\pi\ca{D}^2}{4}=\frac{\pi\cdot\ca{1{,}1}^2}{4}=0{,}950\un{m^2}`) + jegy('behelyettesítés')
    + lep('A nyereség', R`A hullámhossz $c/f=0{,}025$ m.`) + beh('b \\lambda 0{,}025', 'c A_h 0{,}950')
    + kep(R`G_R=\frac{4\pi\cc{A_h}}{\cb{\lambda}^2}=\frac{4\pi\cdot\cc{0{,}950}}{\cb{0{,}025}^2}=\res{19\,100}=\res{42{,}8\un{dB}}`) + jegy('tétel', 'a jegyzet kerekítve: $2\\cdot10^4$, 43 dB')
    + lep('Nyereség és kúpszög', R`Ugyanaz a teljesítmény kisebb felületre jut.`)
    + kep(R`G=\frac{4\pi r^2}{\pi r^2\sin^2\alpha}\approx\frac{4}{\alpha^2}\ \Rightarrow\ \alpha=\frac{2}{\sqrt G}`) + jegy('átalakítás')
    + kep(R`\alpha_R=\frac{2}{\sqrt{19\,100}}\cdot\frac{180^\circ}{\pi}=\res{0{,}83^\circ}`) + jegy('számérték', 'a kerekített nyereséggel 0,81 fok')
    + lep('A műhold kúpja', R`A kör az Egyenlítő környékén van, ezért a vetítéssel nem kell törődni.`) + beh('d R_f 1000', 'e H_g 35\\,786')
    + kep(R`\sin\alpha=\frac{\cd{R_f}}{\ce{H_g}}=\frac{\cd{1000}}{\ce{35\,786}}=0{,}02794`) + jegy('behelyettesítés')
    + kep(R`G_T=\frac{4}{0{,}02794^2}\approx\res{5120}=\res{37{,}1\un{dB}}`) + jegy('számérték')
    + rajz('A besugárzási kúp', tikz('x=1cm,y=1cm', R`\draw[nyil] (0,0) -- (7,0);
\draw (0,0) -- (6,1.25); \draw (0,0) -- (6,-1.25);
\draw (6,0) ellipse (0.3 and 1.25);
\draw[szagg] (6,0) -- (6,1.25) node[midway,right=4mm] {$R_f$};
\draw[vekony] (2.5,0) arc (0:11.8:2.5); \node at (2.85,0.27) {$\alpha$};
\node[below] at (3.2,-0.75) {$H_g$};
\node[left] at (0,0) {műhold};`), [R`A szög fél nyílásszög, ezért a kör sugarát kell beírni, nem az átmérőjét.`])
    + javitas(R`A jegyzet az $1/35{,}781$ törtet írja a szögre. A magasságból $1/35{,}786$ következik, az eredményt ez alig érinti.`),
  ered: [R`G_R\approx43\ \text{dB}\qquad\alpha_R\approx0{,}8^\circ\qquad G_T\approx5120=37{,}1\ \text{dB}`] });

uj({ id: 'j2_6', tema: 4, mod: 'sz', cim: 'Radar', forras: J('P.2.6', '30'),
  szoveg: R`Adott egy nagy-hatótávolságú távolfelderítő radar. Mekkora lehet a céltárgy úgynevezett hatásos felülete (mekkora felületről reflektálódik a radar által kibocsátott jel a radar felé), ha ismert, hogy a kibocsátott impulzus teljesítménye 360 kW; a radar antennájának nyeresége 34.38 dB, hatásos felülete pedig 25 m$^2$; a felderített céltárgy távolsága a radartól 112 km; a céltárgyról visszaérkező vételi jelteljesítmény 1 pW?`,
  ker: [R`$\sigma$ (radarkeresztmetszet, angolul Radar Cross Section, RCS)`],
  sym: [['P_T', 'az impulzus teljesítménye', '', 'W', 'a'], ['G_T', 'az antenna nyeresége arányban', '', '1', 'b'], ['A_h', 'az antenna hatásos felülete', '', 'm²', 'c'], ['r', 'a céltárgy távolsága', '', 'm', 'd'], ['P_R', 'a visszaérkező teljesítmény', '', 'W', 'e'], ['S', 'teljesítménysűrűség a célnál', '', 'W/m²'], ['\\sigma', 'a céltárgy hatásos felülete', '?', 'm²']],
  test: elm(R`A jel kétszer teszi meg az utat. A cél felfogja a rá eső teljesítményt, és izotróp sugárzóként adja vissza. Mindkét úton $4\pi r^2$ felületen oszlik el, ezért a vett teljesítmény $1/r^4$ szerint csökken.`)
    + lep('Odaút', R`A nyereséget a decibelből arányra váltjuk.`)
    + kep(R`\cb{G_T}=10^{34{,}38/10}=\cb{2742}\qquad S=\frac{\ca{P_T}\cb{G_T}}{4\pi\cd{r}^2}`) + jegy('definíció')
    + lep('Visszaverődés és visszaút', R`A cél $S\sigma$ teljesítményt szór szét, ebből a radar $A_h$ felületnyit lát.`)
    + kep(R`\ce{P_R}=\frac{\ca{P_T}\cb{G_T}}{4\pi\cd{r}^2}\cdot\sigma\cdot\frac{\cc{A_h}}{4\pi\cd{r}^2}`) + jegy('tétel', 'odaút, céltárgy, visszaút')
    + lep('Rendezés és számolás', R`Minden adat SI egységben kerül be.`)
    + beh('a P_T 360\\cdot10^3', 'b G_T 2742', 'c A_h 25', 'd r 112\\cdot10^3', 'e P_R 10^{-12}')
    + kep(R`\sigma=\frac{\ce{P_R}(4\pi\cd{r}^2)^2}{\ca{P_T}\cb{G_T}\cc{A_h}}`) + jegy('átalakítás')
    + kep(R`\sigma=\frac{\ce{10^{-12}}\,(4\pi(\cd{112\cdot10^3})^2)^2}{\ca{360\cdot10^3}\cdot\cb{2742}\cdot\cc{25}}=\res{1{,}007\un{m^2}}`) + jegy('behelyettesítés'),
  ered: [R`\sigma\approx1\ \text{m}^2`] });

const PM = [['U', 'a modulált jel amplitúdója', '', 'V'], ['F', 'vivőfrekvencia', '', 'Hz'], ['t', 'idő', '', 's'], ['m(t)', 'modulációs tartalom (fázis)', '', 'rad', 'a'], ['T', 'késleltetés', '', 's', 'b'], ['\\varphi', 'a fázistoló szöge', '', 'rad', 'c']];
const DEM = fel => tikz('x=1cm,y=1cm', R`\node[blokk] (k) at (2.2,-1.5) {$T$, $\varphi$};
\node[draw,circle,minimum size=7mm,inner sep=0pt] (x) at (5,0) {$\times$};
\node[blokk] (a) at (7.2,0) {aluláteresztő};
\draw[nyil] (0,0) node[left] {$s$} -- (x);
\draw[nyil] (1,0) |- (k);
\draw[nyil] (k) -| (x);
\draw[nyil] (x) -- (a);
\draw[nyil] (a) -- (9.3,0) node[right] {$` + fel + R`$};`);
uj({ id: 'j4_6', tema: 5, mod: 'sz', cim: 'Szögmodulált jelek demodulálása fázistolós szorzóval', forras: J('P.4.6', '39'),
  szoveg: R`A szögmodulált jelek demodulálásának egyik kedvelt módszere, hogy a modulált jelet és $T$-vel késleltetett származékát összeszorozzák, majd a szorzatot aluláteresztő szűrővel szűrik. Mutassuk meg, hogy ekként elő lehet állítani magát a modulációs tartalmat!`,
  ker: [R`$y(t)$ (a kimenet) és a helyes $\varphi$`],
  sym: [...PM, ['s', 'a modulált jel', '', 'V'], ['\\Delta m', 'a tartalom változása $T$ idő alatt', '', 'rad', 'd'], ['y', 'a szűrő kimenete', '?', 'V²']],
  test: elm(R`Két koszinusz szorzata különbségi és összegfrekvenciás tagra bomlik: $\cos A\cos B=\frac12\cos(A-B)+\frac12\cos(A+B)$. Kis szögre $\sin x\approx x$. A derivált a különbségi hányados: $m(t)-m(t-T)\approx Tm'(t)$.`)
    + lep('A két bemenet', R`A vivő fázistolása a késleltetéstől függetlenül választható.`)
    + kep(R`U\cos(2\pi Ft+\ca{m(t)})\qquad U\cos(2\pi Ft-\cc{\varphi}+\ca{m(t-\cb{T})})`) + jegy('definíció')
    + lep('A szorzat', R`Legyen $A$ és $B$ a két koszinusz szöge, és bontsuk összeggé.`)
    + kep(R`A-B=\cc{\varphi}+\cd{\Delta m}\qquad A+B=2\pi\cdot2Ft-\cc{\varphi}+\ca{m(t)}+\ca{m(t-\cb{T})}`) + jegy('tétel')
    + lep('Szűrés', R`Az összegtag a vivő kétszerese körül van, kiesik.`)
    + kep(R`y=\frac{U^2}{2}\cos(\cc{\varphi}+\cd{\Delta m})`) + jegy('átalakítás')
    + lep('A fázistoló megválasztása', R`A koszinuszból szinusz kell, mert az nulla körül egyenes.`) + beh('c \\varphi 3\\pi/2', 'd \\Delta\\,m m(t)-m(t-T)')
    + kep(R`y=\frac{U^2}{2}\sin\cd{\Delta m}\approx\res{\frac{U^2}{2}\,\cb{T}\,m'(t)}`) + jegy('behelyettesítés', '270 fokos tolás')
    + fig(R`Frekvenciamodulációnál $m'$ maga a moduláló jel. Fázismodulációnál még integrálni kell. A közelítés csak kis $|Tm'|$ mellett jó: 0,5 rad változásnál a szinusz már 4,1\%-kal kisebb.`)
    + lep('Ha előbb négyszögesítünk (kiegészítés)', R`A jegyzet gondolkodtató kérdése. Két $\pm1$ értékű négyszög szorzatának átlaga az eltolás háromszög alakú függvénye, $1-2|\psi|/\pi$, ahol $\psi$ a fáziskülönbség $-\pi$ és $\pi$ között. A 270 fokos munkapont körül ezért pontosan egyenes.`)
    + kep(R`y_{\square}=\frac{2}{\pi}\cd{\Delta m},\qquad|\cd{\Delta m}|\le\frac{\pi}{2}`) + jegy('számérték', 'kiegészítés, egységnyi négyszögekre')
    + rajz('A demodulátor', DEM('y'), [R`Az alsó ág késleltet és a vivőt 270 fokkal tolja.`, R`A szűrő a kétszeres vivő körüli tagot vágja le.`]),
  ered: [R`y\approx\frac{U^2}{2}\,T\,m'(t),\qquad\varphi=270^\circ`] });

uj({ id: 'j5_6', tema: 6, mod: 'sz', cim: 'A szimbólumközti áthallás finomszerkezete', forras: J('P.5.6', '46'),
  szoveg: R`Egy szinkron PAM rendszerben a szimbólumközti áthallást az eltorzult elemi jel $m_0=1.00$, $m_{-1}=0.1$, $m_{+1}=-0.15$, $m_{\pm2}=0$, \ldots mintái jellemzik. Milyen értékeket vehet fel a $k$-adik időrésből vett zajmentes jelminta, ha az adás kétszintű, illetve négyszintű?\par
Állapítsa meg, mely értékeknek van döntő szerepe a hibavalószínűség meghatározásában!`,
  ker: ['a lehetséges minták', 'a döntő értékek'],
  sym: [['m_0', 'az elemi jel saját mintája', '', '1', 'a'], ['m_{-1}', 'a következő szimbólum súlya', '', '1', 'b'], ['m_{+1}', 'az előző szimbólum súlya', '', '1', 'c'], ['d_k', 'a $k$-adik adat', '', '1'], ['k', 'az időrés sorszáma', '', '1'], ['s_k', 'a $k$-adik zajmentes minta', '?', '1'], ['e', 'a küszöbtől mért legkisebb távolság', '?', '1']],
  test: elm(R`A minta a saját adat és a két szomszéd súlyozott összege. A döntést az a minta veszélyezteti, amelyik a legközelebb kerül a küszöbhöz. Kétszintű adásnál a küszöb 0, négyszintűnél 0 és $\pm2$.`)
    + lep('A minta képlete', R`Figyelj az indexekre: az $m_{+1}$ az előző adatot szorozza.`) + beh('a m_0 1', 'b m_{-1} 0{,}1', 'c m_{+1} -0{,}15')
    + kep(R`s_k=\ca{1}\cdot d_k+\cb{0{,}1}\,d_{k+1}\cc{{}-0{,}15}\,d_{k-1}`) + jegy('behelyettesítés')
    + lep('Kétszintű adás', R`A nyolc eset fele $d_k=1$, a másik fele ennek az ellentettje.`)
    + kep(R`\begin{array}{r|rrrr}d_{k-1}&-1&-1&1&1\\d_{k+1}&1&-1&1&-1\\\hline s_k\ (d_k=1)&1{,}25&1{,}05&0{,}95&0{,}75\end{array}`) + jegy('számérték', 'negatív oldalon ugyanezek mínusszal')
    + lep('Négyszintű adás', R`Az adat $\pm1$ és $\pm3$. Egy középső értékhez 16 szomszédpár tartozik, a legnagyobb eltolás $3\cdot0{,}15+3\cdot0{,}1=0{,}75$. A 16 párból 14 különböző minta lesz, mert néhány egybeesik.`)
    + kep(R`d_k=3:\ 2{,}25\ldots3{,}75\qquad d_k=1:\ 0{,}25\ldots1{,}75`) + jegy('számérték', 'negatív oldalon tükörkép')
    + kep(R`\begin{aligned}s_k-d_k\in\pm\{&0{,}05,\ 0{,}15,\ 0{,}25,\ 0{,}35,\\&0{,}45,\ 0{,}55,\ 0{,}75\}\end{aligned}`) + jegy('számérték', 'a 14 lehetséges eltolás')
    + lep('A döntő értékek', R`Mindkét esetben a küszöb felé legjobban eltolt minta számít.`)
    + kep(R`e_2=\res{0{,}75}\quad(s_k=\pm0{,}75)\qquad e_4=\res{0{,}25}\quad(s_k=\pm0{,}25,\ \pm1{,}75,\ \pm2{,}25)`) + jegy('számérték', 'áthallás nélkül mindkét távolság 1 volna')
    + rajz('A mintatartományok a négy szinten', tikz('x=1.45cm,y=1cm', R`\draw[tengely] (-4.2,0) -- (4.4,0) node[right] {$s_k$};
\foreach \a/\b/\c in {-3.75/-2.25/-3,-1.75/-0.25/-1,0.25/1.75/1,2.25/3.75/3}{\draw[line width=1pt] (\a,0.3) -- (\b,0.3); \draw (\a,0.2) -- (\a,0.4); \draw (\b,0.2) -- (\b,0.4); \node[above] at (\c,0.35) {\c};}
\foreach \q in {-2,0,2}{\draw[szagg] (\q,-0.3) -- (\q,0.9); \node[below] at (\q,-0.3) {\q};}`), [R`Szaggatva a küszöbök. A szakaszok vége 0,25-re közelíti meg őket.`]),
  ered: [R`\text{2 szint: }\pm1{,}25,\ \pm1{,}05,\ \pm0{,}95,\ \pm0{,}75`, R`\text{4 szint: }\pm(0{,}25\ldots1{,}75),\ \pm(2{,}25\ldots3{,}75)`, R`\text{döntő: }e_2=0{,}75,\qquad e_4=0{,}25`] });

uj({ id: 'j6_1', tema: 7, mod: 'sz', cim: 'A differenciális FSK demodulátor', forras: J('P.6.1', '60'),
  szoveg: R`Korábban megismertük a fázistolós-szorzós FM demodulátort. Vizsgáljuk meg, alkalmazható-e ez az eszköz FSK jelek demodulálására!`,
  ker: ['a demodulált minta', R`a legjobb $f_DT$`],
  sym: [['F', 'vivőfrekvencia', '', 'Hz'], ['t', 'idő', '', 's'], ['T', 'jelzési idő, egyben a késleltetés', '', 's', 'b'], ['f_D', 'frekvencialöket', '', 'Hz', 'a'], ['d_k', 'a $k$-adik adat, $+1$ vagy $-1$', '', '1', 'c'], ['m(t)', 'modulációs tartalom', '', 'rad'], ['\\varphi', 'a fázistoló szöge', '', 'rad', 'd'], ['s', 'a modulált jel', '', '1'], ['y_k', 'a demodulált minta', '?', '1'], ['t_0', 'a mintavétel kezdőpillanata', '', 's'], ['k', 'az időrés sorszáma', '', '1']],
  test: elm(R`Folytonos fázisú FSK-nál a fázis $T$ hosszú egyenes szakaszokból áll, a meredekségük $2\pi f_Dd_k$. Ha egy időréssel korábbi önmagával szorozzuk, éppen az egy rés alatti fázisváltozást mérjük.`)
    + lep('Szorzás és szűrés', R`Kettővel szorozva a szűrő után ez marad.`)
    + kep(R`y(t)=\cos(\cd{\varphi}+m(t)-m(t-\cb{T}))`) + jegy('átalakítás', 'a kétszeres vivő körüli tag kiesik')
    + lep('A mintavétel helye', R`A $t_k=t_0+kT$ pillanat az egyenes szakasz végére essen.`)
    + kep(R`m(t_k)-m(t_k-\cb{T})=2\pi\ca{f_D}\cb{T}\cc{d_k}`) + jegy('definíció', 'meredekség szor idő')
    + lep('A fázistoló', R`A szinusz előjele megadja az adatot.`) + beh('d \\varphi 3\\pi/2')
    + kep(R`y_k=\sin(2\pi\ca{f_D}\cb{T}\cc{d_k})`) + jegy('behelyettesítés')
    + lep('A legjobb löket', R`A szinusz nem lehet 1-nél nagyobb, ezért a nagyobb löket nem segít. A két minta akkor van a legmesszebb, ha a szög negyed fordulat.`) + beh('a f_D 1/(4T)')
    + kep(R`2\pi\ca{f_D}\cb{T}=\frac\pi2\ \Rightarrow\ \res{\ca{f_D}\cb{T}=\tfrac14}\qquad y_k=\cc{d_k}=\pm1`) + jegy('számérték', 'ez az MSK, Minimum Shift Keying')
    + rajz('A demodulátor', DEM('y'), [R`Az alsó ág egy teljes időréssel késleltet, a kimenetet $T$ közönként mintavételezzük.`])
    + fig(R`$f_DT=1/2$ esetén mindkét adatra nulla jönne ki. Működik, de nem ez a legjobb FSK demodulációs eljárás.`),
  ered: [R`y_k=\sin(2\pi f_DTd_k)\qquad f_DT=\tfrac14\ \text{(MSK)}`] });

uj({ id: 'j6_4', tema: 7, mod: 'sz', cim: 'Teljesítménytakarékos QAM jelek', forras: J('P.6.4', '61 és 62'),
  szoveg: R`Vizsgáljuk meg, nem lehetne-e a 16QAM jeleinek a teljesítményigényét csökkenteni, anélkül, hogy a jelpontok egymás közötti távolságát csökkentenők! Azt is szeretnénk, ha a döntési eljárás se bonyolódna túlságosan, meg akarjuk tartani azt a kényelmet, hogy négyzetrács esetén a két csatornában a döntések egymástól függetlenül hozhatók meg.`,
  ker: ['megéri-e a sarokpontok áthelyezése', R`$\bar E$ előtte és utána`],
  sym: [['M', 'a jelpontok száma', '', '1'], ['a', 'a pont vízszintes koordinátája', '', '1', 'a'], ['b', 'a pont függőleges koordinátája', '', '1', 'b'], ['E', 'egy pont amplitúdónégyzete', '', '1'], ['\\bar E', 'az amplitúdónégyzetek átlaga', '?', '1']],
  test: elm(R`Egy pont teljesítményigénye az origótól mért távolság négyzete. A négy sarok a legdrágább. A rács következő szabad helyei a tengelyek mellett, egy szinttel kijjebb vannak, a szomszédtávolság ott is 2 marad.`)
    + lep('16 pont: a csere', R`Sarok helyett tengely melletti külső hely.`) + beh('a a 3\\to5', 'b b 3\\to1')
    + kep(R`E:\ \ca{3}^2+\cb{3}^2=18\ \longrightarrow\ \ca{5}^2+\cb{1}^2=26`) + jegy('behelyettesítés', 'nagyobb, tehát nem éri meg')
    + lep('64 pont: a csere', R`Ugyanez hét szinttel.`) + beh('a a 7\\to9', 'b b 7\\to1')
    + kep(R`E:\ \ca{7}^2+\cb{7}^2=98\ \longrightarrow\ \ca{9}^2+\cb{1}^2=82`) + jegy('behelyettesítés', 'kisebb, tehát megéri')
    + lep('Mennyit nyerünk? (kiegészítés)', R`A 64 pontból négy mozdul, az átlag ennek megfelelően csökken.`)
    + kep(R`\bar E=42-\frac{4(98-82)}{64}=\res{41}\qquad10\lg\frac{42}{41}=0{,}10\un{dB}`) + jegy('számérték')
    + lep('A határeset (kiegészítés)', R`A jegyzet ínyenceknek szánt kérdése. Sok pontnál a legjobb alak a kör. Azonos $T_\square=L^2=\pi R^2$ területen a négyzetes átlag a négyzetben $L^2/6$, a körben $R^2/2$, ahol $L$ a négyzet oldala, $R$ a kör sugara.`)
    + kep(R`\frac{\bar E_\circ}{\bar E_\square}=\frac{R^2/2}{L^2/6}=\frac3\pi=0{,}955\ \Rightarrow\ \res{4{,}5\%=0{,}20\un{dB}}`) + jegy('számérték', 'ennyi a legnagyobb megtakarítás')
    + rajz('A módosított 64 pontos konstelláció', tikz('x=0.3cm,y=0.3cm', R`\draw[tengely] (-10.5,0) -- (11,0);
\draw[tengely] (0,-10.5) -- (0,11);
\foreach \i in {-7,-5,...,7}{\foreach \j in {-5,-3,...,5}{\draw (\i,\j) circle (1.4pt);}}
\foreach \i in {-5,-3,...,5}{\draw (\i,7) circle (1.4pt); \draw (\i,-7) circle (1.4pt);}
\foreach \p in {(9,1),(-9,-1),(-1,9),(1,-9)}{\draw \p circle (3pt);}
\foreach \i/\j in {7/7,-7/7,7/-7,-7/-7}{\draw (\i-0.4,\j-0.4) -- (\i+0.4,\j+0.4); \draw (\i-0.4,\j+0.4) -- (\i+0.4,\j-0.4);}`), [R`A keresztek a megszüntetett sarkok, a nagy körök az új helyek.`, R`A 8-as külső küszöb hozzáadásával a két csatorna döntése külön marad. A nem létező párokat a vevő a legközelebbi pontra javítja.`]),
  ered: [R`\text{16: }18\to26\ \text{(rosszabb)}\qquad\text{64: }98\to82\ \text{(jobb)},\ \bar E:\ 42\to41`] });

module.exports = { G, J };
