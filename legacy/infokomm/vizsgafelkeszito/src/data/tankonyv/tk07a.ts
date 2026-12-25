import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema07.tex, 1–10. feladat.
// Kihagyva (az elővizsgák közt ugyanazokkal a számokkal szerepel):
//   1. feladat (BPSK jelalak a 10110 bitsorra) = f04_digmod.ts, 2020/7
//   6. feladat (három 8-QAM konstelláció) = f04_digmod.ts, 2014/6

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2.
  {
    id: 'tk07_02',
    exam: 'TK 7.2',
    topic: 'tk07',
    title: 'FSK/MSK: 22,2 és 24,2 kHz',
    statement: `Bináris FSK, illetve MSK, a jelzőfrekvenciák $f_1=22\\,200$ Hz és $f_2=24\\,200$ Hz.

- a) Mekkora a frekvencialöket?
- b) Mekkora a vivőfrekvencia (indoklással)?
- c) MSK esetén mekkora a bitsebesség?
- d) Miért előnyösebb az MSK az egyszerű FSK-nál? Hol használnak GMSK-t?`,
    source: 'Tankönyv 7. fejezet, 2. feladat · ALL-IN 12., 27–28., 52. o. (ai2020_06_02_Q3, ai2016_06_07_4, ai2014_12_15_1)',
    start: `Rajzolj egy frekvenciatengelyt a két jelzőfrekvenciával! Az FSK két frekvenciája **szimmetrikusan** áll a vivő körül:

- a vivő a kettő **átlaga**, a löket a vivőtől mért eltérés, vagyis a két frekvencia távolságának **fele**;
- c) az „MSK” szó köti össze a löketet és a bitidőt: $f_DT=1/4$, ebből jön a bitsebesség;
- d) gondold végig, mi történik a fázissal a bithatáron, és milyen közel lehet a két frekvencia egymáshoz.

Sorrend: löket → vivő → MSK-feltétel → bitsebesség → indoklás.`,
    steps: [
      {
        id: 'loket',
        prompt: 'a) Mekkora a frekvencialöket $f_D$?',
        hints: [
          'A löket a vivőtől mért eltérés, nem a két frekvencia teljes távolsága.',
          '$f_D=\\dfrac{|f_2-f_1|}{2}$',
          '$f_D=\\dfrac{24{,}2-22{,}2}{2}\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 1, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'Ez a két jelzőfrekvencia **teljes** távolsága. A löket a vivőtől mért eltérés, ennek a **fele**.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{|f_2-f_1|}{2}$

**Behelyettesítés:** $f_2\\mapsto24{,}2\\ \\mathrm{kHz}$, $f_1\\mapsto22{,}2\\ \\mathrm{kHz}$

**Számolva:** $f_D=\\dfrac{2\\ \\mathrm{kHz}}{2}=1\\ \\mathrm{kHz}$

A két jelzőfrekvencia a vivőtől $\\pm1$ kHz-re van.`,
      },
      {
        id: 'vivo',
        prompt: 'b) Mekkora a vivőfrekvencia $F$?',
        hints: [
          'A vivő a két jelzőfrekvencia között **félúton** van.',
          '$F=\\dfrac{f_1+f_2}{2}$',
        ],
        expected: { kind: 'number', value: 23.2, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 46.4, unit: 'kHz' }, msg: 'Ez a két frekvencia **összege**. A vivő az átlaguk: még osztani kell 2-vel.' },
        ],
        explain: `**Képlet:** $F=\\dfrac{f_1+f_2}{2}$

**Behelyettesítés:** $f_1\\mapsto22{,}2\\ \\mathrm{kHz}$, $f_2\\mapsto24{,}2\\ \\mathrm{kHz}$

**Számolva:** $F=\\dfrac{46{,}4}{2}=23{,}2\\ \\mathrm{kHz}$

Indoklás: FSK-nál $f_{1,2}=F\\pm f_D$, a két jelzőfrekvencia szimmetrikus a vivőre, tehát a vivő a számtani közepük.`,
      },
      {
        id: 'msk_felt',
        prompt: 'c) Mi az MSK-feltétel a löket és a bitidő között?',
        hints: ['MSK-nál egy bit alatt a két jel fáziskülönbsége éppen $\\pi$-vel nő; a két frekvencia távolsága $2f_D$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$f_DT=1/4$', correct: true },
            { text: '$f_DT=1/2$', why: 'Ekkor a két frekvencia távolsága $1/T$, a fáziskülönbség bitenként $2\\pi$: ez is ortogonális, de nem a **minimális** távolság. Az MSK a fele ekkora távolsággal dolgozik.' },
            { text: '$f_DT=1$', why: 'Ez négyszer akkora löket, mint az MSK-é. Az MSK lényege éppen a lehető legkisebb (még ortogonális) frekvenciatávolság.' },
            { text: '$f_D=F/4$', why: 'Az MSK-feltétel a löketet a **bitidőhöz** köti, nem a vivőfrekvenciához.' },
          ],
        },
        explain: 'MSK: $2f_D=\\dfrac{1}{2T}$, azaz $f_DT=\\dfrac14$. Egy bitidő alatt a két jel fáziskülönbsége $2\\pi\\cdot2f_D\\cdot T=\\pi$: ez a legkisebb távolság, amellyel a két jel még ortogonális.',
      },
      {
        id: 'bitseb',
        prompt: 'c) MSK esetén mekkora a bitsebesség $1/T$?',
        hints: [
          'Az MSK-feltételből fejezd ki $T$-t: $T=\\dfrac{1}{4f_D}$.',
          '$\\dfrac1T=4f_D=4\\cdot1\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 4, unit: 'kbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'Ez $2f_D$, vagyis a két frekvencia távolsága. MSK-nál ez a bitsebesség **fele**: $f_2-f_1=\\frac{1}{2T}$, tehát $\\frac1T=4f_D$.' },
          { when: { kind: 'number', value: 1, unit: 'kbit/s' }, msg: 'A bitsebesség nem egyenlő a lökettel. MSK-nál $f_DT=1/4$, tehát $\\frac1T=4f_D$.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=4f_D$ (MSK)

**Behelyettesítés:** $f_D\\mapsto1\\ \\mathrm{kHz}$

**Számolva:** $T=0{,}25\\ \\mathrm{ms}$, $\\dfrac1T=4\\ \\mathrm{kbit/s}$

Ellenőrzés: $f_2-f_1=2\\ \\mathrm{kHz}=\\frac{1}{2T}$ ✓.`,
      },
      {
        id: 'miert',
        prompt: 'd) Miért előnyösebb az MSK az egyszerű FSK-nál?',
        hints: ['Gondolj a fázisra a bithatáron és a spektrum szélességére.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Folytonos fázis, minimális (még ortogonális) frekvenciaköz: keskeny spektrum.', correct: true },
            { text: 'Nagyobb a löket, ezért a zajtűrése jobb, mint az FSK-é.', why: 'Épp ellenkezőleg: az MSK a **legkisebb** még ortogonális löketet használja. Az előnye a keskeny, gyorsan lecsengő spektrum.' },
            { text: 'Bitenként két bitet visz át, ezért kétszer gyorsabb.', why: 'Az MSK bináris moduláció, szimbólumonként egy bitet visz. Az előnye a spektrumhatékonyság és a folytonos fázis.' },
            { text: 'Változó a burkolója, így amplitúdóban is hordoz információt.', why: 'Az MSK burkolója **állandó**, ez éppen előny (nemlineáris erősítő is használható). Amplitúdóban nem hordoz információt.' },
          ],
        },
        explain: 'Az MSK fázisa a bithatáron folytonos (nincs ugrás), a két frekvencia távolsága a minimális $1/(2T)$, így a spektrum kompakt és gyorsan lecseng, a burkoló állandó.',
      },
      {
        id: 'gmsk',
        prompt: 'd) Melyik elterjedt mobilrendszer modulációja a GMSK (Gauss-szűrővel előszűrt MSK)?',
        hints: ['A 2G-s, európai eredetű cellás rendszer.'],
        expected: { kind: 'term', accept: ['GSM', '2G', 'GSM-rendszer', 'GSM-hálózat'] },
        explain: 'A **GSM** GMSK-t használ: a bitjelet Gauss-szűrővel simítják az MSK-modulátor előtt, így a spektrum még keskenyebb.',
      },
    ],
    summary: `| kérdés | képlet | érték |
|---|---|---|
| a) löket | $|f_2-f_1|/2$ | 1 kHz |
| b) vivő | $(f_1+f_2)/2$ | 23,2 kHz |
| c) bitsebesség (MSK) | $4f_D$ | 4 kbit/s |
| d) GMSK | | GSM |

**Csapda:** a löket a különbség **fele**; MSK-nál a két frekvencia távolsága a bitsebesség fele, nem egyenlő vele.`,
  },
  // ------------------------------------------------------------------ 3.
  {
    id: 'tk07_03',
    exam: 'TK 7.3',
    topic: 'tk07',
    title: 'FSK 150 kHz-en, 50 kHz-es lökettel, majd MSK',
    statement: `FSK-modulációnál a vivőfrekvencia $F=150$ kHz és a frekvencialöket $f_D=50$ kHz. A jelzési idő 20 µs, a modulált jel amplitúdója 2 V.

- a) $f_0$, $f_1$ = ? Rajzolja fel a modulált jelet a „0110” bitfolyamra!
- b) Mekkora a sávszélesség?
- c) Mit kell változtatni, hogy MSK legyen belőle?
- d) Rajzolja fel az MSK jelet is!

*(A rajz helyett a lépésekben azt kérdezzük, hány vivőperiódus fér egy bitbe.)*`,
    source: 'Tankönyv 7. fejezet, 3. feladat · ALL-IN 36–39. o. (ai2015_12_16_4b)',
    start: `Rajzold fel a frekvenciatengelyt: középen a vivő, tőle **löketnyire** fölötte és alatta a két jelzőfrekvencia.

- a) A két frekvencia $F\\pm f_D$. A rajzhoz azt kell tudni, hány periódus fér egy bitidőbe: $f\\cdot T$.
- b) Carson-jellegű becslés: $B\\approx2(f_D+f_m)$, ahol $f_m$ a **moduláló bitjel** alapharmonikusa (nem a vivő!).
- c) A bitidőt megtartva a löketet kell az MSK-feltételhez ($f_DT=1/4$) igazítani, majd újra kiszámolni a két frekvenciát.`,
    steps: [
      {
        id: 'f_fel',
        prompt: 'a) Mekkora a két jelzőfrekvencia közül a **nagyobbik**?',
        hints: ['A jelzőfrekvenciák a vivőtől löketnyire vannak: $F\\pm f_D$.', '$150+50$ kHz'],
        expected: { kind: 'number', value: 200, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 175, unit: 'kHz' }, msg: 'A löket a vivőtől mért **teljes** eltérés, nem a két frekvencia távolságának fele: $F+f_D=150+50$.' },
        ],
        explain: `**Képlet:** $f=F+f_D$

**Behelyettesítés:** $F\\mapsto150\\ \\mathrm{kHz}$, $f_D\\mapsto50\\ \\mathrm{kHz}$

**Számolva:** $200\\ \\mathrm{kHz}$

A kisebbik ugyanígy $150-50=100\\ \\mathrm{kHz}$ (a tankönyv rajzán 0 → 200 kHz, 1 → 100 kHz).`,
      },
      {
        id: 'f_le',
        prompt: 'a) Mekkora a **kisebbik** jelzőfrekvencia?',
        hints: ['$F-f_D$'],
        expected: { kind: 'number', value: 100, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 125, unit: 'kHz' }, msg: 'A löket felét vontad le. A jelzőfrekvencia $F-f_D=150-50$.' },
        ],
        explain: '**Képlet:** $f=F-f_D$. **Behelyettesítés:** $150\\ \\mathrm{kHz}-50\\ \\mathrm{kHz}$. **Számolva:** $100\\ \\mathrm{kHz}$. A két frekvencia távolsága $2f_D=100$ kHz.',
      },
      {
        id: 'periodus',
        prompt: 'a) A rajzhoz: hány periódus fér egy bitidőbe a 200 kHz-es frekvencián?',
        hints: ['Periódusszám = $f\\cdot T$.', '$200\\ \\mathrm{kHz}\\cdot20\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.25, unit: '' }, msg: 'Fordítva osztottál: ez $T_f/T$. A periódusok száma $f\\cdot T=200\\cdot10^3\\cdot20\\cdot10^{-6}$.' },
        ],
        explain: `**Képlet:** $n=f\\cdot T$

**Behelyettesítés:** $f\\mapsto200\\ \\mathrm{kHz}$, $T\\mapsto20\\ \\mathrm{\\mu s}$

**Számolva:** $n=4$ (a 100 kHz-esen 2)

Egész számú periódus fér egy bitbe, ezért a bithatáron a jel folytonos.`,
      },
      {
        id: 'carson',
        prompt: 'b) Melyik becslés adja a sávszélességet?',
        hints: ['Carson-jellegű becslés: kétszer (löket + moduláló frekvencia). Mi itt a moduláló jel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B\\approx2\\left(f_D+\\frac{1}{2T}\\right)$', correct: true },
            { text: '$B\\approx2(F+f_D)$', why: 'A Carson-képletbe a **moduláló** frekvencia kell, nem a vivő. (A gyűjtemény ezzel 400 kHz-et kapott, hibásan.)' },
            { text: '$B\\approx2f_D$', why: 'Ez csak a két jelzőfrekvencia távolsága; kimaradt a moduláló bitjel saját sávja.' },
            { text: '$B\\approx f_1-f_0+F$', why: 'A vivőfrekvencia nem kerül a sávszélességbe: az csak eltolja a spektrumot.' },
          ],
        },
        explain: 'Carson-jellegű becslés: $B\\approx2(f_D+f_m)$, ahol a moduláló bitjel (0101… négyszög) alapharmonikusa $f_m=\\frac{1}{2T}$. A tárgy egyes megoldásai $1/T$-vel számolnak (lásd a következő lépést).',
      },
      {
        id: 'savszel',
        prompt: 'b) Mekkora a modulált jel sávszélessége?',
        hints: [
          '$\\frac{1}{2T}=\\frac{1}{40\\ \\mathrm{\\mu s}}=25\\ \\mathrm{kHz}$',
          '$B\\approx2(50+25)\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 150, unit: 'kHz', tol: 0.01, alt: [200] },
        mistakes: [
          { when: { kind: 'number', value: 400, unit: 'kHz' }, msg: 'Ez $2(F+f_D)$: a vivőt tetted a moduláló frekvencia helyére. A vivő csak eltolja a spektrumot.' },
          { when: { kind: 'number', value: 100, unit: 'kHz' }, msg: 'Ez csak $2f_D$. A moduláló bitjel sávját ($1/(2T)=25$ kHz) is hozzá kell adni a lökethez.' },
        ],
        explain: `**Képlet:** $B\\approx2\\left(f_D+\\frac{1}{2T}\\right)$

**Behelyettesítés:** $f_D\\mapsto50\\ \\mathrm{kHz}$, $\\frac{1}{2T}\\mapsto25\\ \\mathrm{kHz}$

**Számolva:** $B\\approx2\\cdot75=150\\ \\mathrm{kHz}$

Ha a moduláló frekvenciát $1/T=50$ kHz-nek veszed, $200$ kHz jön ki; ezt is elfogadjuk (a tárgy konvenciója nem egységes).`,
      },
      {
        id: 'msk_loket',
        prompt: 'c) Ha a bitidő marad 20 µs, mekkora löket kell az MSK-hoz?',
        hints: ['MSK-feltétel: $f_DT=1/4$.', '$f_D=\\dfrac{1}{4\\cdot20\\ \\mathrm{\\mu s}}$'],
        expected: { kind: 'number', value: 12.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: 'kHz' }, msg: 'Ez $\\frac{1}{2T}$, vagyis MSK-nál a két frekvencia **távolsága**. A löket ennek a fele: $\\frac{1}{4T}$.' },
          { when: { kind: 'number', value: 50, unit: 'kHz' }, msg: 'Ez a mostani löket; ezzel $f_DT=1$, nem MSK. A löketet $\\frac{1}{4T}$-re kell csökkenteni.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{1}{4T}$

**Behelyettesítés:** $T\\mapsto20\\ \\mathrm{\\mu s}$

**Számolva:** $f_D=\\dfrac{1}{80\\ \\mathrm{\\mu s}}=12{,}5\\ \\mathrm{kHz}$

A löketet 50 kHz-ről 12,5 kHz-re kell csökkenteni.`,
      },
      {
        id: 'msk_f',
        prompt: 'c) MSK-nál mekkora lesz a nagyobbik jelzőfrekvencia?',
        hints: ['$F+f_D$ az új lökettel.', '$150+12{,}5$ kHz'],
        expected: { kind: 'number', value: 162.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 175, unit: 'kHz' }, msg: 'Ez $F+\\frac{1}{2T}$. A löket MSK-nál $\\frac{1}{4T}=12{,}5$ kHz, nem 25 kHz.' },
        ],
        explain: '**Képlet:** $f=F\\pm f_D$. **Behelyettesítés:** $150\\pm12{,}5\\ \\mathrm{kHz}$. **Számolva:** $162{,}5$ és $137{,}5\\ \\mathrm{kHz}$. A két frekvencia távolsága $25\\ \\mathrm{kHz}=\\frac{1}{2T}$ ✓.',
      },
      {
        id: 'msk_per',
        prompt: 'd) Az MSK-rajzhoz: hány periódus fér egy bitbe a 162,5 kHz-es frekvencián?',
        hints: ['$n=f\\cdot T=162{,}5\\ \\mathrm{kHz}\\cdot20\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 3.25, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Ez az FSK-é (200 kHz). Az MSK-nál a frekvencia 162,5 kHz.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Nem egész szám jön ki: $162{,}5\\cdot0{,}02=3{,}25$. Ezért a fázis a bithatáron nem nullán áll, de folytonos marad.' },
        ],
        explain: `**Képlet:** $n=f\\cdot T$

**Behelyettesítés:** $f\\mapsto162{,}5\\ \\mathrm{kHz}$, $T\\mapsto0{,}02\\ \\mathrm{ms}$

**Számolva:** $n=3{,}25$ (a 137,5 kHz-esen 2,75)

A két frekvencia bitenként éppen fél periódussal ($\\pi$-vel) tér el: ez az MSK. A fázis a bithatáron folytonos marad.`,
      },
    ],
    summary: `| kérdés | érték |
|---|---|
| a) $f_0$, $f_1$ | 200 és 100 kHz (4 és 2 periódus/bit) |
| b) sávszélesség | $\\approx150$ kHz ($1/T$-vel 200 kHz) |
| c) MSK-löket | 12,5 kHz → 162,5 és 137,5 kHz |
| d) periódus/bit | 3,25 és 2,75 |

