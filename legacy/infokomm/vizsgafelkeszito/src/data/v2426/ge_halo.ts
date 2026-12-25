import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2024_26/fejezetek/e_halo.tex (számok: Vizsgak_2024_26/szamitas/e.py)
// E blokk: hang (izofon-görbék), szín (színkülönbségi jelek). A JPEG (v26_e9) 2026-12-16-án kikerült (nem a tárgy anyaga); eredeti: Vizsgak_2024_26/app_kihagyva/ge_halo_eredeti_teljes.ts.txt
// A hálózatos feladatok (v26_e1–e5: IP, Ethernet, DHCP) 2026-12-16-án kikerültek: az új tárgykód anyaga.
// Az eredeti teljes fájl: Vizsgak_2024_26/app_kihagyva/ge_halo_eredeti_teljes.ts.txt

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 6. Hallás
  {
    id: 'v26_e6',
    exam: '2024.06.21/2',
    topic: 'v26_halo',
    title: 'Hallás: izofon-görbék, hallásküszöb, elfedés',
    statement: `Válaszolja meg az alábbi hallással kapcsolatos kérdéseket!

- a) Az izofon-görbék ábráján jelölje be a 300 Hz-es, 20 phon-os és a 6 kHz-es, 60 dB-es szinuszos hangot! Húzzon be segédvonalakat, és mindkét esetben legyen egyértelműen leolvasható a dB, phon és frekvencia értéke!
- b) Milyen érzetet kelt a 100 Hz frekvenciájú és 28 dB hangnyomásszintű szinuszos hang az azt hallgató emberekben?
- c) Milyen elfedési jelenségeket ismer? Adjon valós életbeli példát arra, hol és hogyan használják fel ezeket a jelenségeket!

**Az ábra (szövegesen):** 13 feliratozatlan izofon-görbe (0–120 phon, tízesével); függőleges tengely: hangnyomásszint $L_p$ [dB], 0–120; vízszintes: frekvencia [Hz], logaritmikus, 20–10 000. A görbék értékei a vizsgalap ábrájáról leolvasva (kb. ±1 dB pontossággal):

| görbe | 100 Hz | 300 Hz | 1 kHz | 6 kHz |
|---|---|---|---|---|
| 0 phon (legalsó) | 35 dB | 14 dB | 0 dB | −1 dB |
| 20 phon | 49 dB | 29,4 dB | 20 dB | 21 dB |
| 40 phon | 60 dB | 46 dB | 40 dB | 41 dB |
| 50 phon | – | – | 50 dB | 50,2 dB |
| 60 phon | 72 dB | 64 dB | 60 dB | 61,1 dB |

Jelölés: $L_p$ = hangnyomásszint [dB] (0 dB = 20 µPa); $L_N$ = hangosságszint [phon] = annak az 1 kHz-es szinuszos hangnak a dB-értéke, amely ugyanolyan hangosnak hallatszik.`,
    source: '2024.06.21 (2024 tavasz, 3. vizsga), 2. feladat (3 pont); a táblázat értékei a nyomtatott lap ábrájáról pixelenként leolvasva (300 dpi, kb. ±1 dB)',
    start: `Először azonosítsd a görbéket: 1 kHz-en a phon-érték megegyezik a dB-értékkel, a legalsó görbe a 0 phonos hallásküszöb.

Az a) első pontjánál a 20 phonos görbét kövesd 1 kHz-től 300 Hz-ig, és olvasd le a dB-t. A másodiknál a 6 kHz és 60 dB metszéspontja két görbe közé esik: interpolálj.

A b)-nél vesd össze a 28 dB-t a hallásküszöbbel 100 Hz-en. A c) elmélet: egyidejű és időbeli elfedés, és a veszteséges hangtömörítés.`,
    steps: [
      {
        id: 'phon_def',
        prompt: 'Hogyan azonosítod, melyik görbe hány phon?',
        hints: ['A phon definíciója egy 1 kHz-es hanghoz köt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '1 kHz-en a görbe dB-értéke egyenlő a phon-értékével', correct: true },
            { text: 'Minden frekvencián a görbe dB-értéke egyenlő a phon-értékével', why: 'A phon = dB csak **1 kHz-en** igaz; máshol a görbe eltér (pl. 300 Hz-en a 20 phon ≈ 30 dB).' },
            { text: 'A legfelső görbe a 0 phon, lefelé tízesével nő', why: 'Fordítva: a **legalsó** görbe a 0 phonos hallásküszöb, felfelé nő tízesével.' },
            { text: '100 Hz-en olvasható le, ott a phon a dB fele', why: 'Nincs ilyen szabály. A phon definíció szerint az ugyanolyan hangos **1 kHz-es** hang dB-értéke.' },
          ],
        },
        explain: '1 kHz-en a phon = dB: a görbék az 1000 Hz-es függőlegest 0, 10, …, 120 dB-nél metszik. A legalsó görbe a 0 phon (hallásküszöb).',
      },
      {
        id: 'a300',
        prompt: 'a) Mekkora a 300 Hz-es, 20 phonos hang hangnyomásszintje? (a táblázat / ábra alapján)',
        hints: ['Kövesd a 20 phonos görbét (1 kHz-en 20 dB) a 300 Hz-es függőlegesig.', 'A táblázat 20 phonos sora, 300 Hz-es oszlop.'],
        expected: { kind: 'number', value: 29.4, unit: 'dB', tol: 0.08 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: 'dB' }, msg: 'A „20 phon = 20 dB” csak 1 kHz-en igaz. Mélyebb hangra a fül kevésbé érzékeny: 300 Hz-en ugyanehhez a hangossághoz kb. 30 dB kell.' },
          { when: { kind: 'number', value: 14, unit: 'dB' }, msg: 'Ez a legalsó (0 phonos) görbe 300 Hz-en. A 20 phonos görbe az 1 kHz-en 20 dB-nél átmenő (alulról a harmadik).' },
        ],
        explain: '300 Hz-en a 20 phonos görbe $L_p\\approx29{,}4\\ \\mathrm{dB}\\approx30\\ \\mathrm{dB}$. Az ábrán: a 300 Hz-es függőleges és a görbe metszéspontjából vízszintes segédvonal a dB-tengelyre, és a görbét 1 kHz-ig követve a 20 phon felirat. A leolvasás pontossága kb. ±1 dB, ezért 28–32 dB közötti válasz elfogadható.',
      },
      {
        id: 'a6k',
        prompt: 'a) Hány phon a 6 kHz-es, 60 dB-es hang? (interpolálj a 6 kHz-es oszlopban)',
        hints: ['6 kHz-en az 50 phonos görbe 50,2 dB-nél, a 60 phonos 61,1 dB-nél halad.', '$L_N\\approx50+10\\cdot\\dfrac{60-50{,}2}{61{,}1-50{,}2}$'],
        expected: { kind: 'number', value: 59, unit: 'phon', tol: 0.04 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'phon' }, msg: '60 dB 6 kHz-en majdnem pontosan a 60 phonos görbére esik (61,1 dB), nem az 50 phonosra (50,2 dB). Interpolálva kb. 59 phon.' },
          { when: { kind: 'number', value: 55, unit: 'phon' }, msg: 'Ez az ISO 226:2003 szabványos görbéiből jönne ki; a vizsgalap görbéin kb. 59–60 phon. A kiosztott ábrára hivatkozz.' },
        ],
        explain: `**Képlet:** lineáris interpoláció a két szomszédos görbe között: $L_N\\approx50+10\\cdot\\dfrac{L_p-L_{50}}{L_{60}-L_{50}}$

**Behelyettesítés:** $L_p\\mapsto60\\ \\mathrm{dB}$, $L_{50}\\mapsto50{,}2\\ \\mathrm{dB}$, $L_{60}\\mapsto61{,}1\\ \\mathrm{dB}$

**Számolva:** $L_N\\approx50+10\\cdot\\dfrac{9{,}8}{10{,}9}\\approx59\\ \\mathrm{phon}$

Gyakorlatilag a 60 phonos görbén van, kicsit alatta. A leolvasás bizonytalansága miatt 57–61 phon elfogadható.`,
      },
      {
        id: 'kuszob',
        prompt: 'b) Mekkora a hallásküszöb (a 0 phonos görbe) 100 Hz-en?',
        hints: ['A táblázat 0 phonos sora, 100 Hz-es oszlop.'],
        expected: { kind: 'number', value: 35, unit: 'dB', tol: 0.06 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: 'dB' }, msg: 'A 0 dB a hallásküszöb **1 kHz-en**. Mély hangokon a küszöb jóval magasabb: 100 Hz-en kb. 35 dB.' },
          { when: { kind: 'number', value: 49, unit: 'dB' }, msg: 'Ez a 20 phonos görbe 100 Hz-en. A hallásküszöb a legalsó, 0 phonos görbe: kb. 35 dB.' },
        ],
        explain: 'A lap ábráján a 0 phonos görbe 100 Hz-en kb. **35 dB**-nél halad (±1 dB).',
      },
      {
        id: 'erzet',
        prompt: 'b) Milyen érzetet kelt a 100 Hz-es, 28 dB-es szinuszos hang?',
        hints: ['Vesd össze a 28 dB-t az előző lépés küszöbével.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Semmilyet: a hallásküszöb alatt van, nem hallható', correct: true },
            { text: '28 phon hangosságú, halk hang', why: 'A „28 dB = 28 phon” csak 1 kHz-en igaz. 100 Hz-en a küszöb kb. 35 dB, a 28 dB az alatt van.' },
            { text: 'Alig hallható, kb. 3 phon hangosságú hang', why: 'Ez az ISO 226:2003 görbéin igaz (ott a 100 Hz-es küszöb 26,5 dB). A vizsgalap ábráján a küszöb kb. 35 dB, így a hang nem hallható. A kiosztott ábrára hivatkozz.' },
            { text: 'Kellemetlenül hangos, mély búgás', why: 'A 28 dB halk szint; 100 Hz-en ráadásul a hallásküszöb (kb. 35 dB) alatt van.' },
          ],
        },
        explain: '$L_p=28\\ \\mathrm{dB}<L_{\\text{küszöb}}(100\\ \\mathrm{Hz})\\approx35\\ \\mathrm{dB}$ ⇒ **nincs hangérzet**, a hang nem hallható.',
      },
      {
        id: 'elfedes',
        prompt: 'c) Melyik felsorolás tartalmazza a tanult elfedési jelenségeket?',
        hints: ['Egy egyidejű és két időbeli (a hangos hang előtt és után).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'frekvenciatartománybeli (egyidejű), utóelfedés, előelfedés', correct: true },
            { text: 'frekvenciatartománybeli, térbeli (irány szerinti), fázis szerinti', why: 'Irány és fázis szerinti elfedést nem tanultunk. Az időbeli elfedésnek két fajtája van: a hangos hang **utáni** (utóelfedés) és **előtti** (előelfedés).' },
            { text: 'csak egyidejű elfedés: időben nincs elfedés', why: 'Van időbeli elfedés is: a hangos hang megszűnése után kb. 100–200 ms-ig (utóelfedés), előtte kb. 20 ms-ig (előelfedés) emelkedett a küszöb.' },
          ],
        },
        explain: '**Frekvenciatartománybeli (egyidejű):** erős hang mellett a közeli frekvenciákon (főleg felfelé) megemelkedik a küszöb. **Utóelfedés:** a hangos hang megszűnése után még kb. 100–200 ms-ig magas a küszöb. **Előelfedés:** a hangos hang előtt közvetlenül (kb. 20 ms) érkező halk hang is elvész. (A Dudás-jegyzetben az idők µs-ban állnak; a pszichoakusztikai irodalomban ms.)',
      },
      {
        id: 'hasznalat',
        prompt: 'c) Hol használják fel az elfedést?',
        hints: ['Hogyan lehet hallható romlás nélkül kevesebb bittel kódolni a hangot?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Veszteséges hangtömörítés (MP3, AAC): az elfedett komponenseket nem vagy durván kódolják', correct: true },
            { text: 'Zajzáras fejhallgató: ellenfázisú hanggal kioltja a zajt', why: 'Az aktív zajcsökkentés interferencián (kioltáson) alapul, nem a hallás elfedési jelenségén.' },
            { text: 'Veszteségmentes tömörítés (pl. FLAC): a hangot bitre pontosan visszaállítja', why: 'A veszteségmentes kódoló semmit nem hagy el, így elfedést sem használ. Az elfedést a **veszteséges** kódolók (MP3, AAC) használják ki.' },
          ],
        },
        explain: 'Veszteséges hangtömörítés (MP3, AAC; a GSM beszédkódoló is): a pszichoakusztikus modell kiszámolja az elfedési küszöböt, az elfedett komponenseket nem vagy durván kvantálva kódolja (a kvantálási zaj a küszöb alatt marad) ⇒ sokkal kisebb bitsebesség hallható romlás nélkül. Hétköznapi példa: forgalmas utcán a zaj elfedi a halk beszédet.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) 300 Hz, 20 phon | $L_p\\approx30\\ \\mathrm{dB}$ (29,4) |
