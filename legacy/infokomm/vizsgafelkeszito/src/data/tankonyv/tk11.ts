import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema11.tex (Forgalmi méretezés és VoIP), 1–16. feladat.
// Kihagyva (az elővizsgák közt ugyanezekkel a számokkal bent van, f01_forgalom.ts):
//   4. feladat (GSM-cella, FRF = 12) = 2014/9, 10. feladat (üzlet négy vásárlónak) = 2013/4.

export const tasks: Task[] = [
  // ==================================================================
  {
    id: 'tk11_01',
    exam: 'TK 11.1',
    topic: 'tk11',
    title: 'DTMF-vevők méretezése',
    statement: `Egy telefonos kapcsolóközpont DTMF-vevőjének méretezése. A vevők felelősek a tárcsázott számok vételéért, a tárcsázás teljes idejére egy-egy DTMF-áramkört kell lefoglalni. A tárcsázás időtartama átlagosan 10 másodperc. Annak valószínűsége, hogy az összes áramkör foglaltsága miatt nem sikerül egy tárcsázás, nem lehet nagyobb 0,2%-nál. A berendezésnek legkevesebb 60 000 hívást kell végződtetnie egy órában. A tárcsázás időtartamát és a tárcsázások között eltelt időt exponenciális eloszlással modellezzük.

- a) Mekkora a felajánlott forgalom?
- b) A mellékelt táblázattal határozza meg, hány DTMF-vevő kell! (A táblázat 0,2%-os oszlopában: 166 Erl → 197, 167 Erl → 198 kiszolgáló.)
- c) Mennyi a rendszer kihasználtsága?`,
    source: 'Tankönyv 11. fejezet, 1. feladat · ALL-IN 19., 39–40. oldal (ai2016_01_05_3)',
    start: `Fordítsd le forgalmi nyelvre: a DTMF-vevők a **kiszolgálók**, egy tárcsázás egy „hívás”, a tartási idő a tárcsázás ideje. A sikertelen tárcsázás nem vár: ez veszteséges rendszer, **Erlang-B**.

- a) $A=\\lambda h$, de előbb hozd $\\lambda$-t és $h$-t **azonos időegységre** (óra és másodperc keveredik!).
- b) A táblázatban a forgalmat **felfelé** kerekítve keresd ki a kiszolgálószámot.
- c) A kihasználtság a **lebonyolított** forgalom egy vevőre jutó része.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'a) Mekkora a hívásintenzitás másodpercenként?',
        hints: ['A 60 000 hívás egy **órára** vonatkozik, a tartási idő másodpercben van.', '$\\lambda=60\\,000/3600\\ \\mathrm{s}$'],
        expected: { kind: 'number', value: 16.667, unit: 'hívás/s', tol: 0.005 },
        placeholder: 'hívás/s',
        mistakes: [
          { when: { kind: 'number', value: 60000, unit: 'hívás/s' }, msg: 'A 60 000 hívás **óránként** érkezik, nem másodpercenként. Oszd el 3600-zal.' },
          { when: { kind: 'number', value: 1000, unit: 'hívás/s' }, msg: 'Ez a percenkénti érték (60 000/60). Másodpercre még 60-nal osztani kell.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac{\\text{hívásszám}}{\\text{időtartam}}$

**Behelyettesítés:** $60\\,000\\ \\text{hívás}$, $1\\ \\text{óra}\\mapsto3600\\ \\mathrm{s}$

**Számolva:** $\\lambda=60\\,000/3600=16{,}67\\ \\text{hívás/s}$

Így már a 10 s-os tartási idővel azonos időegységben van.`,
      },
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom, $A$?',
        hints: ['$A=\\lambda h$, mindkettő másodperc-alapú legyen.', '$A=16{,}67\\ \\tfrac{1}{\\mathrm{s}}\\cdot10\\ \\mathrm{s}$'],
        expected: { kind: 'number', value: 166.67, unit: 'Erl', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 600000, unit: 'Erl' }, msg: 'A 60 000 hívás/órát szoroztad a 10 **másodperccel**. Az időegységeket egyeztetni kell: $\\lambda=16{,}67$ hívás/s.' },
          { when: { kind: 'number', value: 10000, unit: 'Erl' }, msg: 'Percenkénti intenzitást (1000/perc) szoroztál másodpercben mért tartási idővel. Egyeztesd az időegységet.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto16{,}67\\ \\tfrac1{\\mathrm{s}}$, $h\\mapsto10\\ \\mathrm{s}$

**Számolva:** $A=166{,}67\\ \\mathrm{Erl}$

Átlagosan kb. 167 tárcsázás folyik egyszerre.`,
      },
      {
        id: 'kerekites',
        prompt: 'b) A táblázatban 166 és 167 Erl szerepel. Melyik sorral méretezel?',
        hints: ['Mi történik a blokkolással, ha a valódinál kisebb forgalomra méretezel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A 167 Erl-es sorral (felfelé kerekítve)', correct: true },
            { text: 'A 166 Erl-es sorral (a közelebbi érték)', why: 'Kisebb forgalomra méretezve a kiszolgáló kevés lehet: 197 vevővel a valódi 166,67 Erl-nél a blokkolás 0,212%, a határ fölött. A gyűjtemény egyik kézírásos változata így hibázott.' },
            { text: 'A kettő átlagával (197,5 vevő)', why: 'Kiszolgálóból csak egész szám lehet, és lefelé kerekítve (197) túllépnéd a 0,2%-ot. Biztonsági irányban, felfelé kerekítünk.' },
            { text: 'Mindegy, a különbség elhanyagolható', why: 'Nem mindegy: 197 vevővel a blokkolás 0,212% > 0,2%, a követelmény sérül.' },
          ],
        },
        explain: 'Méretezésnél mindig a **biztonságos** irányba kerekítünk: a forgalmat felfelé (167 Erl), így a kiszolgálószám biztosan elég.',
      },
      {
        id: 'N',
        prompt: 'b) Hány DTMF-vevő kell?',
        hints: ['A 0,2%-os oszlopban a 167 Erl-es sor.'],
        expected: { kind: 'number', value: 198, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 197, unit: '' }, msg: 'Ez a 166 Erl-es sor. Rekurzióval ellenőrizve $P_b(166{,}67;197)=0{,}212\\%>0{,}2\\%$, tehát 197 kevés.' },
          { when: { kind: 'number', value: 167, unit: '' }, msg: 'Ez a forgalom, nem a kiszolgálószám. Ahhoz, hogy a blokkolás csak 0,2% legyen, a forgalomnál jóval több vevő kell.' },
        ],
        explain: `**Táblázat:** $167\\ \\mathrm{Erl}\\to N=198$

**Ellenőrzés rekurzióval:** $P_b(166{,}67;197)=0{,}212\\%$, $P_b(166{,}67;198)=0{,}178\\%$

Tehát 198 a legkisebb jó $N$.`,
      },
      {
        id: 'a_kepl',
        prompt: 'c) Írd fel egy vevő kihasználtságát a felajánlott forgalommal ($A$), a blokkolással (`P_b`) és a vevők számával ($N$)!',
        hints: ['A lebonyolított forgalom $A(1-P_b)$: a blokkolt igény senkit nem foglal le.'],
        expected: { kind: 'formula', expr: 'A*(1-P_b)/N', vars: { A: [1, 200], P_b: [0.05, 0.5], N: [10, 300] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'A/N', vars: { A: [1, 200], P_b: [0.05, 0.5], N: [10, 300] } }, msg: 'Ebből kimaradt a blokkolás: a blokkolt tárcsázás nem foglal vevőt. A lebonyolított forgalom $A(1-P_b)$.' },
          { when: { kind: 'formula', expr: 'A*P_b/N', vars: { A: [1, 200], P_b: [0.05, 0.5], N: [10, 300] } }, msg: '$A\\cdot P_b$ a **blokkolt** forgalom. A vevőket a kiszolgált rész foglalja: $A(1-P_b)$.' },
        ],
        explain: '$a=\\dfrac{A(1-P_b)}{N}$: a lebonyolított forgalom (ennyi vevő foglalt átlagosan) elosztva a vevők számával.',
      },
      {
        id: 'a',
        prompt: 'c) Mekkora egy vevő kihasználtsága? (arányként vagy %-ban)',
        hints: ['198 vevővel a tényleges blokkolás 0,178%.', '$a=\\dfrac{166{,}67\\cdot(1-0{,}0018)}{198}$'],
        expected: { kind: 'number', value: 0.84, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 1.188, unit: '' }, msg: 'Ez $N/A$, fordítva osztottál. A kihasználtság legfeljebb 1 (100%).' },
          { when: { kind: 'number', value: 0.16, unit: '' }, msg: 'Ez $1-a$, a vevők **szabad** idejének aránya.' },
        ],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A\\mapsto166{,}67\\ \\mathrm{Erl}$, $P_b\\mapsto0{,}0018$, $N\\mapsto198$

**Számolva:** $a=\\dfrac{166{,}37}{198}=0{,}84\\approx84\\%$

Nagy forgalomnál a kiszolgálók jól kihasználhatók kis blokkolás mellett is (nagyközösségi nyereség).`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $A$ | 166,7 Erl |
| b) $N$ | 198 |
| c) $a$ | ≈ 84% |

**Csapda:** az időegységek egyeztetése (óra ↔ s), és a táblázatban **felfelé** kerekítés: 197 vevővel a blokkolás 0,212% lenne.`,
  },
  // ==================================================================
  {
    id: 'tk11_02',
    exam: 'TK 11.2',
    topic: 'tk11',
    title: 'Autókölcsönző két kocsival',
    statement: `Egy apró autókölcsönző összesen két kocsit tud kölcsönözni. Az ügyfelek Poisson-folyamat szerint érkeznek, naponta átlagosan 4. Átlagosan 1,5 napra bérlik az autót, a bérleti idő exponenciális eloszlású.

- a) Mekkora a valószínűsége, hogy a cég egy ügyfélnek nem tud kocsit adni?
- b) Mekkora az autók átlagos kihasználtsága?
- c) Mekkora a cég átlagos napi haszna, ha egy kocsi fenntartása 60 USD/nap, a bérleti díj 100 USD/nap?`,
    source: 'Tankönyv 11. fejezet, 2. feladat · ALL-IN 30–31. oldal (ai2016_06_07_7)',
    start: `A kocsik a **kiszolgálók** ($N=2$), a bérlés a „hívás”, a bérleti idő a tartási idő. Aki nem kap kocsit, elmegy: **Erlang-B**.

