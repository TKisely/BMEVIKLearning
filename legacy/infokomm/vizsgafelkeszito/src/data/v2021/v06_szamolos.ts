import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2021/fejezetek/f06_szamolos.tex (számok: Vizsgak_2021/szamitas/f06_szamolos.py)

export const tasks: Task[] = [
  {
    id: 'v21_K04',
    exam: '2021/K04',
    topic: 'v21_szamolos',
    title: 'Két koszinusz összegének csúcs- és effektív értéke',
    statement: `Adott az $s(t)=\\cos(\\pi f_0t)+\\cos(3\\pi f_0t)$ jel, ahol $f_0>0$ adott frekvencia; a jel dimenzió nélküli (például egy voltban mért feszültség számértéke).

- a) Mekkora a jel csúcsértéke, azaz $|s(t)|$ legnagyobb értéke? Indokolja, miért nem lehet ennél nagyobb, és adjon meg egy időpontot, amelyben a jel el is éri!
- b) Mekkora a jel effektív értéke, azaz $s^2(t)$ egy teljes közös periódusra vett átlagának négyzetgyöke? Indokolja, miért a két összetevő teljesítménye (négyzetes közepe) adódik össze!

**Eltérés az eredeti (2021-es) szövegtől:**
- „csúcsértéke?”: kétértelmű volt (legnagyobb pillanatérték 2, vagy csúcstól csúcsig 4). Pontosítva: $|s(t)|$ legnagyobb értéke, ahogy a tárgy a csúcsértéket (csúcstényezőt) használja.
- „effektív értéke?”: az átlagolás ideje hiányzott. Pontosítva: egy teljes közös periódus ($2/f_0$).
- A $\\pi f_0t$-ből hiányzik a szokásos 2-es szorzó (az összetevők $f_0/2$ és $3f_0/2$ frekvenciájúak). Lehet elírás, de az eredményt nem befolyásolja, ezért maradt.
- A mértékegység hiányzott; pontosítva: dimenzió nélküli. A végeredmény nem változott (2 és 1).`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K04), pontosítva',
    start: `Írd át a két tagot $\\cos(2\\pi ft)$ alakra: $\\cos(\\pi f_0t)$ frekvenciája $f_0/2$, $\\cos(3\\pi f_0t)$-é $3f_0/2$. Mindkettő 1 amplitúdójú és nulla fázisú.

- a) A csúcsérték legfeljebb az amplitúdók összege; nézd meg, van-e olyan pillanat, amikor mindkét tag egyszerre maximális.
- b) Különböző frekvenciájú szinuszos jelek **teljesítménye** (négyzetes közepe) adódik össze, nem az effektív értékük.`,
    steps: [
      {
        id: 'smax',
        prompt: 'a) Mekkora a jel csúcsértéke?',
        hints: [
          'Egy koszinusz legfeljebb 1. Mikor 1 mindkét tag egyszerre?',
          'Nézd meg $t=0$-ban: $s(0)=\\cos0+\\cos0$.',
        ],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'Ez egyetlen tag csúcsértéke (vagy a b) effektív érték). Az összeg csúcsa nagyobb: $t=0$-ban mindkét tag 1.' },
          { when: { kind: 'number', value: 1.414, unit: '' }, msg: 'Ez $\\sqrt2$, a két effektív érték összege vagy egy szinusz csúcstényezője. A csúcsérték a jel legnagyobb pillanatértéke: $s(0)=2$.' },
        ],
        explain: `**Képlet:** $s_{\\max}=A_1+A_2$, mert $t=0$-ban mindkét tag egyszerre maximális

**Behelyettesítés:** $A_1\\mapsto1$, $A_2\\mapsto1$

**Számolva:** $s_{\\max}=s(0)=1+1=2$

$t=1/f_0$-nál pedig $\\cos\\pi+\\cos3\\pi=-2$, tehát a jel $-2$ és $+2$ között változik.`,
      },
      {
        id: 'miert_a',
        prompt: 'a) Miért éri el a jel az $A_1+A_2=2$ felső korlátot?',
        hints: ['A felső korlátot csak akkor éri el az összeg, ha a két tag ugyanabban a pillanatban maximális.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mert $t=0$-ban mindkét koszinusz egyszerre 1 (azonos, nulla fázis)', correct: true },
            { text: 'Mert a $3f_0/2$ frekvencia egész számú többszöröse az $f_0/2$-nek', why: 'Ettől periodikus az összeg (közös periódus $2/f_0$), de a csúcshoz az kell, hogy a maximumok egybeessenek; eltolt fázisnál a csúcs 2-nél kisebb lenne.' },
            { text: 'Mert a csúcsértékek mindig összeadódnak', why: 'Nem mindig: pl. $\\cos x+\\sin3x$ csúcsa 2-nél kisebb, mert a maximumok nem esnek egybe.' },
            { text: 'Mert az effektív érték $\\sqrt2$-szerese', why: 'A $\\sqrt2$-es szorzó csak egyetlen szinuszra igaz. Itt az effektív érték 1, a csúcs 2: a csúcstényező 2.' },
          ],
        },
        explain: 'Az összeg legfeljebb $1+1=2$ lehet, és $t=0$-ban el is éri, mert mindkét tag nulla fázisú koszinusz.',
      },
      {
        id: 'ortog',
        prompt: 'b) Mi adódik össze a két tagból az effektív érték számításakor?',
        hints: ['A két frekvencia ($f_0/2$ és $3f_0/2$) különböző. Mennyi a szorzatuk átlaga egy közös periódusra?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A teljesítmények (négyzetes közepek), mert a frekvenciák eltérnek', correct: true },
            { text: 'Az effektív értékek, $0{,}707+0{,}707$', why: 'Ez csak azonos frekvenciájú, azonos fázisú jelekre igaz. Különböző frekvenciáknál $\\overline{s^2}$-ben a keresztszorzat átlaga 0, a négyzetes közepek adódnak össze.' },
            { text: 'A csúcsértékek, $1+1$, és ezt osztjuk $\\sqrt2$-vel', why: 'A $/\\sqrt2$ csak egyetlen szinuszra érvényes. Két különböző frekvenciájú tag összege nem szinusz.' },
            { text: 'Semmi: az effektív érték a nagyobb tagé', why: 'Mindkét tag hozzájárul a teljesítményhez; a nagyobbik kiválasztása a csúcsértékes becslések hibája lenne.' },
          ],
        },
        explain: '$s^2$ átlagában a $2\\cos(\\pi f_0t)\\cos(3\\pi f_0t)$ keresztszorzat átlaga egy közös periódusra ($2/f_0$) nulla, mert a frekvenciák különböznek (ortogonálisak). Így $\\overline{s^2}=\\tfrac{A_1^2}2+\\tfrac{A_2^2}2$.',
      },
      {
        id: 'seff',
        prompt: 'b) Mekkora a jel effektív értéke?',
        hints: [
          'Egy $A$ amplitúdójú koszinusz négyzetes közepe $A^2/2$.',
          '$S_\\mathrm{eff}=\\sqrt{\\dfrac{A_1^2}2+\\dfrac{A_2^2}2}$',
        ],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 1.414, unit: '' }, msg: 'Az effektív értékeket adtad össze ($0{,}707+0{,}707$). Különböző frekvenciáknál a teljesítmények adódnak össze: $\\sqrt{0{,}5+0{,}5}$.' },
          { when: { kind: 'number', value: 0.707, unit: '' }, msg: 'Ez egyetlen tag effektív értéke. A másik tag teljesítménye is hozzájön.' },
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez egyetlen tag négyzetes közepe ($A^2/2$). Össze kell adni a kettőt, és gyököt vonni.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Ez a csúcsérték. Az effektív érték a négyzetes közép gyöke.' },
        ],
        explain: `**Képlet:** $S_\\mathrm{eff}=\\sqrt{\\dfrac{A_1^2}2+\\dfrac{A_2^2}2}$

**Behelyettesítés:** $A_1\\mapsto1$, $A_2\\mapsto1$

**Számolva:** $S_\\mathrm{eff}=\\sqrt{0{,}5+0{,}5}=1$

A csúcstényező így $2/1=2$, nagyobb, mint egyetlen szinuszé ($\\sqrt2$).`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) csúcsérték | $s_{\\max}=2$ ($t=0$-ban mindkét tag 1) |
| b) effektív érték | $S_\\mathrm{eff}=\\sqrt{1/2+1/2}=1$ |

