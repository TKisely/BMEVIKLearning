// 🎄 5 napos terv: 4 szinte biztos feladattípus (≥5/8 vizsgasorban), napi kb. 1 óra, cél: ≥80% stabil tudás.
// Egy nap: felidézés (az előző napok receptjei fejből) → új recept → teljes megoldás → 2 változat lépésenként → célzott kvíz.
// Az 5. nap mini-vizsga a félretett, addig NEM gyakorolt változatokból (a4, b5, c4, d2).
// A receptek a Vizsgak_2024_26 PDF kidolgozásaiból (a_radio, b_digit, c_kod, d_mobil) és az app feladat-összefoglalóiból.

export type Tipus = 'szuperhet' | 'qam' | 'kod' | 'cellas'

export interface Recept {
  tipus: Tipus
  nev: string
  ikon: string
  /** a típus feladatai (gyakorolt + félretett) */
  feladatok: string[]
  /** a felidézés kérdései: ezeket írd le fejből */
  kerdesek: string[]
  /** a recept lépései (Rich szöveg) */
  lepesek: string[]
  csapda: string
}

export const RECEPTEK: Record<Tipus, Recept> = {
  szuperhet: {
    tipus: 'szuperhet', nev: 'Szuperhet', ikon: '📻',
    feladatok: ['v26_a1', 'v26_a2', 'v26_a3', 'v26_a4'],
    kerdesek: [
      'Hol van az oszcillátor ($f_\\mathrm{LO}$) felső és alsó keverésnél?',
      'Hol van a tükörfrekvencia? Hány KF-re a vett adótól, és melyik oldalon?',
      'Aluláteresztő RF-szűrő: melyik keverés kell, és miért?',
      'Milyen frekvencián dolgozik a KF-fokozat, és mekkora a KF-szűrő sávja?',
    ],
    lepesek: [
      'Rajzolj **frekvenciatengelyt**: vételi sáv, az RF-szűrő határa.',
      'Oszcillátor: $f_\\mathrm{LO}=f_v+f_\\mathrm{KF}$ (felső keverés) vagy $f_v-f_\\mathrm{KF}$ (alsó).',
      'Tükör: **két KF-re** a vett adótól, az LO túloldalán: $f_t=f_v\\pm2f_\\mathrm{KF}$.',
      '**Keverésirány:** a tükör oda essen, ahol az RF-szűrő elnyom. Aluláteresztő ⇒ tükör felül ⇒ **felső keverés**; felüláteresztő ⇒ alsó.',
      'A KF-fokozat **mindig a KF-en** dolgozik; sávja egy adás Carson-sávja: $B=2(\\Delta f+f_m)$. Adásszámnál lefelé kerekíts.',
    ],
    csapda: 'A decemberi hiba: aluláteresztő szűrőnél alsó keverés. Az aluláteresztő **alul enged át**, csak a sáv fölötti tükröt fogja meg.',
  },
  qam: {
    tipus: 'qam', nev: 'QAM', ikon: '📶',
    feladatok: ['v26_b2', 'v26_b3', 'v26_b4', 'v26_b5'],
    kerdesek: [
      'Hány bit egy szimbólum 4-, 8-, 32-, 64-QAM-nál?',
      'Vivős (QAM) jelnél mi a kapcsolat $B$, $R_s$ és $\\alpha$ között?',
      'Bruttó vagy nettó: melyik a nagyobb, és hogyan számolsz át RS(206,188)-cal, ill. FEC 3/4-del?',
      'Hogyan néz ki a 32-QAM konstelláció, és hol vannak a döntési küszöbök?',
    ],
    lepesek: [
      'Bit/szimbólum: $\\log_2M$ (4→2, 8→3, 32→5, 64→6).',
      'Vivős jel sávja: $B=(1+\\alpha)R_s$ ⇔ $R_s=\\dfrac{B}{1+\\alpha}$ (vivősnél **nincs** $/2$).',
      'Bruttó: $R_{b,\\mathrm{br}}=R_s\\log_2M$.',
      'Nettó $=$ bruttó $\\cdot\\,k/n$ (RS(206,188): $\\cdot\\,188/206$). FEC 3/4: bruttó $=$ nettó $/\\,0{,}75$. **A nettó a kisebb.**',
      'Konstelláció: négyzetes $M$ ⇒ $\\sqrt M\\times\\sqrt M$; 8 ⇒ $4\\times2$; 32 ⇒ **kereszt** ($6\\times6$ a 4 sarok nélkül). Küszöbök a pontok között félúton.',
    ],
    csapda: 'Alapsávi képlet ($B=(1+\\alpha)R_s/2$) vivős jelre: kétszeres $R_s$ jön ki. FEC-irány: $72/0{,}75=96$, nem $72\\cdot0{,}75$.',
  },
  kod: {
    tipus: 'kod', nev: 'Blokk-kód', ikon: '🔢',
    feladatok: ['v26_c1', 'v26_c3', 'v26_c4', 'v26_c5'],
    kerdesek: [
      'Hány kódszava van egy $(n,k)$ kódnak, és hány bites a szindróma?',
      'Mi a $d_{\\min}$ lineáris kódnál, és mi általában (nem lineárisnál)?',
      'Hány hibát jelez és hányat javít egy $d_{\\min}$ kódtávolságú kód?',
      'Hogyan kapod $\\mathbf G$-ből $\\mathbf H$-t, és hogyan dekódolsz szindrómával?',
    ],
    lepesek: [
      '$2^k$ kódszó, a szindróma $n-k$ bites.',
      '$d_{\\min}$: lineárisnál a **legkisebb nem nulla súly**; általában a kódszópárok legkisebb Hamming-távolsága.',
      'Jelez: $d_{\\min}-1$; javít: $\\lfloor(d_{\\min}-1)/2\\rfloor$.',
      '$\\mathbf G=[\\mathbf I_k\\mid\\mathbf B]$, sorai az egységüzenetek (100, 010, 001) kódszavai; nem szisztematikusból **sorművelettel**. $\\mathbf H=[\\mathbf B^{\\mathsf T}\\mid\\mathbf I_{n-k}]$.',
      'Szindróma: $\\mathbf s=\\mathbf v\\mathbf H^{\\mathsf T}$ (a $\\mathbf v$ egyeseinek megfelelő $\\mathbf H^{\\mathsf T}$-sorok XOR-ja); ha egy sorral egyezik, ott a hiba. A kérdés a **kódszó**, nem az üzenet.',
    ],
    csapda: 'A Singleton-korlát ($n-k+1$) és a kódszó súlya csak felső becslés. „Elfér-e $d_{\\min}=3$?” ⇒ Hamming-korlát, ill. $\\mathbf H$ oszlopai nem nullák és páronként különbözők.',
  },
  cellas: {
    tipus: 'cellas', nev: 'Cellás (Győr-típus)', ikon: '🗺️',
    feladatok: ['v26_d1', 'v26_d2', 'v26_d3'],
    kerdesek: [
      'Hogyan kapod a cella és a klaszter területét?',
      'Hány beszélgetés fér el egy klaszterben a teljes GSM 900 sávval?',
      'Hány beszélgetés jut egy szolgáltató egy cellájára $K$ vivővel és $N$ klaszterrel?',
    ],
    lepesek: [
      'Lánc: **város → cellák → klaszterek → beszélgetések**.',
      'Cella: $T_c=T/n_c$ (számold ki, ne emlékezetből!); klaszter: $T_k=N\\,T_c$; klaszterek száma: $n_c/N$.',
      'Egy klaszterben a teljes sáv **egyszer**: $124$ vivő $\\times\\,8$ időrés $=992$ beszélgetés.',
      'Egyidejű hívások a városban: klaszterek $\\times\\,992$ (egy szolgáltatónál: klaszterek $\\times\\,K\\times8$).',
      'Egy szolgáltató egy cellája: $K/N$ vivő, **egészre**; $\\times\\,8$ beszélgetés.',
    ],
    csapda: '$N$ nem mindig 12 (lehet 7 is), a cella itt 2 km², nem 1 km². Hol keresik a nem telefonáló készüléket? A helyterület (LA) összes cellájában.',
  },
}

