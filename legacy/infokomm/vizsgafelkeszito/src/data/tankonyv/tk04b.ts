import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema04.tex (Rádiós összeköttetések), 14–25. feladat

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 14
  {
    id: 'tk04_14',
    exam: 'TK 4.14',
    topic: 'tk04',
    title: 'Mezőkovácsháza 88,3 MHz-en és FM-sztereó',
    statement: `Mezőkovácsházán a gabonatárolónál elhelyezett rádióadó 96 méterrel a tengerszint felett üzemel. Maga az adótorony 40 méter magasan van. A Kossuth Rádió adását sugározza, 88,3 MHz-es vivőfrekvencián, frekvenciamoduláció segítségével. A 650 méterre lévő művelődési ház előtt, egy 1 méter magas asztalon elhelyezett szuperheterodin vevőkészülékünk középfrekvenciája $F_{KF}=10{,}7\\ \\mathrm{MHz}$.

- a) Felső keverést alkalmazva hová kell hangolni a vevő helyi oszcillátorát a tényszerű információk befogadásához?
- b) Vajon a vevőkészülék elhelyezkedése a kétutas terjedés interferencia zónáján (az adótól legtávolabbi lokális térerősség-maximumon) túl van? (Válaszát itt is indokolja, mint mindig!)
- c) Rajzolja fel az FM sztereó alapsávi, frekvenciatartományi képét!
- d) Mi a szerepe ebben az FM sztereó alapsávi jelben a „pilotjelnek”? Mire használjuk?
- e) Miért halljuk monó vevőkészülékünkkel mindkét (bal és jobb) csatorna jelét?`,
    source: 'Tankönyv 4. fejezet, 14. feladat · 2022. május 24-i vizsga, 5. feladat',
    start: `Három független rész van benne.

- a) Szuperheterodin: felső keverésnél az oszcillátor a vett vivő fölött jár, egy KF-nyire.
- b) Kétutas terjedés: a zónahatár a legtávolabbi maximum, ahol a szinusz argumentuma $\\pi/2$. Ehhez kell a hullámhossz és a két antenna **talaj feletti** magassága (a tengerszint feletti 96 m csak zavaró adat). Utána vesd össze a 650 m-rel.
- c)–e) FM-sztereó multiplex jel: rajzold fel a frekvenciatengelyt 0-tól 60 kHz-ig, és gondold végig, mi hol ül (összegjel, pilot, különbségi jel).`,
    steps: [
      {
        id: 'osc',
        prompt: 'a) Hová kell hangolni a helyi oszcillátort felső keverésnél?',
        hints: [
          'Felső keverés: az oszcillátor a vett vivő **fölött** van, egy KF-nyire.',
          '$f_\\mathrm{LO}=f_\\mathrm{be}+F_{KF}=88{,}3+10{,}7$ MHz.',
        ],
        expected: { kind: 'number', value: 99, unit: 'MHz', tol: 0.001 },
        placeholder: 'MHz',
        mistakes: [
          { when: { kind: 'number', value: 77.6, unit: 'MHz' }, msg: 'Ez az **alsó** keverés ($88{,}3-10{,}7$). Felső keverésnél az oszcillátor a vivő fölött van.' },
          { when: { kind: 'number', value: 109.7, unit: 'MHz' }, msg: 'Ez a **tükörfrekvencia** ($f_\\mathrm{be}+2F_{KF}$). Az oszcillátorig csak egy KF-nyit kell lépni.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{LO}=f_\\mathrm{be}+F_{KF}$

**Behelyettesítés:** $f_\\mathrm{be}\\mapsto88{,}3\\ \\mathrm{MHz}$, $F_{KF}\\mapsto10{,}7\\ \\mathrm{MHz}$

**Számolva:** $f_\\mathrm{LO}=88{,}3+10{,}7=99\\ \\mathrm{MHz}$

A keverő különbségi terméke így éppen a 10,7 MHz-es KF-re esik.`,
      },
      {
        id: 'magassag',
        prompt: 'b) Melyik adómagasságot kell a kétutas modellbe írni?',
        hints: ['A kétutas modellben a visszaverő talaj feletti magasság számít, sík vidéket feltételezve.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h_T=40$ m, a torony magassága', correct: true },
            { text: '$h_T=96$ m, a tengerszint feletti magasság', why: 'A tengerszint itt nem a visszaverő sík. A talaj a vevőnél is kb. ugyanott van, ezért a talaj feletti 40 m számít.' },
            { text: '$h_T=136$ m, a kettő összege', why: 'A 96 m a terep tengerszint feletti magassága, ez nem adódik a toronyhoz: a visszaverő talajtól a torony 40 m magas.' },
            { text: '$h_T=56$ m, a kettő különbsége', why: 'A különbségnek nincs fizikai jelentése. A visszaverő talajtól mért magasság a torony 40 m-e.' },
          ],
        },
        explain: 'A visszaverő sík a talaj, ezért $h_T=40$ m és $h_R=1$ m. A 96 m tengerszint feletti magasság felesleges adat.',
      },
      {
        id: 'lambda',
        prompt: 'b) Mekkora a hullámhossz?',
        hints: ['$\\lambda=c/f_\\mathrm{be}$, $c=3\\cdot10^8$ m/s.', '$\\lambda=3\\cdot10^8/(88{,}3\\cdot10^6)$.'],
        expected: { kind: 'number', value: 3.398, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 3.0303, unit: 'm' }, msg: 'Ez a 99 MHz-es oszcillátor hullámhossza. A terjedéshez az adó vivőfrekvenciája (88,3 MHz) kell.' },
        ],
        explain: `**Képlet:** $\\lambda=c/f_\\mathrm{be}$

**Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f_\\mathrm{be}\\mapsto88{,}3\\cdot10^6\\ \\mathrm{Hz}$

**Számolva:** $\\lambda=3{,}40\\ \\mathrm{m}$`,
      },
      {
        id: 'r0',
        prompt: 'b) Hol van az interferenciazóna határa (a legtávolabbi maximum)?',
        hints: [
          'A szinusz argumentuma $\\dfrac{2\\pi h_Th_R}{\\lambda r_0}=\\dfrac{\\pi}{2}$.',
          '$r_0=\\dfrac{4h_Th_R}{\\lambda}$.',
          '$r_0=4\\cdot40\\cdot1/3{,}40$ m.',
        ],
        expected: { kind: 'number', value: 47.1, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 23.55, unit: 'm' }, msg: 'Ez a $2h_Th_R/\\lambda$, a legtávolabbi **kioltás** helye (argumentum $\\pi$). A maximumhoz $\\pi/2$, vagyis $4h_Th_R/\\lambda$ kell.' },
          { when: { kind: 'number', value: 113.0, unit: 'm' }, msg: 'A 96 m-es tengerszint feletti magassággal számoltál. A talaj feletti 40 m kell.' },
          { when: { kind: 'number', value: 160.1, unit: 'm' }, msg: 'A 136 m-rel (96 + 40) számoltál. A visszaverő talajtól mért 40 m kell.' },
        ],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto40\\ \\mathrm{m}$, $h_R\\mapsto1\\ \\mathrm{m}$, $\\lambda\\mapsto3{,}40\\ \\mathrm{m}$

**Számolva:** $r_0=\\dfrac{4\\cdot40\\cdot1}{3{,}40}=47{,}1\\ \\mathrm{m}$`,
      },
      {
        id: 'tul',
        prompt: 'b) Túl van-e a 650 m-re lévő vevő a zónahatáron? (igen/nem)',
        hints: ['Hasonlítsd össze a 650 m-t az előbb kapott $r_0$-lal.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A zónahatár 47,1 m, a vevő 650 m-re van, ez sokkal messzebb: tehát túl van rajta.' }],
        explain: '$650\\ \\mathrm{m}>47{,}1\\ \\mathrm{m}$, a vevő a távoli zónában van, ahol a térerősség a távolsággal már monoton csökken.',
      },
      {
        id: 'spektrum',
        prompt: 'c) Sorold fel az FM-sztereó alapsávi (multiplex) jel három sztereó-összetevőjét, alacsony frekvenciától felfelé! (vesszővel; pl. L+R szóköz nélkül)',
        hints: [
          'Alul a monó vevő is hallja; utána egy egyetlen vonal; legfelül a 38 kHz köré tolt jel.',
          'Összegjel (0–15 kHz), pilot (19 kHz), különbségi jel (23–53 kHz).',
        ],
        expected: {
          kind: 'set',
          items: [
            ['L+R', 'M', 'összegjel', 'összeg', 'M=L+R'],
            ['pilot', 'pilotjel', 'pilot jel', 'pilotvivő', '19 kHz'],
            ['L-R', 'S', 'különbségi jel', 'különbségi', 'különbség', 'S=L-R'],
          ],
          optional: [['RDS']],
        },
        explain: `| összetevő | frekvencia |
|---|---|
| $M=L+R$ | 50 Hz – 15 kHz |
| pilot | 19 kHz (egy vonal) |
| $S=L-R$, elnyomott vivős AM-DSB | 23 – 53 kHz (38 kHz körül) |
| RDS (nem sztereó-rész) | 57 kHz |

A rajzon ezeket egy frekvenciatengelyen kell ábrázolni; a 38 kHz-es segédvivő elnyomott, csak szaggatottan jelöljük.`,
      },
      {
        id: 'segedvivo',
        prompt: 'd) Mekkora frekvenciájú segédvivőt állít elő a vevő a pilotjelből?',
        hints: ['A különbségi jel egy elnyomott segédvivő két oldalsávja; a pilot ennek a fele.', '$2\\cdot19$ kHz.'],
        expected: { kind: 'number', value: 38, unit: 'kHz', tol: 0.001 },
        placeholder: 'kHz',
        mistakes: [
          { when: { kind: 'number', value: 19, unit: 'kHz' }, msg: 'Ez maga a pilot. A vevő ezt kiszűri és **megkétszerezi**.' },
          { when: { kind: 'number', value: 57, unit: 'kHz' }, msg: 'Az 57 kHz az RDS segédvivője (a pilot háromszorosa), nem a sztereó demodulációhoz kell.' },
        ],
        explain: `**Képlet:** $f_s=2f_\\mathrm{pilot}$

**Számolva:** $f_s=2\\cdot19=38\\ \\mathrm{kHz}$

A kétszerezéssel frekvencia- és fázishelyes segédvivő jön létre, ezzel demodulálható az $S=L-R$.`,
      },
      {
        id: 'pilot',
        prompt: 'd) Mi a pilotjel szerepe?',
        hints: ['Az $S$ jel vivő nélküli AM-DSB. Mi kell az ilyen jel demodulálásához?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Belőle állítja elő a vevő a fázishelyes 38 kHz-es vivőt', correct: true },
            { text: 'Ez hordozza a bal és a jobb csatorna különbségét', why: 'A különbségi jel ($L-R$) a 23–53 kHz-es sávban van. A pilot egyetlen 19 kHz-es vonal, információt nem hordoz.' },
            { text: 'Az FM-vivő frekvenciáját stabilizálja az adóban', why: 'A pilot az alapsávi jel része, a vevőnek szól: a 38 kHz-es segédvivő visszaállításához kell.' },
            { text: 'Ez a monó vevő hangjelét adja', why: 'A monó vevő az $M=L+R$ összegjelet hallja (15 kHz alatt). A pilotot kiszűri.' },
          ],
        },
        explain: 'Az $S$ jel elnyomott vivős AM-DSB, csak fázishelyes 38 kHz-es vivővel demodulálható. A vevő a 19 kHz-es pilotot (amely a 15 és 23 kHz közti üres résben könnyen szűrhető) megkétszerezi. A pilot jelenléte egyben azt is jelzi, hogy az adás sztereó.',
      },
      {
        id: 'mono',
        prompt: 'e) Miért hall a monó vevő mindkét csatornát?',
        hints: ['Mit enged át a monó vevő hangfrekvenciás aluláteresztője, és abban mi van?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak a 15 kHz alatti $M=L+R$ jelet hallja, ebben mindkettő benne van', correct: true },
            { text: 'A pilotból visszaállítja a két csatornát', why: 'A monó vevő nem dolgozza fel a pilotot. A 15 kHz feletti részt (pilot, $S$) kiszűri.' },
            { text: 'Felváltva hallja a bal és a jobb csatornát', why: 'Nincs időbeli váltogatás (az az időosztásos rendszereké). Az összegjel folyamatosan tartalmazza mindkettőt.' },
            { text: 'Az $L-R$ jelet hallja, ami mindkettőt tartalmazza', why: 'Az $L-R$ a 38 kHz körüli sávban van, a monó vevő aluláteresztője kiszűri. Az $L+R$-t hallja.' },
          ],
        },
        explain: 'A monó vevő aluláteresztője csak a 15 kHz alatti $M=L+R$ összegjelet engedi a hangszóróra, abban mindkét csatorna benne van. A pilot és az $S$ kiesik. Ezért visszafelé kompatibilis a rendszer.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) oszcillátor | 99 MHz |
| b) zónahatár | $r_0=47{,}1$ m, a vevő (650 m) túl van rajta |
| c) spektrum | $L+R$ (0–15 kHz), pilot 19 kHz, $L-R$ 23–53 kHz, RDS 57 kHz |
| d) pilot | a 38 kHz-es segédvivő előállítása, sztereó jelzés |
| e) monó vevő | csak az $M=L+R$ jelet hallja |

**Csapda:** a 96 m tengerszint feletti magasság felesleges adat; a kétutas modellben a talaj feletti 40 m számít.`,
  },

  // ------------------------------------------------------------------ 15
  {
    id: 'tk04_15',
    exam: 'TK 4.15',
    topic: 'tk04',
    title: 'Szabadtéri szakasz 450 MHz-en: csillapítás és feszültség',
    statement: 'Számítsa ki a 10 km szakasztávolságú, 450 MHz frekvencián üzemelő rádióösszeköttetés szabadtéri csillapítását! Az adó és a vevőantenna nyeresége egyaránt 20 dB. Határozza meg a vett jel feszültségét, ha a leadott jel teljesítménye 1 watt, a vevő bemenő impedanciája (az antenna hullámimpedanciája) pedig $50\\ \\Omega$!',
    source: 'Tankönyv 4. fejezet, 15. feladat · 2021. március 1-jei gyakorlat, 1. példa (TMIT P.2.1)',
    start: `Decibelben dolgozz: a lánc elemei összeadódnak.

