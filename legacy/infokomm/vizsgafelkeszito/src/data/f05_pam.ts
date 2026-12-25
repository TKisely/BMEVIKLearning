import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f05_pam.tex (számok: szamitas/f05_pam.py)

export const tasks: Task[] = [
  {
    id: 'e13_9',
    exam: '2013/9',
    topic: 'pam',
    title: 'Bináris PAM ISI-vel, elemi jel 1,15 / 0,25',
    statement: `Egy $T$ jelzési idejű, bináris ($d_k=\\pm1$) alapsávi PAM rendszer elemi jele: $h(t)=1{,}15\\ \\mathrm{V}$, ha $0<t<T$; $h(t)=0{,}25\\ \\mathrm{V}$, ha $T<t<2T$; máshol 0 (téglalap alakú, két lépcsős jel).

- a) Rajzolja fel az alapsávi PAM jelet, ha az átvinni kívánt bitsorozat …-0-1-1-0-0-1-…, és az 1-et $+1$, a 0-t pedig $-1$ értékű amplitúdó ($d_k$) jeleníti meg!
- b) Keletkezik-e itt szimbólumközti áthallás, ha a mintavétel fázisa $t_0=3T/4$? (Indokolja válaszát itt is!)
- c) Rajzolja fel egy négyszintű jel szemábráját, ahol a $d_k$ értékek $-3,-1,+1,+3$ amplitúdójúak, és állapítsa meg, alkalmas-e ez az elemi jel négyszintű rendszer üzemeltetésére!`,
    source: '2013.12.16. elővizsga, 9. feladat (VikWiki, szkennelt)',
    start: `Rajzold fel az elemi jelet egymás után többször, $T$-nként eltolva, mindegyiket a saját $d_k$-jával szorozva: a PAM-jel ezek **összege**. Mivel az elemi jel 2T hosszú, minden időrésben **két** elemi jel lóg: a sajátod eleje ($h_0=1{,}15$) és az előző szimbólum farka ($h_1=0{,}25$).

- Először ebből írd fel egy időrés értékét ($y_k$ képlet) — erre épül minden alkérdés.
- a) Időrésenként behelyettesítesz a saját és az előző bittel (a rajz helyett az értékeket kérdezzük).
- b) Kétszintű döntés: a küszöb 0. Van-e áthallás, és átviszi-e a mintát a küszöb túloldalára?
- c) Négy szintnél új küszöbök kellenek (a vett szintek **felezőpontjai**), és az előző szimbólum már $\\pm3$ is lehet: a legrosszabb esetet kell vizsgálni.`,
    steps: [
      {
        id: 'minta_kepl',
        prompt: 'Mi a PAM-jel értéke (és egyben mintája) a $k$-adik időrésben?',
        hints: [
          'A $k$-adik szimbólum elemi jele a $k$-adik időrés elején indul. A $3T/4$-es mintavételnél hol tart a saját elemi jel, és hol az előző szimbólumé?',
          'Saját: $h(3T/4)$ — az első lépcső. Előző (egy $T$-vel korábban indult): $h(3T/4+T)=h(7T/4)$ — a második lépcső. A kettővel korábbi: $h(11T/4)$ — már 0.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '$y_k=h_0\\,d_k+h_1\\,d_{k-1}$', correct: true },
            { text: '$y_k=h_0\\,d_k+h_1\\,d_{k+1}$', why: 'A **következő** szimbólum elemi jele még el sem indult a $k$-adik időrésben (a rendszer kauzális). A farok előre, a következő időrésbe lóg át, tehát a $k$-adik időrésbe az **előző** szimbólum farka jut.' },
            { text: '$y_k=h_0\\,d_k$', why: 'Ez az áthallás nélküli eset. Az elemi jel $T<t<2T$ között sem nulla (0,25), ez a farok a következő időrésben hozzáadódik a jelhez.' },
            { text: '$y_k=(h_0+h_1)\\,d_k$', why: 'A $h_1$-es farok nem a saját időrésben van, hanem a következőben. A $k$-adik időrésben a $h_1$ az előző szimbólummal ($d_{k-1}$) szorzódik.' },
          ],
        },
        explain: `A $3T/4$-es pontban a saját elemi jel első lépcsője ($h_0=1{,}15$) és az előző szimbólum farka ($h(7T/4)=h_1=0{,}25$) adódik össze; a kettővel korábbié ($11T/4>2T$) már 0.

Ezért $y_k=1{,}15\\,d_k+0{,}25\\,d_{k-1}\\ \\mathrm{V}$. A második tag a **szimbólumközti áthallás** (ISI). Mivel az elemi jel szakaszonként állandó, ez a teljes időrés értéke is.`,
      },
      {
        id: 'a_2',
        prompt: 'a) A bitsor …-0-1-1-0-0-1-…, $d=-1,+1,+1,-1,-1,+1$. Mekkora a jel a **2. időrésben** (bit 1, előtte 0)?',
        hints: ['$y_2=h_0d_2+h_1d_1$, $d_2=+1$, $d_1=-1$.', '$y_2=1{,}15\\cdot(+1)+0{,}25\\cdot(-1)$'],
        expected: { kind: 'number', value: 0.9, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.4, unit: 'V' }, msg: 'Az előző bit **0** volt, azaz $d_1=-1$: a farok **levonódik**: $1{,}15-0{,}25$.' },
          { when: { kind: 'number', value: 1.15, unit: 'V' }, msg: 'Kihagytad az előző szimbólum farkát ($h_1d_1$). Épp ez az áthallás.' },
          { when: { kind: 'number', value: -0.9, unit: 'V' }, msg: 'A saját bit 1, azaz $d_2=+1$: a jel pozitív, $1{,}15-0{,}25$.' },
        ],
        explain: '**Képlet:** $y_k=h_0d_k+h_1d_{k-1}$. **Behelyettesítés:** $d_2\\mapsto+1$, $d_1\\mapsto-1$. **Számolva:** $y_2=1{,}15-0{,}25=0{,}9\\ \\mathrm{V}$. Bitváltás után az előző szimbólum farka a jel **ellen** dolgozik.',
      },
      {
        id: 'a_3',
        prompt: 'a) Mekkora a jel a **3. időrésben** (bit 1, előtte is 1)?',
        hints: ['$y_3=1{,}15\\cdot(+1)+0{,}25\\cdot(+1)$'],
        expected: { kind: 'number', value: 1.4, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.9, unit: 'V' }, msg: 'Most az előző bit is 1 ($d_2=+1$), a farok **hozzáadódik**: $1{,}15+0{,}25$.' },
          { when: { kind: 'number', value: 1.15, unit: 'V' }, msg: 'Kimaradt az előző szimbólum farka: $+0{,}25\\cdot d_2$.' },
        ],
        explain: '**Számolva:** $y_3=1{,}15+0{,}25=1{,}4\\ \\mathrm{V}$. Két azonos bit után a farok segít, a jel nagyobb.',
      },
      {
        id: 'a_4',
        prompt: 'a) Mekkora a jel a **4. időrésben** (bit 0, előtte 1)?',
        hints: ['$d_4=-1$, $d_3=+1$.', '$y_4=1{,}15\\cdot(-1)+0{,}25\\cdot(+1)$'],
        expected: { kind: 'number', value: -0.9, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -1.4, unit: 'V' }, msg: 'Az előző bit **1** volt ($d_3=+1$): a farok $+0{,}25$, ez a $-1{,}15$-öt kisebbíti: $-1{,}15+0{,}25$.' },
          { when: { kind: 'number', value: 0.9, unit: 'V' }, msg: 'Előjelhiba: a saját bit 0, azaz $d_4=-1$, a jel negatív.' },
        ],
        explain: `**Számolva:** $y_4=-1{,}15+0{,}25=-0{,}9\\ \\mathrm{V}$. A teljes táblázat (ez a rajz):

| időrés | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| bit | 0 | 1 | 1 | 0 | 0 | 1 |
| $d_k$ | −1 | +1 | +1 | −1 | −1 | +1 |
| $d_{k-1}$ | ±1 | −1 | +1 | +1 | −1 | −1 |
| $y_k$ [V] | −1,4 / −0,9 | 0,9 | 1,4 | −0,9 | −1,4 | 0,9 |

A rajz lépcsős: minden időrésben vízszintes szakasz ezzel az értékkel.`,
      },
      {
        id: 'a_1',
        prompt: 'a) Miért nem adható meg egyértelműen az **1. időrés** értéke?',
        hints: ['Az $y_1$ képletében szerepel $d_0$ is. Mit tudunk az 1. bit előtti bitről?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert az 1. bit előtti bit ($d_0$) ismeretlen.', correct: true },
            { text: 'Mert az első időrésben még nincs jel, $y_1=0$.', why: 'A saját elemi jel már az 1. időrés elején elindul, $-1{,}15$ biztosan benne van. Csak az előző bit farka bizonytalan.' },
            { text: 'Egyértelmű: $y_1=-1{,}15$ V, mert előtte nincs szimbólum.', why: 'A bitsor „…”-tal kezdődik, tehát előtte is vannak bitek, csak nem ismerjük őket. A farok $\\pm0{,}25$ lehet.' },
          ],
        },
        explain: '$y_1=-1{,}15+0{,}25\\,d_0$: $d_0=-1$-re $-1{,}4\\ \\mathrm{V}$, $d_0=+1$-re $-0{,}9\\ \\mathrm{V}$. A rajzon ezt két szaggatott szinttel jelöld.',
      },
      {
        id: 'b_kuszob',
        prompt: 'b) Kétszintű döntésnél hol van a döntési küszöb?',
        hints: ['Áthallás nélkül a vett szintek $\\pm h_0=\\pm1{,}15\\ \\mathrm{V}$. A küszöb a kettő közepe.'],
        expected: { kind: 'number', value: 0, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.15, unit: 'V' }, msg: 'Ez a $+1$-hez tartozó **vett szint**, nem a küszöb. A küszöb a $+1{,}15$ és a $-1{,}15$ felezőpontja.' },
          { when: { kind: 'number', value: 0.575, unit: 'V' }, msg: 'Ez $h_0/2$. A két vett szint $+1{,}15$ és $-1{,}15$; ezek közepe $(1{,}15-1{,}15)/2$.' },
        ],
        explain: 'A két vett szint ($+1{,}15$ és $-1{,}15\\ \\mathrm{V}$) közepe: $\\vartheta=0\\ \\mathrm{V}$. $y>0$ → $+1$, $y<0$ → $-1$.',
      },
      {
        id: 'b_isi',
        prompt: 'b) Keletkezik-e szimbólumközti áthallás a $3T/4$-es mintavételnél? (igen/nem)',
        hints: ['Ugyanarra a $d_k=+1$-re mindig ugyanaz a minta jön ki, vagy függ az előző bittől?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'A $d_k=+1$ minta $0{,}9$ vagy $1{,}4\\ \\mathrm{V}$ az előző bittől függően: ez **áthallás**. Hogy a döntés ettől még jó, az egy másik kérdés (a következő lépés).' },
        ],
        explain: '**Igen, van ISI:** a $3T/4$-es pontban az előző szimbólum $0{,}25$-ös farka is jelen van, így ugyanarra a $d_k$-ra kétféle minta jön ki ($\\pm0{,}9$ vagy $\\pm1{,}4\\ \\mathrm{V}$).',
      },
      {
        id: 'b_hiba',
        prompt: 'b) Okoz-e ez az áthallás hibás döntést két szintnél?',
        hints: ['Számold ki a négy esetet ($d_k,d_{k-1}=\\pm1$). A legkisebb pozitív minta $1{,}15-0{,}25$. Melyik oldalán van a 0-s küszöbnek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: a legrosszabb $+1$-es minta is $0{,}9\\ \\mathrm{V}>0$.', correct: true },
            { text: 'Igen: a $0{,}9$ V-os minta kisebb az $1{,}15$-nél, ezért hibás.', why: 'A döntés nem azon múlik, hogy a minta eléri-e az $1{,}15$-öt, hanem hogy a **küszöb** (0 V) melyik oldalán van. $0{,}9>0$, tehát $+1$-et döntünk, helyesen.' },
            { text: 'Nem, mert nincs is áthallás.', why: 'Áthallás **van** (0,9 vagy 1,4 V); csak hibás döntést nem okoz. A kettőt ne mosd össze.' },
          ],
        },
        explain: `| $d_k$ | $d_{k-1}=-1$ | $d_{k-1}=+1$ | döntés ($\\vartheta=0$) |
|---|---|---|---|
| $+1$ | $0{,}9$ | $1{,}4$ | mindkettő $>0$: jó |
| $-1$ | $-1{,}4$ | $-0{,}9$ | mindkettő $<0$: jó |

Van ISI, de a 0,25-ös farok nem tudja az 1,15-ös jelet a 0 túloldalára vinni, mert $h_0>h_1$.`,
      },
      {
        id: 'c_kuszob_miert',
        prompt: 'c) Négy szintnél ($d_k\\in\\{-3,-1,+1,+3\\}$) hová kell tenni a $+1$ és $+3$ közötti döntési küszöböt?',
        hints: [
          'Áthallás nélkül a vett szintek $h_0d_k$: $\\pm1{,}15$ és $\\pm3{,}45\\ \\mathrm{V}$.',
          'A küszöb ott van, ahonnan a két szomszédos vett szint **egyforma messze** van.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A két vett szint felezőpontjába: $\\dfrac{h_0+3h_0}{2}=2h_0$', correct: true },
            { text: '$+2$ V-ra, mert az $+1$ és $+3$ között félúton van', why: 'A küszöb a **vett** szintek ($h_0\\cdot1$ és $h_0\\cdot3$) között van félúton, nem a $d_k$ értékek között. A $\\pm2$ csak $h_0=1$-nél volna jó.' },
            { text: '$h_0$-ra, a $+1$-es vett szintre', why: 'A vett szintre tett küszöb a $+1$-es minták felét hibásnak minősítené. A küszöb két szint **között** van.' },
            { text: '$3h_0$-ra, a $+3$-as vett szintre', why: 'Ez maga a $+3$-as szint. A küszöb a $+1$-es és a $+3$-as szint közepén van.' },
          ],
        },
        explain: 'Egy zajos minta attól a szinttől származik a legvalószínűbben, amelyikhez közelebb van, ezért a küszöb a szomszédos vett szintek **számtani közepe**: $\\vartheta_{\\pm1}=\\pm(h_0+3h_0)/2=\\pm2h_0$, $\\vartheta_0=0$.',
      },
      {
        id: 'c_kuszob',
        prompt: 'c) Mekkora a felső döntési küszöb ($+1$ és $+3$ között)?',
        hints: ['$\\vartheta_1=(h_0+3h_0)/2$', '$(1{,}15+3{,}45)/2$'],
        expected: { kind: 'number', value: 2.3, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A 2 a $d_k$-értékek ($+1$, $+3$) közepe. A küszöb a **vett** szintek közepe: $(1{,}15+3{,}45)/2$. A 2 V csak $h_0=1$-nél lenne jó.' },
          { when: { kind: 'number', value: 3.45, unit: 'V' }, msg: 'Ez a $+3$-as vett szint ($3h_0$), nem a küszöb.' },
          { when: { kind: 'number', value: 1.725, unit: 'V' }, msg: 'Ez $3h_0/2$. A küszöb a $h_0$ és $3h_0$ szint közepe: $(h_0+3h_0)/2=2h_0$.' },
        ],
        explain: `**Képlet:** $\\vartheta_1=\\dfrac{h_0+3h_0}{2}$

**Behelyettesítés:** $h_0\\mapsto1{,}15\\ \\mathrm{V}$, $3h_0\\mapsto3{,}45\\ \\mathrm{V}$

**Számolva:** $\\vartheta_1=4{,}6/2=2{,}3\\ \\mathrm{V}$

Küszöbök: $-2{,}3$; $0$; $+2{,}3\\ \\mathrm{V}$. A vett szint és a legközelebbi küszöb távolsága mindig $h_0=1{,}15\\ \\mathrm{V}$.`,
      },
      {
        id: 'c_szoros',
        prompt: 'c) A szemábra 16 esetéből számold ki a legszorosabbat: mekkora a minta, ha $d_k=+1$ és $d_{k-1}=-3$?',
        hints: ['Most az előző szimbólum $\\pm3$ is lehet, a farok így $3\\cdot0{,}25$-ig nő.', '$y=1{,}15\\cdot1+0{,}25\\cdot(-3)$'],
        expected: { kind: 'number', value: 0.4, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.9, unit: 'V' }, msg: 'Ez $d_{k-1}=-1$-gyel jönne ki. Négy szintnél az előző szimbólum $-3$ is lehet: $0{,}25\\cdot(-3)=-0{,}75$.' },
          { when: { kind: 'number', value: -1.9, unit: 'V' }, msg: 'Felcserélted a szerepeket: $h_0$ a **saját** ($d_k=+1$), $h_1$ az **előző** ($d_{k-1}=-3$) szimbólumot szorozza.' },
        ],
        explain: `**Képlet:** $y_k=h_0d_k+h_1d_{k-1}$. **Számolva:** $1{,}15-0{,}75=0{,}4\\ \\mathrm{V}>0$, tehát még helyesen $+1$-et döntünk.

| $d_k$ | $d_{k-1}=-3$ | $-1$ | $+1$ | $+3$ | helyes sáv |
|---|---|---|---|---|---|
| $+3$ | 2,7 | 3,2 | 3,7 | 4,2 | $y>2{,}3$ |
| $+1$ | 0,4 | 0,9 | 1,4 | 1,9 | $0<y<2{,}3$ |
| $-1$ | −1,9 | −1,4 | −0,9 | −0,4 | $-2{,}3<y<0$ |
| $-3$ | −4,2 | −3,7 | −3,2 | −2,7 | $y<-2{,}3$ |

Egyik minta sem lépi át a küszöbét (0 hibás eset). A legszorosabbak: 0,4 V (a 0-tól 0,4-re) és 1,9 V (a 2,3-tól 0,4-re).`,
      },
      {
        id: 'c_szem_kepl',
        prompt: 'c) Írd fel általánosan a függőleges szemnyílást $h_0$, $h_1$ és a szintszám ($M$) függvényében!',
        hints: [
          'A legrosszabb áthallás $(M-1)h_1$ (az előző szimbólum a legnagyobb értékkel dolgozik a minta ellen).',
          'Egy szintcsoport a küszöbtől $h_0-(M-1)h_1$-re marad; a szem két csoport között van, mindkét oldalról ennyi.',
        ],
        expected: { kind: 'formula', expr: '2*(h_0 - (M-1)*h_1)', vars: { h_0: [1, 2], h_1: [0.05, 0.3], M: [2, 8] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'h_0 - (M-1)*h_1', vars: { h_0: [1, 2], h_1: [0.05, 0.3], M: [2, 8] } }, msg: 'Ez a minta és a küszöb távolsága a legrosszabb esetben; a szem a két szomszédos csoport **között** van, ez ennek kétszerese.' },
          { when: { kind: 'formula', expr: '2*(h_0 - M*h_1)', vars: { h_0: [1, 2], h_1: [0.05, 0.3], M: [2, 8] } }, msg: 'A legnagyobb $\\lvert d_{k-1}\\rvert$ nem $M$, hanem $M-1$ (négy szintnél 3).' },
        ],
        explain: 'Szemnyílás $=2\\big(h_0-(M-1)h_1\\big)$; a szem nyitott, ha ez pozitív, azaz $h_0>(M-1)h_1$.',
      },
      {
        id: 'c_szem',
        prompt: 'c) Mekkora a négyszintű szem függőleges nyílása?',
        hints: ['$M=4$: a legrosszabb áthallás $3\\cdot0{,}25=0{,}75\\ \\mathrm{V}$.', '$2\\,(1{,}15-0{,}75)$'],
        expected: { kind: 'number', value: 0.8, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.4, unit: 'V' }, msg: 'Ez a minta és a küszöb távolsága. A szem a $+1$-es csoport teteje (1,9) és a $+3$-as alja (2,7) között van: kétszer ennyi.' },
          { when: { kind: 'number', value: 1.8, unit: 'V' }, msg: 'Ez kétszintű ($M=2$) szemre jönne ki. Négy szintnél $(M-1)h_1=3\\cdot0{,}25$.' },
        ],
        explain: `**Képlet:** $2\\big(h_0-(M-1)h_1\\big)$

**Behelyettesítés:** $h_0\\mapsto1{,}15\\ \\mathrm{V}$, $h_1\\mapsto0{,}25\\ \\mathrm{V}$, $M\\mapsto4$

**Számolva:** $2\\,(1{,}15-0{,}75)=0{,}8\\ \\mathrm{V}$

A táblázatból is: $2{,}7-1{,}9=0{,}8\\ \\mathrm{V}$. A szemábra négy, 0,8 V magas nyitott szemet mutat, a küszöbvonalak a szemek közepén futnak.`,
      },
      {
        id: 'c_alkalmas',
        prompt: 'c) Alkalmas-e ez az elemi jel négyszintű rendszer üzemeltetésére? (igen/nem)',
        hints: ['Teljesül-e $h_0>(M-1)h_1$, azaz $1{,}15>3\\cdot0{,}25$?'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [
          { when: { kind: 'term', accept: ['nem'] }, msg: 'Nézd meg a feltételt: $1{,}15>3\\cdot0{,}25=0{,}75$ teljesül, a táblázatban 0 hibás eset van, a szem nyitott (0,8 V).' },
        ],
        explain: '**Igen, alkalmas:** $h_0=1{,}15>(M-1)h_1=0{,}75$, a szem nyitott (0,8 V). Nyolc szintre már nem volna jó: $7\\cdot0{,}25=1{,}75>1{,}15$.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| minta | $y_k=1{,}15\\,d_k+0{,}25\\,d_{k-1}$ V |
| a) időrések 1–6 | (−1,4 v. −0,9); 0,9; 1,4; −0,9; −1,4; 0,9 V |
| b) | **van ISI** (0,9 vagy 1,4 V), de hibás döntés nincs ($0{,}9>0$) |
| c) küszöbök | $0$, $\\pm2h_0=\\pm2{,}3$ V |
| c) szem | $1{,}15>3\\cdot0{,}25$: nyitott, 0,8 V — **alkalmas** |

