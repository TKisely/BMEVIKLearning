---
id: ik-u09-dvb-t-ofdm
title: Földfelszíni digitális TV (DVB-T), OFDM
unit: u09-musorszoras
order: 4
tema: [ik-dvb]
minutes: 9
source: "Koma előadás 5 és 9, Infokomm/01_Kidolgozas 7. fejezet (OFDM, SFN), 05_TMIT_Gyakorlatok gyak08, 03_Hibajegyzek C, legacy képletgyűjtemény 11. téma"
---

A földfelszíni adásnál sok a visszaverődés, a késve érkező visszhangok szimbólumközti áthallást okoznak. Az **OFDM** ezt úgy kezeli, hogy a nagy bitsebességet sok ezer, egymásra merőleges (ortogonális) alvivőre osztja. Minden alvivőn lassú a jelzés, hosszú a szimbólumidő, és minden szimbólum elé egy **védőintervallumot** (GI) tesznek. Az ennél rövidebb késésű visszhang nem zavar.

Ebből jön az **egyfrekvenciás hálózat** (SFN): az egész országban ugyanazon a frekvencián sugározhatnak az adók, ha a jelek útkülönbsége belefér a védőintervallumba.

:::elmelet Képletek
$$B=\frac{n+1}{T_0}$$

$$R_s=\frac{k}{(1+g)\,T_0}$$

$$R_b=R_s\log_2M\cdot r_\text{FEC}\cdot\frac{188}{204}$$

$$\Delta l=c\,T_{GI},\qquad T_{GI}=g\,T_0$$

- $B$: sávszélesség [Hz]
- $n$: az összes vivő száma (pilot és adat) [1]
- $T_0$: hasznos szimbólumidő [s]
- $R_s$: szimbólumsebesség az összes adatvivőn [Bd]
- $k$: adatvivők száma [1]
- $g$: a védőintervallum aránya [1]
- $R_b$: nettó bitsebesség [bit/s]
- $M$: a QAM pontjainak száma [1]
- $r_\text{FEC}$: a belső hibavédő kód aránya [1]
- $\Delta l$: megengedett útkülönbség [m]
- $c=3\cdot10^8$ m/s: fénysebesség
- $T_{GI}$: a védőintervallum hossza [s]
:::

:::pelda 8k mód
6817 vivő, ebből 6048 adatvivő, $T_0=896\ \mu\mathrm{s}$, GI = 1/4, 64-QAM, FEC 3/4.

1. $B=6818/896\ \mu\mathrm{s}\approx7{,}61$ MHz.
2. $R_s=6048/(1{,}25\cdot896\ \mu\mathrm{s})=5{,}4$ MBd.
3. $R_b=5{,}4\cdot6\cdot0{,}75\cdot188/204\approx22{,}4$ Mbit/s.
4. $T_{GI}=224\ \mu\mathrm{s}$, így $\Delta l=3\cdot10^8\cdot224\cdot10^{-6}=67{,}2$ km.
:::

:::figyelem Tipikus csapdák
- A sávszélességhez az **összes** vivő kell, a szimbólumsebességhez csak az **adatvivők**.
- A védőintervallum megnyújtja a szimbólumidőt: $(1+g)T_0$, és ezzel csökkenti a sebességet.
- A tárgy gyakorlatán más paraméterek szerepelnek (GI = 1/32, FEC 7/8, kb. 31,67 Mbit/s). Ez nem hiba, csak más beállítás.
:::
