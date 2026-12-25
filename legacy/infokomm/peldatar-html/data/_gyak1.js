// A Gyakorlat mappából pótolt példák, 1. rész: jelek, analóg moduláció, alapsáv, digitális moduláció.
// CSAK az egykötetes tankönyv használja. Számok és lefedettség: Tankonyv_egyben/szamitas/gyakorlatok.py
'use strict';
const { R, kep, jegy, lep, beh, elm, fig, javitas, rajz, tikz, abra, feladat } = require('./_gyak_h.js');
const G = [];
const uj = o => G.push(feladat(o));
const F0 = R`TMIT gyakorlatanyag 0. gyakorlat`, V0208 = R`2021. február 8-i gyakorlat felvétele`, V0308 = R`2021. március 8-i gyakorlat felvétele`, V0329 = R`2021. március 29-i gyakorlat felvétele`;

// ==================== Jelek, teljesítmény, csúcstényező ====================
uj({
  id: 'g0_1', tema: 1, mod: 'sz', cim: 'Szinusz és négyszögjel csúcstényezője',
  forras: F0 + R`, 1. példa, 2017-es feladatlap, ` + V0208 + R` és „Elemi jelek csúcstényezői” videó`,
  szoveg: R`Határozzuk meg az $A$ amplitúdójú, $f_0$ frekvenciájú szinuszjel, illetve szimmetrikus négyszögjel csúcstényezőjét!`,
  ker: [R`$C_\mathrm{szin}$ (a szinusz csúcstényezője)`, R`$C_\mathrm{n}$ (a négyszögjel csúcstényezője)`],
  sym: [['A', 'mindkét jel amplitúdója', '', 'V', 'a'], ['f_0', 'a jelek alapfrekvenciája', '', 'Hz'], ['t', 'idő', '', 's'],
    ['\\hat x', 'csúcsérték: a legnagyobb abszolút érték', '', 'V'], ['P', R`átlagteljesítmény $1\,\Omega$-on`, '', 'W'],
    ['x_\\mathrm{eff}', R`effektív érték, $\sqrt P$`, '', 'V'], ['C_\\mathrm{szin}', 'a szinusz csúcstényezője', '?', '1'], ['C_\\mathrm{n}', 'a négyszögjel csúcstényezője', '?', '1']],
  test: elm(R`A csúcstényező a csúcsérték és az effektív érték hányadosa. Azt mondja meg, mennyire kell túlméretezni az erősítőt az átlagos teljesítményhez képest.`)
    + lep('A szinusz teljesítménye', R`A négyzetet kétszeres szögre írjuk át (\ref{sec:fokcs}. szakasz). A koszinuszos tag átlaga egy perióduson nulla.`)
    + kep(R`P=\overline{\ca{A}^2\sin^2(2\pi f_0t)}=\frac{\ca{A}^2}{2}\,\overline{\left[1-\cos(4\pi f_0t)\right]}=\frac{\ca{A}^2}{2}`) + jegy('átalakítás')
    + lep('A szinusz csúcstényezője', R`A csúcsérték $\hat x=A$, az effektív érték a teljesítmény gyöke.`)
    + kep(R`C_\mathrm{szin}=\frac{\hat x}{x_\mathrm{eff}}=\frac{\ca{A}}{\ca{A}/\sqrt2}=\res{\sqrt2=1{,}41}`) + jegy('definíció')
    + lep('A négyszögjel', R`Minden pillanatban $+A$ vagy $-A$, ezért a négyzete végig $A^2$.`)
    + kep(R`P=\ca{A}^2\qquad C_\mathrm{n}=\frac{\ca{A}}{\ca{A}}=\res{1}`) + jegy('definíció', 'ennél kisebb csúcstényező nincs')
    + rajz('A két jel és az effektív értékük', tikz('x=4cm,y=1cm', R`
\foreach \o in {0,1.7} {\draw[tengely] (\o,0) -- (\o+1.25,0) node[right] {$t$};\draw[tengely] (\o,-1.2) -- (\o,1.4);\node[left] at (\o,1) {$A$};}
\draw[line width=1pt,domain=0:1,samples=60] plot (\x,{sin(360*\x)});\draw[szagg] (0,0.707) -- (1,0.707) node[right] {$A/\sqrt2$};
\draw[line width=1pt] (1.7,1) -- (2.2,1) -- (2.2,-1) -- (2.7,-1) -- (2.7,1);`),
      ['Szaggatva az effektív érték. A négyszögnél ez magával a csúcsértékkel egyezik.']),
  ered: [R`C_\mathrm{szin}=\sqrt2\qquad C_\mathrm{n}=1`],
});

uj({
  id: 'g0_2', tema: 1, mod: 'sz', cim: 'Két szinusz összege tetszőleges frekvenciákkal',
  forras: F0 + R`, 2. példa, 2017-es feladatlap, ` + V0208 + R` és „Szinuszos jelek összegének csúcstényezője” videó. Számpéldás változat: \ref{ai1_02}. szakasz`,
  szoveg: R`Határozzuk meg két, egyenként $A$ amplitúdójú, $f_1$, illetve $f_2$ frekvenciájú szinuszos jel összegének a csúcstényezőjét!`,
  ker: [R`$C$ (csúcstényező) általános frekvenciaaránynál és a különleges esetekben`],
  sym: [['A', 'mindkét szinusz amplitúdója', '', 'V', 'a'], ['f_1', 'az első jel frekvenciája', '', 'Hz'], ['f_2', 'a második jel frekvenciája', '', 'Hz'],
    ['\\varphi_1', 'az első jel kezdőfázisa', '', 'rad'], ['\\varphi_2', 'a második jel kezdőfázisa', '', 'rad'], ['x', 'az összegjel', '', 'V'],
    ['\\hat x', 'az összeg csúcsértéke', '', 'V'], ['x_\\mathrm{eff}', 'az összeg effektív értéke', '', 'V'], ['y', R`segédváltozó, $2\pi f_1t$`, '', 'rad'], ['C', 'csúcstényező', '?', '1']],
  test: elm(R`Különböző frekvenciájú szinuszok teljesítménye összeadódik, a csúcsértékük viszont a fázisoktól is függhet (\ref{sec:ortog}. szakasz).`)
    + lep('A teljesítmény', R`A négyzetre emelés vegyes tagjának átlaga nulla, ha $f_1\ne f_2$.`)
    + kep(R`P=\frac{\ca{A}^2}{2}+\frac{\ca{A}^2}{2}=\ca{A}^2\qquad x_\mathrm{eff}=\ca{A}`) + jegy('tétel')
    + lep('Az általános eset', R`Ha $f_1/f_2$ irracionális, a két fázis egymáshoz képest végigvándorol, és előbb-utóbb a két csúcs tetszőlegesen közel kerül.`)
    + kep(R`\hat x=2\ca{A}\qquad C=\frac{2\ca{A}}{\ca{A}}=\res{2}`) + jegy('definíció', 'a forrás szavával: általában')
    + lep('Racionális arány', R`Ilyenkor az összeg periodikus, és a kezdőfázis dönt. A videó példája $f_2=3f_1$. Azonos előjelű szinuszokkal a csúcsok nem esnek egybe.`)
    + kep(R`x=\ca{A}(\sin y+\sin3y)=\ca{A}(4\sin y-4\sin^3y)`) + jegy('átalakítás', R`$\sin3y=3\sin y-4\sin^3y$`)
    + kep(R`\sin y=\frac{1}{\sqrt3}\ \Rightarrow\ \hat x=\frac{8}{3\sqrt3}\ca{A}=1{,}54\,\ca{A}\qquad C=1{,}54`) + jegy('deriválás', 'koszinuszokkal viszont a csúcs $2A$, tehát $C=2$')
    + lep('Azonos frekvencia', R`Ekkor fazorosan adódnak össze, az eredmény egyetlen szinusz (\ref{sec:fazor}. szakasz).`)
    + kep(R`f_1=f_2:\quad C=\sqrt2`) + jegy('tétel', 'ha a két jel nem oltja ki egymást')
    + fig(R`Vizsgán írd oda a feltevést: a frekvenciák különbözők és az arányuk irracionális, ezért $C=2$.`),
  ered: [R`\text{általában }C=2`, R`f_1=f_2:\ C=\sqrt2\qquad f_2=3f_1:\ \text{a fázistól függ, szinuszokkal }1{,}54`],
});