**Csapda:** az effektív értékek nem adódnak össze ($1{,}414$ hibás); különböző frekvenciáknál a teljesítmények adódnak. A képen látható hallgatói megoldás (2 és 1) helyes.`,
  },
  {
    id: 'v21_K15',
    exam: '2021/K15',
    topic: 'v21_szamolos',
    title: 'Vállalati telefonközpont méretezése (Erlang-B)',
    statement: `Egy vállalatnál felkértek minket a távközlési infrastruktúra megtervezésére. A forgalmas órában a külső ügyfelektől átlagosan percenként 7 hívás érkezik a munkatársakhoz (véletlenszerű, Poisson-folyamatú beérkezés), a hívások átlagos tartási ideje 3 perc. A rendszer veszteséges: ha minden kiszolgáló (vonal) foglalt, az újonnan érkező hívás elvész (Erlang-B modell).

- a) Mekkora a felajánlott forgalom erlangban?
- b) Legalább hány kiszolgálót kell telepíteni, hogy a torlódás (blokkolás) valószínűsége ne haladja meg az 1 %-ot?

Az Erlang-B táblázat részlete (1 %-os torlódás): $N$ kiszolgáló legfeljebb $A_{\\max}(N)$ felajánlott forgalmat bonyolít le 1 %-os torlódással.

