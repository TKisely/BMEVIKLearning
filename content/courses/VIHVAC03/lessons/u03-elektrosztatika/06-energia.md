---
id: emt-u03-energia
title: "Elektrosztatikus energia"
unit: u03-elektrosztatika
order: 6
tema: [emt-energia-elektrosztatika, emt-kapacitas]
minutes: 7
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Egy kondenzátor feltöltése munkába kerül, és ez a munka a térben tárolódik. Ugyanez az energia felírható a töltésekkel és potenciálokkal, vagy a térerősséggel.

:::elmelet Energia
$$w_e=\tfrac12\mathbf D\mathbf E=\tfrac12\varepsilon E^2,\qquad W_e=\int_Vw_e\,\mathrm dV=\tfrac12\int_V\varphi\rho\,\mathrm dV=\tfrac12\sum_k\varphi_kQ_k.$$
Kondenzátorra $W_e=\tfrac12QU=\tfrac12CU^2=\dfrac{Q^2}{2C}$, ebből $C=2W_e/U^2$ is számolható.
:::

A $Q^2/(2C)$ onnan jön, hogy a $\mathrm dq$ töltés átvitele $\frac{q}{C}\mathrm dq$ munkába kerül, és ezt $0$-tól $Q$-ig integráljuk. A feszültség a töltéssel együtt nő, ezért jön be az $\frac12$.

:::pelda Síkkondenzátor energiája
$A=100$ cm$^2$, $d=10$ mm, levegő, $U=1$ kV. $C=\frac{\varepsilon_0A}{d}=8{,}854$ pF, $W=\frac12CU^2\approx4{,}43\ \mu$J (a szórt tér elhanyagolásával).
:::

:::pelda Átütési feszültség gömbkondenzátorban
$r_1=2$ cm, $r_2=5$ cm, $E_{\max}=120$ kV/cm. A tér a belső fegyverzeten a legnagyobb, ott éppen $E_{\max}$ lehet:
$$U_{\max}=E_{\max}r_1^2\left(\frac1{r_1}-\frac1{r_2}\right)=144\text{ kV}.$$
A permittivitás kiesik.
:::

:::figyelem Mértékegységek
A töltést mindig coulombban helyettesítsd be. Ha nC-ban marad, az energia $10^9$-szer nagyobbnak jön ki (egy gyakori forrás így kapott $7684$ J-t $7{,}68\ \mu$J helyett).
:::

:::check emt-es-munka-kondenzator
:::check emt-es-40-37
:::check emt-es-40-25
