import type { Task } from '../../engine/types'

// Forrás: Vizsgak_2024_26/fejezetek/b_digit.tex (számok: Vizsgak_2024_26/szamitas/b.py, „OK 149 ellenőrzés”)
// Jelölés: R_s jelzési (szimbólum)sebesség [Bd], R_b bitsebesség [bit/s] (R_{b,br} bruttó, R_{b,n} nettó),
// α lekerekítési tényező, B sávszélesség [Hz]. Alapsávi (PAM) jel: B = (1+α)R_s/2; vivős (QAM) jel: B = (1+α)R_s.

export const tasks: Task[] = [
  // ===================================================================== 1. PAM 120 kBd
  {
    id: 'v26_b1',
    exam: '2024.06.21/1',
    topic: 'v26_digit',
    title: 'PAM: ISI-mentes vevőszűrő, 120 kBd, 500 kbit/s',
    statement: `PAM (Pulse Amplitude Modulation, impulzus-amplitúdómoduláció) rendszerünkben a jelzési sebesség $R_s=120\\ \\mathrm{kBd}$ (kbaud), és a vételi ponton nincs jelentős ISI (Intersymbol Interference, szimbólumközi áthallás).

- a) Legalább mekkora lehet a vevőben alkalmazott aluláteresztő szűrő sávszélessége (sávhatára), $B$? Miért?
- b) Ezen a rendszeren $R_b=500\\ \\mathrm{kbit/s}$ (kbps) sebességgel kell adatokat továbbítani. Hogyan lehet e feladatot megoldani?
- c) Rajzolja fel egy olyan elemi jel frekvenciatartománybeli képét, amely megfelel a feladatra! Feliratozza az ábrát, hogy látszódjon, tényleg megfelel!

**Rajz helyett (az appban):** a c) részben válaszd ki a megfelelő elemi jelet, és add meg a spektrum jellemző frekvenciáit $\\alpha=0{,}5$ lekerekítési tényezővel (lapos rész vége, félérték, sáv vége).`,
    source: '2024.06.21-i vizsga, 1. feladat (3 pont); szinte szó szerint 2025.01.09, 6. feladat és 2020.06.16 Moodle-vizsga, Q7; a 2026.12.14-i elővizsgán 130 kBd-dal (lásd v26_b1b)',
    start: `Alapsávi (PAM) jelről van szó, vivő nincs: a spektrum $0$-tól indul, a szűrő sávhatára a felső frekvencia.

- a) Az ISI-mentesség feltétele a Nyquist-kritérium: a legkeskenyebb ilyen szűrő az ideális aluláteresztő ($\\alpha=0$). Ebből $B_{\\min}$.
- b) A jelzési sebesség (és vele a szűrő) adott, tehát csak a szimbólumonkénti bitszámot növelheted. A bitszám egész: **felfelé** kerekíts, és nézd meg, mekkora bitsebesség jön ki.
- c) Emelt koszinuszos elemi jel: a félérték pontosan $R_s/2$-nél van, a sáv vége $(1+\\alpha)R_s/2$-nél.`,
    steps: [
      {
        id: 'bmin',
        prompt: 'a) Legalább mekkora a vevőszűrő sávhatára, $B_{\\min}$?',
        placeholder: 'kHz',
        hints: [
          'A legkeskenyebb ISI-mentes szűrő az ideális aluláteresztő ($\\alpha=0$). Alapsávi jelnél a sáv $0$-tól a sávhatárig tart.',
          '$B_{\\min}=\\dfrac{R_s}{2}$',
          '$B_{\\min}=\\dfrac{120\\cdot10^3\\ \\mathrm{Bd}}{2}$',
        ],
        expected: { kind: 'number', value: 60, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 120, unit: 'kHz' }, msg: 'Ez $R_s(1+\\alpha)$ $\\alpha=0$-val: a **vivős** (modulált) jel kétoldalas sávja. A PAM alapsávi jel, ott a sávhatár $(1+\\alpha)R_s/2$, legkisebb értéke $R_s/2$.' },
          { when: { kind: 'number', value: 90, unit: 'kHz' }, msg: 'Ez $\\alpha=0{,}5$-tel adódik. A kérdés a **legkisebb** sávhatár: $\\alpha=0$, tehát $R_s/2$.' },
          { when: { kind: 'number', value: 240, unit: 'kHz' }, msg: 'A mintavételi tételt fordítottad meg ($2R_s$). Nyquist szerint $R_s$ szimbólum/s ISI nélkül már $R_s/2$ sávon átvihető.' },
        ],
        explain: `**Képlet:** $B_{\\min}=\\dfrac{1}{2T}=\\dfrac{R_s}{2}$

**Behelyettesítés:** $R_s\\mapsto120\\cdot10^3\\ \\mathrm{Bd}$

**Számolva:** $B_{\\min}=60\\ \\mathrm{kHz}$. A gyakorlatban $(1+\\alpha)\\cdot60\\ \\mathrm{kHz}$, pl. $\\alpha=0{,}5$-tel 90 kHz.`,
      },
      {
        id: 'miert',
        prompt: 'a) Miért éppen ennyi a legkisebb sávhatár?',
        hints: ['Mikor nincs ISI? Gondolj a spektrum $1/T$-vel eltolt példányaira.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nyquist: ISI-mentes, ha az átvitel $1/T$-vel eltolt példányainak összege állandó; ez legkeskenyebben az ideális ($\\alpha=0$) aluláteresztővel teljesül', correct: true },
            { text: 'Mintavételi tétel: a szűrő sávhatára legalább a jelzési sebesség kétszerese kell legyen, különben átlapolódás lép fel', why: 'A mintavételi tétel analóg jel mintavételezéséről szól ($f_s\\ge2f_{\\max}$). Itt fordított a helyzet: $R_s$ szimbólum/s-hoz elég $R_s/2$ sáv (Nyquist-kritérium).' },
            { text: 'A sávhatár a jelzési sebességgel egyezik meg, mert minden szimbólumhoz egy teljes szinuszperiódus tartozik a csatornán', why: 'Ez a vivős jel ($R_s(1+\\alpha)$, $\\alpha=0$) kétoldalas sávja lenne. Alapsávban az ideális aluláteresztő határa $R_s/2$.' },
            { text: 'Mert a szűrő félértékének a jelzési sebességnél kell lennie, a sáv vége pedig ennek a fele', why: 'Fordítva: a félérték van $R_s/2$-nél, a sáv vége $(1+\\alpha)R_s/2$-nél, ami legalább $R_s/2$.' },
          ],
        },
        explain: 'ISI-mentes az átvitel, ha $\\sum_k H(f-k/T)$ állandó. A legkeskenyebb ilyen $H(f)$ a $|f|\\le1/(2T)=R_s/2$ ideális aluláteresztő. Ennél keskenyebb szűrővel a példányok közt rés marad, ISI keletkezik.',
      },
      {
        id: 'hogyan',
        prompt: 'b) Hogyan vihető át 500 kbit/s ugyanezen a rendszeren?',
        hints: ['A jelzési sebesség (és a szűrő) adott. Mi növeli a bitsebességet?', '$R_b=R_s\\log_2M$'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Többszintű PAM-mal: szimbólumonként több bitet viszünk, a jelzési sebesség marad 120 kBd', correct: true },
            { text: 'A jelzési sebességet 500 kBd-ra emeljük, és bináris PAM-ot használunk', why: 'A rendszer jelzési sebessége és szűrője adott (120 kBd, 60 kHz). 500 kBd-hoz legalább 250 kHz-es szűrő kellene.' },
            { text: 'FDM-mel vagy TDM-mel (frekvencia- vagy időosztással) több csatornára bontjuk az adatfolyamot', why: 'A 2025.01.09-i hallgatói megoldás is ezt írta, de ez nem válasz: a csatornák ugyanazon a 120 kBd-os rendszeren osztoznának, az összes bitsebesség nem nő.' },
            { text: 'Hibavédő kódot teszünk az adatfolyamra, így ugyanannyi szimbólum több hasznos bitet visz', why: 'A hibavédő kód **csökkenti** a nettó bitsebességet (redundanciát ad hozzá), nem növeli.' },
          ],
        },
        explain: '$R_b=R_s\\log_2M$: ha $R_s$ kötött, csak a szintszám $M$ növelésével nő a bitsebesség. Ára: sűrűbb szintek, nagyobb jel-zaj viszony kell.',
      },
      {
        id: 'bitszam',
        prompt: 'b) Hány bitet kell vinnie egy szimbólumnak ($\\log_2M$, egész szám)?',
        hints: [
          'A szükséges bitszám a kért bitsebesség és a jelzési sebesség hányadosa; egész bitszám kell.',
          '$\\log_2M\\ge\\dfrac{R_b}{R_s}$, **felfelé** kerekítve',
          '$\\dfrac{500}{120}=4{,}17$',
        ],
        expected: { kind: 'number', value: 5, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 4, unit: '' }, msg: 'Lefelé kerekítettél. 4 bittel $4\\cdot120=480\\ \\mathrm{kbit/s}<500\\ \\mathrm{kbit/s}$: kevés. Felfelé kell kerekíteni.' },
          { when: { kind: 'number', value: 4.17, unit: '' }, msg: 'A bitszám csak egész lehet ($M=2^k$ szint). $4{,}17$-ből felfelé kerekítve 5.' },
        ],
        explain: `**Képlet:** $\\log_2M\\ge\\dfrac{R_b}{R_s}$

**Behelyettesítés:** $R_b\\mapsto500\\cdot10^3\\ \\mathrm{bit/s}$, $R_s\\mapsto120\\cdot10^3\\ \\mathrm{Bd}$

**Számolva:** $\\log_2M\\ge4{,}17\\Rightarrow\\log_2M=5$. Négy bit nem elég (480 kbit/s).`,
      },
      {
        id: 'M',
        prompt: 'b) Hány szintű PAM kell ($M$)?',
        hints: ['$M=2^{\\log_2M}$'],
        expected: { kind: 'number', value: 32, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: '' }, msg: 'A 16 szint 4 bit/szimbólum: $4\\cdot120=480<500\\ \\mathrm{kbit/s}$. A 2025.01.09-i hallgatói megoldás is ezt rontotta el; 32 szint kell.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az 5 a bit/szimbólum. A szintek száma $M=2^5$.' },
        ],
        explain: '**Képlet:** $M=2^{\\log_2M}$. **Behelyettesítés:** $\\log_2M\\mapsto5$. **Számolva:** $M=32$: **32 szintű PAM**. A 32 szint nem „redundancia”, hanem a bitsebesség miatt kell.',
      },
      {
        id: 'Rb',
        prompt: 'b) Mekkora bitsebességet visz így a rendszer?',
        placeholder: 'kbit/s',
        hints: ['$R_b=R_s\\log_2M$', '$120\\cdot10^3\\cdot5$'],
        expected: { kind: 'number', value: 600, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'kbit/s' }, msg: 'Az 500 kbit/s a követelmény. A 32-PAM ennél többet visz: $120\\cdot5$.' },
          { when: { kind: 'number', value: 480, unit: 'kbit/s' }, msg: 'Ez 16-PAM (4 bit/szimbólum), ami kevés. 5 bittel számolj.' },
        ],
        explain: '**Képlet:** $R_b=R_s\\log_2M$. **Behelyettesítés:** $R_s\\mapsto120\\ \\mathrm{kBd}$, $\\log_2M\\mapsto5$. **Számolva:** $R_b=600\\ \\mathrm{kbit/s}\\ge500\\ \\mathrm{kbit/s}$; a 100 kbit/s többlet pl. hibavédő kódolásra használható.',
      },
      {
        id: 'elemi',
        prompt: 'c) Melyik elemi jel spektruma felel meg ($R_s=120\\ \\mathrm{kBd}$, $\\alpha=0{,}5$)?',
        hints: ['A Nyquist-feltétel: $H(f)+H(f-R_s)$ állandó. Ehhez a görbének a félértékpontjára szimmetrikusnak kell lennie, és ez a pont $R_s/2$-nél van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Emelt koszinusz: lapos 30 kHz-ig, félérték 60 kHz-nél, 90 kHz fölött nulla', correct: true },
            { text: 'Koszinuszos harang: csúcs 0 Hz-nél, félérték 30 kHz-nél, 60 kHz-nél nulla', why: 'A 2025.01.09-i hallgatói rajz ilyen volt. A félérték 30 kHz-nél van, nem $R_s/2=60$ kHz-nél: 30 kHz-nél $H(f)+H(f-120)=0{,}5A$, nem állandó, tehát van ISI.' },
            { text: 'Emelt koszinusz: lapos 60 kHz-ig, félérték 120 kHz-nél, 180 kHz fölött nulla', why: 'Ez a vivős jel méretezése ($(1+\\alpha)R_s$). Alapsávban a félérték $R_s/2=60$ kHz-nél van, a sáv vége $(1+\\alpha)R_s/2=90$ kHz.' },
            { text: 'Ideális aluláteresztő: lapos 120 kHz-ig, fölötte nulla', why: 'Az ideális aluláteresztő határa $R_s/2=60$ kHz lenne (és $\\alpha=0$, nem 0,5). 120 kHz-es négyszög nem teljesíti a Nyquist-feltételt.' },
          ],
        },
        explain: 'Az emelt koszinuszos spektrum a félértékpontjára ($R_s/2=60$ kHz, $A/2$) szimmetrikus, ezért $H(f)+H(f-120\\ \\mathrm{kHz})=A$ állandó $0$ és $120$ kHz között: nincs ISI. A rajzon ezt kell feliratozni: lapos rész, félérték $R_s/2$-nél, sáv vége $(1+\\alpha)R_s/2$-nél.',
      },
      {
        id: 'lapos',
        prompt: 'c) Meddig lapos a spektrum ($\\alpha=0{,}5$)?',
        placeholder: 'kHz',
        hints: ['A koszinuszos átmenet a félérték körül $\\pm\\alpha R_s/2$ széles.', '$f_1=(1-\\alpha)\\dfrac{R_s}{2}$', '$0{,}5\\cdot60\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 30, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'A 60 kHz a félérték (vagy az $\\alpha=0$-s határ). $\\alpha=0{,}5$-tel a lapos rész $(1-\\alpha)R_s/2$-ig tart.' },
          { when: { kind: 'number', value: 90, unit: 'kHz' }, msg: 'A 90 kHz a sáv vége, $(1+\\alpha)R_s/2$. A lapos rész $(1-\\alpha)R_s/2$-ig tart.' },
        ],
        explain: '**Képlet:** $f_1=(1-\\alpha)\\dfrac{R_s}{2}$. **Behelyettesítés:** $\\alpha\\mapsto0{,}5$, $R_s\\mapsto120\\ \\mathrm{kBd}$. **Számolva:** $f_1=30\\ \\mathrm{kHz}$. 30 és 90 kHz között koszinuszos átmenet.',
      },
      {
        id: 'savveg',
        prompt: 'c) Hol ér véget a spektrum (a szűrő sávhatára $\\alpha=0{,}5$-tel)?',
        placeholder: 'kHz',
        hints: ['Alapsávi jel: a sáv a félértéktől $\\alpha R_s/2$-vel tovább tart.', '$B=(1+\\alpha)\\dfrac{R_s}{2}$', '$1{,}5\\cdot60\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 90, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 180, unit: 'kHz' }, msg: 'Ez $(1+\\alpha)R_s$, a **vivős** (modulált) jel kétoldalas sávja. A PAM alapsávi: $(1+\\alpha)R_s/2$.' },
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'A 60 kHz a félérték. $\\alpha=0{,}5$-tel a sáv tovább tart, $(1+\\alpha)R_s/2$-ig.' },
        ],
        explain: '**Képlet:** $B=(1+\\alpha)\\dfrac{R_s}{2}$. **Behelyettesítés:** $\\alpha\\mapsto0{,}5$, $R_s\\mapsto120\\ \\mathrm{kBd}$. **Számolva:** $B=90\\ \\mathrm{kHz}$. $\\alpha=1$-gyel 120 kHz lenne.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $B_{\\min}=R_s/2=60$ kHz (Nyquist, $\\alpha=0$) |