- a) $A=\\lambda h$ (mindkettő napban), majd az Erlang-B képlet $N=2$-re, kézzel is gyorsan.
- b) Hány kocsi van átlagosan kint? Ez a lebonyolított forgalom, osztva a kocsik számával.
- c) Bevétel csak a kint lévő kocsikból jön, költség minden kocsira jár.`,
    steps: [
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom?',
        hints: ['$\\lambda=4$/nap, $h=1{,}5$ nap: azonos időegység.', '$A=4\\cdot1{,}5$'],
        expected: { kind: 'number', value: 6, unit: 'Erl', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.6667, unit: 'Erl' }, msg: 'Osztottál: $A=\\lambda h$ szorzat, nem hányados.' },
          { when: { kind: 'number', value: 2, unit: 'Erl' }, msg: 'A 2 a kocsik száma ($N$), nem a forgalom. A forgalom a kereslet: $A=\\lambda h$.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto4\\ \\tfrac1{\\text{nap}}$, $h\\mapsto1{,}5\\ \\text{nap}$

**Számolva:** $A=6\\ \\mathrm{Erl}$

A kereslet hat kocsinyi, a cégnek kettő van: erős blokkolás várható.`,
      },
      {
        id: 'Pb',
        prompt: 'a) Mekkora a blokkolási valószínűség? (arányként vagy %-ban)',
        hints: ['Erlang-B: $P_b=\\dfrac{A^N/N!}{\\sum_{i=0}^{N}A^i/i!}$', '$P_b=\\dfrac{6^2/2}{1+6+6^2/2}$'],
        expected: { kind: 'number', value: 0.72, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.75, unit: '' }, msg: 'A nevezőből kimaradt az $i=0$ tag ($A^0/0!=1$): $18/(1+6+18)=18/25$.' },
          { when: { kind: 'number', value: 0.28, unit: '' }, msg: 'Ez $1-P_b$, a **kiszolgált** ügyfelek aránya.' },
        ],
        explain: `**Képlet:** $P_b=\\dfrac{A^N/N!}{\\sum_{i=0}^{N}A^i/i!}$

**Behelyettesítés:** $A\\mapsto6$, $N\\mapsto2$

**Számolva:** $P_b=\\dfrac{18}{1+6+18}=\\dfrac{18}{25}=0{,}72$

Az ügyfelek 72%-a hiába jön: a kölcsönző nagyon alul van méretezve.`,
      },
      {
        id: 'kint',
        prompt: 'b) Hány kocsi van átlagosan kint (lebonyolított forgalom)?',
        hints: ['A lebonyolított forgalom: $A(1-P_b)$.', '$6\\cdot(1-0{,}72)$'],
        expected: { kind: 'number', value: 1.68, unit: 'Erl', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 4.32, unit: 'Erl' }, msg: 'Ez $A\\cdot P_b$, az **elutasított** forgalom. Kint a kiszolgált ügyfelek kocsijai vannak: $A(1-P_b)$.' },
          { when: { kind: 'number', value: 6, unit: 'Erl' }, msg: 'Egyszerre legfeljebb 2 kocsi lehet kint; a 6 Erl a felajánlott forgalom, ennek csak a ki nem blokkolt része valósul meg.' },
        ],
        explain: `**Képlet:** $A_\\mathrm{lebony}=A(1-P_b)$

**Behelyettesítés:** $A\\mapsto6\\ \\mathrm{Erl}$, $P_b\\mapsto0{,}72$

**Számolva:** $6\\cdot0{,}28=1{,}68\\ \\mathrm{Erl}$

Átlagosan 1,68 kocsi van kint a kettőből.`,
      },
      {
        id: 'a',
        prompt: 'b) Mekkora egy autó átlagos kihasználtsága?',
        hints: ['$a=A(1-P_b)/N$', '$1{,}68/2$'],
        expected: { kind: 'number', value: 0.84, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Ez $A/N$ a blokkolás nélkül: 1-nél nagyobb kihasználtság nincs. A lebonyolított forgalommal (1,68) számolj.' },
          { when: { kind: 'number', value: 1.68, unit: '' }, msg: 'Ez a kint lévő kocsik átlagos **száma**. Egy kocsira osztva kapod a kihasználtságot.' },
        ],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A(1-P_b)\\mapsto1{,}68\\ \\mathrm{Erl}$, $N\\mapsto2$

**Számolva:** $a=0{,}84=84\\%$`,
      },
      {
        id: 'haszon',
        prompt: 'c) Mekkora az átlagos napi haszon? (USD/nap, csak a számot írd)',
        hints: ['Bevétel: a kint lévő kocsik átlagos száma × napi díj. Költség: **mindkét** kocsira jár.', '$1{,}68\\cdot100-2\\cdot60$'],
        expected: { kind: 'number', value: 48, unit: 'USD/nap', tol: 0.005 },
        placeholder: 'USD/nap',
        mistakes: [
          { when: { kind: 'number', value: 80, unit: 'USD/nap' }, msg: 'Úgy számoltál, mintha mindkét kocsi mindig kint lenne. Átlagosan csak 1,68 van kint.' },
          { when: { kind: 'number', value: 67.2, unit: 'USD/nap' }, msg: 'A fenntartási költség az álló kocsira is jár, nem csak a kint lévőkre: $1{,}68\\cdot100-2\\cdot60$.' },
          { when: { kind: 'number', value: 168, unit: 'USD/nap' }, msg: 'Ez a bevétel. A haszonhoz le kell vonni a két kocsi fenntartását ($2\\cdot60$).' },
        ],
        explain: `**Képlet:** haszon $=A(1-P_b)\\cdot d-N\\cdot k$

**Behelyettesítés:** $A(1-P_b)\\mapsto1{,}68$, $d\\mapsto100\\ \\mathrm{USD/nap}$, $N\\mapsto2$, $k\\mapsto60\\ \\mathrm{USD/nap}$

**Számolva:** $168-120=48\\ \\mathrm{USD/nap}$`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $P_b$ | 72% |
| b) $a$ | 84% |
| c) haszon | 48 USD/nap |

**Csapda:** az Erlang-B nevezőjében az $i=0$ tag (1) is benne van; a bevétel csak a **kiszolgált** forgalomból jön, a költség minden kocsira jár.`,
  },
  // ==================================================================
  {
    id: 'tk11_03',
    exam: 'TK 11.3',
    topic: 'tk11',
    title: '15 Erlang: hosszú hívások, kiszolgálók, VoIP',
    statement: `Forgalmi méretezés: percenként átlagosan 5 hívás érkezik, egy kiszolgálás átlagosan 3 perc (exponenciális eloszlás).

- a) Mekkora a felajánlott forgalom?
- b) 100 hívásból várhatóan hány tart 6 percnél tovább?
- c) Hány kiszolgáló kell, ha a blokkolás legfeljebb 0,1% lehet?
- d) Mekkora ekkor egy kiszolgáló kihasználtsága?
- e) VoIP-kérdés: egy 10 Mbit/s-os vonalon átlagos kodekkel (a bitsebességet becsülni kell) kiszolgálható-e a fenti forgalom?`,
    source: 'Tankönyv 11. fejezet, 3. feladat · ALL-IN 46–48., 85–86. oldal (ai2016_01_12_3)',
    start: `Az a)–d) klasszikus Erlang-B méretezés, a b) az exponenciális tartási idő farka.

- a) $A=\\lambda h$, mindkettő percben adott.
- b) Exponenciális eloszlásnál $P(X>t)=e^{-t/h}$; ezt szorozd 100-zal.
- c) A legkisebb $N$, ahol $P_b\\le0{,}1\\%$ (rekurzió vagy táblázat).
- e) A vonalat a **legrosszabb esetre**, az egyidejűleg lehetséges összes hívásra kell méretezni; egy hívás sávigényét a kodek és a fejrészek adják.`,
    steps: [
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom?',
        hints: ['$A=\\lambda h$', '$5\\ \\tfrac1{\\text{perc}}\\cdot3\\ \\text{perc}$'],
        expected: { kind: 'number', value: 15, unit: 'Erl', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1.6667, unit: 'Erl' }, msg: 'Osztottál. A forgalom szorzat: $A=\\lambda h$.' }],
        explain: '**Képlet:** $A=\\lambda h$. **Behelyettesítés:** $\\lambda\\mapsto5\\ \\tfrac1{\\text{perc}}$, $h\\mapsto3\\ \\text{perc}$. **Számolva:** $A=15\\ \\mathrm{Erl}$.',
      },
      {
        id: 'p6',
        prompt: 'b) Mekkora a valószínűsége, hogy egy hívás 6 percnél tovább tart?',
        hints: ['Exponenciális eloszlás: $P(X>t)=e^{-t/h}$.', '$e^{-6/3}$'],
        expected: { kind: 'number', value: 0.1353, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.8647, unit: '' }, msg: 'Ez $1-e^{-2}=P(X\\le6)$, a **rövidebb** hívások aránya.' },
          { when: { kind: 'number', value: 0.6065, unit: '' }, msg: 'Ez $e^{-3/6}$: fordítva írtad a kitevőt. Helyesen $e^{-t/h}=e^{-6/3}$.' },
        ],
        explain: `**Képlet:** $P(X>t)=e^{-t/h}$

**Behelyettesítés:** $t\\mapsto6\\ \\text{perc}$, $h\\mapsto3\\ \\text{perc}$

**Számolva:** $e^{-2}=0{,}135$

Az átlag kétszeresénél hosszabb hívás sem ritka: kb. minden hetedik.`,
      },
      {
        id: 'db6',
        prompt: 'b) 100 hívásból várhatóan hány tart 6 percnél tovább?',
        hints: ['$100\\cdot0{,}135$'],
        expected: { kind: 'number', value: 13.5, unit: '', tol: 0.04 },
        mistakes: [{ when: { kind: 'number', value: 86.5, unit: '' }, msg: 'Ennyi tart 6 percnél **rövidebben**. A kérdés a hosszabbakra vonatkozik: $100\\cdot e^{-2}$.' }],
        explain: '$100\\cdot0{,}135=13{,}5$, vagyis kb. 13–14 hívás.',
      },
      {
        id: 'N',
        prompt: `c) Hány kiszolgáló kell, ha $P_b\\le0{,}1\\%$? Az Erlang-B rekurzió ($A=15$) eredménye:

- $N=27$: $P_b=0{,}160\\%$
- $N=28$: $P_b=0{,}086\\%$
- $N=29$: $P_b=0{,}044\\%$`,
        hints: ['A **legkisebb** $N$ kell, amelynél a blokkolás már a határ alatt van.'],
        expected: { kind: 'number', value: 28, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 27, unit: '' }, msg: '27 kiszolgálóval $P_b=0{,}160\\%>0{,}1\\%$: kevés.' },
          { when: { kind: 'number', value: 29, unit: '' }, msg: '29 is megfelel, de már 28-cal is teljesül a feltétel ($0{,}086\\%$). A grafikonos kidolgozás olvasott le 29-et; a legkisebb elég szám 28.' },
        ],
        explain: '$P_b(15;27)=0{,}160\\%>0{,}1\\%$, $P_b(15;28)=0{,}086\\%\\le0{,}1\\%$, tehát $N=28$.',
      },
      {
        id: 'a',
        prompt: 'd) Mekkora egy kiszolgáló kihasználtsága?',
        hints: ['$a=A(1-P_b)/N$', '$\\dfrac{15\\cdot0{,}999}{28}$'],
        expected: { kind: 'number', value: 0.535, unit: '', tol: 0.02 },
        placeholder: '% vagy arány',
        mistakes: [{ when: { kind: 'number', value: 1.867, unit: '' }, msg: 'Ez $N/A$, fordítva osztottál.' }],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A\\mapsto15$, $P_b\\mapsto0{,}00086$, $N\\mapsto28$

**Számolva:** $a\\approx0{,}54=54\\%$

Kisebb forgalomnál a szigorú blokkoláshoz sok tartalék kell, ezért a kihasználtság csak kb. fele.`,
      },
      {
        id: 'voip_n',
        prompt: 'e) Hány egyidejű hívásra kell méretezni a VoIP-vonalat?',
        hints: ['A vonalnak akkor is bírnia kell, ha minden kiszolgáló foglalt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '28-ra, a kiszolgálók számára', correct: true },
            { text: '15-re, a forgalom átlagára', why: 'A 15 Erl csak az **átlagos** egyidejű hívásszám. Csúcsban 28 is lehet, a vonalnak azt is el kell vinnie.' },
            { text: '5-re, a percenkénti hívásszámra', why: 'A $\\lambda$ az érkezések üteme, nem az egyszerre zajló hívások száma.' },
            { text: '100-ra, a b) rész hívásszámára', why: 'A 100 csak a b) rész szemléltető mintája, nem egyidejű hívás.' },
          ],
        },
        explain: 'Egyszerre legfeljebb annyi hívás lehet, ahány kiszolgáló van: 28. A vonalat erre méretezzük.',
      },
      {
        id: 'voip_B',
        prompt: 'e) Egy G.711-es (64 kbit/s) hívás a fejrészekkel kb. 87 kbit/s. Mekkora a 28 hívás összes sávigénye?',
        hints: ['$28\\cdot87\\ \\mathrm{kbit/s}$'],
        expected: { kind: 'number', value: 2.436, unit: 'Mbit/s', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 1.792, unit: 'Mbit/s' }, msg: 'Ez $28\\cdot64\\ \\mathrm{kbit/s}$, a fejrészek nélkül. A csomagfejek (IP, UDP, RTP, adatkapcsolati) kb. 20–25 kbit/s-ot adnak hozzá.' },
          { when: { kind: 'number', value: 1.305, unit: 'Mbit/s' }, msg: 'Ez az átlagos 15 hívással számolt érték. A vonalat a csúcsra, 28 egyidejű hívásra méretezzük.' },
        ],
        explain: `**Képlet:** $B_\\mathrm{össz}=N\\cdot B_\\mathrm{hívás}$

**Behelyettesítés:** $N\\mapsto28$, $B_\\mathrm{hívás}\\mapsto87\\ \\mathrm{kbit/s}$

**Számolva:** $28\\cdot87\\approx2436\\ \\mathrm{kbit/s}\\approx2{,}4\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'belefer',
        prompt: 'e) Kiszolgálható-e a forgalom a 10 Mbit/s-os vonalon? (igen/nem)',
        hints: ['Hasonlítsd össze a 2,4 Mbit/s-ot a 10 Mbit/s-mal; kétirányú forgalommal is nézd meg.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: '28 hívás kb. 2,4 Mbit/s irányonként, kétirányú forgalommal is kb. 4,9 Mbit/s: bőven belefér a 10 Mbit/s-ba.' }],
        explain: 'Igen: $2{,}4\\ \\mathrm{Mbit/s}<10\\ \\mathrm{Mbit/s}$, és a két irányt összeadva (kb. 4,9 Mbit/s) is belefér.',
      },
    ],
    summary: `| | érték |
|---|---|
| a) $A$ | 15 Erl |
| b) 6 percnél hosszabb | $e^{-2}=13{,}5\\%$, 100-ból ≈ 13–14 |
| c) $N$ | 28 |
| d) $a$ | ≈ 54% |
| e) VoIP | ≈ 2,4 Mbit/s, belefér |

**Csapda:** a legkisebb elég $N$ kell (28, nem 29); a VoIP-vonalat a **csúcsra** (28 hívás) és fejrészekkel méretezd.`,
  },
  // ==================================================================
  {
    id: 'tk11_05',
    exam: 'TK 11.5',
    topic: 'tk11',
    title: 'Vállalati VoIP G.711-gyel',
    statement: `Vállalati VoIP, G.711-változat: 10 ms-os beszédszegmensekből 80 byte-os adat lesz, egy csomagba két szegmens kerül, a fejrészek összesen 47 byte.

- a) Mekkora a csomagsebesség?
- b) Mekkora a VoIP csatorna bitsebessége?
- c) Milyen hátránnyal járna, ha egy csomagba négy 10 ms-os szegmens kerülne?`,
    source: 'Tankönyv 11. fejezet, 5. feladat · ALL-IN 14. oldal (ai2020_06_02_Q6, Moodle 2020)',
    start: `Rajzold fel egy csomagot: **fej (47 byte) + 2 szegmens (2 × 80 byte)**, és jelöld, mennyi beszédidőt visz.

- Előbb a kodek bitsebessége: egy szegmens bitjei osztva az idejével (byte → bit: ×8).
- a) Egy csomag annyi beszédet visz, ahány szegmens van benne; a csomagsebesség ennek reciproka.
- b) A vonalon a **teljes** csomag (fejjel együtt) megy, csomagsebességgel szorozva.
- c) Gondold végig, mit nyersz és mit vesztesz, ha egy csomagba több szegmens kerül.`,
    steps: [
      {
        id: 'vforras',
        prompt: 'Mekkora a kodek (forrás) bitsebessége?',
        hints: ['Egy 10 ms-os szegmens 80 byte = 640 bit.', '$v_\\text{forrás}=640\\ \\mathrm{bit}/10\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 64, unit: 'kbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'kbit/s' }, msg: 'A 80 **byte**-ot nem váltottad bitre (×8). $80\\cdot8=640$ bit.' },
          { when: { kind: 'number', value: 128, unit: 'kbit/s' }, msg: 'A szegmensek csomagba rendezése nem változtatja a kodek sebességét: egy 10 ms-os szegmens 640 bit, ez 64 kbit/s.' },
        ],
        explain: `**Képlet:** $v_\\text{forrás}=\\dfrac{8\\,l_p}{t_\\text{szegmens}}$

**Behelyettesítés:** $l_p\\mapsto80\\ \\text{byte}$, $t\\mapsto10\\ \\mathrm{ms}$

**Számolva:** $v_\\text{forrás}=640/0{,}01=64\\ \\mathrm{kbit/s}$ (G.711)`,
      },
      {
        id: 'vcs',
        prompt: 'a) Mekkora a csomagsebesség? (csomag/s, csak a számot írd)',
        hints: ['Egy csomag két 10 ms-os szegmenst visz, vagyis 20 ms beszédet.', '$v_\\text{cs}=\\dfrac{v_\\text{forrás}}{8\\,n\\,l_p}=\\dfrac{64\\,000}{8\\cdot2\\cdot80}$'],
        expected: { kind: 'number', value: 50, unit: '1/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [
          { when: { kind: 'number', value: 100, unit: '1/s' }, msg: 'Ez szegmensenként egy csomag lenne (10 ms). Itt egy csomagba **két** szegmens kerül, 20 ms-onként indul egy.' },
          { when: { kind: 'number', value: 400, unit: '1/s' }, msg: 'A byte → bit váltás (×8) kimaradt a nevezőből: $64\\,000/(8\\cdot2\\cdot80)$.' },
        ],
        explain: `**Képlet:** $v_\\text{cs}=\\dfrac{v_\\text{forrás}}{8\\,n\\,l_p}$

**Behelyettesítés:** $v_\\text{forrás}\\mapsto64\\,000\\ \\mathrm{bit/s}$, $n\\mapsto2$, $l_p\\mapsto80\\ \\text{byte}$

**Számolva:** $v_\\text{cs}=64\\,000/1280=50\\ \\text{csomag/s}$ (20 ms-onként egy)`,
      },
      {
        id: 'meret',
        prompt: 'b) Hány byte egy teljes csomag (fejjel együtt)?',
        hints: ['$n\\,l_p+l_\\text{fej}=2\\cdot80+47$'],
        expected: { kind: 'number', value: 207, unit: 'byte', tol: 0.001 },
        placeholder: 'byte',
        mistakes: [
          { when: { kind: 'number', value: 127, unit: 'byte' }, msg: 'Csak egy szegmenst számoltál. A csomagban **kettő** van: $2\\cdot80+47$.' },
          { when: { kind: 'number', value: 160, unit: 'byte' }, msg: 'Ez csak a hasznos teher. A fejrész (47 byte) is minden csomaggal utazik.' },
        ],
        explain: '**Képlet:** $l_\\text{cs}=n\\,l_p+l_\\text{fej}$. **Behelyettesítés:** $2\\cdot80+47$. **Számolva:** $207$ byte $=1656$ bit.',
      },
      {
        id: 'B',
        prompt: 'b) Mekkora a VoIP-csatorna bitsebessége (egy irány)?',
        hints: ['$B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$', '$B=207\\cdot8\\cdot50$'],
        expected: { kind: 'number', value: 82.8, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 10.35, unit: 'kbit/s' }, msg: 'Byte/s-ot kaptál ($207\\cdot50$). Bitre váltáshoz még ×8.' },
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez csak a kodek. A fejrészek is helyet foglalnak a vonalon.' },
          { when: { kind: 'number', value: 0.05, unit: 'kbit/s' }, msg: 'Az 50 a **csomag**sebesség (csomag/s), nem bit/s. Egy javított dolgozatban ez a mértékegység-tévesztés 0 pontot ért.' },
        ],
        explain: `**Képlet:** $B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$

**Behelyettesítés:** $n\\,l_p+l_\\text{fej}\\mapsto207\\ \\text{byte}$, $v_\\text{cs}\\mapsto50\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B=1656\\cdot50=82\\,800\\ \\mathrm{bit/s}=82{,}8\\ \\mathrm{kbit/s}$

A fejrészek kb. 29%-kal növelik a 64 kbit/s-ot.`,
      },
      {
        id: 'B4',
        prompt: 'c) Mekkora lenne a bitsebesség, ha négy szegmens kerülne egy csomagba?',
        hints: ['Négy szegmens: 40 ms beszéd csomagonként, tehát 25 csomag/s.', '$B=(4\\cdot80+47)\\cdot8\\cdot25$'],
        expected: { kind: 'number', value: 73.4, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 146.8, unit: 'kbit/s' }, msg: 'A csomagsebességet 50-nek hagytad. Négy szegmenssel csak 40 ms-onként indul csomag: 25 csomag/s.' },
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez csak a kodek. Négy szegmens mellé is jár egy 47 byte-os fej: $(320+47)\\cdot8\\cdot25$.' },
        ],
        explain: `**Képlet:** $B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$, $v_\\text{cs}=25\\ \\tfrac1{\\mathrm s}$

**Behelyettesítés:** $n\\mapsto4$, $l_p\\mapsto80$, $l_\\text{fej}\\mapsto47\\ \\text{byte}$

**Számolva:** $B=367\\cdot8\\cdot25=73{,}4\\ \\mathrm{kbit/s}$

A nyereség csak kb. 9 kbit/s.`,
      },
      {
        id: 'hatrany',
        prompt: 'c) Mi a négy szegmens hátránya?',
        hints: ['Mikor indulhat el egy csomag? Mi történik, ha elveszik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '40 ms csomagolási késés, és egy elveszett csomag 40 ms kiesés', correct: true },
            { text: 'Nő a sávigény, mert a nagyobb csomag több bitet visz', why: 'Fordítva: kevesebb fejrész jut ugyanannyi beszédre, a sávigény csökken (82,8 → 73,4 kbit/s).' },
            { text: 'Több fejrész jut a beszédre, ezért romlik a hatékonyság', why: 'Négy szegmenssel csomagonként csak egy fej megy, a fejrész aránya csökken.' },
            { text: 'Nincs hátránya, csak előnye', why: 'Van: a csomag csak mind a négy szegmens összegyűlése után indulhat (40 ms), és egy vesztés több beszédet visz el.' },
          ],
        },
        explain: 'A sávnyereség kicsi (73,4 vs 82,8 kbit/s), a csomagolási késleltetés viszont kétszeres (40 ms), és egy elveszett csomag 40 ms beszédet visz el.',
      },
    ],
    summary: `| | érték |
|---|---|
| kodek | 64 kbit/s |
| a) $v_\\text{cs}$ | 50 csomag/s |
| b) $B$ | 82,8 kbit/s |
| c) négy szegmenssel | 25 csomag/s, 73,4 kbit/s, de 40 ms csomagolási késés |

**Csapda:** byte ↔ bit (×8), a fejrész kihagyása, és a csomag/s ≠ bit/s.`,
  },
  // ==================================================================
  {
    id: 'tk11_06',
    exam: 'TK 11.6',
    topic: 'tk11',
    title: 'IP feletti média, fair queuing, WFQ',
    statement: `IP feletti média-szolgáltatások (VoIP, IPTV).

- a) Az IP „best effort” átvitelt valósít meg. Soroljon fel legalább két dolgot, ami miatt ez megnehezíti a multimédia-szolgáltatásokat!
- b) Az RTP UDP felett halad, ami nem garantálja a csomagvesztés elkerülését. Miért nem érdemes TCP-re áttérni?
- c) Mire használják az IGMP-t?
- d) Mi a „fair queuing” előnye a szigorú prioritáskezeléssel szemben? Mi a WFQ előnye a fair queuinggal szemben?`,
    source: 'Tankönyv 11. fejezet, 6. feladat · ALL-IN 28–29., 74. oldal (ai2016_06_07_5, ai2014_01_07_7)',
    start: `Elméleti beugró, négy rövid kérdés. Mindegyiknél a **valós idejű** média szemszögéből gondolkodj: a beszédnek/képnek időben kell megérkeznie, egy kis vesztés elviselhető, a késés nem.

- a) Mit **nem** garantál az IP?
- b) Mit csinál a TCP egy elveszett csomaggal, és az mikor ér oda?
- c) Az IPTV egy forrásból sok nézőnek megy: hogyan jelzi a néző, mit kér?
- d) Ütemezés: mi történik a gyenge folyamokkal szigorú prioritásnál?`,
    steps: [
      {
        id: 'best_effort',
        prompt: 'a) Melyik pár a best effort IP két, a médiát nehezítő tulajdonsága?',
        hints: ['A best effort azt jelenti: nincs garancia sem időre, sem kézbesítésre.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Változó késleltetés (jitter) és csomagvesztés', correct: true },
            { text: 'A DF és az MLR értéke túl nagy', why: 'A DF (Delay Factor) és MLR (Media Loss Rate) az IPTV-minőség **mérőszámai**, nem az okok. A gyűjtemény is ezt írta, tévesen.' },
            { text: 'Túl nagy fejrész és kevés IP-cím', why: 'A fejrész valóban többlet, de ez nem a best effort jellegből fakad; a média gondja a késés-ingadozás és a vesztés.' },
            { text: 'Titkosítás hiánya és lassú útválasztás', why: 'Ezek nem a best effort lényegei. A best effort: nincs garantált késleltetés, sávszélesség és kézbesítés.' },
          ],
        },
        explain: 'Best effort IP: változó késleltetés (jitter), csomagvesztés, sorrendcsere, garantált sávszélesség nélkül. A valós idejű média mindegyikre érzékeny.',
      },
      {
        id: 'tcp',
        prompt: 'b) Miért nem érdemes az RTP-t TCP fölé tenni?',
        hints: ['Mit csinál a TCP, ha egy csomag elveszik, és mikor ér oda az újraküldött?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az újraküldött csomag a lejátszáshoz már későn érkezik', correct: true },
            { text: 'A TCP nem tud sorszámot és időbélyeget adni', why: 'A TCP-ben van sorszám; a gond az, hogy a vesztést újraküldéssel javítja, ami valós idejű médiánál túl lassú.' },
            { text: 'A TCP fejrésze túl kicsi a médiához', why: 'A fejméret nem ok. A baj az újraküldés okozta késés és a torlódásvezérlés.' },
            { text: 'A TCP csak multicastot tud', why: 'Épp fordítva: a TCP kapcsolatorientált, csak pont-pont (unicast) működik.' },
          ],
        },
        explain: 'A TCP az elveszett csomagot újraküldi, ami a lejátszásnál már késő, és a torlódásvezérlése visszafogja a sebességet. Az RTP (UDP felett) inkább eldobja a késő csomagot, és időbélyeget, sorszámot ad.',
      },
      {
        id: 'igmp',
        prompt: 'c) Milyen típusú (egy forrás → csoport) forgalom csoporttagságát kezeli az IGMP? (egy szó)',
        hints: ['IPTV: egy csatornát sok néző kér egyszerre, a router csak oda küldi, ahol van feliratkozó.'],
        expected: { kind: 'term', accept: ['multicast', 'multicast csoporttagság', 'többesküldés', 'csoportos adás'] },
        mistakes: [
          { when: { kind: 'term', accept: ['unicast'] }, msg: 'Unicast egy-egy kapcsolat, ahhoz nem kell csoporttagság. Az IGMP a **csoportos** (multicast) forgalomhoz kell.' },
          { when: { kind: 'term', accept: ['broadcast'] }, msg: 'A broadcast mindenkinek megy, ott nincs mit kérni. Az IGMP-vel a vevő egy **csoporthoz** (multicast) jelentkezik.' },
        ],
        explain: 'Az IGMP a **multicast** csoporttagság kezelése: a vevő ezzel jelzi a routernek, melyik csoport (pl. IPTV-csatorna) forgalmát kéri.',
      },
      {
        id: 'fq',
        prompt: 'd) Mi a fair queuing előnye a szigorú prioritáskezeléssel szemben?',
        hints: ['Szigorú prioritásnál mi jut az alacsony prioritású sornak, ha a magas sosem ürül ki?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs kiéheztetés: minden folyam sorra kerül', correct: true },
            { text: 'A magas prioritású folyam mindig elsőként megy', why: 'Ez a szigorú prioritás tulajdonsága, és épp ez vezethet kiéheztetéshez.' },
            { text: 'Kevesebb sort kell kezelni', why: 'Fordítva: fair queuingnál folyamonként külön sor van.' },
            { text: 'Súlyok szerint osztja el a sávot', why: 'Ez a WFQ (súlyozott) többlete; a sima fair queuing egyenlően osztja.' },
          ],
        },
        explain: 'Fair queuing: folyamonként külön sor, körbejárva kiszolgálva, így egyik folyam sem éheztetheti ki a többit.',
      },
      {
        id: 'wfq',
        prompt: 'd) Mi a WFQ előnye a fair queuinggal szemben?',
        hints: ['A W a „weighted”, súlyozott szóból jön.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Súlyuk arányában kapnak sávot, garantált minimummal', correct: true },
            { text: 'Teljesen kiküszöböli a csomagvesztést', why: 'Ütemezéssel a vesztés csökkenthető, de nem szűnik meg; a WFQ a sávszélesség elosztásáról szól.' },
            { text: 'Minden folyam pontosan egyenlő sávot kap', why: 'Ez a sima fair queuing. A WFQ súlyokkal tud **különbséget** tenni.' },
            { text: 'A legfontosabb folyam az összes sávot megkapja', why: 'Ez a szigorú prioritás. WFQ-nál mindenki megkapja a súlyának megfelelő részt.' },
          ],
        },
        explain: 'WFQ: ugyanaz, mint a fair queuing, de súlyokkal: a fontosabb folyam (pl. hang) nagyobb részt kap, mégis mindenkinek marad garantált minimum.',
      },
    ],
    summary: `- a) jitter, csomagvesztés (sorrendcsere, nincs garantált sáv)
- b) a TCP újraküldése a lejátszáshoz túl késő, a torlódásvezérlés lassít
- c) IGMP: multicast csoporttagság (IPTV-csatorna kérése)
- d) FQ: nincs kiéheztetés; WFQ: súlyozott, arányos részesedés garantált minimummal

**Csapda:** a DF és az MLR mérőszámok, nem okok.`,
  },
  // ==================================================================
  {
    id: 'tk11_07',
    exam: 'TK 11.7',
    topic: 'tk11',
    title: '16 kbit/s-os kodek, 20 byte-os szegmens, 66 byte fej',
    statement: `Egy VoIP-hívásban 16 kbit/s-os kodeket használunk, csomagonként egy $l_p=20$ byte-os beszédszegmens van, a csomagfejrészek összesen 66 byte-ot tesznek ki.

- a) Mekkora a csomagsebesség?
- b) Mekkora a hívásonkénti sávszélesség?
- c) Mi korlátozza, hogy egy csomagba több szegmenst tegyünk?`,
    source: 'Tankönyv 11. fejezet, 7. feladat · 5-ösöm 29. oldal (5o_29_2)',
    start: `Egy csomag: **66 byte fej + 20 byte beszéd**. A kodek másodpercenként 16 000 bitet termel.

- a) Hány bitet visz egy csomag hasznos része? Ebből a kodek sebességével jön a csomagsebesség.
- b) A vonalon a teljes csomag megy, fejjel együtt.
- c) Mit kell kivárni, mielőtt egy több szegmenses csomag elindulhat?`,
    steps: [
      {
        id: 'bit',
        prompt: 'a) Hány bit beszédet visz egy csomag?',
        hints: ['Egy szegmens van benne, 20 byte.'],
        expected: { kind: 'number', value: 160, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'bit' }, msg: 'A 20 **byte**. Bitben: $20\\cdot8$.' }],
        explain: '$n\\,l_p\\cdot8=1\\cdot20\\cdot8=160\\ \\mathrm{bit}$.',
      },
      {
        id: 'vcs',
        prompt: 'a) Mekkora a csomagsebesség? (csomag/s, csak a számot írd)',
        hints: ['$v_\\text{cs}=\\dfrac{v_\\text{forrás}}{8\\,n\\,l_p}$', '$16\\,000/160$'],
        expected: { kind: 'number', value: 100, unit: '1/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [
          { when: { kind: 'number', value: 800, unit: '1/s' }, msg: 'A byte → bit váltás kimaradt: $16\\,000/(8\\cdot20)$, nem $16\\,000/20$.' },
          { when: { kind: 'number', value: 242.4, unit: '1/s' }, msg: 'A fejrészt is beleszámoltad a nevezőbe. A csomagsebességet a **hasznos** teher határozza meg: a kodek bitjei csak a szegmensbe kerülnek.' },
        ],
        explain: `**Képlet:** $v_\\text{cs}=\\dfrac{v_\\text{forrás}}{8\\,n\\,l_p}$

**Behelyettesítés:** $v_\\text{forrás}\\mapsto16\\,000\\ \\mathrm{bit/s}$, $n\\mapsto1$, $l_p\\mapsto20\\ \\text{byte}$

**Számolva:** $v_\\text{cs}=16\\,000/160=100\\ \\text{csomag/s}$`,
      },
      {
        id: 'tsz',
        prompt: 'a) Mennyi beszédet tartalmaz egy szegmens?',
        hints: ['$160\\ \\mathrm{bit}/16\\,000\\ \\mathrm{bit/s}$'],
        expected: { kind: 'number', value: 10, unit: 'ms', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1.25, unit: 'ms' }, msg: 'Byte-tal osztottál ($20/16\\,000$ s). Bitben: $160/16\\,000$ s.' }],
        explain: '$t=160/16\\,000\\ \\mathrm{s}=10\\ \\mathrm{ms}$: 10 ms-onként indul egy csomag, ami épp 100 csomag/s.',
      },
      {
        id: 'B',
        prompt: 'b) Mekkora a hívásonkénti sávszélesség (egy irány)?',
        hints: ['Egy csomag $20+66=86$ byte.', '$B=86\\cdot8\\cdot100$'],
        expected: { kind: 'number', value: 68.8, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 8.6, unit: 'kbit/s' }, msg: 'Byte/s-ot kaptál. Bitre váltáshoz ×8.' },
          { when: { kind: 'number', value: 16, unit: 'kbit/s' }, msg: 'Ez a kodek sebessége. A 66 byte-os fej minden csomaggal utazik, a vonalon ez is megjelenik.' },
          { when: { kind: 'number', value: 52.8, unit: 'kbit/s' }, msg: 'Ez csak a fejrészek forgalma ($66\\cdot8\\cdot100$). A beszédszegmens is kell: $86$ byte csomagonként.' },
        ],
        explain: `**Képlet:** $B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$

**Behelyettesítés:** $n\\,l_p+l_\\text{fej}\\mapsto86\\ \\text{byte}$, $v_\\text{cs}\\mapsto100\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B=688\\cdot100=68\\,800\\ \\mathrm{bit/s}=68{,}8\\ \\mathrm{kbit/s}$

Ez a 16 kbit/s több mint négyszerese: kis szegmensnél a fejrész dominál.`,
      },
      {
        id: 'korlat',
        prompt: 'c) Mi korlátozza, hogy egy csomagba több szegmenst tegyünk?',
        hints: ['A csomag csak akkor indulhat, ha minden szegmense elkészült.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A késleltetés: minden szegmens +10 ms csomagolási idő', correct: true },
            { text: 'A sávszélesség: több szegmens több fejrészt jelent', why: 'Fordítva: több szegmenssel csomagonként csak egy fej megy, a sávigény **csökken**.' },
            { text: 'A kodek: 16 kbit/s fölött nem tud csomagolni', why: 'A kodek sebessége nem függ a csomagolástól. A korlát az összevárás okozta késés.' },
            { text: 'Az IP-csomag legnagyobb mérete (1500 byte)', why: 'Néhány 20 byte-os szegmens messze van az 1500 byte-tól; a beszédnél a késés korlátoz előbb.' },
          ],
        },
        explain: 'Több szegmenssel kevesebb fej jut a beszédre, de minden újabb szegmens 10 ms-mal növeli a késleltetést, és egy elveszett csomag több beszédet visz el. A teljes egyirányú késleltetésnek kb. 150 ms alatt kell maradnia.',
      },
    ],
    summary: `| | érték |
|---|---|
| a) $v_\\text{cs}$ | 100 csomag/s (10 ms-onként) |
| b) $B$ | 68,8 kbit/s |
| c) korlát | késleltetés (≈150 ms egyirányú), csomagvesztés hatása |

**Csapda:** a csomagsebességhez csak a hasznos teher kell, a sávszélességhez a fej is.`,
  },
  // ==================================================================
  {
    id: 'tk11_08',
    exam: 'TK 11.8',
    topic: 'tk11',
    title: '10 byte, 5 ms, 47 byte fej: egy és két szegmens',
    statement: `Telephelyi VoIP: egy beszédszegmens 10 byte, időtartama 5 ms. A kódolási és csomagolási idő (adóoldal), valamint a kicsomagolási és dekódolási idő (vevőoldal) szegmensenként 4 ms. A fejrészek 47 byte többletet adnak. A vevőoldali sorban állási késleltetés legfeljebb 10 ms.

- a) Mekkora a forrássebesség?
- b) Egy szegmens kerül egy csomagba: mekkora a csomagsebesség és a sávszélesség?
- c) Két szegmens kerül egy csomagba: mekkora a csomagsebesség és a sávszélesség?`,
    source: 'Tankönyv 11. fejezet, 8. feladat · 5-ösöm 29. oldal (5o_29_3)',
    start: `Egy szegmens: **10 byte, 5 ms beszéd**. Ebből a forrássebesség rögtön adódik.

- b) $n=1$: 5 ms-onként indul egy $10+47$ byte-os csomag.
- c) $n=2$: 10 ms-onként indul egy $2\\cdot10+47$ byte-os csomag.
- Hasonlítsd össze a két esetet: mit nyersz a sávon, és mibe kerül ez késleltetésben?
- A 4 ms-os és a 10 ms-os késleltetési adat a sávszélességhez nem kell.`,
    steps: [
      {
        id: 'vf',
        prompt: 'a) Mekkora a forrássebesség?',
        hints: ['10 byte = 80 bit, 5 ms alatt.', '$80\\ \\mathrm{bit}/5\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 16, unit: 'kbit/s', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'A 10 **byte**-ot nem váltottad bitre. $10\\cdot8=80$ bit.' }],
        explain: '**Képlet:** $v_\\text{forrás}=8\\,l_p/t$. **Behelyettesítés:** $l_p\\mapsto10\\ \\text{byte}$, $t\\mapsto5\\ \\mathrm{ms}$. **Számolva:** $80/0{,}005=16\\ \\mathrm{kbit/s}$.',
      },
      {
        id: 'vcs1',
        prompt: 'b) $n=1$: mekkora a csomagsebesség? (csomag/s)',
        hints: ['5 ms-onként indul egy csomag.'],
        expected: { kind: 'number', value: 200, unit: '1/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [{ when: { kind: 'number', value: 100, unit: '1/s' }, msg: 'Ez a két szegmenses eset (10 ms). Egy szegmenssel 5 ms-onként megy csomag: $1/5\\ \\mathrm{ms}$.' }],
        explain: '$v_\\text{cs}=\\dfrac{v_\\text{forrás}}{8\\,n\\,l_p}=\\dfrac{16\\,000}{80}=200\\ \\text{csomag/s}$, azaz $1/5\\ \\mathrm{ms}$.',
      },
      {
        id: 'B1',
        prompt: 'b) $n=1$: mekkora a sávszélesség?',
        hints: ['Csomagméret: $10+47=57$ byte.', '$B=57\\cdot8\\cdot200$'],
        expected: { kind: 'number', value: 91.2, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 11.4, unit: 'kbit/s' }, msg: 'Byte/s-ot kaptál. Még ×8.' },
          { when: { kind: 'number', value: 16, unit: 'kbit/s' }, msg: 'Ez csak a kodek; a 47 byte-os fej minden csomaggal utazik.' },
        ],
        explain: `**Képlet:** $B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$

**Behelyettesítés:** $n\\,l_p+l_\\text{fej}\\mapsto57\\ \\text{byte}$, $v_\\text{cs}\\mapsto200\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B=456\\cdot200=91{,}2\\ \\mathrm{kbit/s}$

A 16 kbit/s-os beszédhez több mint ötszörös sáv kell.`,
      },
      {
        id: 'vcs2',
        prompt: 'c) $n=2$: mekkora a csomagsebesség? (csomag/s)',
        hints: ['Egy csomag most 10 ms beszédet visz.'],
        expected: { kind: 'number', value: 100, unit: '1/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [{ when: { kind: 'number', value: 400, unit: '1/s' }, msg: 'Fordítva: két szegmenssel **ritkábban** indul csomag (10 ms-onként), nem sűrűbben.' }],
        explain: '$v_\\text{cs}=\\dfrac{16\\,000}{8\\cdot2\\cdot10}=100\\ \\text{csomag/s}$.',
      },
      {
        id: 'B2',
        prompt: 'c) $n=2$: mekkora a sávszélesség?',
        hints: ['Csomagméret: $2\\cdot10+47=67$ byte.', '$B=67\\cdot8\\cdot100$'],
        expected: { kind: 'number', value: 53.6, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 107.2, unit: 'kbit/s' }, msg: 'A csomagsebességet 200-nak hagytad. Két szegmenssel 100 csomag/s.' },
          { when: { kind: 'number', value: 45.6, unit: 'kbit/s' }, msg: 'A csomagba két szegmens kerül: $2\\cdot10+47=67$ byte, nem 57.' },
        ],
        explain: `**Képlet:** $B=8\\,(n\\,l_p+l_\\text{fej})\\cdot v_\\text{cs}$

**Behelyettesítés:** $n\\,l_p+l_\\text{fej}\\mapsto67\\ \\text{byte}$, $v_\\text{cs}\\mapsto100\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B=536\\cdot100=53{,}6\\ \\mathrm{kbit/s}$`,
      },
      {
        id: 'ar',
        prompt: 'Mi az ára a két szegmenses csomagolás sávnyereségének (91,2 → 53,6 kbit/s)?',
        hints: ['Mikor indulhat a két szegmenses csomag?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '5 ms-mal nagyobb késleltetés (a 2. szegmenst ki kell várni)', correct: true },
            { text: 'Kétszer annyi fejrész kell csomagonként', why: 'A fej csomagonként egyszer megy, ezért lett kisebb a sávigény.' },
            { text: 'A kodek sebessége a felére csökken', why: 'A kodek 16 kbit/s marad; csak a csomagolás változik.' },
            { text: 'A vevőoldali sorban állás 10 ms-ról 20 ms-ra nő', why: 'A sorban állás korlátja adott (10 ms); a többlet az összevárásból jön.' },
          ],
        },
        explain: 'A csomag csak a második szegmens elkészülte után indulhat: +5 ms késés. Egy elveszett csomag is 10 ms beszédet visz el.',
      },
    ],
    summary: `| | $n=1$ | $n=2$ |
|---|---|---|
| $v_\\text{cs}$ | 200 csomag/s | 100 csomag/s |
| csomagméret | 57 byte | 67 byte |
| $B$ | 91,2 kbit/s | 53,6 kbit/s |

Forrássebesség: 16 kbit/s. **Csapda:** kis szegmensnél a fej dominál, ezért a második szegmens majdnem felezi a sávigényt, cserébe 5 ms-mal nő a késés.`,
  },
  // ==================================================================
  {
    id: 'tk11_09',
    exam: 'TK 11.9',
    topic: 'tk11',
    title: 'Ügyfélszolgálat 21 munkatárssal, visszahívással',
    statement: `Egy nagy közüzemi szolgáltatónak 990 ezer ügyfele van. Az ügyfélszolgálaton egyszerre 21 munkatárs dolgozik, a nem várakoztatott hívásokat a legforgalmasabb időszakban 0,1%-os blokkolással tudják kiszolgálni. A forgalom az Erlang-B táblázatból olvasható le.

- a) Mekkora a hívásintenzitás a legforgalmasabb időszakban, ha az átlagos tartási idő 200 s?
- b) Hányszor fordul egy ügyfél évente az ügyfélszolgálathoz, ha ezt az intenzitást a teljes időre feltételezzük?
- c) Mekkora a munkatársak átlagos foglaltsága?
- d) Hármat elbocsátanak, a maradék 18-ból 17 fogadja a hívásokat, a 18. pedig kizárólag azokat hívja vissza, akiket a többiek a blokkolás miatt nem tudtak kiszolgálni. Mekkora lesz az ő foglaltsága?`,
    source: 'Tankönyv 11. fejezet, 9. feladat · 5-ösöm 30. oldal (5o_30_1)',
    start: `A munkatársak a kiszolgálók, a hívó nem vár: **Erlang-B**. (Hasonló a 2009/4 elővizsga, de más számokkal és más d) résszel.)

- a) Előbb a táblázatból azt az $A$-t keresed, amelynél 21 kiszolgálóval a blokkolás 0,1%; majd $\\lambda=A/h$.
- b) Ezt az intenzitást egy egész évre szorzod, és elosztod az ügyfelek számával.
- c) Foglaltság: lebonyolított forgalom / munkatársak.
- d) Ugyanaz a forgalom, de csak 17 kiszolgáló: nő a blokkolás. A blokkolt hívások forgalma jut a visszahívóra.`,
    steps: [
      {
        id: 'A',
        prompt: `a) Mekkora a felajánlott forgalom? Erlang-B, $N=21$:

- $A=10{,}0$ Erl: $P_b=0{,}089\\%$
- $A=10{,}1$ Erl: $P_b=0{,}099\\%$
- $A=10{,}2$ Erl: $P_b=0{,}110\\%$`,
        hints: ['Azt a legnagyobb $A$-t keresd, amelynél $P_b$ még 0,1%.'],
        expected: { kind: 'number', value: 10.1, unit: 'Erl', tol: 0.012 },
        mistakes: [
          { when: { kind: 'number', value: 21, unit: 'Erl' }, msg: 'A 21 a kiszolgálók száma. 0,1%-os blokkoláshoz a forgalom jóval kisebb kell legyen.' },
          { when: { kind: 'number', value: 0.021, unit: 'Erl' }, msg: 'Ez $N\\cdot P_b$, ennek nincs értelme. Olvasd ki a táblázatból: melyik $A$-nál lesz $P_b(A;21)=0{,}1\\%$?' },
        ],
        explain: '$P_b(A;21)=0{,}001\\Rightarrow A\\approx10{,}1\\ \\mathrm{Erl}$ (a grafikonról kb. 10 Erl is elfogadható).',
      },
      {
        id: 'lambda',
        prompt: 'a) Mekkora a hívásintenzitás? (hívás/s)',
        hints: ['$\\lambda=A/h$', '$10{,}1/200\\ \\mathrm{s}$'],
        expected: { kind: 'number', value: 0.0505, unit: 'hívás/s', tol: 0.015 },
        placeholder: 'hívás/s',
        mistakes: [
          { when: { kind: 'number', value: 2020, unit: 'hívás/s' }, msg: 'Szoroztál: $A=\\lambda h$-ból $\\lambda=A/h$, osztani kell.' },
          { when: { kind: 'number', value: 3.03, unit: 'hívás/s' }, msg: 'Ez hívás/**perc** (a 200 s-ot percre váltottad). Vagy írd mögé, hogy /perc, vagy számolj másodpercben.' },
        ],
        explain: `**Képlet:** $\\lambda=A/h$

**Behelyettesítés:** $A\\mapsto10{,}1\\ \\mathrm{Erl}$, $h\\mapsto200\\ \\mathrm{s}$

**Számolva:** $\\lambda=0{,}0505\\ \\tfrac1{\\mathrm s}\\approx182\\ \\text{hívás/óra}$`,
      },
      {
        id: 'evi',
        prompt: 'b) Hányszor hív egy ügyfél évente? (hívás/ügyfél/év, csak a számot írd)',
        hints: ['Egy év másodpercben: $3600\\cdot24\\cdot365$.', '$\\dfrac{0{,}0505\\cdot3600\\cdot24\\cdot365}{990\\,000}$'],
        expected: { kind: 'number', value: 1.61, unit: '', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 0.0044, unit: '' }, msg: 'Ez a **napi** érték ügyfelenként. Egy évre még ×365.' },
          { when: { kind: 'number', value: 1590000, unit: '' }, msg: 'Ez az összes éves hívás. Egy ügyfélre: osztva 990 000-rel.' },
        ],
        explain: `**Képlet:** $\\dfrac{\\lambda\\cdot T_\\text{év}}{\\text{ügyfélszám}}$

**Behelyettesítés:** $\\lambda\\mapsto0{,}0505\\ \\tfrac1{\\mathrm s}$, $T_\\text{év}\\mapsto3{,}154\\cdot10^7\\ \\mathrm s$, ügyfél $\\mapsto990\\,000$

**Számolva:** $\\dfrac{1{,}59\\cdot10^6}{990\\,000}\\approx1{,}6$ hívás/ügyfél/év`,
      },
      {
        id: 'a',
        prompt: 'c) Mekkora egy munkatárs átlagos foglaltsága?',
        hints: ['$a=A(1-P_b)/N$', '$\\dfrac{10{,}1\\cdot0{,}999}{21}$'],
        expected: { kind: 'number', value: 0.48, unit: '', tol: 0.015 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.52, unit: '' }, msg: 'Ez $1-a$, a szabad idő aránya.' },
          { when: { kind: 'number', value: 2.08, unit: '' }, msg: 'Ez $N/A$, fordítva osztottál.' },
        ],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A\\mapsto10{,}1$, $P_b\\mapsto0{,}001$, $N\\mapsto21$

