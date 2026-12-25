import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema06.tex (6. fejezet: Digitális alapsávi átvitel, PAM, ISI), 1–15. feladat.
// Kihagyva (az elővizsgák közt ugyanazokkal a számokkal): 1. feladat = 2020/2 (f05_pam.ts, e20_2), 7. feladat = 2013/9 (f05_pam.ts, e13_9).

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2.
  {
    id: 'tk06_02',
    exam: 'TK 6.2',
    topic: 'tk06',
    title: 'Elemi jel 1,05 és 0,15: két-, négy-, nyolcszintű',
    statement: `$T$ jelzési idejű, bináris ($d_k=\\pm1$) alapsávi PAM, az elemi jel $h(t)$: 1,05 a $[0,T]$, 0,15 a $[T,2T]$ szakaszon.

- a) Rajzolja fel a PAM jelet az 1-0-1-1-1-0 bitsorozatra ($1\\to+1$, $0\\to-1$)!
- b) Keletkezik-e szimbólumközti áthallás?
- c) Milyen mintákat ad a mintavevő?
- d) Illesztett szűrővel ISI-mentessé tehető-e a rendszer?
- e) Alkalmas-e négyszintű rendszerre ($d_k=\\pm1,\\pm3$)?
- f) És nyolcszintűre ($\\pm1,\\pm3,\\pm5,\\pm7$)?`,
    source: 'Tankönyv 6. fejezet, 2. feladat · ALL-IN 116–117., 121. o. (aiD_6_2, aiD_6_9)',
    start: `Az elemi jel két jelzési idő hosszú, ezért minden időrésben **két** elemi jel darabja adódik össze: a saját szimbólum eleje ($h_0$) és az előző szimbólum farka ($h_1$). Először ezt a mintaképletet írd fel, minden alkérdés erre épül.

- a) Időrésenként behelyettesítesz (saját bit, előző bit); az utolsó bit után még egy időrésben ott a farok.
- b), c) Két szintnél a küszöb 0: nézd meg, a legrosszabb minta is a jó oldalon marad-e.
- e), f) Több szintnél a küszöbök a névleges szintek között félúton vannak ($0$, $\\pm2h_0$, …), az áthallás legrosszabb esetben $(M-1)h_1$.
- d) Gondold végig, mi ellen véd az illesztett szűrő.`,
    steps: [
      {
        id: 'a_2',
        prompt: 'a) Mekkora a PAM jel a 2. időrésben (a bit 0, előtte 1 volt)?',
        hints: [
          'A jel az időrésben: $s_k=h_0d_k+h_1d_{k-1}$.',
          '$d_2=-1$, $d_1=+1$: $s_2=1{,}05\\cdot(-1)+0{,}15\\cdot(+1)$.',
        ],
        expected: { kind: 'number', value: -0.9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -1.05, unit: '' }, msg: 'Kimaradt az előző szimbólum farka. Az 1. bit elemi jele a 2. időrésben még $+0{,}15$-tel jelen van.' },
          { when: { kind: 'number', value: -1.2, unit: '' }, msg: 'Az előző bit **1** volt ($d_1=+1$), így a farka $+0{,}15$, ez csökkenti az abszolút értéket: $-1{,}05+0{,}15$.' },
        ],
        explain: `**Képlet:** $s_k=h_0d_k+h_1d_{k-1}$

**Behelyettesítés:** $h_0\\mapsto1{,}05$, $h_1\\mapsto0{,}15$, $d_2\\mapsto-1$, $d_1\\mapsto+1$

**Számolva:** $s_2=-1{,}05+0{,}15=-0{,}9$

A teljes sor: $1{,}05;\\ -0{,}9;\\ 0{,}9;\\ 1{,}2;\\ 1{,}2;\\ -0{,}9;\\ -0{,}15$.`,
      },
      {
        id: 'a_7',
        prompt: 'a) Mekkora a jel a 7. időrésben, vagyis az utolsó (0) bit **után**?',
        hints: [
          'Új szimbólum már nincs, de az utolsó elemi jel két jelzési időre nyúlik.',
          '$s_7=h_1d_6=0{,}15\\cdot(-1)$',
        ],
        expected: { kind: 'number', value: -0.15, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A jel nem ér véget az utolsó bit időrésével: az elemi jel második szakasza (0,15) még egy jelzési időn át ott van.' },
          { when: { kind: 'number', value: 0.15, unit: '' }, msg: 'Az utolsó bit 0, tehát $d_6=-1$: a farok is negatív.' },
        ],
        explain: '**Képlet:** $s_7=h_1d_6$. **Behelyettesítés:** $0{,}15\\cdot(-1)$. **Számolva:** $-0{,}15$. A rajz tehát hét időrésen át tart, az utolsó egy kis negatív lépcső.',
      },
      {
        id: 'b_isi',
        prompt: 'b) Keletkezik-e szimbólumközti áthallás? (igen/nem)',
        hints: ['Függ-e egy időrés értéke az előző bittől? Hasonlítsd össze a 3. és a 4. időrést (mindkettő 1-es bit).'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A minta $0{,}9$ vagy $1{,}2$ aszerint, mi volt az előző bit: ez maga az áthallás. Az más kérdés, hogy két szintnél még nem okoz hibás döntést.' }],
        explain: 'Van ISI: az előző szimbólum farka ($0{,}15d_{k-1}$) hozzáadódik a mintához. Ugyanaz az 1-es bit egyszer 0,9, máskor 1,2 mintát ad.',
      },
      {
        id: 'c_min',
        prompt: 'c) Kétszintű esetben mekkora a minták **legkisebb abszolút értéke**?',
        hints: ['A minták $\\pm(1{,}05\\pm0{,}15)$.', 'A legrosszabb, ha az előző bit ellentétes: $1{,}05-0{,}15$.'],
        expected: { kind: 'number', value: 0.9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.05, unit: '' }, msg: 'Ez a névleges szint ($h_0$). Az ellentétes előjelű előző szimbólum farka ezt csökkenti.' },
          { when: { kind: 'number', value: 1.2, unit: '' }, msg: 'Ez a **legnagyobb** minta (azonos előző bit). A döntés szempontjából a legkisebb számít.' },
        ],
        explain: '**Képlet:** $x_{\\min}=h_0-h_1$. **Behelyettesítés:** $1{,}05-0{,}15$. **Számolva:** $0{,}9>0$. A minták $\\pm0{,}9$ és $\\pm1{,}2$; mind a jó oldalon van, a kétszintű döntés hibátlan.',
      },
      {
        id: 'd_illesztett',
        prompt: 'd) Illesztett szűrővel ISI-mentessé tehető-e a rendszer?',
        hints: ['Mi ellen optimális az illesztett szűrő: a zaj vagy az áthallás ellen?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: az illesztett szűrő a fehér zaj ellen optimális, az ISI marad', correct: true },
            { text: 'Igen: az illesztett szűrő mindig Nyquist-feltételt teljesítő jelet ad', why: 'Az illesztett szűrő a jel-zaj viszonyt maximalizálja a mintavételi pillanatban. A Nyquist-feltételt a teljes átvitel alakja dönti el, ezt külön kell biztosítani.' },
            { text: 'Igen: a szűrő levágja az elemi jel második szakaszát', why: 'Lineáris szűrő nem „vágja le” az időbeli farkat; az elemi jel ettől még két időrésre nyúlik.' },
            { text: 'Nem, mert bináris jelnél illesztett szűrőt nem lehet használni', why: 'Illesztett szűrőt bármilyen PAM-nál lehet használni. A gond az, hogy az ISI-t nem ez szünteti meg.' },
          ],
        },
        explain: 'Az illesztett szűrő a **zaj** elleni optimum ($H_V\\propto H_A^*$), az áthallást nem szünteti meg: az elemi jel ettől még két időrésre nyúlik.',
      },
      {
        id: 'e_kuszob',
        prompt: 'e) Négyszintű rendszerben hol van a felső döntési küszöb (a $+1$ és $+3$ szint között)?',
        hints: ['A névleges szintek $h_0d$: $\\pm1{,}05$ és $\\pm3{,}15$.', 'A küszöb félúton: $2h_0$.'],
        expected: { kind: 'number', value: 2.1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A 2 a szimbólumértékek ($1$ és $3$) felezőpontja. A vett szintek $h_0$-lal szorzódnak: $2h_0=2{,}1$.' },
          { when: { kind: 'number', value: 1.05, unit: '' }, msg: 'Ez maga a $+1$-es szint ($h_0$). A küszöb a $h_0$ és $3h_0$ között félúton van.' },
        ],
        explain: '**Képlet:** $x_\\mathrm{k}=\\dfrac{h_0+3h_0}{2}=2h_0$. **Behelyettesítés:** $h_0\\mapsto1{,}05$. **Számolva:** $2{,}1$. A küszöbök tehát $0$ és $\\pm2{,}1$.',
      },
      {
        id: 'e_legrosszabb',
        prompt: 'e) Négyszintű esetben $d_k=+1$-nél mekkora a legkisebb lehetséges minta?',
        hints: ['A szomszéd most $\\pm3$ is lehet, az áthallás legfeljebb $3h_1$.', '$1{,}05-3\\cdot0{,}15$'],
        expected: { kind: 'number', value: 0.6, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.9, unit: '' }, msg: 'Ez a kétszintű legrosszabb eset. Négy szintnél az előző szimbólum $-3$ is lehet: $1{,}05-3\\cdot0{,}15$.' },
          { when: { kind: 'number', value: 0.45, unit: '' }, msg: 'Ez csak az áthallás ($3\\cdot0{,}15$). Ezt a névleges szintből ($1{,}05$) kell levonni.' },
        ],
        explain: `**Képlet:** $x_{\\min}=h_0-3h_1$

**Behelyettesítés:** $h_0\\mapsto1{,}05$, $h_1\\mapsto0{,}15$

**Számolva:** $0{,}6>0$, és a felső szélső eset $1{,}05+0{,}45=1{,}5<2{,}1$; a $+3$-as szintnél $3{,}15-0{,}45=2{,}7>2{,}1$. A szem nyitott: **négy szintre alkalmas**.`,
      },
      {
        id: 'f_legrosszabb',
        prompt: 'f) Nyolcszintű esetben $d_k=+1$-nél mekkora a legkisebb lehetséges minta?',
        hints: ['Az előző szimbólum most $-7$ is lehet.', '$1{,}05-7\\cdot0{,}15$'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.6, unit: '' }, msg: 'Ez a négyszintű eset. Nyolc szintnél a szomszéd $\\pm7$ is lehet: $1{,}05-7\\cdot0{,}15$.' },
          { when: { kind: 'number', value: 0.9, unit: '' }, msg: 'Ez a kétszintű eset. Nyolc szintnél az áthallás legfeljebb $7h_1$.' },
        ],
        explain: '**Képlet:** $x_{\\min}=h_0-7h_1$. **Behelyettesítés:** $1{,}05-7\\cdot0{,}15$. **Számolva:** $1{,}05-1{,}05=0$. A minta pont a küszöbre esik, a szem bezárult.',
      },
      {
        id: 'f_alkalmas',
        prompt: 'f) Alkalmas-e az elemi jel nyolcszintű rendszerre? (igen/nem)',
        hints: ['A legrosszabb minta éppen a 0 küszöbön van: a legkisebb zaj is hibát okoz.'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A legrosszabb minta $0$, vagyis pontosan a küszöbön ül: nincs tartalék, a szem zárt. Ez nem alkalmas.' }],
        explain: 'Nem alkalmas: $7\\cdot0{,}15=1{,}05=h_0$, a szem nyílása nulla.',
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) jel | $1{,}05;\\ -0{,}9;\\ 0{,}9;\\ 1{,}2;\\ 1{,}2;\\ -0{,}9;\\ -0{,}15$ |
| b), c) | van ISI, minták $\\pm0{,}9$, $\\pm1{,}2$, a döntés hibátlan |
| d) | illesztett szűrővel **nem** tehető ISI-mentessé |
| e) $M=4$ | legrosszabb $0{,}6$: alkalmas |
| f) $M=8$ | legrosszabb $0$: nem alkalmas |

**Csapda:** a szomszéd legnagyobb értéke $M-1$, nem 1; az áthallás a szintszámmal nő.`,
  },
  // ------------------------------------------------------------------ 3.
  {
    id: 'tk06_03',
    exam: 'TK 6.3',
    topic: 'tk06',
    title: '$H(f)=h_0T\\cos^2(\\pi fT/2)$ elemi jel',
    statement: `$T$ jelzési idejű, bináris ($d_k=\\pm1$) alapsávi PAM, az elemi jel spektruma $H(f)=h_0T\\cos^2\\!\\left(\\tfrac\\pi2fT\\right)$, ha $|f|<1/T$, egyébként 0.

- a) Rajzolja fel léptékhelyesen!
- b) Elkerülhető-e az ISI?
- c) Milyen lehet a vevőszűrő, ha a rendszert szélessávú additív zajra optimalizáljuk? Rajzolja fel!
- d) Okoz-e ISI-t egy 1200 Hz-es aluláteresztő szűrő, ha $T=833\\ \\mu\\mathrm{s}$?`,
    source: 'Tankönyv 6. fejezet, 3. feladat · ALL-IN 118–119. o. (aiD_6_3)',
    start: `A $\\cos^2x=\\tfrac12(1+\\cos2x)$ azonossággal hozd a spektrumot ismert alakra: ebből látszik, milyen típusú és mekkora lekerekítésű.