**Csapda:** a Carson-képletbe a moduláló bitjel frekvenciája megy, nem a vivő ($2(F+f_D)=400$ kHz hibás).`,
  },
  // ------------------------------------------------------------------ 4.
  {
    id: 'tk07_04',
    exam: 'TK 7.4',
    topic: 'tk07',
    title: 'OOK, BPSK, FSK egymás alatt',
    statement: `Rajzolja fel egymás alá a $d_k=\\{1,0,1,1,0\\}$ bitsorozathoz tartozó OOK, BPSK és FSK jelet! Az első kettőnél a vivőfrekvencia a jelzési sebesség, FSK-nál $f_0=1/T$, $f_1=1{,}5/T$. Mekkora az FSK frekvencialökete?

*(A rajz helyett a lépésekben a jelalakok jellemzőit kérdezzük.)*`,
    source: 'Tankönyv 7. fejezet, 4. feladat · ALL-IN 126. o. (aiD_7_9, hivatalos megoldás)',
    start: `Rajzolj öt bitidőt egymás mellé, és alá három sort (OOK, BPSK, FSK).

- **OOK:** a bit be- vagy kikapcsolja a vivőt.
- **BPSK:** a bit a vivő előjelét választja ($\\pm\\cos$); nézd meg, mely bithatárokon vált a bit.
- **FSK:** bitenként $f\\cdot T$ periódus: a 0-nál és az 1-nél más.

