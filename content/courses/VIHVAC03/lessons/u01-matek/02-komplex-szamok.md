---
id: emt-u01-komplex-szamok
title: "Komplex számok és fazorok"
unit: u01-matek
order: 2
tema: [emt-komplex, emt-fazor]
minutes: 10
source: "EMT gyakorlati tankönyv, 2. fejezet (Matematikai eszköztár)"
---

A szinuszos állandósult állapot minden számolása komplex számokra épül. A villamosmérnöki gyakorlatban a képzetes egység $j$ ($j^2=-1$), mert az $i$ az áramé.

## Két alak, két feladat

Algebrai alakban ($z=a+jb$) kényelmes az összeadás. Exponenciális alakban ($z=|z|\mathrm e^{j\varphi}$) kényelmes a szorzás, osztás, hatványozás:
$$z_1z_2=|z_1||z_2|\mathrm e^{j(\varphi_1+\varphi_2)},\qquad\frac{z_1}{z_2}=\frac{|z_1|}{|z_2|}\mathrm e^{j(\varphi_1-\varphi_2)}.$$

:::elmelet Euler-formula, abszolút érték, konjugált
$$\mathrm e^{j\varphi}=\cos\varphi+j\sin\varphi,\qquad|z|=\sqrt{a^2+b^2},\qquad z^*=a-jb,\qquad zz^*=|z|^2.$$
Osztásnál a nevező konjugáltjával bővítünk, így a nevező valós lesz:
$$\frac{a+jb}{c+jd}=\frac{(a+jb)(c-jd)}{c^2+d^2}.$$
Hasznos: $\frac1j=-j$, $\mathrm e^{j\pi}=-1$, $\sqrt j=\mathrm e^{j45^\circ}=\frac{1+j}{\sqrt2}$.
:::

## Fazor

Az $u(t)=U\cos(\omega t+\varphi)$ jelet a $\hat U=U\mathrm e^{j\varphi}$ komplex amplitúdó teljesen leírja: $u(t)=\operatorname{Re}\{\hat U\mathrm e^{j\omega t}\}$. Az idő szerinti deriválás $j\omega$-val való szorzás, ezért a differenciálegyenletek algebrai egyenletekké válnak.

:::pelda Két feszültség összege
$u_1=3\cos\omega t$, $u_2=4\sin\omega t=4\cos(\omega t-90^\circ)$. A fazorok $\hat U_1=3$, $\hat U_2=-j4$, az összeg $3-j4=5\mathrm e^{-j53{,}13^\circ}$. Tehát $u(t)=5\cos(\omega t-53{,}13^\circ)$ V.
:::

:::figyelem Csúcsérték és negyedhiba
A tárgyban a fazor csúcsértéket tartalmaz, ezért $S=\frac12\hat U\hat I^*$ és $P=\frac12|\hat U||\hat I|\cos\varphi$. A szög meghatározásánál mindig nézd meg a negyedet: $-0{,}637-j1{,}372$ szöge $-114{,}9^\circ$, nem $65{,}1^\circ$. Egy összeg abszolút értéke sem az abszolút értékek összege, $|z_1+z_2|\le|z_1|+|z_2|$.
:::

:::tipp Hiperbolikus függvények
$\operatorname{ch}(jx)=\cos x$, $\operatorname{sh}(jx)=j\sin x$, és $\operatorname{ch}(x+jy)=\operatorname{ch}x\cos y+j\operatorname{sh}x\sin y$. Ezeket a veszteséges távvezetéknél használjuk.
:::

:::check emt-m-harmadik-negyed
:::check emt-m-osztas
:::check emt-m-fazor-osszeg