uj({
  id: 'g0_3', tema: 1, mod: 'sz', cim: 'Három szinusz csúcstényezőjének becslése',
  forras: R`2017-es feladatlap 3. példa és „Csúcstényező becslése” videó, illetve ` + F0 + R`, 3. példa és ` + V0208,
  szoveg: R`Határozzuk meg az alábbi két jelnek a csúcstényezőjét!
\[x_1=A\cos(2\pi\cdot5f_0t)+A\cos(2\pi\cdot6f_0t)+A\cos(2\pi\cdot7f_0t)\]
\[x_2=A\cos(2\pi\cdot5f_0t)+A\sin(2\pi\cdot6f_0t)+A\cos(2\pi\cdot7f_0t)\]
\textit{A TMIT gyakorlatanyag változatában 5, 6, 7 helyett 1, 2, 3 áll.}`,
  ker: [R`$C_1$ (az első jel csúcstényezője)`, R`$C_2$ (a második jel csúcstényezője), mindkét változatban`],
  sym: [['A', 'mindhárom összetevő amplitúdója', '', 'V', 'a'], ['f_0', 'alapfrekvencia', '', 'Hz'], ['y', R`segédváltozó, $2\pi f_0t$`, '', 'rad'],
    ['n', 'a középső összetevő sorszáma, 6 vagy 2', '', '1', 'b'], ['x_1', 'az első jel, csupa koszinusz', '', 'V'], ['x_2', 'a második jel, középen szinusz', '', 'V'],
    ['x_\\mathrm{eff}', 'közös effektív érték', '', 'V'], ['C_1', 'az első jel csúcstényezője', '?', '1'], ['C_2', 'a második jel csúcstényezője', '?', '1']],
  test: elm(R`A teljesítmény nem függ a fázisoktól, a csúcsérték igen. A szélső két tagot szorzattá, majd az egészet egy szinusszá vonjuk össze.`)
    + lep('Közös effektív érték', R`Három különböző frekvencia, a teljesítmények összeadódnak.`)
    + kep(R`x_\mathrm{eff}=\sqrt{3\cdot\frac{\ca{A}^2}{2}}=1{,}225\,\ca{A}`) + jegy('tétel')
    + lep('Az első jel', R`A $t=0$ pillanatban mindhárom koszinusz 1.`)
    + kep(R`\hat x_1=3\ca{A}\qquad C_1=\frac{3}{\sqrt{3/2}}=\res{\sqrt6=2{,}45}`) + jegy('számérték')
    + lep('A második jel burkolója', R`A két szélső tag szorzattá alakul, a középső frekvencián így egy koszinusz és egy szinusz marad.`)
    + beh('b n 6')
    + kep(R`\cos(\cb{n}-1)y+\cos(\cb{n}+1)y=2\cos y\cos\cb{n}y`) + jegy('átalakítás')
    + kep(R`x_2=\ca{A}\left(2\cos y\cos\cb{6}y+\sin\cb{6}y\right)`) + jegy('behelyettesítés')
    + kep(R`|x_2|\le\ca{A}\sqrt{4\cos^2y+1}\le\ca{A}\sqrt5=2{,}236\,\ca{A}`) + jegy('tétel', R`$a\cos+b\sin$ összevonása`)
    + lep('A becslés', R`A felső korlátból felső korlát lesz a csúcstényezőre.`)
    + kep(R`C_2<\frac{\sqrt5}{\sqrt{3/2}}=\res{\sqrt{10/3}=1{,}826}`) + jegy('számérték')
    + lep('A pontos érték (kiegészítés)', R`A két feltétel ($\cos y=\pm1$ és a belső szinusz csúcsa) egyszerre nem teljesül. A maximumot számítógéppel kerestük meg.`)
    + kep(R`\text{5, 6, 7:}\ \hat x_2=2{,}231\,\ca{A},\ C_2=1{,}821\qquad\text{1, 2, 3:}\ \hat x_2=2{,}195\,\ca{A},\ C_2=1{,}792`) + jegy('számérték', 'minél nagyobb $n$, annál jobb a becslés')
    + rajz('A második jel és a burkolója', abra('width=13cm,height=5.2cm,xmin=0,xmax=1.06,ymin=-2.7,ymax=2.9,xtick={0.5,1},ytick={-2.24,-1,1,2.24},xlabel={$f_0t$},ylabel={$x_2/A$}', R`
\addplot[domain=0:1,samples=301] {cos(1800*x)+sin(2160*x)+cos(2520*x)};
\addplot[szagg,domain=0:1,samples=80] {sqrt(4*cos(360*x)^2+1)};
\addplot[szagg,domain=0:1,samples=80] {-sqrt(4*cos(360*x)^2+1)};`),
      [R`Szaggatva a $\pm\sqrt{4\cos^2y+1}$ burkoló, legnagyobb értéke $\sqrt5$, a legkisebb 1.`])
    + fig(R`A videó táblaképén $C\approx\sqrt{10/3}$ áll. Ez felső korlát és jó közelítés, de nem pontos érték.`),
  ered: [R`C_1=\sqrt6=2{,}45`, R`C_2<1{,}826\qquad\text{pontosan }1{,}821\ \text{(5, 6, 7)},\ \ 1{,}792\ \text{(1, 2, 3)}`],
});

uj({
  id: 'g0_4', tema: 1, mod: 'sz', cim: 'MTTS: zajszerű periodikus mérőjel',
  forras: R`2017-es feladatlap 4. példa és ` + F0 + R` megjegyzése`,
  szoveg: R`Néhány szó az Multi Tone Test Signal (MTTS) jelről: zajszerű, de periodikus mérőjel erősítők, szűrők átviteli tulajdonságainak mérésére.\par
\textit{A gyakorlatanyag szerint 38 azonos amplitúdójú szinusz összege, $f_i=i\cdot100$ Hz, a fázisokat szabványos táblázat adja.}`,
  ker: ['mire való és miért periodikus', R`$C$ (csúcstényező) azonos és jól választott fázisokkal`],
  sym: [['N', 'az összetevők száma', '$38$', '1', 'a'], ['\\Delta f', 'a vonalak távolsága', R`$100$\,Hz`, 'Hz', 'b'], ['A', 'egy összetevő amplitúdója', '', 'V'],
    ['f_i', 'az i-edik összetevő frekvenciája', '', 'Hz'], ['i', 'az összetevő sorszáma', '', '1'], ['T', 'a mérőjel periódusideje', '', 's'],
    ['x_\\mathrm{eff}', 'a jel effektív értéke', '', 'V'], ['C', 'csúcstényező', '?', '1']],
  test: elm(R`Egyszerre sok frekvencián mérünk. Minden kimenő vonal és a bemenő vonal hányadosa az átvitel egy pontja.`)
    + lep('Sáv és periódus', R`Minden frekvencia a 100 Hz többszöröse, ezért a jel ennek periódusával ismétlődik, pedig zajnak látszik.`)
    + beh('a N 38', R`b \Delta{f} 100\un{Hz}`)
    + kep(R`f_{\max}=\ca{N}\,\cb{\Delta f}=\ca{38}\cdot\cb{100}=3800\un{Hz}\qquad T=\frac{1}{\cb{100}\un{Hz}}=10\un{ms}`) + jegy('behelyettesítés')
    + lep('Effektív érték', R`A 38 teljesítmény összeadódik, akármilyenek a fázisok.`)
    + beh('a N 38')
    + kep(R`x_\mathrm{eff}=A\sqrt{\ca{N}/2}=A\sqrt{\ca{19}}=4{,}36\,A`) + jegy('tétel')
    + lep('A legrosszabb fázisok', R`Csupa koszinusznál $t=0$-ban minden csúcs összeadódik.`)
    + beh('a N 38')
    + kep(R`C_{\max}=\frac{\ca{N}A}{A\sqrt{\ca{N}/2}}=\sqrt{2\cdot\ca{38}}=\res{8{,}72}`) + jegy('behelyettesítés')
    + lep('Jól választott fázisok', R`A szabványos fázisokkal a csúcsok nem esnek egybe. A forrás szerint így $C$ alig 3, a teljesítmény és a spektrum pedig ugyanaz marad.`)
    + kep(R`C\approx3\qquad 20\lg\frac{8{,}72}{3}=9{,}3\un{dB}`) + jegy('számérték', 'ennyivel kisebb túlméretezés kell')
    + rajz('Az MTTS amplitúdóspektruma', tikz('x=0.28cm,y=1.5cm', R`
\draw[tengely] (0,0) -- (41,0) node[right] {$f$ [kHz]};\draw[tengely] (0,0) -- (0,1.35) node[right] {$A$};
\foreach \x in {1,...,38} \draw (\x,0) -- (\x,1);
\foreach \x/\l in {1/{0,1},10/1,20/2,30/3,38/{3,8}} \node[below,font=\scriptsize] at (\x,0) {\l};`),
      ['38 egyforma vonal 100 Hz-es közzel. A fázisok ezen az ábrán nem látszanak.'])
    + javitas(R`A kézírásos megoldás $C=N/\sqrt N=\sqrt N$ értéket ír. Amplitúdóval számolva az effektív érték $A\sqrt{N/2}$, ezért azonos fázisnál $C=\sqrt{2N}$.`),
  ered: [R`T=10\ \text{ms}\qquad C_{\max}=\sqrt{2N}=8{,}72\qquad\text{szabványos fázisokkal }C\approx3`],
});

