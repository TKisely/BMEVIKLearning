---
id: emt-u07-hertz-dipolus
title: "A Hertz-dipólus"
unit: u07-sikhullam
order: 5
tema: [emt-hertz-dipolus, emt-sikhullam]
minutes: 8
source: "EMT gyakorlati tankönyv 8. fejezet (elméleti összefoglaló, 14. előadás, 40 megoldott vizsgafeladat)"
---
A legegyszerűbb sugárzó egy rövid ($l\ll\lambda$), egyenletes $I$ áramú szakasz. A tere gömbkoordinátákban írható fel, és $1/r^3$, $1/r^2$ és $1/r$ szerint csökkenő tagokból áll. Az első kettő a közeltér, az $1/r$ tagok a távoltér.

:::elmelet Távoltér
$$E_\vartheta=jZ_0\frac{Il}{2\lambda r}\sin\vartheta\,\mathrm{e}^{-j\beta r},\qquad H_\varphi=\frac{E_\vartheta}{Z_0}.$$
$\mathbf{E}$ és $\mathbf{H}$ fázisban vannak, merőlegesek egymásra és a terjedési irányra, vagyis a hullám lokálisan síkhullám. A Poynting-vektor $1/r^2$ szerint csökken, a gömbfelület $r^2$ szerint nő, így a kisugárzott teljesítmény megmarad.
:::

:::elmelet Sugárzási ellenállás
$$P=\frac12R_sI^2,\qquad R_s=80\pi^2\left(\frac{l}{\lambda}\right)^2\ \Omega.$$
:::

Az iránykarakterisztika $\sin\vartheta$ alakú: a dipólus tengelye irányában nem sugároz, a tengelyre merőleges síkban a legerősebben.

:::pelda Hertz-dipólus árama
$l=10$ cm, $f=100$ MHz, $P=100$ W. $\lambda=3$ m, $l/\lambda=1/30\ll1$, tehát a modell jogos.
$$R_s=80\pi^2\cdot\frac{1}{900}\approx0{,}877\ \Omega,\qquad I_{\mathrm{eff}}=\sqrt{\frac{P}{R_s}}\approx10{,}7\ \mathrm{A}.$$
A rövid antenna sugárzási ellenállása kicsi, ezért nagy áram kell ugyanakkora teljesítményhez.
:::

:::figyelem A mágneses térben nincs ε
A távoltéri mágneses térerősség időfüggvénye $H_\varphi(t)=\dfrac{I_0l\omega}{4\pi cr}\sin\vartheta\cos(\omega t-\beta r)$. Az $E_\vartheta/H_\varphi$ hányados $\sqrt{\mu_0/\varepsilon_0}=120\pi\ \Omega$.
:::

:::check emt-40-31
:::check emt-sh-hertz-irany
