// Egyetlen, témakörönkénti Infokomm tankönyv (a három ellenőrzött példatárból).
// Kimenet: ../Tankonyv_egyben. A kézzel írt részek (hasznalat, matek, kepletek,
// nevutkozes) ott vannak, ezeket a szkript nem írja felül.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./build_tex.js');
const { F: FELADAT } = require('./data/_feladat.js');
const { K: KIEG } = require('./data/_kieg.js');
const { javit, JAV, JEGYZEK } = require('./data/_elovizsga.js');
const { UJ } = require('./data/_vizsga2022.js');
const GYAK = require('./data/_gyakorlat.js');
const FELV = require('./data/_felvetel.js');
const JEGY = require('./data/_jegyzet.js');
const JELFIX = require('./data/_jelfix.js');
JELFIX.elokeszit(T.JEL);
const javitva = new Set();
const OUT = path.join(__dirname, '..', 'Tankonyv_egyben');

const TOPICS = [
  { title: 'Jelek, teljesítmény, csúcstényező', short: 'jelek', src: ['ai01'] },
  { title: 'Mintavételezés és kvantálás', short: 'mintavételezés', src: ['ch02', 'ai02', 'o04'] },
  { title: 'Forráskódolás és hibavédő kódolás', short: 'kódolás', src: ['ch06', 'ai04', 'o06'] },
  { title: 'Rádiós összeköttetések', short: 'rádiós terjedés', src: ['ai03', 'o05'] },
  { title: 'Analóg moduláció: AM, FM, PM', short: 'analóg moduláció', src: ['ai05', 'o01'] },
  { title: 'Digitális alapsávi átvitel: PAM, ISI', short: 'alapsávi átvitel', src: ['ai06', 'o03'] },
  { title: 'Digitális moduláció: FSK, PSK, QAM', short: 'digitális moduláció', src: ['ai07', 'o02'] },
  { title: 'Hang, hallás, kép, látás', short: 'hang és kép', src: ['ai08', 'o07'] },
  { title: 'Műsorszórás, sztereó FM, digitális TV', short: 'műsorszórás', src: ['ai09', 'o08'] },
  { title: 'Cellás mobilhálózat (GSM)', short: 'GSM', src: ['ai10', 'o09'] },
  { title: 'Forgalmi méretezés és VoIP', short: 'forgalom és VoIP', src: ['ai11', 'o10'] },
];
// Valódi duplikátumok: ugyanaz a feladat, ugyanazokkal a számokkal (claude/OSSZEFESULES_terv.md).
// Az elhagyott példa forrása a megtartott példa forrássorába kerül.
const DUP = { o1_01: 'ai1_01', o1_08: 'ai7_05', ai2_12: 'p2_05', o4_04: 'ai2_04', o4_01: 'p2_07', ai5_10: 'o1_06',
  o2_01: 'ai9_08', o2_02: 'ai7_09', o2_04: 'ai7_10', o2_05: 'ai7_07', o6_03: 'ai4_01', o6_04: 'ai4_08', o6_06: 'ai4_10',
  o7_03: 'ai8_02', o7_04: 'ai8_10', o8_01: 'ai9_01', o8_02: 'ai9_03', o8_04: 'ai9_10', o10_05: 'ai11_06' };
// Ugyanaz a feladat más részkérdésekkel vagy más kidolgozással: mindkettő megmarad, kereszthivatkozással.
const PAIR = [['p2_04', 'ai2_02'], ['p2_11', 'ai2_09'], ['ai5_04', 'o1_05'], ['ai5_06', 'o1_07'], ['ai6_03', 'o3_02'],
  ['ai10_03', 'o9_02'], ['ai10_04', 'o9_03'], ['ai10_06', 'o9_04']];

const SRC = {};
for (const f of TOPICS.flatMap(t => t.src)) SRC[f] = require('./data/' + f + '.js');
const ALL = {};
for (const [f, d] of Object.entries(SRC)) for (const e of d.ex) ALL[e.id] = { e, f };
const H = T.H;

