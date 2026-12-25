---
id: ik-u07-doppler
title: Doppler-eltolódás és konstellációforgás
unit: u07-digmod
order: 4
tema: [ik-doppler, ik-qam]
minutes: 6
source: "05_TMIT_Gyakorlatok P.6.5, Infokomm/01_Kidolgozas 7. fejezet, Koma előadás 7, legacy képletgyűjtemény 9. téma"
---

Ha a vevő mozog, a vett vivő frekvenciája eltolódik (Doppler-effektus). A vevő oszcillátora az eredeti frekvencián jár, így a különbség miatt a konstelláció **folyamatosan forog**. Szimbólumonként kicsi a szög, de összeadódik: ha eléri a fázistűrést, hibás döntés lesz. Ezért kell időnként újraszinkronizálni (pilotok, ismert szimbólumok).

:::elmelet Képletek
$$\Delta f=\frac{u}{\lambda},\qquad \Delta\varphi=360^\circ\cdot\Delta f\cdot T$$

- $\Delta f$: Doppler-eltolódás [Hz]
- $u$: a vevő sebessége [m/s]
- $\lambda$: a vivő hullámhossza [m]
- $\Delta\varphi$: elfordulás szimbólumonként [°]
- $T$: szimbólumidő [s]
:::

:::pelda 900 MHz, autóban
A vivő 900 MHz, az autó 30 m/s-mal halad, $T=10\ \mu\mathrm{s}$.

1. $\lambda=3\cdot10^8/9\cdot10^8=1/3$ m.
2. $\Delta f=30/(1/3)=90$ Hz. Gyalogosnál (1,5 m/s) csak 4,5 Hz.
3. $\Delta\varphi=360^\circ\cdot90\cdot10^{-5}=0{,}324^\circ$ szimbólumonként.

QPSK-nál (±45°) ez kb. 139 szimbólum alatt érné el a határt, ha nem korrigálnánk.
:::

:::figyelem Tipikus csapdák
- A sebességet m/s-ba kell váltani: km/h osztva 3,6-tal.
- Közeledéskor a frekvencia nő, távolodáskor csökken. A forgás iránya ettől függ, a nagysága nem.
:::