1. Hullámhossz, majd a tiszta szabadtéri csillapítás $20\\lg(4\\pi r/\\lambda)$ (minden hossz méterben).
2. Vond le a két antennanyereséget: ez a szakaszcsillapítás.
3. Az 1 W adóteljesítményből (0 dBW) kivonva megkapod a vett teljesítményt, ezt váltsd vissza wattba.
4. A feszültség csak a legvégén kell: $U=\\sqrt{PR}$.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz 450 MHz-en?',
        hints: ['$\\lambda=c/f$.', '$\\lambda=3\\cdot10^8/(450\\cdot10^6)$ m.'],
        expected: { kind: 'number', value: 0.6667, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 1.5, unit: 'm' }, msg: 'Ez $f/c$, fordítva osztottál. $\\lambda=c/f$.' }],
        explain: `**Képlet:** $\\lambda=c/f$

**Behelyettesítés:** $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$, $f\\mapsto450\\cdot10^6\\ \\mathrm{Hz}$

**Számolva:** $\\lambda=2/3\\ \\mathrm{m}\\approx0{,}667\\ \\mathrm{m}$`,
      },
      {
        id: 'a0',
        prompt: 'Mekkora a tiszta szabadtéri csillapítás (antennák nélkül), $a_0$?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$, $r$ és $\\lambda$ is méterben.', '$a_0=20\\lg\\dfrac{4\\pi\\cdot10^4}{2/3}$.'],
        expected: { kind: 'number', value: 105.5, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 45.5, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. A tört dimenzió nélküli, $r$ is méterben kell ($10^4$ m).' },
          { when: { kind: 'number', value: 65.5, unit: 'dB' }, msg: 'Ez már az antennákkal együtti szakaszcsillapítás. Előbb a tiszta szabadtéri értéket kérdeztük.' },
        ],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $\\lambda\\mapsto2/3\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg(1{,}885\\cdot10^5)=105{,}5\\ \\mathrm{dB}$`,
      },
      {
        id: 'asz',
        prompt: 'Mekkora a szakaszcsillapítás a két antennával együtt?',
        hints: ['Mindkét antenna nyeresége levonódik.', '$a_\\mathrm{sz}=105{,}5-20-20$ dB.'],
        expected: { kind: 'number', value: 65.5, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 85.5, unit: 'dB' }, msg: 'Csak egy antennát vontál le. Az adó és a vevő nyeresége is 20 dB.' },
          { when: { kind: 'number', value: 145.5, unit: 'dB' }, msg: 'A nyereségeket hozzáadtad. A nyereség csökkenti a csillapítást, ezért le kell vonni.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a_0-G_T-G_R$

**Behelyettesítés:** $a_0\\mapsto105{,}5\\ \\mathrm{dB}$, $G_T,G_R\\mapsto20\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=105{,}5-20-20=65{,}5\\ \\mathrm{dB}$

A forrás ezt az antennákkal együtti értéket hívja „szabadtéri csillapításnak”: a válaszban írd oda, melyiket adod meg.`,
      },
      {
        id: 'pr',
        prompt: 'Mekkora a vett teljesítmény?',
        hints: ['1 W = 0 dBW, tehát $P_R=-a_\\mathrm{sz}$ dBW.', '$P_R=10^{-65{,}5/10}$ W.'],
        expected: { kind: 'number', value: 2.814e-7, unit: 'W', tol: 0.01 },
        placeholder: 'µW',
        mistakes: [
          { when: { kind: 'number', value: 2.814e-11, unit: 'W' }, msg: 'Ez $10^{-105{,}5/10}$: kimaradtak az antennanyereségek. A 65,5 dB-es szakaszcsillapítással számolj.' },
          { when: { kind: 'number', value: 5.309e-4, unit: 'W' }, msg: 'Húszas osztóval váltottál vissza. Teljesítménynél $10^{\\,\\mathrm{dB}/10}$ a helyes.' },
        ],
        explain: `**Képlet:** $P_R=P_T-a_\\mathrm{sz}$ (dB-ben), majd $P_R=10^{P_R^\\mathrm{dBW}/10}$ W

**Behelyettesítés:** $P_T\\mapsto0\\ \\mathrm{dBW}$, $a_\\mathrm{sz}\\mapsto65{,}5\\ \\mathrm{dB}$

**Számolva:** $P_R=-65{,}5\\ \\mathrm{dBW}=10^{-6{,}55}\\ \\mathrm{W}=0{,}281\\ \\mu\\mathrm{W}$

Ugyanez EIRP-vel: $EIRP=0+20=20$ dBW, $P_R=20+20-105{,}5=-65{,}5$ dBW.`,
      },
      {
        id: 'ur',
        prompt: 'Mekkora a vett jel effektív feszültsége az $50\\ \\Omega$-os bemeneten?',
        hints: ['$P=U^2/R$, ebből $U=\\sqrt{PR}$.', '$U_R=\\sqrt{0{,}281\\cdot10^{-6}\\cdot50}$ V.'],
        expected: { kind: 'number', value: 3.751e-3, unit: 'V', tol: 0.01 },
        placeholder: 'mV',
        mistakes: [
          { when: { kind: 'number', value: 7.502e-5, unit: 'V' }, msg: 'Ez $\\sqrt{P/R}$, ami áram (A), nem feszültség. $U=\\sqrt{PR}$.' },
          { when: { kind: 'number', value: 3.751e-5, unit: 'V' }, msg: 'Az antennák nélküli (105,5 dB-es) csillapítással számoltál. A két 20 dB-es antenna 40 dB-t javít.' },
        ],
        explain: `**Képlet:** $U_R=\\sqrt{P_RR}$

**Behelyettesítés:** $P_R\\mapsto0{,}281\\ \\mu\\mathrm{W}$, $R\\mapsto50\\ \\Omega$

**Számolva:** $U_R=\\sqrt{1{,}407\\cdot10^{-5}}=3{,}75\\ \\mathrm{mV}$`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $a_0$ (antennák nélkül) | 105,5 dB |
| $a_\\mathrm{sz}$ (antennákkal) | 65,5 dB |
| $P_R$ | $-65{,}5$ dBW $=0{,}281\\ \\mu$W |
| $U_R$ | 3,75 mV |

**Csapda:** a forrás az antennákkal együtti értéket nevezi szabadtéri csillapításnak. Írd oda, melyiket adod meg. A feszültséghez $\\sqrt{PR}$ kell.`,
  },

  // ------------------------------------------------------------------ 16
  {
    id: 'tk04_16',
    exam: 'TK 4.16',
    topic: 'tk04',
    title: 'Kétutas szakasz: hullámhossz a maximumból',
    statement: `Egy földfelszíni rádióösszeköttetésről ismert: szakasztávolság 10 km, vevőantennájának magassága maximális vételi jelszint mellett 10 m, adóantenna magassága 20 m, mindkét antenna nyeresége 10 dB.

- a) Mekkora az üzemi hullámhossz?
- b) Mekkora a szakaszcsillapítás?`,
    source: 'Tankönyv 4. fejezet, 16. feladat · 2021. március 1-jei gyakorlat, 2. példa',
    start: `A „maximális vételi jelszint” azt jelenti, hogy a kétutas képletben $|\\sin(\\cdot)|=1$, vagyis az argumentum $\\pi/2$ páratlan többszöröse.

- a) Írd fel ezt a feltételt, és fejezd ki belőle $\\lambda$-t. A legegyszerűbb az első maximum ($k=0$); a többi $k$ is megoldás.
- b) A maximumban a térerősség a szabadtérinek a duplája. Ez teljesítményben hány dB? Ezzel javítsd a szabadtéri csillapítást, és vond le az antennákat.`,
    steps: [
      {
        id: 'feltetel',
        prompt: 'a) Mi a maximális vétel feltétele a kétutas képletben?',
        hints: ['$|E_R|=2|E_0|\\left|\\sin\\frac{2\\pi h_Th_R}{\\lambda r}\\right|$. Mikor 1 a szinusz abszolút értéke?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{2}+k\\pi$', correct: true },
            { text: '$\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\pi+k\\pi$', why: 'Ott a szinusz nulla: ez a **kioltás** feltétele, nem a maximumé.' },
            { text: '$\\dfrac{2\\pi h_Th_R}{\\lambda r}=2\\pi+k\\pi$', why: '$2\\pi$-nél is nulla a szinusz, ez szintén kioltás.' },
            { text: '$\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{4}+k\\pi$', why: '$\\sin(\\pi/4)=0{,}707$, ez nem maximum. A szinusz $\\pi/2$-nél 1.' },
          ],
        },
        explain: 'A szinusz abszolút értéke $\\pi/2$ páratlan többszöröseinél 1. Ekkor a két hullám azonos fázisban adódik össze, a térerősség a szabadtéri kétszerese.',
      },
      {
        id: 'lambda_kepl',
        prompt: 'a) Fejezd ki a hullámhosszat az első maximumra ($k=0$)! Jelek: h_T, h_R, r',
        hints: ['$\\dfrac{2\\pi h_Th_R}{\\lambda r}=\\dfrac{\\pi}{2}$, rendezd $\\lambda$-ra.'],
        expected: { kind: 'formula', expr: '4*h_T*h_R/r', vars: { h_T: [5, 50], h_R: [1, 20], r: [1000, 20000] } },
        mistakes: [{ when: { kind: 'formula', expr: '2*h_T*h_R/r', vars: { h_T: [5, 50], h_R: [1, 20], r: [1000, 20000] } }, msg: 'Ez a kioltás (argumentum $\\pi$) képlete. Maximumhoz $\\pi/2$ kell, abból 4-es szorzó jön.' }],
        explain: '$\\lambda=\\dfrac{4h_Th_R}{r}$; általánosan $\\lambda=\\dfrac{4h_Th_R}{(2k+1)r}$.',
      },
      {
        id: 'lambda',
        prompt: 'a) Mekkora az üzemi hullámhossz ($k=0$)?',
        hints: ['$\\lambda=4h_Th_R/r$, minden méterben.', '$\\lambda=4\\cdot20\\cdot10/10^4$ m.'],
        expected: { kind: 'number', value: 0.08, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 0.04, unit: 'm' }, msg: 'A kioltás képletével ($2h_Th_R/r$) számoltál. A maximumhoz 4-es szorzó kell.' }],
        explain: `**Képlet:** $\\lambda=\\dfrac{4h_Th_R}{r}$

**Behelyettesítés:** $h_T\\mapsto20\\ \\mathrm{m}$, $h_R\\mapsto10\\ \\mathrm{m}$, $r\\mapsto10^4\\ \\mathrm{m}$

**Számolva:** $\\lambda=800/10^4=0{,}08\\ \\mathrm{m}=8\\ \\mathrm{cm}$`,
      },
      {
        id: 'f0',
        prompt: 'a) Mekkora ehhez a frekvencia?',
        hints: ['$f=c/\\lambda$.', '$f_0=3\\cdot10^8/0{,}08$ Hz.'],
        expected: { kind: 'number', value: 3.75, unit: 'GHz', tol: 0.005 },
        placeholder: 'GHz',
        mistakes: [{ when: { kind: 'number', value: 1.875, unit: 'GHz' }, msg: 'Ez a 16 cm-es hullámhossz frekvenciája (kioltásos képlet). 8 cm-rel számolj.' }],
        explain: `**Képlet:** $f_0=c/\\lambda$

**Számolva:** $f_0=3\\cdot10^8/0{,}08=3{,}75\\ \\mathrm{GHz}$`,
      },
      {
        id: 'f1',
        prompt: 'a) Mekkora a következő lehetséges frekvencia ($k=1$, második maximum)?',
        hints: ['$\\lambda_k=\\dfrac{4h_Th_R}{(2k+1)r}$, tehát $f_k=(2k+1)f_0$.', '$k=1$-nél a szorzó 3.'],
        expected: { kind: 'number', value: 11.25, unit: 'GHz', tol: 0.005 },
        placeholder: 'GHz',
        mistakes: [{ when: { kind: 'number', value: 7.5, unit: 'GHz' }, msg: 'A dián is ez állt, de hibás: a maximumok $\\pi/2$ **páratlan** többszörösei, ezért a következő a háromszoros, nem a kétszeres frekvencia.' }],
        explain: `**Képlet:** $f_k=(2k+1)f_0$

**Behelyettesítés:** $k\\mapsto1$, $f_0\\mapsto3{,}75\\ \\mathrm{GHz}$

