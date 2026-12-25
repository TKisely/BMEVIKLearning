// A 2021. 02.22-i és 03.19-i felvételből pótolt kódolási példák.
// CSAK az egykötetes tankönyv használja. Számok és lefedettség: Tankonyv_egyben/szamitas/felvetelek.py
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, feladat } = require('./_gyak_h.js');
const G = [];
const uj = o => G.push(feladat(o));
const V = R`2021. február 22-i gyakorlat felvétele`, K = R`2021. március 19-i konzultáció felvétele`;
const PI = ['p_i', 'az $i$-edik szimbólum valószínűsége', '', '1', 'a'], LI = ['l_i', 'az $i$-edik kódszó hossza', '', 'bit', 'b'];
const H = ['H', 'a forrás entrópiája, az átlagos hossz elvi alsó határa', '?', 'bit'], LA = ['\\bar L', 'átlagos kódszóhossz', '?', 'bit'];
const I = ['i', 'a szimbólum sorszáma', '', '1'];

uj({
  id: 'r2_1', tema: 3, mod: 'sz', cim: 'Kraft és McMillan, entrópia tíz kódszóhosszból', forras: V + R`, 1. példa`,
  szoveg: R`Egy (szimbólumonként kódolt) forrás legtömörebb bináris kódjában a kódszavak hossza rendre 2,\ 3,\ 3,\ 3,\ 3,\ 4,\ 4,\ 4,\ 5,\ 5.\par
a) Lehet-e ez a kód egyértelműen megfejthető kód?\par b) Mekkora a forrás entrópiája, ha tudjuk, hogy egyenlő a kód átlagos szóhosszúságával?`,
  ker: [R`a) teljesül-e a Kraft és McMillan feltétel`, R`b) $H$ (entrópia)`],
  sym: [PI, LI, I, H, LA],
  test: elm(R`Adott hosszakkal akkor és csak akkor készíthető egyértelműen megfejthető (akár prefix) kód, ha $\sum_i2^{-l_i}\le1$. A $\bar L=H$ egyenlőség csak úgy állhat fenn, ha minden szó éppen az ideális hosszúságú: $l_i=\ld(1/p_i)$.`)
    + lep('a) A hosszak összegzése', R`Az azonos hosszakat vond össze: egy 2 bites, négy 3 bites, három 4 bites és két 5 bites szó van.`)
    + kep(R`\sum_i2^{-\cb{l_i}}=2^{-\cb{2}}+4\cdot2^{-\cb{3}}+3\cdot2^{-\cb{4}}+2\cdot2^{-\cb{5}}=\res{1}`) + jegy('tétel', 'tehát lehet')
    + lep('b) A valószínűségek visszafejtése', R`A valószínűség nincs megadva, de az egyenlőség meghatározza.`)
    + kep(R`\bar L=H\ \Rightarrow\ \cb{l_i}=\ld\frac1{\ca{p_i}}\ \Rightarrow\ \ca{p_i}=2^{-\cb{l_i}}`) + jegy('átalakítás', 'az a) pont miatt az összegük 1')
    + lep('b) Az entrópia', R`Minden hosszt a saját valószínűségével súlyozunk.`)
    + beh('b l_i 2;\\,3;\\,4;\\,5', 'a p_i \\tfrac14;\\,\\tfrac18;\\,\\tfrac1{16};\\,\\tfrac1{32}')
    + kep(R`H=\cb{2}\cdot\ca{\tfrac14}+4\cdot\cb{3}\cdot\ca{\tfrac18}+3\cdot\cb{4}\cdot\ca{\tfrac1{16}}+2\cdot\cb{5}\cdot\ca{\tfrac1{32}}=\res{3{,}0625\un{bit}}`) + jegy('behelyettesítés')
    + fig(R`A feltétel a hosszakról szól, nem egy konkrét kódról. Ilyen hosszú szavakból rossz kód is készíthető, ezért a válasz az, hogy \emph{lehet}.`),
  ered: [R`\text{a) lehet, az összeg pontosan }1\qquad\text{b) }H=\bar L=3{,}0625\ \text{bit}`],
});

