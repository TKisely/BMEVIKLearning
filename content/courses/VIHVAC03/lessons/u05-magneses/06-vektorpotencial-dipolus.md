---
id: emt-u05-vektorpotencial-dipolus
title: Vektorpotenciál és mágneses dipólus
unit: u05-magneses
order: 6
tema: [emt-vektorpotencial, emt-magneses-fluxus]
minutes: 6
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Mivel $\operatorname{div}\mathbf{B}=0$, a $\mathbf{B}$ felírható egy vektormező rotációjaként. Ez a vektorpotenciál, amely a mágneses térben ugyanazt a szerepet tölti be, mint a skalárpotenciál az elektrosztatikában.

:::elmelet Vektorpotenciál
$$\mathbf{B}=\operatorname{rot}\mathbf{A},\qquad \Phi=\oint_L\mathbf{A}\,\mathrm{d}\mathbf{l}.$$
Homogén közegben, Coulomb-mértékben ($\operatorname{div}\mathbf{A}=0$) $\Delta\mathbf{A}=-\mu\mathbf{J}$, és
$$\mathbf{A}(\mathbf{r})=\frac{\mu}{4\pi}\int_V\frac{\mathbf{J}(\mathbf{r}')\,\mathrm{d}V'}{|\mathbf{r}-\mathbf{r}'|}.$$
:::

Mágneses energia a vektorpotenciállal: $W_m=\tfrac12\int_V\mathbf{A}\mathbf{J}\,\mathrm{d}V$.

:::pelda Ferdén álló négyzet fluxusa egyenes vezető mellett
Egyenes vezető vektorpotenciálja csak a távolságtól függ, ezért egy vezetővel párhuzamos élű felület fluxusa $\Phi=l\,[A_z(r_1)-A_z(r_2)]$, vagyis csak a két él távolságától függ. A felület sugárirányúra forgatható. $I=300$ A, $l=1$ m, élek $\sqrt2$ m és $\sqrt5$ m távolságra:
$$\Phi=\frac{\mu_0Il}{2\pi}\ln\frac{\sqrt5}{\sqrt2}\approx2{,}75\cdot10^{-5}\ \mathrm{Wb}.$$
:::

:::elmelet Mágneses dipólus
Egy $I$ áramú, $S$ területű kis hurok dipólusmomentuma $\mathbf{m}=I\mathbf{S}$ [Am²]. Messziről a tere olyan, mint egy töltésdipólusé, a mágneses skalárpotenciál $\phi_m=\dfrac{m\cos\vartheta}{4\pi r^2}$. Homogén külső térben a hurokra $\mathbf{T}=\mathbf{m}\times\mathbf{B}$ forgatónyomaték hat.
:::

:::tipp Arányérzék
A Föld mágneses dipólusmomentuma kb. $8\cdot10^{22}$ Am², ezt egy, az Egyenlítő mentén folyó kb. $6\cdot10^8$ A-es köráram hozná létre.
:::

:::check emt-40-34-ferde-negyzet-fluxus
