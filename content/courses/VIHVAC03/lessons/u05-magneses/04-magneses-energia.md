---
id: emt-u05-magneses-energia
title: Mágneses energia
unit: u05-magneses
order: 4
tema: [emt-energia-magneses, emt-kolcsonos-induktivitas, emt-induktivitas]
minutes: 6
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Az áram felépítéséhez munkát kell végezni, ez a munka a mágneses térben tárolódik. Kikapcsoláskor ez az energia szabadul fel, például hővé alakul a tekercs ellenállásán.

:::elmelet Mágneses energia
$$w_m=\tfrac12\mathbf{B}\mathbf{H}=\tfrac12\mu H^2,\qquad W_m=\int_Vw_m\,\mathrm{d}V.$$
Egy tekercsre $W_m=\tfrac12LI^2$, két csatolt tekercsre
$$W_m=\tfrac12L_1I_1^2+\tfrac12L_2I_2^2+MI_1I_2.$$
:::

:::pelda Csatolt tekercsek energiájának növekedése
$L_1=L_2=50$ mH, $M=12$ mH, kezdetben $I_1=I_2=2$ A, majd az egyik áramot $3$ A-re növeljük.
$$W_0=0{,}1+0{,}1+0{,}048=0{,}248\ \mathrm{J},\qquad W_1=0{,}225+0{,}1+0{,}072=0{,}397\ \mathrm{J},$$
tehát $\Delta W\approx149$ mJ. Ez pozitív csatolást feltételez.
:::

:::figyelem A kölcsönös tag
A kölcsönös tag együtthatója $1$, nem $\tfrac12$. Ha a két tekercs tere gyengíti egymást, $M$ negatív, és a tag csökkenti az energiát.
:::

Ha a tekercseket rövidre zárjuk, a teljes tárolt energia hővé alakul. Az ellenállások csak azt befolyásolják, milyen gyorsan.

:::check emt-zh23-a4-csatolt-energia
:::check emt-zh22p-a5-hoenergia
