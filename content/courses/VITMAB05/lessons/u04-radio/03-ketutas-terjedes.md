---
id: ik-u04-ketutas-terjedes
title: Kétutas terjedés sík föld felett
unit: u04-radio
order: 3
tema: [ik-ketutas, ik-szabadter]
minutes: 10
source: "Koma előadás 3 (kétutas levezetés), Infokomm/01_Kidolgozas 1. fejezet, 03_Hibajegyzek A6, A13, G4, B11, legacy képletgyűjtemény 6. téma"
---

Sík föld felett a vevőbe két hullám érkezik: a közvetlen és a földről visszavert. Kis beesési szögnél a visszaverődés teljes és fázisfordító ($\Gamma=-1$). A két út hosszkülönbsége kb. $2h_Th_R/r$, és ettől függ, hogy a két hullám erősíti vagy kioltja egymást.

Közel az adóhoz a vett szint maximumok és minimumok között ingadozik: ez az **interferenciazóna**. A legtávolabbi maximum a zónahatár. Azon túl a térerősség már monoton csökken, mégpedig a távolság negyedik hatványával (teljesítményben), és a frekvencia kiesik a képletből.

:::elmelet Képletek
Zónahatár (legtávolabbi maximum):

$$r_h=\frac{4h_Th_R}{\lambda}$$

A legtávolabbi minimum (kioltás) $2h_Th_R/\lambda$-nál van.

Általános (pontos) képlet, bármilyen távolságra:

$$a_\mathrm{sz}=20\lg\frac{4\pi r}{\lambda}-20\lg\left(2\left\lvert\sin\frac{2\pi h_Th_R}{\lambda r}\right\rvert\right)-G_T-G_R$$

Közelítés a zónahatáron túl ($r>4h_Th_R/\lambda$):

$$a_\mathrm{sz}=20\lg\frac{r^2}{h_Th_R}-G_T-G_R$$

Nem teljes reflexiónál az ingadozás:

$$\frac{E_{\max}}{E_{\min}}=\frac{1+\lvert\Gamma\rvert}{1-\lvert\Gamma\rvert}=\sqrt{\frac{P_{\max}}{P_{\min}}}$$

- $r_h$: a zónahatár távolsága [m], $r$: távolság [m]
- $h_T$, $h_R$: adó- és vevőantenna magassága [m]
- $\lambda$: hullámhossz [m]
- $a_\mathrm{sz}$: szakaszcsillapítás [dB]
- $G_T$, $G_R$: antennanyereségek [dB]
- $E_{\max}$, $E_{\min}$: legnagyobb és legkisebb térerősség [V/m]
- $P_{\max}$, $P_{\min}$: legnagyobb és legkisebb vett teljesítmény [W]
- $\Gamma$: reflexiós tényező [1]
:::

:::pelda 10 km, 10 m-es antennák
$r=10$ km, $h_T=h_R=10$ m, $G_T=5$ dB, $G_R=3$ dB. A vevő a zónahatáron túl van ($4h_Th_R/\lambda=400/\lambda$ méter, ez csak 4 cm alatti hullámhossznál érné el a 10 km-t).

1. $\dfrac{r^2}{h_Th_R}=\dfrac{10^8}{100}=10^6$, decibelben $20\lg10^6=120$ dB.
2. $a_\mathrm{sz}=120-5-3=112$ dB.
:::

:::figyelem Tipikus csapdák
- A zónahatáron túli képletben **nincs 2-es szorzó** és nincs frekvencia: $20\lg(r^2/(h_Th_R))$, nem $20\lg(r^2/(2h_Th_R))$.
- Előbb mindig ellenőrizd, hogy $r>4h_Th_R/\lambda$. Ha nem, csak a pontos képlet jó. A szinusz argumentuma radiánban van.
- Olvasd el, mit kérdeznek: a legtávolabbi **maximum** $4h_Th_R/\lambda$, a legtávolabbi **minimum** $2h_Th_R/\lambda$. Ugyanarra a feladatra az egyik 450 m, a másik 225 m.
- A maximumban a csillapítás $6\ \mathrm{dB}$-lel **kisebb** a szabadtérinél (kétszeres térerősség, négyszeres teljesítmény).
- Teljesítményekből előbb gyököt vonsz: 10 és 90 nW esetén $q=3$, és $\lvert\Gamma\rvert=(3-1)/(3+1)=0{,}5$.
:::
