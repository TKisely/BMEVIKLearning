import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f05_digmod.tex (számok: Vizsgak_2021/szamitas/f05_digmod.py)
// Képek: Forrasok/Regi_vizsgak_kepek, K18 (+ K09 kézírásos megoldás), K24 (oszcilloszkópkép kivágva: public/v2021/K24.png)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K18 (+K09)
  {
    id: 'v21_K18',
    exam: '2021/K18',
    topic: 'v21_digmod',
    title: 'BPSK időfüggvénye: 001101, $R_s=\\tfrac23 f_v$',
    statement: `Egy BPSK modulátort bipoláris NRZ (négyszög)jel vezérel. A modulálatlan vivő $A\\sin(2\\pi f_vt)$. A szimbólumsebesség számértékileg a vivőfrekvencia kétharmada: $R_s\\,[\\mathrm{Bd}]=\\tfrac23f_v\\,[\\mathrm{Hz}]$. Az átvitt bitsorozat 001101; balról jobbra küldjük, az első (bal szélső) bit $t=0$-ban kezdődik. Az összerendelés: az 1-es bitnél a jel a modulálatlan vivővel azonos fázisú, a 0-s bitnél ellentétes fázisú (180°-kal eltolt).

- a) Rajzolja le a modulált jel időfüggvényét a hat bit idejére! Ugyanazon az ábrán szaggatott vonallal rajzolja be a modulálatlan vivőt is, és jelölje a szimbólumhatárokat! Hol van a rajzon fázisugrás?
- b) Írja fel az összerendelési szabályt egyértelműen, képlettel: mi a modulált jel a $k$-adik szimbólumidőben?

**Eltérés az eredeti (2021-es) szövegtől:**
- A vivő alakja és kezdőfázisa hiányzott, pedig a rajz ettől függ. $A\\sin$ vivővel a szimbólumhatárok nullátmenetek, és a jel folytonos. $A\\cos$ vivővel a bitváltásnál $+A$-ból $-A$-ba ugrana. Pontosítva: $A\\sin(2\\pi f_vt)$, az első bit $t=0$-ban kezdődik (mint a K09 lapon).
- „Definiálja … az alkalmazott összerendelési szabályt”: a szabályt a megoldóra bízta, így két helyes rajz volt. Pontosítva: 1 ↔ azonos fázis, 0 ↔ ellentétes fázis (a K09 lap bekeretezett szabálya). A b) így a képletes felírást kéri.
- „NRZ (négyszög)jel”: unipoláris jellel OOK lenne, nem BPSK. Pontosítva: bipoláris (±1).
- A bitsorrend hiányzott, pontosítva: balról jobbra.
- Az eredmény nem változott: $T=1{,}5\\,T_v$, 9 vivőperiódus, fázisugrás $3T_v$-nél, $6T_v$-nél és $7{,}5T_v$-nél.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K18; kézírásos megoldáslap: K09), pontosítva',
    start: `A rajz két dolgon múlik: hány vivőperiódus esik egy szimbólumra, és mit csinál a jel a szimbólumhatárokon.

- Számold ki $T/T_v$-t a $R_s=\\tfrac23f_v$ feltételből.
- A feladat rögzíti a szabályt (1 ↔ a vivővel azonos fázis); írd fel képlettel: $s(t)=d_kA\\sin(2\\pi f_vt)$, $d_k=\\pm1$ a bit NRZ-képe.
- Nézd meg, hol vannak a határok a vivő periódusához képest, és melyik bitváltásnál fordul meg a jel.`,
    steps: [
      {
        id: 'arany',
        prompt: 'a) Hány vivőperiódus esik egy szimbólumra ($T/T_v$)?',
        hints: ['$T=1/R_s$, $T_v=1/f_v$.', '$T/T_v=f_v/R_s=f_v/(\\tfrac23f_v)$'],
        expected: { kind: 'number', value: 1.5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'Fordítva: ez $R_s/f_v$. A szimbólum **hosszabb** a vivőperiódusnál, mert a szimbólumsebesség kisebb a vivőfrekvenciánál: $T/T_v=f_v/R_s=3/2$.' },
        ],
        explain: `**Képlet:** $\\dfrac{T}{T_v}=\\dfrac{f_v}{R_s}$

**Behelyettesítés:** $R_s\\mapsto\\tfrac23f_v$

**Számolva:** $T/T_v=3/2=1{,}5$

A K09 kézírásos lap fejléce is ezt írja: $T_{sz}=\\tfrac32T_v$.`,
      },
      {
        id: 'osszes',
        prompt: 'a) Hány vivőperiódus hosszú a teljes 001101 sorozat?',
        hints: ['6 bit, bitenként 1,5 vivőperiódus.'],
        expected: { kind: 'number', value: 9, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez $6\\cdot\\tfrac23$: a szimbólumonkénti vivőperiódusok száma 1,5, nem 2/3.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez szimbólumonként 1 vivőperiódus lenne. Itt 1,5 jut egy szimbólumra.' },
        ],
        explain: `**Képlet:** $6\\cdot\\dfrac{T}{T_v}$

**Behelyettesítés:** $T/T_v\\mapsto1{,}5$

**Számolva:** $9$ vivőperiódus; a határok $t=0;\\ 1{,}5;\\ 3;\\ 4{,}5;\\ 6;\\ 7{,}5;\\ 9\\,T_v$-nél.`,
      },
      {
        id: 'szabaly',
        prompt: 'b) Melyik képlet írja le a feladatban rögzített összerendelést (az NRZ-szinteket $d_k=\\pm1$ jelöli)?',
        hints: ['BPSK: a vivőt az NRZ-jellel szorozzuk.', 'A két jelalak egymás ellentettje (180° fáziskülönbség).'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$1\\mapsto A\\sin(2\\pi f_vt)$, $0\\mapsto-A\\sin(2\\pi f_vt)$, azaz $s=d_kA\\sin(2\\pi f_vt)$', correct: true },
            { text: '$1\\mapsto A\\sin(2\\pi f_vt)$, $0\\mapsto 0$, azaz a 0-s bitnél a vivő kikapcsol', why: 'Ez be-ki kapcsolás (OOK, amplitúdóbillentyűzés), nem fázisbillentyűzés. BPSK-nál mindkét bithez teljes amplitúdójú vivő tartozik, ellentétes fázissal.' },
            { text: '$1\\mapsto A\\sin(2\\pi f_vt)$, $0\\mapsto A\\cos(2\\pi f_vt)$, azaz 90°-os eltolás', why: 'A két jel között csak 90° a fáziskülönbség; ez nem antipodális BPSK. A BPSK két jelalakja egymás ellentettje (180°).' },
            { text: '$1\\mapsto A\\sin(2\\pi f_1t)$, $0\\mapsto A\\sin(2\\pi f_2t)$, két külön frekvencia', why: 'Ez frekvenciabillentyűzés (FSK). BPSK-nál a frekvencia állandó, csak az előjel (fázis) változik.' },
          ],
        },
        explain: `**Képlet:** $s(t)=d_k\\,A\\sin(2\\pi f_vt)$, $kT\\le t<(k+1)T$

Az 1-es bitnél a jel egybeesik a szaggatott vivővel, a 0-snál annak ellentettje. (Az eredeti feladatban a fordított szabály is helyes lett volna; a pontosított szöveg rögzíti ezt.) A K09 lap bekeretezett szabálya ($S_0=-A\\sin$, $S_1=A\\sin$) ezzel egyezik. A rajz alatti mondata („a szaggatott a 0-hoz tartozó modulálatlan jel”) viszont ellentmond neki: egy szabályt kell megadni.`,
      },
      {
        id: 'hatar',
        prompt: 'a) Mennyi a vivő értéke a szimbólumhatárokon ($t=1{,}5k\\,T_v$)? (A-hoz viszonyítva, pl. 0 vagy 1)',
        hints: ['$\\sin(2\\pi f_v\\cdot1{,}5kT_v)=\\sin(3\\pi k)$', 'A szinusz a $\\pi$ egész többszöröseinél nulla.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Csúcs ott lenne, ahol a szimbólumhatár negyed-periódusra esik. Itt $\\sin(3\\pi k)=0$: minden határ nullátmenet.' },
        ],
        explain: `**Képlet:** $\\sin(2\\pi f_v\\cdot kT)$

**Behelyettesítés:** $T\\mapsto1{,}5\\,T_v$

**Számolva:** $\\sin(3\\pi k)=0$

A határok a vivő nullátmeneteire esnek, ezért a BPSK-jelben nincs szakadás. Ahol a bit változik, ott a jel töréssel visszafordul.`,
      },
      {
        id: 'toresek',
        prompt: 'a) Hány helyen van fázisugrás (törés) a 001101 sorozat rajzán?',
        hints: ['Fázisugrás ott van, ahol a szomszédos bitek különböznek.', '0-0, 0-1, 1-1, 1-0, 0-1'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Nem minden határon van ugrás: azonos bitek között (0-0, 1-1) a vivő változatlanul folytatódik.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Hat bit között csak öt határ van, és ugrás csak ott, ahol a bit változik.' },
        ],
        explain: `| szimbólum | bit | $d_k$ | idő ($T_v$) | a vivőhöz képest | a jel indul |
|---|---|---|---|---|---|
| 1 | 0 | −1 | 0–1,5 | ellentétes | lefelé |
| 2 | 0 | −1 | 1,5–3 | ellentétes | felfelé |
| 3 | 1 | +1 | 3–4,5 | egybeesik | felfelé (törés) |
| 4 | 1 | +1 | 4,5–6 | egybeesik | lefelé |
| 5 | 0 | −1 | 6–7,5 | ellentétes | lefelé (törés) |
| 6 | 1 | +1 | 7,5–9 | egybeesik | lefelé (törés) |

Törések: $t=3T_v$, $6T_v$ és $7{,}5T_v$-nél. A K09 rajz pontatlan: a 3. (1-es) bitnél a két görbe eltér, a 4. (1-es) és az 5. (0-s) bitnél szinte egybeesik; ez egyik szabállyal sem következetes.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) lépték | $T=1{,}5\\,T_v$, a 6 bit 9 vivőperiódus |
| a) határok | a vivő nullátmeneteinél; törés a bitváltásoknál ($3T_v$, $6T_v$, $7{,}5T_v$) |
| b) szabály | $s(t)=d_kA\\sin(2\\pi f_vt)$; $1\\mapsto+A\\sin$, $0\\mapsto-A\\sin$ |

