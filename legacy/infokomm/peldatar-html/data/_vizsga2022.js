// A 2022. május 24-i vizsga feladatai, amelyek hiányoztak vagy más adattal szerepeltek, és a
// 2016. június 7-i CDMA feladat. CSAK az egykötetes tankönyv használja, a témakör végére kerülnek,
// hogy a korábbi szakaszszámok ne mozduljanak el. A forrás a nyomtatott feladatlap, a megoldás saját.
// Számok: Tankonyv_egyben/szamitas/elovizsgak.py
'use strict';
const R = String.raw;

const kep = t => '\\begin{center}\\adjustbox{max width=\\linewidth}{$\\displaystyle ' + t + '$}\\end{center}\n';
const jegy = (mi, megj) => '\\jegyzet{' + mi + '}{' + (megj || '') + '}\n';
const lep = (cim, sz) => '\n\\lepes{' + cim + '}\n' + sz + '\n';
const beh = (...p) => '\\behely{' + p.map(([c, s, v]) => '\\bh{\\' + c + '{' + s + '}}{\\' + c + '{' + v + '}}').join(' ') + '}\n';
const doboz = (nev, cim, t) => '\\begin{' + nev + '}' + (cim ? '[' + cim + ']' : '') + '\n' + t.trim() + '\n\\end{' + nev + '}\n';

// sym: [jel, jelentés, harmadik oszlop, egység a jegyzékhez, szín]
function feladat(o) {
  return n => {
    let t = '\n% ------------------------------------------------------------------\n';
    t += '\\section{' + n + '. feladat: ' + o.cim + '}\\label{' + o.id + '}\n\\setcounter{lepes}{0}\n';
    t += '\\begin{feladat}{' + n + '. feladat}\n' + o.szoveg.trim() + '\n\n{\\footnotesize\\sffamily Forrás: ' + o.forras + '. A feladat szövege a feladatlapról szó szerinti, a megoldás saját kidolgozás (kiegészítés). Címkék: vizsga}\n\\end{feladat}\n';
    t += '\\begin{keresunk}\n\\begin{itemize}\n' + o.ker.map(x => '\\item ' + x).join('\n') + '\n\\end{itemize}\n\\end{keresunk}\n';
    t += '\\begin{jeloles}\n\\begin{jeltabla}\n' + o.sym.map(([s, d, v, , c]) => '$' + (c ? '\\' + c + '{' + s + '}' : s) + '$ & ' + d + ' & ' + v + '\\\\').join('\n') + '\n\\end{jeltabla}\n\\end{jeloles}\n';
    return t + o.test + '\\begin{eredmeny}\n' + o.ered.map(kep).join('') + '\\end{eredmeny}\n' + (o.utana || '');
  };
}

// ---------- 1. feladat ----------
const QAMRAJZ = R`
\begin{center}\begin{tikzpicture}[toll,x=0.43cm,y=0.43cm,every node/.style={font=\scriptsize}]
\draw[tengely] (0,0) -- (17.5,0) node[right] {$I$};\draw[tengely] (0,0) -- (0,17.5) node[above] {$Q$};
\foreach \x in {2,4,...,14} {\draw[szagg] (\x,0) -- (\x,16.5);\draw[szagg] (0,\x) -- (16.5,\x);}
\foreach \x in {1,3,...,15} {\node[below] at (\x,0) {\x};\node[left] at (0,\x) {\x};}
\foreach \x in {1,3,...,15} \foreach \y in {1,3,...,15} {\draw[line width=1.2pt] (\x-0.17,\y) -- (\x+0.17,\y) (\x,\y-0.17) -- (\x,\y+0.17);}
\draw[vekony] (0,0) -- (15,15);
\draw[nyil,line width=1pt] (15,15) arc[start angle=45,end angle=48.7,radius=21.213];
\node[right] at (15.6,15.9) {$3{,}7^\circ$};
\end{tikzpicture}\end{center}`;

