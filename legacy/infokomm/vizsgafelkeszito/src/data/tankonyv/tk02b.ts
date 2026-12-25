import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema02.tex, 14–25. feladat (a 24. kimarad: azonos a 2013/1 elővizsgával, f09_mintavetel.ts)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 14
  {
    id: 'tk02_14',
    exam: 'TK 2.14',
    topic: 'tk02',
    title: '45…75 kHz-es jel mintavételezése',
    statement: `Egy jelet, amelynek 45 kHz és 75 kHz között vannak komponensei, közvetlenül digitálissá kell alakítani és úgy továbbítani.

- a) Mekkora legyen a mintavételi frekvencia aluláteresztő szűrővel?
- b) Sávszűrő esetén?
- c) A legkisebb mintavételi frekvenciával rajzolja fel a spektrumképet!`,
    source: 'Tankönyv 2. fejezet, 14. feladat · ALL-IN 18. oldal, ai2016_01_05_1',
    start: `A jel nem 0-tól indul, hanem 45 kHz-től: ez **sáváteresztő** jel, ezért aluláteresztő és sávszűrős visszaállításnál más-más mintavételi frekvencia jó.

- Először a sávszélességet és a szóba jöhető Nyquist-zónák számát ($k_{\\max}=\\lfloor f_H/B\\rfloor$) határozd meg.
- a) $k=1$: a szokásos Nyquist-feltétel a legnagyobb frekvenciára.
- b) $k=2$: a sáváteresztő képlet, $2f_H/k\\le f_s\\le2f_L/(k-1)$.
- c) A b)-beli legkisebb $f_s$-sel írd fel a képek helyét: $n f_s\\pm(f_L\\ldots f_H)$.`,
    steps: [
      {
        id: 'B',
        prompt: 'Mekkora a jel sávszélessége, $B$?',
        placeholder: 'kHz',
        hints: ['$B=f_H-f_L$', '$B=75-45$ kHz'],
        expected: { kind: 'number', value: 30, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 75, unit: 'kHz' }, msg: 'Ez a legnagyobb frekvencia. A sávszélesség a két határ **különbsége**: $f_H-f_L$.' }],
        explain: `**Képlet:** $B=f_H-f_L$

**Behelyettesítés:** $f_H\\mapsto75\\ \\mathrm{kHz}$, $f_L\\mapsto45\\ \\mathrm{kHz}$

**Számolva:** $B=30\\ \\mathrm{kHz}$`,
      },
      {
        id: 'kmax',
        prompt: 'Legfeljebb hányadik Nyquist-zónába eshet a teljes jel ($k_{\\max}$)?',
        hints: ['Egy zóna $f_s/2$ széles, és nem lehet keskenyebb a jelnél.', '$k_{\\max}=\\lfloor f_H/B\\rfloor=\\lfloor75/30\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: 'A 2,5-et **lefelé** kell kerekíteni: a 3. zónában a jel már nem férne el egészben.' }],
        explain: `**Képlet:** $k_{\\max}=\\lfloor f_H/B\\rfloor$

**Behelyettesítés:** $f_H\\mapsto75\\ \\mathrm{kHz}$, $B\\mapsto30\\ \\mathrm{kHz}$

**Számolva:** $\\lfloor2{,}5\\rfloor=2$, tehát $k=1$ (aluláteresztő) vagy $k=2$ (sávszűrő) jöhet szóba.`,
      },
      {
        id: 'a',
        prompt: 'a) Aluláteresztő visszaállító szűrővel legalább mekkora legyen $f_s$?',
        placeholder: 'kHz',
        hints: ['$k=1$: a szokásos Nyquist-feltétel.', '$f_s\\ge2f_H$'],
        expected: { kind: 'number', value: 150, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez $2B$. Aluláteresztő szűrővel a jel **legnagyobb** frekvenciájának kétszerese kell: $2\\cdot75$.' },
          { when: { kind: 'number', value: 90, unit: 'kHz' }, msg: 'Ez $2f_L$. A Nyquist-feltétel a legnagyobb frekvenciára vonatkozik: $2f_H$.' },
        ],
        explain: `**Képlet:** $f_s\\ge2f_H$

**Behelyettesítés:** $f_H\\mapsto75\\ \\mathrm{kHz}$

**Számolva:** $f_s\\ge150\\ \\mathrm{kHz}$`,
      },
      {
        id: 'b_kepl',
        prompt: 'b) Írd fel a $k$-adik zónához tartozó tartomány **alsó** határát $f_H$, $f_L$ és $k$ jelekkel!',
        hints: ['A jel felső széle se lógjon ki a zónából: $f_H\\le k\\,f_s/2$.'],
        expected: { kind: 'formula', expr: '2*f_H/k', vars: { f_H: [50, 120], f_L: [20, 45], k: [2, 4] } },
        mistakes: [{ when: { kind: 'formula', expr: '2*f_L/(k-1)', vars: { f_H: [50, 120], f_L: [20, 45], k: [2, 4] } }, msg: 'Ez a tartomány **felső** határa (a jel alsó széle nem csúszhat le az előző zónába).' }],
        explain: 'A két feltétel: $(k-1)f_s/2\\le f_L$ és $f_H\\le k f_s/2$. Rendezve: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$.',
      },
      {
        id: 'b_also',
        prompt: 'b) Sávszűrővel ($k=2$): mekkora a legkisebb választható $f_s$?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge2f_H/k$', '$2\\cdot75/2$'],
        expected: { kind: 'number', value: 75, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'A $2B=60$ kHz csak akkor érhető el, ha $f_H/B$ egész. Itt $75/30=2{,}5$, ezért a $k=2$-es alsó határ $2f_H/2=75$ kHz.' }],
        explain: `**Képlet:** $f_{s,\\min}=2f_H/k$

**Behelyettesítés:** $f_H\\mapsto75\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_{s,\\min}=75\\ \\mathrm{kHz}$`,
      },
      {
        id: 'b_felso',
        prompt: 'b) És a $k=2$-es tartomány felső határa?',
        placeholder: 'kHz',
        hints: ['$f_s\\le2f_L/(k-1)$', '$2\\cdot45/1$'],
        expected: { kind: 'number', value: 90, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 150, unit: 'kHz' }, msg: 'Ez a $k=1$-es (aluláteresztős) határ. A $k=2$-es tartomány felső széle $2f_L/(k-1)$.' }],
        explain: `**Képlet:** $f_{s,\\max}=\\dfrac{2f_L}{k-1}$

**Behelyettesítés:** $f_L\\mapsto45\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_{s,\\max}=90\\ \\mathrm{kHz}$, tehát sávszűrővel $75\\le f_s\\le90$ kHz.`,
      },
      {
        id: 'c_kep',
        prompt: 'c) $f_s=75$ kHz-nél hol vannak a mintasorozat spektrumának képei 150 kHz-ig (az eredeti 45…75 kHz-en kívül)?',
        hints: ['A képek $n\\cdot75\\pm(45\\ldots75)$ kHz-en vannak, $n=1,2,\\ldots$', '$n=1$: $75-(45\\ldots75)$ és $75+(45\\ldots75)$; $n=2$: $150-(45\\ldots75)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '0…30, 75…105 és 120…150 kHz', correct: true },
            { text: '0…30 és 105…120 kHz', why: 'A példatár régi, hibás változata írta így. $n=2$-re $150-(45\\ldots75)=75\\ldots105$ kHz, $n=1$-re $75+(45\\ldots75)=120\\ldots150$ kHz.' },
            { text: '30…60, 90…120 és 120…150 kHz', why: 'A képek nem $f_s/2$ lépésekben tolódnak. Számold ki: $75-(45\\ldots75)=0\\ldots30$, $150-(45\\ldots75)=75\\ldots105$.' },
            { text: 'Csak 120…150 kHz, mert a különbségi kép negatív', why: 'A $75-(45\\ldots75)=0\\ldots30$ kHz nem negatív: ez a tükrözött alapsávi kép, tehát ez is ott van.' },
          ],
        },
        explain: `| $n$ | $n f_s-(f_L\\ldots f_H)$ | $n f_s+(f_L\\ldots f_H)$ |
|---|---|---|
| 1 | 0…30 kHz | 120…150 kHz |
| 2 | 75…105 kHz | 195…225 kHz |

A 75…105 kHz-es kép éppen érinti az eredetit (45…75 kHz), átfedés nincs. A $75-f$ és $150-f$ képek tükrözöttek.`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) aluláteresztő | $f_s\\ge150$ kHz |
| b) sávszűrő | $75\\le f_s\\le90$ kHz |
| c) képek $f_s=75$ kHz-nél | 0…30, 75…105, 120…150 kHz |

**Csapda:** a $2B=60$ kHz itt nem érhető el ($f_H/B=2{,}5$ nem egész), és $f_{s,\\min}=75$ kHz-nél a 75…105 kHz-es kép épp érinti a jelet.`,
  },
  // ------------------------------------------------------------------ 15
  {
    id: 'tk02_15',
    exam: 'TK 2.15',
    topic: 'tk02',
    title: '60…108 kHz-es jel: mintavételi frekvenciák és spektrum',
    statement: `Egyenletes kvantálót kell tervezni, amellyel egy valós jel közvetlenül digitálissá alakítható. A jel 60 és 108 kHz között tartalmaz komponenseket.

- a) Mik a büntetlenül választható mintavételi frekvenciák?
- b) Milyen szűrők kellenek az egyes tartományokban?
- c) Válasszunk célszerű mintavételi frekvenciát, és rajzoljuk fel a mintasorozat spektrumát!

(A gyűjtemény egyik változatában a jel csúcstényezője $\\sqrt6$.)`,
    source: 'Tankönyv 2. fejezet, 15. feladat · ALL-IN 55…56., 80…81., 93., 94., 97. oldal (ai2014_12_15_4 és változatai)',
    start: `Sáváteresztő jel: 0 és 60 kHz között nincs összetevő, ezért a képek oda is eshetnek, és 216 kHz alatt is lehet jó $f_s$.

- a) $B$ és $k_{\\max}=\\lfloor f_H/B\\rfloor$, majd minden $k$-ra $2f_H/k\\le f_s\\le2f_L/(k-1)$.
- b) Gondold végig, hova esik az első kép az egyes tartományokban: ebből derül ki, elég-e az aluláteresztő.
- c) A $k=2$-es tartomány **közepét** érdemes választani, hogy mindkét oldalon legyen tartalék; ezzel írd fel a képek helyét.`,
    steps: [
      {
        id: 'kmax',
        prompt: 'a) A sávszélesség $B=48$ kHz. Hány Nyquist-zóna jöhet szóba ($k_{\\max}$)?',
        hints: ['$k_{\\max}=\\lfloor f_H/B\\rfloor$', '$\\lfloor108/48\\rfloor=\\lfloor2{,}25\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél. $k=3$-ra $2f_H/3=72>2f_L/2=60$ kHz: üres a tartomány.' }],
        explain: `**Képlet:** $k_{\\max}=\\lfloor f_H/B\\rfloor$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$, $B\\mapsto48\\ \\mathrm{kHz}$

