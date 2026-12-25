---
id: ik-u08-szinek-luminancia
title: Színek, világosságjel, színkülönbségi jelek
unit: u08-hang-kep
order: 3
tema: [ik-kep]
minutes: 8
source: "Koma előadás 8 és 9, Infokomm/01_Kidolgozas 12. fejezet (TV), 05_TMIT_Gyakorlatok G.7.2, G.7.4, 03_Hibajegyzek H24, legacy képletgyűjtemény 10. és 15. téma"
---

A szem három alapszínből (vörös, zöld, kék) keveri ki a színérzetet. A világosságérzethez a zöld adja a legtöbbet, a kék a legkevesebbet. A televízió ezért nem R, G, B jelet visz, hanem egy **világosságjelet** ($Y$, ezt látja a fekete-fehér készülék is) és két **színkülönbségi jelet**.

Három színjelből három jel kell, de a $G-Y$ elhagyható, mert a másik kettőből kiszámolható. Szürke (fehér, fekete) színnél mindkét színkülönbségi jel nulla.

:::elmelet Képletek
$$Y=0{,}3R+0{,}59G+0{,}11B$$

$$C_r=R-Y,\quad C_b=B-Y\qquad\Rightarrow\qquad R=Y+C_r,\quad B=Y+C_b$$

$$G=\frac{Y-0{,}3R-0{,}11B}{0{,}59}$$

- $Y$: világosságjel (luminancia) [1]
- $R$, $G$, $B$: vörös, zöld, kék színjel [1]
- $C_r$, $C_b$: színkülönbségi jelek [1]
:::

:::pelda Szín visszaállítása
$R-Y=0{,}35$, $B-Y=-0{,}15$, $Y=0{,}45$. Milyen színt kódol?

1. $R=0{,}45+0{,}35=0{,}80$.
2. $B=0{,}45-0{,}15=0{,}30$.
3. $G=(0{,}45-0{,}3\cdot0{,}8-0{,}11\cdot0{,}3)/0{,}59=0{,}177/0{,}59=0{,}30$.
4. $(R;G;B)=(0{,}8;0{,}3;0{,}3)$: telítetlen vörös, rózsás lazacszín.
:::

:::figyelem Tipikus csapdák
- Ha $C_r$ és $C_b$ felcserélődik, a szürke színek nem változnak, és általában azok sem, amelyekre $R=B$. A világosság ($Y$) sosem változik.
- Ha $C_r=-0{,}3$ és $Y=0{,}3$, akkor $R=0$, nem 0,6. Figyelj az előjelre.
- A pálcikák a világosságot érzékelik (sötétben), a csapok a színt (világosban). Az egyik jegyzetben ez fordítva szerepel.
:::
