import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema02.tex, 1–13. feladat (Mintavételezés és kvantálás).
// Kihagyva: 6. feladat (60…108 kHz, √3, 70 dB) = 2014/4 elővizsga (f09_mintavetel.ts), azonos számokkal.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 1.
  {
    id: 'tk02_01',
    exam: 'TK 2.1',
    topic: 'tk02',
    title: 'Szivárgás és aliasing trapéz alakú szűrőkkel',
    statement: `Egy $f_s=8$ kHz-es mintavételes rendszer bemenő és kimenő szűrője azonos: $H=1$ ($|f|\\le3$ kHz), $H=2{,}5-|f|/2$ ($3\\ldots5$ kHz, $f$ kHz-ben), $H=0{,}01$ ($5\\ldots10$ kHz), felette $0$.

- a) A bemenet $2$ V amplitúdójú, $1$ kHz-es szinusz. Mik a szivárgó komponensek?
- b) Mi jelenik meg a kimeneten, ha a bemenet $2$ V, $4{,}5$ kHz?`,
    source: 'Tankönyv 2. fejezet, 1. feladat · TMIT gyak01 P.1.1, Koma gyak2/2, Marosi ik.4',
    start: `Rajzolj frekvenciatengelyt 0-tól 20 kHz-ig, és rá a trapéz alakú szűrőt (1 → ferde 3 és 5 kHz között → 0,01 → 10 kHz felett 0).

- Minden bemenő szinusz útja: **bemenő szűrő** (az eredeti frekvencián) → mintavétel ($n f_s\\pm f$ vonalak) → **kimenő szűrő** (az új frekvencián). A kimeneti amplitúdó a két $H$ érték szorzata.
- a) Az 1 kHz-et a bemenő szűrő nem bántja; a kérdés, melyik másolat jut át a kimenő szűrőn.
- b) A 4,5 kHz már a ferde szakaszon van: először nézd meg, mennyi jut a mintavevőre, aztán a valódi és az álkép kimenetét külön.`,
    steps: [
      {
        id: 'a_frek',
        prompt: 'a) Az 1 kHz-es jel mintavétele után melyik két másolat esik a 10 kHz alatti, de 4 kHz feletti tartományba? Add meg a **kisebbiket**!',
        hints: ['A másolatok helye: $n f_s\\pm f$.', '$n=1$: $8-1$ és $8+1$ kHz.'],
        expected: { kind: 'number', value: 7, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'A 9 kHz ($8+1$) is másolat, de a kisebbiket kérdeztük: $8-1$.' },
          { when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'A 15 kHz ($2\\cdot8-1$) már 10 kHz felett van, ott a szűrő mindent levág. Az $n=1$ körüli másolatot keresd.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{ki}=n f_s\\pm f_\\mathrm{be}$

**Behelyettesítés:** $f_s\\mapsto8$ kHz, $f_\\mathrm{be}\\mapsto1$ kHz, $n=1$

**Számolva:** $8-1=7$ kHz és $8+1=9$ kHz.

A teljes lista: 1; 7; 9; 15; 17; … kHz. A 15 és 17 kHz-et a 10 kHz feletti nulla átvitel eltünteti.`,
      },
      {
        id: 'a_amp',
        prompt: 'a) Mekkora a 7 kHz-es szivárgó komponens amplitúdója?',
        hints: [
          'Az 1 kHz a bemenő szűrőn $H=1$-gyel jut át; a 7 kHz-es másolatot csak a kimenő szűrő csillapítja.',
          '$U_7=2\\ \\mathrm{V}\\cdot H_\\mathrm{be}(1)\\cdot H_\\mathrm{ki}(7)$, és $5<7<10$ kHz.',
        ],
        expected: { kind: 'number', value: 0.02, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.0002, unit: 'V' }, msg: 'Kétszer csillapítottál 0,01-gyel. Az 1 kHz a bemenő szűrőn csillapítatlanul megy át, csak a kimenő szűrő hat a 7 kHz-re.' },
          { when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Ez a hasznos 1 kHz-es jel amplitúdója. A 7 kHz-es másolatot a kimenő szűrő 0,01-szeresre csillapítja.' },
        ],
        explain: `**Képlet:** $U_7=U_\\mathrm{be}\\cdot H_\\mathrm{be}(1)\\cdot H_\\mathrm{ki}(7)$

**Behelyettesítés:** $U_\\mathrm{be}\\mapsto2$ V, $H_\\mathrm{be}(1)\\mapsto1$, $H_\\mathrm{ki}(7)\\mapsto0{,}01$

**Számolva:** $U_7=2\\cdot1\\cdot0{,}01=0{,}02$ V $=20$ mV. Ugyanígy $U_9=20$ mV.

Ez **szivárgás**: a kimenő szűrő nem vágott eléggé, a hasznos sávon kívül jelenik meg.`,
      },
      {
        id: 'b_minta',
        prompt: 'b) Mekkora amplitúdó jut a 4,5 kHz-es bemenetből a mintavevőre (a bemenő szűrő után)?',
        hints: [
          'A 4,5 kHz a ferde szakaszon ($3\\ldots5$ kHz) van: $H=2{,}5-f/2$.',
          '$H_\\mathrm{be}(4{,}5)=2{,}5-4{,}5/2$, ezzel szorozd a 2 V-ot.',
        ],
        expected: { kind: 'number', value: 0.5, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Ez a 3,5 kHz-es szűrőértékkel ($0{,}75$) számolt érték. A bemenő szűrő még az **eredeti** 4,5 kHz-en csillapít: $H=0{,}25$.' },
          { when: { kind: 'number', value: 0.02, unit: 'V' }, msg: 'A 4,5 kHz még nem a $5\\ldots10$ kHz-es 0,01-es szakaszon van, hanem a ferde részen.' },
        ],
        explain: `**Képlet:** $U_\\mathrm{minta}=U_\\mathrm{be}\\cdot H_\\mathrm{be}(4{,}5)$, ahol $H=2{,}5-f/2$

**Behelyettesítés:** $H_\\mathrm{be}(4{,}5)=2{,}5-2{,}25=0{,}25$

**Számolva:** $U_\\mathrm{minta}=2\\cdot0{,}25=0{,}5$ V. Ennyiből készülnek a minták, a valódi és az álkép is ebből indul.`,
      },
      {
        id: 'b_alias_f',
        prompt: 'b) A 4,5 kHz-nek melyik álképe esik a hasznos (4 kHz alatti) sávba? (frekvencia)',
        hints: ['Az $f_s/2=4$ kHz fölötti bemenet tükröződik: $f_s-f$.'],
        expected: { kind: 'number', value: 3.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 12.5, unit: 'kHz' }, msg: 'A $8+4{,}5=12{,}5$ kHz is másolat, de az a 10 kHz feletti nulla átvitelű tartományba esik. A hasznos sávba a $8-4{,}5$ esik.' },
        ],
        explain: '**Képlet:** $f_\\mathrm{alias}=f_s-f$. **Behelyettesítés:** $8-4{,}5$. **Számolva:** $3{,}5$ kHz. Ez **aliasing**: a hasznos sávba eső álkép, amit utólag nem lehet kiszűrni.',
      },
      {
        id: 'b_u35',
        prompt: 'b) Mekkora a kimeneten a 3,5 kHz-es álkép amplitúdója?',
        hints: [
          'A mintavevőn 0,5 V van; a 3,5 kHz-es álképet a **kimenő** szűrő a 3,5 kHz-en csillapítja.',
          '$H_\\mathrm{ki}(3{,}5)=2{,}5-3{,}5/2=0{,}75$',
        ],
        expected: { kind: 'number', value: 0.375, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'V' }, msg: 'Kihagytad a bemenő szűrőt: a mintavevőre csak $2\\cdot0{,}25=0{,}5$ V jut, és ezt szorozza a kimenő szűrő 0,75-tel.' },
          { when: { kind: 'number', value: 0.125, unit: 'V' }, msg: 'Ez a **valódi** 4,5 kHz-es komponens ($0{,}5\\cdot0{,}25$). Az álkép 3,5 kHz-en van, ott a kimenő szűrő 0,75.' },
        ],
        explain: `**Képlet:** $U_{3{,}5}=U_\\mathrm{be}\\cdot H_\\mathrm{be}(4{,}5)\\cdot H_\\mathrm{ki}(3{,}5)$

**Behelyettesítés:** $2\\ \\mathrm{V}\\cdot0{,}25\\cdot0{,}75$

**Számolva:** $U_{3{,}5}=0{,}375$ V. Az álkép így erősebb, mint a valódi jel.`,
      },
      {
        id: 'b_u45',
        prompt: 'b) És mekkora a kimeneten a valódi 4,5 kHz-es komponens?',
        hints: ['Ez a komponens kétszer halad át a ferde szakaszon: be és ki is 4,5 kHz-en.', '$0{,}5\\ \\mathrm{V}\\cdot H_\\mathrm{ki}(4{,}5)$'],
        expected: { kind: 'number', value: 0.125, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: 'V' }, msg: 'Ez a mintavevőre jutó érték. A kimenő szűrő a 4,5 kHz-et még egyszer 0,25-tel szorozza.' },
        ],
        explain: '**Képlet:** $U_{4{,}5}=2\\cdot H_\\mathrm{be}(4{,}5)\\cdot H_\\mathrm{ki}(4{,}5)$. **Behelyettesítés:** $2\\cdot0{,}25\\cdot0{,}25$. **Számolva:** $0{,}125$ V. Az álkép (0,375 V) háromszor erősebb a valódi jelnél.',
      },
      {
        id: 'b_mi',
        prompt: 'Melyik szűrő gyengesége okozza a b) részben a 3,5 kHz-es összetevőt?',
        hints: ['A 3,5 kHz a hasznos sávban van: a kimenő szűrő ezt már nem tudhatja megkülönböztetni.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A bemenő szűrőé: aliasing, utólag nem javítható', correct: true },
            { text: 'A kimenő szűrőé: szivárgás, jobb szűrővel javítható', why: 'A szivárgás a hasznos sávon **kívül** jelenik meg (mint az a) rész 7 és 9 kHz-e). A 3,5 kHz a sávon belül van, ezt a bemenő szűrő engedte át.' },
            { text: 'Egyiké sem: ez a kvantálási zaj része', why: 'A kvantálási zaj szélessávú, nem egy éles vonal 3,5 kHz-en. Ez a 4,5 kHz-es bemenet álképe.' },
            { text: 'A mintavevőé: túl nagy a mintavételi frekvencia', why: 'Épp fordítva: a 4,5 kHz az $f_s/2=4$ kHz fölött van. A bemenő szűrőnek kellett volna levágnia.' },
          ],
        },
        explain: 'Bemenő szűrő gyenge → **aliasing** (a sávban, nem javítható); kimenő szűrő gyenge → **szivárgás** (a sávon kívül, jobb szűrővel javítható).',
      },
    ],
    summary: `| eset | komponens | amplitúdó | jelenség |
|---|---|---|---|
| a) | 1 kHz | 2 V | hasznos |
| a) | 7 és 9 kHz | 20 mV | szivárgás |
| b) | 4,5 kHz | 0,125 V | valódi jel |
| b) | 3,5 kHz | 0,375 V | aliasing |

