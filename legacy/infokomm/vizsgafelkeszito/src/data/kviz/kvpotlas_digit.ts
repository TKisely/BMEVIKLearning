import type { QuizItem } from '../../engine/types'

// Pótlás, digit terület (v26_b1–b9). Lépések, amelyeket a 8 vizsgasorból (2024.06.14, 2024.06.21,
// 2025.01.09, 2025.06.06, 2025.06.13, EV 2026.06.02, 2026 2. vizsga, EV 2026.12.14) legalább 5 használ:
//  - R_b = R_s·log2 M (bit/szimbólum): 7/8 (minden sor 2025.06.06 kivételével) – lefedi kv08_001, kv09_003, kv09_002
//  - B = R_s(1+α) vivős jelre, R_s = B/(1+α): 5/8 (06.14, 06.13, EV06.02, 2026/2, EV12.14) – lefedi kv09_004, kv09_104, kv11_011
//  - kódarány k/n (RS, C(n,k), FEC): 7/8 (06.14, 06.21, 01.09, 06.13, EV06.02, 2026/2, EV12.14) – lefedi kv04_302, kv11_013, kv11_303
//  - Bd mint mértékegység: 7/8 – lefedi kv08_002, kv09_014
//  - melyik a nettó (felhasználói, kódolás előtti) és melyik a bruttó (csatornán átvitt) bitsebesség:
//    7/8 (b2, b3, b4, b5, b6 alapján: 06.14, 06.21, 01.09, 06.13, EV06.02, 2026/2, EV12.14) – NINCS kártya → kv09_701
// 5 alatti (nem pótolva): Nyquist B_min = R_s/2 (3/8), log2 M felfelé kerekítése (3/8), QAM-konstelláció és küszöbök (3/8),
//  nettóból bruttó n/k-val (2/8), OFDM R_s (2/8), FM-sztereó MPX (3/8 a3-mal), kétutas zónahatár (2/8 a9-cel).

export const items: QuizItem[] = [
  {
    id: 'kv09_701', tema: 9, kind: 'fogalom',
    q: 'Hibavédő kódolású átvitelnél melyik a nettó bitsebesség?',
    correct: 'A felhasználói (forrás-) adatoké, a kódolás előtt',
    wrong: [
      { text: 'A csatornán átvitt összes bité, a kódolás után', tema: 9, is: 'Ez a bruttó bitsebesség: $v_\\text{br}=R_s\\log_2M$, ebben a hibavédő bitek is benne vannak.' },
      { text: 'A másodpercenként küldött szimbólumok száma', tema: 8, is: 'Ez a jelzési (szimbólum-) sebesség, $R_s$, mértékegysége a baud.' },
    ],
    why: 'A kód $k$ hasznos bithez $n\\ge k$ bitet küld, ezért $v_\\text{n}=v_\\text{br}\\cdot\\frac kn<v_\\text{br}$. A „felhasználók számára elérhető” vagy „a forrásnál mért” sebesség a nettó; a modulációból ($R_s\\log_2M$) a bruttó jön ki.',
    pelda: '8-QAM, C(216,180), nettó $40\\,\\mathrm{Mbit/s}$: $v_\\text{br}=40\\cdot\\frac{216}{180}=48\\,\\mathrm{Mbit/s}$, $R_s=48/3=16\\,\\mathrm{MBd}$.',
    jel: [
      ['v_\\text{n}', 'nettó (hasznos) bitsebesség [bit/s]'],
      ['v_\\text{br}', 'bruttó (csatorna-) bitsebesség [bit/s]'],
      ['R_s', 'szimbólumsebesség [Bd]'],
      ['M', 'a konstelláció pontjainak száma [–]'],
      ['k', 'hasznos bitek (bájtok) száma egy kódszóban [–]'],
      ['n', 'a kódszó hossza [bit vagy bájt]'],
    ],
    source: 'pótlás: 2024–26 vizsgák (b2–b6 QAM, DVB-T), 7/8 sor',
  },
]
