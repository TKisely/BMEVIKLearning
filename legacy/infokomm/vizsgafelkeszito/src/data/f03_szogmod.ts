import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f03_szogmod.tex (számok: szamitas/f03_szogmod.py)

export const tasks: Task[] = [
  // ------------------------------------------------------------------ 2009/2
  {
    id: 'e09_2',
    exam: '2009/2',
    topic: 'szogmod',
    title: 'FM modulátor: fázislöket, mi hogyan változik',
    statement: `Szinuszos jellel (alapfrekvenciája 1 kHz) vezérlünk egy frekvenciamodulált jelet előállító modulátort. A modulált jel vivőfrekvenciája 100 kHz, teljesítménye (50 ohmos terhelésen) 2 watt, frekvencialökete 5 kHz.

- a) Mekkora a modulált jel fázislökete? (4 pont)

Hányszorosára nő (illetve csökken) a modulált jel amplitúdója, teljesítménye, fázislökete és frekvencialökete,

- b) ha a moduláló jel effektív értéke a felére csökken? (2-2-2-2 pont)
- c) ha a moduláló jel frekvenciája a másfélszeresére nő? (2-2-2-2 pont)`,
    source: '2009.12.15. elővizsga, 2. feladat (VikWiki, szó szerint)',
    start: `Írd fel a szinuszosan modulált FM jel két kulcsösszefüggését, ezekből minden alkérdés kijön:

- **frekvencialöket** $\\Delta f=k_fU_m$: csak a moduláló jel **amplitúdójától** függ, a frekvenciájától nem;
- **fázislöket** $\\Delta\\varphi=\\Delta f/f_m$: a fázis a frekvenciaeltérés integrálja, ezért a moduláló frekvenciával osztódik.

Az FM jel burkolója állandó (amplitúdója és teljesítménye nem függ a modulációtól), ezért a b) és c) részben csak azt kell végiggondolnod, melyik képletben szerepel a megváltozott mennyiség. A 100 kHz-es vivő egyik kérdéshez sem kell.`,
    steps: [
      {
        id: 'dphi_kepl',
        prompt: 'a) Írd fel a fázislöket képletét szinuszos moduláló jelre a frekvencialökettel ($\\Delta f$, írd `Delta_f` vagy `Δf` alakban) és a moduláló frekvenciával (`f_m`)!',
        hints: [
          'A fázislöket a frekvencialöketből és a moduláló frekvenciából jön; gyorsabb modulációnál kisebb.',
        ],
        expected: { kind: 'formula', expr: 'Delta_f / f_m', vars: { Delta_f: [1, 10], f_m: [0.5, 5] } },
        mistakes: [
          { when: { kind: 'formula', expr: 'Delta_f * f_m', vars: { Delta_f: [1, 10], f_m: [0.5, 5] } }, msg: 'Fordítva: a fázislöketet a frekvencialöket és a moduláló frekvencia **hányadosa** adja. Gyorsabb modulációnál kevesebb idő jut a fázis felhalmozására, ezért $f_m$ a nevezőben van.' },
          { when: { kind: 'formula', expr: '2*pi*Delta_f / f_m', vars: { Delta_f: [1, 10], f_m: [0.5, 5] } }, msg: 'A $2\\pi$ nem kell (a fázis integrálásakor kiesik): $\\Delta\\varphi=\\Delta f/f_m$.' },
        ],
        explain: '$\\Delta\\varphi=\\beta=\\dfrac{\\Delta f}{f_m}$ (radiánban): a fázis a frekvenciaeltérés integrálja, és az integrálás $2\\pi f_m$-mel oszt.',
      },
      {
        id: 'dphi',
        prompt: 'a) Mekkora a modulált jel fázislökete?',
        placeholder: 'rad',
        hints: [
          'Melyik két adat kell a feladatból? A frekvencialöket és a moduláló frekvencia; a vivő nem.',
          '$\\Delta\\varphi=\\dfrac{5\\ \\mathrm{kHz}}{1\\ \\mathrm{kHz}}$',
        ],
        expected: { kind: 'number', value: 5, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 0.05, unit: 'rad' }, msg: 'Ez $\\Delta f/f_v$: a vivőfrekvenciával osztottál. A fázislöket a **moduláló** frekvenciával (1 kHz) osztott frekvencialöket.' },
          { when: { kind: 'number', value: 31.42, unit: 'rad' }, msg: 'A $2\\pi$ fölösleges: $\\Delta\\varphi=\\Delta f/f_m$, a $2\\pi$ az integrálásnál kiesik.' },
          { when: { kind: 'number', value: 0.2, unit: 'rad' }, msg: 'Fordítva osztottál ($f_m/\\Delta f$). A frekvencialöket van a számlálóban.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi=\\dfrac{\\Delta f}{f_m}$

**Behelyettesítés:** $\\Delta f\\mapsto5\\cdot10^{3}\\ \\mathrm{Hz}$, $f_m\\mapsto1\\cdot10^{3}\\ \\mathrm{Hz}$

**Számolva:** $\\Delta\\varphi=\\dfrac{5\\cdot10^{3}}{1\\cdot10^{3}}\\ \\mathrm{rad}=5\\ \\mathrm{rad}$

A modulált jel fázisa legfeljebb $\\pm5$ radiánnal (kb. $\\pm286^\\circ$-kal) tér el a modulálatlan vivőétől: szélessávú FM ($\\beta\\gg1$).`,
      },
      {
        id: 'b_df',
        prompt: 'b) A moduláló jel **effektív értéke** a felére csökken. Mekkora lesz a frekvencialöket?',
        placeholder: 'kHz',
        hints: [
          'Szinusznál az amplitúdó $U_m=\\sqrt2\\,U_{m,\\mathrm{eff}}$, tehát ha az effektív érték feleződik, az amplitúdó is.',
          'FM-nél $\\Delta f=k_fU_m$: a löket az amplitúdóval arányos. $\\Delta f_b=5\\ \\mathrm{kHz}/2$.',
        ],
        expected: { kind: 'number', value: 2.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'FM-nél a frekvencialöket a moduláló jel **amplitúdójával** arányos ($\\Delta f=k_fU_m$). Ha az effektív érték felére csökken, az amplitúdó is, így a löket is.' },
          { when: { kind: 'number', value: 3.536, unit: 'kHz' }, msg: 'Itt $\\sqrt2$-vel számoltál. Az effektív érték és a csúcsérték aránya állandó ($\\sqrt2$), tehát ha az egyik feleződik, a másik is pontosan feleződik.' },
          { when: { kind: 'number', value: 1.25, unit: 'kHz' }, msg: 'A löket az amplitúdóval **egyenesen** arányos, nem a négyzetével (az a teljesítmény lenne). Felére csökken, nem negyedére.' },
        ],
        explain: `**Képlet:** $\\Delta f_b=\\dfrac{\\Delta f}{2}$ (mert $\\Delta f=k_fU_m$, és $U_m$ feleződik)

**Behelyettesítés:** $\\Delta f\\mapsto5\\ \\mathrm{kHz}$

**Számolva:** $\\Delta f_b=5/2\\ \\mathrm{kHz}=2{,}5\\ \\mathrm{kHz}$ (×0,5)

A gyengébb moduláló jel kisebb frekvencia-„kilengést” okoz.`,
      },
      {
        id: 'b_dphi',
        prompt: 'b) Mekkora lesz ekkor a fázislöket?',
        placeholder: 'rad',
        hints: [
          '$\\Delta\\varphi_b=\\Delta f_b/f_m$, és a moduláló frekvencia nem változott (1 kHz).',
          '$\\Delta\\varphi_b=2{,}5\\ \\mathrm{kHz}/1\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 2.5, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'A fázislöket $\\Delta f/f_m$; a számláló (frekvencialöket) feleződött, a nevező nem változott, így a fázislöket is feleződik.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi_b=\\dfrac{\\Delta f_b}{f_m}$

**Behelyettesítés:** $\\Delta f_b\\mapsto2{,}5\\cdot10^{3}\\ \\mathrm{Hz}$, $f_m\\mapsto1\\cdot10^{3}\\ \\mathrm{Hz}$

**Számolva:** $\\Delta\\varphi_b=2{,}5\\ \\mathrm{rad}$ (×0,5)`,
      },
      {
        id: 'b_up',
        prompt: 'b) Hányszorosára változik a modulált jel amplitúdója és teljesítménye?',
        hints: ['Milyen az FM jel burkolója? Függ-e a moduláló jeltől a $P=U^2/(2R)$ teljesítmény?'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Mindkettő ×1: nem változik.', correct: true },
            { text: 'Az amplitúdó ×0,5, a teljesítmény ×0,25.', why: 'Ez AM-es gondolkodás. FM-nél a modulált jel amplitúdója állandó, a moduláló jel csak a pillanatnyi **frekvenciát** változtatja.' },
            { text: 'Az amplitúdó ×1, a teljesítmény ×0,5.', why: 'Állandó amplitúdójú (14,14 V-os) szinuszos jel teljesítménye $U^2/(2R)$, ez sem változhat. A Bessel-vonalak között másképp oszlik el, de az összeg 2 W marad.' },
            { text: 'Az amplitúdó ×1, a teljesítmény nő, mert keskenyebb lesz a sáv.', why: 'A sávszélesség csökken (Carson: 12 kHz → 7 kHz), de a teljesítmény nem függ tőle: $\\sum J_k^2=1$ minden $\\beta$-ra.' },
          ],
        },
        explain: 'Az FM jel burkolója állandó: $U=\\sqrt{2PR}\\approx14{,}14\\ \\mathrm{V}$, $P=2\\ \\mathrm{W}$ marad. A modulációtól csak az oszlik el másképp, hogy a teljesítmény melyik Bessel-vonalra mennyi jut ($\\sum_kJ_k^2=1$).',
      },
      {
        id: 'c_df',
        prompt: 'c) A moduláló jel **frekvenciája** másfélszeresére nő (1 kHz → 1,5 kHz), az amplitúdója nem változik. Mekkora lesz a frekvencialöket?',
        placeholder: 'kHz',
        hints: [
          'Szerepel-e $f_m$ a $\\Delta f=k_fU_m$ képletben?',
        ],
        expected: { kind: 'number', value: 5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7.5, unit: 'kHz' }, msg: 'Ez PM-nél lenne így (ott a fázislöket állandó, és $\\Delta f=\\Delta\\varphi f_m$ nő). FM-nél $\\Delta f=k_fU_m$, ebben $f_m$ nem szerepel.' },
          { when: { kind: 'number', value: 3.333, unit: 'kHz' }, msg: 'FM-nél a frekvencialöket nem függ a moduláló frekvenciától, csak az amplitúdótól. Ami $f_m$-mel osztódik, az a **fázis**löket.' },
        ],
        explain: `**Képlet:** $\\Delta f_c=\\Delta f$ (mert $\\Delta f=k_fU_m$-ben $f_m$ nem szerepel)

**Behelyettesítés:** $U_m$ nem változik, $\\Delta f\\mapsto5\\ \\mathrm{kHz}$

**Számolva:** $\\Delta f_c=5\\ \\mathrm{kHz}$ (×1)

FM-ben a frekvencialöket a moduláló frekvenciától független.`,
      },
      {
        id: 'c_dphi',
        prompt: 'c) Mekkora lesz a fázislöket?',
        placeholder: 'rad',
        hints: [
          '$\\Delta\\varphi_c=\\Delta f_c/f_{m,c}$, a nevező most 1,5 kHz.',
          '$\\Delta\\varphi_c=\\dfrac{5\\ \\mathrm{kHz}}{1{,}5\\ \\mathrm{kHz}}$',
        ],
        expected: { kind: 'number', value: 3.333, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 7.5, unit: 'rad' }, msg: 'Szoroztál $1{,}5$-tel. A fázislöket $\\Delta f/f_m$: a nevező nő, tehát a fázislöket **csökken**.' },
          { when: { kind: 'number', value: 5, unit: 'rad' }, msg: 'A fázislöket PM-nél maradna állandó. FM-nél $\\Delta\\varphi=\\Delta f/f_m$, és $f_m$ megnőtt.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi_c=\\dfrac{\\Delta f}{1{,}5\\,f_m}$

**Behelyettesítés:** $\\Delta f\\mapsto5\\cdot10^{3}\\ \\mathrm{Hz}$, $f_m\\mapsto1\\cdot10^{3}\\ \\mathrm{Hz}$

**Számolva:** $\\Delta\\varphi_c=\\dfrac{5\\cdot10^{3}}{1{,}5\\cdot10^{3}}\\ \\mathrm{rad}\\approx3{,}33\\ \\mathrm{rad}$, azaz $\\times\\tfrac23$

Gyorsabb modulációnál ugyanakkora frekvenciaeltérésnek rövidebb idő jut a fázis felhalmozására.`,
      },
      {
        id: 'c_arany',
        prompt: 'c) Hányszorosára változott a fázislöket? (arány, pl. tört alakban is írhatod)',
        hints: ['$\\Delta\\varphi_c/\\Delta\\varphi=3{,}33/5$'],
        expected: { kind: 'number', value: 0.6667, unit: '', tol: 0.01 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: '' }, msg: 'A fázislöket fordítottan arányos $f_m$-mel: ha $f_m$ ×1,5, akkor a fázislöket ×1/1,5 = ×2/3.' },
        ],
        explain: '**Képlet:** $\\dfrac{\\Delta\\varphi_c}{\\Delta\\varphi}=\\dfrac{f_m}{1{,}5f_m}$. **Számolva:** $\\dfrac{3{,}33}{5}=\\dfrac23\\approx0{,}667$. Az amplitúdó és a teljesítmény itt is ×1, a frekvencialöket ×1: a c) esetben egyedül a fázislöket változik.',
      },
    ],
    summary: `| eset | amplitúdó | teljesítmény | fázislöket | frekvencialöket |
|---|---|---|---|---|
| alap (a) | 14,14 V | 2 W | 5 rad | 5 kHz |
| b) $U_{m,\\mathrm{eff}}$ felére | ×1 | ×1 | ×0,5 (2,5 rad) | ×0,5 (2,5 kHz) |
| c) $f_m$ ×1,5 | ×1 | ×1 | ×2/3 (3,33 rad) | ×1 (5 kHz) |

