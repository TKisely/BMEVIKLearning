import type { Task } from '../../engine/types'

// Forrás: Tankonyv_egyben/fejezetek/tema07.tex, 11–20. feladat.
// A 14. feladat (16-PSK hibatűrése, 500 kbit/s) azonos a 2013/2 elővizsgával (f04_digmod.ts, e13_2), ezért kimaradt.

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 11.
  {
    id: 'tk07_11',
    exam: 'TK 7.11',
    topic: 'tk07',
    title: 'Szemábra és 16-QAM: két feleletválasztós',
    statement: `- a) Az ábrán egy alapsávi, négyszintű PAM szemábrája látható (három egymás feletti szemnyílás, 0…1,4 ms tengely, a szemek közepe kb. 0,35 és 1,05 ms-nál). Melyik állítás igaz? A) A rendszerben használt elemi jel ISI-mentes. B) A jelzési idő 0,0007 s volt. C) RZ jelet használ. D) A bitsebesség épp a szimbólumsebesség négyszerese.
- b) Egy 16-QAM rendszer kétdimenziós szemábrájáról (konstelláció zajfelhőkkel) melyik állítás igaz? A) Négy időrés alatt 1 bitet visz át. B) Egy időrés alatt 16 bitet visz át. C) Egyszerre 2 bitet visz át, hiszen QAM. D) 100 kbaud-os csatornán 400 kbit/s-ot visz át.`,
    source: 'Tankönyv 7. fejezet, 11. feladat · ALL-IN 125. o., aiD_7_5, aiD_7_6 (beugró)',
    start: `Két gyors beugró, mindkettő a szimbólum és a bit viszonyáról szól.

- a) A szemábrán két szomszédos szem közepe között **egy jelzési idő** telik el; olvasd le a tengelyről. A nyitott, éles szem az ISI-mentességre utal. Hány bitet visz egy négyszintű szimbólum?
- b) Egy $M$ pontos konstelláció egy szimbóluma $\\log_2M$ bitet visz; ebből a bitsebesség = szimbólumsebesség × bit/szimbólum.

Minden állítást külön ellenőrizz, csak utána válassz.`,
    steps: [
      {
        id: 'T',
        prompt: 'a) Mekkora a jelzési idő a szemábra alapján?',
        placeholder: 'ms',
        hints: [
          'Két szomszédos szem közepe között pontosan egy szimbólum telik el.',
          'A két szem közepe 0,35 ms és 1,05 ms: $T=1{,}05-0{,}35$.',
        ],
        expected: { kind: 'number', value: 0.7, unit: 'ms', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.35, unit: 'ms' }, msg: 'Ez az első szem közepének időpontja (a 0-tól mérve fél jelzési idő), nem két szem távolsága. Két szomszédos szem **közepe** között telik el egy $T$.' },
          { when: { kind: 'number', value: 1.4, unit: 'ms' }, msg: 'Ez a teljes ábrázolt tengely (két jelzési idő). Egy szem egy $T$.' },
        ],
        explain: `**Képlet:** $T=t_2-t_1$ (két szomszédos szem közepe)

**Behelyettesítés:** $t_2\\mapsto1{,}05\\ \\mathrm{ms}$, $t_1\\mapsto0{,}35\\ \\mathrm{ms}$

**Számolva:** $T=0{,}7\\ \\mathrm{ms}=0{,}0007\\ \\mathrm{s}$

Tehát a B) állítás igaz.`,
      },
      {
        id: 'bit_pam',
        prompt: 'a) Hány bitet visz egy szimbólum a négyszintű PAM-ban?',
        placeholder: 'bit',
        hints: ['Egy $M$ szintű szimbólum $\\log_2M$ bitet visz.', '$\\log_2 4$'],
        expected: { kind: 'number', value: 2, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: 'bit' }, msg: 'A 4 a **szintek** száma, nem a bitek száma. Négy szint $\\log_24=2$ bitet kódol (00, 01, 10, 11).' },
        ],
        explain: `**Képlet:** $n_b=\\log_2M$

**Behelyettesítés:** $M\\mapsto4$

**Számolva:** $n_b=2\\ \\mathrm{bit}$

A bitsebesség tehát a szimbólumsebesség **kétszerese**, a D) állítás (négyszeres) hamis.`,
      },
      {
        id: 'a_valasz',
        prompt: 'a) Melyik állítások igazak a szemábrára?',
        hints: ['B-t és D-t már eldöntötted. A nyitott, éles szem mit árul el az elemi jelről?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A és B', correct: true },
            { text: 'B és D', why: 'D hamis: négy szintnél $\\log_24=2$ bit/szimbólum, a bitsebesség csak kétszerese a szimbólumsebességnek.' },
            { text: 'B és C', why: 'A szemábrán semmi nem utal RZ jelre (visszatérés nullára a jelzési idő közepén). A nyitott szem viszont ISI-mentes elemi jelre utal, így A igaz.' },
            { text: 'csak D', why: 'D hamis (2-szeres, nem 4-szeres), B viszont igaz: $T=0{,}7\\ \\mathrm{ms}=0{,}0007\\ \\mathrm{s}$.' },
          ],
        },
        explain: 'A nyitott, éles szem a mintavételi pillanatban azt mutatja, hogy a szomszédos szimbólumok nem szólnak bele: az elemi jel **ISI-mentes** (A). $T=0{,}7\\ \\mathrm{ms}$ (B). D hamis, C-re nincs utalás.',
      },
      {
        id: 'bit_qam',
        prompt: 'b) Hány bitet visz egy 16-QAM szimbólum?',
        placeholder: 'bit',
        hints: ['Ugyanaz a szabály: $\\log_2M$.', '$\\log_216$'],
        expected: { kind: 'number', value: 4, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'bit' }, msg: 'A 16 a pontok száma. Egy szimbólum $\\log_216=4$ bitet visz (B állítás ezért hamis).' },
          { when: { kind: 'number', value: 2, unit: 'bit' }, msg: 'Ennyi bit jut egy **csatornára** (I vagy Q, 4 szint). A két csatorna együtt $2+2=4$ bitet visz egy szimbólumban.' },
        ],
        explain: `**Képlet:** $n_b=\\log_2M$

**Behelyettesítés:** $M\\mapsto16$

**Számolva:** $n_b=4\\ \\mathrm{bit}$ (I-ben 2, Q-ban 2).`,
      },
      {
        id: 'v_qam',
        prompt: 'b) Mekkora bitsebességet visz a 16-QAM 100 kBd-os csatornán?',
        placeholder: 'kbit/s',
        hints: ['$v=R_s\\cdot\\log_2M$', '$100\\ \\mathrm{kBd}\\cdot4$'],
        expected: { kind: 'number', value: 400, unit: 'kbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1600, unit: 'kbit/s' }, msg: 'A pontok számával (16) szoroztál, nem a bitek számával ($\\log_216=4$).' },
          { when: { kind: 'number', value: 200, unit: 'kbit/s' }, msg: 'Ez csak az egyik csatorna (2 bit). A 16-QAM szimbólum 4 bitet visz.' },
        ],
        explain: `**Képlet:** $v=R_s\\log_2M$

**Behelyettesítés:** $R_s\\mapsto100\\ \\mathrm{kBd}$, $\\log_2M\\mapsto4$

**Számolva:** $v=400\\ \\mathrm{kbit/s}$, tehát a D) állítás igaz.`,
      },
      {
        id: 'b_valasz',
        prompt: 'b) Melyik állítás igaz a 16-QAM-re?',
        hints: ['Az előző két lépés eredményét vesd össze a négy állítással.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'D) 100 kbaud-os csatornán 400 kbit/s-ot visz át', correct: true },
            { text: 'A) Négy időrés alatt 1 bitet visz át', why: 'Fordítva: **egy** időrés (szimbólum) alatt 4 bitet visz.' },
            { text: 'B) Egy időrés alatt 16 bitet visz át', why: 'A 16 a pontok száma; egy szimbólum $\\log_216=4$ bit.' },
            { text: 'C) Egyszerre 2 bitet visz át, hiszen QAM', why: '2 bit csak az egyik (I vagy Q) csatornán megy; a teljes szimbólum 4 bit.' },
          ],
        },
        explain: 'Egy 16-QAM szimbólum 4 bit, így $100\\ \\mathrm{kBd}\\cdot4=400\\ \\mathrm{kbit/s}$. Csak D igaz.',
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) $T$ | 0,7 ms → **A és B igaz** |
| a) bit/szimbólum | 2 (D hamis) |
| b) bit/szimbólum | 4 |
| b) 100 kBd-on | 400 kbit/s → **D igaz** |

**Csapda:** a pontok (szintek) száma nem a bitek száma: $n_b=\\log_2M$.`,
  },

  // ------------------------------------------------------------------ 12.
  {
    id: 'tk07_12',
    exam: 'TK 7.12',
    topic: 'tk07',
    title: 'QAM-16, [160,100] kód, 20 MHz',
    statement: `Mekkora nettó (a forrásnál érzékelhető) bitsebességre képes egy QAM-16 modulációt használó rendszer, amely emelt koszinuszos elemi spektrumú jellel dolgozik, hibadetekcióhoz [160,100] kódolást használ, és a rendelkezésre álló teljes sávszélesség 20 MHz?`,
    source: 'Tankönyv 7. fejezet, 12. feladat · ALL-IN 13. o., ai2020_06_02_Q4 (Moodle 2020)',
    start: `Három szorzóból áll össze a nettó bitsebesség: **szimbólumsebesség × bit/szimbólum × kódarány**.

