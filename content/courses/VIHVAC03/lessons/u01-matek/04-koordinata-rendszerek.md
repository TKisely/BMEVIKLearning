---
id: emt-u01-koordinata-rendszerek
title: "Koordináta-rendszerek és integrálok"
unit: u01-matek
order: 4
tema: [emt-koordinatarendszer, emt-integraltetel]
minutes: 8
source: "EMT gyakorlati tankönyv, 2. fejezet (Matematikai eszköztár)"
---

Az EMT feladatok többsége szimmetrikus: gömb, henger vagy sík. A jó koordináta-rendszer választása a számolás felét elvégzi.

:::elmelet Ívelem, felületelem, térfogatelem
| rendszer | elemek |
|---|---|
| Descartes $(x,y,z)$ | $\mathrm d\mathbf l=\mathrm dx\,\mathbf e_x+\mathrm dy\,\mathbf e_y+\mathrm dz\,\mathbf e_z$, $\mathrm dV=\mathrm dx\,\mathrm dy\,\mathrm dz$ |
| henger $(r,\varphi,z)$ | $\mathrm d\mathbf l=\mathrm dr\,\mathbf e_r+r\,\mathrm d\varphi\,\mathbf e_\varphi+\mathrm dz\,\mathbf e_z$, palást: $\mathrm dA=r\,\mathrm d\varphi\,\mathrm dz$, $\mathrm dV=r\,\mathrm dr\,\mathrm d\varphi\,\mathrm dz$ |
| gömbi $(r,\vartheta,\varphi)$ | gömbfelület: $\mathrm dA=r^2\sin\vartheta\,\mathrm d\vartheta\,\mathrm d\varphi$, $\mathrm dV=r^2\sin\vartheta\,\mathrm dr\,\mathrm d\vartheta\,\mathrm d\varphi$ |
:::

A két legtöbbet használt eredmény a gömbfelület $4\pi r^2$ és a hengerpalást $2\pi rl$. Ezek minden Gauss-tételes és gerjesztési törvényes számolásban előkerülnek.

## Háromféle integrál

- **Vonalmenti**: $\int_L\mathbf v\cdot\mathrm d\mathbf l$, például a feszültség $U=\int\mathbf E\,\mathrm d\mathbf l$.
- **Felületi (fluxus)**: $\int_A\mathbf v\cdot\mathrm d\mathbf A$, csak a felületre merőleges komponens számít, például $I=\int\mathbf J\,\mathrm d\mathbf A$.
- **Térfogati**: $\int_Vf\,\mathrm dV$, például $Q=\int\rho\,\mathrm dV$.

:::pelda A ponttöltés tere a potenciálból
$\varphi(r)=\frac{Q}{4\pi\varepsilon r}$ csak $r$-től függ, a gömbi gradiensből csak a $\frac{\partial\varphi}{\partial r}\mathbf e_r$ tag marad: $\mathbf E=-\operatorname{grad}\varphi=\frac{Q}{4\pi\varepsilon r^2}\mathbf e_r$.
:::

:::tipp Felületelem okos választása
Ha a mező csak egy koordinátától függ, olyan csíkokra bontjuk a felületet, amelyeken a mező állandó: egyenes vezető melletti keretnél párhuzamos csíkokra ($\mathrm dA=b\,\mathrm dr$), körlapnál koncentrikus gyűrűkre ($\mathrm dA=2\pi\rho\,\mathrm d\rho$).
:::

:::figyelem Változó egységvektorok
A henger és a gömbi rendszer egységvektorai a hellyel változnak. Egy vektormező integrálásánál komponensenként a Descartes-egységvektorokra kell visszavezetni.
:::

:::check emt-m-gradiens-ponttoltes
