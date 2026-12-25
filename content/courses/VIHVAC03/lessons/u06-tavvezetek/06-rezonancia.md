---
id: emt-u06-rezonancia
title: "Rezonancia a távvezetéken"
unit: u06-tavvezetek
order: 6
tema: [emt-tavvezetek-rezonancia, emt-allohullamarany]
minutes: 6
source: "EMT gyakorlati tankönyv 7. fejezet (elméleti összefoglaló, gyakorlati feladatok, feladatgyűjtemény)"
---
Egy véges vezetéken akkor alakul ki rezonancia, ha a két végén előírt feltétel egyszerre teljesül. Rövidzáron feszültség csomópont van, szakadáson feszültség duzzadóhely. Úgy kell elférnie a vezetéken az állóhullámnak, hogy mindkét vég feltétele igaz legyen.

:::elmelet Rezonanciafrekvenciák
- Mindkét végén rövidzár vagy mindkét végén szakadás: $l=k\dfrac{\lambda}{2}$, $f_k=k\dfrac{v}{2l}$.
- Egyik végén rövidzár, a másikon szakadás: $l=(2k-1)\dfrac{\lambda}{4}$, $f_k=(2k-1)\dfrac{v}{4l}$.

Itt $k=1,2,3,\dots$
:::

:::pelda Rövidzár és szakadás
Egy $300$ m hosszú légvezeték egyik végén rövidzár, a másikon szakadás van. $f_1=\frac{c}{4l}=\frac{3\cdot10^8}{1200}=250$ kHz, a többi csak a páratlan többszörös: $750$ kHz, $1250$ kHz.
:::

:::figyelem Az ideális feszültségforrás rövidzár
Ha a vezetéket ideális feszültségforrás táplálja, a szabad rezgésnél a forrás rövidzárként viselkedik. Egy üresen járó, forrásról táplált vezeték tehát egyik végén rövidzár, a másikon szakadás, és $l=\lambda/4$.
:::

:::tipp Miért veszélyes a rezonancia közelében?
Tisztán reaktív lezárásnál $|r|=1$, és rezonancia közelében a feszültség a bemenet sokszorosa lehet. Egy $31{,}8$ pF-dal lezárt $50\ \Omega$-os vezetéken $100$ V bemenet mellett több mint $1{,}6$ kV lép fel.
:::

:::check emt-tvg-rezonancia
:::check emt-tvg-rezonancia-rzsz
:::check emt-40-10