| $N$ | 28 | 29 | 30 | 31 | 32 |
|---|---|---|---|---|---|
| $A_{\\max}(N)$ [Erl] | 18,64 | 19,49 | 20,34 | 21,19 | 22,05 |

Az eredeti feladathoz mellékelt Erlang-B diagram (tengelyskálája olvashatatlan, csak tájékoztató):

![Erlang-B diagram a feladatból (forgalom a kiszolgálók számának függvényében, 2 %, 1 %, 0,1 %, 0,05 %, 0,01 % torlódásra)](/v2021/K15.png)

**Eltérés az eredeti (2021-es) szövegtől:**
- A b)-hez az egyetlen adat a diagram volt, de a forgalomtengely számai olvashatatlanok. A görbék alapján a tengely kb. 0–30 Erl, 1 Erl-es rácsokkal; a döntéshez viszont 0,2 Erl pontosság kellene ($A_{\\max}(30)=20{,}34$, $A_{\\max}(31)=21{,}19$ Erl, a forgalom 21 Erl). Pontosítva: a feladat megadja az 1 %-os táblázatsort (Erlang-B rekurzióval számolva), a diagram tájékoztatásul marad.
- A modell nem volt kimondva. Pontosítva: veszteséges rendszer, Poisson-beérkezés, Erlang-B.
- „percenként hét hívást kapnak”: pontosítva átlagosan, a forgalmas órában; „kiszolgáló egység”: pontosítva „legalább hány kiszolgáló”, mert a legkisebb megfelelő szám a kérdés.
- A végeredmény nem változott (21 Erl, 31 kiszolgáló).`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K15), pontosítva',
    start: `- a) A felajánlott forgalom a hívásintenzitás és az átlagos tartási idő szorzata. Figyelj, hogy azonos időegységben legyenek (itt mindkettő perc).