**Számolva:** $f_1=3\\cdot3{,}75=11{,}25\\ \\mathrm{GHz}$`,
      },
      {
        id: 'a0',
        prompt: 'b) Mekkora a szabadtéri csillapítás antennák nélkül ($\\lambda=8$ cm)?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$.', '$a_0=20\\lg\\dfrac{4\\pi\\cdot10^4}{0{,}08}$.'],
        expected: { kind: 'number', value: 123.9, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 63.9, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $r=10^4$ m kell.' }],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}08\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg(1{,}571\\cdot10^6)=123{,}9\\ \\mathrm{dB}$`,
      },
      {
        id: 'asz',
        prompt: 'b) Mekkora a szakaszcsillapítás a maximumban, az antennákkal együtt?',
        hints: [
          'A maximumban a térerősség kétszeres, a teljesítmény négyszeres: $20\\lg2=6{,}0$ dB nyereség.',
          '$a_\\mathrm{sz}=a_0-G_T-G_R-6{,}0$.',
          '$a_\\mathrm{sz}=123{,}9-10-10-6{,}0$ dB.',
        ],
        expected: { kind: 'number', value: 97.9, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 103.9, unit: 'dB' }, msg: 'Ez a szabadtéri érték az antennákkal (a dián is ez állt). A maximumban a kétszeres térerősség még 6 dB-t javít.' },
          { when: { kind: 'number', value: 91.9, unit: 'dB' }, msg: '12 dB-t vontál le a kétutas hatásra. A térerősség kétszeres, ez $20\\lg2=6$ dB (a teljesítmény négyszeres, $10\\lg4=6$ dB).' },
          { when: { kind: 'number', value: 109.9, unit: 'dB' }, msg: 'A 6 dB-t hozzáadtad. A maximumban a vétel jobb a szabadtérinél, tehát a csillapítás kisebb.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a_0-G_T-G_R-20\\lg2$

**Behelyettesítés:** $a_0\\mapsto123{,}9\\ \\mathrm{dB}$, $G_T,G_R\\mapsto10\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=123{,}9-10-10-6{,}0=97{,}9\\ \\mathrm{dB}$`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) hullámhossz | $\\lambda=8$ cm ($f_0=3{,}75$ GHz); $k=1$: 11,25 GHz |
| b) szakaszcsillapítás | 97,9 dB |

**Csapda:** a maximumok $\\pi/2$ páratlan többszörösei (a következő frekvencia háromszoros), és a maximumban a vétel 6 dB-lel jobb a szabadtérinél.`,
  },

  // ------------------------------------------------------------------ 17
  {
    id: 'tk04_17',
    exam: 'TK 4.17',
    topic: 'tk04',
    title: 'Kétutas terjedés, ha a reflexió nem teljes',
    statement: `A 450 MHz-es sávban működő adótól 3 km távolságban azt tapasztaljuk, hogy a vett jel teljesítménye a vevőantenna magasságának függvényében 10 és 90 nW között változik. Ha a magasságváltozás 5 méter, akkor a vett jel teljesítménye eredeti értékére áll vissza. (A vevőantenna nyeresége tekinthető 3 dB-nek.)

- a) Adja meg a jelenség magyarázatát!
- b) Becsülje meg az adóantenna magasságát, továbbá a földreflexiós tényező értékét!`,
    source: 'Tankönyv 4. fejezet, 17. feladat · 2021. március 1-jei gyakorlat, 3. példa',
    start: `A közvetlen hullámot vedd egységnyinek, a visszavert $|\\Gamma|$ nagyságú. Azonos fázisban a térerősség $1+|\\Gamma|$, ellentétesben $1-|\\Gamma|$, a teljesítmény ennek a négyzete.

- A min/max teljesítményarányból **gyököt vonva** kapod a térerősség-arányt, abból $|\\Gamma|$-t.
- Az 5 m a magasság szerinti **teljes periódus**: ennyi alatt a szinusz argumentuma $\\pi$-vel nő. Ebből jön $h_T$.
- A 3 dB-es nyereség egyik kérdéshez sem kell.`,
    steps: [
      {
        id: 'magyarazat',
        prompt: 'a) Mi a jelenség magyarázata?',
        hints: ['Miért függ a vett teljesítmény periodikusan a vevő magasságától, és miért nem nulla a minimum?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Direkt és talajról visszavert hullám interferenciája, $|\\Gamma|<1$', correct: true },
            { text: 'Direkt és visszavert hullám interferenciája, $\\Gamma=-1$', why: 'Teljes reflexiónál a minimumban a két hullám kioltaná egymást, a minimum 0 lenne. Itt 10 nW, tehát a visszavert hullám gyengébb.' },
            { text: 'Mozgó tárgyakról érkező többutas fading', why: 'A jelenség a magassággal szabályosan, 5 m-es periódussal ismétlődik, ez a sík talajról visszavert hullám jele, nem véletlenszerű fading.' },
            { text: 'A vevőantenna iránykarakterisztikája', why: 'Az antenna a magassággal nem változik. A változó útkülönbség (és vele a fáziskülönbség) okozza az ingadozást.' },
          ],
        },
        explain: 'A közvetlen és a talajról visszavert hullám interferál. A vevő magasságával változik az útkülönbség, így a fáziskülönbség is. Mivel a minimum nem nulla, a visszavert hullám gyengébb: $|\\Gamma|<1$.',
      },
      {
        id: 'arany',
        prompt: 'b) Mekkora a térerősségek aránya, $E_{\\max}/E_{\\min}$?',
        hints: ['A teljesítmény a térerősség négyzetével arányos.', '$E_{\\max}/E_{\\min}=\\sqrt{90/10}$.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 9, unit: '' }, msg: 'Ez a **teljesítmények** aránya. A térerősségek arányához gyököt kell vonni.' }],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\sqrt{\\dfrac{P_{\\max}}{P_{\\min}}}$

**Behelyettesítés:** $P_{\\max}\\mapsto90\\ \\mathrm{nW}$, $P_{\\min}\\mapsto10\\ \\mathrm{nW}$

**Számolva:** $\\sqrt{9}=3$`,
      },
      {
        id: 'gamma_abs',
        prompt: 'b) Mekkora a reflexiós tényező abszolút értéke, $|\\Gamma|$?',
        hints: ['$\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}=3$, rendezd $|\\Gamma|$-ra.', '$|\\Gamma|=\\dfrac{3-1}{3+1}$.'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.8, unit: '' }, msg: 'A teljesítményarányt (9) írtad a képletbe: $(9-1)/(9+1)$. A képlet a térerősségekre vonatkozik, oda 3 kell.' }],
        explain: `**Képlet:** $|\\Gamma|=\\dfrac{E_{\\max}/E_{\\min}-1}{E_{\\max}/E_{\\min}+1}$

**Behelyettesítés:** $E_{\\max}/E_{\\min}\\mapsto3$

**Számolva:** $|\\Gamma|=2/4=0{,}5$`,
      },
      {
        id: 'gamma_elojel',
        prompt: 'b) Mi a földreflexiós tényező értéke előjellel?',
        hints: ['Lapos beesésnél a talajreflexió fázist fordít.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\Gamma=-0{,}5$', correct: true },
            { text: '$\\Gamma=+0{,}5$', why: 'Lapos beesésnél a talaj fázist fordít, ezért a reflexiós tényező negatív.' },
            { text: '$\\Gamma=-0{,}8$', why: 'Ez a teljesítményaránnyal (9) kapott hibás érték. A térerősség-arány 3, abból 0,5 jön.' },
            { text: '$\\Gamma=-1$', why: 'Teljes reflexiónál a minimum nulla lenne, itt viszont 10 nW.' },
          ],
        },
        explain: 'A lapos beesésű talajreflexió fázist fordít, ezért $\\Gamma=-0{,}5$.',
      },
      {
        id: 'ht_kepl',
        prompt: 'b) Fejezd ki az adóantenna magasságát! Jelek: lambda, r, Delta_h (a magasság szerinti periódus)',
        hints: [
          'Egy periódus alatt a szinusz argumentuma $\\pi$-vel nő: $\\dfrac{2\\pi h_T\\Delta h}{\\lambda r}=\\pi$.',
          'Rendezd $h_T$-re.',
        ],
        expected: { kind: 'formula', expr: 'lambda*r/(2*Delta_h)', vars: { lambda: [0.1, 3], r: [500, 10000], Delta_h: [1, 10] } },
        mistakes: [{ when: { kind: 'formula', expr: 'lambda*r/(4*Delta_h)', vars: { lambda: [0.1, 3], r: [500, 10000], Delta_h: [1, 10] } }, msg: 'Ez a $h_\\mathrm{opt}=\\lambda r/(4h_T)$ képlet, amely az **első maximum** magassága. Az 5 m viszont a teljes periódus (argumentum-növekmény $\\pi$), ezért 2 kell a nevezőbe.' }],
        explain: '$\\dfrac{2\\pi h_T\\Delta h}{\\lambda r}=\\pi\\ \\Rightarrow\\ h_T=\\dfrac{\\lambda r}{2\\Delta h}$',
      },
      {
        id: 'ht',
        prompt: 'b) Mekkora az adóantenna magassága?',
        hints: ['$\\lambda=c/f=2/3$ m.', '$h_T=\\dfrac{(2/3)\\cdot3000}{2\\cdot5}$ m.'],
        expected: { kind: 'number', value: 200, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 100, unit: 'm' }, msg: 'Az 5 m-t az optimális (első maximumhoz tartozó) magasságként használtad. Az 5 m a teljes periódus, az első maximum 2,5 m-nél van.' },
          { when: { kind: 'number', value: 400, unit: 'm' }, msg: 'Úgy vetted, hogy egy periódus alatt az argumentum $2\\pi$-vel nő. A $|\\sin|$ periódusa $\\pi$, ezért $h_T=\\lambda r/(2\\Delta h)$.' },
        ],
        explain: `**Képlet:** $h_T=\\dfrac{\\lambda r}{2\\Delta h}$

**Behelyettesítés:** $\\lambda\\mapsto2/3\\ \\mathrm{m}$, $r\\mapsto3000\\ \\mathrm{m}$, $\\Delta h\\mapsto5\\ \\mathrm{m}$

**Számolva:** $h_T=2000/10=200\\ \\mathrm{m}$

A vett teljesítmény a vevő magasságával 5 m-es periódussal ingadozik, az első maximum 2,5 m-nél van.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) magyarázat | direkt + visszavert hullám interferenciája, $|\\Gamma|<1$ |
| b) $\\Gamma$ | $-0{,}5$ |
| b) $h_T$ | 200 m |

**Csapda:** a teljesítményarányból gyököt kell vonni (3, nem 9). Az 5 m a teljes periódus, nem az optimális magasság (különben 100 m jönne ki). A 3 dB-es nyereség felesleges adat.`,
  },

  // ------------------------------------------------------------------ 18
  {
    id: 'tk04_18',
    exam: 'TK 4.18',
    topic: 'tk04',
    title: 'Mikrohullámú szakasz tápvonalakkal és tartalékkal',
    statement: `Adott egy mikrohullámú összeköttetés a következő paraméterekkel: az adóteljesítmény 2 W, az adó- és vevőantenna nyeresége 20 dB, a vivőfrekvencia 4 GHz, az adóantenna és az adó közti tápvonal hossza 2 m, a vevőantenna és a vevő közti tápvonal hossza 3 m, a tápvonalak csillapítása 0,9 dB/m, és a vevő érzékenysége 6 mV(eff). Az adó és a vevő $50\\ \\Omega$-os hullámimpedanciára van illesztve.

- a) Mekkora lehet a maximális szakasztávolság, ha a szabadtéri csillapításon felül 30 dB tartalékot követelünk meg?
- b) Hogyan változik a lehetséges szakasztáv, ha a régiek helyett új antennákat szerelünk fel, melyek 0,45 m átmérőjű forgásparaboloidok, s ezek hatásos felülete a geometriai felület 75%-a?`,
    source: 'Tankönyv 4. fejezet, 18. feladat · 2021. március 1-jei gyakorlat, gyakorló példák 1.',
    start: `Teljesítménymérleg decibelben: adóteljesítmény + két antennanyereség − tápvonalak − tartalék − (megengedhető) szabadtéri csillapítás = a vevő által igényelt legkisebb teljesítmény.

1. Minden tagot dB-be váltasz; az érzékenység **feszültség**, előbb $P=U^2/R$ teljesítmény lesz belőle.
2. A mérlegből a megengedhető $a_0$, abból $r_{\\max}=\\frac{\\lambda}{4\\pi}10^{a_0/20}$.
3. b) Az új parabola nyeresége a hatásos felületből jön ($0{,}45$ m az **átmérő**). Csak a két nyereség változik: a távolság a nyereségtöbblettel arányosan nő.`,
    steps: [
      {
        id: 'pt',
        prompt: 'a) Mennyi az adóteljesítmény dBW-ben? (a számot dB-ként írd)',
        hints: ['$P[\\mathrm{dBW}]=10\\lg(P/1\\ \\mathrm{W})$.', '$10\\lg2$.'],
        expected: { kind: 'number', value: 3.01, unit: 'dB', tol: 0.005 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 6.02, unit: 'dB' }, msg: 'Teljesítményre $10\\lg$ kell, nem $20\\lg$.' }],
        explain: `**Képlet:** $P_T=10\\lg(P_T/1\\ \\mathrm{W})$

**Számolva:** $10\\lg2=3{,}01\\ \\mathrm{dBW}$`,
      },
      {
        id: 'prmin_w',
        prompt: 'a) Mekkora a vevő által igényelt legkisebb teljesítmény?',
        hints: ['A 6 mV effektív feszültség $50\\ \\Omega$-on: $P=U^2/R$.', '$P_{R,\\min}=(6\\cdot10^{-3})^2/50$ W.'],
        expected: { kind: 'number', value: 7.2e-7, unit: 'W', tol: 0.005 },
        placeholder: 'µW',
        mistakes: [{ when: { kind: 'number', value: 1.2e-4, unit: 'W' }, msg: 'Ez $U/R$, ami áram. Teljesítményhez a feszültséget négyzetre kell emelni: $U^2/R$.' }],
        explain: `**Képlet:** $P_{R,\\min}=U_{\\min}^2/R$

**Behelyettesítés:** $U_{\\min}\\mapsto6\\cdot10^{-3}\\ \\mathrm{V}$, $R\\mapsto50\\ \\Omega$

**Számolva:** $P_{R,\\min}=3{,}6\\cdot10^{-5}/50=7{,}2\\cdot10^{-7}\\ \\mathrm{W}=0{,}72\\ \\mu\\mathrm{W}$`,
      },
      {
        id: 'prmin_db',
        prompt: 'a) Mennyi ez dBW-ben? (a számot dB-ként írd)',
        hints: ['$10\\lg(7{,}2\\cdot10^{-7})$.'],
        expected: { kind: 'number', value: -61.43, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: -122.85, unit: 'dB' }, msg: 'Teljesítményre $20\\lg$-t használtál. Teljesítménynél $10\\lg$ a helyes.' }],
        explain: `**Képlet:** $P_{R,\\min}[\\mathrm{dBW}]=10\\lg P_{R,\\min}$