// a forrásfejezet A1, A2 ... jelvényei a közös fejezetben folytatólagos számot kapnak
function badgeMap(t) {
  const map = {}; let n = 0;
  for (const f of t.src) { map[f] = {}; for (const a of SRC[f].alap) map[f][a.badge] = 'A' + (++n); }
  return map;
}
const reBadge = (s, m) => s.replace(/\((A\d+[^()]*)\)/g, (x, inner) => '(' + inner.replace(/\bA\d+\b/g, b => m[b] || b) + ')');

const symIndex = new Map(); // jel|jelentés -> {sym, mean, topics:Set, units:{}}
function collect(e, f, topic) {
  const plan = T.colorPlan(e);
  for (const [s, d, v] of T.symbolRows(e, { _file: f }, plan)) {
    if (!d) continue;
    const k = s + '|' + d;
    if (!symIndex.has(k)) symIndex.set(k, { sym: s, mean: d, topics: new Set(), units: {} });
    const r = symIndex.get(k); r.topics.add(topic);
    const u = v && v !== 'keresett' ? v.replace(/^\S+\s*/, '').trim() : '';
    if (u) r.units[u] = (r.units[u] || 0) + 1;
  }
}

function felvesz(sym, mean, unit, topic) {
  const k = sym + '|' + mean;
  if (!symIndex.has(k)) symIndex.set(k, { sym, mean, topics: new Set(), units: {}, unit });
  symIndex.get(k).topics.add(topic);
}

function chapterTex(t, ci) {
  const bm = badgeMap(t);
  let o = '% Generálva: html/build_konyv.js. Kézzel ne szerkeszd, a forrás a html/data mappa.\n';
  o += '\\chapter{' + T.sectionTitle(t.title) + '}\\label{tema' + (ci + 1) + '}\n';
  o += 'A fejezet forrásai: ' + t.src.map(f => ({ ch: 'a fő példatár', ai: 'az ALL-IN gyűjtemény', o: 'az „5-ösöm” gyűjtemény' })[f.replace(/\d+/, '')] + ' ' + SRC[f].num + '. fejezete (' + T.escText(SRC[f].title) + ')').join(', ') + '.\n';
  o += '\n\\section{Elméleti összefoglaló}\n';
  const seenT = new Set();
  for (const f of t.src) {
    const d = SRC[f];
    for (const a of d.alap.concat(d.elmelet || [])) {
      const key = a.title.toLowerCase();
      if (seenT.has(key)) continue; seenT.add(key);
      const b = bm[f][a.badge] || a.badge;
      o += '\\subsection{' + T.sectionTitle(b + '. ' + a.title) + '}\\label{' + f + '-' + a.id + '}\n' + H(reBadge(a.html, bm[f])) + '\n\n';
    }
  }
  let k = 0;
  for (const f of t.src) {
    for (const e0 of SRC[f].ex) {
      if (DUP[e0.id]) continue;
      const e = JSON.parse(reBadge(JSON.stringify(e0), bm[f]));
      e.num = String(++k);
      if (FELADAT[e0.id]) e.task = FELADAT[e0.id];
      const dups = Object.keys(DUP).filter(x => DUP[x] === e0.id).map(x => ALL[x].e.src);
      if (dups.length) e.src += '. Ugyanez a feladat itt is szerepel: ' + dups.join(', ');
      const pair = PAIR.find(p => p.includes(e0.id));
      if (pair) { const other = pair.find(x => x !== e0.id); e.src += '. Ugyanennek a feladatnak egy másik kidolgozása: \\ref{' + other + '}. szakasz'; }
      e.src += FELADAT[e0.id] ? '. A feladat szövege az átirat alapján szerkesztett, nem szó szerinti' : '. A feladat szövege a példatár szerkesztett változata, nem szó szerinti';
      collect(e, f, t.short);
      let ex = T.example(e, { _file: f }).replace(/\\textbackslash\{\}ref\\\{([^}]*?)\\\}/g, (m, id) => '\\ref{' + id.replace(/\\_/g, '_') + '}');
      if (KIEG[e0.id]) ex = ex.replace('\\begin{eredmeny}', KIEG[e0.id] + '\\begin{eredmeny}');
      if (JAV[e0.id]) { ex = javit(e0.id, ex, e.num); javitva.add(e0.id); }
      if (GYAK.JAV[e0.id]) { ex = GYAK.javit(e0.id, ex); javitva.add('gyak:' + e0.id); }
      if (FELV.JAV[e0.id]) { ex = FELV.javit(e0.id, ex); javitva.add('felv:' + e0.id); }
      if (JEGY.JAV[e0.id]) { ex = JEGY.javit(e0.id, ex); javitva.add('jegy:' + e0.id); }
      if (JELFIX.ERTEK[e0.id]) { ex = JELFIX.javit(e0.id, ex); javitva.add('jel:' + e0.id); }
      o += ex;
    }
    if (SRC[f].jav) o += '\n\\section{Javítások (' + T.escText(SRC[f].title) + ')}\\label{' + f + '-' + SRC[f].jav.id + '}\n' + H(SRC[f].jav.html) + '\n';
  }
  // a pótolt vizsgafeladatok a fejezet végére, hogy a korábbi számok ne változzanak
  for (const u of [...(UJ[ci + 1] || []), ...(GYAK.UJ[ci + 1] || []), ...(FELV.UJ[ci + 1] || []), ...(JEGY.UJ[ci + 1] || [])]) {
    let ex = u.tex(++k);
    if (FELV.JAV[u.id]) { ex = FELV.javit(u.id, ex); javitva.add('felv:' + u.id); }
    if (JEGY.JAV[u.id]) { ex = JEGY.javit(u.id, ex); javitva.add('jegy:' + u.id); }
    o += ex;
    for (const [s, d, , unit] of u.sym) felvesz(s, d, unit, t.short);
  }
  for (const [i, s, d, unit] of JEGYZEK) if (i === ci + 1) felvesz(s, d, unit, t.short);
  return { tex: o, n: k };
}

