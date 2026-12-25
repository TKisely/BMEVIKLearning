// Fogalom- és jelszótár: egy azonosítóhoz minden elfogadott írásmód.
// A normalizálás (normalize.ts) után hasonlítunk, ezért kis/nagybetű, ékezet, '_', '{}', szóköz, kötőjel nem számít.
// Új fogalom: vedd fel ide, és a feladatban az 'accept' listában az azonosítóval hivatkozz rá.

export const ALIASES: Record<string, string[]> = {
  // --- szuperheterodin ---
  tukorfrekvencia: ['ft', 'f_t', 'f_tükör', 'ftukor', 'tükörfrekvencia', 'tükör frekvencia', 'tükör', 'képfrekvencia', 'image frekvencia', 'image'],
  kozepfrekvencia: ['fkf', 'f_KF', 'KF', 'középfrekvencia', 'közép frekvencia', 'IF', 'f_IF', 'fif'],
  helyi_oszcillator: ['fLO', 'f_LO', 'LO', 'helyi oszcillátor', 'oszcillátor', 'helyioszcillátor', 'fosc', 'f_osc', 'fo'],
  felso_keveres: ['felső keverés', 'felső', 'felülről keverés', 'fLO > fbe', 'felso'],
  also_keveres: ['alsó keverés', 'alsó', 'alulról keverés', 'also'],
  // --- moduláció ---
  frekvencialoket: ['Δf', 'delta f', 'deltaf', 'df', 'frekvencialöket', 'löket', 'frekvencia löket', 'fD', 'f_D'],
  fazisloket: ['Δφ', 'delta phi', 'deltaphi', 'dphi', 'fázislöket', 'fázis löket', 'β', 'beta', 'modulációs index', 'mod index'],
  modulacios_melyseg: ['m', 'modulációs mélység', 'mélység', 'modulációs fok'],
  vivofrekvencia: ['fv', 'f_v', 'fc', 'f_c', 'vivőfrekvencia', 'vivő frekvencia', 'vivő'],
  csucstenyezo: ['c', 'csúcstényező', 'crest factor', 'cf', 'csúcs tényező'],
  szimbolumsebesseg: ['Rs', 'R_s', '1/T', 'szimbólumsebesség', 'szimbólum sebesség', 'jelzési sebesség', 'baud', 'vs', 'v_s'],
  bitsebesseg: ['Rb', 'R_b', 'bitsebesség', 'bit sebesség', 'adatsebesség', 'vb', 'v_b'],
  savszelesseg: ['B', 'sávszélesség', 'sáv szélesség', 'BW'],
  // --- PAM ---
  szimbolumkozti_athallas: ['ISI', 'szimbólumközti áthallás', 'szimbólumközi áthallás', 'áthallás', 'intersymbol interference'],
  szemabra: ['szemábra', 'szem ábra', 'eye diagram'],
  // --- GSM ---
  hlr: ['HLR', 'Home Location Register', 'honos helyregiszter'],
  vlr: ['VLR', 'Visitor Location Register', 'látogatói helyregiszter'],
  msc: ['MSC', 'Mobile Switching Centre', 'mobilkapcsoló központ'],
  gmsc: ['GMSC', 'Gateway MSC', 'kapu MSC', 'átjáró MSC'],
  bsc: ['BSC', 'Base Station Controller', 'bázisállomás-vezérlő'],
  bts: ['BTS', 'Base Transceiver Station', 'bázisállomás', 'adó-vevő állomás'],
  auc: ['AuC', 'AUC', 'Authentication Centre', 'hitelesítő központ'],
  eir: ['EIR', 'Equipment Identity Register', 'készülékazonosító regiszter', 'tiltólista'],
  smsc: ['SMSC', 'SMS központ', 'SMS-C', 'üzenetközpont'],
  msrn: ['MSRN', 'Mobile Station Roaming Number', 'barangolási szám'],
  // --- forgalom ---
  erlang_b: ['Erlang-B', 'ErlangB', 'Erlang B', 'Erlang-féle B', 'Erlang 1. képlet', 'Erlang első képlete'],
  blokkolas: ['B', 'blokkolás', 'blokkolási valószínűség', 'torlódás', 'veszteség', 'Pb', 'P_B'],
  forgalom: ['A', 'forgalom', 'felajánlott forgalom', 'forgalmi intenzitás'],
  // --- forráskódolás ---
  entropia: ['H', 'entrópia', 'entropia', 'H(X)'],
  kraft: ['Kraft', 'Kraft-egyenlőtlenség', 'Kraft egyenlőtlenség', 'Kraft-McMillan', 'McMillan'],
  prefix_kod: ['prefix kód', 'prefixkód', 'prefix', 'előtag-mentes kód'],
  huffman: ['Huffman', 'Huffman-kód', 'Huffman kód'],
  // --- igen / nem ---
  igen: ['igen', 'i', 'yes', 'y', 'van', 'alkalmas', 'lehet', 'igaz', 'létezik'],
  nem: ['nem', 'n', 'no', 'nincs', 'nem alkalmas', 'nem lehet', 'hamis', 'nem létezik'],
}

/** görög betűk és hálózatnevek egységes alakja (a normalizálás előtt) */
export const GREEK: [RegExp, string][] = [
  [/α|alpha/gi, 'alfa'],
  [/β/gi, 'beta'],
  [/Δ|δ/g, 'delta'],
  [/φ|ϕ/g, 'phi'],
  [/λ/g, 'lambda'],
  [/µ|μ/g, 'u'],
  [/Ω/g, 'ohm'],
]