**Csapdák:** $T/T_v=f_v/R_s=1{,}5$ (nem 2/3); a szabályt egyértelműen, egyféleképpen kell megadni (a K09 lapon a mondat és a képlet ellentmond egymásnak); a jel a határokon folytonos, mert azok nullátmenetek.`,
  },

  // ------------------------------------------------------------------ K24
  {
    id: 'v21_K24',
    exam: '2021/K24',
    topic: 'v21_digmod',
    title: 'PSK az oszcilloszkópon: moduláció, jelzési sebesség, teljesítmény',
    statement: `Az ábrán egy szinuszos vivőjű, digitálisan modulált jel oszcilloszkópos képének alsó része látható; a kép felső része elveszett.

- Vízszintesen 10 osztás, 1,666 ms/osztás ($=\\frac{1\\,\\mathrm{s}}{600}$), a teljes kép 16,66 ms.
- Függőlegesen 0,5 V/osztás. A képernyő középvonala 0 V, a képernyő ±2 V-ig (±4 osztás) tart, az ábra alsó kerete tehát −2 V. A megmaradt részen a kb. −2 V és −1 V közötti sáv látszik.
- A két kurzor (vízszintes szaggatott vonal) a ±1,4142 V szinten van, ebből csak az alsó látszik.
- A jel 1 Ω-os ellenállásra jut.

