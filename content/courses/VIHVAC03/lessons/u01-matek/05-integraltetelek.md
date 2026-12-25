---
id: emt-u01-integraltetelek
title: "Gauss- és Stokes-tétel"
unit: u01-matek
order: 5
tema: [emt-integraltetel, emt-vektoranalizis]
minutes: 7
source: "EMT gyakorlati tankönyv, 2. fejezet (Matematikai eszköztár)"
---

Az integráltételek kötik össze a Maxwell-egyenletek integrális és differenciális alakját. Szemléletük egyszerű: ami egy zárt felületen kilép, az belül keletkezett, és ami egy hurok mentén körbefolyik, az a hurkon átdöfő örvényekből jön.

:::elmelet Gauss-Osztrogradszkij-tétel és Stokes-tétel
$$\oint_{A(V)}\mathbf v\,\mathrm d\mathbf A=\int_V\operatorname{div}\mathbf v\,\mathrm dV,\qquad\oint_{L(A)}\mathbf v\,\mathrm d\mathbf l=\int_A\operatorname{rot}\mathbf v\,\mathrm d\mathbf A.$$
A görbe körüljárási iránya és a felület normálisa a jobbkéz-szabály szerint tartozik össze.
:::

:::pelda A két tétel ellenőrzése
**Gauss.** $\mathbf v=x\mathbf e_x+y\mathbf e_y+z\mathbf e_z$, $\operatorname{div}\mathbf v=3$. Egy $R$ sugarú gömbön a mező merőleges és nagysága $R$: a fluxus $R\cdot4\pi R^2=4\pi R^3$, a térfogati integrál $3\cdot\frac43\pi R^3=4\pi R^3$.

**Stokes.** $\mathbf v=-y\mathbf e_x+x\mathbf e_y$ egy $R$ sugarú körön érintőirányú, nagysága $R$: a cirkuláció $2\pi R^2$. A rotáció $2\mathbf e_z$, fluxusa a körlapon $2\pi R^2$.
:::

## Egyszerű differenciálegyenletek

- $y'=-y/\tau$ megoldása $y=y_0\mathrm e^{-t/\tau}$ (töltésrelaxáció, kondenzátor önkisülése).
- $y''=\gamma^2y$ megoldása $y=A\mathrm e^{-\gamma z}+B\mathrm e^{\gamma z}$, $\gamma=j\beta$ esetén két ellentétes irányba haladó hullám.
- Egydimenziós Poisson egyenlet állandó $\rho$-val: $\varphi=-\frac{\rho}{2\varepsilon}x^2+C_1x+C_2$, az állandók a peremfeltételekből jönnek.

:::figyelem Irányítás
A Stokes-tételnél a felület normálisát a körüljárásból a jobbkéz-szabály adja. Ha a normálist fordítva veszed fel, a fluxus előjelet vált.
:::

:::check emt-m-integraltetelek