**Csapdák:** az FM jel amplitúdója és teljesítménye **egyik esetben sem** változik (nem AM!). A c)-ben a frekvencialöket marad, csak a fázislöket csökken; PM-nél fordítva lenne.`,
  },

  // ------------------------------------------------------------------ 2013/6
  {
    id: 'e13_6',
    exam: '2013/6',
    topic: 'szogmod',
    title: 'Szögmodulált jel: vivő, fázislöket, demodulátor',
    statement: `Egy modulátor az
$$s_m(t)=3^{[\\mathrm V]}\\cdot\\cos\\bigl(3\\pi\\cdot t^{[\\mathrm{ms}]}+2\\bigr)$$
bemenő jel hatására az
$$s_{FM}(t)=5^{[\\mathrm V]}\\cdot\\cos\\bigl(1000\\pi\\cdot t^{[\\mathrm{ms}]}+9+5\\sin(3\\pi t^{[\\mathrm{ms}]}+2)\\bigr)$$
modulált jelet állítja elő.

- a) Mekkora a modulált jel vivőfrekvenciája, és mekkora a fázislökete?
- b) Hogyan lehetne ezt a jelet demodulálni? Rajzolja fel a javasolt demodulátor blokkvázlatát!`,
    source: '2013.12.16. elővizsga, 6. feladat (VikWiki, szkennelt)',
    start: `Bontsd részekre a koszinusz argumentumát: $\\underbrace{1000\\pi t}_{\\text{vivő}}+\\underbrace{9}_{\\text{kezdőfázis}}+\\underbrace{5\\sin(3\\pi t+2)}_{\\varphi(t)}$.