| b) | $500/120=4{,}17\\to5$ bit: **32 szintű PAM**, $R_b=600$ kbit/s |
| c) | emelt koszinusz: lapos 30 kHz-ig, félérték 60 kHz, vége 90 kHz ($\\alpha=0{,}5$) |

**Csapdák:** alapsávi jelnél $B=(1+\\alpha)R_s/2$, nem $(1+\\alpha)R_s$; a bitszámot **felfelé** kerekítjük (16 szint kevés: 480 kbit/s); a félérték $R_s/2$-nél van (a 30 kHz-es félértékű harang nem Nyquist-jel); FDM/TDM nem válasz.`,
  },
  // ===================================================================== 1b. PAM 130 kBd (elővizsga)
  {
    id: 'v26_b1b',
    exam: '2026.12.14/elő',
    topic: 'v26_digit',
    title: 'PAM: ISI-mentes vevőszűrő, 130 kBd, 500 kbit/s',
    statement: `PAM (Pulse Amplitude Modulation, impulzus-amplitúdómoduláció) rendszerünkben a jelzési sebesség $R_s=130\\ \\mathrm{kBd}$ (kbaud), és a vételi ponton nincs jelentős ISI (Intersymbol Interference, szimbólumközi áthallás).

- a) Legalább mekkora lehet a vevőben alkalmazott aluláteresztő szűrő sávszélessége (sávhatára), $B$?
- b) Ezen a rendszeren $R_b=500\\ \\mathrm{kbit/s}$ sebességgel kell adatokat továbbítani. Hány szintű PAM kell, és mekkora bitsebesség adódik?
- c) Mekkora a szűrő sávhatára $\\alpha=0{,}5$ lekerekítésű emelt koszinuszos elemi jellel?`,
    source: '2026.12.14-i elővizsga (a 2024.06.21-i vizsga 1. feladata 130 kBd-dal; b_digit.tex, a PAM-feladat eredménydoboza)',
    start: `Ugyanaz a feladat, mint a 120 kBd-os, csak más számokkal, és **más kerekítési eredménnyel**: ne a régi számot írd vissza.

- a) $B_{\\min}=R_s/2$ (Nyquist, $\\alpha=0$).
- b) $\\log_2M\\ge R_b/R_s$, felfelé egészre, majd $M=2^{\\log_2M}$.
- c) Alapsávi jel: $B=(1+\\alpha)R_s/2$.`,
    steps: [
      {
        id: 'bmin',
        prompt: 'a) Legalább mekkora a vevőszűrő sávhatára?',
        placeholder: 'kHz',
        hints: ['Ideális aluláteresztő, $\\alpha=0$.', '$B_{\\min}=R_s/2$'],
        expected: { kind: 'number', value: 65, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 130, unit: 'kHz' }, msg: 'Ez a vivős jel sávja ($R_s(1+\\alpha)$, $\\alpha=0$). Alapsávi PAM-nál a sávhatár $R_s/2$.' },
          { when: { kind: 'number', value: 60, unit: 'kHz' }, msg: 'Ez a 120 kBd-os változat eredménye. Itt $R_s=130\\ \\mathrm{kBd}$.' },
        ],
        explain: '**Képlet:** $B_{\\min}=R_s/2$. **Behelyettesítés:** $R_s\\mapsto130\\cdot10^3\\ \\mathrm{Bd}$. **Számolva:** $B_{\\min}=65\\ \\mathrm{kHz}$.',
      },
      {
        id: 'bitszam',
        prompt: 'b) Hány bitet visz egy szimbólum ($\\log_2M$, egész)?',
        hints: ['$\\log_2M\\ge R_b/R_s$, felfelé kerekítve.', '$500/130=3{,}85$'],
        expected: { kind: 'number', value: 4, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Ez a 120 kBd-os változat eredménye. $500/130=3{,}85$, felfelé kerekítve 4 elég.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'Lefelé kerekítettél: $3\\cdot130=390<500\\ \\mathrm{kbit/s}$. Felfelé kell kerekíteni.' },
        ],
        explain: '**Képlet:** $\\log_2M\\ge R_b/R_s$. **Behelyettesítés:** $R_b\\mapsto500\\ \\mathrm{kbit/s}$, $R_s\\mapsto130\\ \\mathrm{kBd}$. **Számolva:** $3{,}85\\to4$ bit/szimbólum.',
      },
      {
        id: 'M',
        prompt: 'b) Hány szintű PAM kell?',
        hints: ['$M=2^4$'],
        expected: { kind: 'number', value: 16, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 32, unit: '' }, msg: 'A 32 szint a 120 kBd-os változathoz kellett. 130 kBd-dal már 4 bit elég: $4\\cdot130=520\\ge500$.' },
        ],
        explain: '**Képlet:** $M=2^{\\log_2M}$. **Számolva:** $M=2^4=16$: **16 szintű PAM**.',
      },
      {
        id: 'Rb',
        prompt: 'b) Mekkora bitsebességet visz a 16-PAM?',
        placeholder: 'kbit/s',
        hints: ['$R_b=R_s\\log_2M$', '$130\\cdot4$'],
        expected: { kind: 'number', value: 520, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'kbit/s' }, msg: 'Az 500 kbit/s a követelmény; a 16-PAM $130\\cdot4$ kbit/s-ot visz.' },
          { when: { kind: 'number', value: 480, unit: 'kbit/s' }, msg: 'Ez a 120 kBd-os 16-PAM. Itt $R_s=130\\ \\mathrm{kBd}$.' },
        ],
        explain: '**Képlet:** $R_b=R_s\\log_2M$. **Behelyettesítés:** $R_s\\mapsto130\\ \\mathrm{kBd}$, $\\log_2M\\mapsto4$. **Számolva:** $R_b=520\\ \\mathrm{kbit/s}\\ge500\\ \\mathrm{kbit/s}$.',
      },
      {
        id: 'B05',
        prompt: 'c) Mekkora a szűrő sávhatára $\\alpha=0{,}5$-tel?',
        placeholder: 'kHz',
        hints: ['Alapsávi jel.', '$B=(1+\\alpha)R_s/2$', '$1{,}5\\cdot65\\ \\mathrm{kHz}$'],
        expected: { kind: 'number', value: 97.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 195, unit: 'kHz' }, msg: 'Ez $(1+\\alpha)R_s$, a vivős jel sávja. Alapsávi PAM-nál $(1+\\alpha)R_s/2$.' },
          { when: { kind: 'number', value: 65, unit: 'kHz' }, msg: 'A 65 kHz az $\\alpha=0$-s határ, egyben a félérték. $\\alpha=0{,}5$-tel a sáv $(1+\\alpha)R_s/2$-ig tart.' },
        ],
        explain: '**Képlet:** $B=(1+\\alpha)\\dfrac{R_s}{2}$. **Behelyettesítés:** $\\alpha\\mapsto0{,}5$, $R_s\\mapsto130\\ \\mathrm{kBd}$. **Számolva:** $B=97{,}5\\ \\mathrm{kHz}$. A félérték 65 kHz-nél, a lapos rész 32,5 kHz-ig tart.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $B_{\\min}=65$ kHz |
| b) | $500/130=3{,}85\\to4$ bit: **16 szintű PAM**, $R_b=520$ kbit/s |
| c) | $\\alpha=0{,}5$: $B=97{,}5$ kHz |

**Csapda:** 120 kBd-dal 32 szint kellett, 130 kBd-dal már 16 elég. Mindig számold újra a hányadost.`,
  },
  // ===================================================================== 1/b. PAM, lépcsős elemi jel 1,05 / 0,15
  {
    id: 'v26_b8',
    exam: '2025.05.20/4',
    topic: 'v26_digit',
    title: 'PAM: lépcsős elemi jel (1,05 / 0,15), ISI, nyolc szint?',
    statement: `Egy $T$ jelzési idejű, bináris alapsávi PAM (Pulse Amplitude Modulation, impulzus-amplitúdómoduláció) rendszer elemi jele: $h(t)=1{,}05$ a $(0,T)$ szakaszon, $0{,}15$ a $(T,2T)$ szakaszon, máshol $0$.

- a) Rajzolja fel az alapsávi PAM jelet, ha az átvinni kívánt bitsorozat … – 0 – 1 – 0 – 0 – 1 – 1 – …, és az 1-et $+1$, a 0-t pedig $-1$ értékű amplitúdó ($d_k$) jeleníti meg!
- b) Keletkezik-e ebben a rendszerben ISI (Intersymbol Interference, szimbólumközi áthallás)?
- c) Állapítsa meg, alkalmas-e ez az elemi jel nyolcszintű rendszer üzemeltetésére!

**Rajz helyett (az appban):** az a) részben a PAM-jel értékeit kell megadnod az egyes jelzési időkben.`,
    source: '2025.05.20-i PZH, 4. feladat (3 pont); ugyanez az elemi jel az ALL-IN gyűjteményben (aiD_6_2), ott négyszintű kérdéssel',
    start: `Az elemi jel **két** jelzési ideig tart, ezért minden jelzési időben két szimbólum adódik össze: a saját $1{,}05$-szörösen, az előző $0{,}15$-szörösen:
$$s_k=1{,}05\\,d_k+0{,}15\\,d_{k-1}$$

- a) A bitsor $0,1,0,0,1,1\\to d_k=-1,+1,-1,-1,+1,+1$; résenként behelyettesítesz.
- b) ISI van, ha a minta az előző szimbólumtól is függ.
- c) Többszintű jelnél a döntés akkor biztos, ha a **legrosszabb** áthallás **kisebb**, mint a szintköz fele.`,
    steps: [
      {
        id: 's2',
        prompt: 'a) Mekkora a PAM-jel értéke a 2. jelzési időben (saját bit: 1, előző bit: 0)?',
        hints: [
          'A saját szimbólum az első lépcsővel, az előző a második lépcsővel szorzódik.',
          '$s_k=1{,}05\\,d_k+0{,}15\\,d_{k-1}$',
          '$d_k=+1$, $d_{k-1}=-1$: $1{,}05\\cdot1+0{,}15\\cdot(-1)$',
        ],
        expected: { kind: 'number', value: 0.9, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.05, unit: '' }, msg: 'Ez csak a saját szimbólum. Az elemi jel két jelzési ideig tart: az előző (0 → $-1$) szimbólum $0{,}15$-ös farka is hozzáadódik.' },
          { when: { kind: 'number', value: 1.2, unit: '' }, msg: 'Az előző bit 0, tehát $d_{k-1}=-1$: a farka $-0{,}15$, nem $+0{,}15$. $1{,}05-0{,}15=0{,}9$.' },
          { when: { kind: 'number', value: 0.15, unit: '' }, msg: 'Ez a második lépcső magassága. A jel értéke a saját és az előző szimbólum összege: $1{,}05\\cdot1+0{,}15\\cdot(-1)$.' },
        ],
        explain: `**Képlet:** $s_k=1{,}05\\,d_k+0{,}15\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto+1$, $d_{k-1}\\mapsto-1$

**Számolva:** $s_k=1{,}05-0{,}15=0{,}9$`,
      },
      {
        id: 's4',
        prompt: 'a) Mekkora a PAM-jel értéke a 4. jelzési időben (saját bit: 0, előző bit: 0)?',
        hints: ['Mindkét szimbólum $-1$.', '$1{,}05\\cdot(-1)+0{,}15\\cdot(-1)$'],
        expected: { kind: 'number', value: -1.2, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: -0.9, unit: '' }, msg: 'Az előző bit is 0 ($-1$), a farka tehát **ugyanolyan** előjelű: $-1{,}05-0{,}15=-1{,}2$.' },
          { when: { kind: 'number', value: -1.05, unit: '' }, msg: 'Az előző szimbólum $-0{,}15$-ös farkát kihagytad.' },
          { when: { kind: 'number', value: 1.2, unit: '' }, msg: 'A 0 bit $-1$ amplitúdó: az érték negatív, $-1{,}2$.' },
        ],
        explain: `**Képlet:** $s_k=1{,}05\\,d_k+0{,}15\\,d_{k-1}$

**Behelyettesítés:** $d_k\\mapsto-1$, $d_{k-1}\\mapsto-1$

**Számolva:** $s_k=-1{,}2$. A teljes sor: $-1{,}05$ (előző bit nélkül; ha volt, $-0{,}9$ vagy $-1{,}2$); $0{,}9$; $-0{,}9$; $-1{,}2$; $0{,}9$; $1{,}2$; az utolsó után még egy jelzési ideig $+0{,}15$ (farok).`,
      },
      {
        id: 'isi',
        prompt: 'b) Keletkezik-e ISI ebben a rendszerben?',
        hints: ['A mintavétel bárhol a $(0,T)$ résen belül történhet (a jel ott állandó). Függ-e a minta az előző szimbólumtól?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen: a minta $1{,}05\\,d_k\\pm0{,}15$, az előző szimbólum farka hozzáadódik, de binárisan nem okoz hibát', correct: true },
            { text: 'Nem: a minták előjele mindig a saját bité, tehát a rendszer ISI-mentes', why: 'Összemosod az ISI-t és a döntési hibát. ISI van (a minta $\\pm0{,}9$ vagy $\\pm1{,}2$, az előző bittől függ), csak binárisan nem okoz hibás döntést.' },
            { text: 'Nem: az elemi jel a $kT$ időpontokban nulla, így teljesül a Nyquist-feltétel', why: 'Az elemi jel a $(T,2T)$ szakaszon $0{,}15$, nem nulla: a következő szimbólum mintájába belelóg.' },
            { text: 'Igen, és már binárisan is hibás döntést okoz, mert a minta $0{,}9$-re csökkenhet', why: 'A $0{,}9$ még mindig pozitív, a küszöb $0$: binárisan a döntés biztos, a szem nyitva ($0{,}9/1{,}05\\approx86\\,\\%$).' },
          ],
        },
        explain: '$h(t)\\neq0$ a $(T,2T)$ szakaszon, tehát **van ISI**: binárisan a minták $\\pm0{,}9$ (ellentétes szomszéd) vagy $\\pm1{,}2$ (azonos szomszéd). A döntést binárisan nem rontja el ($0{,}9>0$).',
      },
      {
        id: 'isimax',
        prompt: 'c) Nyolc szintnél ($d_k\\in\\{\\pm1,\\pm3,\\pm5,\\pm7\\}$) mekkora a legnagyobb áthallás egy mintában?',
        hints: ['Az áthallás az előző szimbólum farka: $0{,}15\\,d_{k-1}$. Mikor a legnagyobb?', '$|d_{k-1}|_{\\max}=M-1=7$', '$7\\cdot0{,}15$'],
        expected: { kind: 'number', value: 1.05, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.15, unit: '' }, msg: 'Ez a bináris eset. Nyolc szintnél az előző szimbólum akár $\\pm7$ is lehet: $7\\cdot0{,}15$.' },
          { when: { kind: 'number', value: 0.45, unit: '' }, msg: 'Ez a négyszintű eset ($3\\cdot0{,}15$). Nyolc szintnél a legnagyobb amplitúdó 7.' },
          { when: { kind: 'number', value: 1.2, unit: '' }, msg: 'Ez $8\\cdot0{,}15$: a legnagyobb amplitúdó nyolc szintnél $M-1=7$ (a szintek $\\pm1\\ldots\\pm7$), nem 8.' },
        ],
        explain: `**Képlet:** $\\text{ISI}_{\\max}=(M-1)\\cdot0{,}15$

**Behelyettesítés:** $M\\mapsto8$

**Számolva:** $7\\cdot0{,}15=1{,}05$`,
      },
      {
        id: 'felkoz',
        prompt: 'c) Mekkora a vett szintek közti távolság fele (a hibátlan döntés tartaléka áthallás nélkül)?',
        hints: ['A névleges vett szintek $1{,}05\\,d_k$, a $d_k$-k egymástól 2-re vannak.', 'Szintköz: $2\\cdot1{,}05$, a küszöb ennek a felénél.'],
        expected: { kind: 'number', value: 1.05, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2.1, unit: '' }, msg: 'Ez a teljes szintköz ($2\\cdot1{,}05$). A küszöb a két szint felezőpontjában van, a tartalék ennek a **fele**.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A $d_k$ szintek távolságának fele 1, de a vett jelben ez $1{,}05$-tel szorzódik: $1\\cdot1{,}05$.' },
        ],
        explain: `**Képlet:** $\\dfrac{\\Delta}{2}=\\dfrac{2\\cdot1{,}05}{2}$

**Behelyettesítés:** $h_0\\mapsto1{,}05$

**Számolva:** $1{,}05$. A küszöbök: $0$, $\\pm2{,}1$, $\\pm4{,}2$, $\\pm6{,}3$.`,
      },
      {
        id: 'nyilas',
        prompt: 'c) Mekkora a szemnyílás (tartalék) a legrosszabb esetben, nyolc szintnél?',
        hints: ['Tartalék = fél szintköz − legnagyobb áthallás.', '$1{,}05-7\\cdot0{,}15$'],
        expected: { kind: 'number', value: 0, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.6, unit: '' }, msg: 'Ez a négyszintű eset ($1{,}05-3\\cdot0{,}15$). Nyolc szintnél $1{,}05-7\\cdot0{,}15$.' },
          { when: { kind: 'number', value: 1.05, unit: '' }, msg: 'Az áthallást is le kell vonni: $1{,}05-1{,}05$.' },
        ],
        explain: `**Képlet:** $h_0-(M-1)\\,h_1$

**Behelyettesítés:** $h_0\\mapsto1{,}05$, $M\\mapsto8$, $h_1\\mapsto0{,}15$

**Számolva:** $1{,}05-1{,}05=0$: a szem **pontosan** bezárul. Pl. $d_k=+1$, $d_{k-1}=-7$: $s_k=0$, éppen a küszöbön.`,
      },
      {
        id: 'alkalmas',
        prompt: 'c) Alkalmas-e az elemi jel nyolcszintű rendszerre?',
        hints: ['A feltétel szigorú: a legnagyobb áthallás legyen **kisebb**, mint a fél szintköz. Mi a helyzet egyenlőségnél?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: $7\\cdot0{,}15=1{,}05$ éppen a fél szintköz, a szem bezárul, a minta a küszöbre eshet', correct: true },
            { text: 'Igen: $7\\cdot0{,}15=1{,}05$ nem nagyobb a fél szintköznél, így még éppen nincs hiba', why: 'Egyenlőségnél a nyílás 0: a $d_k=1$ és a $d_k=3$ vett értékei a $2{,}1$-es küszöbnél összeérnek ($1{,}05+1{,}05$ és $3{,}15-1{,}05$), ugyanaz a minta két szimbólumot jelenthet. A legkisebb zaj hibát okoz: **nem alkalmas**.' },
            { text: 'Igen: binárisan sincs döntési hiba, és a szintek számától az ISI nem függ', why: 'Az áthallás a **szomszéd amplitúdójával** nő: nyolc szintnél $\\pm7\\cdot0{,}15$, nem $\\pm0{,}15$.' },
            { text: 'Nem: már négy szintnél is bezárul a szem, mert $3\\cdot0{,}15>0{,}15$', why: 'Négy szintnél $3\\cdot0{,}15=0{,}45<1{,}05$, a tartalék $0{,}6$: négy szintre **alkalmas**. Nyolcnál zárul be.' },
          ],
        },
        explain: '**Nem alkalmas.** A legrosszabb áthallás $7\\cdot0{,}15=1{,}05$ pontosan a fél szintköz ($h_0=1{,}05$), a szemnyílás $0$: a szomszédos szimbólumok vett értékei összeérnek (a $d_k=1$-é $[0;2{,}1]$, a $d_k=3$-é $[2{,}1;4{,}2]$), zaj nélkül sem dönthető biztosan. Négy szintre még alkalmas ($0{,}45<1{,}05$).',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $s_k=1{,}05\\,d_k+0{,}15\\,d_{k-1}$: $-1{,}05$; $0{,}9$; $-0{,}9$; $-1{,}2$; $0{,}9$; $1{,}2$; farok $+0{,}15$ |