**Csapda:** az álképet a bemenő szűrőn még az eredeti 4,5 kHz-en kell csillapítani (0,25), nem 3,5 kHz-en; a valódi 4,5 kHz-es komponens kétszer csillapodik.`,
  },

  // ------------------------------------------------------------------ 2.
  {
    id: 'tk02_02',
    exam: 'TK 2.2',
    topic: 'tk02',
    title: 'PCM, 1,8 kHz, 40 dB-es szűrők: szivárgás és egyenirányítás',
    statement: `Egy $8$ kHz-es PCM rendszer bemenő és kimenő szűrője a zárótartományban ($4$ kHz felett) $40$ dB csillapítású, a $0{,}3\\ldots3{,}4$ kHz sávban tökéletes. A bemenet $2$ V, $1{,}8$ kHz.

- a) Mekkora a kimenet $6{,}2$ kHz-es komponense?
- b) Milyen frekvenciák vannak még a kimeneten?
- c) Mi jelenhet meg, ha a bemenő jelet egyenirányítjuk?`,
    source: 'Tankönyv 2. fejezet, 2. feladat · OneDrive 2.2, Koma gyak2/1, TMIT G.1.1',
    start: `Először a 40 dB-t váltsd át **amplitúdó**szorzóra – ezzel számolsz minden kis komponenst.

- a) Honnan jön a 6,2 kHz? Melyik szűrő csillapítja?
- b) Írd fel az álképek általános képletét ($n f_s\\pm f$).
- c) Az egyenirányított szinusz ($|\\sin|$) új alapfrekvenciát és sok felharmonikust kap; ezek álképei közül keresd a 0,3…3,4 kHz-es sávba esőket.`,
    steps: [
      {
        id: 'db',
        prompt: 'Hányszoros amplitúdóra csillapít a 40 dB-es zárótartomány? (szorzó)',
        hints: ['Amplitúdó- (feszültség-) arányhoz $20\\lg$ kell.', '$10^{-40/20}$'],
        expected: { kind: 'number', value: 0.01, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.0001, unit: '' }, msg: '$10\\lg$-gel számoltál: ez a **teljesítmény**arány. Amplitúdóra $20\\lg$ kell: $10^{-40/20}=0{,}01$.' },
          { when: { kind: 'number', value: 100, unit: '' }, msg: 'Ez a csillapítás mértéke (100-szoros), de a kérdés a szorzó: a kimenet a bemenet hányad része.' },
        ],
        explain: '**Képlet:** $U_2/U_1=10^{-a/20}$. **Behelyettesítés:** $a\\mapsto40$ dB. **Számolva:** $10^{-2}=0{,}01$. Teljesítményben ez $10^{-4}$.',
      },
      {
        id: 'a',
        prompt: 'a) Mekkora a kimenet 6,2 kHz-es komponensének amplitúdója?',
        hints: [
          'A 6,2 kHz $=8-1{,}8$: az 1,8 kHz álképe. Az 1,8 kHz a bemenő szűrőn csillapítatlanul megy át.',
          '$U_{6{,}2}=2\\ \\mathrm{V}\\cdot0{,}01$',
        ],
        expected: { kind: 'number', value: 0.02, unit: 'V', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.0002, unit: 'V' }, msg: 'Kétszer csillapítottál. Az 1,8 kHz a bemenő szűrő áteresztősávjában van, csak a kimenő szűrő hat a 6,2 kHz-re.' },
        ],
        explain: `**Képlet:** $U_{6{,}2}=U\\cdot10^{-a/20}$

**Behelyettesítés:** $U\\mapsto2$ V, $a\\mapsto40$ dB

**Számolva:** $U_{6{,}2}=2\\cdot0{,}01=0{,}02$ V $=20$ mV. Ez szivárgás a kimenő szűrőn.`,
      },
      {
        id: 'b',
        prompt: 'b) A kimenet többi komponense $n\\cdot8\\pm1{,}8$ kHz-en van. Melyik a 6,2 kHz utáni következő (nagyobb) frekvencia?',
        hints: ['$n=1$: $8-1{,}8$ és $8+1{,}8$.'],
        expected: { kind: 'number', value: 9.8, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 14.2, unit: 'kHz' }, msg: 'Ez $16-1{,}8$, az $n=2$-es másolat. Előtte még ott van $8+1{,}8$.' }],
        explain: 'A kimenő lista: 1,8 (2 V); 6,2; **9,8**; 14,2; 17,8; … kHz – a másolatok mind 20 mV-osak.',
      },
      {
        id: 'c_f0',
        prompt: 'c) Mekkora az egyenirányított ($|\\sin|$) 1,8 kHz-es jel alapfrekvenciája?',
        hints: ['Az egyenirányított szinusz periódusa fele az eredetinek.'],
        expected: { kind: 'number', value: 3.6, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.8, unit: 'kHz' }, msg: 'Az egyenirányítás után a negatív félhullám is pozitív lesz: a jel kétszer olyan gyakran ismétlődik, az alapfrekvencia $2\\cdot1{,}8$.' },
          { when: { kind: 'number', value: 0.9, unit: 'kHz' }, msg: 'Fordítva: a periódus feleződik, tehát a frekvencia kétszereződik.' },
        ],
        explain: '**Képlet:** $f_0=2f$. **Számolva:** $2\\cdot1{,}8=3{,}6$ kHz. A felharmonikusok $k\\cdot3{,}6$ kHz-en vannak (7,2; 10,8; 14,4; 18; …).',
      },
      {
        id: 'c_08',
        prompt: 'c) A 7,2 kHz-es felharmonikus (k = 2) álképe hova esik a hasznos sávban?',
        hints: ['A 7,2 kHz az $f_s/2$ fölött van; álképe $f_s-7{,}2$.'],
        expected: { kind: 'number', value: 0.8, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 15.2, unit: 'kHz' }, msg: 'Ez $8+7{,}2$, ami a sávon kívül van. A hasznos sávba $8-7{,}2$ esik.' }],
        explain: '**Képlet:** $f=n f_s-k f_0$. **Behelyettesítés:** $8-2\\cdot3{,}6$. **Számolva:** $0{,}8$ kHz. Ez nem harmonikusa az 1,8 kHz-nek: hallható, „fals” torzítás.',
      },
      {
        id: 'c_set',
        prompt: 'c) Sorold fel a hasznos sávba (0,3…3,4 kHz) eső álképeket az $n=1$ és $n=2$ körüli másolatokból (kHz-ben, vesszővel és szóközzel elválasztva, pl. „0,8, 1,6, …”)!',
        hints: [
          '$n=1$: $8-7{,}2$ és $10{,}8-8$.',
          '$n=2$: $16-14{,}4$ és $18-16$.',
        ],
        expected: { kind: 'set', items: [['0,8', '0,8 kHz', '0.8'], ['1,6', '1,6 kHz', '1.6'], ['2,0', '2', '2 kHz', '2,0 kHz', '2.0'], ['2,8', '2,8 kHz', '2.8']] },
        explain: `| felharmonikus | álkép |
|---|---|
| 7,2 kHz ($k=2$) | $8-7{,}2=0{,}8$ kHz |
| 10,8 kHz ($k=3$) | $10{,}8-8=2{,}8$ kHz |
| 14,4 kHz ($k=4$) | $16-14{,}4=1{,}6$ kHz |
| 18 kHz ($k=5$) | $18-16=2{,}0$ kHz |

A források csak a 0,8 és 2,8 kHz-et említik; a $2f_s$ körüli 1,6 és 2,0 kHz is a sávba esik (kiegészítés).`,
      },
    ],
    summary: `- a) $U_{6{,}2}=2\\cdot0{,}01=20$ mV (a 40 dB amplitúdóban 0,01).
- b) $n\\cdot8\\pm1{,}8$ kHz: 1,8 (2 V); 6,2; 9,8; 14,2; 17,8; … (20 mV).
- c) Egyenirányítva $f_0=3{,}6$ kHz; a sávba eső álképek: 0,8; 1,6; 2,0; 2,8 kHz.

**Csapdák:** $10\\lg$ amplitúdóra ($10^{-4}$); az egyenirányított jel alapfrekvenciája kétszeres.`,
  },

  // ------------------------------------------------------------------ 3.
  {
    id: 'tk02_03',
    exam: 'TK 2.3',
    topic: 'tk02',
    title: 'Két sávban lévő jel: teljesítménysűrűség és mintavételi frekvencia',
    statement: `Egy $50\\ \\Omega$-os ellenálláson mért feszültség spektrális sűrűsége a pozitív frekvenciákon zérus, kivéve a $0\\ldots3$ kHz és a $7\\ldots8$ kHz sávot, ahol állandó. A jel teljesítménye $0{,}2$ mW.

- a) Hogyan viselkedik a spektrális sűrűség a negatív frekvenciákon?
- b) Mekkora a spektrális sűrűség?
- c) Milyen $f_s$ mellett állítható vissza a jel, és milyen szűrővel?`,
    source: 'Tankönyv 2. fejezet, 3. feladat · TMIT P.1.2, OneDrive 2.1, Koma gyak2/3, Marosi ik.5',
    start: `Rajzold fel a kétoldalas spektrumot: a két sáv a negatív oldalon is megjelenik.