**Számolva:** $10\\lg(7{,}2\\cdot10^{-7})=-61{,}43\\ \\mathrm{dBW}$`,
      },
      {
        id: 'a0',
        prompt: 'a) Mekkora szabadtéri csillapítás engedhető meg a mérlegből?',
        hints: [
          'A tápvonalak: $(2+3)\\cdot0{,}9=4{,}5$ dB. A tartalékot is le kell vonni.',
          '$a_0=P_T+2G-L_k-M_t-P_{R,\\min}$.',
          '$a_0=3{,}01+40-4{,}5-30+61{,}43$ dB.',
        ],
        expected: { kind: 'number', value: 69.94, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 99.94, unit: 'dB' }, msg: 'Kimaradt a 30 dB tartalék. A szabadtéri csillapításon felül 30 dB-nek még maradnia kell.' },
          { when: { kind: 'number', value: 78.94, unit: 'dB' }, msg: 'A tápvonalak 4,5 dB-jét hozzáadtad. A tápvonal veszteség, le kell vonni.' },
          { when: { kind: 'number', value: 72.64, unit: 'dB' }, msg: 'Csak az egyik tápvonalat (2 m) vetted. Mindkettő számít: $(2+3)\\cdot0{,}9=4{,}5$ dB.' },
        ],
        explain: `**Képlet:** $a_0=P_T+G_T+G_R-L_k-M_t-P_{R,\\min}$

**Behelyettesítés:** $P_T\\mapsto3{,}01$, $G\\mapsto20$, $L_k\\mapsto4{,}5$, $M_t\\mapsto30$, $P_{R,\\min}\\mapsto-61{,}43$ (dB)

**Számolva:** $a_0=3{,}01+40-4{,}5-30+61{,}43=69{,}94\\ \\mathrm{dB}$`,
      },
      {
        id: 'rmax',
        prompt: 'a) Mekkora a legnagyobb szakasztávolság?',
        hints: [
          '$\\lambda=c/f=0{,}075$ m.',
          '$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}\\Rightarrow r_{\\max}=\\dfrac{\\lambda}{4\\pi}10^{a_0/20}$.',
          '$r_{\\max}=\\dfrac{0{,}075}{4\\pi}10^{69{,}94/20}$ m.',
        ],
        expected: { kind: 'number', value: 18.74, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 592.5, unit: 'm' }, msg: 'Ez a tartalék nélküli érték. A 30 dB tartalékot le kell vonni.' },
          { when: { kind: 'number', value: 0.1873, unit: 'm' }, msg: 'Tízes osztót használtál. A szabadtéri csillapítás $20\\lg$-es, ezért $10^{a_0/20}$ kell.' },
        ],
        explain: `**Képlet:** $r_{\\max}=\\dfrac{\\lambda}{4\\pi}10^{a_0/20}$

**Behelyettesítés:** $\\lambda\\mapsto0{,}075\\ \\mathrm{m}$, $a_0\\mapsto69{,}94\\ \\mathrm{dB}$

**Számolva:** $r_{\\max}=0{,}005968\\cdot3140=18{,}7\\ \\mathrm{m}$

Mikrohullámú szakasznak ez irreálisan rövid, mert a 6 mV nagyon rossz érzékenység. Ha $6\\ \\mu$V volna a szándékolt adat, 18,7 km jönne ki.`,
      },
      {
        id: 'ah',
        prompt: 'b) Mekkora az új parabola hatásos felülete (m²-ben)?',
        hints: ['A 0,45 m az **átmérő**: $A_\\mathrm{geom}=\\pi D^2/4$.', '$A_h=0{,}75\\cdot\\pi\\cdot0{,}45^2/4$.'],
        expected: { kind: 'number', value: 0.1193, unit: 'm²', tol: 0.01 },
        placeholder: 'm²',
        mistakes: [
          { when: { kind: 'number', value: 0.4771, unit: 'm²' }, msg: 'A 0,45 m-t sugárnak vetted. Az az átmérő, a sugár 0,225 m.' },
          { when: { kind: 'number', value: 0.1590, unit: 'm²' }, msg: 'Ez a teljes geometriai felület. A hatásos felület ennek csak 75%-a.' },
        ],
        explain: `**Képlet:** $A_h=0{,}75\\cdot\\dfrac{\\pi D^2}{4}$

**Behelyettesítés:** $D\\mapsto0{,}45\\ \\mathrm{m}$

**Számolva:** $A_h=0{,}75\\cdot0{,}159=0{,}119\\ \\mathrm{m^2}$`,
      },
      {
        id: 'g_uj',
        prompt: 'b) Mekkora az új antenna nyeresége dB-ben?',
        hints: ['$G=\\dfrac{4\\pi A_h}{\\lambda^2}$.', '$G=\\dfrac{4\\pi\\cdot0{,}119}{0{,}075^2}$, majd $10\\lg$.'],
        expected: { kind: 'number', value: 24.26, unit: 'dB', tol: 0.003 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 30.28, unit: 'dB' }, msg: 'A sugárnak vett 0,45 m-rel kapott felülettel számoltál. Az átmérő 0,45 m.' },
          { when: { kind: 'number', value: 48.51, unit: 'dB' }, msg: 'A nyereség teljesítményarány: $10\\lg$ kell, nem $20\\lg$.' },
        ],
        explain: `**Képlet:** $G'=10\\lg\\dfrac{4\\pi A_h}{\\lambda^2}$

**Behelyettesítés:** $A_h\\mapsto0{,}119\\ \\mathrm{m^2}$, $\\lambda\\mapsto0{,}075\\ \\mathrm{m}$

**Számolva:** $G'=10\\lg266{,}5=24{,}26\\ \\mathrm{dB}$, antennánként 4,26 dB-lel több a réginél.`,
      },
      {
        id: 'r_uj',
        prompt: 'b) Mekkora az új legnagyobb szakasztávolság?',
        hints: [
          'Két antenna cserélődik, a mérleg $2\\cdot4{,}26$ dB-lel javul.',
          'A távolság $20\\lg$ szerint függ: $r\'/r=10^{2\\cdot4{,}26/20}$.',
        ],
        expected: { kind: 'number', value: 49.93, unit: 'm', tol: 0.01 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 30.59, unit: 'm' }, msg: 'Csak egy antenna nyereségtöbbletét vetted. Mindkét antennát kicseréltük: $2\\cdot4{,}26$ dB.' },
          { when: { kind: 'number', value: 133.05, unit: 'm' }, msg: 'Tízes osztóval számoltál. A szabadtéri csillapítás $20\\lg r$ szerint nő, ezért $10^{\\Delta/20}$ a szorzó.' },
        ],
        explain: `**Képlet:** $r'_{\\max}=r_{\\max}\\cdot10^{2(G'-G)/20}$

**Behelyettesítés:** $r_{\\max}\\mapsto18{,}74\\ \\mathrm{m}$, $G'-G\\mapsto4{,}26\\ \\mathrm{dB}$

**Számolva:** $r'_{\\max}=18{,}74\\cdot2{,}665=49{,}9\\ \\mathrm{m}$ (2,67-szoros)`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $P_T$ | 3,01 dBW |
| $P_{R,\\min}$ | $7{,}2\\cdot10^{-7}$ W $=-61{,}43$ dBW |
| megengedhető $a_0$ | 69,94 dB |
| a) $r_{\\max}$ | 18,7 m |
| b) új nyereség | 24,26 dB |
| b) $r'_{\\max}$ | 49,9 m (2,67-szoros) |

**Csapda:** az érzékenység feszültség ($U^2/R$), a 0,45 m átmérő, a tartalékot és a tápvonalakat le kell vonni. A megadott 6 mV miatt jönnek ki méterek; $6\\ \\mu$V-tal 18,7 km és 49,9 km lenne.`,
  },

  // ------------------------------------------------------------------ 19
  {
    id: 'tk04_19',
    exam: 'TK 4.19',
    topic: 'tk04',
    title: 'Mobil bázisállomás 900 MHz-en: zóna és arányok',
    statement: `Egy mobil rádiórendszerben a bázisállomás antennájának magassága 50 m, az üzemi frekvencia 900 MHz. Az ismeretlen adatokat, ha szükséges, megválaszthatja.

- a) Kétutas terjedést feltételezve becsülje meg, a bázisállomástól milyen távolságra lehet az interferencia zóna határa (a legtávolabbi térerősségmaximum helye)! ($h_v\\approx1{,}5$ m pl.)
- b) A vevőantenna magasságának változtatásával mekkora lesz a maximális és minimális vételi térerősség abszolút értéke közötti arány?
- c) Hogyan módosul ez az arány, ha a földreflexiós tényező nem $-1$, hanem $-0{,}9$?
- d) Becsülje meg, mekkora a szakaszcsillapítás az interferencia zóna határán! (A földreflexiós tényező $-1$.) ($h_v\\approx1{,}5$ m és $G_v\\approx3$ dB)`,
    source: 'Tankönyv 4. fejezet, 19. feladat · 2021. március 1-jei gyakorlat, gyakorló példák 2.',
    start: `900 MHz-en $\\lambda=1/3$ m.

- a) A zónahatár a legtávolabbi maximum: $r_0=4h_Th_v/\\lambda$.
- b), c) A maximumban a két hullám összeadódik ($1+|\\Gamma|$), a minimumban kivonódik ($1-|\\Gamma|$).
- d) A zónahatáron a szinusz éppen 1, tehát a vétel a szabadtérinél kétszeres térerősségű. Számold ki a szabadtéri csillapítást $r_0$-ban, és vond le ezt a többletet meg az antennákat. Az adóantenna nyeresége nincs megadva: válassz (pl. izotróp, 0 dB).`,
    steps: [
      {
        id: 'r0',
        prompt: 'a) Hol van az interferenciazóna határa ($h_v=1{,}5$ m)?',
        hints: ['$\\lambda=c/f=1/3$ m.', '$r_0=\\dfrac{4h_Th_v}{\\lambda}=\\dfrac{4\\cdot50\\cdot1{,}5}{1/3}$ m.'],
        expected: { kind: 'number', value: 900, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 450, unit: 'm' }, msg: 'Ez a legtávolabbi **kioltás** ($2h_Th_v/\\lambda$). A zónahatár a legtávolabbi maximum: $4h_Th_v/\\lambda$.' },
          { when: { kind: 'number', value: 100, unit: 'm' }, msg: 'Szoroztál a hullámhosszal. $\\lambda$ a nevezőben van: $r_0=4h_Th_v/\\lambda$.' },
        ],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_v}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_v\\mapsto1{,}5\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$

**Számolva:** $r_0=300\\cdot3=900\\ \\mathrm{m}$`,
      },
      {
        id: 'arany_teljes',
        prompt: 'b) Mekkora az $E_{\\max}/E_{\\min}$ arány $\\Gamma=-1$ esetén?',
        hints: ['Teljes reflexiónál mennyi a minimumban a két egyforma hullám összege?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'végtelen (a minimum 0)', correct: true },
            { text: '2', why: 'A maximum valóban 2 (egységnyi hullámhoz képest), de a minimum 0, tehát az arány nem 2, hanem végtelen.' },
            { text: '4', why: 'A 4 a maximum teljesítménye a szabadtérihez képest. Az arányhoz a minimum kell, az pedig 0.' },
            { text: '1', why: 'Ha az arány 1 lenne, nem volna interferencia. Teljes reflexiónál a két hullám a minimumban teljesen kioltja egymást.' },
          ],
        },
        explain: '$\\Gamma=-1$-nél $E_{\\max}\\propto1+1=2$, $E_{\\min}\\propto1-1=0$, az arány $2/0\\to\\infty$.',
      },
      {
        id: 'arany_09',
        prompt: 'c) Mekkora az $E_{\\max}/E_{\\min}$ arány $\\Gamma=-0{,}9$ esetén?',
        hints: ['$\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$.', '$\\dfrac{1{,}9}{0{,}1}$.'],
        expected: { kind: 'number', value: 19, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 361, unit: '' }, msg: 'Ez a **teljesítmények** aránya ($19^2$). A kérdés a térerősségre vonatkozik.' },
          { when: { kind: 'number', value: 0.05263, unit: '' }, msg: 'Fordítva osztottál: ez $E_{\\min}/E_{\\max}$.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\max}}{E_{\\min}}=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$

**Behelyettesítés:** $|\\Gamma|\\mapsto0{,}9$

**Számolva:** $1{,}9/0{,}1=19$ (teljesítményben 361)`,
      },
      {
        id: 'a0',
        prompt: 'd) Mekkora a szabadtéri csillapítás (antennák nélkül) a zónahatáron?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r_0}{\\lambda}$.', '$a_0=20\\lg\\dfrac{4\\pi\\cdot900}{1/3}$.'],
        expected: { kind: 'number', value: 90.61, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 30.61, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. Méterben kell: 900 m.' }],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r_0}{\\lambda}$

**Behelyettesítés:** $r_0\\mapsto900\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg33\\,929=90{,}61\\ \\mathrm{dB}$`,
      },
      {
        id: 'kettes',
        prompt: 'd) Hogyan módosítja a kétutas terjedés a zónahatáron a szabadtéri csillapítást?',
        hints: ['A zónahatáron a szinusz értéke 1.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kétszeres térerősség: 6 dB-lel kisebb csillapítás', correct: true },
            { text: 'Négyszeres térerősség: 12 dB-lel kisebb', why: 'A térerősség csak kétszeres ($2|E_0|$); a **teljesítmény** négyszeres, ami szintén 6 dB.' },
            { text: 'Nem módosítja, a szabadtéri érték marad', why: 'A zónahatáron a két hullám azonos fázisban adódik össze, ez 6 dB javulás.' },
            { text: 'Kioltás: a csillapítás végtelen', why: 'Kioltás a legtávolabbi minimumnál ($2h_Th_R/\\lambda$) van, a zónahatár a maximum.' },
          ],
        },
        explain: 'A zónahatáron $|E_R|=2|E_0|$, a teljesítmény négyszeres: $20\\lg2=6{,}02$ dB-lel kisebb a csillapítás a szabadtérinél.',
      },
      {
        id: 'asz',
        prompt: 'd) Mekkora a szakaszcsillapítás a zónahatáron, ha az adóantennát izotrópnak ($G_T=0$ dB) választjuk?',
        hints: ['$a_\\mathrm{sz}=a_0-6{,}02-G_v-G_T$.', '$a_\\mathrm{sz}=90{,}61-6{,}02-3-0$ dB.'],
        expected: { kind: 'number', value: 81.59, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 87.61, unit: 'dB' }, msg: 'Kimaradt a kétutas 6 dB-es javulás: a zónahatáron a térerősség a szabadtéri duplája.' },
          { when: { kind: 'number', value: 84.59, unit: 'dB' }, msg: 'Kimaradt a vevőantenna 3 dB-es nyeresége.' },
          { when: { kind: 'number', value: 75.57, unit: 'dB' }, msg: '12 dB-t vontál le a kétutas hatásra. A kétszeres térerősség csak 6 dB.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a_0-20\\lg2-G_v-G_T$

**Behelyettesítés:** $a_0\\mapsto90{,}61$, $G_v\\mapsto3$, $G_T\\mapsto0$ (dB)

**Számolva:** $a_\\mathrm{sz}=90{,}61-6{,}02-3-0=81{,}6\\ \\mathrm{dB}$

Általánosan $a_\\mathrm{sz}=81{,}6\\ \\mathrm{dB}-G_T$.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) zónahatár | 900 m |
| b) arány ($\\Gamma=-1$) | végtelen |
| c) arány ($\\Gamma=-0{,}9$) | 19 (teljesítményben 361) |
| d) szakaszcsillapítás | $81{,}6\\ \\mathrm{dB}-G_T$ (izotróp adóval 81,6 dB) |