**Számolva:** $a=0{,}48\\approx48\\%$`,
      },
      {
        id: 'Pb17',
        prompt: `d) Mekkora a blokkolás, ha csak 17 munkatárs fogadja a hívásokat? Erlang-B, $A=10{,}1$ Erl:

- $N=16$: $P_b=2{,}37\\%$
- $N=17$: $P_b=1{,}39\\%$
- $N=18$: $P_b=0{,}77\\%$`,
        hints: ['A felajánlott forgalom nem változik, csak a kiszolgálók száma.'],
        expected: { kind: 'number', value: 0.0139, unit: '', tol: 0.02 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.001, unit: '' }, msg: 'A 0,1% a 21 munkatárs blokkolása volt. Kevesebb kiszolgálóval a blokkolás nő.' },
          { when: { kind: 'number', value: 0.0077, unit: '' }, msg: 'Ez 18 kiszolgálóval lenne. A hívásokat csak 17 fogadja, a 18. csak visszahív.' },
        ],
        explain: '$P_b(10{,}1;17)\\approx1{,}4\\%$ (a grafikonról kb. 1%).',
      },
      {
        id: 'vissza',
        prompt: 'd) Mekkora a visszahívó munkatárs foglaltsága, ha egy visszahívás is átlagosan 200 s?',
        hints: ['A blokkolt hívások intenzitása $\\lambda P_b$, ezt szorozd a tartási idővel.', '$0{,}0505\\cdot0{,}014\\cdot200$'],
        expected: { kind: 'number', value: 0.141, unit: '', tol: 0.03 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.000707, unit: '' }, msg: 'Ez csak a blokkolt hívások intenzitása ($\\lambda P_b$, 1/s). Forgalom (foglaltság) lesz belőle, ha a 200 s-os tartási idővel szorzod.' },
          { when: { kind: 'number', value: 0.594, unit: '' }, msg: 'Ez a teljes forgalom egy fogadó munkatársra jutó része ($10{,}1/17$). A visszahívó csak a **blokkolt** hívásokkal foglalkozik.' },
        ],
        explain: `**Képlet:** $a_{18}=\\lambda P_b h=A\\,P_b$