- A **vivőfrekvencia** a $t$-vel arányos tag együtthatójából jön, de vigyázz: $t$ **ms-ban** van!
- A **fázislöket** $\\varphi(t)$ legnagyobb értéke.
- Hasonlítsd össze a moduláló jelet ($\\cos$) és a fázist ($\\sin$): ebből derül ki, hogy FM vagy PM, és ebből a frekvencialöket és a Carson-sáv.
- b) A demodulátor blokkjait sorrendben gondold végig: mit kell levágni, mit kell állandóvá tenni, mi alakítja a frekvenciát amplitúdóvá.`,
    steps: [
      {
        id: 'vivo_tag',
        prompt: 'a) Az argumentum melyik tagjából olvasod ki a vivőfrekvenciát?',
        hints: ['A vivő fázisa az idővel korlátlanul, egyenletesen nő; a többi tag korlátos.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'A $1000\\pi\\cdot t$ tagból.', correct: true },
            { text: 'A $9$-ből.', why: 'A 9 rad egy állandó kezdőfázis: nem nő az idővel, nem hordoz frekvenciát (és információt sem).' },
            { text: 'A $3\\pi\\cdot t$ tagból.', why: 'Ez a **moduláló** jel körfrekvenciája ($\\omega_m$), a szinusz belsejében. A vivő a külső koszinusz $t$-vel arányos tagja.' },
            { text: 'Az 5-ös szorzóból.', why: 'Az 5 V az amplitúdó, az $5\\sin(\\ldots)$ előtti 5 pedig a fázislöket. Egyik sem frekvencia.' },
          ],
        },
        explain: `A koszinusz argumentumában $1000\\pi t$ az egyetlen tag, amely az idővel arányosan nő: ennek együtthatója a vivő körfrekvenciája. A $9+5\\sin(\\ldots)$ korlátos, az a vivőhöz képesti fázis.

