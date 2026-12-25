---
id: emt-u01-trigonometria
title: "Trigonometria a térszámításhoz"
unit: u01-matek
order: 1
tema: [emt-trigonometria, emt-fazor, emt-decibel]
minutes: 8
source: "EMT gyakorlati tankönyv, 2. fejezet (Matematikai eszköztár)"
---

A távvezetékes és síkhullámos feladatok leggyakoribb hibaforrása nem a fizika, hanem egy elrontott előjel vagy egy rossz negyedbe tett szög. Ez a lecke azt a néhány fogást gyűjti össze, amelyre a félév során újra és újra szükség lesz.

## Egységkör, előjelek, radián

Az egységkör pontjának koordinátái $(\cos\alpha;\sin\alpha)$. A négy negyedben az előjelek:

| negyed | I. | II. | III. | IV. |
|---|---|---|---|---|
| $\sin$ | $+$ | $+$ | $-$ | $-$ |
| $\cos$ | $+$ | $-$ | $-$ | $+$ |
| $\operatorname{tg}$ | $+$ | $-$ | $+$ | $-$ |

A radián az egységköríven mért ívhossz, ezért $360^\circ=2\pi$. A hullámok fázisa ($\beta l$, $\omega t$) mindig radiánban jön ki, ezért ott a számológép RAD üzemmódban legyen.

:::elmelet Addíciós tételek és következményeik
$$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,\qquad\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$$
Fokcsökkentés: $\cos^2\alpha=\frac{1+\cos2\alpha}{2}$, $\sin^2\alpha=\frac{1-\cos2\alpha}{2}$.
Szorzatból összeg: $\cos\alpha\cos\beta=\tfrac12[\cos(\alpha-\beta)+\cos(\alpha+\beta)]$.
Összevonás: $a\cos x+b\sin x=C\cos(x-\varphi)$, ahol $C=\sqrt{a^2+b^2}$, $\cos\varphi=a/C$, $\sin\varphi=b/C$.
:::

Az addíciós tételeket nem kell bemagolni: az Euler-formulából, $\mathrm e^{j(\alpha+\beta)}=\mathrm e^{j\alpha}\mathrm e^{j\beta}$ valós és képzetes részéből két sorban kijönnek. A fokcsökkentés adja, hogy egy szinuszos mennyiség négyzetének átlaga $\frac12$, ebből jön a $P=\frac12UI\cos\varphi$ és az $U_\text{eff}=U/\sqrt2$.

:::pelda Nagy szög visszavezetése
$\beta l=10\pi/3=2\pi+4\pi/3$, és $4\pi/3=\pi+\pi/3$ a III. negyedben van. Ott $\cos=-0{,}5$, $\sin=-0{,}866$, a tangens viszont pozitív: $\operatorname{tg}=\sqrt3$.
:::

:::figyelem A szög negyede
A számológép $\operatorname{arctg}$ függvénye mindig $-90^\circ$ és $+90^\circ$ közötti szöget ad. Ha $a<0$, a helyes szög a II. vagy III. negyedben van, $180^\circ$-ot kell hozzáadni vagy levonni. Például $-\cos x+\sqrt3\sin x=2\cos(x-120^\circ)$, nem $-60^\circ$. Az $\operatorname{atan2}(b,a)$ (számológépen $\operatorname{Pol}$) rögtön a jó szöget adja.
:::

:::tipp Kis szögek
Ha $|x|\ll1$ radiánban: $\sin x\approx x$, $\operatorname{tg}x\approx x$, $\cos x\approx1-\frac{x^2}{2}$. Rövid távvezetéknél hasznos.
:::

:::tipp Decibel és neper
Teljesítményarány decibelben $10\lg\frac{P_2}{P_1}$, feszültségarány $20\lg\frac{U_2}{U_1}$. A feszültség felére csökkenése $-6{,}02$ dB. A neper természetes logaritmussal mért arány: $1\ \text{Np}=20\lg\mathrm e\approx8{,}686$ dB.
:::

:::check emt-m-nagy-szog
:::check emt-m-osszevonas
:::check emt-m-hatasos-teljesitmeny
