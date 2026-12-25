// A feladatok adatszerkezete. Minden szöveg magyar, $...$ / $$...$$ KaTeX-szel, **félkövér**, "- " lista.

/** Egy tipikus rossz válasz, amire célzott magyarázat jár. */
export interface Mistake {
  /** a rossz válasz ugyanabban a formában, mint az elvárt (szám, kifejezés, fogalom) */
  when: Expected
  /** mit rontott el és hogyan javítsa */
  msg: string
}

export type Expected =
  /** szám mértékegységgel. value a unit-ban értendő (pl. 108.3, 'MHz'). unit '' = mértékegység nélküli */
  | { kind: 'number'; value: number; unit: string; tol?: number; /** további elfogadott értékek ugyanabban az egységben */ alt?: number[] }
  /** egy fogalom vagy jel; accept: fogalom-azonosítók (aliases.ts) vagy szó szerinti alakok */
  | { kind: 'term'; accept: string[] }
  /** több elem felsorolása (vesszővel); items: elemenként az elfogadott alakok; optional: nem hiba, ha szerepel */
  | { kind: 'set'; items: string[][]; optional?: string[][] }
  /** képlet; vars: a jelek próbatartománya; a beírt képletet véletlen helyeken összeveti */
  | { kind: 'formula'; expr: string; vars: Record<string, [number, number]> }
  /** feleletválasztós; a rossz opciók 'why' mezője a célzott magyarázat */
  | { kind: 'choice'; options: { text: string; correct?: boolean; why?: string }[] }

export interface Step {
  id: string
  /** a lépés kérdése */
  prompt: string
  /** fokozatos tippek: 1. merre induljon, 2. melyik képlet, 3. behelyettesítés */
  hints: string[]
  expected: Expected
  mistakes?: Mistake[]
  /** a helyes válasz után megjelenő feladatspecifikus magyarázat (képlet → behelyettesítés → eredmény) */
  explain: string
  /** a beviteli mező mellett megjelenő mértékegység-javaslat, pl. 'MHz' */
  placeholder?: string
}

export interface Task {
  id: string
  /** pl. '2013/5' */
  exam: string
  topic: TopicId
  title: string
  /** teljes feladatszöveg */
  statement: string
  /** Hogyan indulj el? – a feladat megközelítése, mielőtt az első lépést kérné */
  start: string
  steps: Step[]
  /** a feladat végén: összefoglaló, csapdák */
  summary: string
  source: string
}

export type TopicId =
  | 'forgalom' | 'gsm' | 'szogmod' | 'digmod' | 'pam'
  | 'am' | 'ketutas' | 'szuperhet' | 'mintavetel' | 'forraskod'
  // a tankönyv 11 fejezete
  | 'tk01' | 'tk02' | 'tk03' | 'tk04' | 'tk05' | 'tk06' | 'tk07' | 'tk08' | 'tk09' | 'tk10' | 'tk11'
  | 'ka01' | 'ka02' | 'ka03' | 'ka04' | 'ka05' | 'ka06' | 'ka07' | 'ka08' | 'ka09' | 'ka10' | 'ka11' | 'ka12' | 'ka13' | 'ka14' | 'ka15' | 'ka16'
  // 2021-es vizsgák (Forrasok/Regi_vizsgak_kepek)
  | 'v21_ketutas' | 'v21_hibavedo' | 'v21_forraskod' | 'v21_analog' | 'v21_digmod' | 'v21_szamolos' | 'v21_elmelet'
  | 'v26_radio' | 'v26_digit' | 'v26_kod' | 'v26_mobil' | 'v26_halo'

export interface CheckResult {
  ok: boolean
  /** célzott vagy automatikus diagnózis rossz válasznál */
  feedback?: string
  /** a válasz értelmezése (pl. "108,3 MHz-nek olvastam") */
  parsed?: string
}

/** Gyorskvíz: egyszerű, fejből tudható kérdés pontosan 3, egymástól nagyon eltérő opcióval. */
export interface QuizWrong {
  text: string
  is: string
  tema: number
  /** szándékosan közeli, de VALÓDI képlet (pl. alsó/felső keverés): ugyanazok a betűk megengedettek, az `is` megmondja, mikor helyes */
  kozeli?: true
}

export interface QuizItem {
  /** kvTT_NNN (TT: témaszám, NNN: sorszám a témán belül) */
  id: string
  /** 1–16, a tanulókártyák témái (ka01–ka16) */
  tema: number
  /** fogalom | képlet | lépés | összefüggés | mértékegység */
  kind: 'fogalom' | 'képlet' | 'lépés' | 'összefüggés' | 'mértékegység'
  q: string
  correct: string
  /** két rossz opció: a tárgyban LÉTEZŐ, helyes képlet/fogalom/lépés, csak egy MÁSIK kérdésre a válasz.
   *  `is`: pontosan melyik kérdésre/helyzetre helyes; `tema`: melyik témához tartozik (legalább az egyik = a kérdés témája) */
  wrong: [QuizWrong, QuizWrong]
  /** megerősítő magyarázat: miért ez, és a lépés logikája */
  why: string
  /** a feladat helyzete/adatai (rövid, kérdés nélkül); láncnál az 1. részen, a felület minden rész fölött mutatja */
  feladat?: string
  /** jelölések: a helyes válasz (és a kérdés) MINDEN szimbóluma, [LaTeX-szimbólum, jelentés + mértékegység] */
  jel?: [string, string][]
  /** egysoros, kiszámolt példa; a Jelölések alatt jelenik meg */
  pelda?: string
  /** pl. 'kártya K084', 'vizsga 2016.01.12., 5.', 'saját' */
  source: string
  /** egymásra épülő kérdéssor része: azonos id, part 1..n (a, b, c…), title a lánc rövid neve (minden részen ugyanaz) */
  chain?: { id: string; part: number; title: string }
}

/** Képletgyűjtemény: témánként az az 5–10 képlet, amivel a vizsgán ténylegesen számolsz */
export interface Keplet {
  /** rövid cím: mit számolsz vele (pl. „Sávszélesség”), a képlet fölött jelenik meg */
  cim: string
  /** a képlet LaTeX-ben, $ nélkül (display stílusban jelenik meg) */
  tex: string
  /** mire használod, egy rövid mondat (inline $…$ lehet benne) */
  mire: string
  /** minden szimbólum: [LaTeX, 'jelentés [mértékegység]'] */
  jel: [string, string][]
  /** opcionális rövid tipp (kerekítés, tipikus hiba, egységváltás) */
  tipp?: string
  /** léptékhelyes példaábra (public/ alatti SVG) */
  abra?: { src: string; alt: string }
  /** opcionális kidolgozott behelyettesítés az ábra adataival (az ábra alatt jelenik meg) */
  pelda?: string
}
export interface KepletTema { tema: number; kepletek: Keplet[] }