| a) 6 kHz, 60 dB | $L_N\\approx59$–60 phon |
| b) 100 Hz, 28 dB | a küszöb (≈35 dB) alatt: nem hallható |
| c) | egyidejű, utó- és előelfedés; MP3/AAC |

**Fő csapdák:** „phon = dB” csak 1 kHz-en igaz; a b) ábrafüggő (ISO 226:2003 görbéin alig hallható, a vizsgalapén nem hallható) – a kiosztott ábrára hivatkozz.`,
  },

  // ------------------------------------------------------------------ 7. Színkülönbségi jelek
  {
    id: 'v26_e7',
    exam: '2024.06.14/6',
    topic: 'v26_halo',
    title: 'Színkülönbségi jelekből a szín; metamer színek',
    statement: `Válaszolja meg az alábbi „színes” kérdéseket!

- a) Színes monitor egy pixelének megjelenítéséhez a színkülönbségi jelek $R-Y=0{,}055$, illetve $B-Y=-0{,}445$, a világosságjel pedig 74,5%-os ($Y=0{,}745$). Milyen színűnek érzékeljük ezt a képpontot?
- b) Egy képpontra a $C_R$ és $C_B$ színkülönbségi jelek értéke 0. Milyen színű lehetett ez a képpont? ($C_R=R-Y$, $C_B=B-Y$)
- c) Mely színeket hívjuk metamer színeknek?