**Csapdák:** „nincs ISI, mert jól döntünk” — összemossa a kettőt; a négyszintű küszöb $\\pm2h_0$, nem $\\pm2$ V.`,
  },
  {
    id: 'e20_2',
    exam: '2020/2',
    topic: 'pam',
    title: 'Bináris PAM ISI-vel, elemi jel 1,25 / 0,45',
    statement: `Egy $T$ jelzési idejű, bináris alapsávi PAM rendszer elemi jele: $h(t)=1{,}25\\ \\mathrm{V}$, ha $0<t<T$; $h(t)=0{,}45\\ \\mathrm{V}$, ha $T<t<2T$; máshol 0 (téglalap alakú, két lépcsős jel).

- a) Rajzolja fel az alapsávi PAM jelet, ha az átvinni kívánt bitsorozat …-0-1-1-0-0-1-…, és az 1-et $+1$, a 0-t pedig $-1$ értékű amplitúdó ($d_k$) jeleníti meg! (csatolja, vagy illessze be rajzát!)
- b) Keletkezik-e itt szimbólumközti áthallás, ha a mintavétel fázisa $T_0=3T/4$? (Indokolja válaszát itt is!)
- c) Rajzolja fel egy négyszintű jel szemábráját, ahol a $d_k$ értékek $-3,-1,+1,+3$ amplitúdójúak, és állapítsa meg, alkalmas-e ez az elemi jel négyszintű rendszer üzemeltetésére! Válaszát indokolja! (csatolja, vagy illessze be rajzát!)`,
    source: '2020.05.26. elővizsga (Moodle), 2. feladat (ALL-IN gyűjtemény)',
    start: `Ugyanaz a felépítés, mint a 2013-as feladatban, csak nagyobb a farok (0,45 az 1,25 mellett) — és ettől **ellentétes** lesz a végeredmény.