- A szimbólumsebességet a sávszélességből kapod: vivőfrekvenciás emelt koszinuszos jelnél $B=(1+\\alpha)/T$. Rendezd át óvatosan!
- A lekerekítést ($\\alpha$) a feladat nem adja meg: számolj $\\alpha=1$-gyel (biztonságos), és nézd meg az $\\alpha=0$-s elméleti felső korlátot is.
- A $[n,k]$ kód $n$ bitből $k$ hasznos bitet visz.`,
    steps: [
      {
        id: 'sav_kepl',
        prompt: 'Melyik összefüggés adja a vivőfrekvenciás emelt koszinuszos jel sávszélességét?',
        hints: ['Alapsávban az elemi jel $(1+\\alpha)/(2T)$-ig terjed. A vivőre ültetve mi történik?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B=(1+\\alpha)/T$', correct: true },
            { text: '$B=(1+\\alpha)/(2T)$', why: 'Ez az **alapsávi** sáv. A vivőre ültetve mindkét oldalsáv megjelenik, ezért a vivőfrekvenciás sáv ennek kétszerese.' },
            { text: '$B=(1+\\alpha)\\cdot T$', why: 'Mértékegységben sem jó: a sávszélesség Hz, tehát $1/T$-vel arányos, nem $T$-vel.' },
            { text: '$B=2(1+\\alpha)/T$', why: 'A $(1+\\alpha)/T$ már tartalmazza a két oldalsávot, nem kell még egyszer kétszerezni.' },
          ],
        },
        explain: 'Alapsávban az emelt koszinuszos jel $(1+\\alpha)/(2T)$-ig terjed; a vivő mindkét oldalán megjelenik, ezért $B=(1+\\alpha)/T$, azaz $1/T=B/(1+\\alpha)$.',
      },
      {
        id: 'Rs',
        prompt: 'Mekkora a szimbólumsebesség $\\alpha=1$ esetén?',
        placeholder: 'MBd',
        hints: ['Rendezd át: $1/T=B/(1+\\alpha)$.', '$1/T=20\\ \\mathrm{MHz}/(1+1)$'],
        expected: { kind: 'number', value: 10, unit: 'MBd', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'MBd' }, msg: 'Rossz átrendezés: szoroztál $(1+\\alpha)$-val ahelyett, hogy osztanál. $B=(1+\\alpha)/T$ → $1/T=B/(1+\\alpha)$. (Ez volt a javított hallgatói hiba.)' },
          { when: { kind: 'number', value: 20, unit: 'MBd' }, msg: 'Ez az $\\alpha=0$-s érték. Most $\\alpha=1$-gyel számolj: $20/(1+1)$.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=\\dfrac{B}{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto20\\ \\mathrm{MHz}$, $\\alpha\\mapsto1$

**Számolva:** $1/T=10\\ \\mathrm{MBd}$`,
      },
      {
        id: 'kodarany',
        prompt: 'Mekkora a [160,100] kód kódaránya (hasznos bit / összes bit)?',
        hints: ['$[n,k]$: $n$ kódolt bitből $k$ a hasznos.', '$100/160$'],
        expected: { kind: 'number', value: 0.625, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.6, unit: '' }, msg: 'Fordítva osztottál: a kódarány a hasznos bitek aránya, $k/n=100/160$, ami 1-nél kisebb.' },
        ],
        explain: `**Képlet:** $R=k/n$

**Behelyettesítés:** $k\\mapsto100$, $n\\mapsto160$

**Számolva:** $R=0{,}625$: a csatornán átmenő bitek 62,5%-a hasznos.`,
      },
      {
        id: 'netto1',
        prompt: 'Mekkora a nettó bitsebesség $\\alpha=1$ esetén?',
        placeholder: 'Mbit/s',
        hints: ['Szimbólumsebesség × bit/szimbólum × kódarány.', '$10\\ \\mathrm{MBd}\\cdot4\\cdot0{,}625$'],
        expected: { kind: 'number', value: 25, unit: 'Mbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 40, unit: 'Mbit/s' }, msg: 'Ez a **bruttó** (csatorna-) bitsebesség. A forrásnál a kódarány (0,625) miatt kevesebb hasznos bit érzékelhető.' },
          { when: { kind: 'number', value: 100, unit: 'Mbit/s' }, msg: 'A 40 MBd rossz átrendezésből jön ($B\\cdot(1+\\alpha)$). Helyesen $1/T=B/(1+\\alpha)=10\\ \\mathrm{MBd}$.' },
          { when: { kind: 'number', value: 64, unit: 'Mbit/s' }, msg: 'A kódaránnyal szorozni kell, nem osztani: a kód **redundanciát** ad hozzá, a nettó sebesség kisebb a bruttónál.' },
        ],
        explain: `**Képlet:** $v_\\mathrm{nettó}=\\dfrac1T\\cdot\\log_2M\\cdot\\dfrac kn$

**Behelyettesítés:** $1/T\\mapsto10\\ \\mathrm{MBd}$, $\\log_2M\\mapsto4$, $k/n\\mapsto0{,}625$

**Számolva:** $v_\\mathrm{nettó}=25\\ \\mathrm{Mbit/s}$`,
      },
      {
        id: 'netto0',
        prompt: 'Mekkora az elméleti felső korlát, $\\alpha=0$ esetén?',
        placeholder: 'Mbit/s',
        hints: ['$\\alpha=0$-val $1/T=B=20\\ \\mathrm{MBd}$.', '$20\\cdot4\\cdot0{,}625$'],
        expected: { kind: 'number', value: 50, unit: 'Mbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 80, unit: 'Mbit/s' }, msg: 'Ez a bruttó érték $\\alpha=0$-ra; a kódarányt (0,625) is figyelembe kell venni.' },
        ],
        explain: `**Képlet:** $v_\\mathrm{nettó}=\\dfrac{B}{1+\\alpha}\\log_2M\\,\\dfrac kn$

**Behelyettesítés:** $B\\mapsto20\\ \\mathrm{MHz}$, $\\alpha\\mapsto0$

**Számolva:** $20\\cdot4\\cdot0{,}625=50\\ \\mathrm{Mbit/s}$. Ez csak elméleti korlát: $\\alpha=0$ ideálisan meredek szűrőt igényelne.`,
      },
    ],
    summary: `| | $\\alpha=1$ | $\\alpha=0$ |
|---|---|---|
| $1/T$ | 10 MBd | 20 MBd |
| bruttó | 40 Mbit/s | 80 Mbit/s |
| **nettó** ($\\times0{,}625$) | **25 Mbit/s** | **50 Mbit/s** (felső korlát) |

**Csapda:** $B=(1+\\alpha)/T$-ből $1/T=B/(1+\\alpha)$ (osztás, nem szorzás), és a kódarány csökkenti a sebességet. Az $\\alpha$-t a feladat nem adja meg.`,
  },

  // ------------------------------------------------------------------ 13.
  {
    id: 'tk07_13',
    exam: 'TK 7.13',
    topic: 'tk07',
    title: '150 Mbit/s 72 MHz-ben: 8-PSK vagy 16-QAM?',
    statement: `Adott az adatátviteli sebesség, 150 Mbit/s, és a sávszélesség, 72 MHz.

- a) Meg lehet-e oldani az átvitelt 8-PSK-val?
- b) Ha nem, mivel lehetne?
- c) Miért nem használunk akármilyen nagy $n$-QAM-et?`,
    source: 'Tankönyv 7. fejezet, 13. feladat · ALL-IN 22. o., ai2016_01_05_8',
    start: `Mindkét modulációra ugyanaz a menet: a bitsebességből a bit/szimbólummal szimbólumsebesség, abból a vivőfrekvenciás sáv $B=(1+\\alpha)/T$.

- Ne csak $\\alpha=1$-re nézd meg! A kérdés valójában az, hogy **mekkora $\\alpha$ fér bele** a 72 MHz-be: $(1+\\alpha)/T\\le72\\ \\mathrm{MHz}$.
- Kisebb $\\alpha$ meredekebb (drágább) szűrőt kíván, ezért a nagyobb megengedett $\\alpha$ a kényelmesebb.
- c) Gondold meg, mi történik a pontok távolságával azonos teljesítménynél.`,
    steps: [
      {
        id: 'Rs8',
        prompt: 'a) Mekkora a szimbólumsebesség 8-PSK-val?',
        placeholder: 'MBd',
        hints: ['8-PSK: $\\log_28=3$ bit/szimbólum.', '$1/T=150/3$'],
        expected: { kind: 'number', value: 50, unit: 'MBd', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 18.75, unit: 'MBd' }, msg: 'A pontok számával (8) osztottál. Egy szimbólum $\\log_28=3$ bitet visz.' },
          { when: { kind: 'number', value: 150, unit: 'MBd' }, msg: 'Ez a bitsebesség. Egy 8-PSK szimbólum 3 bitet visz, ezért a szimbólumsebesség harmada ennyi.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=\\dfrac{v}{\\log_2M}$

**Behelyettesítés:** $v\\mapsto150\\ \\mathrm{Mbit/s}$, $\\log_2M\\mapsto3$

**Számolva:** $1/T=50\\ \\mathrm{MBd}$`,
      },
      {
        id: 'B8',
        prompt: 'a) Mekkora sáv kellene 8-PSK-hoz $\\alpha=1$ esetén?',
        placeholder: 'MHz',
        hints: ['$B=(1+\\alpha)/T$', '$B=(1+1)\\cdot50\\ \\mathrm{MBd}$'],
        expected: { kind: 'number', value: 100, unit: 'MHz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 50, unit: 'MHz' }, msg: 'Ez $\\alpha=0$-val lenne (vagy kimaradt az $(1+\\alpha)$ szorzó). $\\alpha=1$-nél $B=2/T$.' },
        ],
        explain: `**Képlet:** $B=(1+\\alpha)\\dfrac1T$

**Behelyettesítés:** $\\alpha\\mapsto1$, $1/T\\mapsto50\\ \\mathrm{MBd}$

**Számolva:** $B=100\\ \\mathrm{MHz}>72\\ \\mathrm{MHz}$, tehát $\\alpha=1$-gyel **nem** fér el.`,
      },
      {
        id: 'alfa8',
        prompt: 'a) Legfeljebb mekkora lehet a lekerekítés ($\\alpha$) 8-PSK-nál, hogy beférjen 72 MHz-be?',
        hints: ['Feltétel: $(1+\\alpha)\\cdot\\dfrac1T\\le B$.', '$1+\\alpha\\le72/50$'],
        expected: { kind: 'number', value: 0.44, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.44, unit: '' }, msg: 'Ez $1+\\alpha$. Vonj le belőle 1-et.' },
        ],
        explain: `**Képlet:** $\\alpha\\le\\dfrac{B}{1/T}-1$

**Behelyettesítés:** $B\\mapsto72\\ \\mathrm{MHz}$, $1/T\\mapsto50\\ \\mathrm{MBd}$

**Számolva:** $\\alpha\\le1{,}44-1=0{,}44$`,
      },
      {
        id: 'a_dontes',
        prompt: 'a) Megoldható-e az átvitel 8-PSK-val?',
        hints: ['A feladat nem rögzíti az $\\alpha$ értékét. Mit jelent az $\\alpha\\le0{,}44$ feltétel a szűrőre?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen, ha $\\alpha\\le0{,}44$ (elég meredek szűrővel)', correct: true },
            { text: 'Nem, mert 100 MHz kellene, és az több 72-nél', why: 'Ez csak $\\alpha=1$-re igaz. A feladat nem rögzíti az $\\alpha$-t; kisebb lekerekítéssel belefér. (Ez volt a javított hallgatói hiba.)' },
            { text: 'Igen, tetszőleges lekerekítéssel', why: '$\\alpha=1$-gyel 100 MHz kellene, ez nem fér el. Csak $\\alpha\\le0{,}44$-gyel megy.' },
            { text: 'Nem, mert a 8-PSK csak 2 bitet visz', why: 'A 8-PSK $\\log_28=3$ bitet visz szimbólumonként (a QPSK visz 2-t).' },
          ],
        },
        explain: '8-PSK-val $1/T=50\\ \\mathrm{MBd}$, és $(1+\\alpha)\\cdot50\\le72$ teljesül, ha $\\alpha\\le0{,}44$. Megoldható, de meredek szűrő kell.',
      },
      {
        id: 'alfa16',
        prompt: 'b) 16-QAM-mel legfeljebb mekkora $\\alpha$ fér bele a 72 MHz-be?',
        hints: ['16-QAM: 4 bit/szimbólum, $1/T=150/4=37{,}5\\ \\mathrm{MBd}$.', '$1+\\alpha\\le72/37{,}5$'],
        expected: { kind: 'number', value: 0.92, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.92, unit: '' }, msg: 'Ez $1+\\alpha$. Vonj le belőle 1-et.' },
          { when: { kind: 'number', value: 0.44, unit: '' }, msg: 'Ez a 8-PSK-é (3 bit/szimbólum). 16-QAM-nél 4 bit/szimbólum, kisebb a szimbólumsebesség.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=\\dfrac{v}{\\log_2M}$, $\\alpha\\le\\dfrac{B}{1/T}-1$

**Behelyettesítés:** $v\\mapsto150\\ \\mathrm{Mbit/s}$, $\\log_2M\\mapsto4$, $B\\mapsto72\\ \\mathrm{MHz}$

**Számolva:** $1/T=37{,}5\\ \\mathrm{MBd}$, $\\alpha\\le1{,}92-1=0{,}92$. Majdnem $\\alpha=1$ is belefér: a 16-QAM kényelmes választás.`,
      },
      {
        id: 'c_miert',
        prompt: 'c) Miért nem használunk akármilyen nagy $n$-QAM-et?',
        hints: ['Képzeld el, hogy azonos átlagteljesítmény mellett egyre több pontot zsúfolsz a konstellációba.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A pontok sűrűsödnek: romlik a zaj-, erősítés- és fázistűrés', correct: true },
            { text: 'Mert nagy $n$-nél nő a szükséges sávszélesség', why: 'Fordítva: adott bitsebességnél nagyobb $n$ **kevesebb** szimbólumot, így kisebb sávot igényel.' },
            { text: 'Mert $n>16$ esetén már nem lehet négyzetrácsot építeni', why: 'Lehet: a 64-, 256-, 1024-QAM is négyzetrácsos, és használják is.' },
            { text: 'Mert a szimbólumsebesség nagy $n$-nél túl nagy lesz', why: 'A szimbólumsebesség $v/\\log_2n$, nagy $n$-nél csökken.' },
          ],
        },
        explain: 'Azonos teljesítménynél a több pont közelebb kerül egymáshoz: csökken a zaj-, erősítés- és fázistűrés, egyre nagyobb jel-zaj viszony kell ugyanahhoz a hibaarányhoz.',
      },
    ],
    summary: `| | bit/szimb. | $1/T$ | megengedett $\\alpha$ |
|---|---|---|---|
| 8-PSK | 3 | 50 MBd | $\\le0{,}44$ |
| 16-QAM | 4 | 37,5 MBd | $\\le0{,}92$ |

- a) Igen, ha $\\alpha\\le0{,}44$; b) 16-QAM kényelmesen; c) sok pontnál romlik a zaj- és hibatűrés.
- **Csapda:** $\\alpha=1$-et feltételezve „nem megy” jönne ki, de a feladat nem rögzíti az $\\alpha$-t.`,
  },

  // ------------------------------------------------------------------ 15.
  {
    id: 'tk07_15',
    exam: 'TK 7.15',
    topic: 'tk07',
    title: '256-QAM hibatűrése és Doppler-elfordulás (2022)',
    statement: `- a) Hány bites szimbólumok egyidejű átvitelére képes a 256-QAM rendszer?
- b) Mekkora lehet a 256-QAM rendszer legnagyobb erősítés- és csillapítás-hibája, ami még nem vezet hibás döntéshez?
- c) Mekkora lehet a 256-QAM rendszer legnagyobb fázishibája, ami még nem vezet hibás döntéshez? (A konstellációs diagramon az origótól legtávolabbi pontokkal elegendő számolnia.)
- d) Mekkora szögelfordulást okoz a konstellációs diagramon, ha az 1800 MHz-es frekvenciasávban használva a mobil-internetünket használva sétálunk 1.5 m/s sebességgel az adótorony felé? A jelzési időt tekintsük 10 µs-nak.`,
    source: 'Tankönyv 7. fejezet, 15. feladat · 2022. május 24-i vizsga, 1. feladat',
    start: `Rajzold fel a 256-QAM első síknegyedét: tengelyenként a szintek $1,3,\\ldots,L$, a döntési határok a páros számoknál, a legkülső szinten kívül nincs határ.

- b) Csillapításnál a legkülső szint esik a belső határra; erősítésnél a legkülső **előtti** szint lépi át a következő határt (a legkülsőnek nincs külső határa).
- c) A sarokpont $(L,L)$ van a legmesszebb, az fordul ki elsőként: az egyik koordinátájának az $L-1$ határ fölött kell maradnia.
- d) Doppler: $\\Delta f=f_v\\,u/c$, és egy jelzési idő alatt $\\Delta f\\,T$ periódusnyi fázis gyűlik össze.`,
    steps: [
      {
        id: 'nb',
        prompt: 'a) Hány bitet visz egy 256-QAM szimbólum?',
        placeholder: 'bit',
        hints: ['$n_b=\\log_2M$', '$2^8=256$'],
        expected: { kind: 'number', value: 8, unit: 'bit', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'bit' }, msg: 'A 16 a rács oldalhossza ($\\sqrt{256}$). A bitek száma $\\log_2256=8$.' },
        ],
        explain: `**Képlet:** $n_b=\\log_2M$

**Behelyettesítés:** $M\\mapsto256$

**Számolva:** $n_b=8\\ \\mathrm{bit}$ (tengelyenként 4).`,
      },
      {
        id: 'L',
        prompt: 'b) Mekkora a legkülső szint ($L$) egy tengelyen, ha a szintek $\\pm1,\\pm3,\\ldots$?',
        hints: ['256 pont = $16\\times16$-os rács, tengelyenként 16 szint, ebből 8 pozitív.', '$L=\\sqrt M-1$'],
        expected: { kind: 'number', value: 15, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'A 16 a szintek száma tengelyenként. A szintek páratlanok: $1,3,\\ldots,15$, tehát $L=\\sqrt M-1$.' },
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'Ennyi pozitív szint van, de az értékük $1,3,\\ldots$: a 8. páratlan szám $L=15$.' },
        ],
        explain: `**Képlet:** $L=\\sqrt M-1$

**Behelyettesítés:** $M\\mapsto256$

**Számolva:** $L=16-1=15$. Szintek $1,3,\\ldots,15$, határok $2,4,\\ldots,14$.`,
      },
      {
        id: 'kmin',
        prompt: 'b) Mekkora a még megengedett legkisebb amplitúdószorzó ($k_{\\min}$, csillapítás)?',
        hints: [
          'A legkülső szint (15) esik le elsőként a belső határára (14).',
          '$k\\cdot15>14$',
        ],
        expected: { kind: 'number', value: 0.9333, unit: '', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 0.8667, unit: '' }, msg: 'A 15-ös szint belső határa a 14 (félúton 13 és 15 között), nem a 13. $k_{\\min}=14/15$.' },
          { when: { kind: 'number', value: 1.0769, unit: '' }, msg: 'Ez az erősítés határa. Csillapításnál $k<1$, a legkülső szint esik a belső határra.' },
        ],
        explain: `**Képlet:** $k\\,L>L-1\\ \\Rightarrow\\ k_{\\min}=\\dfrac{L-1}{L}$

**Behelyettesítés:** $L\\mapsto15$

**Számolva:** $k_{\\min}=14/15=0{,}933$, azaz legfeljebb 6,7% csökkenés.`,
      },
      {
        id: 'kmin_db',
        prompt: 'b) Hány dB csillapítás ez (a $k_{\\min}$ amplitúdóarányból)?',
        placeholder: 'dB',
        hints: ['Amplitúdóarány → dB: $20\\lg$.', '$20\\lg(15/14)$'],
        expected: { kind: 'number', value: 0.6, unit: 'dB', tol: 0.02 },
        mistakes: [
          { when: { kind: 'number', value: 0.3, unit: 'dB' }, msg: 'A $k$ **amplitúdó**szorzó, ezért $20\\lg$ kell, nem $10\\lg$ (az teljesítményarányra való).' },
        ],
        explain: `**Képlet:** $a=20\\lg\\dfrac1{k_{\\min}}$

**Behelyettesítés:** $k_{\\min}\\mapsto14/15$

**Számolva:** $a=20\\lg1{,}0714=0{,}60\\ \\mathrm{dB}$`,
      },
      {
        id: 'kmax',
        prompt: 'b) Mekkora a még megengedett legnagyobb amplitúdószorzó ($k_{\\max}$, erősítés)?',
        hints: [
          'A 15-ös szinten kívül nincs határ. Melyik szint lépi át elsőként a fölötte lévő határt?',
          'A 13-as szint és a 14-es határ: $13\\,k<14$.',
        ],
        expected: { kind: 'number', value: 1.0769, unit: '', tol: 0.003 },
        mistakes: [
          { when: { kind: 'number', value: 1.0667, unit: '' }, msg: 'A 15-ös szint fölött **nincs** határ (16-nál sem), azt akármennyire lehet erősíteni. A 13-as szint lépi át elsőként a 14-et.' },
          { when: { kind: 'number', value: 0.9333, unit: '' }, msg: 'Ez a csillapítás határa. Erősítésnél $k>1$.' },
        ],
        explain: `**Képlet:** $(L-2)\\,k<L-1\\ \\Rightarrow\\ k_{\\max}=\\dfrac{L-1}{L-2}$

**Behelyettesítés:** $L\\mapsto15$

**Számolva:** $k_{\\max}=14/13=1{,}077$, azaz legfeljebb 7,7% (0,64 dB) növekedés.`,
      },
      {
        id: 'fi',
        prompt: 'c) Mekkora a legnagyobb megengedett fázishiba (a sarokpontnál)?',
        placeholder: 'fok',
        hints: [
          'A $(15,15)$ pont $45^\\circ$-on van, $15\\sqrt2$ távolságra. Elforgatva az egyik koordinátája nem eshet a 14 alá.',
          '$\\cos(45^\\circ+\\varphi_{\\max})=\\dfrac{L-1}{L\\sqrt2}$',
          '$\\cos(45^\\circ+\\varphi_{\\max})=\\dfrac{14}{15\\sqrt2}=0{,}660$, ebből a szög, majd vonj le $45^\\circ$-ot.',
        ],
        expected: { kind: 'number', value: 3.7, unit: 'fok', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 48.7, unit: 'fok' }, msg: 'Ez $45^\\circ+\\varphi_{\\max}$. Vonj le $45^\\circ$-ot.' },
          { when: { kind: 'number', value: 0.703, unit: 'fok' }, msg: 'A $180^\\circ/M$ a **PSK** fázistűrése. QAM-nél a sarokpont geometriájából kell számolni.' },
        ],
        explain: `**Képlet:** $\\cos(45^\\circ+\\varphi_{\\max})=\\dfrac{L-1}{L\\sqrt2}$

**Behelyettesítés:** $L\\mapsto15$

**Számolva:** $\\arccos0{,}660=48{,}7^\\circ$, így $\\varphi_{\\max}=3{,}7^\\circ$ (mindkét irányban).`,
      },
      {
        id: 'df',
        prompt: 'd) Mekkora a Doppler-eltolódás 1800 MHz-en, 1,5 m/s-os közeledésnél?',
        placeholder: 'Hz',
        hints: ['$\\Delta f=f_v\\,\\dfrac{u}{c}$', '$\\Delta f=1{,}8\\cdot10^9\\cdot\\dfrac{1{,}5}{3\\cdot10^8}$'],
        expected: { kind: 'number', value: 9, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 18, unit: 'Hz' }, msg: 'A $2u/c$ a radar (oda-vissza út) képlete. Itt a mobil egyszer veszi a jelet: $\\Delta f=f_v\\,u/c$.' },
        ],
        explain: `**Képlet:** $\\Delta f=f_v\\dfrac{u}{c}$

**Behelyettesítés:** $f_v\\mapsto1{,}8\\cdot10^9\\ \\mathrm{Hz}$, $u\\mapsto1{,}5\\ \\mathrm{m/s}$, $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$

**Számolva:** $\\Delta f=9\\ \\mathrm{Hz}$; közeledünk, ezért a vett vivő nagyobb.`,
      },
      {
        id: 'dfi_kepl',
        prompt: 'd) Írd fel a jelzési időnkénti szögelfordulást fokban, $\\Delta f$ és $T$ jelekkel!',
        hints: ['Egy periódus $360^\\circ$; $T$ idő alatt $\\Delta f\\,T$ periódusnyi eltérés gyűlik össze.'],
        expected: { kind: 'formula', expr: '360*Delta_f*T', vars: { Delta_f: [1, 100], T: [1e-6, 1e-4] } },
        mistakes: [
          { when: { kind: 'formula', expr: '360*Delta_f/T', vars: { Delta_f: [1, 100], T: [1e-6, 1e-4] } }, msg: 'Az eltérés periódusainak száma $\\Delta f\\cdot T$ (frekvencia × idő), nem hányados.' },
        ],
        explain: '$\\Delta\\varphi=360^\\circ\\cdot\\Delta f\\cdot T$ (radiánban $2\\pi\\,\\Delta f\\,T$).',
      },
      {
        id: 'dfi',
        prompt: 'd) Mekkora a szögelfordulás egy 10 µs-os jelzési idő alatt?',
        placeholder: 'fok',
        hints: ['$\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$', '$360^\\circ\\cdot9\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 0.0324, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.000565, unit: 'fok' }, msg: 'Ez a **radiánban** számolt érték ($2\\pi\\Delta fT$). Fokban $360^\\circ\\cdot\\Delta f\\,T$; vagy írd mögé: rad.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$

**Behelyettesítés:** $\\Delta f\\mapsto9\\ \\mathrm{Hz}$, $T\\mapsto10^{-5}\\ \\mathrm{s}$

**Számolva:** $\\Delta\\varphi=0{,}0324^\\circ$ ($5{,}65\\cdot10^{-4}$ rad) jelzési időnként.`,
      },
      {
        id: 'halmoz',
        prompt: 'd) Az elfordulás halmozódik. Hány jelzési idő alatt érné el a c)-beli fázistűrést korrekció nélkül?',
        hints: ['$N=\\varphi_{\\max}/\\Delta\\varphi$', '$3{,}7/0{,}0324$'],
        expected: { kind: 'number', value: 114, unit: '', tol: 0.02 },
        explain: `**Képlet:** $N=\\dfrac{\\varphi_{\\max}}{\\Delta\\varphi}$

**Behelyettesítés:** $\\varphi_{\\max}\\mapsto3{,}7^\\circ$, $\\Delta\\varphi\\mapsto0{,}0324^\\circ$

**Számolva:** $N\\approx114$ jelzési idő, kb. 1,14 ms. Ezért kell **vivőkövetés** a vevőben.`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) $n_b$ | 8 bit |
| b) $k_{\\min}$ / $k_{\\max}$ | 0,933 (−6,7%, 0,60 dB) / 1,077 (+7,7%) |
| c) $\\varphi_{\\max}$ | $\\pm3{,}7^\\circ$ |
| d) $\\Delta f$, $\\Delta\\varphi$ | 9 Hz, $0{,}0324^\\circ$ jelzési időnként |

**Csapdák:** erősítésnél nem a legkülső szint dönt (annak nincs külső határa); a fázistűrés QAM-nél nem $180^\\circ/M$; az elfordulás halmozódik (~114 szimbólum).`,
  },

  // ------------------------------------------------------------------ 16.
  {
    id: 'tk07_16',
    exam: 'TK 7.16',
    topic: 'tk07',
    title: 'OOK és BPSK: ki a jobb?',
    statement: `Hasonlítsuk össze a két, lényegében amplitúdómodulációs eljárást! Rajzoljuk fel az időfüggvényeiket (NRZ moduláló jelet feltételezve), s nézzük meg, melyikük igényel nagyobb teljesítményt, ha azonos zajban azonos hibavalószínűséggel működnek!`,
    source: 'Tankönyv 7. fejezet, 16. feladat · TMIT gyakorlatanyag P.6.2',
    start: `Mindkét jelet szorzó demodulátorral vesszük, így a zaj ugyanaz. Azonos a hibavalószínűség, ha a két döntendő érték **távolsága** azonos.

- Rögzítsd a BPSK-t: $\\pm A$. Mekkora szintek kellenek OOK-nál ugyanekkora távolsághoz?
- Számold ki mindkét átlagteljesítményt (szinuszos vivő: $A^2/2$), az OOK-nál vedd figyelembe, hogy az idő felében nincs jel.
- Végül a hányados, lineárisan és dB-ben.`,
    steps: [
      {
        id: 'idofv',
        prompt: 'Rajz helyett: mi látszik a BPSK időfüggvényén egy bitváltásnál (NRZ moduláló jel)?',
        hints: ['A BPSK a bitet a vivő előjelével (fázisával) kódolja, az amplitúdó állandó.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '180°-os fázisugrás, az amplitúdó változatlan', correct: true },
            { text: 'A vivő kikapcsol, majd visszakapcsol', why: 'Ez az **OOK**: a 0 bitnél nincs jel. A BPSK-nál a vivő mindig megy.' },
            { text: 'A vivő frekvenciája megváltozik', why: 'Ez az **FSK**. A BPSK frekvenciája állandó, csak a fázisa ugrik.' },
            { text: 'Az amplitúdó a felére csökken', why: 'A BPSK két jele $\\pm A$: azonos amplitúdó, ellentétes előjel.' },
          ],
        },
        explain: 'BPSK: $d_k=\\pm1$, a jel $\\pm A\\cos(2\\pi f_vt)$, bitváltásnál $180^\\circ$-os fázisugrás. OOK: az 1-es bitnél van vivő, a 0-snál nincs.',
      },
      {
        id: 'ook_szint',
        prompt: 'Azonos hibavalószínűséghez az OOK „be” állapotában az amplitúdó hányszorosa a BPSK $A$ amplitúdójának? (OOK „ki” = 0)',
        hints: ['Azonos hibaarány ↔ azonos távolság a két döntendő érték között.', 'BPSK: $A-(-A)=2A$. OOK: $X-0=2A$.'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Akkor az OOK két értéke 0 és $A$, távolságuk csak $A$, fele a BPSK $2A$-jának: rosszabb lenne a hibaarány.' },
        ],
        explain: `**Képlet:** $d_\\mathrm{BPSK}=A-(-A)=2A=d_\\mathrm{OOK}$

**Számolva:** az OOK szintjei 0 és $2A$, tehát a „be” amplitúdó $2A$.`,
      },
      {
        id: 'p_bpsk',
        prompt: 'Írd fel a BPSK átlagteljesítményét $A$-val (1 Ω-on)!',
        hints: ['Szinuszos jel teljesítménye: csúcsérték² / 2.'],
        expected: { kind: 'formula', expr: 'A^2/2', vars: { A: [0.5, 5] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'A^2', vars: { A: [0.5, 5] } }, msg: 'Szinuszos vivőnél $A$ a csúcsérték; a teljesítmény $A^2/2$ (effektív érték négyzete).' },
        ],
        explain: '$P_\\mathrm{BPSK}=A^2/2$: a vivő mindig megy, csak az előjele vált.',
      },
      {
        id: 'p_ook',
        prompt: 'Írd fel az OOK átlagteljesítményét $A$-val (egyformán gyakori 0 és 1)!',
        hints: ['Az idő felében $2A$ amplitúdójú vivő, a másik felében semmi.', '$\\dfrac12\\cdot\\dfrac{(2A)^2}{2}+\\dfrac12\\cdot0$'],
        expected: { kind: 'formula', expr: 'A^2', vars: { A: [0.5, 5] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*A^2', vars: { A: [0.5, 5] } }, msg: 'Ez a „be” állapot teljesítménye. Az idő felében nincs jel, ezért az átlag ennek a fele.' },
          { when: { kind: 'formula', expr: 'A^2/4', vars: { A: [0.5, 5] } }, msg: 'Ez $A$ amplitúdójú OOK-val lenne, de azonos hibaarányhoz $2A$ kell.' },
        ],
        explain: `**Képlet:** $P_\\mathrm{OOK}=\\dfrac12\\cdot\\dfrac{(2A)^2}{2}+\\dfrac12\\cdot0$

**Számolva:** $P_\\mathrm{OOK}=A^2$`,
      },
      {
        id: 'arany',
        prompt: 'Mekkora a $P_\\mathrm{OOK}/P_\\mathrm{BPSK}$ arány, dB-ben?',
        placeholder: 'dB',
        hints: ['$P_\\mathrm{OOK}/P_\\mathrm{BPSK}=A^2/(A^2/2)=2$', 'Teljesítményarány: $10\\lg2$.'],
        expected: { kind: 'number', value: 3.01, unit: 'dB', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 6.02, unit: 'dB' }, msg: 'Ez a **csúcs**teljesítmények aránya ($(2A)^2/A^2=4$), vagy $20\\lg$-et használtál. Az átlagteljesítmény aránya 2, ez $10\\lg2$.' },
        ],
        explain: `**Képlet:** $10\\lg\\dfrac{P_\\mathrm{OOK}}{P_\\mathrm{BPSK}}$

**Behelyettesítés:** $P_\\mathrm{OOK}/P_\\mathrm{BPSK}\\mapsto2$

**Számolva:** $10\\lg2=3\\ \\mathrm{dB}$. A csúcsteljesítmény négyszeres (6 dB).`,
      },
      {
        id: 'jobb',
        prompt: 'Melyik a jobb azonos zajban, azonos hibaaránynál?',
        hints: ['Melyiknek kisebb az átlagteljesítmény-igénye?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A BPSK: fele akkora átlagteljesítmény elég', correct: true },
            { text: 'Az OOK: az idő felében nem sugároz', why: 'Igaz, hogy az idő felében nincs jel, de a „be” állapotban $2A$ kell, így az átlag $A^2$, kétszerese a BPSK $A^2/2$-jének.' },
            { text: 'Egyformák, mindkettő amplitúdómoduláció', why: 'A távolság azonos, de a teljesítmény nem: $P_\\mathrm{OOK}=2P_\\mathrm{BPSK}$.' },
            { text: 'Az OOK: négyszer kisebb a csúcsteljesítménye', why: 'Fordítva: az OOK csúcsteljesítménye a négyszerese ($(2A)^2$ vs $A^2$).' },
          ],
        },
        explain: 'A BPSK 3 dB-lel takarékosabb. Az OOK-t az egyszerű eszközei miatt használják (pl. LED kapcsolgatása), ott a fázis véletlen, szorzó demodulátor nem is használható.',
      },
    ],
    summary: `| | szintek | $P$ |
|---|---|---|
| BPSK | $\\pm A$ | $A^2/2$ |
| OOK | $0,\\ 2A$ | $A^2$ |

**A BPSK a jobb:** $P_\\mathrm{OOK}=2P_\\mathrm{BPSK}$ (3 dB). **Csapda:** azonos távolság kell, nem azonos amplitúdó; és a dB-hez teljesítményaránynál $10\\lg$.`,
  },

  // ------------------------------------------------------------------ 17.
  {
    id: 'tk07_17',
    exam: 'TK 7.17',
    topic: 'tk07',
    title: '16-QAM erősítés- és fázishibatűrése',
    statement: `Vizsgáljuk meg, mekkora erősítés és mekkora fázishibát képes elviselni egy 16QAM jel!`,
    source: 'Tankönyv 7. fejezet, 17. feladat · TMIT gyakorlatanyag P.6.3',
    start: `Rajzold fel az első síknegyedet: pontok $(1,1)$, $(1,3)$, $(3,1)$, $(3,3)$, döntési határok 0-nál és 2-nél. Minden pontnak a saját tartományában kell maradnia.

- Csillapításnál a 3-as koordináta közelít a 2-es határhoz; erősítésnél az 1-es koordináta (a 3-asnak nincs külső határa).
- Fázisnál vizsgáld meg az oldalpontot $(3,1)$ és a sarokpontot $(3,3)$ is; a kisebb szög a mértékadó.`,
    steps: [
      {
        id: 'gmin',
        prompt: 'Mekkora a legkisebb megengedett amplitúdószorzó ($g_{\\min}$)?',
        hints: ['A 3-as koordináta nem eshet a 2-es határ alá.', '$3g>2$'],
        expected: { kind: 'number', value: 0.6667, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.3333, unit: '' }, msg: 'Ez a megengedett **csökkenés** (33%). A kérdés a szorzó: $g_{\\min}=1-1/3=2/3$.' },
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Az 1-es szint esne 0,5-re, de az még a 0 fölött van. A szűkebb a 3-as szint és a 2-es határ: $2/3$.' },
        ],
        explain: `**Képlet:** $g\\,K>2\\ \\Rightarrow\\ g_{\\min}=\\dfrac2K$

**Behelyettesítés:** $K\\mapsto3$

**Számolva:** $g_{\\min}=0{,}667$ (33% csökkenés).`,
      },
      {
        id: 'gmax',
        prompt: 'Mekkora a legnagyobb megengedett amplitúdószorzó ($g_{\\max}$)?',
        hints: ['A 3-as szinten kívül nincs határ. Melyik koordináta lép át elsőként a 2-es határon?', '$1\\cdot g<2$'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.333, unit: '' }, msg: 'A 3-as szint fölött **nincs** határ (4-nél sem). Az 1-es koordináta lép át a 2-esen: $g_{\\max}=2$.' },
        ],
        explain: `**Képlet:** $g\\,K_b<2\\ \\Rightarrow\\ g_{\\max}=\\dfrac2{K_b}$

**Behelyettesítés:** $K_b\\mapsto1$

**Számolva:** $g_{\\max}=2$ (100% növekedés).`,
      },
      {
        id: 'oldal_szog',
        prompt: 'Mekkora a $(3,1)$ oldalpont szöge az $I$ tengelytől?',
        placeholder: 'fok',
        hints: ['$\\arctg(Q/I)$', '$\\arctg(1/3)$'],
        expected: { kind: 'number', value: 18.43, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 71.57, unit: 'fok' }, msg: 'Ez a $Q$ tengelytől mért szög ($\\arctg3$). Az $I$ tengelytől: $\\arctg(1/3)$.' },
        ],
        explain: `**Képlet:** $\\vartheta=\\arctg\\dfrac{Q}{I}$

**Behelyettesítés:** $Q\\mapsto1$, $I\\mapsto3$

**Számolva:** $\\vartheta=18{,}4^\\circ$: lefelé ennyit fordulhat, mielőtt eléri az $I$ tengelyt (a 0-s határt).`,
      },
      {
        id: 'oldal_fel',
        prompt: 'Mennyit fordulhat a $(3,1)$ pont felfelé, mielőtt a $Q$ koordinátája eléri a 2-es határt?',
        placeholder: 'fok',
        hints: ['A pont sugara $\\sqrt{3^2+1^2}=\\sqrt{10}$. A határon $\\sin\\vartheta=2/\\sqrt{10}$.', '$\\arcsin(2/\\sqrt{10})-18{,}4^\\circ$'],
        expected: { kind: 'number', value: 20.8, unit: 'fok', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 39.23, unit: 'fok' }, msg: 'Ez a határ szöge az $I$ tengelytől. Vond le a pont saját szögét ($18{,}4^\\circ$).' },
        ],
        explain: `**Képlet:** $\\Delta\\vartheta=\\arcsin\\dfrac{2}{\\sqrt{10}}-\\arctg\\dfrac13$

**Számolva:** $39{,}2^\\circ-18{,}4^\\circ=20{,}8^\\circ$. Az oldalpontnak tehát a lefelé irány ($18{,}4^\\circ$) a szűkebb.`,
      },
      {
        id: 'sarok',
        prompt: 'Mekkora a $(3,3)$ sarokpont fázistűrése?',
        placeholder: 'fok',
        hints: [
          'A sarokpont $45^\\circ$-on van, sugara $3\\sqrt2$. Elforgatva az egyik koordinátája a 2-es határra esik.',
          '$\\varphi_{\\max}=45^\\circ-\\arcsin\\dfrac{2}{3\\sqrt2}$',
        ],
        expected: { kind: 'number', value: 16.87, unit: 'fok', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 28.13, unit: 'fok' }, msg: 'Ez a határpont szöge ($\\arcsin\\frac{2}{3\\sqrt2}$). A tűrés: $45^\\circ$ mínusz ez.' },
          { when: { kind: 'number', value: 11.25, unit: 'fok' }, msg: 'Ez a 16-**PSK** fázistűrése ($180^\\circ/16$). A 16-QAM-et a rács geometriájából kell számolni.' },
        ],
        explain: `**Képlet:** $\\varphi_{\\max}=45^\\circ-\\arcsin\\dfrac{2}{K\\sqrt2}$

**Behelyettesítés:** $K\\mapsto3$

**Számolva:** $45^\\circ-28{,}1^\\circ=16{,}9^\\circ$ (mindkét irányban).`,
      },
      {
        id: 'melyik',
        prompt: 'Melyik pont szabja meg a 16-QAM fázistűrését?',
        hints: ['Hasonlítsd össze: oldalpont $18{,}4^\\circ$ (lefelé), sarokpont $16{,}9^\\circ$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $(3,3)$ sarokpont', correct: true },
            { text: 'Az $(1,1)$ belső pont', why: 'A belső pont 45°-ot is fordulhat, amíg tengelyre ér; elforgatva a sugara kicsi, messze van a 2-es határtól.' },
            { text: 'A $(3,1)$ oldalpont', why: 'Az oldalpont $18{,}4^\\circ$-ot tűr, ez több, mint a sarokpont $16{,}9^\\circ$-a.' },
            { text: 'Mindegyik pont egyformán', why: 'A tűrés a ponttól függ: a legtávolabbi (sarok)pont mozdul el legtöbbet adott szögnél.' },
          ],
        },
        explain: 'A sarokpont van a legmesszebb az origótól, ezért adott szögelfordulásnál ott a legnagyobb az elmozdulás: $\\varphi_{\\max}=16{,}9^\\circ$.',
      },
    ],
    summary: `| | eredmény |
|---|---|
| $g_{\\min}$ | $2/3\\approx0{,}667$ (−33%) |
| $g_{\\max}$ | 2 (+100%) |
| oldalpont $(3,1)$ | $18{,}4^\\circ$ le, $20{,}8^\\circ$ fel |
| **$\\varphi_{\\max}$** (sarokpont) | **$16{,}9^\\circ$** |

**Csapda:** erősítésnél nem a 3-as szint dönt (nincs külső határa), és a QAM fázistűrése nem $180^\\circ/M$.`,
  },

  // ------------------------------------------------------------------ 18.
  {
    id: 'tk07_18',
    exam: 'TK 7.18',
    topic: 'tk07',
    title: 'Doppler-frekvenciahiba gyalog és autóban',
    statement: `Számoljuk ki, mekkora lehet a Doppler effektus okozta frekvenciahiba a 900 MHz-es sávban operáló GSM rendszerben, ha a telefonáló jár-kel, vagy autóban utazik! (Gyalogos: 1,5 m/s, autó: 30 m/s.)`,
    source: 'Tankönyv 7. fejezet, 18. feladat · TMIT gyakorlatanyag P.6.5',
    start: `Ha szembe haladunk a hullámmal, másodpercenként $v/\\lambda$-val több periódus ér el, távolodva ennyivel kevesebb. A frekvenciahiba tehát $\\Delta f=\\pm f\\,v/c$.

Számold ki gyalogosra és autóra (a sebességeket m/s-ban add meg), végül nézd meg, mekkora szögelfordulást okoz az autós hiba egy 10 µs-os jelzési idő alatt.`,
    steps: [
      {
        id: 'kepl',
        prompt: 'Írd fel a Doppler-eltolódást az $f$ vivőfrekvenciával, a $v$ sebességgel és a $c$ fénysebességgel!',
        hints: ['Az észlelt frekvencia $f\'=f(1\\pm v/c)$; a hiba a különbség.'],
        expected: { kind: 'formula', expr: 'f*v/c', vars: { f: [1e8, 2e9], v: [1, 50], c: [2.9e8, 3.1e8] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*f*v/c', vars: { f: [1e8, 2e9], v: [1, 50], c: [2.9e8, 3.1e8] } }, msg: 'A $2v/c$ a radar (visszaverődő, oda-vissza út) képlete. A mobil egyszer veszi a jelet.' },
          { when: { kind: 'formula', expr: 'f*c/v', vars: { f: [1e8, 2e9], v: [1, 50], c: [2.9e8, 3.1e8] } }, msg: 'Fordítva: a relatív eltolódás $v/c$, ami nagyon kicsi szám.' },
        ],
        explain: '$\\Delta f=f\\dfrac vc=\\dfrac v\\lambda$: közeledve plusz, távolodva mínusz előjellel.',
      },
      {
        id: 'gyalog',
        prompt: 'Mekkora a frekvenciahiba gyalog (1,5 m/s)?',
        placeholder: 'Hz',
        hints: ['$\\Delta f_1=f\\,v_1/c$', '$9\\cdot10^8\\cdot1{,}5/(3\\cdot10^8)$'],
        expected: { kind: 'number', value: 4.5, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: 'Hz' }, msg: 'Kétszereztél (radar-képlet), vagy 1800 MHz-cel számoltál. Itt 900 MHz és egyszeres út.' },
        ],
        explain: `**Képlet:** $\\Delta f_1=f\\dfrac{v_1}{c}$

**Behelyettesítés:** $f\\mapsto9\\cdot10^8\\ \\mathrm{Hz}$, $v_1\\mapsto1{,}5\\ \\mathrm{m/s}$, $c\\mapsto3\\cdot10^8\\ \\mathrm{m/s}$

**Számolva:** $\\Delta f_1=\\pm4{,}5\\ \\mathrm{Hz}$`,
      },
      {
        id: 'auto',
        prompt: 'Mekkora a frekvenciahiba autóban (30 m/s ≈ 108 km/h)?',
        placeholder: 'Hz',
        hints: ['Ugyanaz a képlet $v_2=30\\ \\mathrm{m/s}$-mal.', '$9\\cdot10^8\\cdot30/(3\\cdot10^8)$'],
        expected: { kind: 'number', value: 90, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 324, unit: 'Hz' }, msg: 'km/h-ban (108) helyettesítettél be. A képletben a sebesség m/s-ban kell: 30 m/s.' },
          { when: { kind: 'number', value: 180, unit: 'Hz' }, msg: 'Kétszereztél: ez a radar képlete. A mobil egyszer veszi a jelet: $f\\,v/c$.' },
        ],
        explain: `**Képlet:** $\\Delta f_2=f\\dfrac{v_2}{c}$

**Behelyettesítés:** $f\\mapsto9\\cdot10^8\\ \\mathrm{Hz}$, $v_2\\mapsto30\\ \\mathrm{m/s}$

**Számolva:** $\\Delta f_2=\\pm90\\ \\mathrm{Hz}$`,
      },
      {
        id: 'elojel',
        prompt: 'Ha a telefonáló a bázisállomás felé halad, milyen a vett vivő az adotthoz képest?',
        hints: ['Szembe haladva másodpercenként több hullámhegy ér el.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nagyobb frekvenciájú', correct: true },
            { text: 'Kisebb frekvenciájú', why: 'Ez távolodáskor van. Közeledve másodpercenként $v/\\lambda$-val **több** periódus ér el.' },
            { text: 'Ugyanakkora, csak a fázisa más', why: 'Állandó sebességnél állandó frekvenciaeltolódás lép fel (ebből lesz a folyamatosan növő fázishiba).' },
          ],
        },
        explain: 'Közeledve $f\'=f(1+v/c)$, tehát a vett frekvencia nagyobb; távolodva kisebb.',
      },
      {
        id: 'szog',
        prompt: 'Kiegészítés: az autós frekvenciahiba mekkora szögelfordulást okoz a konstelláción egy 10 µs-os jelzési idő alatt?',
        placeholder: 'fok',
        hints: ['$\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$', '$360^\\circ\\cdot90\\cdot10^{-5}$'],
        expected: { kind: 'number', value: 0.324, unit: 'fok', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.00565, unit: 'fok' }, msg: 'Ez a radiánban kapott érték ($2\\pi\\Delta fT$). Fokban: $360^\\circ\\cdot\\Delta f\\,T$, vagy írd mögé: rad.' },
          { when: { kind: 'number', value: 0.0162, unit: 'fok' }, msg: 'Ez a gyalogos 4,5 Hz-éből jön. A kérdés az autós 90 Hz-es hibára vonatkozik.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi=360^\\circ\\,\\Delta f\\,T$

**Behelyettesítés:** $\\Delta f\\mapsto90\\ \\mathrm{Hz}$, $T\\mapsto10^{-5}\\ \\mathrm{s}$

**Számolva:** $\\Delta\\varphi=0{,}324^\\circ$ jelzési időnként: lassú vándorlás, a vevő jól követi.`,
      },
    ],
    summary: `| | $v$ | $\\Delta f$ |
|---|---|---|
| gyalog | 1,5 m/s | $\\pm4{,}5$ Hz |
| autó | 30 m/s | $\\pm90$ Hz |

10 µs-os jelzési időnél az autós hiba $0{,}324^\\circ$-ot forgat szimbólumonként. **Csapda:** m/s-ban helyettesíts, és ne kétszerezz (az a radar).`,
  },

  // ------------------------------------------------------------------ 19.
  {
    id: 'tk07_19',
    exam: 'TK 7.19',
    topic: 'tk07',
    title: 'A differenciális FSK demodulátor',
    statement: `Korábban megismertük a fázistolós-szorzós FM demodulátort. Vizsgáljuk meg, alkalmazható-e ez az eszköz FSK jelek demodulálására!

(A demodulátor: a jelet egy $T$ késleltetésű, $\\varphi$ fázistolású ág kimenetével összeszorozzuk, majd aluláteresztő szűrő után $T$ közönként mintavételezzük.)`,
    source: 'Tankönyv 7. fejezet, 19. feladat · TMIT gyakorlatanyag P.6.1',
    start: `Folytonos fázisú FSK-nál a fázis $m(t)$ egyenes szakaszokból áll, a meredekségük $2\\pi f_Dd_k$, ahol $d_k=\\pm1$.

- Szorozd össze a jelet a $T$-vel késleltetett, $\\varphi$-vel eltolt önmagával: a szűrő után a **fázis különbsége** marad.
- Egy időrés alatt ez a különbség meredekség × idő.
- Válaszd meg $\\varphi$-t úgy, hogy a kimenet előjele adja az adatot, majd $f_D$-t úgy, hogy a két minta a legtávolabb legyen.`,
    steps: [
      {
        id: 'szuro_utan',
        prompt: 'Mi marad a szorzás és az aluláteresztő szűrés után (kettővel szorozva)?',
        hints: ['$2\\cos a\\cos b=\\cos(a-b)+\\cos(a+b)$; melyik tag esik ki a szűrőn?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\cos(\\varphi+m(t)-m(t-T))$', correct: true },
            { text: '$\\cos(\\varphi+m(t)+m(t-T))$', why: 'Az összegtag a kétszeres vivő körül van, azt a szűrő eltávolítja. A különbségi tag marad.' },
            { text: '$\\cos(4\\pi Ft+m(t)+m(t-T))$', why: 'Ez éppen a kétszeres vivő körüli tag, amit az aluláteresztő szűrő kiszűr.' },
            { text: '$m(t)-m(t-T)$', why: 'A szorzó kimenete a fáziskülönbség **koszinusza**, nem maga a fáziskülönbség.' },
          ],
        },
        explain: '$y(t)=\\cos(\\varphi+m(t)-m(t-T))$: a kétszeres vivő körüli tag kiesik, a demodulátor az egy rés alatti fázisváltozást méri.',
      },
      {
        id: 'fazisvalt',
        prompt: 'Írd fel az egy időrés alatti fázisváltozást, $m(t_k)-m(t_k-T)$-t $f_D$, $T$ és $d_k$ jelekkel!',
        hints: ['A fázis meredeksége $2\\pi f_Dd_k$; meredekség × idő.'],
        expected: { kind: 'formula', expr: '2*pi*f_D*T*d_k', vars: { f_D: [100, 1000], T: [1e-4, 1e-3], d_k: [-1, 1] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'pi*f_D*T*d_k', vars: { f_D: [100, 1000], T: [1e-4, 1e-3], d_k: [-1, 1] } }, msg: 'Kimaradt egy 2-es: a körfrekvencia $2\\pi f_D$, a fázis meredeksége $2\\pi f_Dd_k$.' },
        ],
        explain: '$m(t_k)-m(t_k-T)=2\\pi f_DTd_k$, ha a $t_k=t_0+kT$ mintavétel az egyenes szakasz végére esik.',
      },
      {
        id: 'fazistolo',
        prompt: 'Mekkora legyen a fázistoló $\\varphi$ szöge, hogy a kimenet $y_k=\\sin(2\\pi f_DTd_k)$ legyen?',
        hints: ['$\\cos(x+3\\pi/2)=\\sin x$. Miért nem jó a $\\cos x$ önmagában?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\varphi=3\\pi/2$', correct: true },
            { text: '$\\varphi=0$', why: 'Akkor $y_k=\\cos(2\\pi f_DTd_k)$, ami **páros** függvény: $d_k=+1$ és $-1$ ugyanazt adná, az adat elveszne.' },
            { text: '$\\varphi=\\pi$', why: 'Akkor $y_k=-\\cos(2\\pi f_DTd_k)$, ez is páros: nem különbözteti meg a két adatot.' },
            { text: '$\\varphi=\\pi/4$', why: 'Ennél a kimenet a két adatra nem szimmetrikus, és nem a szinusz előjele dönt.' },
          ],
        },
        explain: '$\\cos(3\\pi/2+x)=\\sin x$, így $y_k=\\sin(2\\pi f_DTd_k)$: páratlan függvény, az előjele megadja az adatot.',
      },
      {
        id: 'fDT',
        prompt: 'Mekkora $f_DT$ adja a legjobb (legtávolabbi) mintákat?',
        hints: ['A szinusz legfeljebb 1. Mikor lesz $\\sin(2\\pi f_DT)=1$?', '$2\\pi f_DT=\\pi/2$'],
        expected: { kind: 'number', value: 0.25, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: '$f_DT=1/2$-nél $\\sin\\pi=0$: mindkét adatra nulla jönne ki! A nagyobb löket nem segít.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: '$f_DT=1$-nél $\\sin2\\pi=0$, a két adat nem különböztethető meg.' },
        ],
        explain: `**Képlet:** $2\\pi f_DT=\\dfrac\\pi2$

**Számolva:** $f_DT=1/4$, ekkor $y_k=d_k=\\pm1$, a két minta a legtávolabb van egymástól.`,
      },
      {
        id: 'msk',
        prompt: 'Hogy hívják az $f_DT=1/4$ löketű FSK-t? (rövidítés)',
        hints: ['Ez a legkisebb löket, amellyel a két jel még ortogonális: „Minimum … Keying”.'],
        expected: { kind: 'term', accept: ['MSK', 'Minimum Shift Keying'] },
        mistakes: [
          { when: { kind: 'term', accept: ['BPSK'] }, msg: 'A BPSK fázisbillentyűzés. Itt frekvenciabillentyűzésről van szó a legkisebb ortogonális lökettel.' },
        ],
        explain: '**MSK** (Minimum Shift Keying): $f_D=1/(4T)$, a két frekvencia távolsága $1/(2T)$, a fázis folytonos.',
      },
    ],
    summary: `- Szűrés után: $y(t)=\\cos(\\varphi+m(t)-m(t-T))$; mintavételkor $m(t_k)-m(t_k-T)=2\\pi f_DTd_k$.
- $\\varphi=3\\pi/2$-vel $y_k=\\sin(2\\pi f_DTd_k)$.
- Legjobb: **$f_DT=1/4$ (MSK)**, ekkor $y_k=d_k$.

**Csapda:** a nagyobb löket nem jobb: $f_DT=1/2$-nél mindkét adatra 0 jön ki. A demodulátor működik, de nem ez a legjobb FSK-eljárás.`,
  },

  // ------------------------------------------------------------------ 20.
  {
    id: 'tk07_20',
    exam: 'TK 7.20',
    topic: 'tk07',
    title: 'Teljesítménytakarékos QAM jelek',
    statement: `Vizsgáljuk meg, nem lehetne-e a 16QAM jeleinek a teljesítményigényét csökkenteni, anélkül, hogy a jelpontok egymás közötti távolságát csökkentenők! Azt is szeretnénk, ha a döntési eljárás se bonyolódna túlságosan, meg akarjuk tartani azt a kényelmet, hogy négyzetrács esetén a két csatornában a döntések egymástól függetlenül hozhatók meg.`,
    source: 'Tankönyv 7. fejezet, 20. feladat · TMIT gyakorlatanyag P.6.4',
    start: `Egy pont teljesítményigénye az origótól mért távolság **négyzete**, $E=a^2+b^2$. A négy sarok a legdrágább.

- Ötlet: tegyük át a sarokpontot a rács következő szabad helyére, a tengely mellé, egy szinttel kijjebb (a szomszédtávolság ott is 2 marad).
- Számold ki a régi és az új hely $E$-jét 16 és 64 pontra is, és döntsd el, megéri-e.
- 64 pontnál számold ki az átlagot előtte és utána, és a nyereséget dB-ben.`,
    steps: [
      {
        id: 'e16_regi',
        prompt: '16-QAM: mekkora a $(3,3)$ sarokpont amplitúdónégyzete?',
        hints: ['$E=a^2+b^2$'],
        expected: { kind: 'number', value: 18, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4.243, unit: '' }, msg: 'Ez a távolság ($3\\sqrt2$). A teljesítmény a távolság **négyzete**.' },
        ],
        explain: '$E=3^2+3^2=18$',
      },
      {
        id: 'e16_uj',
        prompt: '16-QAM: mekkora az új hely, $(5,1)$ amplitúdónégyzete?',
        hints: ['$5^2+1^2$'],
        expected: { kind: 'number', value: 26, unit: '', tol: 0.001 },
        explain: '$E=5^2+1^2=26>18$: 16 pontnál az áthelyezés **rontana**.',
      },
      {
        id: 'e64_regi',
        prompt: '64-QAM: mekkora a $(7,7)$ sarokpont amplitúdónégyzete?',
        hints: ['$7^2+7^2$'],
        expected: { kind: 'number', value: 98, unit: '', tol: 0.001 },
        explain: '$E=7^2+7^2=98$',
      },
      {
        id: 'e64_uj',
        prompt: '64-QAM: mekkora az új hely, $(9,1)$ amplitúdónégyzete?',
        hints: ['$9^2+1^2$'],
        expected: { kind: 'number', value: 82, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Négyzetre kell emelni a koordinátákat: $9^2+1^2$.' },
        ],
        explain: '$E=9^2+1^2=82<98$: 64 pontnál az áthelyezés **megéri**.',
      },
      {
        id: 'megeri',
        prompt: 'Melyik konstellációnál éri meg a sarokpontok áthelyezése?',
        hints: ['Vesd össze: 16 pont $18\\to26$, 64 pont $98\\to82$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Csak a 64-QAM-nél', correct: true },
            { text: 'Csak a 16-QAM-nél', why: '16 pontnál a sarok $E=18$, az új hely $E=26$: drágább lenne.' },
            { text: 'Mindkettőnél', why: '16 pontnál $18\\to26$, ez növeli a teljesítményt.' },
            { text: 'Egyiknél sem', why: '64 pontnál $98\\to82$, ez csökkenti a teljesítményt.' },
          ],
        },
        explain: 'Kis konstellációnál a tengely melletti új hely messzebb van, mint a sarok. Nagyobb rácsnál a sarok már aránytalanul messze van, ott megéri kerekíteni.',
      },
      {
        id: 'atlag64',
        prompt: 'Mekkora a négyzetes 64-QAM átlagos amplitúdónégyzete, $\\bar E$?',
        hints: [
          'Tengelyenként a szintek négyzeteinek átlaga: $(1+9+25+49)/4$; a két tengely összeadódik.',
          '$\\bar E=2\\cdot21$',
        ],
        expected: { kind: 'number', value: 42, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 21, unit: '' }, msg: 'Ez csak az egyik tengely átlaga. $E=a^2+b^2$, a két tengely összeadódik.' },
        ],
        explain: `**Képlet:** $\\bar E=2\\cdot\\overline{a^2}$

**Behelyettesítés:** $\\overline{a^2}\\mapsto(1+9+25+49)/4=21$

**Számolva:** $\\bar E=42$`,
      },
      {
        id: 'atlag_uj',
        prompt: 'Mekkora az átlag a négy sarok áthelyezése után?',
        hints: ['Négy pont, mindegyik $98-82=16$-tal olcsóbb, 64 pontra átlagolva.', '$42-4\\cdot16/64$'],
        expected: { kind: 'number', value: 41, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 41.75, unit: '' }, msg: 'Csak egy sarkot vettél figyelembe. Mind a **négy** sarok áthelyeződik.' },
          { when: { kind: 'number', value: 26, unit: '' }, msg: 'Nem a pontok számával kell osztani a különbséget a négy pontra, hanem az átlagból a $4\\cdot16/64$-et levonni.' },
        ],
        explain: `**Képlet:** $\\bar E'=\\bar E-\\dfrac{4(E_\\mathrm{sarok}-E_\\mathrm{új})}{M}$

**Behelyettesítés:** $\\bar E\\mapsto42$, $E_\\mathrm{sarok}-E_\\mathrm{új}\\mapsto16$, $M\\mapsto64$

**Számolva:** $\\bar E'=42-1=41$`,
      },
      {
        id: 'nyereseg',
        prompt: 'Hány dB a teljesítménynyereség?',
        placeholder: 'dB',
        hints: ['Teljesítményarány → $10\\lg$.', '$10\\lg(42/41)$'],
        expected: { kind: 'number', value: 0.105, unit: 'dB', tol: 0.05 },
        mistakes: [
          { when: { kind: 'number', value: 0.21, unit: 'dB' }, msg: 'Az amplitúdónégyzet már teljesítmény: $10\\lg$ kell, nem $20\\lg$.' },
        ],
        explain: `**Képlet:** $G=10\\lg\\dfrac{\\bar E}{\\bar E'}$

**Behelyettesítés:** $\\bar E\\mapsto42$, $\\bar E'\\mapsto41$

**Számolva:** $G\\approx0{,}10\\ \\mathrm{dB}$: csekély nyereség.`,
      },
      {
        id: 'kor',
        prompt: 'Kiegészítés: sok pontnál a legjobb alak a kör. Azonos területen a kör és a négyzet átlagos $E$-jének aránya $3/\\pi$. Hány dB ez a legnagyobb megtakarítás?',
        placeholder: 'dB',
        hints: ['$\\bar E_\\circ/\\bar E_\\square=3/\\pi\\approx0{,}955$', '$10\\lg(\\pi/3)$'],
        expected: { kind: 'number', value: 0.2, unit: 'dB', tol: 0.03 },
        mistakes: [
          { when: { kind: 'number', value: 0.4, unit: 'dB' }, msg: 'Teljesítményarány: $10\\lg$, nem $20\\lg$.' },
          { when: { kind: 'number', value: 4.5, unit: 'dB' }, msg: 'A 4,5% a megtakarítás **százalékban**, nem dB-ben. dB-ben: $10\\lg(\\pi/3)$.' },
        ],
        explain: `**Képlet:** $G_{\\max}=10\\lg\\dfrac{\\bar E_\\square}{\\bar E_\\circ}=10\\lg\\dfrac\\pi3$

**Számolva:** $G_{\\max}\\approx0{,}20\\ \\mathrm{dB}$ (4,5%). Ennyinél többet alakformálással nem lehet nyerni.`,
      },
    ],
    summary: `| | sarok $E$ | új hely $E$ | megéri? |
|---|---|---|---|
| 16-QAM | $(3,3)$: 18 | $(5,1)$: 26 | nem |
| 64-QAM | $(7,7)$: 98 | $(9,1)$: 82 | igen |

64 pontnál $\\bar E$: $42\\to41$ (≈0,1 dB); a kör alakú határeset legfeljebb ≈0,2 dB. A két csatorna döntése egy 8-as külső küszöbbel független marad. **Csapda:** a teljesítmény a távolság **négyzete**, és dB-hez $10\\lg$.`,
  },
]
