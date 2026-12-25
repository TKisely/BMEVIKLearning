// A 2020.05.26-i elővizsga javításai, a 2022.05.24-i vizsgával közös feladatok forrássorai.
// CSAK az egykötetes tankönyv használja (build_konyv.js), a gyűjteményenkénti kötetek nem.
// A csere a már előállított LaTeX szövegen történik. Minden minta pontosan egyszer illeszkedhet,
// különben a generálás hibával leáll, így egy későbbi adatmódosítás nem veszhet el csendben.
// A feladatszövegek a 2020-as Moodle-lapról szó szerintiek (az idézetekre a nyelvi szabályok nem vonatkoznak).
// Számok és lefedettség: Tankonyv_egyben/szamitas/elovizsgak.py
'use strict';
const R = String.raw;

function cs(tex, mit, mire, id) {
  const n = tex.split(mit).length - 1;
  if (n !== 1) throw new Error(id + ': ' + n + ' találat erre: ' + mit.slice(0, 90));
  return tex.replace(mit, () => mire);
}
function kozte(tex, eleje, vege, mire, id) {
  const a = tex.indexOf(eleje), b = tex.indexOf(vege, a + eleje.length);
  if (a < 0 || b < 0 || tex.indexOf(eleje, a + 1) >= 0) throw new Error(id + ': nincs egyértelmű szakasz: ' + eleje);
  return tex.slice(0, a) + eleje + mire + tex.slice(b);
}
const forrasJel = '\n\n{\\footnotesize\\sffamily Forrás:';
function szoveg(tex, n, uj, id) {
  let t = kozte(tex, '\\begin{feladat}{' + n + '. feladat}\n', forrasJel, uj.trim(), id);
  return cs(t, 'A feladat szövege az átirat alapján szerkesztett, nem szó szerinti', 'A feladat szövege a 2020. május 26-i elővizsgából szó szerinti', id);
}
const keres = (tex, lista, id) => kozte(tex, '\\begin{keresunk}\n\\begin{itemize}\n', '\n\\end{itemize}\n\\end{keresunk}', lista.map(x => '\\item ' + x).join('\n'), id);
const is2022 = (tex, q, id) => cs(tex, '{\\footnotesize\\sffamily Forrás: ', '{\\footnotesize\\sffamily Forrás: 2022. május 24-i vizsga ' + q + '. feladat és ', id);

// ---------- rajzok ----------
const ELEMI = R`
\begin{center}\begin{tikzpicture}[toll,x=1.8cm,y=1.3cm]
\draw[tengely] (-0.8,0) -- (2.8,0) node[right] {$t$};\draw[tengely] (0,0) -- (0,1.7) node[right] {$h(t)$};
\draw[line width=1.2pt] (-0.7,0) -- (0,0) (0,1.25) -- (1,1.25) (1,0.45) -- (2,0.45) (2,0) -- (2.6,0);
\draw[szagg] (0,0.45) -- (1,0.45);
\node[left] at (0,1.25) {1,25};\node[left] at (0,0.45) {0,45};
\node[below] at (1,0) {$T$};\node[below] at (2,0) {$2T$};
\end{tikzpicture}\end{center}`;

const HALOZAT = (() => {
  const be = [['AuC', 0, 3], ['HLR', 1.75, 2.7], ['FNR', 3.5, 3], ['EIR', 0, 2.2], ['GMSC', 3.5, 1.7], ['VLR', 0, 0.85], ['MSC', 1.75, 0.85], ['SMSC', 3.5, 0.85], ['BSC', 0, 0], ['BTS', 1.75, 0], ['MS-A', 3.5, 0]];
  let o = '\\begin{center}\\begin{tikzpicture}[toll,every node/.style={font=\\footnotesize}]\n';
  for (const [g, x0, ir, ms] of [['\\alpha', 0, 1, '1'], ['\\beta', 9.6, -1, '2']]) {
    for (const [s, x, y] of be) {
      const nev = s === 'HLR' ? 'HLR$_{' + g + '}$' : s === 'MS-A' ? s + ms : s;
      o += '\\node[' + (s === 'MS-A' ? '' : 'draw,minimum width=1.35cm,minimum height=' + (s === 'HLR' ? '0.8cm,line width=1.2pt' : '0.45cm')) + '] at (' + (x0 + ir * x).toFixed(2) + ',' + y + ') {' + nev + '};\n';
    }
    o += '\\node at (' + (x0 + ir * 2.6).toFixed(2) + ',-0.75) {$' + g + '$-hálózat};\n';
  }
  return o + '\\draw[szagg] (4.8,-0.8) -- (4.8,3.4);\n\\end{tikzpicture}\\end{center}';
})();

