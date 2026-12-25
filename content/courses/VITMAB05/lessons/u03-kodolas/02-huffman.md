---
id: ik-u03-huffman
title: Huffman-kód, átlagos kódszóhossz, Kraft-egyenlőtlenség
unit: u03-kodolas
order: 2
tema: [ik-huffman, ik-forraskodolas]
minutes: 9
source: "Infokomm/01_Kidolgozas 4. fejezet, 05_TMIT_Gyakorlatok gyak02 (5.1, 5.3), 03_Hibajegyzek E1 és H1, Koma előadás 2"
---

Változó hosszú kódnál a gyakori szimbólum rövid kódszót kap, a ritka hosszút (mint a Morse-ábécében). A kód csak akkor használható, ha **egyértelműen visszafejthető**. Ezt a legegyszerűbben a **prefix** tulajdonság biztosítja: egyik kódszó sem eleje egy másiknak.

A **Huffman-eljárás** adott valószínűségekhez a lehető legrövidebb átlagos hosszú prefix kódot adja: mindig a két legkisebb valószínűséget vonod össze, amíg egy csomópont nem marad, majd visszafelé kiosztod a 0 és 1 biteket.

:::elmelet Képletek
$$\bar L=\sum_ip_i\,l_i,\qquad \eta=\frac{H}{\bar L}$$

Kraft és McMillan egyenlőtlensége: pontosan akkor létezik ilyen hosszúságú prefix kód, ha

$$\sum_i2^{-l_i}\le1$$

Szimbólumpárok kódolásánál (független szimbólumok):

$$p(xy)=p(x)\,p(y),\qquad \bar L=\frac{\bar L_\text{pár}}{2}$$

- $\bar L$: átlagos kódszóhossz [bit/szimbólum]
- $p_i$: az $i$-edik szimbólum valószínűsége [1]
- $l_i$: az $i$-edik kódszó hossza [bit]
- $\eta$: a kód hatásfoka [1]
- $H$: entrópia [bit/szimbólum]
- $x$, $y$: a pár két szimbóluma, $\bar L_\text{pár}$: átlagos hossz páronként [bit/pár]

Mindig $\bar L\ge H$. Egyenlőség csak akkor van, ha $p_i=2^{-l_i}$.
:::

:::pelda Pistike kódja és a Huffman-kód
Valószínűségek: $0{,}5$, $0{,}25$, $0{,}15$, $0{,}1$, az entrópia $H=1{,}743$ bit. Pistike kódszavai 01, 10, 011, 1011.

1. Pistike kódja nem egyértelmű: $011\,|\,011=01\,|\,1011$.
2. A 2, 2, 3, 4 hosszakra Kraft szerint létezik prefix kód (00, 01, 100, 1100). Ennek átlagos hossza $0{,}5\cdot2+0{,}25\cdot2+0{,}15\cdot3+0{,}1\cdot4=2{,}35$ bit, ez $34{,}8\,\%$-kal több az entrópiánál.
3. Huffman: $0{,}15+0{,}1=0{,}25$, aztán $0{,}25+0{,}25=0{,}5$, végül $0{,}5+0{,}5$. A kódszavak: 1, 01, 001, 000.
4. $\bar L=0{,}5\cdot1+0{,}25\cdot2+0{,}15\cdot3+0{,}1\cdot3=1{,}75$ bit, a hatásfok $1{,}743/1{,}75\approx0{,}996$.
:::

:::figyelem Tipikus csapdák
- A hivatalos példatárban a 2, 2, 3, 4 hosszú kódra $\bar L=2{,}05$ szerepel. Ez elírás, helyesen $2{,}35$.
- A Kraft-egyenlőtlenség teljesülése csak azt mondja, hogy **létezik** ilyen hosszúságú prefix kód. Azt nem, hogy egy **adott** kód jó. Az {0, 10, 110, 1101} kód például teljesíti, mégsem egyértelmű: $110\,|\,10=1101\,|\,0$.
- Két szimbólumos forrásnál 1 bit/szimbólum alá csak párok (vagy hosszabb blokkok) kódolásával lehet menni.
:::