**Számolva:** $\\lfloor2{,}25\\rfloor=2$`,
      },
      {
        id: 'k1',
        prompt: 'a) $k=1$: legalább mekkora $f_s$ kell?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge2f_H$'],
        expected: { kind: 'number', value: 216, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 96, unit: 'kHz' }, msg: 'Ez $2B$, az elvi minimum, ami itt nem érhető el. $k=1$-nél $2f_H$ kell.' }],
        explain: `**Képlet:** $f_s\\ge2f_H$

**Behelyettesítés:** $f_H\\mapsto108\\ \\mathrm{kHz}$

**Számolva:** $f_s\\ge216\\ \\mathrm{kHz}$`,
      },
      {
        id: 'k2',
        prompt: 'a) $k=2$: mekkora a tartomány **felső** határa? (az alsó $2\\cdot108/2=108$ kHz)',
        placeholder: 'kHz',
        hints: ['$f_s\\le2f_L/(k-1)$', '$2\\cdot60/1$'],
        expected: { kind: 'number', value: 120, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: a felső határ $2f_L/(k-1)=2\\cdot60/1$.' }],
        explain: `**Képlet:** $f_s\\le\\dfrac{2f_L}{k-1}$

**Behelyettesítés:** $f_L\\mapsto60\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_s\\le120\\ \\mathrm{kHz}$, tehát $108\\le f_s\\le120$ kHz.`,
      },
      {
        id: 'miert96',
        prompt: 'a) Miért nem választható a $2B=96$ kHz?',
        hints: ['Számold ki $f_H/B$-t. Mikor érhető el a $2B$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert $f_H/B=2{,}25$ nem egész, így a $k=2$-es tartomány alja 108 kHz', correct: true },
            { text: 'Mert a $2B$ szabály csak aluláteresztő szűrővel működik', why: 'Fordítva: aluláteresztővel $2f_H$ kell. A $2B$ a sáváteresztő mintavétel elvi minimuma, de csak ha $f_H/B$ egész.' },
            { text: 'Mert 96 kHz-nél a mintavétel szigorúan $2f_H$ alatt van', why: 'Sáváteresztő jelnél $2f_H$ alatt is lehet jó $f_s$ (pl. 108…120 kHz). A baj az, hogy 96 kHz egyik zónatartományba sem esik.' },
            { text: 'Választható, mert $f_s\\ge2B$ mindig elegendő', why: 'A $2B$ nem elégséges feltétel: 96 kHz-nél a $96+\\ldots$ képek belelógnak a jelbe ($192-108=84$ kHz < 108 kHz).' },
          ],
        },
        explain: 'A $2B$ elvi minimum csak akkor érhető el, ha $f_H$ a $B$ egész többszöröse. Itt $108/48=2{,}25$, ezért a $k=2$-es tartomány $2f_H/2=108$ kHz-nél kezdődik.',
      },
      {
        id: 'szuro',
        prompt: 'b) Milyen elő- és utószűrő kell a $108\\ldots120$ kHz-es tartományban?',
        hints: ['$f_s=114$ kHz-nél hova esik az első kép? $114-(60\\ldots108)$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkettő 60…108 kHz-es sávszűrő', correct: true },
            { text: 'Mindkettő 108 kHz-es aluláteresztő', why: 'Az alapsávban (6…54 kHz) is lesz kép, ezt egy aluláteresztő utószűrő átengedné. Aluláteresztő csak $f_s\\ge216$ kHz-nél elég.' },
            { text: 'Mindkettő $f_s/2=57$ kHz-es aluláteresztő', why: 'Ez a hasznos 60…108 kHz-es jelet vágná le, és a 6…54 kHz-es képet engedné át.' },
            { text: 'Előszűrő nem kell, utószűrőnek sávszűrő', why: 'Előszűrő kell: a sávon kívüli (pl. 0…60 kHz-es) bemenő zaj is a hasznos sávba lapolódna.' },
          ],
        },
        explain: '$k=1$ ($f_s\\ge216$ kHz): elő- és utószűrő is 108 kHz-es aluláteresztő. $k=2$ ($108\\ldots120$ kHz): mindkettő 60…108 kHz-es sávszűrő, mert az alapsávban (6…54 kHz) is lesz kép.',
      },
      {
        id: 'fs_valaszt',
        prompt: 'c) Melyik $f_s$-t érdemes választani a $k=2$-es tartományból, hogy mindkét oldalon legyen tartalék?',
        placeholder: 'kHz',
        hints: ['A tartomány közepe.', '$(108+120)/2$'],
        expected: { kind: 'number', value: 114, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 108, unit: 'kHz' }, msg: 'A tartomány szélén a kép éppen érinti a jelet, nincs tartalék a szűrőnek. Válaszd a közepét.' }],
        explain: '**Számolva:** $(108+120)/2=114\\ \\mathrm{kHz}$. Így a tartomány mindkét szélétől 6 kHz tartalék marad (az $f_s$ pontatlansága ellen).',
      },
      {
        id: 'kep_also',
        prompt: 'c) $f_s=114$ kHz-nél hol kezdődik az alapsávi kép, $f_s-(60\\ldots108)$? (az alsó széle)',
        placeholder: 'kHz',
        hints: ['Az alsó szél a legnagyobb jelfrekvenciából jön.', '$114-108$'],
        expected: { kind: 'number', value: 6, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 54, unit: 'kHz' }, msg: 'Ez a kép **felső** széle ($114-60$). Az alsó szél $114-108$.' }],
        explain: `**Képlet:** $f_s-f_H\\ldots f_s-f_L$

**Behelyettesítés:** $f_s\\mapsto114\\ \\mathrm{kHz}$, $f_H\\mapsto108\\ \\mathrm{kHz}$, $f_L\\mapsto60\\ \\mathrm{kHz}$

**Számolva:** $6\\ldots54$ kHz. Ez a tükrözött alapsávi kép, a jel alatt $60-54=6$ kHz-es réssel.`,
      },
      {
        id: 'kep_felso',
        prompt: 'c) A jel fölötti első kép $2f_s-(60\\ldots108)$. Hol kezdődik (alsó széle)?',
        placeholder: 'kHz',
        hints: ['$2f_s=228$ kHz; az alsó szél a legnagyobb jelfrekvenciából jön.', '$228-108$'],
        expected: { kind: 'number', value: 120, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 174, unit: 'kHz' }, msg: 'Ez az $f_s+(60\\ldots108)$ kép alja. Előtte még ott van a $2f_s-(60\\ldots108)=120\\ldots168$ kHz-es tükrözött kép.' },
          { when: { kind: 'number', value: 168, unit: 'kHz' }, msg: 'Ez a $2f_s-f_L=228-60$, a kép **felső** széle. Az alsó $228-108$.' },
        ],
        explain: `**Képlet:** $2f_s-f_H\\ldots2f_s-f_L$

**Behelyettesítés:** $f_s\\mapsto114\\ \\mathrm{kHz}$, $f_H\\mapsto108\\ \\mathrm{kHz}$, $f_L\\mapsto60\\ \\mathrm{kHz}$