| b) | **van ISI** (a $0{,}15$-ös farok), binárisan nem okoz hibát (minták $\\pm0{,}9$, $\\pm1{,}2$) |
| c) | **nem alkalmas**: $7\\cdot0{,}15=1{,}05=$ fél szintköz, a szem pontosan bezárul (4 szintre még jó: $0{,}45<1{,}05$) |

**Csapdák:** határeset = **nem** alkalmas (a feltétel szigorú egyenlőtlenség); a mérce a **fél** szintköz ($1{,}05$), nem a teljes ($2{,}1$) és nem 1; az ISI nem azonos a döntési hibával.`,
  },
  // ===================================================================== 1/c. PAM, cos²-spektrum (4 sorban)
  {
    id: 'v26_b9',
    exam: '2024.05.03/8',
    topic: 'v26_digit',
    title: 'PAM: cos²-spektrumú elemi jel, T = 0,5 ms (4 sorban)',
    statement: `A $T=0{,}5\\ \\mathrm{ms}$ jelzési idejű, bináris ($d_k=\\pm1$) alapsávi PAM rendszer elemi jelének spektruma:
$$H(f)=\\begin{cases}h_0T\\cos^2\\left(\\dfrac\\pi2fT\\right) & \\text{ha } |f|<\\dfrac1T\\\\ 0 & \\text{egyébként}\\end{cases}$$

- a) Rajzolja fel léptékhelyesen ezt a függvényt! Ennek alapján nyilatkozzék: elkerülhető-e ebben a rendszerben az ISI (szimbólumközi áthallás)? Válaszát indokolja!
- b) Mekkora lesz a bitsebesség 16-szintű jel esetén?
- c) Az adó jelét egy $2\\ \\mathrm{kHz}$ határfrekvenciájú, ideális aluláteresztő szűrővel szűrjük. A vevő oldalon az ideális mintavételi időponthoz képest stabilan $0{,}25\\ \\mathrm{ms}$-os a mintavételezés elcsúszása. Van-e a rendszerben a vételi döntést befolyásoló ISI 16-szintű jel esetén?
- d) Ez a koszinusz négyzetes függvény mennyire közelít meg egy ún. emelt koszinuszos karakterisztikát?

**Rajz helyett (az appban):** az a) részben a spektrum jellemző pontjait adod meg.`,
    source: '4 sorban: 2024.05.03 PZH 8. f. és 2024.05.30 PPZH 8. f. (a, b, c); 2018.04.09 ZH 5. f. (a, b = ISI, c = a fenti c); 2026.05.26 PZH 5. f. (a, b = a fenti c, c = a fenti d; ott $h_0$ áll $h_0T$ helyett)',
    start: `Kulcs: $\\cos^2x=\\dfrac{1+\\cos2x}{2}$, ezért
$$H(f)=\\frac{h_0T}{2}\\bigl(1+\\cos(\\pi fT)\\bigr),\\quad |f|<\\frac1T$$
ez **pontosan** az $\\alpha=1$-es emelt koszinusz. $T=0{,}5\\ \\mathrm{ms}$: $R_s=1/T=2\\ \\mathrm{kBd}$, a sáv $1/T=2\\ \\mathrm{kHz}$-ig tart.

- a) Félérték $1/(2T)$-nél, a görbe erre pontszimmetrikus → Nyquist teljesül.
- b) $R_b=\\log_2M/T$.
- c) Először: vág-e a szűrő? Aztán: a $0{,}25\\ \\mathrm{ms}$ hány $T$? Az elemi jel időfüggvényének értékei a csúszott időpontokban adják a mintát.
- d) Az átírásból válaszolsz.`,
    steps: [
      {
        id: 'alfa',
        prompt: 'a) A $\\cos^2$ átírása után: mekkora lekerekítési tényezőjű ($\\alpha$) emelt koszinusz ez?',
        hints: [
          'Félszögképlet: $\\cos^2x=\\frac12(1+\\cos2x)$.',
          'Emelt koszinusz: lapos $|f|<(1-\\alpha)/(2T)$-ig, a sáv vége $(1+\\alpha)/(2T)$.',
          'Itt nincs lapos rész, és a sáv vége $1/T$: $(1+\\alpha)/(2T)=1/T$.',
        ],
        expected: { kind: 'number', value: 1, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Nincs lapos rész ($\\cos^2$ csak $f=0$-ban 1), és a sáv vége $1/T=(1+\\alpha)/(2T)$, ebből $\\alpha=1$.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Az $\\alpha=0$ az ideális aluláteresztő (négyszög spektrum, $1/(2T)$-ig). Ez a görbe $1/T$-ig tart: $\\alpha=1$.' },
        ],
        explain: `**Képlet:** $h_0T\\cos^2\\left(\\frac\\pi2fT\\right)=\\dfrac{h_0T}{2}\\bigl(1+\\cos(\\pi fT)\\bigr)$

**Behelyettesítés:** az emelt koszinusz $\\alpha=1$-gyel: $\\frac T2(1+\\cos\\pi fT)$, ha $|f|<\\frac1T$

**Számolva:** a kettő azonos ($h_0$ szorzóig): $\\alpha=1$`,
      },
      {
        id: 'felertek',
        prompt: 'a) Hol van a spektrum félértéke ($H=h_0T/2$)?',
        placeholder: 'kHz',
        hints: ['$\\cos^2(\\pi fT/2)=1/2$, ha $\\pi fT/2=\\pi/4$.', '$f=\\dfrac{1}{2T}$', '$\\dfrac{1}{2\\cdot0{,}5\\cdot10^{-3}\\ \\mathrm{s}}$'],
        expected: { kind: 'number', value: 1, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: 'kHz' }, msg: 'A 2 kHz ($1/T$) a sáv vége, ott $H=0$. A félérték $1/(2T)=1\\ \\mathrm{kHz}$-nél van.' },
          { when: { kind: 'number', value: 0.5, unit: 'kHz' }, msg: '$0{,}5\\ \\mathrm{kHz}$-nél $\\cos^2(\\pi/8)\\approx0{,}854$. A félérték $\\cos^2(\\pi/4)=0{,}5$-nél, $f=1/(2T)=1\\ \\mathrm{kHz}$.' },
        ],
        explain: `**Képlet:** $f_{1/2}=\\dfrac{1}{2T}$

**Behelyettesítés:** $T\\mapsto0{,}5\\cdot10^{-3}\\ \\mathrm s$

**Számolva:** $f_{1/2}=1\\ \\mathrm{kHz}$. Léptékhelyes pontok: $H/(h_0T)=1;\\ 0{,}854;\\ 0{,}5;\\ 0{,}146;\\ 0$ a $0;\\ 0{,}5;\\ 1;\\ 1{,}5;\\ 2\\ \\mathrm{kHz}$-nél.`,
      },
      {
        id: 'savveg',
        prompt: 'a) Hol ér véget a spektrum (a sávszélesség, $B$)?',
        placeholder: 'kHz',
        hints: ['A képlet szerint $|f|<1/T$.', '$B=\\dfrac1T=\\dfrac{(1+\\alpha)}{2T}$, $\\alpha=1$'],
        expected: { kind: 'number', value: 2, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1, unit: 'kHz' }, msg: 'Ez a félérték ($1/(2T)$), a Nyquist-minimum. A $\\cos^2$ a sáv végéig, $1/T$-ig tart.' },
          { when: { kind: 'number', value: 4, unit: 'kHz' }, msg: 'Ez a vivős (modulált) jel kétoldalas sávja lenne. Alapsávban $B=(1+\\alpha)/(2T)=1/T$.' },
        ],
        explain: `**Képlet:** $B=\\dfrac{1+\\alpha}{2T}=\\dfrac1T$

**Behelyettesítés:** $\\alpha\\mapsto1$, $T\\mapsto0{,}5\\cdot10^{-3}\\ \\mathrm s$

**Számolva:** $B=2\\ \\mathrm{kHz}$`,
      },
      {
        id: 'nyquist',
        prompt: 'a) Elkerülhető-e az ISI ebben a rendszerben?',
        hints: ['Nyquist: ISI-mentes, ha $H(f)+H(f-1/T)$ állandó. Mit ad $\\cos^2+\\sin^2$?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen: a görbe a félértékpontjára szimmetrikus, $H(f)+H(f-\\frac1T)=h_0T$ állandó (Nyquist)', correct: true },
            { text: 'Nem: a spektrum nem négyszög, ezért az elemi jel lecsengése belóg a szomszéd mintákba', why: 'Nem kell négyszög: a Nyquist-feltétel minden, a félértékpontjára pontszimmetrikus spektrumra teljesül. Az elemi jel lecseng, de $kT$-ben nulla.' },
            { text: 'Nem: a sáv $1/T$ széles, ez kétszerese a Nyquist-sávnak, ezért a szomszéd szimbólum áthallik', why: 'A szélesebb sáv nem okoz ISI-t, csak pazarol: $\\alpha=1$-nél is $h(kT)=0$, $k\\neq0$.' },
            { text: 'Csak akkor, ha a vevőben még egy $1/(2T)$ határfrekvenciájú ideális szűrőt alkalmazunk', why: 'Nem kell plusz szűrő: $H(f)$ maga teljesíti a Nyquist-feltételt. Egy $1/(2T)$-es szűrő levágná a $\\cos^2$ felső felét, és éppen hogy ISI-t okozna.' },
          ],
        },
        explain: `**Képlet:** $H(f)+H\\left(f-\\frac1T\\right)=h_0T\\left(\\cos^2\\frac{\\pi fT}{2}+\\sin^2\\frac{\\pi fT}{2}\\right)$