uj({
  id: 'r2_2', tema: 3, mod: 'r', cim: 'Shannon-kód szerkesztése és javítása', forras: V + R`, 2. példa`,
  szoveg: R`Egy forrás hat szimbólumának valószínűsége 0,4,\ 0,25,\ 0,12,\ 0,1,\ 0,08 és 0,05. Szerkesszünk Shannon-kódot! Mekkora az átlagos kódszóhossz és az entrópia? Javítható-e a kód?`,
  ker: ['a hat kódszó', R`$\bar L$ és $H$`, 'a javított kód'],
  sym: [PI, LI, I, ['k', 'az összegzés futó indexe', '', '1'], ['F_i', 'az előző szimbólumok valószínűségeinek összege', '', '1'], H, LA],
  test: elm(R`A Shannon-kód receptje: rendezd a valószínűségeket csökkenő sorba, számold ki a hosszakat felfelé kerekítve, majd írd fel kettes számrendszerben az előző valószínűségek összegét, és tartsd meg az első $l_i$ jegyét.`)
    + lep('A hossz és az összeg', R`Az első szimbólum előtt nincs semmi, ezért $F_1=0$.`)
    + kep(R`\cb{l_i}=\left\lceil\ld\frac1{\ca{p_i}}\right\rceil\qquad F_i=\sum_{k=1}^{i-1}p_k`) + jegy('definíció')
    + lep('Egy sor részletesen', R`A harmadik szimbólum. A törtet úgy váltjuk át, hogy ismételten kettővel szorzunk, és az egészrészeket írjuk le: $0{,}65\to1{,}3$, $0{,}3\to0{,}6$, $0{,}6\to1{,}2$, $0{,}2\to0{,}4$, azaz 1,\ 0,\ 1,\ 0.`)
    + beh('a p_3 0{,}12')
    + kep(R`\cb{l_3}=\lceil\ld(1/\ca{0{,}12})\rceil=\lceil3{,}06\rceil=\cb{4}\qquad F_3=0{,}65=0{,}1010\ldots_2\ \Rightarrow\ 1010`) + jegy('behelyettesítés')
    + lep('A teljes táblázat', R`Minden sor ugyanígy készül.`)
    + kep(R`\begin{array}{c|cccccc}i&1&2&3&4&5&6\\\hline\ca{p_i}&0{,}4&0{,}25&0{,}12&0{,}1&0{,}08&0{,}05\\\cb{l_i}&2&2&4&4&4&5\\F_i&0&0{,}4&0{,}65&0{,}77&0{,}87&0{,}95\\\text{kódszó}&00&01&1010&1100&1101&11110\end{array}`) + jegy('számérték')
    + lep('Mennyire jó?', R`A felfelé kerekítés miatt a hossz az entrópia fölött marad, de egy bitnél kevesebbel.`)
    + kep(R`\bar L=\textstyle\sum_i\ca{p_i}\cb{l_i}=\res{2{,}75\un{bit}}\qquad H=\sum_i\ca{p_i}\ld\frac1{\ca{p_i}}=\res{2{,}236\un{bit}}`) + jegy('számérték')
    + lep('Javítás, ahogy a gyakorlaton', R`A felesleges utolsó bitek elhagyhatók, amíg a kód prefix marad. A négy ritka szimbólumnak elég a négy darab 1-gyel kezdődő 3 bites szó.`)
    + kep(R`00,\ 01,\ 100,\ 101,\ 110,\ 111\qquad\bar L=\res{2{,}35\un{bit}}`) + jegy('átalakítás')
    + lep('A legjobb kód (kiegészítés)', R`A Huffman-eljárás ennél is jobbat ad, tehát a kézi rövidítés nem biztosít optimumot.`)
    + kep(R`0,\ 10,\ 1100,\ 1101,\ 1110,\ 1111\qquad\bar L=\res{2{,}30\un{bit}}`) + jegy('számérték')
    + fig(R`A csonkolás nem kerekítés: a tört további jegyeit egyszerűen elhagyod. A $\ld$ kézzel $\ld x=\lg x/0{,}301$.`),
  ered: [R`00,\ 01,\ 1010,\ 1100,\ 1101,\ 11110`, R`\bar L=2{,}75\qquad H=2{,}236\qquad\text{javítva }2{,}35,\ \text{Huffmannal }2{,}30\ \text{bit}`],
});