// Cellakontúr vékonyan, klaszterkontúr vastagon, kitöltés nélkül
const KLASZTER = (() => {
  const s = 0.68, off = [[0, 0], [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const kozep = (q, r) => [s * Math.sqrt(3) * (q + r / 2), -s * 1.5 * r];
  const p = v => '(' + v.map(x => (Math.abs(x) < 5e-4 ? 0 : x).toFixed(3)).join(',') + ')';
  let o = '\\begin{center}\\begin{tikzpicture}[toll]\n';
  for (const [q0, r0] of [[0, 0], [2, 1], [-1, 3]]) {
    const el = new Map();
    off.forEach(([dq, dr], i) => {
      const [cx, cy] = kozep(q0 + dq, r0 + dr);
      const v = [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 180 * (30 + 60 * k); return p([cx + s * Math.cos(a), cy + s * Math.sin(a)]); });
      o += '\\draw[vekony] ' + v.join(' -- ') + ' -- cycle;\\node at ' + p([cx, cy]) + ' {' + (i + 1) + '};\n';
      v.forEach((a, k) => { const b = v[(k + 1) % 6], key = [a, b].sort().join('|'); el.set(key, el.has(key) ? null : [a, b]); });
    });
    for (const e of el.values()) if (e) o += '\\draw[line width=1.5pt] ' + e[0] + ' -- ' + e[1] + ';\n';
  }
  return o + '\\end{tikzpicture}\\end{center}';
})();

const SZEM = (() => {
  let o = '\\begin{center}\\begin{tikzpicture}[toll,x=1cm,y=0.68cm,every node/.style={font=\\scriptsize}]\n';
  o += '\\draw[tengely] (0,0) -- (6.9,0) node[right] {$t$};\\draw[tengely] (0,-5.6) -- (0,5.8) node[above] {$x$};\n';
  [-3, -1, 1, 3].forEach((d, i) => {
    const v = [-3, -1, 1, 3].map(e => Math.round((1.25 * d + 0.45 * e) * 100) / 100);
    for (const y of v) o += '\\draw[line width=0.8pt] (0,' + y + ') -- (6,' + y + ');\\node[left] at (' + (i % 2 ? -0.95 : 0) + ',' + y + ') {' + (y < 0 ? '$-$' : '') + String(Math.abs(y)).replace('.', ',') + '};\n';
    const x = i % 2 ? 7.9 : 7.2;
    o += '\\draw[decorate,decoration={brace,mirror,amplitude=3pt}] (' + x + ',' + v[0] + ') -- (' + x + ',' + v[3] + ') node[midway,right=4pt] {$d_k=' + (d > 0 ? '+' : '') + d + '$};\n';
  });
  for (const y of [-2.5, 2.5]) o += '\\draw[szagg] (0,' + y + ') -- (6.7,' + y + ');\n';
  o += '\\draw[vekony] (6,-5.1) -- (6,5.1);\\draw[szagg] (4.5,-5.5) -- (4.5,5.5);\n';
  o += '\\node[below] at (4.5,-5.5) {$T_0=3T/4$};\\node[below] at (6,-5.5) {$T$};\\node[below] at (0,-5.6) {$0$};\n';
  return o + '\\end{tikzpicture}\\end{center}';
})();

const AMRAJZ = R`
\begin{rajz}
\textbf{a) Időfüggvény, 50 \textmu{}s (kiegészítés)}\par
\begin{center}\begin{tikzpicture}\begin{axis}[tollplot,width=13cm,height=6.6cm,xmin=0,xmax=54,ymin=-7,ymax=7.4,xtick={10,20,30,40,50},ytick={-6,-2,2,6},xlabel={$t$ [\textmu{}s]},ylabel={$s$ [V]}]
\addplot[domain=0:50,samples=401] {(4+2*cos(7.2*x))*cos(36*x)};
\addplot[szagg,domain=0:50,samples=80] {4+2*cos(7.2*x)};
\addplot[szagg,domain=0:50,samples=80] {-4-2*cos(7.2*x)};
\end{axis}\end{tikzpicture}\end{center}
\begin{itemize}
\item Előbb a szaggatott burkolót rajzold: 6 V, középen 2 V, a végén megint 6 V, alul a tükörképe.
\item Utána 5 vivőperiódust, 10 \textmu{}s-onként. 25 \textmu{}s-nál a jel $-2$ V.
\end{itemize}
\end{rajz}
`;

const BPSK = R`
\textbf{BPSK a 10110 bitsorra, szaggatva a modulálatlan vivő}\par
\begin{center}\begin{tikzpicture}[toll,x=2.4cm,y=1.1cm]
\draw[tengely] (0,0) -- (5.3,0) node[right] {$t/T$};\draw[tengely] (0,-1.3) -- (0,1.7);
\draw[szagg,line width=0.6pt,domain=0:5,samples=301] plot (\x,{cos(540*\x)});
\draw[line width=1.1pt,domain=0:1,samples=61] plot (\x,{cos(540*\x)});
\draw[line width=1.1pt,domain=1:2,samples=61] plot (\x,{-cos(540*\x)});
\draw[line width=1.1pt,domain=2:4,samples=121] plot (\x,{cos(540*\x)});
\draw[line width=1.1pt,domain=4:5,samples=61] plot (\x,{-cos(540*\x)});
\draw[line width=1.1pt] (1,-1) -- (1,1) (2,-1) -- (2,1) (4,-1) -- (4,1);
\foreach \x in {1,...,5} \draw[vekony,dotted] (\x,-1.35) -- (\x,1.6);
\foreach \x in {0,...,5} \node[below,font=\scriptsize] at (\x,-1.35) {\x};
\foreach \x/\b in {0.5/1,1.5/0,2.5/1,3.5/1,4.5/0} \node[font=\footnotesize] at (\x,1.4) {\b};
\node[left,font=\scriptsize] at (0,1) {$1$};\node[left,font=\scriptsize] at (0,-1) {$-1$};
\end{tikzpicture}\end{center}
\begin{itemize}
\item Vastagon a BPSK jel, szaggatva a végig $+\cos$ vivő. Az 1-es biteknél a kettő fedi egymást, a 0-soknál egymás ellentettje.
\item Bitenként 1,5 vivőperiódus fér el. A pontozott bithatáron csak ott ugrik a jel, ahol a bit változik: a $T$, a $2T$ és a $4T$ időpontban.
\end{itemize}
`;

// ---------- javítások feladatonként ----------
const JAV = {
  ai3_01(t, n, id) {
    t = szoveg(t, n, R`Egy sík föld feletti kétutas rádióösszeköttetés adóantennájának magassága 10 m, a szakasztávolság 10 km, az üzemi frekvencia 300 MHz, az adóantenna nyeresége 5 dB; a vevőantenna magassága 10 m és a vevőantenna nyeresége 3 dB, a reflexió tökéletes.\par
a) Mekkora a szakaszcsillapítás értéke?\par
b) A vevőantenna magasságának változtatásával mekkora lesz a minimális és maximális vételi térerősség abszolút értéke közötti arány, ha a földreflexiós tényező nem -1, hanem -0.8?`, id);
    t = cs(t, R`$h_R$ & a vevőantenna magassága & m\\`, R`$h_R$ & a vevőantenna magassága & $10$\,m\\`, id);
    return cs(t, R`$\Gamma$ & a talaj reflexiós tényezője & 1\\`, R`$\Gamma$ & a talaj reflexiós tényezője (előjeles, mértékegység nélküli) & a) $-1$, b) $-0{,}8$\\`, id);
  },

  ai6_01(t, n, id) {
    t = szoveg(t, n, R`Egy $T$ jelzési idejű, bináris alapsávi PAM rendszer elemi jele az alábbi ábrán látható.\par
a) Rajzolja fel az alapsávi PAM jelet, ha az átvinni kívánt bitsorozat \ldots-0-1-1-0-0-1-\ldots, és az 1-et +1, a 0-t pedig –1 értékű amplitúdó ($d_k$) jeleníti meg! (csatolja, vagy illessze be rajzát!)\par
b) Keletkezik-e itt szimbólumközti áthallás, ha a mintavétel fázisa $T_0=3T/4$? (Indokolja válaszát itt is!)\par
c) Rajzolja fel egy négyszintű jel szemábráját, ahol a $d_k$ értékek -3,-1,+1,+3 amplitúdójúak, és állapítsa meg, alkalmas-e ez az elemi jel négyszintű rendszer üzemeltetésére! Válaszát indokolja! (csatolja, vagy illessze be rajzát!)` + ELEMI, id);
    t = keres(t, ['a) a PAM jel időfüggvényének rajza', 'b) van-e szimbólumközti áthallás, és hibázik-e a döntés', 'c) a négyszintű szemábra, és hogy alkalmas-e az elemi jel négy szintre'], id);
    t = cs(t, R`$\ca{h_0}$ & az elemi jel: 1,25 az első és 0,45 a második jelzési időben`, R`$\ca{h_0}$ & az elemi jel értéke az első jelzési időben (a saját időrés)`, id);
    t = cs(t, R`$\cb{h_1}$ & az elemi jel: 1,25 az első és 0,45 a második jelzési időben`, R`$\cb{h_1}$ & az elemi jel értéke a második jelzési időben (átlóg a következőbe)`, id);
    // a rajz a képlet után, a b) elé kerül
    const a = t.indexOf('\\lepes{a) A PAM jel rajza'), z = t.indexOf('\\begin{eredmeny}');
    if (a < 0 || z < a) throw new Error(id + ': nincs meg az a) rajz');
    const rajzA = t.slice(a, z);
    t = t.slice(0, a) + t.slice(z);
    t = cs(t, '\\lepes{b) Kétszintű}', rajzA + '\n\\lepes{b) Kétszintű}', id);
    t = cs(t, '\\begin{eredmeny}', R`\lepes{c) A négyszintű szemábra (kiegészítés)}
Az elemi jel szakaszonként állandó, ezért minden időrésben vízszintes vonalak futnak. Mind a négy $d_k$ szinthez négy vonal tartozik, aszerint, hogy mi volt az előző szimbólum.
\begin{center}{\small\renewcommand{\arraystretch}{1.25}\begin{tabular}{@{}r|rrrr|c@{}}
 & \multicolumn{4}{c|}{$x=` + R`\ca{1{,}25}\,d_k+\cb{0{,}45}\,d_{k-1}$} & helyes döntés sávja\\
$d_k$ & $d_{k-1}=-3$ & $-1$ & $+1$ & $+3$ & \\\hline
$+3$ & $2{,}4$ & $3{,}3$ & $4{,}2$ & $5{,}1$ & $x>2{,}5$\\
$+1$ & $-0{,}1$ & $0{,}8$ & $1{,}7$ & $2{,}6$ & $0<x<2{,}5$\\
$-1$ & $-2{,}6$ & $-1{,}7$ & $-0{,}8$ & $0{,}1$ & $-2{,}5<x<0$\\
$-3$ & $-5{,}1$ & $-4{,}2$ & $-3{,}3$ & $-2{,}4$ & $x<-2{,}5$
\end{tabular}}\end{center}
\begin{rajz}
\textbf{Négyszintű szemábra}\par
` + SZEM + R`
\begin{itemize}
\item Vízszintesen egy jelzési idő, szaggatva a $\pm2{,}5$ küszöb és a mintavétel helye, a középső küszöb maga a tengely.
\item A szomszédos szintek kapcsos zárójelei átfedik egymást, ezért a szem zárt. Más küszöbbel sem lehetne hibátlanul dönteni.
\end{itemize}
\end{rajz}
\begin{figyelem}[Javítás]
A hallgató a b) részre azt írta, hogy nincs áthallás, és teljes pontot kapott. Pontosan fogalmazva \textbf{van} áthallás, csak két szintnél nem okoz hibás döntést.
\end{figyelem}
\begin{eredmeny}`, id);
    return cs(t, R`\text{b) van ISI`, R`\text{a) }\pm0{,}8,\ \pm1{,}7\qquad\text{b) van ISI`, id);
  },

  ai4_01(t, n, id) {
    t = szoveg(t, n, R`Egy bináris, lineáris blokk-kód a következő üzenet -$>$ kódszó hozzárendeléssel adott:
\begin{center}00 -$>$ 00000, 01 -$>$ 01110, 10 -$>$ 10101, 11 -$>$ 11011.\end{center}
a) Adja meg a kód generátormátrixát! Mi lehetett a legvalószínűbb küldött üzenet, amikor a vett blokk $\underline{v}=(01010)$?\par
b) Adja meg a kód paritásellenőrző-mátrixát! Számítsa ki, milyen szindrómát kapunk a fenti $\underline{v}$ esetén!\par
c) Hány bithiba detektálható ezzel a kóddal biztosan? Hány bithiba javítható ezzel a kóddal biztosan? (Válaszát egyik kérdésnél se feledje indokolni`, id);
    return keres(t, [R`a) $G$ (generátormátrix) és $\hat u$ (a legvalószínűbb üzenet), ehhez $\hat c$ (a javított kódszó)`, R`b) $H$ (paritásellenőrző mátrix) és $s$ (szindróma)`, 'c) hány hibát jelez és hányat javít biztosan'], id);
  },

  ai5_01(t, n, id) {
    t = szoveg(t, n, R`Egy AM-DSB modulátor 100 \textit{kHz} vivőfrekvenciájú jelet állít elő. A moduláló jel 20 \textit{kHz}-es szinuszos jel, a modulációs mélység 50\%. A modulált jel csúcsértéke 6 \textit{V}!\par
a) Rajzolja fel léptékhelyesen a modulált jel valamely legalább 50\textmu{}s terjedelmű szakaszát! (ábráját csatolja vagy illessze a válaszba)\par
b) Írja fel a modulált jel időfüggvényét! Milyen egységben kell a felírt képletben az időt behelyettesíteni? Milyen frekvenciájú spektrális összetevői vannak e jelnek? Mekkora ezen összetevők amplitúdója? (minden részkérdésre válaszoljon\ldots!)\par
c) Mekkora a jel átlagteljesítménye?`, id);
    t = keres(t, [R`a) a modulált jel léptékhelyes rajza`, R`b) $s(t)$ (a modulált jel időfüggvénye), az idő egysége, a spektrumvonalak frekvenciája és amplitúdója`, R`c) $P$ (átlagteljesítmény 1 $\Omega$-on)`], id);
    t = cs(t, R`$\hat s$ & a modulált jel csúcsértéke & V\\`, R`$\hat s$ & a modulált jel csúcsértéke & $6$\,V\\`, id);
    t = cs(t, R`$U$ & a modulált jel amplitúdója & V\\`, R`$U$ & a vivő amplitúdója, egyben a burkoló középértéke & V\\
$s(t)$ & a modulált jel időfüggvénye & \emph{keresett}, V\\
$t$ & idő, a képletben ms-ban, a rajzon \textmu{}s-ban & ms\\
$T_m$ & a moduláló jel periódusideje & \textmu{}s\\
$T_v$ & a vivő periódusideje & \textmu{}s\\`, id);
    t = cs(t, '=8+{\\cc{0{,}5}}+{\\cc{0{,}5}}=9', '=8+0{,}5+0{,}5=9', id); // ez teljesítmény, nem m
    t = cs(t, '\\lepes{b) Komponensek}', R`\lepes{a) Léptékhelyes rajz (kiegészítés)}
A burkoló $U+U_m=6$ V és $U-U_m=2$ V között ingadozik. Az időtengelyhez a két periódusidő kell.
\behely{\bh{\cb{f_m}}{\cb{20\un{kHz}}}\bh{\ca{f_v}}{\ca{100\un{kHz}}}}
\begin{center}$\displaystyle T_m=\frac{1}{\cb{20}\un{kHz}}=50\ \mu\mathrm{s}\qquad T_v=\frac{1}{\ca{100}\un{kHz}}=10\ \mu\mathrm{s}$\end{center}
\jegyzet{számérték}{50 \textmu{}s alatt 1 moduláló és 5 vivőperiódus}
` + AMRAJZ + R`
\lepes{b) Időfüggvény és időegység (kiegészítés)}
A burkolót megszorozzuk a vivővel. A frekvenciákat kHz-ben írjuk, ezért az időt ms-ban kell helyettesíteni: $1\un{kHz}\cdot1\un{ms}=1$.
\behely{\bh{\cb{f_m}}{\cb{20}}\bh{\ca{f_v}}{\ca{100}}}
\begin{center}$\displaystyle s(t)=\left[4+2\cos(2\pi\cdot\cb{20}\,t)\right]\cos(2\pi\cdot\ca{100}\,t)\un{V},\qquad [t]=\mathrm{ms}$\end{center}
\jegyzet{behelyettesítés}{$U=4$ V, $U_m=2$ V}

\lepes{b) Komponensek}`, id);
    return cs(t, R`\text{b) }100\ \text{kHz: }4\ \text{V}`, R`\text{b) }s=[4+2\cos(40\pi t)]\cos(200\pi t)\ \text{V},\ [t]=\text{ms},\quad100\ \text{kHz: }4\ \text{V}`, id);
  },

  ai8_01(t, n, id) {
    t = szoveg(t, n, R`Egy hangsugárzóra 1 W teljesítményű 1 kHz frekvenciájú jelet vezetve tőle egy méter távolságban a hangnyomásszint 93 dB.\par
a) Mekkora teljesítményre lenne szükség ahhoz 1 kHz frekvenciájú jel esetén, hogy elérje az emberi fájdalomküszöböt a hangsugárzó által keltett hangnyomásszint? (Ehhez tegyük fel, hogy a hangsugárzó képes maradéktalanul lesugározni a jelet.)\par
b) Ha a mérőmikrofon pozíciójában helyezkednénk el, hány phon hangosságúnak érzékelnénk a hangot az a) esetben?\par
c) Mivel magyarázható, hogy a jel frekvenciáját 100 Hz-re csökkentve (azonos teljesítmény mellett) a hangszórótól 1 méter távolságban 109 dB hangnyomásszint mérhető?`, id);
    t = keres(t, [R`a) $P$ (a fájdalomküszöbhöz szükséges teljesítmény)`, R`b) $L_N$ (hangosságszint phonban)`, 'c) a 100 Hz-en mért nagyobb szint oka'], id);
    return is2022(t, 3, id);
  },

  ai4_10(t, n, id) {
    t = keres(t, ['a) készíthető-e egyértelműen megfejthető kód a megadott hosszakkal', 'b) egy konkrét prefix kód a megadott hosszakkal'], id);
    return is2022(t, 2, id);
  },

  ai10_01(t, n, id) {
    t = szoveg(t, n, R`a) Rajzoljon egy N=7 Frequency Reuse Factor-ral rendelkező, nyílt, sík terepre ésszerűen elrendezett klasztert. Rajzoljon be körvonalaival két szomszédos klasztert is!\par
b) Ha a szolgáltató 70 FDM csatornával rendelkezik, mennyi lehet az aktív, éppen telefonáló GSM előfizetők száma ebben a klaszteren, ennél a 900MHz környéki frekvenciákon „működő” szolgáltatónál?\par
c) A GSM modellben mi az FRF szerepe? Mi az előnye/hátránya a nagy FRF-nek a kicsihez képest?\par
\smallskip\textit{A 2022. május 24-i változat az a) végén ezt is kéri:} Figyeljen arra, hogy a minta le tudja fedni a síkot!`, id);
    t = keres(t, ['a) három szomszédos klaszter körvonalas rajza, síkot lefedő mintával', 'b) az egyszerre aktív előfizetők száma a klaszterben', 'c) az FRF szerepe, a nagy FRF előnye és hátránya'], id);
    t = cs(t, R`$\ca{N}$ & a klaszter cellaszáma (FRF) & $7$\\`, R`$\ca{N}$ & a klaszter cellaszáma (FRF) & $7$\\
$i$, $j$ & eltolás két cellairány mentén, a két irány $60^\circ$-ot zár be & cella\\`, id);
    t = cs(t, '\\lepes{b) Aktív előfizetők}', R`\lepes{a) Miért fedi le a minta a síkot? (kiegészítés)}
A klasztert úgy toljuk el, hogy $i$ cellát lépünk az egyik irányba, majd $j$ cellát $60^\circ$-kal elfordulva. Ha az eltolás kielégíti az alábbi egyenletet, a minta hézag és átfedés nélkül ismételhető.
\begin{center}$\displaystyle \ca{N}=i^2+ij+j^2=2^2+2\cdot1+1^2=\res{7}$\end{center}
\jegyzet{tétel}{$i=2$, $j=1$}

\lepes{b) Aktív előfizetők}`, id);
    t = kozte(t, '\\begin{rajz}\n', '\\end{rajz}', R`\textbf{$N=7$-es klaszter két szomszédjával}\par
` + KLASZTER + R`
\begin{itemize}
\item Vékony vonal a cellahatár, vastag a klaszterek körvonala. Egy klaszter egy középső hatszög és a hat szomszédja.
\item Az 1-es cellától a szomszéd klaszter 1-es cellájáig két cella az egyik irányban, majd egy $60^\circ$-kal elfordulva. Minden szám ugyanígy ismétlődik.
\end{itemize}
`, id);
    return is2022(t, 6, id);
  },

  ai7_01(t, n, id) {
    t = szoveg(t, n, R`a) Rajzolja le egy NRZ (négyszög)jellel vezérelt olyan BPSK jel 10110 bemenethez tartozó időfüggvényét, melynél a szimbólumsebességet számértékileg a vivőfrekvencia kétharmadára állítottuk! Szaggatott vonallal ábrázolja a modulálatlan vivőjelet is (ugyanazon az ábrán)! (2 pont)\par
b) Definiálja egyértelműen az alkalmazott összerendelési szabályt!`, id);
    t = keres(t, ['a) a BPSK jel és a modulálatlan vivő közös rajza', 'b) az összerendelési szabály'], id);
    t = kozte(t, '\\lepes{A rajz}\n', '\\begin{rajz}', R`5 bit $=7{,}5$ vivőperiódus. Ahol a bit értéke változik, a jel előjelet vált ($180^\circ$-os fázisugrás). Bitenként másfél periódus telik el, ezért a bithatár felváltva a vivő völgyére és csúcsára esik.

`, id);
    return kozte(t, '\\begin{rajz}\n', '\\end{rajz}', BPSK.trim() + '\n', id);
  },

  ai10_04(t, n, id) {
    t = szoveg(t, n, R`Az alábbi ábrán két különböző GSM-szolgáltató (alfa és béta) távközlési hálózatának néhány elemét látja. MS-A1 és MS-A2 is az alfa hálózat előfizetője. Utóbbi a béta hálózatában barangol („roaming”), épp az imént beszélt telefonon MS-A1-el.\par
A következő kérdésekre válaszként írja a betűjel mellé a hálózat nevét és az ottani eszköz nevét (pl. a: alfa-AuC)\par
\textit{Kiértékeléskor az a-b és c-d kérdésekre együttesen adott helyes válasz ér 1-1 pontot)}\par
Most \textbf{MS-A1} hívja MS-A2-t.\par
(a) Melyik hálózati eszközhöz érkezik először információ MS-A2 hívás-indításáról?\par
(b) Melyik HLR kerül lekérdezésre a híváshoz kötődően?\par
(c) Melyik eszközök szereznek tudomást MS-A2 béta-hálózatbeni mozgásáról?\par
(d) Melyik eszköz segítségével kerül azonosításra MS-A1 SIM-kártyája?
` + HALOZAT, id);
    t = keres(t, ['a) a hívásindításról elsőként értesülő eszköz', 'b) a lekérdezett HLR', R`c) az MS-A2 mozgásáról értesülő eszközök`, 'd) az MS-A1 SIM-kártyáját azonosító eszköz'], id);
    return cs(t, '\\begin{eredmeny}', R`\begin{figyelem}[Ellentmondás a feladat szövegében]
Az a) kérdés MS-A2 hívásindításáról szól, pedig a feladat szerint MS-A1 a hívó. Ez valószínűleg elírás, ezért a hívó MS-A1 szerint válaszolunk: BTS$_\alpha$. Vizsgán írd oda ezt a feltevést. Ha valóban MS-A2 indítana hívást, a válasz BTS$_\beta$ volna.
\end{figyelem}
\begin{eredmeny}`, id);
  },

  ai9_01(t, n, id) {
    return cs(t, 'ai2016\\_01\\_12\\_2,', 'ai2016\\_01\\_12\\_2 és a közösségi kidolgozása ai2016\\_01\\_12c\\_2,', id);
  },
};

function javit(id, tex, n) { return JAV[id] ? JAV[id](tex, n, id) : tex; }
// új jelek a javított feladatokból a Jelölések jegyzékébe: [témakör sorszáma, jel, jelentés, egység]
const JEGYZEK = [
  [5, 's(t)', 'a modulált jel időfüggvénye', 'V'], [5, 't', 'idő', 's'],
  [5, 'U', 'a vivő amplitúdója, egyben a burkoló középértéke', 'V'],
  [10, 'i', 'a klasztereltolás lépésszáma az egyik cellairányban', '1'],
  [10, 'j', 'a klasztereltolás lépésszáma a $60^\\circ$-kal elforgatott cellairányban', '1'],
];
module.exports = { javit, JAV, JEGYZEK };