**Számolva:** $120\\ldots168$ kHz. A teljes kép: 6…54, **60…108**, 120…168, 174…222, 234…282, 288…336 kHz; sehol nincs átfedés (a rések felváltva 6 és 12 kHz-esek).`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) | $f_s\\ge216$ kHz, vagy $108\\le f_s\\le120$ kHz |
| b) | $k=1$: 108 kHz-es aluláteresztők; $k=2$: 60…108 kHz-es sávszűrők |
| c) $f_s=114$ kHz | képek 6…54, 120…168, 174…222, … kHz |

**Csapda:** a $2B=96$ kHz itt nem választható, mert $f_H/B$ nem egész; a $k=2$-es tartományban aluláteresztő utószűrő az alapsávi képet is átengedné.`,
  },
  // ------------------------------------------------------------------ 16
  {
    id: 'tk02_16',
    exam: 'TK 2.16',
    topic: 'tk02',
    title: '60…108 kHz-es jel: hány bit kell?',
    statement: `Egyenletes kvantálót, illetve mintavevőt kell tervezni, amellyel egy 60 és 108 kHz között komponenseket tartalmazó valós jel közvetlenül digitálissá alakítható.

- a) A jel $\\sqrt3$ csúcstényezőjű (háromszög alakú), teljes kivezérlésű, és a visszaállítás után legalább 70 dB legyen a jel-zaj viszony. Hány bites kvantáló kell?
- b) Szinuszos jelre, 70 dB-es jel-zaj viszonyhoz: minden választható mintavételi tartományhoz adja meg a szükséges bitszámot!
- c) A jel csúcstényezője $\\sqrt6$, a mintavételi frekvencia 432 kHz, és legalább 60 dB-es jel-zaj viszony kell. Hány bites egyenletes kvantáló kell?`,
    source: 'Tankönyv 2. fejezet, 16. feladat · ALL-IN 56…57., 81…82., 94…95. oldal; 5-ösöm 13. oldal (5o_13_2, 5o_13_3)',
    start: `A kvantálási jel-zaj viszony három tagból áll (dB-ben összeadva):

- $6{,}02\\,n$ (bitenként 6 dB),
- a csúcstényező korrekciója: $10\\lg(3/C^2)$ (szinuszra 1,76 dB, $\\sqrt3$-ra 0 dB),
- a túlmintavételezési nyereség: $10\\lg\\dfrac{f_s}{2B_z}$, ahol $B_z$ a visszaállító szűrő szélessége (ennyi zajt enged át).

A választható $f_s$-ek (előző feladat): $108\\ldots120$ kHz sávszűrővel, vagy $f_s\\ge216$ kHz. Mindig a legrosszabb esetre számolj, oldd meg $n$-re, és kerekíts **felfelé**. A c)-ben a 60 dB teljesítményarány: $10^{6}$.`,
    steps: [
      {
        id: 'a_korr',
        prompt: 'a) Mennyi a csúcstényező-korrekció, $10\\lg(3/C^2)$, ha $C=\\sqrt3$?',
        placeholder: 'dB',
        hints: ['$C^2=3$'],
        expected: { kind: 'number', value: 0, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 1.76, unit: 'dB' }, msg: 'Az 1,76 dB a **szinuszé** ($C=\\sqrt2$). $C=\\sqrt3$-ra $10\\lg(3/3)=0$.' }],
        explain: `**Képlet:** $10\\lg\\dfrac{3}{C^2}$

**Behelyettesítés:** $C\\mapsto\\sqrt3$

**Számolva:** $10\\lg1=0\\ \\mathrm{dB}$`,
      },
      {
        id: 'a_tulm',
        prompt: 'a) A $108\\ldots120$ kHz-es tartományban sávszűrővel ($B_z=48$ kHz) mekkora a túlmintavételezési nyereség a legrosszabb esetben, $f_s=108$ kHz-nél?',
        placeholder: 'dB',
        hints: ['$10\\lg\\dfrac{f_s}{2B_z}$', '$10\\lg(108/96)$'],
        expected: { kind: 'number', value: 0.51, unit: 'dB', tol: 0.03 },
        mistakes: [{ when: { kind: 'number', value: 1.02, unit: 'dB' }, msg: '$20\\lg$-et használtál. Zajteljesítményről van szó: $10\\lg(108/96)$.' }],
        explain: `**Képlet:** $G=10\\lg\\dfrac{f_s}{2B_z}$

**Behelyettesítés:** $f_s\\mapsto108\\ \\mathrm{kHz}$, $B_z\\mapsto48\\ \\mathrm{kHz}$

**Számolva:** $G=10\\lg1{,}125=0{,}51\\ \\mathrm{dB}$ (120 kHz-nél kb. 1 dB).`,
      },
      {
        id: 'a_n',
        prompt: 'a) Hány bites kvantáló kell?',
        placeholder: 'bit',
        hints: ['$0+0{,}51+6{,}02\\,n\\ge70$', '$n\\ge69{,}49/6{,}02$, felfelé kerekítve.'],
        expected: { kind: 'number', value: 12, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11, unit: 'bit' }, msg: 'Lefelé kerekítettél: $n\\ge11{,}54$, 11 bittel a 70 dB nem jön ki. Felfelé kell kerekíteni.' },
          { when: { kind: 'number', value: 6, unit: 'bit' }, msg: 'Valószínűleg $20\\lg$-gel (vagy feszültségaránnyal) számoltál. A kvantálási SNR bitenként 6,02 dB: $n\\ge69{,}5/6{,}02$.' },
        ],
        explain: `**Képlet:** $10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B_z}+6{,}02\\,n\\ge\\mathrm{SNR}_{\\min}$

**Behelyettesítés:** $0+0{,}51+6{,}02\\,n\\ge70\\ \\mathrm{dB}$

**Számolva:** $n\\ge11{,}54\\Rightarrow n=12\\ \\mathrm{bit}$`,
      },
      {
        id: 'b_n1',
        prompt: 'b) Szinuszos jel, túlmintavételezési nyereség nélkül (pl. $f_s=216$ kHz, 108 kHz-es aluláteresztő): hány bit kell a 70 dB-hez?',
        placeholder: 'bit',
        hints: ['Szinuszra $10\\lg(3/2)=1{,}76$ dB.', '$n\\ge(70-1{,}76)/6{,}02=11{,}3$'],
        expected: { kind: 'number', value: 12, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11, unit: 'bit' }, msg: '$n\\ge11{,}34$: felfelé kell kerekíteni, 11 bittel csak 68,0 dB lenne.' }],
        explain: `**Képlet:** $1{,}76+6{,}02\\,n\\ge70$

**Számolva:** $n\\ge\\dfrac{70-1{,}76}{6{,}02}=11{,}34\\Rightarrow n=12\\ \\mathrm{bit}$. Ugyanez a $108\\ldots120$ kHz-es tartományban is (ott a nyereség csak 0,5…1 dB).`,
      },
      {
        id: 'b_tulm',
        prompt: 'b) $f_s=216$ kHz-nél, ha a visszaállítás 60…108 kHz-es **sávszűrővel** ($B_z=48$ kHz) történik, mekkora a túlmintavételezési nyereség?',
        placeholder: 'dB',
        hints: ['$10\\lg\\dfrac{f_s}{2B_z}=10\\lg\\dfrac{216}{96}$'],
        expected: { kind: 'number', value: 3.52, unit: 'dB', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 7.04, unit: 'dB' }, msg: '$20\\lg$-gel számoltál; zajteljesítmény-arányról van szó, $10\\lg2{,}25$.' },
          { when: { kind: 'number', value: 0, unit: 'dB' }, msg: '108 kHz-es aluláteresztővel valóban 0 dB ($216/216$). A kérdés a 48 kHz széles sávszűrőre vonatkozik: $10\\lg(216/96)$.' },
        ],
        explain: `**Képlet:** $G=10\\lg\\dfrac{f_s}{2B_z}$

**Behelyettesítés:** $f_s\\mapsto216\\ \\mathrm{kHz}$, $B_z\\mapsto48\\ \\mathrm{kHz}$

**Számolva:** $G=10\\lg2{,}25=3{,}52\\ \\mathrm{dB}$`,
      },
      {
        id: 'b_n2',
        prompt: 'b) Ezzel a nyereséggel hány bit elég?',
        placeholder: 'bit',
        hints: ['$n\\ge\\dfrac{70-1{,}76-3{,}52}{6{,}02}$'],
        expected: { kind: 'number', value: 11, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'bit' }, msg: '$n\\ge10{,}75$: felfelé kerekíts, 11 bit kell.' },
          { when: { kind: 'number', value: 12, unit: 'bit' }, msg: 'A 3,52 dB-es nyereséget is vond le: $n\\ge(70-1{,}76-3{,}52)/6{,}02=10{,}75$, ez 11 bitre kerekedik.' },
        ],
        explain: `**Képlet:** $1{,}76+G+6{,}02\\,n\\ge70$

**Behelyettesítés:** $G\\mapsto3{,}52\\ \\mathrm{dB}$

**Számolva:** $n\\ge10{,}75\\Rightarrow n=11\\ \\mathrm{bit}$ (csak sávszűrős visszaállításnál).`,
      },
      {
        id: 'c_arany',
        prompt: 'c) A 60 dB-es jel-zaj viszony hányszoros **teljesítmény**arány?',
        hints: ['A jel-zaj viszony teljesítményarány: $10\\lg$.', '$10^{60/10}$'],
        expected: { kind: 'number', value: 1e6, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1000, unit: '' }, msg: 'Ez $10^{60/20}$, feszültségarány. Az SNR teljesítményarány, $10^{60/10}=10^6$. (A gyűjtemény egyik megjegyzése is ezt rontotta el.)' }],
        explain: `**Képlet:** $\\mathrm{SNR}=10^{\\mathrm{SNR_{dB}}/10}$

**Behelyettesítés:** $\\mathrm{SNR_{dB}}\\mapsto60\\ \\mathrm{dB}$

**Számolva:** $10^6$`,
      },
      {
        id: 'c_szorzo',
        prompt: 'c) A lineáris alak: $\\dfrac{3}{C^2}\\cdot\\dfrac{f_s}{2B_z}\\cdot4^n\\ge10^6$. Mennyi az első két tényező szorzata, ha $C=\\sqrt6$, $f_s=432$ kHz, $B_z=48$ kHz?',
        hints: ['$3/6=0{,}5$', '$432/96=4{,}5$'],
        expected: { kind: 'number', value: 2.25, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: '' }, msg: 'A csúcstényező korrekciója $3/C^2=3/6=0{,}5$, nem 2: nagyobb csúcstényező **rontja** a jel-zaj viszonyt.' },
          { when: { kind: 'number', value: 1.125, unit: '' }, msg: 'Valószínűleg $f_s/(2\\cdot108)$-cal vagy rossz sávval számoltál. Sávszűrővel $B_z=48$ kHz: $432/96=4{,}5$.' },
        ],
        explain: `**Képlet:** $\\dfrac{3}{C^2}\\cdot\\dfrac{f_s}{2B_z}$

**Behelyettesítés:** $C\\mapsto\\sqrt6$, $f_s\\mapsto432\\ \\mathrm{kHz}$, $B_z\\mapsto48\\ \\mathrm{kHz}$

**Számolva:** $0{,}5\\cdot4{,}5=2{,}25$ (dB-ben $-3{,}01+6{,}53=3{,}52$ dB).`,
      },
      {
        id: 'c_n',
        prompt: 'c) Hány bites kvantáló kell? ($2{,}25\\cdot4^n\\ge10^6$)',
        placeholder: 'bit',
        hints: ['$4^n\\ge444\\,444$', '$n\\ge\\lg444\\,444/\\lg4=9{,}38$'],
        expected: { kind: 'number', value: 10, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: 'bit' }, msg: 'Lefelé kerekítettél: $n\\ge9{,}38$, ezért 10 bit kell.' },
          { when: { kind: 'number', value: 8, unit: 'bit' }, msg: 'A gyűjtemény kézírása is 8-at ad, de ez hibás: $\\log_4 444\\,444=9{,}38$, felfelé kerekítve 10.' },
          { when: { kind: 'number', value: 5, unit: 'bit' }, msg: 'A 60 dB-et 1000-szeresnek vetted ($20\\lg$). Az SNR teljesítményarány: $10^6$.' },
        ],
        explain: `**Képlet:** $n\\ge\\log_4\\dfrac{10^6}{2{,}25}=\\dfrac{\\lg444\\,444}{\\lg4}$

**Számolva:** $n\\ge9{,}38\\Rightarrow n=10\\ \\mathrm{bit}$

108 kHz-es aluláteresztővel ($B_z=108$ kHz) is 10 jön ki: $0{,}5\\cdot2\\cdot4^n\\ge10^6\\Rightarrow n\\ge9{,}97$.`,
      },
    ],
    summary: `| | eset | bit |
|---|---|---|
| a) | $C=\\sqrt3$, 70 dB, $f_s=108$ kHz sávszűrővel | 12 |
| b) | szinusz, 70 dB, nyereség nélkül | 12 |
| b) | szinusz, $f_s=216$ kHz, 48 kHz-es sávszűrő (3,52 dB) | 11 |
| c) | $C=\\sqrt6$, 432 kHz, 60 dB | 10 |

**Csapdák:** az SNR teljesítményarány ($10\\lg$, 60 dB = $10^6$, nem 1000); a bitszámot mindig felfelé kerekítjük; nagyobb csúcstényező csökkenti az SNR-t.`,
  },
  // ------------------------------------------------------------------ 17
  {
    id: 'tk02_17',
    exam: 'TK 2.17',
    topic: 'tk02',
    title: '0…3 és 7…8 kHz-es jel: melyik mintavételi frekvencia jó?',
    statement: `Egy valós jel csak a 0…3 kHz és a 7…8 kHz közötti sávban tartalmaz komponenseket. Mely mintavételi frekvenciák mellett lehetséges a tökéletes visszaállítás?

- A) 13,6 kHz
- B) 16,2 kHz
- C) 15 kHz
- D) 10 kHz`,
    source: 'Tankönyv 2. fejezet, 17. feladat · ALL-IN 94. oldal, aiD_2_3 (feleletválasztós)',
    start: `Rajzold fel a két sávot, köztük a 3…7 kHz-es **rést**. A mintavétel után a legközelebbi képek $f_s-(0\\ldots3)$ és $f_s-(7\\ldots8)$ kHz-en vannak; egyik sem eshet a két hasznos sávra.

- Aluláteresztő visszaállításhoz a szokásos $2f_H$ kell.
- Kisebb $f_s$-nél a 7…8 kHz-es sáv képének pontosan a résbe kell esnie: ebből két egyenlőtlenség jön.
- Végül minden opciót ezekkel ellenőrizz.`,
    steps: [
      {
        id: 'alul',
        prompt: 'Aluláteresztő visszaállításhoz legalább mekkora $f_s$ kell?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge2f_H$, $f_H=8$ kHz.'],
        expected: { kind: 'number', value: 16, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: 'kHz' }, msg: 'Csak az alsó sávot nézted. A jel legnagyobb frekvenciája 8 kHz, tehát $2\\cdot8$.' }],
        explain: `**Képlet:** $f_s\\ge2f_H$

**Behelyettesítés:** $f_H\\mapsto8\\ \\mathrm{kHz}$

**Számolva:** $f_s\\ge16\\ \\mathrm{kHz}$. A B) 16,2 kHz tehát jó.`,
      },
      {
        id: 'res_also',
        prompt: '16 kHz alatt a 7…8 kHz-es sáv képe ($f_s-8\\ldots f_s-7$) a 3…7 kHz-es résbe kell essen. Mekkora ebből az $f_s$ **alsó** határa?',
        placeholder: 'kHz',
        hints: ['A kép alsó széle a rés fölött legyen: $f_s-8\\ge3$.'],
        expected: { kind: 'number', value: 11, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'Ez $f_s-7\\ge3$-ból jön, de a kép alsó széle a 8 kHz-es komponensből származik: $f_s-8\\ge3$.' }],
        explain: `**Képlet:** $f_s-8\\ge3$

**Számolva:** $f_s\\ge11\\ \\mathrm{kHz}$. Ekkor a 0…3 kHz-es sáv képe ($f_s-3\\ldots f_s$) is a 8 kHz fölé esik.`,
      },
      {
        id: 'res_felso',
        prompt: 'És a felső határa?',
        placeholder: 'kHz',
        hints: ['A kép felső széle se lógjon bele a 7…8 kHz-es sávba: $f_s-7\\le7$.'],
        expected: { kind: 'number', value: 14, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'Ez $f_s-8\\le7$-ből jön, de a kép felső széle a 7 kHz-es komponensből származik: $f_s-7\\le7$.' }],
        explain: `**Képlet:** $f_s-7\\le7$

**Számolva:** $f_s\\le14\\ \\mathrm{kHz}$. Tehát $11\\le f_s\\le14$ kHz is jó (két áteresztősávú visszaállító szűrővel), vagy $f_s\\ge16$ kHz.`,
      },
      {
        id: 'C',
        prompt: 'Miért rossz a C) 15 kHz?',
        hints: ['Számold ki a 7…8 kHz-es sáv képét: $15-(7\\ldots8)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 7…8 kHz-es sáv képe éppen önmagára fordul (7…8 kHz)', correct: true },
            { text: 'A 0…3 kHz-es sáv képe a 0…3 kHz-re esik', why: 'A 0…3 kHz képe $15-(0\\ldots3)=12\\ldots15$ kHz, ez nem zavar. A baj a $15-(7\\ldots8)=7\\ldots8$ kHz.' },
            { text: 'Mert 15 kHz kisebb, mint $2\\cdot8=16$ kHz', why: 'Ez önmagában nem ok: 11…14 kHz között is lehet jó $f_s$ (pl. 13,6 kHz). A 15 kHz azért rossz, mert a kép a 7…8 kHz-es sávra esik.' },
            { text: 'A kép a 3…7 kHz-es résbe esik', why: 'Ha a résbe esne, jó lenne. $15-(7\\ldots8)=7\\ldots8$ kHz: a sáv önmagára lapolódik.' },
          ],
        },
        explain: '$15-(7\\ldots8)=7\\ldots8$ kHz: a sáv tükrözött képe pontosan a sávra esik, szétválaszthatatlan. 15 kHz a 14 és 16 kHz közötti tiltott tartományban van.',
      },
      {
        id: 'D',
        prompt: 'D) 10 kHz-nél hova esik a 8 kHz-es komponens képe?',
        placeholder: 'kHz',
        hints: ['$f_s-8$'],
        expected: { kind: 'number', value: 2, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 18, unit: 'kHz' }, msg: 'Az $f_s+8$ kép is létezik, de a legközelebbi a $f_s-8$.' }],
        explain: '**Számolva:** $10-8=2$ kHz, ez a 0…3 kHz-es sávba esik: **rossz**. (10 kHz kisebb, mint 11 kHz.)',
      },
      {
        id: 'valasz',
        prompt: 'Mely mintavételi frekvenciák mellett lehetséges a tökéletes visszaállítás?',
        hints: ['Jó: $11\\le f_s\\le14$ kHz vagy $f_s\\ge16$ kHz.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A és B', correct: true },
            { text: 'Csak B', why: 'A 13,6 kHz is jó: $13{,}6-(7\\ldots8)=5{,}6\\ldots6{,}6$ kHz a résbe esik, $13{,}6-(0\\ldots3)=10{,}6\\ldots13{,}6$ kHz a sáv fölött van.' },
            { text: 'B és C', why: 'A 15 kHz-nél a 7…8 kHz-es sáv önmagára lapolódik.' },
            { text: 'A, B és D', why: 'A 10 kHz-nél a 8 kHz képe 2 kHz-re, a 0…3 kHz-es sávba esik.' },
          ],
        },
        explain: `| | $f_s$ | képek | |
|---|---|---|---|
| A | 13,6 | 5,6…6,6 és 10,6…13,6 kHz | jó |
| B | 16,2 | $>2\\cdot8$ | jó |
| C | 15 | 7…8 kHz | rossz |
| D | 10 | 2…3 kHz | rossz |`,
      },
    ],
    summary: `- Jó: $f_s\\ge16$ kHz (aluláteresztővel) **vagy** $11\\le f_s\\le14$ kHz (két áteresztősávú szűrővel).
- Válasz: **A és B**.

**Csapda:** a $2f_H$ alatti $f_s$ nem feltétlenül rossz, ha a kép a sávok közti résbe esik.`,
  },
  // ------------------------------------------------------------------ 18
  {
    id: 'tk02_18',
    exam: 'TK 2.18',
    topic: 'tk02',
    title: '4 kHz-es szinusz 8 kHz-es mintavétellel',
    statement: 'Egy 2 V-os, 4 kHz-es szinuszos jel visszaállítható-e, ha a mintavételi idő 125 µs? És ha a mintavételi időt $\\sqrt2$-ed részére csökkentjük?',
    source: 'Tankönyv 2. fejezet, 18. feladat · ALL-IN 94. oldal, aiD_2_4',
    start: `Számold ki a mintavételi frekvenciát a mintavételi idő reciprokaként, és hasonlítsd össze a jel frekvenciájának kétszeresével. A mintavételi tétel **szigorú** egyenlőtlenséget kíván ($f_s>2f$): pontosan a határon írd fel a mintákat, $x(kT)=2\\sin(2\\pi f kT+\\varphi)$, és nézd meg, mi történik $\\varphi=0$-nál. A második esetben a mintavételi idő csökken, tehát a frekvencia nő.`,
    steps: [
      {
        id: 'fs1',
        prompt: 'Mekkora a mintavételi frekvencia 125 µs-os mintavételi időnél?',
        placeholder: 'kHz',
        hints: ['$f_s=1/T$', '$1/(125\\cdot10^{-6}\\ \\mathrm{s})$'],
        expected: { kind: 'number', value: 8, unit: 'kHz', tol: 0.001 },
        explain: `**Képlet:** $f_{s1}=1/T_1$

**Behelyettesítés:** $T_1\\mapsto125\\ \\mu\\mathrm{s}$

**Számolva:** $f_{s1}=8\\ \\mathrm{kHz}=2f$, éppen a határeset.`,
      },
      {
        id: 'minta',
        prompt: 'Ha a szinusz kezdőfázisa $\\varphi=0$, mekkorák a minták? ($x(kT)=2\\sin(k\\pi)$)',
        placeholder: 'V',
        hints: ['$2\\pi\\cdot4\\ \\mathrm{kHz}\\cdot k\\cdot0{,}125\\ \\mathrm{ms}=k\\pi$', '$\\sin(k\\pi)=?$'],
        expected: { kind: 'number', value: 0, unit: 'V', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'V' }, msg: '$\\sin(k\\pi)$ minden egész $k$-ra 0: a minták a nullátmenetekre esnek.' }],
        explain: `**Képlet:** $x(kT)=2\\sin(2\\pi f kT+\\varphi)$

**Behelyettesítés:** $f\\mapsto4\\ \\mathrm{kHz}$, $T\\mapsto0{,}125\\ \\mathrm{ms}$, $\\varphi\\mapsto0$

**Számolva:** $x(kT)=2\\sin(k\\pi)=0$: minden minta 0, a jel eltűnik.`,
      },
      {
        id: 'vissza1',
        prompt: 'Biztosan visszaállítható-e a jel 125 µs-os mintavételi idővel? (igen / nem)',
        hints: ['A mintavételi tétel $f_s>2f$-et kíván, itt $f_s=2f$.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A gyűjtemény is ezt írja, de hibásan: pontosan $f_s=2f$-nél a minták a nullátmenetekre is eshetnek, ezért az eredmény a fázistól függ.' }],
        explain: 'Nem biztosan: $f_s=2f$-nél a minták a kezdőfázistól függnek, $\\varphi=0$-nál mind nullák. A tétel szigorú egyenlőtlenséget kíván.',
      },
      {
        id: 'fs2',
        prompt: 'Mekkora a mintavételi frekvencia, ha a mintavételi időt $\\sqrt2$-ed részére csökkentjük?',
        placeholder: 'kHz',
        hints: ['Kisebb mintavételi idő → nagyobb frekvencia.', '$f_{s2}=\\sqrt2\\cdot8\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 11.31, unit: 'kHz', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 5.657, unit: 'kHz' }, msg: 'Fordítva: a mintavételi **idő** csökken $\\sqrt2$-ed részére, így a frekvencia $\\sqrt2$-szeresére nő.' }],
        explain: `**Képlet:** $f_{s2}=\\dfrac{1}{T_1/\\sqrt2}=\\sqrt2\\,f_{s1}$

**Behelyettesítés:** $f_{s1}\\mapsto8\\ \\mathrm{kHz}$

**Számolva:** $f_{s2}=11{,}3\\ \\mathrm{kHz}$ ($T_2=88{,}4\\ \\mu\\mathrm{s}$).`,
      },
      {
        id: 'vissza2',
        prompt: 'Visszaállítható-e a jel ekkor? (igen / nem)',
        hints: ['Hasonlítsd össze $f_{s2}$-t a $2f=8$ kHz-cel.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '$11{,}3\\ \\mathrm{kHz}>2\\cdot4\\ \\mathrm{kHz}$: a mintavételi tétel teljesül.' }],
        explain: 'Igen: $f_{s2}=11{,}3\\ \\mathrm{kHz}>2f=8\\ \\mathrm{kHz}$. (A gyűjtemény indoklásában az „$f_{s2}>2f_{s1}$” elírás, helyesen $f_{s2}>2f$.)',
      },
    ],
    summary: `| $T$ | $f_s$ | visszaállítható? |
|---|---|---|
| 125 µs | 8 kHz $=2f$ | nem biztosan (fázisfüggő) |
| 88,4 µs | 11,3 kHz $>2f$ | igen |

**Csapda:** pontosan $f_s=2f$-nél a minták a nullátmenetekre is eshetnek.`,
  },
  // ------------------------------------------------------------------ 19
  {
    id: 'tk02_19',
    exam: 'TK 2.19',
    topic: 'tk02',
    title: 'Ferde szűrős rendszer: 10 és 8 kHz-es változat',
    statement: `A be- és kimenő szűrő azonos: $H=1$, ha $|f|\\le5$ kHz, $H=3{,}5-|f|/2$, ha $5\\le|f|\\le7$ kHz ($f$ kHz-ben), egyébként 0. A bemenet 2 V-os 1 kHz-es és 3 V-os 6 kHz-es komponens. Mi jelenik meg a kimeneten,

- a) ha $f_s=10$ kHz? (A: 6 kHz 0,75 V, B: 4 kHz, C: 6 kHz 0,5 V, D: 9 kHz)
- b) ha $f_s=8$ kHz? (A: 6 kHz 3/4 V, B: 2 kHz 0,5 V, C: 4,5 kHz 0,5 V, D: 2 kHz 3/4 V)`,
    source: 'Tankönyv 2. fejezet, 19. feladat · ALL-IN 95., 97. oldal, aiD_2_6, aiD_2_15 (feleletválasztós)',
    start: `Minden kimenő amplitúdó = bemenő amplitúdó × $H_\\text{elő}$(a bemenő frekvencián) × $H_\\text{utó}$(a kimenő frekvencián).

- Először nézd meg, mennyi jut át az előszűrőn: az 1 kHz a sávban, a 6 kHz a ferde szakaszon van.
- Utána a mintavétel: a képek $n f_s\\pm1$ és $n f_s\\pm6$ kHz-en, mindegyik az előszűrő utáni amplitúdóval.
- Végül az utószűrő: csak 7 kHz alatt enged át, a ferde szakaszon csillapít.`,
    steps: [
      {
        id: 'H6',
        prompt: 'Mennyi a szűrő átvitele 6 kHz-en, $H(6)$?',
        hints: ['A 6 kHz a ferde szakaszon van: $H=3{,}5-|f|/2$.', '$3{,}5-6/2$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: '' }, msg: 'Az áteresztősáv csak 5 kHz-ig tart. 6 kHz a ferde szakaszon van: $3{,}5-6/2$.' }],
        explain: `**Képlet:** $H(f)=3{,}5-|f|/2$ (5…7 kHz)

**Behelyettesítés:** $f\\mapsto6\\ \\mathrm{kHz}$

**Számolva:** $H(6)=0{,}5$`,
      },
      {
        id: 'elo6',
        prompt: 'Mekkora a 6 kHz-es komponens amplitúdója az előszűrő után?',
        placeholder: 'V',
        hints: ['$3\\ \\mathrm{V}\\cdot H(6)$'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 3, unit: 'V' }, msg: 'Az előszűrő a 6 kHz-et már csillapítja: $3\\cdot0{,}5$.' }],
        explain: '**Számolva:** $3\\ \\mathrm{V}\\cdot0{,}5=1{,}5\\ \\mathrm{V}$ jut a mintavevőre. Az 1 kHz-es 2 V változatlanul átjut.',
      },
      {
        id: 'a_6',
        prompt: 'a) $f_s=10$ kHz: mekkora a kimenő 6 kHz-es összetevő?',
        placeholder: 'V',
        hints: ['A 6 kHz az utószűrőn is a ferde szakaszon megy át.', '$1{,}5\\cdot H(6)$'],
        expected: { kind: 'number', value: 0.75, unit: 'V', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Az utószűrőt kihagytad: ez is $H(6)=0{,}5$-szeresre csillapít.' },
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez a C) opció értéke, de hibás: $3\\cdot0{,}5\\cdot0{,}5=0{,}75$ V.' },
        ],
        explain: `**Képlet:** $U_\\text{ki}=U_\\text{be}\\cdot H_\\text{elő}(6)\\cdot H_\\text{utó}(6)$

**Behelyettesítés:** $3\\ \\mathrm{V}\\cdot0{,}5\\cdot0{,}5$

**Számolva:** $0{,}75\\ \\mathrm{V}$: az A) igaz, a C) hamis.`,
      },
      {
        id: 'a_4',
        prompt: 'a) A 6 kHz-es komponens $10-6=4$ kHz-re is lapolódik. Mekkora ez az összetevő a kimeneten?',
        placeholder: 'V',
        hints: ['A mintavevőre 1,5 V jut; 4 kHz-en az utószűrő átvitele 1.'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.75, unit: 'V' }, msg: 'Az utószűrőt 4 kHz-en kell nézni, ott $H=1$. Csak az előszűrő csillapított (6 kHz-en).' }],
        explain: `**Képlet:** $U_\\text{ki}=U_\\text{be}\\cdot H_\\text{elő}(6)\\cdot H_\\text{utó}(4)$

**Behelyettesítés:** $3\\ \\mathrm{V}\\cdot0{,}5\\cdot1$

**Számolva:** $1{,}5\\ \\mathrm{V}$ 4 kHz-en: a B) igaz.`,
      },
      {
        id: 'a_valasz',
        prompt: 'a) Melyik állítások igazak $f_s=10$ kHz-nél?',
        hints: ['A 9 kHz ($10-1$) az utószűrőn: $H(9)=0$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A és B', correct: true },
            { text: 'A, B és D', why: 'A 9 kHz-es kép ($10-1$) 7 kHz fölött van, ott az utószűrő átvitele 0: nem jelenik meg.' },
            { text: 'B és C', why: 'A 6 kHz kétszer a ferde szakaszon megy át: $3\\cdot0{,}5\\cdot0{,}5=0{,}75$ V, nem 0,5 V.' },
            { text: 'Csak A', why: 'A 6 kHz $10-6=4$ kHz-re is lapolódik, és ott az utószűrő átengedi (1,5 V).' },
          ],
        },
        explain: 'Kimenet: 1 kHz 2 V, 4 kHz 1,5 V, 6 kHz 0,75 V. A 9 kHz-es kép nem jut át ($H(9)=0$).',
      },
      {
        id: 'b_2',
        prompt: 'b) $f_s=8$ kHz: a 6 kHz $8-6=2$ kHz-re lapolódik. Mekkora itt a kimenő összetevő?',
        placeholder: 'V',
        hints: ['Előszűrő után 1,5 V, a 2 kHz az utószűrő áteresztősávjában van.'],
        expected: { kind: 'number', value: 1.5, unit: 'V', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.75, unit: 'V' }, msg: 'Ez a D) opció értéke. Az utószűrő 2 kHz-en 1-szeres, csak az előszűrő csillapított: $3\\cdot0{,}5\\cdot1$.' },
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez a B) opció értéke, hibás: $3\\cdot0{,}5\\cdot1=1{,}5$ V.' },
        ],
        explain: `**Képlet:** $U_\\text{ki}=U_\\text{be}\\cdot H_\\text{elő}(6)\\cdot H_\\text{utó}(2)$

**Behelyettesítés:** $3\\ \\mathrm{V}\\cdot0{,}5\\cdot1$

**Számolva:** $1{,}5\\ \\mathrm{V}$: a B) és a D) is hamis.`,
      },
      {
        id: 'b_valasz',
        prompt: 'b) Melyik állítások igazak $f_s=8$ kHz-nél?',
        hints: ['A 6 kHz-es vonal ugyanúgy 0,75 V, mint az a)-ban. Hova esne a 4,5 kHz? Melyik bemenetből jöhetne?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak A', correct: true },
            { text: 'A és D', why: 'A 2 kHz-es vonal 1,5 V, nem 3/4 V: az utószűrő 2 kHz-en nem csillapít.' },
            { text: 'A és C', why: '4,5 kHz-es vonal nincs: a képek $8\\pm1$, $8\\pm6$, … kHz-en vannak (7, 9, 2, 14 kHz).' },
            { text: 'A és B', why: 'A 2 kHz-es vonal 1,5 V, nem 0,5 V.' },
          ],
        },
        explain: 'Kimenet: 1 kHz 2 V, 2 kHz 1,5 V, 6 kHz 0,75 V. A $8-1=7$ kHz-es kép $H(7)=0$ miatt nem jut át.',
      },
    ],
    summary: `| $f_s$ | kimenet | igaz |
|---|---|---|
| 10 kHz | 1 kHz 2 V, 4 kHz 1,5 V, 6 kHz 0,75 V | A, B |
| 8 kHz | 1 kHz 2 V, 2 kHz 1,5 V, 6 kHz 0,75 V | A |

**Csapda:** a szűrőt mindig azon a frekvencián kell nézni, ahol a komponens éppen áthalad: az előszűrőt a bemenőn, az utószűrőt a kimenőn.`,
  },
  // ------------------------------------------------------------------ 20
  {
    id: 'tk02_20',
    exam: 'TK 2.20',
    topic: 'tk02',
    title: '12 kHz-es rendszer: a szűrők mérése',
    statement: `Egy rendszer mintavételi frekvenciája $f_s=12$ kHz. A 2 V-os 2,5 kHz-es mérőjel hatására a kimenő 2,5 kHz-es összetevő 2 V, a 9,5 kHz-es csak 20 mV.

- a) Rajzolja fel a rendszer blokkvázlatát, különös tekintettel a szűrőkre!
- b) Mekkora a 2 V-os 9,5 kHz-es bemenő jel hatására a kimenő 9,5 kHz-es összetevő, ha a 2,5 kHz-es összetevő 40 mV?
- c) Melyik elemet változtatná meg, hogy a 9,5 kHz-es bemenet hatására keletkező 2,5 kHz-es összetevő csökkenjen?`,
    source: 'Tankönyv 2. fejezet, 20. feladat · ALL-IN 95…96. oldal, aiD_2_9',
    start: `Minden kimenő amplitúdó két szűrőérték szorzata: $U_\\text{ki}=U_\\text{be}\\cdot H_\\text{elő}(f_\\text{be})\\cdot H_\\text{utó}(f_\\text{ki})$.

- Az 1. mérésben a 9,5 kHz a 2,5 kHz **képe** ($12-2{,}5$): ebből az **utószűrő** 9,5 kHz-es átvitele olvasható ki.
- A 2. mérésben a 9,5 kHz-es bemenet 2,5 kHz-re **lapolódik**: ebből az **előszűrő** 9,5 kHz-es átvitele jön.
- b) A 9,5 kHz-es saját vonal mindkét szűrőn 9,5 kHz-en megy át.`,
    steps: [
      {
        id: 'blokk',
        prompt: 'a) Melyik a helyes jelút?',
        hints: ['Melyik szűrő akadályozza az átlapolódást, és melyik a szivárgást?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'előszűrő → mintavevő, A/D → D/A → utószűrő', correct: true },
            { text: 'mintavevő, A/D → előszűrő → D/A → utószűrő', why: 'Az előszűrőnek a mintavétel **előtt** kell lennie: a mintavétel után az átlapolódott összetevő már nem különböztethető meg.' },
            { text: 'előszűrő → mintavevő, A/D → utószűrő → D/A', why: 'Az utószűrő (visszaállító szűrő) analóg, a D/A **után** áll: a mintasorozat képeit szűri ki.' },
            { text: 'mintavevő, A/D → D/A → aluláteresztő szűrő', why: 'Előszűrő nélkül a sávon kívüli bemenő összetevők a sávba lapolódnának.' },
          ],
        },
        explain: 'Előszűrő (aluláteresztő, az átlapolódás ellen) → mintavevő és A/D → D/A → utószűrő (aluláteresztő, a szivárgás ellen). Mindkettő sávhatára elvben $f_s/2$.',
      },
      {
        id: 'hatar',
        prompt: 'a) Mekkora a szűrők sávhatára elvben?',
        placeholder: 'kHz',
        hints: ['$f_s/2$'],
        expected: { kind: 'number', value: 6, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 12, unit: 'kHz' }, msg: 'Ez maga $f_s$. A szűrők határa a Nyquist-frekvencia, $f_s/2$.' }],
        explain: '**Számolva:** $f_s/2=12/2=6\\ \\mathrm{kHz}$.',
      },
      {
        id: 'H_uto',
        prompt: 'Az 1. mérésből: mennyi az **utószűrő** átvitele 9,5 kHz-en? (szorzó)',
        hints: ['A 2,5 kHz-es kimenet 2 V, tehát a sávban mindkét szűrő 1. A mintasorozatban a 9,5 kHz-es kép is 2 V-os.', '$2\\cdot1\\cdot H_\\text{utó}(9{,}5)=0{,}02\\ \\mathrm{V}$'],
        expected: { kind: 'number', value: 0.01, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.02, unit: '' }, msg: 'A 20 mV-ot még el kell osztani a 2 V-os bemenettel: $0{,}02/2$.' }],
        explain: `**Képlet:** $U_\\text{ki}(9{,}5)=U_\\text{be}\\cdot H_\\text{elő}(2{,}5)\\cdot H_\\text{utó}(9{,}5)$

**Behelyettesítés:** $0{,}02\\ \\mathrm{V}=2\\ \\mathrm{V}\\cdot1\\cdot H_\\text{utó}(9{,}5)$

**Számolva:** $H_\\text{utó}(9{,}5)=0{,}01$ (40 dB csillapítás).`,
      },
      {
        id: 'H_elo',
        prompt: 'A 2. mérésből: mennyi az **előszűrő** átvitele 9,5 kHz-en? (szorzó)',
        hints: ['A 9,5 kHz-es bemenet $12-9{,}5=2{,}5$ kHz-re lapolódik; ott az utószűrő 1.', '$2\\cdot H_\\text{elő}(9{,}5)\\cdot1=0{,}04\\ \\mathrm{V}$'],
        expected: { kind: 'number', value: 0.02, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.04, unit: '' }, msg: 'A 40 mV-ot el kell osztani a 2 V-os bemenettel: $0{,}04/2$.' },
          { when: { kind: 'number', value: 0.01, unit: '' }, msg: 'Ez az utószűrő értéke az 1. mérésből. A 2. mérésben az átlapolódott vonal az utószűrő áteresztősávjában van, így csak az előszűrő csillapít: $0{,}04/2$.' },
        ],
        explain: `**Képlet:** $U_\\text{ki}(2{,}5)=U_\\text{be}\\cdot H_\\text{elő}(9{,}5)\\cdot H_\\text{utó}(2{,}5)$

**Behelyettesítés:** $0{,}04\\ \\mathrm{V}=2\\ \\mathrm{V}\\cdot H_\\text{elő}(9{,}5)\\cdot1$

**Számolva:** $H_\\text{elő}(9{,}5)=0{,}02$`,
      },
      {
        id: 'U',
        prompt: 'b) Mekkora a kimenő 9,5 kHz-es összetevő a 2 V-os 9,5 kHz-es bemenetre?',
        placeholder: 'mV',
        hints: ['A saját vonal mindkét szűrőn 9,5 kHz-en megy át.', '$2\\cdot H_\\text{elő}(9{,}5)\\cdot H_\\text{utó}(9{,}5)$'],
        expected: { kind: 'number', value: 0.4, unit: 'mV', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'mV' }, msg: 'Ez az átlapolódott 2,5 kHz-es összetevő. A 9,5 kHz-es saját vonal mindkét szűrőn csillapodik.' },
          { when: { kind: 'number', value: 0.8, unit: 'mV' }, msg: 'Az utószűrő 9,5 kHz-en 0,01-szeres (1. mérés), nem 0,02: $2\\cdot0{,}02\\cdot0{,}01$.' },
        ],
        explain: `**Képlet:** $U=U_\\text{be}\\cdot H_\\text{elő}(9{,}5)\\cdot H_\\text{utó}(9{,}5)$

**Behelyettesítés:** $2\\ \\mathrm{V}\\cdot0{,}02\\cdot0{,}01$

**Számolva:** $U=0{,}4\\ \\mathrm{mV}$`,
      },
      {
        id: 'c',
        prompt: 'c) Mit változtatnál, hogy a 9,5 kHz-es bemenet hatására keletkező 2,5 kHz-es összetevő csökkenjen?',
        hints: ['A 2,5 kHz-es összetevő az utószűrő áteresztősávjában van. Melyik szűrő tudja még a mintavétel előtt csillapítani?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az előszűrő 9,5 kHz-es csillapítását (vagy nagyobb $f_s$-t)', correct: true },
            { text: 'Az utószűrő 9,5 kHz-es csillapítását növelném', why: 'Az átlapolódott összetevő 2,5 kHz-en van, az utószűrő áteresztősávjában; az utószűrő ezt nem tudja csillapítani.' },
            { text: 'A kvantáló bitszámát növelném', why: 'Az átlapolódás nem kvantálási zaj: a bitszám ezen nem segít.' },
            { text: 'Kisebb mintavételi frekvenciát választanék', why: 'Kisebb $f_s$-nél még több bemenő összetevő lapolódna a sávba. Nagyobb $f_s$ kell, vagy jobb előszűrő.' },
          ],
        },
        explain: 'Az átlapolódást csak a mintavétel előtt lehet megakadályozni: meredekebb előszűrő (nagyobb csillapítás 9,5 kHz-en), vagy nagyobb $f_s$, hogy a 9,5 kHz képe ne essen a sávba. A gyűjtemény is ezt adja.',
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $H_\\text{utó}(9{,}5)$ | 0,01 |
| $H_\\text{elő}(9{,}5)$ | 0,02 |
| b) $U_{9{,}5\\,\\mathrm{kHz}}$ | 0,4 mV |
| c) | előszűrő (vagy nagyobb $f_s$) |

