# Szerzői útmutató: feladatok írása a vizsgafelkészítőbe

A tartalom forrása: `../Elovizsgak_ismetlodo/fejezetek/fXX_*.tex` (ellenőrzött kidolgozás), számai: `../Elovizsgak_ismetlodo/szamitas/fXX_*.py`. **Minta, ezt kövesd:** `src/data/f08_szuperhet.ts`. Adatszerkezet: `src/engine/types.ts`. Felismerő motor: `src/engine/check.ts` (ne módosítsd), szótár: `src/engine/aliases.ts` (ne módosítsd; lásd lent).

## Egy feladat

- `statement`: a teljes feladatszöveg minden alkérdéssel (a .tex `feladat` dobozából), Markdown-szerűen: `- a) …` lista, `$…$` KaTeX.
- `start` („Hogyan indulj el?”): 3–6 mondat **ehhez a feladathoz**: mit rajzolj fel, mi a kulcsgondolat, milyen sorrendben haladj (melyik alkérdés mire épül). Ne adja ki a számokat.
- `steps`: a megoldás **kis lépésekre** bontva, alkérdésenként 1–4 lépés. Egy lépés egy kérdés egy válasszal. Keverd a típusokat:
  - `choice`: koncepció, „melyik képlet kell”, „melyik hálózatelem”, „miért”. **A rossz opciók a tipikus hibák**, mindegyiknek `why` = célzott magyarázat (mit rontott el, mi a helyes gondolat). Pontosan egy helyes opció. 3–4 opció.
  - `number`: számolt érték. `value` abban az egységben, amit a `unit` mond (`'MHz'`, `'W'`, `'dB'`, `'Erl'`, `'bit/s'`, `'Bd'`, `'fok'`, `'%'`, `'perc'`, `'hívás/óra'`, `''` = mértékegység nélküli). `tol` alapból 1 % relatív; kerekített eredménynél add meg (pl. 0.01–0.02), egészeknél szigorúbbat (0.001). A felhasználó bármilyen prefixszel válaszolhat, átváltjuk.
  - `term`: egy fogalom vagy jel neve. `accept`: az `aliases.ts` kulcsai (pl. `'tukorfrekvencia'`, `'hlr'`, `'igen'`, `'nem'`) **vagy** szó szerinti elfogadott alakok (pl. `'Carson-szabály'`, `'Carson'`). Az ékezet, kis/nagybetű, `_`, `{}`, szóköz, kötőjel nem számít, 1–2 betű elgépelés megengedett (≥ 4 betűnél).
  - `set`: felsorolás (GSM-elemek). `items`: elemenként az elfogadott alakok, pl. `[['BTS_beta'], ['BSC_beta']]`; a hálózat (alfa/beta, α/β) bármelyik oldalon állhat. `optional`: ami nem hiba, ha szerepel.
  - `formula`: képlet. `expr` mathjs-szintaxis (`f_be + 2*f_KF`, `U/sqrt(2)`, `log2(M)`), `vars`: minden jel próbatartománya. A felhasználó írhat `f_{be}`, `fbe`, `\frac{}{}`, `√` alakot is.
- `hints`: lépésenként 1–3 **fokozatos** tipp: (1) merre induljon / mire figyeljen, (2) melyik képlet, (3) a behelyettesítés a feladat számaival. Az utolsó tipp után is maradjon egy kis számolnivaló.
- `mistakes`: a gyakori rossz válaszok (számmal/fogalommal megadva) célzott üzenettel. **Minden számos lépésnél legalább egy**, ahol értelmes (pl. kimaradt oldalsáv, alsó/felső keverés, rossz küszöb, ×2 hiba, rossz hálózat). A forrás Figyelem dobozai és a hibás hallgatói megoldások ide valók. A tipikus hiba nem lehet 0,5 %-on belül a helyes válaszhoz.
- `explain`: a helyes válasz után megjelenő, **feladatspecifikus** magyarázat: `**Képlet:** …`, `**Behelyettesítés:** … ↦ …` (mértékegységgel), `**Számolva:** …`, utána egy mondat, mit jelent ebben a feladatban. Fogalmi lépésnél 1–3 mondat indoklás. Táblázat: `| a | b |` sorok, első sor fejléc, második `|---|---|`.
- `summary`: a végeredmények táblázatban vagy listában + a fő csapda.
- `source`: pl. `'2013.12.16. elővizsga, 9. feladat (VikWiki, szkennelt)'`.