**Miért körfrekvencia, és miért kell átváltani?** A koszinusz argumentuma fázis (radián), ezért a $t$ együtthatója **körfrekvencia**: $\\cos(\\omega t)=\\cos(2\\pi f t)$, tehát $\\omega_v=1000\\pi$. A kérdések viszont (vivőfrekvencia, moduláló frekvencia, Carson-sáv, spektrum) hertzben értendők, ezért először át kell váltani: $f=\\dfrac{\\omega}{2\\pi}$. A $\\pi$ azért szerepel a képletben, hogy a $2\\pi$-vel osztás után kerek szám maradjon: $\\dfrac{1000\\pi}{2\\pi}=500$.

**Két csapda:**
- A $t$ **ms-ban** van: $1000\\pi\\ \\mathrm{rad/ms}=10^{6}\\pi\\ \\mathrm{rad/s}$, így $f_v=500\\ \\mathrm{kHz}$, nem 500 Hz.
- A moduláló jelnél ugyanez a lépés: $\\sin(3\\pi t)$-ből $\\omega_m=3\\pi\\ \\mathrm{rad/ms}$, tehát $f_m=1{,}5\\ \\mathrm{kHz}$ (ez kell a Carson-szabályhoz).

**Megjegyzés, ellenpélda (itt nem váltunk át):** ha a jel így van megadva: $s(t)=5\\cos\\bigl(2\\pi\\cdot500\\cdot10^{3}\\,t+5\\sin(2\\pi\\cdot1500\\,t)\\bigr)$ ($t$ s-ban), akkor a $2\\pi$ már ki van írva, a mellette álló szám maga a frekvencia: $f_v=500\\ \\mathrm{kHz}$, $f_m=1{,}5\\ \\mathrm{kHz}$, osztani nem kell. Ökölszabály: ha a $t$ előtt $2\\pi f$ áll, a frekvenciát közvetlenül olvasod; ha csak egy szám (akár $\\pi$-vel) áll, az $\\omega$, és $2\\pi$-vel osztasz.`,
      },
      {
        id: 'fv',
        prompt: 'a) Mekkora a vivőfrekvencia? (figyelj: $t$ ms-ban van)',
        placeholder: 'kHz',
        hints: [
          '$\\omega_v=1000\\pi\\ \\mathrm{rad/ms}$. Hány rad/s ez?',
          '$f_v=\\dfrac{\\omega_v}{2\\pi}=\\dfrac{1000\\pi\\cdot10^{3}}{2\\pi}\\ \\mathrm{Hz}$',
        ],
        expected: { kind: 'number', value: 500, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 500, unit: 'Hz' }, msg: 'A $t$ **ms-ban** van: $1000\\pi\\ \\mathrm{rad/ms}=10^{6}\\pi\\ \\mathrm{rad/s}$. A vivő tehát ezerszer nagyobb, 500 **kHz**.' },
          { when: { kind: 'number', value: 3141.6, unit: 'kHz' }, msg: 'Ez a **kör**frekvencia rad/s-ban ($10^{6}\\pi$). A frekvenciához még $2\\pi$-vel osztani kell.' },
          { when: { kind: 'number', value: 1000, unit: 'kHz' }, msg: 'Csak $\\pi$-vel osztottál. $f=\\omega/(2\\pi)$: a $2$-vel is osztani kell.' },
        ],
        explain: `**Képlet:** $f_v=\\dfrac{\\omega_v}{2\\pi}$