- b) Parseval: a teljesítmény a sűrűség **teljes** (pozitív + negatív) integrálja. Add össze a sávszélességeket mindkét oldalon.
- c) Előbb a szokásos aluláteresztős eset ($2f_{\\max}$), aztán gondold végig, befér-e a 7…8 kHz-es sáv másolata a 3…7 kHz-es résbe.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Milyen a valós jel spektrális sűrűsége a negatív frekvenciákon?',
        hints: ['Valós jel: minden szinuszos komponensnek $+f$ és $-f$ vonala is van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Páros: $s(-f)=s(f)$', correct: true },
            { text: 'Páratlan: $s(-f)=-s(f)$', why: 'A teljesítménysűrűség nem lehet negatív. Valós jelre páros.' },
            { text: 'Nulla, a negatív frekvencia nem létezik', why: 'A kétoldalas spektrumban a teljesítmény fele a negatív frekvenciákon van; ezt az integrálban is számolni kell.' },
          ],
        },
        explain: 'Valós jelnél a spektrális sűrűség **páros**: a $-8\\ldots-7$ és $-3\\ldots0$ kHz-en ugyanakkora, mint a pozitív oldalon.',
      },
      {
        id: 'b_szel',
        prompt: 'b) Mekkora a teljes (kétoldalas) frekvenciaszélesség, amelyen a sűrűség nem nulla?',
        hints: ['Pozitív oldalon $3+1=4$ kHz; a negatív oldalon ugyanennyi.'],
        expected: { kind: 'number', value: 8, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Ez csak a pozitív oldal. A kétoldalas sűrűséget a negatív frekvenciákon is integrálni kell: $2\\cdot4$ kHz.' }],
        explain: '$2B_\\text{össz}=2\\cdot(3+1)=8$ kHz.',
      },
      {
        id: 'b_s0',
        prompt: 'b) Mekkora a teljesítménysűrűség, $s_0$?',
        placeholder: 'µW/kHz',
        hints: ['Parseval: $P=s_0\\cdot2B_\\text{össz}$.', '$s_0=0{,}2\\ \\mathrm{mW}/8\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 25, unit: 'µW/kHz', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 50, unit: 'µW/kHz' }, msg: 'Egyoldalas szélességgel (4 kHz) osztottál. A kétoldalas sűrűségnél 8 kHz-cel kell.' }],
        explain: `**Képlet:** $s_0=\\dfrac{P}{2B_\\text{össz}}$

**Behelyettesítés:** $P\\mapsto0{,}2$ mW, $2B_\\text{össz}\\mapsto8$ kHz

**Számolva:** $s_0=25\\ \\mu\\mathrm{W/kHz}=25\\ \\mathrm{nW/Hz}$.`,
      },
      {
        id: 'b_u2',
        prompt: 'b) Mekkora a feszültségnégyzet-sűrűség mV²/kHz-ben? (csak a számot írd)',
        placeholder: 'mV²/kHz',
        hints: ['$P=U^2/R$, ezért $s_0\'=R\\cdot s_0$.', '$50\\cdot25\\cdot10^{-9}\\ \\mathrm{V^2/Hz}$, majd váltsd mV²/kHz-re.'],
        expected: { kind: 'number', value: 1250, unit: 'mV²/kHz', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: 'mV²/kHz' }, msg: 'Osztottál $R$-rel. Mivel $P=U^2/R$, az $U^2$-sűrűség $R$-szerese a teljesítménysűrűségnek.' }],
        explain: '**Képlet:** $s_0\'=R\\,s_0$. **Behelyettesítés:** $50\\ \\Omega\\cdot25\\cdot10^{-9}$ W/Hz. **Számolva:** $1{,}25\\cdot10^{-6}\\ \\mathrm{V^2/Hz}=1250\\ \\mathrm{mV^2/kHz}$.',
      },
      {
        id: 'c_alul',
        prompt: 'c) Aluláteresztő visszaállításnál legalább mekkora $f_s$ kell?',
        hints: ['A legmagasabb frekvencia 8 kHz.'],
        expected: { kind: 'number', value: 16, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 8, unit: 'kHz' }, msg: 'Ez $f_{\\max}$. A mintavételi tétel $f_s\\ge2f_{\\max}$-ot kér.' }],
        explain: '**Képlet:** $f_s\\ge2f_{\\max}$. **Számolva:** $2\\cdot8=16$ kHz. A visszaállító aluláteresztő határa 8 kHz és $f_s/2$ között legyen.',
      },
      {
        id: 'c_also',
        prompt: 'c) Kisebb $f_s$-sel: a $-8\\ldots-7$ kHz-es sáv $f_s$-sel eltolt másolatának a 3 kHz fölé kell esnie. Mi ebből $f_s$ alsó határa?',
        hints: ['A másolat: $f_s-8\\ldots f_s-7$ kHz. Feltétel: $f_s-8\\ge3$.'],
        expected: { kind: 'number', value: 11, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 10, unit: 'kHz' }, msg: 'A $f_s-7\\ge3$ feltételt írtad fel, de a másolat **alsó** széle $f_s-8$ – annak kell 3 kHz fölött lennie.' }],
        explain: '**Feltétel:** $f_s-8\\ge3$ → $f_s\\ge11$ kHz. Ekkor az alapsáv másolata ($f_s-3\\ldots$) is 8 kHz felett marad.',
      },
      {
        id: 'c_felso',
        prompt: 'c) És a felső határ (a másolat ne lógjon bele a 7…8 kHz-es sávba)?',
        hints: ['A másolat felső széle $f_s-7$; ennek 7 kHz alatt kell maradnia.'],
        expected: { kind: 'number', value: 14, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 15, unit: 'kHz' }, msg: '$f_s=15$ kHz-nél a 7…8 kHz-es sáv másolata épp 7…8 kHz-re esne, rá a jelre. A feltétel $f_s-7\\le7$.' }],
        explain: '**Feltétel:** $f_s-7\\le7$ → $f_s\\le14$ kHz. Tehát $11\\le f_s\\le14$ kHz is jó, de ekkor a két sávot kiválogató (két áteresztősávú) szűrő kell. Ellenőrzés $f_s=12$: álképek 4…5 kHz-en (a résben) és 9…15 kHz-en.',
      },
    ],
    summary: `- a) $s(-f)=s(f)$.
- b) $s_0=25\\ \\mu\\mathrm{W/kHz}$, feszültségnégyzetben $1250\\ \\mathrm{mV^2/kHz}$.
- c) $f_s\\ge16$ kHz (aluláteresztő) vagy $11\\le f_s\\le14$ kHz (két áteresztősávú szűrő).

**Csapda:** egyoldalas szélességgel osztva kétszeres $s_0$ jön ki; a 11…14 kHz-es esetben nem jó az aluláteresztő visszaállítás.`,
  },

  // ------------------------------------------------------------------ 4.
  {
    id: 'tk02_04',
    exam: 'TK 2.4',
    topic: 'tk02',
    title: 'Sáváteresztő mintavétel: 45…75 kHz',
    statement: `Egy jelnek $45$ és $75$ kHz között vannak komponensei.

- a) Mekkora legyen $f_s$, ha aluláteresztő szűrővel állítjuk vissza?
- b) Sáváteresztő szűrő esetén mekkora lehet?
- c) Mekkora a legkisebb $f_s$?`,
    source: 'Tankönyv 2. fejezet, 4. feladat · Vizsga 2016.01.05/1, régi jegyzet F12',
    start: `A jel 30 kHz széles, de magasan van: **sáváteresztő** jel.

- Számold ki $B=f_H-f_L$-t és $k_{\\max}=\\lfloor f_H/B\\rfloor$-t (a Nyquist-zónák száma).
- Minden $k$-ra: $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$. A $k=1$ a közönséges aluláteresztős eset.
- c) A legnagyobb $k$-hoz tartozó tartomány alsó széle a legkisebb $f_s$. Ne higgy a $2B$-nek, ha $f_H/B$ nem egész!`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Aluláteresztő visszaállításnál legalább mekkora $f_s$ kell?',
        hints: ['$k=1$: $f_s\\ge2f_H$.'],
        expected: { kind: 'number', value: 150, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez $2B$. Aluláteresztő visszaállításnál a legmagasabb komponens dönt: $2f_H$.' }],
        explain: '**Képlet:** $f_s\\ge2f_H$. **Behelyettesítés:** $2\\cdot75$ kHz. **Számolva:** $150$ kHz.',
      },
      {
        id: 'kmax',
        prompt: 'b) Mekkora $k_{\\max}=\\lfloor f_H/B\\rfloor$?',
        hints: ['$B=75-45=30$ kHz.', '$\\lfloor75/30\\rfloor=\\lfloor2{,}5\\rfloor$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Felfelé kerekítettél. $k$ lefelé kerekítendő: a zóna ($f_s/2$) nem lehet keskenyebb a jelnél.' },
          { when: { kind: 'number', value: 2.5, unit: '' }, msg: '$k$ egész szám (a zóna sorszáma): $\\lfloor2{,}5\\rfloor=2$.' },
        ],
        explain: '$B=30$ kHz, $f_H/B=2{,}5$, lefelé kerekítve $k_{\\max}=2$. Tehát $k=1$ és $k=2$ jön szóba.',
      },
      {
        id: 'kepl',
        prompt: 'b) Írd fel a $k$-adik zóna **alsó** határát $f_H$-val és $k$-val!',
        hints: ['A jel teljes sávja a $k$-adik zónában van: $f_H\\le k\\,f_s/2$.'],
        expected: { kind: 'formula', expr: '2*f_H/k', vars: { f_H: [50, 200], k: [1, 5] } },
        mistakes: [{ when: { kind: 'formula', expr: '2*f_H/(k-1)', vars: { f_H: [50, 200], k: [1, 5] } }, msg: 'A $(k-1)$-es nevező a **felső** határé, és ott $f_L$ áll: $2f_L/(k-1)$.' }],
        explain: '$(k-1)f_s/2\\le f_L$ és $f_H\\le k f_s/2$ → $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$.',
      },
      {
        id: 'b_felso',
        prompt: 'b) $k=2$-re mekkora a megengedett tartomány **felső** határa?',
        hints: ['$2f_L/(k-1)=2\\cdot45/1$'],
        expected: { kind: 'number', value: 90, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 45, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó: $2f_L/(k-1)=90$ kHz.' }],
        explain: `**Képlet:** $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$

**Behelyettesítés:** $k=2$, $f_H\\mapsto75$ kHz, $f_L\\mapsto45$ kHz

**Számolva:** $75\\le f_s\\le90$ kHz.`,
      },
      {
        id: 'c',
        prompt: 'c) Mekkora a legkisebb mintavételi frekvencia?',
        hints: ['A $k=2$-es tartomány alsó széle: $2f_H/2$.'],
        expected: { kind: 'number', value: 75, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: '$2B=60$ kHz csak akkor jó, ha $f_H/B$ egész. Itt 2,5, ezért a legkisebb érték $2f_H/k_{\\max}=75$ kHz.' }],
        explain: '**Számolva:** $f_{s,\\min}=2\\cdot75/2=75$ kHz. Ellenőrzés: a $-75\\ldots-45$ sáv $f_s$-sel eltolva $0\\ldots30$, $2f_s$-sel $75\\ldots105$ kHz – csak a sávszélen érintkezik (határeset).',
      },
      {
        id: 'szuro',
        prompt: 'Milyen visszaállító szűrő kell a $75\\ldots90$ kHz-es mintavételhez?',
        hints: ['Az alapsávba is esik másolat ($0\\ldots30$ kHz).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Sáváteresztő (45…75 kHz)', correct: true },
            { text: 'Aluláteresztő, 75 kHz-es határral', why: 'Átengedné a $0\\ldots30$ kHz-re eső másolatot is. Sáváteresztő mintavételnél sávszűrő kell.' },
            { text: 'Aluláteresztő, $f_s/2$ határral', why: 'Az $f_s/2\\approx40$ kHz alatt épp csak a másolat van, a jel nem. Sávszűrő kell.' },
          ],
        },
        explain: 'A $k\\ge2$ esetekben a visszaállításhoz **sáváteresztő** szűrő kell, amely csak az eredeti 45…75 kHz-es sávot engedi át.',
      },
    ],
    summary: `- a) $f_s\\ge150$ kHz (aluláteresztő).
- b) $k=2$: $75\\le f_s\\le90$ kHz (sáváteresztő szűrővel).
- c) $f_{s,\\min}=75$ kHz.

**Csapda:** a $2B=60$ kHz csak egész $f_H/B$-nél jó; itt $f_H/B=2{,}5$.`,
  },

  // ------------------------------------------------------------------ 5.
  {
    id: 'tk02_05',
    exam: 'TK 2.5',
    topic: 'tk02',
    title: '40…70 kHz, √2 csúcstényező, 64 dB',
    statement: `Tervezzen mintavevő rendszert egyenletes kvantálóval, amely egy valós, $\\sqrt2$ csúcstényezőjű, teljes kivezérlésű jel visszaállításakor legalább $64$ dB-es jel-zaj viszonyt ad. A jel $40$ és $70$ kHz között tartalmaz komponenseket.

- a) Mik az átlapolódásmentes mintavételi frekvenciák?
- b) Milyen szűrők kellenek?
- c) Hány bites kvantáló kell, ha aluláteresztő szűrőkkel állítjuk vissza?`,
    source: 'Tankönyv 2. fejezet, 5. feladat · Moodle-vizsga 2020.06.02 Q8, F14',
    start: `Két független rész:

- a)–b) Sáváteresztő mintavétel: $B$, $k_{\\max}=\\lfloor f_H/B\\rfloor$, majd minden $k$-ra a $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$ tartomány. A $k=1$-hez aluláteresztő, a többihez sáváteresztő szűrő.
- c) $\\mathrm{SNR}_\\mathrm{dB}=10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B}+6{,}02\\,n$. Aluláteresztő visszaállításnál a legkisebb $f_s$-sel a középső tag 0. Oldd meg $n$-re, és **felfelé** kerekíts.`,
    steps: [
      {
        id: 'k1',
        prompt: 'a) $k=1$ (aluláteresztő): legalább mekkora $f_s$?',
        hints: ['$f_s\\ge2f_H$'],
        expected: { kind: 'number', value: 140, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez $2B$. Aluláteresztő esetben $2f_H=140$ kHz kell.' }],
        explain: '**Képlet:** $f_s\\ge2f_H$. **Számolva:** $2\\cdot70=140$ kHz.',
      },
      {
        id: 'k2',
        prompt: 'a) $k=2$-re mekkora a tartomány felső határa? (az alsó $2f_H/2=70$ kHz)',
        hints: ['$k_{\\max}=\\lfloor70/30\\rfloor=2$.', '$2f_L/(k-1)=2\\cdot40/1$'],
        expected: { kind: 'number', value: 80, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 40, unit: 'kHz' }, msg: 'Kimaradt a 2-es szorzó: $2f_L/(k-1)$.' }],
        explain: '**Képlet:** $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$. **Behelyettesítés:** $k=2$: $140/2\\le f_s\\le80/1$. **Számolva:** $70\\le f_s\\le80$ kHz.',
      },
      {
        id: 'szuro',
        prompt: 'b) Milyen szűrők kellenek a $70\\ldots80$ kHz-es mintavételhez?',
        hints: ['$k=2$: a jel a második Nyquist-zónában van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Be- és kimenet is sáváteresztő (40…70 kHz)', correct: true },
            { text: 'Be- és kimenet is aluláteresztő (70 kHz)', why: 'Ez a $k=1$ ($f_s\\ge140$ kHz) esethez való. $70\\ldots80$ kHz-nél az alapsávba is esik másolat.' },
            { text: 'Bemeneten aluláteresztő, kimeneten sáváteresztő', why: 'A bemenő szűrőnek is a 40 kHz alatti zajt/jelet is ki kell szűrnie, különben az is a jel helyére lapolódna.' },
          ],
        },
        explain: '$f_s\\ge140$ kHz: aluláteresztő be- és kimenő szűrő; $70\\le f_s\\le80$ kHz: **sáváteresztő** (40…70 kHz) mindkét helyen.',
      },
      {
        id: 'c_c',
        prompt: 'c) Mekkora a $10\\lg(3/C^2)$ tag $C=\\sqrt2$-re?',
        hints: ['$3/C^2=3/2$'],
        expected: { kind: 'number', value: 1.76, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 4.77, unit: 'dB' }, msg: 'Ez $10\\lg3$, $C=1$-re (négyszög). Szinuszra $C^2=2$.' }],
        explain: '$10\\lg(3/2)=1{,}76$ dB. Aluláteresztő visszaállításnál $f_s=2B=140$ kHz, így $10\\lg(f_s/2B)=0$.',
      },
      {
        id: 'c_kepl',
        prompt: 'c) Írd fel a szükséges bitszám alsó korlátját a kért jel-zaj viszonnyal ($S$, dB-ben, írd `S`-ként), ha $10\\lg(f_s/2B)=0$ és $C=\\sqrt2$!',
        hints: ['$1{,}76+6{,}02\\,n\\ge S$'],
        expected: { kind: 'formula', expr: '(S-1.76)/6.02', vars: { S: [40, 100] } },
        mistakes: [{ when: { kind: 'formula', expr: 'S/6.02', vars: { S: [40, 100] } }, msg: 'Kihagytad az 1,76 dB-es csúcstényező-tagot. Itt szerencsésen ugyanaz a bitszám jön ki, máskor nem.' }],
        explain: '$n\\ge\\dfrac{S-1{,}76}{6{,}02}$.',
      },
      {
        id: 'c_n',
        prompt: 'c) Hány bites kvantáló kell?',
        hints: ['$n\\ge(64-1{,}76)/6{,}02=10{,}34$', 'Felfelé kerekíts!'],
        expected: { kind: 'number', value: 11, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'bit' }, msg: 'Lefelé kerekítettél. 10 bittel csak $1{,}76+60{,}2=62$ dB lenne, ami kevesebb a kért 64 dB-nél.' },
          { when: { kind: 'number', value: 10.34, unit: 'bit', tol: 0.01 }, msg: 'A bitszám egész: felfelé kerekítve 11.' },
        ],
        explain: `**Képlet:** $n\\ge\\dfrac{\\mathrm{SNR}-10\\lg(3/C^2)-10\\lg(f_s/2B)}{6{,}02}$

**Behelyettesítés:** $\\dfrac{64-1{,}76-0}{6{,}02}$

**Számolva:** $10{,}34$ → $n=11$ bit. Ellenőrzés: $1{,}76+11\\cdot6{,}02=68{,}0\\ \\mathrm{dB}\\ge64$.`,
      },
    ],
    summary: `- a) $f_s\\ge140$ kHz vagy $70\\le f_s\\le80$ kHz.
- b) $k=1$: aluláteresztő; $k=2$: sáváteresztő (40…70 kHz) szűrők.
- c) $n=11$ bit (68 dB).

**Csapda:** a bitszám felfelé kerekítendő; az 1,76 dB-es tagot ne hagyd el.`,
  },

  // ------------------------------------------------------------------ 7.
  {
    id: 'tk02_07',
    exam: 'TK 2.7',
    topic: 'tk02',
    title: 'Négyszögjel: a kimeneten 1, 3, 7 és 9 kHz',
    statement: `A láncban ideális aluláteresztő bemenő ($f_{AA}$) és visszaállító ($f_R$) szűrő van, a sávszélességük nem egyezik. A bemenetre $1$ kHz-es szimmetrikus négyszögjelet adunk. A kimeneten csak $1$, $3$, $7$ és $9$ kHz-es komponensek jelennek meg.

- a) Mekkora lehet a két szűrő sávszélessége?
- b) Mekkora a mintavételi frekvencia?`,
    source: 'Tankönyv 2. fejezet, 7. feladat · Koma gyak6/4, 5-ösöm 3. fejezet',
    start: `Visszafelé kell következtetni: mi van a bemeneten, mi hiányzik a kimeneten?

- A szimmetrikus négyszögjelnek csak **páratlan** felharmonikusai vannak: 1, 3, 5, 7, 9, … kHz.
- Az 5 kHz hiányzik → a bemenő szűrő 5 kHz alatt vág. Akkor a 7 és a 9 csak **álkép** lehet.
- Keresd meg azt az $f_s$-t, amelyre $f_s-3$ és $f_s-1$ éppen 7 és 9, majd a visszaállító szűrő határát.`,
    steps: [
      {
        id: 'harm',
        prompt: 'Milyen frekvenciájú komponensei vannak az 1 kHz-es szimmetrikus négyszögjelnek?',
        hints: ['A szimmetrikus négyszög félhullám-szimmetrikus.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '1, 3, 5, 7, 9, … kHz (páratlan)', correct: true },
            { text: '1, 2, 3, 4, 5, … kHz (minden)', why: 'A szimmetrikus négyszög félhullám-szimmetrikus, ezért a páros felharmonikusok kiesnek.' },
            { text: '2, 4, 6, 8, … kHz (páros)', why: 'Páros felharmonikusokat pl. az egyenirányított szinusz ad; a szimmetrikus négyszög csak páratlanokat.' },
          ],
        },
        explain: 'Félhullám-szimmetria miatt csak **páratlan** felharmonikusok: $1, 3, 5, 7, 9,\\ldots$ kHz.',
      },
      {
        id: 'atjut',
        prompt: 'a) Mely bemenő felharmonikusok jutnak át a bemenő szűrőn? (kHz-ben, vesszővel)',
        hints: ['Az 5 kHz a kimeneten nincs ott, pedig 5 kHz-es álkép sem tűnhetne el egy ideális aluláteresztőn, ha átjutott volna.'],
        expected: { kind: 'set', items: [['1', '1 kHz'], ['3', '3 kHz']] },
        explain: 'Csak az 1 és a 3 kHz jut át: az 5 kHz hiányzik, tehát $3<f_{AA}<5$ kHz. A 7 és 9 kHz ezért nem lehet a négyszög saját felharmonikusa.',
      },
      {
        id: 'faa',
        prompt: 'a) Hol lehet a bemenő szűrő határfrekvenciája?',
        hints: ['A 3 kHz átjut, az 5 kHz nem.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$3<f_{AA}<5$ kHz', correct: true },
            { text: '$9<f_{AA}<11$ kHz', why: 'Akkor az 5 kHz-es felharmonikus is átjutna, és a kimeneten is megjelenne.' },
            { text: '$1<f_{AA}<3$ kHz', why: 'Akkor a 3 kHz sem jutna át, és az álképe (7 kHz) sem jelenne meg.' },
            { text: '$5<f_{AA}<7$ kHz', why: 'Akkor az 5 kHz átjutna, és ideális visszaállító szűrőn is megjelenne a kimeneten.' },
          ],
        },
        explain: '$3\\ \\mathrm{kHz}<f_{AA}<5\\ \\mathrm{kHz}$.',
      },
      {
        id: 'fs',
        prompt: 'b) Mekkora a mintavételi frekvencia?',
        hints: ['A 7 és 9 kHz az 1 és 3 kHz álképe: $f_s-3=7$ és $f_s-1=9$.'],
        expected: { kind: 'number', value: 10, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'kHz' }, msg: '$f_s=8$ kHz-nél a $8-3=5$ kHz-es álkép is megjelenne, de az 5 kHz nincs a kimeneten.' },
          { when: { kind: 'number', value: 12, unit: 'kHz' }, msg: '$f_s=12$ kHz-nél $12-3=9$ és $12-1=11$ kHz lenne – a 7 kHz hiányozna.' },
        ],
        explain: '**Feltétel:** $f_s-3=7$ és $f_s-1=9$. **Számolva:** $f_s=10$ kHz. Kimenet: 1, 3 (eredeti), 7, 9 (álkép).',
      },
      {
        id: 'fr',
        prompt: 'a) $f_s=10$ kHz-nél melyik a következő álkép, amelyet a visszaállító szűrőnek már le kell vágnia?',
        hints: ['Álképek: $10\\pm1$, $10\\pm3$.'],
        expected: { kind: 'number', value: 11, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 13, unit: 'kHz' }, msg: 'A 13 kHz ($10+3$) is levágandó, de előtte ott a $10+1=11$ kHz.' }],
        explain: 'A 9 kHz átjut, a 11 kHz nem: $9\\ \\mathrm{kHz}<f_R<11\\ \\mathrm{kHz}$.',
      },
    ],
    summary: `| | érték |
|---|---|
| $f_{AA}$ | $3\\ldots5$ kHz között |
| $f_R$ | $9\\ldots11$ kHz között |
| $f_s$ | 10 kHz |

**Csapda:** a 7 és 9 kHz nem lehet a négyszög saját felharmonikusa, mert az 5 kHz hiányzik – ezek álképek.`,
  },

  // ------------------------------------------------------------------ 8.
  {
    id: 'tk02_08',
    exam: 'TK 2.8',
    topic: 'tk02',
    title: 'A kvantálási zaj spektrális viselkedése',
    statement: `Egy gyengén stacionárius jel spektrális sűrűsége $s(f)=6s_0\\,(1-|f|/(12B))$, ha $7B<|f|<10B$, különben zérus.

- a) Mekkora a legkisebb $f_s$, ha a D/A utáni szűrő aluláteresztő?
- b) Ha a szűrő tetszőleges?
- c) Azonos átalakítókkal melyik esetben jobb a jel-zaj viszony?
- d) Mi változik, ha az a) sűrűségű mintákból a b) szűrővel állítjuk vissza a jelet?`,
    source: 'Tankönyv 2. fejezet, 8. feladat · OneDrive 2.4, Koma gyak2/4, Marosi ik.5',
    start: `A spektrum alakja itt mellékes, csak a sáv számít: $7B\\ldots10B$, szélessége $3B$.

- a) Aluláteresztő: $2f_H$. b) Sáváteresztő képlet, $k_{\\max}=\\lfloor10B/3B\\rfloor$.
- c)–d) A kvantálási zaj fehér: teljesítménye $M$ egyenletesen oszlik el $f_s$ szélességben (kétoldalasan $-f_s/2\\ldots f_s/2$). A szűrőn átjutó zaj = $M\\cdot$(átengedett kétoldalas sáv)/$f_s$. Hasonlítsd össze a három esetet.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Hányszorosa $B$-nek a legkisebb $f_s$ aluláteresztő szűrővel? ($f_s/B$)',
        hints: ['$f_H=10B$'],
        expected: { kind: 'number', value: 20, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 6, unit: '' }, msg: 'Ez $2\\cdot3B$, a sávszélesség kétszerese. Aluláteresztő visszaállításnál $2f_H=20B$ kell.' }],
        explain: '**Képlet:** $f_s=2f_H$. **Számolva:** $2\\cdot10B=20B$.',
      },
      {
        id: 'k',
        prompt: 'b) Melyik a legnagyobb szóba jöhető $k$?',
        hints: ['$k_{\\max}=\\lfloor f_H/(f_H-f_L)\\rfloor=\\lfloor10B/3B\\rfloor$'],
        expected: { kind: 'number', value: 3, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 4, unit: '' }, msg: '$10/3=3{,}33$, lefelé kerekítve 3.' }],
        explain: '$\\lfloor3{,}33\\rfloor=3$.',
      },
      {
        id: 'b',
        prompt: 'b) Hányszorosa $B$-nek a legkisebb $f_s$ tetszőleges szűrővel?',
        hints: ['$k=3$: $\\dfrac{2\\cdot10B}{3}\\le f_s\\le\\dfrac{2\\cdot7B}{2}$'],
        expected: { kind: 'number', value: 6.667, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6, unit: '' }, msg: '$2\\cdot3B=6B$ csak akkor lenne jó, ha $f_H/B$ egész lenne. Itt $k=3$-ra $20B/3$ a legkisebb.' },
          { when: { kind: 'number', value: 7, unit: '' }, msg: 'Ez a $k=3$-as tartomány **felső** széle ($2f_L/2$). A legkisebb az alsó: $20B/3$.' },
        ],
        explain: '**Képlet:** $\\dfrac{2f_H}{k}\\le f_s\\le\\dfrac{2f_L}{k-1}$. **Behelyettesítés:** $k=3$: $20B/3\\le f_s\\le7B$. **Számolva:** $f_s=20B/3\\approx6{,}67B$.',
      },
      {
        id: 'c_a',
        prompt: 'c) Az a) esetben (aluláteresztő, kétoldalasan $20B$ széles sáv, $f_s=20B$) a teljes $M$ zajteljesítmény hányad része jut át?',
        hints: ['$P=\\dfrac{M}{f_s}\\cdot(\\text{átengedett kétoldalas sáv})$'],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Egyoldalas sávval számoltál. Az aluláteresztő $-10B\\ldots10B$ között enged át, ez $20B$.' }],
        explain: '$P=\\dfrac{M}{20B}\\cdot20B=M$. Az aluláteresztő a teljes zajt átengedi.',
      },
      {
        id: 'c_b',
        prompt: 'c) A b) esetben ($f_s=20B/3$, sávszűrő, kétoldalasan $6B$) mennyi a $P/M$ arány?',
        hints: ['$P=\\dfrac{M}{20B/3}\\cdot6B=\\dfrac{3}{20B}M\\cdot6B$'],
        expected: { kind: 'number', value: 0.9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.45, unit: '' }, msg: 'Egyoldalas sávszélességgel ($3B$) integráltál. Kétoldalasan $6B$.' },
          { when: { kind: 'number', value: 0.3, unit: '' }, msg: 'Ez a d) eset ($f_s=20B$-vel). Itt $f_s=20B/3$, ezért a zajsűrűség háromszor nagyobb.' },
        ],
        explain: '**Képlet:** $P=\\dfrac{M}{f_s}\\cdot2\\cdot3B$. **Behelyettesítés:** $f_s\\mapsto20B/3$. **Számolva:** $P=0{,}9\\,M$ – a b) kicsit jobb (≈0,46 dB).',
      },
      {
        id: 'd',
        prompt: 'd) Ha $f_s=20B$-vel mintázunk, de a b) sávszűrővel állítunk vissza, mennyi $P/M$?',
        hints: ['$P=\\dfrac{M}{20B}\\cdot6B$'],
        expected: { kind: 'number', value: 0.3, unit: '', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 0.9, unit: '' }, msg: 'Ez a b) eset. Most a mintavétel sűrűbb ($20B$), ezért kisebb a zajsűrűség.' }],
        explain: '**Számolva:** $P=\\dfrac{6B}{20B}M=0{,}3\\,M$. Sűrű minták + keskeny szűrő: a túlmintavételezés nyeresége.',
      },
      {
        id: 'd_db',
        prompt: 'd) Hány dB-lel jobb így a jel-zaj viszony az a) esethez képest?',
        hints: ['$10\\lg(1/0{,}3)$'],
        expected: { kind: 'number', value: 5.23, unit: 'dB', tol: 0.01 },
        mistakes: [{ when: { kind: 'number', value: 10.46, unit: 'dB', tol: 0.01 }, msg: '$20\\lg$-et használtál. Zajteljesítmény-arányról van szó: $10\\lg$.' }],
        explain: '**Képlet:** $\\Delta\\mathrm{SNR}=10\\lg(P_a/P_d)$. **Számolva:** $10\\lg(1/0{,}3)=5{,}2$ dB. (A b) eset csak $10\\lg(1/0{,}9)=0{,}46$ dB-t javít.)',
      },
    ],
    summary: `| eset | $f_s$ | átengedett sáv | zaj |
|---|---|---|---|
| a) | $20B$ | $20B$ | $M$ |
| b) | $20B/3$ | $6B$ | $0{,}9M$ (+0,46 dB) |
| d) | $20B$ | $6B$ | $0{,}3M$ (+5,2 dB) |

