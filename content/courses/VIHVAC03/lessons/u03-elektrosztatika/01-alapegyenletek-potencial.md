---
id: emt-u03-alapegyenletek-potencial
title: "Az elektrosztatika egyenletei és a potenciál"
unit: u03-elektrosztatika
order: 1
tema: [emt-potencial, emt-gauss, emt-maxwell]
minutes: 9
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Az elektrosztatika a nyugvó töltések időben állandó terével foglalkozik. Nincs áram ($\mathbf J=0$), és semmi sem változik, ezért a Maxwell-egyenletekből csak kettő marad, a közeget pedig a permittivitás írja le.

:::elmelet Az elektrosztatika egyenletei
$$\operatorname{rot}\mathbf E=\mathbf 0,\qquad\operatorname{div}\mathbf D=\rho,\qquad\mathbf D=\varepsilon\mathbf E.$$
Integrálisan $\oint_L\mathbf E\,\mathrm d\mathbf l=0$ és $\oint_A\mathbf D\,\mathrm d\mathbf A=Q$ (Gauss-tétel, $Q$ a zárt felületen belüli szabad töltés).
:::

## A skalárpotenciál

Mivel $\mathbf E$ örvénymentes, felírható egy skalárfüggvény gradienseként:
$$\mathbf E=-\operatorname{grad}\varphi,\qquad\varphi(P)=\int_P^O\mathbf E\,\mathrm d\mathbf l,\qquad U_{AB}=\int_A^B\mathbf E\,\mathrm d\mathbf l=\varphi_A-\varphi_B.$$
$O$ az alappont, ennek potenciálja nulla. A feszültség nem függ az integrálás útjától. A potenciál skalár, voltmérővel mérhető, és az ekvipotenciális felületek mindenütt merőlegesek az erővonalakra.

:::elmelet Poisson és Laplace egyenlet
Homogén közegben $\Delta\varphi=-\dfrac{\rho}{\varepsilon}$ (Poisson), töltésmentes helyen $\Delta\varphi=0$ (Laplace). Végtelen, homogén térben véges töltéseloszlásra
$$\varphi(\mathbf r)=\frac{1}{4\pi\varepsilon}\int_V\frac{\rho(\mathbf r')\,\mathrm dV'}{|\mathbf r-\mathbf r'|},$$
ami a ponttöltések potenciáljának szuperpozíciója.
:::

:::pelda Térerősség a potenciálból
$\phi=5\cos(\pi x)$. Csak az $x$ szerinti derivált nem nulla: $\mathbf E=-\mathbf e_x\frac{\mathrm d}{\mathrm dx}(5\cos\pi x)=5\pi\sin(\pi x)\,\mathbf e_x$.
És fordítva: $\phi=-2x^2$ esetén $\Delta\phi=-4$ V/m$^2$, így $\rho=-\varepsilon_0\Delta\phi\approx35{,}4$ pC/m$^3$.
:::

:::figyelem Előjel a Poisson egyenletben
Az 5. előadás jegyzetében $\Delta\varphi=\rho/\varepsilon$ szerepel, ez hibás. Helyesen $\Delta\varphi=-\rho/\varepsilon$, mert $\operatorname{div}\mathbf E=\rho/\varepsilon$ és $\mathbf E=-\operatorname{grad}\varphi$. Pozitív töltés környezetében a potenciálnak maximuma van, ott a második derivált negatív.
:::

:::check emt-es-grad-2018
:::check emt-es-poisson-2021pot
:::check emt-es-potencial-feszultseg
