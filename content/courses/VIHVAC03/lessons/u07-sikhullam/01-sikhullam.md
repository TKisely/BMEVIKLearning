---
id: emt-u07-sikhullam
title: "A síkhullám"
unit: u07-sikhullam
order: 1
tema: [emt-sikhullam, emt-hullamimpedancia, emt-terjedesi-egyutthato]
minutes: 9
source: "EMT gyakorlati tankönyv 8. fejezet (elméleti összefoglaló, 14. előadás, 40 megoldott vizsgafeladat)"
---
Ha a vizsgált tartomány mérete összemérhető a hullámhosszal, a teljes Maxwell-egyenletrendszert kell használni, és a tér hullámként terjed. A legegyszerűbb a síkhullám: a terjedési irányra merőleges síkokban mindenütt ugyanaz a térerőssége. Távolról nézve minden antenna tere síkhullámnak látszik.

:::elmelet Hullámegyenlet és terjedési együttható
Szigetelőben $\Delta\mathbf{E}=\mu\varepsilon\,\partial^2\mathbf{E}/\partial t^2$, a terjedési sebesség $v=1/\sqrt{\mu\varepsilon}=c/n$, ahol $n=\sqrt{\varepsilon_r\mu_r}$. Szinuszos esetben
$$\gamma=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)}=\alpha+j\beta,\qquad Z=\sqrt{\frac{j\omega\mu}{\sigma+j\omega\varepsilon}}.$$
A $z$ irányba haladó, $x$ irányú elektromos terű hullám:
$$\mathbf{E}=E^+\mathrm{e}^{-\gamma z}\,\mathbf{e}_x,\qquad\mathbf{H}=\frac{E^+}{Z}\mathrm{e}^{-\gamma z}\,\mathbf{e}_y.$$
:::

$\mathbf{E}$, $\mathbf{H}$ és a terjedési irány ebben a sorrendben jobbsodrású rendszert alkot. Mindkét tér merőleges a terjedési irányra, ez a TEM hullám.

:::elmelet Ideális szigetelő
$\sigma=0$ esetén $\alpha=0$, nincs csillapítás, és
$$\beta=\omega\sqrt{\mu\varepsilon}=\frac{2\pi}{\lambda},\qquad Z=\sqrt{\frac{\mu}{\varepsilon}}=\frac{120\pi\ \Omega}{\sqrt{\varepsilon_r}}\ (\mu_r=1).$$
A térerősségek fázisban vannak, $|\mathbf{E}|=Z|\mathbf{H}|$. Vákuumban $Z_0\approx120\pi\approx377\ \Omega$.
:::

:::pelda Elektromos tér a mágneses térből
Levegőben $\mathbf{H}=5\,\mathrm{e}^{j(\omega t-\beta z)}\,\mathbf{e}_x$ A/m, a hullám $+z$ irányba halad.

Nagyság: $|\mathbf{E}|=377\cdot5\approx1885$ V/m. Irány: $\mathbf{E}\times\mathbf{e}_x$ legyen $+\mathbf{e}_z$ irányú. Mivel $\mathbf{e}_y\times\mathbf{e}_x=-\mathbf{e}_z$, ezért $\mathbf{E}=-1885\,\mathrm{e}^{j(\omega t-\beta z)}\,\mathbf{e}_y$ V/m.
:::

:::figyelem Szigetelő vagy vezető?
Mielőtt képletet választasz, hasonlítsd össze $\sigma$-t és $\omega\varepsilon$-t. Ha $\sigma\gg\omega\varepsilon$, a közeg jó vezető, és a jó vezető képletei kellenek.
:::

:::check emt-sh-z0
:::check emt-40-15
:::check emt-40-18-19