**Csapda:** egyoldalas sávszélességgel integrálva fele akkora zaj jön ki.`,
  },

  // ------------------------------------------------------------------ 9.
  {
    id: 'tk02_09',
    exam: 'TK 2.9',
    topic: 'tk02',
    title: '19…25 kHz-es jel és a túlmintavételezés hatása',
    statement: `Egy valós jel a $19$ és $25$ kHz közötti sávon kívül nem tartalmaz komponenst.

- a) Mi a legkisebb $f_s$, amelynél elvileg tökéletesen visszaállítható?
- b) Hány dB-lel javul a jel-zaj viszony, ha a határfrekvencia kétszeresével ($50$ kHz) veszünk mintát, ugyanazzal a kvantálóval és szűrővel?`,
    source: 'Tankönyv 2. fejezet, 9. feladat · TMIT gyak01 P.1.3',
    start: `Sáváteresztő jel, $B=6$ kHz.

- a) $k_{\\max}=\\lfloor f_H/B\\rfloor$, és ehhez a $k$-hoz a tartomány alsó széle a legkisebb $f_s$. Vigyázz: $25/6$ nem egész, ezért $2B$ nem jó.
- b) Az SNR-képletben csak a $10\\lg(f_s/2B)$ tag változik: a két mintavételi frekvencia arányának tízes logaritmusa.`,
    steps: [
      {
        id: 'k',
        prompt: 'a) Mekkora $k_{\\max}$?',
        hints: ['$B=25-19=6$ kHz; $\\lfloor25/6\\rfloor$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 5, unit: '' }, msg: '$25/6=4{,}17$, lefelé kerekítve 4.' }],
        explain: '$\\lfloor4{,}17\\rfloor=4$.',
      },
      {
        id: 'fs',
        prompt: 'a) Mi a legkisebb mintavételi frekvencia?',
        hints: ['$k=4$: $\\dfrac{2\\cdot25}{4}\\le f_s\\le\\dfrac{2\\cdot19}{3}$'],
        expected: { kind: 'number', value: 12.5, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 12, unit: 'kHz' }, msg: '$2B=12$ kHz-nél a $4\\cdot12$-vel eltolt sáv ($23\\ldots29$ kHz) ráesne a jelre. $f_H/B$ nem egész, ezért $2f_H/k_{\\max}$ a legkisebb.' },
          { when: { kind: 'number', value: 12.667, unit: 'kHz', tol: 0.002 }, msg: 'Ez a $k=4$-es tartomány **felső** széle ($2\\cdot19/3$). A legkisebb az alsó.' },
        ],
        explain: '**Képlet:** $f_{s,\\min}=2f_H/k_{\\max}$. **Behelyettesítés:** $2\\cdot25/4$. **Számolva:** $12{,}5$ kHz (a megengedett tartomány $12{,}5\\ldots12{,}67$ kHz).',
      },
      {
        id: 'delta_kepl',
        prompt: 'b) Melyik kifejezés adja a jel-zaj viszony javulását?',
        hints: ['A kvantáló, a csúcstényező és a szűrő ugyanaz: csak $f_s$ változik.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$10\\lg(50/f_{s,\\min})$', correct: true },
            { text: '$20\\lg(50/f_{s,\\min})$', why: 'A jel-zaj viszony teljesítményarány: $10\\lg$.' },
            { text: '$6{,}02\\cdot(50/f_{s,\\min})$', why: 'A 6,02 dB bitenként jár, nem a mintavételi frekvencia arányával szorzódik.' },
          ],
        },
        explain: 'A két SNR különbsége: $10\\lg\\dfrac{f_{s2}}{2B}-10\\lg\\dfrac{f_{s1}}{2B}=10\\lg\\dfrac{f_{s2}}{f_{s1}}$.',
      },
      {
        id: 'delta',
        prompt: 'b) Hány dB a javulás (a legkisebb $f_s$-hez képest)?',
        hints: ['$10\\lg(50/12{,}5)=10\\lg4$'],
        expected: { kind: 'number', value: 6.02, unit: 'dB', tol: 0.01, alt: [5.96, 6] },
        mistakes: [{ when: { kind: 'number', value: 12.04, unit: 'dB', tol: 0.01 }, msg: '$20\\lg$-et használtál. Teljesítményarány: $10\\lg4=6{,}02$ dB.' }],
        explain: '**Számolva:** $10\\lg(50/12{,}5)=6{,}02$ dB (a tartomány másik végéről, 12,67 kHz-ről 5,96 dB). Négyszeres túlmintavételezés ≈ egy bit.',
      },
    ],
    summary: `- a) $f_{s,\\min}=12{,}5$ kHz ($k=4$, tartomány $12{,}5\\ldots12{,}67$ kHz).
