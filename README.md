# VIK Tudástár

Magyar nyelvű, játékos tanulóoldal BME VIK hallgatóknak. Leckék, régi vizsga- és ZH-feladatok lépésenként, próbavizsga, ismétlés és kereshető tudástár. Két tárgy van benne: Infokommunikáció (VITMAB05) és Elektromágneses terek alapjai (VIHVAC03).

Megnyitás bárhonnan: https://tkisely.github.io/BMEVIKLearning/

A saját gépeden is futtathatod. Nincs fiók, szerver vagy adatgyűjtés, a haladásod a böngésződben marad.

## Futtatás egy új gépen

### 1. Telepítsd, ami kell

- **Node.js 22** (22.19 vagy újabb 22-es): https://nodejs.org
- **Git**: https://git-scm.com. Macen a `git --version` parancs felajánlja a telepítést.

Ellenőrzés:

```bash
node --version
git --version
```

### 2. Töltsd le és telepítsd

```bash
git clone https://github.com/TKisely/BMEVIKLearning.git
cd BMEVIKLearning
npm ci
```

### 3. Indítsd el

```bash
npm start
```

Ez elkészíti az oldalt, majd kiírja a címeket. Ezen a gépen: http://localhost:4322/

Leállítás: `Ctrl+C`. Macen a parancsok helyett az `Oldal_inditasa.command` fájlra is kattinthatsz duplán. Első indításkor a telepítést is elvégzi.

### 4. Megnyitás telefonon vagy tableten

A telefon legyen ugyanazon a hálózaton, mint a gép. Nyisd meg az `npm start` által kiírt „Telefonról” címet. Ha több cím is látszik, próbáld ki mindet. Ha egyik sem nyílik meg, engedélyezd a Node.js bejövő kapcsolatait a gép tűzfalában, és ellenőrizd, hogy a gép ébren van.

## A haladásod átvitele

A haladás, a csillagok és a rontott kérdések **nincsenek a gitben**. Csak abban a böngészőben vannak meg, ahol gyakoroltál.

1. A régi gépen nyisd meg az **Adataim** oldalt, és mentsd ki az adataidat.
2. Vidd át a fájlt az új gépre.
3. Ott az **Adataim** oldalon töltsd be.

A `localhost`, a hálózati cím és a GitHub Pages címe külön helynek számít, tehát külön haladást tárol.

## Fejlesztés

```bash
npm run dev
```

Az oldal a http://localhost:4321/ címen nyílik meg, és a kód módosításait azonnal mutatja. Ha a `content/` mappában változtatsz, indítsd újra a parancsot, mert a tartalmat induláskor dolgozza fel.

| Parancs | Mire való |
|---|---|
| `npm start` | elkészíti és elindítja az oldalt (4322) |
| `npm run serve` | a már elkészült oldalt indítja el |
| `npm run dev` | fejlesztői szerver (4321) |
| `npm run validate:content` | ellenőrzi a tartalmat |
| `npm test` | automatikus tesztek |
| `npm run check` | tartalom, build és tesztek együtt, feltöltés előtt futtasd |
| `npm run check:links` | minden belső hivatkozás létező oldalra mutat |
| `npm run report:guides` | számolós lépések, amelyek nem játszhatók képletkirakóként |
| `npm run report:rules` | feladatok, amelyek megsértik a `docs/CONTENT_RULES.md` mérhető szabályait |
| `npm run report:practice [azonosító]` | melyik vizsgafeladat és kérdés mögé milyen gyakorló kerül |
| `npm run report:values` | behelyettesített értékek, amelyek forrása nem látszik |

### Mi hol van

| Hely | Tartalom |
|---|---|
| `content/courses/<KÓD>/exercises/` | feladatok |
| `content/courses/<KÓD>/lessons/` | leckék |
| `content/labels.json` | címkék és szinonimák a kereséshez |
| `src/components/` | a feladatlejátszó, a próbavizsga és a többi felület |
| `src/lib/guided.ts` | képletkirakó és számológép |
| `src/lib/progress.ts` | haladás és csillagok |
| `scripts/build-data.ts` | a tartalomból elkészíti az oldal adatait |
| `docs/` | tervek, döntések, szabályok |

A `dist/`, a `public/data/` és a `src/generated/` mappát a build hozza létre. Ezeket ne szerkeszd.

### Egy módosítás menete

```bash
git pull
```

Módosítsd a fájlokat, majd:

```bash
npm run check
git add -A
git commit -m "Mit változtattál"
git push
```

A `main` ágra küldött változtatás néhány perc múlva megjelenik a GitHub Pages oldalon is. A folyamatot a repó Actions fülén látod. Ha egy ellenőrzés hibát talál, a régi változat marad kint.

Ha két gépen dolgozol, kezdéskor mindig `git pull`, befejezéskor mindig `git push`.

Az első commit előtt állítsd be a neved és az e-mail-címed. A cím a nyilvános repóban látszik, ezért használd a GitHub noreply címedet (GitHub, Settings, Emails):

```bash
git config --global user.name "A neved"
git config --global user.email "a-github-noreply-cimed"
```

Az első `git push` bejelentkezést kér. A GitHub itt nem a jelszavadat fogadja el. A legegyszerűbb a GitHub CLI (https://cli.github.com) telepítése, majd:

```bash
gh auth login
```

## Folytatás Claude Code-dal

1. Nyisd meg a `BMEVIKLearning` mappát a Claude Code-ban. A `CLAUDE.md` szabályait magától beolvassa.
2. Első üzenetnek ezt írd:

> Olvasd el a CLAUDE.md, a docs/HANDOFF.md és a docs/PROJECT_KNOWLEDGE.md fájlt, és onnan folytassuk.

A korábbi beszélgetés és a Claude helyi memóriája nem kerül át a másik gépre. Ami ezekből a munkához kell, az a `docs/PROJECT_KNOWLEDGE.md` fájlban van.

## Ami szándékosan nincs a repóban

- `docs/SOURCES.local.md`: privát megosztási linkek. Ha új forrásanyagot töltenél le, ezt külön másold át. **Ne töltsd fel.**
- `sources/raw/`: letöltött nyers anyagok, jelenleg üres.

Az oldal futtatásához és fejlesztéséhez egyik sem kell.

## Ha valami nem megy

| Jelenség | Megoldás |
|---|---|
| `npm ci` hibát ír | Nézd meg a `node --version` kimenetét, legalább 22.12 kell. |
| `npm ci` figyelmeztetéseket ír (`EBADENGINE`, `vulnerabilities`) | Ettől még működik. Hiba csak akkor van, ha a parancs `npm error` sorral áll le. |
| „A 4322-es port foglalt” | Az oldal már fut, vagy indítsd más porton: `npm run serve -- 4330` |
| Régi változat látszik | Futtasd újra az `npm start` parancsot, majd frissítsd az oldalt. |
| Üres listák, hiányzó feladatok | A build megszakadt. Futtasd: `npm run validate:content`, javítsd a hibát, majd `npm start` |

Nem hivatalos egyetemi oldal. Hallgatói kidolgozásokból készült, hiba előfordulhat benne.