- a) Három pont elég a rajzhoz: $f=0$, $f=1/(2T)$, $f=1/T$.
- b) Nyquist-feltétel: a $1/T$-nként eltolt másolatok összege legyen állandó. A $[0,1/T]$ sávban két másolat fed át.
- c) Fehér zajra illesztett szűrő: az adó és a vevő egyformán osztozik a teljes átvitelen.
- d) Hasonlítsd össze a jel sávszélességét a szűrő határfrekvenciájával.`,
    steps: [
      {
        id: 'alfa',
        prompt: 'a) A spektrum emelt koszinusz alakú. Mekkora a lekerekítési tényezője, $\\alpha$?',
        hints: [
          'Átalakítva: $H(f)=\\dfrac{h_0T}{2}(1+\\cos\\pi fT)$, ez $0$-tól egészen $1/T$-ig cseng le.',
          'A lecsengés $\\dfrac{1-\\alpha}{2T}$-től $\\dfrac{1+\\alpha}{2T}$-ig tart. Itt $0$-tól $1/T$-ig.',
        ],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Nincs lapos rész: a spektrum már $f=0$-tól csökken. Ez a 100 %-os lekerekítés, $\\alpha=1$.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: '$\\alpha=0$ az ideális négyszög spektrum lenne. Ez végig lekerekített.' },
        ],
        explain: '**Képlet:** $\\cos^2x=\\tfrac12(1+\\cos2x)$. **Behelyettesítés:** $x\\mapsto\\tfrac\\pi2fT$. **Számolva:** $H(f)=\\tfrac{h_0T}{2}(1+\\cos\\pi fT)$. Ez $f=0$-tól $1/T$-ig lecsengő, 100 %-os ($\\alpha=1$) emelt koszinusz.',
      },
      {
        id: 'felertek',
        prompt: 'a) Mekkora a spektrum $f=1/(2T)$-nél, $h_0T$ egységében?',
        hints: ['$\\cos^2(\\pi/4)=?$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.707, unit: '' }, msg: 'Ez $\\cos(\\pi/4)$, a négyzetre emelés kimaradt: $\\cos^2(\\pi/4)=1/2$.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A spektrum csak $f=1/T$-nél nulla. $1/(2T)$-nél éppen a fele.' },
        ],
        explain: '**Behelyettesítés:** $H\\!\\left(\\tfrac1{2T}\\right)=h_0T\\cos^2\\tfrac\\pi4$. **Számolva:** $\\tfrac12h_0T$. A rajz: $f=0$-ban $h_0T$, $\\pm1/(2T)$-nél a fele, $\\pm1/T$-nél 0, egy szimmetrikus „púp”.',
      },
      {
        id: 'b_nyquist',
        prompt: 'b) Elkerülhető-e az ISI, és miért?',
        hints: ['Told el a spektrumot $1/T$-vel: $\\cos^2(\\tfrac\\pi2fT-\\tfrac\\pi2)=\\sin^2(\\tfrac\\pi2fT)$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen: $H(f)+H(f-1/T)=h_0T(\\cos^2+\\sin^2)$ állandó', correct: true },
            { text: 'Nem: a spektrum nem négyszög, ezért mindig van ISI', why: 'Nem kell négyszög spektrum. A Nyquist-feltétel csak azt kéri, hogy az eltolt másolatok összege állandó legyen, ez itt teljesül.' },
            { text: 'Nem: a sávszélesség ($1/T$) nagyobb, mint $1/(2T)$', why: 'Az $1/(2T)$ a **legkisebb** szükséges sáv. Szélesebb sávval is lehet ISI-mentes, ha a lecsengés pontszimmetrikus az $1/(2T)$ pontra.' },
            { text: 'Igen, de csak akkor, ha $h_0=1$', why: 'A $h_0$ csak skáláz, a feltétel tetszőleges $h_0$-ra teljesül.' },
          ],
        },
        explain: 'A $[0,1/T]$ sávban $H(f)+H(f-1/T)=h_0T\\left[\\cos^2(\\tfrac\\pi2fT)+\\sin^2(\\tfrac\\pi2fT)\\right]=h_0T$, frekvenciafüggetlen. Teljesül a Nyquist-feltétel: **ISI-mentes**.',
      },
      {
        id: 'c_vevo',
        prompt: 'c) Mi az optimális vevőszűrő átvitele szélessávú (fehér) zajnál?',
        hints: ['Illesztett szűrőnél az adó- és vevőszűrő egyformán osztozik a teljes $H(f)$-en.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$H_V(f)\\propto\\cos(\\pi fT/2)$, ha $|f|<1/T$', correct: true },
            { text: '$H_V(f)\\propto\\cos^2(\\pi fT/2)$, ha $|f|<1/T$', why: 'Ez a teljes átvitel. Ha a vevő ezt valósítaná meg, az adónak négyszög szűrő maradna, és nem illeszkednének egymáshoz.' },
            { text: '$H_V(f)=1$, ha $|f|<1/(2T)$', why: 'Ez ideális aluláteresztő, levágná a lecsengés felét: ISI-t okozna, és nem illesztett.' },
            { text: '$H_V(f)\\propto\\sin(\\pi fT/2)$, ha $|f|<1/T$', why: 'A szinusz $f=0$-ban nulla, levágná az egyenáramú tartalmat. A gyök a koszinuszt adja.' },
          ],
        },
        explain: '$H_V=\\sqrt{H}\\propto\\cos(\\tfrac\\pi2fT)$, $|f|<1/T$: egy koszinusz-félhullám. Az arányossági tényező érdektelen, mert jelre és zajra egyformán hat.',
      },
      {
        id: 'd_sav',
        prompt: 'd) Hol ér véget a jel spektruma, ha $T=833\\ \\mu\\mathrm{s}$?',
        hints: ['A spektrum $f=1/T$-nél nulla lesz.', '$1/(833\\cdot10^{-6}\\ \\mathrm{s})$'],
        expected: { kind: 'number', value: 1200, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez $1/(2T)$, a félértékpont. A spektrum $\\alpha=1$ miatt egészen $1/T$-ig tart.' },
          { when: { kind: 'number', value: 2400, unit: 'Hz' }, msg: 'A $(1+\\alpha)/T$ a vivős (sáváteresztő) sávszélesség. Alapsávban $(1+\\alpha)/(2T)=1/T$.' },
        ],
        explain: '**Képlet:** $B=\\dfrac{1+\\alpha}{2T}=\\dfrac1T$. **Behelyettesítés:** $T\\mapsto833\\ \\mu\\mathrm{s}$. **Számolva:** $B\\approx1200\\ \\mathrm{Hz}$.',
      },
      {
        id: 'd_isi',
        prompt: 'd) Okoz-e ISI-t az 1200 Hz-es aluláteresztő szűrő? (igen/nem)',
        hints: ['Lehet-e olyan összetevő, amit a szűrő levág, ha a spektrum 1200 Hz-nél véget ér?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A jel spektruma $1/T\\approx1200\\ \\mathrm{Hz}$-nél már nulla, a szűrő semmit sem vág le belőle, tehát az elemi jel nem változik.' }],
        explain: 'Nem okoz: a jel sávja $1/T=1200\\ \\mathrm{Hz}$, a szűrő ennyit átenged, az elemi jel alakja (és Nyquist-tulajdonsága) megmarad.',
      },
    ],
    summary: `- a) 100 %-os ($\\alpha=1$) emelt koszinusz: $h_0T$ → $h_0T/2$ ($1/(2T)$) → 0 ($1/T$).
- b) ISI-mentes: $\\cos^2+\\sin^2=1$.
- c) $H_V\\propto\\cos(\\pi fT/2)$, $|f|<1/T$.
- d) $1/T=1200\\ \\mathrm{Hz}$: a szűrő nem okoz ISI-t.

**Csapda:** az optimális vevőszűrő a teljes átvitel **gyöke**, nem maga a $\\cos^2$.`,
  },
  // ------------------------------------------------------------------ 4.
  {
    id: 'tk06_04',
    exam: 'TK 6.4',
    topic: 'tk06',
    title: '$\\cos^2$ elemi jel időzítési hibával',
    statement: `Bináris PAM, az elemi jel $h(t)=h_0\\cos^2\\!\\left(\\frac\\pi2\\cdot\\frac{t-T}{T}\\right)$, ha $t\\in(0,2T)$, egyébként 0.

- a) Rajzolja fel!
- b) Elkerülhető-e az ISI, és hogyan választaná a mintavételi időpontokat?
- c) Milyen értékeket vehetnek fel a minták a $t_k=(1{,}1+k)T$ időpontokban ($\\Delta t_0=0{,}1T$ időzítési hiba)?
- d) Érdemes-e négy- vagy nyolcszintű átvitellel próbálkozni?
- e) Hogyan befolyásolja ezt a $\\Delta t_0=0{,}1T$ időzítési hiba?`,
    source: 'Tankönyv 6. fejezet, 4. feladat · ALL-IN 119–120. o. (aiD_6_4)',
    start: `Rajzold fel az elemi jelet: $0$-ban és $2T$-ben nulla, $T$-ben $h_0$. Utána rajzolj mellé egy $T$-vel későbbi és egy $T$-vel korábbi példányt is: a mintavételnél ezek értéke az áthallás.

- b) Keresd meg azt a pillanatot, ahol a saját jel csúcson van, a szomszédok pedig nullán.
- c) A $0{,}1T$ késésnél nézd meg, hol tart a saját jel és hol a szomszédok; csak egyikük nem nulla.
- d), e) A legrosszabb eset: a szomszéd a legnagyobb értékével ($M-1$) dolgozik a minta ellen.`,
    steps: [
      {
        id: 'a_fel',
        prompt: 'a) Mekkora az elemi jel $t=T/2$-ben, $h_0$ egységében?',
        hints: ['Az argumentum $t=T/2$-nél $\\frac\\pi2\\cdot(-\\frac12)=-\\frac\\pi4$.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.707, unit: '' }, msg: 'Ez $\\cos(\\pi/4)$, a négyzet kimaradt: $\\cos^2(\\pi/4)=1/2$.' }],
        explain: '**Behelyettesítés:** $h(T/2)=h_0\\cos^2(-\\pi/4)$. **Számolva:** $h_0/2$. A rajz: $0$-ban 0, $T/2$-ben $h_0/2$, $T$-ben $h_0$, $3T/2$-ben $h_0/2$, $2T$-ben 0.',
      },
      {
        id: 'b_hely',
        prompt: 'b) Hová tegyük a mintavételt, hogy ne legyen ISI?',
        hints: ['A szomszéd elemi jelek $T$-vel eltoltak. Hol nulla egy $(0,2T)$-n élő jel $T$-vel arrébb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A saját csúcsnál: $t_k=(k+1)T$', correct: true },
            { text: 'Az időrés elején: $t_k=kT$', why: 'Itt a saját elemi jel még nulla, a minta csak az előző szimbólumot látná.' },
            { text: 'Félúton: $t_k=(k+0{,}5)T$', why: 'Itt a saját jel $h_0/2$, és az előző szimbólum is $h_0/2$-vel lóg bele: erős ISI.' },
            { text: 'Bárhol, mert a $\\cos^2$ jel mindig ISI-mentes', why: 'Csak a jó fázisban. Máshol a szomszéd elemi jel nem nulla, lásd a c) részt.' },
          ],
        },
        explain: '$t=T$-ben $h(T)=h_0$, a szomszédok pedig a végpontjukon vannak: $h(0)=h(2T)=0$. Így $t_k=(k+1)T$-nél **ISI-mentes**.',
      },
      {
        id: 'c_sajat',
        prompt: 'c) $0{,}1T$ késésnél mekkora a saját elemi jel a mintában, $h(1{,}1T)/h_0$?',
        hints: ['Az argumentum $\\frac\\pi2\\cdot0{,}1=0{,}05\\pi$ (azaz $9°$).', '$\\cos^2(9°)$'],
        expected: { kind: 'number', value: 0.9755, unit: '', tol: 0.002 },
        mistakes: [{ when: { kind: 'number', value: 0.9877, unit: '' }, msg: 'Ez $\\cos(9°)$, a négyzetre emelés kimaradt.' }],
        explain: '**Képlet:** $h(1{,}1T)=h_0\\cos^2(0{,}05\\pi)$. **Behelyettesítés:** $0{,}05\\pi=9°$. **Számolva:** $0{,}9755\\,h_0$.',
      },
      {
        id: 'c_szomszed',
        prompt: 'c) Melyik szomszéd elemi jele nem nulla a késleltetett mintavételnél?',
        hints: ['Az előző szimbólum elemi jele $2{,}1T$-nél tartana, a következőé $0{,}1T$-nél.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A következő: annál $0{,}1T$-nél tartunk', correct: true },
            { text: 'Az előző: annál $2{,}1T$-nél tartunk', why: 'Az elemi jel $2T$ után már nulla, így az előző szimbólum nem lóg bele.' },
            { text: 'Mindkettő, egyforma súllyal', why: 'A késés aszimmetrikus: az egyik szomszéd már lecsengett ($2{,}1T>2T$), csak a másik szól bele.' },
            { text: 'Egyik sem, a minta ISI-mentes marad', why: 'A következő elemi jel $0{,}1T$-nél már nem nulla: $\\cos^2(-0{,}45\\pi)>0$.' },
          ],
        },
        explain: 'Az előző szimbólum $2{,}1T$-nél tartana, ahol már 0. A **következő** (egy jelzési idővel később induló) $0{,}1T$-nél van, ott kicsi, de nem nulla.',
      },
      {
        id: 'c_athallas',
        prompt: 'c) Mekkora a következő szimbólum áthallása, $h(0{,}1T)/h_0$?',
        hints: ['Az argumentum $\\frac\\pi2\\cdot(0{,}1-1)=-0{,}45\\pi$ (azaz $-81°$).', '$\\cos^2(81°)$'],
        expected: { kind: 'number', value: 0.0245, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.1564, unit: '' }, msg: 'Ez $\\cos(81°)$, a négyzet kimaradt: $0{,}1564^2\\approx0{,}0245$.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A következő elemi jel $0{,}1T$-nél már nem nulla, csak kicsi.' },
        ],
        explain: '**Képlet:** $h(0{,}1T)=h_0\\cos^2(-0{,}45\\pi)$. **Számolva:** $0{,}0245\\,h_0$. Ellenőrzés: $0{,}9755+0{,}0245=1$, mert $\\cos^2+\\sin^2=1$.',
      },
      {
        id: 'c_min',
        prompt: 'c) Kétszintű esetben mekkora a minták kisebbik abszolút értéke, $h_0$ egységében?',
        hints: ['A minták $\\pm(0{,}9755\\pm0{,}0245)h_0$.'],
        expected: { kind: 'number', value: 0.951, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a nagyobbik (azonos előjelű szomszéd). Ellentétes szomszédnál ki kell vonni.' },
          { when: { kind: 'number', value: 0.9755, unit: '' }, msg: 'Ez az áthallás nélküli minta. A következő szimbólum ellentétes előjellel $0{,}0245$-öt levon.' },
        ],
        explain: '**Képlet:** $x_{\\min}=h(1{,}1T)-h(0{,}1T)$. **Számolva:** $0{,}9755-0{,}0245=0{,}951$. A minták: $\\pm h_0$ és $\\pm0{,}951h_0$.',
      },
      {
        id: 'd_m8',
        prompt: 'd), e) Nyolcszintű átvitelnél, az időzítési hibával mekkora a $d_k=1$ legkisebb mintája, $h_0$ egységében?',
        hints: ['A szomszéd $\\pm7$ is lehet: az áthallás legfeljebb $7\\cdot0{,}0245$.', '$0{,}9755-7\\cdot0{,}0245$'],
        expected: { kind: 'number', value: 0.804, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.902, unit: '' }, msg: 'Ez a négyszintű eset ($3\\cdot0{,}0245$). Nyolc szintnél a szorzó 7.' },
          { when: { kind: 'number', value: 0.951, unit: '' }, msg: 'Ez a kétszintű eset. Nyolc szintnél a szomszéd $\\pm7$ is lehet.' },
        ],
        explain: '**Képlet:** $x_{\\min}=0{,}9755-(M-1)\\cdot0{,}0245$. **Behelyettesítés:** $M\\mapsto8$. **Számolva:** $0{,}804>0$. Négy szintnél $0{,}902$. A szem mindkét esetben nyitva.',
      },
      {
        id: 'd_erdemes',
        prompt: 'd), e) Érdemes-e négy- vagy nyolcszintű átvitellel próbálkozni a $0{,}1T$ időzítési hiba mellett? (igen/nem)',
        hints: ['Az előző lépésben a legrosszabb minta még nyolc szintnél is jóval a küszöb fölött maradt.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A legrosszabb minta 8 szintnél is $0{,}804h_0>0$: a szem nyitva van. Az időzítési hiba csak csökkenti a tartalékot.' }],
        explain: 'Igen: a $0{,}1T$ hiba csak kicsi áthallást ($0{,}0245h_0$) okoz, négy és nyolc szintnél is nyitva marad a szem, csak a zajtartalék csökken.',
      },
    ],
    summary: `- b) Mintavétel a csúcsnál, $t_k=(k+1)T$: ISI-mentes.
