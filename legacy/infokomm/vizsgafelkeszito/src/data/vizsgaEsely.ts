// Vizsga-esély jelvény a kvízkártyákon, a 2024–2026-os 8 vizsgasor elemzése alapján.
// KÁRTYÁNKÉNT, kézzel eldöntve (vizsgaEselyKezi.ts): a címke csak akkor kerül rá, ha pontosan az a kérdés/képlet
// kihagyhatatlan lépés valamelyik 2024–26-os vizsgafeladat megoldásában (v26_xx = a Vizsgak_2024_26 PDF feladatai).
// (2024.06.14, 2024.06.21, 2025.01.09, 2025.06.06, 2025.06.13, EV 2026.06.02, 2026 2. vizsga, EV 2026.12.14; hálózat nélkül).
//
// 🎯 Januárra várható: kihagyhatatlan egy olyan feladathoz, amelynek típusa nagy eséllyel jön januárban
//    (szuperhet, QAM, blokk-kód, Huffman, cellás, ill. a 2026 nyári sorok decemberben nem kérdezett feladatai).
// 🔁 Visszatérő: kihagyhatatlan egy 2024–26-ban többször előforduló feladattípushoz.
//
// A címkék mind látszanak (saját ★/⊖ és ezek is); csak a kártya SZÍNEZÉSÉBEN erősebb a saját jelölés.
import type { QuizItem } from '../engine/types'
import { KEZI } from './vizsgaEselyKezi'

export type Esely = 'varhato' | 'gyakori'
/** az összes címke, amire szűrni lehet: saját (★, ⊖, jelöletlen) és vizsga-esély */
export type Cimke = 'csillag' | 'anti' | 'jeloletlen' | Esely

export const ESELY_INFO: Record<Esely, { cimke: string; ikon: string; leiras: string }> = {
  varhato: {
    cimke: 'Januárra várható',
    ikon: '🎯',
    leiras: 'Ez a kérdés kihagyhatatlan lépés egy olyan vizsgafeladatban, amelynek típusa nagy eséllyel jön a januári első vizsgán (szuperhet, QAM, blokk-kód, Huffman, cellás, 2026 nyári feladatok).',
  },
  gyakori: {
    cimke: 'Visszatérő',
    ikon: '🔁',
    leiras: 'Ez a kérdés kihagyhatatlan lépés egy 2024–26-ban többször visszatérő vizsgafeladat-típusban.',
  },
}

/** a vizsgafeladatok rövid neve (a PDF-ből) */
export const FELADAT_NEV: Record<string, string> = {
  v26_a1: 'Szuperhet 4–5 MHz', v26_a2: 'Szuperhet KF 1,6 MHz', v26_a3: 'Szuperhet 3,8/5,4 MHz', v26_a4: 'CCIR FM-vevő',
  v26_a5: 'Szögmodulált jel „+9”', v26_a6: 'PM műholdas vétel', v26_a7: '2-FSK oszcilloszkóp', v26_a8: 'AM [2+x(t)]', v26_a9: 'AM-DSB Kossuth',
  v26_b1: 'PAM 120 kBd', v26_b8: 'PAM 1,05/0,15', v26_b9: 'PAM cos²', v26_b2: '32-QAM', v26_b3: '8-QAM', v26_b4: '4-QAM RS', v26_b5: '64-QAM FEC',
  v26_b6: 'Gombfoci DVB-T/FM', v26_b7: 'Kétutas terjedés',
  v26_c1: '(5,3) kód', v26_c2: '(7,2) kód', v26_c3: 'Ismétlő kód', v26_c4: '(7,4) kód', v26_c5: '(8,3) kód szindróma',
  v26_c6: 'Huffman 3 azonos bit', v26_c7: 'Összes Huffman-kód', v26_c8: 'Huffman 11 szimbólum',
  v26_d1: 'Győr cellák', v26_d2: 'Három szolgáltató FRF', v26_d3: '170 km² FRF 7', v26_d4: 'SIM, TMSI, IMEI', v26_d5: 'SMS útja',
  v26_d6: 'Barangolás jelölőnégyzetek', v26_d7: 'Erlang 7 hívás/perc', v26_d8: 'Erlang mérési táblázat',
  v26_e6: 'Hallás', v26_e7: 'Színkülönbségi jelek', v26_e8: 'Fekete-fehér kép',
}

/** a két címke egymástól független: egy kérdés lehet egyszerre várható és visszatérő is */
export interface EselyCimkek { varhato: boolean; gyakori: boolean; feladatok: string[]; indok: string }

/** id → címkék, a kézi táblázatból; ami nincs benne, annak nincs címkéje */
export function eselyTerkep(items: QuizItem[]): Map<string, EselyCimkek> {
  return new Map(items.map((q) => {
    const k = KEZI[q.id]
    return [q.id, k ? { varhato: k[0], gyakori: k[1], feladatok: k[2], indok: k[3] } : { varhato: false, gyakori: false, feladatok: [], indok: '' }]
  }))
}