- Írd fel a minta képletét: a $3T/4$-es pontban a saját elemi jel első lépcsője és az előző szimbólum farka adódik össze.
- a) Időrésenként behelyettesítesz (saját bit, előző bit).
- b) Két szintnél a küszöb 0; nézd meg, a legrosszabb minta is a jó oldalán marad-e.
- c) Négy szintnél a küszöbök a vett szintek felezőpontjai ($0$ és $\\pm2h_0$). Ezután a 16 esetből keresd meg, melyik lép át egy küszöböt — gyanús minden eset, ahol az előző szimbólum $\\pm3$.`,
    steps: [
      {
        id: 'minta',
        prompt: 'Írd fel a $k$-adik időrés mintáját! Mekkora $y_k$, ha $d_k=+1$ és $d_{k-1}=+1$?',
        hints: [
          'A mintavétel $3T/4$-nél van. A saját elemi jel itt $h(3T/4)=h_0$, az előző szimbólumé $h(7T/4)=h_1$.',
          '$y_k=h_0d_k+h_1d_{k-1}=1{,}25\\cdot1+0{,}45\\cdot1$',
        ],
        expected: { kind: 'number', value: 1.7, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.25, unit: 'V' }, msg: 'Kimaradt az előző szimbólum farka. $7T/4<2T$, tehát a $0{,}45$-ös farok még jelen van: $y_k=h_0d_k+h_1d_{k-1}$.' },
          { when: { kind: 'number', value: 0.8, unit: 'V' }, msg: 'Az előző szimbólum is $+1$, a farok **hozzáadódik**: $1{,}25+0{,}45$.' },
        ],
        explain: `**Képlet:** $y_k=h_0\\,d_k+h_1\\,d_{k-1}$

