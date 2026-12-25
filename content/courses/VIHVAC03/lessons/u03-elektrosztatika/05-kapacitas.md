---
id: emt-u03-kapacitas
title: "Kapacitás és részkapacitások"
unit: u03-elektrosztatika
order: 5
tema: [emt-kapacitas, emt-potencial, emt-gauss]
minutes: 10
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Két elektródára $+Q$ és $-Q$ töltést víve a köztük lévő feszültség arányos a töltéssel. Az arányossági tényező a kapacitás, és csak a geometriától meg a közegtől függ.

:::elmelet Kapacitás
$$C=\frac{Q}{U}=\frac{\oint_A\mathbf D\,\mathrm d\mathbf A}{\int_L\mathbf E\,\mathrm d\mathbf l}.$$
:::

## Számolási recept

1. Felveszünk $Q$ töltést az egyik elektródán.
2. A Gauss-tételből kiszámoljuk $\mathbf D$-t, majd $\mathbf E=\mathbf D/\varepsilon$-t.
3. A térerősséget integrálva megkapjuk $U$-t.
4. $C=Q/U$, amelyből $Q$ kiesik.

Síkkondenzátorra $C=\varepsilon A/d$. Hengerkondenzátorban a potenciál logaritmikusan változik: $\varphi(r)=\phi_1\frac{\ln(r_2/r)}{\ln(r_2/r_1)}$, ha a külső elektróda potenciálja nulla.

:::elmelet Részkapacitások
$n$ elektróda és a föld esetén
$$Q_k=C_{k0}\varphi_k+\sum_{i\neq k}C_{ki}(\varphi_k-\varphi_i),$$
$C_{k0}$ a földkapacitás, $C_{ki}$ a főkapacitás. Két elektródánál $C_{10}=\gamma_{11}+\gamma_{12}$, $C_{12}=-\gamma_{12}$. A potenciál- és kapacitásegyüttható mátrix szimmetrikus.
:::

:::pelda Hengerkondenzátor belső pontja
$R_1=10$ cm, $R_2=15$ cm, $\Phi_1=3$ kV, $\Phi_2=-2$ kV, így $U=5$ kV.
$$\varphi(12\text{ cm})=\Phi_1-U\frac{\ln(r/R_1)}{\ln(R_2/R_1)}=3000-5000\cdot\frac{0{,}1823}{0{,}4055}\approx752\text{ V}.$$
A permittivitás kiesett, csak a sugarak aránya számít.
:::

:::figyelem Részkapacitásos egyenletrendszer
Minden elektródára fel kell írni a saját töltésegyenletét, és a kettőt együtt megoldani. Ha az egyik elektróda feszültségét forrás rögzíti, annak földkapacitása nem szerepel a másik elektróda egyenletében.
:::

:::check emt-es-konz-hengerkond
:::check emt-es-reszkap-2017b
:::check emt-es-40-24