**Behelyettesítés:** $\\omega_v\\mapsto1000\\pi\\ \\mathrm{rad/ms}=1000\\pi\\cdot10^{3}\\ \\mathrm{rad/s}$

**Számolva:** $f_v=\\dfrac{1000\\pi\\cdot10^{3}}{2\\pi}\\ \\mathrm{Hz}=500\\cdot10^{3}\\ \\mathrm{Hz}=500\\ \\mathrm{kHz}$

A jel 500 kHz körül van (a középhullámú sáv környéke).`,
      },
      {
        id: 'dphi',
        prompt: 'a) Mekkora a fázislöket?',
        placeholder: 'rad',
        hints: [
          'A vivő fázisához ($1000\\pi t+9$) képest a modulált fázis $\\varphi(t)=5\\sin(3\\pi t+2)$.',
          'A fázislöket $\\varphi(t)$ legnagyobb értéke; $|\\sin|\\le1$.',
        ],
        expected: { kind: 'number', value: 5, unit: 'rad', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 9, unit: 'rad' }, msg: 'A 9 rad állandó kezdőfázis, nem változik az idővel. A fázislöket a modulált (változó) rész, $5\\sin(\\ldots)$ legnagyobb értéke.' },
          { when: { kind: 'number', value: 3, unit: 'rad' }, msg: 'A 3 V a **moduláló** jel amplitúdója. A fázislöketet a modulált jel fázisából, a $\\sin$ előtti szorzóból olvasd ki.' },
          { when: { kind: 'number', value: 2, unit: 'rad' }, msg: 'A 2 rad a moduláló jel kezdőfázisa, nem hordoz információt. A fázislöket a $\\sin$ előtti szorzó.' },
        ],
        explain: `**Képlet:** $\\Delta\\varphi=\\max_t|\\varphi(t)|$

**Behelyettesítés:** $\\varphi(t)\\mapsto5\\sin(3\\pi t+2)$, $\\max|\\sin(\\cdot)|\\mapsto1$

**Számolva:** $\\Delta\\varphi=5\\cdot1\\ \\mathrm{rad}=5\\ \\mathrm{rad}$

A modulált jel fázisa legfeljebb $\\pm5$ radiánnal lendül ki a vivőétől.`,
      },
      {
        id: 'fm_vagy_pm',
        prompt: 'Frekvencia- vagy fázismoduláció ez? (írd: FM vagy PM)',
        hints: [
          'Hasonlítsd össze: a moduláló jel $\\cos(3\\pi t+2)$, a fázisban $\\sin(3\\pi t+2)$ áll.',
          'A $\\sin$ a $\\cos$ integrálja. Melyik modulációnál arányos a fázis a moduláló jel integráljával?',
        ],
        expected: { kind: 'term', accept: ['FM', 'frekvenciamoduláció', 'frekvencia moduláció', 'frekvenciamodulált'] },
        mistakes: [
          { when: { kind: 'term', accept: ['PM', 'fázismoduláció', 'fázis moduláció'] }, msg: 'PM-nél a fázisban maga a moduláló jel ($\\cos(3\\pi t+2)$) állna. Itt $\\sin$ áll, ami a moduláló jel **integrálja**: ez FM.' },
        ],
        explain: 'A fázis $\\sin(3\\pi t+2)$, a moduláló jel integráljával arányos, ezért **FM**: a pillanatnyi frekvencia a moduláló jellel arányosan változik.',
      },
      {
        id: 'fm',
        prompt: 'Mekkora a moduláló jel frekvenciája?',
        placeholder: 'kHz',
        hints: [
          '$\\omega_m=3\\pi\\ \\mathrm{rad/ms}$, és itt is ms az időegység.',
          '$f_m=\\dfrac{3\\pi\\cdot10^{3}}{2\\pi}\\ \\mathrm{Hz}$',
        ],
        expected: { kind: 'number', value: 1.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 1.5, unit: 'Hz' }, msg: 'A $t$ ms-ban van: $3\\pi\\ \\mathrm{rad/ms}=3\\pi\\cdot10^{3}\\ \\mathrm{rad/s}$, tehát 1,5 **kHz**.' },
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Csak $\\pi$-vel osztottál; $f=\\omega/(2\\pi)$.' },
        ],
        explain: `**Képlet:** $f_m=\\dfrac{\\omega_m}{2\\pi}$