**Behelyettesítés:** $h_0\\mapsto1{,}25\\ \\mathrm{V}$, $h_1\\mapsto0{,}45\\ \\mathrm{V}$, $d_k\\mapsto+1$, $d_{k-1}\\mapsto+1$

**Számolva:** $y_k=1{,}25\\,d_k+0{,}45\\,d_{k-1}$; most $1{,}25+0{,}45=1{,}7\\ \\mathrm{V}$

A kettővel korábbi szimbólum elemi jele ($11T/4>2T$) már nulla, ezért csak két tag van.`,
      },
      {
        id: 'a_2',
        prompt: 'a) A bitsor …-0-1-1-0-0-1-…, $d=-1,+1,+1,-1,-1,+1$. Mekkora a jel a **2. időrésben**?',
        hints: ['$d_2=+1$, az előző $d_1=-1$.', '$1{,}25\\cdot(+1)+0{,}45\\cdot(-1)$'],
        expected: { kind: 'number', value: 0.8, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.7, unit: 'V' }, msg: 'Az előző bit 0 volt ($d_1=-1$): a farok **levonódik**.' },
          { when: { kind: 'number', value: 1.25, unit: 'V' }, msg: 'Kimaradt az áthallás ($h_1d_1=-0{,}45$).' },
        ],
        explain: '**Számolva:** $y_2=1{,}25-0{,}45=0{,}8\\ \\mathrm{V}$. Bitváltás után az előző farok a jel ellen dolgozik.',
      },
      {
        id: 'a_5',
        prompt: 'a) Mekkora a jel az **5. időrésben** (bit 0, előtte is 0)?',
        hints: ['$d_5=-1$, $d_4=-1$.'],
        expected: { kind: 'number', value: -1.7, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -0.8, unit: 'V' }, msg: 'Az előző bit is 0 ($d_4=-1$): a farok $-0{,}45$, ez a $-1{,}25$-höz **hozzáadódik**.' },
          { when: { kind: 'number', value: 1.7, unit: 'V' }, msg: 'Előjelhiba: a 0 bit $d=-1$, a jel negatív.' },
        ],
        explain: `**Számolva:** $y_5=-1{,}25-0{,}45=-1{,}7\\ \\mathrm{V}$. A teljes rajz értékei:

