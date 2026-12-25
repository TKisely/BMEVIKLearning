import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 73–81. kártya (11. téma: műsorszórás, FM-sztereó, DVB)

export const tasks: Task[] = [
  {
    id: 'ka_073',
    exam: 'K 073',
    topic: 'ka11',
    title: 'FM-vevő helyi oszcillátora, felső keverés',
    statement: `Egy FM-adó vivőfrekvenciája $f_\\mathrm{be}=88{,}3\\,\\mathrm{MHz}$. A szuperheterodin vevő középfrekvenciája $f_\\mathrm{KF}=10{,}7\\,\\mathrm{MHz}$, és felső keverést használ.

**Kérdés:** Mekkora az $f_\\mathrm{LO}$ helyi oszcillátor frekvenciája?`,
    source: 'vizsga 2022.05.24., 5. a)',
    start: `Rajzolj frekvenciatengelyt, és jelöld rá a vett adót. A keverő a vett jel és az oszcillátor **különbségét** állítja elő, ezt engedi át a KF-szűrő. Először döntsd el, a „felső keverés” szerint az oszcillátor a vett jel melyik oldalán van, aztán lépj onnan egy KF-nyit.`,
    steps: [
      {
        id: 'keveres',
        prompt: 'Felső keverésnél melyik összefüggés adja az oszcillátor frekvenciáját?',
        hints: ['A „felső” szó azt mondja meg, hol van az oszcillátor a vett jelhez képest.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$', correct: true },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$', why: 'Ez az **alsó** keverés: ott az oszcillátor a vett jel alatt van. Felső keverésnél fölötte.' },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{be}+2f_\\mathrm{KF}$', why: 'Ez a **tükörfrekvencia** felső keverésnél, nem az oszcillátor. Az oszcillátorig csak egy KF-nyit kell lépni.' },
            { text: '$f_\\mathrm{LO}=f_\\mathrm{KF}$', why: 'Az oszcillátor nem a KF-en van: a KF a keverés **eredménye**, $f_\\mathrm{LO}-f_\\mathrm{be}$.' },
          ],
        },
        explain: 'Felső keverésnél az oszcillátor a vett jel fölött van: $f_\\mathrm{LO}-f_\\mathrm{be}=f_\\mathrm{KF}$, tehát $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$.',
      },
      {
        id: 'fo',
        prompt: 'Mekkora az $f_\\mathrm{LO}$ oszcillátorfrekvencia?',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$', 'Behelyettesítés: $88{,}3\\,\\mathrm{MHz}+10{,}7\\,\\mathrm{MHz}$.'],
        expected: { kind: 'number', value: 99, unit: 'MHz', tol: 0.001 },
        placeholder: 'MHz',
        mistakes: [
          { when: { kind: 'number', value: 77.6, unit: 'MHz' }, msg: 'Ez az **alsó** keveréses oszcillátor ($88{,}3-10{,}7$). Felső keverésnél hozzá kell adni a KF-et.' },
          { when: { kind: 'number', value: 109.7, unit: 'MHz' }, msg: 'Ez már a **tükörfrekvencia** ($f_\\mathrm{be}+2f_\\mathrm{KF}$). Az oszcillátorig csak egy KF-nyi lépés kell.' },
          { when: { kind: 'number', value: 94, unit: 'MHz' }, msg: 'Ez a 2020-as változat eredménye ($83{,}3+10{,}7$). Itt a vivő $88{,}3\\,\\mathrm{MHz}$.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto88{,}3\\,\\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\,\\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=88{,}3+10{,}7=99\\,\\mathrm{MHz}$

Ellenőrzés: $f_\\mathrm{LO}-f_\\mathrm{be}=99-88{,}3=10{,}7\\,\\mathrm{MHz}$, ezt a KF-szűrő átengedi. (A 2020-as változatban $83{,}3\\,\\mathrm{MHz}$-es vivővel $f_\\mathrm{LO}=94\\,\\mathrm{MHz}$.)`,
      },
    ],
    summary: `- Felső keverés: $f_\\mathrm{LO}=f_\\mathrm{be}+f_\\mathrm{KF}=88{,}3+10{,}7=$ **99 MHz**.
- **Csapda:** alsó keverés ($77{,}6\\,\\mathrm{MHz}$) vagy a tükör ($109{,}7\\,\\mathrm{MHz}$) összekeverése az oszcillátorral.`,
  },
  {
    id: 'ka_074',
    exam: 'K 074',
    topic: 'ka11',
    title: 'FM-vevő tükörfrekvenciája',
    statement: `Egy szuperheterodin vevő az $f_\\mathrm{be}=88{,}3\\,\\mathrm{MHz}$-es adót veszi, a középfrekvencia $f_\\mathrm{KF}=10{,}7\\,\\mathrm{MHz}$, a keverés felső.

Előző részből: a helyi oszcillátor frekvenciája $f_\\mathrm{LO}=99\\,\\mathrm{MHz}$.

**Kérdés:** Mekkora az $f_t$ tükörfrekvencia?`,
    source: 'vizsga 2022.05.24., 5. (kiegészítés)',
    start: `A tükörfrekvencia az a **másik** bemenő frekvencia, amelyből a keverő ugyanezzel az oszcillátorral szintén KF-et állít elő. A vett jel az oszcillátor egyik oldalán van KF-nyire, a tükör a másik oldalán, szintén KF-nyire. Rajzold fel a tengelyt: adó → oszcillátor → tükör.`,
    steps: [
      {
        id: 'ft_kepl',
        prompt: 'Írd fel a tükörfrekvenciát felső keverésnél $f_\\mathrm{be}$ és $f_\\mathrm{KF}$ jelekkel! (pl. `f_v + ...`)',
        hints: ['Az adótól az oszcillátorig egy KF, az oszcillátortól a tükörig még egy KF.'],
        expected: { kind: 'formula', expr: 'f_v + 2*f_KF', vars: { f_v: [80, 110], f_KF: [5, 15] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'f_v - 2*f_KF', vars: { f_v: [80, 110], f_KF: [5, 15] } }, msg: 'Ez az **alsó** keverés tükre. Felső keverésnél az oszcillátor és a tükör is a vett jel fölött van.' },
          { when: { kind: 'formula', expr: 'f_v + f_KF', vars: { f_v: [80, 110], f_KF: [5, 15] } }, msg: 'Ez az oszcillátor ($f_\\mathrm{LO}$). A tükör onnan még egy KF-nyire van: $f_t=f_\\mathrm{LO}+f_\\mathrm{KF}$.' },
        ],
        explain: '$f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f_\\mathrm{be}+2f_\\mathrm{KF}$: a tükör a vett jeltől $2f_\\mathrm{KF}$-re, az oszcillátor másik oldalán van.',
      },
      {
        id: 'ft',
        prompt: 'Mekkora az $f_t$ tükörfrekvencia?',
        hints: ['$f_t=f_\\mathrm{LO}+f_\\mathrm{KF}$, az $f_\\mathrm{LO}=99\\,\\mathrm{MHz}$ adott.', 'Ellenőrizd a másik alakkal is: $f_\\mathrm{be}+2f_\\mathrm{KF}=88{,}3+2\\cdot10{,}7$.'],
        expected: { kind: 'number', value: 109.7, unit: 'MHz', tol: 0.001 },
        placeholder: 'MHz',
        mistakes: [
          { when: { kind: 'number', value: 99, unit: 'MHz' }, msg: 'Ez az oszcillátor. A tükör még egy KF-nyire, az oszcillátor **másik** oldalán van.' },
          { when: { kind: 'number', value: 66.9, unit: 'MHz' }, msg: 'Ez az alsó keverés tükre ($88{,}3-2\\cdot10{,}7$). Itt a keverés felső, a tükör az oszcillátor fölött van.' },
          { when: { kind: 'number', value: 77.6, unit: 'MHz' }, msg: 'Ez $f_\\mathrm{be}-f_\\mathrm{KF}$: rossz oldalra léptél, és csak egyet. A tükör $f_\\mathrm{LO}+f_\\mathrm{KF}$.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f_\\mathrm{be}+2f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{LO}\\mapsto99\\,\\mathrm{MHz}$, $f_\\mathrm{KF}\\mapsto10{,}7\\,\\mathrm{MHz}$

**Számolva:** $f_t=99+10{,}7=109{,}7\\,\\mathrm{MHz}$

Ellenőrzés: $f_\\mathrm{be}+2f_\\mathrm{KF}=88{,}3+2\\cdot10{,}7=109{,}7\\,\\mathrm{MHz}$ ✓`,
      },
      {
        id: 'miert_baj',
        prompt: 'Miért baj a tükörfrekvencia, és mi a védekezés?',
        hints: ['Gondold végig, mit „lát” a KF-szűrő, ha a $109{,}7\\,\\mathrm{MHz}$-en is szól egy adó.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az ott szóló adót is halljuk; a keverő elé sáváteresztő szűrő kell.', correct: true },
            { text: 'Az oszcillátor oda is sugároz; árnyékolni kell a vevőt.', why: 'Nem az oszcillátor kisugárzása a gond. A tükörről érkező jelből a keverő ugyanúgy KF-et állít elő, mint a hasznos adóból.' },
            { text: 'A KF-szűrő ott torzít; szélesebb KF-szűrő kell.', why: 'A KF-szűrő a keverés **után** nem tudja szétválasztani a két jelet, mert mindkettő pont a KF-re esik. Csak a keverő **előtt** lehet szűrni.' },
            { text: 'Nem baj, a tükör mindig a sávon kívül esik.', why: 'Ha a tükrön adó szól, azt is halljuk. Ezért kell a keverő előtt szűrni, akkor is, ha a tükör a sávon kívül van.' },
          ],
        },
        explain: 'A tükörről érkező jelből a keverő szintén $10{,}7\\,\\mathrm{MHz}$-et állít elő, a KF-szűrő ezt már nem tudja megkülönböztetni. Ezért a keverő **előtt** sáváteresztő (preszelektor) szűrő kell, amely a tükröt elnyomja.',
      },
    ],
    summary: `- $f_t=f_\\mathrm{LO}+f_\\mathrm{KF}=f_\\mathrm{be}+2f_\\mathrm{KF}=$ **109,7 MHz**.
- Baj: az ott szóló adót is halljuk → sáváteresztő szűrő a keverő előtt.
- **Csapda:** a tükör nem az oszcillátor, és nem a KF.`,
  },
  {
    id: 'ka_075',
    exam: 'K 075',
    topic: 'ka11',
    title: 'DVB-C csatorna szimbólumsebessége',
    statement: `Egy DVB-C kábeltévés csatorna $B=8\\,\\mathrm{MHz}$ széles. Az adó $\\alpha=1/3$ lekerekítésű emelt koszinuszos szűrőt és 256-QAM modulációt használ, RS-kódolás nincs.

**Kérdés:** Mekkora az $R_s$ szimbólumsebesség?`,
    source: 'vizsga 2014.12.22., 9. a)',
    start: `Jelölés: $R_s=1/T$ a szimbólumsebesség (Bd), $\\alpha$ a lekerekítés, $B$ a csatorna sávszélessége. A kulcskérdés: alapsávi vagy **vivős** jelről van szó? A QAM vivős, ezért a moduláció két oldalsávot hoz létre. Ebből jön a sávszélesség-képlet, azt rendezd $R_s$-re. Utána a bitsebességhez a bit/szimbólum kell.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik összefüggés adja a vivős (QAM) jel sávszélességét?',
        hints: ['Alapsávban $B=(1+\\alpha)R_s/2$. Mi változik, ha vivőre ültetjük a jelet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B=(1+\\alpha)R_s$', correct: true },
            { text: '$B=(1+\\alpha)R_s/2$', why: 'Ez az **alapsávi** jelé. Vivős jelnél a moduláció két oldalsávot hoz létre, ezért nincs kettes osztó.' },
            { text: '$B=R_s/(1+\\alpha)$', why: 'A lekerekítés **növeli** a sávszélességet, nem csökkenti: szorozni kell $(1+\\alpha)$-val.' },
            { text: '$B=(1+\\alpha)R_s\\log_2M$', why: 'A sávszélesség a **szimbólum**sebességtől függ, nem a bitsebességtől. A $\\log_2M$ csak $R_b$-hez kell.' },
          ],
        },
        explain: 'Vivős jelnél $B=(1+\\alpha)R_s$, ebből $R_s=\\dfrac{B}{1+\\alpha}$. (Alapsávban lenne $B=(1+\\alpha)R_s/2$.)',
      },
      {
        id: 'rs',
        prompt: 'Mekkora az $R_s$ szimbólumsebesség?',
        hints: ['$R_s=\\dfrac{B}{1+\\alpha}$', '$R_s=\\dfrac{8\\cdot10^6\\,\\mathrm{Hz}}{4/3}$'],
        expected: { kind: 'number', value: 6, unit: 'MBd', tol: 0.005 },
        placeholder: 'MBd',
        mistakes: [
          { when: { kind: 'number', value: 12, unit: 'MBd' }, msg: 'Az alapsávi képletet ($B=(1+\\alpha)R_s/2$) használtad. Vivős jelnél nincs kettes osztó: $R_s=B/(1+\\alpha)$.' },
          { when: { kind: 'number', value: 8, unit: 'MBd' }, msg: 'Kihagytad a lekerekítést. Az emelt koszinuszos szűrő $(1+\\alpha)$-szoros sávot foglal.' },
          { when: { kind: 'number', value: 10.667, unit: 'MBd' }, msg: 'Szoroztál $(1+\\alpha)$-val. A sávszélesség a nagyobb: $B=(1+\\alpha)R_s$, tehát osztani kell.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{B}{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto8\\cdot10^6\\,\\mathrm{Hz}$, $\\alpha\\mapsto1/3$

**Számolva:** $R_s=\\dfrac{8\\cdot10^6}{4/3}=6\\cdot10^6\\,\\mathrm{Bd}=6\\,\\mathrm{MBd}$`,
      },
      {
        id: 'rb',
        prompt: 'Mekkora a csatorna $R_b$ bitsebessége 256-QAM mellett?',
        hints: ['$R_b=R_s\\log_2M$, $M=256$ a konstelláció pontjainak száma.', '$\\log_2256=8$ bit/szimbólum.'],
        expected: { kind: 'number', value: 48, unit: 'Mbit/s', tol: 0.005 },
        placeholder: 'Mbit/s',
        mistakes: [
          { when: { kind: 'number', value: 1536, unit: 'Mbit/s' }, msg: '$M$-mel szoroztál. Egy szimbólum $\\log_2M=\\log_2256=8$ bitet visz, nem 256-ot.' },
          { when: { kind: 'number', value: 64, unit: 'Mbit/s' }, msg: 'Ez $B\\log_2M$: a sávszélességet szoroztad. A bitsebesség a szimbólumsebességből jön: $R_s\\log_2M$.' },
        ],
        explain: `**Képlet:** $R_b=R_s\\log_2M$

**Behelyettesítés:** $R_s\\mapsto6\\cdot10^6\\,\\mathrm{Bd}$, $\\log_2256\\mapsto8$

**Számolva:** $R_b=6\\cdot10^6\\cdot8=48\\,\\mathrm{Mbit/s}$`,
      },
    ],
    summary: `| | képlet | érték |
|---|---|---|
| $R_s$ | $B/(1+\\alpha)$ | 6 MBd |
| $R_b$ | $R_s\\log_2M$ | 48 Mbit/s |

**Csapda:** vivős jelnél nincs kettes osztó, mert a moduláció két oldalsávot hoz létre.`,
  },
  {
    id: 'ka_076',
    exam: 'K 076',
    topic: 'ka11',
    title: 'Hány műsor fér egy DVB-C csatornába?',
    statement: `Egy DVB-C kábeltévés csatornába $1{,}5\\,\\mathrm{Mbit/s}$-os műsorokat teszünk.

Előző részből: $R_s=6\\,\\mathrm{MBd}$ és 256-QAM, tehát a csatorna bitsebessége $R_b=48\\,\\mathrm{Mbit/s}$.

**Kérdés:** Hány műsor fér el egy csatornában?`,
    source: 'vizsga 2014.12.22., 9. b)',
    start: `A csatorna bitsebességét kell elosztani egy műsor bitsebességével. Figyelj, hogy **bitsebességgel** (Mbit/s) számolj, ne a szimbólumsebességgel. Műsorból csak egész fér el, ezért a végén **lefelé** kerekítünk.`,
    steps: [
      {
        id: 'musorok',
        prompt: 'Hány $1{,}5\\,\\mathrm{Mbit/s}$-os műsor fér el a csatornában?',
        hints: ['$\\text{műsorok}=\\left\\lfloor R_b/R_\\text{műsor}\\right\\rfloor$', '$48/1{,}5$'],
        expected: { kind: 'number', value: 32, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A szimbólumsebességet ($6\\,\\mathrm{MBd}$) osztottad. A műsorok bitsebességét a csatorna **bit**sebességével kell összevetni: $48\\,\\mathrm{Mbit/s}$.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ez $6\\,\\mathrm{Mbit/s}$-os műsorokkal lenne így. Itt egy műsor $1{,}5\\,\\mathrm{Mbit/s}$.' },
        ],
        explain: `**Képlet:** $\\text{műsorok}=\\left\\lfloor\\dfrac{R_b}{R_\\text{műsor}}\\right\\rfloor$

**Behelyettesítés:** $R_b\\mapsto48\\,\\mathrm{Mbit/s}$, $R_\\text{műsor}\\mapsto1{,}5\\,\\mathrm{Mbit/s}$

**Számolva:** $\\lfloor48/1{,}5\\rfloor=32$ műsor

Összevetés: $6\\,\\mathrm{Mbit/s}$-os (jobb minőségű) kódolással csak $\\lfloor48/6\\rfloor=8$ férne el.`,
      },
      {
        id: 'rs_kod',
        prompt: 'Kiegészítés: ha RS$(204,188)$ hibavédő kód is van, hány $1{,}5\\,\\mathrm{Mbit/s}$-os műsor fér el?',
        hints: ['A kód a bitek $188/204$ részét hagyja hasznos adatnak: $R_b=48\\cdot188/204$.', 'Utána osszd $1{,}5$-del, és kerekíts **lefelé**.'],
        expected: { kind: 'number', value: 29, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: '' }, msg: '$44{,}2/1{,}5\\approx29{,}5$-öt felfelé kerekítetted. A 30. műsorhoz nincs elég bitsebesség, lefelé kell kerekíteni.' },
          { when: { kind: 'number', value: 34, unit: '' }, msg: 'Fordítva szoroztál ($204/188$). A kód **csökkenti** a hasznos bitsebességet: $48\\cdot188/204$.' },
          { when: { kind: 'number', value: 32, unit: '' }, msg: 'Ez kód nélkül. Az RS$(204,188)$ a bitsebesség $188/204$ részét hagyja hasznosnak.' },
        ],
        explain: `**Képlet:** $R_b'=R_b\\cdot\\dfrac{188}{204}$, $\\ \\text{műsorok}=\\lfloor R_b'/R_\\text{műsor}\\rfloor$

**Behelyettesítés:** $48\\cdot\\dfrac{188}{204}=44{,}2\\,\\mathrm{Mbit/s}$

**Számolva:** $\\lfloor44{,}2/1{,}5\\rfloor=\\lfloor29{,}5\\rfloor=29$ műsor`,
      },
    ],
    summary: `- Kód nélkül: $\\lfloor48/1{,}5\\rfloor=$ **32 műsor**; RS$(204,188)$ kóddal 29.
- **Csapda:** bitsebességgel számolj (nem Bd-del), és lefelé kerekíts.`,
  },
  {
    id: 'ka_077',
    exam: 'K 077',
    topic: 'ka11',
    title: 'FM-sztereó: csillapodó különbségi jel',
    statement: `Az FM-sztereó adó az $M=L+R$ összegjelet és az $S=L-R$ különbségi jelet viszi át. Az átvitel során az $S$ jel $6\\,\\mathrm{dB}$-lel csillapodik (feszültségben a felére), az $M$ nem.

**Kérdés:** Mi jelenik meg a vevő $L'$ és $R'$ kimenetén?`,
    source: 'Moodle 2020.06.02., Q2 c)',
    start: `Írd fel, hogyan állítja vissza a vevő a két csatornát: $L'=(M+S')/2$, $R'=(M-S')/2$. Helyettesítsd be $S'=0{,}5\\,S$-t, és bontsd ki $L$-re és $R$-re. Az eredményből látszik, mennyi jut át a másik csatornából; ebből jön a szeparáció dB-ben.`,
    steps: [
      {
        id: 'lvesszo',
        prompt: 'Mi jelenik meg a vevő $L\'$ kimenetén?',
        hints: ['$L\'=\\dfrac{M+S\'}{2}$, ahol $S\'=0{,}5(L-R)$.', '$L\'=\\dfrac{L+R+0{,}5L-0{,}5R}{2}$'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$L\'=0{,}75L+0{,}25R$', correct: true },
            { text: '$L\'=0{,}5L$', why: 'Az $M$ nem csillapodik, csak az $S$. Az $M$-ből jövő $R$ ezért nem esik ki: $L\'=(L+R+0{,}5L-0{,}5R)/2$.' },
            { text: '$L\'=L$', why: 'Ez akkor lenne, ha $S$ sem csillapodna. A csillapított $S\'$ nem ejti ki teljesen az $R$-et az $M$-ből.' },
            { text: '$L\'=0{,}25L+0{,}75R$', why: 'Ez az $R\'$. Az $L\'$-ben az $S\'$ hozzáadódik, így az $L$ súlya a nagyobb.' },
          ],
        },
        explain: `$$L'=\\frac{L+R+0{,}5L-0{,}5R}{2}=0{,}75L+0{,}25R,\\qquad R'=0{,}25L+0{,}75R$$
Mindkét kimeneten megjelenik a másik csatorna negyede: **áthallás**.`,
      },
      {
        id: 'hatas',
        prompt: 'Mi a hiba lényege, amit a vizsgán meg kell nevezni?',
        hints: ['Nézd meg az $L\'$ képletét: mi kerül bele, aminek nem kellene?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Áthallás: a két csatorna keveredik, romlik a szeparáció.', correct: true },
            { text: 'A zaj miatt rosszabb lesz a hang minősége.', why: 'Ez a válasz a javításon **0 pontot** ért. Zajról itt szó sincs: a csillapított $S$ miatt a másik csatorna jele átjut.' },
            { text: 'Mindkét csatorna hangereje a felére csökken.', why: 'A saját jel súlya $0{,}75$, nem $0{,}5$. A lényeg nem a halkulás, hanem a másik csatorna $0{,}25$-ös jelenléte.' },
            { text: 'Monó vételre vált a vevő, az $S$ elveszik.', why: 'Az $S$ nem veszik el, csak gyengül. A vevő sztereó marad, de a két csatorna részben keveredik.' },
          ],
        },
        explain: 'A lényeg az **áthallás**: az $L\'$ kimeneten az $R$ negyede is szól, és fordítva. Javítói tanulság: a „zaj miatt rosszabb minőség” válasz 0 pontot ért.',
      },
      {
        id: 'szep',
        prompt: 'Mekkora a csatornaszeparáció dB-ben?',
        hints: ['Feszültségarány: $20\\lg\\dfrac{\\text{saját}}{\\text{áthallott}}$.', '$20\\lg\\dfrac{0{,}75}{0{,}25}=20\\lg3$'],
        expected: { kind: 'number', value: 9.54, unit: 'dB', tol: 0.01 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 4.77, unit: 'dB' }, msg: '$10\\lg$-et használtál. Itt **feszültség**arányról van szó (a jelek amplitúdói), ezért $20\\lg$ kell.' },
          { when: { kind: 'number', value: 6, unit: 'dB' }, msg: 'A 6 dB az $S$ jel csillapítása, nem a szeparáció. A szeparáció a saját és az áthallott jel aránya: $0{,}75/0{,}25$.' },
        ],
        explain: `**Képlet:** $a=20\\lg\\dfrac{\\text{saját}}{\\text{áthallott}}$

**Behelyettesítés:** $\\text{saját}\\mapsto0{,}75$, $\\text{áthallott}\\mapsto0{,}25$

**Számolva:** $a=20\\lg3\\approx9{,}5\\,\\mathrm{dB}$

Ez nagyon gyenge szeparáció: a csatornák jól hallhatóan áthallanak.`,
      },
    ],
    summary: `- $L'=0{,}75L+0{,}25R$, $R'=0{,}25L+0{,}75R$ → **áthallás**, szeparáció $20\\lg3\\approx$ **9,5 dB**.
- **Csapda:** a „zaj miatt rosszabb” válasz 0 pont; feszültségaránynál $20\\lg$.`,
  },
  {
    id: 'ka_078',
    exam: 'K 078',
    topic: 'ka11',
    title: 'FM-sztereó: a 19 kHz-es pilotjel',
    statement: `Az FM-sztereó alapsávi jelben ott van az $M=L+R$ összegjel ($0\\ldots15\\,\\mathrm{kHz}$), a $38\\,\\mathrm{kHz}$-es segédvivőre DSB-SC modulációval ültetett $S=L-R$ különbségi jel, és egy $19\\,\\mathrm{kHz}$-es pilotjel.

**Kérdés:** Mi a $19\\,\\mathrm{kHz}$-es pilotjel szerepe?`,
    source: 'vizsga 2022.05.24., 5. d)',
    start: `Indulj a DSB-SC-ből: elnyomott vivőjű jelet csak **fázishelyes** vivővel lehet demodulálni. A $38\\,\\mathrm{kHz}$-es segédvivőt nem viszik át. Gondold végig, hogyan kapja meg mégis a vevő, és miért éppen a fele frekvencián küldik a pilotot. Rajzold fel az alapsáv spektrumát.`,
    steps: [
      {
        id: 'szerep',
        prompt: 'Mi a pilotjel fő szerepe?',
        hints: ['A DSB-SC demodulációhoz fázishelyes vivő kell. Honnan lesz meg ez a vevőben?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Belőle állítja vissza a vevő a 38 kHz-es segédvivőt.', correct: true },
            { text: 'Ez viszi a különbségi jelet a vevőhöz.', why: 'Az $S$ jel a $38\\,\\mathrm{kHz}$ körüli oldalsávokban van. A pilot egyetlen szinuszvonal, információt nem visz.' },
            { text: 'A vivő FM-löketét állítja be.', why: 'A löketet a teljes alapsávi jel amplitúdója szabja meg. A pilot a segédvivő visszaállításához kell.' },
            { text: 'Ez a monó vevők hangjele.', why: 'A monó vevő az $M=L+R$ jelet hallgatja ($0\\ldots15\\,\\mathrm{kHz}$). A pilot nem hang.' },
          ],
        },
        explain: 'Az $S$ jel elnyomott vivővel megy (a $38\\,\\mathrm{kHz}$-es segédvivő átvitele csak teljesítményt pazarolna). A demodulációhoz viszont fázishelyes $38\\,\\mathrm{kHz}$ kell: a vevő ezt a pilotból állítja elő. A pilot azt is jelzi, hogy az adás sztereó.',
      },
      {
        id: 'ketszerez',
        prompt: 'Milyen frekvenciájú jelet állít elő a vevő a pilot **kétszerezésével**?',
        hints: ['$2\\cdot19\\,\\mathrm{kHz}$'],
        expected: { kind: 'number', value: 38, unit: 'kHz', tol: 0.001 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 19, unit: 'kHz' }, msg: 'Ez maga a pilot. A segédvivő ennek a **kétszerese**.' },
        ],
        explain: '**Képlet:** $f_\\text{segédvivő}=2f_\\text{pilot}$. **Behelyettesítés:** $2\\cdot19\\,\\mathrm{kHz}$. **Számolva:** $38\\,\\mathrm{kHz}$, éppen a DSB-SC segédvivője, fázishelyesen.',
      },
      {
        id: 'sav_also',
        prompt: 'Hol kezdődik az $S$ jel sávja (alsó oldalsáv alja)? Ebből látszik, miért fér el a pilot.',
        hints: ['Az $S$ is $15\\,\\mathrm{kHz}$-ig terjed, a $38\\,\\mathrm{kHz}$ körül két oldalsávban.', '$38-15$'],
        expected: { kind: 'number', value: 23, unit: 'kHz', tol: 0.001 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 53, unit: 'kHz' }, msg: 'Ez a felső oldalsáv teteje ($38+15$). Az alsó határ $38-15$.' },
          { when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'Ez az $M$ jel teteje. Az $S$ sávja a $38\\,\\mathrm{kHz}$-es segédvivő körül van: $38\\mp15$.' },
        ],
        explain: `**Képlet:** $f_\\text{alsó}=38-15$

**Számolva:** $23\\,\\mathrm{kHz}$; az $S$ sávja $23\\ldots53\\,\\mathrm{kHz}$.

A $19\\,\\mathrm{kHz}$ így az $M$ ($15\\,\\mathrm{kHz}$-ig) és az $S$ ($23\\,\\mathrm{kHz}$-től) közötti üres résbe esik, ezért könnyen kiszűrhető.`,
      },
    ],
    summary: `- A pilot kétszerezésével ($2\\cdot19=38\\,\\mathrm{kHz}$) a vevő **fázishelyesen visszaállítja a segédvivőt** a DSB-SC demodulációhoz; jelzi a sztereó adást is.
- $19\\,\\mathrm{kHz}$: az $M$ ($0\\ldots15$) és az $S$ ($23\\ldots53\\,\\mathrm{kHz}$) közötti résben.`,
  },
  {
    id: 'ka_079',
    exam: 'K 079',
    topic: 'ka11',
    title: 'DVB-T multiplex nettó bitsebessége',
    statement: `Egy DVB-T multiplex $6817$ vivőt használ, ebből $6048$ visz adatot. A hasznos szimbólumidő $T_0=896\\,\\mu\\mathrm s$, a védőintervallum ennek $1/4$-e. A moduláció 64-QAM, a belső hibavédő kód aránya $3/4$, a külső kód RS$(204,188)$.

Multiplex = egy frekvencián, egy OFDM-jelben együtt sugárzott műsorok csomagja; a vivők itt az OFDM alvivői.

**Kérdés:** Mekkora a multiplex $R_b$ nettó bitsebessége?`,
    source: '5-ösöm P.9.2 (DVB-T)',
    start: `Két lépésben haladj. Először: másodpercenként hány QAM-szimbólum megy át? Egy OFDM-szimbólum alatt minden **adat**vivő egy QAM-szimbólumot visz, és egy OFDM-szimbólum a hasznos idő **plusz** a védőintervallum. Másodszor: szorozd a bit/szimbólummal, és vedd le mindkét hibavédő kód „árát” (a kódarányokkal szorzol).`,
    steps: [
      {
        id: 'rs',
        prompt: 'Mekkora az $R_s$ (másodpercenként átvitt QAM-szimbólumok száma)?',
        hints: [
          '$R_s=\\dfrac{k}{(1+GI)\\,T_0}$, ahol $k$ az **adat**vivők száma, $GI$ a védőintervallum aránya.',
          '$R_s=\\dfrac{6048}{1{,}25\\cdot896\\cdot10^{-6}\\,\\mathrm s}$',
        ],
        expected: { kind: 'number', value: 5.4, unit: 'MBd', tol: 0.005 },
        placeholder: 'MBd',
        mistakes: [
          { when: { kind: 'number', value: 6.75, unit: 'MBd' }, msg: 'Kihagytad a védőintervallumot. Egy OFDM-szimbólum $(1+GI)\\,T_0=1{,}25\\cdot896\\,\\mu\\mathrm s$ hosszú.' },
          { when: { kind: 'number', value: 6.0866, unit: 'MBd' }, msg: 'Mind a 6817 vivővel számoltál. Csak a 6048 **adat**vivő visz hasznos QAM-szimbólumot (a többi pilot és jelzés).' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{k}{(1+GI)\\,T_0}$

**Behelyettesítés:** $k\\mapsto6048$, $GI\\mapsto1/4$, $T_0\\mapsto896\\cdot10^{-6}\\,\\mathrm s$

**Számolva:** $R_s=\\dfrac{6048}{1{,}25\\cdot896\\cdot10^{-6}}=5{,}4\\cdot10^6\\,\\mathrm{Bd}$`,
      },
      {
        id: 'rb',
        prompt: 'Mekkora a nettó $R_b$ bitsebesség?',
        hints: [
          '$R_b=R_s\\cdot\\log_2M\\cdot\\text{FEC}\\cdot\\dfrac{188}{204}$',
          '$\\log_264=6$, $\\text{FEC}=3/4$: $R_b=5{,}4\\cdot10^6\\cdot6\\cdot\\frac34\\cdot\\frac{188}{204}$',
        ],
        expected: { kind: 'number', value: 22.39, unit: 'Mbit/s', tol: 0.01 },
        placeholder: 'Mbit/s',
        mistakes: [
          { when: { kind: 'number', value: 24.3, unit: 'Mbit/s' }, msg: 'Kimaradt a külső RS$(204,188)$ kód: még szorozni kell $188/204$-gyel.' },
          { when: { kind: 'number', value: 29.86, unit: 'Mbit/s' }, msg: 'Kimaradt a belső kód: még szorozni kell $3/4$-del.' },
          { when: { kind: 'number', value: 32.4, unit: 'Mbit/s' }, msg: 'Ez a bruttó bitsebesség ($R_s\\cdot6$). A nettóhoz mindkét hibavédő kód arányával szorozni kell.' },
        ],
        explain: `**Képlet:** $R_b=R_s\\cdot\\log_2M\\cdot\\text{FEC}\\cdot\\dfrac{188}{204}$

**Behelyettesítés:** $R_s\\mapsto5{,}4\\cdot10^6\\,\\mathrm{Bd}$, $\\log_2M\\mapsto6$, $\\text{FEC}\\mapsto3/4$

**Számolva:** $R_b=5{,}4\\cdot10^6\\cdot6\\cdot0{,}75\\cdot0{,}9216\\approx22{,}4\\,\\mathrm{Mbit/s}$`,
      },
      {
        id: 'b',
        prompt: 'Kiegészítés: mekkora a jel $B$ sávszélessége ($B=\\dfrac{n+1}{T_0}$, $n$ az összes vivő száma)?',
        hints: ['A vivőtávolság $1/T_0$, és itt **mind a 6817** vivő számít.', '$B=\\dfrac{6818}{896\\cdot10^{-6}\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 7.61, unit: 'MHz', tol: 0.01 },
        placeholder: 'MHz',
        mistakes: [
          { when: { kind: 'number', value: 6.75, unit: 'MHz' }, msg: 'Csak az adatvivőkkel számoltál. A sávot **minden** vivő elfoglalja (6817), a pilotok is.' },
          { when: { kind: 'number', value: 6.0875, unit: 'MHz' }, msg: 'A vivőtávolság $1/T_0$ (a hasznos szimbólumidőből), a védőintervallum ebbe nem számít bele.' },
        ],
        explain: `**Képlet:** $B=\\dfrac{n+1}{T_0}$

**Behelyettesítés:** $n\\mapsto6817$, $T_0\\mapsto896\\,\\mu\\mathrm s$

**Számolva:** $B=\\dfrac{6818}{896\\cdot10^{-6}}\\approx7{,}61\\,\\mathrm{MHz}$, ez elfér a $8\\,\\mathrm{MHz}$-es csatornában.`,
      },
    ],
    summary: `| | képlet | érték |
|---|---|---|
| $R_s$ | $k/((1+GI)T_0)$ | 5,4 MBd |
| $R_b$ | $R_s\\cdot6\\cdot\\frac34\\cdot\\frac{188}{204}$ | ≈ 22,4 Mbit/s |
| $B$ | $(n+1)/T_0$ | ≈ 7,61 MHz |

**Csapda:** $R_s$-hez csak az adatvivők és a védőintervallummal megnövelt szimbólumidő; a sávszélességhez minden vivő és csak $T_0$.`,
  },
  {
    id: 'ka_080',
    exam: 'K 080',
    topic: 'ka11',
    title: 'Egyfrekvenciás hálózat (SFN), megengedett útkülönbség',
    statement: `Egyfrekvenciás hálózatban (SFN) több DVB-T adó szinkronban, ugyanazon a frekvencián sugározza ugyanazt a műsort. A DVB-T védőintervalluma $T_{GI}=224\\,\\mu\\mathrm s$.

**Kérdés:** Miért nem zavarják egymást az adók, és legfeljebb mekkora útkülönbség engedhető meg köztük?`,
    source: 'Tankönyv 9.10., Marosi 2016 mg13\\_3',
    start: `A vevő szemszögéből a többi adó jele ugyanaz a műsor, csak később érkezik: olyan, mint egy **visszhang** (többutas terjedés). Gondold végig, mit csinál az OFDM védőintervalluma a késleltetett visszhanggal. A megengedett útkülönbség az a távolság, amit a rádióhullám a védőintervallum alatt megtesz.`,
    steps: [
      {
        id: 'miert',
        prompt: 'Miért nem zavarják egymást az SFN adói?',
        hints: ['A másik adó jele késleltetett visszhang. Mi véd az OFDM-ben a visszhang okozta ISI ellen?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A védőintervallumon belül érkező visszhang nem okoz ISI-t, sőt hasznosul.', correct: true },
            { text: 'Az adók különböző alvivőket használnak, így nem fednek át.', why: 'Az SFN-ben minden adó **ugyanazt** a jelet sugározza ugyanazokon a vivőkön. A védelem az időtartományban van: a védőintervallum.' },
            { text: 'Az adók felváltva, időosztással sugároznak.', why: 'Az adók egyszerre, szinkronban sugároznak. A késve érkező jelet a védőintervallum nyeli el.' },
            { text: 'A vevő iránykarakterisztikája kiszűri a távoli adókat.', why: 'Nem az antennán múlik. A késleltetett jel a védőintervallumon belül nem okoz ISI-t, a teljesítménye hasznosul.' },
          ],
        },
        explain: 'A vevőben a többi adó jele késleltetett visszhang. Az OFDM-szimbólumok hosszúak, és védőintervallum előzi meg őket: az ezen belül érkező visszhang nem okoz szimbólumközti áthallást, sőt a teljesítménye hasznosul.',
      },
      {
        id: 'dl',
        prompt: 'Legfeljebb mekkora útkülönbség engedhető meg?',
        hints: ['$\\Delta l=c\\,T_{GI}$, $c=3\\cdot10^8\\,\\mathrm{m/s}$.', '$\\Delta l=3\\cdot10^8\\cdot224\\cdot10^{-6}\\,\\mathrm m$'],
        expected: { kind: 'number', value: 67.2, unit: 'km', tol: 0.005 },
        placeholder: 'km',
        mistakes: [
          { when: { kind: 'number', value: 33.6, unit: 'km' }, msg: 'Feleztél, mintha oda-vissza útról lenne szó. Itt két adótól egy irányban jön a jel: $\\Delta l=c\\,T_{GI}$.' },
          { when: { kind: 'number', value: 73.8, unit: 'km' }, msg: 'Ez a DAB $246\\,\\mu\\mathrm s$-os védőintervallumával jönne ki. A DVB-T-é $224\\,\\mu\\mathrm s$.' },
        ],
        explain: `**Képlet:** $\\Delta l=c\\,T_{GI}$

**Behelyettesítés:** $c\\mapsto3\\cdot10^8\\,\\mathrm{m/s}$, $T_{GI}\\mapsto224\\cdot10^{-6}\\,\\mathrm s$

**Számolva:** $\\Delta l=67\\,200\\,\\mathrm m\\approx67{,}2\\,\\mathrm{km}$

Összevetés: a DAB $246\\,\\mu\\mathrm s$-os védőintervallumával $73{,}8\\,\\mathrm{km}$.`,
      },
    ],
    summary: `- A másik adó jele késleltetett visszhang; a **védőintervallumon belül** nem okoz ISI-t, sőt hasznosul.
- $\\Delta l=c\\,T_{GI}=3\\cdot10^8\\cdot224\\cdot10^{-6}\\approx$ **67,2 km** (DAB: 73,8 km).`,
  },
  {
    id: 'ka_081',
    exam: 'K 081',
    topic: 'ka11',
    title: 'Műholdvevő (LNB) oszcillátora és tükörsávja',
    statement: `Egy műholdvevő a $10{,}7\\ldots11{,}7\\,\\mathrm{GHz}$-es sávot egyetlen, állandó frekvenciájú oszcillátorral keveri le az $1\\ldots2\\,\\mathrm{GHz}$-es beltéri sávba. Az oszcillátor a vett sáv alatt van (alsó keverés).

**Kérdés:** Mekkora az $f_\\mathrm{LO}$ oszcillátorfrekvencia, és hol van a tükörfrekvenciák sávja?`,
    source: 'ALL-IN, Tankönyv 9.4. (műholdvevő)',
    start: `Alsó keverésnél a kimenet $f_\\mathrm{KF}=f_\\mathrm{be}-f_\\mathrm{LO}$, és a sáv nem fordul meg: a vett sáv alja az $1\\,\\mathrm{GHz}$-re, a teteje a $2\\,\\mathrm{GHz}$-re kerül. Egy sávszélt behelyettesítve megkapod az oszcillátort (a másikkal ellenőrizd). A tükör az oszcillátor **másik** oldalán van, onnan is $1\\ldots2\\,\\mathrm{GHz}$ különbség jön ki.`,
    steps: [
      {
        id: 'fo',
        prompt: 'Mekkora az $f_\\mathrm{LO}$ oszcillátorfrekvencia?',
        hints: ['$f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$; a $10{,}7\\,\\mathrm{GHz}$-es sávalj az $1\\,\\mathrm{GHz}$-re kerül.', '$f_\\mathrm{LO}=10{,}7-1=11{,}7-2$'],
        expected: { kind: 'number', value: 9.7, unit: 'GHz', tol: 0.001 },
        placeholder: 'GHz',
        mistakes: [
          { when: { kind: 'number', value: 12.7, unit: 'GHz' }, msg: 'Ez **felső** keveréssel lenne ($10{,}7+2$). Itt az oszcillátor a vett sáv alatt van.' },
          { when: { kind: 'number', value: 8.7, unit: 'GHz' }, msg: 'A sávalját ($10{,}7$) a sáv tetejére ($2\\,\\mathrm{GHz}$) képezted. Alsó keverésnél a sáv nem fordul meg: $10{,}7\\to1$, $11{,}7\\to2\\,\\mathrm{GHz}$.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto10{,}7\\,\\mathrm{GHz}$, $f_\\mathrm{KF}\\mapsto1\\,\\mathrm{GHz}$ (ellenőrzés: $11{,}7-2$)

**Számolva:** $f_\\mathrm{LO}=9{,}7\\,\\mathrm{GHz}$`,
      },
      {
        id: 'tukor_107',
        prompt: 'Hol van a $10{,}7\\,\\mathrm{GHz}$-es vett frekvencia tükre?',
        hints: ['A tükör az oszcillátor másik oldalán van: $f_t=f_\\mathrm{LO}-f_\\mathrm{KF}$.', 'A $10{,}7\\,\\mathrm{GHz}$-hez $f_\\mathrm{KF}=1\\,\\mathrm{GHz}$ tartozik: $9{,}7-1$.'],
        expected: { kind: 'number', value: 8.7, unit: 'GHz', tol: 0.001 },
        placeholder: 'GHz',
        mistakes: [
          { when: { kind: 'number', value: 7.7, unit: 'GHz' }, msg: 'Ez a $11{,}7\\,\\mathrm{GHz}$ tükre ($9{,}7-2$). A $10{,}7\\,\\mathrm{GHz}$-hez $1\\,\\mathrm{GHz}$-es KF tartozik.' },
          { when: { kind: 'number', value: 12.7, unit: 'GHz' }, msg: 'Rossz oldalra léptél. Alsó keverésnél a tükör az oszcillátor **alatt** van: $f_t=f_\\mathrm{LO}-f_\\mathrm{KF}$.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{LO}-f_\\mathrm{KF}=f_\\mathrm{be}-2f_\\mathrm{KF}$

**Behelyettesítés:** $f_\\mathrm{LO}\\mapsto9{,}7\\,\\mathrm{GHz}$, $f_\\mathrm{KF}\\mapsto1\\,\\mathrm{GHz}$

**Számolva:** $f_t=8{,}7\\,\\mathrm{GHz}$. A tükörsávban a sorrend megfordul: a vett sáv alja a tükörsáv tetejére kerül.`,
      },
      {
        id: 'tukor_also',
        prompt: 'Mekkora a tükörfrekvenciák sávjának **alsó** határa?',
        hints: ['A vett sáv tetejéhez ($11{,}7\\,\\mathrm{GHz}$) $f_\\mathrm{KF}=2\\,\\mathrm{GHz}$ tartozik.', '$f_t=9{,}7-2$'],
        expected: { kind: 'number', value: 7.7, unit: 'GHz', tol: 0.001 },
        placeholder: 'GHz',
        mistakes: [
          { when: { kind: 'number', value: 13.7, unit: 'GHz' }, msg: 'Ez a felső keverés tükörsávja ($12{,}7+1$). Itt alsó keverés van, a tükörsáv az oszcillátor alatt.' },
        ],
        explain: `**Képlet:** $f_t=f_\\mathrm{LO}-f_\\mathrm{KF}=9{,}7-(1\\ldots2)\\,\\mathrm{GHz}$

**Számolva:** a tükörsáv $7{,}7\\ldots8{,}7\\,\\mathrm{GHz}$.

Összevetés: felső keveréssel $f_\\mathrm{LO}=12{,}7\\,\\mathrm{GHz}$ lenne, a sáv megfordulna, a tükörsáv pedig $13{,}7\\ldots14{,}7\\,\\mathrm{GHz}$.`,
      },
    ],
    summary: `- $f_\\mathrm{LO}=f_\\mathrm{be}-f_\\mathrm{KF}=10{,}7-1=$ **9,7 GHz**.
- Tükörsáv: $f_\\mathrm{LO}-f_\\mathrm{KF}=$ **7,7…8,7 GHz** (a vett jeltől $2f_\\mathrm{KF}$-re, az oszcillátor másik oldalán).
- **Csapda:** alsó keverésnél a kimeneti sáv nem fordul meg; felső keverésnél ($f_\\mathrm{LO}=12{,}7\\,\\mathrm{GHz}$) igen.`,
  },
]
