# Infokommunikáció tanulókártyák

131 kártya, mindegyik egy régi vizsga-, ZH- vagy gyakorlati feladat egy kérdése, a saját kidolgozott anyagainkból. A kérdésoldal önmagában is érthető: minden adat a jelével és mértékegységével szerepel, és a kérdés teljes mondat. A telefónia fogalmi kártyái legalább három fogalmat kérdeznek együtt.
Minden szám Pythonban számolva (`kartyak_adat.py`).

## Fájlok

| Fájl | Mi ez |
|---|---|
| `kartyak_adat.py` | A kártyák forrása (LaTeX-jelöléssel, `<<kifejezés>>` helyére a kiszámolt érték kerül) |
| `build.py` | Ebből készül minden: `python3 build.py` |
| `kartyak.tex` | A generált LaTeX-forrás (pdflatex) |
| `Infokomm_tanulokartyak.pdf` | A7 fekvő (105×74 mm), 263 oldal: tartalom, majd kártyánként kérdés és válasz. Kattintható linkek és könyvjelzők |
| `Infokomm_tanulokartyak.epub` | Fix elrendezésű EPUB3, ugyanazok az oldalak képként. Koppintás vagy lapozás: kérdés, válasz, következő kérdés |
| `kartyak.csv` | Adatbázis: `id, tema_szam, tema, tipus, forras, kerdes, valasz`. A képletek LaTeX-ben vannak, KaTeX-szel megjeleníthetők |

## Források a kártyákon

A forrás mindig az eredeti feladatot nevezi meg: vizsga vagy elővizsga dátummal, Moodle-vizsga, Marosi 2016 (`mg…`), Koma (`ea…` előadás, `kg…` gyakorlat), TMIT-gyakorlat, Tankönyv, 5-ösöm, ALL-IN.
Az „összefoglaló 01 §N” a saját `../01_Kidolgozas_Kepletek_es_Receptek.md` fájl N. szakasza. Ez másodlagos forrás: a korábbi jegyzetekből, a hivatalos példatárból, a tárgyi képletgyűjteményből, az ALL-IN-ből és az 5-ösömből állt össze. A számításait ellenőriztük, de nem hivatalos tanszéki anyag. Ott szerepel, ahol a kártya egy képletet vagy receptet gyakoroltat, és nincs mögötte konkrét vizsgafeladat.

## Szedés

- Betű: XCharter + newtxmath, színek nélkül.
- Lépések: Képlet, Rendezve, Behelyettesítés, Számolva, majd keretben az Eredmény.
- Ha egy oldal nem fér el, a szedő kisebb betűméretet próbál (normal, small, footnotesize, scriptsize), csak végső esetben kicsinyít. A `build.py` kiírja, melyik oldal kapott kisebb betűt.
- A PDF nincs a repóban (`.gitignore`: `*.pdf`), a `build.py` újra elkészíti.

## Kellékek

pdflatex (TeX Live: XCharter, newtx, fancyhdr, ragged2e, hyperref), `pdftoppm` (poppler) az EPUB-képekhez.

## Egységes jelölés (2026-12-12)

A kártyák beszédes jeleket használnak; ahol a tankönyv vagy a vizsga mást ír, a kártya egyszer zárójelben megadja az eredetit.

| Mit jelöl | Jel | Eredeti (ahol más) |
|---|---|---|
| vivő: egy 200 kHz-es frekvenciapár (GSM) | „vivő”, darabszáma $K$ | „FDM-csatorna”, „csatorna” |
| beszédcsatorna = vivő × időrés | „beszédcsatorna” | „csatorna”, „fő” |
| klaszterméret, cellasugár, társcsatornás távolság | $N$, $R$, $D$ | FRF, reuse |
| jelzési (szimbólum)sebesség | $R_s=1/T$ [Bd] | $1/T$, $r$, $v_s$ |
| bitsebesség | $R_b=R_s\log_2M$ [bit/s] | $v$, $v_b$, $v_\text{nettó}$ |
| VoIP: szegmensidő, szegmens, fejrész, csomag | $t_{sz}$, $L_{sz}$, $L_\text{fej}$, $L_{cs}$ | |
| kodek bitsebessége, csomagsebesség, sávigény | $R_\text{kodek}$, $r_{cs}$, $B_c$ | $v_\text{forrás}$, $v_{cs}$, $B$ |
| VoIP-késleltetés | $t_\text{össz}=n\,t_{sz}+t_\text{kódolás}+t_\text{továbbítás}+t_\text{terjedés}+t_\text{sor}+t_\text{dekódolás}$ | $\delta=n\,t_{sz}+p_d+T+\tau+t_r+p_d$ |

Javítva ugyanekkor: 83 (miért nem kell $N$), 84 (egész vivőket osztunk szét: 24 vagy 32, átlag 27,6), 88 („ritka” jelölés), 89 (a valódi vizsgakérdésre cserélve, a $D=R\sqrt{3N}$ csak kiegészítés). Az előző változat: `_mentes_2026-12-12/`.