**Behelyettesítés:** $\\lambda\\mapsto0{,}0505\\ \\tfrac1{\\mathrm s}$, $P_b\\mapsto0{,}014$, $h\\mapsto200\\ \\mathrm s$

**Számolva:** $a_{18}=0{,}14\\ \\mathrm{Erl}\\approx14\\%$

A visszahívó idejének csak kb. hetedrészében dolgozik (feltéve, hogy a visszahívás is 200 s).`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $A$, $\\lambda$ | 10,1 Erl, 0,0505 1/s (≈ 182 hívás/óra) |
| b) | ≈ 1,6 hívás/ügyfél/év |
| c) $a$ | ≈ 48% |
| d) $P_b(17)$, visszahívó | 1,4%, ≈ 14% |

**Csapda:** $\\lambda=A/h$ (osztás), és a d)-ben a visszahívó forgalma a **blokkolt** rész, $A\\,P_b$.`,
  },
  // ==================================================================
  {
    id: 'tk11_11',
    exam: 'TK 11.11',
    topic: 'tk11',
    title: 'VoIP sávszélesség G.723.1 kodekkel',
    statement: `VoIP-átviteli megvalósításunkhoz a G.723.1 kodek 5.3kbps bitsebességű változatát (ACELP, Algebraic Code Excited Linear Prediction) használjuk. Ennél a kodeknél:

- egy beszédszegmens mérete: $l_{sz}=20$ byte
- egy csomagba egy beszédszegmenst csomagolunk
- átvitel során használt csomagfejrészek önmagukban (a beszédszegmensek nélkül) 47 byte-ot tesznek ki

Kérdések:

- a) Mennyi a beszéd csomagsebessége?
- b) Mennyi a hívásonkénti sávszélesség?`,
    source: 'Tankönyv 11. fejezet, 11. feladat · 2021. május 10-i gyakorlat, 1. feladat',
    start: `Egy csomag: **47 byte fej + 20 byte szegmens**. A kodek 5300 bit/s-ot termel.

- a) Egy csomag hasznos része hány bit? A kodek sebességét ezzel osztva kapod a csomagsebességet.
- b) A teljes csomag bitjei szorozva a csomagsebességgel.

Számolj a megadott 5,3 kbit/s-mal.`,
    steps: [
      {
        id: 'vcs_kepl',
        prompt: 'a) Írd fel a csomagsebességet a kodek bitsebességével (`v_f`), a szegmenshosszal byte-ban (`l_sz`) és a csomagonkénti szegmensszámmal ($n$)!',
        hints: ['Egy csomag hasznos része $n\\,l_{sz}$ byte, azaz $8\\,n\\,l_{sz}$ bit.'],
        expected: { kind: 'formula', expr: 'v_f/(8*n*l_sz)', vars: { v_f: [1000, 64000], n: [1, 4], l_sz: [10, 100] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'v_f/(n*l_sz)', vars: { v_f: [1000, 64000], n: [1, 4], l_sz: [10, 100] } }, msg: 'Hiányzik a byte → bit váltás (8-as szorzó a nevezőben).' },
          { when: { kind: 'formula', expr: 'v_f/(8*n*l_sz+8*47)', vars: { v_f: [1000, 64000], n: [1, 4], l_sz: [10, 100] } }, msg: 'A fejrész nem kerül a nevezőbe: a kodek bitjei csak a szegmensekbe mennek.' },
        ],
        explain: '$v_{cs}=\\dfrac{v_f}{8\\,n\\,l_{sz}}$: a kodek másodpercenkénti bitjei osztva egy csomag hasznos bitjeivel.',
      },
      {
        id: 'vcs',
        prompt: 'a) Mennyi a csomagsebesség? (csomag/s, csak a számot írd)',
        hints: ['$v_{cs}=\\dfrac{5300}{1\\cdot20\\cdot8}$'],
        expected: { kind: 'number', value: 33.125, unit: '1/s', tol: 0.003 },
        placeholder: 'csomag/s',
        mistakes: [
          { when: { kind: 'number', value: 265, unit: '1/s' }, msg: 'Byte-tal osztottál: $5300/20$. Még 8-cal osztani kell.' },
          { when: { kind: 'number', value: 33.33, unit: '1/s' }, msg: 'Ez a kodek valódi 30 ms-os keretéből jönne. A feladat a kerekített 5,3 kbit/s-ot adja meg: azzal $5300/160=33{,}125$.' },
        ],
        explain: `**Képlet:** $v_{cs}=\\dfrac{v_f}{8\\,n\\,l_{sz}}$

**Behelyettesítés:** $v_f\\mapsto5300\\ \\mathrm{bit/s}$, $n\\mapsto1$, $l_{sz}\\mapsto20\\ \\text{byte}$

**Számolva:** $v_{cs}=5300/160=33{,}125\\ \\text{csomag/s}$`,
      },
      {
        id: 'meret',
        prompt: 'b) Hány byte egy teljes csomag?',
        hints: ['$20+47$'],
        expected: { kind: 'number', value: 67, unit: 'byte', tol: 0.001 },
        placeholder: 'byte',
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'byte' }, msg: 'Ez csak a szegmens. A 47 byte-os fej is minden csomaggal megy.' }],
        explain: '$l_{sz}+l_f=20+47=67$ byte $=536$ bit.',
      },
      {
        id: 'B',
        prompt: 'b) Mennyi a hívásonkénti sávszélesség (egy irány)?',
        hints: ['$B_c=(l_{sz}+l_f)\\cdot8\\cdot v_{cs}$', '$67\\cdot8\\cdot33{,}125$'],
        expected: { kind: 'number', value: 17.755, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 5.3, unit: 'kbit/s' }, msg: 'Ez csak a kodek. A fejrész csomagonként 47 byte többlet.' },
          { when: { kind: 'number', value: 2.219, unit: 'kbit/s' }, msg: 'Byte/s-ot kaptál. Bitre váltáshoz ×8.' },
          { when: { kind: 'number', value: 12.455, unit: 'kbit/s' }, msg: 'Ez csak a fejrészek forgalma ($47\\cdot8\\cdot33{,}125$). Add hozzá a szegmenst is: 67 byte csomagonként.' },
        ],
        explain: `**Képlet:** $B_c=8\\,(n\\,l_{sz}+l_f)\\cdot v_{cs}$

**Behelyettesítés:** $n\\,l_{sz}+l_f\\mapsto67\\ \\text{byte}$, $v_{cs}\\mapsto33{,}125\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B_c=536\\cdot33{,}125=17\\,755\\ \\mathrm{bit/s}=17{,}755\\ \\mathrm{kbit/s}$

A kodek sebességének több mint háromszorosa: alacsony bitsebességű kodeknél a fej dominál.`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $v_{cs}$ | 33,125 csomag/s |
| b) $B_c$ | 17,755 kbit/s |

