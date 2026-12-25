---
id: emt-u01-vektoranalizis
title: "Vektorok és differenciáloperátorok"
unit: u01-matek
order: 3
tema: [emt-vektoralgebra, emt-vektoranalizis]
minutes: 10
source: "EMT gyakorlati tankönyv, 2. fejezet (Matematikai eszköztár)"
---

A Maxwell-egyenletek a tér forrásairól és örvényeiről szólnak. Ezek mérésére három operátor szolgál: a gradiens, a divergencia és a rotáció.

## Szorzatok

A skaláris szorzat $\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\alpha=a_xb_x+a_yb_y+a_zb_z$ a fluxusnál, a feszültségnél és a $D_n=\mathbf n\cdot\mathbf D$ normális komponensnél kell. A vektoriális szorzat nagysága $|\mathbf a||\mathbf b|\sin\alpha$, iránya a jobbkéz-szabály szerinti ($\mathbf e_x\times\mathbf e_y=\mathbf e_z$). Ez kell a Lorentz-erőhöz, a Biot-Savart-törvényhez és a Poynting-vektorhoz.

:::elmelet A három operátor
- **Gradiens** (skalárból vektor): $\operatorname{grad}f=\frac{\partial f}{\partial x}\mathbf e_x+\frac{\partial f}{\partial y}\mathbf e_y+\frac{\partial f}{\partial z}\mathbf e_z$. A leggyorsabb növekedés irányába mutat, merőleges a szintfelületekre.
- **Divergencia** (vektorból skalár): $\operatorname{div}\mathbf v=\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}$. A forrásosságot méri.
- **Rotáció** (vektorból vektor): a $\mathbf e_x,\mathbf e_y,\mathbf e_z$ / $\partial_x,\partial_y,\partial_z$ / $v_x,v_y,v_z$ determináns. Az örvényességet méri.
- **Laplace-operátor**: $\Delta f=\operatorname{div}\operatorname{grad}f$.
:::

:::pelda Forrás és örvény
A $\mathbf v=x\,\mathbf e_x$ mező divergenciája $1$ mindenhol, egyenletesen forrásos. A $\mathbf v=-y\,\mathbf e_x+x\,\mathbf e_y$ mező az origó körül forog, rotációja $2\,\mathbf e_z$ mindenhol. A ponttöltés tere forrásos és örvénymentes, az egyenes vezető mágneses tere örvényes és forrásmentes.
:::

:::elmelet Fontos azonosságok
$$\operatorname{rot}\operatorname{grad}f=\mathbf 0,\qquad\operatorname{div}\operatorname{rot}\mathbf v=0,\qquad\operatorname{rot}\operatorname{rot}\mathbf v=\operatorname{grad}\operatorname{div}\mathbf v-\Delta\mathbf v.$$
Az első miatt létezik skalárpotenciál örvénymentes térben, a második miatt vektorpotenciál forrásmentes térben, és ebből jön a folytonossági egyenlet. A harmadik a hullámegyenlethez kell.
:::

:::figyelem Előjel a térerősségnél
$\mathbf E=-\operatorname{grad}\varphi$: a térerősség a csökkenő potenciál felé mutat. A negatív előjel elhagyása a leggyakoribb hiba a ZH kispéldákban.
:::

:::check emt-m-vektorszorzat
:::check emt-m-div-rot
