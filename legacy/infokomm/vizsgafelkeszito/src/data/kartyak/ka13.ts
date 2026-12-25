import type { Task } from '../../engine/types'

// Forrás: Tanulokartyak/kartyak.csv, 92–98. kártya (13. téma: VoIP)
// Jelölés: t_sz szegmensidő, L_sz szegmensméret, L_fej fejrész, n szegmens/csomag, L_cs csomagméret,
// r_cs csomagsebesség, B_c egy hívásirány sávigénye, R_kodek a kodek bitsebessége.

const VOIP_JEL = 'Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $L_\\text{fej}$ fejrész, $n$ szegmens/csomag, $L_{cs}$ csomagméret, $r_{cs}$ csomagsebesség, $B_c$ egy hívásirány sávigénye.'

export const tasks: Task[] = [
  {
    id: 'ka_092',
    exam: 'K 092',
    topic: 'ka13',
    title: 'VoIP-kodek bitsebessége',
    statement: `Egy VoIP-kodek $t_{sz}=5\\,\\mathrm{ms}$-onként ad egy $L_{sz}=10\\,\\mathrm{byte}$-os beszédszegmenst.

**Kérdés:** Mekkora a kodek $R_\\text{kodek}$ bitsebessége?`,
    source: 'vizsga 2010.01.20., 3. a)',
    start: `Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $R_\\text{kodek}$ a kodek bitsebessége (a tankönyvben $v_\\text{forrás}$). A kodek szegmensidőnként egy szegmensnyi bitet ad: a bitsebesség a kettő hányadosa. Két átváltásra figyelj: byte → bit és ms → s.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a kodek bitsebességét! (jelek: `L_sz` bitben, `t_sz`)',
        hints: ['Egy szegmens ennyi bit, ennyi idő alatt keletkezik.'],
        expected: { kind: 'formula', expr: 'L_sz/t_sz', vars: { L_sz: [10, 500], t_sz: [0.001, 0.05] } },
        mistakes: [
          { when: { kind: 'formula', expr: 't_sz/L_sz', vars: { L_sz: [10, 500], t_sz: [0.001, 0.05] } }, msg: 'Fordítva: a bitsebesség bit/idő, tehát $L_{sz}/t_{sz}$.' },
          { when: { kind: 'formula', expr: 'L_sz*t_sz', vars: { L_sz: [10, 500], t_sz: [0.001, 0.05] } }, msg: 'Szorzás helyett osztás kell: bit per másodperc.' },
        ],
        explain: '$R_\\text{kodek}=\\dfrac{L_{sz}}{t_{sz}}$: egy szegmensnyi bit szegmensidőnként.',
      },
      {
        id: 'r',
        prompt: 'Mekkora az $R_\\text{kodek}$?',
        hints: ['$L_{sz}=10\\,\\mathrm{byte}=80\\,\\mathrm{bit}$, $t_{sz}=5\\,\\mathrm{ms}=0{,}005\\,\\mathrm s$.', '$\\dfrac{80\\,\\mathrm{bit}}{0{,}005\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 16, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'A byte-ot nem váltottad bitre: $10\\,\\mathrm{byte}=80\\,\\mathrm{bit}$.' },
          { when: { kind: 'number', value: 91.2, unit: 'kbit/s' }, msg: 'Ez a fejrésszel együtt foglalt sáv ($B_c$). A kodek sebessége csak a beszédbitekből jön.' },
        ],
        explain: `**Képlet:** $R_\\text{kodek}=\\dfrac{L_{sz}}{t_{sz}}$

**Behelyettesítés:** $L_{sz}\\mapsto10\\cdot8=80\\,\\mathrm{bit}$, $t_{sz}\\mapsto0{,}005\\,\\mathrm s$

**Számolva:** $R_\\text{kodek}=16\\,000\\,\\mathrm{bit/s}=16\\,\\mathrm{kbit/s}$`,
      },
      {
        id: 'n_fugg',
        prompt: 'Függ-e $R_\\text{kodek}$ attól, hány szegmens kerül egy csomagba?',
        hints: ['A kodek a beszédet kódolja; a csomagolás utána jön.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem, ez a kodek sebessége, a csomagolástól független.', correct: true },
            { text: 'Igen, több szegmens/csomag mellett nő.', why: 'A kodek ugyanannyi bitet ad, akárhogy csomagolunk. A csomagolás a fejrész arányát, így $B_c$-t változtatja.' },
            { text: 'Igen, több szegmens/csomag mellett csökken.', why: 'A csökkenés a **foglalt sávra** ($B_c$) igaz, mert kevesebb fejrész megy. A kodek sebessége változatlan.' },
            { text: 'Csak akkor, ha a fejrész nagyobb a szegmensnél.', why: 'A fejrész a csomagolás része, a kodek sebességére nincs hatása.' },
          ],
        },
        explain: 'Az $R_\\text{kodek}$ a kodek sebessége, nem függ attól, hány szegmens kerül egy csomagba. A csomagolás a fejrész miatt a foglalt sávot ($B_c$) befolyásolja.',
      },
    ],
    summary: `- $R_\\text{kodek}=L_{sz}/t_{sz}=80\\,\\mathrm{bit}/5\\,\\mathrm{ms}=$ **16 kbit/s**.
- **Csapda:** byte → bit (×8); a kodek sebessége független a csomagolástól.`,
  },
  {
    id: 'ka_093',
    exam: 'K 093',
    topic: 'ka13',
    title: 'VoIP sávigény, egy szegmens/csomag',
    statement: `Egy VoIP-kodek $t_{sz}=5\\,\\mathrm{ms}$-onként ad egy $L_{sz}=10\\,\\mathrm{byte}$-os szegmenst. Minden szegmens külön csomagba kerül ($n=1$), egy csomag fejrésze (a 2. réteg, az IP, az UDP és az RTP együtt) $L_\\text{fej}=47\\,\\mathrm{byte}$.

Előző részből: így másodpercenként $r_{cs}=200$ csomag megy.

**Kérdés:** Mekkora $B_c$ sávszélességet foglal egy hívás egy iránya?`,
    source: 'vizsga 2010.01.20., 3. b)',
    start: `${VOIP_JEL} A hálózaton nem csak a beszéd megy: **minden csomag** viszi a fejrészét is. Először számold ki egy csomag teljes méretét bitben, aztán szorozd a csomagsebességgel. Egy irányra kérdeznek, ne duplázz.`,
    steps: [
      {
        id: 'lcs',
        prompt: 'Mekkora egy csomag $L_{cs}$ mérete bitben?',
        hints: ['$L_{cs}=(L_{sz}+L_\\text{fej})\\cdot8$ bit', '$(10+47)\\cdot8$'],
        expected: { kind: 'number', value: 456, unit: 'bit', tol: 0.001 },
        placeholder: 'bit',
        mistakes: [
          { when: { kind: 'number', value: 57, unit: 'bit' }, msg: 'Ez byte-ban van ($10+47=57\\,\\mathrm{byte}$). Bitben: $\\cdot8$.' },
          { when: { kind: 'number', value: 80, unit: 'bit' }, msg: 'Kimaradt a fejrész. A csomag a $47\\,\\mathrm{byte}$-os fejrészt is viszi.' },
        ],
        explain: `**Képlet:** $L_{cs}=(L_{sz}+L_\\text{fej})\\cdot8$

**Behelyettesítés:** $L_{sz}\\mapsto10\\,\\mathrm{byte}$, $L_\\text{fej}\\mapsto47\\,\\mathrm{byte}$

**Számolva:** $L_{cs}=57\\cdot8=456\\,\\mathrm{bit}$`,
      },
      {
        id: 'bc',
        prompt: 'Mekkora $B_c$ (egy hívás egy iránya)?',
        hints: ['$B_c=L_{cs}\\cdot r_{cs}$', '$456\\,\\mathrm{bit}\\cdot200\\,\\tfrac1{\\mathrm s}$'],
        expected: { kind: 'number', value: 91.2, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'kbit/s' }, msg: 'Ez csak a kodek sebessége. A fejrészt is át kell vinni, minden csomagban.' },
          { when: { kind: 'number', value: 11.4, unit: 'kbit/s' }, msg: 'Byte-ban számoltál ($57\\cdot200$). Bitben: $456\\cdot200$.' },
          { when: { kind: 'number', value: 182.4, unit: 'kbit/s' }, msg: 'Ez a két irány együtt. A kérdés **egy** hívásirányra vonatkozik.' },
        ],
        explain: `**Képlet:** $B_c=L_{cs}\\cdot r_{cs}$

**Behelyettesítés:** $L_{cs}\\mapsto456\\,\\mathrm{bit}$, $r_{cs}\\mapsto200\\,\\tfrac1{\\mathrm s}$

**Számolva:** $B_c=91\\,200\\,\\mathrm{bit/s}=91{,}2\\,\\mathrm{kbit/s}$

A fejrész ($47\\,\\mathrm{byte}$) sokkal nagyobb a hasznos tehernél ($10\\,\\mathrm{byte}$), ezért a $16\\,\\mathrm{kbit/s}$-os beszédhez $91{,}2/16=5{,}7$-szeres sáv kell.`,
      },
      {
        id: 'kepl',
        prompt: 'Általánosan ($n=1$): írd fel $B_c$-t `L_sz`, `L_fej` (byte-ban) és `t_sz` jelekkel!',
        hints: ['$n=1$-nél $r_{cs}=1/t_{sz}$.'],
        expected: { kind: 'formula', expr: '(L_sz + L_fej)*8/t_sz', vars: { L_sz: [5, 200], L_fej: [20, 60], t_sz: [0.005, 0.03] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'L_sz*8/t_sz', vars: { L_sz: [5, 200], L_fej: [20, 60], t_sz: [0.005, 0.03] } }, msg: 'Ez a kodek sebessége. A fejrész is minden csomagban megy: $(L_{sz}+L_\\text{fej})$.' },
          { when: { kind: 'formula', expr: '(L_sz + L_fej)/t_sz', vars: { L_sz: [5, 200], L_fej: [20, 60], t_sz: [0.005, 0.03] } }, msg: 'Ez byte/s. Bitben szorozni kell 8-cal.' },
        ],
        explain: '$B_c=\\dfrac{(L_{sz}+L_\\text{fej})\\cdot8}{t_{sz}}$; ebbe behelyettesítve: $\\dfrac{57\\cdot8}{0{,}005}=91{,}2\\,\\mathrm{kbit/s}$.',
      },
    ],
    summary: `- $L_{cs}=(10+47)\\cdot8=456\\,\\mathrm{bit}$, $B_c=456\\cdot200=$ **91,2 kbit/s**.
- **Csapda:** a fejrész minden csomagban megy; byte → bit; egy irány.`,
  },
  {
    id: 'ka_094',
    exam: 'K 094',
    topic: 'ka13',
    title: 'VoIP sávigény, két szegmens/csomag',
    statement: `Egy VoIP-kodek $t_{sz}=5\\,\\mathrm{ms}$-onként ad egy $L_{sz}=10\\,\\mathrm{byte}$-os szegmenst, egy csomag fejrésze $L_\\text{fej}=47\\,\\mathrm{byte}$. Most minden csomagba $n=2$ szegmens kerül.

**Kérdés:** Mekkora $B_c$ sávszélességet foglal így egy hívás egy iránya?`,
    source: 'vizsga 2010.01.20., 3. c)',
    start: `${VOIP_JEL} Két dolog változik $n=1$-hez képest: a csomag nagyobb lesz ($n$ szegmens, de csak **egy** fejrész), és ritkábban megy csomag (egy csomag $n\\,t_{sz}$ beszédet visz). Számold ki mindkettőt, aztán szorozd össze. Végül gondold meg, mi ennek az ára.`,
    steps: [
      {
        id: 'rcs',
        prompt: 'Mekkora az $r_{cs}$ csomagsebesség?',
        hints: ['$r_{cs}=\\dfrac1{n\\,t_{sz}}$', '$\\dfrac1{2\\cdot5\\cdot10^{-3}\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 100, unit: 'csomag/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [
          { when: { kind: 'number', value: 200, unit: 'csomag/s' }, msg: 'Ez $n=1$-nél volt így. Most egy csomag 2 szegmenst, $10\\,\\mathrm{ms}$ beszédet visz, ezért feleannyi csomag megy.' },
        ],
        explain: '**Képlet:** $r_{cs}=\\dfrac1{n\\,t_{sz}}$. **Behelyettesítés:** $\\dfrac1{2\\cdot0{,}005\\,\\mathrm s}$. **Számolva:** $100$ csomag/s.',
      },
      {
        id: 'lcs',
        prompt: 'Mekkora egy csomag $L_{cs}$ mérete bitben?',
        hints: ['$L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$ bit', 'A fejrész csak egyszer van benne: $(2\\cdot10+47)\\cdot8$.'],
        expected: { kind: 'number', value: 536, unit: 'bit', tol: 0.001 },
        placeholder: 'bit',
        mistakes: [
          { when: { kind: 'number', value: 912, unit: 'bit' }, msg: 'A fejrészt is megdupláztad. Egy csomagban csak **egy** fejrész van: $(2\\cdot10+47)\\cdot8$.' },
          { when: { kind: 'number', value: 67, unit: 'bit' }, msg: 'Ez byte-ban van. Bitben: $67\\cdot8$.' },
        ],
        explain: `**Képlet:** $L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$

**Behelyettesítés:** $n\\mapsto2$, $L_{sz}\\mapsto10\\,\\mathrm{byte}$, $L_\\text{fej}\\mapsto47\\,\\mathrm{byte}$

**Számolva:** $L_{cs}=67\\cdot8=536\\,\\mathrm{bit}$`,
      },
      {
        id: 'bc',
        prompt: 'Mekkora $B_c$ (egy hívás egy iránya)?',
        hints: ['$B_c=L_{cs}\\cdot r_{cs}$', '$536\\,\\mathrm{bit}\\cdot100\\,\\tfrac1{\\mathrm s}$'],
        expected: { kind: 'number', value: 53.6, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 107.2, unit: 'kbit/s' }, msg: 'A régi, $200$ csomag/s sebességgel szoroztál. $n=2$-nél csak $100$ csomag/s megy.' },
          { when: { kind: 'number', value: 91.2, unit: 'kbit/s' }, msg: 'Ez az $n=1$ eset. Most két szegmens kerül egy csomagba.' },
          { when: { kind: 'number', value: 45.6, unit: 'kbit/s' }, msg: 'A régi, $456$ bites csomagmérettel számoltál. $n=2$-nél $L_{cs}=536\\,\\mathrm{bit}$.' },
        ],
        explain: `**Képlet:** $B_c=L_{cs}\\cdot r_{cs}$

**Behelyettesítés:** $L_{cs}\\mapsto536\\,\\mathrm{bit}$, $r_{cs}\\mapsto100\\,\\tfrac1{\\mathrm s}$

**Számolva:** $B_c=53{,}6\\,\\mathrm{kbit/s}$ ($n=1$-nél $91{,}2$ volt)`,
      },
      {
        id: 'ara',
        prompt: 'Mi az ára a kisebb sávigénynek?',
        hints: ['Mennyit kell várni, amíg egy csomag megtelik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nő a csomagolási késleltetés, és egy csomagvesztés több beszédet visz el.', correct: true },
            { text: 'Romlik a kodek hangminősége, mert kevesebb bitet kap.', why: 'A kodek ugyanúgy $16\\,\\mathrm{kbit/s}$-mal kódol. Csak a csomagolás változik.' },
            { text: 'Nincs ára, csak előnye van.', why: 'Van ára: a csomagolási késleltetés $n\\,t_{sz}$, ez $5$-ről $10\\,\\mathrm{ms}$-ra nő, és egy elveszett csomag két szegmenst visz el.' },
            { text: 'Nagyobb lesz a fejrész a csomagban.', why: 'A fejrész ugyanakkora ($47\\,\\mathrm{byte}$), csak ritkábban megy. Éppen ezért csökken a sávigény.' },
          ],
        },
        explain: 'A csomagolási késleltetés $t_\\text{csomagolás}=n\\,t_{sz}$, $1\\cdot5=5$-ről $2\\cdot5=10\\,\\mathrm{ms}$-ra nő, és egy elveszett csomag kétszer annyi beszédet visz el.',
      },
    ],
    summary: `| | $n=1$ | $n=2$ |
|---|---|---|
| $r_{cs}$ | 200 csomag/s | 100 csomag/s |
| $L_{cs}$ | 456 bit | 536 bit |
| $B_c$ | 91,2 kbit/s | **53,6 kbit/s** |
| $t_\\text{csomagolás}$ | 5 ms | 10 ms |

**Csapda:** a fejrész csomagonként egyszer megy, nem szegmensenként.`,
  },
  {
    id: 'ka_095',
    exam: 'K 095',
    topic: 'ka13',
    title: 'G.711 csomagsebessége',
    statement: `Egy vállalati VoIP-rendszer G.711 kodeket használ, amely $t_{sz}=10\\,\\mathrm{ms}$ alatt $L_{sz}=80\\,\\mathrm{byte}$ beszédet ad. Egy csomagba $n=2$ szegmens kerül, a fejrész $L_\\text{fej}=47\\,\\mathrm{byte}$.

**Kérdés:** Mekkora az $r_{cs}$ csomagsebesség, vagyis hány csomagot küld másodpercenként egy hívás egy iránya?`,
    source: 'Moodle 2020.06.02., Q6 a)',
    start: `${VOIP_JEL} A csomagsebességhez sem a fejrész, sem a szegmensméret nem kell: csak az, hogy egy csomag mennyi **beszédidőt** visz. Ebből a reciprok adja, hány csomag megy másodpercenként. Az egységre figyelj: csomag/s, nem bit/s.`,
    steps: [
      {
        id: 'ido',
        prompt: 'Mennyi beszédet visz egy csomag?',
        hints: ['$n\\,t_{sz}$', '$2\\cdot10\\,\\mathrm{ms}$'],
        expected: { kind: 'number', value: 20, unit: 'ms', tol: 0.001 },
        placeholder: 'ms',
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'ms' }, msg: 'Ez egy szegmens. Egy csomagba $n=2$ szegmens kerül.' },
        ],
        explain: '**Képlet:** $n\\,t_{sz}$. **Behelyettesítés:** $2\\cdot10\\,\\mathrm{ms}$. **Számolva:** $20\\,\\mathrm{ms}$ beszéd csomagonként.',
      },
      {
        id: 'rcs',
        prompt: 'Mekkora az $r_{cs}$ csomagsebesség?',
        hints: ['$r_{cs}=\\dfrac1{n\\,t_{sz}}$', '$\\dfrac1{20\\,\\mathrm{ms}}$'],
        expected: { kind: 'number', value: 50, unit: 'csomag/s', tol: 0.001 },
        placeholder: 'csomag/s',
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'bit/s' }, msg: 'Javítói tanulság: a hallgató „50 bit/s”-ot írt, és elvesztette a pontot. Csomag/s és bit/s nem ugyanaz.' },
          { when: { kind: 'number', value: 100, unit: 'csomag/s' }, msg: 'Ez $n=1$-gyel lenne így. Egy csomag 2 szegmenst, $20\\,\\mathrm{ms}$ beszédet visz.' },
        ],
        explain: `**Képlet:** $r_{cs}=\\dfrac1{n\\,t_{sz}}$

**Behelyettesítés:** $n\\,t_{sz}\\mapsto20\\cdot10^{-3}\\,\\mathrm s$

**Számolva:** $r_{cs}=50$ csomag/s

Javítói tanulság: „50 bit/s” pontvesztés, az egység csomag/s.`,
      },
    ],
    summary: `- Egy csomag $n\\,t_{sz}=20\\,\\mathrm{ms}$ beszédet visz → $r_{cs}=1/20\\,\\mathrm{ms}=$ **50 csomag/s**.
- **Csapda:** az egység csomag/s, nem bit/s.`,
  },
  {
    id: 'ka_096',
    exam: 'K 096',
    topic: 'ka13',
    title: 'G.711 sávigénye, két szegmens/csomag',
    statement: `Egy vállalati VoIP-rendszer G.711 kodeket használ ($L_{sz}=80\\,\\mathrm{byte}$ beszéd $t_{sz}=10\\,\\mathrm{ms}$ alatt). Egy csomagba $n=2$ szegmens kerül, a fejrész $L_\\text{fej}=47\\,\\mathrm{byte}$.

Előző részből: egy irányban $r_{cs}=50$ csomag/s megy.

**Kérdés:** Mekkora $B_c$ sávszélességet foglal egy hívás egy iránya?`,
    source: 'Moodle 2020.06.02., Q6 b)',
    start: `${VOIP_JEL} Ugyanaz a recept, mint minden VoIP-sávnál: csomagméret bitben (n szegmens + **egy** fejrész) szorozva a csomagsebességgel. Az eredményt érdemes összevetni a kodek saját $64\\,\\mathrm{kbit/s}$-ával.`,
    steps: [
      {
        id: 'lcs',
        prompt: 'Mekkora egy csomag $L_{cs}$ mérete bitben?',
        hints: ['$L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$ bit', '$(2\\cdot80+47)\\cdot8$'],
        expected: { kind: 'number', value: 1656, unit: 'bit', tol: 0.001 },
        placeholder: 'bit',
        mistakes: [
          { when: { kind: 'number', value: 1016, unit: 'bit' }, msg: 'Csak egy szegmenssel számoltál. Egy csomagba $n=2$ szegmens kerül: $(2\\cdot80+47)\\cdot8$.' },
          { when: { kind: 'number', value: 2032, unit: 'bit' }, msg: 'A fejrészt is megdupláztad. Csomagonként csak **egy** fejrész van.' },
          { when: { kind: 'number', value: 207, unit: 'bit' }, msg: 'Ez byte-ban van. Bitben: $207\\cdot8$.' },
        ],
        explain: `**Képlet:** $L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8$

**Behelyettesítés:** $n\\mapsto2$, $L_{sz}\\mapsto80\\,\\mathrm{byte}$, $L_\\text{fej}\\mapsto47\\,\\mathrm{byte}$

**Számolva:** $L_{cs}=207\\cdot8=1656\\,\\mathrm{bit}$`,
      },
      {
        id: 'bc',
        prompt: 'Mekkora $B_c$ (egy hívás egy iránya)?',
        hints: ['$B_c=L_{cs}\\cdot r_{cs}$', '$1656\\,\\mathrm{bit}\\cdot50\\,\\tfrac1{\\mathrm s}$'],
        expected: { kind: 'number', value: 82.8, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 64, unit: 'kbit/s' }, msg: 'Ez a G.711 saját sebessége, fejrész nélkül. A hálózaton a fejrész is megy.' },
          { when: { kind: 'number', value: 10.35, unit: 'kbit/s' }, msg: 'Byte-ban számoltál ($207\\cdot50$). Bitben: $1656\\cdot50$.' },
          { when: { kind: 'number', value: 165.6, unit: 'kbit/s' }, msg: 'Ez a két irány együtt. A kérdés egy hívásirányra vonatkozik.' },
        ],
        explain: `**Képlet:** $B_c=L_{cs}\\cdot r_{cs}$

**Behelyettesítés:** $L_{cs}\\mapsto1656\\,\\mathrm{bit}$, $r_{cs}\\mapsto50\\,\\tfrac1{\\mathrm s}$

**Számolva:** $B_c=82\\,800\\,\\mathrm{bit/s}=82{,}8\\,\\mathrm{kbit/s}$ (a G.711 maga $64\\,\\mathrm{kbit/s}$)`,
      },
      {
        id: 'n4',
        prompt: 'Kiegészítés: mekkora lenne $B_c$, ha $n=4$ szegmens kerülne egy csomagba?',
        hints: ['$r_{cs}=\\dfrac1{4\\cdot10\\,\\mathrm{ms}}=25$ csomag/s', '$B_c=(4\\cdot80+47)\\cdot8\\cdot25$'],
        expected: { kind: 'number', value: 73.4, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 146.8, unit: 'kbit/s' }, msg: 'A régi, $50$ csomag/s sebességgel szoroztál. $n=4$-nél csak $25$ csomag/s megy.' },
          { when: { kind: 'number', value: 101.6, unit: 'kbit/s' }, msg: 'A fejrészt is megnégyszerezted. Csomagonként csak egy fejrész van: $(4\\cdot80+47)\\cdot8$.' },
        ],
        explain: `**Képlet:** $B_c=(n\\,L_{sz}+L_\\text{fej})\\cdot8\\cdot\\dfrac1{n\\,t_{sz}}$

**Behelyettesítés:** $(4\\cdot80+47)\\cdot8=2936\\,\\mathrm{bit}$, $r_{cs}=25\\,\\tfrac1{\\mathrm s}$

**Számolva:** $B_c=73{,}4\\,\\mathrm{kbit/s}$, de $t_\\text{csomagolás}=n\\,t_{sz}=4\\cdot10=40\\,\\mathrm{ms}$ késleltetéssel.`,
      },
    ],
    summary: `- $L_{cs}=(2\\cdot80+47)\\cdot8=1656\\,\\mathrm{bit}$, $B_c=1656\\cdot50=$ **82,8 kbit/s** (G.711: 64 kbit/s).
- $n=4$: $73{,}4\\,\\mathrm{kbit/s}$, de $40\\,\\mathrm{ms}$ csomagolási késleltetés.
- **Csapda:** egy fejrész/csomag; byte → bit.`,
  },
  {
    id: 'ka_097',
    exam: 'K 097',
    topic: 'ka13',
    title: 'Kodek azonosítása rögzített csomagokból',
    statement: `Egy hálózaton rögzített UDP-csomagok mind $L_{cs}=294\\,\\mathrm{byte}$ hosszúak. Beszéd alatt $t_{sz}=30\\,\\mathrm{ms}$-onként jönnek, a nagyobb kimaradások beszédszünetek. A fejrész (a 2. réteg, az IP, az UDP és az RTP együtt) $L_\\text{fej}=54\\,\\mathrm{byte}$.

**Kérdés:** Mekkora a beszédkodek $R_\\text{kodek}$ bitsebessége, és melyik kodek lehet?`,
    source: 'vizsga 2012.01.17., A csoport 4. b)',
    start: `Itt visszafelé kell gondolkodni: a csomagból vond le a fejrészt, ami marad, az a hasznos teher (beszéd). Ez $30\\,\\mathrm{ms}$ beszéd, ebből jön a kodek bitsebessége. Végül a nevezetes kodekek sebességeivel (G.711: 64, G.729: 8 kbit/s) azonosítsd.`,
    steps: [
      {
        id: 'teher',
        prompt: 'Mekkora a hasznos teher egy csomagban (byte)?',
        hints: ['$L_{cs}-L_\\text{fej}$', '$294-54$'],
        expected: { kind: 'number', value: 240, unit: 'byte', tol: 0.001 },
        placeholder: 'byte',
        mistakes: [
          { when: { kind: 'number', value: 294, unit: 'byte' }, msg: 'Ez a teljes csomag. A kodek csak a fejrész **nélküli** részt adja: $294-54$.' },
          { when: { kind: 'number', value: 348, unit: 'byte' }, msg: 'Hozzáadtad a fejrészt. A $294\\,\\mathrm{byte}$ már tartalmazza, le kell vonni.' },
        ],
        explain: '**Képlet:** $L_{cs}-L_\\text{fej}$. **Behelyettesítés:** $294-54$. **Számolva:** $240\\,\\mathrm{byte}=1920\\,\\mathrm{bit}$, ez $30\\,\\mathrm{ms}$ beszéd.',
      },
      {
        id: 'r',
        prompt: 'Mekkora a kodek $R_\\text{kodek}$ bitsebessége?',
        hints: ['$R_\\text{kodek}=\\dfrac{(L_{cs}-L_\\text{fej})\\cdot8}{t_{sz}}$', '$\\dfrac{1920\\,\\mathrm{bit}}{0{,}03\\,\\mathrm s}$'],
        expected: { kind: 'number', value: 64, unit: 'kbit/s', tol: 0.005 },
        placeholder: 'kbit/s',
        mistakes: [
          { when: { kind: 'number', value: 78.4, unit: 'kbit/s' }, msg: 'Ez a teljes csomagokból számolt sáv ($294\\cdot8/30\\,\\mathrm{ms}$). A kodekhez le kell vonni a fejrészt.' },
          { when: { kind: 'number', value: 8, unit: 'kbit/s' }, msg: 'Byte-ban számoltál ($240/30\\,\\mathrm{ms}$). Bitben: $1920/0{,}03$.' },
        ],
        explain: `**Képlet:** $R_\\text{kodek}=\\dfrac{(L_{cs}-L_\\text{fej})\\cdot8}{t_{sz}}$

**Behelyettesítés:** $(294-54)\\cdot8=1920\\,\\mathrm{bit}$, $t_{sz}\\mapsto0{,}03\\,\\mathrm s$

**Számolva:** $R_\\text{kodek}=64\\,000\\,\\mathrm{bit/s}=64\\,\\mathrm{kbit/s}$`,
      },
      {
        id: 'kodek',
        prompt: 'Melyik kodek lehet ez? (név)',
        hints: ['$64\\,\\mathrm{kbit/s}=8000\\,\\tfrac1{\\mathrm s}\\cdot8\\,\\text{bit}$: a klasszikus telefonos PCM.'],
        expected: { kind: 'term', accept: ['G.711', 'G711', 'G 711', 'PCM'] },
        mistakes: [
          { when: { kind: 'term', accept: ['G.729', 'G729'] }, msg: 'A G.729 $8\\,\\mathrm{kbit/s}$-os. $64\\,\\mathrm{kbit/s}$ a G.711 (PCM).' },
        ],
        explain: `G.711 (PCM). Ellenőrzés: $R_\\text{kodek}=f_s\\cdot b=8000\\cdot8=64\\,\\mathrm{kbit/s}$ ($b$: bit/minta), és $30\\,\\mathrm{ms}$ alatt $f_s\\cdot t_{sz}=8000\\cdot0{,}03=240$ minta $=240\\,\\mathrm{byte}$ ✓.`,
      },
    ],
    summary: `- Hasznos teher $294-54=240\\,\\mathrm{byte}=1920\\,\\mathrm{bit}$ / $30\\,\\mathrm{ms}$ → **64 kbit/s**, **G.711** (PCM).
- **Csapda:** a fejrészt le kell vonni; byte → bit.`,
  },
  {
    id: 'ka_098',
    exam: 'K 098',
    topic: 'ka13',
    title: 'VoIP késleltetési költségvetés: hány szegmens/csomag?',
    statement: `Egy VoIP-hívás G.729 kodeket használ, amely $t_{sz}=10\\,\\mathrm{ms}$ alatt $L_{sz}=10\\,\\mathrm{byte}$ beszédet ad. A kódolási és a dekódolási késleltetés egyaránt $5\\,\\mathrm{ms}$. A vonal $2\\,\\mathrm{Mbit/s}$-os, egy csomag továbbítása kb. $0{,}4\\,\\mathrm{ms}$. A hívás $20\\,000\\,\\mathrm{km}$-re megy, a terjedési késleltetés $100\\,\\mathrm{ms}$, a sorban állás $10\\,\\mathrm{ms}$. A teljes késleltetés $150\\,\\mathrm{ms}$ alatt maradjon.

**Kérdés:** Legfeljebb hány szegmenst ($n$) tehetünk egy csomagba?`,
    source: 'Koma 2021, kg12\\_2',
    start: `A késleltetés hat része az út sorrendjében: $t_\\text{csomagolás}=n\\,t_{sz}$ (várunk $n$ szegmensre), $t_\\text{kódolás}$, $t_\\text{továbbítás}$, $t_\\text{terjedés}$, $t_\\text{sor}$, $t_\\text{dekódolás}$. Csak a csomagolás függ $n$-től. Add össze a fix részeket, a maradék időkeretbe férjen bele $n\\,t_{sz}$. Az $n$ egész, és a feltétel szigorú ($<150\\,\\mathrm{ms}$).`,
    steps: [
      {
        id: 'n_fugg',
        prompt: 'A késleltetés melyik része függ az $n$-től?',
        hints: ['Melyik részben kell $n$ szegmensre várni?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A csomagolási: $t_\\text{csomagolás}=n\\,t_{sz}$', correct: true },
            { text: 'A terjedési: $t_\\text{terjedés}$', why: 'A terjedés a távolságtól és a fénysebességtől függ ($100\\,\\mathrm{ms}$), nem attól, mennyi van egy csomagban.' },
            { text: 'A kódolási: $t_\\text{kódolás}$', why: 'A kódolás szegmensenként ugyanannyi ($5\\,\\mathrm{ms}$). Az $n$-től a várakozás függ: $n$ szegmensnyi beszédet kell összegyűjteni.' },
            { text: 'A sorban állási: $t_\\text{sor}$', why: 'A sorban állás a routerek terhelésétől függ, itt adott ($10\\,\\mathrm{ms}$).' },
          ],
        },
        explain: 'A csomagolási késleltetés $t_\\text{csomagolás}=n\\,t_{sz}$: a küldőnek $n$ szegmensnyi beszédet kell összegyűjtenie. (A továbbítás is nő kicsit a nagyobb csomaggal, de itt $0{,}4\\,\\mathrm{ms}$-mal adott.)',
      },
      {
        id: 'fix',
        prompt: 'Mennyi a fix (az $n$-től független) késleltetések összege?',
        hints: [
          '$t_\\text{kódolás}+t_\\text{továbbítás}+t_\\text{terjedés}+t_\\text{sor}+t_\\text{dekódolás}$ (Kománál $p_d+T+\\tau+t_r+p_d$)',
          '$5+0{,}4+100+10+5$',
        ],
        expected: { kind: 'number', value: 120.4, unit: 'ms', tol: 0.001 },
        placeholder: 'ms',
        mistakes: [
          { when: { kind: 'number', value: 115.4, unit: 'ms' }, msg: 'Kimaradt egy $5\\,\\mathrm{ms}$-os tag: a kódolás **és** a dekódolás is $5\\,\\mathrm{ms}$ (Kománál mindkettő $p_d$).' },
          { when: { kind: 'number', value: 110.4, unit: 'ms' }, msg: 'Kimaradt a kódolás és a dekódolás ($2\\cdot5\\,\\mathrm{ms}$).' },
          { when: { kind: 'number', value: 120, unit: 'ms' }, msg: 'Kimaradt a továbbítási idő ($0{,}4\\,\\mathrm{ms}$, Kománál $T$). Kicsi, de a határesetben számít.' },
        ],
        explain: `**Képlet:** $t_\\text{össz}=n\\,t_{sz}+t_\\text{kódolás}+t_\\text{továbbítás}+t_\\text{terjedés}+t_\\text{sor}+t_\\text{dekódolás}$ (Kománál $\\delta=n\\,t_{sz}+p_d+T+\\tau+t_r+p_d$; a terjedés a tankönyvben $\\gamma$)

**Behelyettesítés:** $5+0{,}4+100+10+5$

**Számolva:** $120{,}4\\,\\mathrm{ms}$, tehát $t_\\text{össz}=120{,}4+10n\\ \\mathrm{ms}$`,
      },
      {
        id: 'n',
        prompt: 'Legfeljebb hány szegmens ($n$) kerülhet egy csomagba?',
        hints: ['$120{,}4+10n<150$', '$n<\\dfrac{150-120{,}4}{10}=2{,}96$, és $n$ egész.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 3, unit: '' }, msg: '$2{,}96$-ot felfelé kerekítetted. $n=3$-nál $120{,}4+30=150{,}4\\,\\mathrm{ms}$, ez már túl sok: lefelé kell kerekíteni.' },
          { when: { kind: 'number', value: 2.96, unit: '' }, msg: 'Szegmensből csak egész lehet egy csomagban. A feltétel $n<2{,}96$, tehát $n\\le2$.' },
        ],
        explain: `**Képlet:** $120{,}4+10n<150\\ \\Rightarrow\\ n<\\dfrac{150-120{,}4}{10}$

**Behelyettesítés:** $\\dfrac{29{,}6}{10}=2{,}96$

**Számolva:** $n\\le2$. Ellenőrzés: $n=2$: $140{,}4\\,\\mathrm{ms}$ ✓; $n=3$: $150{,}4\\,\\mathrm{ms}$ ✗.`,
      },
      {
        id: 'tossz',
        prompt: 'Mekkora a teljes késleltetés $n=2$-nél?',
        hints: ['$t_\\text{össz}=120{,}4+10n$'],
        expected: { kind: 'number', value: 140.4, unit: 'ms', tol: 0.001 },
        placeholder: 'ms',
        mistakes: [
          { when: { kind: 'number', value: 130.4, unit: 'ms' }, msg: 'Ez $n=1$-gyel lenne így. $n=2$-nél a csomagolás $2\\cdot10=20\\,\\mathrm{ms}$.' },
          { when: { kind: 'number', value: 150.4, unit: 'ms' }, msg: 'Ez $n=3$-mal jön ki, ami már túllépi a $150\\,\\mathrm{ms}$-ot.' },
        ],
        explain: `**Képlet:** $t_\\text{össz}=120{,}4+n\\,t_{sz}$

**Behelyettesítés:** $n\\mapsto2$, $t_{sz}\\mapsto10\\,\\mathrm{ms}$

**Számolva:** $140{,}4\\,\\mathrm{ms}<150\\,\\mathrm{ms}$ ✓`,
      },
    ],
    summary: `- Fix rész: $5+0{,}4+100+10+5=120{,}4\\,\\mathrm{ms}$; $120{,}4+10n<150$ → $n<2{,}96$ → **$n\\le2$** ($n=2$: 140,4 ms; $n=3$: 150,4 ms).
- Sávigény $n=2$-nél (feltéve $L_\\text{fej}=47\\,\\mathrm{byte}$): $r_{cs}=50$ csomag/s, $B_c=(20+47)\\cdot8\\cdot50=26{,}8\\,\\mathrm{kbit/s}$.
- **Csapda:** lefelé kerekíts; a kódolás és a dekódolás is benne van (Kománál mindkettő $p_d$).`,
  },
]