## Formai szabályok

- Magyar, tizedesvessző a szövegben és KaTeX-ben is (`10{,}7`). TS template stringben a backslash dupla: `'$f_\\mathrm{LO}$'`.
- KaTeX: alsó indexben makró kapcsos zárójelben: `C_{\\max}`, nem `C_\\max`. Mértékegység: `\\ \\mathrm{MHz}`.
- Rajzot nem tudunk megjeleníteni: rajzos alkérdést alakíts kérdéssé (pl. „Hány vivőperiódus esik egy szimbólumra?”, „Mekkora a jel a 3. időrésben?”, választós „melyik alak helyes”), vagy táblázattal írd le, amit rajzolni kellene.
- A `when` alakja ugyanolyan, mint az `expected`-é (számnál `{ kind: 'number', value, unit }`; „nincs”-típusú válaszra `{ kind: 'term', accept: ['nem'] }` is lehet).
- Fájl: `src/data/fXX_nev.ts`, `export const tasks: Task[] = [...]`, `id` = a .tex `\label`-je (pl. `e13_9`), `topic` a `TopicId`-ből.

## Ellenőrzés (kötelező)

```bash
npx vitest run src/data/content.test.ts
npx tsc -b
```
Mindkettő hiba nélkül fusson. A validátor nézi: a helyes válasz átmegy, a tipikus hiba nem megy át és a saját üzenetét kapja, a választósnál pontosan egy helyes van és minden rossznak van `why`-ja, minden KaTeX renderel.

Ha a motor valamit nem tud felismerni, amit kellene (pl. egy egység, írásmód), **ne a motort módosítsd**, hanem írd meg a jelentésedben, és addig használj olyan lépést, ami működik.

## Tankönyvi feladatok (`src/data/tankonyv/tkNN[x].ts`)

- Forrás: `../Tankonyv_egyben/fejezetek/temaNN.tex` (ellenőrzött kidolgozás: `keresunk`, `jeloles` tábla, `\lepes{…}` lépések, `eredmeny`, `figyelem` = tipikus hibák / javítói megjegyzések, `rajz`). A számok a .tex-ben ellenőrzöttek; ha mégis ellentmondást látsz, számold újra Pythonnal, és jelentsd.
- `id`: `tkNN_MM` (fejezet, feladatszám a fejezeten belül, kétjegyű), `topic`: `'tkNN'`, `exam`: `'TK N.M'` (pl. `'TK 5.12'`), `title`: rövid magyar cím a `\section` címéből, `source`: `'Tankönyv 5. fejezet, 12. feladat · <a .tex forrássora röviden>'`.
- `statement`: a `feladat` doboz szövege (minden alkérdés). A színező makrókat (`\ca{}`, `\cb{}` …), `\un{}`, `\par`, `\textit{}` hagyd el / alakítsd át.
- Lépések: a `\lepes`-ek mentén, de a válaszolható egységekre bontva (egy lépés = egy válasz). Feladatonként jellemzően 3–8 lépés; a puszta elméleti kérdéseket (pl. „mi a szerepe…”) választósra alakítsd, jó rossz opciókkal.
- Ugyanaz a feladat már bent van az elővizsgák közt (`src/data/f*.ts`, `exam` mező: pl. `2020/4`, `2014/2`)? Ha a tankönyvi feladat **ugyanaz a vizsgafeladat ugyanazokkal a számokkal**, hagyd ki, és írd a jelentésbe. Más számokkal vagy más részkérdéssel: kell.
- Ellenőrzés csak a saját fájlodra (mások párhuzamosan dolgoznak):
  ```bash
  DRAFT=tankonyv/tk05a npx vitest run src/data/draft.test.ts
  npx tsc --noEmit -p tsconfig.app.json
  ```
  A `tsc` hibái közül csak a saját fájlodé számít. Ne módosíts más fájlt (motor, szótár, index, más adatfájl).

## Tanulókártyák (`src/data/kartyak/kaNN.ts`)