uj({
  id: 'r2_3', tema: 3, mod: 'szerk', cim: 'Felezéses (Shannon és Fano) kód hét szimbólumra', forras: V + R`, a Shannon-kód második példája`,
  szoveg: R`Szerkesszünk felezéses kódot az $a_1,\ldots,a_7$ szimbólumokra, amelyek valószínűsége rendre 0,2,\ 0,2,\ 0,19,\ 0,12,\ 0,11,\ 0,09 és 0,09! Számítsuk ki az átlagos kódszóhosszat és az entrópiát!`,
  ker: ['a hét kódszó', R`$\bar L$ és $H$`],
  sym: [PI, LI, I, ['a_i', 'az $i$-edik szimbólum', '', 'nincs'], H, LA],
  test: elm(R`A csökkenő sorba rendezett listát mindig ott vágjuk ketté, ahol a két rész összege a legközelebb van egymáshoz. Az egyik rész 0-t, a másik 1-et kap, és ezt ismételjük egyelemű csoportokig.`)
    + lep('Az első vágás', R`Két elem után 0,4 és 0,6 lenne, három után 0,59 és 0,41. Az utóbbi van közelebb a felezéshez.`)
    + kep(R`\{a_1,a_2,a_3\}:\ 0{,}59\to0\qquad\{a_4,\ldots,a_7\}:\ 0{,}41\to1`) + jegy('számérték')
    + lep('A további vágások', R`Minden csoportot ugyanígy bontunk tovább.`)
    + rajz('A felezések fája', tikz('x=1.2cm,y=1.05cm,every node/.style={font=\\scriptsize}', R`
\node (g) at (4.5,0) {1};\node (a) at (2,-1) {0,59};\node (b) at (7,-1) {0,41};
\node (c) at (.8,-2) {$a_1$: 00};\node (d) at (3,-2) {0,39};\node (e) at (6,-2) {0,23};\node (f) at (8.2,-2) {0,18};
\node (h) at (2.3,-3) {$a_2$: 010};\node (i) at (3.7,-3) {$a_3$: 011};\node (j) at (5.3,-3) {$a_4$: 100};\node (k) at (6.6,-3) {$a_5$: 101};\node (l) at (7.8,-3) {$a_6$: 110};\node (m) at (9.1,-3) {$a_7$: 111};
\foreach \p/\q in {g/a,a/c,d/h,b/e,e/j,f/l} \draw (\p) -- node[left] {0} (\q);
\foreach \p/\q in {g/b,a/d,d/i,b/f,e/k,f/m} \draw (\p) -- node[right] {1} (\q);`),
      ['A számok a csoportok valószínűségei. A kódszót felülről lefelé olvasd.'])
    + lep('Átlagos hossz', R`Csak az $a_1$ szava kétbites.`)
    + kep(R`\bar L=\cb{2}\cdot\ca{0{,}2}+\cb{3}\cdot\ca{0{,}8}=\res{2{,}80\un{bit}}`) + jegy('behelyettesítés')
    + lep('Entrópia', R`Az egyforma valószínűségeket vond össze.`)
    + kep(R`H=0{,}929+0{,}455+0{,}367+0{,}350+0{,}625=\res{2{,}727\un{bit}}`) + jegy('számérték', R`a tagok $p_i\ld(1/p_i)$ alakúak`)
    + javitas(R`A felvétel tábláján $H=2{,}76$ áll. Helyesen $2{,}727$ bit. A felezéses kód itt nem optimális: a Huffman-kód 2,78 bitet adna.`),
  ered: [R`00,\ 010,\ 011,\ 100,\ 101,\ 110,\ 111`, R`\bar L=2{,}80\ \text{bit}\qquad H=2{,}727\ \text{bit}`],
});