Végül a löket: a két frekvencia különbségének fele. Vesd össze az MSK-feltétellel!`,
    steps: [
      {
        id: 'ook',
        prompt: 'OOK: mi a jel a 0-s bitek alatt?',
        hints: ['On-Off Keying: a bit ki-be kapcsolja a vivőt.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs jel (nulla).', correct: true },
            { text: 'Ellentétes fázisú vivő ($-\\cos$).', why: 'Ez a **BPSK**. OOK-nál a 0-s bit kikapcsolja a vivőt.' },
            { text: 'Fél amplitúdójú vivő.', why: 'Ez egy kétszintű ASK lenne. Az OOK (be-ki kapcsolás) a 0-nál nullát ad.' },
            { text: 'Más frekvenciájú vivő.', why: 'Ez az **FSK**. OOK-nál csak az amplitúdó kapcsolódik ki-be.' },
          ],
        },
        explain: 'OOK: az 1-es bitnél egy vivőperiódus (mert $f_v=1/T$), a 0-s bitnél semmi. A 10110 sorozatban így három bitidőben van vivő.',
      },
      {
        id: 'bpsk_per',
        prompt: 'BPSK: hány vivőperiódus esik egy bitre?',
        hints: ['$n=f_vT$, és itt $f_v=1/T$.'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'Ez az FSK 1-es bitjéé ($f_1=1{,}5/T$). A BPSK-nál a vivő $1/T$, tehát pontosan egy periódus jut egy bitre.' },
        ],
        explain: '**Képlet:** $n=f_vT$. **Behelyettesítés:** $f_v\\mapsto1/T$. **Számolva:** $n=1$. Minden bitbe pontosan egy teljes vivőperiódus fér.',
      },
      {
        id: 'bpsk_ugras',
        prompt: 'BPSK: az 1, 0, 1, 1, 0 sorozat 4 belső bithatára közül hánynál van $180^\\circ$-os fázisugrás?',
        hints: ['Csak ott ugrik a jel, ahol a bit értéke **változik**.', 'Nézd sorban: 1→0, 0→1, 1→1, 1→0.'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Nem minden bithatáron ugrik: a 3. és 4. bit is 1, ott a jel változatlanul folytatódik.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Számold újra: 1→0 (ugrás), 0→1 (ugrás), 1→1 (nincs), 1→0 (ugrás).' },
        ],
        explain: 'Fázisugrás a $T$, $2T$ és $4T$ időpontban van (1→0, 0→1, 1→0), a $3T$-nél nincs (1→1). Összesen **3**.',
      },
      {
        id: 'fsk_per',
        prompt: 'FSK: hány periódus fér egy bitbe az 1-es bitnél?',
        hints: ['$n=f_1T$, $f_1=1{,}5/T$.'],
        expected: { kind: 'number', value: 1.5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a 0-s bité ($f_0=1/T$). Az 1-es bitnél $f_1=1{,}5/T$.' },
        ],
        explain: '**Képlet:** $n=f_1T$. **Behelyettesítés:** $f_1\\mapsto1{,}5/T$. **Számolva:** $n=1{,}5$. A 0-s bitnél 1, az 1-esnél 1,5 periódus fér egy bitbe.',
      },
      {
        id: 'fsk_fazis',
        prompt: 'FSK: mi történik a jel fázisával a bithatáron (a hivatalos megoldás rajza szerint)?',
        hints: ['Az 1-es bitnél másfél periódus telik el; a következő bit ott folytatja, ahol az előző abbahagyta.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Folytonos: a jel ott folytatódik, ahol abbamaradt.', correct: true },
            { text: 'Minden bithatáron $180^\\circ$-ot ugrik.', why: 'Fázisugrás a BPSK sajátja. A folytonos fázisú FSK-nál nincs ugrás a bithatáron.' },
            { text: 'Minden bit nulla fázissal újraindul.', why: 'Ez a nem folytonos (kapcsolt) FSK lenne, ami 1,5 periódus után ugrást okozna. A rajz folytonos fázisú FSK-t mutat.' },
          ],
        },
        explain: 'A hivatalos rajzon az FSK fázisa a bithatáron folytonos. Ez és a $f_DT=1/4$ együtt éppen MSK-t ad.',
      },
      {
        id: 'loket_kepl',
        prompt: 'Írd fel az FSK löketét a $T$ bitidővel!',
        hints: ['$f_D=\\dfrac{f_1-f_0}{2}$', '$f_D=\\dfrac12\\left(\\dfrac{1{,}5}{T}-\\dfrac1T\\right)$'],
        expected: { kind: 'formula', expr: '1/(4*T)', vars: { T: [0.5, 3] } },
        mistakes: [
          { when: { kind: 'formula', expr: '1/(2*T)', vars: { T: [0.5, 3] } }, msg: 'Ez a két frekvencia **teljes** távolsága ($f_1-f_0=0{,}5/T$). A löket ennek a fele.' },
        ],
        explain: `**Képlet:** $f_D=\\dfrac{f_1-f_0}{2}$

**Behelyettesítés:** $f_1\\mapsto\\frac{1{,}5}{T}$, $f_0\\mapsto\\frac1T$

**Számolva:** $f_D=\\dfrac12\\cdot\\dfrac{0{,}5}{T}=\\dfrac{1}{4T}$`,
      },
      {
        id: 'msk',
        prompt: 'Az $f_DT=1/4$ feltétel miatt milyen különleges FSK ez? (rövidítés)',
        hints: ['A legkisebb még ortogonális frekvenciatávolságú, folytonos fázisú FSK.'],
        expected: { kind: 'term', accept: ['MSK', 'Minimum Shift Keying', 'minimális frekvenciabillentyűzés'] },
        explain: '$f_DT=1/4$ az **MSK**-feltétel: a két frekvencia távolsága $1/(2T)$, bitenként $\\pi$ fáziskülönbség.',
      },
    ],
    summary: `| jel | 1-es bit | 0-s bit |
|---|---|---|
| OOK | 1 vivőperiódus | nincs jel |
| BPSK | $+\\cos$, 1 periódus | $-\\cos$, 1 periódus |
| FSK | 1,5 periódus | 1 periódus |

BPSK-ugrás a $T$, $2T$, $4T$ időpontban. Löket: $f_D=\\frac{1}{4T}$, ez **MSK**.

**Csapda:** a löket a frekvenciakülönbség **fele**.`,
  },
  // ------------------------------------------------------------------ 5.
  {
    id: 'tk07_05',
    exam: 'TK 7.5',
    topic: 'tk07',
    title: '16-PSK √2 sugárral és BPSK csúcstényezője',
    statement: `- a) 16-PSK jel, a konstelláció sugara $\\sqrt2$. Mekkora az átlagteljesítmény? Hogyan változik a szükséges jel-zaj viszony, ha a rendszer 11,25°-os fázishibát szenved?
