# Tankönyv → app átalakítás: jelentések (2026-12-12)
Fejezetenként: hány feladat/lépés, mi maradt ki (elővizsga-duplikátum), a motor hiányai (a legtöbb azóta pótolva: m², Pa, byte, dBW, darab-egységek, görög jelek képletben, betűszavak/sorozatok pontos egyezése, számlista), és a forrás kétes pontjai.

## tk07b: 9 feladat/58 lépés; kihagyva 14 (=e13_2)
- motor: unicode α képletben; km/h, m/s egység; több helyes választós; Δf → Delta_f
- tartalom: 11.a [ELLENŐRIZENDŐ] A igaz, C (RZ) hamis; 12–13 α nincs megadva; 18 sebességek felvett értékek
## tk03b: 10 feladat/69 lépés; kihagyva 18 (=e14_10), 24 (=e13_10)
- motor: bitvektor/mátrix típus (most term, sorok ;-vel); bit/szimbólum egység; XOR képlet
- tartalom: 15 [ELLENŐRIZENDŐ] elmosódott kép, újraszámolva konzisztens
## tk02a: 12 feladat/71 lépés; kihagyva 6 (=2014/4)
- motor: X² / X^2 egységek (mV², V²/Hz); set tizedesvessző szóköz nélkül; numerikus set tűréssel
- tartalom: 2c lista csak n=1,2 (magasabb harmonikusok is adnak álképet); 10. C=1 vs szinusz C²=2 ellentmondás a jelöléstáblában; 3. jelöléstábla ismétlés
## tk07a: 8 feladat/52 lépés; kihagyva 1 (=2020/7), 6 (=2014/6)
- motor: bit/számjegysorozat pontos egyezés (term elgépeléstűrés túl laza)
- tartalom: 7.3b sávszélesség-konvenció [ELLENŐRIZENDŐ] 150 kHz (alt 200)
## tk01: 11 feladat/63 lépés; nincs kihagyás
- motor: komplex/j formula; 'A' utótag (amplitúdó vs amper) levágás
- tartalom: 11. feladatban SAJÁT számpélda (B=3 kHz, B_H=4 kHz → 2,4 kHz) – nincs a forrásban → jelölni kell a statementben "kiegészítés"-ként (ellenőrizni!)
## tk04a: 12 feladat/66 lépés; kihagyva 1 (=2020/1)
- motor: dBW/dBm egység; m²/m2; végtelen mint válasz
- tartalom: 9. [ELLENŐRIZENDŐ] triviális „legalább”; 3d 10 vs 9,2 W mindkettő elfogadva; 10b forrás 83,3 vs 83,0 (eredmény ok); 6b 30 vs 29,9 dB
## tk02b: 11 feladat/73 lépés; kihagyva 24 (=2013/1)
- motor: checkbox-választós; tartomány-válasz
- tartalom: 15. „6 kHz-es rések” valójában felváltva 6/12 kHz (tankönyv pontatlanság); 16c \log_4444 írásmód; 14., 21. a tk02 4./11. második kidolgozása (átfedés)
## tk03c: 11 feladat/85 lépés; nincs kihagyás
- motor: rendezett lista / bitsorozat-lista elemhatárokkal (LZ78 szeletek, szindrómák)
- tartalom: 28 Huffman egyenlőségnél szabad választás; 26 szöveg rekonstruált
## tk03a: 12 feladat/75 lépés; nincs kihagyás
- motor: pontos egyezésű term betűsorozatra; sorrendfüggetlen mátrixsorok; % egység nélküli szám 0,189 → 0,189 % (arány vs %)
- tartalom: !! 1–2. feladat: tankönyv 20 %/10 %, agent 18,9 %/9,0 %-ot vár, a 20/10-et HIBÁNAK veszi → ELLENŐRIZNI a .tex-ben; 8. elmélet tex-elírás \approx
## tk05a: 12 feladat/76 lépés; kihagyva 1 (=2020/4), 3 (=2014/2)
- motor: checkbox; 5. 10lg-hiba 1,995 vs 2,0 tűrésen belül
- tartalom: 14 f_v<f_max DSB-SC; 13 [ELLENŐRIZENDŐ] két igaz állítás; 9 pillanatnyi teljesítmény = burkoló; 6 képről leolvasott adat a szövegben; 11 saját számolt új löket 12,7 kHz
## tk08: 18 feladat/94 lépés; nincs kihagyás
- motor: Pa, W/m² egység; α képletben
- tartalom: grafikonról leolvasott értékek (8.6 [ELLENŐRIZENDŐ], 8.13, 8.15) tág tűréssel/choice; saját kiegészítések: 8.10d 507 nm mistake, 8.16 choice opciók
## tk11: 14 feladat/79 lépés; kihagyva 4 (=2014/9), 10 (=2013/4)
- motor: csomag, byte (B=8 bit) egység; USD/nap, hívás/ügyfél/év (többtagú count-nevező)
- tartalom: 12. feltevések (γ=100 ms, T=0,4 ms, 150 ms) csak a kidolgozásban → statementbe írva „A kidolgozás feltevései”; dián γ=70 ms → n=5; 9d 200 s [ELLENŐRIZENDŐ]; 3d 0,54 vs 0,535
## tk05b: 12 feladat/88 lépés; kihagyva 16 (=2013/6)
- motor: „részben helyes” visszajelzés (27: 90° előjelet fordít); rad/V egység
- tartalom: 20 f_D=25 kHz oktatói [ELLENŐRIZENDŐ] (leolvasás 15,7); 24 −15,71 (−16 elfogadva); !! 25 forrás „kb. 10 %” fázishiba, agent szerint 7,27 % → a 10 %-ot hibának veszi → ELLENŐRIZNI
  → 25: a tankönyv maga is 7,3 %-ot ír (a 10 % a felvétel közelítése) — RENDBEN
## tk06: 13 feladat/81 lépés; kihagyva 1 (=2020/2), 7 (=2013/9)
- motor: függvényjel formulában (Φ); α→alpha; %/egység nélküli arány kettős elfogadás
- tartalom: 6. jegyzet u_4 index valójában u_5; 3./8. 1200,5 Hz ≈ 1200; 12 szöveg rekonstruált, T/4 saját levezetés; 3. és 8. ugyanaz a feladat két kidolgozása
## tk04b: 12 feladat/79 lépés; nincs kihagyás
- motor: dBW, m², W/m²; Γ→G ütközik G nyereséggel; α; set „L + R” szóközzel szétesik
- tartalom: 18. 6 mV valószínű elírás 6 µV helyett (forrás jelzi); 21. 28,8 W alt; 24. 2·10⁴ alt
## tk09: 19 feladat/107 lépés; kihagyva 9 (=2014/7); 1a átfed 2013/5
- motor: set-elem szám+egység 1 betű tűrés („19khz”=„18khz”!) → numerikus set kell; τ, γ formulában; checkbox
- tartalom: 11. C állítás szándék bizonytalan, A,C,D elfogadva; 20 vivőköz 1 kHz statementbe; 17–18 feltételezett adatok statementben
## tk10: 15 feladat/95 lépés; kihagyva 1 (=2020/6), 4 (=2020/8); 3 részben 2013/8
- motor: km², beszélgetés/SMS darab; IMSI/TMSI elgépelés-ütközés; előjeles sorozat
- tartalom: 8d GMSC_α optional; 2c/7 40 vivő [ELLENŐRIZENDŐ] (24, 32, 26,7 elfogadva); 9b kétértelmű; 15 adatok statementbe
