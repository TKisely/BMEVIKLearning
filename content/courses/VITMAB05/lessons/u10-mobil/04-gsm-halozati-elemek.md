---
id: ik-u10-gsm-halozati-elemek
title: GSM hálózati elemek és barangolás
unit: u10-mobil
order: 4
tema: [ik-gsm]
minutes: 8
source: "Koma előadás 10 és 13 (3. példa), Infokomm/01_Kidolgozas 9. fejezet (hálózati elemek, helyzetkezelés), 03_Hibajegyzek A18, H18, H19, H20"
---

A GSM-feladatok tipikus kérdése: egy hívásnál vagy SMS-nél **melyik hálózat melyik eleme** vesz részt? Ehhez tudni kell, mit tárol és mit csinál az egyes elem, és melyik a **honos** (az előfizető saját szolgáltatója), illetve a **látogatott** hálózat.

:::elmelet Elemek és azonosítók
| elem | szerep |
|---|---|
| MS | mobil készülék és SIM |
| BTS | bázisállomás, a rádiós kapcsolat |
| BSC | bázisállomás-vezérlő, rádiós erőforrás, hívásátadás |
| MSC/VLR | kapcsolóközpont, és a területén tartózkodók adatai |
| GMSC | átjáró kapcsolóközpont |
| HLR | honos regiszter: törzsadatok, és hogy hol van a mobil |
| AuC | hitelesítés ($K_i$, RAND, SRES, $K_c$) |
| EIR | készülékazonosítók (IMEI) listái |
| SMSC | SMS-központ |

Azonosítók: **IMSI** (a SIM, előfizető), **IMEI** (készülék), **MSISDN** (hívószám), **TMSI** (ideiglenes, 32 bites, a rádiós felületen ezt használják).

Helyzetkezelés: hívás nélkül **helyzetfrissítés** (LU), folyamatban lévő hívásnál **hívásátadás** (handover). A honos HLR csak VLR-váltáskor értesül.
:::

:::pelda Hívás barangoló előfizetőhöz
MS-A1 és MS-A2 is az $\alpha$ hálózat előfizetője. MS-A2 éppen a $\beta$ hálózatban barangol. MS-A1 hívja MS-A2-t.

1. A hívás MS-A1 felől az $\alpha$ hálózat BTS-én indul.
2. Hogy hol van MS-A2, azt a **hívott fél honos** HLR-je, az $\alpha$-HLR tudja.
3. Ha MS-A2 beszélgetés közben mozog, a $\beta$-BTS, a $\beta$-BSC és a $\beta$-MSC vesz részt a hívásátadásban.
4. MS-A1 SIM-jét az $\alpha$ hálózat AuC-je hitelesíti.
:::

:::figyelem Tipikus csapdák
- Hívás közbeni mozgásnál a **BTS és a BSC** is kell a válaszba. Egy vizsgán ezért vontak le pontot.
- Hívás közben nincs helyzetfrissítés, a HLR és a VLR csak utána értesül.
- Az SMS-t a **küldő** honos SMSC-je tárolja és kézbesíti.
- Az IMSI és az MSISDN összerendelése csak a HLR-ben van.
:::