- b) Mekkora a csúcstényezője egy 1 kHz vivőfrekvenciájú, 2 V amplitúdójú BPSK jelnek?`,
    source: 'Tankönyv 7. fejezet, 5. feladat · ALL-IN 21., 127. o. (ai2016_01_05_6, aiD_7_10), 5-ösöm 2. o.',
    start: `Rajzold fel a 16-PSK konstellációt: 16 pont egy $\\sqrt2$ sugarú körön, egyenletes szögközzel.

- a) Minden pont ugyanakkora amplitúdójú szinuszt jelent, a teljesítmény ezért $A^2/2$, átlagolni sem kell.
- A fázishibánál nézd meg, hol van a döntési határ két szomszédos pont között, és hova kerül egy ekkora szöggel elforgatott pont.
- b) A BPSK csak a vivő előjelét kapcsolja: a négyzete egy közönséges szinuszé. Csúcsérték / effektív érték.`,
    steps: [
      {
        id: 'P',
        prompt: 'a) Mekkora a 16-PSK jel átlagteljesítménye (1 Ω-on)?',
        hints: [
          'Minden pont a körön van: a jel amplitúdója mindig $\\sqrt2$.',
          'Egy $A$ amplitúdójú szinusz teljesítménye $A^2/2$.',
        ],
        expected: { kind: 'number', value: 1, unit: 'W', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'W' }, msg: 'Ez $A^2$, a csúcsteljesítmény. Egy szinusz átlagteljesítménye $A^2/2$ (effektív érték: $A/\\sqrt2$).' },
          { when: { kind: 'number', value: 1.414, unit: 'W' }, msg: 'A teljesítmény az amplitúdó **négyzetével** arányos: $(\\sqrt2)^2/2$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{A^2}{2}$

**Behelyettesítés:** $A\\mapsto\\sqrt2$

**Számolva:** $P=\\dfrac{2}{2}=1\\ \\mathrm{W}$ (1 Ω-on)

PSK-nál minden pont azonos teljesítményű, ezért az átlag is ennyi.`,
      },
      {
        id: 'tures',
        prompt: 'a) Mekkora a 16-PSK fázistűrése (zajmentesen), fokban?',
        hints: [
          'A szomszédos pontok $360^\\circ/16$-ra vannak; a döntési határ félúton.',
          '$\\varphi_\\text{tűrés}=\\dfrac{180^\\circ}{16}$',
        ],
        expected: { kind: 'number', value: 11.25, unit: 'fok', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 22.5, unit: 'fok' }, msg: 'Ez a szomszédos pontok **szögtávolsága**. A döntési határ félúton van, a tűrés ennek a fele.' },
        ],
        explain: `**Képlet:** $\\varphi_\\text{tűrés}=\\dfrac{180^\\circ}{M}$

**Behelyettesítés:** $M\\mapsto16$

**Számolva:** $\\varphi_\\text{tűrés}=11{,}25^\\circ$

A feladat fázishibája pontosan ekkora.`,
      },
      {
        id: 'snr',
        prompt: 'a) Hogyan változik a szükséges jel-zaj viszony 11,25°-os fázishibánál?',
        hints: ['Hova kerül a pont, ha éppen a tűrésnyit fordul el?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Végtelenre nő: a pont a döntési határon ül.', correct: true },
            { text: 'Kb. 3 dB-lel nő, mert a hasznos jel fele marad.', why: 'A fázishiba nem felezi a teljesítményt. Itt a pont pontosan a határra kerül: zaj nélkül is 50 % a hibavalószínűség.' },
            { text: 'Nem változik, mert PSK-nál csak az amplitúdó számít.', why: 'PSK-nál éppen a **fázis** hordozza az információt. Az amplitúdóhiba nem számít, a fázishiba igen.' },
            { text: 'Felére csökken, mert a pont közelebb kerül a szomszédhoz.', why: 'A szomszédhoz közelebb kerülés rontja a helyzetet, nem javítja. Ráadásul itt már a határon van.' },
          ],
        },
        explain: 'A 11,25° éppen a döntési határig ér: a pont a határon ül, zaj nélkül is 50 % a hibavalószínűség, és bármilyen kicsi zaj a rossz oldalra viheti. Ugyanakkora hibaarányhoz végtelen jel-zaj viszony kellene.',
      },
      {
        id: 'ueff',
        prompt: 'b) Mekkora a 2 V amplitúdójú BPSK jel effektív értéke?',
        hints: [
          'A BPSK $\\pm U\\cos$: a négyzete minden bitnél $U^2\\cos^2$, mint egy szinuszé.',
          '$U_\\mathrm{eff}=U/\\sqrt2$',
        ],
        expected: { kind: 'number', value: 1.414, unit: 'V', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez a négyszögjelé lenne. A BPSK jel **szinuszos** vivő, az effektív érték $U/\\sqrt2$.' },
          { when: { kind: 'number', value: 1, unit: 'V' }, msg: 'Ez $U/2$. Szinusznál az effektív érték $U/\\sqrt2$.' },
        ],
        explain: `**Képlet:** $U_\\mathrm{eff}=\\dfrac{U}{\\sqrt2}$

**Behelyettesítés:** $U\\mapsto2\\ \\mathrm{V}$

**Számolva:** $U_\\mathrm{eff}=1{,}414\\ \\mathrm{V}$`,
      },
      {
        id: 'C',
        prompt: 'b) Mekkora a BPSK jel csúcstényezője?',
        hints: ['$C=U_\\text{csúcs}/U_\\mathrm{eff}$', '$C=\\dfrac{2}{2/\\sqrt2}$'],
        expected: { kind: 'number', value: 1.414, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez a négyszögjel (a vezérlő NRZ-jel) csúcstényezője. A BPSK jel szinuszos: $\\sqrt2$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a csúcsteljesítmény / átlagteljesítmény ($C^2$). A csúcstényező feszültségarány: $\\sqrt2$.' },
        ],
        explain: `**Képlet:** $C=\\dfrac{U_\\text{csúcs}}{U_\\mathrm{eff}}$

**Behelyettesítés:** $U_\\text{csúcs}\\mapsto2\\ \\mathrm{V}$, $U_\\mathrm{eff}\\mapsto2/\\sqrt2\\ \\mathrm{V}$

**Számolva:** $C=\\sqrt2\\approx1{,}414$

Ugyanannyi, mint egy szinuszé; a vivőfrekvencia nem számít.`,
      },
    ],
    summary: `- a) $P=(\\sqrt2)^2/2=1$; a fázistűrés $180^\\circ/16=11{,}25^\\circ$, ekkora hibánál a pont a határon ül: **a szükséges SNR végtelenre nő**.
- b) BPSK csúcstényező: $C=\\sqrt2$.

**Csapda:** a tűrés a szögtávolság **fele** (nem 22,5°); a BPSK nem négyszögjel, hanem előjelváltó szinusz.`,
  },
  // ------------------------------------------------------------------ 7.
  {
    id: 'tk07_07',
    exam: 'TK 7.7',
    topic: 'tk07',
    title: 'Tribites QAM: megfigyelt pontokból hiba',
    statement: `Egy QAM rendszer két csatornájában az elemi jelek amplitúdóit a bitsorozat tribitjei határozzák meg ($d$ a vízszintes, $c$ a függőleges koordináta):

| tribit | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $d$ | +1 | 0 | −1 | −3 | −1 | 0 | +1 | +3 |
| $c$ | +1 | +3 | +1 | 0 | −1 | −3 | −1 | 0 |

- a) Rajzolja fel a konstellációs diagramot!
- b) A várt párok helyett $(-0{,}20;\\ +2{,}99)$, $(-0{,}94;\\ -1{,}07)$, $(-1{,}08;\\ +0{,}93)$, $(-2{,}98;\\ -0{,}21)$ figyelhető meg. Rajzolja be őket! Mi lehetett a tribitsorozat?
- c) Van-e erősítéshiba?
- d) Van-e fázishiba?
- e) Becsülje meg a zaj szórását!`,
    source: 'Tankönyv 7. fejezet, 7. feladat · ALL-IN 124–126. o. (aiD_7_3, aiD_7_8), 5-ösöm 9. o.',
    start: `Rajzold fel a nyolc ideális pontot, és mellé a négy vett pontot!

- b) Minden vett pontot a **legközelebbi** ideális ponthoz rendelj.
- c) Erősítéshiba: a vett és az ideális pont origótól mért **távolságának** aránya. Ha mind ≈ 1, nincs erősítéshiba.
- d) Fázishiba: a vett és az ideális pont **szögének** különbsége. A szöget $\\mathrm{atan2}(c,d)$ adja (a síknegyedre figyelj!).
- e) Ha a hiba minden pontnál ugyanaz (rendszeres), a maradék szórás a zaj.`,
    steps: [
      {
        id: 'dontes',
        prompt: 'b) Milyen szabállyal rendeled a vett pontot egy tribithez?',
        hints: ['Az a döntés a legjobb, amelyik a legkisebb hibát feltételezi.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A síkban legközelebbi ideális pont tribitje.', correct: true },
            { text: 'Csak a szög alapján a legközelebbi pont.', why: 'Itt a pontok **két** sugáron vannak ($\\sqrt2$ és 3), a szög önmagában nem elég (QAM, nem PSK).' },
            { text: 'Csak az origótól mért távolság alapján.', why: 'Azonos sugáron több pont is van; a távolság csak a kört választja ki, a pontot nem.' },
            { text: 'Az előjelek szerint, síknegyedenként.', why: 'Egy síknegyedben több pont is lehet, és a tengelyen lévő pontok (pl. $(0,3)$) két negyed határán ülnek.' },
          ],
        },
        explain: 'Minimális távolságú döntés: a vett pont ahhoz az ideális ponthoz tartozik, amelyikhez a síkban a legközelebb van.',
      },
      {
        id: 'tribitek',
        prompt: 'b) Mi lehetett a tribitsorozat?',
        hints: [
          '$(-0{,}20;\\ 2{,}99)$ a $(0,3)$ közelében, $(-2{,}98;\\ -0{,}21)$ a $(-3,0)$ közelében van.',
          'Vigyázz a $(-1,-1)$ és a $(+1,-1)$ párosra: a 100 és a 110 csak a $d$ előjelében tér el.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: '001 100 010 011', correct: true },
            { text: '001 110 010 011', why: 'A 110 a $(+1,-1)$ pont; a $(-0{,}94;\\ -1{,}07)$ a $(-1,-1)$-hez, vagyis a **100**-hoz van közel.' },
            { text: '001 100 010 111', why: 'A 111 a $(+3,0)$ pont. A $(-2{,}98;\\ -0{,}21)$ a **negatív** oldalon van: $(-3,0)$, azaz 011.' },
            { text: '101 100 000 011', why: 'A 101 a $(0,-3)$, a 000 a $(+1,+1)$: mindkettőnél az előjel rossz. A $(-0{,}20;\\ 2{,}99)$ a 001, a $(-1{,}08;\\ 0{,}93)$ a 010.' },
          ],
        },
        explain: `| vett pont | legközelebbi | tribit |
|---|---|---|
| $(-0{,}20;\\ 2{,}99)$ | $(0,3)$ | 001 |
| $(-0{,}94;\\ -1{,}07)$ | $(-1,-1)$ | 100 |
| $(-1{,}08;\\ 0{,}93)$ | $(-1,1)$ | 010 |
| $(-2{,}98;\\ -0{,}21)$ | $(-3,0)$ | 011 |`,
      },
      {
        id: 'tav',
        prompt: 'c) Mekkora a $(-0{,}94;\\ -1{,}07)$ vett pont távolsága az origótól?',
        hints: ['$r=\\sqrt{d^2+c^2}$', '$r=\\sqrt{0{,}94^2+1{,}07^2}$'],
        expected: { kind: 'number', value: 1.424, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2.01, unit: '' }, msg: 'Ez $|d|+|c|$. A távolság Pitagorasz-tétellel: $\\sqrt{d^2+c^2}$.' },
          { when: { kind: 'number', value: 2.028, unit: '' }, msg: 'Ez $r^2$. Még gyököt kell vonni.' },
        ],
        explain: `**Képlet:** $r=\\sqrt{d^2+c^2}$

**Behelyettesítés:** $d\\mapsto-0{,}94$, $c\\mapsto-1{,}07$

**Számolva:** $r=\\sqrt{0{,}8836+1{,}1449}=1{,}424$`,
      },
      {
        id: 'k',
        prompt: 'c) Mekkora ennél a pontnál az erősítés, $k=r_\\text{vett}/r_\\text{ideális}$? (az ideális pont $(-1,-1)$)',
        hints: ['Az ideális $(-1,-1)$ pont távolsága $\\sqrt2$.', '$k=1{,}424/\\sqrt2$'],
        expected: { kind: 'number', value: 1.007, unit: '', tol: 0.004 },
        mistakes: [
          { when: { kind: 'number', value: 0.712, unit: '' }, msg: 'Az ideális pont távolsága nem 2, hanem $\\sqrt{1^2+1^2}=\\sqrt2$.' },
          { when: { kind: 'number', value: 1.424, unit: '' }, msg: 'Ez a vett pont távolsága; még el kell osztani az ideális pont távolságával ($\\sqrt2$).' },
        ],
        explain: `**Képlet:** $k=\\dfrac{r_\\text{vett}}{r_\\text{ideális}}$

**Behelyettesítés:** $r_\\text{vett}\\mapsto1{,}424$, $r_\\text{ideális}\\mapsto\\sqrt2$

**Számolva:** $k=1{,}007$

A négy pontra: 0,999; 1,007; 1,008; 0,996.`,
      },
      {
        id: 'erosites',
        prompt: 'c) Van-e erősítéshiba?',
        hints: ['A négy arány: 0,999; 1,007; 1,008; 0,996.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nincs: mind a négy arány 1 körül van (±1 %).', correct: true },
            { text: 'Van: a belső pontok kb. 0,7 %-kal nagyobbak.', why: 'Ekkora eltérés véletlen ingadozás; rendszeres erősítéshibánál minden pont arányosan nőne vagy csökkenne.' },
            { text: 'Van: a pontok elfordultak, ez erősítéshiba.', why: 'Az elfordulás **fázishiba**. Az erősítéshibát az origótól mért távolságok aránya mutatja.' },
            { text: 'Nem dönthető el a zaj miatt.', why: 'A távolságarányok 1 %-on belül egyeznek, ebből egyértelmű, hogy nincs számottevő erősítéshiba.' },
          ],
        },
        explain: 'Az arányok 0,996 és 1,008 között vannak: $k\\approx1$, **nincs erősítéshiba**.',
      },
      {
        id: 'fazis',
        prompt: 'd) Hány fokkal fordult el a $(-1{,}08;\\ +0{,}93)$ pont az ideális $(-1,+1)$-hez képest? (óramutatóval ellentétes irány pozitív)',
        hints: [
          'Szög: $\\mathrm{atan2}(c,d)$. A pont a II. síknegyedben van.',
          'Ideális: $135^\\circ$. Vett: $180^\\circ-\\mathrm{arctg}(0{,}93/1{,}08)$.',
        ],
        expected: { kind: 'number', value: 4.3, unit: 'fok', tol: 0.03 },
        mistakes: [
          { when: { kind: 'number', value: 130.7, unit: 'fok' }, msg: 'Ez $\\mathrm{arctg}(-1{,}08/0{,}93)+180^\\circ$: felcserélted a tengelyeket (a gyűjtemény hibája). A szög $\\mathrm{atan2}(c,d)=\\mathrm{atan2}(0{,}93;\\ -1{,}08)=139{,}3^\\circ$.' },
          { when: { kind: 'number', value: 139.3, unit: 'fok' }, msg: 'Ez a vett pont szöge. A fázishiba ennek és az ideális $135^\\circ$-nak a különbsége.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi=\\mathrm{atan2}(c,d)-\\varphi_\\text{ideális}$

**Behelyettesítés:** $\\mathrm{atan2}(0{,}93;\\ -1{,}08)\\mapsto139{,}3^\\circ$, $\\varphi_\\text{ideális}\\mapsto135^\\circ$

**Számolva:** $\\Delta\\varphi=4{,}3^\\circ$

A négy pontra: $3{,}8^\\circ$, $3{,}7^\\circ$, $4{,}3^\\circ$, $4{,}0^\\circ$.`,
      },
      {
        id: 'fazishiba',
        prompt: 'd) Van-e fázishiba?',
        hints: ['Az elfordulások: 3,8°, 3,7°, 4,3°, 4,0°, mind ugyanabba az irányba.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Van, kicsi: kb. 4°, minden pontnál ugyanarra.', correct: true },
            { text: 'Nincs, mert minden pont helyesen dönthető.', why: 'A helyes döntés csak azt jelenti, hogy a hiba a tűrésen belül van. A rendszeres 4°-os elfordulás fázishiba.' },
            { text: 'Van, nagy: kb. 14°.', why: 'Ez a gyűjtemény hibája ($130{,}7^\\circ$ vs. $145^\\circ$): felcserélt tengelyek és rossz síknegyed. Helyesen kb. 4°.' },
            { text: 'Nem, ez csak zaj, mert irányuk véletlen.', why: 'Az irányuk nem véletlen: mind a négy pont az óramutatóval ellentétesen fordult, közel azonos szöggel.' },
          ],
        },
        explain: 'Mind a négy pont kb. 4°-kal fordult el az óramutatóval ellentétesen: ez **rendszeres fázishiba**, $\\Delta\\varphi\\approx4^\\circ$.',
      },
      {
        id: 'zaj',
        prompt: 'e) Mit mondhatunk a zaj szórásáról?',
        hints: ['A zaj véletlen irányba mozdítaná a pontokat. Mennyi marad, ha a 4°-os forgatást levonod?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nagyon kicsi: a forgatás után alig marad eltérés.', correct: true },
            { text: 'Kb. 0,2, mert ennyivel tér el egy-egy koordináta.', why: 'Az eltérések nagy része a rendszeres 4°-os forgatásból jön ($3\\cdot\\sin4^\\circ\\approx0{,}21$), nem zajból.' },
            { text: 'Kb. 1, mert a pontok távolsága 1–3 között van.', why: 'A pontok távolsága a konstelláció mérete, nem a zaj. A vett pontok 1 %-on belül a saját körükön vannak.' },
            { text: 'Nagy, mert a pontok nem esnek egybe az ideálissal.', why: 'Az eltérést szinte teljesen megmagyarázza a 4°-os elfordulás; a maradék szórás elhanyagolható.' },
          ],
        },
        explain: 'Minden pont ugyanannyit fordult, és a távolságuk 1 %-on belül egyezik az ideálissal. A rendszeres forgatás levonása után a maradék szórás nagyon kicsi: **a zaj elhanyagolható**.',
      },
    ],
    summary: `- b) **001 100 010 011** (minimális távolságú döntés).
- c) $k\\approx1$ (0,996–1,008): nincs erősítéshiba.
- d) $\\Delta\\varphi\\approx4^\\circ$, mind ugyanarra: rendszeres fázishiba.
- e) A zaj elhanyagolható.