**Csapda:** az átlapolódott vonalat az utószűrő nem tudja megkülönböztetni a hasznos jeltől, ezen csak az előszűrő segít.`,
  },
  // ------------------------------------------------------------------ 21
  {
    id: 'tk02_21',
    exam: 'TK 2.21',
    topic: 'tk02',
    title: 'Előadásrögzítés: 4 kHz, 9 kHz, 14 bit (hivatalos megoldás)',
    statement: `Az előadásokat digitális hangtechnikával rögzítjük. A szuperjó (hibátlan átalakítású) mikrofon jelét egy 4 kHz-es, ideális aluláteresztő szűrőn átvezetve 9 kHz-es mintavételezéssel és 14 bites egyenletes kvantálással digitalizáljuk.

- a) Sikerül-e tökéletes hanghűséggel rögzíteni az előadó hangját?
- b) Ha nem, miért nem?
- c) Szükség van-e az előszűrőre?
- d) Milyen mérhető és hallható változást okoz, ha minden minta legkisebb 6 bitjét elhagyjuk?
- e) Ha egy hallgató 26 dB-lel hangosabb beszédet kér, hányszoros teljesítményleadást igényel ez az oktatótól?`,
    source: 'Tankönyv 2. fejezet, 21. feladat · ALL-IN 96…97. oldal, aiD_2_11',
    start: `Gondold végig, mi veszik el a láncban: mi van a 4 kHz-es szűrő fölött, és mit ad a véges bitszám. Ellenőrizd a mintavételi tételt ($9$ vs. $2\\cdot4$ kHz).