- b) A torlódott hívás elvész, ezért **Erlang-B** modell. Keresd a táblázatban azt a **legkisebb** $N$-et, amelyre $A_{\\max}(N)\\ge A$, azaz $B(N,A)\\le1\\,\\%$. Ellenőrzésként a rekurzió: $B(0)=1$, $B(N)=\\dfrac{A\\,B(N-1)}{N+A\\,B(N-1)}$.`,
    steps: [
      {
        id: 'A',
        prompt: 'a) Mekkora a felajánlott forgalom?',
        placeholder: 'Erl',
        hints: ['$A=\\lambda h$', '$\\lambda=7$ hívás/perc, $h=3$ perc'],
        expected: { kind: 'number', value: 21, unit: 'Erl', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2.3333, unit: 'Erl' }, msg: 'Osztottál: $7/3$. A forgalom szorzat: $A=\\lambda h$.' },
          { when: { kind: 'number', value: 1260, unit: 'Erl' }, msg: 'Keverted az időegységeket: $420$ hívás/óra és $3$ perc. Órában a tartási idő $0{,}05$ óra, vagy maradj percben: $7\\cdot3$.' },
        ],
        explain: `**Képlet:** $A=\\lambda h$

**Behelyettesítés:** $\\lambda\\mapsto7$ hívás/perc, $h\\mapsto3$ perc

**Számolva:** $A=7\\cdot3=21\\ \\mathrm{Erl}$

Átlagosan 21 hívás van egyszerre folyamatban.`,
      },
      {
        id: 'modell',
        prompt: 'b) Melyik modellel méretezünk?',
        hints: ['Mi történik azzal a hívással, amely minden vonalat foglaltnak talál?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Erlang-B (veszteséges rendszer, a torlódott hívás elvész)', correct: true },
            { text: 'Erlang-C (várakozásos rendszer, a hívás sorba áll)', why: 'Itt a kérdés a torlódás (elvesző hívás) valószínűsége, nincs várakozási sor; az Erlang-C a várakozás valószínűségét adja.' },
            { text: 'Engset-modell (véges számú hívó forrás)', why: 'A külső ügyfelek száma nagy, a hívások Poisson-folyamatként érkeznek; véges forrásszám nincs megadva.' },
            { text: 'Egyszerű arány: $N=A/0{,}99$', why: 'A torlódás nem lineáris a forgalommal; a valószínűséget az Erlang-B képlet adja.' },
          ],
        },
        explain: 'Veszteséges rendszer: ha mind az $N$ vonal foglalt, az új hívás elvész. A torlódás valószínűsége $B(N,A)$, az Erlang-B képlet (vagy annak rekurziója).',
      },
      {
        id: 'B31',
        prompt: 'b) A rekurzióval $B(30;\\,21\\ \\mathrm{Erl})=1{,}359\\,\\%$. Mennyi $B(31;\\,21\\ \\mathrm{Erl})$?',
        placeholder: '%',
        hints: [
          '$B(N)=\\dfrac{A\\,B(N-1)}{N+A\\,B(N-1)}$',
          '$A\\,B(30)=21\\cdot0{,}01359=0{,}2855$',
        ],
        expected: { kind: 'number', value: 0.912, unit: '%', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.359, unit: '%' }, msg: 'Ez $B(30)$, a kiinduló érték. Most egy lépést kell tenni a rekurzióval $N=31$-re.' },
          { when: { kind: 'number', value: 0.921, unit: '%' }, msg: 'A nevezőből kimaradt az $A\\,B(30)$ tag: $\\dfrac{0{,}2855}{31+0{,}2855}$, nem $\\dfrac{0{,}2855}{31}$.' },
        ],
        explain: `**Képlet:** $B(N)=\\dfrac{A\\,B(N-1)}{N+A\\,B(N-1)}$

**Behelyettesítés:** $A\\mapsto21$ Erl, $B(30)\\mapsto0{,}01359$, $N\\mapsto31$

