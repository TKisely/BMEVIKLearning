import type { QuizItem } from '../../engine/types'

// Pótlás, rádió blokk (v26_a1–a6, a8, a9 + közös b-lépések). Sorok: 2024.06.14, 2024.06.21, 2025.01.09,
// 2025.06.06, 2025.06.13, EV 2026.06.02, 2026 2. vizsga, EV 2026.12.14.
// Lépés → sorok (db) → lefedő kártya:
// - tükörfrekvencia fogalma: a1, a2, a3, a4, a6 → 06.14, 06.21, 01.09, 06.06, EV06.02, 2026/2, EV12.14 (7) → kv11_017
// - f_t = f_be ± 2 f_KF: ugyanaz a 7 sor → kv11_007, kv11_103, kv11_204
// - f_LO = f_be ± f_KF (felső/alsó keverés): a1, a2, a3, a4, a6 → 7 sor → kv11_006, kv11_201, kv11_203
// - keverésirány a tükör helyéből (AL RF-szűrő ⇒ felső; foglalt felső sáv ⇒ alsó): a1, a2, a6
//   → 06.14, 06.21, 01.09, EV06.02, EV12.14 (5; a3-mal 06.06 is: 6) → csak feladatspecifikus (kv11_501, kv07_507) → ÚJ: kv11_701
// - Carson B ≈ 2(Δf + f_m): a2, a4, a6, a7 → 06.14, 06.21, 01.09, 06.13, 2026/2 (5) → kv07_001, kv07_102
// Küszöb alatt (nem kell kártya): FM-sztereó MPX (a3, a4, b6: 4), FM/PM döntés (a5, a6: 4), Φ_D = Δf/f_m (a5, a7: 3),
// ω/2π ms→kHz (a5: 2), KF-sáv = Carson (a4: 1), AM m, CF (a8, a9: 2), kétutas r_k, P~1/r² (a9, b7: 2).
export const items: QuizItem[] = [
  {
    id: 'kv11_701', tema: 11, kind: 'lépés',
    feladat: 'Szuperheterodin vevő: adott az RF-szűrő típusa (pl. aluláteresztő), vagy az, hogy a vételi sáv fölött vagy alatt szól-e erős adó. A tükörfrekvencia $f_t=f_\\mathrm{be}\\pm2f_\\mathrm{KF}$',
    q: 'Mi alapján döntöd el, hogy alsó vagy felső keverést használ a vevő?',
    correct: 'Úgy, hogy a tükörsáv oda essen, ahol az RF-szűrő elnyom, vagy nincs adó',
    wrong: [
      { text: 'Az oszcillátor a vett jel alatt van, egy KF-nyire', tema: 11, is: 'Ez az alsó keverés definíciója: $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$.' },
      { text: 'A KF-szűrő egyetlen adás Carson-sávját engedi át', tema: 7, is: 'Így méretezed a KF-szűrő sávszélességét: $B_\\mathrm{KF}\\approx2(\\Delta f+f_m)$ (CCIR FM-vevő feladat).' },
    ],
    why: 'A tükröt a keverő után már semmi nem választja le, ezért a keverő előtt kell elnyomni. Felső keverésnél a tükör a sáv fölé esik ($f_\\mathrm{be}+2f_\\mathrm{KF}$), alsónál alá ($f_\\mathrm{be}-2f_\\mathrm{KF}$). Aluláteresztő RF-szűrő csak felül nyom el $\\Rightarrow$ felső keverés; felüláteresztő $\\Rightarrow$ alsó. Ha fölötte erős adó (pl. lokátor) van, alatta üres a sáv $\\Rightarrow$ alsó keverés.',
    jel: [
      ['f_t', 'tükörfrekvencia [MHz]'],
      ['f_\\mathrm{be}', 'a vett adó frekvenciája [MHz]'],
      ['f_\\mathrm{KF}', 'középfrekvencia [MHz]'],
      ['f_\\mathrm{LO}', 'a helyi oszcillátor frekvenciája [MHz]'],
      ['B_\\mathrm{KF}', 'a KF-szűrő sávszélessége [kHz]'],
      ['\\Delta f', 'frekvencialöket [kHz]'],
      ['f_m', 'a moduláló jel legnagyobb frekvenciája [kHz]'],
    ],
    source: 'pótlás: 2024–26 vizsgák (a1, a2, a6: keverésirány a tükör helyéből), 5/8 sor',
  },
]