- c) Mi történne a $f_s/2$ fölötti hangokkal szűrő nélkül?
- d) Minden bit 6,02 dB-t ér a jel-zaj viszonyban.
- e) A dB teljesítményarány: $10\\lg$-ből kell visszaszámolni.`,
    steps: [
      {
        id: 'ab',
        prompt: 'a), b) Sikerül-e tökéletes hanghűséggel rögzíteni, és ha nem, miért?',
        hints: ['Ellenőrizd: $9\\ \\mathrm{kHz}>2\\cdot4\\ \\mathrm{kHz}$? Mi van a beszédben 4 kHz fölött?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a 4 kHz fölötti összetevők elvesznek, és van kvantálási zaj', correct: true },
            { text: 'Nem, mert 9 kHz-nél átlapolódás lép fel', why: 'Átlapolódás nincs, mert $9>2\\cdot4$ kHz, és a 4 kHz-es ideális szűrő levág minden mást. (A javító ezért pontot vont le.)' },
            { text: 'Igen, mert teljesül a mintavételi tétel', why: 'A tétel a 4 kHz-ig szűrt jelre teljesül, de a beszéd 4 kHz fölötti összetevői (sziszegő hangok) elvesznek, és a kvantálás is zajt ad.' },
            { text: 'Nem, mert a D/A utáni szűrés torzít', why: 'A D/A utáni szűrés nem oka a hibának (a javító ezért is pontot vont le). Az okok: a levágott 4 kHz feletti sáv és a kvantálási zaj.' },
          ],
        },
        explain: 'Nem. A 4 kHz feletti beszédösszetevők (sziszegő hangok) elvesznek, és a 14 bites kvantálás is ad (kicsi) zajt. Átlapolódás nincs ($9>2\\cdot4$ kHz).',
      },
      {
        id: 'c',
        prompt: 'c) Szükség van-e az előszűrőre? (igen / nem)',
        hints: ['Mi történne szűrő nélkül a $f_s/2=4{,}5$ kHz feletti hangokkal és zajokkal?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A 4 kHz-es szűrő éppen az előszűrő: nélküle a 4,5 kHz feletti hangok és zajok visszalapolódnának a hasznos sávba.' }],
        explain: 'Igen. A 4 kHz-es szűrő éppen ez: nélküle a $f_s/2=4{,}5$ kHz feletti összetevők a hasznos sávba lapolódnának.',
      },
      {
        id: 'd_db',
        prompt: 'd) Hány dB-lel romlik a jel-zaj viszony, ha minden minta legkisebb 6 bitjét elhagyjuk?',
        placeholder: 'dB',
        hints: ['Bitenként 6,02 dB.', '$6\\cdot6{,}02$'],
        expected: { kind: 'number', value: 36.1, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 48.2, unit: 'dB' }, msg: 'Ez a megmaradó 8 bit jel-zaj viszonya ($8\\cdot6{,}02$). A kérdés a **változás**: 6 bit $\\cdot\\,6{,}02$ dB.' },
          { when: { kind: 'number', value: 72.24, unit: 'dB' }, msg: 'Bitenként 6,02 dB a változás (a $20\\lg2$), nem 12 dB.' },
        ],
        explain: `**Képlet:** $\\Delta\\mathrm{SNR}=\\Delta n\\cdot6{,}02\\ \\mathrm{dB}$

