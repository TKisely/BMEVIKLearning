---
id: emt-u02-anyagjellemzok
title: "Anyagjellemzők és anyagegyenletek"
unit: u02-maxwell
order: 2
tema: [emt-anyagjellemzok, emt-maxwell]
minutes: 8
source: "EMT gyakorlati tankönyv, 3. fejezet (Alapfogalmak és a Maxwell-egyenletek)"
---

A Maxwell-egyenletek négy térjellemzőt tartalmaznak ($\mathbf E$, $\mathbf D$, $\mathbf H$, $\mathbf B$). Hogy ezek hogyan függnek össze, az az anyagtól függ.

## Polarizáció és mágnesezettség

Szigetelőben a kötött töltések kis dipólusokká rendeződnek. A dipólusmomentum térfogati sűrűsége a polarizáció, $\mathbf P$. Mágneses anyagban az atomi köráramokat a mágnesezettség, $\mathbf M$ írja le.

:::elmelet Anyagegyenletek
$$\mathbf D=\varepsilon_0\mathbf E+\mathbf P,\qquad\mathbf B=\mu_0(\mathbf H+\mathbf M)\qquad\text{(mindig)}$$
Lineáris közegben $\mathbf P=\varepsilon_0\chi\mathbf E$ és $\mathbf M=\chi_m\mathbf H$, ezért
$$\mathbf D=\varepsilon_0\varepsilon_r\mathbf E,\quad\varepsilon_r=1+\chi,\qquad\mathbf B=\mu_0\mu_r\mathbf H,\quad\mu_r=1+\chi_m,\qquad\mathbf J=\sigma\mathbf E.$$
$\varepsilon_0\approx8{,}854\cdot10^{-12}$ As/(Vm), $\mu_0=4\pi\cdot10^{-7}$ Vs/(Am), $c=1/\sqrt{\mu_0\varepsilon_0}$.
:::

A közeg lehet **lineáris** vagy nemlineáris, **izotrop** ($\varepsilon$ skalár) vagy anizotrop ($\varepsilon$ tenzor, ekkor $\mathbf D$ nem párhuzamos $\mathbf E$-vel), **homogén** vagy inhomogén. Rézben $\sigma\approx6\cdot10^7$ S/m, jó szigetelőben $10^{-20}$ S/m nagyságrendű is lehet.

A nem elektromágneses töltésmozgató hatásokat (akkumulátor, fotogeneráció) beiktatott térerősséggel írjuk le: $\mathbf J=\sigma(\mathbf E+\mathbf E_{be})+\mathbf J_{be}$.

:::pelda Eltolás anizotrop anyagban
$\mathbf E=(4\mathbf e_y+3\mathbf e_z)$ V/m, $\mathbf P=6\mathbf e_z$ pC/m$^2$. Komponensenként $\varepsilon_0\mathbf E=(35{,}42\mathbf e_y+26{,}56\mathbf e_z)$ pC/m$^2$, így $\mathbf D=(35{,}42\mathbf e_y+32{,}56\mathbf e_z)$ pC/m$^2$, $|\mathbf D|\approx48{,}1$ pC/m$^2$.
:::

:::figyelem Vektorok, nem nagyságok
$\mathbf P=\mathbf D-\varepsilon_0\mathbf E$ vektoriális különbség. Ha csak $|\mathbf D|$ és $|\mathbf E|$ ismert, $|\mathbf P|$ nem határozható meg, hacsak a közeg nem lineáris és izotrop.
:::

:::check emt-a-k-anyag
:::check emt-es-eltolas-2017b
