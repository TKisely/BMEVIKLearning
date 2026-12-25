---
id: ik-u05-amplitudomodulacio
title: Amplitúdómoduláció (AM-DSB)
unit: u05-analog
order: 1
tema: [ik-am]
minutes: 9
source: "Koma előadás 4, Infokomm/01_Kidolgozas 8. fejezet (AM, M1-T004), 03_Hibajegyzek B12, 05_TMIT_Gyakorlatok P.4.1, legacy képletgyűjtemény 7. téma"
---

AM-nél a vivő amplitúdója követi a moduláló jelet: a burkoló $U_v$ körül leng $U_v-U_m$ és $U_v+U_m$ között. A **modulációs mélység** $m=U_m/U_v$. Ha $m\le1$, a burkoló sosem megy nulla alá, és egy egyszerű burkolódetektor (dióda és kondenzátor) visszaadja a hangot.

A spektrumban három vonal van: a vivő és a két oldalsáv $f_v\pm f_m$-nél. Az információ az oldalsávokban van, a vivő csak „viszi” a teljesítményt. Ezért pazarló az AM-DSB: még $m=1$-nél is a teljesítménynek csak harmada hasznos.

:::elmelet Képletek
$$s(t)=\big(U_v+U_m\cos\omega_mt\big)\cos\omega_vt,\qquad m=\frac{U_m}{U_v}$$

Burkolóból (oszcilloszkópról):

$$U_v=\frac{\hat s}{1+m}=\frac{u_{\max}+u_{\min}}{2},\qquad m=\frac{u_{\max}-u_{\min}}{u_{\max}+u_{\min}}$$

Spektrum: $f_v$-n $U_v$, $f_v\pm f_m$-en $\dfrac{m\,U_v}{2}$. Sávszélesség $2f_m$.

$$P=\frac{U_v^2}{2R}\left(1+\frac{m^2}{2}\right),\qquad \frac{P_\text{oldal}}{P}=\frac{m^2}{2+m^2}$$

- $U_v$: vivőamplitúdó [V], $U_m$: a moduláló jel amplitúdója [V]
- $m$: modulációs mélység [1]
- $f_v$, $\omega_v$: vivőfrekvencia [Hz], körfrekvencia [rad/s]
- $f_m$, $\omega_m$: moduláló frekvencia [Hz], körfrekvencia [rad/s]
- $\hat s$: a modulált jel csúcsértéke [V]
- $u_{\max}$, $u_{\min}$: a burkoló legnagyobb és legkisebb értéke [V]
- $P$: átlagteljesítmény [W], $R$: terhelő ellenállás [Ω], alapból $1\ \Omega$
- $P_\text{oldal}$: a két oldalsáv együttes teljesítménye [W]
:::

:::pelda Csúcs 6 V, m = 1
AM-DSB jel: vivő 240 kHz, moduláló 30 kHz, a csúcsérték 6 V, $m=1$. Mik a spektrumvonalak, és mekkora a teljesítmény $1\ \Omega$-on?

1. $U_v=\hat s/(1+m)=6/2=3$ V, és $U_m=m\,U_v=3$ V.
2. Spektrum: 240 kHz-en 3 V, 210 kHz-en és 270 kHz-en $m\,U_v/2=1{,}5$ V.
3. $P=\dfrac{3^2}{2}\left(1+\dfrac12\right)=4{,}5\cdot1{,}5=6{,}75$ W.

Ellenőrzés a vonalakból: $3^2/2+2\cdot1{,}5^2/2=4{,}5+2{,}25=6{,}75$ W.
:::

:::figyelem Tipikus csapdák
- Az átlagteljesítménybe az oldalsávok is beletartoznak. Egy vizsgán a csak vivővel számolt 8 W helyett 9 W volt a helyes válasz.
- Csúcstól csúcsig mért értéket előbb felezni kell.
- $m>1$-nél túlmoduláció van: a burkolódetektor torzít, csak szorzó demodulátorral lehet visszaállítani.
- SSB-nél a sávszélesség csak $f_{\max}$, DSB-nél $2f_{\max}$.
:::