- b) $\\Delta\\mathrm{SNR}=10\\lg(50/12{,}5)\\approx6$ dB.

**Csapda:** $2B=12$ kHz nem jó, mert $f_H/B$ nem egész.`,
  },

  // ------------------------------------------------------------------ 10.
  {
    id: 'tk02_10',
    exam: 'TK 2.10',
    topic: 'tk02',
    title: 'Túlmintavételezés interpolált mintákkal',
    statement: `A $15$ kHz sávszélességű jelet $44$ kHz-cel mintavételezzük, $20$ bites mintákkal. A visszaállító D/A átalakító $16$ bites, a szűrő ideális aluláteresztő.

- a) Mennyit javul a jel-zaj viszony, ha négyszeres sűrűségű interpolált mintákkal állítjuk vissza?
- b) Mire számíthatunk, ha a szűrő $15$ kHz-es töréspontú elsőfokú aluláteresztő?`,
    source: 'Tankönyv 2. fejezet, 10. feladat · TMIT gyak01 P.1.4',
    start: `Kérdezd meg magadtól: melyik kvantálás határozza meg a kimenet zaját – a 20 bites minták vagy a 16 bites D/A?

- a) Számold ki a kiinduló SNR-t a teljes képlettel (szinuszra vonatkoztatva), majd nézd meg, melyik tag változik a négyszeres sűrűséggel.
- b) A legalacsonyabb szivárgó másolat $f_s-B$-nél van. Hol van ez interpolációval, és mennyit csillapít ott egy elsőfokú szűrő (20 dB/dekád)?`,
    steps: [
      {
        id: 'bit',
        prompt: 'Hány bittel kell számolni a visszaállított jel kvantálási zajához?',
        hints: ['A pontos mintákat valaki kerekíti a kimenet előtt.'],
        expected: { kind: 'number', value: 16, unit: 'bit', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'bit' }, msg: 'A 20 bites mintákat a **16 bites D/A** kerekíti: a kimenet pontosságát ez korlátozza.' }],
        explain: 'A 16 bites D/A kerekítése adja a visszaállított jel kvantálási zaját, ezért $n=16$.',
      },
      {
        id: 'snr0',
        prompt: 'a) Mekkora a kiinduló jel-zaj viszony szinuszos jelre ($C^2=2$)?',
        hints: [
          '$\\mathrm{SNR}=10\\lg\\dfrac32+10\\lg\\dfrac{f_s}{2B}+6{,}02\\,n$',
          '$1{,}76+10\\lg(44/30)+6{,}02\\cdot16$',
        ],
        expected: { kind: 'number', value: 99.75, unit: 'dB', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 123.84, unit: 'dB', tol: 0.005 }, msg: '20 bittel számoltál. A kimenetet a 16 bites D/A kvantálja.' },
          { when: { kind: 'number', value: 98.09, unit: 'dB', tol: 0.005 }, msg: 'Kihagytad a $10\\lg(f_s/2B)=10\\lg(44/30)=1{,}66$ dB-es túlmintavételezési tagot.' },
        ],
        explain: `**Képlet:** $\\mathrm{SNR}=10\\lg\\dfrac{3}{C^2}+10\\lg\\dfrac{f_s}{2B}+6{,}02\\,n$