**Behelyettesítés:** $\\cos^2\\left(\\frac\\pi2\\left(f-\\frac1T\\right)T\\right)=\\sin^2\\left(\\frac\\pi2fT\\right)$

**Számolva:** $=h_0T$ állandó, $0<f<1/T$: **elkerülhető**, $h(kT)=0$ ($k\\neq0$).`,
      },
      {
        id: 'Rb',
        prompt: 'b) Mekkora a bitsebesség 16-szintű jellel?',
        placeholder: 'kbit/s',
        hints: ['A jelzési idő adott, egy szimbólum $\\log_2M$ bitet visz.', '$R_b=\\dfrac{\\log_2M}{T}$', '$\\dfrac{4}{0{,}5\\cdot10^{-3}\\ \\mathrm s}$'],
        expected: { kind: 'number', value: 8, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 16, unit: 'kbit/s' }, msg: 'A $2/T$-t vetted jelzési sebességnek ($2B$ Nyquist-sebesség, csak $\\alpha=0$-ra igaz). Itt a jelzési idő adott: $R_s=1/T=2\\ \\mathrm{kBd}$, $R_b=4\\cdot2=8\\ \\mathrm{kbit/s}$.' },
          { when: { kind: 'number', value: 32, unit: 'kbit/s' }, msg: 'Egy szimbólum nem $M=16$, hanem $\\log_2 16=4$ bitet visz.' },
          { when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'Ez a jelzési sebesség ($R_s=1/T$, kBd-ban). 16 szintnél szimbólumonként 4 bit megy.' },
        ],
        explain: `**Képlet:** $R_b=\\dfrac{\\log_2M}{T}$

**Behelyettesítés:** $M\\mapsto16$, $T\\mapsto0{,}5\\cdot10^{-3}\\ \\mathrm s$

**Számolva:** $R_b=8000\\ \\mathrm{bit/s}=8\\ \\mathrm{kbit/s}$ ($R_s=2\\ \\mathrm{kBd}$)`,
      },
      {
        id: 'szuro',
        prompt: 'c) Okoz-e ISI-t a 2 kHz-es ideális aluláteresztő szűrő?',
        hints: ['Meddig tart a $H(f)$? Hasonlítsd össze a szűrő határfrekvenciájával.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Nem: $H(f)$ már $1/T=2$ kHz-nél nulla, a szűrő semmit nem vág le belőle', correct: true },
            { text: 'Igen: a 2 kHz-es szűrő a spektrum felső felét levágja, a jel kiszélesedik időben', why: 'A $\\cos^2$-spektrum éppen $1/T=2\\ \\mathrm{kHz}$-ig tart ($T=0{,}5\\ \\mathrm{ms}$). A 2 kHz-es ideális szűrő a teljes $H(f)$-et átengedi.' },
            { text: 'Igen: a Nyquist-sáv $1/(2T)=1$ kHz, ennél szélesebb szűrő zajt és áthallást enged át', why: 'A szélesebb szűrő zajt enged át, de ISI-t nem okoz; ISI-t a sáv **levágása** okozna. Itt semmi nem vágódik le.' },
            { text: 'Nem, mert ideális szűrő sosem okoz ISI-t, akármekkora is a határfrekvenciája', why: 'Ha a határfrekvencia $1/T$ alatt lenne (pl. 1,2 kHz), levágná a $\\cos^2$ egy részét, és sérülne a Nyquist-feltétel: ISI lenne.' },
          ],
        },
        explain: '$B=1/T=2\\ \\mathrm{kHz}$ = a szűrő határfrekvenciája: a szűrő után a spektrum változatlan, a Nyquist-feltétel továbbra is teljesül. Ha van ISI, azt a mintavétel csúszása okozza.',
      },
      {
        id: 'tau',
        prompt: 'c) Hány jelzési idő a $0{,}25$ ms-os csúszás ($\\tau/T$)?',
        hints: ['$\\tau/T=0{,}25\\ \\mathrm{ms}/0{,}5\\ \\mathrm{ms}$'],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 2, unit: '' }, msg: 'Fordítva osztottál: $\\tau/T=0{,}25/0{,}5$.' },
        ],
        explain: `**Képlet:** $\\tau/T$

**Behelyettesítés:** $\\tau\\mapsto0{,}25\\ \\mathrm{ms}$, $T\\mapsto0{,}5\\ \\mathrm{ms}$

**Számolva:** $\\tau=T/2$: pontosan a két mintavételi pillanat közé mintavételezünk.`,
      },
      {
        id: 'hT2',
        prompt: 'c) Mekkora az elemi jel értéke $T/2$-nél, $h(T/2)/h_0$?',
        hints: [
          '$\\alpha=1$-es emelt koszinusz időfüggvénye: $h(t)=h_0\\dfrac{\\sin(2\\pi t/T)}{2\\pi t/T\\,(1-4t^2/T^2)}$.',
          '$t=T/2$-nél $0/0$: határértékkel. Ismert tulajdonság: $\\alpha=1$-nél $h(\\pm T/2)=h_0/2$.',
        ],
        expected: { kind: 'number', value: 0.5, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 0.854, unit: '' }, msg: 'Ez a **spektrum** értéke $0{,}5\\ \\mathrm{kHz}$-nél ($\\cos^2(\\pi/8)$). Itt az **időfüggvény** kell $t=T/2$-nél.' },
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'Az elemi jel a $kT$ ($k\\neq0$) pontokban és $\\pm1{,}5T$, $\\pm2{,}5T$, … pontokban nulla, de $\\pm T/2$-nél nem: ott $h_0/2$.' },
        ],
        explain: `**Képlet:** $h(t)=h_0\\dfrac{\\sin(2\\pi t/T)}{2\\pi t/T\\,(1-4t^2/T^2)}$

**Behelyettesítés:** $t\\mapsto T/2$ (határérték)

**Számolva:** $h(\\pm T/2)=0{,}5\\,h_0$, a többi $(k+\\frac12)T$ pontban $0$. A minta: $y_k=\\frac{h_0}{2}(d_k+d_{k+1})$, a saját és a **következő** szimbólum egyforma súllyal.`,
      },
      {
        id: 'isimax',
        prompt: 'c) 16 szintnél ($d_k=\\pm1,\\ldots,\\pm15$) mekkora a legnagyobb áthallás a mintában, $h_0$ egységben?',
        hints: ['Az áthallás $\\frac{h_0}{2}d_{k+1}$, a legnagyobb $|d_{k+1}|=15$.', '$0{,}5\\cdot15$'],
        expected: { kind: 'number', value: 7.5, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 15, unit: '' }, msg: 'A szomszéd súlya nem $h_0$, hanem $h(-T/2)=h_0/2$: $0{,}5\\cdot15$.' },
          { when: { kind: 'number', value: 0.5, unit: '' }, msg: 'Ez a bináris eset ($|d|=1$). 16 szintnél a szomszéd akár $\\pm15$.' },
        ],
        explain: `**Képlet:** $\\text{ISI}_{\\max}=h\\!\\left(-\\tfrac T2\\right)(M-1)$

**Behelyettesítés:** $h(-T/2)\\mapsto0{,}5h_0$, $M\\mapsto16$