![Oszcilloszkópkép a feladatból (csak az alsó rész maradt meg)](/v2021/K24.png)

- i) Milyen modulációról van szó? Adja meg a fázisállapotok $M$ számát is! Indokolja a képről leolvasott amplitúdóval, vivőfrekvenciával és a szimbólumonkénti fázissal!
- ii) Az ábra alapján mekkora a jelzési sebesség?
- iii) Kizárható-e csupán az ábra alapján, hogy a jelzési sebesség a ii)-ben kapott érték kétszerese? Indokolja!
- iv) Írja fel a jel $p(t)=u^2(t)/R$ pillanatnyi teljesítményét az 1 Ω-os ellenálláson! Milyen határok között változik? Mekkora az átlagteljesítmény?

**Eltérés az eredeti (2021-es) szövegtől:**
- A bevezető szöveg és az ábra felső fele hiányzott, nem tudni, hol van a 0 V. A képből visszaállítva: a kurzor ($-1{,}4142$ V) 1,16 osztással (0,58 V) van az alsó keret fölött, a keret tehát −2 V. A völgyek ezt érintik, így $A=2$ V. Most a szöveg megadja a skálát.
- A vivőfrekvencia nincs megadva; a képről egyértelműen leolvasható (900 Hz), ezért nem adtuk meg.
- A terhelés hiányzott, pontosítva: 1 Ω.
- „pillanatnyi teljesítmény”: jelentheti $u^2(t)/R$-t vagy a vivőperiódusra átlagolt teljesítményt. Pontosítva: $p(t)=u^2(t)/R$.
- „Milyen modulációról lehet szó?”: a PSK és a 8-PSK is igaz. Pontosítva: $M$-et is kér.
- „Lehet … duplája is?”: az igen és a nem is védhető volt. Pontosítva: „Kizárható-e?”, a válasz: nem.
- Az eredmény nem változott: 8-PSK, 900 Hz, $A=2$ V, 600 Bd, $P=2$ W.`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K24), pontosítva',
    start: `A képen csak a jel negatív csúcsai látszanak, a völgyek helyét és mélységét kell figyelni.