uj({
  id: 'r2_4', tema: 3, mod: 'szerk', cim: 'Huffman-kód hat szimbólumra', forras: V + R`, Huffman-példa`,
  szoveg: R`Az $a_1,\ldots,a_6$ forrásszimbólumok valószínűsége rendre 7,\ 8,\ 10,\ 15,\ 20 és 40 százalék. Szerkesszünk Huffman-kódot!`,
  ker: ['a hat kódszó', R`$\bar L$, összevetve az entrópiával (kiegészítés)`],
  sym: [PI, LI, I, ['a_i', 'az $i$-edik szimbólum', '', 'nincs'], H, LA],
  test: elm(R`Mindig a két legkisebb valószínűséget vonjuk össze egy új elemmé. Egyenlőségnél bármelyik választható, az átlagos hossz ugyanaz marad.`)
    + lep('Az összevonások', R`Százalékban, minden lépés után újra rendezve.`)
    + kep(R`7+8=15,\quad10+15=25,\quad15+20=35,\quad25+35=60,\quad40+60=100`) + jegy('számérték')
    + lep('A kódszavak', R`Minden elágazásnál az egyik él 0, a másik 1.`)
    + rajz('A Huffman-fa', tikz('x=1.3cm,y=1.05cm,every node/.style={font=\\scriptsize}', R`
\node (g) at (3,0) {100};\node (a) at (1.4,-1) {$a_6$ (40): 0};\node (b) at (4.8,-1) {60};
\node (c) at (3.2,-2) {25};\node (d) at (6.5,-2) {35};
\node (e) at (2,-3) {$a_3$ (10): 100};\node (f) at (4,-3) {15};\node (h) at (5.8,-3) {$a_4$ (15): 110};\node (i) at (7.8,-3) {$a_5$ (20): 111};
\node (j) at (3,-4) {$a_1$ (7): 1010};\node (k) at (5,-4) {$a_2$ (8): 1011};
\foreach \p/\q in {g/a,b/c,c/e,d/h,f/j} \draw (\p) -- node[left] {0} (\q);
\foreach \p/\q in {g/b,b/d,c/f,d/i,f/k} \draw (\p) -- node[right] {1} (\q);`),
      ['Zárójelben a százalék. A kódot a gyökértől a levél felé olvasd.'])
    + lep('Átlagos hossz és entrópia', R`Az átlagos hossz az összevont valószínűségek összegeként is kijön.`)
    + kep(R`\bar L=0{,}15+0{,}25+0{,}35+0{,}60+1=\res{2{,}35\un{bit}}\qquad H=2{,}296\un{bit}`) + jegy('számérték', 'kiegészítés'),
  ered: [R`a_1\ldots a_6:\ 1010,\ 1011,\ 100,\ 110,\ 111,\ 0\qquad\bar L=2{,}35\ \text{bit}`],
});