**Csapda:** a szöget $\\mathrm{atan2}(c,d)$-vel számold, ne cseréld fel a tengelyeket (a gyűjtemény így kapott „nagy” fázishibát).`,
  },
  // ------------------------------------------------------------------ 8.
  {
    id: 'tk07_08',
    exam: 'TK 7.8',
    topic: 'tk07',
    title: '64-QAM fázis- és erősítéstűrése',
    statement: 'Mekkora a 64-QAM ($\\pm1,\\pm3,\\pm5,\\pm7$ szintű négyzetrács) megengedett fázishibája, erősítéshibája és csillapításhibája zajmentes esetben? (A feladat a DVB-C 256-QAM-ről szóló feladat d) része.)',
    source: 'Tankönyv 7. fejezet, 8. feladat · ALL-IN 127. o. (aiD_7_11 d)',
    start: `Rajzold fel a konstelláció egyik negyedét: szintek 1, 3, 5, 7, döntési határok félúton: 0, 2, 4, 6.

- **Fázis:** elforgatáskor a legmesszebb lévő **sarokpont** $(7,7)$ lép ki elsőként; egyik koordinátája a 6-os határra esik.
- **Csillapítás:** a legkülső szint (7) ér le a 6-os határra.
- **Erősítés:** a legkülső előtti szint (5) ér fel a 6-os határra (a 7-es fölött nincs határ).`,
    steps: [
      {
        id: 'sarok',
        prompt: 'Elforgatásnál melyik pont lép ki elsőként a döntési tartományából?',
        hints: ['Ugyanakkora szögelfordulás a messzebbi pontot jobban elmozdítja.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A sarokpont, $(7,7)$', correct: true },
            { text: 'A belső pont, $(1,1)$', why: 'Az origóhoz közeli pont kicsit mozdul el forgatáskor. A legnagyobb ív a legmesszebbi, a $(7,7)$ ponté.' },
            { text: 'A tengely melletti $(7,1)$', why: 'Ez is messze van, de a $(7,7)$ még messzebb ($7\\sqrt2$), és már 7,7°-nál kilép; a $(7,1)$ csak 8,1°-nál.' },
            { text: 'Mind egyszerre, mert rácsról van szó.', why: 'Forgatásnál az elmozdulás a sugárral arányos, így a pontok nem egyszerre lépnek ki.' },
          ],
        },
        explain: 'A $(7,7)$ sarokpont van a legmesszebb ($7\\sqrt2\\approx9{,}9$), ezért ugyanakkora forgatásnál ez mozdul el a legjobban, és ez éri el elsőként a 6-os határt.',
      },
      {
        id: 'cos',
        prompt: 'Mekkora $\\cos(45^\\circ+\\varphi)$ a határesetben?',
        hints: [
          'Elforgatva a pont egyik koordinátája $7\\sqrt2\\cos(45^\\circ+\\varphi)$; ennek a 6-os határ felett kell maradnia.',
          '$\\cos(45^\\circ+\\varphi)=\\dfrac{6}{7\\sqrt2}$',
        ],
        expected: { kind: 'number', value: 0.606, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.857, unit: '' }, msg: 'Ez $6/7$: kihagytad a $\\sqrt2$-t. A sarokpont távolsága $7\\sqrt2$, nem 7.' },
        ],
        explain: `**Képlet:** $7\\sqrt2\\cos(45^\\circ+\\varphi)=6$