**Csapda:** a zónahatár a maximum ($4h_Th_v/\\lambda$), nem a kioltás. Ott 6 dB-lel jobb a vétel a szabadtérinél.`,
  },

  // ------------------------------------------------------------------ 20
  {
    id: 'tk04_20',
    exam: 'TK 4.20',
    topic: 'tk04',
    title: 'Kétutas szakasz 1 km-en, részleges reflexióval',
    statement: `Egy sík föld feletti kétutas rádióösszeköttetés adóantennájának magassága 10 m, a szakasztávolság 1 km, az üzemi frekvencia 300 MHz, az adóantenna nyeresége 5 dB.

- a) A vevőantenna magasságának változtatásával mekkora lesz a minimális és maximális vételi térerősség abszolút értéke közötti arány?
- b) Hogyan módosul ez az arány, ha a földreflexiós tényező nem $-1$, hanem $-0{,}7$?
- c) Mekkora a szakaszcsillapítás, ha a vevőantenna magassága is 10 m és a vevőantenna nyeresége 3 dB (a földreflexiós tényező $-1$)?`,
    source: 'Tankönyv 4. fejezet, 20. feladat · 2021. március 1-jei gyakorlat, gyakorló példák 4.',
    start: `Figyeld meg a kérdés sorrendjét: itt a **minimumot** osztjuk a maximummal.

- a), b) $E_{\\min}/E_{\\max}=(1-|\\Gamma|)/(1+|\\Gamma|)$.
- c) Előbb nézd meg, hol van a vevő a zónahatárhoz képest ($\\lambda=1$ m). Ha csak kicsit van túl rajta, a $\\sin x\\approx x$ közelítés pontatlan: a pontos szinuszos képletet használd, $a_\\mathrm{sz}=a_0-20\\lg(2|\\sin x|)-G_T-G_R$.`,
    steps: [
      {
        id: 'arany_teljes',
        prompt: 'a) Mekkora az $E_{\\min}/E_{\\max}$ arány $\\Gamma=-1$ esetén?',
        hints: ['Teljes reflexiónál a minimumban a két egyforma hullám kioltja egymást.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '0', correct: true },
            { text: 'végtelen', why: 'Ez a fordított arány ($E_{\\max}/E_{\\min}$). A kérdés a minimumot osztja a maximummal.' },
            { text: '0,5', why: 'A minimum nem a maximum fele: teljes reflexiónál a két hullám teljesen kioltja egymást, a minimum 0.' },
            { text: '1', why: 'Az 1-es arány azt jelentené, hogy nincs interferencia. Itt a minimum 0.' },
          ],
        },
        explain: '$\\Gamma=-1$: $E_{\\min}/E_{\\max}=0/2=0$ (fordítva végtelen).',
      },
      {
        id: 'arany_07',
        prompt: 'b) Mekkora az $E_{\\min}/E_{\\max}$ arány $\\Gamma=-0{,}7$ esetén?',
        hints: ['$\\dfrac{E_{\\min}}{E_{\\max}}=\\dfrac{1-|\\Gamma|}{1+|\\Gamma|}$.', '$\\dfrac{0{,}3}{1{,}7}$.'],
        expected: { kind: 'number', value: 0.1765, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 5.667, unit: '' }, msg: 'Ez $E_{\\max}/E_{\\min}$. A kérdés a minimumot osztja a maximummal.' },
          { when: { kind: 'number', value: 0.03114, unit: '' }, msg: 'Ez a teljesítmények aránya (négyzet). A kérdés a térerősségre vonatkozik.' },
        ],
        explain: `**Képlet:** $\\dfrac{E_{\\min}}{E_{\\max}}=\\dfrac{1-|\\Gamma|}{1+|\\Gamma|}$

**Behelyettesítés:** $|\\Gamma|\\mapsto0{,}7$

**Számolva:** $0{,}3/1{,}7=0{,}176$ (fordítva 5,67)`,
      },
      {
        id: 'r0',
        prompt: 'c) Hol van a zónahatár ($h_T=h_R=10$ m, $\\lambda=1$ m)?',
        hints: ['$r_0=4h_Th_R/\\lambda$.', '$r_0=4\\cdot10\\cdot10/1$ m.'],
        expected: { kind: 'number', value: 400, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 200, unit: 'm' }, msg: 'Ez a legtávolabbi kioltás ($2h_Th_R/\\lambda$). A zónahatárhoz 4-es szorzó kell.' }],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T,h_R\\mapsto10\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$

**Számolva:** $r_0=400\\ \\mathrm{m}$. A vevő 1000 m-re van, ez csak 2,5-szöröse.`,
      },
      {
        id: 'kepletvalasztas',
        prompt: 'c) Melyik képlettel számolj, ha a vevő csak 2,5-szer messzebb van a zónahatárnál?',
        hints: ['Mennyire pontos a $\\sin x\\approx x$ közelítés, ha $x$ nem kicsi?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A pontos szinuszos képlettel: $a_0-20\\lg(2|\\sin x|)$', correct: true },
            { text: 'A távoli képlettel: $20\\lg(r^2/h_Th_R)$', why: 'A távoli képlet a $\\sin x\\approx x$ közelítésre épül. Itt $x\\approx0{,}63$ rad, ez nem elég kicsi: 0,6 dB-t tévednél.' },
            { text: 'A szabadtéri képlettel, $a_0$-val', why: 'A szabadtéri képlet a földről visszavert hullámot figyelmen kívül hagyja. Kétutas terjedésnél a két hullám összegét kell venni.' },
            { text: 'Szabadtéri képlet $-6$ dB-lel', why: 'A $-6$ dB csak pontosan a maximumban ($\\sin x=1$) igaz. Itt a vevő a zónán túl van, $\\sin x<1$.' },
          ],
        },
        explain: 'Ha a vevő nem sokkal van túl a zónahatáron, a $\\sin x\\approx x$ közelítés pontatlan. A pontos képlet: $a_\\mathrm{sz}=a_0-20\\lg(2|\\sin x|)-G_T-G_R$.',
      },
      {
        id: 'x',
        prompt: 'c) Mekkora a szinusz argumentuma, $x=\\dfrac{2\\pi h_Th_R}{\\lambda r}$? (radiánban)',
        hints: ['$x=\\dfrac{2\\pi\\cdot10\\cdot10}{1\\cdot1000}$.'],
        expected: { kind: 'number', value: 0.6283, unit: 'rad', tol: 0.005 },
        placeholder: 'rad',
        mistakes: [{ when: { kind: 'number', value: 1.2566, unit: 'rad' }, msg: '$4\\pi$-vel számoltál. Az argumentum $2\\pi h_Th_R/(\\lambda r)$.' }],
        explain: `**Képlet:** $x=\\dfrac{2\\pi h_Th_R}{\\lambda r}$

**Behelyettesítés:** $h_T,h_R\\mapsto10\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$, $r\\mapsto1000\\ \\mathrm{m}$

**Számolva:** $x=0{,}2\\pi=0{,}628\\ \\mathrm{rad}$ (36°)`,
      },
      {
        id: 'a0',
        prompt: 'c) Mekkora a szabadtéri csillapítás (antennák nélkül)?',
        hints: ['$a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}=20\\lg(4\\pi\\cdot1000)$.'],
        expected: { kind: 'number', value: 81.98, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 21.98, unit: 'dB' }, msg: 'A távolságot km-ben írtad be. $r=1000$ m.' }],
        explain: `**Képlet:** $a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}$

**Behelyettesítés:** $r\\mapsto1000\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$

**Számolva:** $a_0=20\\lg12\\,566=81{,}98\\ \\mathrm{dB}$`,
      },
      {
        id: 'asz',
        prompt: 'c) Mekkora a szakaszcsillapítás (pontos képlettel)?',
        hints: [
          '$a_\\mathrm{sz}=a_0-20\\lg(2\\sin x)-G_T-G_R$, a szinusz radiánban.',
          '$a_\\mathrm{sz}=81{,}98-20\\lg(2\\sin0{,}628)-5-3$ dB.',
        ],
        expected: { kind: 'number', value: 72.58, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 72.0, unit: 'dB' }, msg: 'Ez a távoli zóna közelítő képlete ($20\\lg(r^2/h_Th_R)-G_T-G_R$). A vevő közel van a zónahatárhoz, itt a pontos szinuszos képlet kell.' },
          { when: { kind: 'number', value: 73.98, unit: 'dB' }, msg: 'Kimaradt a kétutas tag. A szabadtéri értékből még $20\\lg(2\\sin x)$-et le kell vonni.' },
          { when: { kind: 'number', value: 67.96, unit: 'dB' }, msg: 'A maximumbeli $-6$ dB-lel számoltál. A vevő nem a maximumban van: $2\\sin0{,}628=1{,}18$, ez csak 1,4 dB.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=a_0-20\\lg(2|\\sin x|)-G_T-G_R$

**Behelyettesítés:** $a_0\\mapsto81{,}98\\ \\mathrm{dB}$, $x\\mapsto0{,}628$, $G_T\\mapsto5$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=81{,}98-1{,}40-5-3=72{,}6\\ \\mathrm{dB}$

A távoli képlet 72,0 dB-t adna: 0,6 dB az eltérés.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) $E_{\\min}/E_{\\max}$, $\\Gamma=-1$ | 0 |
| b) $E_{\\min}/E_{\\max}$, $\\Gamma=-0{,}7$ | 0,176 |
| c) szakaszcsillapítás | 72,6 dB (távoli közelítéssel 72,0 dB) |

**Csapda:** a kérdés min/max sorrendű. A vevő csak 2,5-szer van túl a 400 m-es zónahatáron, ezért a pontos szinuszos képlet kell, radiánban.`,
  },

  // ------------------------------------------------------------------ 21
  {
    id: 'tk04_21',
    exam: 'TK 4.21',
    topic: 'tk04',
    title: 'Szükséges adóteljesítmény 500 MHz-en',
    statement: `Egy kétutas rádióösszeköttetés adó és vevőantennájának nyeresége 5 dB, szakasztávolsága 10 km, az üzemi frekvencia 500 MHz. Az adó és a vevőantenna magassága 30, illetve 10 m.

- a) Határozza meg a szükséges adóteljesítményt, ha a vevő érzékenysége $-56$ dBm!
- b) Hányszorosára kell az adóteljesítményt változtatni, ha $-50$ dBm érzékenységű vevőt alkalmazunk?`,
    source: 'Tankönyv 4. fejezet, 21. feladat · 2021. március 1-jei gyakorlat, az utolsó gyakorló példa',
    start: `A szükséges adószint = érzékenység + szakaszcsillapítás (dBm-ben).

