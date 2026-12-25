---
id: ik-u11-voip
title: "VoIP: csomagolás, sávigény, késleltetés"
unit: u11-forgalom
order: 4
tema: [ik-voip]
minutes: 10
source: "Infokomm/01_Kidolgozas 11. fejezet (recept, kg12_2), 03_Hibajegyzek A16, B10, legacy képletgyűjtemény 13. téma"
---

VoIP-ban a kodek kimenetét szegmensekre vágjuk, és egy vagy több szegmenst egy IP-csomagba teszünk. Minden csomaghoz fejrész jár (IP 20, UDP 8, RTP 12 bájt, Ethernettel összesen 58 bájt). Ha egy csomagba több szegmens kerül, kevesebb a fejrész, kisebb a sávigény, de nő a késleltetés, mert a szegmenseket ki kell várni.

Ezért két irányból kell nézni: a sávigény a fejrészek miatt nő, a késleltetésnek pedig 150 ms alatt kell maradnia.

:::elmelet Képletek
$$R_\text{kodek}=\frac{8\,L_{sz}}{t_{sz}},\qquad r_{cs}=\frac{1}{n\,t_{sz}}$$

$$L_{cs}=(n\,L_{sz}+L_\text{fej})\cdot8,\qquad B_c=L_{cs}\cdot r_{cs}$$

Késleltetési költségvetés (Koma jelölésével $\delta$):

$$t_\text{össz}=n\,t_{sz}+t_\text{kódolás}+t_\text{továbbítás}+t_\text{terjedés}+t_\text{sor}+t_\text{dekódolás}<150\ \mathrm{ms}$$

- $R_\text{kodek}$: a kodek bitsebessége [bit/s]
- $L_{sz}$: egy szegmens mérete [byte]
- $t_{sz}$: szegmensidő [s]
- $r_{cs}$: csomagsebesség [csomag/s]
- $n$: szegmensek száma csomagonként [1]
- $L_{cs}$: csomagméret [bit]
- $L_\text{fej}$: fejrész mérete [byte]
- $B_c$: egy hívásirány sávigénye [bit/s]
- $t_\text{össz}$: egyirányú késleltetés [s]
- $t_\text{kódolás}$, $t_\text{dekódolás}$: kódolás és csomagolás, illetve kicsomagolás és dekódolás [s]
- $t_\text{továbbítás}$: kiküldés a vonalra, $L_{cs}/R_\text{vonal}$ [s]
- $t_\text{terjedés}$: terjedési idő, $d/v$ [s]
- $t_\text{sor}$: sorban állás [s]
:::

:::pelda G.729 hosszú vonalon
G.729 kodek: 10 bájt / 10 ms, a kódolás és csomagolás, illetve a kicsomagolás és dekódolás ideje egyaránt 5 ms, a vonal 2 Mbit/s, a távolság 20 000 km, sorban állás 10 ms, fejrész 47 bájt.

1. Terjedés: $2\cdot10^7\ \mathrm{m}/2\cdot10^8\ \mathrm{m/s}=100$ ms. Továbbítás: kb. 100 bájt / 2 Mbit/s $\approx0{,}4$ ms.
2. A fix tagok: $5+0{,}4+100+10+5=120{,}4$ ms.
3. $120{,}4+n\cdot10<150$, ebből $n<2{,}96$, tehát **$n=2$**.
4. Csomagsebesség: $1/(2\cdot10\ \mathrm{ms})=50$ csomag/s.
5. Sávigény: $(2\cdot10+47)\cdot8\cdot50=26{,}8$ kbit/s, 5 % jelzési többlettel kb. 28,1 kbit/s.
:::

:::tipp Gyakori esetek
G.711 (64 kbit/s), 20 ms, 58 bájt fejrész: 160 bájt hasznos teher, $(160+58)\cdot8\cdot50=87{,}2$ kbit/s.
:::

:::figyelem Tipikus csapdák
- A fejrészt csomagonként **egyszer** számolod, nem szegmensenként.
- Az $n$-t lefelé kerekíted (2,96-ból 2).
- Mértékegységek: a csomagsebesség csomag/s, a sávigény bit/s. Egy vizsgán az „50 bit/s” válasz 0 pontot ért.
- A többletet (overhead) mondd meg, mihez viszonyítod: 58/160 = 36 % a hasznos teherhez, 58/218 = 27 % a teljes csomaghoz.
:::