**Csapda:** a byte → bit váltás, és a megadott (kerekített) 5,3 kbit/s használata: a valódi 30 ms-os kerettel 33,3 csomag/s és 17,87 kbit/s jönne ki.`,
  },
  // ==================================================================
  {
    id: 'tk11_12',
    exam: 'TK 11.12',
    topic: 'tk11',
    title: 'VoIP-tervezés késleltetési korláttal (G.729)',
    statement: `Cégünk egyik telephelyére hagyományos telefon-alközpont helyett VoIP megvalósítást választunk. Ismerjük a következő kritériumokat:

- Kodek: G.729
- Egy beszédminta mérete: ls = 10 byte
- Egy beszédminta szegmens hossza: ts = 10 ms
- A kódolási és csomagolási késleltetés csomagonként az adó és a vevő oldalon is egyaránt: dp = 5 ms

Tudjuk emellett, hogy a csomagfejrészek a következő többlet-információval terhelik a beszédinformációt hordozó csomagokat:

- Layer2 alagutazás (tunneling) overhead (CRC-t is tartalmazza): 6 byte
- IP header: 20 byte
- UDP header: 8 byte
- RTP header: 12 byte
- (Frame flag: 1 byte)

A vevő oldalon a sorbanállási késleltetés nem haladja meg a 10ms-t.