**Számolva:** $B(31)=\\dfrac{0{,}2855}{31{,}2855}=0{,}00912=0{,}91\\,\\%$

| $N$ | $B(N;\\,21\\ \\mathrm{Erl})$ | $\\le1\\,\\%$? |
|---|---|---|
| 29 | 1,97 % | nem |
| 30 | 1,36 % | nem |
| 31 | 0,91 % | igen |
| 32 | 0,60 % | igen |`,
      },
      {
        id: 'N',
        prompt: 'b) Hány kiszolgáló kell, hogy a torlódás legfeljebb 1 % legyen?',
        placeholder: 'db',
        hints: ['A legkisebb $N$ kell, amelyre $A_{\\max}(N)\\ge21$ Erl (azaz $B(N)\\le1\\,\\%$).', '$A_{\\max}(30)=20{,}34$ Erl, $A_{\\max}(31)=21{,}19$ Erl; rekurzióval $B(30)=1{,}36\\,\\%$, $B(31)=0{,}91\\,\\%$'],
        expected: { kind: 'number', value: 31, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: '' }, msg: '$B(30)=1{,}36\\,\\%>1\\,\\%$: 30 vonal kevés. 1 %-os táblában 30 vonal csak 20,34 Erl-t visz el.' },
          { when: { kind: 'number', value: 21, unit: '' }, msg: 'Annyi vonal, ahány Erlang a forgalom, nagyon sok torlódást adna (kb. 16 %). A torlódás miatt jóval több vonal kell.' },
          { when: { kind: 'number', value: 32, unit: '' }, msg: '32 vonallal is teljesül a feltétel, de nem ez a legkisebb: már $B(31)=0{,}91\\,\\%\\le1\\,\\%$.' },
        ],
        explain: `**Képlet:** $N=\\min\\{N:\\ A_{\\max}(N)\\ge A\\}$

**Behelyettesítés:** $A\\mapsto21$ Erl, $A_{\\max}(30)\\mapsto20{,}34$ Erl, $A_{\\max}(31)\\mapsto21{,}19$ Erl

**Számolva:** $20{,}34<21\\le21{,}19$ → $N=31$