// ---------- mértékegység a jegyzékhez ----------
const BASE = { kHz: 'Hz', MHz: 'Hz', GHz: 'Hz', Hz: 'Hz', km: 'm', cm: 'm', m: 'm', mV: 'V', V: 'V', µs: 's', ms: 's', ns: 's', s: 's', 'kbit/s': 'bit/s', 'Mbit/s': 'bit/s', 'bit/s': 'bit/s', W: 'W', mW: 'W', dB: 'dB', dBm: 'dBm', dBW: 'dBW', Erl: 'Erl', perc: 's', óra: 's', bit: 'bit', byte: 'byte', Ω: 'Ω', '°': '°', '%': '1', Pa: 'Pa', Bd: 'Bd' };
function unitOf(r) {
  if (r.unit) return r.unit;
  const m = r.mean.toLowerCase(), s = r.sym;
  const R = [
    ...JELFIX.EGYSEG,
    [/valószínűség|csúcstényező|kódtávolság|hamming|súly|hibás bitek számának|várható|rekurzió|koordinát|origótól|színjel|színkülönbségi|világosság|sorszám|átvitele|láthatósági|szorzója/, '1'],
    [/sebesség(?!.*(bit|szimbólum|csomag|jelzési))/, 'm/s'], [/(^|\s)körfrekvencia/, 'rad/s'], [/fázislöket/, 'rad'], [/időállandó/, 's'], [/mátrix|paritásrész/, 'nincs'],
    [/hívásintenzitás/, 'hívás/s'], [/forgalom/, 'Erl'], [/tartási idő/, 's'], [/csomagsebesség/, 'csomag/s'],
    [/szimbólumsebesség|jelzési sebesség/, 'Bd'], [/bitsebesség|sávigény|bit\/s/, 'bit/s'],
    [/hangosságszint|phon/, 'phon'], [/hangnyomásszint|(^|\s)szint(je)?(\s|$)|szint az|csillapítás|jel-zaj viszony/, 'dB'],
    [/hangnyomás/, 'Pa'], [/hangintenzitás|intenzitás/, 'W/m²'], [/teljesítménysűrűség|spektrális sűrűség|sűrűség-spektrum/, 'W/Hz'],
    [/térerősség/, 'V/m'], [/teljesítmény/, 'W'], [/sávszélesség|frekvenci|löket(?!.*fázis)|sávja|\$f_s\$/, 'Hz'],
    [/fázislöket|fázis|szög/, 'rad vagy °'],
    [/amplitúdó|feszültség|csúcsérték|egyenszint|kilengés|burkoló|effektív érték|pillanatnyi érték|elemi jel|együtthatója|minta értéke|mintavevő kimenete|időrésben vett|legnagyobb értéke|-jel|jel, [sx]\(t\)|bemenő szinusz|összegjel|különbségi/, 'V'],
    [/időállandó|idő|periódus|pillanat/, 's'], [/ellenállás/, 'Ω'], [/felület|terület/, 'm²'],
    [/távolság|magasság|hullámhossz|átmérő|sugár|útkülönbség/, 'm'],
    [/kódszóhossz|kódszó hossza|kódszavának hossza|hossza bitben|üzenet hossza|bitszám/, 'bit'], [/hossz/, 'byte'],
    [/tényező|arány|mélység|kihasználtság|hatásfok|reflexiós|nyereség|hányad|száma/, '1'],
    [/entrópia|információ/, 'bit'],
  ];
  for (const [re, u] of R) if (re.test(m)) return u;
  const us = Object.keys(r.units).map(u => BASE[u] || u);
  if (us.length) return us[0];
  return 'nincs';
}
T.setUnitFn((sym, mean) => UTEX(unitOf({ sym, mean, units: {} })));
const UTEX = u => T.escText(u).replace('Ω', '$\\Omega$').replace('²', '\\textsuperscript{2}');

