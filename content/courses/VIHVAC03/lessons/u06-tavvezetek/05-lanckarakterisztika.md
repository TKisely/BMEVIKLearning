---
id: emt-u06-lanckarakterisztika
title: "A lánckarakterisztika"
unit: u06-tavvezetek
order: 5
tema: [emt-lanckarakterisztika, emt-terjedesi-egyutthato]
minutes: 8
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
A vezetéket kétkapuként is leírhatjuk: a bemenet (1) és a kimenet (2) feszültsége és árama között lineáris kapcsolat van. Ez a leggyorsabb út, ha a bemenet és a lezárás adatait kell összekötni.

:::elmelet Lánckarakterisztika
Általános vezetékre
$$U_1=U_2\operatorname{ch}(\gamma l)+Z_0I_2\operatorname{sh}(\gamma l),\qquad I_1=\frac{U_2}{Z_0}\operatorname{sh}(\gamma l)+I_2\operatorname{ch}(\gamma l).$$
Ideális vezetéken $\operatorname{ch}(j\beta l)=\cos\beta l$ és $\operatorname{sh}(j\beta l)=j\sin\beta l$:
$$U_1=U_2\cos\beta l+jZ_0I_2\sin\beta l,\qquad I_1=\frac{jU_2}{Z_0}\sin\beta l+I_2\cos\beta l.$$
:::

Ha a lezárás impedanciája ismert, $I_2=U_2/Z_2$, és
$$U_2=\frac{U_1}{\cos\beta l+j\dfrac{Z_0}{Z_2}\sin\beta l}.$$
Szakadásnál ($I_2=0$) ebből $U_1=U_2\cos\beta l$, rövidzárnál ($U_2=0$) $I_1=I_2\cos\beta l$.

:::pelda Ideális vezeték adott bemeneti feszültséggel
$Z_0=160\ \Omega$, $l=500$ m, $Z_2=100+j10\ \Omega$, $U_1=100$ V, $f=1$ MHz, légszigetelés.

$\lambda=300$ m, $\beta l=10\pi/3=3\pi+\pi/3$, ez a harmadik negyed: $\cos\beta l=-0{,}5$, $\sin\beta l=-0{,}866$. A nevező $-0{,}637-j1{,}372=1{,}513\,\mathrm{e}^{-j114{,}9^\circ}$, tehát
$$U_2\approx66{,}1\,\mathrm{e}^{j114{,}9^\circ}\ \mathrm{V},\qquad I_2=\frac{U_2}{Z_2}\approx0{,}658\,\mathrm{e}^{j109{,}2^\circ}\ \mathrm{A}.$$
:::

:::figyelem Két gyakori hiba
- Osztásnál a nevező szöge előjelet vált. $245^\circ$ és $-115^\circ$ ugyanaz a szög, de egyik sem a helyes $+114{,}9^\circ$.
- A $Z_2$ abszolút értékét a képleten belül nem szabad venni, csak a végén a komplex eredményét.
:::

:::tipp Rövid vezeték
Ha $|\gamma l|\ll1$, akkor $\operatorname{sh}(\gamma l)\approx\gamma l$, $\operatorname{ch}(\gamma l)\approx1$. A vezeték ilyenkor egy soros $(R'+j\omega L')l$ impedanciával és egy párhuzamos $(G'+j\omega C')l$ admittanciával helyettesíthető.
:::

:::check emt-gy6-2
:::check emt-tvg-forrasfesz
:::check emt-tvg-szakadas-umax