**Behelyettesítés:** $7\\sqrt2\\mapsto9{,}90$

**Számolva:** $\\cos(45^\\circ+\\varphi)=\\dfrac{6}{9{,}90}=0{,}606$`,
      },
      {
        id: 'phi',
        prompt: 'Mekkora a megengedett fázishiba $\\varphi_{\\max}$, fokban?',
        hints: ['$45^\\circ+\\varphi=\\arccos0{,}606$', '$\\arccos0{,}606\\approx52{,}7^\\circ$'],
        expected: { kind: 'number', value: 7.7, unit: 'fok', tol: 0.015 },
        mistakes: [
          { when: { kind: 'number', value: 9.46, unit: 'fok' }, msg: 'Ez a $(7,7)$ és a $(7,5)$ pont közötti szög (a gyűjtemény hibája). A tűrést a **döntési határig** kell mérni.' },
          { when: { kind: 'number', value: 52.7, unit: 'fok' }, msg: 'Ez $45^\\circ+\\varphi$. Még le kell vonni a sarokpont $45^\\circ$-os szögét.' },
          { when: { kind: 'number', value: 2.81, unit: 'fok' }, msg: 'Ez a 64-PSK tűrése ($180^\\circ/64$). QAM-nél a sarokpont és a döntési határ geometriája számít.' },
        ],
        explain: `**Képlet:** $\\varphi_{\\max}=\\arccos\\dfrac{6}{7\\sqrt2}-45^\\circ$

**Behelyettesítés:** $\\arccos0{,}606\\mapsto52{,}7^\\circ$

**Számolva:** $\\varphi_{\\max}=7{,}7^\\circ$

Ellenőrzés: $(7,5)$: 7,8°, $(7,3)$: 8,0°, $(7,1)$: 8,1°, a többi pont kicsit többet tűr.`,
      },
      {
        id: 'szintek',
        prompt: 'Amplitúdóhibánál melyik szint melyik határt éri el elsőként?',
        hints: ['Csillapításnál minden pont befelé, erősítésnél kifelé mozdul. A 7-es szint fölött van-e határ?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csillapítás: 7 → 6; erősítés: 5 → 6.', correct: true },
            { text: 'Csillapítás: 1 → 0; erősítés: 7 → 8.', why: 'Az 1-es szint bármekkora csillapításnál pozitív marad ($k>0$), és a 7-es fölött nincs határ (a legkülső tartomány végtelen).' },
            { text: 'Csillapítás: 7 → 6; erősítés: 7 → 8.', why: 'A 7-es szint fölött nincs döntési határ. Erősítésnél az 5-ös szint ér fel a 6-os határra.' },
            { text: 'Csillapítás: 5 → 4; erősítés: 5 → 6.', why: 'Csillapításnál a **legkülső** szint fogy el leghamarabb: $7k>6$ szigorúbb, mint $5k>4$.' },
          ],
        },
        explain: 'Csillapításnál a 7-es szint esik elsőként a 6-os határra ($7k>6$ a legszigorúbb). Erősítésnél az 5-ös lépi át a 6-ost ($5k<6$); a 7-es fölött nincs határ.',
      },
      {
        id: 'csill',
        prompt: 'Hány százalék csillapítást tűr a rendszer?',
        hints: ['$7k>6\\Rightarrow k>6/7$', 'Csillapítás: $1-k_{\\min}$'],
        expected: { kind: 'number', value: 14.3, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: '%' }, msg: 'Ez az erősítéstűrés ($6/5-1$), vagy a 36-QAM csillapítástűrése ($1-4/5$). Itt $7k>6$: $1-6/7$.' },
          { when: { kind: 'number', value: 16.7, unit: '%' }, msg: 'Fordítva osztottál: $7/6-1$. A feltétel $k>6/7$, a csillapítás $1-6/7$.' },
        ],
        explain: `**Képlet:** $7k>6\\ \\Rightarrow\\ k_{\\min}=\\dfrac67$

**Behelyettesítés:** $1-\\dfrac67$