const E1 = {
  id: 'e22_1', cim: '256-QAM hibatűrése és Doppler-elfordulás (2022)',
  forras: '2022. május 24-i vizsga 1. feladat',
  szoveg: R`a) Hány bites szimbólumok egyidejű átvitelére képes a 256-QAM rendszer?\par
b) Mekkora lehet a 256-QAM rendszer legnagyobb erősítés- és csillapítás-hibája, ami még nem vezet hibás döntéshez?\par
c) Mekkora lehet a 256-QAM rendszer legnagyobb fázishibája, ami még nem vezet hibás döntéshez? (A konstellációs diagramon az origótól legtávolabbi pontokkal elegendő számolnia.)\par
d) Mekkora szögelfordulást okoz a konstellációs diagramon, ha az 1800 MHz-es frekvenciasávban használva a mobil-internetünket használva sétálunk 1.5 m/s sebességgel az adótorony felé? A jelzési időt tekintsük 10 \textmu{}s-nak.`,
  ker: [R`a) $n_b$ (bitek száma szimbólumonként)`, R`b) $k_{\max}$ és $k_{\min}$ (a még megengedett erősítés és csillapítás)`, R`c) $\varphi_{\max}$ (a még megengedett fázishiba)`, R`d) $\Delta\varphi$ (szögelfordulás egy jelzési idő alatt)`],
  sym: [
    ['M', 'a konstelláció pontjainak száma', '$256$', '1', 'ca'],
    ['L', 'a legkülső szint egy tengelyen', '$15$', '1', 'cb'],
    ['n_b', 'bitek száma szimbólumonként', R`\emph{keresett}, bit`, 'bit'],
    ['k', 'a csatorna amplitúdószorzója, hiba nélkül 1', '1', '1'],
    ['k_{\\max}', 'a még megengedett legnagyobb amplitúdószorzó', R`\emph{keresett}, 1`, '1'],
    ['k_{\\min}', 'a még megengedett legkisebb amplitúdószorzó', R`\emph{keresett}, 1`, '1'],
    ['\\varphi_{\\max}', 'a legnagyobb még hibátlan elforgatás', R`\emph{keresett}, $^\circ$`, '°'],
    ['f_v', 'vivőfrekvencia', R`$1800$\,MHz`, 'Hz', 'cc'],
    ['u', 'a vevő sebessége az adó felé', R`$1{,}5$\,m/s`, 'm/s', 'cd'],
    ['T', 'jelzési idő', R`$10$\,\textmu{}s`, 's', 'ce'],
    ['c', 'fénysebesség', R`$3\cdot10^8$\,m/s`, 'm/s'],
    ['\\Delta f', 'Doppler-eltolódás: a vett és az adott vivő eltérése', 'Hz', 'Hz'],
    ['\\Delta\\varphi', 'a konstelláció elfordulása egy jelzési idő alatt', R`\emph{keresett}, $^\circ$`, '°'],
  ],
  test: doboz('elmelet', 'Felhasznált elmélet', R`\textbf{Négyzetes QAM.} A szintek tengelyenként $\pm1,\pm3,\ldots,\pm L$, ahol $L=\sqrt M-1$, a döntési határok a páros számoknál vannak. A legkülső szinten kívül nincs határ.\par
\textbf{Doppler-hatás.} Ha a vevő közeledik, minden frekvenciát nagyobbnak érzékel. Az állandó frekvenciahiba időben egyenletesen növekvő fázishibát okoz, ezért a konstelláció forog.`)
    + lep('a) Bitek száma', R`Egy szimbólum a pontok számának kettes alapú logaritmusa szerinti bitet visz.`)
    + beh(['ca', 'M', '256'])
    + kep(R`n_b=\ld\ca{M}=\ld\ca{256}=\res{8\ \text{bit}}`) + jegy('definíció', '$2^8=256$')
    + lep('b) A szintek és a határok', R`A 256 pont $16\times16$-os rácsot alkot.`)
    + beh(['ca', 'M', '256'])
    + kep(R`\cb{L}=\sqrt{\ca{256}}-1=\cb{15}`) + jegy('számérték', 'szintek 1, 3, \\ldots, 15, határok 2, 4, \\ldots, 14')
    + lep('b) Csillapítás', R`A legkülső szint esik le először a belső határára, mert ahhoz van arányosan a legközelebb.`)
    + beh(['cb', 'L', '15'])
    + kep(R`k\,\cb{L}>\cb{L}-1\ \Rightarrow\ k_{\min}=\frac{14}{\cb{15}}=0{,}933`) + jegy('behelyettesítés', '6,7\\% csökkenés, azaz 0,60 dB')
    + lep('b) Erősítés', R`A 15-ös szinten kívül nincs határ, azt akármennyire lehet növelni. A 13-as szint lépi át először a fölötte lévő 14-es határt.`)
    + kep(R`13\,k<14\ \Rightarrow\ k_{\max}=\frac{14}{13}=1{,}077`) + jegy('számérték', '7,7\\% növekedés, azaz 0,64 dB')
    + lep('c) Fázishiba a sarokpontnál', R`A $(15,15)$ pont szöge $45^\circ$, távolsága $15\sqrt2$. Elforgatva az egyik koordinátájának a 14-es határ felett kell maradnia.`)
    + beh(['cb', 'L', '15'])
    + kep(R`\cos(45^\circ+\varphi_{\max})=\frac{\cb{L}-1}{\cb{L}\sqrt2}=\frac{14}{\cb{15}\sqrt2}=0{,}660`) + jegy('geometria', 'derékszögű háromszög')
    + kep(R`45^\circ+\varphi_{\max}=48{,}7^\circ\ \Rightarrow\ \res{\varphi_{\max}=3{,}7^\circ}`) + jegy('számérték', 'mindkét irányban ennyi')
    + lep('d) Doppler-eltolódás', R`Közeledünk, ezért a vett vivő nagyobb frekvenciájú.`)
    + beh(['cc', 'f_v', R`1800\un{MHz}`], ['cd', 'u', R`1{,}5\un{m/s}`])
    + kep(R`\Delta f=\cc{f_v}\frac{\cd{u}}{c}=\cc{1{,}8\cdot10^9}\cdot\frac{\cd{1{,}5}}{3\cdot10^8}=9\un{Hz}`) + jegy('tétel', 'ugyanez $u/\\lambda$')
    + lep('d) Szögelfordulás', R`Egy periódus $360^\circ$, a jelzési idő alatt pedig $\Delta f\,T$ periódusnyi eltérés gyűlik össze.`)
    + beh(['ce', 'T', R`10\ \mu\mathrm{s}`])
    + kep(R`\Delta\varphi=360^\circ\,\Delta f\,\ce{T}=360^\circ\cdot9\cdot\ce{10^{-5}}=\res{0{,}0324^\circ}`) + jegy('behelyettesítés', '$5{,}65\\cdot10^{-4}$ rad, pozitív (óramutatóval ellentétes) irányban')
    + doboz('rajz', '', R`\textbf{A 256-QAM első síknegyede}\par` + QAMRAJZ + R`
\begin{itemize}
\item Keresztek a pontok, szaggatva a döntési határok. A teljes ábra ennek négyszeres tükörképe.
\item A nyíl a sarokpont legnagyobb megengedett elfordulása, a végén épp eléri a 14-es határt.
\end{itemize}`)
    + doboz('figyelem', 'Figyelem', R`Az elfordulás halmozódik. Korrekció nélkül $3{,}7/0{,}0324\approx114$ jelzési idő, vagyis kb. 1,14 ms alatt átlépné a fázistűrést, ezért kell vivőkövetés.`),
  ered: [R`\text{a) 8 bit}\qquad\text{b) erősítés }+7{,}7\%,\ \text{csillapítás }-6{,}7\%`, R`\text{c) }\pm3{,}7^\circ\qquad\text{d) }0{,}0324^\circ\ \text{jelzési időnként}`],
};

