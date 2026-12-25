import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f01_forgalom.tex (számok: szamitas/f01_forgalom.py)

export const tasks: Task[] = [
  // ==================================================================
  {
    id: 'e09_4',
    exam: '2009/4',
    topic: 'forgalom',
    title: 'Ügyfélszolgálat, Erlang-B (21 munkatárs, 0,1 %)',
    statement: `Öntől egy nagy közüzemi szolgáltató cég kér tanácsot. A cégnek 1 millió ügyfele van, akik ügyes-bajos dolgaikkal többek között a telefonos ügyfélszolgálathoz fordulhatnak. Az ügyfélszolgálaton jelenleg egyszerre 21 munkatárs dolgozik, így a beérkező, nem várakoztatott hívásokat a legforgalmasabb időszakban 0,1%-os blokkolási valószínűséggel tudják kielégíteni.

- a) Mekkora a hívásintenzitás a legforgalmasabb időszakban, ha a hívások átlagos tartási ideje ebben az időszakban 2,5 perc? (5 pont)
- b) Ha a teljes napra ekkora hívásintenzitást feltételezünk, akkor mennyi annak az időnek a várható értéke, ami egy ügyfél esetén két ügyfélszolgálati hívás között eltelik? (3 pont)
- c) Mekkora egy ügyfélszolgálatos munkatárs átlagos foglaltsága a legforgalmasabb időszakban? (3 pont)
- d) A szolgáltató cég fejlesztéseket hajt végre, mert ISO:9001-es minősítést szeretne szerezni. Első lépcsőben szeretnék a blokkolási valószínűséget 0,05%-ra csökkenteni. Hány újabb ügyfélszolgálatos munkatársra lesz szükség? (3 pont)
- e) Második lépésben – a d) pontban elért blokkolási valószínűség megtartásával – újabb szolgáltatásokat vezetnek be, ami miatt a hívásintenzitás várhatóan 20%-kal növekszik. Mekkora lesz így a munkatársak létszáma? (3 pont)
- f) Harmadszorra – az előző két pontban elért eredmények megtartása mellett – a cégvezetés úgy határoz, hogy a telefonálókkal rövid, 12 másodperces (automatikus) tájékoztatókat-reklámspotokat hallgattatnak meg, mielőtt az ügyfélszolgálatos munkatárshoz kapcsolnák őket. Hogyan változik a munkatársak létszáma? (3 pont)

A laphoz Erlang-B diagram tartozik (forgalom 0–18 Erl a kiszolgálók száma, 1–25 függvényében; görbék 5%, 2%, 1%, 0,1%, 0,05%, 0,01% blokkolásra). A diagram helyett a lépéseknél megkapod a szükséges táblázatsorokat.`,
    source: '2009.12.15. elővizsga, 4. feladat (VikWiki, szó szerint)',
    start: `Ez **veszteséges rendszer**: a munkatársak a kiszolgálók ($N$), a hívást nem várakoztatják, így az **Erlang-B** képlet köti össze a kiszolgálók számát ($N$), a forgalmat ($A$) és a blokkolást ($B$).

- a) Előbb a táblázatból (diagramról) kikeresed, mekkora $A$ adja 21 kiszolgálóval a 0,1%-ot, aztán $A=\\lambda h$-ból kijön $\\lambda$.
- b) A csúcsidei $\\lambda$-t egész napra (1440 percre) szorzod, és szétosztod az 1 millió ügyfél között.
- c) A foglaltság a **lebonyolított** forgalom egy munkatársra jutó része.
- d)–e) Méretezés: a legkisebb $N$, amelyre $B\\le0{,}05\\%$. Figyeld, hogy a kérdés az **újabb** vagy a **teljes** létszám.
- f) Gondold végig, kit foglal a 12 s-os tájékoztató.`,
    steps: [
      {
        id: 'modell',
        prompt: 'Melyik modell írja le az ügyfélszolgálatot?',
        hints: ['Mi történik azzal a hívással, amelyik csupa foglalt munkatársba ütközik? A feladat szerint „nem várakoztatott”.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Erlang-B: a foglaltba ütköző hívás elvész', correct: true },
            { text: 'Erlang-C: a foglaltba ütköző hívás sorban várakozik', why: 'A feladat kifejezetten „nem várakoztatott” hívásokról szól. Várakozás nélkül a blokkolt hívás elvész, ez az Erlang-B (veszteséges) modell.' },
            { text: 'Egyszerű arány: $A=N\\cdot B$', why: 'A blokkolás nem lineárisan függ a forgalomtól és a kiszolgálók számától; az $A$, $N$, $B$ kapcsolatát az Erlang-B képlet adja meg.' },
            { text: '$A=N$, mert mind a 21 munkatárs folyamatosan dolgozik', why: 'Ha a forgalom akkora volna, mint a kiszolgálók száma, a blokkolás óriási lenne (kb. 15%). 0,1%-hoz sok tartalék kell, ezért $A$ jóval kisebb $N$-nél.' },
          ],
        },
        explain: 'A hívó nem vár, ha minden munkatárs foglalt, a hívása elvész: ez az **Erlang-B** (veszteséges) modell, $B(A;N)$. Három mennyiség ($A$, $N$, $B$) közül kettőt ismerve a harmadik kikereshető a diagramról vagy táblázatból.',
      },
      {
        id: 'a_forgalom',
        prompt: `a) Mekkora az $A$ felajánlott forgalom, amelynél 21 munkatárssal a blokkolás éppen 0,1%? Használd az $N=21$-es táblázatsort:

- $B(10{,}0;21)=0{,}089\\%$
- $B(10{,}1;21)=0{,}099\\%$
- $B(10{,}2;21)=0{,}110\\%$`,
        hints: [
          'Azt az $A$-t keresd, ahol $B(A;21)$ éppen $0{,}100\\%$.',
          'A $0{,}1\\%$ a 10,1 és 10,2 Erl közé esik, sokkal közelebb a 10,1-hez. Lineárisan interpolálj: $10{,}1+0{,}1\\cdot\\frac{0{,}100-0{,}099}{0{,}110-0{,}099}$.',
        ],
        expected: { kind: 'number', value: 10.11, unit: 'Erl', tol: 0.012 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 21, unit: 'Erl' }, msg: 'A 21 a kiszolgálók száma ($N$), nem a forgalom. 21 Erl forgalom 21 kiszolgálón kb. 15%-os blokkolást adna; 0,1%-hoz jóval kisebb $A$ tartozik.' },
          { when: { kind: 'number', value: 0.021, unit: 'Erl' }, msg: 'Ez $N\\cdot B=21\\cdot0{,}001$. A forgalom nem így számolható: keresd ki a táblázatból, melyik $A$-nál lesz $B(A;21)=0{,}1\\%$.' },
        ],
        explain: `**Képlet:** $B(A;N)=B$, $A$ az Erlang-B diagramról (táblázatból)

**Behelyettesítés:** $N\\mapsto21$, $B\\mapsto0{,}1\\%=10^{-3}$

**Számolva:** $B(A;21)=10^{-3}\\ \\Rightarrow\\ A\\approx10{,}11\\ \\mathrm{Erl}$

Csúcsidőben kb. 10 munkatárs elfoglaltságának megfelelő forgalom érkezik (a diagramról kb. 10 Erl olvasható le, ez is elfogadható).`,
      },
      {
        id: 'a_lambda',
        prompt: 'a) Mekkora a hívásintenzitás $\\lambda$ a legforgalmasabb időszakban? Add meg hívás/órában!',
        hints: [
          'A forgalom definíciója: $A=\\lambda h$. Ebből $\\lambda$-t fejezd ki.',
          '$\\lambda=A/h=10{,}11\\ \\mathrm{Erl}/2{,}5\\ \\mathrm{perc}$, ez hívás/percben jön ki; utána szorozz 60-nal.',
        ],
        expected: { kind: 'number', value: 242.6, unit: 'hívás/óra', tol: 0.015 },
        placeholder: 'hívás/óra',
        mistakes: [
          { when: { kind: 'number', value: 4.043, unit: 'hívás/óra' }, msg: 'A 4,04 hívás/**perc**-ben van (mert $h$ percben volt). Vagy írd mögé, hogy 1/perc, vagy szorozd 60-nal az órához.' },
          { when: { kind: 'number', value: 25.27, unit: 'hívás/óra' }, msg: 'Ez $A\\cdot h=10{,}11\\cdot2{,}5$. Az $A=\\lambda h$-ból $\\lambda=A/h$: osztani kell a tartási idővel, nem szorozni.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac{A}{h}$

**Behelyettesítés:** $A\\mapsto10{,}11\\ \\mathrm{Erl}$, $h\\mapsto2{,}5\\ \\mathrm{perc}$

**Számolva:** $\\lambda=\\dfrac{10{,}11}{2{,}5}=4{,}04\\ \\mathrm{1/perc}=4{,}04\\cdot60\\approx243\\ \\mathrm{hívás/óra}$

A legforgalmasabb időszakban óránként kb. 243 hívás érkezik az ügyfélszolgálatra.`,
      },
      {
        id: 'b_nap',
        prompt: 'b) Hány hívás érkezik naponta, ha a csúcsidei intenzitás egész nap (24 órán át) érvényes?',
        hints: [
          'A napi hívásszám = intenzitás × a nap hossza, azonos időegységben.',
          '$n_\\mathrm{nap}=4{,}043\\ \\mathrm{1/perc}\\cdot1440\\ \\mathrm{perc}$ (vagy $242{,}6\\cdot24$).',
        ],
        expected: { kind: 'number', value: 5822, unit: 'hívás/nap', tol: 0.015 },
        placeholder: 'hívás/nap',
        mistakes: [
          { when: { kind: 'number', value: 97.03, unit: 'hívás/nap' }, msg: 'A percenkénti intenzitást (4,04) 24-gyel szoroztad. Egy napban 1440 **perc** van; a 24-gyel a hívás/**óra** értéket kell szorozni.' },
        ],
        explain: `**Képlet:** $n_\\mathrm{nap}=\\lambda\\,T_\\mathrm{nap}$

**Behelyettesítés:** $\\lambda\\mapsto4{,}043\\ \\mathrm{1/perc}$, $T_\\mathrm{nap}\\mapsto24\\cdot60=1440\\ \\mathrm{perc}$

**Számolva:** $n_\\mathrm{nap}=4{,}043\\cdot1440\\approx5823\\ \\mathrm{hívás/nap}$

Ennyi hívás oszlik meg az 1 millió ügyfél között.`,
      },
      {
        id: 'b_ido',
        prompt: 'b) Mennyi idő telik el átlagosan egy ügyfél két hívása között? (napban)',
        hints: [
          'Egy ügyfél hívásintenzitása a teljes intenzitás milliomod része; a két hívás közti átlagos idő ennek reciproka.',
          '$T=\\dfrac{M}{n_\\mathrm{nap}}=\\dfrac{10^6}{5823}\\ \\mathrm{nap}$',
        ],
        expected: { kind: 'number', value: 171.8, unit: 'nap', tol: 0.015 },
        placeholder: 'nap',
        mistakes: [
          { when: { kind: 'number', value: 0.0001718, unit: 'nap' }, msg: 'Ez $1/n_\\mathrm{nap}$: két tetszőleges hívás között eltelő idő az egész ügyfélszolgálaton. A kérdés **egy** ügyfélre vonatkozik, ezért még szorozni kell az ügyfélszámmal ($10^6$).' },
          { when: { kind: 'number', value: 5.64, unit: 'nap' }, msg: 'Ez hónapban lenne (≈ 5,6 hónap). A mező napot vár: $10^6/5823\\approx172$ nap.' },
        ],
        explain: `**Képlet:** $T=\\dfrac{M}{n_\\mathrm{nap}}$

**Behelyettesítés:** $M\\mapsto10^6$, $n_\\mathrm{nap}\\mapsto5823\\ \\mathrm{1/nap}$

**Számolva:** $T=\\dfrac{10^6}{5823}=171{,}7\\ \\mathrm{nap}\\approx5{,}6\\ \\mathrm{hónap}$

Egy ügyfél átlagosan kb. félévente hívná az ügyfélszolgálatot, ha egész nap csúcsidei forgalom volna.`,
      },
      {
        id: 'c_kepl',
        prompt: 'c) Melyik képlet adja egy munkatárs átlagos foglaltságát?',
        hints: ['A blokkolt hívás nem beszél senkivel. Mennyi forgalmat **visznek le** ténylegesen a munkatársak?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$\\rho=\\dfrac{A\\,(1-B)}{N}$', correct: true },
            { text: '$\\rho=\\dfrac{A}{N}$', why: 'Itt számszerűen majdnem ugyanaz, mert $B$ kicsi, de elvben a blokkolt hívás nem foglal munkatársat. Nagy blokkolásnál (pl. 2013/4) a különbség lényeges: a **lebonyolított** forgalmat, $A(1-B)$-t kell osztani.' },
            { text: '$\\rho=\\dfrac{N}{A}$', why: 'Fordítva osztottál: ez 2-nél is nagyobb lenne, foglaltság pedig legfeljebb 1 (100%) lehet.' },
            { text: '$\\rho=1-B$', why: 'Az $1-B$ annak a valószínűsége, hogy egy hívás nem ütközik foglaltságba, nem a munkatársak kihasználtsága.' },
          ],
        },
        explain: 'Az $A(1-B)$ lebonyolított forgalom az egyszerre foglalt munkatársak átlagos száma; ez oszlik meg a 21 munkatárs között: $\\rho=A(1-B)/N$.',
      },
      {
        id: 'c_rho',
        prompt: 'c) Mekkora egy munkatárs átlagos foglaltsága? (arányként vagy %-ban)',
        hints: [
          '$\\rho=A(1-B)/N$, a 0,1%-os blokkolással.',
          '$\\rho=\\dfrac{10{,}11\\cdot(1-0{,}001)}{21}$',
        ],
        expected: { kind: 'number', value: 0.481, unit: '', tol: 0.01 },
        placeholder: '% vagy arány',
        mistakes: [
          { when: { kind: 'number', value: 0.519, unit: '' }, msg: 'Ez $1-\\rho$, vagyis a **szabad** idő aránya. A foglaltság $A(1-B)/N\\approx0{,}48$.' },
          { when: { kind: 'number', value: 2.077, unit: '' }, msg: 'Ez $N/A$, fordítva osztottál. A foglaltság legfeljebb 1 (100%) lehet.' },
        ],
        explain: `**Képlet:** $\\rho=\\dfrac{A\\,(1-B)}{N}$

**Behelyettesítés:** $A\\mapsto10{,}11\\ \\mathrm{Erl}$, $B\\mapsto10^{-3}$, $N\\mapsto21$

**Számolva:** $\\rho=\\dfrac{10{,}11\\cdot0{,}999}{21}=\\dfrac{10{,}10}{21}=0{,}481\\approx48\\%$

Csúcsidőben is egy munkatárs az idő kevesebb mint felében beszél ügyféllel: ennyi tartalék kell a 0,1%-os blokkoláshoz.`,
      },
      {
        id: 'd_uj',
        prompt: `d) Hány **újabb** munkatárs kell, hogy a blokkolás legfeljebb 0,05% legyen? A forgalom változatlan ($A=10{,}11$ Erl):

- $B(10{,}11;21)=0{,}100\\%$
- $B(10{,}11;22)=0{,}046\\%$
- $B(10{,}11;23)=0{,}020\\%$`,
        hints: [
          'Keresd a **legkisebb** $N$-t, amelyre $B(10{,}11;N)\\le0{,}05\\%$.',
          'A 21 nem elég (0,100%), a 22 már igen (0,046%). Most vond ki a meglévő létszámot.',
        ],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.001 },
        placeholder: 'fő',
        mistakes: [
          { when: { kind: 'number', value: 22, unit: '' }, msg: 'A 22 a **teljes** létszám. A kérdés az újabb munkatársak száma: $22-21$.' },
          { when: { kind: 'number', value: 2, unit: '' }, msg: '23 fő is megfelelne, de már 22-nél $0{,}046\\%\\le0{,}05\\%$. A legkisebb elég létszámot keressük: $22-21=1$.' },
        ],
        explain: `**Képlet:** $B(A;N)\\le B_{\\max}$, a legkisebb ilyen $N$

**Behelyettesítés:** $A\\mapsto10{,}11\\ \\mathrm{Erl}$, $B_{\\max}\\mapsto5\\cdot10^{-4}$

**Számolva:** $B(10{,}11;21)=0{,}100\\%>0{,}05\\%$, $B(10{,}11;22)=0{,}046\\%\\le0{,}05\\%\\Rightarrow N=22$, tehát $22-21=1$ új munkatárs.

Egyetlen további munkatárs elég ahhoz, hogy a blokkolás a felére csökkenjen.`,
      },
      {
        id: 'e_forg',
        prompt: 'e) Mekkora lesz a felajánlott forgalom, ha a hívásintenzitás 20%-kal nő (a tartási idő marad)?',
        hints: ['$A=\\lambda h$: ha $\\lambda$ 1,2-szeres, $A$ is 1,2-szeres.', '$A\'=1{,}2\\cdot10{,}11$'],
        expected: { kind: 'number', value: 12.13, unit: 'Erl', tol: 0.012 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 2.022, unit: 'Erl' }, msg: 'Ez csak a **növekmény** ($0{,}2\\cdot10{,}11$). Az új forgalom a régi plusz a növekmény: $1{,}2\\cdot10{,}11$.' },
        ],
        explain: `**Képlet:** $A'=1{,}2\\,A$

**Behelyettesítés:** $A\\mapsto10{,}11\\ \\mathrm{Erl}$

**Számolva:** $A'=1{,}2\\cdot10{,}11=12{,}13\\ \\mathrm{Erl}$`,
      },
      {
        id: 'e_letszam',
        prompt: `e) Mekkora lesz a munkatársak (teljes) létszáma 0,05%-os blokkolás mellett, $A'=12{,}13$ Erl forgalomnál?

- $B(12{,}13;23)=0{,}177\\%$
- $B(12{,}13;24)=0{,}090\\%$
- $B(12{,}13;25)=0{,}043\\%$
- $B(12{,}13;26)=0{,}020\\%$`,
        hints: [
          'Ismét a legkisebb $N$ kell, amelyre $B\\le0{,}05\\%$.',
          'A 24-nél még 0,090% (túl sok), a 25-nél 0,043%.',
        ],
        expected: { kind: 'number', value: 25, unit: '', tol: 0.001 },
        placeholder: 'fő',
        mistakes: [
          { when: { kind: 'number', value: 24, unit: '' }, msg: '24 főnél a blokkolás 0,090%, ez nagyobb a megengedett 0,05%-nál. Eggyel több kell.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'A 3 a d) utáni 22 főhöz képesti **növekmény**. Az e) a teljes létszámot kérdezi: 25.' },
          { when: { kind: 'number', value: 27, unit: '' }, msg: 'A létszám nem arányos a forgalommal ($22\\cdot1{,}2=26{,}4\\to27$). A nagyobb rendszer jobban kihasználható; a táblázatból 25 fő is elég.' },
        ],
        explain: `**Képlet:** $B(A';N)\\le B_{\\max}$, a legkisebb ilyen $N$

**Behelyettesítés:** $A'\\mapsto12{,}13\\ \\mathrm{Erl}$, $B_{\\max}\\mapsto5\\cdot10^{-4}$

**Számolva:** $B(12{,}13;24)=0{,}090\\%>0{,}05\\%$, $B(12{,}13;25)=0{,}043\\%\\le0{,}05\\%\\Rightarrow N=25$

A 20%-os forgalomnövekedéshez csak 3 fővel (kb. 14%-kal) több munkatárs kell: a nagyobb rendszer jobban kihasznált.`,
      },
      {
        id: 'f_valtozas',
        prompt: 'f) Hogyan változik a munkatársak létszáma a 12 s-os automatikus tájékoztató miatt?',
        hints: ['Ki játssza le a tájékoztatót, és **mikor** kapcsolják a hívást a munkatárshoz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem változik (25 fő marad): a tájékoztató alatt a hívás még nem foglal munkatársat; csak a bejövő vonalak forgalma nő.', correct: true },
            { text: 'Nő, mert a tartási idő 150 s helyett 162 s lesz, így a forgalom 8%-kal nagyobb.', why: 'Ez a tipikus csapda. A 12 s a **vonalat** és az automatát foglalja, a munkatársat nem: hozzá ugyanannyi hívás érkezik ugyanakkora (2,5 perces) tartási idővel.' },
            { text: 'Csökken, mert a tájékoztató sok kérdést megválaszol.', why: 'A feladat erről nem mond semmit; a hívásintenzitás és a munkatársnál töltött idő változatlan.' },
            { text: 'Nem változik, és semmilyen más erőforrásra sem kell nagyobb kapacitás.', why: 'A létszám valóban marad, de a bejövő vonalakat hívásonként 12 s-mal tovább foglalja a hívás, ott 8%-kal nagyobb forgalom lesz.' },
          ],
        },
        explain: 'A tájékoztatót automata játssza le, **mielőtt** a hívást munkatárshoz kapcsolják. A munkatárs felé menő forgalom ($\\lambda$ és $h=2{,}5$ perc) nem változik, így a létszám marad 25. Csak a bejövő vonalakat foglalja a hívás tovább ($162/150$, azaz 8%-kal nagyobb vonalforgalom, kb. 13,1 Erl).',
      },
    ],
    summary: `| | eredmény |
|---|---|
| a) | $A\\approx10{,}11$ Erl, $\\lambda\\approx4{,}04$ hívás/perc $\\approx243$ hívás/óra |
| b) | $\\approx5823$ hívás/nap, egy ügyfélnél $\\approx172$ nap ($\\approx5{,}6$ hónap) |
| c) | $\\rho=A(1-B)/N\\approx48\\%$ |
| d) | 1 új munkatárs (22 fő, $B=0{,}046\\%$) |
| e) | 25 fő ($A'=12{,}13$ Erl, $B=0{,}043\\%$) |
| f) | nem változik (25 fő); csak a vonalak forgalma nő 8%-kal (13,1 Erl) |

**Csapdák:** d)-ben az **újabb** munkatársak száma (1) a kérdés, e)-ben a **teljes** létszám (25). f)-ben a 12 s-ot nem kell a munkatárs tartási idejéhez adni.`,
  },
  // ==================================================================
  {
    id: 'e13_4',
    exam: '2013/4',
    topic: 'forgalom',
    title: 'Üzlet mint veszteséges rendszer (kiszolgálási idő)',
    statement: `Egy üzletbe egymás után érkező vásárlók érkezése közötti átlagos idő 10 perc. Az üzletben 4 vásárló fér el, a többi – hisz' napjainkban mindenki rohan – nem vár a sorára, nem várakozik. Mekkora a kiszolgálási idő, ha tudjuk, hogy átlagosan 0,6 felhasználó tartózkodik az üzletben, és annak a valószínűsége, hogy a vásárló nem mehet be az üzletbe 0,2%?`,
    source: '2013.12.16. elővizsga, 4. feladat (VikWiki, szkennelt); ugyanez 2012.01.03. A csoport 6. feladat',
    start: `Fordítsd le a boltot forgalmi nyelvre: a 4 férőhely 4 **kiszolgáló**, a bent lévő vásárló egy foglalt kiszolgáló, aki nem fér be, az **blokkolt** (elvész, nem vár). Ez Erlang-B típusú veszteséges rendszer.

Sorrend:
- A 10 perc az érkezések **közötti** idő, ebből jön az intenzitás $\\lambda$.
- A bent lévő átlagos vásárlószám a **lebonyolított** forgalom, $A(1-B)$; ebből a felajánlott $A$.
- Végül $A=\\lambda h$-ból a keresett $h$.`,
    steps: [
      {
        id: 'lambda',
        prompt: 'Mekkora a vásárlók érkezési intenzitása $\\lambda$? (1/perc)',
        hints: ['A 10 perc két érkezés **közötti** átlagos idő, nem az intenzitás.', '$\\lambda=1/T_a$'],
        expected: { kind: 'number', value: 0.1, unit: '1/perc', tol: 0.005 },
        placeholder: '1/perc',
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '1/perc' }, msg: 'A 10 perc az érkezések **közötti** idő ($T_a$). Az intenzitás ennek reciproka: $1/10$ vásárló percenként.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac{1}{T_a}$

**Behelyettesítés:** $T_a\\mapsto10\\ \\mathrm{perc}$

**Számolva:** $\\lambda=0{,}1\\ \\mathrm{1/perc}$ (óránként 6 vásárló)`,
      },
      {
        id: 'mi_06',
        prompt: 'Mit jelent forgalmi szempontból az „átlagosan 0,6 felhasználó tartózkodik az üzletben” adat?',
        hints: ['Egy bent lévő vásárló egy foglalt kiszolgáló. Az egyszerre foglalt kiszolgálók átlagos száma melyik forgalom?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A lebonyolított forgalom: $\\bar n=A\\,(1-B)=0{,}6\\ \\mathrm{Erl}$', correct: true },
            { text: 'A tartási idő: $h=0{,}6$ perc', why: 'A 0,6 darabszám (vásárló), nem idő. Az egyszerre foglalt kiszolgálók átlagos száma forgalom, Erl-ben mérve.' },
            { text: 'A blokkolás valószínűsége', why: 'A blokkolás 0,2%, külön adat. A 0,6 a bent tartózkodók átlagos száma.' },
            { text: 'Pontosan a felajánlott forgalom: $A=0{,}6\\ \\mathrm{Erl}$', why: 'Majdnem, de a visszautasított 0,2% nem jut be, így nem foglal helyet. A bent lévők száma a **lebonyolított** forgalom; a felajánlott ennél kicsit nagyobb.' },
          ],
        },
        explain: 'Az egyszerre foglalt kiszolgálók átlagos száma a lebonyolított (átvitt) forgalom: $\\bar n=A(1-B)$. A blokkolt vásárló nem jut be, ezért a felajánlott forgalom ennél $1/(1-B)$-szer nagyobb.',
      },
      {
        id: 'A',
        prompt: 'Mekkora a felajánlott forgalom $A$?',
        hints: ['$\\bar n=A(1-B)$, ebből $A=\\bar n/(1-B)$.', '$A=\\dfrac{0{,}6}{1-0{,}002}$'],
        expected: { kind: 'number', value: 0.6012, unit: 'Erl', tol: 0.01 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 6, unit: 'Erl' }, msg: 'Ez a tipikus hiba: $A=h\\lambda=10\\cdot0{,}6$. A 10 perc nem $\\lambda$, hanem $1/\\lambda$, és a 0,6 nem a tartási idő, hanem a forgalom. 6 Erl-es forgalom 4 férőhelyen 47%-os visszautasítást adna.' },
          { when: { kind: 'number', value: 0.535, unit: 'Erl' }, msg: 'Ez az az $A$, amelyre az Erlang-B pontosan 0,2%-ot ad, de akkor csak 0,534 vásárló lenne bent, nem 0,6. A döntő adat a $\\bar n=0{,}6$: $A=\\bar n/(1-B)$.' },
        ],
        explain: `**Képlet:** $A=\\dfrac{\\bar n}{1-B}$

**Behelyettesítés:** $\\bar n\\mapsto0{,}6\\ \\mathrm{Erl}$, $B\\mapsto0{,}002$

**Számolva:** $A=\\dfrac{0{,}6}{0{,}998}=0{,}6012\\ \\mathrm{Erl}$

A blokkolás olyan kicsi, hogy a felajánlott és a lebonyolított forgalom gyakorlatilag egyenlő. (Az Erlang-B $N=4$-re és $0{,}6$ Erl-re 0,3%-ot adna, nem 0,2%-ot; ez a kis ellentmondás $h\\approx6$ percen nem változtat, a $\\bar n=0{,}6$ a döntő adat.)`,
      },
      {
        id: 'h_kepl',
        prompt: 'Írd fel a kiszolgálási idő képletét a felajánlott forgalommal ($A$) és az intenzitással ($\\lambda$)!',
        hints: ['A forgalom definíciója: $A=\\lambda h$. Fejezd ki $h$-t.'],
        expected: { kind: 'formula', expr: 'A/lambda', vars: { A: [0.2, 5], lambda: [0.05, 2] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'A*lambda', vars: { A: [0.2, 5], lambda: [0.05, 2] } }, msg: 'Ez maga az $A$ képlete lenne fordítva. $A=\\lambda h\\Rightarrow h=A/\\lambda$: osztani kell.' },
          { when: { kind: 'formula', expr: 'lambda/A', vars: { A: [0.2, 5], lambda: [0.05, 2] } }, msg: 'Fordítva osztottál. $A=\\lambda h\\Rightarrow h=A/\\lambda$.' },
        ],
        explain: '$A=\\lambda h\\ \\Rightarrow\\ h=\\dfrac{A}{\\lambda}$. Ha $\\lambda$ 1/perc egységű, $h$ percben jön ki.',
      },
      {
        id: 'h',
        prompt: 'Mekkora az átlagos kiszolgálási idő $h$? (perc)',
        hints: ['$h=A/\\lambda$', '$h=0{,}6012\\ \\mathrm{Erl}\\,/\\,0{,}1\\ \\mathrm{1/perc}$'],
        expected: { kind: 'number', value: 6.01, unit: 'perc', tol: 0.01 },
        placeholder: 'perc',
        mistakes: [
          { when: { kind: 'number', value: 0.06012, unit: 'perc' }, msg: 'Ez $A\\cdot\\lambda$. $h=A/\\lambda$: a 0,1-del osztani kell.' },
          { when: { kind: 'number', value: 0.1663, unit: 'perc' }, msg: 'Ez $\\lambda/A$, fordítva osztottál. $h=A/\\lambda=0{,}6012/0{,}1$.' },
        ],
        explain: `**Képlet:** $h=\\dfrac{A}{\\lambda}$

**Behelyettesítés:** $A\\mapsto0{,}6012\\ \\mathrm{Erl}$, $\\lambda\\mapsto0{,}1\\ \\mathrm{1/perc}$

**Számolva:** $h=\\dfrac{0{,}6012}{0{,}1}=6{,}01\\ \\mathrm{perc}\\approx361\\ \\mathrm{s}$

Egy vásárló átlagosan 6 percet tölt az üzletben. (A hibás „$10\\cdot0{,}6=6$” véletlenül ugyanezt a számot adja, de rossz gondolatmenettel; a vizsgán a levezetést pontozzák.)`,
      },
    ],
    summary: `| mennyiség | érték |
|---|---|
| $\\lambda=1/T_a$ | 0,1 1/perc |
| $A=\\bar n/(1-B)$ | 0,601 Erl |
| $h=A/\\lambda$ | **≈ 6 perc** (6,01 perc ≈ 361 s) |

**Csapda:** „$A=h\\lambda=10\\cdot0{,}6=6$”. A 10 perc nem $\\lambda$, hanem $1/\\lambda$, a 0,6 nem idő, hanem forgalom. A szám véletlenül egyezik, a levezetés rossz.`,
  },
  // ==================================================================
  {
    id: 'e14_9',
    exam: '2014/9',
    topic: 'forgalom',
    title: 'GSM-cella óránkénti hívásszáma (FRF = 12)',
    statement: `Egy 900 MHz-en működő hagyományos GSM rendszerben a „frequency reuse factor” értéke 12. A területen egyetlen szolgáltatót feltételezünk. A hívások átlagos tartási ideje 2 perc, eloszlásuk pedig exponenciális eloszlással modellezhető. Átlagosan egy órában hányan telefonálhatnak egy cellában, ha tudja, hogy a blokkolás (nincs szabad rádiós interfész) valószínűsége nem haladhatja meg az 1%-ot? Tételezze fel, hogy a hívások közt eltelt idő exponenciális eloszlású! Bátran használja a mellékelt log-log grafikont!

A laphoz log-log Erlang-B grafikon tartozik (vízszintesen a forgalom 1–100 Erl, függőlegesen a blokkolás 0,001–0,1, görbék 3…90 csatornára). A grafikon helyett a lépéseknél megkapod a szükséges táblázatsorokat.`,
    source: '2014.12.15. elővizsga, 9. feladat (VikWiki, fénykép, hallgatói megoldással); ugyanez 2014.01.14., 9. feladat',
    start: `Három lépés: **csatornaszám → forgalom → hívásszám**.

- Egy szolgáltató van, tehát övé a GSM 900 összes vivője. Az FRF = 12 azt jelenti, hogy a 12 cellás klaszter minden vivőt egyszer használ: egy cellára a vivők tizenketted része jut, vivőnként 8 időréssel (beszédcsatornával).
- A blokkolás „nincs szabad rádiós interfész”, a hívó nem vár: ez **Erlang-B**. Azt a legnagyobb $A$-t keresd, amelynél a cella csatornaszámával a blokkolás még 1%.
- Végül $A=\\lambda h$-ból a kérdezett óránkénti hívásszám.`,
    steps: [
      {
        id: 'vivok',
        prompt: 'Hány vivő (FDM-csatorna) áll rendelkezésre a GSM 900 sávban, ha a területen egyetlen szolgáltató van?',
        hints: ['A GSM 900 sávja 25 MHz, a vivők távolsága 200 kHz. A tárgy konvenciója szerint egy vivőhelyet védősávnak hagynak.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '124', correct: true },
            { text: '128', why: 'A hallgatói megoldás is ezt írta, de a GSM 900-ban 124 (névlegesen 125) vivő van: $25\\ \\mathrm{MHz}/200\\ \\mathrm{kHz}=125$.' },
            { text: '25', why: 'A 25 a sáv szélessége MHz-ben, nem a vivők száma. Egy vivő 200 kHz-et foglal.' },
            { text: '62', why: 'A 124 vivő már **duplex pár** (külön fel- és lefelé sáv, egyenként 25 MHz). Nem kell felezni.' },
          ],
        },
        explain: 'A GSM 900 egy irányban 25 MHz-es sávot használ, 200 kHz-es vivőosztással: $25\\ \\mathrm{MHz}/200\\ \\mathrm{kHz}=125$, ebből egy védősáv, így 124 vivő. Egy szolgáltató van, tehát mind az övé.',
      },
      {
        id: 'csatorna',
        prompt: 'Hány forgalmi csatorna (időrés) jut egy cellára? (a jelzési időréseket hanyagold el)',
        hints: [
          'A 12 cellás klaszter minden vivőt egyszer használ; vivőnként 8 időrés.',
          '$N=\\left\\lfloor\\dfrac{124\\cdot8}{12}\\right\\rfloor$ (csak egész szám lehet, lefelé kerekíts).',
        ],
        expected: { kind: 'number', value: 82, unit: '', tol: 0.001 },
        placeholder: 'csatorna',
        mistakes: [
          { when: { kind: 'number', value: 80, unit: '' }, msg: 'A hallgatói megoldás is 80-at írt, de $124\\cdot8/12=82{,}67\\to82$. (80 akkor védhető, ha leírod, hogy a kisebb, 10 vivős cellával számolsz, vagy levonod a jelzési időréseket. A gyakorlat P.9.3-as diája is „≈ 80 fő cellánként”-et ír.)' },
          { when: { kind: 'number', value: 88, unit: '' }, msg: 'Ez a 11 vivős cella ($11\\cdot8$). A 124 vivőből 4 cella kap 11-et, 8 cella 10-et; a feladat a cellánkénti **átlaggal** számol tovább: $\\lfloor124\\cdot8/12\\rfloor=82$.' },
          { when: { kind: 'number', value: 85, unit: '' }, msg: 'Ez 128 vivővel jött ki ($128\\cdot8/12=85{,}3$). A GSM 900-ban 124 vivő van.' },
          { when: { kind: 'number', value: 83, unit: '' }, msg: 'Vagy 125 vivővel számoltál ($83{,}3$), vagy felfelé kerekítettél ($82{,}67\\to83$). 124 vivővel és lefelé kerekítve 82: 83. csatorna nincs.' },
          { when: { kind: 'number', value: 992, unit: '' }, msg: 'Ez a teljes klaszter csatornaszáma ($124\\cdot8$). Egy cellára ennek csak a tizenketted része jut.' },
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Ez a cellánkénti **vivők** száma ($124/12\\approx10$). Minden vivőn 8 időrés van, a csatornaszám ennek 8-szorosa.' },
        ],
        explain: `**Képlet:** $N=\\left\\lfloor\\dfrac{C\\cdot s}{K}\\right\\rfloor$

**Behelyettesítés:** $C\\mapsto124$ vivő, $s\\mapsto8$ időrés/vivő, $K\\mapsto12$

**Számolva:** $N=\\lfloor124\\cdot8/12\\rfloor=\\lfloor82{,}67\\rfloor=82$

Egy cellában átlagosan 82 beszélgetés folyhat egyszerre.

**Miért átlag?** Időréseket nem lehet a cellák között szétosztani, egy cella csak egész vivőt kaphat. $124/12=10{,}33$, ezért a valóságban 4 cella 11 vivőt (88 csatorna), 8 cella 10 vivőt (80 csatorna) kap ($4\\cdot11+8\\cdot10=124$). A 82 ennek az átlaga. Ha a feladat a csatornaszámmal tovább számol (Erlang, hívásszám), a vizsga ezt az átlagot fogadja el: $\\lfloor124\\cdot8/12\\rfloor=82$ (a VikWiki-kidolgozás ≈ 82, a gyakorlat diája ≈ 80). Ha viszont azt kérdezik, mit kap egy cella, az egész vivős válasz kell (lásd a K084 kártyát: 3 vagy 4 vivő, 24 vagy 32 beszélgetés).`,
      },
      {
        id: 'A',
        prompt: `Mekkora a cella megengedett forgalma $A$, hogy a blokkolás legfeljebb 1% legyen? Táblázat ($N=82$):

- $B(67{,}0;82)=0{,}950\\%$
- $B(67{,}2;82)=0{,}995\\%$
- $B(67{,}4;82)=1{,}042\\%$

Összehasonlításul az 1%-hoz tartozó határforgalom: $N=80$: 65,4 Erl; $N=82$: 67,2 Erl; $N=83$: 68,2 Erl.`,
        hints: [
          'Azt a **legnagyobb** $A$-t keresd, amelyre $B(A;82)\\le1\\%$.',
          'A 67,2 Erl-nél még 0,995%, a 67,4-nél már 1,042%.',
        ],
        expected: { kind: 'number', value: 67.2, unit: 'Erl', tol: 0.005 },
        placeholder: 'Erl',
        mistakes: [
          { when: { kind: 'number', value: 65.4, unit: 'Erl' }, msg: 'Ez a 80 csatornás görbéről olvasott érték (mint a hallgatói megoldásban). 82 csatornára 67,2 Erl.' },
          { when: { kind: 'number', value: 68.2, unit: 'Erl' }, msg: 'Ez 83 csatornához tartozik. A cellában 82 csatorna van.' },
          { when: { kind: 'number', value: 81.18, unit: 'Erl' }, msg: 'Ez $N(1-B)=82\\cdot0{,}99$. A blokkolás nem így függ a forgalomtól: 82 Erl-hez közeli forgalom 82 csatornán sokkal több mint 1% blokkolást adna. Az Erlang-B táblázatból kell kikeresni.' },
        ],
        explain: `**Képlet:** $B(A;N)\\le0{,}01$, a legnagyobb ilyen $A$

**Behelyettesítés:** $N\\mapsto82$, $B\\mapsto1\\%$

**Számolva:** $B(67{,}2;82)=0{,}995\\%\\le1\\%$, $B(67{,}4;82)=1{,}042\\%>1\\%\\Rightarrow A\\approx67{,}2\\ \\mathrm{Erl}$

Egy cella átlagosan 67 egyidejű beszélgetésnyi forgalmat vihet úgy, hogy a hívások legfeljebb 1%-a ütközzön foglalt csatornába.`,
      },
      {
        id: 'lambda',
        prompt: 'Átlagosan hány hívás bonyolítható le egy órában egy cellában? (hívás/óra)',
        hints: [
          '$A=\\lambda h\\Rightarrow\\lambda=A/h$; a tartási idő 2 perc.',
          '$\\lambda=67{,}2/2\\ \\mathrm{perc}^{-1}$, aztán szorozz 60-nal az órához.',
        ],
        expected: { kind: 'number', value: 2016, unit: 'hívás/óra', tol: 0.015 },
        placeholder: 'hívás/óra',
        mistakes: [
          { when: { kind: 'number', value: 33.6, unit: 'hívás/óra' }, msg: 'A 33,6 hívás/**perc**. Az órához szorozd 60-nal (vagy írd mögé: 1/perc).' },
          { when: { kind: 'number', value: 134.4, unit: 'hívás/óra' }, msg: 'Ez $A\\cdot h=67{,}2\\cdot2$. Az $A=\\lambda h$-ból $\\lambda=A/h$: osztani kell.' },
          { when: { kind: 'number', value: 1950, unit: 'hívás/óra' }, msg: 'Ez a hallgatói megoldás eredménye ($65\\cdot30$), 80 csatornával. Helyesen 82 csatorna, 67,2 Erl: $67{,}2\\cdot30\\approx2016$.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac{A}{h}$

**Behelyettesítés:** $A\\mapsto67{,}2\\ \\mathrm{Erl}$, $h\\mapsto2\\ \\mathrm{perc}=\\tfrac{1}{30}\\ \\mathrm{óra}$

**Számolva:** $\\lambda=\\dfrac{67{,}2}{2}=33{,}6\\ \\mathrm{1/perc}=33{,}6\\cdot60\\approx2016\\ \\mathrm{hívás/óra}$

Egy cellában óránként kb. 2000 hívás bonyolítható le; közülük átlagosan $67{,}2\\cdot0{,}99\\approx66{,}5$ beszélgetés folyik egyszerre.`,
      },
    ],
    summary: `| lépés | érték |
|---|---|
| csatorna/cella | $\\lfloor124\\cdot8/12\\rfloor=82$ |
| forgalom ($B=1\\%$) | $A\\approx67{,}2$ Erl |
| hívásintenzitás | $\\lambda\\approx2016\\approx2000$ hívás/óra |

**Csapda:** a GSM 900-ban 124 vivő van (nem 128), és a cellára csak a vivők $1/K$ része jut, vivőnként 8 időréssel. A végeredmény minden észszerű változatban kb. 2000 hívás/óra.`,
  },
  // ==================================================================
  {
    id: 'e20_6',
    exam: '2020/6',
    topic: 'forgalom',
    title: 'N = 7 klaszter, 70 FDM-csatorna, az FRF szerepe',
    statement: `- a) Rajzoljon egy N=7 Frequency Reuse Factor-ral rendelkező, nyílt, sík terepre ésszerűen elrendezett klasztert. Rajzoljon be körvonalaival két szomszédos klasztert is!
- b) Ha a szolgáltató 70 FDM csatornával rendelkezik, mennyi lehet az aktív, éppen telefonáló GSM előfizetők száma ebben a klaszteren, ennél a 900MHz környéki frekvenciákon „működő” szolgáltatónál?
- c) A GSM modellben mi az FRF szerepe? Mi az előnye/hátránya a nagy FRF-nek a kicsihez képest?

(A 2022.05.24-i változat még hozzáteszi: „Figyeljen arra, hogy a minta le tudja fedni a síkot!”)`,
    source: '2020.05.26. elővizsga, 6. feladat (ALL-IN átirat, szó szerint)',
    start: `- a) A rajz helyett itt azt gyakorolod, **miért** fedi le a minta a síkot: hatszögekből csak $N=i^2+ij+j^2$ cellás klaszter ismételhető hézag nélkül. Keresd meg az $N=7$-hez tartozó $i$, $j$ eltolást (két irány, $60^\\circ$-ot bezárva).
- b) A klaszter **minden** vivőt pontosan egyszer használ; a GSM minden vivőt 8 időrésre oszt, és egy időrés egy beszélgetés.
- c) Az FRF hatását az azonos vivőt használó cellák távolsága mutatja: $D=R\\sqrt{3N}$. Hasonlítsd össze, mit nyersz és mit vesztesz nagy $N$-nel.`,
    steps: [
      {
        id: 'a_kepl',
        prompt: 'a) Írd fel a hatszögrácsban hézag nélkül ismételhető klaszter cellaszámát az $i$, $j$ eltolás-lépésszámokkal! (szorzásra `*`, hatványra `^`, pl. `i^2`)',
        hints: ['A szomszéd klaszter azonos számú cellájához $i$ lépést teszel egy irányban, majd $60^\\circ$-kal elfordulva $j$-t. A lehetséges értékek: 1, 3, 4, 7, 9, 12, …'],
        expected: { kind: 'formula', expr: 'i^2 + i*j + j^2', vars: { i: [1, 4], j: [0, 3] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'i^2 + j^2', vars: { i: [1, 4], j: [0, 3] } }, msg: 'Hiányzik az $ij$ vegyes tag. A két lépésirány $60^\\circ$-ot zár be (nem derékszöget), ezért $N=i^2+ij+j^2$.' },
        ],
        explain: '$N=i^2+ij+j^2$. Ebből jönnek a megengedett klaszterméretek: $1,3,4,7,9,12,\\dots$ (pl. $i=1,j=1\\to3$; $i=2,j=0\\to4$; $i=2,j=2\\to12$).',
      },
      {
        id: 'a_eltolas',
        prompt: 'a) Melyik eltolással kapod $N=7$-nél a szomszéd klaszter azonos számú celláját?',
        hints: ['Próbáld ki a kis egészeket a képletben: melyik pár ad 7-et?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$i=2$, $j=1$', correct: true },
            { text: '$i=1$, $j=1$', why: '$1+1+1=3$: ez a 3 cellás klaszter eltolása.' },
            { text: '$i=2$, $j=2$', why: '$4+4+4=12$: ez a 12 cellás klaszteré.' },
            { text: '$i=7$, $j=0$', why: '$49+0+0=49$. Az azonos számú cella nem hét cellányira van, hanem $\\sqrt{21}\\approx4{,}58$ cellasugárnyira.' },
          ],
        },
        explain: '$N=2^2+2\\cdot1+1^2=7$. A rajz: egy középső cella és körülötte hat; a szomszéd klaszter 1-es cellája „két cella előre, egy cella $60^\\circ$-kal elfordulva” van, így az azonos számú cellák között mindig két másik cella van.',
      },
      {
        id: 'a_rajz',
        prompt: 'a) Melyik leírás felel meg a helyes rajznak?',
        hints: ['Gondolj a „virág” alakra, és arra, hogy a szomszéd klaszterek ugyanúgy számozott celláinak mindig ugyanabban a helyzetben kell lenniük.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Középső hatszög és hat szomszéd (1–7); a szomszéd klaszterek ugyanígy számozva, $i=2$, $j=1$ eltolással.', correct: true },
            { text: 'Hét hatszög egy sorban (1–7); a szomszéd klaszterek ugyanígy számozva, alatta és fölötte.', why: 'Egy sor hatszög sík lefedésre ismételve azonos számú cellákat tenne egymás mellé vagy túl távol; az $N=7$ klaszter kompakt (középső + 6 szomszéd).' },
            { text: 'Hét négyzet 3+4 elrendezésben (1–7); a szomszéd klaszterek ugyanígy számozva mellette.', why: 'A cellás tervezés hatszögrácsot használ (a kör alakú lefedést ez közelíti hézag nélkül).' },
            { text: 'Középső hatszög és hat szomszéd (1–7); a szomszéd klasztereket tetszőleges eltolással mellé rajzoljuk.', why: 'Tetszőleges elhelyezéssel a minta nem fedi le a síkot, vagy azonos számú cellák egymás mellé kerülnek. Az eltolás pontosan $i=2$, $j=1$.' },
          ],
        },
        explain: 'A klaszter egy középső cella és hat szomszédja. Minden klaszterben ugyanúgy számozod a cellákat (a számok a vivőcsoportok), és a szomszéd klasztert pontosan $i=2$, $j=1$ eltolással teszed le. A klaszterek határát vastag körvonallal jelöld.',
      },
      {
        id: 'b_klaszter',
        prompt: 'b) Legfeljebb hány előfizető telefonálhat egyszerre a **klaszterben**?',
        hints: [
          'A klaszter mind a 70 vivőt pontosan egyszer használja; vivőnként hány beszélgetés fér el (TDMA)?',
          '$n_\\mathrm{akt}=C\\cdot s=70\\cdot8$',
        ],
        expected: { kind: 'number', value: 560, unit: '', tol: 0.001 },
        placeholder: 'fő',
        mistakes: [
          { when: { kind: 'number', value: 80, unit: '' }, msg: 'Ez **egy cellára** vonatkozik ($70\\cdot8/7$). A kérdés a teljes klaszterre szól: ott minden vivő egyszer szerepel, $70\\cdot8$.' },
          { when: { kind: 'number', value: 70, unit: '' }, msg: 'A GSM minden vivőt TDMA-val 8 időrésre oszt, egy időrés egy beszélgetés: $70\\cdot8$.' },
          { when: { kind: 'number', value: 3920, unit: '' }, msg: 'A klaszter a 70 vivőt **egyszer** használja (szétosztva a 7 cella között), nem cellánként mind a 70-et. $70\\cdot8$, nem $70\\cdot8\\cdot7$.' },
        ],
        explain: `**Képlet:** $n_\\mathrm{akt}=C\\cdot s$

**Behelyettesítés:** $C\\mapsto70$ vivő, $s\\mapsto8$ időrés/vivő

**Számolva:** $n_\\mathrm{akt}=70\\cdot8=560$

Ez az összes cellára együtt érvényes felső korlát (jelzési időréseket elhanyagolva, teljes sebességű beszédcsatornákkal); cellánként $70/7=10$ vivő, 80 beszélgetés.`,
      },
      {
        id: 'c_elony',
        prompt: 'c) Mi a nagy FRF előnye és hátránya a kicsihez képest?',
        hints: ['Nagyobb $N$-nél mi történik az azonos vivőt használó cellák távolságával ($D=R\\sqrt{3N}$), és mi a cellánkénti vivőszámmal ($C/N$)?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Előny: kisebb azonos csatornás interferencia. Hátrány: kevesebb vivő jut egy cellára.', correct: true },
            { text: 'Előny: több vivő jut egy cellára. Hátrány: nagyobb interferencia.', why: 'Fordítva: nagyobb $N$-nél a vivők több cella között oszlanak meg (kevesebb jut egyre), viszont a távolság $D=R\\sqrt{3N}$ nő, így az interferencia csökken.' },
            { text: 'Előny: nagyobb kapacitás és kisebb interferencia egyszerre. Hátránya nincs.', why: 'Ingyen ebéd nincs: a nagyobb újrahasznosítási távolságot a cellánkénti kapacitás csökkenésével fizetjük meg (70 vivővel $N=12$-nél csak 5–6 vivő/cella).' },
            { text: 'Az FRF csak a cellák méretét határozza meg, a kapacitásra és az interferenciára nincs hatása.', why: 'Az FRF azt szabja meg, hány cellára osztják szét a vivőket: ez közvetlenül meghatározza a cellánkénti kapacitást és az azonos vivőjű cellák távolságát.' },
          ],
        },
        explain: `Az FRF a klaszter cellaszáma: ennyi cellánként ismétlődnek a vivők. **Nagy FRF:** az azonos vivőt használó cellák messzebb vannak ($N=12$-nél $6R$, $N=7$-nél $4{,}58R$), kisebb az interferencia, jobb a jel/interferencia viszony; **de** egy cellára kevesebb vivő jut, ugyanannyi előfizetőhöz kisebb cellák, több bázisállomás kell. Tipikus értékek: 3, 4, 7, 12.

| $N$ | 3 | 7 | 12 |
|---|---|---|---|
| $D/R=\\sqrt{3N}$ | 3,00 | 4,58 | 6,00 |
| vivő/cella ($C=70$) | 23,3 | 10 | 5,8 |`,
      },
      {
        id: 'c_interf',
        prompt: 'c) Hogy hívják azt a zavart, amelyet a nagy FRF csökkent (az azonos vivőt használó távoli cellák egymást zavarják)?',
        hints: ['Ugyanazon a csatornán (vivőn) dolgozó cellák zavarják egymást. Angolul: co-channel …'],
        expected: {
          kind: 'term',
          accept: ['azonos csatornás interferencia', 'azonoscsatornás interferencia', 'azonos csatornás zavar', 'azonos csatornás', 'co-channel interferencia', 'co-channel interference', 'cochannel', 'co-channel', 'CCI', 'társcsatornás interferencia', 'társcsatornás', 'azonos frekvenciás interferencia'],
        },
        mistakes: [
          { when: { kind: 'term', accept: ['szomszédcsatornás interferencia', 'szomszédos csatornás interferencia', 'adjacent channel interference', 'ACI'] }, msg: 'A szomszédcsatornás interferencia a **különböző**, egymás melletti vivők közti zavar; ezt a szűrés és a frekvenciakiosztás kezeli. Az FRF az **azonos** vivőt használó cellák távolságát szabja meg.' },
          { when: { kind: 'term', accept: ['ISI', 'szimbólumközti áthallás'] }, msg: 'Az ISI egyetlen jelen belüli, szimbólumok közti áthallás. Itt két különböző cella ugyanazon a vivőn adott jele zavarja egymást.' },
        ],
        explain: 'Ez az **azonos csatornás (co-channel) interferencia**. Minél nagyobb $D/R=\\sqrt{3N}$, annál gyengébb a zavaró jel, annál jobb a C/I viszony.',
      },
    ],
    summary: `- a) Hét hatszög (középső + hat szomszéd), a szomszéd klaszterek $i=2$, $j=1$ eltolással ($N=2^2+2+1=7$).
- b) **560** egyidejűleg telefonáló a klaszterben ($70\\cdot8$), cellánként 80.
- c) Az FRF a klaszter cellaszáma, ennyi cellánként ismétlődnek a vivők. Nagy FRF: nagyobb $D=R\\sqrt{3N}$, kisebb azonos csatornás interferencia, **de** kevesebb vivő és kapacitás cellánként.

**Csapda:** b)-ben a klaszterre kérdeznek (560), nem a cellára (80).`,
  },
]
