# Infokomm vizsgafelkészítő (helyi webalkalmazás)

Az elővizsgák visszatérő feladatai (10 téma, 27 feladat) lépésenként vezetve: „Hogyan indulj el?”, fokozatos tippek, azonnali ellenőrzés, célzott hibamagyarázat. Mindent a böngésző számol, internet és AI nélkül fut.

## Indítás

```bash
cd "/Users/tkisely/AI Learning/Infokomm/Vizsgafelkeszito" && npm run dev -- --port 5180
```

Utána: http://localhost:5180 . A haladás a böngésző localStorage-ában marad.

## Tartalom

- **Elővizsgák** (27 feladat, `src/data/f*.ts`): a 2009/2013/2014/2020-as elővizsgák visszatérő feladatai, forrás: `../Elovizsgak_ismetlodo`.
- **Tankönyv** (211 feladat, ~1300 lépés, `src/data/tankonyv/tk*.ts`): a `../Tankonyv_egyben` 11 fejezete. A 229 tankönyvi feladatból 18 kimaradt, mert ugyanazokkal a számokkal elővizsgaként már bent van. A források pontatlanságait és saját kiegészítéseit a feladatok magyarázata jelzi.
- **Tanulókártyák** (131 feladat, ~440 lépés, `src/data/kartyak/ka*.ts`): a `../Tanulokartyak/kartyak.csv` kártyái egységes jelöléssel (lásd ott a README-t). Jelentések: `KARTYAK_ATALAKITAS_JEGYZET.md`.
- Az oldalsáv tetején váltható a három lista; a vizsgaszimuláció bármelyikből vagy mindből sorsol.
- Egy fájl külön ellenőrzése (párhuzamos szerkesztéshez): `DRAFT=tankonyv/tk05a npx vitest run src/data/draft.test.ts`.

## Gyorskvíz (`#kviz`)

530 egyszerű, fejből tudható kérdés (ebből 80 kifejezetten számolós: `kvszam_a/b.ts`; a sorsolás a képlet- és lépéskérdéseket kb. 2,7× gyakrabban hozza, mint a fogalmiakat) (`src/data/kviz/kv01–kv16.ts`, plusz 44 egymásra épülő lánc 178 kérdéssel: `kvlanc_a/b.ts` feladatmenetek, `kvlanc_v.ts` valódi vizsgafeladatok részkérdései, a 16 kártyatéma szerint), mindegyikhez 3 opció: a két rossz opció valódi, létező tartalom (legalább az egyik a kérdés témájából), csak egy másik kérdésre a válasz; nincs torzított képlet, nincs árulkodó kérdés, és a visszajelzésben minden jelölés meg van magyarázva (kutatási háttér és szabályok: SZERZOI_UTMUTATO.md). Jó válasznál a helyes válasz magyarázata, rossznál a kiválasztott opció „elhelyezése” (hová tartozik). A kérdés fölött kicsiben a témakör.
- Témakörönkénti táblázat: pipa, statisztika, darabszám témánként; 10–50-es körméret a kipipált témák között szétosztva (★ gyakori vizsgatéma: 2× súly).
- Egy kör addig tart, amíg minden kérdés jó nem lesz: a rontott kérdés pár kérdés múlva újra jön. A legutóbb rontottak és az újak gyakrabban, a 3× egymás után eltaláltak ritkábban jönnek. Haladás: `localStorage` `vizsgafelkeszito-kviz-v1`.
- Láncok: egyben, a) b) c)… sorrendben jönnek, a kérdés fölött „Lánc: cím · a – [b] – c”; ha egy rész rontás miatt később újra jön, fölötte kicsiben a korábbi részek helyes válaszai. A csak képletből álló opciók display stílusú KaTeX-szel jelennek meg.
- Ellenőrzés: `npx vitest run src/data/kviz.test.ts` (egy fájl: `KVIZ=kv05 …`). Szerzői szabály: `SZERZOI_UTMUTATO.md` „Gyorskvíz”.

## AI-segítő (opcionális)

Gyakorló módban a lépés alatt a **🤖 Jó az irányom?** gomb, illetve minden olyan rossz válasz, amire nincs célzott hibaüzenet (pl. félkész képlet: `λ=h/A`, vagy egy ötlet: „Erlang-B-vel számolnék”), a Claude-hoz megy. Ő megkapja a feladatot, a lépés rejtett megoldását és magyarázatát, és rövid visszajelzést ad: jó irány / részben / rossz irány, a végeredmény kimondása nélkül. Vizsgaszimulációban nincs AI.

Beállítás (egyszer): a kulcs csak a helyi szerveren van, a böngészőbe nem kerül.

```bash
ant auth login
```
vagy egy `.env.local` fájl ebben a mappában: `ANTHROPIC_API_KEY=...` (a `.gitignore` kizárja). Utána indítsd újra a dev-szervert. Modell: `claude-opus-5-5`, alacsony effort a gyors válaszért, elutasítás esetén szerveroldali tartalékmodell (`fallbacks: "default"`). Kód: `server/coach.ts`, `src/ui/coach.ts`.

## Vizsgaszimuláció (`#vizsga`)

Különböző témákból sorsolt feladatok (a 3/4-es témák nagyobb súllyal, kérésre a gyenge pontokra súlyozva), 4 feladat/45 perc, 8/90 vagy időkorlát nélkül. Nincs tipp és nincs visszajelzés; a *Rögzítés* után a lépés lezárul. Beadáskor vagy lejáratkor lépésenként 1 pont, a kiértékelés megmutatja a választ, a hibadiagnózist, a helyes megoldást és a magyarázatot. Az eredmény felülírja az érintett feladatok haladását (a rontott lépések újra nyitottak). A futó vizsga újratöltés után is megmarad (`localStorage`). Kód: `src/ui/exam.ts` (logika, tesztelve: `exam.test.ts`), `src/ui/ExamView.tsx`.

## Felépítés

| Hely | Mi |
|---|---|
| `src/engine/check.ts` | válaszfelismerés: szám + mértékegység (prefix, átváltás), fogalom (szótár + elgépelés-tűrés), felsorolás, képlet (véletlen behelyettesítéssel), választós; automatikus hibadiagnózis |
| `src/engine/aliases.ts` | fogalom- és jelszótár (`ft` = `f_t` = `tükörfrekvencia`) |
| `src/engine/units.ts` | mértékegységek |
| `src/data/fXX_*.ts` | a feladatok; forrásuk `../Elovizsgak_ismetlodo/fejezetek/*.tex` |
| `src/ui/` | felület |
| `SZERZOI_UTMUTATO.md` | új feladat írásának szabályai |

## Ellenőrzés

```bash
npx vitest run && npx tsc -b
```

A tartalomteszt minden lépésre nézi: a helyes válasz átmegy, a tipikus hiba a saját üzenetét kapja, a választósnál egy helyes van és a hossza nem árulja el, minden KaTeX-képlet renderel.

## Haladás mentése

A haladás, a ★/⊖ jelölések és a vizsgaeredmények a localStorage mellett az `allapot/allapot.json` fájlba is mentődnek (`/api/allapot`, dev és `vite preview` módban). Indításkor a fájl a mérvadó, így a böngésző törlése után sem vesznek el. Biztonsági mentéshez elég ezt az egy fájlt átmásolni.
