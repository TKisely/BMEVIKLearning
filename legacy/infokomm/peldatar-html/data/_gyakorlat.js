// A Gyakorlat mappa pótlásai: új feladatok és a már meglévő feladatok kiegészítései.
// CSAK az egykötetes tankönyv használja.
'use strict';
const R = String.raw;
const UJ = {};
for (const g of [...require('./_gyak1.js').G, ...require('./_gyak2.js').G]) (UJ[g.tema] = UJ[g.tema] || []).push(g);

function cs(tex, mit, mire, id) {
  const n = tex.split(mit).length - 1;
  if (n !== 1) throw new Error(id + ': ' + n + ' találat erre: ' + mit.slice(0, 80));
  return tex.replace(mit, () => mire);
}
const forras = (tex, t, id) => cs(tex, '{\\footnotesize\\sffamily Forrás: ', '{\\footnotesize\\sffamily Forrás: ' + t + ', illetve ', id);
const M16 = '2017-es gyakorlati feladatlap és videó';
const JAV = {
  p2_01: (t, id) => forras(t, 'TMIT P.1.1, ' + M16, id),
  p2_03: (t, id) => forras(t, 'TMIT P.1.2, ' + M16, id),
  p2_09: (t, id) => forras(t, 'TMIT P.1.3, ' + M16, id),
  p2_10: (t, id) => forras(t, 'TMIT P.1.4, ' + M16, id),
  ai8_02: (t, id) => forras(t, 'TMIT P.7.1 és „Bolyongás a Fletcher görbéken” videó', id),
  ai9_02: (t, id) => forras(t, 'TMIT P.8.1 és a 2021. április 19-i gyakorlat felvétele', id),
  o1_03(t, id) {
    t = forras(t, 'TMIT P.4.4 és a 2021. március 8-i gyakorlat felvétele', id);
    return cs(t, '\\begin{eredmeny}', R`\lepes{d) A gyakorlat pontosabb becslése}
Szinuszos moduláló jelnél a Carson-szabálynál bővebb becslés is használatos, a gyakorlaton mindkettő szerepelt.
\begin{center}$\displaystyle B_v\approx2f_m\left(1+\sqrt{\Phi_D}+\Phi_D\right)=2\cdot1{,}5\cdot\left(1+\sqrt5+5\right)=24{,}7\un{kHz}$\end{center}
\jegyzet{közelítés}{Carson szerint 18 kHz}
\begin{eredmeny}`, id);
  },
  o1_04(t, id) {
    t = forras(t, 'TMIT P.4.3 és a 2021. március 8-i gyakorlat felvétele', id);
    return cs(t, '\\begin{eredmeny}', R`\begin{rajz}
\textbf{c) A demodulátorok blokkvázlata (kiegészítés)}\par
\begin{center}\begin{tikzpicture}[toll,node distance=7mm]
\node (a) {$s(t)$};\node[blokk,right=of a] (d) {dióda};\node[blokk,right=of d,align=center] (r) {párhuzamos RC\\40 \textmu{}s};
\node[blokk,right=of r,align=center] (l) {aluláteresztő\\$\ge10$ kHz};\node[blokk,right=of l] (e) {DC le};\node[right=of e] (k) {$s_m$};
\foreach \x/\y in {a/d,d/r,r/l,l/e,e/k} \draw[nyil] (\x) -- (\y);
\node[below=20mm of a] (a2) {$s(t)$};\node[draw,circle,right=of a2] (x) {$\times$};
\node[blokk,right=of x,align=center] (l2) {aluláteresztő\\$\ge10$ kHz};\node[blokk,right=of l2] (e2) {DC le};\node[right=of e2] (k2) {$s_m$};
\node[below=5mm of x] (c) {fázishelyes 60 kHz};
\foreach \x/\y in {a2/x,x/l2,l2/e2,e2/k2,c/x} \draw[nyil] (\x) -- (\y);
\end{tikzpicture}\end{center}
\begin{itemize}
\item Felül a burkolódemodulátor, alul a szorzó demodulátor. Mindkettő végén le kell választani az egyenszintet.
\end{itemize}
\end{rajz}
\begin{eredmeny}`, id);
  },
};
const javit = (id, tex) => (JAV[id] ? JAV[id](tex, id) : tex);
module.exports = { UJ, JAV, javit };
