---
id: emt-u05-indukcio
title: Indukció és Lorentz-erő
unit: u05-magneses
order: 5
tema: [emt-indukcio, emt-lorentz-ero]
minutes: 9
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Ha egy hurok fluxusa változik, a hurokban feszültség indukálódik. Ez a generátorok, transzformátorok és sajnos a villámáram okozta zavarok alapja.

:::elmelet Faraday-féle indukciótörvény
$$\oint_L\mathbf{E}\,\mathrm{d}\mathbf{l}=-\frac{\mathrm{d}}{\mathrm{d}t}\int_S\mathbf{B}\,\mathrm{d}\mathbf{A},\qquad u_i=-\frac{\mathrm{d}\Psi}{\mathrm{d}t}.$$
Nyugvó hurokban a változó $\mathbf{B}$ örvényes elektromos teret kelt: $\operatorname{rot}\mathbf{E}=-\partial\mathbf{B}/\partial t$. Mozgó vezetőben a töltésekre a Lorentz-erő hat, a hatásos térerősség $\mathbf{v}\times\mathbf{B}$.
:::

A negatív előjel a Lenz-törvény: az indukált áram mágneses tere a fluxusváltozás ellen hat. Csatolt köröknél a 2. körben $u_2=-M\,\mathrm{d}i_1/\mathrm{d}t$ indukálódik.

:::pelda Villámáram és egy közeli hurok
$L_{12}=25$ nH, a villámáram $1\ \mu$s alatt nő $0$-ról $10^5$ A-re:
$$|U_i|=L_{12}\frac{\mathrm{d}i}{\mathrm{d}t}=25\cdot10^{-9}\cdot\frac{10^5}{10^{-6}}=2{,}5\ \mathrm{kV}.$$
:::

:::elmelet Lorentz-erő
Mozgó töltésre $\mathbf{F}=Q(\mathbf{E}+\mathbf{v}\times\mathbf{B})$. Áramvezető szakaszra $F=BIl$. Két párhuzamos vezető között egységnyi hosszon $\dfrac{\mu_0I_1I_2}{2\pi d}$ erő hat, azonos irányú áramoknál vonzó, ellentétesnél taszító.
:::

:::figyelem Előjel
$\operatorname{rot}\mathbf{E}=-\partial\mathbf{B}/\partial t$, a mínusz jel nem maradhat el. Az egyik előadásjegyzetben előjel nélkül szerepel, ez hiba.
:::

:::check emt-zh17-b2-indukalt-fesz
:::check emt-zh23-a3-villam
:::check emt-zh22-a1-parhuzamos-ero