uj({
  id: 'g0_6', tema: 1, mod: 'sz', cim: 'Ideális és elsőfokú aluláteresztő szűrő',
  forras: R`2017-es feladatlap 5. és 6. példa, ` + F0 + R`, 6. példa, ` + V0208 + R` és „Az ideális és az elsőfokú aluláteresztő szűrők” videó`,
  szoveg: R`5. Példa: Állapítsuk meg az „ideális”, $B$ sávhatárú aluláteresztő szűrő súlyfüggvényét! Megvalósítható-e egy ilyen szűrő? A késleltetés szerepe.\par
6. Példa: Határozzuk meg az „elsőfokú” aluláteresztő szűrő átviteli függvényét! Mi a kapcsolat a súlyfüggvény időállandója és a szűrő sávszélessége között?`,
  ker: [R`5. $h_i(t)$ (az ideális szűrő súlyfüggvénye), megvalósíthatóság, a késleltetés szerepe`, R`6. $H_1(f)$ (az elsőfokú átvitel), és $\tau$ kapcsolata $B$-vel`],
  sym: [['B', 'sávhatár', '', 'Hz', 'a'], ['T', 'az ideális szűrő késleltetése', '', 's', 'b'], ['b', R`az exponenciális lecsengés gyorsasága, $1/\tau$`, '', '1/s', 'c'],
    ['a', 'az exponenciális kezdőértéke', '', '1/s'], ['\\tau', 'időállandó', '?', 's'], ['f', 'frekvencia', '', 'Hz'], ['t', 'idő', '', 's'], ['j', 'képzetes egység', '', '1'],
    ['H_i(f)', 'az ideális szűrő átvitele', '', '1'], ['h_i(t)', 'az ideális szűrő súlyfüggvénye', '?', '1/s'], ['h_1(t)', 'az elsőfokú szűrő súlyfüggvénye', '', '1/s'],
    ['H_1(f)', 'az elsőfokú szűrő átvitele', '?', '1'], ['R_e', 'az RC tag ellenállása', '', 'Ω'], ['C_k', 'az RC tag kapacitása', '', 'F']],
  test: elm(R`A súlyfüggvény az átviteli függvény inverz Fourier-transzformáltja. Megvalósítható szűrő nem válaszolhat a bemenet előtt, ezért a súlyfüggvénye negatív időre nulla.`)
    + lep('5. Az inverz transzformáció', R`$H_i=e^{-j2\pi fT}$, ha $|f|<B$, egyébként nulla. Így a két kitevő összevonható.`)
    + kep(R`h_i(t)=\int_{-\ca{B}}^{\ca{B}}e^{j2\pi f(t-\cb{T})}df=\frac{e^{j2\pi\ca{B}(t-\cb{T})}-e^{-j2\pi\ca{B}(t-\cb{T})}}{j2\pi(t-\cb{T})}`) + jegy('definíció')
    + kep(R`\res{h_i(t)=2\ca{B}\,\frac{\sin2\pi\ca{B}(t-\cb{T})}{2\pi\ca{B}(t-\cb{T})}}`) + jegy('tétel', R`$e^{jx}-e^{-jx}=2j\sin x$`)
    + lep('5. Megvalósítható?', R`Nem. A $\sin x/x$ alak negatív időben sem nulla. A $T$ késleltetés jobbra tolja: minél nagyobb, annál kevesebb lóg a negatív időkbe, így levágva jól közelíthető. Pontos csak végtelen késleltetéssel lenne.`)
    + lep('6. Az exponenciális transzformáltja', R`Az elsőfokú szűrő súlyfüggvénye $h_1=a\,e^{-bt}$, ha $t\ge0$. Negatív időre nulla, tehát megvalósítható.`)
    + kep(R`H_1(f)=a\int_0^\infty e^{-(\cc{b}+j2\pi f)t}dt=\frac{a}{\cc{b}+j2\pi f}=\frac{a/\cc{b}}{1+j2\pi f/\cc{b}}`) + jegy('definíció')
    + lep('6. Időállandó és sávszélesség', R`Egységnyi egyenátvitelhez $a=b$, a szokásos $1/(1+jf/B)$ alakhoz $b=2\pi B$.`)
    + beh(R`c b 2\pi{B}`)
    + kep(R`H_1=\frac{1}{1+jf/\ca{B}}\qquad\res{\tau=\frac{1}{\cc{2\pi B}}=R_eC_k}`) + jegy('behelyettesítés')
    + lep('Csillapítás (a felvételen)', R`A sávhatáron az abszolút érték $1/\sqrt2$, utána dekádonként 20 dB a lejtés.`)
    + kep(R`20\lg|H_1(\ca{B})|=-3\un{dB}\qquad20\lg|H_1(10\ca{B})|=-20\un{dB}`) + jegy('számérték', 'két ilyen tag sorban: $-6$ és $-40$ dB')
    + rajz('A két súlyfüggvény', abra('width=6.8cm,height=4.6cm,xmin=-1.5,xmax=3.4,ymin=-0.6,ymax=2.6,xtick={1},xticklabels={$T$},ytick={2},yticklabels={$2B$},xlabel={$t$},ylabel={$h_i$}', R`
\addplot[domain=-1.4:3.2,samples=220] {2*sin(deg(2*pi*(x-1)+0.00001))/(2*pi*(x-1)+0.00001)};`)
      + abra('width=6.8cm,height=4.6cm,xmin=-0.4,xmax=1.2,ymin=-0.8,ymax=7.4,xtick={0.159},xticklabels={$\\tau$},ytick={2.31,6.283},yticklabels={$0{,}37\\cdot2\\pi B$,$2\\pi B$},xlabel={$t$},ylabel={$h_1$}', R`
\addplot[domain=0:1.1,samples=80] {6.283*exp(-6.283*x)};
\addplot[szagg] coordinates {(0.159,0) (0.159,2.31)};`),
      [R`Az ideálisnál a nullhelyek $T\pm k/(2B)$, és van jel $t<0$-ban is.`, R`Az elsőfokú $t=0$-ban ugrik $2\pi B$-re, $\tau$ alatt 37\%-ára csökken.`]),
  ered: [R`h_i=2B\frac{\sin2\pi B(t-T)}{2\pi B(t-T)}\ \ \text{(nem megvalósítható)}`, R`H_1=\frac{1}{1+jf/B}\qquad\tau=\frac{1}{2\pi B}`],
});

