---
id: emt-u02-energia-poynting
title: "Energia és Poynting-tétel"
unit: u02-maxwell
order: 4
tema: [emt-energia, emt-maxwell]
minutes: 7
source: "EMT gyakorlati tankönyv, 3. fejezet (Alapfogalmak és a Maxwell-egyenletek)"
---

Az elektromágneses tér energiát tárol, és energiát szállít. A Poynting-tétel az energiamegmaradás a tér nyelvén.

:::elmelet Energiasűrűség és Poynting-tétel
Lineáris közegben $w=\frac12\varepsilon E^2+\frac12\mu H^2$. A $V$ térfogatra (határa a zárt $A$ felület):
$$-\frac{\mathrm dW}{\mathrm dt}=\int_V\frac{J^2}{\sigma}\mathrm dV-\int_V\mathbf E_{be}\mathbf J\,\mathrm dV+\oint_{A}(\mathbf E\times\mathbf H)\,\mathrm d\mathbf A.$$
:::

Szavakkal: a tárolt energia csökkenése egyenlő a Joule-hővel, mínusz a beiktatott erők munkájával, plusz a felületen kiáramló teljesítménnyel. Az $\mathbf S=\mathbf E\times\mathbf H$ Poynting-vektor az egységnyi felületen átáramló teljesítmény (W/m$^2$).

:::pelda Energiasűrűség levegőben
$E=500$ V/cm $=5\cdot10^4$ V/m, $H=1000$ A/m. Az elektromos tag $\frac12\cdot8{,}854\cdot10^{-12}\cdot(5\cdot10^4)^2\approx0{,}011$ J/m$^3$, a mágneses $\frac12\cdot4\pi\cdot10^{-7}\cdot10^6\approx0{,}628$ J/m$^3$, összesen $w\approx0{,}639$ J/m$^3$.
:::

:::tipp Szigetelőben, külső forrás nélkül
Ha $\sigma=0$ és $\mathbf E_{be}=\mathbf 0$, a mérleg $-\frac{\mathrm d}{\mathrm dt}\int_Vw\,\mathrm dV=\oint_A\mathbf S\,\mathrm d\mathbf A$: a tárolt energia csak úgy csökkenhet, hogy kiáramlik.
:::

:::figyelem Mértékegység
A V/cm egységet mindig váltsd át V/m-re, mielőtt négyzetre emeled. Itt a különbség $10^4$-szeres.
:::

:::check emt-a-energiamerleg-2018
:::check emt-a-40-8
