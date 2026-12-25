---
id: ik-u03-crc
title: Ciklikus kód, CRC
unit: u03-kodolas
order: 5
tema: [ik-crc, ik-blokkkod]
minutes: 7
source: "Infokomm/01_Kidolgozas 5. fejezet (CRC-recept, ellenőrzött példák), 03_Hibajegyzek A1, A2, A3, legacy képletgyűjtemény 4. téma"
---

A ciklikus kódokat (és a hálózatokban mindenhol használt **CRC**-t) polinomokkal írjuk le: a bitsorozat egy polinom együtthatói. A kódoló az üzenet után annyi nullát ír, amennyi a generátorpolinom fokszáma, elosztja mod 2 a generátorral, és a maradékot (az FCS-t) írja a nullák helyére. A vevő a teljes szót osztja, és ha a maradék nulla, nem talált hibát.

A mod 2 osztás olyan, mint az írásbeli osztás, csak kivonás helyett XOR van, és mindig akkor „megy bele” az osztó, ha az aktuális vezető bit 1.

:::elmelet Képletek
$$c(x)=x^r u(x)+\big[x^r u(x)\bmod g(x)\big]$$

- $c(x)$: a kódszó polinomja
- $u(x)$: az üzenet polinomja
- $g(x)$: a generátorpolinom
- $r$: a generátorpolinom fokszáma (bitekben: hossz mínusz 1)
- $x$: a polinom változója

Gyors rövidítés $g(x)=x^3+x+1$ esetén: $x^3\equiv x+1$, $x^4\equiv x^2+x$, $x^5\equiv x^2+x+1$, $x^6\equiv x^2+1$.
:::

:::pelda Üzenet 1101, generátor 1011
1. A generátor 4 bites, tehát $r=3$: az üzenet után 3 nulla jön, 1101000.
2. Mod 2 osztás 1011-gyel: $1101\oplus1011=0110$, lehozva: $1100\oplus1011=0111$, lehozva: $1110\oplus1011=0101$, lehozva: $1010\oplus1011=0001$.
3. A maradék (FCS) $001$, a kódszó $1101001$.

Polinomokkal ugyanez: $x^6+x^5+x^3$ maradéka $(x^2+1)+(x^2+x+1)+(x+1)=1$.

Ellenőrzés: $1101001$-et osztva 1011-gyel a maradék 000.
:::

:::figyelem Tipikus csapdák
- Több forgalomban lévő jegyzet erre a példára rossz eredményt ad ($r(x)=x^2+x$, kódszó 1101110, vagy FCS = 101). A helyes FCS **001**.
- Ugyanígy 1101011 üzenetnél 1011-gyel az FCS **110**, a keret 1101011110 (nem 011).
- Az osztás előtt ne felejtsd el a nullákat az üzenet végére írni.
:::
