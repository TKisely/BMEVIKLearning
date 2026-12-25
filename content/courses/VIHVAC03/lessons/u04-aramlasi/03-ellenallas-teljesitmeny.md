---
id: emt-u04-ellenallas-teljesitmeny
title: Ellenállás és Joule-teljesítmény
unit: u04-aramlasi
order: 3
tema: [emt-ellenallas-aramlasi, emt-joule-teljesitmeny, emt-retegzett-aramlas]
minutes: 9
source: "EMT gyakorlati tankönyv, 5. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Két elektróda között a feszültség arányos az árammal, az arányossági tényező az ellenállás. A térből úgy kapjuk meg, hogy felveszünk egy áramot, és kiszámoljuk, mekkora feszültség tartozik hozzá.

:::elmelet Ellenállás, vezetés, teljesítmény
$$R=\frac{U}{I}=\frac{\int_L\mathbf{E}\,\mathrm{d}\mathbf{l}}{\int_A\mathbf{J}\,\mathrm{d}\mathbf{A}},\qquad G=\frac1R.$$
A Joule-teljesítmény sűrűsége $p=\mathbf{J}\mathbf{E}=J^2/\sigma$, a teljes teljesítmény
$$P=\int_V\frac{J^2}{\sigma}\,\mathrm{d}V=RI^2.$$
Állandó keresztmetszetű vezetőre $R=\dfrac{l}{\sigma A}$.
:::

**Számolási recept.**
1. Felveszünk $I$ áramot.
2. A szimmetriából kiszámoljuk $J$-t ($I$ osztva azzal a felülettel, amelyen átfolyik).
3. $E=J/\sigma$.
4. Integrálva megkapjuk $U$-t.
5. $R=U/I$.

:::pelda Koaxiális kábel szivárgási ellenállása
Az érből a köpeny felé sugárirányban szivárog az áram. Egy $r$ sugarú, $l$ hosszú hengerpaláston $J=\dfrac{I}{2\pi rl}$, ebből
$$U=\int_{r_1}^{r_2}\frac{I}{2\pi\sigma lr}\,\mathrm{d}r=\frac{I}{2\pi\sigma l}\ln\frac{r_2}{r_1},\qquad R=\frac{\ln(r_2/r_1)}{2\pi\sigma l}.$$
Hosszabb kábel szivárgási ellenállása kisebb, mert több párhuzamos út van.
:::

:::tipp Rétegzett közeg
Ha az áram egymás után halad át két rétegen, a rétegek ellenállása sorosan adódik össze, és a határon $J_n$ folytonos. A rosszabbul vezető rétegben nagyobb a térerősség. Ha az $\varepsilon/\sigma$ hányados a két rétegben különböző, a határon töltés halmozódik fel.
:::

:::check emt-zh18t-a5-huzal-teljesitmeny
:::check emt-gy4-4-koax-szivargas
:::check emt-zh18o-a-ii-ketretegu