- Az amplitúdó: a völgyek alja a −2 V-os alsó kerethez képest; mi lehet a ±1,4142 V-os kurzor?
- A vivőperiódus: két szomszédos völgy távolsága egy osztáson belül.
- A szimbólumidő: hol ugrik a völgyek „ritmusa”? A fázisugrások helyei közti legkisebb távolság.
- A teljesítményhez: $p(t)=u^2(t)/R$ és $P=A^2/(2R)$, 1 Ω-on.`,
    steps: [
      {
        id: 'amp',
        prompt: 'iv) előkészítés: a völgyek éppen a −2 V-os alsó keretet érintik, a kurzor ±1,4142 V. Mekkora a jel amplitúdója?',
        placeholder: 'V',
        hints: ['A kurzor nem a csúcsnál van, hanem feljebb.', '$1{,}4142=\\sqrt2$, és $2/\\sqrt2=\\sqrt2$.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.4142, unit: 'V' }, msg: 'A kurzor nem a csúcson van: a völgyek 0,6 V-tal mélyebbre, −2 V-ig érnek. A 1,4142 V $=2/\\sqrt2$, az **effektív érték**.' },
        ],
        explain: `A völgyek mind a −2 V-os alsó keretig érnek, tehát $A=2$ V. A kurzor ennek effektív értéke:

**Képlet:** $U_\\mathrm{eff}=\\dfrac{A}{\\sqrt2}$

**Behelyettesítés:** $A\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_\\mathrm{eff}=1{,}4142\\ \\mathrm{V}$, éppen a kurzor.

Minden völgy ugyanolyan mély: a burkoló állandó.`,
      },
      {
        id: 'fv',
        prompt: 'i) Egy osztáson belül két szomszédos völgy kb. 2/3 osztásra van egymástól. Mekkora a vivőfrekvencia?',
        placeholder: 'Hz',
        hints: ['$T_v=\\tfrac23\\cdot1{,}666\\ \\mathrm{ms}$', '$f_v=1/T_v$'],
        expected: { kind: 'number', value: 900, unit: 'Hz', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez $1/1{,}666\\ \\mathrm{ms}$, az osztás reciproka (a jelzési sebesség lesz). A vivőperiódus két szomszédos völgy távolsága, 2/3 osztás.' },
          { when: { kind: 'number', value: 400, unit: 'Hz' }, msg: 'Szoroztál osztás helyett: $f_v=1/(\\tfrac23\\cdot1{,}666\\ \\mathrm{ms})$.' },
        ],
        explain: `**Képlet:** $f_v=\\dfrac{1}{T_v}$, $T_v=\\tfrac23\\,T_\\text{oszt}$

**Behelyettesítés:** $T_\\text{oszt}\\mapsto1{,}666\\cdot10^{-3}\\ \\mathrm{s}$