uj({
  id: 'r2_5', tema: 3, mod: 'sz', cim: 'Pistike kódja: jellegzetes ZH-példa', forras: V + R`, jellegzetes ZH-példa`,
  szoveg: R`Egy diszkrét, emlékezetnélküli, véletlen forrás szimbólumait a $P=\{0{,}5,\ 0{,}25,\ 0{,}15,\ 0{,}1\}$ valószínűségeloszlás szerint szolgáltatja. Pistike alkot egy kódot, amelyben a kódszavak a szimbólumok fenti sorrendjében a következőek: (01), (10), (011), (1011).\par
a) Egyértelműen dekódolható-e a fenti kód? Indokolja válaszát!\par b) A fenti kódhosszúságokkal lehet-e prefixmentes kódot konstruálni?\par c) Határozza meg a várható kódszóhosszat! Milyen messze esik ez az érték a tömöríthetőség elvi alsó határától? (Adja meg az eltérést \%-ban!)`,
  ker: ['a) megfejthetőség', 'b) prefix kód ugyanezekkel a hosszakkal', R`c) $\bar L$ és az eltérés $H$-tól`],
  sym: [PI, LI, I, H, LA, ['\\delta', 'az eltérés az entrópiához viszonyítva', '?', '%']],
  test: elm(R`Egy konkrét kód cáfolatához egyetlen kétféleképpen bontható sorozat elég. A Kraft-összeg csak azt mondja meg, hogy ezekkel a hosszakkal \emph{létezik-e} jó kód.`)
    + lep('a) Ellenpélda', R`Jelöljük a szimbólumokat A, B, C, D betűvel.`)
    + kep(R`011011=\underbrace{01}_{A}\,\underbrace{1011}_{D}=\underbrace{011}_{C}\,\underbrace{011}_{C}`) + jegy('átalakítás', 'nem egyértelmű')
    + lep('b) A hosszak', R`A hosszakra a feltétel teljesül, tehát készíthető prefix kód, például 00,\ 01,\ 100,\ 1010.`)
    + kep(R`2^{-\cb{2}}+2^{-\cb{2}}+2^{-\cb{3}}+2^{-\cb{4}}=\res{0{,}6875}<1`) + jegy('tétel')
    + lep('c) Várható hossz', R`Minden hosszt a saját valószínűségével szorzunk.`)
    + beh('a p_i 0{,}5;\\,0{,}25;\\,0{,}15;\\,0{,}1', 'b l_i 2;\\,2;\\,3;\\,4')
    + kep(R`\bar L=\ca{0{,}5}\cdot\cb{2}+\ca{0{,}25}\cdot\cb{2}+\ca{0{,}15}\cdot\cb{3}+\ca{0{,}1}\cdot\cb{4}=\res{2{,}35\un{bit}}`) + jegy('behelyettesítés')
    + lep('c) Eltérés', R`Az elvi alsó határ az entrópia, ehhez viszonyítunk.`)
    + kep(R`H=0{,}5+0{,}5+0{,}4105+0{,}3322=1{,}743\un{bit}\qquad\delta=\frac{\bar L-H}{H}=\res{34{,}8\%}`) + jegy('számérték')
    + javitas(R`A felvétel tábláján $\bar L=2{,}05$ áll. Ez összeadási hiba: $1+0{,}5+0{,}45+0{,}4=2{,}35$.`),
  ered: [R`\text{a) nem}\qquad\text{b) igen}\qquad\text{c) }\bar L=2{,}35\ \text{bit},\ \ H=1{,}743\ \text{bit},\ \ \delta=34{,}8\%`],
});