// ---------- 4. feladat ----------
const PMRAJZ = R`
\begin{center}\begin{tikzpicture}\begin{axis}[tollplot,width=13cm,height=5.2cm,xmin=0,xmax=0.54,ymin=-14,ymax=14,xtick={0.125,0.25,0.375,0.5},xticklabels={$0{,}125$,$0{,}25$,$0{,}375$,$0{,}5$},ytick={-12,-6,6,12},xlabel={$t$ [ms]}]
\addplot[domain=0:0.5,samples=100] {6*cos(720*x+45)};
\addplot[szagg,domain=0:0.5,samples=100] {-12*sin(720*x+45)};
\node[font=\footnotesize] at (axis cs:0.05,7.8) {$\varphi$ [rad]};
\node[font=\footnotesize] at (axis cs:0.45,10.5) {$\Delta f$ [kHz]};
\end{axis}\end{tikzpicture}\end{center}`;

const E4 = {
  id: 'e22_4', cim: 'PM-jel: fázisfüggvény, löket, sávszélesség (2022)',
  forras: '2022. május 24-i vizsga 4. feladat',
  szoveg: R`Adott egy szinuszos moduláló jel:
\[s_{mod}(t)=4^{[V]}\cos(4\pi\cdot t^{[ms]}+\pi/4^{[rad]})\]
melynek segítségével előállítunk egy fázismodulált jelet. A modulált jel amplitúdója 8V, fázislökete 6 rad. A modulátor kimenetének időfüggvénye:
\[s_{PM}(t)=U_V\cos(500\pi\cdot t^{[ms]}+\pi/4^{[rad]}+\varphi(t))\]
a) Adja meg a $\varphi(t)$ időfüggvényt!\par
b) Becsülje meg a modulált jel sávszélességét.\par
c) Határozza meg a modulált jel frekvencia-löketét.\par
d) Hányszorosára nő a modulált jel frekvencialökete, ha a moduláló jel frekvenciája a másfélszeresére nő?`,
  ker: [R`a) $\varphi(t)$ (a moduláció okozta fáziseltérés)`, R`b) $B_v$ (a modulált jel sávszélessége)`, R`c) $f_D$ (frekvencialöket)`, R`d) $f_D'/f_D$ (a löket változása)`],
  sym: [
    ['U_m', 'a moduláló jel amplitúdója', R`$4$\,V`, 'V', 'ca'],
    ['U_V', 'a modulált jel amplitúdója', R`$8$\,V`, 'V', 'cb'],
    ['\\Phi_D', 'fázislöket', R`$6$\,rad`, 'rad', 'cc'],
    ['f_m', 'a moduláló jel frekvenciája', R`$2$\,kHz`, 'Hz', 'cd'],
    ['s_{mod}(t)', 'a moduláló jel időfüggvénye', 'V', 'V'],
    ['k_p', 'a fázismodulátor érzékenysége', 'rad/V', 'rad/V'],
    ['\\varphi(t)', 'a moduláció okozta fáziseltérés', R`\emph{keresett}, rad`, 'rad'],
    ['\\Delta f', 'a pillanatnyi frekvencia eltérése a vivőtől', 'kHz', 'Hz'],
    ['f_v', 'vivőfrekvencia', R`$250$\,kHz`, 'Hz'],
    ['f_D', 'frekvencialöket', R`\emph{keresett}, kHz`, 'Hz'],
    ['B_v', 'a modulált jel sávszélessége', R`\emph{keresett}, kHz`, 'Hz'],
    ['f_m\'', 'a megnövelt moduláló frekvencia', 'kHz', 'Hz'],
    ['f_D\'', 'a frekvencialöket a megnövelt moduláló frekvencián', 'kHz', 'Hz'],
    ['t', 'idő, a képletekben ms-ban', 'ms', 's'],
  ],
  test: doboz('elmelet', 'Felhasznált elmélet', R`\textbf{PM.} A fáziseltérés magával a moduláló jellel arányos: $\varphi(t)=k_p\,s_{mod}(t)$.\par
\textbf{Pillanatnyi frekvencia.} A teljes fázis deriváltja osztva $2\pi$-vel. Ha $t$ ms-ban van, az eredmény kHz.`)
    + lep('a) A fázisfüggvény', R`PM-nél a moduláló jel alakja változatlanul kerül a fázisba, csak a csúcsértéke lesz 4 V helyett 6 rad.`)
    + beh(['cc', R`\Phi_D`, R`6\un{rad}`], ['ca', 'U_m', R`4\un{V}`])
    + kep(R`k_p=\frac{\cc{\Phi_D}}{\ca{U_m}}=\frac{\cc{6}}{\ca{4}}=1{,}5\un{rad/V}`) + jegy('definíció')
    + kep(R`\res{\varphi(t)=\cc{6}\cos\left(4\pi t+\frac{\pi}{4}\right)\un{rad}}`) + jegy('behelyettesítés', 'a moduláló jel kezdőfázisa is öröklődik')
    + kep(R`s_{PM}(t)=\cb{8}\cos\left(500\pi t+\frac{\pi}{4}+\cc{6}\cos\left(4\pi t+\frac{\pi}{4}\right)\right)\un{V}`) + jegy('behelyettesítés', '$f_v=500\\pi/2\\pi=250$ kHz')
    + lep('A moduláló frekvencia', R`A $t$ együtthatóját osztjuk $2\pi$-vel.`)
    + kep(R`\cd{f_m}=\frac{4\pi}{2\pi}=\cd{2\un{kHz}}`) + jegy('átalakítás')
    + lep('c) Frekvencialöket', R`A b) részhez is kell, ezért előre vesszük. A fázis deriváltja adja a pillanatnyi frekvencia eltérését.`)
    + beh(['cc', R`\Phi_D`, '6'], ['cd', 'f_m', R`2\un{kHz}`])
    + kep(R`\Delta f(t)=\frac{1}{2\pi}\frac{d\varphi}{dt}=-12\sin\left(4\pi t+\frac{\pi}{4}\right)\un{kHz}`) + jegy('deriválás', 'a koszinusz deriváltja mínusz szinusz')
    + kep(R`f_D=\max|\Delta f|=\cc{\Phi_D}\cd{f_m}=\cc{6}\cdot\cd{2}=\res{12\un{kHz}}`) + jegy('behelyettesítés')
    + lep('b) Sávszélesség', R`Szinuszos modulációnál a Carson-szabály jó becslés.`)
    + beh(['cd', 'f_m', R`2\un{kHz}`])
    + kep(R`B_v\approx2(f_D+\cd{f_m})=2(12+\cd{2})=\res{28\un{kHz}}`) + jegy('tétel', 'Carson')
    + lep('d) Másfélszeres moduláló frekvencia', R`PM-nél a fázislöketet csak a moduláló jel amplitúdója szabja meg, ezért 6 rad marad. A frekvencialöket így a frekvenciával együtt nő.`)
    + beh(['cc', R`\Phi_D`, '6'])
    + kep(R`f_m'=1{,}5\cdot\cd{2}=3\un{kHz}\qquad f_D'=\cc{6}\cdot3=18\un{kHz}\qquad\res{\frac{f_D'}{f_D}=1{,}5}`) + jegy('számérték', 'az új sáv $2(18+3)=42$ kHz')
    + doboz('rajz', '', R`\textbf{A fáziseltérés és a frekvenciaeltérés egy moduláló periódusban}\par` + PMRAJZ + R`
\begin{itemize}
\item Folytonosan $\varphi(t)$, szaggatva $\Delta f(t)$. A frekvenciaeltérés ott a legnagyobb, ahol a fázis a legmeredekebben nő.
\end{itemize}`)
    + doboz('figyelem', 'FM-nél fordítva volna', R`FM-nél a frekvencialöketet szabja meg a moduláló amplitúdó. Ott a d) kérdésre a válasz az, hogy $f_D$ nem változik, $\Phi_D$ pedig $2/3$-szorosára csökken.`),
  ered: [R`\text{a) }\varphi(t)=6\cos(4\pi t+\pi/4)\ \text{rad}\qquad\text{b) }B_v\approx28\ \text{kHz}`, R`\text{c) }f_D=12\ \text{kHz}\qquad\text{d) }1{,}5\text{-szeresére}`],
};