uj({
  id: 'g0_7', tema: 1, mod: 'sz', cim: 'A Gauss-impulzus spektruma',
  forras: F0 + R`, 4. példa és ` + V0208,
  szoveg: R`Határozzuk meg az ún. Gauss impulzus Fourier transzformáltját!\par
\textit{A forrás definíciója:} $x(t)=x_0\exp\left(-t^2/2T^2\right)$.`,
  ker: [R`$X(f)$ (az impulzus spektruma)`],
  sym: [['x_0', 'az impulzus csúcsértéke', '', 'V', 'a'], ['T', 'az impulzus szélességi paramétere', '', 's', 'b'], ['B', 'a spektrum szélességi paramétere', '', 'Hz', 'c'],
    ['x(t)', 'a Gauss-impulzus', '', 'V'], ['X(f)', 'a spektruma', '?', 'V/Hz'], ['f', 'frekvencia', '', 'Hz'], ['t', 'idő', '', 's'], ['u', R`eltolt integrálási változó, $t+j2\pi fT^2$`, '', 's'], ['j', 'képzetes egység', '', '1']],
  test: elm(R`A normális eloszlás sűrűségének integrálja 1, ezért $\int e^{-u^2/2T^2}du=\sqrt{2\pi}\,T$.`)
    + lep('A transzformált', R`A két kitevőt közös törtre hozzuk.`)
    + kep(R`X(f)=\ca{x_0}\int_{-\infty}^{\infty}\exp\left(-\frac{t^2+j4\pi f\cb{T}^2t}{2\cb{T}^2}\right)dt`) + jegy('definíció')
    + lep('Teljes négyzet', R`A számlálót négyzetté egészítjük ki, az új változó $u$.`)
    + kep(R`t^2+j4\pi f\cb{T}^2t=u^2+(2\pi f\cb{T}^2)^2`) + jegy('átalakítás', R`mert $-j^2=1$`)
    + lep('Az integrál', R`A $t$-től független szorzó kiemelhető, a maradék a normális eloszlás integrálja.`)
    + kep(R`X(f)=\ca{x_0}\sqrt{2\pi}\,\cb{T}\,e^{-(2\pi\cb{T})^2f^2/2}`) + jegy('tétel')
    + lep('Sávszélesség-paraméter', R`A $B=1/(2\pi T)$ jelöléssel a spektrum ugyanolyan alakú, mint az impulzus.`)
    + beh(R`c B 1/(2\pi{T})`)
    + kep(R`\res{X(f)=\frac{\ca{x_0}}{\sqrt{2\pi}\,\cc{B}}\,e^{-f^2/2\cc{B}^2}}`) + jegy('behelyettesítés', 'keskeny impulzus, széles spektrum')
    + rajz('Impulzus és spektrum', abra('width=6.8cm,height=4.4cm,xmin=-3.3,xmax=3.3,ymin=0,ymax=1.25,xtick={-1,1},xticklabels={$-T$,$T$},ytick={0.607,1},yticklabels={$0{,}61x_0$,$x_0$},xlabel={$t$}', R`
\addplot[domain=-3:3,samples=80] {exp(-x^2/2)};`)
      + abra('width=6.8cm,height=4.4cm,xmin=-3.3,xmax=3.3,ymin=0,ymax=1.25,xtick={-1,1},xticklabels={$-B$,$B$},ytick={1},yticklabels={$X(0)$},xlabel={$f$}', R`
\addplot[domain=-3:3,samples=80] {exp(-x^2/2)};`),
      [R`Mindkettő harang. A szélességi paraméternél az érték a csúcs 61\%-a, és $BT=1/2\pi$.`]),
  ered: [R`X(f)=x_0\sqrt{2\pi}T e^{-(2\pi fT)^2/2}=\frac{x_0}{\sqrt{2\pi}B}e^{-f^2/2B^2},\qquad B=\frac{1}{2\pi T}`],
});

uj({
  id: 'g0_8', tema: 1, mod: 'sz', cim: 'Gauss-impulzus Gauss-szűrőn',
  forras: F0 + R`, 5. példa és ` + V0208,
  szoveg: R`Gauss impulzust Gauss aluláteresztővel szűrünk. Vizsgáljuk meg a szűrés eredményét!`,
  ker: [R`$Y(f)$ (a kimenő spektrum) és $y(t)$ (a kimenő impulzus)`],
  sym: [['B', 'a bemenő impulzus sávparamétere', '', 'Hz', 'a'], ['B_H', 'a szűrő sávparamétere', '', 'Hz', 'b'], ['x_0', 'a bemenő csúcsérték', '', 'V', 'c'],
    ['B_e', 'az eredő sávparaméter', '?', 'Hz'], ['T', R`a bemenő szélesség, $1/2\pi B$`, '', 's'], ['T_H', R`a szűrő szélessége, $1/2\pi B_H$`, '', 's'], ['T_e', 'a kimenő szélesség', '', 's'],
    ['H(f)', 'a szűrő átvitele', '', '1'], ['Y(f)', 'a kimenő spektrum', '?', 'V/Hz'], ['y(t)', 'a kimenő impulzus', '?', 'V'], ['f', 'frekvencia', '', 'Hz']],
  test: elm(R`Szűrésnél a spektrumok szorzódnak, és két Gauss-görbe szorzata is Gauss-görbe. Az impulzus spektruma a \ref{g0_7}. szakaszból való.`)
    + lep('A spektrumok szorzata', R`A szűrő $H(f)=e^{-f^2/2B_H^2}$, a kitevők összeadódnak.`)
    + kep(R`Y=\frac{\cc{x_0}}{\sqrt{2\pi}\ca{B}}\exp\left[-\frac{f^2}{2}\left(\frac{1}{\ca{B}^2}+\frac{1}{\cb{B_H}^2}\right)\right]`) + jegy('tétel')
    + lep('Az eredő sáv', R`A zárójelet $1/B_e^2$-tel jelöljük.`)
    + kep(R`\res{\frac{1}{B_e^2}=\frac{1}{\ca{B}^2}+\frac{1}{\cb{B_H}^2}}`) + jegy('definíció', 'az eredő mindkettőnél kisebb')
    + lep('A kimenő impulzus', R`Ugyanaz a transzformáltpár visszafelé. Az időbeli szélességek négyzetesen adódnak össze.`)
    + kep(R`y(t)=\cc{x_0}\frac{B_e}{\ca{B}}\,e^{-t^2/2T_e^2}\qquad T_e=\frac{1}{2\pi B_e}=\sqrt{T^2+T_H^2}`) + jegy('átalakítás', 'alacsonyabb és szélesebb')
    + rajz('Szűrés előtt és után, egyforma sávparaméterekkel', abra('width=10cm,height=4.4cm,xmin=-4.3,xmax=4.3,ymin=0,ymax=1.25,xtick={-1,1},xticklabels={$-T$,$T$},ytick={0.707,1},yticklabels={$0{,}71x_0$,$x_0$},xlabel={$t$}', R`
\addplot[szagg,domain=-4:4,samples=90] {exp(-x^2/2)};
\addplot[domain=-4:4,samples=90] {0.707*exp(-x^2/4)};`),
      [R`Szaggatva a bemenet. Ha $B_H=B$, a kimenet $\sqrt2$-ször szélesebb és ugyanennyiszer alacsonyabb.`]),
  ered: [R`Y=x_0\frac{B_e}{B}\frac{e^{-f^2/2B_e^2}}{\sqrt{2\pi}B_e},\qquad B_e^{-2}=B^{-2}+B_H^{-2}`, R`y=x_0\frac{B_e}{B}e^{-t^2/2T_e^2},\qquad T_e^2=T^2+T_H^2`],
});

