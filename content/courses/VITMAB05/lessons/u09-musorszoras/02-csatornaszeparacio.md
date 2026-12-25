---
id: ik-u09-csatornaszeparacio
title: Csatornaszeparáció és áthallás az FM-sztereóban
unit: u09-musorszoras
order: 2
tema: [ik-fm-sztereo]
minutes: 6
source: "Infokomm/01_Kidolgozas 8. fejezet (FM-sztereó), 03_Hibajegyzek A14, legacy képletgyűjtemény 11. téma, 01_Kidolgozas (mg12_3)"
---

A sztereó kép attól függ, hogy a vevő a különbségi jelet ($S$) pontosan a jó amplitúdóval és fázissal kapja-e vissza. Ha az $S$ jel gyengül (például a 23…53 kHz-es sáv jobban csillapodik), a bal és jobb csatorna nem válik el tökéletesen: a bal csatornában a jobb is hallatszik. Ez **áthallás**, nem zaj. A kép a mono felé szűkül.

:::elmelet Képletek
$$L'=\frac{M+kS}{2},\qquad R'=\frac{M-kS}{2}$$

$$a=20\lg\frac{U_\text{saját}}{U_\text{áthallott}}$$

- $L'$, $R'$: a vett bal és jobb csatorna [V]
- $M$, $S$: összeg- és különbségi jel [V]
- $k$: az $S$ jel amplitúdószorzója a vevőben [1]
- $a$: csatornaszeparáció [dB]
- $U_\text{saját}$: a saját csatorna amplitúdója [V]
- $U_\text{áthallott}$: a másik csatornából áthallott amplitúdó [V]
:::

:::pelda Az S jel 6 dB-lel gyengül
1. 6 dB amplitúdóban fele: $k=0{,}5$.
2. $L'=\dfrac{(L+R)+0{,}5(L-R)}{2}=0{,}75L+0{,}25R$, és $R'=0{,}25L+0{,}75R$.
3. Szeparáció: $a=20\lg(0{,}75/0{,}25)=20\lg3\approx9{,}5$ dB.
:::

:::figyelem Tipikus csapdák
- A válasz nem az, hogy „romlik a jel-zaj viszony”. Egy vizsgán az ilyen válasz 0 pontot ért. Az áthallást kell kiszámolni.
- Ha a 38 kHz-es segédvivő 180°-kal elcsúszik, $S$ helyett $-S$ jön ki, és a **két csatorna felcserélődik**.
:::
