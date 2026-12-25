// Közös segédek a gyakorlatokról pótolt feladatokhoz (_gyak1.js, _gyak2.js). Nyers LaTeX.
'use strict';
const R = String.raw;

const kep = t => '\\begin{center}\\adjustbox{max width=\\linewidth}{$\\displaystyle ' + t + '$}\\end{center}\n';
const jegy = (mi, megj) => '\\jegyzet{' + mi + '}{' + (megj || '') + '}\n';
const lep = (cim, sz) => '\n\\lepes{' + cim + '}\n' + (sz || '').trim() + '\n';
// beh('a A 2', 'b B 5'): szín, jel, érték (szóköz nélkül a jelben)
const beh = (...p) => '\\behely{' + p.map(s => {
  const [c, jel, ...v] = s.split(' ');
  return '\\bh{\\c' + c + '{' + jel + '}}{\\c' + c + '{' + v.join(' ') + '}}';
}).join(' ') + '}\n';
const doboz = (nev, cim, t) => '\\begin{' + nev + '}' + (cim ? '[' + cim + ']' : '') + '\n' + t.trim() + '\n\\end{' + nev + '}\n';
const elm = t => doboz('elmelet', 'Felhasznált elmélet', t);
const fig = t => doboz('figyelem', 'Figyelem', t);
const javitas = t => doboz('figyelem', 'Javítás', t);
const rajz = (cim, abra, pontok) => doboz('rajz', '', '\\textbf{' + cim + '}\\par\n' + abra.trim() + '\n\\begin{itemize}\n' + pontok.map(x => '\\item ' + x).join('\n') + '\n\\end{itemize}');
const tikz = (opt, t) => '\\begin{center}\\begin{tikzpicture}[toll,' + opt + ']\n' + t.trim() + '\n\\end{tikzpicture}\\end{center}\n';
const abra = (opt, t) => '\\begin{center}\\begin{tikzpicture}\\begin{axis}[tollplot,' + opt + ']\n' + t.trim() + '\n\\end{axis}\\end{tikzpicture}\\end{center}\n';

// üzenetsor-diagram: oszlopok, üzenetek [honnan, hová, felirat, szaggatott?]
function sor(oszlop, uzenet, szel = 13) {
  const dx = szel / (oszlop.length - 1), dy = 0.8, also = -(uzenet.length + 0.6) * dy;
  let o = '';
  oszlop.forEach((n, i) => {
    const x = (i * dx).toFixed(2);
    o += '\\node[draw,font=\\scriptsize,align=center,minimum height=0.6cm] at (' + x + ',0) {' + n + '};\n';
    o += '\\draw[vekony] (' + x + ',-0.35) -- (' + x + ',' + also.toFixed(2) + ');\n';
  });
  uzenet.forEach(([a, b, t, sz], i) => {
    const y = (-(i + 1.2) * dy).toFixed(2), xa = (a * dx).toFixed(2), xb = (b * dx).toFixed(2);
    o += '\\draw[nyil' + (sz ? ',dash pattern=on 3pt off 2pt' : '') + '] (' + xa + ',' + y + ') -- (' + xb + ',' + y + ') node[midway,above,inner sep=1.5pt,font=\\scriptsize] {' + (i + 1) + '. ' + t + '};\n';
  });
  return tikz('x=1cm,y=1cm', o);
}

const MOD = {
  sz: 'A feladat szövege a forrásból szó szerinti',
  szerk: 'A feladat szövege a forrás alapján szerkesztett, nem szó szerinti',
  r: 'A feladat szövege rekonstruált, a forrásban csak a cím és a megoldás vázlata látszik',
};

// sym: [jel, jelentés, harmadik oszlop ('' = az egység, '?' = keresett), egység a jegyzékhez, szín betűjele]
function feladat(o) {
  if (!MOD[o.mod]) throw new Error(o.id + ': ismeretlen szövegmód ' + o.mod);
  const harmad = (v, u) => {
    const e = u.replace('°', '$^\\circ$').replace('Ω', '$\\Omega$').replace('%', '\\%').replace('²', '\\textsuperscript{2}');
    return v === '?' ? '\\emph{keresett}' + (u === 'nincs' || u === '1' ? '' : ', ' + e) : v || e;
  };
  const tex = n => {
    let t = '\n% ------------------------------------------------------------------\n';
    t += '\\section{' + n + '. feladat: ' + o.cim + '}\\label{' + o.id + '}\n\\setcounter{lepes}{0}\n';
    t += '\\begin{feladat}{' + n + '. feladat}\n' + o.szoveg.trim() + '\n\n{\\footnotesize\\sffamily Forrás: ' + o.forras + '. ' + MOD[o.mod] + '. Címkék: gyakorlat}\n\\end{feladat}\n';
    t += '\\begin{keresunk}\n\\begin{itemize}\n' + o.ker.map(x => '\\item ' + x).join('\n') + '\n\\end{itemize}\n\\end{keresunk}\n';
    t += '\\begin{jeloles}\n\\begin{jeltabla}\n' + o.sym.map(([s, d, v, u, c]) => '$' + (c ? '\\c' + c + '{' + s + '}' : s) + '$ & ' + d + ' & ' + harmad(v, u) + '\\\\').join('\n') + '\n\\end{jeltabla}\n\\end{jeloles}\n';
    return t + o.test + '\\begin{eredmeny}\n' + o.ered.map(kep).join('') + '\\end{eredmeny}\n';
  };
  return { id: o.id, tema: o.tema, tex, sym: o.sym };
}

module.exports = { R, kep, jegy, lep, beh, doboz, elm, fig, javitas, rajz, tikz, abra, sor, feladat };