1. $\\lambda=0{,}6$ m; nézd meg a zónahatárt, hogy eldöntsd, elég-e a távoli képlet.
2. Kétutas szakaszcsillapítás: $20\\lg(r^2/h_Th_R)-G_T-G_R$.
3. Add hozzá az érzékenységhez, és a végén válts wattba.
4. b) A két érzékenység különbsége dB-ben megadja a szükséges változást; ezt váltsd arányra.`,
    steps: [
      {
        id: 'r0',
        prompt: 'Hol van a zónahatár ($\\lambda=0{,}6$ m)?',
        hints: ['$r_0=4h_Th_R/\\lambda$.', '$r_0=4\\cdot30\\cdot10/0{,}6$ m.'],
        expected: { kind: 'number', value: 2000, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 1000, unit: 'm' }, msg: 'Ez a legtávolabbi kioltás ($2h_Th_R/\\lambda$). A zónahatárhoz 4-es szorzó kell.' }],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto30\\ \\mathrm{m}$, $h_R\\mapsto10\\ \\mathrm{m}$, $\\lambda\\mapsto0{,}6\\ \\mathrm{m}$

**Számolva:** $r_0=1200/0{,}6=2000\\ \\mathrm{m}$, a 10 km ennek ötszöröse.`,
      },
      {
        id: 'keplet',
        prompt: 'Melyik képlet adja jól a szakaszcsillapítást 10 km-en?',
        hints: ['A vevő ötszörös távolságra van a zónahatárhoz képest.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A távoli kétutas: $20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$', correct: true },
            { text: 'A szabadtéri: $20\\lg\\dfrac{4\\pi r}{\\lambda}-G_T-G_R$', why: 'A feladat kétutas terjedést ír elő; a szabadtéri képlet a visszavert hullámot elhanyagolja, és itt kb. 15 dB-t tévedne.' },
            { text: 'A szabadtéri, 6 dB-lel csökkentve', why: 'A $-6$ dB csak a maximumban (a zónahatáron) igaz. 10 km-en már messze túl vagyunk rajta.' },
            { text: 'A távoli kétutas, a nyereségeket hozzáadva', why: 'Az antennanyereség csökkenti a csillapítást, ezért le kell vonni.' },
          ],
        },
        explain: '$r=5r_0$, a vevő a távoli zónában van, ahol $\\sin x\\approx x$ jó közelítés. (A pontos szinuszos képlet 28,8 W-ot adna, alig eltérőt.)',
      },
      {
        id: 'asz',
        prompt: 'Mekkora a szakaszcsillapítás?',
        hints: ['$a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-2G$.', '$a_\\mathrm{sz}=20\\lg\\dfrac{(10^4)^2}{30\\cdot10}-2\\cdot5$ dB.'],
        expected: { kind: 'number', value: 100.46, unit: 'dB', tol: 0.002 },
        placeholder: 'dB',
        mistakes: [
          { when: { kind: 'number', value: 110.46, unit: 'dB' }, msg: 'Kimaradtak az antennák. A két 5 dB-es nyereséget le kell vonni.' },
          { when: { kind: 'number', value: 105.46, unit: 'dB' }, msg: 'Csak egy antennát vontál le. Az adó és a vevő is 5 dB.' },
          { when: { kind: 'number', value: 45.23, unit: 'dB' }, msg: '$10\\lg$-et használtál. A kétutas képletben $20\\lg(r^2/h_Th_R)$, vagyis $40\\lg r$ áll.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_T-G_R$

**Behelyettesítés:** $r\\mapsto10^4\\ \\mathrm{m}$, $h_T\\mapsto30\\ \\mathrm{m}$, $h_R\\mapsto10\\ \\mathrm{m}$, $G\\mapsto5\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=110{,}46-10=100{,}46\\ \\mathrm{dB}$`,
      },
      {
        id: 'pt_dbm',
        prompt: 'a) Mekkora a szükséges adóteljesítmény dBm-ben?',
        hints: ['$P_T=P_{R,\\min}+a_\\mathrm{sz}$.', '$P_T=-56+100{,}46$ dBm.'],
        expected: { kind: 'number', value: 44.46, unit: 'dBm', tol: 0.002 },
        placeholder: 'dBm',
        mistakes: [{ when: { kind: 'number', value: -156.46, unit: 'dBm' }, msg: 'Kivontad a csillapítást. Az adónak a csillapítással **több** teljesítményt kell kiadnia, mint a vevő érzékenysége.' }],
        explain: `**Képlet:** $P_T=P_{R,\\min}+a_\\mathrm{sz}$

**Behelyettesítés:** $P_{R,\\min}\\mapsto-56\\ \\mathrm{dBm}$, $a_\\mathrm{sz}\\mapsto100{,}46\\ \\mathrm{dB}$

**Számolva:** $P_T=44{,}46\\ \\mathrm{dBm}$`,
      },
      {
        id: 'pt_w',
        prompt: 'a) Mennyi ez wattban?',
        hints: ['A dBm milliwatthoz viszonyít: $P=10^{P_\\mathrm{dBm}/10}$ mW.', '$10^{4{,}446}$ mW.'],
        expected: { kind: 'number', value: 27.91, unit: 'W', tol: 0.01, alt: [28.85] },
        placeholder: 'W',
        mistakes: [
          { when: { kind: 'number', value: 27910, unit: 'W' }, msg: 'A dBm-et dBW-nek vetted. A dBm 1 mW-hoz viszonyít, ezért még osztani kell 1000-rel.' },
          { when: { kind: 'number', value: 0.1669, unit: 'W' }, msg: 'Húszas osztóval váltottál. Teljesítménynél $10^{\\,\\mathrm{dB}/10}$ kell.' },
        ],
        explain: `**Képlet:** $P_T=10^{P_T^\\mathrm{dBm}/10}\\ \\mathrm{mW}$

**Behelyettesítés:** $P_T^\\mathrm{dBm}\\mapsto44{,}46$

**Számolva:** $P_T=27\\,900\\ \\mathrm{mW}=27{,}9\\ \\mathrm{W}$ (a pontos szinuszos képlettel 28,8 W)`,
      },
      {
        id: 'jobb_vevo',
        prompt: 'b) Melyik a jobb (érzékenyebb) vevő?',
        hints: ['Az érzékenység az a legkisebb szint, amivel a vevő még működik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $-56$ dBm-es', correct: true },
            { text: 'A $-50$ dBm-es', why: 'A $-50$ dBm nagyobb szint ($-50>-56$): ez a vevő erősebb jelet igényel, tehát rosszabb.' },
            { text: 'Egyformák, csak más egységben', why: 'Mindkettő dBm-ben van; 6 dB a különbség.' },
          ],
        },
        explain: 'A kisebb (negatívabb) érzékenység a jobb vevő. A $-50$ dBm-es vevőhöz 6 dB-lel nagyobb adóteljesítmény kell.',
      },
      {
        id: 'szorzo',
        prompt: 'b) Hányszorosára kell változtatni az adóteljesítményt a $-50$ dBm-es vevővel?',
        hints: ['A szükséges szint $-50-(-56)=6$ dB-lel nő.', 'Teljesítményarány: $10^{6/10}$.'],
        expected: { kind: 'number', value: 3.981, unit: '', tol: 0.01, alt: [4] },
        mistakes: [
          { when: { kind: 'number', value: 0.2512, unit: '' }, msg: 'Csökkentetted. A $-50$ dBm-es vevő rosszabb, ezért az adót **növelni** kell.' },
          { when: { kind: 'number', value: 1.995, unit: '' }, msg: 'Húszas osztót használtál (feszültségarány). Teljesítménynél $10^{6/10}$.' },
        ],
        explain: `**Képlet:** $\\dfrac{P_T'}{P_T}=10^{(P'_{R,\\min}-P_{R,\\min})/10}$

**Behelyettesítés:** $P'_{R,\\min}\\mapsto-50\\ \\mathrm{dBm}$, $P_{R,\\min}\\mapsto-56\\ \\mathrm{dBm}$

**Számolva:** $10^{0{,}6}=3{,}98\\approx4$, vagyis kb. 111 W kellene.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| zónahatár | 2000 m ($r=5r_0$, távoli zóna) |
| $a_\\mathrm{sz}$ | 100,46 dB |
| a) $P_T$ | 44,46 dBm $\\approx27{,}9$ W |
| b) szorzó | $\\approx4$-szeres (növelni kell) |

**Csapda:** a kisebb (negatívabb) érzékenység a jobb vevő. A dBm milliwatthoz viszonyít.`,
  },

  // ------------------------------------------------------------------ 22
  {
    id: 'tk04_22',
    exam: 'TK 4.22',
    topic: 'tk04',
    title: 'ZH-konzultáció: zónahatár és antennamagasság',
    statement: `Kétutas terjedésnél az adóantenna 50 m, a vevőantenna 2 m magasan van, a frekvencia 900 MHz, a vevőantenna nyeresége 3 dB, az adóé nincs megadva.

- a) Hol van az interferenciazóna határa?
- b) Mekkora a legnagyobb és a legkisebb vett teljesítmény aránya, és adott távolságban milyen vevőmagasságnál lépnek fel?
- c) Mekkora a szakaszcsillapítás a zónán kívül?`,
    source: 'Tankönyv 4. fejezet, 22. feladat · 2021. március 19-i konzultáció',
    start: `Minden válasz ugyanabból az argumentumból jön: $x=\\dfrac{2\\pi h_Th_R}{\\lambda r}$, maximum $\\pi/2$-nél, minimum $\\pi$-nél. $\\lambda=1/3$ m.

- a) Rögzített magasságoknál a legtávolabbi maximum távolsága.
- b) Rögzített $r$-nél a **vevőmagasság** a változó: fejezd ki $h_R$-t a két feltételből. A távolság nincs megadva, ezért $r$ függvényében felelsz.
- c) A távoli képlet; a távolság és $G_T$ jel marad, a többit helyettesítsd be.`,
    steps: [
      {
        id: 'r0',
        prompt: 'a) Hol van az interferenciazóna határa?',
        hints: ['$r_0=4h_Th_R/\\lambda$, $\\lambda=1/3$ m.', '$r_0=\\dfrac{4\\cdot50\\cdot2}{1/3}$ m.'],
        expected: { kind: 'number', value: 1200, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 600, unit: 'm' }, msg: 'Ez a legtávolabbi kioltás ($2h_Th_R/\\lambda$). A zónahatár a legtávolabbi maximum, 4-es szorzóval.' }],
        explain: `**Képlet:** $r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$, $\\lambda\\mapsto1/3\\ \\mathrm{m}$

**Számolva:** $r_0=400\\cdot3=1200\\ \\mathrm{m}$`,
      },
      {
        id: 'arany',
        prompt: 'b) Mekkora a legnagyobb és a legkisebb vett teljesítmény aránya ($\\Gamma=-1$)?',
        hints: ['$\\dfrac{P_{\\max}}{P_{\\min}}=\\dfrac{(1+|\\Gamma|)^2}{(1-|\\Gamma|)^2}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'végtelen', correct: true },
            { text: '4', why: 'A 4 a maximum a szabadtérihez képest. A minimum teljes reflexiónál 0, így az arány végtelen.' },
            { text: '2', why: 'A 2 a térerősség a maximumban (egységnyi direkt hullámhoz képest). A minimum 0, az arány végtelen.' },
          ],
        },
        explain: '$\\dfrac{|E_{\\max}|^2}{|E_{\\min}|^2}=\\dfrac{(1+1)^2}{(1-1)^2}\\to\\infty$: a minimumban teljes kioltás van.',
      },
      {
        id: 'hmax',
        prompt: 'b) Milyen vevőmagasságnál van az első maximum adott $r$ távolságban? (képlet, jel: r, méterben)',
        hints: ['$\\dfrac{2\\pi h_Th_{\\max}}{\\lambda r}=\\dfrac{\\pi}{2}\\Rightarrow h_{\\max}=\\dfrac{\\lambda r}{4h_T}$.', '$h_{\\max}=\\dfrac{(1/3)\\,r}{4\\cdot50}$.'],
        expected: { kind: 'formula', expr: 'r/600', vars: { r: [1000, 50000] } },
        mistakes: [{ when: { kind: 'formula', expr: 'r/300', vars: { r: [1000, 50000] } }, msg: 'Ez a minimum (argumentum $\\pi$) magassága. A maximumhoz $\\pi/2$, vagyis $\\lambda r/(4h_T)$ kell.' }],
        explain: `**Képlet:** $h_{\\max}=\\dfrac{\\lambda r}{4h_T}$

**Behelyettesítés:** $\\lambda\\mapsto1/3\\ \\mathrm{m}$, $h_T\\mapsto50\\ \\mathrm{m}$

**Számolva:** $h_{\\max}=\\dfrac{r}{600}$ (méterben)`,
      },
      {
        id: 'hmin',
        prompt: 'b) Milyen vevőmagasságnál van a föld feletti első minimum? (képlet, jel: r)',
        hints: ['$\\dfrac{2\\pi h_Th_{\\min}}{\\lambda r}=\\pi$.', '$h_{\\min}=\\dfrac{\\lambda r}{2h_T}$.'],
        expected: { kind: 'formula', expr: 'r/300', vars: { r: [1000, 50000] } },
        mistakes: [{ when: { kind: 'formula', expr: 'r/600', vars: { r: [1000, 50000] } }, msg: 'Ez a maximum magassága. A minimum kétszer olyan magasan van: $\\lambda r/(2h_T)$.' }],
        explain: `**Képlet:** $h_{\\min}=\\dfrac{\\lambda r}{2h_T}$