**Számolva:** $k_{\\min}=0{,}857$, a csillapítás legfeljebb $14{,}3\\ \\%$`,
      },
      {
        id: 'erosit',
        prompt: 'Hány százalék erősítést tűr a rendszer?',
        hints: ['$5k<6\\Rightarrow k<6/5$', 'Erősítés: $k_{\\max}-1$'],
        expected: { kind: 'number', value: 20, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 14.3, unit: '%' }, msg: 'Ez $8/7-1$: a 7-es szintet vitted egy 8-as határra, de a legkülső szint fölött nincs határ. Az 5-ös szint ér fel a 6-osra.' },
          { when: { kind: 'number', value: 16.7, unit: '%' }, msg: 'Ez $1-5/6$. A feltétel $5k<6$, tehát $k_{\\max}=6/5=1{,}2$, az erősítés 20 %.' },
        ],
        explain: `**Képlet:** $5k<6\\ \\Rightarrow\\ k_{\\max}=\\dfrac65$

**Behelyettesítés:** $\\dfrac65-1$

**Számolva:** $k_{\\max}=1{,}2$, az erősítés legfeljebb $20\\ \\%$`,
      },
    ],
    summary: `| hiba | feltétel | tűrés |
|---|---|---|
| fázis | $7\\sqrt2\\cos(45^\\circ+\\varphi)=6$ | $7{,}7^\\circ$ |
| csillapítás | $7k>6$ | 14,3 % |
| erősítés | $5k<6$ | 20 % |

**Csapda:** a fázistűrést a döntési határig mérd, ne a szomszéd pontig (9,46° hibás).`,
  },
  // ------------------------------------------------------------------ 9.
  {
    id: 'tk07_09',
    exam: 'TK 7.9',
    topic: 'tk07',
    title: '36-QAM négyzetrácson',
    statement: `QAM rendszer, 36-féle szimbólum, a jelállapotok egy négyzetrács pontjai.

- a) Rajzolja fel a konstellációs diagramot!
- b) Milyen előnyei vannak a négyzetrácsnak?
- c) Hány százalék erősítés- és csillapításhibát visel el a rendszer zajmentes esetben? (És mekkora a fázistűrés?)
- d) Egy kolléga a sarokpontokat a tengelyek mellé tenné át. Mi javul, és mi romlik ettől?`,
    source: 'Tankönyv 7. fejezet, 9. feladat · ALL-IN 128–129. o. (aiD_7_16), 5-ösöm 7. o.',
    start: `$36=6\\times6$: tengelyenként 6 szint, egyenlő közökkel, a nullára szimmetrikusan. Írd fel a szinteket és a döntési határokat (félúton)!

- c) Csillapításnál a legkülső szint ér le a hozzá legközelebbi belső határra, erősítésnél a legkülső előtti lépi át a következő határt. A fázistűrést a sarokpont szabja meg.
- d) A sarokpont $(5,5)$ helyett $(7,1)$: számold ki, változik-e a teljesítmény (távolság) és a fázistűrés.`,
    steps: [
      {
        id: 'szint_db',
        prompt: 'a) Hány amplitúdószint van tengelyenként?',
        hints: ['Négyzetrács: $M=L\\times L$.'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 18, unit: '' }, msg: 'A két tengely szintszáma **szorzódik**, nem összeadódik: $L^2=36$, $L=6$.' },
        ],
        explain: '$36=6\\times6$, tehát tengelyenként $L=\\sqrt{36}=6$ szint.',
      },
      {
        id: 'szintek',
        prompt: 'a) Melyek a szintek és a döntési határok?',
        hints: ['Hat szint egyenlő (2 egységnyi) közökkel, a nullára szimmetrikusan: a 0 nem lehet szint.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Szintek: $\\pm1,\\pm3,\\pm5$; határok: $0,\\pm2,\\pm4$', correct: true },
            { text: 'Szintek: $0,\\pm2,\\pm4$; határok: $\\pm1,\\pm3$', why: 'Ez csak 5 szint ($0,\\pm2,\\pm4$). Páros szintszámnál a 0 határ, nem szint.' },
            { text: 'Szintek: $\\pm1,\\pm2,\\pm3$; határok: $0,\\pm1{,}5,\\pm2{,}5$', why: 'A $-1$ és $+1$ távolsága 2, a többi szomszédé 1: nem egyenlő közök.' },
            { text: 'Szintek: $\\pm1,\\pm3,\\pm5$; határok: $\\pm2,\\pm4,\\pm6$', why: 'A $\\pm1$ szintek között is kell határ: a 0. A $\\pm6$-on túl nincs pont, ott nincs határ.' },
          ],
        },
        explain: 'Szintek: $\\pm1,\\pm3,\\pm5$ (2 egységnyi közök). Döntési határok félúton: $0,\\pm2,\\pm4$. A konstelláció $6\\times6$ pont.',
      },
      {
        id: 'elony',
        prompt: 'b) Mi a négyzetrács fő előnye?',
        hints: ['Hogyan lehet dönteni, ha a határok vízszintes és függőleges egyenesek?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Két független, egyszerű küszöbös döntés (2× 6-PAM).', correct: true },
            { text: 'Adott pontközhöz ez adja a legkisebb átlagteljesítményt.', why: 'Nem: a sarokpontok sokat fogyasztanak. Kör- vagy keresztszerű elrendezés takarékosabb.' },
            { text: 'Állandó a burkolója, mint a PSK-nak.', why: 'A pontok különböző távolságra vannak az origótól, a burkoló nem állandó.' },
            { text: 'Ennek a legnagyobb a fázistűrése.', why: 'A sarokpontok miatt a fázistűrés éppen korlátozott (10,6°). Nem ez az előnye.' },
          ],
        },
        explain: 'A két koordinátáról (I és Q) egymástól függetlenül, egyszerű küszöbökkel lehet dönteni: két hatszintű PAM-döntés. A modulátor és a demodulátor is egyszerű.',
      },
      {
        id: 'csill',
        prompt: 'c) Hány százalék csillapítást visel el a rendszer?',
        hints: ['A legkülső (5-ös) szint ér le a 4-es határra.', '$5k>4\\Rightarrow k>0{,}8$'],
        expected: { kind: 'number', value: 20, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 25, unit: '%' }, msg: 'Ez $5/4-1$. A feltétel $5k>4$, vagyis $k_{\\min}=0{,}8$: a csillapítás $1-0{,}8=20$ %.' },
          { when: { kind: 'number', value: 14.3, unit: '%' }, msg: 'Ez a 64-QAM-é ($1-6/7$). Itt a legkülső szint 5, a határ 4.' },
        ],
        explain: `**Képlet:** $5k>4\\ \\Rightarrow\\ k_{\\min}=\\dfrac45$

**Behelyettesítés:** $1-0{,}8$

**Számolva:** a csillapítás legfeljebb $20\\ \\%$`,
      },
      {
        id: 'erosit',
        prompt: 'c) Hány százalék erősítést visel el a rendszer?',
        hints: ['A legkülső előtti (3-as) szint ér fel a 4-es határra.', '$3k<4\\Rightarrow k<4/3$'],
        expected: { kind: 'number', value: 33.3, unit: '%', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 20, unit: '%' }, msg: 'Ez $6/5-1$: az 5-ös szintet vitted egy 6-os határra, de 5 fölött nincs határ. A 3-as szint ér fel a 4-esre.' },
          { when: { kind: 'number', value: 25, unit: '%' }, msg: 'Ez $1-3/4$. A feltétel $3k<4$, $k_{\\max}=4/3$, tehát az erősítés $33{,}3$ %.' },
        ],
        explain: `**Képlet:** $3k<4\\ \\Rightarrow\\ k_{\\max}=\\dfrac43$

**Behelyettesítés:** $\\dfrac43-1$

**Számolva:** $k_{\\max}=1{,}333$, az erősítés legfeljebb $33{,}3\\ \\%$`,
      },
      {
        id: 'phi',
        prompt: 'c) Mekkora a fázistűrés, fokban?',
        hints: [
          'A sarokpont $(5,5)$, távolsága $5\\sqrt2$; egyik koordinátája a 4-es határra esik.',
          '$5\\sqrt2\\cos(45^\\circ+\\varphi)=4$',
        ],
        expected: { kind: 'number', value: 10.6, unit: 'fok', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 11.5, unit: 'fok' }, msg: 'Ez $\\arcsin(1/5)$: az $(5,1)$ pontot vizsgáltad (a gyűjtemény hibája). Elsőként a **sarokpont** $(5,5)$ lép ki.' },
          { when: { kind: 'number', value: 55.6, unit: 'fok' }, msg: 'Ez $45^\\circ+\\varphi$; még le kell vonni a $45^\\circ$-ot.' },
        ],
        explain: `**Képlet:** $\\varphi_{\\max}=\\arccos\\dfrac{4}{5\\sqrt2}-45^\\circ$

**Behelyettesítés:** $\\arccos\\dfrac{4}{7{,}07}=\\arccos0{,}566\\mapsto55{,}55^\\circ$

**Számolva:** $\\varphi_{\\max}\\approx10{,}6^\\circ$