**Behelyettesítés:** $C^2\\mapsto2$, $f_s\\mapsto44$ kHz, $B\\mapsto15$ kHz, $n\\mapsto16$

**Számolva:** $1{,}76+1{,}66+96{,}3\\approx99{,}8$ dB.`,
      },
      {
        id: 'delta',
        prompt: 'a) Hány dB-lel javul az SNR négyszeres sűrűségű (interpolált) mintákkal?',
        hints: ['Csak az $f_s/2B$ tag változik, négyszeresére.', '$10\\lg4$'],
        expected: { kind: 'number', value: 6.02, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 12.04, unit: 'dB', tol: 0.01 }, msg: '$20\\lg4$-et számoltál. A zajteljesítmény arányáról van szó: $10\\lg4$.' },
          { when: { kind: 'number', value: 105.77, unit: 'dB', tol: 0.005 }, msg: 'Ez az új SNR értéke. A kérdés a javulás (különbség).' },
        ],
        explain: '**Képlet:** $\\Delta\\mathrm{SNR}=10\\lg4$. **Számolva:** $6{,}02$ dB → $99{,}8\\to105{,}8$ dB. Négyszeres túlmintavételezés = egy bit.',
      },
      {
        id: 'b_f',
        prompt: 'b) Interpolációval hova kerül a legalacsonyabb szivárgó komponens? (4·44 kHz-es mintavétel)',
        hints: ['Interpoláció nélkül: $44-15=29$ kHz.', '$4\\cdot44-15$'],
        expected: { kind: 'number', value: 161, unit: 'kHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 29, unit: 'kHz' }, msg: 'Ez interpoláció nélkül igaz ($44-15$). Négyszeres sűrűséggel a másolatok $176$ kHz körül vannak.' },
          { when: { kind: 'number', value: 191, unit: 'kHz' }, msg: 'A legalacsonyabb másolat $4f_s-B$, nem $4f_s+B$.' },
        ],
        explain: '**Képlet:** $f=4f_s-B$. **Számolva:** $176-15=161$ kHz (interpoláció nélkül 29 kHz lenne).',
      },
      {
        id: 'b_db',
        prompt: 'b) Körülbelül hány dB-t csillapít ott a 15 kHz-es töréspontú elsőfokú aluláteresztő?',
        hints: ['Elsőfokú szűrő a töréspont felett: $|H|\\approx f_0/f$.', '$20\\lg(161/15)$'],
        expected: { kind: 'number', value: 20.6, unit: 'dB', tol: 0.03 },
        mistakes: [{ when: { kind: 'number', value: 10.3, unit: 'dB', tol: 0.02 }, msg: '$10\\lg$-et használtál, de $|H|$ amplitúdóarány: $20\\lg$ kell.' }],
        explain: '**Képlet:** $|H(f)|\\approx f_0/f$. **Behelyettesítés:** $15/161\\approx0{,}093$. **Számolva:** $20\\lg(161/15)\\approx20$ dB. Egy elsőfokú szűrő így is csak mérsékelten fojtja el a szivárgást, de sokkal jobban, mint 29 kHz-en.',
      },
    ],
    summary: `- Kimeneti zaj: a **16 bites** D/A dönt.