- c) $0{,}1T$ késéssel: saját $0{,}9755h_0$, következő szimbólum $0{,}0245h_0$; minták $\\pm h_0$, $\\pm0{,}951h_0$.
- d), e) $M=4$: $0{,}902h_0$, $M=8$: $0{,}804h_0$ — mindkettő működik.

**Csapda:** a $\\cos^2$-ből ne hagyd le a négyzetet; és csak a **következő** szimbólum lóg bele, az előző már lecsengett.`,
  },
  // ------------------------------------------------------------------ 5.
  {
    id: 'tk06_05',
    exam: 'TK 6.5',
    topic: 'tk06',
    title: '1200 baudos PAM: $f_1$, $f_2$ és $A$ megválasztása',
    statement: 'Egy 1200 Baud-os PAM rendszer teljes átviteli függvénye emelt koszinusz (a táblára rajzolva): 0 Hz-en $A$ az értéke, $f_2$-nél éri el az abszcisszát, és $f_1$ az $f_2$ felénél van, ahol a függvény $A/2$. Biztosítson ISI-mentességet $f_1$, $f_2$ és $A$ ügyes megválasztásával!',
    source: 'Tankönyv 6. fejezet, 5. feladat · ALL-IN 120. o. (aiD_6_5, hivatalos)',
    start: `A Nyquist-feltétel szerint az emelt koszinusz lecsengésének az $1/(2T)$ pontra kell pontszimmetrikusnak lennie, és ott kell felvennie a maximum felét. A feladat ábráján ez a pont az $f_1$.