**Behelyettesítés:** $\\Delta n\\mapsto6$

**Számolva:** $\\Delta\\mathrm{SNR}=36{,}1\\ \\mathrm{dB}$: 14 bit helyett 8 bites kvantálás.`,
      },
      {
        id: 'd_zaj',
        prompt: 'd) Hányszorosára nő a kvantálási zaj **teljesítménye**?',
        hints: ['A lépésköz $2^6$-szorosára nő, a zajteljesítmény a lépésköz négyzetével arányos.', '$2^{2\\cdot6}$'],
        expected: { kind: 'number', value: 4096, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 64, unit: '' }, msg: 'Ez a lépésköz (feszültség) növekedése, $2^6$. A teljesítmény a négyzetével arányos: $2^{12}$.' }],
        explain: `**Képlet:** $P_z\\propto\\Delta^2$, $\\Delta\\propto2^{-n}$

**Behelyettesítés:** $\\Delta n\\mapsto6$

**Számolva:** $2^{12}=4096$, kb. 4000-szeres zaj ($10\\lg4096=36{,}1$ dB): hallható sistergés.`,
      },
      {
        id: 'e',
        prompt: 'e) 26 dB-lel hangosabb beszéd hányszoros teljesítményt igényel?',
        hints: ['A dB teljesítményarány: $10^{\\mathrm{dB}/10}$.', 'Fejben: $26=20+6$ dB, azaz $100\\cdot4$.'],
        expected: { kind: 'number', value: 398, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 19.95, unit: '' }, msg: 'Ez $10^{26/20}$, a hangnyomás (feszültség-jellegű mennyiség) aránya. Teljesítményarányhoz $10^{26/10}$ kell.' },
          { when: { kind: 'number', value: 2.6, unit: '' }, msg: 'A dB logaritmikus: $10^{26/10}=10^{2{,}6}$, nem 2,6.' },
        ],
        explain: `**Képlet:** $\\dfrac{P_2}{P_1}=10^{\\Delta L/10}$