uj({
  id: 'r2_7', tema: 3, mod: 'sz', cim: 'A (23,12) Golay-kód', forras: V + R`, 3.5. példa`,
  szoveg: R`A bináris, lineáris és szisztematikus (23,12) Golay kód 6 hiba jelzésére képes.\par
a) Mekkora lehet e kód minimális távolsága?\par b) Hány hiba javítására lehet alkalmas ez a kód?\par c) Hány kódszava van ennek a kódnak?\par
d) Hányféle szindróma képződhet e kód alkalmazásánál? Hány szindróma jelez egy-, két- és háromhibás hibamintát?\par
e) Felismerhető-e, ha a valamelyik kódszót négy hiba éri?\par f) Mely elemei hibásodhattak meg a kódszónak, ha a dekódolásnál számolt szindróma $s=(0\,0\,1\,0\,0\,0\,0\,0\,1\,0\,0)$?`,
  ker: [R`a) $d_{\min}$`, R`b) $t$ (javítható hibák)`, 'c) a kódszavak száma', 'd) a szindrómák száma és felosztása', 'e) négy hiba felismerése', 'f) a hibás helyek'],
  sym: [['n', 'a kódszó hossza', '$23$ bit', 'bit', 'a'], ['k', 'az üzenet hossza', '$12$ bit', 'bit', 'b'], ['d_{\\min}', 'kódtávolság', '?', '1'],
    ['t', 'a biztosan javítható hibák száma', '?', '1'], ['s', R`szindróma, $n-k$ bit`, '', 'nincs'], ['H^{\\mathsf T}', 'a paritásellenőrző mátrix transzponáltja', '', 'nincs'],
    ['B', 'a generátormátrix paritásrésze', '', 'nincs'], ['I_{11}', R`$11\times11$ méretű egységmátrix`, '', 'nincs'], ['j', 'a hibák száma egy mintában', '', '1']],
  test: elm(R`A $d_{\min}$ távolságú kód $d_{\min}-1$ hibát jelez és $\lfloor(d_{\min}-1)/2\rfloor$ hibát javít. A szindróma $n-k$ bites, ezért legfeljebb $2^{n-k}$ féle lehet.`)
    + lep('a) és b) Távolság', R`A hat jelezhető hibából indulunk.`)
    + kep(R`d_{\min}-1=6\ \Rightarrow\ d_{\min}=\res{7}\qquad t=\left\lfloor\frac{7-1}{2}\right\rfloor=\res{3}`) + jegy('definíció')
    + lep('c) Kódszavak', R`Minden üzenethez egy kódszó tartozik.`)
    + beh('a n 23', 'b k 12')
    + kep(R`2^{\cb{k}}=2^{\cb{12}}=\res{4096}`) + jegy('behelyettesítés')
    + lep('d) Szindrómák', R`Megszámoljuk, hányféleképpen eshet $j$ hiba a 23 helyre.`)
    + kep(R`2^{\ca{23}-\cb{12}}=\res{2048}`) + jegy('behelyettesítés')
    + kep(R`\binom{\ca{23}}{0}+\binom{\ca{23}}{1}+\binom{\ca{23}}{2}+\binom{\ca{23}}{3}=1+23+253+1771=2048`) + jegy('számérték', 'minden szindróma foglalt: perfekt kód')
    + lep('e) Négy hiba', R`Négy hiba nem vihet át másik kódszóba, mert ahhoz legalább hét kellene. A szindróma ezért nem nulla, a hiba ténye látszik. A szindróma viszont egy legfeljebb háromhibás mintáéval egyezik, így egy javító dekóder rossz kódszóra javítana.`)
    + kep(R`4\le d_{\min}-1=6:\ \text{jelezhető}\qquad4>t=3:\ \text{nem javítható}`) + jegy('tétel')
    + lep('f) A hibás helyek', R`Szisztematikus kódnál $H^{\mathsf T}$ felső 12 sora $B$, az alsó 11 az egységmátrix. A szindróma 3. és 9. helyén áll 1.`)
    + kep(R`H^{\mathsf T}=\begin{bmatrix}B\\I_{11}\end{bmatrix}\ \Rightarrow\ \text{a }12+3=\res{15.}\ \text{és a }12+9=\res{21.}\ \text{hely}`) + jegy('átalakítás', 'legfeljebb három hibánál ez az egyetlen minta')
    + fig(R`A táblán az e) válasza csak annyi: jelez. Ez akkor igaz, ha a kódot hibajelzésre használod. Ha háromig javít is, a négy hibát nem veszi észre, hanem félrejavít.`),
  ered: [R`\text{a) }7\quad\text{b) }3\quad\text{c) }4096\quad\text{d) }2048=1+23+253+1771`, R`\text{e) jelezhető, de nem javítható}\qquad\text{f) a 15. és a 21. bit}`],
});

