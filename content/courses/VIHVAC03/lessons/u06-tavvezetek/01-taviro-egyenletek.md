---
id: emt-u06-taviro-egyenletek
title: "A távíró-egyenletek és a hullámparaméterek"
unit: u06-tavvezetek
order: 1
tema: [emt-taviro-egyenletek, emt-terjedesi-egyutthato, emt-hullamimpedancia, emt-tavvezetek]
minutes: 9
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
Ha egy vezetékpár hossza összemérhető a hullámhosszal, a feszültség és az áram a vezeték mentén is változik. Ilyenkor a vezetéket nem lehet egyetlen koncentrált elemmel helyettesíteni. Elosztott paraméterű modellt használunk: minden kis $\mathrm{d}z$ szakasz egy kis soros impedancia ($R'\mathrm{d}z$, $L'\mathrm{d}z$) és egy kis keresztirányú admittancia ($G'\mathrm{d}z$, $C'\mathrm{d}z$).

A vesszős mennyiségek hosszegységre vonatkoznak: $R'$ [$\Omega$/m], $L'$ [H/m], $G'$ [S/m], $C'$ [F/m]. A $G'$ a szigetelés szivárgása, nem keverendő a koncentrált vezetéssel.

:::elmelet A távíró-egyenletek
A szakaszra a Kirchhoff-törvényeket felírva és $\mathrm{d}z\to0$ határátmenetet véve:
$$-\frac{\partial u}{\partial z}=R'i+L'\frac{\partial i}{\partial t},\qquad -\frac{\partial i}{\partial z}=G'u+C'\frac{\partial u}{\partial t}.$$
Ideális vezetéken ($R'=G'=0$) ebből a hullámegyenlet adódik:
$$\frac{\partial^2u}{\partial z^2}=L'C'\frac{\partial^2u}{\partial t^2},\qquad v=\frac{1}{\sqrt{L'C'}}.$$
:::

A megoldás két, ellentétes irányba haladó hullám összege. Szinuszos állandósult állapotban komplex amplitúdókkal számolunk:
$$U(z)=U^+\mathrm{e}^{-\gamma z}+U^-\mathrm{e}^{\gamma z},\qquad I(z)=\frac{U^+}{Z_0}\mathrm{e}^{-\gamma z}-\frac{U^-}{Z_0}\mathrm{e}^{\gamma z}.$$

:::elmelet Hullámparaméterek
$$\gamma=\sqrt{(R'+j\omega L')(G'+j\omega C')}=\alpha+j\beta,\qquad Z_0=\sqrt{\frac{R'+j\omega L'}{G'+j\omega C'}},\qquad \gamma Z_0=R'+j\omega L'.$$
$\alpha$ a csillapítási tényező [Np/m], $\beta$ a fázistényező [rad/m], $\lambda=2\pi/\beta$, $v_f=\omega/\beta$.

Ideális vezetéken $\gamma=j\beta$, $\beta=\omega\sqrt{L'C'}$, $Z_0=\sqrt{L'/C'}$ valós, és homogén kitöltésnél $v=c/\sqrt{\varepsilon_r}$. Légszigetelésnél $v=c\approx3\cdot10^8$ m/s.
:::

:::pelda Hullámimpedancia az induktivitásból
Egy veszteségmentes légvezeték induktivitása $L'=5/3$ mH/km. Légszigetelésnél $c=1/\sqrt{L'C'}$, ezért $C'=1/(c^2L')\approx6{,}67$ pF/m, és
$$Z_0=\sqrt{\frac{L'}{C'}}=cL'=3\cdot10^8\cdot1{,}667\cdot10^{-6}=500\ \Omega.$$
:::

:::tipp Koaxiális kábel és Lecher-vezeték
$Z_0\approx\dfrac{60\ \Omega}{\sqrt{\varepsilon_r}}\ln\dfrac{r_2}{r_1}$ (koaxiális), $Z_0\approx\dfrac{120\ \Omega}{\sqrt{\varepsilon_r}}\ln\dfrac{d}{r_0}$ (Lecher). Az elterjedt $50\ \Omega$ kompromisszum a teljesítmény, a feszültségtűrés és a veszteség között, a $75\ \Omega$ a kis veszteségű jelátviteli kábeleké.
:::

:::figyelem A γZ₀ szorzat
Veszteséges vezetéken ne használd a $Z_0=\sqrt{L'/C'}$ képletet. A $\gamma Z_0=R'+j\omega L'$ összefüggés feltevés nélkül pontos, ebből $R'$ és $L'$ közvetlenül kiolvasható.
:::

:::check emt-tvg-hullamegyenlet
:::check emt-tvg-z0-lc
:::check emt-40-28
