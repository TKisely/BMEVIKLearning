// Pótlások: az eredeti feladat olyan részkérdései, amelyek a példatárból kimaradtak. Egy részüket
// a gyűjtemény sem dolgozta ki (kiegészítés), más részük megvan a gyűjteményben (újrarajzolva, átvéve). Nyers LaTeX, a megoldás végére, az Eredmény doboz elé kerül.
// A számértékeket a Tankonyv_egyben/szamitas/kiegeszitesek.py ellenőrzi.
'use strict';
const R = String.raw;
const PAM = (vals, ymax, lab) => {
  let o = R`\begin{center}\begin{tikzpicture}[toll,x=1.25cm,y=1.1cm]` + '\n';
  o += R`\draw[tengely] (0,0) -- (7.6,0) node[right] {$t/T$};\draw[tengely] (0,-` + ymax + ') -- (0,' + ymax + ');\n';
  vals.forEach((v, i) => { o += R`\draw[line width=1pt] (` + i + ',' + v + ') -- (' + (i + 1) + ',' + v + ');'; if (i) o += R`\draw[vekony] (` + i + ',' + vals[i - 1] + ') -- (' + i + ',' + v + ');'; o += R`\node[font=\footnotesize,` + (v >= 0 ? 'above' : 'below') + '] at (' + (i + 0.5) + ',' + v + ') {$' + String(v).replace('.', '{,}') + '$};\n'; });
  o += R`\draw[vekony] (7,` + vals[6] + ') -- (7,0);\n' + R`\node[font=\footnotesize,anchor=east] at (-0.1,` + (ymax + 0.35) + ') {bit:};\n';
  lab.forEach((b, i) => { o += R`\node[font=\footnotesize] at (` + (i + 0.5) + ',' + (ymax + 0.35) + ') {' + b + '};'; });
  o += '\n' + [1, 2, 3, 4, 5, 6, 7].map(k => R`\draw[vekony] (` + k + ',0.06) -- (' + k + ',-0.06) node[below right,font=\\scriptsize] {' + k + '};').join('') + '\n';
  return o + R`\end{tikzpicture}\end{center}` + '\n';
};
const K = {
  ai2_08: R`\lepes{a) A blokkvázlat (kiegészítés)}
A gyűjtemény erre a részkérdésre csak az összefoglalóra utal, ezért itt pótoljuk. A lánc két szűrője közül az előszűrő az átlapolódást, az utószűrő a szivárgást akadályozza meg. Mindkettő aluláteresztő, a sávhatár elvben $f_s/2=6$ kHz.
\begin{center}\begin{tikzpicture}[toll,node distance=6mm]
\node (x) {$x(t)$};
\node[blokk,right=of x,align=center] (e) {előszűrő\\ $f_s/2$};
\node[blokk,right=of e,align=center] (a) {A/D\\ $f_s=12$ kHz};
\node[blokk,right=of a] (d) {D/A};
\node[blokk,right=of d,align=center] (u) {utószűrő\\ $f_s/2$};
\node[right=of u] (y) {$y(t)$};
\draw[nyil] (x) -- (e); \draw[nyil] (e) -- (a); \draw[nyil] (a) -- (d); \draw[nyil] (d) -- (u); \draw[nyil] (u) -- (y);
\end{tikzpicture}\end{center}
A 2,5 kHz-es mérőjel mintáinak spektrumában a $12-2{,}5=9{,}5$ kHz-es kép is ott van, teljes, 2 V-os amplitúdóval. A kimeneten ebből csak 20 mV marad, tehát az utószűrő átvitele 9,5 kHz-en $0{,}02/2=0{,}01$, vagyis 40 dB-es csillapítás. Ezt a b) rész felhasználja.
`,
  ai6_01: R`\lepes{a) A PAM jel rajza (kiegészítés)}
A gyűjtemény szerint az ábrát csatolták, de a PDF-ben nincs benne. Minden jelzési időben két elemi jel darabja adódik össze: $s_k=1{,}25\,d_k+0{,}45\,d_{k-1}$. A megadott bitekre $d_k=-1,+1,+1,-1,-1,+1$. A sorozat mindkét irányban folytatódik (ezt jelzi a „…”), ezért csak $\pm0{,}8$ és $\pm1{,}7$ szint fordulhat elő. Az első időrés az ismeretlen előző bittől függ: ha az 0 volt, $-1{,}7$, ha 1 volt, $-0{,}8$. Ezt a két lehetőséget szaggatva rajzoljuk.
\begin{center}\begin{tikzpicture}[toll,x=1.25cm,y=1.1cm]
\draw[tengely] (0,0) -- (6.7,0) node[right] {$t/T$};\draw[tengely] (0,-2.1) -- (0,2.1);
\draw[szagg] (0,-1.7) -- (1,-1.7);\draw[szagg] (0,-0.8) -- (1,-0.8);
\node[font=\footnotesize,below] at (0.5,-1.7) {$-1{,}7$};\node[font=\footnotesize,above] at (0.5,-0.8) {$-0{,}8$};
\draw[szagg] (1,-1.7) -- (1,0.8);
\draw[line width=1pt] (1,0.8) -- (2,0.8) -- (2,1.7) -- (3,1.7) -- (3,-0.8) -- (4,-0.8) -- (4,-1.7) -- (5,-1.7) -- (5,0.8) -- (6,0.8);
\node[font=\footnotesize,above] at (1.5,0.8) {$0{,}8$};\node[font=\footnotesize,above] at (2.5,1.7) {$1{,}7$};
\node[font=\footnotesize,below] at (3.5,-0.8) {$-0{,}8$};\node[font=\footnotesize,below] at (4.5,-1.7) {$-1{,}7$};
\node[font=\footnotesize,above] at (5.5,0.8) {$0{,}8$};\node at (6.3,0.8) {$\cdots$};
\node[font=\footnotesize,anchor=east] at (-0.1,2.45) {bit:};
\foreach \x/\b in {0.5/0,1.5/1,2.5/1,3.5/0,4.5/0,5.5/1} \node[font=\footnotesize] at (\x,2.45) {\b};
\foreach \x in {1,...,6} \draw[vekony] (\x,0.06) -- (\x,-0.06) node[below right,font=\scriptsize] {\x};
\end{tikzpicture}\end{center}
`,
  ai6_02: R`\lepes{a) A PAM jel rajza (újrarajzolva)}
A gyűjteményben kézi rajz van, ezt rajzoljuk újra. Minden jelzési időben a saját szimbólum $1{,}05\,d_k$ és az előző szimbólum farka $0{,}15\,d_{k-1}$ adódik össze. Az 1-0-1-1-1-0 bitsorra $d_k=+1,-1,+1,+1,+1,-1$. Az első bit előtt nincs jel, az utolsó után még egy jelzési időn át ott van az utolsó szimbólum farka.
\begin{center}{\small $s_k=1{,}05\,d_k+0{,}15\,d_{k-1}$:\quad $1{,}05$,\ $-0{,}9$,\ $0{,}9$,\ $1{,}2$,\ $1{,}2$,\ $-0{,}9$,\ $-0{,}15$}\end{center}
` + PAM([1.05, -0.9, 0.9, 1.2, 1.2, -0.9, -0.15], 1.6, ['1', '0', '1', '1', '1', '0', '']),
  ai6_04: R`\lepes{a) Az elemi jel rajza (újrarajzolva)}
A gyűjteményben grafikon van, ezt rajzoljuk újra. Az elemi jel $t=0$-ban és $t=2T$-ben nulla, mert ott a koszinusz argumentuma $\mp\pi/2$, és $t=T$-ben $h_0$, mert ott az argumentum nulla. Félúton, $t=T/2$-ben és $t=3T/2$-ben a $\cos^2(\pi/4)=1/2$ miatt $h_0/2$.
\begin{center}\begin{tikzpicture}\begin{axis}[tollplot,width=9cm,height=4cm,xmin=0,xmax=2.4,ymin=0,ymax=1.2,xtick={0.5,1,1.5,2},xticklabels={$\frac T2$,$T$,$\frac{3T}2$,$2T$},ytick={0.5,1},yticklabels={$\frac{h_0}2$,$h_0$},xlabel={$t$}]
\addplot[domain=0:2,samples=80] {cos(deg(pi/2*(x-1)))^2};
\addplot[szagg] coordinates {(0,0.5) (1.5,0.5)};
\end{axis}\end{tikzpicture}\end{center}
`,
  ai5_11: R`\lepes{c) A demodulátor blokkvázlata (kiegészítés)}
A gyűjteményben ez a rész nincs kidolgozva. Egy egyszerű FM-demodulátor a jel amplitúdóingadozását határolóval levágja, a frekvenciaváltozást deriválással amplitúdóváltozássá alakítja (a derivált amplitúdója arányos a pillanatnyi frekvenciával), ezt burkolódetektorral kiolvassa, végül a 8 kHz feletti zajt aluláteresztő szűri le.
\begin{center}\begin{tikzpicture}[toll,node distance=5mm]
\node (x) {$s(t)$};
\node[blokk,right=of x] (h) {határoló};
\node[blokk,right=of h,align=center] (d) {deriváló};
\node[blokk,right=of d,align=center] (b) {burkoló-\\detektor};
\node[blokk,right=of b,align=center] (a) {aluláteresztő\\ 8 kHz};
\node[right=of a] (y) {$s_m(t)$};
\draw[nyil] (x) -- (h); \draw[nyil] (h) -- (d); \draw[nyil] (d) -- (b); \draw[nyil] (b) -- (a); \draw[nyil] (a) -- (y);
\end{tikzpicture}\end{center}
Ugyanerre a célra PLL-es demodulátor is használható: ott a hurokszűrő kimenete arányos a frekvenciaeltéréssel.
`,
  ai10_03: R`\lepes{Plusz kérdés (a gyűjtemény válasza alapján)}
A HLR$_\beta$-ban semmi sem történik, mert MS-A nem a $\beta$ előfizetője. A HLR$_\alpha$ akkor frissül, ha MS-A visszakapcsoláskor másik MSC és VLR körzetében jelentkezik be, mert a honos HLR azt tárolja, melyik VLR alatt van az előfizető. Ha ugyanott jelentkezik be, a HLR$_\alpha$-ban sem változik a hely, a bejelentkezést a VLR jegyzi fel.
`,
};
module.exports = { K };