**Behelyettesítés:** $\\Delta L\\mapsto26\\ \\mathrm{dB}$

**Számolva:** $10^{2{,}6}=398\\approx400$-szoros teljesítmény.`,
      },
    ],
    summary: `- a), b) **Nem**: a 4 kHz feletti hangok elvesznek, és van kvantálási zaj (átlapolódás nincs).
- c) **Igen**, kell az előszűrő.
- d) A jel-zaj viszony kb. **36 dB**-lel romlik, a zajteljesítmény 4096-szoros.
- e) Kb. **400-szoros** teljesítmény.

**Csapda:** a dB teljesítményarány ($10\\lg$); bitenként 6 dB.`,
  },
  // ------------------------------------------------------------------ 22
  {
    id: 'tk02_22',
    exam: 'TK 2.22',
    topic: 'tk02',
    title: '70…100 kHz-es jel',
    statement: 'Egy jel 70 és 100 kHz között tartalmaz komponenseket. Milyen mintavételi frekvenciák választhatók aluláteresztő, illetve sáváteresztő visszaállító szűrővel?\n\n*A gyűjteményben csak a megoldás szerepel, a feladat szövegét a megoldásból rekonstruálták.*',
    source: 'Tankönyv 2. fejezet, 22. feladat · ALL-IN 97. oldal, aiD_2_13',
    start: `Sáváteresztő jel ($f_L=70$, $f_H=100$ kHz). Számold ki a sávszélességet és a szóba jöhető zónák számát, $k_{\\max}=\\lfloor f_H/B\\rfloor$. Minden $k$-ra: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$. A $k=1$ az aluláteresztős eset, a többi sávszűrőt igényel.`,
    steps: [
      {
        id: 'kmax',
        prompt: 'Hány Nyquist-zóna jöhet szóba ($k_{\\max}$)?',
        hints: ['$B=100-70=30$ kHz', '$\\lfloor100/30\\rfloor$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: '$100/30=3{,}33$: lefelé kell kerekíteni.' }],
        explain: `**Képlet:** $k_{\\max}=\\lfloor f_H/B\\rfloor$

**Behelyettesítés:** $f_H\\mapsto100\\ \\mathrm{kHz}$, $B\\mapsto30\\ \\mathrm{kHz}$

**Számolva:** $\\lfloor3{,}33\\rfloor=3$, tehát $k=1,2,3$.`,
      },
      {
        id: 'k1',
        prompt: 'Aluláteresztő szűrővel ($k=1$) legalább mekkora $f_s$ kell?',
        placeholder: 'kHz',
        hints: ['$f_s\\ge2f_H$'],
        expected: { kind: 'number', value: 200, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez $2B$. Aluláteresztővel $2f_H$ kell.' }],
        explain: '**Képlet:** $f_s\\ge2f_H$. **Behelyettesítés:** $2\\cdot100\\ \\mathrm{kHz}$. **Számolva:** $f_s\\ge200\\ \\mathrm{kHz}$.',
      },
      {
        id: 'k2_also',
        prompt: '$k=2$: mekkora a tartomány alsó határa?',
        placeholder: 'kHz',
        hints: ['$2f_H/k=200/2$'],
        expected: { kind: 'number', value: 100, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 140, unit: 'kHz' }, msg: 'Ez a felső határ ($2f_L/(k-1)$). Az alsó $2f_H/k$.' }],
        explain: '**Képlet:** $f_s\\ge2f_H/k$. **Számolva:** $200/2=100\\ \\mathrm{kHz}$.',
      },
      {
        id: 'k2_felso',
        prompt: '$k=2$: és a felső határa?',
        placeholder: 'kHz',
        hints: ['$2f_L/(k-1)=140/1$'],
        expected: { kind: 'number', value: 140, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 70, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: $2f_L/(k-1)=2\\cdot70/1$.' }],
        explain: '**Képlet:** $f_s\\le2f_L/(k-1)$. **Számolva:** $140\\ \\mathrm{kHz}$, tehát $100\\le f_s\\le140$ kHz (sávszűrővel). A gyűjtemény kézírása ezt a tartományt nem írja le.',
      },
      {
        id: 'k3_also',
        prompt: '$k=3$: mekkora a tartomány alsó határa?',
        placeholder: 'kHz',
        hints: ['$2f_H/3$'],
        expected: { kind: 'number', value: 66.67, unit: 'kHz', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'A $2B=60$ kHz csak akkor érhető el, ha $f_H/B$ egész. Itt $2f_H/3=66{,}7$ kHz.' }],
        explain: '**Képlet:** $f_s\\ge2f_H/k$. **Behelyettesítés:** $2\\cdot100/3$. **Számolva:** $66{,}7\\ \\mathrm{kHz}$.',
      },
      {
        id: 'k3_felso',
        prompt: '$k=3$: és a felső határa?',
        placeholder: 'kHz',
        hints: ['$2f_L/(k-1)=140/2$'],
        expected: { kind: 'number', value: 70, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 140, unit: 'kHz' }, msg: 'Ez a $k=2$-es határ. $k=3$-nál $2f_L/(k-1)=140/2$.' }],
        explain: '**Képlet:** $f_s\\le2f_L/(k-1)$. **Számolva:** $70\\ \\mathrm{kHz}$, tehát $66{,}7\\le f_s\\le70$ kHz. A legkisebb választható $f_s$ így 66,7 kHz (csak sávszűrővel).',
      },
    ],
    summary: `| $k$ | tartomány | szűrő |
|---|---|---|
| 1 | $f_s\\ge200$ kHz | aluláteresztő |
| 2 | $100\\ldots140$ kHz | sávszűrő |
| 3 | $66{,}7\\ldots70$ kHz | sávszűrő |

**Csapda:** a $2B=60$ kHz nem érhető el; a zónaszámot lefelé kerekítjük.`,
  },
  // ------------------------------------------------------------------ 23
  {
    id: 'tk02_23',
    exam: 'TK 2.23',
    topic: 'tk02',
    title: '19…25 kHz-es jel: feleletválasztós',
    statement: `Egy valós jel csak 19 és 25 kHz között tartalmaz komponenseket. Mely $f_s$ mellett lehetséges a tökéletes visszaállítás?

- A) 12,6 kHz
- B) 11 kHz
- C) 50,75 kHz
- D) 39 kHz`,
    source: 'Tankönyv 2. fejezet, 23. feladat · ALL-IN 98. oldal, aiD_2_16 (feleletválasztós)',
    start: 'Keskeny sávú jel (6 kHz széles) magasan: sok Nyquist-zóna jöhet szóba. Számold ki $k_{\\max}=\\lfloor f_H/B\\rfloor$-t, majd minden $k$-ra a $2f_H/k\\le f_s\\le2f_L/(k-1)$ tartományt. Végül nézd meg, melyik opció esik valamelyik tartományba.',
    steps: [
      {
        id: 'kmax',
        prompt: 'Hány Nyquist-zóna jöhet szóba ($k_{\\max}$)?',
        hints: ['$B=25-19=6$ kHz', '$\\lfloor25/6\\rfloor$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 5, unit: '' }, msg: '$25/6=4{,}17$: lefelé kerekíts.' }],
        explain: '**Képlet:** $k_{\\max}=\\lfloor f_H/B\\rfloor$. **Számolva:** $\\lfloor25/6\\rfloor=\\lfloor4{,}17\\rfloor=4$.',
      },
      {
        id: 'k4_also',
        prompt: '$k=4$: mekkora a tartomány alsó határa?',
        placeholder: 'kHz',
        hints: ['$2f_H/k=50/4$'],
        expected: { kind: 'number', value: 12.5, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 12, unit: 'kHz' }, msg: 'Ez $2B$, amely itt nem érhető el. $k=4$-re $2f_H/4=12{,}5$ kHz.' }],
        explain: '**Képlet:** $f_s\\ge2f_H/k$. **Számolva:** $50/4=12{,}5\\ \\mathrm{kHz}$.',
      },
      {
        id: 'k4_felso',
        prompt: '$k=4$: és a felső határa?',
        placeholder: 'kHz',
        hints: ['$2f_L/(k-1)=38/3$'],
        expected: { kind: 'number', value: 12.67, unit: 'kHz', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 9.5, unit: 'kHz' }, msg: '$k$-val osztottál $(k-1)$ helyett: $38/3$.' }],
        explain: '**Képlet:** $f_s\\le2f_L/(k-1)$. **Számolva:** $38/3=12{,}67\\ \\mathrm{kHz}$. A $k=4$-es tartomány nagyon keskeny: $12{,}5\\ldots12{,}67$ kHz.',
      },
      {
        id: 'k2',
        prompt: '$k=2$: mekkora a tartomány felső határa? (az alsó $50/2=25$ kHz)',
        placeholder: 'kHz',
        hints: ['$2f_L/(k-1)=2\\cdot19/1$'],
        expected: { kind: 'number', value: 38, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 19, unit: 'kHz' }, msg: 'Elmaradt a 2-es szorzó: $2f_L/(k-1)=38$ kHz.' }],
        explain: '**Számolva:** $2\\cdot19/1=38\\ \\mathrm{kHz}$, tehát $25\\ldots38$ kHz. A tartományok: $k=1$: $\\ge50$; $k=2$: $25\\ldots38$; $k=3$: $16{,}7\\ldots19$; $k=4$: $12{,}5\\ldots12{,}67$ kHz.',
      },
      {
        id: 'D',
        prompt: 'Miért rossz a D) 39 kHz?',
        hints: ['Melyik két tartomány közé esik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $k=2$-es (25…38) és a $k=1$-es ($\\ge50$) tartomány közé esik', correct: true },
            { text: 'Mert kisebb, mint a jel sávszélességének kétszerese', why: '$2B=12$ kHz, a 39 kHz ennél jóval nagyobb. A baj az, hogy egyik zónatartományba sem esik bele.' },
            { text: 'Mert nem egész többszöröse a sávszélességnek', why: 'Ez nem feltétel: a jó $f_s$-ek folytonos tartományokat alkotnak (pl. 12,6 kHz is jó).' },
            { text: 'Jó, mert nagyobb, mint $2f_L=38$ kHz', why: 'A $2f_L$ a $k=2$-es tartomány **felső** határa. 38 és 50 kHz között a képek belelógnak a jelbe.' },
          ],
        },
        explain: '$38<39<50$: a 39 kHz egyik tartományba sem esik. Pl. $39-(19\\ldots25)=14\\ldots20$ kHz, ez belelóg a 19…25 kHz-es jelbe.',
      },
      {
        id: 'valasz',
        prompt: 'Mely mintavételi frekvenciák mellett lehetséges a tökéletes visszaállítás?',
        hints: ['Nézd meg, melyik opció esik a $\\ge50$, $25\\ldots38$, $16{,}7\\ldots19$, $12{,}5\\ldots12{,}67$ kHz-es tartományok valamelyikébe.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A és C', correct: true },
            { text: 'Csak C', why: 'A 12,6 kHz a $k=4$-es $12{,}5\\ldots12{,}67$ kHz-es tartományba esik, tehát az A is jó.' },
            { text: 'A, C és D', why: 'A 39 kHz a 38 és 50 kHz közötti tiltott sávban van.' },
            { text: 'B és C', why: 'A 11 kHz kisebb a legkisebb választható 12,5 kHz-nél.' },
          ],
        },
        explain: `| | $f_s$ | tartomány | |