// ==================== Analóg moduláció ====================
uj({
  id: 'g4_1', tema: 5, mod: 'sz', cim: 'AM 50 és 150 százalékkal, hatásfok',
  forras: R`TMIT gyakorlatanyag P.4.1 és ` + V0308,
  szoveg: R`Szinuszos moduláló jelet feltételezve írjuk és rajzoljuk fel egy 50 és egy 150 százalékosan kimodulált kétoldalsávos AM jel időfüggvényét! Adjuk meg mindkét esetben képletben és rajzban is, milyen jel keletkezik, ha a demodulációt burkoló detektorra bízzuk! Számítsuk ki mindkét esetre az oldalsávokban megjelenő jelösszetevők és a teljes modulált jel teljesítményének arányát! Mi változik, ha a szinuszos moduláló jel helyett szimmetrikus háromszögjelet alkalmazunk? Vegyük számba, ábrázoljuk a modulált jel spektrális összetevőit!`,
  ker: [R`$s(t)$ és a rajza mindkét mélységnél`, R`$e(t)$ (a burkolódetektor kimenete)`, R`$\eta$ (az oldalsávok teljesítményhányada)`, 'a háromszögjel hatása', 'a spektrum rajza'],
  sym: [['m', 'modulációs mélység', R`$0{,}5$ és $1{,}5$`, '1', 'a'], ['C', 'a moduláló jel csúcstényezője', R`$\sqrt2$, illetve $\sqrt3$`, '1', 'b'], ['U', 'a vivő amplitúdója', '', 'V'],
    ['F', 'vivőfrekvencia', '', 'Hz'], ['f_m', 'a moduláló jel frekvenciája', '', 'Hz'], ['x(t)', 'a moduláló jel', '', 'V'], ['s(t)', 'a modulált jel', '?', 'V'],
    ['e(t)', 'a burkolódetektor kimenete', '?', 'V'], ['\\eta', 'az oldalsávok teljesítményhányada', '?', '1'], ['k', 'páratlan felharmonikus sorszáma', '', '1']],
  test: elm(R`A burkolódetektor a pillanatnyi amplitúdó abszolút értékét adja. A hasznos teljesítmény a moduláló jelé, $(mU/C)^2$, a vivőé $U^2$, mindkettő ugyanazzal a $1/2$ szorzóval.`)
    + lep('Időfüggvény és spektrum', R`A szorzatot összeggé alakítva három vonal jelenik meg.`)
    + kep(R`s=U(1+\ca{m}\cos2\pi f_mt)\cos2\pi Ft`) + jegy('definíció')
    + kep(R`s=U\cos2\pi Ft+\frac{\ca{m}U}{2}\cos2\pi(F-f_m)t+\frac{\ca{m}U}{2}\cos2\pi(F+f_m)t`) + jegy('átalakítás')
    + lep('A burkolódetektor', R`Amíg a zárójel pozitív, visszakapjuk a moduláló jelet. 150\%-nál negatív is lesz, ezt a detektor visszahajtja.`)
    + kep(R`e=U\,|1+\ca{m}\cos2\pi f_mt|`) + jegy('definíció')
    + kep(R`\ca{m}=\ca{1{,}5}:\ \cos2\pi f_mt<-\tfrac23\ \Rightarrow\ \text{torz, hamis púp }0{,}5U\text{ magasságig}`) + jegy('számérték', 'a szög 132 és 228 fok között')
    + lep('Hatásfok szinusszal', R`A hasznos és a teljes teljesítmény hányadosa.`)
    + beh(R`a m 0{,}5;\ 1{,}5`, R`b C \sqrt2`)
    + kep(R`\eta=\frac{\ca{m}^2}{\cb{C}^2+\ca{m}^2}:\qquad\frac{\ca{0{,}25}}{\cb{2}+\ca{0{,}25}}=\res{11{,}1\%}\qquad\frac{\ca{2{,}25}}{\cb{2}+\ca{2{,}25}}=\res{52{,}9\%}`) + jegy('behelyettesítés')
    + lep('Háromszögjel', R`A csúcstényező nagyobb, ezért a hatásfok rosszabb. A háromszögben csak páratlan felharmonikusok vannak, $1/k^2$ szerint csökkenve.`)
    + beh(R`b C \sqrt3`)
    + kep(R`\eta=\frac{\ca{0{,}25}}{\cb{3}+\ca{0{,}25}}=\res{7{,}7\%}\qquad\frac{\ca{2{,}25}}{\cb{3}+\ca{2{,}25}}=\res{42{,}9\%}`) + jegy('behelyettesítés')
    + kep(R`F\pm kf_m:\ \frac{4\ca{m}U}{\pi^2k^2},\qquad k=1,\ 3,\ 5,\ \ldots`) + jegy('tétel', 'a háromszög Fourier-sora')
    + rajz('50 és 150 százalék, szaggatva a detektor kimenete', ['0.5', '1.5'].map(q => abra('width=13cm,height=4.3cm,xmin=0,xmax=2.1,ymin=-2.7,ymax=2.8,xtick={1,2},xticklabels={$T_m$,$2T_m$},ytick={-1,1},yticklabels={$-U$,$U$},xlabel={$t$},ylabel={$m=' + q.replace('.', '{,}') + '$}', R`
\addplot[domain=0:2,samples=451] {(1+` + q + R`*cos(360*x))*cos(5040*x)};
\addplot[szagg,line width=1pt,domain=0:2,samples=161] {abs(1+` + q + R`*cos(360*x))};`)).join('')
      + tikz('x=1.3cm,y=1.6cm', R`
\draw[tengely] (0,0) -- (10,0) node[right] {$f$};\draw (5,0) -- (5,1.3) node[above] {$U$};
\foreach \x in {4,6} \draw (\x,0) -- (\x,0.7) node[above] {$mU/2$};
\foreach \x in {2,8} \draw[szagg] (\x,0) -- (\x,0.22);
\foreach \x in {0.3,9.7} \draw[szagg] (\x,0) -- (\x,0.07);
\node[below] at (5,0) {$F$};\node[below] at (4,0) {$F-f_m$};\node[below] at (6,0) {$F+f_m$};`),
      ['150\\%-nál a detektor kimenetén az alsó csúcs helyén hamis púp van, ez már nem a moduláló jel.', 'A spektrumban szaggatva a háromszögjel további vonalai ($k=3$ és $k=5$).']),
  ered: [R`s=U(1+m\cos2\pi f_mt)\cos2\pi Ft\qquad e=U|1+m\cos2\pi f_mt|`, R`\text{szinusz: }11{,}1\%,\ 52{,}9\%\qquad\text{háromszög: }7{,}7\%,\ 42{,}9\%`],
});

uj({
  id: 'g4_2', tema: 5, mod: 'sz', cim: 'AM-jel vizsgálata három összetevőből',
  forras: R`TMIT gyakorlatanyag P.4.2 és ` + V0308,
  szoveg: R`Egy AM modulátor kimenő jele:
\[s_{AM}(t)=3\cos(1800\pi t)+10\cos(2000\pi t)+3\cos(2200\pi t).\]
Határozza meg\par a) az AM moduláció típusát,\par b) az $s_m(t)$ moduláló jelet,\par c) az $f_v$ vivőfrekvenciát,\par d) $s_{AM}(t)$ maximális és minimális értékét,\par e) a modulációs mélységet,\par f) a vivőfrekvenciás komponensben és az oldalsávokban lévő teljesítmények arányát!`,
  ker: ['a) a moduláció típusa', R`b) $s_m(t)$ (moduláló jel)`, R`c) $f_v$ (vivőfrekvencia)`, R`d) $s_{\max}$ és $s_{\min}$`, R`e) $m$ (modulációs mélység)`, R`f) $P_v/P_o$ (vivő és oldalsávok)`],
  sym: [['U', 'a vivő amplitúdója', '$10$', 'V', 'a'], ['U_o', 'egy oldalvonal amplitúdója', '$3$', 'V', 'b'], ['U_m', 'a burkoló kilengése', '', 'V'],
    ['f_v', 'vivőfrekvencia', '?', 'Hz'], ['f_m', 'moduláló frekvencia', '', 'Hz'], ['s_m(t)', 'a moduláló jel', '?', 'V'], ['s_{AM}(t)', 'a modulált jel', '', 'V'],
    ['m', 'modulációs mélység', '?', '1'], ['P_v', 'a vivő teljesítménye', '', 'W'], ['P_o', 'a két oldalsáv teljesítménye', '', 'W'], ['t', 'idő', '', 's']],
  test: elm(R`Két egyforma, a középsőre szimmetrikus oldalvonal és köztük vivő: kétoldalsávos AM vivővel. Feltételezzük, hogy $t$ másodpercben van.`)
    + lep('a) Típus', R`A vonalak amplitúdója 3, 10, 3, a távolságuk azonos, tehát AM-DSB vivővel.`)
    + lep('c) Frekvenciák', R`A $t$ együtthatóját $2\pi$-vel osztjuk.`)
    + kep(R`f_v=\frac{2000\pi}{2\pi}=\res{1000\un{Hz}}\qquad f_m=\frac{2200\pi-2000\pi}{2\pi}=100\un{Hz}`) + jegy('átalakítás')
    + lep('b) A moduláló jel', R`A két oldalvonalat szorzattá vonjuk össze.`)
    + beh('a U 10', 'b U_o 3')
    + kep(R`s_{AM}=[\ca{10}+2\cdot\cb{3}\cos(200\pi t)]\cos(2000\pi t)\qquad\res{s_m=6\cos(200\pi t)}`) + jegy('behelyettesítés', 'az egyenszint nem a moduláló jel része')
    + lep('d) Szélső értékek', R`A legnagyobb érték $t=0$-ban van, ott a burkoló és a vivő is csúcson van.`)
    + beh('a U 10', 'b U_o 3')
    + kep(R`s_{\max}=\ca{10}+2\cdot\cb{3}=\res{16}`) + jegy('behelyettesítés')
    + kep(R`s_{\min}\approx-16\qquad\text{pontosan }-15{,}71`) + jegy('számérték', R`$t\approx0{,}5$ ms, ott a burkoló már 15,71`)
    + lep('e) Modulációs mélység', R`A kilengés osztva a vivő amplitúdójával.`)
    + beh('a U 10')
    + kep(R`m=\frac{U_m}{\ca{U}}=\frac{6}{\ca{10}}=\res{0{,}6}`) + jegy('behelyettesítés')
    + lep('f) Teljesítmények', R`Vonalanként a négyzet fele.`)
    + beh('a U 10', 'b U_o 3')
    + kep(R`\frac{P_v}{P_o}=\frac{\ca{10}^2/2}{2\cdot\cb{3}^2/2}=\frac{50}{9}=\res{5{,}56}`) + jegy('behelyettesítés', R`az oldalsávok részesedése $9/59=15{,}3\%$`)
    + javitas(R`A forrás minimumnak $-16$-ot ír. Ez a burkoló tükörképe. Mivel $f_v/f_m=10$ páros egész, a burkoló csúcsán a vivő mindig $+1$, ezért a jel csak $-15{,}71$-ig megy le. Vizsgán a $-16$ a várt közelítés.`),
  ered: [R`\text{a) AM-DSB}\quad\text{b) }6\cos200\pi t\quad\text{c) }1000\ \text{Hz}`, R`\text{d) }16,\ \approx-16\quad\text{e) }0{,}6\quad\text{f) }50:9=5{,}56`],
});