export type Akcio =
  | { kind: 'papir'; taskId: string }
  | { kind: 'felidezes'; tipusok: Tipus[] }
  | { kind: 'recept'; tipus: Tipus }
  | { kind: 'teljes'; taskId: string }
  | { kind: 'lepes'; taskId: string }
  | { kind: 'kviz'; feladatok: string[]; n: number }
  | { kind: 'minivizsga'; taskIds: string[]; perc: number }
  | { kind: 'ertekeles'; taskIds: string[] }

export interface Lepes { id: string; perc: number; cim: string; leiras: string; akcio: Akcio }
export interface Nap { nap: number; cim: string; cel: string; lepesek: Lepes[] }

const MIND = [...RECEPTEK.szuperhet.feladatok, ...RECEPTEK.qam.feladatok, ...RECEPTEK.kod.feladatok, ...RECEPTEK.cellas.feladatok]

export const NAPOK: Nap[] = [
  {
    nap: 1, cim: '📻 Szuperhet', cel: 'A keverésirány és a tükör biztosan menjen: ezt rontottad decemberben.',
    lepesek: [
      { id: '1a', perc: 10, cim: 'Hidegindítás papíron', leiras: 'Oldd meg a decemberi szuperhet-feladatot papíron, **olvasás előtt**. A végén nézd meg a megoldást, és jelöld, mit rontottál.', akcio: { kind: 'papir', taskId: 'v26_a1' } },
      { id: '1b', perc: 5, cim: 'Recept', leiras: 'Olvasd el a szuperhet receptjét, és írd le magadnak 5 sorban.', akcio: { kind: 'recept', tipus: 'szuperhet' } },
      { id: '1c', perc: 10, cim: 'Teljes megoldás: A1', leiras: 'Vesd össze a papíros megoldásoddal. Minden eltérésnél keresd meg a recept melyik sora hiányzott.', akcio: { kind: 'teljes', taskId: 'v26_a1' } },
      { id: '1d', perc: 12, cim: 'Lépésenként: A2 (hány FM-adás)', leiras: 'Tipp nélkül. Ha már megoldottad, előbb nyomd meg az Újrakezdést.', akcio: { kind: 'lepes', taskId: 'v26_a2' } },
      { id: '1e', perc: 13, cim: 'Lépésenként: A3 (két lehetséges KF)', leiras: 'Tipp nélkül. Ahol elakadsz, a kvízben jelöld ★-gal a kártyát.', akcio: { kind: 'lepes', taskId: 'v26_a3' } },
      { id: '1f', perc: 10, cim: 'Kvíz: a szuperhet kihagyhatatlan kártyái', leiras: 'Csak azok a kártyák, amelyek a szuperhet-feladatok megoldásához kellenek.', akcio: { kind: 'kviz', feladatok: RECEPTEK.szuperhet.feladatok, n: 15 } },
    ],
  },
  {
    nap: 2, cim: '📶 QAM', cel: 'Egy recept mind a négy QAM-feladatra: sáv ↔ szimbólumsebesség ↔ bruttó ↔ nettó.',
    lepesek: [
      { id: '2a', perc: 10, cim: 'Felidézés: szuperhet', leiras: 'Fejből, papírra. Utána mutasd a receptet, és értékeld magad őszintén.', akcio: { kind: 'felidezes', tipusok: ['szuperhet'] } },
      { id: '2b', perc: 5, cim: 'Recept', leiras: 'A QAM receptje, írd le 5 sorban.', akcio: { kind: 'recept', tipus: 'qam' } },
      { id: '2c', perc: 10, cim: 'Teljes megoldás: 32-QAM', leiras: 'Visszafelé: sávból szimbólumsebesség, abból bruttó, abból nettó. Figyeld a kereszt-konstellációt.', akcio: { kind: 'teljes', taskId: 'v26_b2' } },
      { id: '2d', perc: 12, cim: 'Lépésenként: 8-QAM', leiras: 'Most előre: nettóból bruttó ($\\cdot n/k$), abból $R_s$, abból sáv. Tipp nélkül.', akcio: { kind: 'lepes', taskId: 'v26_b3' } },
      { id: '2e', perc: 13, cim: 'Lépésenként: 4-QAM, 300 MHz', leiras: 'Rövid feladat. Ha 5 perc alatt kész, a maradékban rajzold le a 32-QAM keresztet fejből.', akcio: { kind: 'lepes', taskId: 'v26_b4' } },
      { id: '2f', perc: 10, cim: 'Kvíz: a QAM kihagyhatatlan kártyái', leiras: 'Csak a QAM-feladatokhoz szükséges kártyák.', akcio: { kind: 'kviz', feladatok: RECEPTEK.qam.feladatok, n: 15 } },
    ],
  },
  {
    nap: 3, cim: '🔢 Blokk-kód', cel: 'd_min, jelez/javít, G → H, szindróma-dekódolás: a decemberi (6,3)-as típus.',
    lepesek: [
      { id: '3a', perc: 10, cim: 'Felidézés: szuperhet + QAM', leiras: 'Mindkettő fejből, papírra, aztán önértékelés.', akcio: { kind: 'felidezes', tipusok: ['szuperhet', 'qam'] } },
      { id: '3b', perc: 5, cim: 'Recept', leiras: 'A blokk-kód receptje, írd le 5 sorban.', akcio: { kind: 'recept', tipus: 'kod' } },
      { id: '3c', perc: 10, cim: 'Teljes megoldás: (8,3) szindróma-dekódolás', leiras: 'Ez áll a legközelebb a decemberi (6,3)-as feladathoz: G → szisztematikus G → H → d_min → szindróma.', akcio: { kind: 'teljes', taskId: 'v26_c5' } },
      { id: '3d', perc: 12, cim: 'Lépésenként: (5,3) kód', leiras: 'Hamming-korlát, jelez/javít, G sorai. Tipp nélkül.', akcio: { kind: 'lepes', taskId: 'v26_c1' } },
      { id: '3e', perc: 13, cim: 'Lépésenként: két kódszó (ismétlő kód)', leiras: '$2^k$ kódszó, $d_{\\min}$, G és H mérete. Tipp nélkül.', akcio: { kind: 'lepes', taskId: 'v26_c3' } },
      { id: '3f', perc: 10, cim: 'Kvíz: a blokk-kód kihagyhatatlan kártyái', leiras: 'Csak a kódfeladatokhoz szükséges kártyák.', akcio: { kind: 'kviz', feladatok: RECEPTEK.kod.feladatok, n: 15 } },
    ],
  },
  {
    nap: 4, cim: '🗺️ Cellás', cel: 'Város → cellák → klaszterek → beszélgetések, bármilyen N-nel.',
    lepesek: [
      { id: '4a', perc: 10, cim: 'Felidézés: szuperhet + QAM + kód', leiras: 'Mindhárom fejből, papírra, aztán önértékelés.', akcio: { kind: 'felidezes', tipusok: ['szuperhet', 'qam', 'kod'] } },
      { id: '4b', perc: 5, cim: 'Recept', leiras: 'A cellás feladat receptje, írd le 5 sorban.', akcio: { kind: 'recept', tipus: 'cellas' } },
      { id: '4c', perc: 10, cim: 'Teljes megoldás: Győr', leiras: 'Figyeld: a cellaterületet kiszámolod, nem emlékezetből írod.', akcio: { kind: 'teljes', taskId: 'v26_d1' } },
      { id: '4d', perc: 12, cim: 'Lépésenként: 170 km², FRF 7', leiras: 'Ugyanaz a város, más N. Tipp nélkül.', akcio: { kind: 'lepes', taskId: 'v26_d3' } },
      { id: '4e', perc: 13, cim: 'Lépésenként: Győr újra, csukott könyvvel', leiras: 'A teljes megoldás után most egyedül. Előbb nyomd meg az Újrakezdést.', akcio: { kind: 'lepes', taskId: 'v26_d1' } },
      { id: '4f', perc: 10, cim: 'Kvíz: mind a 4 típus vegyesen', leiras: 'Holnap mini-vizsga: most mind a négy feladattípus kártyái keverve.', akcio: { kind: 'kviz', feladatok: MIND, n: 20 } },
    ],
  },
  {
    nap: 5, cim: '⏱ Mini-vizsga', cel: 'A 4 félretett, még nem gyakorolt változat, időre. A cél: mind a négy ≥ 80%.',
    lepesek: [
      { id: '5a', perc: 60, cim: 'Mini-vizsga: 4 feladat, 60 perc', leiras: 'CCIR FM-vevő, 64-QAM FEC, (7,4) kód, három szolgáltató. Kb. 15 perc feladatonként, tipp és visszajelzés nélkül, a végén pontozás.', akcio: { kind: 'minivizsga', taskIds: ['v26_a4', 'v26_b5', 'v26_c4', 'v26_d2'], perc: 60 } },
      { id: '5b', perc: 15, cim: 'Értékelés (ha kell, este)', leiras: 'Ami 80% alatt maradt: teljes megoldás, aztán még egyszer lépésenként. Ami ≥ 80%: kész, stabil.', akcio: { kind: 'ertekeles', taskIds: ['v26_a4', 'v26_b5', 'v26_c4', 'v26_d2'] } },
    ],
  },
]

/** ennyi pontarány felett tekintjük stabilnak egy feladatot */
export const STABIL_HATAR = 0.8