| időrés | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| bit | 0 | 1 | 1 | 0 | 0 | 1 |
| $d_{k-1}$ | ±1 | −1 | +1 | +1 | −1 | −1 |
| $y_k$ [V] | −1,7 / −0,8 | 0,8 | 1,7 | −0,8 | −1,7 | 0,8 |

Az 1. időrés két értéke azért, mert az előtte lévő bit ismeretlen (…).`,
      },
      {
        id: 'b',
        prompt: 'b) Melyik állítás igaz a kétszintű rendszerre ($3T/4$-es mintavétel, küszöb 0)?',
        hints: ['A négy minta: $\\pm1{,}25\\pm0{,}45$. Függ-e a minta az előző bittől? Átkerül-e valamelyik a 0 túloldalára?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Van ISI (a minta 0,8 vagy 1,7 V), de hibás döntést nem okoz, mert $0{,}8>0$.', correct: true },
            { text: 'Nincs ISI, mert minden minta a jó oldalon van.', why: 'A hibátlan döntés nem jelenti azt, hogy nincs áthallás. Ugyanarra a $d_k$-ra kétféle minta jön ki, tehát **van** ISI.' },
            { text: 'Van ISI, és hibás döntést is okoz, mert $0{,}45$ nem nulla.', why: 'Két szintnél csak az számít, hogy $h_0-h_1=0{,}8>0$: a legkisebb pozitív minta is a 0-s küszöb fölött marad.' },
            { text: 'Nincs ISI, mert a mintavétel a jelzési időn belül ($3T/4<T$) van.', why: 'A saját elemi jel valóban a jelzési időn belül van, de az **előző** szimbólum farka ($h(7T/4)=0{,}45$) is beleszól.' },
          ],
        },
        explain: `| $d_k$ | $d_{k-1}=-1$ | $d_{k-1}=+1$ | döntés ($\\vartheta=0$) |