function symbolIndex() {
  const sk = k => k.replace(/\\(mathbf|mathcal|mathsf|hat|bar|Delta|text|mathrm|operatorname)/g, '').replace(/[\\{}]/g, '');
  const greek = k => /^\\[a-zA-Z]/.test(k.replace(/\\(mathbf|mathcal|hat|bar|text|mathrm)\s*\{?/g, '')) ? 1 : 0;
  const rows = [...symIndex.values()].sort((a, b) => greek(a.sym) - greek(b.sym) || sk(a.sym).localeCompare(sk(b.sym), 'hu') || a.sym.length - b.sym.length || a.mean.localeCompare(b.mean, 'hu'));
  // névütközés: ugyanaz a betű (index nélkül) több témakörben más jelentéssel
  let o = '% Generálva: html/build_konyv.js\n\\chapter{Jelölések jegyzéke}\\label{jelolesek}\n';
  o += 'A tárgyban kevés betűre sok mennyiség jut, ezért ugyanaz a jel a különböző témakörökben, sőt néha egy témakörön belül is mást jelenthet. Az alábbi jegyzék a könyv összes feladatának jeleit sorolja fel, a mellékképletekben előfordulókat is. Minden jelentés külön sort kap, a harmadik oszlop a mértékegységet, a negyedik azt mondja meg, melyik témakörben jelenti ezt a jel. Ahol a mértékegység helyén „nincs” áll, ott a jel nem mennyiség (halmaz, mátrix, kódszó), ahol „1”, ott mértékegység nélküli arányszám. A feladatokban mindig a „Jelölések ebben a feladatban” táblázat a mérvadó.\n\n\\input{nevutkozes}\n\n';
  o += '{\\small\\renewcommand{\\arraystretch}{1.15}\\begin{longtable}{@{}>{\\raggedright\\arraybackslash}p{2.2cm}>{\\raggedright\\arraybackslash}p{7.1cm}>{\\raggedright\\arraybackslash}p{1.9cm}>{\\raggedright\\arraybackslash}p{3.0cm}@{}}\\toprule\n\\textbf{Jel} & \\textbf{Jelentés} & \\textbf{Egység} & \\textbf{Témakör}\\\\\\midrule\\endhead\n';
  o += rows.map(r => '$' + T.mathFix(T.symTex(r.sym)) + '$ & ' + H(r.mean) + ' & ' + UTEX(unitOf(r)) + ' & ' + T.escText([...r.topics].join(', ')) + '\\\\').join('\n');
  o += '\n\\bottomrule\\end{longtable}}\n';
  // segédlista a kézi névütközés-dobozhoz
  const byLetter = {};
  for (const r of rows) { const L = sk(r.sym).replace(/[_^(].*$/, ''); (byLetter[L] = byLetter[L] || new Set()).add(r.mean); }
  fs.writeFileSync(path.join(require('os').tmpdir(), 'nevutkozes_jeloltek.txt'), Object.entries(byLetter).filter(([, v]) => v.size >= 3).sort((a, b) => b[1].size - a[1].size).map(([k, v]) => k + ' (' + v.size + '): ' + [...v].join(' | ')).join('\n') + '\n');
  return { tex: o, n: rows.length };
}

// ---------- könyv ----------
fs.mkdirSync(path.join(OUT, 'fejezetek'), { recursive: true });
const PRE = fs.readFileSync(path.join(OUT, 'preambulum.tex'), 'utf8');
let stat = [];
const chs = TOPICS.map((t, i) => { const c = chapterTex(t, i); fs.writeFileSync(path.join(OUT, 'fejezetek', 'tema' + String(i + 1).padStart(2, '0') + '.tex'), c.tex); stat.push(t.title + ': ' + c.n); return c; });
for (const id of Object.keys(JAV)) if (!javitva.has(id)) throw new Error('nem futott le a javítás: ' + id);
for (const id of Object.keys(GYAK.JAV)) if (!javitva.has('gyak:' + id)) throw new Error('nem futott le a gyakorlati kiegészítés: ' + id);
for (const id of Object.keys(FELV.JAV)) if (!javitva.has('felv:' + id)) throw new Error('nem futott le a felvétel kiegészítése: ' + id);
for (const id of Object.keys(JEGY.JAV)) if (!javitva.has('jegy:' + id)) throw new Error('nem futott le a jegyzet kiegészítése: ' + id);
for (const id of Object.keys(JELFIX.ERTEK)) if (!javitva.has('jel:' + id)) throw new Error('nem futott le a táblázatjavítás: ' + id);
const si = symbolIndex();
fs.writeFileSync(path.join(OUT, 'jelolesek.tex'), si.tex);
let main = '% Generálva: html/build_konyv.js. Fordítás: pdflatex (kétszer), xelatex vagy tectonic.\n\\input{preambulum}\n\\begin{document}\n\\frontmatter\n\\input{cimlap}\n\\input{hasznalat}\n\\tableofcontents\n\\mainmatter\n\\input{jelolesek}\n\\input{matek}\n';
main += TOPICS.map((t, i) => '\\input{fejezetek/tema' + String(i + 1).padStart(2, '0') + '}').join('\n') + '\n\\input{kepletek}\n\\end{document}\n';
fs.writeFileSync(path.join(OUT, 'infokomm_tankonyv.tex'), main);
console.log(stat.join('\n') + '\nÖsszesen ' + chs.reduce((a, c) => a + c.n, 0) + ' feladat, ' + si.n + ' jegyzéksor.');
if (T.PROBLEMS.length) console.log('Problémák (' + T.PROBLEMS.length + '):\n' + [...new Set(T.PROBLEMS)].slice(0, 40).join('\n'));