Rekurzióval ugyanez: $B(30)=1{,}36\\,\\%>1\\,\\%$, $B(31)=0{,}91\\,\\%\\le1\\,\\%$. A hallgató válasza (31) helyes; hogy a diagramról valóban le tudta-e olvasni, nem ellenőrizhető.`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) felajánlott forgalom | $A=7\\cdot3=21$ Erl |
| b) kiszolgálók | $N=31$ ($B(31)=0{,}91\\,\\%$, $B(30)=1{,}36\\,\\%$) |

**Csapdák:** a forgalom szorzat ($\\lambda h$), azonos időegységgel; a feltételt teljesítő **legkisebb** $N$ kell, és 30 vonal még kevés. A képen látható hallgatói megoldás (21 Erl, 31 kiszolgáló) helyes.`,
  },
  {
    id: 'v21_K34',
    exam: '2021/K34',
    topic: 'v21_szamolos',
    title: 'Hangnyomásszint az anyaméhben és a hangsugárzó',
    statement: `Újdonsült szülők gyakran próbálnak teljes csendet teremteni az újszülött körül, pedig a magzat az anyaméhben is hall. Különböző kutatások szerint az anyaméhben átlagosan kb. $L=85$ dB hangnyomásszint van jelen (a leghangosabb az anya periodikus szívverése).

- a) Mekkora az ennek megfelelő átlagos hangintenzitás? Számoljon a tárgyban használt $L=10\\lg(I/I_0)$ összefüggéssel, $I_0=10^{-12}\\ \\mathrm{W/m^2}$ vonatkoztatási intenzitással (vagyis úgy, mintha a hang levegőben terjedne).
- b) A szülő komfortzajként a TOOL zenekar „The Pot” című számát játssza le egy hangsugárzón. A hangsugárzót tekintse szabad térben (visszaverődések nélkül) elhelyezett, minden irányba egyformán sugárzó pontforrásnak. A gyermek a hangsugárzótól 10 m-re van, és az „élmény” akkor megszokott neki, ha a helyén a zene átlagos hangnyomásszintje ugyanannyi, mint az anyaméhben (85 dB). Mekkora átlagos hangnyomásszintet mér a mérőmikrofon a hangsugárzótól 1 m-re?
- c) Ugyanezen a hangsugárzón fehérzajt játszik le. A hangsugárzó frekvenciamenete a hallható tartományban egyenletes, a zaj szintje közepes (jól hallható, de nem bántó). Egy ép hallású felnőtt hallgató a zaj spektrumának mely frekvenciatartományát hallja a leghangosabbnak, és miért? A hallójárat hossza kb. 2,5 cm, a hangsebesség 343 m/s.

**Eltérés az eredeti (2021-es) szövegtől:**
- a) Az anyaméhben a hang folyadékban terjed; azonos hangnyomáshoz ott sokkal kisebb intenzitás tartozik ($I=p^2/(\\rho c)$, a víz $\\rho c\\approx1{,}5\\cdot10^6$ Pa·s/m, kb. 3700-szorosa a levegőének; 85 dB-hez vízben kb. $8{,}4\\cdot10^{-8}\\ \\mathrm{W/m^2}$ jönne ki). Az eredeti ezt nem kezelte. Pontosítva: a tárgy levegőre érvényes $L=10\\lg(I/I_0)$ összefüggésével számolunk. (A folyadékos megjegyzés a tárgy anyagán túli kiegészítés.)
- b) „megszokott az élmény”: kétértelmű volt (azonos szint, hangosság vagy intenzitás?). Pontosítva: a gyermek helyén 85 dB átlagos hangnyomásszint. A terjedési feltétel hiányzott (szobában a visszaverődés miatt lassabban csökken a szint); pontosítva: pontforrás, szabad tér.
- c) Nem volt megadva, ki hallgatja (a csecsemő hallójárata rövidebb), milyen a hangsugárzó frekvenciamenete és mekkora a szint. Pontosítva: felnőtt hallgató, egyenletes frekvenciamenet, közepes szint, a tárgy értékei ($l=2{,}5$ cm, $c=343$ m/s).
- Az a) és b) eredmény nem változott ($3{,}16\\cdot10^{-4}\\ \\mathrm{W/m^2}$, 105 dB). A c) a tárgy anyagához igazítva: 3–4 kHz és 3400 Hz ($c=340$) helyett 3–5 kHz és 3430 Hz ($c=343$).`,
    source: '2021-es Moodle-vizsga (Forrasok/Regi_vizsgak_kepek, K34), pontosítva',
    start: `- a) A decibeles definíció megfordítása: $L=10\\lg(I/I_0)$, $I_0=10^{-12}\\ \\mathrm{W/m^2}$.
- b) Pontforrás szabad térben: az intenzitás $1/r^2$-tel, a hangnyomás $1/r$-rel csökken, ezért a szint $20\\lg(r_2/r_1)$ dB-lel változik. A gyermeknél (10 m) kell 85 dB; a mikrofon közelebb van, ott több lesz.
- c) A fehérzaj fizikai szintje minden frekvencián azonos, a fül érzékenysége nem: gondolj az azonos hangosságú görbékre (Fletcher és Munson).`,
    steps: [
      {
        id: 'I',
        prompt: 'a) Mekkora az átlagos hangintenzitás az anyaméhben?',
        placeholder: 'W/m2',
        hints: [
          '$L=10\\lg\\dfrac{I}{I_0}$-ból $I=I_0\\cdot10^{L/10}$.',
          '$I=10^{-12}\\cdot10^{8{,}5}\\ \\mathrm{W/m^2}$',
        ],
        expected: { kind: 'number', value: 3.162e-4, unit: 'W/m2', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.778e-8, unit: 'W/m2' }, msg: '$L/20$-szal számoltál; az a hangnyomásra való ($p=p_0\\cdot10^{L/20}$). Intenzitásnál $I=I_0\\cdot10^{L/10}$.' },
          { when: { kind: 'number', value: 8.5e-12, unit: 'W/m2' }, msg: 'A decibel logaritmikus: $I=I_0\\cdot10^{85/10}$, nem $I_0\\cdot85/10$.' },
        ],
        explain: `**Képlet:** $I=I_0\\cdot10^{L/10}$

**Behelyettesítés:** $I_0\\mapsto10^{-12}\\ \\mathrm{W/m^2}$, $L\\mapsto85$ dB

**Számolva:** $I=10^{-12}\\cdot10^{8{,}5}=3{,}16\\cdot10^{-4}\\ \\mathrm{W/m^2}$

Ennyi intenzitás tartozna a 85 dB-hez levegőben; a magzatvízben ugyanehhez a hangnyomáshoz sokkal kisebb.`,
      },
      {
        id: 'torveny',
        prompt: 'b) Hogyan változik a hangnyomásszint a távolsággal pontforrásnál, szabad térben?',
        hints: ['Az intenzitás a gömbfelületen oszlik el: $I\\sim1/r^2$. A szint $10\\lg I$.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$L_1=L_2+20\\lg(r_2/r_1)$: tízszeres távolság 20 dB', correct: true },
            { text: '$L_1=L_2+10\\lg(r_2/r_1)$: tízszeres távolság 10 dB', why: 'Az intenzitás $1/r^2$-tel csökken, ezért $10\\lg(r_2/r_1)^2=20\\lg(r_2/r_1)$. A $10\\lg$ vonalforrásra (pl. forgalmas út) lenne igaz.' },
            { text: '$L_1=L_2-20\\lg(r_2/r_1)$: közelebb kisebb a szint', why: 'Fordított irány: a forráshoz közelebb ($r_1<r_2$) nagyobb a szint.' },
            { text: 'A szint nem függ a távolságtól, csak az intenzitás', why: 'A szint az intenzitás (hangnyomás) logaritmusa, tehát vele együtt változik.' },
          ],
        },
        explain: 'Pontforrásnál $I=P/(4\\pi r^2)$, a hangnyomás $p\\sim1/r$, ezért $L_1-L_2=20\\lg(r_2/r_1)$: távolság-tízszerezés 20 dB, felezés 6 dB.',
      },
      {
        id: 'L1',
        prompt: 'b) Hány dB-t mér a mikrofon 1 m-re a hangsugárzótól?',
        placeholder: 'dB',
        hints: ['A gyermeknél ($r_2=10$ m) 85 dB kell.', '$L_1=85+20\\lg\\dfrac{10}{1}$'],
        expected: { kind: 'number', value: 105, unit: 'dB', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 95, unit: 'dB' }, msg: '$10\\lg$-gal számoltál. Pontforrásnál a hangnyomás $1/r$-rel csökken, ezért $20\\lg(10/1)=20$ dB a különbség.' },
          { when: { kind: 'number', value: 65, unit: 'dB' }, msg: 'Fordított irány: a mikrofon közelebb van a hangsugárzóhoz, mint a gyermek, ott a szint **nagyobb**.' },
          { when: { kind: 'number', value: 85, unit: 'dB' }, msg: 'A 85 dB a gyermeknél (10 m) kell; 1 m-en, tízszer közelebb, 20 dB-lel több lesz.' },
        ],
        explain: `**Képlet:** $L_1=L_2+20\\lg\\dfrac{r_2}{r_1}$

**Behelyettesítés:** $L_2\\mapsto85$ dB, $r_2\\mapsto10$ m, $r_1\\mapsto1$ m

**Számolva:** $L_1=85+20\\lg10=85+20=105$ dB

1 m-en 105 dB-t mérünk: ez százszoros intenzitás ($3{,}16\\cdot10^{-2}\\ \\mathrm{W/m^2}$).`,
      },
      {
        id: 'frek',
        prompt: 'c) Melyik frekvenciatartományt halljuk a fehérzajból a leghangosabbnak?',
        hints: ['A fehérzaj teljesítménysűrűsége állandó. A fül érzékenysége hol a legnagyobb? (azonos hangosságú görbék minimuma)'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kb. 3–5 kHz-et, mert ott a legérzékenyebb a fül', correct: true },
            { text: 'Minden frekvenciát egyformán, mert a fehérzaj spektruma lapos', why: 'A fizikai szint egyforma, a hangosságérzet nem: az azonos hangosságú görbék frekvenciafüggők.' },
            { text: 'A mély hangokat (100 Hz alatt)', why: 'Mély frekvenciákon a fül kevésbé érzékeny: ugyanakkora szintű mély hang halkabbnak tűnik (a hallásküszöb ott jóval magasabb).' },
            { text: 'Kb. 1 kHz-et, mert ez a phon vonatkoztatási frekvenciája', why: 'Az 1 kHz csak a phon-skála definíciós pontja (ott phon = dB), nem a legérzékenyebb pont; az azonos hangosságú görbék minimuma 3–5 kHz között van.' },
          ],
        },
        explain: 'Az azonos hangosságú görbék (Fletcher és Munson) minimuma 3 és 5 kHz között van: ott a legkisebb a hallásküszöb, és ugyanakkora fizikai szint ott adja a legnagyobb hangosságérzetet. Fő oka a hallójárat rezonanciája (következő lépés).',
      },
      {
        id: 'rez',
        prompt: 'c) Miért? A hallójárat egyik végén zárt cső (negyedhullámú rezonátor). Mekkora a rezonanciafrekvenciája $l=2{,}5$ cm hosszal és $c=343$ m/s-mal?',
        placeholder: 'Hz',
        hints: ['Egyik végén zárt cső alaprezonanciája: a cső hossza a hullámhossz negyede.', '$f_\\mathrm{r}=\\dfrac{c}{4l}$'],
        expected: { kind: 'number', value: 3430, unit: 'Hz', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 6860, unit: 'Hz' }, msg: 'Ez a félhullámú ($c/2l$, mindkét végén nyitott vagy zárt cső) rezonancia. A hallójárat a dobhártyánál zárt: $c/(4l)$.' },
          { when: { kind: 'number', value: 13720, unit: 'Hz' }, msg: 'Ez $c/l$. Negyedhullámú rezonátornál $l=\\lambda/4$, tehát $f=c/(4l)$.' },
        ],
        explain: `**Képlet:** $f_\\mathrm{r}=\\dfrac{c}{4l}$

**Behelyettesítés:** $c\\mapsto343$ m/s, $l\\mapsto0{,}025$ m

**Számolva:** $f_\\mathrm{r}=\\dfrac{343}{4\\cdot0{,}025}=3430$ Hz $\\approx3{,}4$ kHz

A hallójárat a 3–5 kHz-es tartományt felerősíti a hangot, ezért ezt a sávot halljuk a fehérzajból a leghangosabbnak.`,
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) intenzitás | $I=10^{-12}\\cdot10^{8{,}5}\\approx3{,}16\\cdot10^{-4}\\ \\mathrm{W/m^2}$ (levegőre érvényes összefüggéssel) |
| b) 1 m-en | $L_1=85+20\\lg10=105$ dB |
| c) leghangosabb | kb. 3–5 kHz (hallójárat-rezonancia, $c/4l=343/0{,}1\\approx3{,}4$ kHz) |

**Csapdák:** távolságtörvényben $20\\lg$, nem $10\\lg$; a közelebbi ponton nagyobb a szint; a fehérzaj nem „egyformán hangos”, csak egyforma fizikai szintű.`,
  },
]