- Forrás: `../Tanulokartyak/kartyak.csv` (oszlopok: `id, tema_szam, tema, tipus, forras, kerdes, valasz`; a képletek KaTeX-kompatibilis LaTeX-ben, a számok Pythonnal ellenőrzöttek). A kártya sorszáma a CSV sorának sorszáma (K001 = 1.).
- Egy kártya = egy feladat. `id`: `ka_NNN` (háromjegyű kártyaszám), `topic`: `'kaTT'` (a `tema_szam` kétjegyűen), `exam`: `'K NNN'`, `title`: rövid magyar cím, `source`: a CSV `forras` mezője.
- `statement`: a kártya kérdésoldala (a „Kérdés:” sorral együtt). Lépések: a válaszoldal „Képlet / Behelyettesítés / Eredmény” sorai mentén, válaszolható egységekre bontva; kártyánként jellemzően 1–4 lépés. Elméleti kártyát választós (choice) vagy term/set lépésekre bonts.
- **Jelölés:** a kártyák egységes jelölését tartsd meg (pl. $R_s=1/T$ jelzési sebesség, $R_b$ bitsebesség, VoIP-ban $t_{sz}, L_{sz}, L_\text{fej}, L_{cs}, r_{cs}, B_c$, cellásban vivő = 200 kHz-es frekvenciapár, $K$ vivőszám, $N$ klaszterméret). Ha a kártya megadja az eredeti (tankönyvi/vizsga) jelet, a lépés prompt-jában vagy explain-jében is maradjon meg.
- A „Javítói tanulság”, „Csapda”, „Miért” sorokból célzott `mistakes` vagy `explain` lesz. Duplikátum elővizsgával vagy tankönyvvel nem baj: a kártyák külön csoport, mindegyik bekerül.
- Ellenőrzés: `DRAFT=kartyak/ka07 npx vitest run src/data/draft.test.ts` és `npx tsc --noEmit -p tsconfig.app.json` (csak a saját fájlod hibái számítanak).

## Gyorskvíz (`src/data/kviz/kvTT.ts`)

Esti ismétlés: egyszerű kérdés, **pontosan 3 opció**, azonnali visszajelzés. A cél, hogy a helyes tudás rögzüljön, és **semmi hibás ne rögzülhessen**.

### Kutatási háttér (miért ezek a szabályok)

- **Negatív szuggesztió** (Roediger & Marsh 2005): a feleletválasztós teszt rossz opcióit a tanuló később néha helyes válaszként idézi fel, főleg ha az opció hihető és nem létező. A visszajelzés ezt nagyrészt kioltja (Butler & Roediger 2008), de csak a kiválasztott opcióra. Ezért **egyetlen opció se legyen hamis tartalom**: ami a képernyőn megjelenik, az mind igaz és a tárgyban létező legyen, legfeljebb nem erre a kérdésre válasz.
- **Versengő alternatívák** (Little & Bjork 2012, 2015): ha a rossz opciók ugyanannak a témának **valódi, hihető** elemei, a tanulónak mindegyikről fel kell idéznie, mire való. Ez a kérdezett tudáson túl a rossz opciók tudását is erősíti. Távoli, más témájú opcióval gondolkodás nélkül kizárható a rossz válasz, és ez nem tanít.
- **Itemírási irányelvek** (Haladyna, Downing & Rodriguez 2002): hihető opciók; azonos típusú és hasonló hosszú opciók; **ne adjon nyomot** a kérdés szövege (pl. a kérdésben szereplő szó vagy jelölés csak a helyes opcióban fordul elő, „clang association”). Rodriguez (2005) metaanalízise szerint 3 opció optimális. A vizsgateszt-irodalom „tipikus hallgatói hibából” is gyárt rossz opciót: **ezt itt kifejezetten tilos**, mert tanulásra használjuk, nem mérésre.

### Szabályok

