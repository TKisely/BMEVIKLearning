import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 2. téma (Mintavételezés, kvantálás), K004–K010

export const tasks: Task[] = [
  // ------------------------------------------------------------------ K004
  {
    id: 'ka_004',
    exam: 'K 004',
    topic: 'ka02',
    title: 'Sáváteresztő mintavétel, 40–70 kHz',
    statement: `Egy jel spektruma az $f_L=40\\ \\mathrm{kHz}$ és az $f_H=70\\ \\mathrm{kHz}$ közötti sávban van. Sáváteresztő mintavétellel digitalizáljuk, vagyis az aluláteresztő esethez szükséges $f_s\\ge2f_H$-nál kisebb mintavételi frekvenciával.

**Kérdés:** Milyen tartományban választhatjuk meg az $f_s$ mintavételi frekvenciát?`,
    source: 'Moodle-vizsga 2020.06.02., Q8',
    start: `Sáváteresztő mintavételnél a megengedett tartományok: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$, ahol $k$ egész, és legfeljebb $k_{\\max}=\\lfloor f_H/B\\rfloor$.

- Először a sávszélesség $B=f_H-f_L$.
- Ebből $k_{\\max}$ (lefelé kerekítve!). A legkisebb $f_s$-hez a legnagyobb $k$ kell.
- Végül a két határ ezzel a $k$-val.

A mintavétel a spektrumot $f_s$-enként megismétli; a feltétel azt biztosítja, hogy a képek ne lapolódjanak át.`,
    steps: [
      {
        id: 'b',
        prompt: 'Mekkora a jel sávszélessége, $B$?',
        hints: ['$B=f_H-f_L$', '$B=70-40\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 30, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 70, unit: 'kHz' }, msg: 'Ez $f_H$, a felső határ. Sáváteresztő jelnél a sávszélesség a két határ különbsége.' }],
        explain: `**Képlet:** $B=f_H-f_L$

**Behelyettesítés:** $f_H\\mapsto70\\ \\mathrm{kHz}$, $f_L\\mapsto40\\ \\mathrm{kHz}$

**Számolva:** $B=30\\ \\mathrm{kHz}$.`,
      },
      {
        id: 'kmax',
        prompt: 'Mekkora a legnagyobb megengedett $k$, azaz $k_{\\max}$?',
        hints: ['$k_{\\max}=\\lfloor f_H/B\\rfloor$ (egészrész, lefelé kerekítve).', '$k_{\\max}=\\lfloor70/30\\rfloor=\\lfloor2{,}33\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.3333, unit: '' }, msg: '$k$ egész szám: $\\lfloor2{,}33\\rfloor$, vagyis lefelé kell kerekíteni.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél. $k=3$-nál $2f_H/3=46{,}7>2f_L/2=40\\ \\mathrm{kHz}$, üres a tartomány. Lefelé kerekíts.' },
        ],
        explain: `**Képlet:** $k_{\\max}=\\left\\lfloor\\dfrac{f_H}{B}\\right\\rfloor$

**Behelyettesítés:** $\\left\\lfloor\\dfrac{70}{30}\\right\\rfloor=\\lfloor2{,}33\\rfloor$

**Számolva:** $k_{\\max}=2$. A legkisebb $f_s$-hez ezt a $k=2$-t használjuk.`,
      },
      {
        id: 'fs_min',
        prompt: 'Mekkora a tartomány alsó határa ($k=2$-vel)?',
        hints: ['Alsó határ: $2f_H/k$.', '$2\\cdot70/2\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 70, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 140, unit: 'kHz' }, msg: 'Ez az aluláteresztő mintavétel határa ($2f_H$, azaz $k=1$). A feladat a sáváteresztő, kisebb $f_s$-t kéri: $k=2$.' },
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez $2B$, az elvi minimum, ami csak akkor érhető el, ha $f_H$ a $B$ egész számú többszöröse. Itt a képlet: $2f_H/k$.' },
        ],
        explain: `**Képlet:** $f_{s,\\min}=\\dfrac{2f_H}{k}$

**Behelyettesítés:** $f_H\\mapsto70\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_{s,\\min}=70\\ \\mathrm{kHz}$.`,
      },
      {
        id: 'fs_max',
        prompt: 'Mekkora a tartomány felső határa ($k=2$-vel)?',
        hints: ['Felső határ: $2f_L/(k-1)$.', '$2\\cdot40/1\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 80, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'kHz' }, msg: 'A felső határban $k-1$ a nevező, nem $k$: $2f_L/(k-1)=80/1$.' },
          { when: { kind: 'number', value: 140, unit: 'kHz' }, msg: 'Ez az aluláteresztő határ ($2f_H$). A $k=2$-es tartomány teteje $2f_L/(k-1)$.' },
        ],
        explain: `**Képlet:** $f_{s,\\max}=\\dfrac{2f_L}{k-1}$

**Behelyettesítés:** $f_L\\mapsto40\\ \\mathrm{kHz}$, $k\\mapsto2$

**Számolva:** $f_{s,\\max}=80\\ \\mathrm{kHz}$. Tehát $70\\ \\mathrm{kHz}\\le f_s\\le80\\ \\mathrm{kHz}$: itt a spektrumképek nem fedik át egymást.`,
      },
    ],
    summary: `- $B=30\\ \\mathrm{kHz}$, $k_{\\max}=\\lfloor70/30\\rfloor=2$
- **$70\\ \\mathrm{kHz}\\le f_s\\le80\\ \\mathrm{kHz}$**
- Aluláteresztő módszerrel $f_s\\ge2f_H=140\\ \\mathrm{kHz}$ kellene.

**Csapda:** $k_{\\max}$-ot lefelé kell kerekíteni; a felső határ nevezője $k-1$.`,
  },
  // ------------------------------------------------------------------ K005
  {
    id: 'ka_005',
    exam: 'K 005',
    topic: 'ka02',
    title: 'Bitszám SNR = 64 dB-hez, szinuszos jel',
    statement: `Egy $40\\ldots70\\ \\mathrm{kHz}$-es sávú, $C=\\sqrt2$ csúcstényezőjű jelet egyenletes kvantálóval digitalizálunk. A kvantálási jel-zaj viszony legalább $\\mathrm{SNR}=64\\ \\mathrm{dB}$ legyen. A jelet sávszűrők nélkül, aluláteresztő szűrőkkel állítjuk vissza.

Előző részből: átlapolódásmentes az $f_s\\ge140\\ \\mathrm{kHz}$ (aluláteresztő szűrőkkel) vagy a $70\\le f_s\\le80\\ \\mathrm{kHz}$ (sávszűrőkkel) mintavételi frekvencia.

**Kérdés:** Legalább hány bites ($n$) mintákra van szükség?`,
    source: 'Moodle-vizsga 2020.06.02., Q8 c)',
    start: `A kvantálási jel-zaj viszony teljes képlete: $\\mathrm{SNR}=10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B_z}+20n\\lg2$ dB, ahol $B_z$ a **visszaállító szűrő** sávszélessége.

- Döntsd el, mekkora $f_s$ és $B_z$ tartozik az aluláteresztő visszaállításhoz.
- Számold ki a két konstans tagot külön.
- Rendezd $n$-re, és kerekíts **felfelé** (a SNR legalább 64 dB legyen).`,
    steps: [
      {
        id: 'bz',
        prompt: 'Aluláteresztő visszaállításnál ($f_s=140\\ \\mathrm{kHz}$) mekkora a zaj sávszélessége, $B_z$?',
        hints: ['Az aluláteresztő szűrő $0$-tól $f_H$-ig enged át, tehát a zajt is ott.'],
        expected: { kind: 'number', value: 70, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 30, unit: 'kHz' }, msg: 'A 30 kHz a jel sávja, de az aluláteresztő szűrő $0\\ldots70\\ \\mathrm{kHz}$-ig enged át zajt. $B_z$ a visszaállító szűrő sávszélessége.' }],
        explain: 'Az aluláteresztő szűrő $0\\ldots70\\ \\mathrm{kHz}$-ig enged át, így a kvantálási zajból is ennyi jut a kimenetre: $B_z=70\\ \\mathrm{kHz}$. Ekkor $10\\lg\\dfrac{f_s}{2B_z}=10\\lg\\dfrac{140}{2\\cdot70}=0$.',
      },
      {
        id: 'c_tag',
        prompt: 'Mekkora a $10\\lg(3/C^2)$ tag ennél a jelnél?',
        hints: ['$C^2=(\\sqrt2)^2=2$', '$10\\lg(3/2)$'],
        expected: { kind: 'number', value: 1.761, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4.771, unit: 'dB' }, msg: 'Ez $10\\lg3$: kimaradt az osztás $C^2=2$-vel.' },
          { when: { kind: 'number', value: 0, unit: 'dB' }, msg: 'Ez háromszögjelre ($C=\\sqrt3$) igaz. Itt $C=\\sqrt2$, a tag $10\\lg1{,}5$.' },
        ],
        explain: `**Képlet:** $10\\lg\\dfrac{3}{C^2}$

**Behelyettesítés:** $C\\mapsto\\sqrt2$

**Számolva:** $10\\lg1{,}5=1{,}76\\ \\mathrm{dB}$. Így $\\mathrm{SNR}=6{,}02\\,n+1{,}76\\ \\mathrm{dB}$.`,
      },
      {
        id: 'n_min',
        prompt: 'Az $6{,}02\\,n+1{,}76\\ge64$ egyenlőtlenségből mekkora $n$ alsó korlátja (még kerekítés nélkül)?',
        hints: ['$n\\ge\\dfrac{\\mathrm{SNR}-1{,}76}{6{,}02}$', '$n\\ge\\dfrac{64-1{,}76}{6{,}02}$'],
        expected: { kind: 'number', value: 10.339, unit: 'bit', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 10.631, unit: 'bit' }, msg: 'Ez $64/6{,}02$: kimaradt a szinusz $1{,}76\\ \\mathrm{dB}$-es tagja.' },
        ],
        explain: `**Képlet:** $n\\ge\\dfrac{\\mathrm{SNR}-10\\lg(3/C^2)-10\\lg\\frac{f_s}{2B_z}}{6{,}02}$

**Behelyettesítés:** $\\dfrac{64-1{,}76-0}{6{,}02}$

**Számolva:** $n\\ge10{,}34$.`,
      },
      {
        id: 'n',
        prompt: 'Legalább hány bites minták kellenek?',
        hints: ['A bitszám egész, és a SNR **legalább** 64 dB legyen: merre kerekítesz?'],
        expected: { kind: 'number', value: 11, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 10, unit: 'bit' }, msg: 'Lefelé kerekítettél: 10 bittel $\\mathrm{SNR}=6{,}02\\cdot10+1{,}76=61{,}96<64\\ \\mathrm{dB}$. Felfelé kell.' }],
        explain: `$n\\ge10{,}34$, felfelé kerekítve **$n=11$ bit**. Ellenőrzés: $6{,}02\\cdot11+1{,}76=67{,}98\\ \\mathrm{dB}\\ge64$ ✓.

Sávszűrővel ($B_z=30\\ \\mathrm{kHz}$, $f_s=80\\ \\mathrm{kHz}$) $10\\lg\\dfrac{80}{2\\cdot30}=1{,}25\\ \\mathrm{dB}$ nyereség lenne, de az is $n=11$-et ad.`,
      },
    ],
    summary: `- $B_z=70\\ \\mathrm{kHz}$ (aluláteresztő), $10\\lg\\frac{f_s}{2B_z}=0$
- $10\\lg(3/C^2)=1{,}76\\ \\mathrm{dB}$
- $n\\ge10{,}34$ → **$n=11$ bit**

**Csapda:** $B_z$ a visszaállító szűrő sávja (70 kHz), nem a jel 30 kHz-es sávja; és felfelé kell kerekíteni.`,
  },
  // ------------------------------------------------------------------ K006
  {
    id: 'ka_006',
    exam: 'K 006',
    topic: 'ka02',
    title: 'Bitszám SNR = 70 dB-hez, háromszögjel',
    statement: `Egy háromszögjel ($C=\\sqrt3$) a $60\\ldots108\\ \\mathrm{kHz}$-es sávban van, egyenletes kvantálóval digitalizáljuk. A kvantálási jel-zaj viszony legalább $\\mathrm{SNR}=70\\ \\mathrm{dB}$ legyen.

Előző részből: átlapolódásmentes az $f_s\\ge216\\ \\mathrm{kHz}$ vagy a $108\\le f_s\\le120\\ \\mathrm{kHz}$ mintavételi frekvencia. Válasszuk az $f_s=216\\ \\mathrm{kHz}$-et $108\\ \\mathrm{kHz}$-es aluláteresztő visszaállító szűrővel.

**Kérdés:** Legalább hány bites ($n$) mintákra van szükség?`,
    source: 'elővizsga 2014.12.15., 4.',
    start: `Ugyanaz a képlet, mint szinusznál, de most minden tagot a feladat adataival kell kiszámolni, nem a megszokott „$+1{,}76$”-tal:
$\\mathrm{SNR}=10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B_z}+6{,}02\\,n$ dB.

- Számold ki a csúcstényezős tagot háromszögjelre.
- Számold ki a túlmintavételi tagot ($f_s$ és $B_z$ adott).
- Rendezd $n$-re, és kerekíts felfelé.`,
    steps: [
      {
        id: 'c_tag',
        prompt: 'Mekkora a $10\\lg(3/C^2)$ tag háromszögjelre?',
        hints: ['$C^2=(\\sqrt3)^2=3$', '$10\\lg(3/3)=10\\lg1$'],
        expected: { kind: 'number', value: 0, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 1.761, unit: 'dB' }, msg: 'Az $1{,}76\\ \\mathrm{dB}$ a **szinusz** tagja ($C^2=2$). Háromszögjelnél $C^2=3$, a tag $10\\lg1=0$.' }],
        explain: `**Képlet:** $10\\lg\\dfrac{3}{C^2}$

**Behelyettesítés:** $C\\mapsto\\sqrt3$

**Számolva:** $10\\lg1=0\\ \\mathrm{dB}$. Ezért nincs „+1,76” ebben a feladatban.`,
      },
      {
        id: 'fs_tag',
        prompt: 'Mekkora a $10\\lg\\dfrac{f_s}{2B_z}$ tag?',
        hints: ['$f_s=216\\ \\mathrm{kHz}$, $B_z=108\\ \\mathrm{kHz}$ (az aluláteresztő szűrő sávja).', '$10\\lg\\dfrac{216}{2\\cdot108}$'],
        expected: { kind: 'number', value: 0, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 3.522, unit: 'dB' }, msg: 'Ez $10\\lg(216/96)$ lenne, a jel $48\\ \\mathrm{kHz}$-es sávjával. Aluláteresztő visszaállításnál $B_z=108\\ \\mathrm{kHz}$.' }],
        explain: `**Képlet:** $10\\lg\\dfrac{f_s}{2B_z}$

**Behelyettesítés:** $f_s\\mapsto216\\ \\mathrm{kHz}$, $B_z\\mapsto108\\ \\mathrm{kHz}$

**Számolva:** $10\\lg1=0\\ \\mathrm{dB}$. Nincs túlmintavételi nyereség, mert $f_s=2B_z$.`,
      },
      {
        id: 'n_min',
        prompt: 'Mekkora $n$ alsó korlátja kerekítés nélkül?',
        hints: ['Mindkét konstans tag 0, tehát $6{,}02\\,n\\ge70$.', '$n\\ge70/6{,}02$'],
        expected: { kind: 'number', value: 11.628, unit: 'bit', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 11.335, unit: 'bit' }, msg: 'Ez $(70-1{,}76)/6{,}02$: levontad a szinusz tagját, pedig háromszögjelnél az 0.' }],
        explain: `**Képlet:** $n\\ge\\dfrac{\\mathrm{SNR}}{6{,}02}$ (a két konstans tag 0)

**Behelyettesítés:** $\\mathrm{SNR}\\mapsto70\\ \\mathrm{dB}$

**Számolva:** $n\\ge11{,}63$.`,
      },
      {
        id: 'n',
        prompt: 'Legalább hány bites minták kellenek?',
        hints: ['Egész bitszám kell, a SNR legalább 70 dB legyen.'],
        expected: { kind: 'number', value: 12, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11, unit: 'bit' }, msg: 'Lefelé kerekítettél: 11 bittel csak $6{,}02\\cdot11=66{,}2\\ \\mathrm{dB}$ jön ki. Felfelé kell kerekíteni.' }],
        explain: `$n\\ge11{,}63$, felfelé kerekítve **$n=12$ bit**.

Összevetés: $f_s=112\\ \\mathrm{kHz}$ és $60\\ldots108\\ \\mathrm{kHz}$-es sávszűrő ($B_z=48\\ \\mathrm{kHz}$) esetén $10\\lg\\dfrac{112}{2\\cdot48}=0{,}67\\ \\mathrm{dB}$, $n\\ge\\dfrac{70-0{,}67}{6{,}02}=11{,}52$, szintén 12 bit.`,
      },
    ],
    summary: `- $10\\lg(3/C^2)=0$ (háromszög), $10\\lg\\frac{f_s}{2B_z}=0$
- $n\\ge70/6{,}02=11{,}63$ → **$n=12$ bit**

**Csapda:** a „+1,76 dB” csak szinuszra érvényes; háromszögjelnél ez a tag 0.`,
  },
  // ------------------------------------------------------------------ K007
  {
    id: 'ka_007',
    exam: 'K 007',
    topic: 'ka02',
    title: 'Alkalmas mintavételi frekvenciák, 20–36 kHz',
    statement: `Egy valós jel összetevői az $f_L=20\\ \\mathrm{kHz}$ és az $f_H=36\\ \\mathrm{kHz}$ közötti sávban vannak. A jelet mintavételezzük, majd a mintákból torzítás nélkül vissza akarjuk állítani.

**Kérdés:** Mely $f_s$ mintavételi frekvenciák alkalmasak erre?`,
    source: 'vizsga 2009.12.22., 1. a)',
    start: `A megengedett tartományok: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$, $k=1,2,\\ldots,k_{\\max}$, ahol $k_{\\max}=\\lfloor f_H/B\\rfloor$.

- Számold ki $B$-t és $k_{\\max}$-ot.
- **Minden** megengedett $k$-ra írd fel a tartományt: a kérdés az összes alkalmas $f_s$-re vonatkozik, nem csak a legkisebbre.
- $k=1$ a szokásos aluláteresztő mintavétel (felső határ nincs).`,
    steps: [
      {
        id: 'kmax',
        prompt: 'Mekkora $k_{\\max}$? ($B=f_H-f_L$)',
        hints: ['$B=36-20=16\\ \\mathrm{kHz}$', '$k_{\\max}=\\lfloor36/16\\rfloor=\\lfloor2{,}25\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.25, unit: '' }, msg: '$k$ egész: $\\lfloor2{,}25\\rfloor$, lefelé kerekítve.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél. $k$ legfeljebb $\\lfloor f_H/B\\rfloor$ lehet.' },
        ],
        explain: `**Képlet:** $k_{\\max}=\\left\\lfloor\\dfrac{f_H}{B}\\right\\rfloor$, $B=f_H-f_L$

**Behelyettesítés:** $B\\mapsto16\\ \\mathrm{kHz}$: $\\left\\lfloor\\dfrac{36}{16}\\right\\rfloor=\\lfloor2{,}25\\rfloor$

**Számolva:** $k_{\\max}=2$, tehát $k=1$ vagy $k=2$.`,
      },
      {
        id: 'k2_also',
        prompt: '$k=2$: mekkora a tartomány alsó határa?',
        hints: ['$2f_H/k$', '$2\\cdot36/2$'],
        expected: { kind: 'number', value: 36, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 32, unit: 'kHz' }, msg: 'Ez $2B$, az elvi minimum. A képlet szerinti alsó határ $2f_H/k=36\\ \\mathrm{kHz}$.' }],
        explain: '**Képlet:** $2f_H/k$. **Behelyettesítés:** $2\\cdot36\\ \\mathrm{kHz}/2$. **Számolva:** $36\\ \\mathrm{kHz}$.',
      },
      {
        id: 'k2_felso',
        prompt: '$k=2$: mekkora a tartomány felső határa?',
        hints: ['$2f_L/(k-1)$', '$2\\cdot20/1$'],
        expected: { kind: 'number', value: 40, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'kHz' }, msg: 'A nevező $k-1=1$, nem $k=2$: $2f_L/(k-1)=40\\ \\mathrm{kHz}$.' }],
        explain: '**Képlet:** $2f_L/(k-1)$. **Behelyettesítés:** $2\\cdot20\\ \\mathrm{kHz}/1$. **Számolva:** $40\\ \\mathrm{kHz}$. Tehát $36\\le f_s\\le40\\ \\mathrm{kHz}$: a spektrum képei a $0\\ldots20\\ \\mathrm{kHz}$-es résbe esnek.',
      },
      {
        id: 'k1',
        prompt: '$k=1$ (aluláteresztő mintavétel): legalább mekkora $f_s$?',
        hints: ['$k=1$-nél csak alsó határ van: $2f_H/1$.'],
        expected: { kind: 'number', value: 72, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'kHz' }, msg: 'Ez $2f_L$, a $k=2$-es tartomány teteje. Aluláteresztő mintavételnél a **felső** frekvencia kétszerese kell.' },
          { when: { kind: 'number', value: 32, unit: 'kHz' }, msg: 'Ez $2B$. Aluláteresztő mintavételnél $f_s\\ge2f_H$.' },
        ],
        explain: `**Képlet:** $f_s\\ge2f_H$ ($k=1$)

**Behelyettesítés:** $f_H\\mapsto36\\ \\mathrm{kHz}$

**Számolva:** $f_s\\ge72\\ \\mathrm{kHz}$. Összesen: $36\\ldots40\\ \\mathrm{kHz}$ **vagy** $f_s\\ge72\\ \\mathrm{kHz}$.`,
      },
    ],
    summary: `- $B=16\\ \\mathrm{kHz}$, $k_{\\max}=2$
- $k=2$: $36\\ \\mathrm{kHz}\\le f_s\\le40\\ \\mathrm{kHz}$
- $k=1$: $f_s\\ge72\\ \\mathrm{kHz}$

**Csapda:** a kérdés **minden** alkalmas $f_s$-t kéri: mindkét tartományt meg kell adni.`,
  },
  // ------------------------------------------------------------------ K008
  {
    id: 'ka_008',
    exam: 'K 008',
    topic: 'ka02',
    title: 'Kvantálási zaj, ha a jel teljesítménye harmadára csökken',
    statement: `Egy jelet egyenletes kvantálóval digitalizálunk. A jel teljesítményét $P$-ről $P/3$-ra csökkentjük, a kvantálón nem változtatunk.

**Kérdés:** Hányszorosára változik a kvantálási zaj teljesítménye?`,
    source: 'vizsga 2009.12.22., 1. d)',
    start: `Írd fel, mitől függ a kvantálási zaj teljesítménye. Egyenletes kvantálónál ez csak a **lépcsőmérettől** függ.

- Változik-e a lépcső, ha a kvantáló ugyanaz?
- Figyelj, mire kérdez rá a feladat: a zajra vagy a jel-zaj viszonyra.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Mitől függ az egyenletes kvantáló zajteljesítménye?',
        hints: ['A kvantálási hiba $\\pm\\Delta/2$ között egyenletes eloszlású.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak a $\\Delta$ lépcsőmérettől: $N_q=\\Delta^2/12$', correct: true },
            { text: 'A jel teljesítményétől: $N_q\\sim P$', why: 'A kvantálási zaj a lépcsőből jön, nem a jelből: amíg a jel a kvantáló tartományában marad, a hiba $\\pm\\Delta/2$-n belüli.' },
            { text: 'A jel csúcstényezőjétől: $N_q\\sim C^2$', why: 'A csúcstényező a SNR képletében szerepel (a jel teljesítménye miatt), a zajéban nem.' },
            { text: 'A mintavételi frekvenciától: $N_q\\sim f_s$', why: 'A teljes zajteljesítmény $\\Delta^2/12$; $f_s$ csak azt befolyásolja, mennyi esik a visszaállító szűrő sávjába.' },
          ],
        },
        explain: '$N_q=\\Delta^2/12$: a kvantálási hiba $-\\Delta/2$ és $+\\Delta/2$ között egyenletes eloszlású, ennek négyzetes átlaga $\\Delta^2/12$. A jeltől nem függ.',
      },
      {
        id: 'arany',
        prompt: 'Hányszorosára változik a kvantálási zaj teljesítménye?',
        hints: ['A kvantáló ugyanaz, tehát $\\Delta$ sem változik.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.33333, unit: '' }, msg: 'A **jel** teljesítménye lett harmad, a zajé nem: $N_q=\\Delta^2/12$ csak a lépcsőtől függ.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'A zaj nem nő: a lépcső ugyanaz. A SNR romlik háromszorosan, de a kérdés a zajra vonatkozik.' },
        ],
        explain: `**Képlet:** $N_q=\\Delta^2/12$

**Behelyettesítés:** $\\Delta'\\mapsto\\Delta$ (ugyanaz a kvantáló)

**Számolva:** $N_q'/N_q=1$, a zaj **változatlan**.`,
      },
      {
        id: 'snr',
        prompt: 'Hány dB-lel romlik ezzel a jel-zaj viszony?',
        hints: ['$\\mathrm{SNR}=P/N_q$: $P$ harmadára csökken, $N_q$ marad.', '$10\\lg3$'],
        expected: { kind: 'number', value: 4.771, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 9.542, unit: 'dB' }, msg: 'Teljesítményarányhoz $10\\lg$ kell, nem $20\\lg$: $10\\lg3=4{,}77\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: -4.771, unit: 'dB' }, msg: 'A kérdés a romlás nagyságát kéri: a SNR $4{,}77\\ \\mathrm{dB}$-lel csökken (pozitív romlás).' },
        ],
        explain: `**Képlet:** $\\Delta\\mathrm{SNR}=10\\lg\\dfrac{P}{P/3}$

**Behelyettesítés:** $\\dfrac{P}{P/3}\\mapsto3$

**Számolva:** $10\\lg3=4{,}77\\ \\mathrm{dB}$ romlás.`,
      },
    ],
    summary: `- A kvantálási zaj **változatlan** (1-szeres): $N_q=\\Delta^2/12$.
- A SNR a harmadára csökken: $4{,}77\\ \\mathrm{dB}$ romlás.

**Csapda:** a kérdés a zajra vonatkozik, nem a jel-zaj viszonyra.`,
  },
  // ------------------------------------------------------------------ K009
  {
    id: 'ka_009',
    exam: 'K 009',
    topic: 'ka02',
    title: '14 bitből 8 bit: SNR-változás',
    statement: `Egy előadást $n=14$ bites mintákkal rögzítünk, majd a minták alsó $6$ bitjét elhagyjuk, így $8$ bit marad.

**Kérdés:** Hány dB-lel változik a kvantálási jel-zaj viszony ($\\Delta\\mathrm{SNR}$)?`,
    source: 'Marosi 2016, mgP\\_2',
    start: `Írd fel a SNR képletét: $\\mathrm{SNR}=10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B}+6{,}02\\,n$ dB.

- A jelet nem ismerjük, de nem is kell: ugyanaz a jel, ugyanaz az $f_s$ és $B$, csak $n$ változik.
- Vedd a két SNR különbségét: a konstans tagok kiesnek.
- Figyelj az előjelre: kevesebb bit, rosszabb SNR.`,
    steps: [
      {
        id: 'kiesik',
        prompt: 'Melyik tagok esnek ki a $\\mathrm{SNR}_8-\\mathrm{SNR}_{14}$ különbségben?',
        hints: ['Mi változik a két esetben, és mi marad ugyanaz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $10\\lg(3/C^2)$ és a $10\\lg\\frac{f_s}{2B}$ tag', correct: true },
            { text: 'Csak a $10\\lg(3/C^2)$, a mintavételi tag nem', why: 'Az $f_s$ és a $B$ sem változik (ugyanaz a felvétel), ezért ez a tag is kiesik.' },
            { text: 'Egyik sem, ezért a jel ismerete nélkül nem számolható', why: 'Mindkét konstans tag azonos a két esetben, így a különbségben kiesnek: csak $n$ számít.' },
            { text: 'A $6{,}02\\,n$ tag, mert $n$ nem a jel tulajdonsága', why: 'Épp ez az egyetlen tag, ami változik ($n=14\\to8$). Ebből jön a különbség.' },
          ],
        },
        explain: 'Ugyanaz a jel ($C$), ugyanaz az $f_s$ és $B$: ezek a tagok mindkét SNR-ben azonosak, így a különbségben kiesnek. Marad: $\\Delta\\mathrm{SNR}=6{,}02\\cdot(8-14)$.',
      },
      {
        id: 'dsnr',
        prompt: 'Mekkora a $\\Delta\\mathrm{SNR}=\\mathrm{SNR}_8-\\mathrm{SNR}_{14}$? (előjellel)',
        hints: ['$\\Delta\\mathrm{SNR}=6{,}02\\cdot(n_\\text{új}-n_\\text{régi})$', '$6{,}02\\cdot(8-14)=6{,}02\\cdot(-6)$'],
        expected: { kind: 'number', value: -36.12, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 36.12, unit: 'dB' }, msg: 'Az előjel fordított: kevesebb bit, nagyobb lépcső, több zaj, tehát a SNR **romlik**: $-36{,}1\\ \\mathrm{dB}$.' },
          { when: { kind: 'number', value: -48.16, unit: 'dB' }, msg: 'Ez $6{,}02\\cdot8$, a 8 bites SNR egy része. A **különbség** kell: $6{,}02\\cdot(8-14)$.' },
          { when: { kind: 'number', value: -18.06, unit: 'dB' }, msg: 'Bitenként $6{,}02\\ \\mathrm{dB}$ a változás ($20\\lg2$), nem $3{,}01$. $6\\cdot6{,}02=36{,}1\\ \\mathrm{dB}$.' },
        ],
        explain: `**Képlet:** $\\Delta\\mathrm{SNR}=6{,}02\\cdot(8-14)$

**Behelyettesítés:** $8-14\\mapsto-6$

**Számolva:** $\\Delta\\mathrm{SNR}=-36{,}1\\ \\mathrm{dB}$, a jel-zaj viszony romlik.`,
      },
      {
        id: 'zaj',
        prompt: 'Hányszorosára nő a kvantálási zaj teljesítménye?',
        hints: ['A lépcső $\\Delta\\sim2^{-n}$, így $\\Delta\'/\\Delta=2^{14-8}=64$.', '$N_q=\\Delta^2/12$, tehát a zajarány $64^2$.'],
        expected: { kind: 'number', value: 4096, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 64, unit: '' }, msg: 'Ennyiszeresére nő a **lépcső**. A zajteljesítmény $\\Delta^2$-tel arányos: $64^2=4096$.' }],
        explain: `**Képlet:** $\\dfrac{N_q'}{N_q}=\\left(\\dfrac{\\Delta'}{\\Delta}\\right)^2=\\left(2^{14-8}\\right)^2$

**Behelyettesítés:** $\\dfrac{\\Delta'}{\\Delta}\\mapsto2^6=64$

**Számolva:** $64^2=2^{12}=4096$-szoros (kb. $4000\\times$), és $10\\lg4096=36{,}1\\ \\mathrm{dB}$.`,
      },
    ],
    summary: `- $\\Delta\\mathrm{SNR}=6{,}02\\cdot(8-14)=-36{,}1\\ \\mathrm{dB}$ (romlik)
- A zaj $2^{12}=4096$-szorosára nő (a lépcső 64-szeresére).

**Csapda:** a jelet nem kell ismerni, a konstans tagok kiesnek; a zaj a lépcső **négyzetével** nő.`,
  },
  // ------------------------------------------------------------------ K010
  {
    id: 'ka_010',
    exam: 'K 010',
    topic: 'ka02',
    title: 'Átlapolódás: 1 kHz + 3 kHz, f_s = 4 kHz',
    statement: `Egy jel két szinuszból áll, az egyik $1\\ \\mathrm{kHz}$-es, a másik $3\\ \\mathrm{kHz}$-es. A jelet $f_s=4\\ \\mathrm{kHz}$-cel mintavételezzük, és $f_s/2=2\\ \\mathrm{kHz}$-ig áteresztő ideális szűrővel állítjuk vissza.

**Kérdés:** Milyen frekvenciájú összetevők jelennek meg a kimeneten?`,
    source: 'korábbi jegyzet M3-T043 (összefoglaló 01 §2)',
    start: `A mintavétel a spektrumot $f_s$-enként megismétli: az $f$ frekvenciájú összetevő az $|f-kf_s|$ frekvenciákon is megjelenik.

- Nézd meg, melyik összetevő teljesíti a mintavételi tételt ($f<f_s/2$), melyik nem.
- A nem teljesítőnek keresd meg azt a képét, amelyik a szűrő áteresztősávjába esik.
- Végül: mit enged át a $2\\ \\mathrm{kHz}$-es szűrő?`,
    steps: [
      {
        id: 'kep',
        prompt: 'A $3\\ \\mathrm{kHz}$-es összetevő melyik képe esik a $0\\ldots2\\ \\mathrm{kHz}$-es sávba?',
        hints: ['$|f-kf_s|$, próbáld $k=1$-re.', '$|3-4|\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 1, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'kHz' }, msg: 'Ez a $3+4$ kép ($k=-1$), a szűrő nem engedi át. Az áteresztősávba eső kép: $|3-4|$.' },
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'Ez a $k=2$-es kép ($|3-8|$), 2 kHz fölött van. Próbáld $k=1$-gyel.' },
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Az eredeti 3 kHz a szűrő fölött van ($3>2\\ \\mathrm{kHz}$). A képét keresd: $|3-4|$.' },
        ],
        explain: `**Képlet:** $f_\\text{kép}=|f-kf_s|$

**Behelyettesítés:** $f\\mapsto3\\ \\mathrm{kHz}$, $k\\mapsto1$, $f_s\\mapsto4\\ \\mathrm{kHz}$

**Számolva:** $|3-4|=1\\ \\mathrm{kHz}$. A többi kép (5, 7 kHz…) a szűrő fölött van.`,
      },
      {
        id: 'kimenet',
        prompt: 'Sorold fel a kimeneten megjelenő frekvenciákat (kHz-ben, vesszővel)!',
        hints: ['A szűrő csak a 2 kHz alattiakat engedi át: az eredeti 1 kHz-et és a 3 kHz-es összetevő képét.', 'Hová esik a 3 kHz-es összetevő képe?'],
        expected: { kind: 'set', items: [['1']] },
        mistakes: [{ when: { kind: 'set', items: [['1'], ['3']] }, msg: 'A 3 kHz-es hang nem jut át: $3>f_s/2=2\\ \\mathrm{kHz}$, a szűrő levágja. Helyette a képe 1 kHz-re esik, és ott összeadódik az eredeti 1 kHz-essel.' }],
        explain: 'A kimeneten **csak 1 kHz** van: az eredeti 1 kHz-es összetevő és a 3 kHz-es összetevő 1 kHz-re esett képe összeadódik. A 3 kHz-es hang eltűnik.',
      },
      {
        id: 'megoldas',
        prompt: 'Mi akadályozta volna meg az átlapolódást (ugyanezzel az $f_s$-sel)?',
        hints: ['Az átlapolódás a mintavételkor keletkezik: utána már nem választható szét.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A mintavétel **elé** tett, $2\\ \\mathrm{kHz}$-ig áteresztő szűrő', correct: true },
            { text: 'Meredekebb visszaállító szűrő a mintavétel **után**', why: 'A kép pontosan 1 kHz-re esik, a hasznos összetevőre: utána semmilyen szűrő nem választja szét őket.' },
            { text: 'Több bites kvantálás', why: 'A bitszám a kvantálási zajt befolyásolja, az átlapolódást nem.' },
            { text: 'Semmi, ez a mintavétel elkerülhetetlen hibája', why: 'Elkerülhető: ha a mintavétel előtt kiszűrjük az $f_s/2$ fölötti összetevőket (anti-aliasing szűrő).' },
          ],
        },
        explain: 'Mivel $3\\ \\mathrm{kHz}>f_s/2=2\\ \\mathrm{kHz}$, átlapolódás (aliasing) történik. Ezt csak a mintavétel elé tett, $2\\ \\mathrm{kHz}$-ig áteresztő **anti-aliasing** szűrő akadályozza meg.',
      },
    ],
    summary: `- A 3 kHz-es összetevő képe: $|3-4|=1\\ \\mathrm{kHz}$.
- Kimenet: **csak 1 kHz** (két összetevő összege); a 3 kHz-es hang eltűnik.

**Csapda:** az átlapolódott kép a mintavétel után nem szűrhető ki; a szűrőt a mintavétel elé kell tenni.`,
  },
]