- a) $99{,}8$ dB → $105{,}8$ dB (+6 dB, mint egy bit).
- b) Szivárgás 29 kHz helyett 161 kHz-től, ott kb. 20 dB csillapítás.

**Csapda:** 20 bittel számolni; $20\\lg$ teljesítményarányra.`,
  },

  // ------------------------------------------------------------------ 11.
  {
    id: 'tk02_11',
    exam: 'TK 2.11',
    topic: 'tk02',
    title: 'Az előadás felvétele: 4 kHz, 9 kHz, 14 bit',
    statement: `Az előadást digitális hangtechnikával rögzítjük. A mikrofon jelét $4$ kHz-es ideális aluláteresztő szűri, a mintavétel $9$ kHz, a kvantálás $14$ bites, egyenletes.

- a) Sikerül-e így tökéletes felvétel?
- b) Ha nem, miért?
- c) Kell-e szűrő a bemeneten és a kimeneten?
- d) Milyen hallható változást okoz, ha minden mintából elhagyjuk a legkisebb helyiértékű $6$ bitet?
- e) Ha a tréfás hallgató $26$ dB-lel hangosabban beszél, hányszoros a teljesítményigénye?`,
    source: 'Tankönyv 2. fejezet, 11. feladat · Marosi „Példák #1” 2. (2016)',
    start: `Szöveges és fejszámolós feladat.

- a)–b) A mintavételi tétel teljesül-e ($f_s$ vs. $2B$)? Mi veszik el mégis?
- c) Gondold végig a lánc mindkét végét: mi lapolódna be a bemeneten, és mi jelenne meg a D/A után?
- d) Egy bit ≈ 6 dB. e) dB → teljesítményarány: $10^{\\mathrm{dB}/10}$.`,
    steps: [
      {
        id: 'a',
        prompt: 'a) Tökéletes-e a felvétel? (igen / nem)',
        hints: ['$9>2\\cdot4$, átlapolódás nincs. De mi veszik el mindig?'],
        expected: { kind: 'term', accept: ['nem'] },
        mistakes: [{ when: { kind: 'term', accept: ['igen'] }, msg: 'A mintavétel rendben van, de a 4 kHz feletti hangösszetevők elvesznek, és a kvantálási zaj sem tűnik el soha.' }],
        explain: 'Nem tökéletes: a 4 kHz-es sávkorlát a beszéd magasabb összetevőit levágja (az érthetőséghez elég), és a kvantálási zaj mindig ott van.',
      },
      {
        id: 'b',
        prompt: 'b) Mi akadályozza a tökéletes felvételt?',
        hints: ['A mintavételi tétel teljesül: $9>8$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A sávkorlát és a kvantálási zaj', correct: true },
            { text: 'Az átlapolódás, mert $f_s<2\\cdot4{,}5$ kHz', why: 'A jel 4 kHz-re van szűrve, és $9>2\\cdot4$: nincs átlapolódás.' },
            { text: 'A 14 bit túl sok, ez torzít', why: 'A több bit kisebb zajt ad, nem torzít.' },
            { text: 'Semmi, a felvétel tökéletes', why: 'A 4 kHz feletti összetevők elvesznek, és a kvantálási zaj sosem nulla.' },
          ],
        },
        explain: 'Átlapolódás nincs ($9>2\\cdot4$), de a sávkorlát és a kvantálási zaj miatt nem tökéletes.',
      },
      {
        id: 'c',
        prompt: 'c) Kell-e szűrő a bemeneten és a kimeneten?',
        hints: ['Bemenet: mi van $f_s/2=4{,}5$ kHz felett? Kimenet: mi van a D/A után $i\\cdot9\\pm f$ kHz-en?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkettőn kell', correct: true },
            { text: 'Csak a bemeneten', why: 'A D/A után ott vannak az $i\\cdot9\\pm f$ kHz-es másolatok: ezeket a kimenő szűrő távolítja el.' },
            { text: 'Csak a kimeneten', why: 'Bemenő szűrő nélkül a 4,5 kHz feletti zaj és hang átlapolódna a hasznos sávba.' },
            { text: 'Egyiken sem', why: 'Bemenő szűrő nélkül aliasing, kimenő nélkül a D/A másolatai jutnának ki.' },
          ],
        },
        explain: 'Bemenet: a 4,5 kHz feletti zaj/hang átlapolódna. Kimenet: a D/A után ott vannak az $i\\cdot9\\pm f$ kHz-es másolatok.',
      },
      {
        id: 'd',
        prompt: 'd) Hány dB-lel romlik a jel-zaj viszony, ha 6 bitet elhagyunk?',
        hints: ['Minden bit $6{,}02$ dB.'],
        expected: { kind: 'number', value: 36.1, unit: 'dB', tol: 0.01, alt: [36] },
        mistakes: [{ when: { kind: 'number', value: 6.02, unit: 'dB', tol: 0.01 }, msg: 'Ez egy bit. Hat bitet hagyunk el: $6\\cdot6{,}02$.' }],
        explain: '**Képlet:** $\\Delta\\mathrm{SNR}=6{,}02\\cdot\\Delta n$. **Számolva:** $6\\cdot6{,}02\\approx36$ dB, azaz $2^{12}=4096\\approx4000$-szeres zajteljesítmény: hallható sistergés.',
      },
      {
        id: 'd_x',
        prompt: 'd) Hányszorosára nő a kvantálási zaj teljesítménye?',
        hints: ['Egy bit elhagyása a lépcsőt duplázza, a zajteljesítményt négyszerezi.', '$4^6=2^{12}$'],
        expected: { kind: 'number', value: 4096, unit: '', tol: 0.03, alt: [4000] },
        mistakes: [{ when: { kind: 'number', value: 64, unit: '' }, msg: 'Ez $2^6$: a lépcsőmagasság (amplitúdó) aránya. A teljesítmény ennek négyzete, $2^{12}$.' }],
        explain: '$\\Delta^2/12$-ben a lépcső $2^6=64$-szeres, a zajteljesítmény $64^2=4096\\approx4000$-szeres.',
      },
      {
        id: 'e',
        prompt: 'e) 26 dB-lel hangosabb beszéd hányszoros teljesítményt igényel?',
        hints: ['$10^{26/10}$', '$26=20+6$ dB → $100\\cdot4$'],
        expected: { kind: 'number', value: 398, unit: '', tol: 0.02, alt: [400] },
        mistakes: [{ when: { kind: 'number', value: 20, unit: '', tol: 0.02 }, msg: '$20\\lg$-gel számoltál ($10^{26/20}\\approx20$). Teljesítményre $10\\lg$ kell: $10^{2{,}6}$.' }],
        explain: '**Képlet:** $P_2/P_1=10^{\\mathrm{dB}/10}$. **Behelyettesítés:** $10^{26/10}=10^{2{,}6}$. **Számolva:** $\\approx398\\approx400$-szoros.',
      },
    ],
    summary: `- a)–b) Nem tökéletes: sávkorlát (4 kHz) és kvantálási zaj; átlapolódás nincs.
- c) Mindkét szűrő kell.
- d) −36 dB, ≈4000-szeres zajteljesítmény.
- e) ≈400-szoros teljesítmény.

**Csapda:** teljesítményre $10\\lg$, nem $20\\lg$.`,
  },

  // ------------------------------------------------------------------ 12.
  {
    id: 'tk02_12',
    exam: 'TK 2.12',
    topic: 'tk02',
    title: 'Túlvezérlés: honnan jön a 3,5 kHz?',
    statement: `Egy $8$ kHz-es mintavételi frekvenciájú rendszer egy $1{,}5$ kHz-es szinuszt hibátlanul visz át. Ha a bemenő amplitúdó $2$ V fölé nő, a kimeneten egy kis $3{,}5$ kHz-es komponens is megjelenik (a visszaállító szűrő $4$ kHz-es, jó minőségű aluláteresztő).

- a) Magyarázható-e ez a rendszer bemenő fokozatának túlvezérlésével?
- b) Milyen további frekvenciák lehetnek a kimeneten?`,
    source: 'Tankönyv 2. fejezet, 12. feladat · Marosi „Példák #1” 2/b (2016)',
    start: `A túlvezérlés (szimmetrikus vágás) a szinuszt a négyszög felé torzítja.

- Milyen felharmonikusok keletkeznek? (páros vagy páratlan?)
- Melyik esik az $f_s/2$ fölé, és hova kerül az álképe?
- b) Vedd sorra a felharmonikusokat, és keress minden $n\\cdot8\\pm f_k$ álképet, ami 4 kHz alá esik.`,
    steps: [
      {
        id: 'harm',
        prompt: 'Milyen felharmonikusokat kelt a szimmetrikus túlvezérlés?',
        hints: ['A vágott szinusz a négyszöghöz közelít.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Páratlanokat: 4,5; 7,5; 10,5 kHz…', correct: true },
            { text: 'Párosakat: 3; 6; 9 kHz…', why: 'Páros felharmonikusokat az aszimmetrikus torzítás (pl. egyenirányítás) ad. A szimmetrikus vágás csak páratlanokat.' },
            { text: 'Mindet: 3; 4,5; 6; 7,5 kHz…', why: 'A szimmetrikus vágás félhullám-szimmetrikus jelet ad, ennek nincsenek páros felharmonikusai.' },
          ],
        },
        explain: '$f_k=(2k+1)\\cdot1{,}5$ kHz: 1,5; 4,5; 7,5; 10,5; 13,5; …',
      },
      {
        id: 'a',
        prompt: 'a) Melyik felharmonikus álképe a 3,5 kHz? (frekvencia)',
        hints: ['$8-f_k=3{,}5$'],
        expected: { kind: 'number', value: 4.5, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11.5, unit: 'kHz' }, msg: '$11{,}5=8+3{,}5$ nem felharmonikusa az 1,5 kHz-nek. A $3\\cdot1{,}5=4{,}5$ kHz álképe $8-4{,}5$.' }],
        explain: 'A harmadik felharmonikus $3\\cdot1{,}5=4{,}5$ kHz az $f_s/2=4$ kHz fölött van, álképe $8-4{,}5=3{,}5$ kHz. **Igen**, a túlvezérlés megmagyarázza.',
      },
      {
        id: 'a_ig',
        prompt: 'a) Magyarázható-e tehát a jelenség túlvezérléssel? (igen / nem)',
        hints: ['Az előző lépésben megtaláltad a forrást.'],
        expected: { kind: 'term', accept: ['igen'] },
        mistakes: [{ when: { kind: 'term', accept: ['nem'] }, msg: 'A 3,5 kHz épp a vágás keltette 4,5 kHz-es harmadik felharmonikus álképe.' }],
        explain: 'Igen: a 4,5 kHz-es harmadik felharmonikus a bemenő szűrőn részben átjut, és $8-4{,}5=3{,}5$ kHz-re lapolódik.',
      },
      {
        id: 'b_75',
        prompt: 'b) A 7,5 kHz-es felharmonikus álképe hova esik?',
        hints: ['$8-7{,}5$'],
        expected: { kind: 'number', value: 0.5, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 15.5, unit: 'kHz' }, msg: 'Ez $8+7{,}5$, a szűrő levágja. A 4 kHz alatti álkép $8-7{,}5$.' }],
        explain: '$8-7{,}5=0{,}5$ kHz. Hasonlóan: $10{,}5-8=2{,}5$ kHz; a magasabbak ($16-13{,}5=2{,}5$, $|16-16{,}5|=0{,}5$) ugyanezekre esnek.',
      },
      {
        id: 'b_set',
        prompt: 'b) Sorold fel az összes 4 kHz alatti kimenő frekvenciát (kHz-ben, vesszővel és szóközzel, pl. „0,5, 1,5, …”)!',
        hints: ['$n\\cdot8\\pm(2k+1)\\cdot1{,}5$: $8-4{,}5$, $8-7{,}5$, $10{,}5-8$, és ne felejtsd az eredetit.'],
        expected: { kind: 'set', items: [['0,5', '0,5 kHz', '0.5'], ['1,5', '1,5 kHz', '1.5'], ['2,5', '2,5 kHz', '2.5'], ['3,5', '3,5 kHz', '3.5']] },
        explain: '0,5; 1,5 (a hasznos jel); 2,5; 3,5 kHz. Mind 1 kHz-es rácson van, félúton – ez az $n\\cdot8\\pm(2k+1)\\cdot1{,}5$ alakból következik.',
      },
    ],
    summary: `- a) **Igen**: a vágás páratlan felharmonikusai közül a 4,5 kHz álképe $8-4{,}5=3{,}5$ kHz.
