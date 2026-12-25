---
id: emt-u04-foldelo-lepesfeszultseg
title: Földelő, tükörforrás és lépésfeszültség
unit: u04-aramlasi
order: 5
tema: [emt-foldelo, emt-lepesfeszultseg, emt-tukrozes]
minutes: 10
source: "EMT gyakorlati tankönyv, 5. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

A földbe vezetett áram a levegőbe nem tud kilépni, ezért a föld felszínén $J_n=0$. Ezt egy, a felszínre tükrözött, **azonos előjelű** tükörforrással érjük el. Az elektrosztatikus földelt síknál ellentétes előjelű volt a tükörtöltés, mert ott a potenciálnak kellett nullának lennie.

:::elmelet Földelő gömb a felszín közelében
A $h$ mélyen lévő, $r_0$ sugarú gömb ($r_0\ll h$) potenciálja és földelési ellenállása:
$$\varphi_g=\frac{I}{4\pi\sigma}\left(\frac1{r_0}+\frac1{2h}\right),\qquad R=\frac{1}{4\pi\sigma}\left(\frac1{r_0}+\frac1{2h}\right)\approx\frac{1}{4\pi\sigma r_0}.$$
A felszínen, a földelőtől vízszintesen $x$ távolságra
$$\varphi(x)=\frac{2I}{4\pi\sigma\sqrt{x^2+h^2}}.$$
:::

**Lépésfeszültség** az a feszültség, amely egy $l$ hosszú lépés két végpontja között fellép: $U_l=\varphi(x)-\varphi(x+l)$. Nagy földbe folyó áramnál (villámcsapás, zárlat) ez veszélyes lehet. Rövid lépésnél a deriválttal közelítünk:
$$U_l\approx-\frac{\mathrm{d}\varphi}{\mathrm{d}x}\,l=\frac{2Il}{4\pi\sigma}\cdot\frac{x}{(x^2+h^2)^{3/2}},$$
amelynek maximuma $x=h/\sqrt2$ helyen van, értéke $U_{l,\max}\approx\dfrac{lI}{3\sqrt3\,\pi\sigma h^2}$.

:::pelda 2018 ősz pótZH, A csoport
$a=10$ cm, $h=2$ m, $\sigma=50$ mS/m, $I=150$ A. A gömb feletti felszíni pont mindkét forrástól $h$-ra van: $\varphi_A=\dfrac{2I}{4\pi\sigma h}\approx239$ V. A gömb potenciálja $\varphi_g=238{,}7\cdot(10+0{,}25)\approx2447$ V, a földelési ellenállás $R=\varphi_g/I\approx16{,}3\ \Omega$. A lépésfeszültség maximuma $l=0{,}7$ m-rel $x\approx1{,}41$ m-nél kb. $32{,}2$ V.
:::

:::figyelem Tipikus hibák
- Ellentétes előjelű tükörforrás: az a fémsíknál kell, nem a talaj és levegő határán.
- A felszínre helyezett félgömb ellenállása a mélyen elásott gömbének pontosan kétszerese.
- A lépésfeszültség pontos maximuma nem pontosan $x=h/\sqrt2$-nél van, ha a lépés nem elhanyagolható a mélységhez képest.
:::

:::check emt-zh18t-a4-foldelesi-kozelites
:::check emt-zh18op-a-ii-foldelo-lepes
:::check emt-gy4-3-lepesfeszultseg
