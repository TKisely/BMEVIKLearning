---
id: emt-u04-alapegyenletek
title: A stacionárius áramlási tér egyenletei
unit: u04-aramlasi
order: 1
tema: [emt-aramlasi-alapegyenletek, emt-aramsuruseg]
minutes: 8
source: "EMT gyakorlati tankönyv, 5. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Stacionárius áramlási térben egy vezető közegben időben állandó áram folyik. Semmi sem változik az időben, a töltések mégis mozognak. Ez a földelések, szivárgási ellenállások, lépésfeszültség és nyomtatott áramköri ellenállások számításának alapja.

Jelölések: $\mathbf{J}$ áramsűrűség [A/m²], $\sigma$ fajlagos vezetőképesség [S/m] (ebben a témában $\sigma$ mindig ezt jelenti), $\mathbf{E}$ és $\varphi$ térerősség és potenciál, $\mathbf{E}_{be}$, $\mathbf{J}_{be}$ beiktatott (idegen) térerősség és áramsűrűség.

:::elmelet A stacionárius áramlási tér egyenletei
$$\operatorname{rot}\mathbf{E}=\mathbf{0},\qquad \operatorname{div}\mathbf{J}=0,\qquad \mathbf{J}=\sigma(\mathbf{E}+\mathbf{E}_{be})+\mathbf{J}_{be}.$$
Integrális alakban $\oint_L\mathbf{E}\,\mathrm{d}\mathbf{l}=0$ és $\oint_A\mathbf{J}\,\mathrm{d}\mathbf{A}=0$, vagyis zárt felületen annyi áram lép be, amennyi kilép.
:::

A $\operatorname{div}\mathbf{J}=0$ a töltésmegmaradásból jön: stacionárius esetben a töltés sehol sem halmozódik fel. Mivel $\mathbf{E}$ örvénymentes, van skalárpotenciál, $\mathbf{E}=-\operatorname{grad}\varphi$. Homogén közegben, beiktatott tér nélkül ebből a Laplace-egyenlet lesz: $\Delta\varphi=0$.

:::elmelet Határfeltételek
Két vezető közeg határán a térerősség tangenciális és az áramsűrűség normális komponense folytonos:
$$E_{2t}=E_{1t},\qquad J_{2n}=J_{1n}.$$
Vezető és szigetelő határán a szigetelőbe nem folyik áram, ezért a vezető oldalon $J_n=0$, azaz $\partial\varphi/\partial n=0$ (Neumann-peremfeltétel). Az áramvonalak a határral párhuzamosan haladnak.
:::

:::figyelem Inhomogén közeg
Ha $\sigma$ helyről helyre változik, a $\operatorname{div}\mathbf{J}=0$ továbbra is igaz, de a $\operatorname{div}\mathbf{E}=0$ nem. Mivel $\operatorname{div}(\sigma\mathbf{E})=\sigma\operatorname{div}\mathbf{E}+\mathbf{E}\operatorname{grad}\sigma=0$, ahol $\operatorname{grad}\sigma\neq0$, ott töltés halmozódik fel. Ezt kérdezte a 2018 őszi pótZH egyik kispéldája.
:::

:::pelda Vezető és szigetelő határa
A $\Gamma$ felület vezetőt és szigetelőt választ el, a vezetőben stacionárius áram folyik. Mit mondhatunk $\partial\varphi/\partial n$-ről a vezető oldalon? A szigetelőbe nem folyik áram, és $J_n$ folytonos, ezért $J_n=-\sigma\,\partial\varphi/\partial n=0$, vagyis $\partial\varphi/\partial n=0$.
:::

:::check emt-zh18op-a2-inhomogen
:::check emt-zh18o-a5-perem-szigetelo