**Számolva:** $7{,}5\\,h_0$; a fél szintköz csak $\\frac{h_0}{2}\\cdot1=0{,}5\\,h_0$.`,
      },
      {
        id: 'dontes',
        prompt: 'c) Van-e a vételi döntést befolyásoló ISI 16 szintnél?',
        hints: ['Hasonlítsd a legnagyobb áthallást ($7{,}5h_0$) a fél szintközhöz ($0{,}5h_0$).'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Igen: a minta $\\frac{h_0}{2}(d_k+d_{k+1})$, az áthallás $7{,}5h_0\\gg0{,}5h_0$, a szem zárt', correct: true },
            { text: 'Nem: a szűrő nem vág, így a Nyquist-feltétel teljesül, a rendszer ISI-mentes marad', why: 'A Nyquist-feltétel csak a helyes ($kT$) mintavételnél garantál ISI-mentességet. $T/2$-es csúszásnál $h(-T/2)=h_0/2$: a következő szimbólum teljes fél súllyal áthallik.' },
            { text: 'Van ISI, de a döntést nem befolyásolja, mert a csúszás stabil, nem véletlen', why: 'A stabil csúszás is ugyanakkora áthallást ad minden mintában. Már binárisan is $d_k=1$, $d_{k+1}=-1$ → $y_k=0$; 16 szintnél pl. $(1,5)$ és $(5,1)$ ugyanazt a $3h_0$ mintát adja.' },
            { text: 'Igen, de csak a 2 kHz-es szűrő miatt; szűrő nélkül a csúszás nem okozna ISI-t', why: 'Fordítva: a szűrő semmit nem változtat ($B=1/T=2\\ \\mathrm{kHz}$), az ISI-t a $T/2$-es csúszás okozza.' },
          ],
        },
        explain: '**Van, és befolyásolja a döntést.** $y_k=\\frac{h_0}{2}(d_k+d_{k+1})$: az áthallás ($\\le7{,}5h_0$) sokszorosa a fél szintköznek ($0{,}5h_0$), a szem teljesen zárt. Már bináris jelnél is $y_k=0$ lehet.',
      },
      {
        id: 'kozelit',
        prompt: 'd) (2026) Mennyire közelíti meg a $\\cos^2$-es függvény az emelt koszinuszos karakterisztikát?',
        hints: ['Írd át: $\\cos^2x=\\frac12(1+\\cos2x)$, és vesd össze az emelt koszinusz $\\alpha=1$-es alakjával.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Pontosan az: $\\frac{h_0T}{2}(1+\\cos\\pi fT)$, ez az $\\alpha=1$-es emelt koszinusz', correct: true },
            { text: 'Csak közelítőleg: a $\\cos^2$ más függvény, a széleken eltér az emelt koszinusztól', why: 'Nem közelítés, hanem azonosság: $\\cos^2\\frac{\\pi fT}{2}=\\frac12(1+\\cos\\pi fT)$, betű szerint az $\\alpha=1$-es emelt koszinusz.' },
            { text: 'Az $\\alpha=0{,}5$-ös emelt koszinuszt közelíti, mert a félérték $1/(2T)$-nél van', why: 'Minden emelt koszinusz félértéke $1/(2T)$-nél van. A sáv vége $1/T=(1+\\alpha)/(2T)$, tehát $\\alpha=1$; lapos rész nincs.' },
            { text: 'Egyáltalán nem: az emelt koszinusznak lapos része is van, a $\\cos^2$-nek nincs', why: 'Lapos rész $|f|<(1-\\alpha)/(2T)$-ig van; $\\alpha=1$-nél ez nulla szélességű. A $\\cos^2$ éppen ez az eset.' },
          ],
        },
        explain: '$h_0T\\cos^2\\frac{\\pi fT}{2}=\\frac{h_0T}{2}(1+\\cos\\pi fT)$, $|f|<\\frac1T$: ez **pontosan** a 100 %-os lekerekítésű ($\\alpha=1$) emelt koszinusz, $B=1/T=2\\ \\mathrm{kHz}$.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $\\cos^2$-harang $\\pm2$ kHz között, félérték ($h_0T/2$) $\\pm1$ kHz-nél; $H(f)+H(f-1/T)=h_0T$ → **elkerülhető** az ISI |
| b) | $R_b=\\log_2 16/T=4/0{,}5\\ \\mathrm{ms}=$ **8 kbit/s** |
| c) | a 2 kHz-es szűrő **nem** vág ($B=1/T$); a $0{,}25\\ \\mathrm{ms}=T/2$ csúszás miatt $y_k=\\frac{h_0}{2}(d_k+d_{k+1})$: **van döntést befolyásoló ISI** ($7{,}5h_0\\gg0{,}5h_0$) |
| d) | **pontosan** $\\alpha=1$-es emelt koszinusz |

**Csapdák:** a 2 kHz-es szűrő nem vágja le a spektrumot; $R_b\\neq2/T\\cdot4$; ISI ≠ döntési hiba (itt mindkettő van); a $\\cos^2$ nem „hasonlít”, hanem azonos az $\\alpha=1$-es emelt koszinusszal.`,
  },
  // ===================================================================== 2. 32QAM
  {
    id: 'v26_b2',
    exam: '2025.06.13/2',
    topic: 'v26_digit',
    title: '32QAM: sávszélességből visszafelé, kereszt-konstelláció',
    statement: `Egy 32QAM-et (Quadrature Amplitude Modulation, kvadratúra-amplitúdómoduláció, $M=32$) használó digitális adatátviteli rendszerben 40%-os ($\\alpha=0{,}4$) emelt koszinuszos lekerekítettségű elemi jelet használnak az ISI (Intersymbol Interference, szimbólumközi áthallás) elkerülése érdekében. A rendelkezésre álló csatorna sávszélessége $B=140\\ \\mathrm{kHz}$. Hibajelzésre egy C(206, 188) paraméterű RS (Reed–Solomon) kódot használnak (206 átvitt bájtból 188 hasznos).

- a) Mekkora a rendszerben az elérhető maximális szimbólumsebesség, $R_s$?
- b) Mekkora a rendszerben a felhasználók számára elérhető maximális nettó bitsebesség, $R_{b,\\mathrm{n}}$?
- c) Rajzolja fel a rendszer konstellációs diagramját, és jelölje be rajta a döntési küszöböket! Törekedjék jó hibatűrésű, de energiatakarékos megoldásra!

**Rajz helyett (az appban):** a c) részben válaszd ki a konstellációt és a döntési küszöböket, és számold ki az átlagteljesítményt.`,
    source: '2025.06.13-i vizsga, 2. feladat (fotó, üres lap); a 2026.12.14-i elővizsgán ez a típus. Előre irányú párja: 2024.06.14, 2. feladat (8-QAM)',
    start: `Visszafelé haladsz: a sávból a szimbólumsebesség, abból a bitsebesség.

- a) A QAM **vivős** jel: emelt koszinusszal $B=(1+\\alpha)R_s$ (kétoldalas sáv), ebből $R_s$.
- b) $\\log_232=5$ bit/szimbólum adja a bruttót; a kód 206 bájtból 188-at hagy hasznosnak: a nettó a **kisebb**.
- c) A 32 nem négyzetszám: a $6\\times6$-os rácsból a 4 legnagyobb energiájú sarkot hagyd el (kereszt alak).`,
    steps: [
      {
        id: 'keplet',
        prompt: 'a) Melyik összefüggés köti össze a QAM-jel sávját és szimbólumsebességét?',
        hints: ['A QAM vivős jel: a vivő körül mindkét oldalon van spektrum.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$B=(1+\\alpha)R_s$', correct: true },
            { text: '$B=(1+\\alpha)R_s/2$', why: 'Ez az **alapsávi** (pl. PAM) jel sávhatára. A QAM vivős jel: a $\\pm(1+\\alpha)R_s/2$ a vivő két oldalán is megvan, összesen $(1+\\alpha)R_s$.' },
            { text: '$B=R_s/2$', why: 'Ez a Nyquist-minimum alapsávban, $\\alpha=0$-val. Itt $\\alpha=0{,}4$ és vivős jel van.' },
            { text: '$B=(1-\\alpha)R_s$', why: 'Az $(1-\\alpha)$ a lapos rész határát adja, nem a sáv szélét.' },
          ],
        },
        explain: 'Vivős jelnél a modulált spektrum a vivő két oldalán $(1+\\alpha)R_s/2$-ig tart, így a teljes elfoglalt sáv $B=(1+\\alpha)R_s$.',
      },
      {
        id: 'Rs',
        prompt: 'a) Mekkora a maximális szimbólumsebesség?',
        placeholder: 'kBd',
        hints: ['$R_s=\\dfrac{B}{1+\\alpha}$', '$\\dfrac{140\\cdot10^3}{1{,}4}$'],
        expected: { kind: 'number', value: 100, unit: 'kBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 200, unit: 'kBd' }, msg: 'Az alapsávi képletet ($B=(1+\\alpha)R_s/2$) használtad. A QAM vivős jel: $R_s=B/(1+\\alpha)$.' },
          { when: { kind: 'number', value: 140, unit: 'kBd' }, msg: 'Kimaradt a lekerekítés: $R_s=B/(1+\\alpha)$, $\\alpha=0{,}4$.' },
        ],
        explain: `**Képlet:** $R_s=\\dfrac{B}{1+\\alpha}$

**Behelyettesítés:** $B\\mapsto140\\cdot10^3\\ \\mathrm{Hz}$, $\\alpha\\mapsto0{,}4$

**Számolva:** $R_s=100\\ \\mathrm{kBd}$.`,
      },
      {
        id: 'brutto',
        prompt: 'b) Mekkora a bruttó (kódolt) bitsebesség, $R_{b,\\mathrm{br}}$?',
        placeholder: 'kbit/s',
        hints: ['$R_{b,\\mathrm{br}}=R_s\\log_2M$', '$100\\cdot10^3\\cdot\\log_232$'],
        expected: { kind: 'number', value: 500, unit: 'kbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3200, unit: 'kbit/s' }, msg: '$M$-mel szoroztál. Egy szimbólum $\\log_232=5$ bitet visz.' },
          { when: { kind: 'number', value: 1000, unit: 'kbit/s' }, msg: 'Ez a 200 kBd-ból jön, ami az alapsávi képlet hibája. $R_s=100\\ \\mathrm{kBd}$.' },
        ],
        explain: '**Képlet:** $R_{b,\\mathrm{br}}=R_s\\log_2M$. **Behelyettesítés:** $R_s\\mapsto100\\ \\mathrm{kBd}$, $M\\mapsto32$. **Számolva:** $R_{b,\\mathrm{br}}=500\\ \\mathrm{kbit/s}$.',
      },
      {
        id: 'netto',
        prompt: 'b) Mekkora a felhasználók számára elérhető nettó bitsebesség, $R_{b,\\mathrm{n}}$?',
        placeholder: 'kbit/s',
        hints: [
          'A kód 206 átvitt bájtból 188-at hagy hasznosnak: a nettó a kisebb.',
          '$R_{b,\\mathrm{n}}=R_{b,\\mathrm{br}}\\cdot\\dfrac{k}{n}$',
          '$500\\cdot\\dfrac{188}{206}$',
        ],
        expected: { kind: 'number', value: 456.3, unit: 'kbit/s', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 547.9, unit: 'kbit/s' }, msg: 'Fordítva szoroztál ($n/k$). A kód helyet foglal, a nettó a **kisebb**: $\\cdot188/206$.' },
          { when: { kind: 'number', value: 450, unit: 'kbit/s' }, msg: 'A $188/206$-ot $0{,}9$-re kerekítetted. Pontosan $0{,}9126$-tal számolj.' },
          { when: { kind: 'number', value: 912.6, unit: 'kbit/s' }, msg: 'A kódarány jó, de 200 kBd-ból indultál (alapsávi képlet). $R_s=100\\ \\mathrm{kBd}$.' },
        ],
        explain: `**Képlet:** $R_{b,\\mathrm{n}}=R_s\\log_2M\\cdot\\dfrac{k}{n}$

**Behelyettesítés:** $R_s\\mapsto100\\ \\mathrm{kBd}$, $\\log_2M\\mapsto5$, $k/n\\mapsto188/206$

**Számolva:** $R_{b,\\mathrm{n}}=500\\cdot0{,}9126\\approx456{,}3\\ \\mathrm{kbit/s}$. A „hibajelzésre” használt kód is foglal helyet.`,
      },
      {
        id: 'konst',
        prompt: 'c) Melyik konstelláció a jó hibatűrésű, energiatakarékos 32QAM?',
        hints: ['A 32 nem négyzetszám. Melyik rácsból hagyhatsz el kevés, nagy energiájú pontot?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Kereszt: $6\\times6$-os rács a 4 sarokpont ($\\pm5,\\pm5$) nélkül', correct: true },
            { text: 'Téglalap: $8\\times4$-es rács ($I=\\pm1\\ldots\\pm7$, $Q=\\pm1,\\pm3$)', why: 'Ugyanakkora $d_{\\min}=2$ mellett az átlagteljesítmény 26 (a keresztnél 20), a csúcs 58 (ott 34): 1,14 dB-lel több energia kell. Működik, de nem energiatakarékos.' },
            { text: 'Teljes $6\\times6$-os rács ($I,Q=\\pm1,\\pm3,\\pm5$)', why: 'Ez 36 pont, nem 32. A 4 legnagyobb energiájú sarkot el kell hagyni.' },
            { text: '32-PSK: 32 pont egyenletesen egy körön', why: 'Azonos átlagteljesítménynél a körön a szomszédos pontok nagyon közel kerülnek egymáshoz: rossz hibatűrés. A QAM rácsot használ.' },
          ],
        },
        explain: 'A kereszt alakú 32QAM pontjai $I,Q\\in\\{\\pm1,\\pm3,\\pm5\\}$, a négy $(\\pm5,\\pm5)$ sarok nélkül. Azonos $d_{\\min}$ mellett ennek a legkisebb az átlag- és a csúcsteljesítménye.',
      },
      {
        id: 'kuszob',
        prompt: 'c) Hol vannak a döntési küszöbök a kereszt alakú 32QAM-ben?',
        hints: ['A küszöb két szomszédos pont közt félúton van. A pontok $\\pm1,\\pm3,\\pm5$-nél.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$I=0,\\pm2,\\pm4$ és $Q=0,\\pm2,\\pm4$; a hiányzó sarkokban az átló dönt', correct: true },
            { text: '$I=\\pm1,\\pm3,\\pm5$ és $Q=\\pm1,\\pm3,\\pm5$', why: 'Ezek a pontok koordinátái, nem a küszöbök. A küszöb két pont között félúton van.' },
            { text: '$I=0,\\pm2$ és $Q=0,\\pm2$', why: 'Ez a 16QAM ($4\\times4$) küszöbrendszere. A $\\pm3$ és $\\pm5$ közti $\\pm4$ hiányzik.' },
            { text: '$I=0,\\pm2,\\pm4,\\pm6$ és $Q=0,\\pm2$, a sarkokban nincs külön határ', why: 'Ez a $8\\times4$-es téglalap küszöbrendszere, nem a keresztté.' },
          ],
        },
        explain: 'Félúton a szomszédos pontok között: $0,\\pm2,\\pm4$ mindkét tengelyen. Az üres $(\\pm5,\\pm5)$ sarokba eső vett pontot az átló osztja a két szomszéd, pl. $(5,3)$ és $(3,5)$ között.',
      },
      {
        id: 'P',
        prompt: 'c) Mekkora a kereszt alakú 32QAM átlagteljesítménye ($P=\\frac1{32}\\sum(I_i^2+Q_i^2)$, a pontok $\\pm1,\\pm3,\\pm5$-nél)?',
        hints: [
          'A teljes $6\\times6$-os rács összegéből vond le a 4 sarok energiáját.',
          'Egy tengely: $\\frac{1}{6}\\cdot2(1+9+25)=\\frac{35}{3}$; a sarok $25+25=50$.',
          '$P=\\dfrac{36\\cdot2\\cdot\\frac{35}{3}-4\\cdot50}{32}$',
        ],
        expected: { kind: 'number', value: 20, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 26, unit: '' }, msg: 'Ez a $8\\times4$-es téglalap átlagteljesítménye. A keresztnél $640/32=20$.' },
          { when: { kind: 'number', value: 23.33, unit: '' }, msg: 'Ez a teljes $6\\times6$-os rács (36 pont) átlaga. A 4 sarkot el kell hagyni: $(840-200)/32$.' },
        ],
        explain: `**Képlet:** $P=\\dfrac{1}{32}\\sum(I_i^2+Q_i^2)$

**Behelyettesítés:** $\\sum_{6\\times6}=36\\cdot2\\cdot\\frac{35}{3}=840$, sarkok $4\\cdot50=200$

**Számolva:** $P=640/32=20$. A $8\\times4$-es rácsé 26: a kereszt $10\\lg(26/20)=1{,}14\\ \\mathrm{dB}$-lel takarékosabb.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R_s=140\\ \\mathrm{kHz}/1{,}4=100$ kBd |
| b) | $R_{b,\\mathrm{br}}=500$ kbit/s, $R_{b,\\mathrm{n}}=500\\cdot\\frac{188}{206}\\approx456{,}3$ kbit/s |
| c) | kereszt ($6\\times6$ sarkok nélkül), küszöbök $0,\\pm2,\\pm4$, sarokban átló; $P=20$ (a $8\\times4$-esé 26) |

**Csapdák:** vivős jelnél $B=(1+\\alpha)R_s$, nem $(1+\\alpha)R_s/2$ (az 200 kBd-ot adna); a nettó a **kisebb** ($k/n<1$); a $6\\times6$-os teljes rács 36 pont.`,
  },
  // ===================================================================== 3. 8-QAM
  {
    id: 'v26_b3',
    exam: '2024.06.14/2',
    topic: 'v26_digit',
    title: '8-QAM: nettóból szimbólumsebesség és sáv',
    statement: `Egy 8-QAM-et (Quadrature Amplitude Modulation, kvadratúra-amplitúdómoduláció, $M=8$) használó digitális adatátviteli rendszerben 25%-os ($\\alpha=0{,}25$) emelt koszinuszos lekerekítettségű elemi jelet használnak az ISI (Intersymbol Interference, szimbólumközi áthallás) elkerülése érdekében. Hibajelzésre egy C(216, 180) paraméterű kódot használnak (180 hasznos bitre 216 átvitt). A felhasználók számára elérhető nettó bitsebesség $R_{b,\\mathrm{n}}=40\\ \\mathrm{Mbit/s}$ (Mbps).

- a) Határozza meg a rendszer szimbólumsebességét, $R_s$!
- b) Mekkora a jel sávszélessége, $B$?
- c) Rajzolja fel a rendszer konstellációs diagramját! Jelölje be a döntési küszöböket is!

**Rajz helyett (az appban):** a c) részben válaszd ki a konstellációt és a küszöböket, és számold ki az átlagteljesítményt.`,
    source: '2024.06.14-i vizsga, 2. feladat (3 pont; fotózott lap, üres)',
    start: `Most előre haladsz: nettóból bruttó, abból szimbólumsebesség, abból sáv.

- a) A kód a csatornán **több** bitet küld, mint a nettó: $\\cdot n/k$. Utána $\\log_28=3$ bit/szimbólum.
- b) A QAM vivős jel: $B=(1+\\alpha)R_s$.
- c) 8 pont: $4\\times2$-es téglalap, a küszöbök a pontok között félúton.`,
    steps: [
      {
        id: 'irany',
        prompt: 'a) Hogyan kapod a nettó bitsebességből a bruttót?',
        hints: ['A kód 180 hasznos bitet 216 bitként visz át. Melyik a nagyobb?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}\\cdot\\dfrac{n}{k}=R_{b,\\mathrm{n}}\\cdot\\dfrac{216}{180}$', correct: true },
            { text: '$R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}\\cdot\\dfrac{k}{n}=R_{b,\\mathrm{n}}\\cdot\\dfrac{180}{216}$', why: 'Ez a fordított irány (sávból nettó). A kódolt jel gyorsabb: a bruttó a **nagyobb**.' },
            { text: '$R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}$, a kód nem befolyásolja a sebességet', why: 'A kód 180 bitre 216-ot küld: a csatornán 1,2-szer annyi bit megy. Kód nélkül 13,33 MBd és 16,67 MHz jönne ki, ami hibás.' },
            { text: '$R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}+36\\ \\mathrm{bit/s}$', why: 'A 36 többletbit 180 bitenként jár, nem másodpercenként: arányos szorzó kell, $216/180$.' },
          ],
        },
        explain: 'Nettóból a bruttóhoz $n/k$-val **szorzunk** (a kódolt jel gyorsabb). Fordítva, sávból a nettóhoz $k/n$-nel.',
      },
      {
        id: 'brutto',
        prompt: 'a) Mekkora a bruttó bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['$R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}\\cdot\\dfrac{n}{k}$', '$40\\cdot\\dfrac{216}{180}$'],
        expected: { kind: 'number', value: 48, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 33.33, unit: 'Mbit/s' }, msg: '$k/n$-nel szoroztál. Nettóból bruttó: $\\cdot n/k=216/180=1{,}2$.' },
          { when: { kind: 'number', value: 40, unit: 'Mbit/s' }, msg: 'Ez a nettó. A kód miatt a csatornán $1{,}2$-szer több bit megy.' },
        ],
        explain: '**Képlet:** $R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}\\cdot\\dfrac nk$. **Behelyettesítés:** $R_{b,\\mathrm{n}}\\mapsto40\\ \\mathrm{Mbit/s}$, $n/k\\mapsto216/180$. **Számolva:** $R_{b,\\mathrm{br}}=48\\ \\mathrm{Mbit/s}$.',
      },
      {
        id: 'Rs',
        prompt: 'a) Mekkora a szimbólumsebesség?',
        placeholder: 'MBd',
        hints: ['$R_s=\\dfrac{R_{b,\\mathrm{br}}}{\\log_2M}$', '$\\dfrac{48\\cdot10^6}{3}$'],
        expected: { kind: 'number', value: 16, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 13.33, unit: 'MBd' }, msg: 'A kódot kihagytad ($40/3$). A bruttóval számolj: $48/3$.' },
          { when: { kind: 'number', value: 6, unit: 'MBd' }, msg: '$M=8$-cal osztottál. Egy szimbólum $\\log_28=3$ bitet visz.' },
        ],
        explain: '**Képlet:** $R_s=\\dfrac{R_{b,\\mathrm{br}}}{\\log_2M}$. **Behelyettesítés:** $R_{b,\\mathrm{br}}\\mapsto48\\ \\mathrm{Mbit/s}$, $M\\mapsto8$. **Számolva:** $R_s=16\\ \\mathrm{MBd}$.',
      },
      {
        id: 'B',
        prompt: 'b) Mekkora a jel sávszélessége?',
        placeholder: 'MHz',
        hints: ['Vivős jel, emelt koszinusz.', '$B=(1+\\alpha)R_s$', '$1{,}25\\cdot16\\ \\mathrm{MHz}$'],
        expected: { kind: 'number', value: 20, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: 'MHz' }, msg: 'Ez az alapsávi $(1+\\alpha)R_s/2$. A QAM vivős jel: $B=(1+\\alpha)R_s$.' },
          { when: { kind: 'number', value: 16.67, unit: 'MHz' }, msg: 'Ez kód nélkül jön ki ($13{,}33\\cdot1{,}25$). A bruttóból számolt $R_s=16\\ \\mathrm{MBd}$ kell.' },
          { when: { kind: 'number', value: 16, unit: 'MHz' }, msg: 'Kimaradt a lekerekítés: $B=(1+\\alpha)R_s$, $\\alpha=0{,}25$.' },
        ],
        explain: '**Képlet:** $B=(1+\\alpha)R_s$. **Behelyettesítés:** $\\alpha\\mapsto0{,}25$, $R_s\\mapsto16\\ \\mathrm{MBd}$. **Számolva:** $B=20\\ \\mathrm{MHz}$ (a vivő körül $\\pm10\\ \\mathrm{MHz}$).',
      },
      {
        id: 'konst',
        prompt: 'c) Melyik a 8-QAM konstellációja (egyszerű döntéssel)?',
        hints: ['8 pont rácson: hányszor hány?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$4\\times2$-es téglalap: $I\\in\\{\\pm1,\\pm3\\}$, $Q\\in\\{\\pm1\\}$', correct: true },
            { text: '$3\\times3$-as rács: $I,Q\\in\\{-2,0,2\\}$', why: 'Ez 9 pont, nem 8.' },
            { text: '8 pont az $I$ tengelyen: $I\\in\\{\\pm1,\\pm3,\\pm5,\\pm7\\}$, $Q=0$', why: 'Ez 8 szintű ASK/PAM, nem QAM: a $Q$ irányt nem használja, ugyanakkora $d_{\\min}$-hez átlagosan 21 egység teljesítmény kell (a téglalapnál 6).' },
            { text: '$2\\times2$-es rács, minden pontban két amplitúdó', why: 'A $2\\times2$-es rács 4 pont (QPSK); a pontok nem „duplázhatók” ugyanazon a helyen.' },
          ],
        },
        explain: 'A $4\\times2$-es téglalapnál az $I$ egy 4 szintű, a $Q$ egy 2 szintű PAM-ként dönthető, $d_{\\min}=2$. Gray-kódolással a szomszédos pontok egy bitben térnek el.',
      },
      {
        id: 'kuszob',
        prompt: 'c) Hol vannak a döntési küszöbök a $4\\times2$-es 8-QAM-ben?',
        hints: ['Félúton a szomszédos pontok között, tengelyenként.'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$I=0,\\pm2$ és $Q=0$', correct: true },
            { text: '$I=\\pm1,\\pm3$ és $Q=\\pm1$', why: 'Ezek a pontok koordinátái, nem a küszöbök.' },
            { text: 'Csak $I=0$ és $Q=0$', why: 'Ez a QPSK küszöbrendszere: az $I=\\pm1$ és $\\pm3$-as pontokat nem választaná szét.' },
            { text: '$I=0,\\pm4$ és $Q=0$', why: 'A $\\pm1$ és $\\pm3$ közötti küszöb félúton, $\\pm2$-nél van.' },
          ],
        },
        explain: '$I$ irányban a $-3,-1,1,3$ pontok közt félúton: $I=-2,0,2$; $Q$ irányban a $\\pm1$ közt: $Q=0$.',
      },
      {
        id: 'P',
        prompt: 'c) Mekkora a $4\\times2$-es 8-QAM átlagteljesítménye ($A=1$ egységben, $P=\\frac18\\sum(I_i^2+Q_i^2)$)?',
        hints: ['4 belső pont: $1+1=2$; 4 külső pont: $9+1=10$.', '$P=\\dfrac{4\\cdot2+4\\cdot10}{8}$'],
        expected: { kind: 'number', value: 6, unit: '', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 10, unit: '' }, msg: 'Ez csak a külső pontok energiája. Átlagolj mind a 8 pontra.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'A $Q$-komponenst kihagytad: minden pontban $Q^2=1$ is hozzájön.' },
        ],
        explain: '**Képlet:** $P=\\frac18\\sum(I_i^2+Q_i^2)$. **Behelyettesítés:** $4\\cdot2+4\\cdot10=48$. **Számolva:** $P=6A^2$. (Ugyanakkora $d_{\\min}$-nel van $5{,}25A^2$-es elrendezés is, de bonyolultabb döntési tartományokkal.)',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R_{b,\\mathrm{br}}=40\\cdot\\frac{216}{180}=48$ Mbit/s, $R_s=48/3=16$ MBd |