- b) A kimeneten 4 kHz alatt: 0,5; 1,5; 2,5; 3,5 kHz.

**Csapda:** csak a 4,5 kHz álképét keresni, a 7,5 és 10,5 kHz-es felharmonikust elfelejteni.`,
  },

  // ------------------------------------------------------------------ 13.
  {
    id: 'tk02_13',
    exam: 'TK 2.13',
    topic: 'tk02',
    title: 'Mi jelenik meg a kimeneten? 8 kHz, 40 dB-es szűrők',
    statement: `Egy $8$ kHz-es digitális rendszer a 2 V-os 1,5 kHz-es jelet amplitúdóhelyesen továbbítja. Az elő- és a visszaállító szűrő 4 kHz sávhatárú aluláteresztő, a zárótartományban 40 dB csillapítással.

- a) Mi jelenik meg a kimeneten 3,5 kHz-es, 2 V-os bemenetre?
- b) Milyen 2 mV-nál nagyobb komponensek várhatók, ha a bemenet 1, 3 és 5 kHz-es, egyenként 2 V-os?
- c) Mi változik b)-hez képest 1,5 és 3 kHz-es bemenetnél, ha az előszűrőt elhagyjuk?`,
    source: 'Tankönyv 2. fejezet, 13. feladat · ALL-IN 92…93. oldal',
    start: `A 40 dB amplitúdóban 0,01-es szorzó: ami egyszer esik a zárótartományba, 20 mV lesz, ami kétszer, 0,2 mV.

- Minden komponensre: előszűrő az **eredeti** frekvencián → $n\\cdot8\\pm f$ másolatok → utószűrő az **új** frekvencián.
- b) Az 5 kHz-es bemenet a zárótartományban van – nézd meg, hova esik az álképe, és mi történik a saját vonalával.
- c) Átlapolódás csak 4 kHz feletti bemenetből lehet.`,
    steps: [
      {
        id: 'a_f',
        prompt: 'a) A 3,5 kHz-es bemenet melyik álképe a legközelebbi a 4 kHz fölött?',
        hints: ['$n\\cdot8\\pm3{,}5$, $n=1$'],
        expected: { kind: 'number', value: 4.5, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 11.5, unit: 'kHz' }, msg: 'A $8+3{,}5$ is álkép, de a $8-3{,}5$ közelebb van.' }],
        explain: 'Vonalak: 3,5; 4,5; 11,5; 12,5; 19,5; … kHz.',
      },
      {
        id: 'a_u',
        prompt: 'a) Mekkora a kimeneten a 4,5 kHz-es összetevő?',
        hints: ['A 3,5 kHz-et az előszűrő átengedi; a 4,5 kHz-et az utószűrő csillapítja.', '$2\\ \\mathrm{V}\\cdot0{,}01$'],
        expected: { kind: 'number', value: 20, unit: 'mV', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.2, unit: 'mV' }, msg: 'Kétszer csillapítottál. A 3,5 kHz az előszűrő áteresztősávjában van.' },
          { when: { kind: 'number', value: 0.2, unit: 'V' }, msg: '40 dB amplitúdóban 100-szoros csillapítás ($20\\lg$), nem 10-szeres.' },
        ],
        explain: '**Képlet:** $U_{4{,}5}=U\\cdot H_\\mathrm{elő}(3{,}5)\\cdot H_\\mathrm{utó}(4{,}5)$. **Behelyettesítés:** $2\\cdot1\\cdot0{,}01$. **Számolva:** 20 mV. A 3,5 kHz 2 V-tal jelenik meg, minden kép 20 mV.',
      },
      {
        id: 'b_u5',
        prompt: 'b) Mekkora amplitúdó jut az 5 kHz-es bemenetből a mintavevőre?',
        hints: ['Az 5 kHz az előszűrő zárótartományában van.'],
        expected: { kind: 'number', value: 20, unit: 'mV', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'V' }, msg: 'Az 5 kHz a 4 kHz-es előszűrő zárótartományában van: 0,01-szeresre csillapodik.' }],
        explain: '$U_5=2\\cdot0{,}01=20$ mV jut a mintavevőre.',
      },
      {
        id: 'b_alias',
        prompt: 'b) Az 5 kHz-es összetevő hova lapolódik a hasznos sávba?',
        hints: ['$8-5$'],
        expected: { kind: 'number', value: 3, unit: 'kHz', tol: 0.001 },
        mistakes: [{ when: { kind: 'number', value: 13, unit: 'kHz' }, msg: 'A $8+5$ a sávon kívül van. A hasznos sávba $8-5$ esik.' }],
        explain: '$8-5=3$ kHz: pont a valódi 3 kHz-es bemenet helyére! Ott a két komponens összeadódik: $U_3=2\\ \\mathrm{V}\\pm20\\ \\mathrm{mV}$ (a fázistól függően).',
      },
      {
        id: 'b_5ki',
        prompt: 'b) Mekkora a kimeneten az 5 kHz-es bemenet **saját** (5 kHz-es) vonala?',
        hints: ['Kétszer esik a zárótartományba: elő- és utószűrő.'],
        expected: { kind: 'number', value: 0.2, unit: 'mV', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 20, unit: 'mV' }, msg: 'Az 5 kHz-en mért 20 mV valójában a **3 kHz képe** ($8-3$). Az 5 kHz-es bemenet saját vonala kétszer csillapodik.' }],
        explain: '**Képlet:** $2\\cdot0{,}01\\cdot0{,}01$. **Számolva:** 0,2 mV < 2 mV, elhanyagolható. Az 5 kHz-en látható 20 mV-os vonal a 3 kHz álképe.',
      },
      {
        id: 'b_kep',
        prompt: 'b) Mekkorák az 1 és 3 kHz-es bemenet 4 kHz feletti képei (5, 7, 9, 11, … kHz)?',
        hints: ['Az 1 és 3 kHz az előszűrőn átjut; a képeket az utószűrő csillapítja.'],
        expected: { kind: 'number', value: 20, unit: 'mV', tol: 0.005 },
        mistakes: [{ when: { kind: 'number', value: 2, unit: 'V' }, msg: 'A képek a 4 kHz-es utószűrő zárótartományában vannak: 0,01-szeresre csillapodnak.' }],
        explain: '$8-3=5$, $8-1=7$, $8+1=9$, $8+3=11$, $16-3=13$, … kHz: mind $2\\cdot0{,}01=20$ mV.',
      },
      {
        id: 'c',
        prompt: 'c) Mi változik a b)-hez képest 1,5 és 3 kHz-es bemenetnél, ha elhagyjuk az előszűrőt?',
        hints: ['Az előszűrő csak a 4 kHz felettieket csillapítja. Van-e ilyen bemenet?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Semmi: nincs 4 kHz feletti bemenet', correct: true },
            { text: 'Megjelenik a 6,5 és 5 kHz-es álkép 2 V-tal', why: 'Ezek a D/A utáni képek, és az utószűrő továbbra is 0,01-szeresre csillapítja őket (20 mV).' },
            { text: 'A képek 0,2 mV-ról 20 mV-ra nőnek', why: 'Az 1,5 és 3 kHz képei előszűrővel is 20 mV-osak voltak: az előszűrő ezeket nem csillapította.' },
            { text: 'Az 1,5 és 3 kHz amplitúdója nő', why: 'Az előszűrő áteresztősávjában vannak, eddig sem csillapodtak.' },
          ],
        },
        explain: 'Az 1,5 és a 3 kHz is 4 kHz alatt van, az előszűrő úgysem csillapította őket. Átlapolódás csak 4 kHz feletti bemenetből lehetne: **semmi sem változik**. Kimenet: 1,5 és 3 kHz 2 V, $n\\cdot8\\pm1{,}5$ és $n\\cdot8\\pm3$ kHz 20 mV.',
      },
    ],
    summary: `- a) 3,5 kHz: 2 V; $n\\cdot8\\pm3{,}5$ kHz (4,5; 11,5; 12,5; …): 20 mV.
- b) 1 kHz: 2 V; 3 kHz: $2\\ \\mathrm{V}\\pm20\\ \\mathrm{mV}$ (az 5 kHz álképe rá esik); képek 5, 7, 9, 11, … kHz: 20 mV; az 5 kHz saját vonala 0,2 mV (elhanyagolható).
- c) Nem változik semmi.

**Csapda:** az 5 kHz-en mért 20 mV-ot az 5 kHz-es bemenetnek tulajdonítani – valójában a 3 kHz képe.`,
  },
]
