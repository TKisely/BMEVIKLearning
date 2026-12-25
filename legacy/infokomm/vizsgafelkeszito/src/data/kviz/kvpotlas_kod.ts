import type { QuizItem } from '../../engine/types'

// Pótlás, kód-terület (v26_c1–c8): elemi lépések, ≥5/8 vizsgasorban.
// Kódfeladatos sorok: 2024.06.14 (c1), 2025.01.09 (c2), EV 2026.06.02 (c3),
// 2026 2. vizsga (c4), EV 2026.12.14 ((6,3) kód, rokona c5). Huffman-sorok:
// 2024.06.21, 2025.06.06 (c6), 2025.06.13 (c7), 2026 2. vizsga (c8) = legfeljebb 4/8.
//
// Lépés                                                     sorok  kártya
// d_min = a kódszópárok legkisebb Hamming-távolsága           5    HIÁNYZOTT -> kv04_701
//   (c1, c2 nemlineáris!, c3, c4, EV 12.14)
// t = floor((d_min-1)/2)                                      5    kv04_006
// jelzés: d_min-1                                             4    kv04_007
// d_min = legkisebb nem nulla súly (lineáris)                 4    kv04_005
// 2^k kódszó / k = ld(kódszavak száma)                         4    kv04_301
// G = [I|B], G sorai = egységüzenetek kódszavai, c = uG        4    kv04_001, kv04_002
// linearitás: 0 kódszó, kódszavak XOR-ja kódszó               4    (nincs, <5)
// H^T = [B; I], szindróma n-k bit, s = vH^T                   3    kv04_002, kv04_003
// Hamming-korlát                                              2    kv04_008
// Huffman-összevonás                                          4    kv03_003, kv03_101
// átlagos kódszóhossz, entrópia, Kraft                       <=3   kv03_104, kv03_105, kv03_204

export const items: QuizItem[] = [
  {
    id: 'kv04_701', tema: 4, kind: 'fogalom',
    q: 'Mi a $d_{\\min}$ kódtávolság tetszőleges (akár nem lineáris) blokk-kódnál?',
    correct: 'a kódszópárok Hamming-távolságainak minimuma',
    wrong: [
      { text: 'a legkisebb súlyú nem nulla kódszó súlya', tema: 4, is: 'Ez csak lineáris kódnál igaz rövidítés: ott két kódszó XOR-ja is kódszó, így a távolság egy kódszó súlya.' },
      { text: 'a paritásbitek száma plusz egy', tema: 4, is: 'Ez a Singleton-korlát: $d_{\\min}\\le n-k+1$, csak felső korlát a kódtávolságra.' },
    ],
    why: 'Két szó Hamming-távolsága az eltérő bithelyek száma, $d(\\mathbf a,\\mathbf b)=w(\\mathbf a\\oplus\\mathbf b)$; $d_{\\min}$ ennek a legkisebb értéke az összes kódszópár között. Nem lineáris kódnál (pl. a $00\\to1100101$ összerendelésnél, ahol a $00$ kódszava nem csupa nulla) nincs $G$ és $H$: mind az $M(M-1)/2$ párt végig kell számolni.',
    jel: [['d_{\\min}', 'kódtávolság: két kódszó legkisebb Hamming-távolsága [bit]'], ['d(\\mathbf a,\\mathbf b)', 'két szó Hamming-távolsága: az eltérő helyek száma [bit]'], ['w(\\cdot)', 'súly: az $1$-esek száma [bit]'], ['\\oplus', 'mod 2 összeadás (XOR)'], ['\\mathbf a,\\mathbf b', 'két $n$ bites szó'], ['M', 'a kódszavak száma [db]'], ['n', 'a kódszó hossza [bit]'], ['k', 'az üzenet hossza [bit]'], ['G', 'generátormátrix'], ['H', 'paritásellenőrző mátrix']],
    source: 'pótlás: 2024–26 vizsgák (c1–c4, EV 2026.12.14 (6,3) kód), 5/8 sor',
  },
]
