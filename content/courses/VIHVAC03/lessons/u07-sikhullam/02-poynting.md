---
id: emt-u07-poynting
title: "Energiaterjedés: a Poynting-vektor"
unit: u07-sikhullam
order: 2
tema: [emt-energia, emt-sikhullam]
minutes: 6
source: "EMT gyakorlati tankönyv 8. fejezet (elméleti összefoglaló, 14. előadás, 40 megoldott vizsgafeladat)"
---
A hullám energiát szállít. Azt, hogy egységnyi felületen át mekkora teljesítmény áramlik, és merre, a Poynting-vektor adja meg. Iránya a terjedési irány, hiszen $\mathbf{E}\times\mathbf{H}$ éppen arra mutat.

:::elmelet Poynting-vektor
Pillanatérték: $\mathbf{S}=\mathbf{E}\times\mathbf{H}$. Szinuszos esetben a komplex Poynting-vektor
$$\mathbf{S}=\frac12\mathbf{E}\times\mathbf{H}^*,\qquad\operatorname{Re}\{\mathbf{S}\}=\text{átlagos teljesítménysűrűség}.$$
Síkhullámra szigetelőben
$$S=\frac{|E|^2}{2Z}=\frac{Z|H|^2}{2}.$$
:::

:::pelda Mekkora teljesítmény lép be a vezetőbe?
Ha síkhullám jó vezető felületére érkezik, a felületen belépő komplex teljesítmény a Poynting-vektor és a felület szorzata. Egy $l$ hosszú, $d$ széles sávon, az $I_B$ összárammal kifejezve
$$(P+jQ)=\frac12\cdot\frac{1}{\sigma}\cdot\frac{l}{d\,\delta}\,|I_B|^2\,(1+j).$$
A hatásos és a meddő rész egyforma, ebből jön az ekvivalens $R$ és $L_b$ (lásd a behatolási mélységről szóló leckét).
:::

:::figyelem Csúcsérték vagy effektív érték?
Az $\frac12$ szorzó a csúcsértékes komplex amplitúdók miatt van. Effektív értékekkel számolva a $\frac12$ elmarad.
:::

:::check emt-sh-poynting
:::check emt-sh-z0