Adott: $Y=0{,}3R+0{,}59G+0{,}11B$, ahol $R$, $G$, $B$ a vörös, zöld és kék összetevő intenzitása 0 (sötét) és 1 (teljes fényerő) között.`,
    source: '2024.06.14 (2024 tavasz, 2. vizsga), 6. feladat (3 pont); képlet: a tárgy képletgyűjteménye és a Dudás-jegyzet',
    start: `A színkülönbségi jelekből és $Y$-ból közvetlenül megkapod $R$-t és $B$-t (csak hozzá kell adni $Y$-t, előjelhelyesen). A zöldet nem küldik: az $Y$ képletéből fejezd ki.

Ha megvan $(R;G;B)$, nézd meg, melyik összetevő erős: a piros és a zöld keveréke sárga, és ha mindhárom jelen van, a szín fakóbb.

A b)-nél gondold végig, mi következik abból, ha mindkét színkülönbségi jel nulla.`,
    steps: [
      {
        id: 'R',
        prompt: 'a) Mennyi $R$?',
        hints: ['$R=Y+(R-Y)$', '$R=0{,}745+0{,}055$'],
        expected: { kind: 'number', value: 0.8, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.69, unit: '' }, msg: 'Kivontad a színkülönbségi jelet. $R=Y+(R-Y)=0{,}745+0{,}055=0{,}8$.' },
        ],
        explain: `**Képlet:** $R=Y+(R-Y)$