| b) | $B=16\\cdot1{,}25=20$ MHz |
| c) | $4\\times2$-es 8-QAM ($I=\\pm1,\\pm3$; $Q=\\pm1$), küszöbök $I=0,\\pm2$, $Q=0$; $P=6A^2$ |

**Csapda:** a kód nélküli számolás (13,33 MBd, 16,67 MHz) hibás: nettóból bruttóhoz $n/k$-val **szorzunk**. Vivős jelnél $B=(1+\\alpha)R_s$.`,
  },
  // ===================================================================== 4. 4-QAM, 300 MHz
  {
    id: 'v26_b4',
    exam: '2026.06.02/2',
    topic: 'v26_digit',
    title: '4-QAM, 300 MHz, RS(206,188)',
    statement: `Egy 4-QAM-et (Quadrature Amplitude Modulation, kvadratúra-amplitúdómoduláció, $M=4$) használó digitális adatátviteli rendszerben 20%-os ($\\alpha=0{,}2$) emelt koszinuszos lekerekítettségű elemi jelet használnak az ISI (Intersymbol Interference, szimbólumközi áthallás) elkerülése érdekében. A jel által elfoglalt sávszélesség $B=300\\ \\mathrm{MHz}$. Hibajelzésre egy C(206, 188) paraméterű RS (Reed–Solomon) kódot használnak (206 átvitt bájtból 188 hasznos).

- a) Mekkora a rendszerben az elérhető maximális szimbólumsebesség, $R_s$?
- b) Mekkora a rendszerben a felhasználók számára elérhető maximális nettó bitsebesség, $R_{b,\\mathrm{n}}$?`,
    source: '2026.06.02-i elővizsga, 2. feladat (2 pont; fotózott lap, üres)',
    start: `Ugyanaz a menet, mint a 32QAM-es feladatban: sávból szimbólumsebesség, abból bruttó, abból nettó.

- a) Az „elfoglalt sávszélesség” a vivős jel teljes (kétoldalas) sávja: $R_s=B/(1+\\alpha)$.
- b) 4-QAM: $\\log_24=2$ bit/szimbólum; a kód $188/206$ arányt hagy hasznosnak.`,
    steps: [
      {
        id: 'Rs',
        prompt: 'a) Mekkora a maximális szimbólumsebesség?',
        placeholder: 'MBd',
        hints: ['Vivős jel: $B=(1+\\alpha)R_s$.', '$R_s=\\dfrac{B}{1+\\alpha}$', '$\\dfrac{300\\cdot10^6}{1{,}2}$'],
        expected: { kind: 'number', value: 250, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'MBd' }, msg: 'Ez $2B/(1+\\alpha)$, az alapsávi képlet. Az elfoglalt sáv a vivős jel teljes sávja: $R_s=B/(1+\\alpha)$.' },
          { when: { kind: 'number', value: 300, unit: 'MBd' }, msg: 'Kimaradt a lekerekítés: $R_s=B/(1+\\alpha)$.' },
          { when: { kind: 'number', value: 360, unit: 'MBd' }, msg: 'Szoroztál $(1+\\alpha)$-val. $B=(1+\\alpha)R_s$, tehát $R_s=B/(1+\\alpha)$.' },
        ],
        explain: '**Képlet:** $R_s=\\dfrac{B}{1+\\alpha}$. **Behelyettesítés:** $B\\mapsto300\\cdot10^6\\ \\mathrm{Hz}$, $\\alpha\\mapsto0{,}2$. **Számolva:** $R_s=250\\ \\mathrm{MBd}$.',
      },
      {
        id: 'brutto',
        prompt: 'b) Mekkora a bruttó bitsebesség, $R_{b,\\mathrm{br}}$?',
        placeholder: 'Mbit/s',
        hints: ['$R_{b,\\mathrm{br}}=R_s\\log_2M$', '$250\\cdot10^6\\cdot2$'],
        expected: { kind: 'number', value: 500, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1000, unit: 'Mbit/s' }, msg: '$M=4$-gyel szoroztál. A 4-QAM (QPSK) szimbóluma $\\log_24=2$ bitet visz.' },
          { when: { kind: 'number', value: 250, unit: 'Mbit/s' }, msg: 'Egy bitet számoltál szimbólumonként. A 4-QAM 2 bitet visz.' },
        ],
        explain: '**Képlet:** $R_{b,\\mathrm{br}}=R_s\\log_2M$. **Behelyettesítés:** $R_s\\mapsto250\\ \\mathrm{MBd}$, $M\\mapsto4$. **Számolva:** $R_{b,\\mathrm{br}}=500\\ \\mathrm{Mbit/s}$.',
      },
      {
        id: 'netto',
        prompt: 'b) Mekkora a nettó bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['A nettó a kisebb.', '$R_{b,\\mathrm{n}}=R_{b,\\mathrm{br}}\\cdot\\dfrac kn$', '$500\\cdot\\dfrac{188}{206}$'],
        expected: { kind: 'number', value: 456.3, unit: 'Mbit/s', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 450, unit: 'Mbit/s' }, msg: 'A $188/206$-ot $0{,}9$-re kerekítetted. Pontosan $0{,}9126$-tal számolj.' },
          { when: { kind: 'number', value: 547.9, unit: 'Mbit/s' }, msg: 'Fordítva szoroztál ($n/k$). A nettó a **kisebb**: $\\cdot188/206$.' },
          { when: { kind: 'number', value: 912.6, unit: 'Mbit/s' }, msg: 'A kódarány jó, de az alapsávi képletből kapott 500 MBd-dal indultál. $R_s=250\\ \\mathrm{MBd}$.' },
        ],
        explain: `**Képlet:** $R_{b,\\mathrm{n}}=R_s\\log_2M\\cdot\\dfrac kn$

**Behelyettesítés:** $R_s\\mapsto250\\ \\mathrm{MBd}$, $\\log_2M\\mapsto2$, $k/n\\mapsto188/206$