1. **Mit kérdezz:** fogalom, képlet, összefüggés, egy feladat lépése, mértékegység, fejből tudandó adat. Feladat-végeredményt ne.
2. **Rossz opció = valódi, helyes tartalom, csak egy másik kérdésre.** Pl. „Mi a forgalom ($A$)?” → helyes: $\lambda h$; rossz: $A(1-P_B)$ (ez a lebonyolított forgalom), $A\,P_B$ (ez az elveszett, blokkolt forgalom). Mindhárom létező, ugyanabban a témában használt kifejezés.
3. **Legalább az egyik rossz opció a kérdés témájából** legyen (`wrong[i].tema`), lehetőleg mindkettő; a másik jöhet szomszédos témából (pl. forgalom ↔ cellás).
4. **TILOS:** kitalált vagy torzított képlet (felcserélt szorzás és osztás, ×2, négyzet, előjel, felcserélt index), ugyanannak az összefüggésnek az átrendezése ($\lambda=A/h$ az $A=\lambda h$ mellett), nem létező fogalom, nem létező lépés, rossz mértékegység. Ha egy rossz opcióról nem tudsz egy mondatban olyan `is`-t írni, amely egy valódi helyzetet nevez meg, amire az opció helyes, akkor az opció rossz.
5. **Nincs árulkodó kérdés:** a kérdés ne nevezzen meg olyan jelölést vagy kulcsszót, amely csak a helyes opcióban fordul elő (pl. „$P$-ből számoljuk…”, és csak egy opcióban van $P$). Vagy minden opcióban szerepeljen, vagy a kérdés szavakkal írja le, mit keres („a vett teljesítményből”…). Ugyanez szavakra is igaz.
6. **Homogén opciók:** mind a három azonos típusú (mind képlet, mind fogalom vagy mind lépés), hasonló hosszúságú és részletességű.
7. **Minden jelölés magyarázata (`jel`):** ami szimbólum bárhol megjelenik (kérdés, feladat, opciók, `is`, `why`), arra egy sor: `['R_s', 'szimbólumsebesség [Bd]']`. Név és mértékegység. A felület a visszajelzésnél „Jelölések” dobozban mutatja.
8. **`is`** (rossz válasznál ez látszik elsőként, utána a helyes válasz a `why`-jal és a jelölésekkel): pontosan hová tartozik az opció, mire helyes, mikor használjuk. Ne mondja, hogy „hibás”, hanem tegye a helyére.
9. **`why`** (jó és rossz válasznál is látszik): miért ez a válasz, a lépés logikája; ha képlet, mit fejez ki és honnan jön.
10. A jelölés a kártyák egységes jelölése (`../Tanulokartyak/README.md`).

**Közeli, de valódi képlet** (pl. alsó és felső keverés: $f_v-f_{KF}$ és $f_v+f_{KF}$): megengedett, ha mindkettő létezik a tárgyban; jelöld `kozeli: true`-val, és az `is` pontosan mondja meg, mikor helyes. Számokat és mértékegységeket is LaTeX-ben írj ($6\,\mathrm{dB}$).

**Ellenőrzés:** `KVIZ=kv05 npx vitest run src/data/kviz.test.ts`. A validátor nézi: legalább egy rossz opció a témából; nincs két, ugyanazokból a betűkből álló képlet (átrendezés vagy torzítás), kivéve a `kozeli` jelölésűt; nincs csak a helyes opcióban szereplő kérdésbeli jelölés; minden szimbólum szerepel a `jel`-ben; hossz; KaTeX. Amit a validátor nem lát (szavas nyom, kitalált fogalom), azt neked kell betartani.

### Kvízláncok (egymásra épülő kérdéssor)

- Egy feladat lépéseit kérdező, egymásra épülő 3–5 kérdés: a) mivel kezdesz / melyik képlet, b) mi a következő lépés, c) mire figyelj, d) mit jelent az eredmény… A felület egyben, sorrendben adja, a kérdés fölött „Lánc címe · a)” jelöléssel.
- Mezők: minden részen `chain: { id: 'L14_01', part: 1, title: 'Erlang-méretezés' }` (azonos `id` és `title`, `part` 1..n), azonos `tema`. Az `id` a többi kérdés után folytatódik a 101-es sorszámtól (`kv14_101`, `kv14_102`, …).
- Az első rész rövid helyzetleírással indul (a feladat adatai szavakban, szám lehet benne); a későbbi részek erre építenek („Az előbbi $A$-val…”). Végeredményt itt sem kérdezünk, a lépés mikéntjét igen.
- Ugyanazok a szabályok. Itt a rossz opció jó, ha ugyanannak a feladatnak egy másik, valódi lépése (pl. „ez a c) lépés, még korai”), és az `is` ezt kimondja.

## Jelölések

Fogalmanként egy jel: lásd `JELOLESEK.md` (gépi forrás: `src/data/jelolesek.ts`, teszt: `src/data/jelolesek.test.ts`). Új fogalomnál előbb a jegyzékbe vedd fel.