**Behelyettesítés:** $Y\\mapsto0{,}745$, $R-Y\\mapsto0{,}055$

**Számolva:** $R=0{,}745+0{,}055=0{,}8$`,
      },
      {
        id: 'B',
        prompt: 'a) Mennyi $B$?',
        hints: ['$B=Y+(B-Y)$; a $B-Y$ negatív!', '$B=0{,}745+(-0{,}445)$'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.19, unit: '' }, msg: 'Előjelhiba: $B-Y=-0{,}445$ negatív, tehát $B=0{,}745-0{,}445=0{,}3$, nem $+$. (Az 1,19 ráadásul 1 fölött van, ami nem lehet.)' },
        ],
        explain: `**Képlet:** $B=Y+(B-Y)$

**Behelyettesítés:** $Y\\mapsto0{,}745$, $B-Y\\mapsto-0{,}445$

**Számolva:** $B=0{,}745-0{,}445=0{,}3$`,
      },
      {
        id: 'G_kepl',
        prompt: 'a) Melyik képlettel kapod meg $G$-t?',
        hints: ['A zöldet nem küldik: az $Y=0{,}3R+0{,}59G+0{,}11B$ képletből fejezd ki.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$', correct: true },
            { text: '$G=Y-0{,}3R-0{,}11B$', why: 'Ez csak $0{,}59G$. A $G$-hez még el kell osztani 0,59-dal.' },
            { text: '$G=Y-R-B$', why: 'Az $R$ és $B$ súlya nem 1: $Y=0{,}3R+0{,}59G+0{,}11B$, ebből kell kifejezni $G$-t.' },
            { text: '$G=\\dfrac{Y+0{,}3R+0{,}11B}{0{,}59}$', why: 'Kifejezéskor a $0{,}3R$ és $0{,}11B$ tagot ki kell vonni $Y$-ból, nem hozzáadni.' },
          ],
        },
        explain: '$Y=0{,}3R+0{,}59G+0{,}11B$ ⇒ $0{,}59G=Y-0{,}3R-0{,}11B$ ⇒ $G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$.',
      },
      {
        id: 'G',
        prompt: 'a) Mennyi $G$?',
        hints: ['$G=\\dfrac{0{,}745-0{,}3\\cdot0{,}8-0{,}11\\cdot0{,}3}{0{,}59}$', '$0{,}3\\cdot0{,}8=0{,}24$, $0{,}11\\cdot0{,}3=0{,}033$'],
        expected: { kind: 'number', value: 0.8, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.472, unit: '' }, msg: 'Ez a számláló ($0{,}59G$). Oszd még el 0,59-dal: $0{,}472/0{,}59=0{,}8$.' },
          { when: { kind: 'number', value: 0.634, unit: '' }, msg: 'A rossz előjelű $B=1{,}19$-cel számoltál. $B=0{,}3$-mal: $G=(0{,}745-0{,}24-0{,}033)/0{,}59=0{,}8$.' },
        ],
        explain: `**Képlet:** $G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$