// ---------- 5. feladat ----------
const MPXRAJZ = R`
\begin{center}\begin{tikzpicture}[toll,x=0.19cm,y=1.5cm,every node/.style={font=\scriptsize}]
\draw[tengely] (0,0) -- (64,0) node[right] {$f$ [kHz]};\draw[tengely] (0,0) -- (0,1.4);
\draw[line width=1pt] (0.3,0) -- (0.3,0.9) -- (15,0.9) -- (15,0);
\node at (7.6,0.5) {$M=L+R$};
\draw[line width=1.2pt] (19,0) -- (19,1.15) node[above] {pilot};
\draw[line width=1pt] (23,0) -- (23,0.75) -- (53,0.75) -- (53,0);
\draw[szagg] (38,0) -- (38,1) node[above] {elnyomott segédvivő};
\node[fill=white,inner sep=1pt] at (30.5,0.4) {$S=L-R$};\node at (45.5,0.4) {$S=L-R$};
\draw[line width=1pt] (57,0) -- (57,0.5) node[above] {RDS};
\foreach \x in {0,15,19,23,38,53,57} \node[below] at (\x,0) {\x};
\end{tikzpicture}\end{center}`;

const E5 = {
  id: 'e22_5', cim: 'Mezőkovácsháza 88,3 MHz-en és FM-sztereó (2022)',
  forras: R`2022. május 24-i vizsga 5. feladat. A 83,3 MHz-es, más részkérdésű változat: \ref{ai3_02}. szakasz`,
  szoveg: R`Mezőkovácsházán a gabonatárolónál elhelyezett rádióadó 96 méterrel a tengerszint felett üzemel. Maga az adótorony 40 méter magasan van. A Kossuth Rádió adását sugározza, 88,3 MHz-es vivőfrekvencián, frekvenciamoduláció segítségével. A 650 méterre lévő művelődési ház előtt, egy 1 méter magas asztalon elhelyezett szuperheterodin vevőkészülékünk középfrekvenciája $F_{KF}=10.7$ \textit{MHz}.\par
a) Felső keverést alkalmazva hová kell hangolni a vevő helyi oszcillátorát a tényszerű információk befogadásához?\par
b) Vajon a vevőkészülék elhelyezkedése a kétutas terjedés interferencia zónáján (az adótól legtávolabbi lokális térerősség-maximumon) túl van? (Válaszát itt is indokolja, mint mindig!)\par
c) Rajzolja fel az FM sztereó alapsávi, frekvenciatartományi képét!\par
d) Mi a szerepe ebben az FM sztereó alapsávi jelben a „pilotjelnek”? Mire használjuk?\par
e) Miért halljuk monó vevőkészülékünkkel mindkét (bal és jobb) csatorna jelét?`,
  ker: [R`a) $f_\mathrm{osc}$ (az oszcillátor frekvenciája)`, R`b) $r_0$ (a zónahatár), és hogy a vevő túl van-e rajta`, 'c) az alapsávi spektrum rajza', 'd) a pilotjel szerepe', 'e) miért szól monóban mindkét csatorna'],
  sym: [
    ['f_v', 'vivőfrekvencia', R`$88{,}3$\,MHz`, 'Hz', 'ca'],
    ['F_{KF}', 'középfrekvencia', R`$10{,}7$\,MHz`, 'Hz', 'cb'],
    ['h_T', 'az adóantenna magassága a talaj felett', R`$40$\,m`, 'm', 'cc'],
    ['h_R', 'a vevőantenna magassága a talaj felett', R`$1$\,m`, 'm', 'cd'],
    ['r', 'az adó és a vevő távolsága', R`$650$\,m`, 'm', 'ce'],
    ['f_\\mathrm{osc}', 'az oszcillátor frekvenciája', R`\emph{keresett}, MHz`, 'Hz'],
    ['\\lambda', 'hullámhossz', 'm', 'm'],
    ['c', 'fénysebesség', R`$3\cdot10^8$\,m/s`, 'm/s'],
    ['r_0', 'az interferenciazóna határa', R`\emph{keresett}, m`, 'm'],
    ['L', 'a bal csatorna jele', 'V', 'V'], ['R', 'a jobb csatorna jele', 'V', 'V'],
    ['M', 'összegjel, $L+R$', 'V', 'V'], ['S', 'különbségi jel, $L-R$', 'V', 'V'],
  ],
  test: doboz('elmelet', 'Miért így? Egyszerűen', R`\textbf{A 96 m felesleges adat.} A kétutas modellben a visszaverő talaj feletti magasság számít. Sík vidéket feltételezünk, ezért az adó magassága 40 m.`)
    + lep('a) Felső keverés', R`Az oszcillátor a középfrekvenciával a vett vivő fölött jár.`)
    + beh(['ca', 'f_v', R`88{,}3\un{MHz}`], ['cb', 'F_{KF}', R`10{,}7\un{MHz}`])
    + kep(R`f_\mathrm{osc}=\ca{f_v}+\cb{F_{KF}}=\ca{88{,}3}+\cb{10{,}7}=\res{99\un{MHz}}`) + jegy('behelyettesítés')
    + lep('b) Hullámhossz', R`A zónahatárhoz kell a hullámhossz.`)
    + beh(['ca', 'f_v', R`88{,}3\un{MHz}`])
    + kep(R`\lambda=\frac{c}{\ca{f_v}}=\frac{3\cdot10^8}{\ca{88{,}3\cdot10^6}}=3{,}40\un{m}`) + jegy('behelyettesítés')
    + lep('b) A zóna határa', R`Az utolsó maximum ott van, ahol a kétutas képlet szinuszának argumentuma utoljára $\pi/2$.`)
    + beh(['cc', 'h_T', R`40\un{m}`], ['cd', 'h_R', R`1\un{m}`])
    + kep(R`\frac{2\pi\cc{h_T}\cd{h_R}}{\lambda r_0}=\frac{\pi}{2}\ \Rightarrow\ r_0=\frac{4\cc{h_T}\cd{h_R}}{\lambda}=\frac{4\cdot\cc{40}\cdot\cd{1}}{3{,}40}=47{,}1\un{m}`) + jegy('átalakítás')
    + beh(['ce', 'r', R`650\un{m}`])
    + kep(R`\ce{650\un{m}}>47{,}1\un{m}\ \Rightarrow\ \res{\text{túl van a zónán}}`) + jegy('ellenőrzés', 'a távoli zónában a térerősség már monoton csökken')
    + lep('c) Az alapsávi spektrum', R`Az FM-modulátor bemenetén álló multiplex jelet rajzoljuk: összegjel, pilot és a 38 kHz köré tolt különbségi jel. Az RDS nem része a sztereó átvitelnek, de ugyanebben a jelben utazik.`)
    + doboz('rajz', '', R`\textbf{FM-sztereó multiplex jel}\par` + MPXRAJZ + R`
\begin{itemize}
\item $M$ 50 Hz és 15 kHz között, a pilot egyetlen vonal 19 kHz-en, $S$ két oldalsávja 23 és 53 kHz között, RDS 57 kHz-en.
\end{itemize}`)
    + lep('d) A pilotjel szerepe', R`Az $S$ vivő nélküli AM-DSB, ezért csak fázishelyes 38 kHz-es vivővel demodulálható. A vevő a 19 kHz-es pilotot kiszűri és megkétszerezi. A pilot azért könnyen szűrhető, mert 15 és 23 kHz között üres résben áll. A jelenléte egyben jelzi, hogy az adás sztereó.`)
    + kep(R`2\cdot19\un{kHz}=\res{38\un{kHz}}`) + jegy('számérték', 'frekvencia és fázis is helyes')
    + lep('e) Monó vevő', R`A monó vevő hangfrekvenciás aluláteresztője csak a 15 kHz alatti $M$ jelet engedi a hangszóróra, abban pedig mindkét csatorna benne van. A pilot és az $S$ kiesik. Ezért visszafelé kompatibilis a rendszer.`)
    + kep(R`\res{M=L+R}`) + jegy('definíció'),
  ered: [R`\text{a) }99\ \text{MHz}\qquad\text{b) }r_0=47{,}1\ \text{m},\ \text{túl van rajta}`, R`\text{c) rajz}\qquad\text{d) a 38 kHz előállítása}\qquad\text{e) a monó vevő }L+R\text{-t hall}`],
};

