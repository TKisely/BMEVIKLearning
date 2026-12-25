import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f04_digmod.tex (számok: szamitas/f04_digmod.py)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2013/2
  {
    id: 'e13_2',
    exam: '2013/2',
    topic: 'digmod',
    title: '16-PSK hibatűrése és sávigénye',
    statement: `- a) Adja meg a 16-PSK digitális modulációs eljárás elméleti amplitúdó- és fázishibatűrését! Mi határolhatja az amplitúdóhiba-tűrést a gyakorlatban?
- b) 500 kbps adatforgalom ISI-mentes átvitele minimálisan mekkora sávszélességet igényel standard 16-PSK rendszerrel?`,
    source: '2013.12.16. elővizsga, 2. feladat (VikWiki, szkennelt)',
    start: `Rajzold fel a 16-PSK konstellációt: 16 pont egy körön, egyenletes szögközzel.

- a) A vevő a vett pontot a hozzá **szögben** legközelebbi konstellációs ponthoz dönti. Hol van a döntési határ két szomszédos pont között? Ebből jön a fázistűrés. Az amplitúdótűréshez gondold meg: függ-e a döntés a pont távolságától az origótól?
- b) Két lépés: bitsebességből szimbólumsebesség ($\\log_2M$ bit/szimbólum), aztán a Nyquist-feltételből a legkisebb **vivőfrekvenciás** sáv ($\\alpha=0$).`,
    steps: [
      {
        id: 'szogkoz',
        prompt: 'a) Mekkora a szögtávolság két szomszédos 16-PSK pont között?',
        placeholder: 'fok',
        hints: ['A 16 pont egyenletesen osztja fel a teljes kört.', '$360^\\circ/16$'],
        expected: { kind: 'number', value: 22.5, unit: 'fok', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 11.25, unit: 'fok' }, msg: 'Ez a szögköz **fele** (az lesz a fázistűrés). Most a teljes szögtávolság kell: $360^\\circ/16$.' },
        ],
        explain: `**Képlet:** $\\dfrac{360^\\circ}{M}$

**Behelyettesítés:** $M\\mapsto16$

**Számolva:** $360^\\circ/16=22{,}5^\\circ$`,
      },
      {
        id: 'fazistures',
        prompt: 'a) Mekkora az elméleti fázishiba-tűrés (±, fokban)?',
        placeholder: 'fok',
        hints: [
          'A döntési határ két szomszédos pont között **félúton** van.',
          '$\\Delta\\varphi_{\\max}=\\pm\\dfrac{180^\\circ}{M}$, $M=16$',
        ],
        expected: { kind: 'number', value: 11.25, unit: 'fok', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 22.5, unit: 'fok' }, msg: 'Ez a **teljes** szögköz. $22{,}5^\\circ$-os elfordulásnál a pont már a szomszédon ülne; a döntési határ félúton van, $\\pm11{,}25^\\circ$-nál.' },
          { when: { kind: 'number', value: 5.625, unit: 'fok' }, msg: 'Kétszer feleztél. A tűrés a szögköz fele: $22{,}5^\\circ/2$, és ez mindkét irányba ($\\pm$) érvényes.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi_{\\max}=\\pm\\dfrac{180^\\circ}{M}$

**Behelyettesítés:** $M\\mapsto16$

**Számolva:** $\\Delta\\varphi_{\\max}=\\pm11{,}25^\\circ=\\pm\\pi/16\\ \\mathrm{rad}$

Ennél nagyobb fáziselfordulásnál (pl. vivő-fázishiba) a pont átlép a szomszéd döntési tartományába.`,
      },
      {
        id: 'amplitudotures',
        prompt: 'a) Mekkora a 16-PSK **elméleti** amplitúdóhiba-tűrése?',
        hints: ['Mind a 16 pont ugyanazon a körön van. Függ-e a döntés a vett pont origótól mért távolságától?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Elméletben korlátlan, mert a döntés csak a szögtől függ.', correct: true },
            { text: 'A sugár fele, mert félúton van a döntési határ.', why: 'Ez QAM-nél (vagy több amplitúdószintnél) lenne így. PSK-nál nincs amplitúdó szerinti döntés, a döntési tartományok az origóból induló „tortaszeletek”.' },
            { text: '$\\pm11{,}25\\ \\%$', why: 'A $11{,}25^\\circ$ a **fázis**tűrés. Az amplitúdó változása nem viszi át a pontot a szomszéd szögtartományba.' },
            { text: 'Nulla: a PSK-nál az amplitúdónak pontosan állandónak kell lennie.', why: 'Az adó állandó amplitúdóval ad, de a vevő döntését az amplitúdó nem befolyásolja; elméletben bármekkora amplitúdóhiba elviselhető.' },
          ],
        },
        explain: 'A 16-PSK döntési tartományai az origóból induló $22{,}5^\\circ$-os szeletek. Ha a csatorna a vett jel amplitúdóját bármekkora tényezővel változtatja, a pont a szeletén belül marad: **elméletben korlátlan** az amplitúdóhiba-tűrés.',
      },
      {
        id: 'gyakorlat',
        prompt: 'a) Mi határolja az amplitúdóhiba-tűrést a gyakorlatban?',
        hints: ['Gondolj arra, mi történik nagyon kis vett amplitúdónál, ha ugyanakkora zaj adódik hozzá.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kis amplitúdónál a zaj, nagy amplitúdónál a vevő túlvezérlése.', correct: true },
            { text: 'A szomszédos pontok amplitúdója, mert azok közelebb kerülnek.', why: 'PSK-nál minden pont ugyanakkora amplitúdójú; az amplitúdóváltozás mindegyiket egyformán skálázza, a szögek nem változnak.' },
            { text: 'A sávszélesség: kisebb amplitúdóhoz nagyobb sáv kell.', why: 'A sávszélességet a szimbólumsebesség és a lekerekítés adja, az amplitúdótól független.' },
            { text: 'Semmi: a gyakorlatban is korlátlan.', why: 'Kis amplitúdónál ugyanaz a zajfeszültség egyre nagyobb szöghibát okoz, és a pont átlép a $\\pm11{,}25^\\circ$-os határon. Nagy amplitúdónál pedig a vevő telítődik.' },
          ],
        },
        explain: 'A gyakorlatban a **zaj** korlátoz: kis vett amplitúdónál ugyanaz a zaj nagyobb szöghibát okoz (romló jel-zaj viszony). Nagy amplitúdónál a vevő és az A/D **túlvezérlése, nemlinearitása**, kis amplitúdónál az A/D **felbontása** szab határt.',
      },
      {
        id: 'rs_kepl',
        prompt: 'b) Írd fel a szimbólumsebességet a bitsebességgel (`v`) és a pontok számával (`M`)!',
        hints: ['Egy szimbólum hány bitet visz? $2^{?}=M$.'],
        expected: { kind: 'formula', expr: 'v / log2(M)', vars: { v: [1e3, 1e6], M: [2, 64] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'v / M', vars: { v: [1e3, 1e6], M: [2, 64] } }, msg: 'Egy szimbólum nem $M$, hanem $\\log_2M$ bitet visz (16-PSK: 4 bit, nem 16).' },
          { when: { kind: 'formula', expr: 'v * log2(M)', vars: { v: [1e3, 1e6], M: [2, 64] } }, msg: 'Fordítva: több bit/szimbólumnál **kevesebb** szimbólum kell másodpercenként, tehát osztani kell.' },
        ],
        explain: '$R_s=\\dfrac{v}{\\log_2M}$: a 16-PSK egy szimbóluma $\\log_216=4$ bitet visz.',
      },
      {
        id: 'rs',
        prompt: 'b) Mekkora a szimbólumsebesség 500 kbit/s-nál?',
        placeholder: 'kBd',
        hints: ['$R_s=\\dfrac{500\\ \\mathrm{kbit/s}}{\\log_216}$'],
        expected: { kind: 'number', value: 125, unit: 'kBd', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 31.25, unit: 'kBd' }, msg: '16-tal osztottál. Egy szimbólum $\\log_216=4$ bitet visz, nem 16-ot.' },
          { when: { kind: 'number', value: 500, unit: 'kBd' }, msg: 'Ez a bitsebesség. A 16-PSK egy szimbóluma 4 bitet visz, tehát negyedannyi szimbólum kell.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{v}{\\log_2M}$

**Behelyettesítés:** $v\\mapsto500\\cdot10^{3}\\ \\mathrm{bit/s}$, $M\\mapsto16$

**Számolva:** $R_s=\\dfrac{500\\cdot10^{3}}{4}\\ \\mathrm{Bd}=125\\cdot10^{3}\\ \\mathrm{Bd}=125\\ \\mathrm{kBd}$`,
      },
      {
        id: 'alfa',
        prompt: 'b) Mit jelent az „ISI-mentes” és a „minimálisan” együtt?',
        hints: ['Nyquist-feltétel; melyik emelt koszinuszos elemi jel adja a legkeskenyebb sávot?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nyquist-elemi jel $\\alpha=0$ lekerekítéssel.', correct: true },
            { text: 'Nyquist-elemi jel $\\alpha=1$ lekerekítéssel.', why: 'Minden $0\\le\\alpha\\le1$ emelt koszinuszos jel ISI-mentes; a **minimális** sávot az $\\alpha=0$ adja. $\\alpha=1$ kétszer akkora sávot foglal.' },
            { text: 'Négyszög elemi jel, mert annak nincs ISI-je.', why: 'A négyszög impulzus spektruma végtelen széles; sávkorlátozva éppen ISI keletkezik.' },
          ],
        },
        explain: 'ISI-mentesség: Nyquist-elemi jel. Az $\\alpha=0$ az ideális aluláteresztő (sinc) elemi jel. A legkisebb sáv az $\\alpha=0$ esetben: alapsávban $R_s/2$, vivőre ültetve (két oldalsáv) $R_s$.',
      },
      {
        id: 'bmin',
        prompt: 'b) Mekkora a legkisebb (vivőfrekvenciás) sávszélesség?',
        placeholder: 'kHz',
        hints: [
          'A 16-PSK modulált jel: $B=R_s(1+\\alpha)$ már mindkét oldalsávot tartalmazza.',
          '$B_{\\min}=125\\ \\mathrm{kBd}\\cdot(1+0)$',
        ],
        expected: { kind: 'number', value: 125, unit: 'kHz', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 250, unit: 'kHz' }, msg: 'Kétszer duplikáltál: $B=R_s(1+\\alpha)$ már a vivőfrekvenciás (kétoldalsávos) sáv, nem kell még egyszer kétszerezni.' },
          { when: { kind: 'number', value: 62.5, unit: 'kHz' }, msg: 'Ez az **alapsávi** jel sávja ($R_s/2$). A 16-PSK vivőre ültetett jel, mindkét oldalsáv megjelenik: $B=R_s$.' },
          { when: { kind: 'number', value: 500, unit: 'kHz' }, msg: 'A bitsebességből számoltál. A sávot a **szimbólum**sebesség határozza meg (125 kBd).' },
        ],
        explain: `**Képlet:** $B_{\\min}=R_s(1+\\alpha)$

**Behelyettesítés:** $R_s\\mapsto125\\cdot10^{3}\\ \\mathrm{Bd}$, $\\alpha\\mapsto0$

**Számolva:** $B_{\\min}=125\\cdot10^{3}\\ \\mathrm{Hz}=125\\ \\mathrm{kHz}$

Az 500 kbit/s legalább 125 kHz-es rádiócsatornát foglal (az alapsávi jel 62,5 kHz-es lenne).`,
      },
    ],
    summary: `- a) Fázishiba-tűrés: $\\pm180^\\circ/16=\\pm11{,}25^\\circ$ ($\\pm\\pi/16$). Amplitúdóhiba-tűrés: elméletben **korlátlan**; a gyakorlatban a zaj (romló jel-zaj viszony), a vevő/A-D dinamikája és nemlinearitása korlátozza.
- b) $R_s=125\\ \\mathrm{kBd}$, $B_{\\min}=125\\ \\mathrm{kHz}$ ($\\alpha=0$).

**Csapdák:** a fázistűrés a szögköz **fele**, nem $22{,}5^\\circ$. A vivőfrekvenciás sáv $R_s(1+\\alpha)$; a 250 kHz (kétszeres duplázás) és a 62,5 kHz (alapsáv) hibás.`,
  },

  // ------------------------------------------------------------------ 2013/7
  {
    id: 'e13_7',
    exam: '2013/7',
    topic: 'digmod',
    title: 'BPSK csúcstényezője',
    statement: 'Mekkora a csúcstényezője egy 1 kHz vivőfrekvenciájú, 2 V amplitúdójú BPSK jelnek?',
    source: '2013.12.16. elővizsga, 7. feladat (VikWiki, szkennelt)',
    start: `A csúcstényező definíciója: $c=U_\\text{csúcs}/U_\\mathrm{eff}$. A BPSK a bit szerint csak a szinuszos vivő **előjelét** váltja, ezért a jel effektív értéke ugyanaz, mint egy 2 V amplitúdójú szinuszé.

A csúcsérték adott (2 V), az effektív értéket kell kiszámolni, aztán osztani. Figyelj: a **jel** csúcstényezője a kérdés, nem a burkolóé.`,
    steps: [
      {
        id: 'ueff',
        prompt: 'Mekkora a BPSK jel effektív értéke?',
        placeholder: 'V',
        hints: [
          'Az előjelváltás a négyzetet nem változtatja: a BPSK jel effektív értéke egy 2 V-os szinuszé, $U/\\sqrt2$.',
          '$U_\\mathrm{eff}=2\\ \\mathrm{V}/\\sqrt2$',
        ],
        expected: { kind: 'number', value: 1.4142, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A 2 V a **csúcsérték** (amplitúdó). Szinuszos vivőnél az effektív érték ennek $1/\\sqrt2$-szerese.' },
          { when: { kind: 'number', value: 2.8284, unit: 'V' }, msg: 'Szoroztál $\\sqrt2$-vel; osztani kell: $U_\\mathrm{eff}=U/\\sqrt2$.' },
          { when: { kind: 'number', value: 1, unit: 'V' }, msg: 'Ez $U/2$. Szinusznál $U_\\mathrm{eff}=U/\\sqrt2$, nem $U/2$.' },
        ],
        explain: `**Képlet:** $U_\\mathrm{eff}=\\dfrac{U}{\\sqrt2}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_\\mathrm{eff}=\\dfrac{2}{\\sqrt2}\\ \\mathrm{V}=\\sqrt2\\ \\mathrm{V}\\approx1{,}414\\ \\mathrm{V}$`,
      },
      {
        id: 'c',
        prompt: 'Mekkora a csúcstényező? (szám, pl. `√2` alakban is írhatod)',
        hints: [
          '$c=\\dfrac{U_\\text{csúcs}}{U_\\mathrm{eff}}$',
          '$c=\\dfrac{2\\ \\mathrm{V}}{1{,}414\\ \\mathrm{V}}$',
        ],
        expected: { kind: 'number', value: 1.4142, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a BPSK **burkolójának** csúcstényezője (a burkoló állandó). A kérdés a **jelé**: a szinuszos vivő miatt $\\sqrt2$.' },
          { when: { kind: 'number', value: 0.7071, unit: '' }, msg: 'Fordítva osztottál: a csúcstényező csúcsérték / effektív érték, ezért mindig $\\ge1$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'A csúcstényező viszonyszám (csúcs/effektív), nem maga a 2 V-os csúcsérték.' },
        ],
        explain: `**Képlet:** $c=\\dfrac{U}{U_\\mathrm{eff}}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$, $U_\\mathrm{eff}\\mapsto\\sqrt2\\ \\mathrm{V}$

**Számolva:** $c=\\dfrac{2}{\\sqrt2}=\\sqrt2\\approx1{,}41$

Ugyanannyi, mint egy szinuszé ($20\\lg\\sqrt2\\approx3{,}01\\ \\mathrm{dB}$); az 1 kHz-es vivőfrekvencia és a 2 V-os amplitúdó értéke nem számít.`,
      },
    ],
    summary: `$U=2\\ \\mathrm{V}$, $U_\\mathrm{eff}=\\sqrt2\\ \\mathrm{V}$, $c=\\sqrt2\\approx1{,}41$ (3,01 dB).

**Csapda:** a BPSK **burkolója** állandó (csúcstényezője 1), de a kérdés a **jelé**: a szinuszos vivő miatt $\\sqrt2$. Ez az ideális, négyszög elemi jelű BPSK-ra igaz; sávkorlátozott (emelt koszinuszos) BPSK-nál a burkoló ingadozik, a csúcstényező $\\sqrt2$-nél nagyobb.`,
  },

  // ------------------------------------------------------------------ 2014/6
  {
    id: 'e14_6',
    exam: '2014/6',
    topic: 'digmod',
    title: 'Három 8QAM konstelláció átlagteljesítménye',
    statement: `Az ábrán látható 8QAM elrendezésekre, konstellációkra határozza meg az átlagos adóteljesítményt! Melyikük a legenergiatakarékosabb? Két pont közti minimális távolság mindhárom esetben $2A$.

Az ábra helyett a pontok koordinátái ($A$ egységben, $(I,Q)$):

| elrendezés | pontok |
|---|---|
| (a) | $(\\pm2,0)$, $(0,\\pm2)$, $(\\pm2,\\pm2)$ |
| (b) | $(\\pm1,0)$, $(0,\\pm2)$, $(\\pm2,\\pm2)$ |
| (c) | $(\\pm1,\\pm1)$, $(\\pm3,\\pm1)$ |

(Az (a) egy $3\\times3$-as rács közepe nélkül; a (b) ugyanez, de a két vízszintes tengelyi pont befelé húzva; a (c) egy $4\\times2$-es téglalaprács.)`,
    source: '2014.12.15. elővizsga, 6. feladat (VikWiki, fényképezett lap; koordináták a 2014.01.14-i azonos feladatból)',
    start: `Az átlagteljesítmény a pontok origótól mért távolságának **négyzetével** arányos, a 8 pont egyformán valószínű, ezért $P=\\frac18\\sum(I_i^2+Q_i^2)$.

Haladj elrendezésenként: csoportosítsd a pontokat azonos távolság szerint (tengelyi, sarok, belső, külső), számold ki a $d^2$-eket, súlyozd a darabszámmal, oszd 8-cal. Az eredmény $A^2$ egységben jön ki. A végén hasonlítsd össze a hármat: mivel $d_{\\min}$ mindegyiknél $2A$ (azonos zajtűrés), a legkisebb átlagteljesítményű a legtakarékosabb.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Melyik képlettel kell számolni az átlagteljesítményt?',
        hints: ['Egy $(I,Q)$ pont amplitúdója $d=\\sqrt{I^2+Q^2}$. A teljesítmény az amplitúdó hányadik hatványával arányos?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$P=\\frac18\\sum_{i=1}^{8}(I_i^2+Q_i^2)=\\frac18\\sum d_i^2$', correct: true },
            { text: '$P=\\frac18\\sum_{i=1}^{8}\\sqrt{I_i^2+Q_i^2}=\\frac18\\sum d_i$', why: 'Ez az átlagos **amplitúdó**, nem az átlagteljesítmény. A teljesítmény a távolság **négyzetével** arányos (és $A^2$-tel skálázódik, nem $A$-val).' },
            { text: '$P=\\max_i d_i^2$', why: 'Ez a **csúcs**teljesítmény. Az átlagos adóteljesítményhez mind a 8, egyformán valószínű pontra átlagolni kell.' },
            { text: '$P=\\sum_{i=1}^{8}d_i^2$', why: 'Ez az összeg; az átlaghoz még 8-cal osztani kell (a szimbólumok egyformán valószínűek).' },
          ],
        },
        explain: 'Egy pont amplitúdója $d$, teljesítménye ezért $d^2$-tel arányos (az $1/2$-es szorzó az összehasonlításban közömbös): $P=\\frac18\\sum(I_i^2+Q_i^2)$, $A^2$ egységben.',
      },
      {
        id: 'd2_sarok',
        prompt: 'Mekkora egy sarokpont, pl. $(2A,2A)$ távolságának négyzete? (csak a számot írd, $A^2$ egységben)',
        hints: ['$d^2=I^2+Q^2$'],
        expected: { kind: 'number', value: 8, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.828, unit: '' }, msg: 'Ez a távolság ($\\sqrt8$), nem a négyzete. A teljesítményhez $d^2=2^2+2^2$ kell.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Csak az egyik koordinátát emelted négyzetre. $d^2=I^2+Q^2=4+4$.' },
        ],
        explain: `**Képlet:** $d^2=I^2+Q^2$

**Behelyettesítés:** $I\\mapsto2A$, $Q\\mapsto2A$

**Számolva:** $d^2=4A^2+4A^2=8A^2$. A tengelyi pontokra (pl. $(2A,0)$): $d^2=4A^2$.`,
      },
      {
        id: 'pa',
        prompt: '(a) Mekkora az átlagteljesítmény? (csak a számot írd, $A^2$ egységben)',
        hints: [
          '(a): 4 tengelyi pont ($d^2=4$) és 4 sarokpont ($d^2=8$).',
          '$P_a=\\dfrac{4\\cdot4+4\\cdot8}{8}$',
        ],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.414, unit: '' }, msg: 'Ez a távolságok átlaga ($\\frac48\\cdot2+\\frac48\\sqrt8$): az átlagos **amplitúdó**. A teljesítményhez a **négyzetes** távolságokat kell átlagolni. (Ezt a hibát a lapra írt hallgatói megoldás és az ALL-IN is elköveti.)' },
          { when: { kind: 'number', value: 48, unit: '' }, msg: 'Ez a $d^2$-ek összege; még 8-cal osztani kell (átlag).' },
        ],
        explain: `**Képlet:** $P_a=\\frac18\\bigl(4\\cdot d_\\text{tengely}^2+4\\cdot d_\\text{sarok}^2\\bigr)$

**Behelyettesítés:** $d_\\text{tengely}^2\\mapsto4A^2$, $d_\\text{sarok}^2\\mapsto8A^2$

**Számolva:** $P_a=\\dfrac{16+32}{8}A^2=\\dfrac{48}{8}A^2=6A^2$`,
      },
      {
        id: 'pb',
        prompt: '(b) Mekkora az átlagteljesítmény? (csak a számot írd, $A^2$ egységben)',
        hints: [
          '(b): 2 pont $(\\pm A,0)$ ($d^2=1$), 2 pont $(0,\\pm2A)$ ($d^2=4$), 4 sarokpont ($d^2=8$).',
          '$P_b=\\dfrac{2\\cdot1+2\\cdot4+4\\cdot8}{8}$',
        ],
        expected: { kind: 'number', value: 5.25, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.164, unit: '' }, msg: 'Ez a távolságok átlaga (átlagos amplitúdó). A teljesítményhez a távolságok **négyzetét** kell átlagolni.' },
          { when: { kind: 'number', value: 42, unit: '' }, msg: 'Ez a $d^2$-ek összege; még 8-cal osztani kell.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez az (a)-é. A (b)-ben a két vízszintes tengelyi pont csak $A$ távolságra van ($d^2=A^2$, nem $4A^2$).' },
        ],
        explain: `**Képlet:** $P_b=\\frac18\\bigl(2d_I^2+2d_Q^2+4d_\\text{sarok}^2\\bigr)$

**Behelyettesítés:** $d_I^2\\mapsto A^2$, $d_Q^2\\mapsto4A^2$, $d_\\text{sarok}^2\\mapsto8A^2$

**Számolva:** $P_b=\\dfrac{2+8+32}{8}A^2=\\dfrac{42}{8}A^2=5{,}25A^2$

A $(\\pm A,0)$ pontok egymástól még így is $2A$-ra vannak, a minimális távolság nem csökken.`,
      },
      {
        id: 'pc',
        prompt: '(c) Mekkora az átlagteljesítmény? (csak a számot írd, $A^2$ egységben)',
        hints: [
          '(c): 4 belső pont $(\\pm A,\\pm A)$ és 4 külső $(\\pm3A,\\pm A)$.',
          '$d_\\text{belső}^2=1+1$, $d_\\text{külső}^2=9+1$; $P_c=\\dfrac{4\\cdot2+4\\cdot10}{8}$',
        ],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 2.288, unit: '' }, msg: 'Ez a távolságok átlaga ($\\frac48\\sqrt2+\\frac48\\sqrt{10}$, a lapon 2,28A): átlagos amplitúdó. A teljesítményhez a **négyzetes** távolságok átlaga kell.' },
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'A külső pontoknál $d^2=3^2+1^2=10$, nem $3^2-1^2$ vagy $(3-1)^2$. Számold újra a külső pontok $d^2$-ét.' },
        ],
        explain: `**Képlet:** $P_c=\\frac18\\bigl(4d_\\text{belső}^2+4d_\\text{külső}^2\\bigr)$

**Behelyettesítés:** $d_\\text{belső}^2\\mapsto2A^2$, $d_\\text{külső}^2\\mapsto10A^2$

**Számolva:** $P_c=\\dfrac{8+40}{8}A^2=6A^2$`,
      },
      {
        id: 'legjobb',
        prompt: 'Melyik a legenergiatakarékosabb elrendezés?',
        hints: ['Azonos $d_{\\min}=2A$ mellett (azonos hibaarány) a kisebb átlagteljesítményű a jobb: $6$, $5{,}25$, $6$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '(b): $P_b=5{,}25A^2<P_a=P_c=6A^2$', correct: true },
            { text: '(a)', why: '$P_a=6A^2>P_b=5{,}25A^2$. A (b) két pontját közelebb húzhatja az origóhoz, mert ott a minimális távolság még így is $2A$.' },
            { text: '(c)', why: '$P_c=6A^2$, ugyanannyi, mint (a); a (b) $5{,}25A^2$-tel kevesebbet fogyaszt.' },
            { text: 'Mindhárom egyforma, mert a minimális távolság azonos.', why: 'Az azonos $d_{\\min}$ csak az összehasonlítás feltétele (azonos zajtűrés); az átlagteljesítmény különbözik: 6, 5,25 és 6 $A^2$.' },
          ],
        },
        explain: 'Azonos $d_{\\min}=2A$ mellett az a jobb, amelyik kevesebb átlagteljesítménnyel éri el: **(b)**, mert két pontja csak $A$ távolságra van az origótól. A megtakarítás $10\\lg(6/5{,}25)\\approx0{,}58\\ \\mathrm{dB}$.',
      },
    ],
    summary: `| elrendezés | $\\sum d^2$ | $P$ |
|---|---|---|
| (a) | 48 | $6A^2$ |
| (b) | 42 | $5{,}25A^2$ |
| (c) | 48 | $6A^2$ |

A legenergiatakarékosabb a **(b)**, kb. 0,58 dB-lel.

**Csapda:** a teljesítmény a távolság **négyzetével** arányos. A lapra írt hallgatói megoldás (és az ALL-IN) a távolságokat átlagolta (2,41A; 2,16A; 2,29A): ez az átlagos amplitúdó, a számok hibásak, a végkövetkeztetés csak véletlenül egyezik.`,
  },

  // ------------------------------------------------------------------ 2014/7
  {
    id: 'e14_7',
    exam: '2014/7',
    topic: 'digmod',
    title: 'DVB-C: hány TV-csatorna fér el 8 MHz-ben',
    statement: `64QAM használatával hány 1,5 Mbps bitsebességű DVB-C TV-csatorna fér el a kábeltelevíziózás hagyományos 8 MHz-es raszterében? Vegye figyelembe, hogy az ISI elkerülése érdekében 15%-os emelt koszinuszos elemi jelet, és a hibák felismeréséhez RS(204,188) paraméterű Reed–Solomon kódolást használunk (azaz minden 188 bájtnyi információt 204 bájtra egészítünk ki, és így, a vezérlőbitekkel együtt, a forrásbitek a csatornán továbbított bitek mennyiségének jó közelítéssel a 90%-át teszik ki).`,
    source: '2014.12.15. elővizsga, 7. feladat (VikWiki, fényképezett lap)',
    start: `A sávszélességből indulj, és haladj a hasznos bitek felé:

1. a 8 MHz-es sávba férő legnagyobb **szimbólumsebesség** ($B=R_s(1+\\alpha)$, vivőfrekvenciás jel);
2. **bruttó** bitsebesség: hány bit/szimbólum a 64QAM?
3. **nettó** bitsebesség: a forrásbitek aránya kb. 90 %;
4. ezt osztod egy TV-csatorna bitsebességével, és **lefelé** kerekítesz.

Menet közben ne kerekíts felfelé: ami nem fér bele a 8 MHz-be, az nem használható.`,
    steps: [
      {
        id: 'b_kepl',
        prompt: 'Milyen sávot foglal a 64QAM jel $R_s$ szimbólumsebességgel és $\\alpha$ lekerekítéssel?',
        hints: ['A 64QAM vivőre ültetett (kétoldalsávos) jel.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B=R_s(1+\\alpha)$', correct: true },
            { text: '$B=R_s(1+\\alpha)/2$', why: 'Ez az **alapsávi** jel sávja. A QAM vivőfrekvenciás jel, mindkét oldalsáv megjelenik: $R_s(1+\\alpha)$.' },
            { text: '$B=R_s/(1+\\alpha)$', why: 'A lekerekítés **növeli** a sávot az ideális (sinc) $R_s$-hez képest, ezért szorzó, nem osztó.' },
            { text: '$B=2R_s(1+\\alpha)$', why: 'Az $R_s(1+\\alpha)$ már tartalmazza mindkét oldalsávot, nem kell még egyszer kétszerezni.' },
          ],
        },
        explain: 'Emelt koszinuszos elemi jellel alapsávban $(1+\\alpha)R_s/2$, vivőre ültetve (két oldalsáv) $B=R_s(1+\\alpha)$.',
      },
      {
        id: 'rs',
        prompt: 'Mekkora a 8 MHz-be beleférő legnagyobb szimbólumsebesség? (3 tizedesre, MBd-ben)',
        placeholder: 'MBd',
        hints: [
          '$R_s=\\dfrac{B}{1+\\alpha}$, $\\alpha=0{,}15$.',
          '$R_s=\\dfrac{8\\ \\mathrm{MHz}}{1{,}15}$',
        ],
        expected: { kind: 'number', value: 6.957, unit: 'MBd', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 7, unit: 'MBd' }, msg: 'Ne kerekíts felfelé! 7 MBd-hoz már $7\\cdot1{,}15=8{,}05\\ \\mathrm{MHz}$ kellene, ami nem fér el a 8 MHz-es raszterben. (Az ALL-IN gyűjtemény is így hibázik.)' },
          { when: { kind: 'number', value: 13.91, unit: 'MBd' }, msg: 'Az alapsávi képlettel ($B=R_s(1+\\alpha)/2$) számoltál. A 64QAM vivőfrekvenciás jel: $B=R_s(1+\\alpha)$.' },
          { when: { kind: 'number', value: 8, unit: 'MBd' }, msg: 'Kimaradt a lekerekítés: a 15 %-os emelt koszinuszos jel 1,15-ször szélesebb sávot foglal az ideálisnál.' },
          { when: { kind: 'number', value: 9.2, unit: 'MBd' }, msg: 'Szoroztál $1{,}15$-tel; a lekerekítés a sávot növeli, ezért a sávba férő szimbólumsebességet **csökkenti**: $R_s=B/(1+\\alpha)$.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{B}{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto8\\cdot10^{6}\\ \\mathrm{Hz}$, $\\alpha\\mapsto0{,}15$

**Számolva:** $R_s=\\dfrac{8\\cdot10^{6}}{1{,}15}\\ \\mathrm{Bd}\\approx6{,}957\\cdot10^{6}\\ \\mathrm{Bd}$

Ez felső korlát; felfelé kerekíteni nem szabad.`,
      },
      {
        id: 'vbr',
        prompt: 'Mekkora a bruttó (csatornán továbbított) bitsebesség?',
        placeholder: 'Mbit/s',
        hints: [
          'A 64QAM egy szimbóluma $\\log_264$ bitet visz.',
          '$v_\\text{br}=6{,}957\\ \\mathrm{MBd}\\cdot6$',
        ],
        expected: { kind: 'number', value: 41.74, unit: 'Mbit/s', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 42, unit: 'Mbit/s' }, msg: 'Ez a felfelé kerekített 7 MBd-ból jön. 7 MBd nem fér el a 8 MHz-ben; számolj 6,957 MBd-dal.' },
          { when: { kind: 'number', value: 445.2, unit: 'Mbit/s' }, msg: 'Egy 64QAM szimbólum nem 64, hanem $\\log_264=6$ bitet visz.' },
          { when: { kind: 'number', value: 37.57, unit: 'Mbit/s' }, msg: 'Ez már a nettó bitsebesség (0,9-cel szorozva). A bruttóban még a hibavédő bitek is benne vannak.' },
        ],
        explain: `**Képlet:** $v_\\text{br}=R_s\\log_2M$

**Behelyettesítés:** $R_s\\mapsto6{,}957\\cdot10^{6}\\ \\mathrm{Bd}$, $M\\mapsto64$

**Számolva:** $v_\\text{br}=6{,}957\\cdot10^{6}\\cdot6\\ \\mathrm{bit/s}\\approx41{,}74\\ \\mathrm{Mbit/s}$

Ennyi bitet visz a csatorna, a hibavédő bájtokkal együtt.`,
      },
      {
        id: 'vn',
        prompt: 'Mekkora a nettó (hasznos) bitsebesség a feladatban megadott 90 %-os aránnyal?',
        placeholder: 'Mbit/s',
        hints: ['$v_\\text{n}=0{,}9\\cdot41{,}74\\ \\mathrm{Mbit/s}$'],
        expected: { kind: 'number', value: 37.57, unit: 'Mbit/s', tol: 0.004, alt: [38.47] },
        mistakes: [
          { when: { kind: 'number', value: 37.8, unit: 'Mbit/s' }, msg: 'Ez a felfelé kerekített 7 MBd-ból jön ($7\\cdot6\\cdot0{,}9$). A sávba csak 6,957 MBd fér.' },
          // 38,47 Mbit/s (pontos 188/204) is elfogadott: lásd alt
          { when: { kind: 'number', value: 46.38, unit: 'Mbit/s' }, msg: 'Osztottál 0,9-cel. A hasznos bitek a továbbítottak 90 %-a, tehát szorozni kell.' },
        ],
        explain: `**Képlet:** $v_\\text{n}=\\eta\\,v_\\text{br}$

**Behelyettesítés:** $\\eta\\mapsto0{,}9$, $v_\\text{br}\\mapsto41{,}74\\cdot10^{6}\\ \\mathrm{bit/s}$

**Számolva:** $v_\\text{n}=0{,}9\\cdot41{,}74\\ \\mathrm{Mbit/s}\\approx37{,}57\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'n',
        prompt: 'Hány 1,5 Mbit/s-os TV-csatorna fér el?',
        hints: [
          '$\\dfrac{37{,}57\\ \\mathrm{Mbit/s}}{1{,}5\\ \\mathrm{Mbit/s}}$, és csak egész csatorna fér el.',
        ],
        expected: { kind: 'number', value: 25, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 26, unit: '' }, msg: 'Felfelé kerekítettél. A 26. csatornához már 39 Mbit/s kellene, csak 37,57 van: **lefelé** kell kerekíteni.' },
          { when: { kind: 'number', value: 25.04, unit: '' }, msg: 'Csak egész számú csatorna fér el: kerekíts lefelé.' },
          { when: { kind: 'number', value: 27, unit: '' }, msg: 'Kimaradt a hibavédelem: a bruttó 41,74 Mbit/s-ból csak kb. 90 % hasznos.' },
        ],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{v_\\text{n}}{v_\\text{TV}}\\right\\rfloor$

**Behelyettesítés:** $v_\\text{n}\\mapsto37{,}57\\cdot10^{6}\\ \\mathrm{bit/s}$, $v_\\text{TV}\\mapsto1{,}5\\cdot10^{6}\\ \\mathrm{bit/s}$

**Számolva:** $N=\\lfloor25{,}04\\rfloor=25$

Egy 8 MHz-es kábeltévé-csatornában 25 darab 1,5 Mbit/s-os műsor fér el (a pontos $188/204$-es kódaránnyal is).`,
      },
    ],
    summary: `| mennyiség | képlet | érték |
|---|---|---|
| $R_s$ | $B/(1+\\alpha)$ | 6,957 MBd |
| $v_\\text{br}$ | $R_s\\log_264$ | 41,74 Mbit/s |
| $v_\\text{n}$ | $0{,}9\\,v_\\text{br}$ | 37,57 Mbit/s |
| $N$ | $\\lfloor v_\\text{n}/1{,}5\\rfloor$ | **25** |

**Csapdák:** a szimbólumsebességet nem szabad 7 MBd-ra kerekíteni (8,05 MHz kellene hozzá); a csatornaszámot lefelé kell kerekíteni. A lapra írt hallgatói megoldás (25 csatorna) helyes.`,
  },

  // ------------------------------------------------------------------ 2020/7
  {
    id: 'e20_7',
    exam: '2020/7',
    topic: 'digmod',
    title: 'BPSK jelalak a 10110 bitsorra',
    statement: `- a) Rajzolja le egy NRZ (négyszög)jellel vezérelt olyan BPSK jel 10110 bemenethez tartozó időfüggvényét, melynél a szimbólumsebességet számértékileg a vivőfrekvencia kétharmadára állítottuk! Szaggatott vonallal ábrázolja a modulálatlan vivőjelet is (ugyanazon az ábrán)! (2 pont)
- b) Definiálja egyértelműen az alkalmazott összerendelési szabályt!

*(A rajz helyett a lépésekben a rajz jellemzőit kérdezzük: hány vivőperiódus esik egy bitre, mi történik a bithatárokon.)*`,
    source: '2020.05.26. elővizsga, 7. feladat (ALL-IN, Moodle)',
    start: `A rajzhoz két dolog kell:

- **Időarány:** hány vivőperiódus fér egy bitbe? Ezt a szimbólumsebesség és a vivőfrekvencia aránya adja ($T/T_v=f_v/R_s$).
- **Összerendelés (b):** melyik bithez melyik fázis tartozik. BPSK-nál az NRZ-jel $\\pm1$ szintje szorozza a **szinuszos** vivőt: az egyik bitnél a jel egybeesik a vivővel, a másiknál annak ellentettje.

Ezután bitenként végigmész: a bithatárokon csak ott ugrik a jel, ahol a bit értéke változik. Számold ki, hova esik a vivő a bithatárokon (csúcs, völgy?).`,
    steps: [
      {
        id: 'periodus',
        prompt: 'a) Hány vivőperiódus esik egy szimbólumra (bitre)?',
        hints: [
          '$\\dfrac{T}{T_v}=\\dfrac{f_v}{R_s}$',
          '$R_s=\\tfrac23f_v$ → $\\dfrac{f_v}{\\tfrac23f_v}$',
        ],
        expected: { kind: 'number', value: 1.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.6667, unit: '' }, msg: 'Fordítva: a szimbólumsebesség kisebb a vivőfrekvenciánál, tehát egy szimbólum **hosszabb** egy vivőperiódusnál. $T/T_v=f_v/R_s=3/2$.' },
        ],
        explain: `**Képlet:** $\\dfrac{T}{T_v}=\\dfrac{f_v}{R_s}$

**Behelyettesítés:** $R_s\\mapsto\\tfrac23f_v$

**Számolva:** $\\dfrac{T}{T_v}=\\dfrac32=1{,}5$

Minden bit másfél vivőperiódusig tart.`,
      },
      {
        id: 'osszes',
        prompt: 'a) Hány vivőperiódus hosszú az egész 10110 jelsorozat?',
        hints: ['5 bit, bitenként 1,5 periódus.'],
        expected: { kind: 'number', value: 7.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.333, unit: '' }, msg: 'Ez $5\\cdot\\frac23$: a bitenkénti periódusszám fordítottjával számoltál. Egy bit 1,5 periódus.' },
        ],
        explain: '**Számolva:** $5\\cdot1{,}5=7{,}5$ vivőperiódus. A rajz vízszintes tengelyén tehát 5 bitidő = 7,5 vivőperiódus.',
      },
      {
        id: 'vivo',
        prompt: 'Milyen a vivő, amit az NRZ-jel vezérel?',
        hints: ['Mi négyszög a feladatban: a vivő vagy a vezérlőjel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Szinuszos; az NRZ-jel csak az előjelét kapcsolja.', correct: true },
            { text: 'Négyszögjel, mert NRZ-vel vezéreljük.', why: 'Az NRZ (négyszög) a **vezérlő** jel, nem a vivő. A vivő szinuszos; az ALL-IN-ben szereplő hallgatói válasz itt hibázott.' },
            { text: 'Impulzussorozat, bitenként egy rövid impulzus.', why: 'A modulált vivő szinuszos (koszinuszos) jel; a BPSK ennek előjelét váltja a bit szerint.' },
          ],
        },
        explain: 'A vivő **szinuszos**: $s(t)=d_kU\\cos(2\\pi f_vt)$. Az NRZ-jel ($d_k=\\pm1$) négyszög, ez szorozza a vivőt.',
      },
      {
        id: 'szabaly',
        prompt: 'b) Melyik egyértelmű összerendelési szabály helyes BPSK-ra?',
        hints: ['A BPSK két pontja egymással szemben van a konstellációs síkon.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$1\\to0^\\circ$; $0\\to180^\\circ$.', correct: true },
            { text: '$1\\to$ amplitúdó $U$; $0\\to$ amplitúdó 0.', why: 'Ez be-ki billentyűzés (OOK/ASK), nem fázisbillentyűzés. BPSK-nál mindkét bitnél van jel, csak a fázisa (előjele) más.' },
            { text: '$1\\to0^\\circ$; $0\\to90^\\circ$.', why: 'A BPSK két pontja **ellentétes** ($180^\\circ$): $(+U,0)$ és $(-U,0)$. $90^\\circ$-os eltéréssel a pontok közelebb lennének egymáshoz, és ez nem BPSK.' },
            { text: '$1\\to f_v$; $0\\to2f_v$.', why: 'Ez frekvenciabillentyűzés (FSK). BPSK-nál a frekvencia állandó, a fázis vált.' },
          ],
        },
        explain: `| bit | $d_k$ | pont $(I,Q)$ | fázis |
|---|---|---|---|
| 1 | $+1$ | $(+U,0)$ | $0^\\circ$ |
| 0 | $-1$ | $(-U,0)$ | $180^\\circ$ |

Az 1-es bitnél a BPSK jel egybeesik a szaggatott vivővel, a 0-snál annak tükörképe. A fordított összerendelés ($1\\to180^\\circ$, $0\\to0^\\circ$) is jó, ha egyértelmű.`,
      },
      {
        id: 'hatar_T',
        prompt: 'a) A rajz pontosításához: mekkora a (normált, $U=1$) modulálatlan vivő értéke az első bithatáron, $t=T=1{,}5\\,T_v$-nél?',
        hints: [
          'A vivő $\\cos(2\\pi t/T_v)$; helyettesítsd be $t=1{,}5\\,T_v$-t.',
          '$\\cos(2\\pi\\cdot1{,}5)=\\cos(3\\pi)$',
        ],
        expected: { kind: 'number', value: -1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Egész számú periódusnál lenne $+1$. 1,5 periódus után a vivő a **völgyében** van: $\\cos(3\\pi)=-1$.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Nullátmenet a negyed periódusoknál van; 1,5 periódus után a koszinusz szélsőértékben van: $\\cos(3\\pi)=-1$.' },
        ],
        explain: `**Képlet:** $\\cos(2\\pi\\,t/T_v)$

**Behelyettesítés:** $t\\mapsto1{,}5\\,T_v$

**Számolva:** $\\cos(3\\pi)=-1$

A bithatárok felváltva a vivő völgyére ($T$, $3T$) és csúcsára ($2T$, $4T$) esnek. Az $T$-nél az 1-es bit után ($s=-1$) a 0-s bit jön ($s=-(-1)=+1$): ugrás $-1$-ről $+1$-re.`,
      },
      {
        id: 'ugrasok',
        prompt: 'a) A 10110 sorozat 4 belső bithatára közül hánynál ugrik a jel ($180^\\circ$-os fázisugrás)?',
        hints: ['Ugrás csak ott van, ahol a bit **értéke változik**. Nézd a szomszédos párokat: 1→0, 0→1, 1→1, 1→0.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Nem minden bithatáron van ugrás: a $3T$-nél 1→1 következik, ott a fázis nem változik, a jel folytonos.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Számold végig a párokat: 1→0 ($T$), 0→1 ($2T$), 1→1 ($3T$), 1→0 ($4T$). Három helyen változik a bit.' },
        ],
        explain: `| határ | vivő ott | bit | $s$ előtte | $s$ utána | |
|---|---|---|---|---|---|
| $T$ | $-1$ | 1→0 | $-1$ | $+1$ | ugrás |
| $2T$ | $+1$ | 0→1 | $-1$ | $+1$ | ugrás |
| $3T$ | $-1$ | 1→1 | $-1$ | $-1$ | folytonos |
| $4T$ | $+1$ | 1→0 | $+1$ | $-1$ | ugrás |

**3** ugrás ($T$, $2T$, $4T$); mindegyik $180^\\circ$-os, és a jel értéke ott $\\pm1$ között vált.`,
      },
    ],
    summary: `- a) $T=1{,}5\\,T_v$, összesen 7,5 vivőperiódus; a szinuszos jel a $T$, $2T$, $4T$ bithatáron $180^\\circ$-ot ugrik, $3T$-nél (1→1) folytonos. Szaggatva a végig $+\\cos$ vivő: 1-es biteknél fedi a jelet, 0-soknál annak ellentettje.
- b) $1\\to+U\\cos(2\\pi f_vt)$ ($0^\\circ$), $0\\to-U\\cos(2\\pi f_vt)$ ($180^\\circ$); a fordított is jó, ha egyértelmű.

**Csapdák:** a vivő **szinuszos**, nem négyszög (az csak a vezérlőjel). A bithatár 1,5 periódusonként felváltva völgyre és csúcsra esik.`,
  },
]