uj({
  id: 'r2_8', tema: 3, mod: 'sz', cim: 'Hibajavítás (8,4) lineáris kóddal', forras: V + R`, 6. példa`,
  szoveg: R`Vizsgáljuk azt a bináris (8,4) kódot, amelynek generátormátrixa
\[G=\begin{bmatrix}1&0&0&0&0&0&1&1\\0&1&0&0&0&1&1&0\\0&0&1&1&0&1&0&1\\0&0&0&1&1&0&0&1\end{bmatrix}\]
Állapítsuk meg, szisztematikus-e ez a kód. Próbáljuk meg kitalálni, hány hiba jelzésére, javítására lehet alkalmas! Képezzük az $u=[0\ 1\ 1\ 0]$ üzenethez tartozó kódszót, s tételezzük fel, hogy e kódszó első bitje meghibásodik! Demonstráljuk a (táblázatos) hibajavítás folyamatát!`,
  ker: ['szisztematikus alak', 'a jelezhető és a javítható hibák száma', 'kódszó, szindróma, javítás'],
  sym: [['G', 'a megadott generátormátrix', '', 'nincs'], ['G_{sz}', 'a szisztematikus generátormátrix', '?', 'nincs'], ['B', 'a paritásrész', '', 'nincs', 'a'], ['u', 'az üzenet', '$0110$', 'nincs', 'b'],
    ['c', 'a kódszó', '', 'nincs'], ['v', 'a vett, hibás szó', '', 'nincs', 'c'], ['H^{\\mathsf T}', 'a paritásellenőrző mátrix transzponáltja', '', 'nincs'],
    ['s', 'szindróma', '', 'nincs'], ['\\hat e', 'a becsült hibaminta', '?', 'nincs'], ['d_{\\min}', 'kódtávolság', '?', '1'], ['I_4', R`$4\times4$ méretű egységmátrix`, '', 'nincs']],
  test: elm(R`A sorok összeadása nem változtatja meg a kódszavak halmazát. Így a mátrix $[I_4|B]$ alakra hozható, ebből pedig azonnal felírható $H^{\mathsf T}$. Minden összeadás modulo 2.`)
    + lep('Szisztematikus alak', R`A bal oldali négy oszlop nem egységmátrix, mert a 3. sor 4. eleme 1. A 4. sort hozzáadjuk a 3.-hoz.`)
    + kep(R`G_{sz}=\left[\begin{array}{cccc|cccc}1&0&0&0&\ca0&\ca0&\ca1&\ca1\\0&1&0&0&\ca0&\ca1&\ca1&\ca0\\0&0&1&0&\ca1&\ca1&\ca0&\ca0\\0&0&0&1&\ca1&\ca0&\ca0&\ca1\end{array}\right]`) + jegy('átalakítás', 'a kód szisztematikus alakra hozható')
    + lep('Kódtávolság', R`$G_{sz}$ mind a négy sora 3 súlyú. A sorok páronkénti összege 4 vagy 6, a hármasoké 5, mind a négyé 4 súlyú.`)
    + kep(R`d_{\min}=3\ \Rightarrow\ \res{\text{2 hibát jelez, 1 hibát javít}}`) + jegy('tétel', 'lineáris kódnál a legkisebb nem nulla súly')
    + lep('A kódszó és a hiba', R`Az üzenet a 2. és a 3. sort választja ki, majd az első bit átfordul.`)
    + beh('b u 0110')
    + kep(R`c=\cb{0110}\cdot G_{sz}=01000110\oplus00101100=01101010\qquad\cc{v}=\cc{11101010}`) + jegy('behelyettesítés')
    + lep('A szindróma', R`A $H^{\mathsf T}$ felül $B$, alul az egységmátrix. Azokat a sorait adjuk össze, ahol $v$-ben 1 áll: az 1., 2., 3., 5. és 7. sort.`)
    + kep(R`H^{\mathsf T}=\begin{bmatrix}\ca{B}\\I_4\end{bmatrix}\qquad s=0011\oplus0110\oplus1100\oplus1000\oplus0010=\res{0011}`) + jegy('behelyettesítés')
    + lep('A táblázatos javítás', R`Az egy hibás mintákhoz tartozó szindrómák éppen $H^{\mathsf T}$ sorai.`)
    + kep(R`\begin{array}{c|cccccccc}\text{hibás bit}&1&2&3&4&5&6&7&8\\\hline s&0011&0110&1100&1001&1000&0100&0010&0001\end{array}`) + jegy('számérték')
    + kep(R`\hat e=10000000\qquad\hat c=\cc{v}\oplus\hat e=\res{01101010}\ \Rightarrow\ \hat u=\cb{0110}`) + jegy('számérték')
    + fig(R`Az eredeti $G$ ugyanezt az üzenetet a 01110011 szóba vinné. A két mátrix kódszóhalmaza azonos, a hozzárendelés más. A felvétel és ez a megoldás $G_{sz}$-szel kódol.`),
  ered: [R`d_{\min}=3:\ \text{jelez 2, javít 1}`, R`c=01101010\qquad v=11101010\qquad s=0011\qquad\hat u=0110`],
});