uj({
  id: 'g4_5', tema: 5, mod: 'sz', cim: 'Kislöketű fázismodulátor torzítása',
  forras: R`TMIT gyakorlatanyag P.4.5 és ` + V0308,
  szoveg: R`Tanultuk, hogy kislöketű szögmodulált (fázismodulált) jelek előállításának kézenfekvő módszere a
\[s(t)=U\cos(2\pi Ft+\Phi)-U\cdot m(t)\sin(2\pi Ft+\Phi)\]
szabály megvalósítása (AM-DSB/SC és 90 fokkal eltolt vivő). Ez a kifejezés nyilván a modulált jel kvadratúrafelbontása. Vizsgáljuk meg közelebbről, milyen is ez a modulált jel!`,
  ker: [R`$a(t)$ (a valódi amplitúdó)`, R`$\psi(t)$ (a valódi fázis) és a torzítása`],
  sym: [['m', R`a szánt fáziseltérés, $m(t)$ egy értéke`, R`$0{,}1$ és $0{,}5$\,rad`, 'rad', 'a'], ['U', 'a vivő amplitúdója', '', 'V', 'b'], ['F', 'vivőfrekvencia', '', 'Hz'],
    ['\\Phi', 'kezdőfázis', '', 'rad'], ['a(t)', 'a tényleges amplitúdó', '?', 'V'], ['\\psi(t)', 'a tényleges fáziseltérés', '?', 'rad'], ['s(t)', 'a modulált jel', '', 'V']],
  test: elm(R`Egy koszinusz és egy szinusz azonos frekvencián egy koszinusszá vonható össze (\ref{sec:osszevon}. szakasz). Kis szögre $\cos m\approx1$ és $\sin m\approx m$, innen származik a módszer.`)
    + lep('Összevonás', R`A két együttható $U$ és $Um$, egymásra merőleges fazorok.`)
    + kep(R`s=\cb{U}\sqrt{1+\ca{m}^2}\,\cos(2\pi Ft+\Phi+\arctg\ca{m})`) + jegy('átalakítás')
    + lep('Járulékos AM', R`Az amplitúdó már nem állandó.`)
    + beh(R`a m 0{,}1;\ 0{,}5`)
    + kep(R`a=\cb{U}\sqrt{1+\ca{m}^2}:\qquad1{,}005\,\cb{U}\qquad1{,}118\,\cb{U}`) + jegy('behelyettesítés', '0,5\\% és 11,8\\% többlet')
    + lep('Nemlineáris torzítás', R`A fázis $m$ helyett $\arctg m$. A sor első hibatagja harmadfokú.`)
    + kep(R`\psi=\arctg\ca{m}\approx\ca{m}-\frac{\ca{m}^3}{3}`) + jegy('közelítés')
    + beh(R`a m 0{,}1;\ 0{,}5`)
    + kep(R`\frac{\ca{m}-\arctg\ca{m}}{\ca{m}}:\qquad\res{0{,}33\%}\qquad\res{7{,}3\%}`) + jegy('behelyettesítés')
    + rajz('Fazorábra', tikz('x=5cm,y=5cm', R`
\draw[nyil] (0,0) -- (1,0) node[midway,below] {$U$};
\draw[nyil] (1,0) -- (1,0.5) node[midway,right] {$Um$};
\draw[nyil] (0,0) -- (1,0.5) node[midway,above left] {$U\sqrt{1+m^2}$};
\draw[szagg] (1.118,0) arc[start angle=0,end angle=40,radius=1.118];
\draw (0.32,0) arc[start angle=0,end angle=26.57,radius=0.32];\node at (0.45,0.1) {$\arctg m$};`),
      ['A vektor vége egyenesen mozog, nem köríven. Ebből lesz az amplitúdómoduláció és a fázishiba.'])
    + javitas(R`A forrás 0,5 rad löketnél „kb. 5 század, azaz 10 százalék” hibát ír. Pontosan 0,036 rad, azaz 7,3\%. A felvétel táblaképén „lin. torzítás” áll, ez nemlineáris torzítás.`),
  ered: [R`a=U\sqrt{1+m^2}\qquad\psi=\arctg m`, R`0{,}1\ \text{rad: }0{,}33\%\qquad0{,}5\ \text{rad: }7{,}3\%`],
});

// ==================== Digitális alapsávi átvitel ====================
uj({
  id: 'g5_3', tema: 6, mod: 'sz', cim: 'Illesztett szűrőpár háromszög spektrumhoz',
  forras: R`TMIT gyakorlatanyag P.5.3 és „Illesztett adó- és vevőszűrő” videó`,
  szoveg: R`Hogyan választaná meg a PAM rendszer adó- és vevőszűrőjét az előző feladatban megadott elemi jelalak elérése érdekében, ha a csatorna torzításmentes ($H_C(f)=1$), de fehér zajjal terhelt?\par
\textit{Az előző feladat elemi jelének spektruma háromszög:} $1-|f|T$, ha $|f|<1/T$.`,
  ker: [R`$H_A$ (adószűrő) és $H_V$ (vevőszűrő)`],
  sym: [['T', 'jelzési idő', '', 's', 'a'], ['k', 'arányossági tényező', '$1$', '1', 'b'], ['H_A', 'az adószűrő átvitele', '?', '1'], ['H_V', 'a vevőszűrő átvitele', '?', '1'],
    ['H_C', 'a csatorna átvitele', '$1$', '1'], ['H_\\Sigma', 'a teljes lánc átvitele', '', '1'], ['f', 'frekvencia', '', 'Hz'], ['c', 'az adó átalakítási tényezője', '', 's'], ['h(t)', 'az elemi jel', '', '1']],
  test: elm(R`Fehér zajban az a vevőszűrő a legjobb, amely a vett jelhez illeszkedik: $H_V=kH_A^*$. A teljes átvitelnek közben Nyquist-feltételt kell teljesítenie.`)
    + lep('Két feltétel', R`A lánc szorzata a kívánt háromszög, a vevő pedig az adóhoz illeszkedik.`)
    + beh('b k 1')
    + kep(R`H_AH_CH_V=1-|f|\ca{T}\qquad H_V=\cb{1}\cdot H_A^*`) + jegy('behelyettesítés')
    + lep('A megoldás', R`Valós, pozitív átvitelt választva mindkét szűrőre a gyök jut.`)
    + kep(R`\res{H_A=H_V=\sqrt{1-|f|\ca{T}}},\qquad|f|<\frac{1}{\ca{T}}`) + jegy('tétel', 'egyébként nulla')
    + lep('Ellenőrzés: nincs áthallás', R`Az egymást $1/T$-vel követő háromszögek összege állandó. Időben ugyanez: az elemi jel $T$ többszöröseinél nulla.`)
    + kep(R`(1-f\ca{T})+\left[1-\left(\tfrac{1}{\ca{T}}-f\right)\ca{T}\right]=1\qquad h(t)=\left(\frac{\sin\pi t/\ca{T}}{\pi t/\ca{T}}\right)^{\!2}`) + jegy('ellenőrzés', R`$h(0)=1$, ha $c=T$`)
    + rajz('Szűrők, eredő átvitel és a lánc', abra('width=10cm,height=4.4cm,xmin=-1.2,xmax=1.25,ymin=0,ymax=1.3,xtick={-1,-0.5,0.5,1},xticklabels={$-\\frac1T$,$-\\frac1{2T}$,$\\frac1{2T}$,$\\frac1T$},ytick={1},xlabel={$f$}', R`
\addplot[domain=-1:1,samples=161] {sqrt(max(0,1-abs(x)))};
\addplot[szagg] coordinates {(-1,0) (0,1) (1,0)};
\node[font=\footnotesize] at (axis cs:0.62,0.82) {$H_A=H_V$};
\node[font=\footnotesize] at (axis cs:0.3,0.38) {$H_\Sigma$};`)
      + tikz('node distance=7mm', R`
\node (d) {$d_k$};\node[blokk,right=of d] (a) {D/A, $c$};\node[blokk,right=of a] (s) {$H_A$};
\node[draw,circle,right=of s] (p) {$+$};\node[blokk,right=of p] (v) {$H_V$};\node[blokk,right=of v] (m) {döntő};\node[right=of m] (o) {$\hat d_k$};
\node[above=of p] (z) {zaj};
\foreach \a/\b in {d/a,a/s,s/p,p/v,v/m,m/o,z/p} \draw[nyil] (\a) -- (\b);`),
      [R`Folytonosan a két egyforma szűrő, szaggatva a szorzatuk, a háromszög.`])
    + fig(R`A videó végén az emelt koszinusz is szerepel. Arra ugyanígy a gyökvonás a recept, lásd a \ref{ai6_03}. szakaszt.`),
  ered: [R`H_A=H_V=\sqrt{1-|f|T},\quad|f|<1/T`],
});