**Számolva:** $R_{b,\\mathrm{n}}=500\\cdot0{,}9126\\approx456{,}3\\ \\mathrm{Mbit/s}$. Ugyanaz a szám, mint a 32QAM-es feladatban (ott kbit/s-ban): ott $\\frac{140}{1{,}4}\\cdot5$, itt $\\frac{300}{1{,}2}\\cdot2$ adja az 500-at.`,
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R_s=300\\ \\mathrm{MHz}/1{,}2=250$ MBd |
| b) | $R_{b,\\mathrm{br}}=500$ Mbit/s, $R_{b,\\mathrm{n}}=500\\cdot\\frac{188}{206}\\approx456{,}3$ Mbit/s |

**Csapdák:** az elfoglalt sáv a vivős jel teljes sávja ($R_s=B/(1+\\alpha)$, nem $2B/(1+\\alpha)$); $188/206\\approx0{,}9126$, nem $0{,}9$ (az 450 Mbit/s-ot adna).`,
  },
  // ===================================================================== 5. 64QAM, FEC 3/4
  {
    id: 'v26_b5',
    exam: '2026/2. vizsga/6',
    topic: 'v26_digit',
    title: '64QAM, FEC 3/4: milyen lehet a lekerekítés?',
    statement: `A forrásnál $R_{b,\\mathrm{n}}=72\\ \\mathrm{Mbit/s}$ (Mbps) adatsebességű adatátviteli rendszerünkben 64QAM (Quadrature Amplitude Modulation, kvadratúra-amplitúdómoduláció, $M=64$) modulációt és a szimbólumközi áthallás elkerülése érdekében emelt koszinuszosan lekerekített spektrumú elemi jelet alkalmazunk. A hibavédelemhez alkalmazott FEC-arány (Forward Error Correction, előre hibajavító kódolás) $3/4$ (3 hasznos bitre 4 átvitt).

- a) Mekkora a szimbólumsebesség, $R_s$?
- b) Milyen paraméterű lehet az emelt koszinuszosan lekerekített spektrumú elemi jel (milyen $\\alpha$ lekerekítési tényező), ha a rendelkezésre álló sávszélesség $B=30\\ \\mathrm{MHz}$?`,
    source: '2026-os 2. vizsga, 6. feladat (2 pont; fotó, a megoldás kitakarva)',
    start: `A 72 Mbit/s a forrásnál mért, tehát **nettó**.

- a) A FEC után a csatornán több bit megy: $R_{b,\\mathrm{br}}=R_{b,\\mathrm{n}}/\\text{FEC}$, majd $R_s=R_{b,\\mathrm{br}}/\\log_264$.
- b) A vivős jel $(1+\\alpha)R_s$ széles; ennek bele kell férnie a 30 MHz-be. Ebből $\\alpha$ felső korlátja; ellenőrizd, hogy $0\\le\\alpha\\le1$.`,
    steps: [
      {
        id: 'brutto',
        prompt: 'a) Mekkora a bruttó (csatorna-) bitsebesség, $R_{b,\\mathrm{br}}$?',
        placeholder: 'Mbit/s',
        hints: ['A FEC 3 hasznos bitre 4-et küld: a csatornán több bit megy.', '$R_{b,\\mathrm{br}}=\\dfrac{R_{b,\\mathrm{n}}}{\\text{FEC}}$', '$\\dfrac{72}{3/4}$'],
        expected: { kind: 'number', value: 96, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 54, unit: 'Mbit/s' }, msg: 'Szoroztál a FEC-aránnyal. A FEC a nettót **osztja**: $72/0{,}75$.' },
          { when: { kind: 'number', value: 72, unit: 'Mbit/s' }, msg: 'Ez a forrás (nettó) sebessége. A FEC miatt a csatornán $4/3$-szor több bit megy.' },
        ],
        explain: '**Képlet:** $R_{b,\\mathrm{br}}=\\dfrac{R_{b,\\mathrm{n}}}{\\text{FEC}}$. **Behelyettesítés:** $R_{b,\\mathrm{n}}\\mapsto72\\ \\mathrm{Mbit/s}$, $\\text{FEC}\\mapsto3/4$. **Számolva:** $R_{b,\\mathrm{br}}=96\\ \\mathrm{Mbit/s}$.',
      },
      {
        id: 'Rs',
        prompt: 'a) Mekkora a szimbólumsebesség?',
        placeholder: 'MBd',
        hints: ['$R_s=\\dfrac{R_{b,\\mathrm{br}}}{\\log_2M}$', '$\\dfrac{96\\cdot10^6}{6}$'],
        expected: { kind: 'number', value: 16, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 12, unit: 'MBd' }, msg: 'A FEC-et kihagytad ($72/6$). A bruttóval számolj: $96/6$.' },
          { when: { kind: 'number', value: 9, unit: 'MBd' }, msg: 'A FEC-cel szoroztál ($54/6$). Helyesen a bruttó $72/0{,}75=96$ Mbit/s.' },
          { when: { kind: 'number', value: 1.5, unit: 'MBd' }, msg: '$M=64$-gyel osztottál. Egy szimbólum $\\log_264=6$ bitet visz.' },
        ],
        explain: '**Képlet:** $R_s=\\dfrac{R_{b,\\mathrm{br}}}{\\log_2M}$. **Behelyettesítés:** $R_{b,\\mathrm{br}}\\mapsto96\\ \\mathrm{Mbit/s}$, $M\\mapsto64$. **Számolva:** $R_s=16\\ \\mathrm{MBd}$ ($T=1/R_s=62{,}5\\ \\mathrm{ns}$).',
      },
      {
        id: 'alfa',
        prompt: 'b) Legfeljebb mekkora lehet a lekerekítési tényező, $\\alpha_{\\max}$?',
        hints: ['A vivős jel sávja nem lépheti túl a 30 MHz-et.', '$(1+\\alpha)R_s\\le B\\ \\Rightarrow\\ \\alpha\\le\\dfrac{B}{R_s}-1$', '$\\dfrac{30}{16}-1$'],
        expected: { kind: 'number', value: 0.875, unit: '', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'FEC nélküli $R_s=12\\ \\mathrm{MBd}$-dal számoltál. Az $\\alpha\\le1$, ez jelzi a hibát: $R_s=16\\ \\mathrm{MBd}$.' },
          { when: { kind: 'number', value: 2.75, unit: '' }, msg: 'Az alapsávi $(1+\\alpha)R_s/2$-t használtad. A QAM vivős jel: $(1+\\alpha)R_s\\le B$.' },
          { when: { kind: 'number', value: 1.875, unit: '' }, msg: 'Ez $B/R_s=1+\\alpha$. A lekerekítés ennél 1-gyel kisebb.' },
        ],
        explain: `**Képlet:** $(1+\\alpha)R_s\\le B\\ \\Rightarrow\\ \\alpha\\le\\dfrac{B}{R_s}-1$

**Behelyettesítés:** $B\\mapsto30\\ \\mathrm{MHz}$, $R_s\\mapsto16\\ \\mathrm{MBd}$

**Számolva:** $\\alpha\\le1{,}875-1=0{,}875$. Pl. $\\alpha=0{,}35$-tel a sáv $16\\cdot1{,}35=21{,}6\\ \\mathrm{MHz}$, ez belefér.`,
      },
      {
        id: 'mitlehet',
        prompt: 'b) Mit mondhatunk az elemi jel paramétereiről?',
        hints: ['Az $\\alpha=0$ ideális aluláteresztő. Megvalósítható?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$0<\\alpha\\le0{,}875$ (pl. $0{,}35$); a félérték a vivőtől $\\pm R_s/2=\\pm8$ MHz-re van', correct: true },
            { text: 'Bármilyen $0\\le\\alpha\\le1$ megfelel, a félérték $\\pm15$ MHz-nél van', why: '$\\alpha=1$-gyel a sáv 32 MHz, nem fér bele a 30-ba. A $\\pm15$ MHz a sáv széle a határesetben, a félérték mindig $\\pm R_s/2=\\pm8$ MHz.' },
            { text: 'Csak $\\alpha=0$, mert így a legkeskenyebb a jel', why: 'Az $\\alpha=0$ (ideális aluláteresztő) nem valósítható meg; és nem is kell, 30 MHz bőven elég.' },
            { text: '$\\alpha\\le1{,}5$ (pl. $1{,}2$); a félérték $\\pm6$ MHz-nél van', why: 'Ez FEC nélkül ($R_s=12$ MBd) jönne ki, és $\\alpha\\le1$ amúgy is kötelező: ez jelzi a hibát.' },
          ],
        },
        explain: 'A Nyquist-félérték a vivő körül $\\pm R_s/2=\\pm8$ MHz-nél rögzített, csak a lekerekítés választható: a sáv széle $\\pm(1+\\alpha)\\cdot8\\ \\mathrm{MHz}\\le\\pm15\\ \\mathrm{MHz}$. Az $\\alpha=0$ nem valósítható meg, így $0<\\alpha\\le0{,}875$.',
      },
      {
        id: 'felertek',
        prompt: 'b) A vivőtől milyen távol van a spektrum félértékpontja (rajz helyett)?',
        placeholder: 'MHz',
        hints: ['A félérték a Nyquist-frekvencián van, $\\alpha$-tól függetlenül.', '$R_s/2$'],
        expected: { kind: 'number', value: 8, unit: 'MHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 15, unit: 'MHz' }, msg: 'A $\\pm15$ MHz a sáv széle a határesetben ($\\alpha=0{,}875$). A félérték $\\pm R_s/2$-nél van.' },
          { when: { kind: 'number', value: 16, unit: 'MHz' }, msg: 'Ez $R_s$. A félérték a vivőtől $R_s/2$-re van mindkét oldalon.' },
        ],
        explain: '**Képlet:** $\\Delta f_{1/2}=R_s/2$. **Behelyettesítés:** $R_s\\mapsto16\\ \\mathrm{MBd}$. **Számolva:** $\\pm8\\ \\mathrm{MHz}$ a vivő körül. A rajzon: félérték $\\pm8$ MHz, sávszél $\\pm(1+\\alpha)\\cdot8$ MHz.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R_{b,\\mathrm{br}}=72/(3/4)=96$ Mbit/s, $R_s=96/6=16$ MBd |
| b) | $16(1+\\alpha)\\le30\\Rightarrow\\alpha\\le0{,}875$; félérték $\\pm8$ MHz a vivő körül; pl. $\\alpha=0{,}35$ (21,6 MHz) |

**Csapdák:** a FEC-arány a nettót **osztja** ($72/0{,}75=96$, nem $72\\cdot0{,}75=54$). FEC nélkül $\\alpha\\le1{,}5$ jönne ki, ami értelmetlen ($\\alpha\\le1$). Az $\\alpha=0$ nem valósítható meg.`,
  },
  // ===================================================================== 6. DVB-T + FM
  {
    id: 'v26_b6',
    exam: '2024.06.21/5',
    topic: 'v26_digit',
    title: 'Bergengócia: gombfoci DVB-T-n és FM-sztereón',
    statement: `Bergengóciában a legnépszerűbb sport a gombfoci.

- a) A hivatásos bajnokság utolsó fordulójának összes párhuzamos mérkőzését 1 DVB-T (Digital Video Broadcasting – Terrestrial, földfelszíni digitális televízió) multiplexen akarják közvetíteni. A bergengóc médiaszabályozás szerint egy SD (Standard Definition, normál felbontású) TV-adás bitsebessége $R_{b,\\mathrm{TV}}=2\\ \\mathrm{Mbit/s}$. Bergengóciában is $N=6048$ OFDM-vivőt (Orthogonal Frequency Division Multiplexing, ortogonális frekvenciaosztásos nyalábolás) használnak információtovábbításra, a (hasznos) szimbólumidő $T_u=896\\ \\mathrm{\\mu s}$, a FEC-arány (Forward Error Correction, előre hibajavító kódolás) $5/6$, a GI (Guard Interval, védőintervallum) $1/8$, a moduláció 64QAM (Quadrature Amplitude Modulation, kvadratúra-amplitúdómoduláció), a hibavédő kódolás RS(255, 223) (Reed–Solomon). Hány mérkőzést tudnak párhuzamosan sugározni?
- b) Az éremátadást az FM (Frequency Modulation, frekvenciamodulációs) sztereó rádió is közvetíti. A himnusz végén a tenor kizárólag a bal oldali mikrofonba ($L$) a magas E-t (659,25 Hz), az alt kizárólag a jobb oldaliba ($R$) a G-t (392 Hz) tartja ki hosszan. Milyen frekvenciakomponenseket tartalmaz ekkor a sztereó multiplex jel?`,
    source: '2024.06.21-i vizsga, 5. feladat (2 pont); szó szerint 2025.01.09, 4. feladat (hallgatói másolat, ott az a) 2 pont)',
    start: `- a) Egy OFDM-szimbólum a védőintervallummal együtt $T_u(1+GI)$ ideig tart; ez alatt mind a 6048 vivő visz egy 64QAM-szimbólumot. Ebből az összes vivőre vett $R_s$, majd $\\cdot\\log_264$ a bruttó, mindkét hibavédelemmel szorozva a nettó. Végül osztás 2 Mbit/s-mal, **lefelé** kerekítve.
- b) A multiplex jel: $M=L+R$ alapsávban, 19 kHz-es pilot, és $S=L-R$ vivő nélküli kétoldalsávos AM-mel a 38 kHz-es (elnyomott) segédvivő körül. Mindkét hang megjelenik $M$-ben és $S$-ben is.`,
    steps: [
      {
        id: 'Ts',
        prompt: 'a) Mennyi ideig tart egy OFDM-szimbólum a védőintervallummal együtt?',
        placeholder: 'µs',
        hints: ['A GI a szimbólumot meghosszabbítja.', '$T_s=T_u(1+GI)$', '$896\\cdot1{,}125\\ \\mathrm{\\mu s}$'],
        expected: { kind: 'number', value: 1008, unit: 'µs', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 896, unit: 'µs' }, msg: 'Ez a hasznos szimbólumidő. A védőintervallum ($T_u/8$) is hozzájön.' },
          { when: { kind: 'number', value: 784, unit: 'µs' }, msg: 'Levontad a GI-t. A védőintervallum **meghosszabbítja** a szimbólumot: $T_u(1+GI)$.' },
        ],
        explain: '**Képlet:** $T_s=T_u(1+GI)$. **Behelyettesítés:** $T_u\\mapsto896\\ \\mathrm{\\mu s}$, $GI\\mapsto1/8$. **Számolva:** $T_s=1008\\ \\mathrm{\\mu s}$.',
      },
      {
        id: 'Rs',
        prompt: 'a) Mekkora az összes vivőre vett szimbólumsebesség?',
        placeholder: 'MBd',
        hints: ['$T_s$ alatt mind a 6048 vivő visz egy szimbólumot.', '$R_s=\\dfrac{N}{T_u(1+GI)}$', '$\\dfrac{6048}{1008\\cdot10^{-6}\\ \\mathrm{s}}$'],
        expected: { kind: 'number', value: 6, unit: 'MBd', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 6.75, unit: 'MBd' }, msg: 'A GI-t kihagytad ($6048/896\\ \\mathrm{\\mu s}$). $T_u(1+GI)=1008\\ \\mathrm{\\mu s}$-mal oszd.' },
        ],
        explain: '**Képlet:** $R_s=\\dfrac{N}{T_u(1+GI)}$. **Behelyettesítés:** $N\\mapsto6048$, $T_u(1+GI)\\mapsto1008\\cdot10^{-6}\\ \\mathrm{s}$. **Számolva:** $R_s=6\\ \\mathrm{MBd}$.',
      },
      {
        id: 'brutto',
        prompt: 'a) Mekkora a bruttó bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['$R_{b,\\mathrm{br}}=R_s\\log_2M$', '$6\\cdot10^6\\cdot6$'],
        expected: { kind: 'number', value: 36, unit: 'Mbit/s', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 384, unit: 'Mbit/s' }, msg: '$M=64$-gyel szoroztál. Egy 64QAM-szimbólum $\\log_264=6$ bitet visz.' },
        ],
        explain: '**Képlet:** $R_{b,\\mathrm{br}}=R_s\\log_2M$. **Behelyettesítés:** $R_s\\mapsto6\\ \\mathrm{MBd}$, $M\\mapsto64$. **Számolva:** $R_{b,\\mathrm{br}}=36\\ \\mathrm{Mbit/s}$.',
      },
      {
        id: 'netto',
        prompt: 'a) Mekkora a nettó (felhasználói) bitsebesség?',
        placeholder: 'Mbit/s',
        hints: ['Mindkét hibavédelem csökkenti a hasznos sebességet: mindkettővel szorozni kell.', '$R_{b,\\mathrm{n}}=R_{b,\\mathrm{br}}\\cdot\\text{FEC}\\cdot\\dfrac{k}{n}$', '$36\\cdot\\dfrac56\\cdot\\dfrac{223}{255}$'],
        expected: { kind: 'number', value: 26.24, unit: 'Mbit/s', tol: 0.002 },
        mistakes: [
          { when: { kind: 'number', value: 30, unit: 'Mbit/s' }, msg: 'Az RS-kódot kihagytad. Szorozz még $223/255$-tel is.' },
          { when: { kind: 'number', value: 31.48, unit: 'Mbit/s' }, msg: 'A FEC-et ($5/6$) kihagytad. Mindkét hibavédelemmel szorozni kell.' },
          { when: { kind: 'number', value: 49.39, unit: 'Mbit/s' }, msg: 'Osztottál a kódarányokkal. A nettó a **kisebb**: szorozni kell velük.' },
        ],
        explain: `**Képlet:** $R_{b,\\mathrm{n}}=R_{b,\\mathrm{br}}\\cdot\\text{FEC}\\cdot\\dfrac kn$

**Behelyettesítés:** $R_{b,\\mathrm{br}}\\mapsto36\\ \\mathrm{Mbit/s}$, $\\text{FEC}\\mapsto5/6$, $k/n\\mapsto223/255$