uj({
  id: 'r19_1', tema: 3, mod: 'szerk', cim: 'C(5,2) kód a ZH-konzultáción', forras: K,
  szoveg: R`Egy C(5,2) kód generátormátrixa $G=\begin{bmatrix}1&0&1&1&0\\0&1&1&0&1\end{bmatrix}$. Adjuk meg a kódszavakat, a kód hibajelző és javító képességét! A negyedik kódszó 3. bitje meghibásodik. Mutassuk be a javítást a hibaminták és szindrómák táblázatával!`,
  ker: ['a négy kódszó', 'a jelző és javító képesség', 'a szindrómatábla és a javítás'],
  sym: [['G', 'generátormátrix', '', 'nincs'], ['B', 'a paritásrész', '', 'nincs', 'a'], ['u', 'üzenet', '', 'nincs'], ['c', 'kódszó', '', 'nincs'], ['v', 'a vett szó', '$11111$', 'nincs', 'c'],
    ['e', 'hibaminta', '', 'nincs'], ['s', 'szindróma', '', 'nincs'], ['d_{\\min}', 'kódtávolság', '?', '1'], ['H^{\\mathsf T}', 'a paritásellenőrző mátrix transzponáltja', '', 'nincs'], ['I_3', R`$3\times3$ méretű egységmátrix`, '', 'nincs']],
  test: elm(R`A szindróma csak a hibamintától függ: $s=vH^{\mathsf T}=eH^{\mathsf T}$. Ezért előre készíthető táblázat.`)
    + lep('A kódszavak', R`A négy üzenetet szorozzuk $G$-vel.`)
    + kep(R`00\to00000,\quad01\to01101,\quad10\to10110,\quad11\to11011`) + jegy('számérték')
    + kep(R`d_{\min}=3\ \Rightarrow\ \res{\text{jelez 2, javít 1}}`) + jegy('tétel')
    + lep('A szindrómatábla', R`$H^{\mathsf T}$ felül $B$, alul $I_3$. Egy hibánál a szindróma a megfelelő sor.`)
    + kep(R`\begin{array}{c|cccccc}e&00000&10000&01000&00100&00010&00001\\\hline s&000&\ca{110}&\ca{101}&100&010&001\end{array}`) + jegy('számérték')
    + lep('A hibás szó javítása', R`A negyedik kódszó 11011, a 3. bit átfordul. A $v$ mind az öt helyén 1 áll, ezért mind az öt sort összeadjuk.`)
    + beh('c v 11111')
    + kep(R`s=\ca{110}\oplus\ca{101}\oplus100\oplus010\oplus001=100\ \Rightarrow\ e=00100`) + jegy('behelyettesítés')
    + kep(R`\hat c=\cc{11111}\oplus00100=\res{11011}\qquad\hat u=11`) + jegy('számérték', 'hibátlan vételnél a szindróma 000')
    + fig(R`A 011 és a 111 szindróma nincs a táblában: ezek csak többszörös hibából jöhetnek, és nem javíthatók egyértelműen (011 a 00011 és a 11000 mintából is adódik).`),
  ered: [R`00000,\ 01101,\ 10110,\ 11011\qquad d_{\min}=3`, R`v=11111\ \to\ s=100\ \to\ \hat c=11011,\ \hat u=11`],
});

module.exports = { G };
