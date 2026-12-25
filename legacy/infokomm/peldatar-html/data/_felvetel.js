// A hat további órafelvétel (2021: 02.15, 02.22, 03.01, 03.19, 03.22, 04.26) pótlásai.
// CSAK az egykötetes tankönyv használja.
'use strict';
const R = String.raw;
const UJ = {};
for (const g of [...require('./_felv1.js').G, ...require('./_felv2.js').G]) (UJ[g.tema] = UJ[g.tema] || []).push(g);

function cs(tex, mit, mire, id) {
  const n = tex.split(mit).length - 1;
  if (n !== 1) throw new Error(id + ': ' + n + ' találat erre: ' + mit.slice(0, 80));
  return tex.replace(mit, () => mire);
}
const forras = (tex, t, id) => cs(tex, '{\\footnotesize\\sffamily Forrás: ', '{\\footnotesize\\sffamily Forrás: ' + t + ', illetve ', id);
const ered = (tex, t, id) => cs(tex, '\\begin{eredmeny}', t + '\n\\begin{eredmeny}', id);
const D15 = '2021. február 15-i gyakorlat felvétele', D01 = '2021. március 1-jei gyakorlat felvétele', D22 = '2021. március 22-i gyakorlat felvétele', D26 = '2021. április 26-i gyakorlat felvétele';
const JAV = {
  p2_01: (t, id) => forras(t, D15 + ' (2. példa)', id),
  p2_02: (t, id) => forras(t, D15 + ' (1. példa)', id),
  p2_03: (t, id) => forras(t, D15 + ' (3. példa)', id),
  p2_09: (t, id) => forras(t, D15 + ' (5. példa)', id),
  p2_10: (t, id) => forras(t, D15 + ' (4. példa)', id),
  ai4_01: (t, id) => forras(t, '2021. február 22-i gyakorlat felvétele', id),
  ai3_03: (t, id) => forras(t, D01 + ' (gyakorló példák 3)', id),
  g5_3: (t, id) => forras(t, D22 + ' (7.3. példa)', id),
  g5_5: (t, id) => forras(t, D22 + ' (7.5. példa)', id),
  ai9_09(t, id) {
    return ered(forras(t, D26 + ' (9.1. példa)', id), R`\lepes{Kiegészítés a gyakorlatról: mit javít az RS-kód?}
A Reed és Solomon nevét viselő RS-kód szimbóluma itt egy bájt.
\begin{center}$\displaystyle d_{\min}=n-k+1=204-188+1=17\qquad t=\left\lfloor\frac{17-1}{2}\right\rfloor=8\ \text{bájt}$\end{center}
\jegyzet{tétel}{blokkonként 8 hibás bájt javítható}`, id);
  },
  o8_03(t, id) {
    return ered(forras(t, D26 + ' (P.9.2. példa)', id), R`\begin{figyelem}[Javítás]
A gyakorlat diája szerint 14 vagy 15 csatorna fér el. A 22,4 Mbit/s-ba 15 csatorna (22,5 Mbit/s) már nem fér be, ezért állandó 1,5 Mbit/s-mal a válasz 14.
\end{figyelem}`, id);
  },
  o9_01(t, id) {
    return ered(forras(t, D26 + ' (P.9.3. példa)', id), R`\lepes{Kiegészítés a gyakorlatról}
A dia egész, 44 klaszterrel számol, és megadja a három szolgáltató együttes cellánkénti értékét is.
\begin{center}$\displaystyle 44\cdot992=43\,648\qquad\frac{124}{12}\cdot8=82{,}7\approx80\ \text{fő cellánként}$\end{center}
\jegyzet{számérték}{nagyságrendi becslés, a két városi összeg egyaránt jó}
Ha kevés a hely: félsebességű kodek, további frekvenciasáv (1,8, 1,9 vagy 2,1 GHz), illetve 60 vagy 120 fokos szektorantennák.`, id);
  },
};
const javit = (id, tex) => JAV[id](tex, id);
module.exports = { UJ, JAV, javit };