|---|---|---|---|
| $+1$ | $0{,}8$ | $1{,}7$ | mindkettő $>0$: jó |
| $-1$ | $-1{,}7$ | $-0{,}8$ | mindkettő $<0$: jó |

**Van** szimbólumközti áthallás, de két szintnél a 0,45-ös farok nem viszi át az 1,25-ös jelet a 0-n.`,
      },
      {
        id: 'c_kuszob_kepl',
        prompt: 'c) Írd fel a négyszintű rendszer felső döntési küszöbét ($+1$ és $+3$ között) $h_0$-lal! (írd `h_0`-ként)',
        hints: ['Áthallás nélkül a vett szintek $h_0\\cdot1$ és $h_0\\cdot3$. A küszöb a kettő felezőpontja.'],
        expected: { kind: 'formula', expr: '2*h_0', vars: { h_0: [0.5, 3] } },
        mistakes: [
          { when: { kind: 'formula', expr: '1.5*h_0', vars: { h_0: [0.5, 3] } }, msg: 'Ez $3h_0/2$. A küszöb a két vett szint közepe: $(h_0+3h_0)/2$.' },
          { when: { kind: 'formula', expr: 'h_0', vars: { h_0: [0.5, 3] } }, msg: 'A $h_0$ maga a $+1$-es vett szint. A küszöb a $+1$-es és $+3$-as szint között van.' },
        ],
        explain: '$\\vartheta_1=\\dfrac{h_0+3h_0}{2}=2h_0$, mert onnan a két szomszédos vett szint egyforma messze van ($h_0$-ra). Hasonlóan $\\vartheta_0=0$, $\\vartheta_{-1}=-2h_0$.',
      },
      {
        id: 'c_kuszob',
        prompt: 'c) Mekkora ez a küszöb ennél az elemi jelnél?',
        hints: ['A vett szintek $1{,}25$ és $3{,}75\\ \\mathrm{V}$.', '$(1{,}25+3{,}75)/2$'],
        expected: { kind: 'number', value: 2.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A hallgatói megoldás is 2-es küszöbbel számolt — ez hiba. A 2 a $d_k$-értékek ($+1$, $+3$) közepe; a küszöb a **vett** szintek közepe: $(1{,}25+3{,}75)/2$.' },
          { when: { kind: 'number', value: 3.75, unit: 'V' }, msg: 'Ez a $+3$-as vett szint ($3h_0$), nem a küszöb.' },
        ],
        explain: `**Képlet:** $\\vartheta_1=\\dfrac{h_0+3h_0}{2}$