**Behelyettesítés:** $Y\\mapsto0{,}745$, $R\\mapsto0{,}8$, $B\\mapsto0{,}3$

**Számolva:** $G=\\dfrac{0{,}745-0{,}24-0{,}033}{0{,}59}=\\dfrac{0{,}472}{0{,}59}=0{,}8$

Tehát $(R;G;B)=(0{,}8;\\ 0{,}8;\\ 0{,}3)$. (A 0,299/0,587/0,114-es szabványos együtthatókkal $G=0{,}803$, a válasz ugyanaz.)`,
      },
      {
        id: 'szin',
        prompt: 'a) Milyen színű a képpont, ha $(R;G;B)=(0{,}8;\\ 0{,}8;\\ 0{,}3)$?',
        hints: ['A piros és a zöld egyformán erős, a kék gyenge.', 'Bonts fel: $0{,}3\\cdot(1;1;1)+0{,}5\\cdot(1;1;0)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'világos, kissé fakó (telítetlen) sárga', correct: true },
            { text: 'narancssárga', why: 'Narancshoz a piros erősebb volna a zöldnél. Itt $R=G=0{,}8$: tiszta sárga árnyalat.' },
            { text: 'világoskék (cián)', why: 'A cián zöld + kék. Itt a kék a leggyengébb (0,3), a piros és a zöld erős: sárga.' },
            { text: 'fehér', why: 'Fehérhez $R=G=B$ kellene. A kék (0,3) jóval gyengébb, ezért sárga, csak fakó (0,3 fehér + 0,5 sárga).' },
          ],
        },
        explain: '$(0{,}8;0{,}8;0{,}3)=0{,}3\\cdot(1;1;1)+0{,}5\\cdot(1;1;0)$: 0,3 fehér + 0,5 telített sárga ⇒ **világos, fakó sárga**.',
      },
      {
        id: 'b',
        prompt: 'b) Milyen színű a képpont, ha $C_R=C_B=0$?',
        hints: ['$C_R=0$ ⇒ $R=Y$; $C_B=0$ ⇒ $B=Y$. És $G$?', '$G-Y=-\\frac{0{,}3}{0{,}59}C_R-\\frac{0{,}11}{0{,}59}C_B=0$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'színtelen szürke (az $Y$-tól függően a feketétől a fehérig)', correct: true },
            { text: 'mindig fehér', why: 'Az $R=G=B$ feltétel csak azt mondja, hogy színtelen; a világosságot $Y$ adja: $Y=0$ fekete, $Y=1$ fehér, közte szürke.' },
            { text: 'mindig fekete', why: 'A nulla színkülönbségi jel nem nulla fényerőt jelent: $R=G=B=Y$, ami bármilyen szürke lehet.' },
            { text: 'zöld, mert a zöldnek nincs saját színkülönbségi jele', why: 'A zöld színkülönbsége $G-Y=-\\frac{0{,}3}{0{,}59}C_R-\\frac{0{,}11}{0{,}59}C_B$, ami itt 0: $G=Y$ is teljesül.' },
          ],
        },
        explain: '$C_R=C_B=0$ ⇒ $R=Y$, $B=Y$, $G-Y=0$ ⇒ $R=G=B=Y$: **szürke** ($Y=0$ fekete, $Y=1$ fehér).',
      },
      {
        id: 'metamer',
        prompt: 'c) Mely színeket hívjuk metamer színeknek?',
        hints: ['Az RGB-megjelenítés erre épül: három alapszínnel kikeverhető a sárga is.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Eltérő spektrumú fényeket, amelyeket a szem azonos színűnek lát', correct: true },
            { text: 'Azonos spektrumú fényeket, amelyeket a szem eltérő színűnek lát', why: 'Fordítva: a metamer színek spektruma **különbözik**, a színérzet azonos (pl. 580 nm-es sárga és vörös + zöld keverék).' },
            { text: 'Egymást fehérré kiegészítő színpárokat', why: 'Ezek a **komplementer** (kiegészítő) színek. A metamer színek ugyanazt a színérzetet keltik eltérő spektrummal.' },
            { text: 'Azonos világosságjelű ($Y$), de eltérő színű színeket', why: 'Az azonos $Y$ csak azonos világosságot jelent (fekete-fehérben egyformák). A metamerek **színre** is egyformának látszanak.' },
          ],
        },
        explain: 'Metamer színek: eltérő spektrális összetételű fények, amelyek **azonos színérzetet** keltenek. Ezen alapul az RGB-megjelenítés: a kb. 580 nm-es monokromatikus sárga és a vörös + zöld keverék egyformán sárgának látszik.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R=0{,}8$, $B=0{,}3$, $G=(0{,}745-0{,}24-0{,}033)/0{,}59=0{,}8$ ⇒ világos, fakó sárga |
| b) | $R=G=B=Y$ ⇒ szürke (feketétől fehérig) |
| c) | eltérő spektrumú, de azonos színérzetet keltő színek |

**Fő csapdák:** a $B-Y$ negatív ($B=0{,}745-0{,}445$); $G$-nél ne felejtsd a 0,59-dal való osztást.`,
  },

  // ------------------------------------------------------------------ 8. Fekete-fehér kép
  {
    id: 'v26_e8',
    exam: '2025.06.06/7',
    topic: 'v26_halo',
    title: 'Fekete-fehér kép: melyik szín milyen szürke?',
    statement: `A televíziónkon egy sportközvetítést szeretnénk nézni a kedvenc csapatunkkal. A csapatunk tiszta piros szerelésben szokott pályára lépni, az ellenfélről tudjuk, hogy tiszta kékben. Amikor bekapcsoljuk a készüléket, egy hangos csettenő hangot hallunk. Aztán halljuk a riporter hangját, látjuk a képet, de a kép nem színes, hanem fekete-fehér: a játékosokon nem piros és kék mezeket látunk, hanem világosabb és sötétebb szürkéket.

- a) A világosabb vagy a sötétebb mezben játszók a „mieink”? Válaszát indokolja meg!
- b) A játékvezető a riporter szerint zöld felsőben van, de mi szürkében látjuk. Az ő szürkéje lesz a legvilágosabb, a legsötétebb vagy a kettő közötti? Indokolja!
- c) Hol helyezkedik el a szürke árnyalatok sorában a sárga labda? Indokolja!

Adott: $Y=0{,}3R+0{,}59G+0{,}11B$ (világosságjel, 0 = fekete, 1 = fehér); tiszta szín: a megfelelő alapszín(ek) 1, a többi 0.`,
    source: '2025.06.06, 7. feladat (3 alpont); a 2026-os 2. vizsga 8. feladata az a)–b) részt szó szerint megismétli (a sárga labda nélkül)',
    start: `A fekete-fehér kép csak a világosságjelet ($Y$) mutatja, a színkülönbségi jeleket nem. Egy szín szürkéje annál világosabb, minél nagyobb az $Y$-ja.

Tiszta színre az $Y$ egyszerűen az alapszín együtthatója (sárgánál kettőé összeadva). Számold ki mind a négy színre, és állítsd sorba őket.`,
    steps: [
      {
        id: 'mit_mutat',
        prompt: 'Mit jelenít meg a fekete-fehér kép a színes adásból?',
        hints: ['A színes tévéadás kompatibilis a fekete-fehér készülékkel.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak az $Y$ világosságjelet', correct: true },
            { text: 'Csak az $R$ (piros) összetevőt', why: 'A fekete-fehér kép az $Y=0{,}3R+0{,}59G+0{,}11B$ világosságjelet mutatja, mindhárom alapszín súlyozott összegét.' },
            { text: 'Az $R$, $G$, $B$ egyszerű átlagát', why: 'Nem egyszerű átlag: a súlyok a szem érzékenységét követik (zöldre a legnagyobb, kékre a legkisebb).' },
          ],
        },
        explain: 'A fekete-fehér kép csak $Y$-t jeleníti meg (itt a színkülönbségi jelek kiestek). A hang és $Y$ rendben van, a „csettenő hang” csak történet.',
      },
      {
        id: 'Y_piros',
        prompt: 'a) Mennyi a tiszta piros ($R=1$, $G=B=0$) világosságjele?',
        hints: ['$Y=0{,}3\\cdot1+0{,}59\\cdot0+0{,}11\\cdot0$'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A teljes fényerejű piros nem fehér: $Y=0{,}3\\cdot1=0{,}3$.' },
        ],
        explain: '$Y_\\text{piros}=0{,}3$, $Y_\\text{kék}=0{,}11$ ⇒ a piros kb. 2,7-szer világosabb.',
      },
      {
        id: 'a',
        prompt: 'a) A világosabb vagy a sötétebb mezben játszók a mieink (piros)?',
        hints: ['$Y_\\text{kék}=0{,}11$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A világosabbak: $Y_\\text{piros}=0{,}3>Y_\\text{kék}=0{,}11$', correct: true },
            { text: 'A sötétebbek: a piros erős szín, ezért sötétebb szürke', why: 'A szürke világosságát csak $Y$ adja: $0{,}3>0{,}11$, a piros a világosabb.' },
            { text: 'Nem lehet eldönteni, mert mindkettő tiszta szín', why: 'Eldönthető: a két tiszta szín $Y$-ja eltér ($0{,}3$ és $0{,}11$).' },
          ],
        },
        explain: '$Y_\\text{piros}=0{,}3>Y_\\text{kék}=0{,}11$ ⇒ a **világosabb** mezben játszók a mieink. A kék fekete-fehérben szinte fekete.',
      },
      {
        id: 'b',
        prompt: 'b) Hol van a zöld játékvezető szürkéje?',
        hints: ['$Y_\\text{zöld}=0{,}59$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A legvilágosabb: $Y_\\text{zöld}=0{,}59>0{,}3>0{,}11$', correct: true },
            { text: 'A kettő között: a zöld a piros és a kék közé esik', why: 'A szín „helye” a szivárványban nem számít, csak $Y$: $0{,}59$ nagyobb a piros 0,3-énél is.' },
            { text: 'A legsötétebb', why: 'A szem a zöldre a legérzékenyebb: $Y_\\text{zöld}=0{,}59$, ez a legnagyobb a három közül.' },
          ],
        },
        explain: '$Y_\\text{zöld}=0{,}59>Y_\\text{piros}=0{,}3>Y_\\text{kék}=0{,}11$ ⇒ a játékvezető a **legvilágosabb**.',
      },
      {
        id: 'Y_sarga',
        prompt: 'c) Mennyi a tiszta sárga labda ($R=G=1$, $B=0$) világosságjele?',
        hints: ['A sárga = piros + zöld, a két járulék összeadódik.', '$Y=0{,}3+0{,}59$'],
        expected: { kind: 'number', value: 0.89, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.59, unit: '' }, msg: 'Csak a zöld járulékát vetted. A sárga = piros + zöld: $Y=0{,}3+0{,}59=0{,}89$.' },
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'Csak a piros járulékát vetted. A sárga = piros + zöld: $Y=0{,}3+0{,}59=0{,}89$.' },
        ],
        explain: `**Képlet:** $Y=0{,}3R+0{,}59G+0{,}11B$

**Behelyettesítés:** $R\\mapsto1$, $G\\mapsto1$, $B\\mapsto0$

**Számolva:** $Y_\\text{sárga}=0{,}3+0{,}59=0{,}89$ – majdnem fehér.`,
      },
      {
        id: 'sorrend',
        prompt: 'c) Mi a négy szín sorrendje a legsötétebbtől a legvilágosabbig?',
        hints: ['$0{,}11$, $0{,}3$, $0{,}59$, $0{,}89$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'kék < piros < zöld < sárga', correct: true },
            { text: 'kék < piros < sárga < zöld', why: 'A sárga $Y$-ja a piros és a zöld összege (0,89), nagyobb a zöldénél (0,59).' },
            { text: 'piros < kék < zöld < sárga', why: 'A kék a legsötétebb ($Y=0{,}11$), a piros világosabb nála ($0{,}3$).' },
            { text: 'sárga < kék < piros < zöld', why: 'A sárga két alapszín járulékát kapja (0,89): a legvilágosabb, majdnem fehér.' },
          ],
        },
        explain: `| szín | $(R;G;B)$ | $Y$ | szürke |
|---|---|---|---|
| kék (ellenfél) | $(0;0;1)$ | $0{,}11$ | legsötétebb |
| piros (mieink) | $(1;0;0)$ | $0{,}30$ | sötétszürke |
| zöld (játékvezető) | $(0;1;0)$ | $0{,}59$ | világosszürke |
| sárga (labda) | $(1;1;0)$ | $0{,}89$ | majdnem fehér |`,
      },
    ],
    summary: `$Y=0{,}3R+0{,}59G+0{,}11B$, fekete-fehérben csak $Y$ látszik.

| kérdés | eredmény |
|---|---|
| a) | piros 0,3 > kék 0,11 ⇒ a **világosabb** mezesek a mieink |
| b) | zöld 0,59 ⇒ a játékvezető a **legvilágosabb** |
| c) | sárga = piros + zöld: 0,89 ⇒ a labda még világosabb, majdnem fehér |

**Fő csapda:** a kék nem „erős” szín: fekete-fehérben szinte fekete. A szabványos 0,299/0,587/0,114-es együtthatókkal a sorrend ugyanez.`,
  },

]