- Először a jelzési időből ($1200\\ \\mathrm{Bd}$) számold ki $1/(2T)$-t.
- Utána $f_2=2f_1$, és ebből a lekerekítés is kijön.
- Végül gondold meg, befolyásolja-e $A$ az áthallást.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Melyik frekvenciára kell esnie a félértékpontnak ($f_1$) az ISI-mentességhez?',
        hints: ['A $1/T$-vel eltolt másolatnak pont ott kell kiegészítenie a lecsengést, ahol az a felére esett.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_1=1/(2T)$', correct: true },
            { text: '$f_1=1/T$', why: 'Az $1/T$ a másolatok eltolása. A félértékpontnak ennek a felénél kell lennie, hogy a két lecsengés kiegészítse egymást.' },
            { text: '$f_1=1/(4T)$', why: 'Ekkor az eltolt másolat lecsengése nem fedné a sajátét, az összeg nem lenne állandó.' },
            { text: 'Bárhová, csak $f_2$ legyen $1/T$', why: 'A feltétel a félértékpontra vonatkozik: annak kell $1/(2T)$-nél lennie, a lecsengésnek pedig erre szimmetrikusnak.' },
          ],
        },
        explain: 'Nyquist: a lecsengés az $1/(2T)$ pontra pontszimmetrikus, és ott a függvény a maximum fele. Az ábrán ez az $f_1$ (ahol $A/2$).',
      },
      {
        id: 'f1',
        prompt: 'Mekkora $f_1$?',
        hints: ['$1/T=1200\\ \\mathrm{Bd}$.', '$f_1=1200/2$'],
        expected: { kind: 'number', value: 600, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1200, unit: 'Hz' }, msg: 'Ez $1/T$. A félértékpont ennek a fele: $1/(2T)$.' },
          { when: { kind: 'number', value: 300, unit: 'Hz' }, msg: 'Kétszer feleztél. $f_1=1/(2T)=1200/2$.' },
        ],
        explain: '**Képlet:** $f_1=\\dfrac1{2T}$. **Behelyettesítés:** $1/T\\mapsto1200\\ \\mathrm{Bd}$. **Számolva:** $f_1=600\\ \\mathrm{Hz}$.',
      },
      {
        id: 'f2',
        prompt: 'Mekkora $f_2$?',
        hints: ['A feladat szerint $f_1$ az $f_2$ felénél van.'],
        expected: { kind: 'number', value: 1200, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2400, unit: 'Hz' }, msg: '$f_2=2f_1$, és $f_1=600\\ \\mathrm{Hz}$. A 2400 Hz a kétszeres $1/T$ lenne.' },
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez $f_1$. A spektrum $f_2=2f_1$-nél éri el a nullát.' },
        ],
        explain: '**Képlet:** $f_2=2f_1$. **Számolva:** $f_2=1200\\ \\mathrm{Hz}=1/T$. A lecsengés tehát 0-tól 1200 Hz-ig tart.',
      },
      {
        id: 'alfa',
        prompt: 'Mekkora így a lekerekítési tényező, $\\alpha$?',
        hints: ['A sáv vége $\\dfrac{1+\\alpha}{2T}=f_2$.', '$\\dfrac{1+\\alpha}{2}\\cdot1200=1200$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Nincs lapos rész ($f_1$ az $f_2$ fele, a lecsengés 0-tól indul): ez a 100 %-os lekerekítés, $\\alpha=1$.' }],
        explain: '**Képlet:** $f_2=\\dfrac{1+\\alpha}{2T}$. **Behelyettesítés:** $1200=(1+\\alpha)\\cdot600$. **Számolva:** $\\alpha=1$ (100 %-os emelt koszinusz).',
      },
      {
        id: 'A',
        prompt: 'Hogyan válasszuk meg $A$-t?',
        hints: ['Ha $A$-t kétszeresére növeled, az eltolt másolatok összege is kétszeres lesz: állandó marad-e?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Tetszőleges, nem nulla érték lehet', correct: true },
            { text: '$A=T$, különben lesz áthallás', why: 'Az $A$ csak a jel nagyságát skálázza; az eltolt másolatok összege bármely $A$-ra állandó.' },
            { text: '$A=1$, mert normált átvitelnek kell lennie', why: 'Nincs ilyen feltétel: az átvitel szorzója a jelszintet állítja, az áthallást nem.' },
            { text: '$A=1/2$, hogy $f_1$-nél éppen $1/4$ legyen', why: '$f_1$-nél mindig $A/2$ az érték, bármekkora is $A$. A Nyquist-feltétel nem függ tőle.' },
          ],
        },
        explain: '$A\\neq0$ tetszőleges: csak a jelszintet skálázza, a Nyquist-feltételt (állandó összeg) nem érinti.',
      },
    ],
    summary: `| | érték |
|---|---|
| $f_1=1/(2T)$ | 600 Hz |
| $f_2=2f_1$ | 1200 Hz |
| $\\alpha$ | 1 |
| $A$ | tetszőleges, $\\neq0$ |

**Csapda:** a félértékpont $1/(2T)$, nem $1/T$.`,
  },
  // ------------------------------------------------------------------ 6.
  {
    id: 'tk06_06',
    exam: 'TK 6.6',
    topic: 'tk06',
    title: 'Kétutas OOK és Doppler',
    statement: `Rádiós összeköttetésben az adótól a vevőig két úton jut el az OOK modulált jel: az egyiken $T$ késleltetés és 3 dB csillapítás, a másikon $2T$ késleltetés és 9 dB csillapítás. A jelzési idő $T$, a vivőfrekvencia éppen $1/T$. A modulált amplitúdók sorozata 2022002.

- a) Rajzolja fel a vett jelet léptékhelyesen!
- b) Miként változik a jelzési sebesség, ha a vevő nagy sebességgel az adó felé halad?`,
    source: 'Tankönyv 6. fejezet, 6. feladat · ALL-IN 115–116. o. (aiD_6_1)',
    start: `Két úton jön ugyanaz a jel, különböző késéssel és csillapítással: a vett jel a két késleltetett, gyengített példány összege.

- Előbb a dB-ben adott csillapításokat váltsd feszültségszorzóvá (amplitúdóról van szó!).
- Gondold meg, a két példány vivője milyen fázisban érkezik: a késések egész vivőperiódusok?
- Utána időrésenként: a vett amplitúdó az eggyel és a kettővel korábbi szimbólum súlyozott összege.
- b) Doppler-hatás: a közeledő vevő „összenyomva” látja az időt.`,
    steps: [
      {
        id: 'sz3',
        prompt: 'Mekkora feszültségszorzónak felel meg a 3 dB-es csillapítás?',
        hints: ['Amplitúdóra (feszültségre) $20\\lg$ az átváltás.', '$10^{-3/20}$'],
        expected: { kind: 'number', value: 0.708, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.501, unit: '' }, msg: 'Ez $10^{-3/10}$, a **teljesítmény**szorzó. Az OOK amplitúdójához feszültségre kell: $10^{-3/20}$.' }],
        explain: '**Képlet:** $a=10^{-L/20}$. **Behelyettesítés:** $L\\mapsto3\\ \\mathrm{dB}$. **Számolva:** $a_1\\approx0{,}71$.',
      },
      {
        id: 'sz9',
        prompt: 'Mekkora feszültségszorzónak felel meg a 9 dB-es csillapítás?',
        hints: ['$10^{-9/20}$'],
        expected: { kind: 'number', value: 0.355, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.126, unit: '' }, msg: 'Ez $10^{-9/10}$, teljesítményszorzó. Feszültségre $10^{-9/20}$.' }],
        explain: '**Képlet:** $a=10^{-L/20}$. **Behelyettesítés:** $L\\mapsto9\\ \\mathrm{dB}$. **Számolva:** $a_2\\approx0{,}35$. A két szorzó aránya éppen $1/2$ (6 dB különbség).',
      },
      {
        id: 'fazis',
        prompt: 'Miért adhatók össze egyszerűen a két út amplitúdói?',
        hints: ['A vivőperiódus $1/f_v=T$. Hány vivőperiódus a $T$ és a $2T$ késés?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A késések egész vivőperiódusok, a vivők azonos fázisúak', correct: true },
            { text: 'Mert OOK-nál a vivő fázisa nem számít', why: 'A fázis igenis számít: ellentétes fázisú vivők kioltanák egymást. Itt azért adódnak össze, mert a késés egész számú periódus.' },
            { text: 'Mert a két út csillapítása dB-ben összeadható', why: 'A dB-k összeadása sorba kapcsolt csillapításra jó. Itt két párhuzamos út jele adódik össze, amplitúdóban.' },
            { text: 'Mert a teljesítmények mindig összeadódnak', why: 'Koherens (azonos frekvenciájú) jeleknél az amplitúdók adódnak össze, a fázistól függően. Itt a fázis azonos, ezért egyszerű összeg.' },
          ],
        },
        explain: '$f_v=1/T$, tehát a $T$ és $2T$ késés 1, illetve 2 teljes vivőperiódus: a két példány vivője azonos fázisban érkezik, az amplitúdók összeadódnak: $u_k=0{,}71a_{k-1}+0{,}35a_{k-2}$.',
      },
      {
        id: 'u_max',
        prompt: 'a) A vett amplitúdók az első (üres) időrés után: $1{,}42;\\ 0{,}71;\\ 1{,}42;\\ ?\\,$. Mekkora a negyedik érték, ahol az előző két szimbólum is 2 volt?',
        hints: ['$u_k=0{,}71a_{k-1}+0{,}35a_{k-2}$', '$0{,}71\\cdot2+0{,}35\\cdot2$'],
        expected: { kind: 'number', value: 2.13, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.42, unit: '' }, msg: 'Kimaradt a $2T$-vel késő út: az is 2-es szimbólumot hoz, $+0{,}35\\cdot2$.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A csillapításokat nem vetted figyelembe: az utak $0{,}71$-gyel és $0{,}35$-tel szoroznak.' },
        ],
        explain: '**Képlet:** $u_k=0{,}71a_{k-1}+0{,}35a_{k-2}$. **Behelyettesítés:** $a_{k-1}\\mapsto2$, $a_{k-2}\\mapsto2$. **Számolva:** $1{,}42+0{,}71=2{,}13$.',
      },
      {
        id: 'u_nulla',
        prompt: 'a) A teljes sor: $1{,}42;\\ 0{,}71;\\ 1{,}42;\\ 2{,}13;\\ 0{,}71;\\ ?;\\ 1{,}42;\\ 0{,}71$. Mekkora a hatodik érték (az előző két szimbólum 0, 0)?',
        hints: ['Ha mindkét korábbi szimbólum 0, egyik út sem hoz jelet.'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 0.71, unit: '' }, msg: 'A 2-es szimbólum már három jelzési idővel korábban volt, a $2T$-s út sem hozza ide. $u=0{,}71\\cdot0+0{,}35\\cdot0$.' }],
        explain: '$u=0{,}71\\cdot0+0{,}35\\cdot0=0$. A rajz: időrésenként egy vivőperiódus, a burkoló szintjei 1,42; 0,71; 1,42; 2,13; 0,71; 0; 1,42; 0,71.',
      },
      {
        id: 'doppler',
        prompt: 'b) Hogyan változik a vett jelzési sebesség, ha a vevő $v$ sebességgel közeledik az adóhoz?',
        hints: ['Közeledő vevő a hullámhegyeket sűrűbben kapja: minden frekvencia nő.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$(1+v/c)$-szeresére nő', correct: true },
            { text: '$(1-v/c)$-szeresére csökken', why: 'Ez a **távolodó** vevőre igaz. Közeledéskor a jel időben összenyomódik.' },
            { text: 'Nem változik, csak a vivőfrekvencia tolódik el', why: 'A Doppler-hatás az egész jelet összenyomja: a vivő és a jelzési sebesség is ugyanannyiszorosára nő.' },
            { text: '$(1+v/c)^2$-szeresére nő', why: 'Egyszeres $(1+v/c)$ a szorzó ($v\\ll c$), a négyzet a radaros (oda-vissza) visszaverődésnél jönne be.' },
          ],
        },
        explain: '$\\dfrac1{T\'}=\\dfrac1T\\left(1+\\dfrac vc\\right)$ ($v\\ll c$). A jel időben összenyomódik, a jelzési sebesség is $(1+v/c)$-szeresére nő.',
      },
    ],
    summary: `- Szorzók: $10^{-3/20}\\approx0{,}71$, $10^{-9/20}\\approx0{,}35$ (feszültség!).
- Vett amplitúdók $u_k=0{,}71a_{k-1}+0{,}35a_{k-2}$: 1,42; 0,71; 1,42; 2,13; 0,71; 0; 1,42; 0,71 (az első időrés üres).
- b) A jelzési sebesség $(1+v/c)$-szeres.

**Csapda:** amplitúdóra $20\\lg$, nem $10\\lg$.`,
  },
  // ------------------------------------------------------------------ 8.
  {
    id: 'tk06_08',
    exam: 'TK 6.8',
    topic: 'tk06',
    title: '$\\cos^2$ spektrumú elemi jel (hivatalos válasszal)',
    statement: `Az elemi jel spektruma $H(f)=h_0T\\cos^2\\!\\left(\\tfrac\\pi2fT\\right)$, ha $|f|<1/T$, egyébként 0.

- a) Rajzolja fel!
- b) Elkerülhető-e az ISI?
- c) Milyen a vevőszűrő, ha szélessávú additív zajra optimalizálunk?
- d) Okoz-e számottevő ISI-t egy 1200 Hz-es aluláteresztő szűrő, ha $T=833\\ \\mu\\mathrm{s}$?`,
    source: 'Tankönyv 6. fejezet, 8. feladat · 5-ösöm 11. o. (5o_11_1); ugyanez a feladat másik kidolgozásban: TK 6.3',
    start: `Ugyanaz a feladat, mint a TK 6.3, itt a hivatalos válasz megfogalmazására és a sávszélesség képletére figyelünk.

- a) $\\cos^2x=\\tfrac12(1+\\cos2x)$: emelt koszinusz. Keresd meg a félértékpontot.
- b) A hivatalos válasz egy mondat: mit kapsz, ha eltolgatod és összegzed a spektrumot?
- c) Illesztett szűrő: a teljes átvitel gyöke.
- d) Az alapsávi sávszélesség képlete $\\alpha$-val, és összevetés az 1200 Hz-cel.`,
    steps: [
      {
        id: 'felertek_kepl',
        prompt: 'a) Melyik frekvencián esik a spektrum a maximum felére? (képlet $T$-vel)',
        hints: ['$\\cos^2x=1/2$, ha $x=\\pi/4$.', '$\\tfrac\\pi2fT=\\tfrac\\pi4$'],
        expected: { kind: 'formula', expr: '1/(2*T)', vars: { T: [0.0005, 0.002] } },
        mistakes: [{ when: { kind: 'formula', expr: '1/T', vars: { T: [0.0005, 0.002] } }, msg: 'Az $1/T$-nél a spektrum már nulla. A félértékpont ennek a fele.' }],
        explain: '$H\\!\\left(\\tfrac1{2T}\\right)=h_0T\\cos^2\\tfrac\\pi4=\\tfrac{h_0T}2$. A félértékpont $f=1/(2T)$: erre szimmetrikus a lecsengés.',
      },
      {
        id: 'b_hivatalos',
        prompt: 'b) Elkerülhető-e az ISI? Melyik a hivatalos indoklás?',
        hints: ['Nyquist-feltétel frekvenciatartományban: a $1/T$-nként eltolt másolatok összege.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen, eltolgatva és összegezve frekvenciafüggetlen konstanst kapunk', correct: true },
            { text: 'Igen, mert a spektrum sávkorlátozott ($|f|<1/T$)', why: 'A sávkorlát önmagában kevés: egy háromszög vagy bármilyen más alak is lehet sávkorlátos, mégis ISI-s. Az eltolt összeg állandósága dönt.' },
            { text: 'Nem, mert a spektrum $1/(2T)$-nél szélesebb', why: 'A Nyquist-sávnál szélesebb spektrum is lehet ISI-mentes, ha a lecsengés az $1/(2T)$ pontra pontszimmetrikus.' },
            { text: 'Igen, mert az elemi jel időben véges hosszú', why: 'Ennek a spektrumnak az időfüggvénye végtelen hosszú (sávkorlátos jel). Az ISI-mentesség oka a $T$-nkénti nullhelyek, vagyis az állandó összeg.' },
          ],
        },
        explain: 'A $[0,1/T]$ sávban $H(f)+H(f-1/T)=h_0T[\\cos^2+\\sin^2]=h_0T$: frekvenciafüggetlen állandó, tehát ISI-mentes.',
      },
      {
        id: 'c_tenyezo',
        prompt: 'c) A vevőszűrő $H_V\\propto\\cos(\\pi fT/2)$. Miért nem kell megadni az arányossági tényezőjét?',
        hints: ['A döntés a jel-zaj viszonyon múlik. Mire hat a vevőszűrő erősítése?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert a jelre és a zajra egyformán hat, az arányuk nem változik', correct: true },
            { text: 'Mert a vevőszűrő erősítése mindig 1', why: 'Nem kell 1-nek lennie: bármilyen erősítés megengedett, mert a jel-zaj viszonyt nem befolyásolja.' },
            { text: 'Mert az adószűrő úgyis kompenzálja', why: 'Az adó a teljes átvitel alakjáért felel. Az arányossági tényező azért érdektelen, mert jelet és zajt egyformán erősít.' },
            { text: 'Mert a zaj fehér, így nincs teljesítménye', why: 'A fehér zajnak van (sávonkénti) teljesítménye. A lényeg: a tényező jelet és zajt egyformán skáláz.' },
          ],
        },
        explain: 'Az optimális (illesztett) vevőszűrő $\\sqrt H$-val arányos; a szorzó a jelet és a zajt egyformán skálázza, a jel-zaj viszony és a döntés nem változik.',
      },
      {
        id: 'd_kepl',
        prompt: 'd) Írd fel az alapsávi jel sávszélességét a lekerekítéssel (`alpha`) és a jelzési idővel ($T$)!',
        hints: ['Az emelt koszinusz a $1/(2T)$ pont körül $\\pm\\alpha/(2T)$ szélességben cseng le.'],
        expected: { kind: 'formula', expr: '(1+alpha)/(2*T)', vars: { alpha: [0.1, 1], T: [0.0005, 0.002] } },
        mistakes: [{ when: { kind: 'formula', expr: '(1+alpha)/T', vars: { alpha: [0.1, 1], T: [0.0005, 0.002] } }, msg: 'Ez a **vivőfrekvenciás** (sáváteresztő) átvitel sávszélessége. Alapsávban a fele: $(1+\\alpha)/(2T)$.' }],
        explain: '$B=\\dfrac{1+\\alpha}{2T}$. Itt $\\alpha=1$, ezért $B=1/T$.',
      },
      {
        id: 'd_B',
        prompt: 'd) Mekkora a jel sávszélessége, ha $T=833\\ \\mu\\mathrm{s}$?',
        hints: ['$\\alpha=1$: $B=1/T$.', '$1/(833\\cdot10^{-6})$'],
        expected: { kind: 'number', value: 1200, unit: 'Hz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 600, unit: 'Hz' }, msg: 'Ez $1/(2T)$, az $\\alpha=0$-s (ideális) Nyquist-sáv. Itt $\\alpha=1$.' },
          { when: { kind: 'number', value: 2400, unit: 'Hz' }, msg: 'Ez $(1+\\alpha)/T$, a vivős sávszélesség. Alapsávban $(1+\\alpha)/(2T)$.' },
        ],
        explain: '**Képlet:** $B=\\dfrac{1+\\alpha}{2T}$. **Behelyettesítés:** $\\alpha\\mapsto1$, $T\\mapsto833\\ \\mu\\mathrm{s}$. **Számolva:** $B\\approx1200\\ \\mathrm{Hz}$.',
      },
      {
        id: 'd_isi',
        prompt: 'd) Okoz-e számottevő ISI-t az 1200 Hz-es aluláteresztő szűrő? (igen/nem)',
        hints: ['$B_\\mathrm{jel}\\le1200\\ \\mathrm{Hz}$?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A jel sávja $1200\\ \\mathrm{Hz}$, a szűrő ezt átengedi: egyetlen összetevőt sem vág le, az elemi jel nem torzul.' }],
        explain: '$B_\\mathrm{jel}=1200\\ \\mathrm{Hz}\\le1200\\ \\mathrm{Hz}$: a szűrő nem vág le semmit, nem okoz számottevő ISI-t.',
      },
    ],
    summary: `- a) 100 %-os emelt koszinusz, félérték $1/(2T)$-nél.
- b) Igen: eltolgatva és összegezve frekvenciafüggetlen konstans.
- c) $H_V\\propto\\cos(\\pi fT/2)$, a szorzó érdektelen.
- d) $B=(1+\\alpha)/(2T)=1/T=1200\\ \\mathrm{Hz}$: nem okoz ISI-t.

**Csapda:** az alapsávi és a vivős sávszélesség ($(1+\\alpha)/(2T)$ vs. $(1+\\alpha)/T$) összekeverése.`,
  },
  // ------------------------------------------------------------------ 9.
  {
    id: 'tk06_09',
    exam: 'TK 6.9',
    topic: 'tk06',
    title: 'Emelt koszinusz 0,8 és 1,2 MHz között',
    statement: `Egy valós elemi jel (egyoldalas) spektruma 0,8 MHz-ig 1, és 1,2 MHz-re nullára csökken, 1 MHz-en éppen 0,5.

- a) Hogyan válasszuk a jelzési időt, hogy a rendszer ISI-mentes legyen?
- b) Mi a spektrum technikai neve?
- c) Egy PAM vevő ezt az elemi jelet látja. Hogyan válasszuk a bitsebességet, hogy a négyszintű rendszer ISI-mentes legyen?
- d) Hány százalékos a lekerekítés?`,
    source: 'Tankönyv 6. fejezet, 9. feladat · 5-ösöm 11. o. (5o_11_2, 5o_11_3)',
    start: `Rajzold fel a spektrumot: lapos rész 0,8 MHz-ig, onnan lecsengés 1,2 MHz-ig, a közepén (1 MHz) éppen a fele.

- a) Nyquist: a félértékpont $1/(2T)$ — ebből $T$.
- b) A lapos rész + félértékpontra szimmetrikus lecsengés jellegzetes neve.
- c) Előbb szimbólumsebesség ($1/T$), aztán szimbólumonként hány bit négy szintnél.
- d) A lecsengés fél szélessége $\\alpha/(2T)$, vagy a két határból.`,
    steps: [
      {
        id: 'a_T',
        prompt: 'a) Mekkora legyen a jelzési idő, $T$?',
        hints: ['A félértékpont (1 MHz) $=1/(2T)$.', '$T=1/(2\\cdot10^6\\ \\mathrm{Hz})$'],
        expected: { kind: 'number', value: 0.5, unit: 'µs', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'µs' }, msg: 'Az 1 MHz nem $1/T$, hanem $1/(2T)$: a félértékpont a jelzési sebesség fele.' },
          { when: { kind: 'number', value: 0.4167, unit: 'µs' }, msg: 'A sáv végéből (1,2 MHz) számoltál. A Nyquist-feltétel a **félértékpontra** (1 MHz) vonatkozik.' },
          { when: { kind: 'number', value: 0.625, unit: 'µs' }, msg: 'A lapos rész végéből (0,8 MHz) számoltál. A félértékpont (1 MHz) a mérvadó.' },
        ],
        explain: '**Képlet:** $\\dfrac1{2T}=f_{1/2}$. **Behelyettesítés:** $f_{1/2}\\mapsto1\\ \\mathrm{MHz}$. **Számolva:** $T=\\dfrac1{2\\cdot10^6}=0{,}5\\ \\mu\\mathrm{s}$, vagyis $1/T=2\\ \\mathrm{MBd}$.',
      },
      {
        id: 'b_nev',
        prompt: 'b) Mi a spektrum technikai neve?',
        hints: ['Lapos rész, majd a félértékpontra szimmetrikus, koszinuszos lecsengés.'],
        expected: { kind: 'term', accept: ['emelt koszinusz', 'emelt koszinuszos', 'emelt koszinuszos spektrum', 'raised cosine', 'RC'] },
        explain: '**Emelt koszinuszos** (raised cosine) spektrum: lapos rész, majd az $1/(2T)$ pontra pontszimmetrikus koszinuszos lecsengés.',
      },
      {
        id: 'c_v',
        prompt: 'c) Mekkora bitsebességgel mehet a négyszintű rendszer ISI-mentesen?',
        hints: ['A szimbólumsebesség $1/T=2\\ \\mathrm{MBd}$.', 'Négy szint: $\\log_24=2$ bit/szimbólum.'],
        expected: { kind: 'number', value: 4, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'Mbit/s' }, msg: 'Ez a szimbólumsebesség (2 MBd). Négy szintnél egy szimbólum 2 bitet visz.' },
          { when: { kind: 'number', value: 8, unit: 'Mbit/s' }, msg: 'Négy szint nem 4 bit, hanem $\\log_24=2$ bit szimbólumonként.' },
        ],
        explain: '**Képlet:** $v=\\dfrac1T\\log_2M$. **Behelyettesítés:** $1/T\\mapsto2\\ \\mathrm{MBd}$, $M\\mapsto4$. **Számolva:** $v=4\\ \\mathrm{Mbit/s}$.',
      },
      {
        id: 'd_kepl',
        prompt: 'd) Írd fel a lekerekítési tényezőt a lapos rész végével ($f_1$) és a nullára csökkenés helyével ($f_2$)!',
        hints: ['$f_1=\\dfrac{1-\\alpha}{2T}$, $f_2=\\dfrac{1+\\alpha}{2T}$. Oszd el a különbségüket az összegükkel.'],
        expected: { kind: 'formula', expr: '(f_2 - f_1)/(f_2 + f_1)', vars: { f_1: [0.1, 1], f_2: [1.1, 3] } },
        mistakes: [{ when: { kind: 'formula', expr: '(f_2 - f_1)/f_2', vars: { f_1: [0.1, 1], f_2: [1.1, 3] } }, msg: 'A különbséget nem $f_2$-vel, hanem $f_1+f_2=1/T$-vel kell osztani.' }],
        explain: '$f_2-f_1=\\dfrac{\\alpha}{T}$ és $f_2+f_1=\\dfrac1T$, ezért $\\alpha=\\dfrac{f_2-f_1}{f_2+f_1}$.',
      },
      {
        id: 'd_alfa',
        prompt: 'd) Mekkora a lekerekítés? (szám vagy %)',
        hints: ['$\\alpha=\\dfrac{1{,}2-0{,}8}{1{,}2+0{,}8}$'],
        expected: { kind: 'number', value: 0.2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.4, unit: '' }, msg: 'A lecsengés teljes szélességét (0,4 MHz) osztottad 1 MHz-cel. A fél szélesség ($\\alpha/(2T)=0{,}2$ MHz) osztandó $1/(2T)=1$ MHz-cel.' },
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Az $f_2$-vel osztottál. A helyes nevező $f_1+f_2=2\\ \\mathrm{MHz}$.' },
        ],
        explain: '**Képlet:** $\\alpha=\\dfrac{f_2-f_1}{f_2+f_1}$. **Behelyettesítés:** $f_1\\mapsto0{,}8\\ \\mathrm{MHz}$, $f_2\\mapsto1{,}2\\ \\mathrm{MHz}$. **Számolva:** $\\alpha=0{,}4/2=0{,}2$, azaz **20 %**.',
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) $T$ | 0,5 µs ($1/T=2$ MBd) |
| b) | emelt koszinusz |
| c) $v$ (4 szint) | 4 Mbit/s |
| d) $\\alpha$ | 20 % |