**Behelyettesítés:** $h_0\\mapsto1{,}25\\ \\mathrm{V}$, $3h_0\\mapsto3{,}75\\ \\mathrm{V}$

**Számolva:** $\\vartheta_1=5/2=2{,}5\\ \\mathrm{V}$

Küszöbök: $-2{,}5$; $0$; $+2{,}5\\ \\mathrm{V}$. A vett szint és a legközelebbi küszöb távolsága $h_0=1{,}25\\ \\mathrm{V}$.`,
      },
      {
        id: 'c_minta',
        prompt: 'c) Mekkora a minta, ha $d_k=+1$ és az előző szimbólum $d_{k-1}=+3$?',
        hints: ['$y=1{,}25\\cdot1+0{,}45\\cdot3$'],
        expected: { kind: 'number', value: 2.6, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.7, unit: 'V' }, msg: 'Ez $d_{k-1}=+1$-gyel jönne ki. Négy szintnél az előző szimbólum $+3$ is lehet: $0{,}45\\cdot3=1{,}35$.' },
          { when: { kind: 'number', value: 4.2, unit: 'V' }, msg: 'Felcserélted a szerepeket: $h_0$ a saját ($+1$), $h_1$ az előző ($+3$) szimbólumot szorozza: $1{,}25\\cdot1+0{,}45\\cdot3$.' },
        ],
        explain: '**Képlet:** $y_k=h_0d_k+h_1d_{k-1}$. **Behelyettesítés:** $d_k\\mapsto+1$, $d_{k-1}\\mapsto+3$. **Számolva:** $1{,}25+1{,}35=2{,}6\\ \\mathrm{V}$. Ez **a 2,5 V-os küszöb fölött** van: a vevő $+3$-at dönt $+1$ helyett — hibás döntés (és csak 0,1 V-tal, nem „bőven”).',
      },
      {
        id: 'c_atlep',
        prompt: 'c) Melyik eset ad még hibás döntést, mert **a 0-s küszöböt** lépi át?',
        hints: ['A 0-hoz a $\\pm1$-es szimbólumok vannak legközelebb. Melyik előző szimbólum húzza őket a legerősebben a 0 felé?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$d_k=+1$, $d_{k-1}=-3$: $1{,}25-1{,}35=-0{,}1\\ \\mathrm{V}<0$', correct: true },
            { text: '$d_k=+1$, $d_{k-1}=-1$: $1{,}25-0{,}45=0{,}8\\ \\mathrm{V}$', why: '$0{,}8>0$, ez még jó döntés. Csak a $\\pm3$-as előző szimbólum farka ($1{,}35$) nagyobb a $h_0=1{,}25$-nél.' },
            { text: '$d_k=+3$, $d_{k-1}=-3$: $3{,}75-1{,}35=2{,}4\\ \\mathrm{V}$', why: 'Ez is hibás, de nem a 0-s, hanem a $2{,}5$-ös küszöböt lépi át (lefelé, $+1$-et döntünk).' },
            { text: '$d_k=-1$, $d_{k-1}=-3$: $-1{,}25-1{,}35=-2{,}6\\ \\mathrm{V}$', why: 'Ez is hibás, de a $-2{,}5$-ös küszöböt lépi át ($-3$-at döntünk), nem a 0-t.' },
          ],
        },
        explain: `Mind a 16 eset ($y_k=1{,}25\\,d_k+0{,}45\\,d_{k-1}$ V):

