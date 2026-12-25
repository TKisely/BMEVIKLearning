import type { QuizItem } from '../../engine/types'

// 15. téma: Elmélet: hallás, látás, beszéd
export const items: QuizItem[] = [
  {
    id: 'kv15_001', tema: 15, kind: 'fogalom',
    q: 'Mi a phon?',
    correct: 'Az egyforma hangosnak hallott $1\\,\\mathrm{kHz}$-es szinusz dB-értéke',
    wrong: [
      { text: 'A hangnyomás szintje a $20\\,\\mu\\mathrm{Pa}$-hoz viszonyítva, dB-ben', tema: 15, is: 'Ez a hangnyomásszint (dB SPL), $20\\lg(p/p_0)$; nem veszi figyelembe a fül frekvenciafüggését.' },
      { text: 'A hangosság egysége, amely +10 phononként duplázódik', tema: 10, is: 'Ez a sone: $S=2^{(L_\\text{phon}-40)/10}$, a hangosság arányskálája.' },
    ],
    why: 'A phon a hangosságszint: a frekvenciafüggő fület az $1\\,\\mathrm{kHz}$-es referenciához méri. $1\\,\\mathrm{kHz}$-en a phon számértéke egyenlő a dB SPL-lel.',
    jel: [['p', 'hangnyomás (effektív érték) [Pa]'], ['p_0', 'vonatkoztatási hangnyomás, $20\\,\\mu\\mathrm{Pa}$ [Pa]'], ['S', 'hangosság [sone]'], ['L_\\text{phon}', 'hangosságszint [phon]']],
    source: 'kártya K111',
  },
  {
    id: 'kv15_002', tema: 15, kind: 'fogalom',
    q: 'Mik az izofonok (Fletcher–Munson-görbék)?',
    correct: 'Az egyforma hangosnak hallott pontokat összekötő görbék',
    wrong: [
      { text: 'A szem érzékenységét a hullámhossz szerint mutató görbe', tema: 15, is: 'Ez a szem érzékenységi görbéje: nappal $555\\,\\mathrm{nm}$-en (zöld) a csúcsa.' },
      { text: 'A mérőben a fül frekvenciafüggését követő súlyozás', tema: 10, is: 'Ez az A-súlyozás: $2\\ldots4\\,\\mathrm{kHz}$ körül a legnagyobb, $100\\,\\mathrm{Hz}$-en kb. $-20\\,\\mathrm{dB}$.' },
    ],
    why: 'Egy izofon mentén minden hang ugyanannyi phon. A hallásküszöb a 0 phonos izofon.',
    source: 'kártya K111',
  },
  {
    id: 'kv15_003', tema: 15, kind: 'mértékegység',
    q: 'Melyik tartományban a legérzékenyebb a fül?',
    correct: '$2\\ldots4\\,\\mathrm{kHz}$ körül',
    wrong: [
      { text: '$555\\,\\mathrm{nm}$ körül', tema: 15, is: 'Ez a szem nappali érzékenységi csúcsa (zöld fény).' },
      { text: '$300\\ldots3400\\,\\mathrm{Hz}$ között', tema: 15, is: 'Ez a telefonos beszédsáv: ennyi elég az érthetőséghez.' },
    ],
    why: 'A beszéd érthetőségéhez fontos tartományban hallunk a legjobban, ezért itt a legmélyebb az izofonok völgye.',
    source: 'kártya K112, Kidolgozás 12.',
  },
  {
    id: 'kv15_004', tema: 15, kind: 'összefüggés',
    q: 'Mit csinál a loudness-kapcsoló?',
    correct: 'Halkan kiemeli a mélyeket, mert halkan azokat kevésbé halljuk',
    wrong: [
      { text: 'Nem kódolja az elfedett részt, mert azt úgysem halljuk', tema: 15, is: 'Ezt a hangtömörítő (MP3, AAC) teszi, az elfedésre építve.' },
      { text: 'Szünetben nem ad, és a vevő komfortzajt kelt helyette', tema: 16, is: 'Ez a hangaktivitás-érzékelés (VAD) GSM-ben és VoIP-ban.' },
    ],
    why: 'Halk szinten az izofonok meredekebbek: a mély hangok jobban elvesznek. A loudness ezt kompenzálja, hogy halkan is olyan arányban halljuk a hangokat, mint hangosan.',
    source: 'kártya K112',
  },
  {
    id: 'kv15_005', tema: 15, kind: 'fogalom',
    q: 'Mi a frekvenciabeli elfedés?',
    correct: 'Egy erős hang megemeli a környező frekvenciák hallásküszöbét',
    wrong: [
      { text: 'Egy erős hang után kb. $100\\,\\mathrm{ms}$-ig a halk hangok elvesznek', tema: 15, is: 'Ez az időbeli utóelfedés (előelfedés: $5\\ldots20\\,\\mathrm{ms}$-mal előtte).' },
      { text: 'Halkan a fül a mély hangokra még kevésbé érzékeny', tema: 15, is: 'Ez az izofonok halk szinten meredekebb alakja, ezért kell a loudness.' },
    ],
    why: 'Az erős hang mellett a halk szomszédot nem halljuk. Időbeli párja az elő- ($5\\ldots20\\,\\mathrm{ms}$) és az utóelfedés (kb. $100\\,\\mathrm{ms}$).',
    source: 'kártya K113',
  },
  {
    id: 'kv15_006', tema: 15, kind: 'összefüggés',
    q: 'Melyik tulajdonságra épít az MP3 és az AAC hangtömörítés?',
    correct: 'Az elfedésre: a nem hallható részeket nem kódolja',
    wrong: [
      { text: 'A halk mély hangok gyengébb hallására: ezt kompenzálja a loudness', tema: 15, is: 'Ez az izofonok halk szinten meredekebb alakja, a loudness-kapcsoló ezt kompenzálja.' },
      { text: 'A beszéd jósolhatóságára: ezért elég $13\\,\\mathrm{kbit/s}$ a GSM-ben', tema: 15, is: 'A GSM beszédkódolója erre épít: $20\\,\\mathrm{ms}$-onként $260$ bit a $64\\,\\mathrm{kbit/s}$-os PCM helyett.' },
    ],
    why: 'Amit az elfedés miatt úgysem hallunk, azt fölösleges kódolni. Így sok bitet spórol a tömörítő.',
    source: 'kártya K113',
  },
  {
    id: 'kv15_007', tema: 15, kind: 'fogalom',
    q: 'Mit érzékelnek a szem pálcikái?',
    correct: 'A világosságot, sötétben is, de a színt nem',
    wrong: [
      { text: 'A színt, háromféle tartományban, világosban', tema: 15, is: 'Ezt a csapok teszik: vörös, zöld és kék tartományú csapok vannak.' },
      { text: 'A nappali fényt, $555\\,\\mathrm{nm}$-es (zöld) csúccsal', tema: 15, is: 'Ez a szem nappali érzékenysége; sötétben a csúcs a kék felé tolódik.' },
    ],
    why: 'A pálcikák nagyon érzékenyek, de színvakok, ezért sötétben minden szürke. A színt a csapok látják, világosban.',
    source: 'kártya K114',
  },
  {
    id: 'kv15_008', tema: 15, kind: 'összefüggés',
    q: 'Miért elég három alapszín ($R$, $G$, $B$) a színes képhez?',
    correct: 'Mert háromféle csap van, így a szem három ingert mér',
    wrong: [
      { text: 'Mert a három színkülönbségi jel súlyozott összege nulla', tema: 15, is: 'Ezért elég a TV-ben két színkülönbségi jelet átvinni, a harmadik kiszámolható.' },
      { text: 'Mert a pálcikák színt nem látnak, csak világosságot', tema: 15, is: 'Ezért látunk sötétben mindent szürkének.' },
    ],
    why: 'A három csapfajta (vörös, zöld, kék tartomány) gerjesztése adja a színérzetet. Ezért három alapszín keveréke bármelyik színt utánozza.',
    jel: [['R', 'vörös alapszín'], ['G', 'zöld alapszín'], ['B', 'kék alapszín']],
    source: 'kártya K114',
  },
  {
    id: 'kv15_009', tema: 15, kind: 'fogalom',
    q: 'Mik a metamer színek?',
    correct: 'Eltérő spektrumú fények, amelyeket azonos színűnek látunk',
    wrong: [
      { text: 'Színek, amelyek a két színkülönbségi jel cseréjénél sem változnak', tema: 10, is: 'Ezek azok a színek, amelyekre $R=B$ (szürkék, zöldek, bíborok): a $C_b$–$C_r$ cserénél változatlanok.' },
      { text: 'Az alapszínek, amelyek keveréke bármely színt utánozza', tema: 15, is: 'Ezek az $R$, $G$, $B$ alapszínek, a három csapfajtához igazítva.' },
    ],
    why: 'A szem a spektrumból csak három számot mér, ezért két különböző fény is adhatja ugyanazt az érzetet. Erre épül az RGB-kép.',
    jel: [['R', 'vörös összetevő [–]'], ['B', 'kék összetevő [–]'], ['C_b', 'kék színkülönbségi jel, $B-Y$ [–]'], ['C_r', 'vörös színkülönbségi jel, $R-Y$ [–]'], ['G', 'zöld összetevő [–]']],
    source: 'kártya K115',
  },
  {
    id: 'kv15_010', tema: 15, kind: 'mértékegység',
    q: 'Nagyjából hány kép/s-tól látjuk mozgásnak az állóképek sorát?',
    correct: '$16\\ldots20$ kép/s',
    wrong: [
      { text: '$50\\ldots60$ képváltás/s', tema: 15, is: 'Ez a villogásmentesség határa (fúziós frekvencia): ennél gyorsabb képváltás nem villog.' },
      { text: '$25$ teljes kép/s', tema: 15, is: 'Ennyi teljes kép megy a váltott soros TV-ben ($50$ félkép/s).' },
    ],
    why: 'Mozgásérzethez kb. $16\\ldots20$ kép/s elég, a villogásmentességhez viszont kb. $50\\ldots60\\,\\mathrm{Hz}$-es képváltás kell.',
    source: 'kártya K116',
  },
  {
    id: 'kv15_011', tema: 15, kind: 'fogalom',
    q: 'Mire jó a váltott soros letapogatás (interlace)?',
    correct: 'Nem villog, mégis csak $25$ teljes kép/s sávja kell',
    wrong: [
      { text: 'Két színkülönbségi jel elég, a harmadik kiszámolható', tema: 15, is: 'Ez abból következik, hogy a színkülönbségi jelek súlyozott összege nulla; a letapogatáshoz nincs köze.' },
      { text: 'Szünetben nem ad, így sávot és energiát spórol', tema: 16, is: 'Ez a hangaktivitás-érzékelés (VAD) GSM-ben és VoIP-ban.' },
    ],
    why: 'Felváltva adja a páros és a páratlan sorokat, másodpercenként 50 félképet: a szem $50\\,\\mathrm{Hz}$-et lát, a sávszélesség viszont csak 25 teljes képé.',
    source: 'kártya K116',
  },
  {
    id: 'kv15_012', tema: 15, kind: 'képlet',
    q: 'Melyik kifejezés adja a TV világosságjelét?',
    correct: '$Y=0{,}3R+0{,}59G+0{,}11B$',
    wrong: [
      { text: '$C_b=B-Y$', tema: 15, is: 'Ez a kék színkülönbségi jel ($C_b$); a TV ezt és az $R-Y$-t viszi át.' },
      { text: '$v=\\dfrac{R-Y}{1{,}14}$', tema: 10, is: 'Ez a $v$ színjel a Yuv-rendszerben (a párja $u=(B-Y)/2{,}03$).' },
    ],
    why: 'Az együtthatók a szem érzékenységét követik: a zöld a legvilágosabb, a kék a legsötétebb, összegük $1$, így fehérre $Y=1$.',
    pelda: '$R=0{,}5$, $G=0{,}5$, $B=1$: $0{,}3\\cdot0{,}5+0{,}59\\cdot0{,}5+0{,}11\\cdot1=0{,}655$.',
    jel: [['R', 'vörös színösszetevő'], ['G', 'zöld színösszetevő'], ['B', 'kék színösszetevő'], ['Y', 'világosságjel [–]'], ['C_b', 'kék színkülönbségi jel [–]'], ['v', 'a Yuv-rendszer vörös színjele [–]'], ['u', 'a Yuv-rendszer kék színjele [–]']],
    source: 'kártya K117',
  },
  {
    id: 'kv15_013', tema: 15, kind: 'összefüggés',
    q: 'Miért elég két színkülönbségi jelet átvinni?',
    correct: 'Mert a három különbségi jel súlyozott összege nulla',
    wrong: [
      { text: 'Mert háromféle csap van, így a szem három ingert mér', tema: 15, is: 'Ezért elég három alapszín ($R$, $G$, $B$) a színes képhez.' },
      { text: 'Mert a pálcikák sötétben színt nem látnak', tema: 15, is: 'Ezért látunk sötétben mindent szürkének.' },
    ],
    why: '$0{,}3(R-Y)+0{,}59(G-Y)+0{,}11(B-Y)=Y-Y=0$, ezért a $G-Y$ a másik kettőből számolható. Éppen a $G-Y$-t hagyják el, mert ez kis együtthatókkal, így kevés zajjal állítható vissza.',
    jel: [['R', 'vörös összetevő [–]'], ['Y', 'világosságjel [–]'], ['G', 'zöld összetevő [–]'], ['B', 'kék összetevő [–]']],
    source: 'kártya K117',
  },
  {
    id: 'kv15_014', tema: 15, kind: 'mértékegység',
    q: 'Mekkora a telefonos beszédsáv?',
    correct: '$300\\ldots3400\\,\\mathrm{Hz}$',
    wrong: [
      { text: '$2\\ldots4\\,\\mathrm{kHz}$', tema: 15, is: 'Itt a legérzékenyebb a fül (az izofonok völgye).' },
      { text: '$890\\ldots915\\,\\mathrm{MHz}$', tema: 12, is: 'Ez a GSM 900 felfelé irányú (uplink) sávja, $200\\,\\mathrm{kHz}$-es vivőkre osztva.' },
    ],
    why: 'Ez az érthetőséghez elég. A felette lévő részt a $4\\,\\mathrm{kHz}$-es sávkorlát levágja, ebből jön a $8\\,\\mathrm{kHz}$-es mintavétel.',
    source: 'kártya K118',
  },
  {
    id: 'kv15_015', tema: 15, kind: 'összefüggés',
    q: 'Honnan jön a telefonos $8\\,\\mathrm{kHz}$-es mintavételi frekvencia?',
    correct: 'Nyquist: a $4\\,\\mathrm{kHz}$-es sávkorlát kétszerese',
    wrong: [
      { text: 'Hallás: a fül $2\\ldots4\\,\\mathrm{kHz}$ körül a legérzékenyebb', tema: 15, is: 'Ez az izofonok völgye; a beszéd érthetőségéhez fontos tartomány, nem a mintavétel oka.' },
      { text: 'PCM: $8$ bit/minta, ebből lesz a $64\\,\\mathrm{kbit/s}$', tema: 15, is: 'Ez a következő lépés: a már adott $8\\,\\mathrm{kHz}$-hez a mintánkénti bitszám adja a bitsebességet ($R_b=f_s\\cdot b$).' },
    ],
    why: '$f_s\\ge2B=2\\cdot4\\,\\mathrm{kHz}=8\\,\\mathrm{kHz}$ (Nyquist: a sáv kétszeresével kell mintavételezni). $8$ bit/mintával ebből lesz a $64\\,\\mathrm{kbit/s}$.',
    jel: [['f_s', 'mintavételi frekvencia [Hz]'], ['B', 'a beszédjel sávszélessége (sávkorlátja) [Hz]'], ['R_b', 'a PCM bitsebessége [bit/s]'], ['b', 'bitek száma mintánként [bit]']],
    source: 'kártya K118',
  },
  {
    id: 'kv15_016', tema: 15, kind: 'mértékegység',
    q: 'Mi a hangnyomásszint (dB SPL) referenciája?',
    correct: '$20\\,\\mu\\mathrm{Pa}$, a hallásküszöb $1\\,\\mathrm{kHz}$-en',
    wrong: [
      { text: '$1\\,\\mathrm{kHz}$-es szinusz, a phon viszonyítási hangja', tema: 15, is: 'Ez a phon referenciája: egy hang annyi phon, ahány dB-es az egyforma hangos $1\\,\\mathrm{kHz}$-es szinusz.' },
      { text: '$20\\,\\mathrm{Pa}$, a fájdalomküszöb ($120\\,\\mathrm{dB}$)', tema: 10, is: 'Ez a fájdalomküszöb hangnyomása: $20\\lg\\dfrac{20\\,\\mathrm{Pa}}{20\\,\\mu\\mathrm{Pa}}=120\\,\\mathrm{dB}$.' },
    ],
    why: '$L=20\\lg(p/p_0)$, ahol $p_0=20\\,\\mu\\mathrm{Pa}$ a hallásküszöb $1\\,\\mathrm{kHz}$-en. Ehhez képest a fájdalomküszöb kb. $120\\,\\mathrm{dB}$.',
    jel: [['L', 'hangnyomásszint [dB SPL]'], ['p', 'hangnyomás (effektív érték) [Pa]'], ['p_0', 'vonatkoztatási hangnyomás, $20\\,\\mu\\mathrm{Pa}$ [Pa]']],
    source: 'Kidolgozás 12.',
  },
]