**Csapda:** a félértékpont $1/(2T)$, nem $1/T$; és négy szint 2 bit, nem 4.`,
  },
  // ------------------------------------------------------------------ 10.
  {
    id: 'tk06_10',
    exam: 'TK 6.10',
    topic: 'tk06',
    title: 'Illesztett szűrőpár háromszög spektrumhoz',
    statement: `Hogyan választaná meg a PAM rendszer adó- és vevőszűrőjét az előző feladatban megadott elemi jelalak elérése érdekében, ha a csatorna torzításmentes ($H_C(f)=1$), de fehér zajjal terhelt?

*Az előző feladat elemi jelének spektruma háromszög:* $1-|f|T$, ha $|f|<1/T$.`,
    source: 'Tankönyv 6. fejezet, 10. feladat · 2021.03.22. gyakorlat (7.3. példa), TMIT P.5.3',
    start: `Két feltételt kell egyszerre teljesíteni:

- a lánc ($H_AH_CH_V$) együtt adja ki a kívánt háromszög spektrumot (ez biztosítja az ISI-mentességet),
- a vevőszűrő illeszkedjen az adóhoz (ez a fehér zaj ellen optimális).

Írd fel a két egyenletet, helyettesítsd be $H_C=1$-et, és oldd meg valós, pozitív átvitelre. Végül ellenőrizd, hogy a háromszög tényleg Nyquist-tulajdonságú.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'Melyik az illesztett vevőszűrő feltétele fehér zajban?',
        hints: ['A vevő a vett jelhez illeszkedik, a vett jel spektruma $H_AH_C$, itt $H_C=1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$H_V=k\\,H_A^*$', correct: true },
            { text: '$H_V=1/H_A$', why: 'Ez kiegyenlítő (zero forcing) szűrő lenne, ami az adószűrőt „visszacsinálja”; fehér zajban nem optimális.' },
            { text: '$H_V=1$', why: 'Ekkor az adónak kellene a teljes háromszöget megvalósítania, a vevő pedig a sávon belül minden zajt átengedne: nem illesztett.' },
            { text: '$H_V=H_A^2$', why: 'Az illesztés a komplex konjugáltat kéri, nem a négyzetet.' },
          ],
        },
        explain: 'Fehér zajban a vevőszűrő a vett jelhez illesztett: $H_V=kH_A^*$. Emellett a teljes lánc legyen a háromszög: $H_AH_CH_V=1-|f|T$.',
      },
      {
        id: 'HA',
        prompt: 'Írd fel az adószűrő átvitelét ($0\\le f<1/T$ tartományban, $k=1$, valós pozitív választással)! Jelek: `f`, `T`.',
        hints: ['$H_AH_V=H_A\\cdot H_A^*=|H_A|^2=1-fT$.', 'Gyököt kell vonni.'],
        expected: { kind: 'formula', expr: 'sqrt(1 - f*T)', vars: { f: [0, 0.4], T: [0.5, 2] } },
        mistakes: [
          { when: { kind: 'formula', expr: '1 - f*T', vars: { f: [0, 0.4], T: [0.5, 2] } }, msg: 'Ez a teljes lánc átvitele. Ha az adó ezt adná, a vevő (az illesztés miatt) még egyszer ugyanezt, és a szorzat $(1-fT)^2$ lenne.' },
          { when: { kind: 'formula', expr: '(1 - f*T)/2', vars: { f: [0, 0.4], T: [0.5, 2] } }, msg: 'A két szűrő átvitele **szorzódik**, nem összeadódik: a „fele” itt gyököt jelent.' },
        ],
        explain: '**Képlet:** $H_A\\cdot H_V=|H_A|^2=1-|f|T$. **Számolva:** $H_A=H_V=\\sqrt{1-|f|T}$, ha $|f|<1/T$, egyébként 0.',
      },
      {
        id: 'HA_ertek',
        prompt: 'Mekkora az adószűrő átvitele $f=1/(2T)$-nél?',
        hints: ['$\\sqrt{1-\\tfrac12}$'],
        expected: { kind: 'number', value: 0.7071, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez a teljes lánc értéke ($1-1/2$). Az egyes szűrő ennek a gyöke.' }],
        explain: '**Behelyettesítés:** $H_A\\!\\left(\\tfrac1{2T}\\right)=\\sqrt{1-\\tfrac12}$. **Számolva:** $\\approx0{,}707$. A két szűrő szorzata itt $0{,}5$, a háromszög értéke.',
      },
      {
        id: 'nyquist',
        prompt: 'Miért ISI-mentes a háromszög spektrumú lánc?',
        hints: ['Tedd egymás mellé a $1/T$-nként eltolt háromszögeket a $[0,1/T]$ sávban.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$(1-fT)+[1-(1/T-f)T]=1$: az eltolt összeg állandó', correct: true },
            { text: 'Mert a háromszög sávkorlátos, $|f|<1/T$', why: 'A sávkorlát nem elég: az kell, hogy az eltolt másolatok összege állandó legyen. A háromszögnél ez véletlenül teljesül.' },
            { text: 'Mert az illesztett szűrő megszünteti az áthallást', why: 'Az illesztett szűrő a zaj ellen optimális. Az ISI-mentességet a teljes lánc Nyquist-alakja adja.' },
            { text: 'Mert a háromszög időfüggvénye $2T$ hosszú', why: 'A háromszög spektrum időfüggvénye $\\mathrm{sinc}^2$, végtelen hosszú; a $T$ többszöröseinél van nullája.' },
          ],
        },
        explain: 'A $[0,1/T]$ sávban $(1-fT)+[1-(1/T-f)T]=1$: állandó. Időben: $h(t)=\\left(\\dfrac{\\sin\\pi t/T}{\\pi t/T}\\right)^2$, ami $T$ minden nem nulla többszörösénél nulla.',
      },
      {
        id: 'nullhely',
        prompt: 'Az elemi jel $h(t)=\\left(\\frac{\\sin\\pi t/T}{\\pi t/T}\\right)^2$. Hol van az első nullhelye, $T$ egységében?',
        hints: ['A számláló akkor nulla, ha $\\pi t/T=\\pi$.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: '$t=T/2$-nél $\\sin(\\pi/2)=1$, ott nincs nullhely. A $\\sin$ először $\\pi$-nél nulla: $t=T$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A négyzet nem tolja el a nullhelyet: már $t=T$-nél nulla.' },
        ],
        explain: '$\\sin(\\pi t/T)=0$, ha $t=nT$ ($n\\neq0$): az első nullhely $t=T$, és minden további mintavételi pillanatban is nulla, vagyis nincs áthallás.',
      },
    ],
    summary: `- Két feltétel: $H_AH_CH_V=1-|f|T$ és $H_V=kH_A^*$.
- Megoldás: $H_A=H_V=\\sqrt{1-|f|T}$, ha $|f|<1/T$.
- Ellenőrzés: az eltolt háromszögek összege 1, $h(t)=\\mathrm{sinc}^2$, nullhelyek $T$ többszöröseinél.

**Csapda:** a két szűrő átvitele szorzódik, ezért mindkettő a teljes átvitel **gyöke** (emelt koszinusznál is ez a recept).`,
  },
  // ------------------------------------------------------------------ 11.
  {
    id: 'tk06_11',
    exam: 'TK 6.11',
    topic: 'tk06',
    title: 'Az áthallás romboló hatása 2, 4 és 8 szinten',
    statement: 'Tételezzük fel, hogy az $m(.)$ elemi jel valamely mintavételi fázisban ugyan kielégíti Nyquist feltételét (azaz $T$ közű mintái rendre $m_0=1$, $m_{\\pm1}=0$, $m_{\\pm2}=0$, …), de a mintavételi fázis időzítési hiba következtében elcsúszik, és a meghatározó jelminták $m_0=0{,}99$, $m_{-1}=0{,}1$, $m_{+1}=-0{,}1$, $m_{\\pm2}=0$, … értékűek lesznek. Becsüljük meg a hibavalószínűséget meghatározó jel-zaj viszony leromlását 2, 4 és 8 szintű rendszerben!',
    source: 'Tankönyv 6. fejezet, 11. feladat · 2021.03.22. gyakorlat (7.5. példa), TMIT P.5.5',
    start: `A zaj szórása nem változik, ezért a jel-zaj viszony romlását az mutatja, mennyivel csökken a minta **távolsága a küszöbtől** (áthallás nélkül ez 1).

- Keresd meg a legrosszabb esetet: mindkét szomszéd a legnagyobb értékével ($L-1$), és úgy, hogy egy irányba tolják a mintát.
- Írd fel a tartalékot $L$ függvényében, majd számold ki $L=2,4,8$-ra.
- A romlás dB-ben: $20\\lg\\Delta_L$ (amplitúdóarány!).`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a legrosszabb tartalékot ($\\Delta_L$) az `m_0`, `m_1` (a szomszédos minták abszolút értéke) és `L` jelekkel!',
        hints: ['Két szomszéd van, mindkettő legfeljebb $(L-1)$ értékű, súlyuk $|m_{\\pm1}|=m_1$.', 'A névleges minta $m_0$; ebből vonod le az áthallást.'],
        expected: { kind: 'formula', expr: 'm_0 - (L-1)*2*m_1', vars: { m_0: [0.8, 1], m_1: [0.01, 0.1], L: [2, 8] } },
        mistakes: [{ when: { kind: 'formula', expr: 'm_0 - (L-1)*m_1', vars: { m_0: [0.8, 1], m_1: [0.01, 0.1], L: [2, 8] } }, msg: 'Csak egy szomszédot vettél. Az $m_{-1}$ és az $m_{+1}$ is áthallást okoz, mindkettő $(L-1)m_1$-ig.' }],
        explain: '$\\Delta_L=m_0-(L-1)\\cdot2m_1$: két szomszéd, mindkettő a legnagyobb $(L-1)$ értékkel, a minta felé tolva. (A küszöbök a vett szintek között félúton vannak.)',
      },
      {
        id: 'd2',
        prompt: 'Mekkora a tartalék két szintnél, $\\Delta_2$?',
        hints: ['$0{,}99-(2-1)\\cdot2\\cdot0{,}1$'],
        expected: { kind: 'number', value: 0.79, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.89, unit: '' }, msg: 'Csak az egyik szomszédot vonod le. Mindkettő ellened dolgozhat: $2\\cdot0{,}1$.' },
          { when: { kind: 'number', value: 0.99, unit: '' }, msg: 'Ez az áthallás nélküli minta. Le kell vonni a két szomszéd hatását.' },
        ],
        explain: '**Képlet:** $\\Delta_L=m_0-(L-1)\\cdot2m_1$. **Behelyettesítés:** $m_0\\mapsto0{,}99$, $m_1\\mapsto0{,}1$, $L\\mapsto2$. **Számolva:** $\\Delta_2=0{,}79$.',
      },
      {
        id: 'd2_db',
        prompt: 'Hány dB a jel-zaj viszony romlása két szintnél?',
        hints: ['A tartalék amplitúdóarány: $20\\lg$.', '$20\\lg0{,}79$'],
        expected: { kind: 'number', value: -2.05, unit: 'dB', tol: 0.03 },
        mistakes: [{ when: { kind: 'number', value: -1.02, unit: 'dB' }, msg: '$10\\lg$-et használtál. A tartalék feszültség (amplitúdó) jellegű, $20\\lg$ kell.' }],
        explain: '**Képlet:** $20\\lg\\Delta_2$. **Behelyettesítés:** $\\Delta_2\\mapsto0{,}79$. **Számolva:** $\\approx-2{,}0\\ \\mathrm{dB}$.',
      },
      {
        id: 'd4',
        prompt: 'Mekkora a tartalék négy szintnél, $\\Delta_4$?',
        hints: ['A szomszédok 3 értékűek is lehetnek.', '$0{,}99-3\\cdot0{,}2$'],
        expected: { kind: 'number', value: 0.39, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.69, unit: '' }, msg: 'Csak egy szomszéddal számoltál ($3\\cdot0{,}1$). Mindkettő ellened dolgozhat: $3\\cdot0{,}2$.' },
          { when: { kind: 'number', value: 0.79, unit: '' }, msg: 'Ez a kétszintű eset. Négy szintnél a szomszéd értéke 3 is lehet.' },
        ],
        explain: '**Képlet:** $\\Delta_4=m_0-3\\cdot2m_1$. **Számolva:** $0{,}99-0{,}6=0{,}39$, azaz $20\\lg0{,}39\\approx-8{,}2\\ \\mathrm{dB}$ romlás.',
      },
      {
        id: 'd4_db',
        prompt: 'Hány dB a romlás négy szintnél?',
        hints: ['$20\\lg0{,}39$'],
        expected: { kind: 'number', value: -8.18, unit: 'dB', tol: 0.02 },
        mistakes: [{ when: { kind: 'number', value: -4.09, unit: 'dB' }, msg: '$10\\lg$-et használtál. Amplitúdóarányra $20\\lg$ kell.' }],
        explain: '**Képlet:** $20\\lg\\Delta_4$. **Behelyettesítés:** $\\Delta_4\\mapsto0{,}39$. **Számolva:** $\\approx-8{,}2\\ \\mathrm{dB}$. Ugyanaz az áthallás itt négyszer akkora kárt okoz, mint két szintnél.',
      },
      {
        id: 'd8',
        prompt: 'Mekkora a tartalék nyolc szintnél, $\\Delta_8$?',
        hints: ['A szomszédok 7 értékűek is lehetnek.', '$0{,}99-7\\cdot0{,}2$'],
        expected: { kind: 'number', value: -0.41, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.29, unit: '' }, msg: 'Csak egy szomszéddal számoltál ($7\\cdot0{,}1$). Kettő van: $7\\cdot0{,}2$.' },
          { when: { kind: 'number', value: 0.41, unit: '' }, msg: 'Az előjel számít: $0{,}99-1{,}4$ negatív, a minta már a küszöb rossz oldalán van.' },
        ],
        explain: '**Képlet:** $\\Delta_8=m_0-7\\cdot2m_1$. **Számolva:** $0{,}99-1{,}4=-0{,}41<0$. A legrosszabb minta átlépi a küszöböt.',
      },
      {
        id: 'd8_mukodik',
        prompt: 'Működőképes-e a nyolcszintű rendszer ezzel az időzítési hibával? (igen/nem)',
        hints: ['Negatív tartalék: hova esik a minta zaj nélkül?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A tartalék negatív: a legrosszabb szomszédkombinációnál a minta **zaj nélkül is** a küszöb rossz oldalára kerül, a rendszer hibázik.' }],
        explain: 'Nem: $\\Delta_8<0$, a döntés zaj nélkül is hibás lehet. Az áthallás többszintű rendszerben sokkal többet árt.',
      },
    ],
    summary: `| $L$ | $\\Delta_L$ | romlás |
|---|---|---|
| 2 | 0,79 | −2,0 dB |
| 4 | 0,39 | −8,2 dB |
| 8 | −0,41 | működésképtelen |

**Csapda:** mindkét szomszéd számít ($2m_1$), és amplitúdóra $20\\lg$ jár.`,
  },
  // ------------------------------------------------------------------ 12.
  {
    id: 'tk06_12',
    exam: 'TK 6.12',
    topic: 'tk06',
    title: 'Szemábra: négyszög és trapéz elemi jel',
    statement: `Rajzoljuk fel az 1011 sorozat PAM-jelét és a szemábrát

- a) $T$ szélességű négyszög elemi jellel,
- b) olyan trapézzal, amely $T/2$ alatt fut fel, $T$-ig állandó, és $3T/2$-re tűnik el!

Hová tegyük a mintavételt?`,
    source: 'Tankönyv 6. fejezet, 12. feladat · 2021.03.22. gyakorlat (7.1. példa), a szöveg rekonstruált',
    start: `A PAM-jel az eltolt és előjelezett elemi jelek összege: $s(t)=\\sum_kd_kh(t-kT)$. Előbb a bitekből szimbólumokat csinálsz ($1\\to+1$, $0\\to-1$).

- a) A $T$ széles négyszög nem lóg át a szomszéd időrésbe.
- b) A trapéz $3T/2$ hosszú, tehát minden időrés **első felébe** belelóg az előző szimbólum lefutó éle. Gondold végig, az időrés melyik részén van csak a saját jel.
- A szemábra az összes lehetséges időrés egymásra rajzolva: ott vegyél mintát, ahol a szem a legnyitottabb.`,
    steps: [
      {
        id: 'szimb',
        prompt: 'Milyen szimbólumsor tartozik az 1011 bitsorhoz?',
        hints: ['$1\\to+1$, $0\\to-1$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$+1,\\,-1,\\,+1,\\,+1$', correct: true },
            { text: '$+1,\\,0,\\,+1,\\,+1$', why: 'Bipoláris PAM-nál a 0 bit $-1$ szimbólum, nem 0 (különben a döntési küszöb nem 0 lenne).' },
            { text: '$-1,\\,+1,\\,-1,\\,-1$', why: 'Fordított hozzárendelés: itt az 1-es bit a $+1$.' },
            { text: '$+1,\\,-1,\\,-1,\\,+1$', why: 'A bitsor 1-0-1-1: a harmadik bit 1-es, tehát $+1$.' },
          ],
        },
        explain: '$d_k=+1,-1,+1,+1$, és $s(t)=\\sum_kd_kh(t-kT)$.',
      },
      {
        id: 'negyszog',
        prompt: 'a) Négyszög elemi jelnél hol nyitott a szem?',
        hints: ['A $T$ széles négyszög csak a saját időrésében nem nulla.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Az egész időrésben, ott nincs áthallás', correct: true },
            { text: 'Csak az időrés közepén', why: 'A négyszög elemi jel nem lóg át, ezért a szem a teljes időrésben $\\pm h_0$; bárhol lehet mintát venni.' },
            { text: 'Csak az időrés második felében', why: 'Ez a trapézra igaz, mert az lóg át. A $T$ széles négyszögnél nincs átlógás.' },
            { text: 'Sehol, a négyszög mindig zárja a szemet', why: 'Épp ellenkezőleg: a négyszög elemi jelnél nincs áthallás, a szem végig nyitott.' },
          ],
        },
        explain: 'A négyszög nem lóg át a szomszéd időrésbe, a jel minden időrésben $\\pm h_0$: a szem **mindenhol nyitott**.',
      },
      {
        id: 'zart',
        prompt: 'b) Trapéz elemi jelnél az időrés elejétől számítva hol zárul be a szem teljesen ($t_0/T$)?',
        hints: [
          'Az időrés első felében a saját jel felfut (0-ról $h_0$-ra), az előző lefut ($h_0$-ról 0-ra).',
          'Ellentétes bitekre a kettő összege ott nulla, ahol egyforma nagyok.',
        ],
        expected: { kind: 'number', value: 0.25, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: '$T/2$-nél a saját jel már elérte $h_0$-t, az előző pedig lecsengett: ott a szem már teljesen nyitott.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Az időrés elején a saját jel 0, az előző $h_0$: ellentétes bitekre a minta $\\mp h_0$, rossz előjelű, de nem nulla. A szem a felfutás **közepén** zárul.' },
        ],
        explain: '$t_0=T/4$-nél a saját jel $h_0/2$, az előző lefutó éle is $h_0/2$; ellentétes szimbólumoknál az összeg 0. A szem a felfutás közepén **bezárul**.',
      },
      {
        id: 'tartomany',
        prompt: 'b) Trapéz elemi jelnél az időrésen belül mettől kezdve nincs áthallás ($t_0/T$ alsó határa)?',
        hints: ['Az előző szimbólum trapéza $3T/2$-ig tart, ez az aktuális időrésben meddig nyúlik?'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Ott a szem éppen zárt. Az áthallás csak akkor tűnik el, amikor az előző trapéz teljesen lefutott: $T/2$-nél.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Az időrés első felében még ott van az előző trapéz lefutó éle.' },
        ],
        explain: 'Az előző trapéz $3T/2$-ig tart, vagyis az aktuális időrés első $T/2$-éig. Így $T/2\\le t_0\\le T$ között a minta $s=\\pm h_0$, **áthallásmentes**.',
      },
      {
        id: 'optimum',
        prompt: 'b) Hová tegyük a mintavételt a trapéznál, hogy a legbiztosabb legyen ($t_0/T$)?',
        hints: ['A nyitott tartomány közepe a legkevésbé érzékeny az időzítési hibára.'],
        expected: { kind: 'number', value: 0.75, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez a nyitott szakasz széle: kis időzítési hiba is az áthallásos részbe vinne. A közepe biztosabb.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a nyitott szakasz másik széle; utána már a következő trapéz lóg bele. A közepét válaszd.' },
        ],
        explain: 'A nyitott szakasz $T/2\\ldots T$, a közepe $t_0=3T/4$: itt a legnagyobb a tartalék időzítési hibára.',
      },
    ],
    summary: `- Szimbólumok: $+1,-1,+1,+1$.
- Négyszög: a szem végig nyitott.
- Trapéz: $T/4$-nél zárt, $T/2\\le t_0\\le T$ között áthallásmentes ($s=\\pm h_0$); a legjobb mintavétel $3T/4$.

**Csapda:** a trapéz a következő időrés első felébe belelóg; ott venni mintát ISI-t jelent.`,
  },
  // ------------------------------------------------------------------ 13.
  {
    id: 'tk06_13',
    exam: 'TK 6.13',
    topic: 'tk06',
    title: 'Áthallásmentes sebességek háromszög spektrumnál',
    statement: `Gondoljuk át, milyen jelzési sebességek esetén nincs szimbólumközti áthallás, ha az elemi jel spektruma
$$H(f)=\\begin{cases}\\frac1B(1-|f/B|),&\\text{ha }|f|\\le B\\\\0,&\\text{egyébként}\\end{cases}$$
Gondoljuk át azt is, mi a következménye annak, ha a jelzési sebesség kicsi az elemi jel sávszélességéhez képest!`,
    source: 'Tankönyv 6. fejezet, 13. feladat · 2021.03.22. gyakorlat (7.2. példa)',
    start: `Nincs áthallás, ha az elemi jel a mintavételi pillanatokban ($t=kT$, $k\\neq0$) nulla. Ehhez kell az időfüggvény.

- A háromszög spektrum két négyszög konvolúciója, ezért az időfüggvény négyzetes $\\sin x/x$.
- $h(0)$ a spektrum területe.
- Keresd meg a nullhelyeket: $T$ minden többszörösének nullhelyre kell esnie.
- Végül gondold végig, mit „fizetünk” a lassabb jelzésért.`,
    steps: [
      {
        id: 'h0',
        prompt: 'Mekkora $h(0)$?',
        hints: ['$h(0)=\\int H(f)\\,\\mathrm df$, a spektrum területe.', 'Háromszög: alap $2B$, magasság $1/B$.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A háromszög területe alap·magasság/2: $2B\\cdot\\frac1B/2$.' },
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Csak a pozitív frekvenciás felét vetted. A terület $-B$-től $B$-ig: $2B\\cdot\\frac1B/2=1$.' },
        ],
        explain: '**Képlet:** $h(0)=\\int_{-B}^{B}H(f)\\,\\mathrm df$. **Számolva:** $\\tfrac12\\cdot2B\\cdot\\tfrac1B=1$.',
      },
      {
        id: 'ht',
        prompt: 'Mi az elemi jel időfüggvénye?',
        hints: ['A háromszög két egyforma, $\\pm B/2$ széles négyszög konvolúciója; időben ez a két $\\sin x/x$ szorzata.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h(t)=\\left(\\dfrac{\\sin\\pi Bt}{\\pi Bt}\\right)^2$', correct: true },
            { text: '$h(t)=\\dfrac{\\sin\\pi Bt}{\\pi Bt}$', why: 'Ez a négyszög spektrum időfüggvénye. A háromszög két négyszög konvolúciója, ezért az időfüggvény a négyzet.' },
            { text: '$h(t)=\\dfrac{\\sin2\\pi Bt}{2\\pi Bt}$', why: 'Ez a $\\pm B$ széles négyszög spektrumé. A háromszögé négyzetes, és $\\pi Bt$ az argumentum.' },
            { text: '$h(t)=1-|t|B$, ha $|t|<1/B$', why: 'Ez háromszög időben; a háromszög **spektrum** időfüggvénye $\\mathrm{sinc}^2$.' },
          ],
        },
        explain: 'A háromszög spektrum inverz Fourier-transzformáltja $h(t)=\\left(\\dfrac{\\sin\\pi Bt}{\\pi Bt}\\right)^2$, és valóban $h(0)=1$.',
      },
      {
        id: 'nullhely',
        prompt: 'Hol van az elemi jel első nullhelye? (képlet $B$-vel)',
        hints: ['$\\sin\\pi Bt=0$, ha $\\pi Bt=\\pi$.'],
        expected: { kind: 'formula', expr: '1/B', vars: { B: [100, 10000] } },
        mistakes: [{ when: { kind: 'formula', expr: '1/(2*B)', vars: { B: [100, 10000] } }, msg: '$t=1/(2B)$-nél $\\sin(\\pi/2)=1$, ott maximum van a számlálóban. A nullhely $\\pi Bt=\\pi$-nél: $t=1/B$.' }],
        explain: 'A nullhelyek $t=n/B$ ($n=\\pm1,\\pm2,\\ldots$). Az első $t=1/B$.',
      },
      {
        id: 'Rs',
        prompt: 'Milyen jelzési sebességeknél nincs áthallás? (képlet `B`-vel és az `n` pozitív egésszel)',
        hints: ['$T$ minden többszörösének nullhelyre kell esnie: $T=n/B$.'],
        expected: { kind: 'formula', expr: 'B/n', vars: { B: [100, 10000], n: [1, 5] } },
        mistakes: [{ when: { kind: 'formula', expr: 'B*n', vars: { B: [100, 10000], n: [1, 5] } }, msg: 'A $B$-nél gyorsabb jelzés biztosan áthallásos, mert $T<1/B$ mintapontok a nullhelyek közé esnek. $T=n/B$, ezért $R_s=B/n$.' }],
        explain: '**Képlet:** $T=\\dfrac nB$. **Számolva:** $R_s=\\dfrac1T=\\dfrac Bn$, $n=1,2,3,\\ldots$ A leggyorsabb áthallásmentes sebesség $R_s=B$.',
      },
      {
        id: 'nem_egesz',
        prompt: 'Áthallásmentes-e az $R_s=0{,}8B$ jelzési sebesség? (igen/nem)',
        hints: ['Előáll-e $0{,}8B$ $B/n$ alakban egész $n$-nel?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'Lassabb, de nem elég: $T=1{,}25/B$, a $2T=2{,}5/B$ nem nullhely. Csak a $B/n$ alakú sebességek (egész $n$) jók.' }],
        explain: '$0{,}8B\\neq B/n$ egyetlen egész $n$-re sem, ezért van áthallás (pl. $2T=2{,}5/B$ nem nullhely). A lassabb csak akkor jó, ha $B$ egész osztója.',
      },
      {
        id: 'kicsi',
        prompt: 'Mi a következménye, ha a jelzési sebesség kicsi a sávszélességhez képest?',
        hints: ['$R_s/B=1/n$: ugyanakkora sávban hány szimbólum megy át?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Áthallás nincs, de a sávot $n$-szer rosszabbul használjuk ki', correct: true },
            { text: 'Erős áthallás lép fel, mert sok spektrum fedi egymást', why: 'A sok eltolt spektrum összege közel állandó, ezért az áthallás kicsi. A baj a pazarló sávhasználat.' },
            { text: 'A zaj miatt nő a hibavalószínűség', why: 'A zajhoz a jelzési sebesség itt nem szól hozzá. A következmény a rossz sávkihasználás.' },
            { text: 'Semmi, a lassabb jelzésnek nincs hátránya', why: 'Van: ugyanakkora sávban $n$-szer kevesebb szimbólum megy át, pazarló.' },
          ],
        },
        explain: '$R_s/B=1/n$: áthallás nincs (és ha $B$ nem egész többszöröse, az áthallás akkor is kicsi, mert sok eltolt spektrum összege közel állandó), de a sávkihasználás $n$-szer rosszabb.',
      },
    ],
    summary: `- $h(t)=\\left(\\frac{\\sin\\pi Bt}{\\pi Bt}\\right)^2$, $h(0)=1$, nullhelyek $t=n/B$.
- Áthallásmentes: $R_s=B/n$, $n=1,2,\\ldots$ (a leggyorsabb $R_s=B$).
- Kis $R_s$: nincs (vagy kicsi) áthallás, de pazarló sávkihasználás.

**Csapda:** a lassabb sem mindig jó: $0{,}8B$ például áthallásos.`,
  },
  // ------------------------------------------------------------------ 14.
  {
    id: 'tk06_14',
    exam: 'TK 6.14',
    topic: 'tk06',
    title: 'Hibavalószínűség Gauss-zajban, 2, 4 és 8 szinten',
    statement: `Egy szimbólumközti áthallástól mentes bináris szinkron PAM jel mintái a vevőszűrő utáni ponton $\\pm1{,}2\\ \\mathrm{V}$ értékűek. A vonali jelet szélessávú additív Gauss zaj zavarja, amely miatt a vevő döntő áramkörének bemenetén a jelmintákhoz nulla várható értékű, 0,3 V szórású, normális eloszlású zaj adódik.

Határozzuk meg az átvitel hibavalószínűségét! Hogyan alakul a hibavalószínűség négy-, illetve nyolcszintű rendszer esetében, ha feltételezzük, hogy az egyes szintek előfordulási valószínűsége azonos? Hogyan változik a jelteljesítmény a szintek számának függvényében?`,
    source: 'Tankönyv 6. fejezet, 14. feladat · 2021.03.22. gyakorlat (7.4. példa)',
    start: `Hiba akkor van, ha a zaj nagyobb, mint a minta távolsága a legközelebbi küszöbtől. Két szintnél ez a távolság $h_0=1{,}2\\ \\mathrm{V}$, a zaj szórása $\\sigma=0{,}3\\ \\mathrm{V}$.

- Előbb a normált távolság $h_0/\\sigma$, aztán $P_e=\\Phi(-h_0/\\sigma)$ (táblázatból).
- Több szintnél a szinttávolságot megtartjuk: a belső szintek **két** irányban, a szélsők egy irányban hibázhatnak. Számold meg, átlagosan hány „hibairány” jut egy szintre.
- A jelteljesítmény a szintek négyzetének átlaga: $\\pm1,\\pm3,\\ldots$`,
    steps: [
      {
        id: 'arany',
        prompt: 'Mekkora a küszöbtávolság és a zaj szórásának aránya, $h_0/\\sigma$?',
        hints: ['$1{,}2\\ \\mathrm{V}/0{,}3\\ \\mathrm{V}$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Fordítva osztottál: a jelminta távolságát kell a szórással osztani.' }],
        explain: '**Képlet:** $h_0/\\sigma$. **Behelyettesítés:** $1{,}2\\ \\mathrm{V}/0{,}3\\ \\mathrm{V}$. **Számolva:** $4$.',
      },
      {
        id: 'pe2',
        prompt: 'Mekkora a kétszintű rendszer hibavalószínűsége? ($\\Phi(-4)$ táblázatból)',
        hints: ['A $+1{,}2$-es minta akkor hibás, ha a zaj $-1{,}2\\ \\mathrm{V}$ alá esik: $P=\\Phi(-4)$.', 'A két szint szimmetrikus, mindkettőnél ugyanennyi.'],
        expected: { kind: 'number', value: 3.17e-5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 6.33e-5, unit: '' }, msg: 'Két szintnél mindkét szint csak **egy** irányban hibázhat (a küszöb felé). A $2\\Phi$ a belső szinteké.' },
          { when: { kind: 'number', value: 1.35e-3, unit: '' }, msg: 'Ez $\\Phi(-3)$. Az arány $1{,}2/0{,}3=4$.' },
        ],
        explain: '**Képlet:** $P_e=\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$. **Behelyettesítés:** $h_0\\mapsto1{,}2\\ \\mathrm{V}$, $\\sigma\\mapsto0{,}3\\ \\mathrm{V}$. **Számolva:** $\\Phi(-4)\\approx3{,}17\\cdot10^{-5}$.',
      },
      {
        id: 'pe_kepl',
        prompt: 'Írd fel a hibavalószínűséget $L$ szintre! A kétszintű értéket ($\\Phi(-h_0/\\sigma)$) jelöld `P_2`-vel.',
        hints: ['$L$ szint között $L-1$ küszöb van, mindegyik két szomszédos szintet veszélyeztet.', 'Átlagosan $2(L-1)/L$ hibairány jut egy szintre.'],
        expected: { kind: 'formula', expr: '2*(L-1)/L*P_2', vars: { L: [2, 16], P_2: [1e-6, 1e-3] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*P_2', vars: { L: [2, 16], P_2: [1e-6, 1e-3] } }, msg: 'Ez csak a belső szintekre igaz. A két szélső szint csak egy irányban hibázhat, ezért az átlag $2(L-1)/L$.' },
          { when: { kind: 'formula', expr: '(L-1)*P_2', vars: { L: [2, 16], P_2: [1e-6, 1e-3] } }, msg: 'A küszöbök számával szoroztál, de egy adott szimbólumot legfeljebb két küszöb veszélyeztet. Átlagolj a szintekre: $2(L-1)/L$.' },
        ],
        explain: '$P_e=2\\dfrac{L-1}{L}\\Phi\\!\\left(-\\dfrac{h_0}{\\sigma}\\right)$: a $L-2$ belső szint két, a 2 szélső egy irányban hibázik, $\\frac{2(L-2)+2}{L}=\\frac{2(L-1)}{L}$.',
      },
      {
        id: 'pe4',
        prompt: 'Mekkora a hibavalószínűség négy szintnél (azonos szinttávolsággal)?',
        hints: ['$2\\cdot\\frac34\\cdot3{,}17\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 4.75e-5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 6.33e-5, unit: '' }, msg: 'Ez $2\\Phi(-4)$, mintha minden szint két irányban hibázna. A két szélső szint csak egy irányban: szorzó $2\\cdot3/4$.' },
          { when: { kind: 'number', value: 9.5e-5, unit: '' }, msg: '$(L-1)\\Phi$-vel számoltál. A helyes szorzó $2(L-1)/L=1{,}5$.' },
        ],
        explain: '**Képlet:** $P_e=2\\dfrac{L-1}{L}\\Phi(-4)$. **Behelyettesítés:** $L\\mapsto4$. **Számolva:** $1{,}5\\cdot3{,}17\\cdot10^{-5}\\approx4{,}75\\cdot10^{-5}$.',
      },
      {
        id: 'pe8',
        prompt: 'Mekkora a hibavalószínűség nyolc szintnél?',
        hints: ['$2\\cdot\\frac78\\cdot3{,}17\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 5.54e-5, unit: '', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 2.217e-4, unit: '' }, msg: '$(L-1)\\Phi=7\\Phi$-vel számoltál. Egy szimbólumot legfeljebb két küszöb fenyeget: $2\\cdot7/8=1{,}75$.' }],
        explain: '**Képlet:** $P_e=2\\dfrac{L-1}{L}\\Phi(-4)$. **Behelyettesítés:** $L\\mapsto8$. **Számolva:** $1{,}75\\cdot3{,}17\\cdot10^{-5}\\approx5{,}54\\cdot10^{-5}$. Alig romlik.',
      },
      {
        id: 'P_kepl',
        prompt: 'Írd fel a jelteljesítményt ($1\\ \\Omega$-on) `h_0` és `L` jelekkel, egyenlő valószínűségű szintekre!',
        hints: ['A szintek $h_0d$, $d=\\pm1,\\pm3,\\ldots,\\pm(L-1)$.', 'Az egyenlő valószínűségű páratlan szintek négyzetátlaga $(L^2-1)/3$.'],
        expected: { kind: 'formula', expr: 'h_0^2*(L^2-1)/3', vars: { h_0: [0.5, 2], L: [2, 16] } },
        mistakes: [{ when: { kind: 'formula', expr: 'h_0^2*(L-1)^2', vars: { h_0: [0.5, 2], L: [2, 16] } }, msg: 'Ez a **legnagyobb** szint teljesítménye (csúcs). Az átlaghoz a négyzetek átlaga kell: $(L^2-1)/3$.' }],
        explain: '$P=h_0^2\\,\\overline{d^2}=h_0^2\\dfrac{L^2-1}{3}$. Pl. $L=4$: $\\overline{d^2}=(1+9)/2=5$.',
      },
      {
        id: 'P8',
        prompt: 'Mekkora a jelteljesítmény nyolc szintnél?',
        hints: ['$1{,}2^2\\cdot\\dfrac{64-1}{3}$'],
        expected: { kind: 'number', value: 30.24, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 70.56, unit: 'W' }, msg: 'Ez a $\\pm7$-es szint teljesítménye ($1{,}2^2\\cdot49$). Az átlag a négyzetek átlagából jön: $63/3=21$.' },
          { when: { kind: 'number', value: 1.44, unit: 'W' }, msg: 'Ez a kétszintű teljesítmény. Nyolc szintnél a négyzetátlag $21$.' },
        ],
        explain: '**Képlet:** $P=h_0^2\\dfrac{L^2-1}{3}$. **Behelyettesítés:** $h_0\\mapsto1{,}2\\ \\mathrm{V}$, $L\\mapsto8$. **Számolva:** $1{,}44\\cdot21=30{,}24\\ \\mathrm{W}$. Az arány $1:5:21$ (2, 4, 8 szint): a közel azonos hibaarány ára a sokszoros teljesítmény.',
      },
    ],
    summary: `| $L$ | $P_e$ | $P$ |
|---|---|---|
| 2 | $3{,}17\\cdot10^{-5}$ | 1,44 W |
| 4 | $4{,}75\\cdot10^{-5}$ | 7,2 W |
| 8 | $5{,}54\\cdot10^{-5}$ | 30,24 W |

**Csapda:** a szélső szintek csak egy irányban hibázhatnak ($2(L-1)/L$ szorzó); és a változatlan hibaarány ára 5-, illetve 21-szeres teljesítmény.`,
  },
  // ------------------------------------------------------------------ 15.
  {
    id: 'tk06_15',
    exam: 'TK 6.15',
    topic: 'tk06',
    title: 'A szimbólumközti áthallás finomszerkezete',
    statement: `Egy szinkron PAM rendszerben a szimbólumközti áthallást az eltorzult elemi jel $m_0=1{,}00$, $m_{-1}=0{,}1$, $m_{+1}=-0{,}15$, $m_{\\pm2}=0$, … mintái jellemzik. Milyen értékeket vehet fel a $k$-adik időrésből vett zajmentes jelminta, ha az adás kétszintű, illetve négyszintű?

Állapítsa meg, mely értékeknek van döntő szerepe a hibavalószínűség meghatározásában!`,
    source: 'Tankönyv 6. fejezet, 15. feladat · TMIT gyakorlatanyag P.5.6 (Infokom jegyzet, 46. o.)',
    start: `A minta a saját adat és a két szomszéd súlyozott összege. Az indexekre figyelj: $m_{+1}$ az elemi jel **egy jelzési idővel később**, tehát az **előző** szimbólumtól jön a $k$-adik mintába.

- Kétszintű: 4 szomszédkombináció, $d_k=\\pm1$.
- Négyszintű: a szomszédok $\\pm1,\\pm3$; nézd meg a legnagyobb eltolást és azt, hány különböző érték jön ki.
- Döntő az a minta, amelyik a legközelebb kerül egy küszöbhöz (kétszintűnél 0, négyszintűnél 0 és $\\pm2$).`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik a $k$-adik minta helyes képlete?',
        hints: ['Az $m_{+1}$ az elemi jel értéke egy jelzési idővel a saját csúcsa után. Melyik szimbólum elemi jele van ekkor „egy idővel túl” a csúcsán?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$s_k=d_k+0{,}1\\,d_{k+1}-0{,}15\\,d_{k-1}$', correct: true },
            { text: '$s_k=d_k-0{,}15\\,d_{k+1}+0{,}1\\,d_{k-1}$', why: 'Fordított indexek: $m_{+1}$ az elemi jel **későbbi** mintája, ezt az **előző** ($d_{k-1}$) szimbólum hozza a $k$-adik mintába.' },
            { text: '$s_k=d_k+0{,}1\\,d_{k-1}+0{,}15\\,d_{k-2}$', why: 'Csak az egy jelzési időre lévő szomszédok számítanak ($m_{\\pm2}=0$), és az egyik a következő szimbólum.' },
            { text: '$s_k=d_k+0{,}25\\,d_{k-1}$', why: 'A két szomszéd hatása nem vonható össze: különböző szimbólumokat ($d_{k-1}$, $d_{k+1}$) szoroznak, ellentétes előjellel.' },
          ],
        },
        explain: '$s_k=m_0d_k+m_{-1}d_{k+1}+m_{+1}d_{k-1}=d_k+0{,}1d_{k+1}-0{,}15d_{k-1}$.',
      },
      {
        id: 'ket_max',
        prompt: 'Kétszintű adásnál, $d_k=+1$ mellett mekkora a legnagyobb minta?',
        hints: ['A $-0{,}15d_{k-1}$ tag $d_{k-1}=-1$-nél pozitív.', '$1+0{,}1+0{,}15$'],
        expected: { kind: 'number', value: 1.25, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 1.05, unit: '' }, msg: 'A $-0{,}15d_{k-1}$ tagot $d_{k-1}=+1$-gyel vetted. A maximumhoz $d_{k-1}=-1$ kell, mert a súly negatív.' }],
        explain: '**Behelyettesítés:** $d_{k-1}\\mapsto-1$, $d_{k+1}\\mapsto+1$. **Számolva:** $s_k=1+0{,}1+0{,}15=1{,}25$. A négy érték: $1{,}25;\\ 1{,}05;\\ 0{,}95;\\ 0{,}75$ (és a tükörképük).',
      },
      {
        id: 'ket_min',
        prompt: 'Kétszintű adásnál, $d_k=+1$ mellett mekkora a legkisebb minta (ez a döntő érték)?',
        hints: ['$d_{k-1}=+1$, $d_{k+1}=-1$.', '$1-0{,}1-0{,}15$'],
        expected: { kind: 'number', value: 0.75, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.95, unit: '' }, msg: 'Ebben a $d_{k+1}=+1$. A legrosszabb, ha mindkét szomszéd lefelé húz: $d_{k+1}=-1$ is.' },
          { when: { kind: 'number', value: 0.85, unit: '' }, msg: 'Csak a $0{,}15$-ös szomszédot vontad le. A legrosszabb esetben mindkettő ellened dolgozik: $1-0{,}1-0{,}15$.' },
        ],
        explain: '**Számolva:** $s_k=1-0{,}1-0{,}15=0{,}75$. Ez van a legközelebb a 0 küszöbhöz: $e_2=0{,}75$ (áthallás nélkül 1 lenne).',
      },
      {
        id: 'negy_eltolas',
        prompt: 'Négyszintű adásnál mekkora a legnagyobb lehetséges eltolás, $\\max|s_k-d_k|$?',
        hints: ['A szomszédok most $\\pm3$ is lehetnek.', '$3\\cdot0{,}15+3\\cdot0{,}1$'],
        expected: { kind: 'number', value: 0.75, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Ez a kétszintű eltolás. Négy szintnél a szomszéd $\\pm3$ is lehet.' },
          { when: { kind: 'number', value: 0.45, unit: '' }, msg: 'Csak az előző szimbólumot vetted ($3\\cdot0{,}15$). A következő is hozzájárul $3\\cdot0{,}1$-gyel.' },
        ],
        explain: '**Számolva:** $3\\cdot0{,}15+3\\cdot0{,}1=0{,}75$. A $d_k=1$ minták $0{,}25\\ldots1{,}75$, a $d_k=3$ minták $2{,}25\\ldots3{,}75$ közé esnek.',
      },
      {
        id: 'negy_db',
        prompt: 'Négyszintű adásnál egy adott $d_k$-hoz 16 szomszédpár tartozik. Hány **különböző** eltolás ($s_k-d_k$) adódik?',
        hints: ['Az eltolás $0{,}1a-0{,}15b$, $a,b\\in\\{\\pm1,\\pm3\\}$. Írd fel mind a 16-ot.', 'Pl. $0{,}3-0{,}15=0{,}15$ és $-0{,}3+0{,}45=0{,}15$ egybeesik.'],
        expected: { kind: 'number', value: 14, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 16, unit: '' }, msg: 'Néhány pár ugyanazt adja: a $\\pm0{,}15$ kétszer is előáll ($0{,}3-0{,}15$ és $-0{,}3+0{,}45$).' }],
        explain: 'Az eltolások: $\\pm\\{0{,}05;\\ 0{,}15;\\ 0{,}25;\\ 0{,}35;\\ 0{,}45;\\ 0{,}55;\\ 0{,}75\\}$, ez **14** különböző érték (a $\\pm0{,}15$ kétszer áll elő).',
      },
      {
        id: 'e4',
        prompt: 'Négyszintű adásnál mekkora a minták legkisebb távolsága a küszöböktől (0 és $\\pm2$)?',
        hints: ['A $d_k=1$ tartomány $0{,}25\\ldots1{,}75$, a $d_k=3$ tartomány $2{,}25\\ldots3{,}75$.', 'Mennyire közelíti meg a 0-t és a 2-t?'],
        expected: { kind: 'number', value: 0.25, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.75, unit: '' }, msg: 'Ez a kétszintű döntő érték. Négy szintnél a nagyobb szomszédok miatt az eltolás $0{,}75$, így a tartalék $1-0{,}75$.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez az áthallás nélküli távolság. Az áthallás $0{,}75$-tel csökkenti.' },
        ],
        explain: '**Képlet:** $e_4=1-\\max|s_k-d_k|$. **Számolva:** $1-0{,}75=0{,}25$. Döntő minták: $\\pm0{,}25$, $\\pm1{,}75$, $\\pm2{,}25$ (mindegyik $0{,}25$-re van egy küszöbtől).',
      },
    ],
    summary: `- $s_k=d_k+0{,}1d_{k+1}-0{,}15d_{k-1}$.
- Kétszintű: $\\pm1{,}25$, $\\pm1{,}05$, $\\pm0{,}95$, $\\pm0{,}75$; döntő $e_2=0{,}75$.
- Négyszintű: $\\pm(0{,}25\\ldots1{,}75)$, $\\pm(2{,}25\\ldots3{,}75)$, 14 különböző eltolás; döntő $e_4=0{,}25$ ($\\pm0{,}25$, $\\pm1{,}75$, $\\pm2{,}25$).

**Csapda:** az $m_{+1}$ az **előző** szimbólumot szorozza, és négy szintnél a szomszéd $\\pm3$ is lehet.`,
  },
]