|---|---|---|---|
| A | 12,6 | $k=4$: 12,5…12,67 | jó |
| B | 11 | < 12,5 | rossz |
| C | 50,75 | $k=1$: $\\ge50$ | jó |
| D | 39 | 38 és 50 között | rossz |`,
      },
    ],
    summary: `- Tartományok: $f_s\\ge50$; $25\\ldots38$; $16{,}7\\ldots19$; $12{,}5\\ldots12{,}67$ kHz.
- Válasz: **A és C**.

**Csapda:** a $k=4$-es tartomány nagyon keskeny, de a 12,6 kHz éppen belefér; a $2f_L$ nem alsó, hanem felső határ.`,
  },
  // ------------------------------------------------------------------ 25
  {
    id: 'tk02_25',
    exam: 'TK 2.25',
    topic: 'tk02',
    title: '1,45 kHz előszűrő nélkül (hivatalos válaszok)',
    statement: `Egy 8 kHz-es rendszer az 1,45 kHz-es szinuszt amplitúdóhelyesen továbbítja. A visszaállító szűrő jó minőségű 4 kHz-es aluláteresztő, de a mintavételezést nem előzi meg szűrés.

- a) Mi a kimenő jel 2 V-os 1,45 kHz-es bemenetre?
- b) Számítsunk-e 9,45 kHz-es összetevőre?
- c) Milyen összetevők jelennek meg 2 V-os 4,45 kHz-es bemenetre?
- d) És 1,45 kHz-es négyszögjelre (páratlan felharmonikusok)?`,
    source: 'Tankönyv 2. fejezet, 25. feladat · 5-ösöm 13. oldal, 5o_13_1',
    start: `A mintavett jel spektruma $n\\cdot8\\pm f$ kHz-en ismétlődik. A **visszaállító** szűrő jó, ezért a 4 kHz feletti képeket levágja; **előszűrő viszont nincs**, így a 4 kHz feletti bemenő összetevők a 0…4 kHz-es sávba lapolódnak, és ott már semmi sem szűri ki őket.

- a), b) az 1,45 kHz és a képei;
- c) hova lapolódik a 4,45 kHz;
- d) a négyszögjel páratlan felharmonikusai ($k\\cdot1{,}45$ kHz) egyenként hova esnek: $|n\\cdot8-k\\cdot1{,}45|$.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Mekkora a kimenő 1,45 kHz-es összetevő amplitúdója?',
        placeholder: 'V',
        hints: ['A sávban van, a rendszer amplitúdóhelyes.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.02, unit: 'V' }, msg: 'Az 1,45 kHz a 4 kHz-es sávon belül van, nem csillapodik.' }],
        explain: 'Az 1,45 kHz a sávban van: a kimeneten 1,45 kHz, 2 V. Az álképei ($8\\pm1{,}45$, …) mind 4 kHz felett vannak, a jó szűrő levágja őket.',
      },
      {
        id: 'b',
        prompt: 'b) Megjelenik-e a kimeneten 9,45 kHz-es összetevő? (igen / nem)',
        hints: ['A mintasorozatban van ilyen ($8+1{,}45$). De mit csinál vele a visszaállító szűrő?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A mintavétel után valóban van 9,45 kHz-es kép ($8+1{,}45$), de a jó 4 kHz-es visszaállító szűrő levágja.' }],
        explain: 'Nem. A mintavétel után van ilyen összetevő ($8+1{,}45=9{,}45$ kHz), de a visszaállító szűrő eltávolítja ($9{,}45>4$ kHz).',
      },
      {
        id: 'c_f',
        prompt: 'c) 2 V-os 4,45 kHz-es bemenetre milyen frekvenciájú összetevő jelenik meg a kimeneten?',
        placeholder: 'kHz',
        hints: ['A 4,45 kHz maga 4 kHz fölött van, a visszaállító szűrő levágja. De a képe…', '$8-4{,}45$'],
        expected: { kind: 'number', value: 3.55, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4.45, unit: 'kHz' }, msg: 'A 4,45 kHz 4 kHz fölött van: a jó visszaállító szűrő levágja. A sávba eső **képét** keresd: $8-4{,}45$.' },
          { when: { kind: 'number', value: 12.45, unit: 'kHz' }, msg: 'Ez a $8+4{,}45$ kép, ezt a szűrő levágja. A sávba a különbségi kép esik.' },
        ],
        explain: `**Képlet:** $f_\\text{ki}=f_s-f_\\text{be}$

**Behelyettesítés:** $f_s\\mapsto8\\ \\mathrm{kHz}$, $f_\\text{be}\\mapsto4{,}45\\ \\mathrm{kHz}$

**Számolva:** $3{,}55\\ \\mathrm{kHz}$: hamis összetevő, a kimenő szűrő nem tudja megkülönböztetni egy valódi 3,55 kHz-es jeltől.`,
      },
      {
        id: 'c_u',
        prompt: 'c) Mekkora ennek a 3,55 kHz-es összetevőnek az amplitúdója?',
        placeholder: 'V',
        hints: ['Előszűrő nincs, a visszaállító szűrő 3,55 kHz-en átenged.'],
        expected: { kind: 'number', value: 2, unit: 'V', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 0.02, unit: 'V' }, msg: 'Nincs előszűrő, ami csillapítaná a 4,45 kHz-et, és a visszaállító szűrő 3,55 kHz-en 1-szeres: teljes 2 V.' }],
        explain: 'Csillapítatlanul, **2 V**-tal jelenik meg: előszűrő nincs, és a 3,55 kHz a visszaállító szűrő áteresztősávjában van.',
      },
      {
        id: 'd_amp',
        prompt: 'd) A négyszögjel 3. felharmonikusának amplitúdója hányszorosa a négyszögjel amplitúdójának?',
        hints: ['A $k$-adik (páratlan) felharmonikus: $\\dfrac{4}{\\pi k}\\hat U$.', '$4/(3\\pi)$'],
        expected: { kind: 'number', value: 0.4244, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Elmaradt a $4/\\pi$ szorzó: a négyszögjel alapharmonikusa is $4/\\pi\\approx1{,}27$-szerese az amplitúdónak.' },
          { when: { kind: 'number', value: 1.273, unit: '' }, msg: 'Ez az alapharmonikus ($k=1$). A 3. felharmonikushoz osztani kell 3-mal.' },
        ],
        explain: `**Képlet:** $U_k=\\dfrac{4}{\\pi k}\\hat U$

**Behelyettesítés:** $k\\mapsto3$

**Számolva:** $4/(3\\pi)=0{,}424$. Ez a felharmonikus (4,35 kHz) is csillapítatlanul jut a mintavevőre.`,
      },
      {
        id: 'd_3',
        prompt: 'd) Hova lapolódik a 3. felharmonikus ($3\\cdot1{,}45=4{,}35$ kHz)?',
        placeholder: 'kHz',
        hints: ['$|n\\cdot8-4{,}35|$, a 0…4 kHz-es sávba eső érték.'],
        expected: { kind: 'number', value: 3.65, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4.35, unit: 'kHz' }, msg: 'A 4,35 kHz-et a visszaállító szűrő levágja; a képe esik a sávba: $8-4{,}35$.' }],
        explain: '**Számolva:** $8-4{,}35=3{,}65\\ \\mathrm{kHz}$. Ez nem harmonikusa az 1,45 kHz-nek.',
      },
      {
        id: 'd_5',
        prompt: 'd) Hova lapolódik az 5. felharmonikus ($5\\cdot1{,}45=7{,}25$ kHz)?',
        placeholder: 'kHz',
        hints: ['$8-7{,}25$'],
        expected: { kind: 'number', value: 0.75, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 15.25, unit: 'kHz' }, msg: 'Ez a $8+7{,}25$ kép, a szűrő levágja. A sávba a különbség esik.' }],
        explain: '**Számolva:** $8-7{,}25=0{,}75\\ \\mathrm{kHz}$. Hasonlóan: $7.\\to10{,}15-8=2{,}15$, $9.\\to16-13{,}05=2{,}95$, $11.\\to16-15{,}95=0{,}05$ kHz.',
      },
      {
        id: 'd_valasz',
        prompt: 'd) Összességében mi jelenik meg a kimeneten 1,45 kHz-es négyszögjelre?',
        hints: ['Csak a 0…4 kHz-es sáv jut ki. Mik esnek ide a felharmonikusokból?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az alapharmonikus és sok nem harmonikus sávbeli összetevő', correct: true },
            { text: 'Csak az 1,45 kHz-es alapharmonikus', why: 'A felharmonikusokat előszűrő nem csillapítja, így a képeik a sávba lapolódnak (3,65, 0,75, 2,15, … kHz).' },
            { text: 'Az 1,45 kHz és a 4 kHz alatti felharmonikusai', why: 'Az 1,45 kHz-nek nincs 4 kHz alatti páratlan felharmonikusa (a 3. már 4,35 kHz). A sávba lapolódott vonalak nem harmonikusok.' },
            { text: 'A teljes négyszögjel, torzítatlanul', why: 'A visszaállító szűrő 4 kHz felett mindent levág, és a sávba lapolódott vonalak torzítást okoznak.' },
          ],
        },
        explain: 'Az 1,45 kHz mellett sok **nem harmonikus** sávbeli összetevő: 3,65, 0,75, 2,15, 2,95, 0,05 kHz, … Ez erős, hallható torzítás, mert nincs előszűrő.',
      },
    ],
    summary: `| bemenet | kimenet |
|---|---|
| a) 1,45 kHz, 2 V | 1,45 kHz, 2 V |
| b) 9,45 kHz kép | nincs a kimeneten (levágva) |
| c) 4,45 kHz, 2 V | 3,55 kHz, 2 V (hamis összetevő) |
| d) 1,45 kHz négyszög | 1,45 kHz + 3,65, 0,75, 2,15, 2,95, 0,05 kHz, … |

**Csapda:** a jó visszaállító szűrő a sávba lapolódott képeket már nem tudja eltávolítani: az átlapolódás ellen csak az előszűrő véd.`,
  },
]
