---
id: ik-u01-decibel
title: Decibel, dBW és dBm
unit: u01-jelek
order: 3
tema: [ik-decibel]
minutes: 6
source: "Infokomm/01_Kidolgozas 0. fejezet (dB-ökölszabályok), legacy képletgyűjtemény 1. és 5. téma"
---

A híradástechnikában a teljesítmények sok nagyságrendet fognak át: egy adó kilowattos, a vett jel néha femtowattos. A **decibel** ezt a szorzást összeadássá alakítja. A teljesítménymérleg, a jel-zaj viszony és a hangnyomásszint is decibelben megy.

A legfontosabb döntés: **teljesítmény** vagy **amplitúdó** (feszültség, térerősség, hangnyomás) arányáról van szó? Teljesítménynél $10\lg$, amplitúdónál $20\lg$, mert a teljesítmény az amplitúdó négyzetével arányos.

:::elmelet Képletek
$$a_\text{dB}=10\lg\frac{P_2}{P_1}=20\lg\frac{U_2}{U_1}$$

Visszafelé: teljesítményarány $10^{a_\text{dB}/10}$, amplitúdóarány $10^{a_\text{dB}/20}$.

Abszolút szintek:

$$P_\text{dBW}=10\lg\frac{P}{1\ \mathrm{W}},\qquad P_\text{dBm}=P_\text{dBW}+30$$

- $a_\text{dB}$: az arány decibelben [dB]
- $P_1$, $P_2$: viszonyítási és vizsgált teljesítmény [W]
- $U_1$, $U_2$: viszonyítási és vizsgált feszültség [V]
- $P$: teljesítmény [W], $P_\text{dBW}$: szint 1 W-hoz képest [dBW], $P_\text{dBm}$: szint 1 mW-hoz képest [dBm]
:::

:::pelda Adóteljesítmény decibelben
Egy adó $25\ \mathrm{W}$-tal sugároz. Mennyi ez dBW-ben és dBm-ben?

1. $P_\text{dBW}=10\lg25=10\cdot1{,}398\approx14\ \mathrm{dBW}$.
2. $P_\text{dBm}=14+30=44\ \mathrm{dBm}$.

Fejben: $25=100/4$, tehát $20\ \mathrm{dB}-6\ \mathrm{dB}=14\ \mathrm{dB}$.
:::

:::tipp Ökölszabályok
- kétszeres teljesítmény $+3\ \mathrm{dB}$, kétszeres feszültség $+6\ \mathrm{dB}$
- tízszeres teljesítmény $+10\ \mathrm{dB}$, tízszeres feszültség $+20\ \mathrm{dB}$
- fejszámoláshoz: $\lg2=0{,}3$, $\lg3=0{,}48$, $\lg5=0{,}7$, $\lg7=0{,}85$
:::

:::figyelem Tipikus csapdák
- Decibelt csak szorzó tényezőknél szabad összeadni. Két **teljesítményt** (például két zajforrást) előbb lineárisra kell váltani, ott összeadni, és csak utána visszaváltani.
- A $60\ \mathrm{dB}$-es jel-zaj viszony teljesítményarányban $10^6$, nem $10^3$. Egy hallgatói megoldás ezen csúszott el, és rossz bitszámot kapott.
- dBm és dBW között mindig 30 a különbség, nem 3.
:::
