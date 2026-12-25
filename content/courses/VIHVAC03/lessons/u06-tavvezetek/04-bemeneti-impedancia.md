---
id: emt-u06-bemeneti-impedancia
title: "A bemeneti impedancia"
unit: u06-tavvezetek
order: 4
tema: [emt-bemeneti-impedancia, emt-hullamimpedancia]
minutes: 8
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
A vezeték a forrás felől nézve egy impedanciaként viselkedik, amely a lezárástól, a hullámimpedanciától és a hossztól is függ. Ez teszi a távvezetéket impedanciatranszformátorrá.

:::elmelet Bemeneti impedancia ideális vezetéken
$$Z_{be}=Z_0\,\frac{Z_2+jZ_0\operatorname{tg}\beta l}{Z_0+jZ_2\operatorname{tg}\beta l}.$$
:::

:::elmelet Nevezetes esetek
- Illesztett lezárás: $Z_{be}=Z_0$ minden hosszra.
- Rövidzár: $Z_{be}=jZ_0\operatorname{tg}\beta l$, tisztán reaktív.
- Szakadás: $Z_{be}=-jZ_0\operatorname{ctg}\beta l$, tisztán reaktív.
- Negyedhullámú vezeték ($l=\lambda/4$): $Z_{be}=Z_0^2/Z_2$.
- Félhullámú vezeték ($l=\lambda/2$): $Z_{be}=Z_2$.
- Üresjárási és rövidzárási mérésből: $Z_0=\sqrt{Z_{sz}Z_{rz}}$.
:::

:::pelda Negyedhullámú vezeték
$Z_0=60\ \Omega$, $l=\lambda/4$, $R_2=120\ \Omega$:
$$Z_{be}=\frac{Z_0^2}{R_2}=\frac{3600}{120}=30\ \Omega.$$
:::

:::tipp A tangens periódusa
A tangens $\pi$ szerint periodikus, ezért $\beta l$-ből nyugodtan levonhatod $\pi$ egész többszörösét. Például $\operatorname{tg}(40\pi/3)=\operatorname{tg}(\pi/3)=\sqrt3$.
:::

:::figyelem Meddő teljesítmény
Tisztán reaktív bemenetnél a meddő teljesítmény $Q=\frac12|I_1|^2X_{be}$ (csúcsértékekkel). Ha a kérdés effektív értéket kér, a végén ne felejts el $\sqrt2$-vel osztani.
:::

:::check emt-tvg-lambda4
:::check emt-tvg-rovidzar
:::check emt-40-13-14
