// A hivatalos gyakorlatjegyzet pótlásai: új példák és négy hiányos részválasz.
// CSAK az egykötetes tankönyv használja.
'use strict';
const R = String.raw;
const UJ = {};
for (const g of [...require('./_jegy1.js').G, ...require('./_jegy2.js').G]) (UJ[g.tema] = UJ[g.tema] || []).push(g);

function elott(tex, t, id) {
  const m = '\\begin{eredmeny}', n = tex.split(m).length - 1;
  if (n !== 1) throw new Error(id + ': ' + n + ' eredménydoboz');
  return tex.replace(m, () => t + '\n' + m);
}
const JAV = {
  r22_2: (t, id) => elott(t, R`\lepes{Kiegészítés a jegyzetből: kis sebesség általában}
Ha a jelzési sebesség a $B$-hez képest kicsi, sok eltolt spektrum fedi egymást. Az összegük akkor is közel állandó, ha a $B$ nem egész többszöröse a sebességnek.
\begin{center}$\displaystyle R_s\ll B\ \Rightarrow\ \sum_kH(f-kR_s)\approx\text{állandó}$\end{center}
\jegyzet{közelítés}{a megmaradó áthallás ezért kicsi, itt $k$ az eltolás sorszáma}`, id),
  g6_5: (t, id) => elott(t, R`\lepes{Kiegészítés a jegyzetből: szögelfordulás időrésenként}
Egy 10 \textmu{}s-os jelzési időre (100 kBd) az autó frekvenciahibája ennyit forgat a konstelláción.
\begin{center}$\displaystyle 360^\circ\cdot90\cdot10\cdot10^{-6}=0{,}324^\circ$\end{center}
\jegyzet{számérték}{ez a lassú vándorlás jól követhető}`, id),
  g8_5: (t, id) => elott(t, R`\lepes{Kiegészítés a jegyzetből: pontosabb sávbecslés}
A pilot a löket tizedét viszi, marad $0{,}9\cdot75$ kHz egy 38 kHz körüli szinuszra. A löket és a frekvencia aránya 1,776.
\begin{center}$\displaystyle 2\cdot38\,(1+\sqrt{1{,}776}+1{,}776)=312\ \text{kHz}$\end{center}
\jegyzet{számérték}{ez is a 300 kHz-es előírást támasztja alá}`, id),
  ai8_02: (t, id) => elott(t, R`\lepes{Kiegészítés a jegyzetből: a c) és a d) teljes válasza}
A 100 Hz-es hang a küszöb alatt van, a hangossága negatív phon volna, emberre nem értelmezzük. A szintek eltérését a hangszórón kívül a mérőmikrofon átvitele, a frekvenciafüggő terjedési csillapítás és a falakról visszavert hang is okozhatja. Ezért mérnek süketszobában.`, id),
};
const javit = (id, tex) => JAV[id](tex, id);
module.exports = { UJ, JAV, javit };
