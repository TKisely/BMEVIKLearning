---
id: emt-u07-behatolasi-melyseg
title: "Behatolási mélység és áramkiszorítás"
unit: u07-sikhullam
order: 3
tema: [emt-behatolasi-melyseg, emt-sikhullam]
minutes: 9
source: "EMT gyakorlati tankönyv 8. fejezet (elméleti összefoglaló, 14. előadás, 40 megoldott vizsgafeladat)"
---
Jó vezetőben az eltolási áram elhanyagolható a vezetési áram mellett ($\sigma\gg\omega\varepsilon$). A hullám ilyenkor gyorsan elhal: a vezető elnyeli az energiáját, és a tér meg az áram egy vékony felületi rétegbe szorul.

:::elmelet Jó vezető
$$\gamma\approx\sqrt{j\omega\mu\sigma}=\frac{1+j}{\delta},\qquad\delta=\sqrt{\frac{2}{\omega\mu\sigma}},\qquad Z\approx\frac{1+j}{\sigma\delta}.$$
A térerősség és az áramsűrűség a felszíntől befelé csökken, a fázis $z/\delta$ radiánnal késik:
$$J(z)=J_0\,\mathrm{e}^{-z/\delta}\mathrm{e}^{-jz/\delta}.$$
A hullámhossz a vezetőben $\lambda=2\pi\delta$, és $5\delta$ mélyen az áramsűrűség $1\,\%$ alá csökken.
:::

:::pelda Behatolási mélység rézben
$\sigma=5{,}7\cdot10^7$ S/m, $\mu=\mu_0$:
$$\delta_{50\,\mathrm{Hz}}=\sqrt{\frac{2}{2\pi\cdot50\cdot4\pi\cdot10^{-7}\cdot5{,}7\cdot10^7}}\approx9{,}4\ \mathrm{mm},\qquad\delta_{1\,\mathrm{MHz}}\approx67\ \mu\mathrm{m}.$$
Hálózati frekvencián a szokásos vezetékekben még alig van áramkiszorítás, rádiófrekvencián viszont az áram csak egy nagyon vékony rétegben folyik.
:::

:::elmelet Ekvivalens ellenállás
Az ellenállás szempontjából olyan, mintha $\delta$ vastag rétegben egyenletesen folyna az áram. Egy $l$ hosszú, $d$ széles felületre $R=\dfrac{l}{\sigma d\delta}$ és $X=R$, azaz $L_b=R/\omega$. Kör keresztmetszetű vezetőre, ha $R\gg\delta$:
$$R'_{\sim}\approx\frac{1}{\sigma\cdot2\pi R\cdot\delta}.$$
A frekvencia növelésével az ellenállás nő ($\sim\sqrt f$), a belső induktivitás csökken.
:::

:::figyelem A legnagyobb áramsűrűség
Az egyenletes réteg modellje csak az ellenállásra pontos. A valódi eloszlás fázisa is forog a mélységgel, ezért a felszíni áramsűrűség a helyettesítő réteg értékének $\sqrt2$-szerese:
$$|J(0)|=\frac{\sqrt2\,I_m}{2\pi R\delta}.$$
:::

:::check emt-ea14-skin
:::check emt-sh-delta-keplet
:::check emt-40-40
