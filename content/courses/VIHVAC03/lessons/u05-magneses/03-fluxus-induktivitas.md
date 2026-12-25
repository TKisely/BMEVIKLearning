---
id: emt-u05-fluxus-induktivitas
title: Fluxus és induktivitás
unit: u05-magneses
order: 3
tema: [emt-magneses-fluxus, emt-induktivitas, emt-kolcsonos-induktivitas, emt-szolenoid-toroid]
minutes: 10
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Az induktivitás azt mondja meg, mekkora fluxust kelt egységnyi áram. Lineáris közegben a fluxus arányos az árammal, ezért ez egy állandó, csak a geometriától és az anyagtól függ.

:::elmelet Fluxus és induktivitás
Egy $S$ felület fluxusa $\Phi=\int_S\mathbf{B}\,\mathrm{d}\mathbf{A}$, egy $N$ menetes tekercs tekercsfluxusa $\Psi=N\Phi$.
$$L=\frac{\Psi}{I}\ \text{(öninduktivitás)},\qquad L_{21}=\frac{\Psi_2}{I_1}\ \text{(kölcsönös induktivitás)},\qquad L_{12}=L_{21}=M.$$
A kölcsönös induktivitás előjeles: pozitív, ha az 1. áram tere a 2. kör referenciairányával egyezően halad át a 2. körön.
:::

**Számolási recept.**
1. Felveszünk $I$ áramot.
2. A gerjesztési vagy a Biot-Savart-törvényből kiszámoljuk $\mathbf{B}$-t.
3. A kért felületen integrálva megkapjuk $\Phi$-t, majd $\Psi=N\Phi$.
4. $L=\Psi/I$.

:::pelda Toroid önindukciója
Egy $R$ közepes sugarú, $A$ keresztmetszetű toroidon $N$ menet van, $d\ll R$. A gerjesztési törvényből $H\approx\dfrac{NI}{2\pi R}$, így
$$\Psi=N\mu HA=\frac{\mu N^2AI}{2\pi R},\qquad L=\frac{\mu N^2A}{2\pi R}.$$
A menetszám négyzetesen szerepel, mert a teret és a fluxuskapcsolódást is növeli.
:::

**Belső induktivitás.** Ha a fluxus a vezető belsejében is van, a fluxuskapcsolódás nehezen értelmezhető, ezért az energiából számolunk: $\tfrac12L_bI^2=\int_V\tfrac12\mu H^2\,\mathrm{d}V$. Hengeres vezetőre egyenáramnál $L_b'=\mu/(8\pi)$ hosszegységenként, a sugártól függetlenül.

:::tipp Kölcsönös induktivitás szimmetriája
Ha az egyik irányban nehéz a fluxust kiszámolni, használd a másikat. Két koncentrikus hurok közül a kis hurok fluxusa a nagy hurok homogén teréből könnyen jön, és $L_{12}=L_{21}$ miatt a nagy hurok fluxusa is megvan.
:::

:::check emt-zh22-a4-szolenoid
:::check emt-gy4-8-toroid-induktivitas
:::check emt-40-4-keret-fluxus