Ellenőrzés: $(5,1)$: 11,3°, $(5,3)$: 10,9°, ezek többet tűrnek.`,
      },
      {
        id: 'phi_d',
        prompt: 'd) Ha a sarokpontot $(5,5)$-ről $(7,1)$-re tesszük, mekkora lesz ennek a pontnak a fázistűrése?',
        hints: ['A $(7,1)$ pont $y$-koordinátája a 0-s határra fordul le.', '$\\varphi=\\mathrm{arctg}\\dfrac17$'],
        expected: { kind: 'number', value: 8.1, unit: 'fok', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 10.6, unit: 'fok' }, msg: 'A fázistűrés nem marad ugyanaz (a gyűjtemény szerint igen, de hibásan): a $(7,1)$ pont már $\\mathrm{arctg}(1/7)$ szögnél a 0-s határra ér.' },
        ],
        explain: `**Képlet:** $\\varphi=\\mathrm{arctg}\\dfrac{1}{7}$

**Behelyettesítés:** a pont szöge a vízszintes tengelytől

**Számolva:** $\\varphi\\approx8{,}1^\\circ<10{,}6^\\circ$

A fázistűrés **romlik**.`,
      },
      {
        id: 'd_ertekeles',
        prompt: 'd) Mi javul és mi romlik az áthelyezéstől?',
        hints: ['Hasonlítsd össze: $\\sqrt{5^2+5^2}$ és $\\sqrt{7^2+1^2}$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Teljesítmény nem változik, fázistűrés romlik.', correct: true },
            { text: 'Teljesítmény csökken, fázistűrés nem változik.', why: '$\\sqrt{7^2+1^2}=\\sqrt{50}=5\\sqrt2$: a pont ugyanolyan messze van, a teljesítmény nem csökken. A fázistűrés viszont 8,1°-ra romlik.' },
            { text: 'Fázistűrés javul, mert a pont a tengelyre kerül.', why: 'A tengely melletti pont közel van a 0-s határhoz: már $\\mathrm{arctg}(1/7)=8{,}1^\\circ$-nál kilép.' },
            { text: 'Nő a legkisebb pontköz, javul a zajtűrés.', why: 'A legkisebb pontköz 2 marad (a rács nem változik). Előny itt nincs.' },
          ],
        },
        explain: '$\\sqrt{5^2+5^2}=\\sqrt{1^2+7^2}=5\\sqrt2$: a teljesítmény ugyanannyi. A fázistűrés viszont $10{,}6^\\circ$-ról $8{,}1^\\circ$-ra romlik. Ebben az esetben az áthelyezésnek nincs előnye.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) szintek / határok | $\\pm1,\\pm3,\\pm5$ / $0,\\pm2,\\pm4$ |
| c) csillapítás / erősítés | 20 % / 33,3 % |
| c) fázistűrés | $10{,}6^\\circ$ (sarokpont) |
| d) $(7,1)$ fázistűrése | $8{,}1^\\circ$: romlik, teljesítmény változatlan |

**Csapda:** a fázistűrést a **sarokpont** szabja meg, nem az $(5,1)$ (11,5° hibás).`,
  },
  // ------------------------------------------------------------------ 10.
  {
    id: 'tk07_10',
    exam: 'TK 7.10',
    topic: 'tk07',
    title: 'Kevesebb teljesítmény 64-QAM-mel, azonos hibaaránnyal',
    statement: '64-QAM esetén azonos hibaarány mellett csökkenteni kell az adóteljesítményt. Adjon tippeket, hogyan lehetne! (A konstelláció $8\\times8$-as rács, $\\pm1,\\pm3,\\pm5,\\pm7$ szintekkel.)',
    source: 'Tankönyv 7. fejezet, 10. feladat · ALL-IN 124. o. (aiD_7_4), 5-ösöm 8. o.',
    start: `A hibaarányt a pontok **legkisebb távolsága** (itt 2) szabja meg; ezt meg kell tartani. A teljesítmény a pontok origótól mért távolságának **négyzetes** átlaga.

Először számold ki, mennyi az átlag, és mennyit visz el egy sarokpont. Ebből látszik, hova érdemes nyúlni: a konstelláció alakjához. Utána gondold végig, mi segít a konstelláción kívül (kódolás, vevő, antenna).`,
    steps: [
      {
        id: 'atlag',
        prompt: 'Mekkora a $\\pm1,\\pm3,\\pm5,\\pm7$ szintű 64-QAM átlagteljesítménye ($\\overline{d^2}$)?',
        hints: [
          'A két koordináta független, mindkettő átlagos négyzete ugyanannyi.',
          '$\\overline{d^2}=2\\cdot\\dfrac{1+9+25+49}{4}$',
        ],
        expected: { kind: 'number', value: 42, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 21, unit: '' }, msg: 'Ez csak az egyik koordináta átlagos négyzete. $d^2=x^2+y^2$, tehát kétszer ennyi.' },
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'Ez $2\\cdot(1+3+5+7)/4$: a szinteket átlagoltad, nem a négyzetüket. A teljesítmény a **négyzetekkel** arányos.' },
        ],
        explain: `**Képlet:** $\\overline{d^2}=\\overline{x^2}+\\overline{y^2}=2\\cdot\\dfrac{1^2+3^2+5^2+7^2}{4}$

**Behelyettesítés:** $\\dfrac{1+9+25+49}{4}\\mapsto21$

**Számolva:** $\\overline{d^2}=42$`,
      },
      {
        id: 'sarok',
        prompt: 'Mekkora a $(7,7)$ sarokpont teljesítménye ($d^2$)?',
        hints: ['$d^2=7^2+7^2$'],
        expected: { kind: 'number', value: 98, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9.9, unit: '' }, msg: 'Ez a távolság ($7\\sqrt2$). A teljesítmény a távolság **négyzete**.' },
          { when: { kind: 'number', value: 49, unit: '' }, msg: 'Csak az egyik koordinátát vetted: $d^2=7^2+7^2$.' },
        ],
        explain: '**Képlet:** $d^2=x^2+y^2$. **Behelyettesítés:** $7^2+7^2$. **Számolva:** $98$, vagyis több mint kétszerese az átlagnak (42). A sarokpontok viszik a teljesítmény jelentős részét.',
      },
      {
        id: 'alak',
        prompt: 'Hogyan változtatnál a konstelláción, hogy kevesebb legyen az átlagteljesítmény azonos hibaaránnyal?',
        hints: ['A legkisebb távolság (2) nem csökkenhet. Mely pontokat lehet „olcsóbb” helyre tenni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sarokpontokat beljebb, üres rácshelyekre (kereszt/kör alak).', correct: true },
            { text: 'Minden pontot arányosan közelebb húzni az origóhoz.', why: 'Így a legkisebb pontköz is csökken, a hibaarány nő. A pontközt meg kell tartani.' },
            { text: 'A négy sarokpontot elhagyni, 60 pontot használni.', why: '60 pont nem visz egész 6 bitet szimbólumonként, a bitsebesség csökkenne. A pontokat áthelyezni kell, nem elhagyni.' },
            { text: '64-PSK-ra váltani, mert annak állandó a burkolója.', why: 'A 64-PSK pontjai egy körön zsúfolódnak: azonos pontközhöz sokkal nagyobb sugár, tehát több teljesítmény kell.' },
          ],
        },
        explain: 'A sarokpontokat ($d^2=98$) beljebb, üres rácshelyekre kell húzni, a 2-es legkisebb távolságot megtartva: **kereszt** vagy közel **kör** alakú konstelláció. Így az átlagos $d^2$ csökken, a hibaarány nem nő.',
      },
      {
        id: 'mas',
        prompt: 'A konstelláción kívül mi ad ugyanakkora hibaarányt kisebb adóteljesítménnyel?',
        hints: ['Gondolj a csatornakódolásra és a vevő oldalára.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Hibajavító kódolás (kódolási nyereség).', correct: true },
            { text: 'Nagyobb lekerekítési tényező ($\\alpha$).', why: 'Az $\\alpha$ a sávszélességet és az ISI-t befolyásolja, a szükséges jel-zaj viszonyt (zajos csatornán) nem csökkenti.' },
            { text: 'Áttérés 256-QAM-re.', why: 'Több pont azonos teljesítménynél kisebb pontközt jelent, a hibaarány nő. Ugyanahhoz a hibaarányhoz **több** teljesítmény kell.' },
            { text: 'Nagyobb szimbólumsebesség.', why: 'Nagyobb sebességhez szélesebb sáv kell, így a vevőbe több zaj jut: a szükséges teljesítmény nő.' },
          ],
        },
        explain: 'A **hibajavító kódolás** kódolási nyereséget ad: ugyanakkora hibaarány kisebb jel-zaj viszonynál is elérhető. Hasonlóan segít a kisebb zajú vevő vagy a nagyobb antennanyereség.',
      },
    ],
    summary: `- $\\overline{d^2}=42$, a sarokpont $d^2=98$: a sarokpontok drágák.
- **Ötletek:** a sarokpontokat beljebb húzni üres rácshelyekre (kereszt vagy kör alak) a 2-es pontköz megtartásával; hibajavító kódolás; kisebb zajú vevő, nagyobb antennanyereség.

**Csapda:** ha minden pontot arányosan beljebb húzol, a pontköz is csökken, és nő a hibaarány. (A gyűjteményben „64×64-es mátrix” áll; helyesen 8×8-as rács.)`,
  },
]
