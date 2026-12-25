// Januári próbavizsgák: rögzített 8 feladatos sorok a 2024–26-os vizsgák feladataiból.
// Az összeállítás alapja a 8 vizsgasor elemzése (2024.06.14 … 2026.12.14): minden sorban volt
// rádió, kódolás és mobil, 7/8-ban digitális átvitel; a hálózatos rész a tárgykódunkban nincs.
// Ugyanez a négy sor a Vizsgak_2024_26 PDF „Próbavizsgák” fejezetében is (megoldáslinkekkel).

export interface Probavizsga {
  id: string
  nev: string
  leiras: string
  perc: number
  taskIds: string[]
}

export const PROBAVIZSGAK: Probavizsga[] = [
  {
    id: 'pv1',
    nev: '1. próbavizsga',
    leiras: 'A legvalószínűbbek: a 2026 nyári sorok decemberben ki nem kérdezett feladatai',
    perc: 90,
    taskIds: ['v26_a4', 'v26_b4', 'v26_b9', 'v26_c4', 'v26_c8', 'v26_d6', 'v26_d7', 'v26_e8'],
  },
  {
    id: 'pv2',
    nev: '2. próbavizsga',
    leiras: 'A 2024–25-ös ismétlődők: PM 12 GHz, 32-QAM, Huffman 3 bit, SIM/TMSI/IMEI',
    perc: 90,
    taskIds: ['v26_a2', 'v26_a6', 'v26_b2', 'v26_b8', 'v26_c2', 'v26_c6', 'v26_d4', 'v26_d3'],
  },
  {
    id: 'pv3',
    nev: '3. próbavizsga',
    leiras: 'Szuperhet + MPX, kétutas AM-vétel, 64-QAM, DVB-T, szindróma-dekódolás, SMS útja',
    perc: 90,
    taskIds: ['v26_a3', 'v26_a9', 'v26_b5', 'v26_b6', 'v26_c5', 'v26_c7', 'v26_d5', 'v26_e7'],
  },
  {
    id: 'pv4',
    nev: '4. próbavizsga',
    leiras: 'A ritkábbak is: FSK az oszcilloszkópon, AM-csúcstényező, kétutas terjedés, Erlang-táblázat',
    perc: 90,
    taskIds: ['v26_a7', 'v26_a8', 'v26_b3', 'v26_b7', 'v26_c1', 'v26_c3', 'v26_d1', 'v26_d8'],
  },
]