**Behelyettesítés:** $\\omega_m\\mapsto3\\pi\\cdot10^{3}\\ \\mathrm{rad/s}$

**Számolva:** $f_m=1{,}5\\cdot10^{3}\\ \\mathrm{Hz}=1{,}5\\ \\mathrm{kHz}$`,
      },
      {
        id: 'df',
        prompt: 'Mekkora a frekvencialöket?',
        placeholder: 'kHz',
        hints: [
          'FM-nél a frekvencialöket a fázislöket és a moduláló frekvencia szorzata.',
          '$\\Delta f=\\Delta\\varphi\\cdot f_m=5\\cdot1{,}5\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 7.5, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 3.333, unit: 'kHz' }, msg: 'Fordítva: $\\Delta\\varphi=\\Delta f/f_m$, tehát $\\Delta f=\\Delta\\varphi\\cdot f_m$ (szorozni kell, nem osztani).' },
          { when: { kind: 'number', value: 5, unit: 'kHz' }, msg: 'Az 5 a fázislöket radiánban, nem frekvencia. A frekvencialöket $\\Delta\\varphi\\cdot f_m$.' },
        ],
        explain: `**Képlet:** $\\Delta f=\\Delta\\varphi\\cdot f_m$

**Behelyettesítés:** $\\Delta\\varphi\\mapsto5\\ \\mathrm{rad}$, $f_m\\mapsto1{,}5\\cdot10^{3}\\ \\mathrm{Hz}$

**Számolva:** $\\Delta f=5\\cdot1{,}5\\cdot10^{3}\\ \\mathrm{Hz}=7{,}5\\ \\mathrm{kHz}$

A pillanatnyi frekvencia $500\\pm7{,}5$ kHz között leng, másodpercenként 1500-szor.`,
      },
      {
        id: 'carson',
        prompt: 'b) A demodulátor első blokkja egy sávszűrő 500 kHz-en. Milyen széles legyen (Carson-szabály)?',
        placeholder: 'kHz',
        hints: [
          'Carson: $B=2(\\Delta f+f_m)$.',
          '$B=2\\cdot(7{,}5+1{,}5)\\ \\mathrm{kHz}$',
        ],
        expected: { kind: 'number', value: 18, unit: 'kHz', tol: 0.005 },
        mistakes: [
          { when: { kind: 'number', value: 15, unit: 'kHz' }, msg: 'Ez csak $2\\Delta f$. A Carson-szabályban a moduláló frekvencia is benne van: $B=2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 9, unit: 'kHz' }, msg: 'Ez $\\Delta f+f_m$, csak az egyik oldal. A jel a vivő **mindkét** oldalán elfoglalja ezt: $B=2(\\Delta f+f_m)$.' },
          { when: { kind: 'number', value: 3, unit: 'kHz' }, msg: 'Ez $2f_m$, az AM-DSB sávja. FM-nél a löket is számít: $B=2(\\Delta f+f_m)$.' },
        ],
        explain: `**Képlet:** $B=2(\\Delta f+f_m)$

**Behelyettesítés:** $\\Delta f\\mapsto7{,}5\\cdot10^{3}\\ \\mathrm{Hz}$, $f_m\\mapsto1{,}5\\cdot10^{3}\\ \\mathrm{Hz}$

**Számolva:** $B=2\\cdot9\\cdot10^{3}\\ \\mathrm{Hz}=18\\ \\mathrm{kHz}$, azaz $491\\ldots509\\ \\mathrm{kHz}$