uj({
  id: 'g5_5', tema: 6, mod: 'sz', cim: 'Az áthallás romboló hatása 2, 4 és 8 szinten',
  forras: R`TMIT gyakorlatanyag P.5.5 és „A szimbólumközti áthallás romboló hatása” videó`,
  szoveg: R`Tételezzük fel, hogy az $m(.)$ elemi jel valamely mintavételi fázisban ugyan kielégíti Nyquist feltételét (azaz $T$ közű mintái rendre $m_0=1$, $m_{\pm1}=0$, $m_{\pm2}=0$, \ldots), de a mintavételi fázis időzítési hiba következtében elcsúszik, és a meghatározó jelminták $m_0=0.99$, $m_{-1}=0.1$, $m_{+1}=-0.1$, $m_{\pm2}=0$, \ldots értékűek lesznek. Becsüljük meg a hibavalószínűséget meghatározó jel-zaj viszony leromlását 2, 4 és 8 szintű rendszerben!`,
  ker: [R`$\Delta_L$ (a küszöbtől mért tartalék) és a jel-zaj viszony romlása $L=2$, 4 és 8 esetén`],
  sym: [['m_0', 'az elemi jel a saját mintában', R`$0{,}99$`, '1', 'a'], ['m_1', 'a szomszédos minták abszolút értéke', R`$0{,}1$`, '1', 'b'], ['L', 'a szintek száma', '2, 4, 8', '1', 'c'],
    ['d_{\\max}', R`a legnagyobb szimbólum, $L-1$`, '', '1'], ['\\Delta_L', 'a legrosszabb tartalék', '?', '1'], ['\\sigma', 'a zajminták szórása', '', '1']],
  test: elm(R`A szintek $\pm1,\pm3,\ldots,\pm(L-1)$, hiba nélkül a tartalék 1 és a mértékadó jel-zaj arány $1/\sigma$. A zaj szórása nem változik, ezért csak a tartalék számít.`)
    + lep('A legrosszabb eset', R`Mindkét szomszéd a legnagyobb, és az előjelük olyan, hogy egy irányba tolják a mintát. A forrás becslése szerint:`)
    + kep(R`\Delta_L=\ca{m_0}-(\cc{L}-1)\cdot2\cb{m_1}`) + jegy('közelítés', 'a küszöbök a vett szintek között félúton')
    + lep('Két szint', R`A szomszédok legfeljebb 1 értékűek.`)
    + beh(R`a m_0 0{,}99`, R`b m_1 0{,}1`, 'c L 2')
    + kep(R`\Delta_2=\ca{0{,}99}-(\cc{2}-1)\cdot2\cdot\cb{0{,}1}=\res{0{,}79}\qquad20\lg0{,}79=-2{,}0\un{dB}`) + jegy('behelyettesítés')
    + lep('Négy szint', R`A szomszédok 3 értékűek is lehetnek.`)
    + beh(R`a m_0 0{,}99`, R`b m_1 0{,}1`, 'c L 4')
    + kep(R`\Delta_4=\ca{0{,}99}-(\cc{4}-1)\cdot0{,}2=\res{0{,}39}\qquad20\lg0{,}39=-8{,}2\un{dB}`) + jegy('behelyettesítés')
    + lep('Nyolc szint', R`A szomszédok 7 értékűek is lehetnek.`)
    + beh(R`a m_0 0{,}99`, R`b m_1 0{,}1`, 'c L 8')
    + kep(R`\Delta_8=\ca{0{,}99}-(\cc{8}-1)\cdot0{,}2=\res{-0{,}41}<0`) + jegy('behelyettesítés', 'zaj nélkül is hibázik')
    + rajz('A tartalék a szintszám szerint', tikz('x=1.5cm,y=1.6cm', R`
\draw[tengely] (0,0) -- (5.2,0);\draw[tengely] (0,-0.7) -- (0,1.3) node[right] {$\Delta_L$};
\draw[szagg] (0,1) -- (5,1) node[right] {hiba nélkül};
\foreach \x/\y/\l/\e in {1/0.79/2/{0,79},2.5/0.39/4/{0,39},4/-0.41/8/{$-$0,41}} {
\draw[line width=1.5pt] (\x,0) -- (\x,\y);\draw (\x-0.1,\y) -- (\x+0.1,\y);
\node[right] at (\x+0.1,\y) {\e};\node[below] at (\x,-0.72) {$L=\l$};}`),
      ['Minden oszlop a küszöbtől mért legrosszabb távolság. A tengely alatt hibás a döntés.'])
    + fig(R`Az áthallás többszintű rendszerben sokkal többet árt. A videó a két szomszéd előjelét fordítva írja, a legrosszabb esetet ez nem módosítja.`),
  ered: [R`L=2:\ 0{,}79\ (-2{,}0\ \text{dB})\qquad L=4:\ 0{,}39\ (-8{,}2\ \text{dB})`, R`L=8:\ -0{,}41,\ \text{működésképtelen}`],
});

// ==================== Digitális moduláció ====================
uj({
  id: 'g6_2', tema: 7, mod: 'sz', cim: 'OOK és BPSK: ki a jobb?',
  forras: R`TMIT gyakorlatanyag P.6.2 és ` + V0329,
  szoveg: R`Hasonlítsuk össze a két, lényegében amplitúdómodulációs eljárást! Rajzoljuk fel az időfüggvényeiket (NRZ moduláló jelet feltételezve), s nézzük meg, melyikük igényel nagyobb teljesítményt, ha azonos zajban azonos hibavalószínűséggel működnek!`,
  ker: ['a két jel időfüggvényének rajza', R`$P_\mathrm{OOK}/P_\mathrm{BPSK}$ azonos hibavalószínűségnél`],
  sym: [['A', 'a BPSK-jel amplitúdója', '', 'V', 'a'], ['d_k', R`az adat, BPSK: $\pm1$, OOK: 0 vagy 2`, '', '1'], ['f_v', 'vivőfrekvencia', '', 'Hz'], ['T', 'jelzési idő', '', 's'],
    ['P_\\mathrm{BPSK}', 'a BPSK átlagteljesítménye', '', 'W'], ['P_\\mathrm{OOK}', 'az OOK átlagteljesítménye', '', 'W']],
  test: elm(R`Mindkét jelet szorzó demodulátorral vesszük, így a zaj ugyanaz. Azonos a hibavalószínűség, ha a két döntendő érték távolsága azonos.`)
    + lep('Azonos távolság', R`BPSK-nál $\pm A$, ezért OOK-nál 0 és $2A$ kell.`)
    + kep(R`\ca{A}-(-\ca{A})=2\ca{A}-0=2\ca{A}`) + jegy('definíció')
    + lep('A teljesítmények', R`BPSK-nál mindig megy a vivő, OOK-nál az idő felében, de kétszeres amplitúdóval.`)
    + kep(R`P_\mathrm{BPSK}=\frac{\ca{A}^2}{2}\qquad P_\mathrm{OOK}=\frac12\cdot\frac{(2\ca{A})^2}{2}+\frac12\cdot0=\ca{A}^2`) + jegy('számérték', 'a 0 és az 1 egyformán gyakori')
    + lep('Ki a jobb?', R`Azonos hibaarányhoz a BPSK-nak fele teljesítmény elég.`)
    + kep(R`\frac{P_\mathrm{OOK}}{P_\mathrm{BPSK}}=\res{2}\qquad10\lg2=3\un{dB}`) + jegy('számérték', 'a csúcsteljesítmény négyszeres, 6 dB')
    + rajz('Az 1011 bitsor, jelzési időnként két vivőperiódus', ['ook', 'bpsk'].map(q => tikz('x=2.4cm,y=' + (q === 'ook' ? '0.55cm' : '0.7cm'), R`
\draw[tengely] (0,0) -- (4.3,0) node[right] {$t/T$};
` + (q === 'ook'
        ? R`\draw[line width=1pt,domain=0:1,samples=80] plot (\x,{2*sin(720*\x)});
\draw[line width=1pt] (1,0) -- (2,0);
\draw[line width=1pt,domain=2:4,samples=160] plot (\x,{2*sin(720*\x)});
\node[left] at (0,2) {$2A$};\node[left] at (0,0) {OOK};`
        : R`\draw[line width=1pt,domain=0:1,samples=80] plot (\x,{sin(720*\x)});
\draw[line width=1pt,domain=1:2,samples=80] plot (\x,{-sin(720*\x)});
\draw[line width=1pt,domain=2:4,samples=160] plot (\x,{sin(720*\x)});
\node[left] at (0,1) {$A$};\node[left] at (0,0) {BPSK};`) + R`
\foreach \x in {1,2,3,4} \draw[szagg] (\x,-2) -- (\x,2);
\foreach \x/\b in {0.5/1,1.5/0,2.5/1,3.5/1} \node at (\x,2.3) {\b};`)).join(''),
      [R`OOK: a nullánál nincs jel. BPSK: a bitváltásnál $180^\circ$-os fázisugrás van.`])
    + fig(R`Az OOK-t az egyszerű eszközei miatt használják. Ha a LED-et kapcsolgatjuk, a csomagok fázisa véletlen, ilyenkor szorzó demodulátor nem is használható.`),
  ered: [R`\text{a BPSK jobb:}\quad P_\mathrm{OOK}=2P_\mathrm{BPSK}\ (3\ \text{dB})`],
});

