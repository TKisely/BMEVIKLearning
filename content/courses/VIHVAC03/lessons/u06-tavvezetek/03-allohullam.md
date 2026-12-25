---
id: emt-u06-allohullam
title: "Állóhullám és állóhullámarány"
unit: u06-tavvezetek
order: 3
tema: [emt-allohullamarany, emt-reflexio]
minutes: 9
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
Szinuszos gerjesztésnél a beeső és a visszavert hullám a vezeték mentén hol erősíti, hol gyengíti egymást. A lezárástól mért $x$ koordinátával
$$U(x)=U_2^+\left(\mathrm{e}^{j\beta x}+r\,\mathrm{e}^{-j\beta x}\right).$$
Az amplitúdó egy $|U_2^+|$ és egy $|r|\,|U_2^+|$ hosszú vektor összege, ahol a második a helytől függően körbeforog.

:::elmelet Szélső értékek és állóhullámarány
$$U_{\max}=|U_2^+|(1+|r|),\qquad U_{\min}=|U_2^+|(1-|r|),\qquad \sigma=\frac{U_{\max}}{U_{\min}}=\frac{1+|r|}{1-|r|}\in[1,\infty).$$
Két szomszédos maximum távolsága $\lambda/2$, egy maximum és a szomszédos minimum távolsága $\lambda/4$.
:::

- Illesztett lezárás: $r=0$, $\sigma=1$, tisztán haladó hullám.
- Szakadás, rövidzár vagy tisztán reaktív lezárás: $|r|=1$, $\sigma=\infty$, tisztán állóhullám, $U_{\min}=0$.
- Valós lezárás: ha $Z_2>Z_0$, akkor $r>0$ és a lezárásnál maximum van. Ha $Z_2<Z_0$, akkor $r<0$ és ott minimum van.

:::pelda Ellenállással lezárt légvezeték
$Z_0=600\ \Omega$, $Z_2=300\ \Omega$, a lezárás feszültsége $120$ V.

$r=\frac{300-600}{900}=-\frac13$, $\sigma=\frac{4/3}{2/3}=2$. Mivel $r<0$, a lezárásnál minimum van: $U_{\min}=120$ V, és $U_{\max}=\sigma U_{\min}=240$ V, a lezárástól $\lambda/4$-re.
:::

:::elmelet Szállított teljesítmény
$$P=\frac{|U^+|^2}{2Z_0}\left(1-|r|^2\right)=\frac{U_{\max}U_{\min}}{2Z_0}=\frac{U_{\max}^2}{2Z_0\,\sigma}.$$
Adott legnagyobb feszültség mellett annál kevesebb teljesítmény szállítható, minél nagyobb az állóhullámarány.
:::

:::figyelem Hol van a maximum?
Ne feltételezd, hogy a lezárásnál mindig maximum van. Valós lezárásnál $r$ előjele dönt, komplex lezárásnál a lezárásnál egyik sem. Rövid vezetéken a számolt szélső érték helye a vezetéken kívülre is eshet.
:::

:::check emt-40-30
:::check emt-tvg-60ohm
:::check emt-tvg-aramhullam