Ez a sáv tartalmazza a teljesítmény kb. 99 %-át.`,
      },
      {
        id: 'hatarolo',
        prompt: 'b) Mi jön a sávszűrő után? Az információ a frekvenciában van, ezért az amplitúdóingadozást (zaj, fading) le kell vágni. Hogy hívják ezt a blokkot?',
        hints: ['A kimenete állandó amplitúdójú; „korlátozza” a jel szintjét.'],
        expected: { kind: 'term', accept: ['amplitúdóhatároló', 'amplitúdó határoló', 'határoló', 'limiter', 'amplitúdókorlátozó', 'korlátozó'] },
        mistakes: [
          { when: { kind: 'term', accept: ['burkolódetektor', 'burkoló detektor'] }, msg: 'Az FM jel burkolója (ideálisan) állandó, a burkolódetektor még nem látna benne információt. Előbb az amplitúdóingadozást kell levágni, aztán a frekvenciát amplitúdóvá alakítani.' },
        ],
        explain: 'Az **amplitúdóhatároló** levágja az amplitúdóingadozást, a kimenete állandó amplitúdójú. Így a frekvenciadiszkriminátor kimenetén csak a frekvenciaváltozás látszik, a zaj okozta amplitúdóváltozás nem.',
      },
      {
        id: 'diszkr',
        prompt: 'b) Mi alakítja a frekvenciaváltozást amplitúdóváltozássá (frekvenciadiszkriminátor)?',
        hints: [
          'Melyik művelet szorozza meg a jelet a pillanatnyi körfrekvenciájával?',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Deriváló, utána burkolódetektor.', correct: true },
            { text: 'Integráló, utána burkolódetektor.', why: 'Az integrálás $1/\\omega$-val oszt, és nagy $\\omega_v$ mellett nem ad a frekvenciával arányos burkolót. A deriválás szoroz a pillanatnyi körfrekvenciával, ezért az alakítja a frekvenciát amplitúdóvá.' },
            { text: 'Szorzás a vivővel, majd aluláteresztő szűrő.', why: 'Ez AM-jelet demodulál. FM-nél így a fázis koszinusza jönne ki, nem a moduláló jel.' },
            { text: 'Közvetlenül egy burkolódetektor.', why: 'Az amplitúdóhatároló után a burkoló állandó, nincs benne információ. Előbb a frekvenciaváltozást amplitúdóváltozássá kell alakítani.' },
          ],
        },
        explain: `A deriválás után a jel burkolója $5(\\omega_v+\\varphi'(t))$, és $\\varphi'(t)\\propto\\cos(3\\pi t+2)$, a moduláló jel. Ezt a burkolódetektor kiveszi. Utána 1,5 kHz-es **aluláteresztő** és **DC-leválasztás** (az $\\omega_v$-s állandó tag eltávolítása): a kimenet $\\propto\\cos(3\\pi t+2)$. Egyenértékű megoldás a **PLL-demodulátor** (a VCO vezérlőfeszültsége maga a moduláló jel).`,
      },
    ],
    summary: `- a) $f_v=500\\ \\mathrm{kHz}$, $\\Delta\\varphi=5\\ \\mathrm{rad}$ (FM; $f_m=1{,}5\\ \\mathrm{kHz}$, $\\Delta f=7{,}5\\ \\mathrm{kHz}$).
- b) Sávszűrő (500 kHz, ~18 kHz) → amplitúdóhatároló → frekvenciadiszkriminátor (deriváló + burkolódetektor) → 1,5 kHz-es aluláteresztő → DC-leválasztás; vagy PLL-demodulátor.

**Csapdák:** $t$ ms-ban van, ezért 500 **kHz** a vivő, nem 500 Hz. A fázislöket a $\\sin$ előtti 5, nem a 9 rad kezdőfázis és nem a moduláló jel 3 V-ja.`,
  },

  // ------------------------------------------------------------------ 2014/1
  {
    id: 'e14_1',
    exam: '2014/1',
    topic: 'szogmod',
    title: 'Bináris MSK, 22 200 és 24 200 Hz',
    statement: `Egy bináris MSK-t használó rendszerben a jelzőfrekvenciák $f_1=22\\,200$ Hz és $f_2=24\\,200$ Hz.

- a) Adja meg a frekvencialöketet!
- b) Adja meg az adatátviteli sebességet!`,
    source: '2014.12.15. elővizsga, 1. feladat (VikWiki, fényképezett lap)',
    start: `Rajzold fel a frekvenciatengelyt a két jelzőfrekvenciával! Az FSK két frekvenciája **szimmetrikusan** áll a vivő körül:

- a vivő a kettő átlaga, a **löket** a vivőtől mért eltérés, vagyis a két frekvencia távolságának **fele**;
- b) az „MSK” szó adja a kapcsolatot a löket és a bitsebesség között: egy bitidő alatt a két jel fáziskülönbsége éppen $\\pi$ (modulációs index $h=0{,}5$).

Előbb a löket, aztán a bitsebesség.`,
    steps: [
      {
        id: 'df',
        prompt: 'a) Mekkora a frekvencialöket?',
        placeholder: 'Hz',
        hints: [
          'A löket a jelzőfrekvencia eltérése a vivőtől, nem a két frekvencia távolsága.',
          '$\\Delta f=\\dfrac{|f_2-f_1|}{2}=\\dfrac{2000}{2}\\ \\mathrm{Hz}$',
        ],
        expected: { kind: 'number', value: 1000, unit: 'Hz', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 2000, unit: 'Hz' }, msg: 'Ez a két jelzőfrekvencia **távolsága**. A löket a vivőtől mért eltérés, ennek a fele ($\\pm1$ kHz).' },
        ],
        explain: `**Képlet:** $\\Delta f=\\dfrac{|f_2-f_1|}{2}$

**Behelyettesítés:** $f_1\\mapsto22\\,200\\ \\mathrm{Hz}$, $f_2\\mapsto24\\,200\\ \\mathrm{Hz}$

**Számolva:** $\\Delta f=\\dfrac{2000}{2}\\ \\mathrm{Hz}=1000\\ \\mathrm{Hz}$

