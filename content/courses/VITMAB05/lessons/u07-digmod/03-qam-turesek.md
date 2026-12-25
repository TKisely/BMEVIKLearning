---
id: ik-u07-qam-turesek
title: Fázis- és erősítéstűrés, PAPR
unit: u07-digmod
order: 3
tema: [ik-qam, ik-psk]
minutes: 10
source: "Infokomm/01_Kidolgozas 7. fejezet (tűrés-receptek), 05_TMIT_Gyakorlatok P.6.3, 03_Hibajegyzek A5, A11, B1, B2, legacy képletgyűjtemény 9. téma"
---

A vevőben a konstelláció elfordulhat (fázishiba) és összenyomódhat vagy kitágulhat (erősítéshiba). Zaj nélkül addig nincs baj, amíg minden pont a saját **döntési tartományában** marad. A kérdés tehát mindig az, melyik pont lépi át először a saját határát.

Négyzetes QAM-nél fázishibára a **sarokpont** a szűk keresztmetszet, mert az van a legmesszebb az origótól. Erősítésnél a külső pontok döntenek. A **PAPR** (csúcs és átlag teljesítmény aránya) azt mutatja, mennyire kell túlméretezni az adóerősítőt.

:::elmelet Képletek
M-PSK: $\Delta\varphi_{\max}=\pm180^\circ/M$

Négyzetes QAM, sarokpont:

$$\Delta\varphi_{\max}=45^\circ-\arcsin\frac{K}{r_\text{sarok}},\qquad r_\text{sarok}=\sqrt{I^2+Q^2}$$

Erősítéstűrés ($L$ szint tengelyenként):

$$\frac{L-2}{L-1}<g<\frac{L-2}{L-3}$$

Átlagteljesítmény és PAPR ($\pm1$, $\pm3$, … koordinátáknál):

$$P=\frac{2(M-1)}{3},\qquad \mathrm{PAPR}=\frac{P_\text{csúcs}}{P}$$

- $\Delta\varphi_{\max}$: megengedett fázishiba [°]
- $K$: a legkülső döntési küszöb [1]
- $r_\text{sarok}$: a sarokpont távolsága az origótól [1]
- $I$, $Q$: a sarokpont koordinátái [1]
- $L=\sqrt M$: szintek száma tengelyenként [1]
- $g$: a pontok közös erősítése [1]
- $P$: átlagteljesítmény (egységnyi ellenálláson) [1]
- $P_\text{csúcs}$: a legkülső pont teljesítménye, $I^2+Q^2$ [1]
:::

:::pelda 36-QAM
Koordináták $\pm1$, $\pm3$, $\pm5$, küszöbök $0$, $\pm2$, $\pm4$.

1. **Fázis:** a sarokpont $(5;5)$, $r=\sqrt{50}=7{,}07$, a legkülső küszöb $K=4$. $\Delta\varphi_{\max}=45^\circ-\arcsin(4/7{,}07)\approx10{,}6^\circ$.
2. **Csillapítás:** az 5-ös pont nem eshet 4 alá: $5g\ge4$, $g\ge0{,}8$, vagyis 20 %.
3. **Erősítés:** a 3-as pont nem lépheti át a 4-et: $3g\le4$, $g\le1{,}33$, vagyis 33 %.
4. **PAPR:** $P=2\cdot35/3=23{,}33$, $P_\text{csúcs}=50$, $\mathrm{PAPR}=2{,}14$, azaz $3{,}3$ dB.
:::

:::figyelem Tipikus csapdák
- A fázistűrést a döntési **határig** kell mérni, nem a szomszédos pontig. A 64-QAM helyes értéke kb. 7,7°, nem 9,46°. A 16-QAM-é kb. 16,9°.
- Az átlagteljesítményben **mindkét** tengely benne van: $E[I^2]+E[Q^2]$. Az egyik tengellyel számolva felét kapnád (11,67 a 23,33 helyett).
- Az erősítéstűrést nem a legbelső pont korlátozza. Az 100 %-ot is elviselne.
:::