- a) Mekkora a forrássebesség?
- b) Mennyi a beszéd csomagsebessége?
- c) Mennyi a hívásonkénti sávszélesség?
- d) Hogyan módosul ez, ha a hívásfelépítési/karbantartási vezérlőüzenetek miatt még további 5% forgalmi terheléssel számolunk?

A kidolgozás feltevései: a teljes egyirányú késleltetés legfeljebb 150 ms; terjedési idő $\\gamma=100$ ms (legrosszabb eset: 20 000 km üvegszál, 200 000 km/s); egy csomag kiküldési ideje $T=0{,}4$ ms.`,
    source: 'Tankönyv 11. fejezet, 12. feladat · 2021. május 10-i gyakorlat, 2. feladat',
    start: `A csomagonkénti szegmensszám ($n$) nincs megadva: ezt a **150 ms-os késleltetési korlát** szabja meg.

- a) Forrássebesség: egy szegmens bitjei / ideje.
- b) Írd fel a teljes egyirányú késleltetést $n$ függvényében: összevárás ($n\\,t_s$), csomagolás, kiküldés, terjedés, sorban állás, kicsomagolás. A legnagyobb $n$, ami belefér; ebből a csomagsebesség.
- c) Fejrész: add össze a felsorolt fejeket, majd $B=8(n\\,l_s+l_f)\\,v_{cs}$.
- d) +5%.`,
    steps: [
      {
        id: 'vs',
        prompt: 'a) Mekkora a forrássebesség?',
        hints: ['$v_s=8\\,l_s/t_s$', '$80\\ \\mathrm{bit}/10\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 8, unit: 'kbit/s', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 1, unit: 'kbit/s' }, msg: 'A 10 byte-ot nem váltottad bitre (×8).' }],
        explain: '**Képlet:** $v_s=8\\,l_s/t_s$. **Behelyettesítés:** $l_s\\mapsto10\\ \\text{byte}$, $t_s\\mapsto10\\ \\mathrm{ms}$. **Számolva:** $80/0{,}01=8\\ \\mathrm{kbit/s}$ (a G.729 névleges sebessége).',
      },
      {
        id: 'fix',
        prompt: 'b) Mekkora a teljes késleltetés $n$-től **független** része: csomagolás + kiküldés + terjedés + sorban állás + kicsomagolás? (ms)',
        hints: ['A csomagolási késleltetés az adó- **és** a vevőoldalon is jelentkezik.', '$p_d+T+\\gamma+t_r+p_d=5+0{,}4+100+10+5$'],
        expected: { kind: 'number', value: 120.4, unit: 'ms', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 115.4, unit: 'ms' }, msg: 'A csomagolási késleltetést ($p_d=5$ ms) csak egyszer vetted. Az adó- és a vevőoldalon is van.' },
          { when: { kind: 'number', value: 20.4, unit: 'ms' }, msg: 'Kimaradt a terjedési idő ($\\gamma=100$ ms), ez a legnagyobb tag.' },
        ],
        explain: `**Képlet:** $p_d+T+\\gamma+t_r+p_d$

**Behelyettesítés:** $p_d\\mapsto5$, $T\\mapsto0{,}4$, $\\gamma\\mapsto100$, $t_r\\mapsto10\\ \\mathrm{ms}$

**Számolva:** $120{,}4\\ \\mathrm{ms}$`,
      },
      {
        id: 'delta',
        prompt: 'b) Írd fel a teljes egyirányú késleltetést ms-ban a csomagonkénti szegmensszám ($n$) függvényében!',
        hints: ['Az összevárás $n\\,t_s=10n$ ms, ehhez jön az előző lépés 120,4 ms-a.'],
        expected: { kind: 'formula', expr: '10*n + 120.4', vars: { n: [1, 10] } },
        mistakes: [{ when: { kind: 'formula', expr: '10*n + 115.4', vars: { n: [1, 10] } }, msg: 'A csomagolási idő ($p_d$) a vevőoldalon is fellép: a fix rész 120,4 ms.' }],
        explain: '$\\delta(n)=n\\,t_s+p_d+T+\\gamma+t_r+p_d=10n+120{,}4\\ \\mathrm{ms}$.',
      },
      {
        id: 'n',
        prompt: 'b) Legfeljebb hány szegmens kerülhet egy csomagba, ha $\\delta\\le150$ ms?',
        hints: ['$10n+120{,}4\\le150\\Rightarrow n\\le2{,}96$', 'Egész szám kell, és a korlát nem léphető át.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél: $n=3$-mal $\\delta=150{,}4\\ \\mathrm{ms}>150$ ms. Lefelé kell kerekíteni.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez $\\gamma=70$ ms-mal jönne ki (a dián ez is szerepel). A kidolgozás 100 ms-mal számol: ekkor $n\\le2{,}96$.' },
        ],
        explain: `**Képlet:** $10n+120{,}4\\le150$

**Számolva:** $n\\le2{,}96\\Rightarrow n=2$, ekkor $\\delta=140{,}4\\ \\mathrm{ms}$

Egy harmadik szegmens már túllógna a 150 ms-on.`,
      },
      {
        id: 'vcs',
        prompt: 'b) Mennyi a csomagsebesség? (csomag/s)',
        hints: ['$v_{cs}=\\dfrac{v_s}{8\\,n\\,l_s}=\\dfrac{8000}{8\\cdot2\\cdot10}$'],
        expected: { kind: 'number', value: 50, unit: '1/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [{ when: { kind: 'number', value: 100, unit: '1/s' }, msg: 'Ez $n=1$-gyel lenne. Két szegmens megy egy csomagban: 20 ms-onként egy csomag.' }],
        explain: '**Képlet:** $v_{cs}=\\dfrac{v_s}{8\\,n\\,l_s}$. **Behelyettesítés:** $v_s\\mapsto8000$, $n\\mapsto2$, $l_s\\mapsto10$. **Számolva:** $50\\ \\text{csomag/s}$.',
      },
      {
        id: 'fej',
        prompt: 'c) Hány byte a fejrészek összege?',
        hints: ['Add össze mind az öt tételt, a frame flaget is.'],
        expected: { kind: 'number', value: 47, unit: 'byte', tol: 0.001 },
        placeholder: 'byte',
        mistakes: [
          { when: { kind: 'number', value: 46, unit: 'byte' }, msg: 'Kimaradt a zárójeles frame flag (1 byte). A kidolgozás ezt is beszámolja: 47 byte.' },
          { when: { kind: 'number', value: 40, unit: 'byte' }, msg: 'Ez csak IP + UDP + RTP. Az L2 alagút (6 byte) és a flag (1 byte) is a vonalon megy.' },
        ],
        explain: '$l_f=6+20+8+12+1=47$ byte.',
      },
      {
        id: 'B',
        prompt: 'c) Mennyi a hívásonkénti sávszélesség?',
        hints: ['$B_c=8\\,(n\\,l_s+l_f)\\,v_{cs}$', '$(2\\cdot10+47)\\cdot8\\cdot50$'],
        expected: { kind: 'number', value: 26.8, unit: 'kbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 45.6, unit: 'kbit/s' }, msg: 'Ez $n=1$-gyel jönne ($57\\cdot8\\cdot100$). A b) szerint két szegmens megy egy csomagban.' },
          { when: { kind: 'number', value: 26.4, unit: 'kbit/s' }, msg: '46 byte-os fejjel számoltál; a frame flag is kell: 47 byte.' },
        ],
        explain: `**Képlet:** $B_c=8\\,(n\\,l_s+l_f)\\cdot v_{cs}$