**Számolva:** $T_v=1{,}111\\ \\mathrm{ms}$, $f_v=900\\ \\mathrm{Hz}$`,
      },
      {
        id: 'modulacio',
        prompt: 'i) Milyen moduláció ez? A völgyek helyéből számolt fázis osztásonként: 0°, 180°, 45°, 90°, 135°, 315°, 270°, 270°, 180°, 225°.',
        hints: ['Mi állandó és mi változik: amplitúdó, frekvencia, fázis?', 'Hány különböző fázisértéket látsz, és mekkora a lépésköz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '8-PSK: állandó amplitúdó és frekvencia, 45°-os fázislépcső, 8 fázisállapot', correct: true },
            { text: 'BPSK, mert állandó amplitúdó mellett fázisugrások látszanak', why: 'BPSK-nál csak két fázis van (0° és 180°), az ugrás mindig 180°. Itt 45°-os, 90°-os ugrások is vannak, és 8 különböző fázis látszik.' },
            { text: 'FSK, mert a szomszédos völgyek távolsága helyenként változik', why: 'Egy osztáson belül a völgyek távolsága mindenütt 2/3 osztás (900 Hz). A távolság csak a szimbólumhatáron „ugrik”, ez fázisugrás, nem frekvenciaváltás.' },
            { text: 'QAM, mert sokféle különböző szimbólum látszik a képen', why: 'QAM-nél az amplitúdó is változik. Itt minden völgy pontosan −2 V-ig ér: az amplitúdó állandó, csak a fázis változik.' },
          ],
        },
        explain: `A völgy helye ($t/T_v$ törtrésze) minden osztásban nyolcadra kerek, a fázis $\\varphi_k=270^\\circ-360^\\circ\\cdot\\{t_\\text{völgy}/T_v\\}$.

| osztás | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| $\\varphi_k$ | 0° | 180° | 45° | 90° | 135° | 315° | 270° | 270° | 180° | 225° |