**Számolva:** $h_{\\min}=\\dfrac{r}{300}$ (méterben). (A talajszinten, $h_R=0$-nál is minimum van, de a föld feletti első a kérdés.)`,
      },
      {
        id: 'asz',
        prompt: 'c) Írd fel a szakaszcsillapítást a zónán kívül! Jelek: r (méterben), G_T (dB-ben)',
        hints: [
          '$a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_R-G_T$.',
          '$20\\lg\\dfrac{r^2}{100}=40\\lg r-40$. Az lg-t írhatod `lg(r)` alakban.',
        ],
        expected: { kind: 'formula', expr: '40*log10(r) - 43 - G_T', vars: { r: [2000, 50000], G_T: [0, 20] } },
        mistakes: [
          { when: { kind: 'formula', expr: '40*log10(r) - 40 - G_T', vars: { r: [2000, 50000], G_T: [0, 20] } }, msg: 'Kimaradt a vevőantenna 3 dB-es nyeresége.' },
          { when: { kind: 'formula', expr: '20*log10(r) - 43 - G_T', vars: { r: [2000, 50000], G_T: [0, 20] } }, msg: 'A képletben $r^2$ áll: $20\\lg r^2=40\\lg r$.' },
          { when: { kind: 'formula', expr: '40*log10(r) - 37 - G_T', vars: { r: [2000, 50000], G_T: [0, 20] } }, msg: 'A vevő nyereségét hozzáadtad. A nyereség csökkenti a csillapítást.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=20\\lg\\dfrac{r^2}{h_Th_R}-G_R-G_T$

**Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=40\\lg r-40-3-G_T=40\\lg r-43-G_T$ dB ($r$ méterben)

Frekvenciafüggetlen, és a távolsággal 40 dB/dekád meredeken nő.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) zónahatár | 1200 m |
| b) teljesítményarány | végtelen |
| b) magasságok | $h_{\\max}=r/600$, $h_{\\min}=r/300$ (m) |
| c) szakaszcsillapítás | $40\\lg r-43-G_T$ dB |

**Csapda:** maximum $\\pi/2$-nél, minimum $\\pi$-nél: a 2-es és 4-es szorzót ne keverd össze.`,
  },

  // ------------------------------------------------------------------ 23
  {
    id: 'tk04_23',
    exam: 'TK 4.23',
    topic: 'tk04',
    title: 'Kétutas terjedés kábellel',
    statement: 'Milyen magasan kell elhelyezni a vevőantennát, ha a terjedés kétutas, és az antenna levezető kábelének csillapítása 0,2 dB/m? Az adóantenna magassága 20 m, a szakasztávolság 5 km, az üzemi frekvencia 450 MHz.',
    source: 'Tankönyv 4. fejezet, 23. feladat · TMIT gyakorlatanyag P.2.4',
    start: `Két ellentétes hatás: magasabban jobb a kétutas interferencia (a szinusz nő), de hosszabb a kábel (a csillapítás nő). A kettő **szorzatának** maximumát keressük.

1. Írd fel a vett feszültséget: kábeltényező × szinuszos tag.
2. Számold ki a segédmennyiséget, $a=2h_T/(r\\lambda)$.
3. Szorzat helyett a logaritmusát deriváld (a maximum helye ugyanaz), és tedd nullává.
4. A végén vesd össze a kábel nélküli optimummal (a szinusz első csúcsa).`,
    steps: [
      {
        id: 'modell',
        prompt: 'Melyik a vett feszültség helyes modellje ($\\alpha$ dB/m, $h_R$ a kábelhossz is)?',
        hints: ['A dB-ben megadott csillapítás feszültségarányra húszas osztóval megy vissza.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$U_v=U_0\\,10^{-\\alpha h_R/20}\\,|\\sin(\\pi a h_R)|$', correct: true },
            { text: '$U_v=U_0\\,10^{-\\alpha h_R/10}\\,|\\sin(\\pi a h_R)|$', why: 'A tízes osztó teljesítményre való. Feszültségnél $10^{-\\mathrm{dB}/20}$.' },
            { text: '$U_v=U_0\\,(|\\sin(\\pi a h_R)|-\\alpha h_R)$', why: 'A két hatás szorzódik, nem kivonódik: a kábel a már vett jelet csillapítja.' },
            { text: '$U_v=U_0\\,10^{-\\alpha h_R/20}\\,|\\sin(2\\pi a h_R)|$', why: 'Az $a=2h_T/(r\\lambda)$ jelöléssel a szinusz argumentuma $2\\pi h_Th_R/(\\lambda r)=\\pi a h_R$.' },
          ],
        },
        explain: 'A kábel feszültségszorzója $10^{-\\alpha h_R/20}$, a kétutas tag $|\\sin(2\\pi h_Th_R/\\lambda r)|=|\\sin(\\pi a h_R)|$, ahol $a=2h_T/(r\\lambda)$. A kettő szorzódik.',
      },
      {
        id: 'a',
        prompt: 'Mekkora a segédmennyiség, $a=\\dfrac{2h_T}{r\\lambda}$?',
        hints: ['$\\lambda=c/f=2/3$ m.', '$a=\\dfrac{2\\cdot20}{5000\\cdot2/3}$ 1/m.'],
        expected: { kind: 'number', value: 0.012, unit: '1/m', tol: 0.005 },
        placeholder: '1/m',
        mistakes: [{ when: { kind: 'number', value: 0.006, unit: '1/m' }, msg: 'Kimaradt a 2-es szorzó: $a=2h_T/(r\\lambda)$.' }],
        explain: `**Képlet:** $a=\\dfrac{2h_T}{r\\lambda}$

**Behelyettesítés:** $h_T\\mapsto20\\ \\mathrm{m}$, $r\\mapsto5000\\ \\mathrm{m}$, $\\lambda\\mapsto2/3\\ \\mathrm{m}$

**Számolva:** $a=40/3333=0{,}012\\ \\mathrm{1/m}$`,
      },
      {
        id: 'derivalt',
        prompt: 'A logaritmus deriváltját nullává téve melyik kifejezés adja az optimális magasságot?',
        hints: [
          '$\\Lambda=\\ln\\dfrac{U_v}{U_0}=-\\dfrac{\\alpha h_R}{8{,}686}+\\ln\\sin(\\pi a h_R)$, ahol $8{,}686=20/\\ln10$.',
          '$\\Lambda\'=-\\dfrac{\\alpha}{8{,}686}+\\pi a\\operatorname{ctg}(\\pi a h_R)=0$.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '$h_R=\\dfrac{1}{\\pi a}\\operatorname{arctg}\\dfrac{8{,}686\\pi a}{\\alpha}$', correct: true },
            { text: '$h_R=\\dfrac{1}{2\\alpha}\\operatorname{arctg}\\dfrac{8{,}686\\pi a}{\\alpha}$', why: 'A jegyzet végképletében ez áll, de hibás: a $\\operatorname{ctg}$ belső tényezője $\\pi a$, ezért $1/(\\pi a)$ kell. Csak így jön ki a jegyzet saját 27,12 m-e is.' },
            { text: '$h_R=\\dfrac{1}{\\pi a}\\operatorname{arctg}\\dfrac{20\\pi a}{\\alpha}$', why: 'A dB → természetes logaritmus váltás szorzója $20/\\ln10=8{,}686$, nem 20.' },
            { text: '$h_R=\\dfrac{1}{2a}$', why: 'Ez a kábel nélküli optimum (a szinusz első csúcsa). A kábel miatt ennél lejjebb van a legjobb pont.' },
          ],
        },
        explain: '$\\pi a\\operatorname{ctg}(\\pi a h_R)=\\dfrac{\\alpha}{8{,}686}\\Rightarrow\\operatorname{tg}(\\pi a h_R)=\\dfrac{8{,}686\\pi a}{\\alpha}\\Rightarrow h_R=\\dfrac{1}{\\pi a}\\operatorname{arctg}\\dfrac{8{,}686\\pi a}{\\alpha}$',
      },
      {
        id: 'arg',
        prompt: 'Mekkora az arkusz tangens argumentuma, $\\dfrac{8{,}686\\pi a}{\\alpha}$?',
        hints: ['$\\dfrac{8{,}686\\cdot\\pi\\cdot0{,}012}{0{,}2}$.'],
        expected: { kind: 'number', value: 1.637, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 3.770, unit: '' }, msg: '20-szal számoltál 8,686 helyett. A természetes logaritmusra váltásnál $20/\\ln10=8{,}686$ a szorzó.' }],
        explain: `**Behelyettesítés:** $a\\mapsto0{,}012\\ \\mathrm{1/m}$, $\\alpha\\mapsto0{,}2\\ \\mathrm{dB/m}$

**Számolva:** $\\dfrac{8{,}686\\cdot0{,}0377}{0{,}2}=1{,}637$`,
      },
      {
        id: 'hr',
        prompt: 'Mekkora az optimális vevőantenna-magasság?',
        hints: ['Az arkusz tangenst **radiánban** számold.', '$h_R=\\dfrac{\\operatorname{arctg}1{,}637}{\\pi\\cdot0{,}012}=\\dfrac{1{,}0225}{0{,}0377}$ m.'],
        expected: { kind: 'number', value: 27.12, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [
          { when: { kind: 'number', value: 41.67, unit: 'm' }, msg: 'Ez a kábel nélküli optimum ($1/(2a)$). A kábel csillapítása miatt lejjebb van a legjobb pont.' },
          { when: { kind: 'number', value: 1554, unit: 'm' }, msg: 'Az arkusz tangenst fokban vetted (58,6°). Radiánban kell: 1,0225.' },
        ],
        explain: `**Képlet:** $h_R=\\dfrac{1}{\\pi a}\\operatorname{arctg}\\dfrac{8{,}686\\pi a}{\\alpha}$

**Behelyettesítés:** $a\\mapsto0{,}012\\ \\mathrm{1/m}$, $\\alpha\\mapsto0{,}2\\ \\mathrm{dB/m}$

**Számolva:** $h_R=1{,}0225/0{,}0377=27{,}12\\ \\mathrm{m}$`,
      },
      {
        id: 'nyereseg',
        prompt: 'Hány dB-lel jobb a vétel 27,12 m-en, mint a kábel nélküli optimumban (41,67 m), a kábellel együtt számolva?',
        hints: [
          'Relatív szint: $20\\lg\\sin(\\pi a h_R)-\\alpha h_R$.',
          '27,12 m-en $-6{,}80$ dB, 41,67 m-en $0-8{,}33=-8{,}33$ dB.',
        ],
        expected: { kind: 'number', value: 1.53, unit: 'dB', tol: 0.02 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 2.91, unit: 'dB' }, msg: 'Csak a kábel csillapításának különbségét vetted ($0{,}2\\cdot14{,}55$). 27,12 m-en a szinusz sem 1, az is levon 1,38 dB-t.' }],
        explain: `**Képlet:** $L(h)=20\\lg\\sin(\\pi a h)-\\alpha h$

**Számolva:** $L(27{,}12)=-1{,}38-5{,}42=-6{,}80\\ \\mathrm{dB}$, $L(41{,}67)=0-8{,}33=-8{,}33\\ \\mathrm{dB}$

A különbség 1,5 dB a 27,12 m javára.`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $a$ | 0,012 1/m |
| optimális $h_R$ | 27,12 m |
| kábel nélküli optimum | 41,67 m |
| javulás | kb. 1,5 dB |

**Csapda:** feszültségre $10^{-\\mathrm{dB}/20}$; a dB → ln váltás szorzója 8,686; az arkusz tangens radiánban. A jegyzet végképletében $1/(2\\alpha)$ helyett $1/(\\pi a)$ a helyes.`,
  },

  // ------------------------------------------------------------------ 24
  {
    id: 'tk04_24',
    exam: 'TK 4.24',
    topic: 'tk04',
    title: 'Műholdas összeköttetések',
    statement: 'Mekkora lehet az 1,1 m átmérőjű, 12 GHz-s műholdas műsorsugárzás vételére szolgáló parabolaantenna nyeresége? Milyen pontossággal kell ezt az antennát a szinkronpályán mozgó (látszólag álló) műholdra irányítani? Mekkora lehet a műholdon elhelyezett antenna nyeresége, ha az adott műsort egy kb. 2000 km átmérőjű körön belül élő közönségnek szánjuk?',
    source: 'Tankönyv 4. fejezet, 24. feladat · TMIT gyakorlatanyag P.2.5',
    start: `Három kérdés, két képlet.