| $d_k$ | $d_{k-1}=-3$ | $-1$ | $+1$ | $+3$ | helyes sáv |
|---|---|---|---|---|---|
| $+3$ | **2,4** | 3,3 | 4,2 | 5,1 | $y>2{,}5$ |
| $+1$ | **−0,1** | 0,8 | 1,7 | **2,6** | $0<y<2{,}5$ |
| $-1$ | **−2,6** | −1,7 | −0,8 | **0,1** | $-2{,}5<y<0$ |
| $-3$ | −5,1 | −4,2 | −3,3 | **−2,4** | $y<-2{,}5$ |

A félkövér minták hibás döntést adnak: mindegyiknél az előző szimbólum $\\pm3$ volt.`,
      },
      {
        id: 'c_db',
        prompt: 'c) A 16 esetből hány ad hibás döntést?',
        hints: ['Számold meg a táblázat félkövér elemeit: soronként azok, ahol $d_{k-1}=\\pm3$ a minta ellen dolgozik.'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Nem csak a 0-s küszöböt kell nézni: a $\\pm2{,}5$-ös küszöböket is átlépik minták (pl. 2,6 és 2,4).' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A szélső ($\\pm3$-as) szimbólumoknál is van egy-egy hiba: $3{,}75-1{,}35=2{,}4<2{,}5$ és szimmetrikusan $-2{,}4>-2{,}5$.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'A $+3$-as sorban felfelé nincs küszöb (és a $-3$-asban lefelé), oda a farok nem okoz hibát. A középső két sorban 2–2, a szélsőkben 1–1 hiba van.' },
        ],
        explain: '**6 hibás eset:** $+1$ sorban 2 ($-0{,}1$ és $2{,}6$), $-1$ sorban 2 ($-2{,}6$ és $0{,}1$), $+3$ és $-3$ sorban 1–1 ($2{,}4$, $-2{,}4$). Minden hiba oka: $3\\cdot0{,}45=1{,}35>1{,}25$.',
      },
      {
        id: 'c_szem',
        prompt: 'c) A legrosszabb eset: mekkora a „szemnyílás”, $2\\big(h_0-(M-1)h_1\\big)$?',
        hints: ['$M=4$, $(M-1)h_1=3\\cdot0{,}45$.', '$2\\,(1{,}25-1{,}35)$'],
        expected: { kind: 'number', value: -0.2, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.2, unit: 'V' }, msg: 'Az előjel számít: $1{,}25-1{,}35<0$. A negatív érték azt jelenti, hogy a szem **zárt** (a csoportok 0,2 V-tal átfednek).' },
          { when: { kind: 'number', value: 1.6, unit: 'V' }, msg: 'Ez kétszintű szemre ($M=2$) jönne ki. Négy szintnél a legrosszabb farok $3\\cdot0{,}45$.' },
          { when: { kind: 'number', value: -0.1, unit: 'V' }, msg: 'Ez $h_0-(M-1)h_1$; a szemnyílás ennek kétszerese.' },
        ],
        explain: `**Képlet:** szemnyílás $=2\\big(h_0-(M-1)h_1\\big)$

**Behelyettesítés:** $h_0\\mapsto1{,}25\\ \\mathrm{V}$, $h_1\\mapsto0{,}45\\ \\mathrm{V}$, $M\\mapsto4$

**Számolva:** $2\\,(1{,}25-1{,}35)=-0{,}2\\ \\mathrm{V}$

A negatív nyílás: a $+3$-as csoport alja (2,4) a $+1$-es teteje (2,6) alatt van — a szemábrán a szomszédos vonalcsoportok átfednek, a küszöbvonalak átmennek rajtuk.`,
      },
      {
        id: 'c_alkalmas',
        prompt: 'c) Alkalmas-e ez az elemi jel négyszintű üzemre? (igen/nem)',
        hints: ['$h_0>(M-1)h_1$? $1{,}25$ vs. $3\\cdot0{,}45$.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [
          { when: { kind: 'term', accept: ['igen'] }, msg: 'Két szintnél még jó volt, de négynél az előző $\\pm3$-as szimbólum farka $1{,}35\\ \\mathrm{V}>h_0=1{,}25\\ \\mathrm{V}$: 6 hibás eset, zárt szem.' },
        ],
        explain: '**Nem alkalmas:** $h_0=1{,}25<(M-1)h_1=1{,}35$, a szem zárt, 16-ból 6 eset hibás döntést ad. (A 2013-as, 1,15/0,25-ös elemi jelnél épp fordítva: $1{,}15>0{,}75$, alkalmas.)',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| minta | $y_k=1{,}25\\,d_k+0{,}45\\,d_{k-1}$ V |
| a) időrések 1–6 | (−1,7 v. −0,8); 0,8; 1,7; −0,8; −1,7; 0,8 V |
| b) | **van ISI** (0,8 vagy 1,7 V), hibás döntés nincs ($0{,}8>0$) |
| c) küszöbök | $0$, $\\pm2h_0=\\pm2{,}5$ V |
| c) | 6 hibás eset a 16-ból; $1{,}25<3\\cdot0{,}45$: zárt szem — **nem alkalmas** |

**Csapdák:** a küszöb $2h_0=2{,}5$ V, nem 2 V (a 2,6 csak 0,1 V-tal van fölötte); a b)-re „van ISI, csak nem okoz hibát”. Mindig a teljes táblázattal vagy a $h_0>(M-1)h_1$ feltétellel dönts.`,
  },
]