// ---------- 6. d) és 2016: CDMA ----------
const OSSZEG = [0, -2, 0, 2, 2, 0, -2, 0, 0, 2, 0, -2, -2, 0, 2, 0, 2, 0, -2, 0, 0, -2];
const KOD = OSSZEG.map((_, i) => (i % 4 < 2 ? 1 : -1));
const SZORZAT = OSSZEG.map((v, i) => v * KOD[i] || 0);
const BITEK = [-1, 1, 1, -1, 1, -1];
const FORRAS = OSSZEG.map((_, i) => BITEK[Math.floor(i / 4)]);
const ADO = FORRAS.map((v, i) => v * KOD[i]);
function idoabra(sorok) {
  let o = '\\begin{center}\\begin{tikzpicture}[toll,x=0.5cm,y=1cm,every node/.style={font=\\scriptsize}]\n', y = 0;
  for (const [nev, v, A] of sorok) {
    const e = A > 1 ? 0.3 : 0.28, fel = A * e;
    y -= fel;
    for (let a = -A; a <= A; a++) if (a === 0 || Math.abs(a) === A) o += '\\draw[black!45,line width=0.25pt] (0,' + (y + a * e).toFixed(2) + ') -- (22,' + (y + a * e).toFixed(2) + ');\\node[left] at (0,' + (y + a * e).toFixed(2) + ') {$' + a + '$};\n';
    o += '\\node[anchor=east] at (-1.4,' + y.toFixed(2) + ') {' + nev + '};\n';
    if (v) {
      const p = [];
      v.forEach((w, i) => p.push('(' + i + ',' + (y + w * e).toFixed(2) + ')', '(' + (i + 1) + ',' + (y + w * e).toFixed(2) + ')'));
      o += '\\draw[line width=1.1pt] ' + p.join(' -- ') + ';\n';
    }
    y -= fel + 0.3;
  }
  for (let i = 0; i <= 20; i += 4) o += '\\draw[szagg] (' + i + ',0.15) -- (' + i + ',' + (y + 0.4).toFixed(2) + ');\n';
  for (let i = 0; i < 5; i++) o += '\\node[above] at (' + (4 * i + 2) + ',0.12) {' + (i + 1) + '. bit};\n';
  return o + '\\node[above] at (21,0.12) {6.};\n\\end{tikzpicture}\\end{center}';
}
const tablazat = (() => {
  let o = '\\begin{center}{\\small\\renewcommand{\\arraystretch}{1.25}\\begin{tabular}{@{}cllrc@{}}\\toprule\nbit & összeg, negyed bitenként & szorzat a kóddal & $Z$ & döntés\\\\\\midrule\n';
  for (let b = 0; b < 5; b++) {
    const a = OSSZEG.slice(4 * b, 4 * b + 4), s = SZORZAT.slice(4 * b, 4 * b + 4), z = s.reduce((p, q) => p + q, 0);
    o += (b + 1) + '. & $' + a.join(';\\ ') + '$ & $' + s.join(';\\ ') + '$ & $' + (z > 0 ? '+' : '') + z + '$ & $' + (z > 0 ? '+1' : '-1') + '$\\\\\n';
  }
  return o + '6. (csonka) & $0;\\ -2$ & $0;\\ -2$ & $-2$ & $-1$\\\\\n\\bottomrule\\end{tabular}}\\end{center}\n';
})();