- Parabola: a hatásos felület közel a nyílás területe (az 1,1 m **átmérő**), és $G=4\\pi A_h/\\lambda^2$.
- Ha az antenna egy keskeny, $\\alpha$ félnyílásszögű kúpba sugároz, a nyereség a gömbfelület és a kúp által kimetszett felület aránya: $G\\approx4/\\alpha^2$ (radiánban). Ebből a földi antennánál $\\alpha$, a műholdnál $G$ számolható.
- A műhold 35 786 km magasan van; a kör **sugarával** (1000 km) számolj.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a hullámhossz 12 GHz-en?',
        hints: ['$\\lambda=c/f=3\\cdot10^8/12\\cdot10^9$ m.'],
        expected: { kind: 'number', value: 0.025, unit: 'm', tol: 0.005 },
        placeholder: 'm',
        mistakes: [{ when: { kind: 'number', value: 40, unit: 'm' }, msg: 'Ez $f/c$, fordítva osztottál.' }],
        explain: `**Képlet:** $\\lambda=c/f$

**Számolva:** $\\lambda=3\\cdot10^8/(12\\cdot10^9)=0{,}025\\ \\mathrm{m}=2{,}5\\ \\mathrm{cm}$`,
      },
      {
        id: 'ah',
        prompt: 'Mekkora a parabola hatásos felülete (m²-ben, veszteség nélkül)?',
        hints: ['$A_h\\approx\\pi D^2/4$, az 1,1 m az átmérő.', '$A_h=\\pi\\cdot1{,}1^2/4$.'],
        expected: { kind: 'number', value: 0.9503, unit: 'm²', tol: 0.005 },
        placeholder: 'm²',
        mistakes: [{ when: { kind: 'number', value: 3.801, unit: 'm²' }, msg: 'Az 1,1 m-t sugárnak vetted. Az az átmérő, a sugár 0,55 m.' }],
        explain: `**Képlet:** $A_h=\\dfrac{\\pi D^2}{4}$

**Behelyettesítés:** $D\\mapsto1{,}1\\ \\mathrm{m}$

**Számolva:** $A_h=0{,}950\\ \\mathrm{m^2}$`,
      },
      {
        id: 'gr',
        prompt: 'Mekkora a földi parabola nyeresége (arányszám)?',
        hints: ['$G_R=\\dfrac{4\\pi A_h}{\\lambda^2}$.', '$G_R=\\dfrac{4\\pi\\cdot0{,}950}{0{,}025^2}$.'],
        expected: { kind: 'number', value: 19108, unit: '', tol: 0.01, alt: [20000] },
        mistakes: [
          { when: { kind: 'number', value: 1520, unit: '' }, msg: 'Kimaradt a $4\\pi$: $G=4\\pi A_h/\\lambda^2$.' },
          { when: { kind: 'number', value: 76430, unit: '' }, msg: 'A sugárnak vett 1,1 m-es felülettel számoltál. Az 1,1 m az átmérő.' },
        ],
        explain: `**Képlet:** $G_R=\\dfrac{4\\pi A_h}{\\lambda^2}$

**Behelyettesítés:** $A_h\\mapsto0{,}950\\ \\mathrm{m^2}$, $\\lambda\\mapsto0{,}025\\ \\mathrm{m}$

**Számolva:** $G_R=11{,}94/6{,}25\\cdot10^{-4}=19\\,100$ (a jegyzet kerekítve $2\\cdot10^4$)`,
      },
      {
        id: 'gr_db',
        prompt: 'Mennyi ez dB-ben?',
        hints: ['Nyereség = teljesítményarány: $10\\lg G$.'],
        expected: { kind: 'number', value: 42.81, unit: 'dB', tol: 0.005 },
        placeholder: 'dB',
        mistakes: [{ when: { kind: 'number', value: 85.62, unit: 'dB' }, msg: 'Teljesítményarányra $10\\lg$ kell, nem $20\\lg$.' }],
        explain: `**Képlet:** $G_R^\\mathrm{dB}=10\\lg G_R$

**Számolva:** $10\\lg19\\,100=42{,}8\\ \\mathrm{dB}\\approx43$ dB`,
      },
      {
        id: 'gkup',
        prompt: 'Mi a kapcsolat a nyereség és a sugárzási kúp $\\alpha$ félnyílásszöge között (kis szögre)?',
        hints: ['A teljes gömbfelület ($4\\pi r^2$) és a kúp által kimetszett kör ($\\pi r^2\\sin^2\\alpha$) aránya.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$G\\approx\\dfrac{4}{\\alpha^2}$', correct: true },
            { text: '$G\\approx\\dfrac{4\\pi}{\\alpha^2}$', why: 'A kör területe $\\pi r^2\\alpha^2$, a $\\pi$ kiesik: $4\\pi r^2/(\\pi r^2\\alpha^2)=4/\\alpha^2$.' },
            { text: '$G\\approx\\dfrac{1}{\\alpha^2}$', why: 'A gömbfelület $4\\pi r^2$, a kör $\\pi r^2\\alpha^2$: a hányadosban 4 marad.' },
            { text: '$G\\approx\\dfrac{2}{\\alpha}$', why: 'A nyereség felületarány, ezért a szög **négyzetével** fordítottan arányos.' },
          ],
        },
        explain: '$G=\\dfrac{4\\pi r^2}{\\pi r^2\\sin^2\\alpha}\\approx\\dfrac{4}{\\alpha^2}$, ebből $\\alpha=2/\\sqrt G$ (radiánban).',
      },
      {
        id: 'alfa',
        prompt: 'Milyen pontosan kell a földi antennát irányítani (félnyílásszög, fokban)?',
        hints: ['$\\alpha_R=2/\\sqrt{G_R}$ radiánban.', '$\\alpha_R=\\dfrac{2}{\\sqrt{19\\,100}}\\cdot\\dfrac{180°}{\\pi}$.'],
        expected: { kind: 'number', value: 0.829, unit: 'fok', tol: 0.03 },
        placeholder: 'fok',
        mistakes: [
          { when: { kind: 'number', value: 0.01447, unit: 'fok' }, msg: 'Ez az érték radiánban van (0,0145 rad). Válts fokra ($\\cdot180/\\pi$), vagy írd mögé: rad.' },
          { when: { kind: 'number', value: 1.658, unit: 'fok' }, msg: 'Ez a teljes nyílásszög. A $G\\approx4/\\alpha^2$ képletben $\\alpha$ a **fél** nyílásszög.' },
        ],
        explain: `**Képlet:** $\\alpha_R=\\dfrac{2}{\\sqrt{G_R}}$

**Behelyettesítés:** $G_R\\mapsto19\\,100$

**Számolva:** $\\alpha_R=0{,}01447\\ \\mathrm{rad}=0{,}83°$ (a kerekített $2\\cdot10^4$-nel 0,81°)`,
      },
      {
        id: 'sin',
        prompt: 'Mekkora a műhold sugárzási kúpjának félnyílásszöge (szinusza), ha a kör 2000 km átmérőjű és a műhold 35 786 km magasan van?',
        hints: ['A félnyílásszöghöz a kör **sugara** kell.', '$\\sin\\alpha=1000/35\\,786$.'],
        expected: { kind: 'number', value: 0.02794, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.05589, unit: '' }, msg: 'Az átmérővel (2000 km) számoltál. A félnyílásszöghöz a sugár (1000 km) kell.' }],
        explain: `**Képlet:** $\\sin\\alpha=\\dfrac{R_f}{H_g}$

**Behelyettesítés:** $R_f\\mapsto1000\\ \\mathrm{km}$, $H_g\\mapsto35\\,786\\ \\mathrm{km}$

**Számolva:** $\\sin\\alpha=0{,}02794$ (a kör az Egyenlítő környékén van, a vetítést elhanyagoljuk)`,
      },
      {
        id: 'gt',
        prompt: 'Mekkora lehet a műhold antennájának nyeresége (arányszám)?',
        hints: ['$G_T=4/\\alpha^2$.', '$G_T=4/0{,}02794^2$.'],
        expected: { kind: 'number', value: 5123, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1281, unit: '' }, msg: 'Az átmérővel számolt szöggel dolgoztál. A sugár kell, akkor négyszer ekkora a nyereség.' },
          { when: { kind: 'number', value: 16094, unit: '' }, msg: '$4\\pi/\\alpha^2$-tel számoltál. A $\\pi$ kiesik: $G=4/\\alpha^2$.' },
        ],
        explain: `**Képlet:** $G_T=\\dfrac{4}{\\alpha^2}$

**Behelyettesítés:** $\\alpha\\mapsto0{,}02794$

**Számolva:** $G_T\\approx5120=37{,}1\\ \\mathrm{dB}$`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $\\lambda$ | 2,5 cm |
| $G_R$ | $\\approx19\\,100\\approx43$ dB |
| $\\alpha_R$ | $\\approx0{,}8°$ |
| $G_T$ | $\\approx5120=37{,}1$ dB |

**Csapda:** az átmérőből sugár kell (parabolánál is, a besugárzott körnél is); a szög radiánban jön ki, és a fél nyílásszög.`,
  },

  // ------------------------------------------------------------------ 25
  {
    id: 'tk04_25',
    exam: 'TK 4.25',
    topic: 'tk04',
    title: 'Radar',
    statement: 'Adott egy nagy-hatótávolságú távolfelderítő radar. Mekkora lehet a céltárgy úgynevezett hatásos felülete (mekkora felületről reflektálódik a radar által kibocsátott jel a radar felé), ha ismert, hogy a kibocsátott impulzus teljesítménye 360 kW; a radar antennájának nyeresége 34,38 dB, hatásos felülete pedig 25 m²; a felderített céltárgy távolsága a radartól 112 km; a céltárgyról visszaérkező vételi jelteljesítmény 1 pW?',
    source: 'Tankönyv 4. fejezet, 25. feladat · TMIT gyakorlatanyag P.2.6',
    start: `A jel kétszer teszi meg az utat.

1. **Odaút:** a radar $P_TG_T$-t sugároz, a célnál ez $4\\pi r^2$ felületen oszlik el: $S$ teljesítménysűrűség.
2. **Céltárgy:** $S\\sigma$ teljesítményt fog fel, és izotróp módon visszasugározza.
3. **Visszaút:** ez újra $4\\pi r^2$-en oszlik el, a radar $A_h$ felületnyit lát belőle.

Írd fel $P_R$-t, rendezd $\\sigma$-ra, és mindent SI-ben helyettesíts be (a nyereséget arányszámként).`,
    steps: [
      {
        id: 'g',
        prompt: 'Mekkora a radarantenna nyeresége arányszámként?',
        hints: ['Nyereség = teljesítményarány: $G=10^{G_\\mathrm{dB}/10}$.', '$10^{3{,}438}$.'],
        expected: { kind: 'number', value: 2742, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 52.36, unit: '' }, msg: 'Húszas osztót használtál. Teljesítménynyereségnél $10^{\\mathrm{dB}/10}$.' }],
        explain: `**Képlet:** $G_T=10^{G_T^\\mathrm{dB}/10}$

**Számolva:** $G_T=10^{34{,}38/10}=2742$`,
      },
      {
        id: 's',
        prompt: 'Mekkora a teljesítménysűrűség a célnál (W/m²-ben)?',
        hints: ['$S=\\dfrac{P_TG_T}{4\\pi r^2}$.', '$S=\\dfrac{360\\cdot10^3\\cdot2742}{4\\pi(112\\cdot10^3)^2}$.'],
        expected: { kind: 'number', value: 6.261e-3, unit: 'W/m²', tol: 0.01 },
        placeholder: 'W/m²',
        mistakes: [{ when: { kind: 'number', value: 2.284e-6, unit: 'W/m²' }, msg: 'Kimaradt az antennanyereség. A radar irányított antennával sugároz: $P_TG_T$.' }],
        explain: `**Képlet:** $S=\\dfrac{P_TG_T}{4\\pi r^2}$

**Behelyettesítés:** $P_T\\mapsto3{,}6\\cdot10^5\\ \\mathrm{W}$, $G_T\\mapsto2742$, $r\\mapsto1{,}12\\cdot10^5\\ \\mathrm{m}$

**Számolva:** $S=9{,}87\\cdot10^8/1{,}576\\cdot10^{11}=6{,}26\\cdot10^{-3}\\ \\mathrm{W/m^2}$`,
      },
      {
        id: 'tavolsag',
        prompt: 'Hogyan függ a visszaérkező teljesítmény a távolságtól?',
        hints: ['Mindkét úton $4\\pi r^2$ felületen oszlik el a teljesítmény.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$1/r^4$ szerint', correct: true },
            { text: '$1/r^2$ szerint', why: 'Ez egyirányú összeköttetésre igaz. A radarjel oda és vissza is megteszi az utat, mindkétszer $1/r^2$.' },
            { text: '$1/r^3$ szerint', why: 'A két út mindegyike $1/r^2$-es tényezőt ad, ezek szorzata $1/r^4$.' },
            { text: '$1/r$ szerint', why: 'A teljesítménysűrűség a gömbfelülettel ($r^2$) csökken, és ez kétszer történik meg.' },
          ],
        },
        explain: '$P_R=\\dfrac{P_TG_T}{4\\pi r^2}\\cdot\\sigma\\cdot\\dfrac{A_h}{4\\pi r^2}$: odaút, céltárgy, visszaút. A vett teljesítmény $1/r^4$ szerint csökken.',
      },
      {
        id: 'sigma_kepl',
        prompt: 'Rendezd a radaregyenletet $\\sigma$-ra! Jelek: P_R, P_T, G, A_h, r',
        hints: ['$P_R=\\dfrac{P_TG}{4\\pi r^2}\\cdot\\sigma\\cdot\\dfrac{A_h}{4\\pi r^2}$.'],
        expected: { kind: 'formula', expr: 'P_R*(4*pi*r^2)^2/(P_T*G*A_h)', vars: { P_R: [1e-13, 1e-11], r: [1e4, 2e5], P_T: [1e4, 1e6], G: [100, 1e4], A_h: [1, 50] } },
        mistakes: [{ when: { kind: 'formula', expr: 'P_R*4*pi*r^2/(P_T*G*A_h)', vars: { P_R: [1e-13, 1e-11], r: [1e4, 2e5], P_T: [1e4, 1e6], G: [100, 1e4], A_h: [1, 50] } }, msg: 'Csak az egyik utat vetted. Oda és vissza is $4\\pi r^2$-en oszlik el: $(4\\pi r^2)^2$ kell.' }],
        explain: '$\\sigma=\\dfrac{P_R(4\\pi r^2)^2}{P_TG_TA_h}$',
      },
      {
        id: 'sigma',
        prompt: 'Mekkora a céltárgy hatásos felülete (radarkeresztmetszete), m²-ben?',
        hints: [
          'Minden SI-ben: $r=112\\cdot10^3$ m, $P_R=10^{-12}$ W, $P_T=360\\cdot10^3$ W.',
          '$\\sigma=\\dfrac{10^{-12}(4\\pi(112\\cdot10^3)^2)^2}{360\\cdot10^3\\cdot2742\\cdot25}$.',
        ],
        expected: { kind: 'number', value: 1.007, unit: 'm²', tol: 0.01 },
        placeholder: 'm²',
        mistakes: [
          { when: { kind: 'number', value: 80.3, unit: 'm²' }, msg: 'A nyereséget dB-ben (34,38) írtad be. Arányszám kell: 2742.' },
          { when: { kind: 'number', value: 6.389e-12, unit: 'm²' }, msg: 'Csak egy $4\\pi r^2$-tel osztottál. Oda és vissza is szétterül a teljesítmény: $(4\\pi r^2)^2$.' },
        ],
        explain: `**Képlet:** $\\sigma=\\dfrac{P_R(4\\pi r^2)^2}{P_TG_TA_h}$

**Behelyettesítés:** $P_R\\mapsto10^{-12}\\ \\mathrm{W}$, $r\\mapsto1{,}12\\cdot10^5\\ \\mathrm{m}$, $P_T\\mapsto3{,}6\\cdot10^5\\ \\mathrm{W}$, $G_T\\mapsto2742$, $A_h\\mapsto25\\ \\mathrm{m^2}$

**Számolva:** $\\sigma=2{,}485\\cdot10^{10}/2{,}468\\cdot10^{10}=1{,}007\\ \\mathrm{m^2}\\approx1\\ \\mathrm{m^2}$`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $G_T$ | 2742 |
| $S$ a célnál | $6{,}26\\cdot10^{-3}$ W/m² |
| $\\sigma$ | $\\approx1$ m² |

**Csapda:** a jel kétszer teszi meg az utat ($1/r^4$), a nyereség arányszámként kell, és minden SI-ben (km → m, kW → W, pW → W).`,
  },
]