Az amplitúdó és a frekvencia állandó, csak a fázis ugrik: PSK. A lépcső 45°: $M=8$. A hallgató „PSK”-t írt helyes indoklással, az $M$-et nem adta meg.`,
      },
      {
        id: 'rs',
        prompt: 'ii) A fázisugrások egész osztásoknál vannak, kettő közülük 1 osztásra egymástól. Mekkora a jelzési sebesség?',
        placeholder: 'Bd',
        hints: ['A szimbólumidő 1 osztás.', '$R_s=1/T=1/1{,}666\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 600, unit: 'Bd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 900, unit: 'Bd' }, msg: 'Ez a vivőfrekvencia. A jelzési sebesség a szimbólumidő (a fázisugrások távolsága, 1 osztás) reciproka.' },
          { when: { kind: 'number', value: 1800, unit: 'Bd' }, msg: 'Ez a **bitsebesség** 8-PSK-val ($600\\cdot\\log_28$ bit/s). A jelzési sebesség szimbólum/s: 600 Bd.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{1}{T}$, $T=T_\\text{oszt}$

**Behelyettesítés:** $T\\mapsto1{,}666\\cdot10^{-3}\\ \\mathrm{s}$

**Számolva:** $R_s=600\\ \\mathrm{Bd}$

Egy szimbólumra $900/600=1{,}5$ vivőperiódus jut, mint a K18 feladatban. 8-PSK-val $R_b=600\\cdot3=1800$ bit/s. A hallgató is 600 Bd-t kapott (helyes).`,
      },
      {
        id: 'dupla',
        prompt: 'iii) Kizárható-e csupán az ábra alapján, hogy a jelzési sebesség a duplája (1200 Bd)?',
        hints: ['1200 Bd-nél hol lennének a szimbólumhatárok?', 'Ha két egymást követő szimbólum azonos, látszik-e a határuk?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem zárható ki: ha minden szimbólum párban ismétlődik, ugyanez a kép jönne ki (bár valószínűtlen)', correct: true },
            { text: 'Igen, kizárható, mert a fázisugrások pontosan 1 osztásonként vannak', why: 'Azonos szimbólumok között nincs ugrás (a képen a 6→7 határon sincs). Így a fél osztásos határok láthatatlanok maradhatnak; a kép a dupla sebességet nem zárja ki.' },
            { text: 'Igen, kizárható, mert akkor egy szimbólumra kevesebb mint egy vivőperiódus jutna', why: 'Egy szimbólumra 0,75 vivőperiódus is juthat, ez nem tilos. A kérdés az, hogy a kép összeegyeztethető-e vele.' },
            { text: 'Nem zárható ki, mert a jelzési sebesség mindig a vivőfrekvencia kétszerese lehet', why: 'A jelzési sebesség nem a vivőből következik. Itt a fázisugrások helyéből olvassuk le, és a dupla csak azonos szimbólumpárok esetén adná ugyanezt a képet.' },
          ],
        },
        explain: `1200 Bd-nél $T=0{,}833\\ \\mathrm{ms}$ (fél osztás, $0{,}75\\,T_v$). A látott ugrások mind egész osztásnál vannak, ezek a fél osztásos rácson is rajta vannak. A legkisebb, biztosan leolvasható érték 600 Bd. Ahol egy osztás mindkét felét látjuk (4., 5., 8.), mindenütt ugyanaz a fázis; véletlen 8-PSK adatnál ennek esélye $(1/8)^3\\approx0{,}2\\,\\%$. A hallgató válasza („lehet, ha 2-2 egyforma szimbólum jött”) helyes; a pontosított kérdésre ez a „nem zárható ki” válasz.`,
      },
      {
        id: 'patl',
        prompt: 'iv) Mekkora az átlagteljesítmény 1 Ω-on?',
        placeholder: 'W',
        hints: ['$P=A^2/(2R)$, vagy $U_\\mathrm{eff}^2/R$.', '$A=2\\ \\mathrm{V}$'],
        expected: { kind: 'number', value: 2, unit: 'W', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'W' }, msg: 'A hallgatói megoldás ezt adja: $A^2/2$ $A=1{,}4142$ V-tal. A 1,4142 V azonban az effektív érték, az amplitúdó 2 V: $P=2^2/2=2$ W.' },
          { when: { kind: 'number', value: 4, unit: 'W' }, msg: 'Ez $A^2/R$, a pillanatnyi teljesítmény **csúcsa**. Az átlag ennek a fele.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{A^2}{2R}$

**Behelyettesítés:** $A\\mapsto2\\ \\mathrm{V}$, $R\\mapsto1\\ \\Omega$

**Számolva:** $P=2\\ \\mathrm{W}$

Ugyanez a kurzorból: $U_\\mathrm{eff}^2/R=1{,}4142^2=2$ W. A fázisugrások az átlagot nem változtatják.`,
      },
      {
        id: 'ppill',
        prompt: 'iv) Mekkora a pillanatnyi teljesítmény?',
        hints: ['$p(t)=u^2(t)/R$, és $u(t)=A\\sin(2\\pi f_vt+\\varphi_k)$.', 'A $\\sin^2$ 0 és 1 között változik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$4\\sin^2(2\\pi f_vt+\\varphi_k)$ W, 0 és 4 W között ingadozik', correct: true },
            { text: 'állandó 2 W, mert az amplitúdó állandó', why: 'Ezt írta a hallgató ($1{,}4142^2$). A 2 W az **átlag**, illetve a vivőperiódusra átlagolt (burkoló-)teljesítmény. A pillanatnyi $u^2(t)/R$ a vivő ütemében 0 és 4 W között változik.' },
            { text: 'állandó 4 W, mert a burkoló végig 2 V-os', why: 'A 4 W csak a csúcsoknál fordul elő; a nullátmeneteknél a pillanatnyi teljesítmény 0.' },
            { text: 'a fázisugrásoknál végtelen, máskor 2 W', why: 'A fázisugrásnál a feszültség legfeljebb ugrik (véges értékek között), a teljesítmény $u^2/R\\le4$ W marad.' },
          ],
        },
        explain: `**Képlet:** $p(t)=\\dfrac{u^2(t)}{R}=\\dfrac{A^2}{R}\\sin^2(2\\pi f_vt+\\varphi_k)$

**Behelyettesítés:** $A\\mapsto2\\ \\mathrm{V}$, $R\\mapsto1\\ \\Omega$, $f_v\\mapsto900\\ \\mathrm{Hz}$

**Számolva:** $p(t)=4\\sin^2(\\dots)=2-2\\cos(2(\\dots))$ W: 2 W körül ±2 W-tal, $2f_v=1800$ Hz-cel ingadozik.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| i) | PSK (8-PSK): állandó amplitúdó (2 V) és frekvencia (900 Hz), 45°-os fázisugrások egész osztásoknál |
| ii) | $T=1$ osztás $=1{,}666$ ms, $R_s=600$ Bd (8-PSK-val 1800 bit/s) |
| iii) | nem zárható ki (azonos szimbólumpárokkal), a kép csak $R_s=k\\cdot600$ Bd-t rögzít; valószínűtlen |
| iv) | $A=2$ V; $p(t)=4\\sin^2(2\\pi\\cdot900\\,t+\\varphi_k)$ W (0…4 W); $P=2$ W (1 Ω) |

**Csapdák:** a ±1,4142 V-os kurzor az **effektív érték**, nem az amplitúdó (a völgyek −2 V-ig érnek). A hallgatói iv) ezért hibás: 1 W átlagot és állandó 2 W pillanatnyi teljesítményt adott. Az i)–iii) válaszai helyesek.`,
  },
]