const E6 = {
  id: 'e22_6d', cim: 'CDMA: szórás és visszaállítás (2022, 2016)',
  forras: R`2022. május 24-i vizsga 6. d) és 2016. június 7-i vizsga 6. feladat, ALL-IN 29. oldal $\cdot$ ai2016\_06\_07\_6. Az ábrák újrarajzolva`,
  szoveg: R`\textit{2022. május 24., 6. d):} A CDMA-t 3G rendszerekben alkalmazzák kiterjedten. Az alábbi egyszerű ábrán a legfelső jel két adó jelének összege.\par
- A vevő „szórókód1”-ének alkalmazásával milyen (logikai/aritmetikai) művelettel jutunk a „vett jel1”-hez?\par
- Ebből hogyan alakul ki a legalsó sorban látható „jel1”? (Rajzolhat, akár az ábrába is. Halványan látszik is; nem a halvány vonalak megerősítése a megoldás, hanem annak a magyarázata.)
` + idoabra([['összeg', OSSZEG, 2], ['szórókód1', KOD, 1]]) + R`
\textit{2016. június 7., 6.:} Az alábbi jelet kódosztásos többszörös csatorna-hozzáféréssel (CDMA) szeretnénk adni.\par
a) Állítsa elő a forrásjel és a szórókód segítségével ennek az adónak a kimeneti jelét! (1 pont)\par
b) A vevőnél megjelenő összetett jelből a szórókód segítségével dekódolja a vett jelet! (2 pont)
` + idoabra([['forrásjel', FORRAS, 1], ['szórókód', KOD, 1]]) + R`
A 2016-os b) rész összetett jele és szórókódja azonos a 2022-es ábráéval. Az eredeti ábrák eleji csonka szeletet elhagytuk.`,
  ker: ['2022, első kérdés: a művelet, amellyel a vett jel előáll', '2022, második kérdés és 2016 b): a visszaállított bitek és az előállításuk módja', '2016 a): az adó kimeneti jele'],
  sym: [
    ['c_1', 'a szórókód, bitenként $+1,+1,-1,-1$ negyed bites bontásban', '1', '1', 'ca'],
    ['y', 'a vevőre jutó összegzett jel', '1', '1', 'cb'],
    ['b', 'a forrásjel bitje, $\\pm1$', '1', '1', 'cc'],
    ['x_1', 'az 1. adó kimeneti jele', R`\emph{keresett}, 1`, '1'],
    ['w', 'a vett jel1: az összeg és a kód szorzata', R`\emph{keresett}, 1`, '1'],
    ['Z', 'a szorzat összege egy bitidő alatt', '1', '1'],
    ['\\hat b', 'a visszaállított bit', R`\emph{keresett}, 1`, '1'],
    ['c_2', 'a másik adó szórókódja', '1', '1'],
    ['b_2', 'a másik adó bitje', '1', '1'],
    ['i', 'a negyed bites szelet sorszáma', '1', '1'],
  ],
  test: doboz('elmelet', 'Felhasznált elmélet', R`\textbf{CDMA.} Minden adó ugyanabban az időben és sávban ad, de mindegyik a saját szórókódjával szorozza a bitjeit. A kód egy elemi szakasza a chip, itt egy bit két chip, a rács pedig fél chipenként osztott.\par
\textbf{Ortogonális kódok.} Két kód szorzatának összege egy bitidőre nulla. A vevő ezért a saját kódjával szorozva és összegezve csak a saját adóját látja.`)
    + lep('2016 a) Az adó kimenete', R`Pillanatonként összeszorozzuk a forrásjelet és a kódot. Logikai 0 és 1 értékekkel ugyanez a kizáró vagy tagadása.`)
    + kep(R`x_1=\cc{b}\cdot\ca{c_1}\qquad\cc{+1}\to(+,+,-,-)\qquad\cc{-1}\to(-,-,+,+)`) + jegy('definíció', 'az 1-es bit a kódot adja, a $-1$ az ellentettjét')
    + lep('2022 első kérdés: a művelet', R`Az összegzett jel többszintű, ezért a vevőben aritmetikai szorzás kell, kétértékű logikai művelet itt nem elég.`)
    + beh(['cb', 'y', R`0,\ \pm2`], ['ca', 'c_1', R`\pm1`])
    + kep(R`\res{w=\cb{y}\cdot\ca{c_1}}`) + jegy('definíció', 'szeletenként')
    + lep('2022 második kérdés, 2016 b): összegzés és döntés', R`A szorzatot bitidőnként összegezzük (folytonos jelnél integráljuk vagy aluláteresztővel átlagoljuk), majd az előjel dönt.`)
    + kep(R`Z=\sum_{i=1}^{4}\cb{y_i}\,\ca{c_{1,i}}\qquad\hat b=\begin{cases}+1,&Z>0\\-1,&Z<0\end{cases}`) + jegy('tétel', 'korrelációs vevő')
    + tablazat
    + kep(R`\res{\hat b=-1,\,+1,\,+1,\,-1,\,+1,\,(-1)}`) + jegy('számérték', 'egyezik a 2016-os forrásjellel')
    + lep('Miért tűnik el a másik adó?', R`Ha az összegből kivonjuk az első adó jelét, minden bitben ugyanaz a minta marad vagy az ellentettje. Ez a második adó kódja, és merőleges az elsőre.`)
    + kep(R`\cb{y}-\cc{b}\,\ca{c_1}=b_2c_2,\quad c_2=(+,-,-,+),\qquad\sum_{i=1}^{4}\ca{c_{1,i}}c_{2,i}=1-1+1-1=0`) + jegy('ellenőrzés', '$b_2=+1,+1,-1,-1,+1$')
    + doboz('rajz', '', R`\textbf{Az adó és a vevő jelei}\par` + idoabra([['adó kimenete', ADO, 1], ['vett jel1', SZORZAT, 2], ['jel1', FORRAS, 1]]) + R`
\begin{itemize}
\item Függőleges szaggatott vonalakkal előbb a bithatárokat jelöld, mindegyik bit négy rácsköz.
\item A vett jel1 még ingadozik, csak a bitenkénti összeg előjele adja a jel1-et.
\end{itemize}`)
    + doboz('figyelem', 'Figyelem', R`Nem szabad szeletenként dönteni: a vett jel1 sok helyen 0. A 6. bitből csak a fele látszik, ezért ott a döntés csak az ábrázolt szakaszra vonatkozik.`),
  ered: [R`\text{művelet: }w=y\cdot c_1,\ \text{majd összegzés bitidőre és előjel}`, R`\text{jel1: }-1,\,+1,\,+1,\,-1,\,+1,\,(-1)\qquad\text{adó: }x_1=b\cdot c_1`],
};

// témakör sorszáma (1-től) → új feladatok
const UJ = {};
for (const [tema, e] of [[4, E5], [5, E4], [7, E1], [10, E6]]) (UJ[tema] = UJ[tema] || []).push({ id: e.id, tex: feladat(e), sym: e.sym });
module.exports = { UJ };