**Számolva:** $R_{b,\\mathrm{n}}=30\\cdot0{,}8745\\approx26{,}24\\ \\mathrm{Mbit/s}$.`,
      },
      {
        id: 'db',
        prompt: 'a) Hány mérkőzést tudnak párhuzamosan sugározni?',
        hints: ['Csak egész adás fér el.', '$N_\\mathrm{m}=\\left\\lfloor\\dfrac{R_{b,\\mathrm{n}}}{R_{b,\\mathrm{TV}}}\\right\\rfloor$', '$26{,}24/2=13{,}12$'],
        expected: { kind: 'number', value: 13, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 14, unit: '' }, msg: 'Felfelé kerekítettél. 14 adás 28 Mbit/s-ot kérne, de csak 26,24 van: **lefelé** kell kerekíteni.' },
          { when: { kind: 'number', value: 15, unit: '' }, msg: 'Az RS-kódot kihagytad (30 Mbit/s / 2). A nettó 26,24 Mbit/s.' },
          { when: { kind: 'number', value: 18, unit: '' }, msg: 'A bruttó 36 Mbit/s-mal osztottál. A hibavédelem helyet foglal: a nettó 26,24 Mbit/s.' },
        ],
        explain: '**Képlet:** $N_\\mathrm{m}=\\lfloor R_{b,\\mathrm{n}}/R_{b,\\mathrm{TV}}\\rfloor$. **Behelyettesítés:** $R_{b,\\mathrm{n}}\\mapsto26{,}24\\ \\mathrm{Mbit/s}$, $R_{b,\\mathrm{TV}}\\mapsto2\\ \\mathrm{Mbit/s}$. **Számolva:** $\\lfloor13{,}12\\rfloor=13$ **mérkőzés**. A 2025.01.09-i hallgatói megoldás (13) helyes.',
      },
      {
        id: 'mpx',
        prompt: 'b) Melyik a sztereó multiplex jel felépítése?',
        hints: ['Mi van alapsávban, mi a pilot, és hogyan kerül fel a különbségi jel?'],
        expected: {
          kind: 'choice',
          options: [
            { text: '$L+R$ alapsávban, 19 kHz-es pilot, $L-R$ elnyomott vivős DSB a 38 kHz körül', correct: true },
            { text: '$L+R$ alapsávban, 19 kHz-es pilot, $L-R$ AM-mel a 38 kHz körül, a vivővel együtt', why: 'A 38 kHz-es segédvivő el van nyomva (DSB-SC), nincs a jelben; a vevő a 19 kHz-es pilotból állítja elő duplázással.' },
            { text: '$L$ alapsávban, 19 kHz-es pilot, $R$ elnyomott vivős DSB a 38 kHz körül', why: 'Monó kompatibilitás miatt az alapsávban az összeg ($L+R$) van, a segédvivőn a különbség ($L-R$).' },
            { text: '$L+R$ alapsávban, $L-R$ a 38 kHz körül, RDS az 57 kHz-en', why: 'A 19 kHz-es pilot hiányzik, az RDS pedig nem a sztereó jel része (és itt nincs adat).' },
          ],
        },
        explain: '$M=L+R$ (0–15 kHz), pilot 19 kHz, $S=L-R$ elnyomott vivős kétoldalsávos AM-mel a 38 kHz körül (23–53 kHz). Mivel $L$ csak 659,25 Hz, $R$ csak 392 Hz, mindkét hang megjelenik $M$-ben és $S$-ben is.',
      },
      {
        id: 'fL',
        prompt: 'b) Mekkora frekvencián jelenik meg a tenor hangja (659,25 Hz) az $S$ jel **felső** oldalsávjában?',
        placeholder: 'kHz',
        hints: ['DSB: a moduláló frekvencia a segédvivő mindkét oldalán megjelenik.', '$38\\ \\mathrm{kHz}+f_L$'],
        expected: { kind: 'number', value: 38.65925, unit: 'kHz', tol: 0.0001 },
        mistakes: [
          { when: { kind: 'number', value: 37.34075, unit: 'kHz' }, msg: 'Ez az alsó oldalsáv ($38-0{,}65925$). A felső: $38+0{,}65925$.' },
          { when: { kind: 'number', value: 38.392, unit: 'kHz' }, msg: 'Ez az alt (392 Hz-es) hang felső vonala. A tenor 659,25 Hz.' },
        ],
        explain: '**Képlet:** $f=38\\ \\mathrm{kHz}+f_L$. **Behelyettesítés:** $f_L\\mapsto0{,}65925\\ \\mathrm{kHz}$. **Számolva:** $38{,}65925\\ \\mathrm{kHz}$. Az alsó vonal $37{,}34075$ kHz; az altéi $37{,}608$ és $38{,}392$ kHz.',
      },
      {
        id: 'darab',
        prompt: 'b) Hány frekvenciakomponensből (spektrumvonalból) áll a sztereó multiplex jel?',
        hints: ['$M$-ben 2 hang, 1 pilot, $S$-ben mindkét hang két oldalsávval.', '$2+1+4$'],
        expected: { kind: 'number', value: 7, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: '' }, msg: 'A 38 kHz-es segédvivőt is beszámoltad. Az el van nyomva, nincs a jelben.' },
          { when: { kind: 'number', value: 5, unit: '' }, msg: 'Az $S=L-R$ mindkét hangot tartalmazza, mindegyiket két oldalsávban: 4 vonal a 38 kHz körül.' },
          { when: { kind: 'number', value: 6, unit: '' }, msg: 'A 19 kHz-es pilot is a multiplex jel része.' },
        ],
        explain: '**Komponensek:** 392 Hz és 659,25 Hz ($L+R$); 19 kHz (pilot); 37,34075; 37,608; 38,392; 38,65925 kHz ($L-R$). Összesen **7**; a 38 kHz nincs benne. A 2025.01.09-i hallgatói megoldás (7 komponens) helyes.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $R_s=\\frac{6048}{1008\\ \\mathrm{\\mu s}}=6$ MBd; $36$ Mbit/s bruttó; $36\\cdot\\frac56\\cdot\\frac{223}{255}\\approx26{,}24$ Mbit/s; $\\lfloor26{,}24/2\\rfloor=$ **13 mérkőzés** |
| b) | 392 és 659,25 Hz ($L+R$); 19 kHz (pilot); 37,34075; 37,608; 38,392; 38,65925 kHz ($L-R$); a 38 kHz nincs |

**Csapdák:** a GI a szimbólumot **hosszabbítja** ($T_u(1+GI)$-vel osztunk); 13,12-ből 13 (lefelé); a 38 kHz-es segédvivő nincs a jelben; az RDS (57 kHz) nem a sztereó jel része.`,
  },
  // ===================================================================== 7. Kétutas terjedés
  {
    id: 'v26_b7',
    exam: '2026/2. vizsga/1',
    topic: 'v26_digit',
    title: 'Kétutas terjedés: zónahatár, szakaszcsillapítás, kioltások',
    statement: `Egy sík föld feletti kétutas rádió-összeköttetés adóantennájának magassága $h_T=50\\ \\mathrm{m}$, az üzemi frekvencia $f=300\\ \\mathrm{MHz}$, az adóantenna nyeresége $G_T=5\\ \\mathrm{dB}$; a vevőantenna magassága $h_R=2\\ \\mathrm{m}$, nyeresége $G_R=3\\ \\mathrm{dB}$; a reflexió tökéletes. ($\\pi^2\\cong10$)

- a) Milyen távol van az adóantennától az interferenciazóna határa, $r_0$?
- b) Mekkora a szakaszcsillapítás $a_\\mathrm{sz}$ értéke az interferenciazóna határán?
- c) Ha az interferenciazóna határától az adóantenna felé haladva megtesszük a távolság négyötödét és még egy lépést, akkor hányszor tapasztalunk kioltást?

**Feltevés:** a vevőantenna végig 2 m magasan marad, egy lépés kb. 1 m.`,
    source: '2026-os 2. vizsga, 1. feladat (fotó; a megoldás kitakarva)',
    start: `Tökéletes reflexióval $E_r/E_0=2\\lvert\\sin\\psi\\rvert$, ahol $\\psi=\\dfrac{2\\pi h_Th_R}{\\lambda r}$.

- a) $\\lambda=c/f$. A zónahatár a legtávolabbi **maximum** ($\\psi=\\pi/2$).
- b) A maximumban $E_r=2E_0$: a szabadtéri csillapításból $20\\lg2$ és a két nyereség jön le. A $\\pi^2\\cong10$ a $(4\\pi)^2\\approx160$-hoz kell.
- c) Előbb számold ki, **hol** állsz meg (a négyötöd a megtett út), aztán sorold fel a kioltásokat ($\\psi=k\\pi$) a zónahatár és a megállás között.`,
    steps: [
      {
        id: 'zona',
        prompt: 'a) Mi az interferenciazóna határa?',
        hints: ['Hol van az utolsó szélsőérték, ha az adótól távolodsz?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A legtávolabbi maximum ($\\psi=\\pi/2$); ennél messzebb a térerősség monoton csökken', correct: true },
            { text: 'A legtávolabbi kioltás ($\\psi=\\pi$); ennél messzebb már nincs kioltás', why: 'A legtávolabbi kioltás (200 m) még a zónán belül van; utána még jön egy maximum. A zónahatár az utolsó maximum.' },
            { text: 'Ahol $\\psi=1\\ \\mathrm{rad}$, mert ott kezd érvényes lenni a $\\sin\\psi\\approx\\psi$ közelítés', why: 'A $\\sin\\psi\\approx\\psi$ közelítés jóval a zónahatáron túl érvényes; a határ definíciója a legtávolabbi maximum.' },
            { text: 'A rádióhorizont, ahol a föld görbülete miatt megszűnik a rálátás', why: 'A feladat sík földet tételez fel; a zónahatár az interferencia (direkt + reflektált hullám) legtávolabbi maximuma.' },
          ],
        },
        explain: 'A zónahatáron $\\psi=\\pi/2$: itt van a legtávolabbi maximum, $E_r=2E_0$. Ennél messzebb $\\psi<\\pi/2$, és a térerősség monoton csökken.',
      },
      {
        id: 'r0',
        prompt: 'a) Milyen távol van a zónahatár az adótól?',
        placeholder: 'm',
        hints: ['$\\lambda=c/f=1\\ \\mathrm{m}$', '$\\psi=\\pi/2$: $r_0=\\dfrac{4h_Th_R}{\\lambda}$', '$\\dfrac{4\\cdot50\\cdot2}{1}$'],
        expected: { kind: 'number', value: 400, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 200, unit: 'm' }, msg: 'Ez a legtávolabbi **kioltás** ($\\psi=\\pi$, $2h_Th_R/\\lambda$). A zónahatár a legtávolabbi maximum: $4h_Th_R/\\lambda$.' },
          { when: { kind: 'number', value: 4000, unit: 'm' }, msg: 'A hullámhossz $\\lambda=3\\cdot10^8/300\\cdot10^6=1\\ \\mathrm{m}$, nem 0,1 m.' },
        ],
        explain: `**Képlet:** $\\lambda=\\dfrac cf,\\quad r_0=\\dfrac{4h_Th_R}{\\lambda}$

**Behelyettesítés:** $f\\mapsto300\\ \\mathrm{MHz}$ ($\\lambda=1\\ \\mathrm{m}$), $h_T\\mapsto50\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$

**Számolva:** $r_0=400\\ \\mathrm{m}$.`,
      },
      {
        id: 'asz',
        prompt: 'b) Mekkora a szakaszcsillapítás a zónahatáron ($\\pi^2\\cong10$)?',
        placeholder: 'dB',
        hints: [
          'A maximumban $E_r=2E_0$: a teljesítmény a szabadtéri négyszerese. A nyereségeket is levonjuk.',
          '$a_\\mathrm{sz}=10\\lg\\Bigl(\\dfrac{4\\pi r_0}{\\lambda}\\Bigr)^2-20\\lg2-G_T-G_R$',
          '$10\\lg(16\\cdot10\\cdot400^2)-6{,}02-5-3$',
        ],
        expected: { kind: 'number', value: 60.06, unit: 'dB', tol: 0.003, alt: [60] },
        mistakes: [
          { when: { kind: 'number', value: 68.06, unit: 'dB' }, msg: 'A nyereségeket ($5+3\\ \\mathrm{dB}$) nem vontad le. A szakaszcsillapítás a tárgy konvenciója szerint tartalmazza őket.' },
          { when: { kind: 'number', value: 66.08, unit: 'dB' }, msg: 'Ez a szabadtéri érték a nyereségekkel. A maximumban a kétutas terjedés még $20\\lg2=6{,}02\\ \\mathrm{dB}$-t javít.' },
          { when: { kind: 'number', value: 74.08, unit: 'dB' }, msg: 'Ez a szabadtéri csillapítás izotróp antennákkal. Vonj le $20\\lg2$-t (maximum) és a két nyereséget.' },
        ],
        explain: `**Képlet:** $a_\\mathrm{sz}=10\\lg\\Bigl(\\dfrac{4\\pi r_0}{\\lambda}\\Bigr)^2-20\\lg2-G_T-G_R$

**Behelyettesítés:** $r_0\\mapsto400\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$, $\\pi^2\\mapsto10$, $G_T\\mapsto5\\ \\mathrm{dB}$, $G_R\\mapsto3\\ \\mathrm{dB}$

**Számolva:** $a_\\mathrm{sz}=10\\lg(2{,}56\\cdot10^7)-14{,}02=74{,}08-14{,}02\\approx60\\ \\mathrm{dB}$ (pontos $\\pi$-vel 60,00 dB).`,
      },
      {
        id: 'hol',
        prompt: 'c) Milyen távol vagyunk az adótól, miután a zónahatártól megtettük a távolság négyötödét (a lépés nélkül)?',
        placeholder: 'm',
        hints: ['A négyötöd a **megtett út**, nem a hely.', '$r=r_0-\\frac45r_0$'],
        expected: { kind: 'number', value: 80, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 320, unit: 'm' }, msg: 'A 320 m a megtett út. Az adótól $400-320$ m-re vagyunk.' },
        ],
        explain: '**Képlet:** $r=r_0-\\frac45r_0$. **Behelyettesítés:** $r_0\\mapsto400\\ \\mathrm{m}$. **Számolva:** $r=80\\ \\mathrm{m}$, egy lépéssel kb. 79 m. Itt $\\psi=2{,}5\\pi$: éppen maximum.',
      },
      {
        id: 'kiolt1',
        prompt: 'c) Hol van az első kioltás a zónahatártól az adó felé haladva?',
        placeholder: 'm',
        hints: ['Kioltás: $\\psi=k\\pi$.', '$r_k=\\dfrac{2h_Th_R}{k\\lambda}$', '$k=1$: $\\dfrac{2\\cdot50\\cdot2}{1}$'],
        expected: { kind: 'number', value: 200, unit: 'm', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 400, unit: 'm' }, msg: 'A 400 m a zónahatár, ott maximum van ($\\psi=\\pi/2$). Kioltás $\\psi=\\pi$-nél.' },
        ],
        explain: '**Képlet:** $r_k=\\dfrac{2h_Th_R}{k\\lambda}$. **Behelyettesítés:** $h_T\\mapsto50\\ \\mathrm{m}$, $h_R\\mapsto2\\ \\mathrm{m}$, $\\lambda\\mapsto1\\ \\mathrm{m}$. **Számolva:** $r_k=200/k$ m: 200; 100; 66,7; … m.',
      },
      {
        id: 'db',
        prompt: 'c) Hány kioltást tapasztalunk 400 m-től kb. 79 m-ig?',
        hints: ['A kioltások: $200/k$ m. Melyek esnek 79 és 400 m közé?', '200 m, 100 m, 66,7 m …'],
        expected: { kind: 'number', value: 2, unit: '', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 0, unit: '' }, msg: 'A 320 m-t vetted helynek. Az adótól 80 m-re állsz meg; közben 200 és 100 m-nél kioltás van.' },
          { when: { kind: 'number', value: 3, unit: '' }, msg: 'A harmadik kioltás 66,7 m-nél van, odáig egy lépéssel (79 m) nem jutsz el.' },
          { when: { kind: 'number', value: 1, unit: '' }, msg: 'A 100 m-es kioltás is a 400–79 m szakaszra esik.' },
        ],
        explain: '$\\psi(80\\ \\mathrm{m})=200\\pi/80=2{,}5\\pi$: két teljes $\\pi$-n haladtunk át, tehát **2 kioltás** (200 m és 100 m). A következő 66,7 m-nél lenne.',
      },
    ],
    summary: `| kérdés | eredmény |
|---|---|
| a) | $\\lambda=1$ m, $r_0=4h_Th_R/\\lambda=400$ m |
| b) | $a_\\mathrm{sz}=74{,}08-6{,}02-5-3\\approx60$ dB |
| c) | 400 m → 80 m (+1 lépés): **2 kioltás** (200 m, 100 m); a következő 66,7 m-nél lenne |

**Csapdák:** a zónahatár a legtávolabbi **maximum** (400 m), nem a legtávolabbi kioltás (200 m); a „négyötöd” a megtett út, a hely $r=80$ m; a nyereségeket le kell vonni.`,
  },
]
