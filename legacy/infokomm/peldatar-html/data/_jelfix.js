// A generált jelölés-táblázatok javításai (2026-11-22-i átnézés): jelentés, érték, mértékegység.
// CSAK az egykötetes tankönyv használja, a Tankonyv/ kötetek változatlanok.
'use strict';
const R = String.raw;
const VIVO = 'a vivő amplitúdója, egyben a burkoló középértéke';
const JELENTES = {
  ai4_12: { B: 'a jel sávszélessége', p: 'egy kvantálási szint valószínűsége' },
  p6_05: { p_1: 'az első szimbólum valószínűsége' },
  ai5_02: { U: VIVO }, ai5_03: { U: VIVO }, ai5_04: { U: VIVO }, ai5_05: { U: VIVO }, ai5_06: { U: VIVO }, ai5_07: { U: VIVO }, ai5_09: { U: VIVO },
  ai5_11: { A: 'A paraméter a képletben, a vivő tagjának szorzója', C: 'C paraméter a képletben, a moduláló tag szorzója' },
  ai5_15: { m: 'a moduláló jel, m(t)' },
  ai9_08: { M: 'a konstelláció pontjainak száma' }, ai9_09: { M: 'a konstelláció pontjainak száma' },
};
// értékoszlop: [régi, új]
const ERTEK = {
  p6_01: [[R`& $32$\,s\\`, R`& $32$\\`], [R`& $33$\,s\\`, R`& $33$\\`]],
  o10_03: [[R`& $21$\,m\\`, R`& $21$\\`]],
  o5_01: [[R`& $20$\,dB\\`, R`& $20$\,dBW\\`]],
  p2_03: [[R`& $50$\\`, R`& $50$\,$\Omega$\\`]],
  ai5_09: [[R`& $50$\\`, R`& $50$\,$\Omega$\\`]],
  p2_05: [[R`& $40$\\`, R`& $40$\,kHz\\`]],
  p2_06: [[R`& $60$\\`, R`& $60$\,kHz\\`]],
  p2_09: [[R`& $19$\\`, R`& $19$\,kHz\\`]],
  ai9_03: [[R`& $24\ldots36$\\`, R`& $24\ldots36$\,MHz\\`]],
  ai9_04: [[R`& $10{,}7\ldots11{,}7$\\`, R`& $10{,}7\ldots11{,}7$\,GHz\\`]],
  o6_02: [[R`& $20000$\\`, R`& $20\,000$\,Bd\\`]],
  ai8_05: [[R`& $10^{-9}$\\`, R`& $10^{-9}$\,W/m\textsuperscript{2}\\`]],
  ai11_02: [[R`& $1{,}5$\\`, R`& $1{,}5$\,nap\\`]],
};
// az általános szabályok előtt futnak: a „sebesség” és a „szög” szórészlet tévesztette meg őket
const EGYSEG = [
  [/szimbólumsebesség|jelzési sebesség/, 'Bd'], [/csomagsebesség/, 'csomag/s'], [/bitsebesség/, 'bit/s'],
  [/négyszögjel amplitúdója|^a szögmodulált jel$/, 'V'],
  [/a teljesítménysűrűség a főirányban|izotróp antenna teljesítménysűrűsége/, 'W/m²'],
  [/a forrás entrópiája/, 'bit'], [/tartási ideje/, 's'], [/x értéke a zónahatáron|segédváltozó, \$\\theta/, 'rad'],
  [/eléri a nullát/, 'Hz'], [/moduláló jel, m\(t\)/, 'V'], [/a spektrum értéke 0 hz-en/, 'V/Hz'],
];
function elokeszit(JEL) {
  for (const [id, j] of Object.entries(JELENTES)) JEL[id] = Object.assign({}, JEL[id], j);
}
function javit(id, tex) {
  for (const [mit, mire] of ERTEK[id]) {
    const n = tex.split(mit).length - 1;
    if (n !== 1) throw new Error(id + ': ' + n + ' táblázatsor erre: ' + mit);
    tex = tex.replace(mit, () => mire);
  }
  return tex;
}
module.exports = { JELENTES, ERTEK, EGYSEG, elokeszit, javit };
