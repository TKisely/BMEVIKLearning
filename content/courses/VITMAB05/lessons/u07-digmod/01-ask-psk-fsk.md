---
id: ik-u07-ask-psk-fsk
title: ASK, PSK, FSK és MSK
unit: u07-digmod
order: 1
tema: [ik-psk]
minutes: 8
source: "Koma előadás 7, 05_TMIT_Gyakorlatok gyak06 (O.6, P.6.2), Infokomm/01_Kidolgozas 7. fejezet, legacy képletgyűjtemény 9. téma"
---

Vivős (digitális) modulációnál a szinuszos vivő valamelyik jellemzőjét billentyűzzük a bitekkel:
- **ASK**: az amplitúdót (szélső esete az OOK, be és ki),
- **PSK**: a fázist (BPSK: 0° és 180°, QPSK: négy fázis),
- **FSK**: a frekvenciát (két jelzőfrekvencia).

A BPSK és az OOK zajtűrése azonos, de az OOK-nak kétszeres átlagteljesítmény kell (+3 dB), mert a jelek fele „üres”. Az FSK különleges esete az **MSK**: a legkisebb löket, amelynél a két jel még jól megkülönböztethető és a fázis folytonos. Ennek a legkisebb a sávigénye. A GSM ennek Gauss-szűrt változatát (GMSK) használja.

:::elmelet Képletek
FSK:

$$f_v=\frac{f_1+f_2}{2},\qquad f_D=\frac{\lvert f_2-f_1\rvert}{2}$$

MSK: $f_D\,T=1/4$, tehát

$$R_b=4f_D$$

M-PSK fázistűrése: $\Delta\varphi_{\max}=\pm180^\circ/M$.

- $f_1$, $f_2$: a két jelzőfrekvencia [Hz]
- $f_v$: vivőfrekvencia [Hz]
- $f_D$: frekvencialöket [Hz]
- $T$: bitidő [s]
- $R_b$: bitsebesség [bit/s]
- $\Delta\varphi_{\max}$: megengedett fázishiba [°], $M$: a PSK pontjainak száma [1]
:::

:::pelda MSK 22,2 és 24,2 kHz-en
A két jelzőfrekvencia 22,2 kHz és 24,2 kHz, a moduláció MSK.

1. Vivő: $(22{,}2+24{,}2)/2=23{,}2$ kHz.
2. Löket: $f_D=(24{,}2-22{,}2)/2=1$ kHz.
3. Bitsebesség: $R_b=4\cdot1=4$ kbit/s.
:::

:::figyelem Tipikus csapdák
- A löket a két frekvencia különbségének **fele**, nem maga a különbség.
- BPSK-nál koherens (fázishelyes) vivő kell. A DBPSK a bitet a fázis **váltásával** jelzi, ezért nem kell abszolút fázisreferencia.
- Modemen 600 Bd mellett BPSK 600 bit/s, QPSK 1200 bit/s: a baud nem változik, a bit/szimbólum igen.
:::
