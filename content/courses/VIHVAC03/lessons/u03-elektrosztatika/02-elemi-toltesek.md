---
id: emt-u03-elemi-toltesek
title: "Ponttöltés, vonaltöltés, töltött sík, dipólus"
unit: u03-elektrosztatika
order: 2
tema: [emt-ponttoltes, emt-vonaltoltes, emt-feluleti-toltes, emt-gauss]
minutes: 10
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Szinte minden elektrosztatikai feladat három alapesetből és azok szuperpozíciójából áll. Mindhárom a Gauss-tételből jön, egy szimmetriának megfelelő felülettel: gömbbel, hengerrel vagy lapos dobozzal.

:::elmelet A három alapeset
| elrendezés | térerősség | potenciál |
|---|---|---|
| ponttöltés $Q$ | $E_r=\dfrac{Q}{4\pi\varepsilon r^2}$ | $\varphi=\dfrac{Q}{4\pi\varepsilon r}$, alappont a végtelenben |
| vonaltöltés $q$ | $E_r=\dfrac{q}{2\pi\varepsilon r}$ | $\varphi=\dfrac{q}{2\pi\varepsilon}\ln\dfrac{r_0}{r}$, alappont az $r_0$ sugarú hengeren |
| síkfelület $\sigma$ | $E=\dfrac{\sigma}{2\varepsilon}$ mindkét oldalon | lineárisan változik a síktól mért távolsággal |
:::

**Ponttöltés:** gömb alakú Gauss-felület, $D\cdot4\pi r^2=Q$. **Vonaltöltés:** $l$ hosszú hengerpalást, $D\cdot2\pi rl=ql$. **Sík:** mindkét oldalon kilógó doboz, a fluxus két alaplapon lép ki, $2\varepsilon E=\sigma$.

## Töltésdipólus

Két, $d$ távolságú $+Q$ és $-Q$ töltés potenciálja $\varphi=\frac{Q}{4\pi\varepsilon}\left(\frac1{r_+}-\frac1{r_-}\right)$. A felezőmerőleges síkon $\varphi=0$. Nagy távolságból ($r\gg d$) a $p=Qd$ dipólusmomentummal $\varphi\approx\frac{p\cos\vartheta}{4\pi\varepsilon r^2}$.

:::pelda Töltött gyűrű a huzal mellett
$R=15$ cm sugarú gyűrű, $Q=50$ pC, a huzal sugara $a=0{,}75$ mm. A huzal felszínétől $h=1$ mm-re a gyűrű egyenes vonaltöltésnek látszik: $q=\frac{Q}{2\pi R}\approx5{,}31\cdot10^{-11}$ C/m, $E\approx\frac{q}{2\pi\varepsilon_0(a+h)}\approx545$ V/m.
:::

:::figyelem A vonaltöltés alappontja
A vonaltöltésnél a végtelen távoli pont nem lehet alappont, mert $\ln r$ a végtelenben nem tart nullához. Mindig kell egy véges $r_0$, vagy két ellentétes vonaltöltésnél a két tag különbsége, amelyből $r_0$ kiesik.
:::

:::tipp Vékony lemez vagy vastag fém?
A $\sigma/(2\varepsilon)$ képlet vékony, mindkét oldalon teret keltő lemezre igaz. Vastag fémtest felületén, ahol bent $E=0$, a teljes fluxus egy oldalon lép ki: $E=\sigma/\varepsilon$.
:::

:::check emt-es-gyuru-huzal
:::check emt-es-40-23
:::check emt-es-40-6