**Behelyettesítés:** $n\\,l_s+l_f\\mapsto67\\ \\text{byte}$, $v_{cs}\\mapsto50\\ \\tfrac1{\\mathrm s}$

**Számolva:** $B_c=536\\cdot50=26{,}8\\ \\mathrm{kbit/s}$`,
      },
      {
        id: 'B5',
        prompt: 'd) Mennyi a sávszélesség a vezérlőüzenetek 5%-os többletével?',
        hints: ['$1{,}05\\cdot26{,}8$'],
        expected: { kind: 'number', value: 28.14, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 25.46, unit: 'kbit/s' }, msg: 'Levontad az 5%-ot. A vezérlés **többlet** terhelés: $\\times1{,}05$.' },
          { when: { kind: 'number', value: 8.4, unit: 'kbit/s' }, msg: 'A kodek sebességét növelted 5%-kal. A vonalon a teljes 26,8 kbit/s-ot kell növelni.' },
        ],
        explain: '**Képlet:** $B_c\'=1{,}05\\,B_c$. **Behelyettesítés:** $B_c\\mapsto26{,}8\\ \\mathrm{kbit/s}$. **Számolva:** $28{,}1\\ \\mathrm{kbit/s}$.',
      },
    ],
    summary: `| | érték |
|---|---|
| a) $v_s$ | 8 kbit/s |
| b) $n$, $v_{cs}$ | 2, 50 csomag/s ($\\delta=140{,}4$ ms) |
| c) $B_c$ | 26,8 kbit/s |
| d) $B_c'$ | 28,1 kbit/s |

**Csapda:** $n$-t **lefelé** kerekítjük (3-mal 150,4 ms); a csomagolás mindkét oldalon számít; $\\gamma=70$ ms-mal $n=5$ is beleférne, ezért írd le, melyikkel számolsz.`,
  },
  // ==================================================================
  {
    id: 'tk11_13',
    exam: 'TK 11.13',
    topic: 'tk11',
    title: 'A tartási idő eloszlása és a percalapú díj',
    statement: `Perc alapú tarifacsomagban minden megkezdett perc 30 forint. A beszélgetések átlagos tartási ideje 2 perc, a híváshosszak eloszlása exponenciálisnak tekinthető. A hívások hány százaléka után fizetnek 30, 60, 90, illetve annál több forintot?`,
    source: 'Tankönyv 11. fejezet, 13. feladat · 2021. május 10-i gyakorlat, 3. feladat',
    start: `Rajzold fel a sűrűségfüggvényt ($\\tfrac1h e^{-x/h}$), és jelöld be az 1, 2, 3 perces határokat: a négy terület a négy díjsáv.

- „Minden **megkezdett** perc”: a 60 Ft-os hívás 1 és 2 perc közötti.
- Exponenciálisnál $P(X>x)=e^{-x/h}$; egy sáv valószínűsége két ilyen érték különbsége.
- A négy szám összege 100%: ezzel ellenőrizz.`,
    steps: [
      {
        id: 'sav60',
        prompt: 'Melyik hívások fizetnek pontosan 60 forintot?',
        hints: ['Minden megkezdett perc 30 Ft.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az 1 és 2 perc közötti hosszúságúak', correct: true },
            { text: 'A pontosan 2 perces hívások', why: 'Folytonos eloszlásnál egy pontos érték valószínűsége 0. A megkezdett második perc miatt az 1 és 2 perc közötti hívások fizetnek 60 Ft-ot.' },
            { text: 'A 2 és 3 perc közöttiek', why: 'Ezek már a harmadik percet is megkezdték: 90 Ft.' },
            { text: 'A 2 percnél rövidebbek', why: 'Az 1 percnél rövidebbek csak 30 Ft-ot fizetnek; 60 Ft az 1 és 2 perc közötti sáv.' },
          ],
        },
        explain: '30 Ft: $X<1$ perc; 60 Ft: $1\\le X<2$; 90 Ft: $2\\le X<3$; több: $X\\ge3$ perc.',
      },
      {
        id: 'p30',
        prompt: 'A hívások hányad része fizet 30 forintot? (arányként vagy %-ban)',
        hints: ['$p_{30}=P(X<1)=F(1)=1-e^{-1/h}$', '$1-e^{-1/2}$'],
        expected: { kind: 'number', value: 0.3935, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.6065, unit: '' }, msg: 'Ez $e^{-1/2}=P(X>1)$, az 1 percnél **hosszabb** hívások aránya.' },
          { when: { kind: 'number', value: 0.8647, unit: '' }, msg: 'Ez $1-e^{-2}$: a 2 percet paraméterként (rátaként) használtad. Az exponenciális paramétere $\\mu=1/h=0{,}5\\ \\tfrac1{\\text{perc}}$.' },
        ],
        explain: `**Képlet:** $p_{30}=1-e^{-1/h}$

**Behelyettesítés:** $h\\mapsto2\\ \\text{perc}$

**Számolva:** $1-e^{-0{,}5}=0{,}3935=39{,}35\\%$`,
      },
      {
        id: 'p60',
        prompt: 'A hívások hányad része fizet 60 forintot?',
        hints: ['$p_{60}=P(1\\le X<2)=e^{-1/h}-e^{-2/h}$', '$e^{-0{,}5}-e^{-1}$'],
        expected: { kind: 'number', value: 0.2387, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.6321, unit: '' }, msg: 'Ez $F(2)=P(X<2)$, benne van a 30 Ft-os sáv is. Vond ki belőle $F(1)$-et.' },
          { when: { kind: 'number', value: 0.3679, unit: '' }, msg: 'Ez $e^{-1}=P(X>2)$. A sáv két maradék különbsége: $e^{-0{,}5}-e^{-1}$.' },
        ],
        explain: `**Képlet:** $p_{60}=e^{-1/h}-e^{-2/h}$

**Behelyettesítés:** $h\\mapsto2\\ \\text{perc}$

**Számolva:** $0{,}6065-0{,}3679=0{,}2387=23{,}87\\%$`,
      },
      {
        id: 'p90',
        prompt: 'A hívások hányad része fizet 90 forintot?',
        hints: ['$p_{90}=e^{-2/h}-e^{-3/h}$'],
        expected: { kind: 'number', value: 0.1447, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [{ when: { kind: 'number', value: 0.7769, unit: '' }, msg: 'Ez $F(3)=P(X<3)$, az összes 90 Ft-nál nem drágább hívás. A sávhoz vond ki $F(2)$-t.' }],
        explain: '**Képlet:** $p_{90}=e^{-2/h}-e^{-3/h}$. **Behelyettesítés:** $h\\mapsto2$. **Számolva:** $0{,}3679-0{,}2231=0{,}1447=14{,}47\\%$.',
      },
      {
        id: 'ptobb',
        prompt: 'A hívások hányad része fizet 90 forintnál többet?',
        hints: ['$p_+=P(X\\ge3)=e^{-3/h}$'],
        expected: { kind: 'number', value: 0.2231, unit: '', tol: 0.005 },
        placeholder: '% vagy arány',
        mistakes: [{ when: { kind: 'number', value: 0.7769, unit: '' }, msg: 'Ez $1-e^{-1{,}5}$, a 3 percnél **rövidebbek** aránya.' }],
        explain: `**Képlet:** $p_+=e^{-3/h}$

**Számolva:** $e^{-1{,}5}=0{,}2231=22{,}31\\%$

Ellenőrzés: $39{,}35+23{,}87+14{,}47+22{,}31=100\\%$ ✓`,
      },
    ],
    summary: `| díj | sáv | arány |
|---|---|---|
| 30 Ft | $X<1$ perc | 39,35% |
| 60 Ft | 1–2 perc | 23,87% |
| 90 Ft | 2–3 perc | 14,47% |
| több | $X\\ge3$ perc | 22,31% |

**Csapda:** a paraméter $1/h$, nem $h$; egy sáv a két maradékfüggvény-érték **különbsége**.`,
  },
  // ==================================================================
  {
    id: 'tk11_14',
    exam: 'TK 11.14',
    topic: 'tk11',
    title: 'Az Erlang-B formula és diagram bevezetése',
    statement: `Egy szerver állomáshoz a kliensek a nyilvános telefonhálózaton keresztül csatlakozhatnak. Egy forgalmas órában átlagosan 120 hívás érkezik és egy-egy hívás kiszolgálásának várható értéke 20 perc.

- a) Mekkora a felajánlott forgalom?
- b) Hány telefonos interfészre van szükség, ha azt akarjuk, hogy a foglaltság valószínűsége ne haladja meg a 2%-ot?
- c) Hány %-os egy interfész kihasználtsága?
- d) Mekkora az egyidejűleg foglalt interfészek darabszámának várható értéke?`,
    source: 'Tankönyv 11. fejezet, 14. feladat · 2021. május 10-i gyakorlat, P.11.4',
    start: `Az interfészek a kiszolgálók, a foglalt vonalat kapó hívó nem vár: **Erlang-B**.

- a) Hozd $\\lambda$-t percre (vagy $h$-t órára), és szorozd össze.
- b) Rekurzió vagy táblázat: a legkisebb $N$, amelyre $P_b\\le2\\%$.
- c) A **tényleges** blokkolással számolt lebonyolított forgalom egy interfészre.
- d) A foglalt interfészek átlagos száma maga a lebonyolított forgalom.`,
    steps: [
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom?',
        hints: ['120 hívás/óra = 2 hívás/perc.', '$A=2\\cdot20$'],
        expected: { kind: 'number', value: 40, unit: 'Erl', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2400, unit: 'Erl' }, msg: 'Óránkénti intenzitást szoroztál percben mért tartási idővel. Egyeztesd: 2/perc · 20 perc, vagy 120/óra · 1/3 óra.' },
          { when: { kind: 'number', value: 6, unit: 'Erl' }, msg: 'Osztottál ($120/20$). A forgalom szorzat: $A=\\lambda h$.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto2\\ \\tfrac1{\\text{perc}}$, $h\\mapsto20\\ \\text{perc}$

**Számolva:** $A=40\\ \\mathrm{Erl}$`,
      },
      {
        id: 'N',
        prompt: `b) Hány interfész kell, ha $P_b\\le2\\%$? Erlang-B rekurzió, $A=40$:

- $E_{48}=0{,}0299$
- $E_{49}=0{,}0238$
- $E_{50}=0{,}0187$
- $E_{51}=0{,}0143$`,
        hints: ['Az első $N$, ahol $E_N\\le0{,}02$.'],
        expected: { kind: 'number', value: 50, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 49, unit: '' }, msg: '$E_{49}=2{,}38\\%>2\\%$: még kevés.' },
          { when: { kind: 'number', value: 51, unit: '' }, msg: '51 is megfelel (a diagramról ezt szokás leolvasni), de már 50-nel $E_{50}=1{,}87\\%\\le2\\%$.' },
          { when: { kind: 'number', value: 40, unit: '' }, msg: '40 interfész csak az átlagos forgalmat fedi; ekkor a blokkolás kb. 11,6% lenne. A 2%-hoz tartalék kell.' },
        ],
        explain: '$E_{49}=0{,}0238>0{,}02$, $E_{50}=0{,}0187\\le0{,}02$, tehát $N=50$.',
      },
      {
        id: 'a',
        prompt: 'c) Mekkora egy interfész kihasználtsága? (arányként vagy %-ban)',
        hints: ['A tényleges blokkolás $P_b=E_{50}=0{,}0187$.', '$a=\\dfrac{40\\cdot(1-0{,}0187)}{50}$'],
        expected: { kind: 'number', value: 0.785, unit: '', tol: 0.006 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.8, unit: '' }, msg: 'Ez $A/N$, a blokkolás nélkül. A blokkolt hívás nem foglal interfészt: $A(1-P_b)/N$.' },
        ],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A\\mapsto40$, $P_b\\mapsto0{,}0187$, $N\\mapsto50$

**Számolva:** $a=\\dfrac{39{,}25}{50}=0{,}785=78{,}5\\%$`,
      },
      {
        id: 'Nf',
        prompt: 'd) Mekkora az egyidejűleg foglalt interfészek számának várható értéke?',
        hints: ['Ez a lebonyolított forgalom: $A(1-P_b)$.'],
        expected: { kind: 'number', value: 39.25, unit: '', tol: 0.004 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: '' }, msg: 'A dia is ezt írja, de nem lehet 40: a blokkolt hívások senkit nem foglalnak le. $40\\cdot0{,}9813=39{,}25$.' },
          { when: { kind: 'number', value: 0.748, unit: '' }, msg: 'Ez $A\\cdot P_b$, a blokkolt forgalom. A foglalt interfészeket a kiszolgált rész adja.' },
        ],
        explain: `**Képlet:** $\\bar N_f=A(1-P_b)$

**Behelyettesítés:** $A\\mapsto40\\ \\mathrm{Erl}$, $P_b\\mapsto0{,}0187$

**Számolva:** $\\bar N_f=40\\cdot0{,}9813=39{,}25$`,
      },
    ],
    summary: `| | érték |
|---|---|
| a) $A$ | 40 Erl |
| b) $N$ | 50 |
| c) $a$ | 78,5% |
| d) $\\bar N_f$ | 39,25 |