A vivő a két frekvencia átlaga (23,2 kHz), a jel a bitektől függően $23{,}2\\pm1$ kHz-en szól.`,
      },
      {
        id: 'msk_felt',
        prompt: 'b) Mi az MSK feltétele, amely a löketet a bitidővel ($T$) összeköti?',
        hints: ['„Minimális löketű” FSK: a legkisebb frekvenciatávolság, amelynél a két jel még ortogonális, és a fázis folytonos.'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Egy bitidő alatt a fáziskülönbség $\\pi$: $h=0{,}5$.', correct: true },
            { text: 'Egy bitidő alatt a fáziskülönbség $2\\pi$: $h=1$.', why: 'Ez a „hagyományos” ortogonális FSK ($|f_2-f_1|=1/T$), kétszer akkora távolsággal. Az MSK a **minimális**, fele ekkora távolság: fáziskülönbség $\\pi$, $h=0{,}5$.' },
            { text: 'Egy bitidő alatt a fáziskülönbség $\\pi/2$: $h=0{,}25$.', why: 'Ennél a két jel már nem ortogonális. Az MSK-nál $\\pi$ a fáziskülönbség bitenként ($h=0{,}5$).' },
            { text: 'A löket egyenlő a bitsebességgel: $\\Delta f=1/T$.', why: 'Ez négyszer akkora löket lenne a helyesnél. MSK-nál $h=2\\Delta f\\,T=0{,}5$, tehát $\\Delta f=\\frac{1}{4T}$.' },
          ],
        },
        explain: 'MSK-nál a két jel fázisa egy bitidő alatt éppen $\\pi$-vel tér el: $2\\pi|f_2-f_1|T=\\pi$. Mivel $|f_2-f_1|=2\\Delta f$, ebből $h=2\\Delta f\\,T=0{,}5$.',
      },
      {
        id: 'rb_kepl',
        prompt: 'b) Fejezd ki a bitsebességet ($1/T$) a frekvencialökettel! (jel: `Delta_f` vagy `Δf`)',
        hints: ['$2\\Delta f\\,T=0{,}5$ → fejezd ki $1/T$-t.'],
        expected: { kind: 'formula', expr: '4*Delta_f', vars: { Delta_f: [100, 5000] } },
        mistakes: [
          { when: { kind: 'formula', expr: '2*Delta_f', vars: { Delta_f: [100, 5000] } }, msg: 'Ez $1/T=|f_2-f_1|$ lenne ($h=1$, hagyományos FSK). MSK-nál $h=0{,}5$, ezért $1/T=2|f_2-f_1|=4\\Delta f$.' },
          { when: { kind: 'formula', expr: 'Delta_f/4', vars: { Delta_f: [100, 5000] } }, msg: 'Ez a bitidő reciproka helyett fordítva van: $\\Delta f=\\frac{1}{4T}$, tehát $\\frac1T=4\\Delta f$.' },
        ],
        explain: '$h=2\\Delta f\\,T=\\dfrac12\\ \\Rightarrow\\ \\dfrac1T=4\\Delta f=2|f_2-f_1|$.',
      },
      {
        id: 'rb',
        prompt: 'b) Mekkora az adatátviteli (bit-)sebesség?',
        placeholder: 'kbit/s',
        hints: ['$\\dfrac1T=4\\Delta f=4\\cdot1000\\ \\mathrm{Hz}$'],
        expected: { kind: 'number', value: 4, unit: 'kbit/s', tol: 0.001 },
        mistakes: [
          { when: { kind: 'number', value: 8, unit: 'kbit/s' }, msg: 'Ez akkor jön ki, ha a 2 kHz-es frekvenciatávolságot vetted löketnek. A löket ennek fele (1 kHz), és $1/T=4\\Delta f$.' },
          { when: { kind: 'number', value: 2, unit: 'kbit/s' }, msg: 'Ez $1/T=|f_2-f_1|$ ($h=1$-es FSK). MSK-nál $h=0{,}5$: $1/T=2|f_2-f_1|=4\\Delta f$.' },
        ],
        explain: `**Képlet:** $\\dfrac1T=4\\Delta f$

**Behelyettesítés:** $\\Delta f\\mapsto1000\\ \\mathrm{Hz}$

**Számolva:** $\\dfrac1T=4\\cdot1000\\ \\mathrm{bit/s}=4000\\ \\mathrm{bit/s}=4\\ \\mathrm{kbit/s}$ (egy bit $T=0{,}25$ ms)

Bináris jelnél egy szimbólum egy bit, ezért a szimbólumsebesség és a bitsebesség itt ugyanaz.`,
      },
    ],
    summary: `| | képlet | érték |
|---|---|---|
| a) löket | $|f_2-f_1|/2$ | ±1 kHz (vivő: 23,2 kHz) |
| b) bitsebesség | $1/T=4\\Delta f$ | 4 kbit/s ($T=0{,}25$ ms) |

**Csapda:** a löket nem a két frekvencia távolsága (2 kHz), hanem annak fele. 2 kHz-cel 8 kbit/s jönne ki, ami hibás.`,
  },
]
