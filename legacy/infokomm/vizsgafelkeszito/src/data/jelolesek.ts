// Jelölésjegyzék: fogalmanként EGY jel az egész appban (kvíz, feladatok, kártyák, képletgyűjtemény, 2021).
// A jelolesek.test.ts ellenőrzi: a `kerul` változat sehol nem fordulhat elő az adott jelentésben,
// és egy jeltáblában ugyanaz a fogalom nem kaphat két jelet.
// Új tartalomnál innen vedd a jelet. Ha a forrás (tankönyv, Koma, régi vizsga) mást használ,
// azt a magyarázatban zárójelben megemlítheted, de a képletben a kanonikus jel álljon.

export interface Jeloles {
  fogalom: string
  jel: string // KaTeX
  /** kerülendő írásmódok; `mindenhol`: a jel sehol nem állhat így, `leiras`: csak az ilyen leírású jeltábla-sorban tilos */
  kerul: { jel: string; mindenhol?: boolean; leiras?: RegExp; megj?: string; hol?: string }[]
}

export const JELOLESEK: Jeloles[] = [
  {
    fogalom: 'vett (bemeneti) jel frekvenciája szuperheterodin vevőben',
    jel: 'f_\\mathrm{be}',
    kerul: [
      { jel: 'f_v', hol: 'tankönyv 9. fej.', leiras: /vett (jel|adó)|bemeneti jel/, megj: 'a tankönyv 9. fejezete f_v-t ír, de az f_v az appban a vivőfrekvencia' },
      { jel: 'f', leiras: /vett jel frekvenciája/ },
    ],
  },
  {
    fogalom: 'helyi oszcillátor frekvenciája',
    jel: 'f_\\mathrm{LO}',
    kerul: [
      { jel: 'f_o', hol: 'régi kidolgozások', leiras: /oszcillátor/ },
      { jel: 'f_\\text{osc}', hol: 'tankönyv', mindenhol: true },
      { jel: 'f_\\mathrm{osc}', mindenhol: true },
    ],
  },
  { fogalom: 'középfrekvencia', jel: 'f_\\mathrm{KF}', kerul: [{ jel: 'f_{KF}', mindenhol: true }] },
  { fogalom: 'vivőfrekvencia (moduláció)', jel: 'f_v', kerul: [] },
  { fogalom: 'szakaszcsillapítás (antennanyereségekkel)', jel: 'a_\\mathrm{sz}', kerul: [{ jel: 'a_{sz}', mindenhol: true }] },
  { fogalom: 'effektív érték', jel: 'U_\\mathrm{eff}', kerul: [{ jel: 'U_\\text{eff}', mindenhol: true }] },
  { fogalom: 'átlagos kódszóhossz', jel: '\\bar L', kerul: [{ jel: '\\bar l', hol: 'elővizsga-gyűjtemény', mindenhol: true }] },
  { fogalom: 'megengedett fázishiba', jel: '\\Delta\\varphi_{\\max}', kerul: [{ jel: '\\Delta_{\\max}', mindenhol: true }] },
  { fogalom: 'hangnyomásszint / szint decibelben', jel: 'L', kerul: [{ jel: 'L_\\text{dB}', mindenhol: true }] },
  { fogalom: 'moduláló jel amplitúdója', jel: 'U_m', kerul: [{ jel: 'A_m', hol: 'Koma', mindenhol: true }, { jel: 'A', leiras: /moduláló jel amplitúdója/ }] },
  { fogalom: 'bitsebesség', jel: 'R_b', kerul: [{ jel: 'R', hol: 'tankönyv', leiras: /^bitsebesség/ }] },
  { fogalom: 'szimbólumsebesség', jel: 'R_s', kerul: [{ jel: 'r', leiras: /szimbólumsebesség/ }] },
  { fogalom: 'adó–vevő távolság', jel: 'r', kerul: [{ jel: 'd', leiras: /adó és (a )?vevő távolsága/ }] },
  { fogalom: 'keretfrekvencia (PCM, E1)', jel: 'f_0', kerul: [{ jel: 'f_s', leiras: /keretfrekvencia/, megj: 'f_s a mintavételi frekvencia' }] },
  { fogalom: 'mintavételi frekvencia', jel: 'f_s', kerul: [] },
  { fogalom: 'csúcstényező', jel: 'C', kerul: [{ jel: 'c', leiras: /csúcstényező/, megj: 'c a fénysebesség' }] },
  { fogalom: 'a vevő érzékenysége (legkisebb vehető teljesítmény)', jel: 'P_{R,\\min}', kerul: [{ jel: 'P_{\\min}', hol: 'tankönyv', leiras: /érzékenység/ }] },
  { fogalom: 'végpontok közti (teljes) késleltetés', jel: 't_\\text{össz}', kerul: [{ jel: '\\tau', hol: 'Koma', leiras: /végpontok közti késleltetés/, megj: 'τ a terjedési idő (Koma)' }] },
  { fogalom: 'átlagteljesítmény', jel: 'P', kerul: [{ jel: 'P_\\text{átl}', leiras: /^átlagteljesítmény/ }] },
]

/** a kanonikus jel más forrásokban használt alakjai, megjelenítéshez: „máshol: $f_v$ (tankönyv 9. fej.)” */
export function masJeloles(jel: string): string | undefined {
  const j = JELOLESEK.find((x) => x.jel === jel.replace(/^\$|\$$/g, ''))
  const hol = j?.kerul.filter((k) => k.hol)
  if (!hol?.length) return undefined
  return 'máshol: ' + hol.map((k) => `$${k.jel}$ (${k.hol})`).join(', ')
}
