---
id: emt-u02-maxwell-egyenletek
title: "A Maxwell-egyenletek"
unit: u02-maxwell
order: 1
tema: [emt-maxwell, emt-integraltetel]
minutes: 10
source: "EMT gyakorlati tankönyv, 3. fejezet (Alapfogalmak és a Maxwell-egyenletek)"
---

A félév minden témaköre a Maxwell-egyenletek valamilyen egyszerűsítése. Ha ezt a négy egyenletet érted, a többi fejezet csak alkalmazás.

## Források

A töltés előjeles és kvantált ($e\approx1{,}6\cdot10^{-19}$ As). Makroszkopikusan sűrűségekkel írjuk le: térfogati $\rho$, felületi $\sigma$, vonalmenti $q$. Az áram az időegység alatt egy felületen átáramló töltés, $I=\int_A\mathbf J\,\mathrm d\mathbf A$. A töltésekre ható erő a Lorentz-erő: $\mathbf F=Q(\mathbf E+\mathbf v\times\mathbf B)$.

:::elmelet A Maxwell-egyenletek
| név | integrális alak | differenciális alak |
|---|---|---|
| I. gerjesztési törvény | $\oint_{L}\mathbf H\,\mathrm d\mathbf l=\int_A\left(\mathbf J+\frac{\partial\mathbf D}{\partial t}\right)\mathrm d\mathbf A$ | $\operatorname{rot}\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t}$ |
| II. indukciótörvény | $\oint_{L}\mathbf E\,\mathrm d\mathbf l=-\frac{\mathrm d}{\mathrm dt}\int_A\mathbf B\,\mathrm d\mathbf A$ | $\operatorname{rot}\mathbf E=-\frac{\partial\mathbf B}{\partial t}$ |
| III. mágneses Gauss-törvény | $\oint_{A}\mathbf B\,\mathrm d\mathbf A=0$ | $\operatorname{div}\mathbf B=0$ |
| IV. Gauss-törvény | $\oint_{A}\mathbf D\,\mathrm d\mathbf A=\int_V\rho\,\mathrm dV$ | $\operatorname{div}\mathbf D=\rho$ |
:::

Szemléletesen: az áram és a változó elektromos tér örvényes mágneses teret kelt, a változó mágneses tér örvényes elektromos teret kelt, mágneses töltés nincs, az elektromos tér forrásai a töltések. A két alakot a Stokes- és a Gauss-tétel kapcsolja össze. A $\partial\mathbf D/\partial t$ az eltolási áramsűrűség.

:::elmelet Töltésmegmaradás
$$\oint_{A}\mathbf J\,\mathrm d\mathbf A=-\frac{\mathrm dQ_V}{\mathrm dt}\iff\operatorname{div}\mathbf J+\frac{\partial\rho}{\partial t}=0.$$
Az I. egyenlet divergenciájából jön, mert $\operatorname{div}\operatorname{rot}\mathbf H=0$ és $\operatorname{div}\mathbf D=\rho$.
:::

:::pelda Eltolási áram síkkondenzátorban
$A=0{,}25$ m$^2$ felületű légkondenzátorban a tér $2$ s alatt egyenletesen nő $0$-ról $15$ kV/m-re. A lemezek között nincs vezetési áram, de az eltolási áram $I=\varepsilon_0\frac{\Delta E}{\Delta t}A=8{,}854\cdot10^{-12}\cdot7500\cdot0{,}25\approx16{,}6$ nA. A gerjesztési törvény miatt ugyanennyi folyik a hozzávezetésekben.
:::

:::figyelem Vezetési és eltolási áram
A hozzávezetésben vezetési áram folyik, a lemezek között eltolási áram. A kettő együtt alkot zárt áramkört, ezért egyenlők.
:::

:::check emt-a-k-maxwell-nev
:::check emt-a-eltolasi-aram-2022
:::check emt-a-k-folytonossag