uj({
  id: 'g6_3', tema: 7, mod: 'sz', cim: '16-QAM erősítés- és fázishibatűrése',
  forras: R`TMIT gyakorlatanyag P.6.3 és ` + V0329,
  szoveg: R`Vizsgáljuk meg, mekkora erősítés és mekkora fázishibát képes elviselni egy 16QAM jel!`,
  ker: [R`$g_{\min}$ és $g_{\max}$ (megengedett erősítés)`, R`$\varphi_{\max}$ (megengedett fázishiba)`],
  sym: [['K', 'a legkülső szint', '$3$', '1', 'a'], ['K_b', 'a belső szint', '$1$', '1', 'b'], ['g', 'az amplitúdó szorzója, hiba nélkül 1', '', '1'],
    ['g_{\\min}', 'a legkisebb megengedett szorzó', '?', '1'], ['g_{\\max}', 'a legnagyobb megengedett szorzó', '?', '1'], ['\\varphi_{\\max}', 'a legnagyobb megengedett fázishiba', '?', '°']],
  test: elm(R`A szintek $\pm1,\pm3$, a döntési határok 0 és $\pm2$. Minden pontnak a saját tartományában kell maradnia.`)
    + lep('Csillapítás', R`A 12 külső pont 3-as koordinátája éri el először a 2-es határt.`)
    + beh('a K 3')
    + kep(R`g\ca{K}>2\ \Rightarrow\ g_{\min}=\frac{2}{\ca{3}}=\res{0{,}667}`) + jegy('behelyettesítés', '33\\% csökkenés')
    + lep('Erősítés', R`A 3-as szinten kívül nincs határ. A tengely melletti 12 pont 1-es koordinátája lép át a 2-esen.`)
    + beh('b K_b 1')
    + kep(R`g\cb{K_b}<2\ \Rightarrow\ g_{\max}=\frac{2}{\cb{1}}=\res{2}`) + jegy('behelyettesítés', '100\\% növekedés')
    + lep('Fázis a külső oldalpontnál', R`A $(3,1)$ pont sugara $\sqrt{10}$. Lefelé a tengelyt, felfelé a 2-es határt éri el.`)
    + beh('a K 3', 'b K_b 1')
    + kep(R`\arctg\frac{\cb{1}}{\ca{3}}=18{,}4^\circ\qquad\arcsin\frac{2}{\sqrt{10}}-18{,}4^\circ=20{,}8^\circ`) + jegy('geometria')
    + lep('Fázis a sarokpontnál', R`A $(3,3)$ sugara $\sqrt{18}$, szöge $45^\circ$. Ez a legérzékenyebb.`)
    + beh('a K 3')
    + kep(R`\varphi_{\max}=45^\circ-\arcsin\frac{2}{\ca{3}\sqrt2}=45^\circ-28{,}1^\circ=\res{16{,}9^\circ}`) + jegy('geometria', 'mindkét irányban ennyi')
    + rajz('Az első síknegyed', tikz('x=1.25cm,y=1.25cm', R`
\draw[tengely] (0,0) -- (4.2,0) node[right] {$I$};\draw[tengely] (0,0) -- (0,4) node[above] {$Q$};
\draw[szagg] (2,0) -- (2,3.8) (0,2) -- (4,2);
\foreach \p in {(1,1),(1,3),(3,1),(3,3)} \draw \p circle (0.07);
\draw[vekony] (0,0) -- (3,3) (0,0) -- (3,1);
\draw[nyil,line width=1pt] (3,3) arc[start angle=45,end angle=28.13,radius=4.243];
\draw[nyil] (3,1) arc[start angle=18.43,end angle=39.23,radius=3.162];
\draw[nyil] (3,1) arc[start angle=18.43,end angle=0,radius=3.162];
\node at (4.35,2.6) {$16{,}9^\circ$};\node at (2.45,1.7) {$20{,}8^\circ$};\node at (3.6,0.4) {$18{,}4^\circ$};
\node[below] at (2,0) {2};\node[left] at (0,2) {2};`),
      ['Szaggatva a határok, nyíllal az elfordulás a határig. A legrövidebb szög a sarokponté.']),
  ered: [R`g:\ \tfrac23\ldots2\qquad\varphi_{\max}=16{,}9^\circ`],
});

uj({
  id: 'g6_5', tema: 7, mod: 'sz', cim: 'Doppler-frekvenciahiba gyalog és autóban',
  forras: R`TMIT gyakorlatanyag P.6.5 és ` + V0329 + R`. Szögelfordulással: \ref{e22_1}. szakasz`,
  szoveg: R`Számoljuk ki, mekkora lehet a Doppler effektus okozta frekvenciahiba a 900 MHz-es sávban operáló GSM rendszerben, ha a telefonáló jár-kel, vagy autóban utazik!`,
  ker: [R`$\Delta f$ (frekvenciahiba) gyalog és autóban`],
  sym: [['f', 'vivőfrekvencia', R`$900$\,MHz`, 'Hz', 'a'], ['v_1', 'a gyalogos sebessége', R`$1{,}5$\,m/s`, 'm/s', 'b'], ['v_2', 'az autó sebessége', R`$30$\,m/s`, 'm/s', 'c'],
    ['c', 'fénysebesség', R`$3\cdot10^8$\,m/s`, 'm/s'], ['\\lambda', 'hullámhossz', '', 'm'], ['f\'', 'az észlelt frekvencia', '', 'Hz'], ['\\Delta f', 'Doppler-eltolódás', '?', 'Hz']],
  test: elm(R`Ha szembe haladunk a hullámmal, másodpercenként $v/\lambda$-val több periódus ér el, távolodva ennyivel kevesebb. A sebességek a forrás felvett értékei.`)
    + lep('Általános képlet', R`Az észlelt és az adott frekvencia különbsége a hiba.`)
    + kep(R`f'=\ca{f}\left(1\pm\frac{v}{c}\right)\qquad\Delta f=\pm\ca{f}\frac{v}{c}=\pm\frac{v}{\lambda}`) + jegy('tétel')
    + lep('Gyalogos', R`1,5 m/s, azaz 5,4 km/h, tempós séta.`)
    + beh(R`a f 900\un{MHz}`, R`b v_1 1{,}5\un{m/s}`)
    + kep(R`\Delta f_1=\ca{9\cdot10^8}\cdot\frac{\cb{1{,}5}}{3\cdot10^8}=\res{4{,}5\un{Hz}}`) + jegy('behelyettesítés')
    + lep('Autó', R`30 m/s, azaz 108 km/h.`)
    + beh(R`a f 900\un{MHz}`, R`c v_2 30\un{m/s}`)
    + kep(R`\Delta f_2=\ca{9\cdot10^8}\cdot\frac{\cc{30}}{3\cdot10^8}=\res{90\un{Hz}}`) + jegy('behelyettesítés', 'közeledve plusz, távolodva mínusz'),
  ered: [R`\text{gyalog }\pm4{,}5\ \text{Hz}\qquad\text{autóban }\pm90\ \text{Hz}`],
});

module.exports = { G };
