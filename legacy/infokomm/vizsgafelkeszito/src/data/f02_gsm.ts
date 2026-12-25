import type { Task } from '../engine/types'

// Forrás: Elovizsgak_ismetlodo/fejezetek/f02_gsm.tex (számolós lépés nincs)

/** hálózatelem az alfa / béta hálózatban, KaTeX-ben */
const a = (x: string) => `$\\mathrm{${x}}_\\alpha$`
const b = (x: string) => `$\\mathrm{${x}}_\\beta$`

const ABRA = `Az ábrán mindkét hálózatban (alfa és béta) ezek az elemek szerepelnek: BTS, BSC, MSC/VLR, GMSC, HLR, AuC, EIR, SMSC; a két hálózat a GMSC-ken át kapcsolódik.

**Válasz formája:** elem + hálózat, pl. \`HLR_beta\`, \`béta-HLR\` vagy \`HLR β\`; több elemet vesszővel válassz el.`

const HATTER = `| elem | hálózata |
|---|---|
| HLR, AuC, SMSC (küldéskor) | mindig az előfizető **honos** hálózatáé |
| BTS, BSC, MSC/VLR, EIR | mindig azé a hálózaté, ahol a készülék **éppen van** |`

export const tasks: Task[] = [
  // ==================================================================
  {
    id: 'e13_8',
    exam: '2013/8',
    topic: 'gsm',
    title: 'Kölcsönös barangolás (MS-A a bétában, MS-B az alfában)',
    statement: `Az alábbi ábrán két különböző GSM-szolgáltató (alfa és béta) távközlési hálózatának néhány elemét látja. MS-A az alfa hálózat előfizetője, MS-B a béta hálózat előfizetője – és épp egymás hálózatában barangolnak („roaming”).

A következő kérdésekre válaszként az ábrában szereplő elem-dobozokba írja be a kérdés betűjelét! *(Kiértékeléskor az a-b és c-d kérdésekre együttesen adott helyes válasz ér 1-1 pontot)*

MS-A felhívja MS-B-t.
- (a) Melyik HLR kerül lekérdezésre?
- (b) Melyik GMSC értesül előbb a hívásról?
- (c) MS-A hálózaton belüli, beszélgetés közbeni mozgásáról mely elemek szerezhetnek tudomást?
- (d) A hívás bontása után **MS-B** SMS-t küld MS-A-nak. Melyik SMSC kézbesíti ki ezt MS-A-nak?

${ABRA}`,
    source: '2013.12.16. elővizsga, 8. feladat (VikWiki, szkennelt)',
    start: `Először írd fel, **ki kinek az előfizetője** és **ki hol van**:

| | előfizető | most itt van | szerepe |
|---|---|---|---|
| MS-A | alfa | béta hálózat | hívó, később az SMS címzettje |
| MS-B | béta | alfa hálózat | hívott, később az SMS küldője |

Utána alkalmazd a két szabályt:
${HATTER}

A hívásnál a **hívott** honos HLR-je mondja meg, hol van a hívott. A mozgásnál döntsd el, beszélgetés közben (handover) vagy hívás nélkül (helyzetfrissítés) mozog-e. Az SMS-t a **küldő** honos SMSC-je kezeli.`,
    steps: [
      {
        id: 'ut',
        prompt: 'Melyik a hívás helyes útja, ha MS-A (a béta hálózatban) felhívja MS-B-t (az alfa hálózatban)?',
        hints: [
          'MS-A a béta hálózatban van: az ő rádiós kapcsolata ott indul. A hívott szám MS-B béta-száma.',
          'A hívott szám hálózatának átjárója kérdezi a hívott honos HLR-jét; a HLR a látogatott VLR-től kér barangolási számot (MSRN).',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: `MS-A → ${b('BTS')} → ${b('BSC')} → ${b('MSC')} → ${b('GMSC')} → ${b('HLR')} (MSRN a ${a('VLR')}-tól) → ${a('GMSC')} → ${a('MSC')} → ${a('BSC')} → ${a('BTS')} → MS-B`, correct: true },
            { text: `MS-A → ${a('BTS')} → ${a('BSC')} → ${a('MSC')} → ${a('HLR')} → … → MS-B`, why: 'MS-A alfa-előfizető, de most a **béta** hálózatban van: a rádiós elemek (BTS, BSC) és a kiszolgáló MSC mindig azé a hálózaté, ahol a készülék éppen tartózkodik.' },
            { text: `MS-A → ${b('BTS')} → ${b('BSC')} → ${b('MSC')} → ${a('HLR')} → … → MS-B`, why: 'A hívott MS-B helyét a **hívott** honos HLR-je tudja. MS-B béta-előfizető, tehát a béta HLR-t kérdezik; az alfa HLR MS-A-ról tud, nem MS-B-ről.' },
            { text: `MS-A → ${b('BTS')} → ${b('BSC')} → ${b('MSC')} → ${b('GMSC')} → ${b('HLR')} → ${b('BSC')} → ${b('BTS')} → MS-B`, why: 'MS-B nem a béta hálózatban van, hanem az alfában barangol. A HLR$_\\beta$ az alfa VLR-t jelöli meg, a hívásnak át kell lépnie az alfa hálózatba.' },
          ],
        },
        explain: `| lépés | elem | hálózat | mi történik |
|---|---|---|---|
| 1 | BTS, BSC, MSC | β | MS-A hívásindítása a kiszolgáló béta hálózaton át |
| 2 | GMSC | β | a hívott szám béta-szám |
| 3 | HLR | β | MS-B a VLR$_\\alpha$ területén van |
| 4 | VLR | α | MSRN-t ad, ez visszamegy a GMSC$_\\beta$-hoz |
| 5 | GMSC, MSC | α | a hívás az MSRN alapján átlép az alfába |
| 6 | BSC, BTS | α | paging, MS-B kicseng |`,
      },
      {
        id: 'msrn',
        prompt: 'Hogy hívják azt az ideiglenes hívószámot, amelyet a látogatott VLR ad, és amely alapján a hívás az alfa hálózatba irányítható? (rövidítés)',
        hints: ['Mobile Station Roaming Number.'],
        expected: { kind: 'term', accept: ['msrn'] },
        mistakes: [
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI az előfizető állandó azonosítója a SIM-en. A hívás irányításához a látogatott VLR egy **ideiglenes** barangolási számot ad: MSRN.' },
          { when: { kind: 'term', accept: ['MSISDN'] }, msg: 'Az MSISDN a hívott „rendes” telefonszáma (béta-szám), ezt tárcsázta MS-A. Az alfa hálózatba irányításhoz a VLR$_\\alpha$ ideiglenes számot ad: MSRN.' },
        ],
        explain: 'Az **MSRN** (Mobile Station Roaming Number) a látogatott VLR által kiosztott ideiglenes szám. A HLR$_\\beta$ kéri le a VLR$_\\alpha$-tól, és visszaadja a GMSC$_\\beta$-nak, amely ez alapján irányítja a hívást az alfa hálózatba.',
      },
      {
        id: 'a_hlr',
        prompt: '(a) Melyik HLR kerül lekérdezésre?',
        hints: ['A hívás felépítéséhez azt kell tudni, hol van a **hívott**. Kinek az előfizetője a hívott?'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('HLR'), correct: true },
            { text: a('HLR'), why: 'Az alfa HLR MS-A (a hívó) adatait tárolja. A hívott MS-B béta-előfizető; attól, hogy az alfa hálózatban van, a HLR-je nem változik.' },
            { text: `${a('HLR')} és ${b('HLR')} is`, why: 'A hívásfelépítéshez csak a hívott helyét kell kideríteni, ezt egyetlen HLR, a hívott honos HLR-je tárolja.' },
            { text: `${a('VLR')}`, why: 'A VLR$_\\alpha$ is részt vesz (MSRN-t ad), de a kérdés a HLR-re vonatkozik, és a VLR-t nem a GMSC, hanem a HLR$_\\beta$ kérdezi.' },
          ],
        },
        explain: 'A hívott MS-B béta-előfizető, ezért az ő helyét a **HLR$_\\beta$** tárolja (azt, hogy éppen a VLR$_\\alpha$ területén van), akármelyik hálózatban van a hívó vagy a hívott.',
      },
      {
        id: 'b_gmsc',
        prompt: '(b) Melyik GMSC értesül **előbb** a hívásról?',
        hints: ['Hol indul a hívás, és melyik hálózatba „tartozik” a hívott szám?'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('GMSC'), correct: true },
            { text: a('GMSC'), why: 'Az alfa átjáró csak **később**, az MSRN-re irányított hívást kapja meg. Előbb a béta hálózat kezeli a hívást: ott van a hívó, és a hívott szám is béta-szám.' },
            { text: 'Egyik sem, a hívás csak MSC-ken megy át', why: 'A béta GMSC-nek (vagy GMSC-szerepű MSC-nek) kell lekérdeznie a HLR$_\\beta$-t, és a hálózatok közti átlépés is az átjárókon át történik.' },
          ],
        },
        explain: 'A hívó MS-A a béta hálózatban van, és a hívott szám is béta-szám, ezért a hívás először a **GMSC$_\\beta$**-hoz kerül, amely lekérdezi a HLR$_\\beta$-t. Csak az MSRN birtokában indul tovább az alfa hálózat felé, ott a GMSC$_\\alpha$ veszi át, de ez később történik.',
      },
      {
        id: 'c_tipus',
        prompt: '(c) Milyen folyamat zajlik, ha MS-A **beszélgetés közben** mozog (cellát vált)?',
        hints: ['Beszélgetés közben a hívást át kell adni egyik cellából a másikba.'],
        expected: { kind: 'term', accept: ['hívásátadás', 'handover', 'handoff', 'hand over', 'átadás', 'hívás átadás'] },
        mistakes: [
          { when: { kind: 'term', accept: ['helyzetfrissítés', 'location update', 'helymeghatározás frissítés', 'location updating'] }, msg: 'Helyzetfrissítés (location update) **hívás nélkül** van: ekkor értesül a VLR (és VLR-váltáskor a HLR). Beszélgetés közben **hívásátadás (handover)** zajlik.' },
          { when: { kind: 'term', accept: ['roaming', 'barangolás'] }, msg: 'A barangolás azt jelenti, hogy MS-A idegen (béta) hálózatban van. A beszélgetés közbeni cellaváltás neve hívásátadás (handover).' },
        ],
        explain: 'Beszélgetés közben **hívásátadás (handover)** van: a kiszolgáló hálózat rádiós és kapcsoló elemei intézik (BTS-váltásnál a BSC, BSC-váltásnál az MSC is). A VLR és a HLR ilyenkor nem kap helyzetfrissítést.',
      },
      {
        id: 'c_elemek',
        prompt: '(c) Mely elemek szerezhetnek tudomást MS-A beszélgetés közbeni mozgásáról? (elem + hálózat, vesszővel)',
        hints: [
          'MS-A melyik hálózatban van? A handovert annak a hálózatnak az elemei intézik.',
          'Három elem: a rádiós rész kettő eleme és a kapcsolóközpont.',
        ],
        expected: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']] },
        mistakes: [
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] }, msg: 'Gyakori hiba: a VLR$_\\beta$ és a HLR$_\\alpha$ a **hívás nélküli** mozgásról (helyzetfrissítés) értesül. Beszélgetés közben handover van, ezt csak a BTS, a BSC és az MSC intézi.' },
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta']] }, msg: 'A VLR$_\\beta$ a helyzetfrissítéskor (hívás nélkül) értesül, beszélgetés közben nem. Hagyd ki.' },
          { when: { kind: 'set', items: [['BTS_alfa'], ['BSC_alfa'], ['MSC_alfa']] }, msg: 'MS-A alfa-előfizető, de most a **béta** hálózatban van. A rádiós és kapcsoló elemek mindig a kiszolgáló hálózatéi.' },
        ],
        explain: '**BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$**: MS-A a béta hálózatban van, és beszélgetés közben a handovert ezek intézik. A VLR és a HLR csak a hívás után kap helyzetfrissítést, ha MS-A közben helyterületet váltott.',
      },
      {
        id: 'd_smsc',
        prompt: '(d) A hívás bontása után MS-B SMS-t küld MS-A-nak. Melyik SMSC kézbesíti?',
        hints: ['Az SMS-t mindig a **küldő** honos SMSC-je fogadja és kézbesíti (a küldő SIM-jén ennek a címe van beállítva). Ki a küldő?'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('SMSC'), correct: true },
            { text: a('SMSC'), why: 'Nem a címzett (MS-A, alfa) SMSC-je kézbesít, hanem a **küldőé**. A küldő MS-B béta-előfizető. (Az sem számít, hogy MS-B éppen az alfa hálózatból küld.)' },
            { text: `${a('SMSC')}, mert MS-B az alfa hálózatban van`, why: 'A küldő SIM-jén a **honos** SMSC címe van beállítva, ezért a béta SMSC kapja az üzenetet, akárhonnan küldi is MS-B.' },
          ],
        },
        explain: 'Az SMS-t a küldő MS-B honos SMSC-je, az **SMSC$_\\beta$** fogadja, tárolja és kézbesíti. Kézbesítéskor a HLR$_\\alpha$-tól tudja meg, hogy MS-A a béta MSC területén van; ez a kézbesítés **útját** befolyásolja, az SMSC-t nem.',
      },
    ],
    summary: `| alkérdés | válasz | miért |
|---|---|---|
| a) | HLR$_\\beta$ | a hívott (MS-B) honos HLR-je |
| b) | GMSC$_\\beta$ | a hívó a bétában van, a hívott szám béta-szám |
| c) | BTS$_\\beta$, BSC$_\\beta$, MSC$_\\beta$ | beszélgetés közben handover, a kiszolgáló hálózat intézi |
| d) | SMSC$_\\beta$ | a küldő (MS-B) honos SMSC-je |

**Csapdák:** c)-ben ne írd a VLR-t és a HLR-t (azok hívás nélküli mozgásról tudnak); d)-ben a **küldő** SMSC-je kézbesít, nem a címzetté.`,
  },
  // ==================================================================
  {
    id: 'e14_8',
    exam: '2014/8',
    topic: 'gsm',
    title: 'Visszahívás barangoló előfizetőnek (EIR, SMS)',
    statement: `Az alábbi ábrán két különböző GSM-szolgáltató (alfa és béta) távközlési hálózatának néhány elemét látja. MS-A1 és MS-A2 is az alfa hálózat előfizetője. Utóbbi a béta hálózatában barangol („roaming”) – a tengerparton strandol, épp az imént telefonált MS-A1-el.

A következő kérdésekre válaszként az ábrában szereplő elem-dobozokba írja be a kérdés betűjelét! *(Kiértékeléskor az a-b és c-d kérdésekre együttesen adott helyes válasz ér 1-1 pontot)*

MS-A1 visszahívja MS-A2-t.
- (a) A HLR lekérdezésekor melyik VLR címét kapja vissza (b) melyik (eredetileg kérdező) MSC?
- (c) Melyik elem kerül lekérdezésre azzal kapcsolatban, hogy hívott készüléke tiltólistán van-e?
- (d) A hívás bontása után **MS-A2** SMS-t küld MS-A1-nek, akinek közben barlangászik. Melyik hálózati elemben tárolódik az SMS a kézbesítésig (vagy lejáratig)?

${ABRA}`,
    source: '2014.12.15. elővizsga, 8. feladat (VikWiki, fénykép, hallgatói válaszokkal)',
    start: `Írd fel, ki hol van:

| | előfizető | most itt van | szerepe |
|---|---|---|---|
| MS-A1 | alfa | alfa (otthon) | hívó, később az SMS címzettje (nem érhető el) |
| MS-A2 | alfa | béta hálózat | hívott, később az SMS küldője |

A csapda az a gondolat, hogy „mindkét előfizető alfás, tehát minden elem alfa”. A két szabály:
${HATTER}

Kövesd a hívás útját: a hívó otthoni MSC-je kérdezi a hívott HLR-jét, az a látogatott VLR-t; a hívott készüléket a kiszolgáló hálózat ellenőrzi.`,
    steps: [
      {
        id: 'ut',
        prompt: 'Melyik a hívás helyes útja (MS-A1 otthon hívja a bétában barangoló MS-A2-t)?',
        hints: [
          'MS-A1 otthon van, és alfa-számot hív: a hívás az alfa hálózatban indul, és ott dől el, hová kell irányítani.',
          'A hívott (MS-A2) alfa-előfizető: a HLR$_\\alpha$ tudja, hogy a VLR$_\\beta$-nál van bejelentkezve.',
        ],
        expected: {
          kind: 'choice',
          options: [
            { text: `MS-A1 → ${a('BTS')} → ${a('BSC')} → ${a('MSC')} → ${a('HLR')} (MSRN a ${b('VLR')}-tól) → ${b('GMSC')} → ${b('MSC')} (IMEI: ${b('EIR')}) → ${b('BSC')} → ${b('BTS')} → MS-A2`, correct: true },
            { text: `MS-A1 → ${a('BTS')} → ${a('BSC')} → ${a('MSC')} → ${b('HLR')} → … → MS-A2`, why: 'MS-A2 alfa-előfizető: az ő helyét a HLR$_\\alpha$ tárolja, akkor is, ha éppen a béta hálózatban van.' },
            { text: `MS-A1 → ${a('BTS')} → ${a('BSC')} → ${a('MSC')} → ${a('HLR')} → ${a('MSC')} (IMEI: ${a('EIR')}) → ${a('BSC')} → ${a('BTS')} → MS-A2`, why: 'MS-A2 nem az alfa hálózatban van: a hívást a béta hálózatba kell irányítani, és ott a béta elemek (köztük a béta EIR) szolgálják ki.' },
            { text: `MS-A1 → ${a('BTS')} → ${a('BSC')} → ${a('MSC')} → ${b('GMSC')} → ${b('HLR')} → ${b('BSC')} → ${b('BTS')} → MS-A2`, why: 'A béta hálózat nem tudja, hová kell irányítani egy alfa-számot: ezt az alfa hálózat dönti el a HLR$_\\alpha$ alapján, még mielőtt a hívás a bétába lépne.' },
          ],
        },
        explain: `| lépés | elem | hálózat | mi történik |
|---|---|---|---|
| 1 | BTS, BSC, MSC | α | MS-A1 hívása; a hívott saját (alfa) szám |
| 2 | MSC (GMSC-szerepben) | α | lekérdezi a HLR$_\\alpha$-t |
| 3 | HLR | α | MS-A2 a VLR$_\\beta$-nál van; MSRN-t kér |
| 4 | VLR | β | MSRN-t ad, a HLR$_\\alpha$ visszaküldi az MSC$_\\alpha$-nak |
| 5 | GMSC, MSC | β | a hívás az MSRN alapján a bétába jut |
| 6 | MSC/VLR, EIR | β | paging, hitelesítés, IMEI-ellenőrzés |
| 7 | BSC, BTS | β | MS-A2 kicseng |`,
      },
      {
        id: 'a_vlr',
        prompt: '(a) A HLR lekérdezésekor melyik VLR címét kapja vissza a kérdező?',
        hints: ['Hol van most bejelentkezve MS-A2? A HLR csak azt tárolja, melyik VLR területén van.'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('VLR'), correct: true },
            { text: a('VLR'), why: 'MS-A2 alfa-előfizető, de most a béta hálózatban van bejelentkezve: a HLR$_\\alpha$ a **látogatott** VLR-t, a VLR$_\\beta$-t tárolja.' },
            { text: a('HLR'), why: 'A HLR$_\\alpha$-t kérdezik, de a kérdés az, hogy **melyik VLR címét** adja vissza.' },
          ],
        },
        explain: 'MS-A2 a béta hálózatban van bejelentkezve, ezt tárolja a HLR$_\\alpha$. Tőle (a **VLR$_\\beta$**-tól) kér barangolási számot (MSRN), és ezt adja vissza.',
      },
      {
        id: 'b_msc',
        prompt: '(b) Melyik (eredetileg kérdező) MSC kapja vissza a választ?',
        hints: ['Ahhoz a központhoz fut be először a hívás, amelyik a hívót kiszolgálja. Hol van MS-A1?'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('MSC'), correct: true },
            { text: b('MSC'), why: 'Az MSC$_\\beta$ a hívott MS-A2-t szolgálja ki, ő csak a hívás végén kerül sorra. A kérdést a hívó MS-A1 otthoni (alfa) MSC-je teszi fel.' },
            { text: b('GMSC'), why: 'A béta átjáró csak az MSRN-re irányított hívást kapja, a HLR-t nem ő kérdezi: a hívott szám alfa-szám, az alfa központ dönt.' },
          ],
        },
        explain: 'A hívó MS-A1 otthon van, és a hívott szám alfa-szám, ezért MS-A1 kiszolgáló **MSC$_\\alpha$**-ja (saját hálózatbeli számnál GMSC-szerepben) kérdezi a HLR$_\\alpha$-t, és ő kapja vissza az MSRN-t.',
      },
      {
        id: 'c_tipus',
        prompt: '(c) Melyik **típusú** elem tartja nyilván a készülékek (IMEI) tiltólistáját? (hálózat nélkül)',
        hints: ['Equipment Identity Register: fehér, fekete, szürke lista.'],
        expected: { kind: 'term', accept: ['eir'] },
        mistakes: [
          { when: { kind: 'term', accept: ['AuC', 'AUC'] }, msg: 'Az AuC a **SIM**-et (előfizetőt) hitelesíti a titkos kulccsal. A **készülék** (IMEI) tiltólistája az EIR-ben van.' },
          { when: { kind: 'term', accept: ['HLR'] }, msg: 'A HLR az előfizető adatait és helyét tárolja, nem a készülékekét. A készülék-nyilvántartás az EIR.' },
        ],
        explain: 'Az **EIR** (Equipment Identity Register) a készülékazonosítók (IMEI) fehér, fekete és szürke listáját tartja. Az MSC/VLR kérdezi le, amikor a készülék kapcsolódik.',
      },
      {
        id: 'c_eir',
        prompt: '(c) Melyik hálózat EIR-jét kérdezik a **hívott** (MS-A2) készülékével kapcsolatban?',
        hints: ['Hol kapcsolódik a hívott készülék a rádiós hálózatra? Az MSC–EIR kapcsolat hálózaton belüli.'],
        expected: {
          kind: 'choice',
          options: [
            { text: b('EIR'), correct: true },
            { text: a('EIR'), why: 'A fényképen a hallgató is ezt írta, és ezért nem kapta meg a c–d pontot. A hívott MS-A2 készüléke a **béta** hálózatban van: azt a kiszolgáló MSC$_\\beta$ ellenőrzi a saját EIR-jénél. Az EIR mindig a kiszolgáló hálózaté.' },
            { text: `${a('EIR')} és ${b('EIR')} is`, why: 'Csak a kiszolgáló hálózat EIR-jét kérdezik: az MSC$_\\beta$ a saját EIR-jéhez fordul.' },
            { text: a('HLR'), why: 'A HLR nem tart készülék-tiltólistát. Az IMEI-t az EIR ellenőrzi, a kiszolgáló hálózatban.' },
          ],
        },
        explain: 'A hívott készüléket a kiszolgáló (látogatott) béta hálózat MSC/VLR-je ellenőrzi, és a **saját** EIR-jét kérdezi: **EIR$_\\beta$**. A HLR, az AuC és az SMSC a honos hálózaté, de a rádiós elemek, a VLR és az EIR azé, ahol a készülék éppen van.',
      },
      {
        id: 'd_tarol',
        prompt: '(d) MS-A2 (a bétából) SMS-t küld a barlangban elérhetetlen MS-A1-nek. Melyik elemben tárolódik az SMS a kézbesítésig vagy lejáratig?',
        hints: ['Ki a küldő, és kinek az előfizetője? Az SMS-t a küldő **honos** SMSC-je fogadja.'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('SMSC'), correct: true },
            { text: b('SMSC'), why: 'MS-A2 a béta hálózatból küldi, de alfa-előfizető: a SIM-jén az alfa SMSC címe van, így az üzenet az SMSC$_\\alpha$-ba kerül.' },
            { text: a('HLR'), why: 'A HLR$_\\alpha$ csak feljegyzi, hogy MS-A1-nek üzenet vár, és szól, ha újra elérhető. Magát az üzenetet az SMSC tárolja.' },
            { text: a('VLR'), why: 'A VLR a bejelentkezett előfizetők ideiglenes adatait tartja, üzenetet nem tárol.' },
          ],
        },
        explain: 'Az SMS-t a küldő MS-A2 honos SMSC-je, az **SMSC$_\\alpha$** fogadja, akkor is, ha MS-A2 a béta hálózatból küldi. A címzett nem érhető el, ezért az SMSC$_\\alpha$ megőrzi; a HLR$_\\alpha$ feljegyzi, hogy üzenet vár.',
      },
    ],
    summary: `| alkérdés | válasz | miért |
|---|---|---|
| a) | VLR$_\\beta$ (az általa kiosztott MSRN) | MS-A2 a bétában van bejelentkezve |
| b) | MSC$_\\alpha$ (GMSC-szerepben) | a hívó otthon van, a hívott szám alfa-szám |
| c) | **EIR$_\\beta$** | a hívott készüléket a kiszolgáló béta hálózat ellenőrzi |
| d) | SMSC$_\\alpha$ | a küldő (MS-A2) honos SMSC-je |

**Csapda:** „mindenki alfás, tehát minden alfa”. A hallgatói megoldás c)-je (EIR$_\\alpha$) emiatt hibás: az EIR mindig a kiszolgáló hálózaté.`,
  },
  // ==================================================================
  {
    id: 'e20_8',
    exam: '2020/8',
    topic: 'gsm',
    title: 'Hívás barangoló előfizetőnek (mozgás, SIM)',
    statement: `Az alábbi ábrán két különböző GSM-szolgáltató (alfa és béta) távközlési hálózatának néhány elemét látja. MS-A1 és MS-A2 is az alfa hálózat előfizetője. Utóbbi a béta hálózatában barangol („roaming”), épp az imént beszélt telefonon MS-A1-el.

A következő kérdésekre válaszként írja a betűjel mellé a hálózat nevét és az ottani eszköz nevét (pl. a: alfa-AuC). *Kiértékeléskor az a-b és c-d kérdésekre együttesen adott helyes válasz ér 1-1 pontot)*

Most **MS-A1** hívja MS-A2-t.
- (a) Melyik hálózati eszközhöz érkezik először információ MS-A2 hívás-indításáról?
- (b) Melyik HLR kerül lekérdezésre a híváshoz kötődően?
- (c) Melyik eszközök szereznek tudomást MS-A2 béta-hálózatbeni mozgásáról?
- (d) Melyik eszköz segítségével kerül azonosításra MS-A1 SIM-kártyája?

${ABRA}`,
    source: '2020.05.26. elővizsga, 8. feladat (ALL-IN átirat; a hallgató 1/2 pontot kapott)',
    start: `Ugyanaz a helyzet, mint 2014/8-ban: MS-A1 otthon (alfa) hívja a béta hálózatban barangoló MS-A2-t (alfa-előfizető).

${HATTER}

- (a) A kérdés „MS-A2 hívásindításáról” szól, de MS-A1 hív: ez elírás, a **hívó** szerint válaszolj. Hol jelenik meg először a hívásindítás?
- (c) Figyeld meg: itt **nem** beszélgetés közbeni mozgásról van szó (mint 2013/8-ban), hanem általában a mozgásról, a rádiós elemektől a HLR-ig.
- (d) A SIM titkos kulcsát csak a SIM és a honos hitelesítő központ ismeri.`,
    steps: [
      {
        id: 'a_elso',
        prompt: '(a) Melyik eszközhöz érkezik először információ a hívásindításról? (a hívó MS-A1)',
        hints: ['A készülék rádión közvetlenül melyik elemmel beszél? MS-A1 melyik hálózatban van?'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('BTS'), correct: true },
            { text: a('MSC'), why: 'Az MSC a hívásvezérlő, de a hívásindítás előbb a rádiós interfészen, a bázisállomáson jelenik meg, és a BSC-n át jut az MSC-hez.' },
            { text: b('BTS'), why: 'A béta BTS a **hívott** MS-A2-t szolgálja ki, ő csak a hívás végén csenget. A szövegben az „MS-A2 hívásindítása” elírás: a hívó MS-A1, aki otthon (az alfában) van.' },
            { text: a('HLR'), why: 'A HLR-t csak később, a hívott helyének kiderítéséhez kérdezik. Először a hívó saját bázisállomása értesül.' },
          ],
        },
        explain: 'A hívásindítás a rádiós interfészen jelenik meg először, azon a bázisállomáson, amellyel a hívó készülék közvetlenül kapcsolatban van. MS-A1 otthon van, így ez az **alfa-BTS**.',
      },
      {
        id: 'b_hlr',
        prompt: '(b) Melyik HLR kerül lekérdezésre?',
        hints: ['A **hívott** helyét kell tudni. Kinek az előfizetője a hívott MS-A2?'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('HLR'), correct: true },
            { text: b('HLR'), why: 'MS-A2 a béta hálózatban van, de alfa-előfizető: a béta HLR-ben nincs bejegyezve. A helyét (a VLR$_\\beta$ címét) a honos HLR$_\\alpha$ tárolja.' },
            { text: `${a('HLR')} és ${b('HLR')} is`, why: 'Egy előfizetőnek egyetlen HLR-je van, a honos. A béta hálózatban csak a VLR tárol róla ideiglenes adatot.' },
          ],
        },
        explain: 'A hívott MS-A2 alfa-előfizető; attól, hogy a béta hálózatban van, a HLR-je nem változik: **alfa-HLR**. Ez tudja, hogy MS-A2 a VLR$_\\beta$ alatt van.',
      },
      {
        id: 'c_tipus',
        prompt: '(c) Miről szól itt a „béta-hálózatbeli mozgás”?',
        hints: ['A kérdés nem mondja, hogy beszélgetés közben. Hasonlítsd össze a 2013/8 c) kérdésével!'],
        expected: {
          kind: 'choice',
          options: [
            { text: 'Általában a mozgásról: a rádiós elemek, az MSC/VLR és VLR-váltáskor a HLR is.', correct: true },
            { text: 'Csak beszélgetés közbeni mozgásról (handover): a BTS, BSC, MSC tud róla.', why: 'Ez a 2013/8 c) esete. Itt nincs szó beszélgetésről, ezért a helyzetfrissítést kapó VLR és HLR is a válaszba tartozik.' },
            { text: 'Csak helyzetfrissítésről: kizárólag a VLR és a HLR tud róla.', why: 'A javító éppen ezért vont le pontot: a mozgást elsőként a rádiós hálózat (BTS, BSC) érzékeli, ezért azok is „tudomást szereznek” róla.' },
          ],
        },
        explain: 'Itt hívás nélküli, általános mozgásról van szó. Cellaváltáskor a béta BTS-ek és BSC-k látják a készüléket, helyterület-váltáskor az MSC$_\\beta$/VLR$_\\beta$ helyzetfrissítést kap, VLR-váltáskor a honos HLR$_\\alpha$ is frissül (ott a VLR címe van, cellapontos hely nem).',
      },
      {
        id: 'c_elemek',
        prompt: '(c) Sorold fel az eszközöket, amelyek tudomást szereznek MS-A2 béta-hálózatbeli mozgásáról! (hálózat + eszköz, vesszővel)',
        hints: [
          'Menj végig a láncon a készüléktől a honos adatbázisig: rádiós rész (2 elem), kapcsolóközpont és látogatói adatbázis, végül a honos adatbázis.',
          'Négy béta elem és egy alfa elem.',
        ],
        expected: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_alfa']] },
        mistakes: [
          { when: { kind: 'set', items: [['HLR_alfa'], ['MSC_beta'], ['VLR_beta']] }, msg: 'Ezt írta a hallgató, és ezért vesztett pontot: hiányzik a béta **BTS** és **BSC**. A mozgást elsőként a rádiós hálózat érzékeli.' },
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']] }, msg: 'Ez a 2013/8 c) (beszélgetés közbeni mozgás) válasza. Itt hívás nélküli mozgásról is szó van: a helyzetfrissítést kapó VLR$_\\beta$ és VLR-váltáskor a HLR$_\\alpha$ is tud róla.' },
          { when: { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta'], ['VLR_beta'], ['HLR_beta']] }, msg: 'MS-A2 alfa-előfizető, a béta HLR-ben nincs bejegyezve. A VLR-váltásról a **honos** HLR$_\\alpha$ értesül.' },
        ],
        explain: '**béta-BTS, béta-BSC, béta-MSC, béta-VLR, alfa-HLR.** A kiszolgáló béta hálózat rádiós és kapcsoló elemei látják a mozgást, a VLR$_\\beta$ helyzetfrissítést kap, VLR-váltáskor a honos HLR$_\\alpha$ is frissül.',
      },
      {
        id: 'd_auc',
        prompt: '(d) Melyik eszköz segítségével kerül azonosításra MS-A1 SIM-kártyája?',
        hints: ['A SIM hitelesítéséhez a titkos kulcs kell. Ezt a SIM-en kívül csak egy elem ismeri, az előfizető honos hálózatában.'],
        expected: {
          kind: 'choice',
          options: [
            { text: a('AuC'), correct: true },
            { text: b('AuC'), why: 'MS-A1 alfa-előfizető (és otthon is van). A titkos kulcsát ($K_i$) csak a **honos** AuC ismeri, a béta AuC nem.' },
            { text: a('EIR'), why: 'Az EIR a **készüléket** (IMEI) ellenőrzi, nem a SIM-et. A SIM-et (IMSI, $K_i$) az AuC hitelesíti.' },
            { text: a('HLR'), why: 'A HLR az előfizető adatait és helyét tárolja, de a hitelesítő hármasokat (RAND, SRES, $K_c$) az AuC állítja elő a titkos kulcsból.' },
          ],
        },
        explain: 'A SIM titkos kulcsát ($K_i$) csak a SIM és a honos AuC ismeri. MS-A1 alfa-előfizető, ezért az **alfa-AuC** állítja elő a RAND–SRES párt, amelyet az MSC$_\\alpha$/VLR$_\\alpha$ összevet a SIM válaszával.',
      },
      {
        id: 'd_kulcs',
        prompt: '(d) Hogy jelöljük a SIM titkos kulcsát, amelyet csak a SIM és a honos AuC ismer?',
        hints: ['Egy K betű, alsó indexben egy i.'],
        expected: { kind: 'term', accept: ['Ki', 'K_i', 'K i'] },
        mistakes: [
          { when: { kind: 'term', accept: ['Kc', 'K_c'] }, msg: 'A $K_c$ a titkosítási (session) kulcs, ezt a $K_i$-ből és a RAND-ból számolják minden hitelesítéskor. Az állandó titkos kulcs a $K_i$.' },
          { when: { kind: 'term', accept: ['IMSI'] }, msg: 'Az IMSI az előfizető azonosítója, nem titkos kulcs (a hálózat ez alapján keresi ki a kulcsot). A titkos kulcs a $K_i$.' },
        ],
        explain: 'A $K_i$ a SIM-en és a honos AuC-ben van. A hitelesítéskor az AuC egy véletlen RAND-ból és a $K_i$-ből kiszámolja a várt SRES választ (és a $K_c$ titkosítási kulcsot); a SIM ugyanezt számolja, és az MSC/VLR összeveti a kettőt.',
      },
    ],
    summary: `| alkérdés | válasz | miért |
|---|---|---|
| a) | alfa-BTS | a hívó MS-A1 otthon van, a saját BTS-én jelenik meg először |
| b) | alfa-HLR | a hívott MS-A2 alfa-előfizető |
| c) | béta-BTS, béta-BSC, béta-MSC, béta-VLR, alfa-HLR | rádiós és kapcsoló elemek, helyzetfrissítés, VLR-váltáskor a honos HLR |
| d) | alfa-AuC | MS-A1 $K_i$-jét csak a honos AuC ismeri |

**Csapda:** c)-ből ne hagyd ki a BTS-t és a BSC-t (a hallgató ezért vesztett pontot). Mindig olvasd el: beszélgetés közbeni (handover, 2013/8) vagy általános mozgás (itt) a kérdés.`,
  },
]