**Csapda:** a foglaltak átlaga a **lebonyolított** forgalom, nem a felajánlott (39,25 ≠ 40), és a tényleges $P_b$-vel számolj, nem a határral.`,
  },
  // ==================================================================
  {
    id: 'tk11_15',
    exam: 'TK 11.15',
    topic: 'tk11',
    title: 'Hívástartási valószínűség és Erlang-B',
    statement: `Egy tömegkiszolgáló rendszerben (ahol a felhasználók száma jóval nagyobb a kiszolgáló egységek számánál) mérésekkel megállapítottuk, hogy a hívásintenzitás értéke a forgalmas órában 2.48 hívás félpercenként, valamint hogy a másfél percnél hosszabb ideig tartó hívások gyakorisága (előfordulási valószínűsége) 0.6.

- a) Mekkora a felajánlott forgalom?
- b) Hány kiszolgáló egységet kell telepíteni, ha a torlódás valószínűsége nem haladhatja meg a 0.01% szintet?
- c) Mennyi lesz így a rendszer átlagos kihasználtsága?`,
    source: 'Tankönyv 11. fejezet, 15. feladat · 2021. május 10-i gyakorlat, 5. feladat',
    start: `A tartási idő nincs közvetlenül megadva: a **maradékfüggvényből** kell visszaszámolni.

- Exponenciálisnál $P(X>x)=e^{-x/h}$; ide $x=1{,}5$ perc és $0{,}6$ kerül, ebből $h$.
- Az intenzitást hozd percre (félpercenként adott!).
- $A=\\lambda h$, majd Erlang-B: a legkisebb $N$, amelyre $P_b\\le10^{-4}$.
- c) Kihasználtság: lebonyolított forgalom / $N$.`,
    steps: [
      {
        id: 'h',
        prompt: 'a) Mekkora az átlagos tartási idő? (perc)',
        hints: ['$e^{-1{,}5/h}=0{,}6$; vegyél logaritmust.', '$h=\\dfrac{-1{,}5}{\\ln0{,}6}$'],
        expected: { kind: 'number', value: 2.936, unit: 'perc', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 1.637, unit: 'perc' }, msg: 'Ez $-1{,}5/\\ln0{,}4$: a 0,6 a **hosszabb** hívások aránya, $P(X>1{,}5)$, nem $F(1{,}5)$.' },
          { when: { kind: 'number', value: 0.9, unit: 'perc' }, msg: 'Ez $1{,}5\\cdot0{,}6$, nem a tartási idő. Az exponenciális eloszlás maradékfüggvényéből kell kifejezni: $h=-x/\\ln q$.' },
        ],
        explain: `**Képlet:** $h=\\dfrac{-x}{\\ln q}$

**Behelyettesítés:** $x\\mapsto1{,}5\\ \\text{perc}$, $q\\mapsto0{,}6$

**Számolva:** $h=\\dfrac{1{,}5}{0{,}5108}=2{,}936\\ \\text{perc}$`,
      },
      {
        id: 'lambda',
        prompt: 'a) Mekkora a hívásintenzitás percenként?',
        hints: ['2,48 hívás fél percenként.'],
        expected: { kind: 'number', value: 4.96, unit: 'hívás/perc', tol: 0.002 },
        placeholder: 'hívás/perc',
        mistakes: [{ when: { kind: 'number', value: 1.24, unit: 'hívás/perc' }, msg: 'Fél perc alatt 2,48, tehát egy perc alatt **kétszer** annyi, nem fele.' }],
        explain: '$\\lambda=2\\cdot2{,}48=4{,}96\\ \\text{hívás/perc}$.',
      },
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom?',
        hints: ['$A=\\lambda h=4{,}96\\cdot2{,}936$'],
        expected: { kind: 'number', value: 14.56, unit: 'Erl', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 7.28, unit: 'Erl' }, msg: 'A félperces 2,48-at szoroztad percben mért $h$-val. Egyeztesd: 4,96/perc.' },
          { when: { kind: 'number', value: 4.06, unit: 'Erl' }, msg: 'Hibás tartási idővel ($1{,}637$ perc) számoltál; $h=2{,}936$ perc.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto4{,}96\\ \\tfrac1{\\text{perc}}$, $h\\mapsto2{,}936\\ \\text{perc}$

**Számolva:** $A=14{,}56\\ \\mathrm{Erl}$ (a dia 2,94 perccel 14,58-at kap)`,
      },
      {
        id: 'N',
        prompt: `b) Hány kiszolgáló kell, ha $P_b\\le0{,}01\\%$? Erlang-B rekurzió, $A=14{,}56$:

- $E_{29}=2{,}9\\cdot10^{-4}$
- $E_{30}=1{,}41\\cdot10^{-4}$
- $E_{31}=0{,}66\\cdot10^{-4}$`,
        hints: ['$0{,}01\\%=10^{-4}$. Az első $N$, ahol $E_N\\le10^{-4}$.'],
        expected: { kind: 'number', value: 31, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: '' }, msg: '$E_{30}=1{,}41\\cdot10^{-4}>10^{-4}$: kevés. (Ezért egy 30 beszédcsatornás E1 éppen nem elég.)' },
          { when: { kind: 'number', value: 15, unit: '' }, msg: 'Ez kb. a forgalom; ekkora kiszolgálószámnál a blokkolás kb. 17% lenne. A 0,01%-hoz sok tartalék kell.' },
        ],
        explain: '$E_{30}=1{,}41\\cdot10^{-4}>10^{-4}$, $E_{31}=0{,}66\\cdot10^{-4}\\le10^{-4}$, tehát $N=31$.',
      },
      {
        id: 'a',
        prompt: 'c) Mennyi a rendszer átlagos kihasználtsága?',
        hints: ['A blokkolás itt elhanyagolható.', '$a=\\dfrac{14{,}56\\cdot(1-0{,}66\\cdot10^{-4})}{31}$'],
        expected: { kind: 'number', value: 0.47, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.4853, unit: '' }, msg: '30 kiszolgálóval osztottál. A b) szerint 31 kell.' },
          { when: { kind: 'number', value: 2.129, unit: '' }, msg: 'Ez $N/A$, fordítva osztottál.' },
        ],
        explain: `**Képlet:** $a=\\dfrac{A(1-P_b)}{N}$

**Behelyettesítés:** $A\\mapsto14{,}56$, $P_b\\mapsto0{,}66\\cdot10^{-4}$, $N\\mapsto31$

**Számolva:** $a=0{,}470=47{,}0\\%$`,
      },
    ],
    summary: `| | érték |
|---|---|
| $h$ | 2,936 perc |
| a) $A$ | 14,56 Erl |
| b) $N$ | 31 |
| c) $a$ | 47,0% |

**Csapda:** a 0,6 a **hosszabb** hívások aránya ($e^{-x/h}$), a $\\lambda$ félperces; egy E1 (30 csatorna) itt éppen nem elég.`,
  },
  // ==================================================================
  {
    id: 'tk11_16',
    exam: 'TK 11.16',
    topic: 'tk11',
    title: 'Kiszolgálók számának tervezése bankfiókban',
    statement: `Egy új bankfiók tervezésénél arra számítanak:

- bankban óránként 40 ügyfél fordul majd meg
- átlagosan mindenkivel 15 percet foglalkozik az illetékes ügyintéző

Mennyi ügyintézőnek kell helyet biztosítani, ha

- nincs várakozásra lehetőség
- több ügyfélnek kell úgy érkeznie a bankba, hogy azonnal kiszolgálják, mint olyannak, aki nem talál magának kiszolgálót?`,
    source: 'Tankönyv 11. fejezet, 16. feladat · 2021. május 10-i gyakorlat, 6. feladat',
    start: `„Nincs várakozás”: veszteséges rendszer, **Erlang-B**. A második feltételt fordítsd le blokkolási korlátra.

- Forgalom: $\\lambda$ és $h$ azonos időegységben.
- A rekurziót $E_0=1$-től indítsd: $E_n=\\dfrac{A\\,E_{n-1}}{n+A\\,E_{n-1}}$, és lépj addig, amíg a korlát alá nem kerülsz.`,
    steps: [
      {
        id: 'A',
        prompt: 'Mekkora a felajánlott forgalom?',
        hints: ['$h=15$ perc $=0{,}25$ óra.', '$A=40\\cdot0{,}25$'],
        expected: { kind: 'number', value: 10, unit: 'Erl', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'Erl' }, msg: 'Óránkénti intenzitást szoroztál percben mért idővel. $h=0{,}25$ óra.' },
          { when: { kind: 'number', value: 2.667, unit: 'Erl' }, msg: 'Osztottál ($40/15$). A forgalom szorzat, azonos időegységben: $40\\cdot0{,}25$.' },
        ],
        explain: '**Képlet:** $A=\\lambda h$. **Behelyettesítés:** $\\lambda\\mapsto40\\ \\tfrac1{\\text{óra}}$, $h\\mapsto0{,}25\\ \\text{óra}$. **Számolva:** $A=10\\ \\mathrm{Erl}$.',
      },
      {
        id: 'korlat',
        prompt: 'Milyen blokkolási feltételt jelent, hogy több ügyfelet kell azonnal kiszolgálni, mint ahányan nem találnak ügyintézőt?',
        hints: ['A kiszolgáltak aránya $1-P_b$, a blokkoltaké $P_b$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P_b<0{,}5$', correct: true },
            { text: '$P_b<0{,}05$', why: 'Ez egy szokásos tervezési érték, de a feladat feltétele csak annyi, hogy $1-P_b>P_b$.' },
            { text: '$a>0{,}5$ (kihasználtság)', why: 'A feltétel az ügyfelekre vonatkozik (kiszolgált vs elutasított), nem az ügyintézők foglaltságára.' },
            { text: '$N>A$', why: 'Ez nem következik a feltételből; az Erlang-B képletből kell megkeresni a $P_b<0{,}5$-höz tartozó $N$-et.' },
          ],
        },
        explain: '$1-P_b>P_b\\iff P_b<0{,}5$.',
      },
      {
        id: 'E1',
        prompt: 'A rekurzió első lépése: mekkora $E_1$?',
        hints: ['$E_1=\\dfrac{A\\cdot E_0}{1+A\\cdot E_0}$, $E_0=1$.', '$10/11$'],
        expected: { kind: 'number', value: 0.909, unit: '', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 10, unit: '' }, msg: 'A nevezőből kimaradt az $n+$ tag: $E_1=10/(1+10)$.' }],
        explain: '$E_1=\\dfrac{10\\cdot1}{1+10\\cdot1}=0{,}909$.',
      },
      {
        id: 'E5',
        prompt: 'Ha $E_4=0{,}647$, mekkora $E_5$?',
        hints: ['$E_5=\\dfrac{10\\cdot0{,}647}{5+10\\cdot0{,}647}$'],
        expected: { kind: 'number', value: 0.564, unit: '', tol: 0.003 },
        mistakes: [{ when: { kind: 'number', value: 0.546, unit: '' }, msg: 'A dia is 0,546-ot ír, de ez elírás: $6{,}47/11{,}47=0{,}564$.' }],
        explain: `**Képlet:** $E_n=\\dfrac{A\\,E_{n-1}}{n+A\\,E_{n-1}}$

**Behelyettesítés:** $A\\mapsto10$, $E_4\\mapsto0{,}647$, $n\\mapsto5$

**Számolva:** $E_5=6{,}47/11{,}47=0{,}564>0{,}5$: még kevés.`,
      },
      {
        id: 'E6',
        prompt: 'Mekkora $E_6$?',
        hints: ['$E_6=\\dfrac{10\\cdot0{,}564}{6+10\\cdot0{,}564}$'],
        expected: { kind: 'number', value: 0.485, unit: '', tol: 0.004 },
        mistakes: [{ when: { kind: 'number', value: 0.53, unit: '' }, msg: 'Ellenőrizd a nevezőt: $n=6$, tehát $6+5{,}64=11{,}64$.' }],
        explain: '$E_6=5{,}64/11{,}64=0{,}485<0{,}5$.',
      },
      {
        id: 'N',
        prompt: 'Hány ügyintézőnek kell helyet biztosítani?',
        hints: ['Az első $N$, ahol $E_N<0{,}5$.'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: '$E_5=0{,}564>0{,}5$: öt ügyintézőnél több ügyfél menne el, mint ahányat kiszolgálnak.' },
          { when: { kind: 'number', value: 10, unit: '' }, msg: '10 ügyintéző $A=10$ Erl-hez szigorúbb korlátnak felelne meg. Itt elég, hogy $P_b<0{,}5$: ez már 6-tal teljesül.' },
        ],
        explain: '$E_5=0{,}564>0{,}5>E_6=0{,}485$, tehát $N=6$ ügyintéző kell ($P_b=48{,}5\\%$).',
      },
    ],
    summary: `| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $E_n$ | 0,909 | 0,820 | 0,732 | 0,647 | 0,564 | 0,485 |

$A=10$ Erl, **$N=6$** ($P_b=0{,}485$). **Csapda:** a feltétel csak $P_b<0{,}5$; a dia $E_5=0{,}546$-os értéke elírás (helyesen 0,564), a végeredmény ettől még 6.`,
  },
]
