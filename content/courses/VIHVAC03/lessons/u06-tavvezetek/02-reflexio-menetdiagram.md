---
id: emt-u06-reflexio-menetdiagram
title: "Reflexió és bekapcsolási jelenségek"
unit: u06-tavvezetek
order: 2
tema: [emt-reflexio, emt-menetdiagram]
minutes: 8
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
Ha egy vezetékre egyenfeszültséget kapcsolunk, egy feszültséglépcső indul el $v$ sebességgel. A lépcsővel együtt egy $U/Z_0$ nagyságú áramlépcső is halad. Amikor a lépcső eléri a vezeték végét, a lezárásnál visszaverődik.

:::elmelet Reflexiós tényező
A visszavert hullám a beeső hullám $r$-szerese:
$$r=\frac{U_2^-}{U_2^+}=\frac{Z_2-Z_0}{Z_2+Z_0}.$$
- szakadás ($Z_2=\infty$): $r=1$,
- rövidzár ($Z_2=0$): $r=-1$,
- illesztés ($Z_2=Z_0$): $r=0$, nincs visszavert hullám.

Passzív lezárásnál $|r|\le1$. A forrás oldalán ugyanez történik a belső impedanciával, ideális feszültségforrásnál $r_1=-1$.
:::

A menetdiagram a hullámok útját ábrázolja a hely és az idő síkjában. A forrásból induló hullám $\tau=l/v$ idő alatt ér a lezárásig, ott $r$-szeresen visszaverődik, majd a forrásnál $r_1$-szeresen. Egy adott pontban a feszültség az addig odaérkezett összes hullám összege.

:::pelda Bekapcsolás üresen járó kábelen
Egy $100$ m hosszú, $\varepsilon_r=9$ szigetelésű kábelre $1$ kV-ot kapcsolunk. Mekkora a feszültség a kábel közepén $2\ \mu$s múlva?

$v=c/\sqrt{\varepsilon_r}=10^8$ m/s, $\tau=1\ \mu$s. A közepére a hullám $0{,}5\ \mu$s-kor ér ($1$ kV). A nyitott végről ($r_2=+1$) visszavert $+1$ kV $1{,}5\ \mu$s-kor ér vissza a közepére, ekkor $2$ kV. A forrásról ($r_1=-1$) visszavert $-1$ kV csak $2{,}5\ \mu$s-kor érkezik. Tehát $2\ \mu$s-kor $2$ kV.
:::

:::figyelem Illesztett vezeték és elágazás
Ha a hullám a csatlakozásnál éppen $Z_0$-t lát, nincs visszaverődés. Két párhuzamos $200\ \Omega$-os vezeték eredője $100\ \Omega$, így egy $100\ \Omega$-os vezetékről érkező hullám akadálytalanul továbbmegy.
:::

:::check emt-40-11
:::check emt-tvg-r2
:::check emt-40-12
