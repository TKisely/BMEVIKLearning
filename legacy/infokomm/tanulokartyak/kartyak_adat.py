# Tanulókártyák forrása LaTeX-jelöléssel. A <<kifejezés>> helyére a Python által kiszámolt érték kerül.
# Soronkénti szerkezet:
#   "Címke: szöveg"  lépés (Képlet, Rendezve, Behelyettesítés, Számolva, Eredmény, Miért, Csapda, ...)
#   "$$ ... $$"      kiemelt képlet
#   egyéb sor        bekezdés
# A matematika $...$ között van, KaTeX-kompatibilis parancsokkal (a CSV-ből webes felület is megjelenítheti).
# Források: a saját kidolgozott anyagok (02_Regi_Vizsgafeladatok, 01_Kidolgozas, Kidolgozott_feladatok,
# Vizsga_segedlet, Tankonyv, Tetel_hallas_latas, 05_TMIT, Youtube_gyakorlat).
import re
from math import *

TEMAK = {
 1: "Jelek, csúcstényező", 2: "Mintavételezés, kvantálás", 3: "Forráskódolás",
 4: "Hibavédő kódolás", 5: "Rádiós összeköttetés, antenna", 6: "Kétutas terjedés",
 7: "Analóg moduláció (AM, FM)", 8: "Digitális alapsávi átvitel (PAM)",
 9: "Digitális moduláció (PSK, FSK, QAM)", 10: "Hang és kép (számolás)",
 11: "Műsorszórás, FM-sztereó, DVB", 12: "Cellás rendszer, GSM", 13: "VoIP",
 14: "Forgalmi méretezés (Erlang)", 15: "Elmélet: hallás, látás, beszéd",
 16: "Elmélet: telefónia, hívásfolyamatok",
}

def n(x, d=2):
    """Szám magyar tizedesvesszővel, LaTeX-ben: 1{,}34"""
    return f"{x:.{d}f}".replace(".", "{,}")

def erlb(A, N):
    b = 1.0
    for k in range(1, N + 1):
        b = A * b / (k + A * b)
    return b

K = []
def C(tema, tipus, forras, kerdes, valasz):
    g = globals()
    sub = lambda s: re.sub(r"<<(.+?)>>", lambda m: str(eval(m.group(1), g)), s.strip())
    K.append(dict(tema=tema, tipus=tipus, forras=forras, kerdes=sub(kerdes), valasz=sub(valasz)))

# ================================================================ 1. jelek
P1 = 2 * (1 / 9) + 1 / 3; xe1 = sqrt(P1); C1 = 1 / xe1




# ---- 1. jelek: a három alapjel (fejből) és egy integrálós példa
C(1, "elmélet", "összefoglaló 01 §3 és §7 (csúcstényezők; kg01, tg00)", r"""
Egy négyszögjel, egy háromszögjel és egy szinuszjel csúcsértéke egyaránt $\hat U$, egyenszintjük nulla.
Kérdés: Mekkora az egyes jelek $U_\mathrm{eff}$ effektív értéke és $C$ csúcstényezője?
""", r"""
Képlet: $C=\hat U/U_\mathrm{eff}$, és $1\,\Omega$-on a teljesítmény $P=U_\mathrm{eff}^2$
Négyszög: $U_\mathrm{eff}=\hat U$, $\ C=\hat U/\hat U=1$, $\ P=\hat U^2$
Szinusz: $U_\mathrm{eff}=\hat U/\sqrt2$, $\ C=\hat U\big/\tfrac{\hat U}{\sqrt2}=\sqrt2\approx<<n(sqrt(2))>>$, $\ P=\hat U^2/2$
Háromszög: $U_\mathrm{eff}=\hat U/\sqrt3$, $\ C=\hat U\big/\tfrac{\hat U}{\sqrt3}=\sqrt3\approx<<n(sqrt(3))>>$, $\ P=\hat U^2/3$
Eredmény: $C$ négyszögnél $1$, szinusznál $\sqrt2$, háromszögnél $\sqrt3$. Ezeket fejből kell tudni.
Használat: a kvantálási képletben $3/C^2$ szerepel. Szinusznál $3/C^2=3/2=1{,}5$, és $10\lg1{,}5\approx1{,}76\,\mathrm{dB}$. Háromszögnél $3/C^2=3/3=1$. A BPSK-jel csúcstényezője a szinuszé, $\sqrt2$.
""")

C(1, "számolás", "saját gyakorló példa (összefoglaló 01 §3)", r"""
Egy periodikus fűrészjel minden $T$ hosszú periódusban $0$-ról lineárisan nő $\hat U$-ra, majd hirtelen visszaesik $0$-ra: $x(t)=\hat U\,\dfrac tT$, ha $0\le t<T$.
Kérdés: Mekkora a jel $U_\mathrm{eff}$ effektív értéke és $C$ csúcstényezője?
""", r"""
Képlet: $U_\mathrm{eff}^2=\dfrac1T\displaystyle\int_0^T x^2(t)\,\mathrm dt$
Behelyettesítés: $\dfrac1T\displaystyle\int_0^T\hat U^2\frac{t^2}{T^2}\,\mathrm dt=\frac{\hat U^2}{T^3}\cdot\frac{T^3}{3}$
Számolva: $U_\mathrm{eff}^2=\dfrac{\hat U^2}{3}$, tehát $U_\mathrm{eff}=\dfrac{\hat U}{\sqrt3}\approx<<n(1/sqrt(3),3)>>\,\hat U$
Eredmény: $C=\dfrac{\hat U}{\hat U/\sqrt3}=\sqrt3\approx<<n(sqrt(3))>>$
Összevetés: ugyanannyi, mint a háromszögjelé. A háromszög két fele egy-egy ilyen lineáris szakasz, és a négyzet átlaga nem függ attól, hogy a szakasz nő vagy csökken.
""")

C(1, "számolás", "Marosi 2016, mgP\\_1", r"""
Egy jel két, azonos $\omega$ körfrekvenciájú összetevőből áll: $x(t)=3\sin(\omega t)+4\cos(\omega t)$, voltban.
Kérdés: Mekkora a jel $\hat x$ csúcsértéke és $P$ átlagteljesítménye $1\,\Omega$-os ellenálláson?
""", r"""
Azonos frekvenciájú szinusz és koszinusz egyetlen szinusszá vonható össze:
$$a\sin\omega t+b\cos\omega t=A\sin(\omega t+\varphi)$$
Képlet: $\hat x=A=\sqrt{a^2+b^2}$, és $1\,\Omega$-on $P=\dfrac{A^2}{2}$
Behelyettesítés: $a=3\,\mathrm V$, $b=4\,\mathrm V$: $\ \hat x=\sqrt{3^2+4^2}\,\mathrm V$, $\ P=\dfrac{5^2}{2}\,\mathrm W$
Eredmény: $\hat x=5\,\mathrm V$, $\ P=12{,}5\,\mathrm W$
Miért: a $\sin$ és a $\cos$ között $90^\circ$ a fáziskülönbség, ezért a teljesítmények összeadódnak: $P=\dfrac{a^2}{2}+\dfrac{b^2}{2}=\dfrac92+\dfrac{16}2=12{,}5\,\mathrm W$. Az amplitúdók viszont nem: a csúcs nem $a+b=7\,\mathrm V$, mert a két tag nem egyszerre éri el a csúcsát.
""")

# ================================================================ 2. mintavétel
C(2, "számolás", "Moodle-vizsga 2020.06.02., Q8", r"""
Egy jel spektruma az $f_L=40\,\mathrm{kHz}$ és az $f_H=70\,\mathrm{kHz}$ közötti sávban van. Sáváteresztő mintavétellel digitalizáljuk, vagyis az aluláteresztő esethez szükséges $f_s\ge2f_H$-nál kisebb mintavételi frekvenciával.
Kérdés: Milyen tartományban választhatjuk meg az $f_s$ mintavételi frekvenciát?
""", r"""
Képlet: $\dfrac{2f_H}{k}\le f_s\le\dfrac{2f_L}{k-1}$, ahol $k$ egész, és $k\le k_{\max}=\left\lfloor\dfrac{f_H}{B}\right\rfloor$
Sávszélesség: $B=f_H-f_L=70-40=30\,\mathrm{kHz}$
Behelyettesítés: $k_{\max}=\left\lfloor\dfrac{70}{30}\right\rfloor=\lfloor2{,}33\rfloor=2$, a legkisebb $f_s$-hez $k=2$ kell
$$\frac{2f_H}{k}=\frac{2\cdot70}{2}=70\,\mathrm{kHz}\le f_s\le\frac{2f_L}{k-1}=\frac{2\cdot40}{1}=80\,\mathrm{kHz}$$
Eredmény: $70\,\mathrm{kHz}\le f_s\le80\,\mathrm{kHz}$
Miért: a mintavétel a spektrumot $f_s$-enként megismétli. Ebben a tartományban a spektrumképek nem fedik át egymást. Aluláteresztő módszerrel $f_s\ge2f_H=2\cdot70=140\,\mathrm{kHz}$ kellene.
""")

nb1 = (64 - 1.76) / 6.02
C(2, "számolás", "Moodle-vizsga 2020.06.02., Q8 c)", r"""
Egy $40\ldots70\,\mathrm{kHz}$-es sávú, $C=\sqrt2$ csúcstényezőjű jelet egyenletes kvantálóval digitalizálunk. A kvantálási jel-zaj viszony legalább $\mathrm{SNR}=64\,\mathrm{dB}$ legyen. A jelet sávszűrők nélkül, aluláteresztő szűrőkkel állítjuk vissza.
Előző részből: átlapolódásmentes az $f_s\ge140\,\mathrm{kHz}$ (aluláteresztő szűrőkkel) vagy a $70\le f_s\le80\,\mathrm{kHz}$ (sávszűrőkkel) mintavételi frekvencia.
Kérdés: Legalább hány bites ($n$) mintákra van szükség?
""", r"""
Képlet: $\mathrm{SNR}=10\lg\dfrac{3}{C^2}+10\lg\dfrac{f_s}{2B_z}+20n\lg2$ dB, $B_z$: a visszaállító szűrő sávszélessége
Aluláteresztővel: $f_s=2f_H=2\cdot70=140\,\mathrm{kHz}$, a szűrő $0\ldots70\,\mathrm{kHz}$-ig enged át zajt, tehát $B_z=70\,\mathrm{kHz}$.
Behelyettesítés: $10\lg\dfrac{3}{C^2}=10\lg\dfrac{3}{(\sqrt2)^2}=10\lg1{,}5=1{,}76\,\mathrm{dB}$, $\ 10\lg\dfrac{f_s}{2B_z}=10\lg\dfrac{140}{2\cdot70}=10\lg1=0$, $\ 20\lg2=6{,}02\,\mathrm{dB}$
$$\mathrm{SNR}=6{,}02\,n+1{,}76\ \mathrm{dB}\ge64\ \mathrm{dB}$$
Rendezve: $n\ge\dfrac{\mathrm{SNR}-1{,}76}{6{,}02}=\dfrac{64-1{,}76}{6{,}02}=<<n(nb1)>>$, felfelé kerekítve
Eredmény: $n=11\ \text{bit}$
Csapda: $B_z$ itt nem a jel $30\,\mathrm{kHz}$-es sávja. Sávszűrővel ($B_z=30\,\mathrm{kHz}$, $f_s=80\,\mathrm{kHz}$) $10\lg\dfrac{80}{2\cdot30}=<<n(10*log10(80/60),2)>>\,\mathrm{dB}$ nyereség lenne, de az is $n=11$-et ad.
""")

nb2 = 70 / 6.02
C(2, "számolás", "elővizsga 2014.12.15., 4.", r"""
Egy háromszögjel ($C=\sqrt3$) a $60\ldots108\,\mathrm{kHz}$-es sávban van, egyenletes kvantálóval digitalizáljuk. A kvantálási jel-zaj viszony legalább $\mathrm{SNR}=70\,\mathrm{dB}$ legyen.
Előző részből: átlapolódásmentes az $f_s\ge216\,\mathrm{kHz}$ vagy a $108\le f_s\le120\,\mathrm{kHz}$ mintavételi frekvencia. Válasszuk az $f_s=216\,\mathrm{kHz}$-et $108\,\mathrm{kHz}$-es aluláteresztő visszaállító szűrővel.
Kérdés: Legalább hány bites ($n$) mintákra van szükség?
""", r"""
Képlet: $\mathrm{SNR}=10\lg\dfrac{3}{C^2}+10\lg\dfrac{f_s}{2B_z}+6{,}02\,n\ \ \mathrm{dB}$, ahol $B_z$ a visszaállító szűrő sávszélessége
Behelyettesítés: $10\lg\dfrac{3}{C^2}=10\lg\dfrac{3}{(\sqrt3)^2}=10\lg1=0$, $\ 10\lg\dfrac{f_s}{2B_z}=10\lg\dfrac{216}{2\cdot108}=10\lg1=0$
Rendezve: $6{,}02\,n\ge70\ \Rightarrow\ n\ge\dfrac{70}{6{,}02}$
Számolva: $n\ge <<n(nb2)>>$, felfelé kerekítve
Eredmény: $n=12\ \text{bit}$
Összevetés: $f_s=112\,\mathrm{kHz}$ és $60\ldots108\,\mathrm{kHz}$-es sávszűrő ($B_z=48\,\mathrm{kHz}$) esetén $10\lg\dfrac{112}{2\cdot48}=<<n(10*log10(112/96),2)>>\,\mathrm{dB}$, $\ n\ge\dfrac{70-<<n(10*log10(112/96),2)>>}{6{,}02}=<<n((70-10*log10(112/96))/6.02)>>$, szintén $12$ bit.
Miért nincs $+1{,}76$: az a szinusz tagja, $10\lg\dfrac{3}{C^2}=10\lg\dfrac32=1{,}76\,\mathrm{dB}$. Háromszögnél $C^2=3$, ezért ez a tag $0$.
""")

C(2, "számolás", "vizsga 2009.12.22., 1. a)", r"""
Egy valós jel összetevői az $f_L=20\,\mathrm{kHz}$ és az $f_H=36\,\mathrm{kHz}$ közötti sávban vannak. A jelet mintavételezzük, majd a mintákból torzítás nélkül vissza akarjuk állítani.
Kérdés: Mely $f_s$ mintavételi frekvenciák alkalmasak erre?
""", r"""
Képlet: $\dfrac{2f_H}{k}\le f_s\le\dfrac{2f_L}{k-1}$, $\ k=1,2,\ldots,k_{\max}$, ahol $k_{\max}=\left\lfloor\dfrac{f_H}{B}\right\rfloor$
Sávszélesség: $B=f_H-f_L=36-20=16\,\mathrm{kHz}$
Behelyettesítés: $k_{\max}=\left\lfloor\dfrac{36}{16}\right\rfloor=\lfloor2{,}25\rfloor=2$, tehát $k=1$ vagy $2$.
Számolva: $k=2$: $\ \dfrac{2\cdot36}{2}=36\le f_s\le\dfrac{2\cdot20}{1}=40\,\mathrm{kHz}$. $\quad k=1$: $\ f_s\ge\dfrac{2\cdot36}{1}=72\,\mathrm{kHz}$.
Eredmény: $36\ldots40\,\mathrm{kHz}$ vagy $f_s\ge72\,\mathrm{kHz}$
Miért kettő: $k=1$ a szokásos aluláteresztő mintavétel, $k=2$-nél a spektrum képei a $0\ldots20\,\mathrm{kHz}$-es résbe esnek.
""")

C(2, "elmélet", "vizsga 2009.12.22., 1. d)", r"""
Egy jelet egyenletes kvantálóval digitalizálunk. A jel teljesítményét $P$-ről $P/3$-ra csökkentjük, a kvantálón nem változtatunk.
Kérdés: Hányszorosára változik a kvantálási zaj teljesítménye?
""", r"""
Képlet: $N_q=\dfrac{\Delta^2}{12}$, ahol $\Delta$ a kvantálási lépcső
A zaj csak a lépcsőtől függ, a jeltől nem. A kvantáló ugyanaz, tehát $\Delta$ sem változik.
Eredmény: a zaj változatlan ($1$-szeres).
Ami változik: $\mathrm{SNR}=P/N_q$ a harmadára csökken, a romlás $10\lg\dfrac{P}{P/3}=10\lg3=4{,}77\,\mathrm{dB}$.
Csapda: a kérdés a zajra vonatkozik, nem a jel-zaj viszonyra.
""")

C(2, "számolás", "Marosi 2016, mgP\\_2", r"""
Egy előadást $n=14$ bites mintákkal rögzítünk, majd a minták alsó $6$ bitjét elhagyjuk, így $8$ bit marad.
Kérdés: Hány dB-lel változik a kvantálási jel-zaj viszony ($\Delta\mathrm{SNR}$)?
""", r"""
Képlet: $\mathrm{SNR}=10\lg\dfrac{3}{C^2}+10\lg\dfrac{f_s}{2B}+6{,}02\,n$ dB
A jelet nem ismerjük, de nem is kell: ugyanaz a jel ($C$), ugyanaz az $f_s$ és $B$, csak $n$ változik. A különbségben ezek a tagok kiesnek:
$$\Delta\mathrm{SNR}=\mathrm{SNR}_8-\mathrm{SNR}_{14}=\Big(10\lg\tfrac{3}{C^2}+10\lg\tfrac{f_s}{2B}+6{,}02\cdot8\Big)-\Big(10\lg\tfrac{3}{C^2}+10\lg\tfrac{f_s}{2B}+6{,}02\cdot14\Big)$$
Rendezve: $\Delta\mathrm{SNR}=6{,}02\cdot(8-14)=6{,}02\cdot(-6)$
Eredmény: $\Delta\mathrm{SNR}=-<<n(6*6.02,1)>>\,\mathrm{dB}$, a jel-zaj viszony romlik
Jelentése: a lépcső $\Delta\sim2^{-n}$, ezért $\dfrac{\Delta'}{\Delta}=2^{14-8}=2^6=64$. Mivel $N_q=\Delta^2/12$, a zajteljesítmény $\dfrac{N_q'}{N_q}=\left(\dfrac{\Delta'}{\Delta}\right)^2=64^2=2^{12}=4096$-szoros (kb. $4000\times$).
""")

# ================================================================ 3. forráskódolás
L3 = 0.66 * 1 + 0.20 * 2 + 0.14 * 2
H3 = -sum(p * log2(p) for p in [0.66, 0.20, 0.14])
C(3, "kódolás", "vizsga 2014.01.14., 7. (Lali majom)", r"""
Egy állatkerti majom a látogatókat golyóval dobja meg: a férfiakat kékkel, a nőket pirossal, a gyerekeket zölddel. A látogatók $66\,\%$-a gyerek, $20\,\%$-a nő, $14\,\%$-a férfi. Minden dobás színét bináris kóddal rögzítjük.
Kérdés: Milyen Huffman-kódot kapunk, és mekkora vele az $\bar L$ átlagos kódszóhossz?
""", r"""
Huffman: mindig a két legkisebb valószínűséget vonjuk össze.
Számolva: $p_\text{nő}+p_\text{férfi}=0{,}20+0{,}14=0{,}34$, majd $0{,}34+p_\text{gyerek}=0{,}34+0{,}66=1$
Kódszavak: gyerek $\to0$, nő $\to10$, férfi $\to11$
Képlet: $\bar L=\sum_i p_i\,l_i$, ahol $l_i$ a kódszó hossza bitben
Behelyettesítés: $\bar L=0{,}66\cdot1+0{,}20\cdot2+0{,}14\cdot2=0{,}66+0{,}40+0{,}28$
Eredmény: $\bar L=<<n(L3)>>\ \text{bit/látogató}$
Miért: a leggyakoribb (gyerek) kapja a legrövidebb kódszót, így lesz az átlag a legkisebb.
""")

C(3, "számolás", "vizsga 2014.01.14., 7. b)", r"""
Az állatkerti majom naponta $N=1000$ látogatót dob meg háromféle színű golyóval, és minden dobás színét Huffman-kóddal rögzítjük.
Előző részből: a Huffman-kód átlagos kódszóhossza $\bar L=<<n(L3)>>$ bit/látogató.
Kérdés: Hány bitet kell naponta eltárolni?
""", r"""
Képlet: $\text{bitek}=N\cdot\bar L$
Behelyettesítés: $1000\cdot<<n(L3)>>$
Eredmény: $<<round(L3*1000)>>\ \text{bit/nap}$
Összevetés: egyenletes 2 bites kóddal $N\cdot2=1000\cdot2=2000$ bit lenne. Az elvi alsó határ az entrópiából jön: $N\cdot H=1000\cdot<<n(H3,3)>>\approx<<round(H3*1000)>>$ bit.
""")

C(3, "számolás", "vizsga 2014.01.14., 7. (kiegészítés)", r"""
Egy forrás három szimbólumot bocsát ki egymástól függetlenül, $p_1=0{,}66$, $p_2=0{,}20$ és $p_3=0{,}14$ valószínűséggel.
Kérdés: Mekkora a forrás $H$ entrópiája?
""", r"""
Képlet: $H=-\sum_i p_i\log_2 p_i$ [bit/szimbólum]
Behelyettesítés: $p_1=0{,}66$, $p_2=0{,}2$, $p_3=0{,}14$
$$H=-\left(0{,}66\log_2 0{,}66+0{,}2\log_2 0{,}2+0{,}14\log_2 0{,}14\right)$$
Számolva: $<<n(-0.66*log2(0.66),3)>>+<<n(-0.2*log2(0.2),3)>>+<<n(-0.14*log2(0.14),3)>>$
Eredmény: $H=<<n(H3,3)>>\ \text{bit/szimbólum}$
Jelentése: ennél rövidebb átlagos kódszóhossz semmilyen kóddal nem érhető el. A Huffman-kód $<<n(L3)>>$ bitje ehhez közel van.
""")

kr = 2 * 2**-2 + 3 * 2**-3 + 4 * 2**-4
C(3, "kódolás", "elővizsga 2014.12.15., 10. = Moodle 2020.06.02., Q1", r"""
Egy bináris kód kilenc kódszavának hossza bitben: $l_i=2,2,3,3,3,4,4,4,4$.
Kérdés: Készíthető-e ilyen kódszóhosszakkal egyértelműen megfejthető kód?
""", r"""
Képlet: Kraft-McMillan-egyenlőtlenség, $\displaystyle\sum_i 2^{-l_i}\le1$, ahol $l_i$ a kódszavak hossza
Behelyettesítés: két $2$, három $3$ és négy $4$ hosszú kódszó: $2\cdot2^{-2}+3\cdot2^{-3}+4\cdot2^{-4}$
Számolva: $2\cdot\tfrac14+3\cdot\tfrac18+4\cdot\tfrac1{16}=0{,}5+0{,}375+0{,}25=<<n(kr,3)>>$
Eredmény: $<<n(kr,3)>>>1$, tehát nem készíthető.
Miért: a rövid kódszavak elfogyasztják a kódfát. Ha az összeg $1$ fölött van, a kódfában nincs elég hely, két kódszó ütközne.
Összevetés: a $2,2,3,3,3,5,5,5,5$ hosszakra $2\cdot\tfrac14+3\cdot\tfrac18+4\cdot\tfrac1{32}=0{,}5+0{,}375+0{,}125=1$, azzal lehet.
""")

Lp = 0.81 + 0.18 + 0.27 + 0.03
C(3, "kódolás", "vizsga 2016.06.07., 2.", r"""
Egy bináris forrás egymástól független szimbólumokat ad: $a$-t $p(a)=0{,}9$, $b$-t $p(b)=0{,}1$ valószínűséggel. A szimbólumokat nem egyesével, hanem párosával kódoljuk Huffman-kóddal.
Kérdés: Mekkora így az $\bar L$ átlagos kódszóhossz egy szimbólumra vetítve?
""", r"""
Képlet: független szimbólumoknál a pár valószínűsége a szorzat, $p(xy)=p(x)\,p(y)$
Párok: $p(aa)=0{,}9^2=0{,}81$, $\ p(ab)=p(ba)=0{,}9\cdot0{,}1=0{,}09$, $\ p(bb)=0{,}1^2=0{,}01$
Huffman: $aa\to0$, $ab\to10$, $ba\to110$, $bb\to111$
Képlet: $\bar L_\text{pár}=\sum_i p_i\,l_i$, egy szimbólumra $\bar L=\dfrac{\bar L_\text{pár}}{2}$
Behelyettesítés: $\bar L_\text{pár}=0{,}81\cdot1+0{,}09\cdot2+0{,}09\cdot3+0{,}01\cdot3=<<n(Lp)>>$
Eredmény: $\bar L=\dfrac{\bar L_\text{pár}}{2}=\dfrac{<<n(Lp,2)>>}{2}=<<n(Lp/2,3)>>\ \text{bit/szimbólum}$
Miért párok: egyesével minden kódszó legalább 1 bit, így $\bar L\ge1$. Párokkal 1 alá lehet menni. Alsó határ: $H=-\left(0{,}9\log_20{,}9+0{,}1\log_20{,}1\right)=<<n(-(0.9*log2(0.9)+0.1*log2(0.1)),3)>>$ bit.
""")

# ================================================================ 4. hibavédő kódolás
C(4, "kódolás", "Moodle 2020.05.26., Q3 = vizsga 2014.01.07., 1.", r"""
Egy bináris lineáris blokk-kód a kétbites üzenetekhez ezeket a kódszavakat rendeli: $00\to00000$, $01\to01110$, $10\to10101$, $11\to11011$.
Kérdés: Mi a kód $G$ generátormátrixa?
""", r"""
$G$ sorai az egységüzenetekhez ($10$ és $01$) tartozó kódszavak.
$$G=\begin{bmatrix}1&0&1&0&1\\0&1&1&1&0\end{bmatrix}=[\,I\mid B\,]$$
Eredmény: $I=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ az üzenetbitekhez, $B=\begin{bmatrix}1&0&1\\1&1&0\end{bmatrix}$ a paritásbitekhez tartozó rész.
Ellenőrzés: $11\to10101\oplus01110=11011$ ✓. Lineáris kódnál két kódszó összege is kódszó.
""")

C(4, "kódolás", "Moodle 2020.05.26., Q3 b)", r"""
Egy bináris lineáris blokk-kód a kétbites üzenetekhez ezeket a kódszavakat rendeli: $00\to00000$, $01\to01110$, $10\to10101$, $11\to11011$.
Előző részből: $G=[\,I\mid B\,]$, ahol $B=\begin{bmatrix}1&0&1\\1&1&0\end{bmatrix}$.
Kérdés: Mi a szindróma kiszámításához használt $H^\mathrm T$ mátrix?
""", r"""
Képlet: $G=[\,I\mid B\,]\ \Rightarrow\ H^\mathrm T=\begin{bmatrix}B\\I\end{bmatrix}$, vagyis $B$ alá egységmátrix kerül.
$$H^\mathrm T=\begin{bmatrix}1&0&1\\1&1&0\\1&0&0\\0&1&0\\0&0&1\end{bmatrix}$$
Eredmény: $n=5$ sor (a kódszó hossza), és $n-k=5-2=3$ oszlop (a paritásbitek száma).
Miért így: minden kódszóra $c\cdot H^\mathrm T=0$ kell, $[\,I\mid B\,]$ alakú $G$-nél ez éppen $B\oplus B=0$.
""")

C(4, "kódolás", "Moodle 2020.05.26., Q3 b)", r"""
Egy bináris lineáris kód kódszavai $n=5$ bitesek, az üzenetek $k=2$ bitesek. A vevő a $v=01010$ szót kapja. Feltesszük, hogy legfeljebb egy bit hibás.
Előző részből: $H^\mathrm T$ sorai felülről lefelé $101,\ 110,\ 100,\ 010,\ 001$.
Kérdés: Mekkora az $s$ szindróma, és melyik kódszót küldték?
""", r"""
Képlet: $s=v\cdot H^\mathrm T$, vagyis $H^\mathrm T$ azon sorainak XOR-ja, ahol $v$-ben $1$ áll
Behelyettesítés: $v=01010$: a 2. és a 4. bit $1$
Számolva: $s=110\oplus010=100$, ez $H^\mathrm T$ 3. sora, tehát az $e$ hibavektor $00100$
Eredmény: $c=v\oplus e=01010\oplus00100=01110$, az üzenet $u=01$
Miért: egyetlen hibánál a szindróma éppen a hibás helyhez tartozó $H^\mathrm T$-sor.
""")

C(4, "kódolás", "Moodle 2020.05.26., Q3 c)", r"""
Egy bináris lineáris blokk-kód négy kódszava: $00000$, $01110$, $10101$, $11011$.
Kérdés: Mekkora a kód $d_{\min}$ kódtávolsága, és hány hibát tud biztosan jelezni, illetve javítani?
""", r"""
Lineáris kódnál $d_{\min}$ a legkisebb súlyú nem nulla kódszó súlya (az $1$-esek száma).
Számolva: $01110\to3$, $\ 10101\to3$, $\ 11011\to4$, tehát $d_{\min}=3$
Képlet: jelezhető $d_{\min}-1$, javítható $\left\lfloor\dfrac{d_{\min}-1}{2}\right\rfloor$ hiba
Behelyettesítés: jelezhető $3-1$, javítható $\left\lfloor\dfrac{3-1}{2}\right\rfloor$
Eredmény: $2$ hiba jelezhető, $1$ hiba javítható.
Miért: 2 hiba még nem visz át másik kódszóba (ahhoz 3 kell). Javítani akkor lehet, ha a vett szó az eredetihez van a legközelebb.
""")

C(4, "kódolás", "vizsga 2016.01.12., 1. a)", r"""
Egy $(7,4)$ paraméterű bináris kód ($7$ bites kódszavak, $4$ bites üzenetek) generátormátrixa:
$$G=\begin{bmatrix}1&0&0&0&1&1&0\\0&1&0&0&1&0&1\\0&0&1&0&0&1&1\\0&0&0&1&1&1&1\end{bmatrix}$$
Kérdés: Mi a kód $H^\mathrm T$ mátrixa?
""", r"""
$G=[\,I\mid B\,]$: az első 4 oszlop egységmátrix, a maradék 3 oszlop a $B$.
Képlet: $H^\mathrm T=\begin{bmatrix}B\\I\end{bmatrix}$
Eredmény: $H^\mathrm T$ sorai: $110,\ 101,\ 011,\ 111,\ 100,\ 010,\ 001$ ($7\times3$)
Ellenőrzés: $G$ első sora $1000110$, a szindrómája $110\oplus110=000$ ✓.
Miért jó kód: $H^\mathrm T$ minden sora különböző és nem nulla, ezért minden egyes hiba felismerhető és javítható.
""")

C(4, "kódolás", "vizsga 2016.01.12., 1. b)", r"""
Egy $(7,4)$ paraméterű bináris kód vevője a $v=0000111$ szót kapja. Feltesszük, hogy legfeljebb egy bit hibás.
Előző részből: $H^\mathrm T$ sorai felülről lefelé $110,\ 101,\ 011,\ 111,\ 100,\ 010,\ 001$.
Kérdés: Mekkora az $s$ szindróma, és mi a javított kódszó?
""", r"""
Képlet: $s=v\cdot H^\mathrm T$
Behelyettesítés: $v=0000111$, az 5., 6. és 7. bit $1$
Számolva: $s=100\oplus010\oplus001=111$, ez $H^\mathrm T$ 4. sora, tehát a 4. bit hibás
Eredmény: $c=0000111\oplus0001000=0001111$, az üzenet $u=0001$
Miért az első 4 bit az üzenet: a kód szisztematikus, $c=[\,u\mid u\,B\,]$.
""")

C(4, "kódolás", "vizsga 2016.01.12., 1. c), d)", r"""
Egy bináris lineáris kód $G$ generátormátrixa $4\times7$-es, a kód kódtávolsága $d_{\min}=3$.
Kérdés: Hány bites üzenetekhez készült a kód, és miért perfekt?
""", r"""
$G$-nek $k=4$ sora van, $c=u\cdot G$, ezért az üzenet $4$ bites. A kódszavak száma $2^k=2^4=16$.
Képlet: Hamming-korlát 1 hiba javítására: $1+n\le2^{\,n-k}$
Behelyettesítés: $n=7$, $k=4$: $\ 1+n=1+7=8$, $\ 2^{n-k}=2^{7-4}=2^3=8$
Eredmény: $8\le8$, egyenlőség, tehát a kód perfekt.
Jelentése: a $2^{n-k}=8$ szindróma ($000$ és a 7 egyes hiba) pontosan elfogy, egy sem marad kihasználatlanul.
""")

C(4, "kódolás", "vizsga 2016.01.05., 4.", r"""
Szisztematikus bináris lineáris kódot tervezünk $k=2$ bites üzenetekhez. A kód minden legfeljebb kétbites hibát biztosan jelezzen.
Kérdés: Legalább milyen hosszú ($n$) kódszavakra van szükség?
""", r"""
Jelölés: $n$ a kódszóhossz (ezt keressük), $k=2$ az üzenetbitek száma.
Képlet: $t$ hiba jelzéséhez $d_{\min}\ge t+1$ kell
Behelyettesítés: $d_{\min}\ge2+1=3$, ez $t_\text{jav}=\lfloor(d_{\min}-1)/2\rfloor=\lfloor(3-1)/2\rfloor=1$ hiba javítását is jelenti.
Képlet: Singleton-korlát: $d_{\min}\le n-k+1$
Rendezve: $n\ge d_{\min}+k-1=3+2-1=4$. Ez csak alsó korlát: $n<4$ biztosan kevés, de az $n=4$ még nem biztos, hogy elég.
Képlet: Hamming-korlát 1 hiba javítására: $1+n\le2^{\,n-k}$, mert a $2^{n-k}$ szindróma kell a „nincs hiba” és az $n$ egybites hiba megkülönböztetésére. Ha nem teljesül, ilyen kód nincs.
Számolva: $n=4$: $\ 1+n=1+4=5\le2^{n-k}=2^{4-2}=4$ ✗. $\quad n=5$: $\ 1+5=6\le2^{5-2}=8$ ✓
Eredmény: $n=5$
Ellenőrzés: $n=5$ el is érhető, például $G=\begin{bmatrix}1&0&1&1&1\\0&1&0&1&1\end{bmatrix}$, kódszavai $10111$, $01011$, $11100$, súlyuk $4$, $3$, $3$, tehát $d_{\min}=3$ ✓.
""")

# ================================================================ 5. rádió
lam5 = 3e8 / 1.5e9; r5 = 2e7
a05 = 20 * log10(4 * pi * r5 / lam5)
PT5 = 10 * log10(25); PR5 = PT5 + 13 + 3 - a05
C(5, "számolás", "5-ösöm, GPS-összeköttetés", r"""
Egy GPS-műhold és a földi vevő távolsága $r=20\,000\,\mathrm{km}$, a vivőfrekvencia $f=1500\,\mathrm{MHz}$.
Kérdés: Mekkora a szakasz $a_0$ szabadtéri csillapítása?
""", r"""
Képlet: $a_0=20\lg\dfrac{4\pi r}{\lambda}\ \mathrm{dB}$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{1{,}5\cdot10^9\,\mathrm{Hz}}=0{,}2\,\mathrm m$ ($c$: H, fejből)
Behelyettesítés: $\dfrac{4\pi r}{\lambda}=\dfrac{4\pi\cdot2\cdot10^7}{0{,}2}=<<n(4*pi*r5/lam5/1e9,3)>>\cdot10^9$
Számolva: $a_0=20\lg\left(<<n(4*pi*r5/lam5/1e9,3)>>\cdot10^9\right)$
Eredmény: $a_0=<<n(a05,1)>>\,\mathrm{dB}$
Miért nő $a_0$ a vivőfrekvenciával: $\lambda=c/f$ beírásával $a_0=20\lg\dfrac{4\pi r f}{c}$, tehát $f$ a számlálóban van. Kétszeres $f$-nél $a_0$ ennyivel nő: $20\lg2=6{,}02\,\mathrm{dB}$.
Ok: $a_0$ két izotróp antenna ($G=1$) között értendő. A vevőantenna hatásos felülete $A_h=\dfrac{G\lambda^2}{4\pi}=\dfrac{\lambda^2}{4\pi}$, nagyobb $f$ mellett kisebb $\lambda$, kisebb $A_h$, így kevesebb teljesítményt fog fel.
""")

C(5, "számolás", "5-ösöm, GPS-összeköttetés", r"""
Egy GPS-műhold adóteljesítménye $P_T=25\,\mathrm W$, az adóantenna nyeresége $G_T=13\,\mathrm{dB}$. A földi vevő antennanyeresége $G_R=3\,\mathrm{dB}$, a távolság $r=20\,000\,\mathrm{km}$, a frekvencia $f=1500\,\mathrm{MHz}$.
Előző részből: a szabadtéri csillapítás $a_0=<<n(a05,1)>>\,\mathrm{dB}$.
Kérdés: Mekkora $P_R$ teljesítmény jut a vevő bemenetére?
""", r"""
Képlet: $P_R=P_T+G_T+G_R-a_0$ (minden tag dB-ben)
Átváltás: $P_{T,\mathrm{dBW}}=10\lg\dfrac{P_T}{1\,\mathrm W}=10\lg25=<<n(PT5,1)>>\,\mathrm{dBW}$
Behelyettesítés: $P_R=<<n(PT5,1)>>+13+3-<<n(a05,1)>>$
Számolva: $P_R=<<n(PR5,1)>>\,\mathrm{dBW}$
Visszaváltás: $P_R=10^{P_{R,\mathrm{dBW}}/10}\,\mathrm W=10^{<<n(PR5/10,2)>>}\,\mathrm W$
Eredmény: $P_R=<<n(PR5,1)>>\,\mathrm{dBW}\approx<<n(10**(PR5/10)*1e16,1)>>\cdot10^{-16}\,\mathrm W$
Miért szabad összeadni: dB-ben a szorzás összeadás. A nyereség szoroz, a csillapítás oszt.
""")

C(5, "számolás", "5-ösöm, GPS-összeköttetés a)", r"""
Egy GPS-vevő érzékenysége $P_{\min}=-160\,\mathrm{dBW}$, ennél gyengébb jelet már nem tud venni.
Előző részből: szabad térben a vett teljesítmény $P_R=<<n(PR5,1)>>\,\mathrm{dBW}$.
Kérdés: Mekkora járulékos csillapítást (például lombozatét vagy esőét) visel még el az összeköttetés?
""", r"""
Képlet: tartalék $=P_R-P_{\min}$ (dB-ben)
Behelyettesítés: $<<n(PR5,1)>>\,\mathrm{dBW}-(-160\,\mathrm{dBW})$
Eredmény: $\approx<<n(PR5+160,0)>>\,\mathrm{dB}$
Jelentése: ennyivel csökkenhet még a jel (lombozat, eső), mielőtt a vevő elveszti.
Miért nem nagyobb a műhold antennanyeresége: a keskeny nyaláb nem világítaná meg a műholdról látható teljes Földet.
""")

Ah5 = 3 * 500**2 / (4 * pi)
C(5, "számolás", "vizsga 2013.06.11., 2. a)", r"""
Egy sík talaj felett álló, rövid, függőleges botantenna nyeresége $G=3$ ($4{,}77\,\mathrm{dB}$), az üzemi frekvencia $f=600\,\mathrm{kHz}$. Számoljunk $4\pi\approx12{,}5$-del.
Kérdés: Mekkora az antenna $A_h$ hatásos felülete?
""", r"""
Képlet: $A_h=\dfrac{G\lambda^2}{4\pi}$
A nyereség decibelben (csak a kérdésben szereplő érték eredete):
$$G_\mathrm{dB}=10\lg G=10\lg3=10\cdot0{,}477\approx4{,}77\,\mathrm{dB}$$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{6\cdot10^5\,\mathrm{Hz}}=500\,\mathrm m$ ($c$: H)
Behelyettesítés: $A_h=\dfrac{3\cdot500^2}{12{,}5}$
Eredmény: $A_h\approx60\,000\,\mathrm m^2$ (pontos $4\pi$-vel $A_h=\dfrac{3\cdot500^2}{4\pi}=<<round(Ah5)>>\,\mathrm m^2$)
Miért ekkora: a hatásos felület a hullámhossz négyzetével nő, nem a bot fizikai méretével.
""")

C(5, "számolás", "vizsga 2014.12.22., 1.", r"""
Egy antenna nyeresége $G=4\pi$ (kb. $11\,\mathrm{dB}$), az üzemi frekvencia $f=30\,\mathrm{MHz}$.
Kérdés: Mekkora az antenna $A_h$ hatásos felülete?
""", r"""
Képlet: $A_h=\dfrac{G\lambda^2}{4\pi}$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{3\cdot10^7\,\mathrm{Hz}}=10\,\mathrm m$ ($c$: H)
Behelyettesítés: $A_h=\dfrac{4\pi\cdot10^2}{4\pi}=10^2$
Eredmény: $A_h=100\,\mathrm m^2$
Tipp: ha $G=4\pi$, a hatásos felület mindig $\lambda^2$. A nyereség decibelben $G_\mathrm{dB}=10\lg(4\pi)=10\lg12{,}57\approx11\,\mathrm{dB}$.
""")

# ================================================================ 6. kétutas
C(6, "számolás", "Moodle 2020.05.26., Q1 a)", r"""
Kétutas terjedésnél az adó- és a vevőantenna is $h_T=h_R=10\,\mathrm m$ magasan van, a távolságuk $r=10\,\mathrm{km}$, a frekvencia $f=300\,\mathrm{MHz}$. Az adóantenna nyeresége $G_T=5\,\mathrm{dB}$, a vevőé $G_R=3\,\mathrm{dB}$. A vevő az interferenciazónán túl van.
Kérdés: Mekkora a szakasz $a$ csillapítása?
""", r"""
Képlet: $a=20\lg\dfrac{r^2}{h_Th_R}-G_T-G_R$ (dB)
Behelyettesítés: $20\lg\dfrac{r^2}{h_Th_R}=20\lg\dfrac{(10^4\,\mathrm m)^2}{10\,\mathrm m\cdot10\,\mathrm m}=20\lg\dfrac{10^8}{10^2}=20\lg10^6=120\,\mathrm{dB}$
Eredmény: $a=120-G_T-G_R=120-5-3=112\,\mathrm{dB}$
Fontos: ebben a zónában a csillapítás nem függ a frekvenciától, a $300\,\mathrm{MHz}$ nem kell. Viszont $20\lg r^2=40\lg r$, tehát tízszeres távolságnál $40\,\mathrm{dB}$-lel nő, nem $20$-szal, mint szabad térben.
""")

C(6, "számolás", "Moodle 2020.05.26., Q1 b)", r"""
Kétutas terjedésnél a vevőhöz a direkt hullám és a talajról visszavert hullám érkezik. A talaj reflexiós tényezője $\Gamma=-0{,}8$.
Kérdés: Mekkora a legnagyobb és a legkisebb mérhető térerősség aránya, $E_{\max}/E_{\min}$?
""", r"""
A vevőhöz a direkt ($1$) és a visszavert ($|\Gamma|$) hullám érkezik. Maximum: azonos fázisban, minimum: ellenfázisban.
Képlet: $\dfrac{E_{\max}}{E_{\min}}=\dfrac{1+|\Gamma|}{1-|\Gamma|}$
Behelyettesítés: $\dfrac{1+0{,}8}{1-0{,}8}=\dfrac{1{,}8}{0{,}2}$
Eredmény: $E_{\max}/E_{\min}=9$
Teljesítményben: $\dfrac{P_{\max}}{P_{\min}}=\left(\dfrac{E_{\max}}{E_{\min}}\right)^2=9^2=81$, dB-ben $10\lg\dfrac{P_{\max}}{P_{\min}}=10\lg81=<<n(10*log10(81),1)>>\,\mathrm{dB}$.
$\Gamma=-1$ esetén a minimumban teljes kioltás van, az arány végtelen.
""")

lam6 = 3e8 / 88.3e6; hat6 = 4 * 40 * 1 / lam6
C(6, "számolás", "vizsga 2022.05.24., 5. b)", r"""
Mezőkovácsházán (sík vidék) a rádióadó $96\,\mathrm m$-rel a tengerszint felett üzemel, maga az adótorony $40\,\mathrm m$ magas. A vivőfrekvencia $f=88{,}3\,\mathrm{MHz}$. A vevőkészülék $r=650\,\mathrm m$-re van, egy $1\,\mathrm m$ magas asztalon.
Kérdés: Túl van-e a vevő a kétutas terjedés interferenciazónáján?
""", r"""
Jelölés: $h_T$ és $h_R$ az adó- és a vevőantenna magassága a visszaverő talaj felett, mert a második sugár a talajról verődik vissza.
Adat: $h_T=40\,\mathrm m$ (a torony), $h_R=1\,\mathrm m$ (a vevő antennája az asztal magasságában van, H: feltevés).
Miért nem kell a $96\,\mathrm m$: ez a helyszín tengerszint feletti magassága. Sík vidéken a vevő alatti talaj is ennyi, a talaj feletti magasságokban ez nem szerepel.
Képlet: a zóna határa (a legtávolabbi maximum): $r_h=\dfrac{4h_Th_R}{\lambda}$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{88{,}3\cdot10^6\,\mathrm{Hz}}=3{,}40\,\mathrm m$ ($c$: H)
Behelyettesítés: $r_h=\dfrac{4\cdot40\cdot1}{3{,}40}$
Eredmény: $r_h\approx47{,}1\,\mathrm m\ll650\,\mathrm m$, a vevő túl van rajta.
Csapda: a $96\,\mathrm m$ nem $h_R$. A 2020-as változatban ($83{,}3\,\mathrm{MHz}$, $\lambda=3{,}60\,\mathrm m$) egy hallgató $r_h=\dfrac{4\cdot40\cdot96}{3{,}60}\approx4{,}3\,\mathrm{km}$-t kapott, a javító elszámoltnak jelölte.
""")

hr6 = 840 * (1 / 3) / (4 * (100 / 3))
C(6, "számolás", "elővizsga 2009.12.15., 3. a)", r"""
Egy GSM-bázisállomás $f=900\,\mathrm{MHz}$-en ad, az antennája $h_T=33\tfrac13\,\mathrm m$ magasan van, a talaj reflexiós tényezője $\Gamma=-1$. A toronyhoz egy kereszteződésből $3\,\mathrm{km}$ hosszú, egyenes bekötőút vezet. Két szerelő méri a térerősséget, egyikük kb. $150$, a másik kb. $210\,\mathrm{cm}$ magas, és a mérőantennát a saját magasságukban tartják. A kereszteződéstől a torony felé haladva az első térerősség-maximumot $2160\,\mathrm m$-nél találták.
Kérdés: Melyik szerelő mért, vagyis mekkora volt a vevőantenna $h_R$ magassága?
""", r"""
Távolság a toronytól: $r=3000\,\mathrm m-2160\,\mathrm m=840\,\mathrm m$. Kívülről nézve ez az első, vagyis a toronytól legtávolabbi maximum.
Képlet: $r=\dfrac{4h_Th_R}{\lambda}$
Rendezve: $h_R=\dfrac{r\lambda}{4h_T}$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{9\cdot10^8\,\mathrm{Hz}}=\dfrac13\,\mathrm m$ ($c$: H)
Behelyettesítés: $h_R=\dfrac{840\cdot\frac13}{4\cdot33\frac13}=\dfrac{280}{133{,}3}$
Eredmény: $h_R=<<n(hr6,1)>>\,\mathrm m$, tehát a $210\,\mathrm{cm}$-es szerelő mért.
""")

C(6, "számolás", "Marosi 2016, mgP\\_4 a)", r"""
Kétutas terjedésnél a talaj reflexiós tényezője $\Gamma=-1$. A frekvencia $f=450\,\mathrm{MHz}$, az adóantenna $h_T=50\,\mathrm m$, a vevőantenna $h_R=1{,}5\,\mathrm m$ magasan van.
Kérdés: Milyen $r$ távolságra van a toronytól a legtávolabbi térerősség-minimum?
""", r"""
Képlet: útkülönbség $\Delta r\approx\dfrac{2h_Th_R}{r}$. A $\Gamma=-1$ miatt a visszavert hullám eleve ellenfázisú, ezért minimum ott van, ahol $\Delta r=\lambda$.
Rendezve: $\dfrac{2h_Th_R}{r}=\lambda\ \Rightarrow\ r=\dfrac{2h_Th_R}{\lambda}$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{4{,}5\cdot10^8\,\mathrm{Hz}}=\dfrac23\,\mathrm m$ ($c$: H)
Behelyettesítés: $r=\dfrac{2\cdot50\cdot1{,}5}{2/3}$
Eredmény: $r=225\,\mathrm m$
Összevetés: a legtávolabbi maximum $r=\dfrac{4h_Th_R}{\lambda}=2\cdot225=450\,\mathrm m$-nél van (ott $\Delta r=\lambda/2$).
""")

C(6, "számolás", "Marosi 2016, mgP\\_4 d)", r"""
Kétutas terjedésnél a talaj reflexiós tényezője $\Gamma=-0{,}9$.
Kérdés: Mekkora a vett teljesítmény legnagyobb és legkisebb értékének aránya, $P_{\max}/P_{\min}$?
""", r"""
Képlet: térerősségben $\dfrac{E_{\max}}{E_{\min}}=\dfrac{1+|\Gamma|}{1-|\Gamma|}$
Behelyettesítés: $\dfrac{1+0{,}9}{1-0{,}9}=\dfrac{1{,}9}{0{,}1}=19$
A teljesítmény a térerősség négyzetével arányos: $P\sim E^2$, ezért $\dfrac{P_{\max}}{P_{\min}}=\left(\dfrac{E_{\max}}{E_{\min}}\right)^2$.
Eredmény: $P_{\max}/P_{\min}=19^2=361$, dB-ben $10\lg\dfrac{P_{\max}}{P_{\min}}=10\lg361=<<n(10*log10(361),1)>>\,\mathrm{dB}$
Csapda: a teljesítményarány a térerősségarány négyzete.
""")

# ================================================================ 7. analóg moduláció
C(7, "számolás", "elővizsga 2014.12.15., 2.", r"""
Egy AM-DSB adó vivőfrekvenciája $f_v=100\,\mathrm{kHz}$, a moduláló jel $f_m=20\,\mathrm{kHz}$-es szinusz, a modulációs mélység $m=50\,\%$. A modulált jel csúcsértéke $\hat x=3\,\mathrm V$.
Kérdés: Mekkora az $U_v$ vivőamplitúdó?
""", r"""
Képlet: $\hat x=U_v+A$ és $m=A/U_v$ ($A$ a moduláló amplitúdó)
Rendezve: $\hat x=U_v+m\,U_v=U_v(1+m)\ \Rightarrow\ U_v=\dfrac{\hat x}{1+m}$
Behelyettesítés: $U_v=\dfrac{3\,\mathrm V}{1+0{,}5}=\dfrac{3}{1{,}5}$
Eredmény: $U_v=2\,\mathrm V$, és a moduláló amplitúdó $A=m\,U_v=0{,}5\cdot2=1\,\mathrm V$
$$s(t)=(U_v+A\cos2\pi f_mt)\cos2\pi f_vt=(2+\cos2\pi\cdot20t)\cdot\cos2\pi\cdot100t\quad[\mathrm V,\ t\ \mathrm{ms}\text{-ban}]$$
""")

C(7, "számolás", "elővizsga 2014.12.15., 2. b)", r"""
Egy AM-DSB jel vivőfrekvenciája $f_v=100\,\mathrm{kHz}$, a moduláló jel $f_m=20\,\mathrm{kHz}$-es szinusz, a modulációs mélység $m=0{,}5$.
Előző részből: a vivőamplitúdó $U_v=2\,\mathrm V$, a moduláló amplitúdó $A=1\,\mathrm V$.
Kérdés: Milyen frekvenciájú összetevők vannak a jel spektrumában, és mekkora az amplitúdójuk?
""", r"""
Képlet: a szorzat felbontásával
$$(U_v+A\cos\omega_mt)\cos\omega_vt=U_v\cos\omega_vt+\tfrac A2\cos(\omega_v-\omega_m)t+\tfrac A2\cos(\omega_v+\omega_m)t$$
Vivő: $f_v=100\,\mathrm{kHz}$, amplitúdója $U_v=2\,\mathrm V$
Oldalsávok: $f_v\mp f_m=100\mp20=80$ és $120\,\mathrm{kHz}$, amplitúdójuk $\dfrac A2=\dfrac{1\,\mathrm V}{2}=0{,}5\,\mathrm V$
Eredmény: $100\,\mathrm{kHz}$: $2\,\mathrm V$ (vivő), $\ 80$ és $120\,\mathrm{kHz}$: $0{,}5\,\mathrm V$ (oldalsávok)
Miért $A/2$: a $\cos\cdot\cos$ szorzat két, fele akkora tagra bomlik. Egy oldalsáv $\dfrac{m\,U_v}{2}=\dfrac{0{,}5\cdot2}{2}=0{,}5\,\mathrm V$.
""")

C(7, "számolás", "elővizsga 2014.12.15., 2. c)", r"""
Egy AM-DSB jel spektruma három szinuszos összetevőből áll: $100\,\mathrm{kHz}$-en $2\,\mathrm V$, $80\,\mathrm{kHz}$-en és $120\,\mathrm{kHz}$-en egyaránt $0{,}5\,\mathrm V$ amplitúdóval.
Kérdés: Mekkora a jel $P$ átlagteljesítménye $1\,\Omega$-on?
""", r"""
Képlet: különböző frekvenciájú összetevőknél $P=\sum_i A_i^2/2$
Behelyettesítés: $P=\dfrac{2^2}2+\dfrac{0{,}5^2}2+\dfrac{0{,}5^2}2=2+0{,}125+0{,}125$
Eredmény: $P=2{,}25\,\mathrm W$
Javítói tanulság (2020.05.26., Q4): „minden komponensé számít”. Aki csak a vivőt számolta, nem kapott pontot.
""")

C(7, "számolás", "vizsga 2016.06.07., 1.", r"""
Egy AM-DSB jelet szinuszos moduláló jel modulál, a modulációs mélység $m=0{,}5$.
Kérdés: A teljes teljesítmény hányad része jut a két oldalsávra ($P_\text{oldalsáv}/P_\text{össz}$)?
""", r"""
Vivő: $P_v=\dfrac{U_v^2}{2}$. Két oldalsáv: $P_\text{oldalsáv}=2\cdot\dfrac{(mU_v/2)^2}{2}=\dfrac{m^2U_v^2}{4}$.
Képlet: $\dfrac{P_\text{oldalsáv}}{P_\text{össz}}=\dfrac{m^2U_v^2/4}{U_v^2/2+m^2U_v^2/4}=\dfrac{m^2}{2+m^2}$
Behelyettesítés: $\dfrac{0{,}5^2}{2+0{,}5^2}=\dfrac{0{,}25}{2{,}25}$
Eredmény: $=\dfrac19\approx<<n(1/9,3)>>$
Jelentése: a teljesítmény $1-\dfrac19=\dfrac89$ része a vivőben van, ami nem visz információt. Ezért pazarló az AM-DSB.
""")

C(7, "számolás", "elővizsga 2009.12.15., 2. a)", r"""
Egy FM-adó vivőfrekvenciája $f_v=100\,\mathrm{kHz}$, a moduláló jel $f_m=1\,\mathrm{kHz}$-es szinusz. A modulált jel teljesítménye $P=2\,\mathrm W$ ($50\,\Omega$-on), a frekvencialöket $f_D=5\,\mathrm{kHz}$.
Kérdés: Mekkora a $\Phi_D$ fázislöket?
""", r"""
Képlet: $\Phi_D=\dfrac{f_D}{f_m}$ (szinuszos moduláló jelnél, radiánban)
Behelyettesítés: $\Phi_D=\dfrac{5\,\mathrm{kHz}}{1\,\mathrm{kHz}}$
Eredmény: $\Phi_D=5\,\mathrm{rad}$
Miért: a fázis a frekvencia integrálja. A $\sin\omega_mt$ integrálásakor $\omega_m$-mel osztunk.
""")

C(7, "számolás", "elővizsga 2009.12.15., 2. b)", r"""
Egy FM-jelet $f_m=1\,\mathrm{kHz}$-es szinusz modulál. A frekvencialöket $f_D=5\,\mathrm{kHz}$, a fázislöket $\Phi_D=5\,\mathrm{rad}$, a jel teljesítménye $P=2\,\mathrm W$. A moduláló jel effektív értékét a felére csökkentjük, a frekvenciáját nem változtatjuk.
Kérdés: Hogyan változik a modulált jel amplitúdója és teljesítménye, valamint a $\Phi_D$ fázislöket és az $f_D$ frekvencialöket?
""", r"""
FM-ben a frekvencialöket a moduláló jel amplitúdójával arányos: $f_D\sim A_m$.
Frekvencialöket: $f_D'=\dfrac{f_D}{2}=\dfrac{5\,\mathrm{kHz}}{2}=2{,}5\,\mathrm{kHz}$
Képlet: $\Phi_D=\dfrac{f_D}{f_m}$, tehát $\Phi_D'=\dfrac{2{,}5\,\mathrm{kHz}}{1\,\mathrm{kHz}}=2{,}5\,\mathrm{rad}$
Eredmény: $f_D$ és $\Phi_D$ a felére csökken ($2{,}5\,\mathrm{kHz}$ és $2{,}5\,\mathrm{rad}$). Az amplitúdó és a teljesítmény változatlan ($2\,\mathrm W$).
Miért nem változik a teljesítmény: az FM-jel burkolója állandó, a moduláló jel csak a frekvenciát változtatja.
""")

C(7, "számolás", "elővizsga 2009.12.15., 2. c)", r"""
Egy FM-jelet $f_m=1\,\mathrm{kHz}$-es szinusz modulál, a frekvencialöket $f_D=5\,\mathrm{kHz}$, a fázislöket $\Phi_D=5\,\mathrm{rad}$. A moduláló jel frekvenciáját másfélszeresére növeljük, az amplitúdóját nem változtatjuk.
Kérdés: Mekkora lesz a $\Phi_D$ fázislöket?
""", r"""
FM-ben $f_D$ csak a moduláló amplitúdótól függ, ezért $f_D=5\,\mathrm{kHz}$ marad. Az új moduláló frekvencia $f_m'=1{,}5\cdot1=1{,}5\,\mathrm{kHz}$.
Képlet: $\Phi_D=\dfrac{f_D}{f_m}$
Behelyettesítés: $\Phi_D'=\dfrac{5\,\mathrm{kHz}}{1{,}5\,\mathrm{kHz}}$
Eredmény: $\Phi_D'=<<n(5/1.5)>>\,\mathrm{rad}$, vagyis $\dfrac{\Phi_D'}{\Phi_D}=\dfrac{1}{1{,}5}=\dfrac23$-ára csökken.
Összevetés: PM-nél fordítva, ott $\Phi_D$ állandó, és $f_D=\Phi_D f_m$ nő.
""")

C(7, "számolás", "elővizsga 2009.12.15., 2. (kiegészítés)", r"""
Egy FM-adó vivőfrekvenciája $f_v=100\,\mathrm{kHz}$, a moduláló jel $f_m=1\,\mathrm{kHz}$-es szinusz, a frekvencialöket $f_D=5\,\mathrm{kHz}$.
Kérdés: Mekkora a modulált jel $B$ sávszélessége a Carson-szabály szerint?
""", r"""
Képlet: $B\approx2\,(f_D+f_m)$
Behelyettesítés: $B\approx2\,(5\,\mathrm{kHz}+1\,\mathrm{kHz})$
Eredmény: $B\approx12\,\mathrm{kHz}$
Csapda: a vivőfrekvencia ($100\,\mathrm{kHz}$) nem kerül a képletbe. Gyakori hiba, hogy $f_v$-t írják $f_m$ helyére.
""")

# ================================================================ 8. PAM
C(8, "számolás", "vizsga 2010.01.06., 3. a)", r"""
Egy négyszintű szinkron PAM-rendszerben az elemi jel spektruma a mintavevő bemenetén háromszög alakú:
$$A(f)=\frac{1-|f/B|}{B},\ \ |f|<B,\qquad B=100\,\mathrm{kHz}$$
Kérdés: Mekkora $R_s=1/T$ jelzési sebességgel adhatunk szimbólumközi áthallás (ISI) nélkül?
""", r"""
Jelölés: $T$ a jelzési idő, $R_s=1/T$ a jelzési (szimbólum)sebesség, egysége a baud ($\mathrm{Bd}$ = szimbólum/s); $R_b$ a bitsebesség (a tankönyvben $v$).
Nyquist-feltétel: az ISI-mentességhez a spektrum ferde szakasza az $\dfrac1{2T}$ pontra legyen szimmetrikus.
A háromszög $B$-nél ér nullára, és $B/2$-nél éppen a felére esett: ez a szimmetriapont.
Rendezve: $\dfrac1{2T}=\dfrac B2\ \Rightarrow\ \dfrac1T=B$
Eredmény: $R_s=1/T=100\,\mathrm{kBd}$
Kisebb vagy nagyobb sebességnél a szimmetria elromlik, és ISI lép fel.
""")

C(8, "számolás", "vizsga 2010.01.06., 3. b)", r"""
Egy négyszintű ($M=4$) PAM-rendszerről tudjuk, hogy ISI nélkül működik.
Előző részből: a jelzési sebesség $R_s=1/T=100\,\mathrm{kBd}$.
Kérdés: Mekkora az $R_b$ bitsebesség (adatátviteli sebesség)?
""", r"""
Jelölés: $R_s$ a jelzési (szimbólum)sebesség, $R_b$ a bitsebesség (a tankönyvben $v$).
Képlet: $R_b=R_s\log_2M$, ahol $M$ a szintek száma, és egy szimbólum $\log_2M$ bitet visz
Behelyettesítés: $R_b=100\cdot10^3\,\mathrm{Bd}\cdot\log_24=100\cdot10^3\cdot2\,\mathrm{bit/s}$
Eredmény: $R_b=200\,\mathrm{kbit/s}$
Összevetés: nyolcszintűvel $R_b=100\cdot\log_28=100\cdot3=300\,\mathrm{kbit/s}$ lenne. A szintek számát a zaj korlátozza: azonos teljesítménynél a szintek közelebb kerülnek egymáshoz.
""")

C(8, "számolás", "elővizsga 2013.12.16., 9. b)", r"""
Egy bináris PAM-rendszer szimbólumai $d_k=\pm1$. Az elemi jel értéke $1{,}15$ a $(0,T)$ és $0{,}25$ a $(T,2T)$ szakaszon, máshol nulla. A vevő a $t_0=3T/4$ időpontban mintavételez, a döntési küszöb $0$.
Kérdés: Van-e szimbólumközi áthallás (ISI), és okoz-e döntési hibát?
""", r"""
Mintavétel: a $k$-adik impulzus $kT$-nél indul, a minta a $kT+t_0$ pillanatban készül. Mindegyik impulzusnak azt az értékét látjuk, ahol a saját kezdetéhez képest tart:
Saját ($d_k$): $t_0=3T/4$, ez a $(0,T)$ szakasz, értéke $1{,}15$.
Előző ($d_{k-1}$): $T+t_0=7T/4$, ez a $(T,2T)$ szakasz, értéke $0{,}25$. A korábbiak már $2T$ után tartanak, ott $0$.
$$y_k=1{,}15\,d_k+0{,}25\,d_{k-1}$$
Behelyettesítés: $d_k=+1$ és $d_{k-1}=\pm1$ esetén
Számolva: $y_k=1{,}15\cdot1+0{,}25\cdot1=1{,}4$, illetve $y_k=1{,}15\cdot1-0{,}25\cdot1=0{,}9$ (és $d_k=-1$-nél ezek negatívjai)
Eredmény: van ISI, mert a minta az előző szimbólumtól is függ. Hiba viszont nincs: a legrosszabb minta is $0{,}9>0$.
Miért kell $t_0$: ez dönti el, melyik szakasz értékét olvassuk le. Szakaszonként állandó elemi jelnél bármely $0<t_0<T$ ugyanezt adja.
""")

C(8, "számolás", "elővizsga 2013.12.16., 9. c)", r"""
Egy négyszintű PAM-rendszer szimbólumai $d_k\in\{-3,-1,+1,+3\}$. Az elemi jel mintái: $h_0=1{,}15$ a saját időrésben, $h_1=0{,}25$ a következőben (vagyis a $d_{k-1}$ előző szimbólum ennyivel szól bele a $k$-adik mintába), a többi nulla. A döntési küszöbök $0$ és $\pm2{,}3$.
Kérdés: Alkalmas-e ez az elemi jel négyszintű átvitelre, vagyis nyitva marad-e a szem?
""", r"""
Jelölés: $M=4$ a szintek száma (négyszintű jel). A szimbólumok $\pm1,\pm3$, a legnagyobb abszolút érték $M-1=3$.
Képlet: $y_k=h_0\,d_k+h_1\,d_{k-1}$
Küszöbök: ISI nélkül a vett szintek $h_0d_k=\pm1{,}15$ és $\pm3{,}45$. A küszöb két szomszédos szint közepén van: $0$ és $\dfrac{1{,}15+3{,}45}{2}=2{,}3$.
Behelyettesítés: $d_k=+1$ és $d_k=+3$, minden lehetséges $d_{k-1}$ mellett
$$\begin{array}{c|cccc}d_{k-1}&-3&-1&+1&+3\\\hline d_k=+1:\ y=1{,}15+0{,}25\,d_{k-1}&0{,}40&0{,}90&1{,}40&1{,}90\\d_k=+3:\ y=3{,}45+0{,}25\,d_{k-1}&2{,}70&3{,}20&3{,}70&4{,}20\end{array}$$
$d_k=+1$ mintái $0$ és $2{,}3$ között, $d_k=+3$ mintái $2{,}3$ fölött vannak. A negatív szimbólumok tükörképek.
Eredmény: alkalmas, a szem nyitva marad.
Általánosan: $h_0>(M-1)\,h_1$, itt $1{,}15>3\cdot0{,}25=0{,}75$ ✓. A legrosszabb sor szélei $h_0\pm(M-1)h_1$, és ezek nem léphetik át a $0$-t, illetve a $2h_0$-nál lévő küszöböt.
""")

C(8, "számolás", "Moodle 2020.05.26., Q2 c)", r"""
Egy PAM-rendszer elemi jele $1{,}25$ a $(0,T)$ és $0{,}45$ a $(T,2T)$ szakaszon, a mintavétel $3T/4$-nél van. Így a minták: $h_0=1{,}25$ a saját szimbólumtól, $h_1=0{,}45$ az előzőtől ($d_{k-1}$). A jel négyszintű: $d_k\in\{-3,-1,+1,+3\}$.
Kérdés: Alkalmas-e ez az elemi jel négyszintű átvitelre?
""", r"""
Képlet: $y_k=h_0\,d_k+h_1\,d_{k-1}$
Küszöbök: ISI nélkül a vett szintek $h_0d_k=\pm1{,}25$ és $\pm3{,}75$. A küszöb két szomszédos szint közepén van: $0$ és $\dfrac{1{,}25+3{,}75}{2}=2{,}5$. Döntés: $y>2{,}5\to+3$, $\ 0<y<2{,}5\to+1$.
Behelyettesítés: $d_k=+1$ és $d_k=+3$, minden lehetséges $d_{k-1}$ mellett
$$\begin{array}{c|cccc}d_{k-1}&-3&-1&+1&+3\\\hline d_k=+1:\ y=1{,}25+0{,}45\,d_{k-1}&-0{,}10&0{,}80&1{,}70&2{,}60\\d_k=+3:\ y=3{,}75+0{,}45\,d_{k-1}&2{,}40&3{,}30&4{,}20&5{,}10\end{array}$$
Hibás döntések: $+1$ után $+3$ jön ($2{,}60>2{,}5$, a vevő $+3$-at dönt), $+1$ és $-3$ ($-0{,}10<0$, negatívat dönt), $+3$ és $-3$ ($2{,}40<2{,}5$, $+1$-et dönt).
Eredmény: nem alkalmas, a szem bezárul.
Gyors próba: $h_0>(M-1)\,h_1$ kellene ($M=4$ a szintek száma), de $1{,}25<3\cdot0{,}45=1{,}35$.
Kétszintű jelnél ($d=\pm1$) viszont jó: $y=1{,}25\pm0{,}45$, vagyis $0{,}8$ vagy $1{,}7$, mindig a $0$ jó oldalán marad.
""")

# ================================================================ 9. digitális moduláció
C(9, "számolás", "elővizsga 2014.12.15., 1. = vizsga 2016.06.07., 4.", r"""
Egy bináris MSK-modulátor két jelzőfrekvenciája $f_1=22\,200\,\mathrm{Hz}$ és $f_2=24\,200\,\mathrm{Hz}$.
Kérdés: Mekkora az $f_D$ frekvencialöket?
""", r"""
Képlet: $f_D=\dfrac{|f_2-f_1|}{2}$
Behelyettesítés: $f_D=\dfrac{24\,200-22\,200}{2}=\dfrac{2000}{2}\,\mathrm{Hz}$
Eredmény: $f_D=1\,\mathrm{kHz}$
A vivő a kettő közepe: $f_v=\dfrac{f_1+f_2}2=\dfrac{22{,}2+24{,}2}{2}=23{,}2\,\mathrm{kHz}$, a jel ehhez képest $\pm f_D=\pm1\,\mathrm{kHz}$-et tér ki.
""")

C(9, "számolás", "elővizsga 2014.12.15., 1. b)", r"""
Egy bináris MSK-modulátor két jelzőfrekvenciája $f_1=22{,}2\,\mathrm{kHz}$ és $f_2=24{,}2\,\mathrm{kHz}$.
Előző részből: a frekvencialöket $f_D=1\,\mathrm{kHz}$.
Kérdés: Mekkora az $R_b$ bitsebesség (adatsebesség)?
""", r"""
Jelölés: $T$ a bitidő, $R_b=1/T$ a bitsebesség (bináris jelnél egy szimbólum egy bit, így $R_b=R_s$; a tankönyvben $v$).
Képlet: MSK feltétele (H): $f_D\,T=\dfrac14$, vagyis $|f_2-f_1|=\dfrac1{2T}$
Rendezve: $R_b=\dfrac1T=4f_D$
Behelyettesítés: $R_b=4\cdot1\cdot10^3\,\mathrm{Hz}$
Eredmény: $R_b=4\,\mathrm{kbit/s}$ (binárisnál a bitsebesség a jelzési sebesség)
Miért $1/4$: ez a legkisebb löket, amelynél a két jel egy bit alatt ortogonális. Ezért sávtakarékos. A GSM ennek egy változatát, a GMSK-t használja.
""")

d16 = degrees(asin(2 / sqrt(18)))
C(9, "számolás", "YouTube-gyakorlat = TMIT gyak06, P.6.3", r"""
Egy 16-QAM konstelláció pontjainak koordinátái $\pm1$ és $\pm3$, a döntési küszöbök mindkét tengelyen $0$ és $\pm2$. A vevőben fázishiba lép fel, amely az egész konstellációt elforgatja. Zaj nincs.
Kérdés: Legfeljebb mekkora $\Delta_{\max}$ fázishibát visel el a rendszer döntési hiba nélkül?
""", r"""
A legérzékenyebb a $(3,3)$ sarokpont: a legtávolabbi pont kis szögnél is sokat mozdul.
Honnan a $45^\circ$: a $(3,3)$ pont szöge az $x$ tengelytől $\operatorname{arctg}\dfrac33=45^\circ$. Ha a konstelláció $\Delta$-val az óramutató irányába fordul, a pont szöge $45^\circ-\Delta$ lesz, és az $y$ koordinátája csökken. Hiba, ha $y$ a $k=2$ küszöb alá esik.
Képlet: $y=r\sin(45^\circ-\Delta)>k\ \Rightarrow\ \Delta<45^\circ-\arcsin\dfrac kr$, ahol $r$ a pont távolsága az origótól
Behelyettesítés: $r=\sqrt{3^2+3^2}=\sqrt{18}\approx<<n(sqrt(18))>>$, $\ \Delta_{\max}=45^\circ-\arcsin\dfrac{2}{<<n(sqrt(18))>>}=45^\circ-\arcsin<<n(2/sqrt(18),3)>>$
Számolva: $\Delta_{\max}=45^\circ-<<n(d16)>>^\circ$
Eredmény: $\Delta_{\max}=<<n(45-d16)>>^\circ$, mindkét irányban
A többi pont többet bír, például $(1,3)$ $90^\circ-\operatorname{arctg}\dfrac31=18{,}43^\circ$-ot az $y$ tengelyig.
""")

C(9, "számolás", "TMIT gyak06, P.6.3 (erősítés)", r"""
Egy 16-QAM konstelláció pontjainak koordinátái $\pm1$ és $\pm3$, a döntési küszöbök $0$ és $\pm2$. A csatorna az egész konstellációt $g$-szeresére nagyítja vagy kicsinyíti, a vevő küszöbei nem változnak. Zaj nincs.
Kérdés: Milyen határok között lehet $g$, hogy ne legyen döntési hiba?
""", r"""
Csillapítás ($g<1$): a külső pont ($3$) nem eshet a $2$-es küszöb alá: $3g>2\ \Rightarrow\ g>\dfrac23$.
Erősítés ($g>1$): a belső pont ($1$) nem lépheti át a $2$-es küszöböt: $1\cdot g<2\ \Rightarrow\ g<2$.
Eredmény: $\dfrac23<g<2$, vagyis $\left(\dfrac23-1\right)\cdot100\,\%=-33\,\%$ és $(2-1)\cdot100\,\%=+100\,\%$
Általánosan, ha tengelyenként $L$ szint van: $\dfrac{L-2}{L-1}<g<\dfrac{L-2}{L-3}$. 64-QAM-nél $L=8$: $\dfrac67=0{,}857$ és $\dfrac65=1{,}2$, vagyis $-14{,}3\,\%$ és $+20\,\%$.
""")

vnet9 = 20e6 / 2 * 4 * 100 / 160
C(9, "számolás", "Moodle 2020.06.02., Q4", r"""
Egy rendszer 16-QAM modulációt és $[n,k]=[160,100]$ paraméterű blokk-kódot használ, a rendelkezésre álló sávszélesség $B=20\,\mathrm{MHz}$. Feltesszük, hogy az adó $\alpha=1$ lekerekítésű emelt koszinuszos szűrőt használ.
Kérdés: Mekkora a $R_{b,\text{nettó}}$ hasznos bitsebesség?
""", r"""
Jelölés: $B$ a sávszélesség, $R_s=1/T$ a szimbólumsebesség (jelzési sebesség, $\mathrm{Bd}$ = szimbólum/s), $M=16$ a konstelláció pontjainak száma, így egy szimbólum $\log_2M$ bitet visz. A kód $n$ bitjéből $k$ az üzenet. $R_{b,\text{nettó}}$ a hasznos bitsebesség (a tankönyvben $v_\text{nettó}$).
Képlet: vivős (modulált) jelnél $B=(1+\alpha)R_s\ \Rightarrow\ R_s=\dfrac B{1+\alpha}$
Behelyettesítés: $R_s=\dfrac{20\cdot10^6\,\mathrm{Hz}}{1+1}=10\cdot10^6\,\mathrm{Bd}$
Képlet: $R_{b,\text{nettó}}=R_s\cdot\log_2M\cdot\dfrac kn$
Behelyettesítés: $R_{b,\text{nettó}}=10\cdot10^6\,\mathrm{Bd}\cdot\log_216\cdot\dfrac{100}{160}=10\cdot10^6\cdot4\cdot\dfrac{100}{160}\,\mathrm{bit/s}$
Számolva: bruttó $10\cdot10^6\cdot4=40\cdot10^6\,\mathrm{bit/s}$, ebből a hasznos rész $40\cdot10^6\cdot0{,}625$
Eredmény: $R_{b,\text{nettó}}=<<n(vnet9/1e6,0)>>\,\mathrm{Mbit/s}$
Javítói tanulság: aki $40\,\mathrm{MBd}$-dal számolt, pontot vesztett. $\alpha=0$-val $R_s=20\,\mathrm{MBd}$, és $R_{b,\text{nettó}}=20\cdot4\cdot\dfrac{100}{160}=50\,\mathrm{Mbit/s}$ jönne. Írd le a feltevést.
""")

C(9, "számolás", "TMIT gyak06, G.6.3 (YouTube extra példa)", r"""
Egy QPSK-rendszer leképezése: $00\to(+1,+1)$, $01\to(-1,+1)$, $10\to(-1,-1)$, $11\to(+1,-1)$. A vevő egymás után ezeket a pontokat kapja: $(1{,}5;\,-1)$, $(-1;\,-1{,}5)$, $(-1;\,-1{,}5)$, $(1{,}5;\,-1)$.
Kérdés: Milyen bitsorozatot dönt a vevő?
""", r"""
QPSK-nál minden pont döntési tartománya a saját síknegyede, a küszöb a két tengely.
Számolva: $(1{,}5;\,-1)$: jobbra lent $\to11$. $\ (-1;\,-1{,}5)$: balra lent $\to10$.
Eredmény: $11\ 10\ 10\ 11$
Miért nem hibázik: a QPSK $\pm45^\circ$ fázishibát és bármilyen pozitív erősítést elvisel, amíg a pont a saját síknegyedében marad.
""")

D9 = degrees(atan(1.5)) - 45
C(9, "számolás", "TMIT gyak06, G.6.3 c)", r"""
Egy QPSK-rendszerben a küldött $(-1,-1)$ pont helyett $(-1;\,-1{,}5)$, a küldött $(1,-1)$ pont helyett $(1{,}5;\,-1)$ érkezik.
Kérdés: Mekkora $\Delta$ fázishiba okozza ezt az eltérést?
""", r"""
Képlet: egy $(I,Q)$ pont szöge a pozitív $I$ tengelytől $\varphi=\operatorname{arctg}\dfrac QI$ (függőleges per vízszintes koordináta), és $+180^\circ$, ha $I<0$. A fázishiba $\Delta=\varphi_\text{vett}-\varphi_\text{küldött}$.
Behelyettesítés: 1. pár: $\varphi_\text{küldött}=180^\circ+\operatorname{arctg}\dfrac{-1}{-1}=180^\circ+45^\circ$, $\ \varphi_\text{vett}=180^\circ+\operatorname{arctg}\dfrac{-1{,}5}{-1}=180^\circ+<<n(degrees(atan(1.5)))>>^\circ$
Behelyettesítés: 2. pár: $\varphi_\text{küldött}=\operatorname{arctg}\dfrac{-1}{1}=-45^\circ$, $\ \varphi_\text{vett}=\operatorname{arctg}\dfrac{-1}{1{,}5}=<<n(-degrees(atan(1/1.5)))>>^\circ$
$$\begin{array}{c|cc|cc}&\text{küldött}&\varphi&\text{vett}&\varphi\\\hline1.&(-1,-1)&225^\circ&(-1;\,-1{,}5)&<<n(180+degrees(atan(1.5)))>>^\circ\\2.&(1,-1)&-45^\circ&(1{,}5;\,-1)&<<n(-degrees(atan(1/1.5)))>>^\circ\end{array}$$
Számolva: $<<n(180+degrees(atan(1.5)))>>^\circ-225^\circ=<<n(D9)>>^\circ$, illetve $<<n(-degrees(atan(1/1.5)))>>^\circ-(-45^\circ)=<<n(45-degrees(atan(1/1.5)))>>^\circ$
Eredmény: $\Delta\approx<<n(D9)>>^\circ$, az óramutatóval ellentétes irányban
A két pár ugyanazt adja, tehát ez fázishiba, nem zaj.
""")

C(9, "számolás", "TMIT gyak06, P.6.5 (YouTube 3. példa)", r"""
Egy mobil vevő $u=30\,\mathrm{m/s}$ sebességgel halad az adó felé. A vivőfrekvencia $f_v=900\,\mathrm{MHz}$, a jelzési idő $T=10\,\mu\mathrm s$.
Kérdés: Hány fokkal ($\Delta\varphi$) fordul el a konstelláció egy szimbólumidő alatt a Doppler-eltolódás miatt?
""", r"""
Képlet: Doppler-eltolódás $\Delta f=f_v\dfrac uc$ ($c=3\cdot10^8\,\mathrm{m/s}$, H). Egy $T$ alatt a fázis $\Delta\varphi=2\pi\,\Delta f\,T$ [rad], fokban $\Delta\varphi=360^\circ\,\Delta f\,T$
Behelyettesítés: $\Delta f=9\cdot10^8\,\mathrm{Hz}\cdot\dfrac{30\,\mathrm{m/s}}{3\cdot10^8\,\mathrm{m/s}}=90\,\mathrm{Hz}$, $\ \Delta\varphi=360^\circ\cdot90\,\mathrm{Hz}\cdot10\cdot10^{-6}\,\mathrm s$
Eredmény: $\Delta\varphi=<<n(360*90e-5,3)>>^\circ$ szimbólumonként
Jelentése: kicsi, de összeadódik. A QPSK $45^\circ$-os fázistűrése $N=\dfrac{45^\circ}{\Delta\varphi}=\dfrac{45}{<<n(360*90e-5,3)>>}\approx<<round(45/(360*90e-5))>>$ szimbólum alatt elfogyna, ez $N\,T\approx<<n(45/(360*90e-5)*1e-2,2)>>\,\mathrm{ms}$. Ezért a vevő követi a vivő fázisát.
""")

# ================================================================ 10. hang és kép
C(10, "számolás", "vizsga 2016.01.12., 6. a)", r"""
Egy előadó hangjának hangnyomásszintje tőle $r_1=2\,\mathrm m$-re $L_1=30\,\mathrm{dB}$. Szabad térrel számolunk.
Kérdés: Mekkora az $L_2$ hangnyomásszint $r_2=20\,\mathrm m$-re?
""", r"""
Pontforrás, szabad tér: az intenzitás $1/r^2$-tel csökken.
Képlet: $L_2=L_1-20\lg\dfrac{r_2}{r_1}$
Behelyettesítés: $20\lg\dfrac{20\,\mathrm m}{2\,\mathrm m}=20\lg10=20\,\mathrm{dB}$
Eredmény: $L_2=30-20=10\,\mathrm{dB}$
Ökölszabály: dupla távolság $20\lg2=-6\,\mathrm{dB}$, tízszeres $20\lg10=-20\,\mathrm{dB}$. Hogy hallják-e, azt a háttérzaj, a terem és a hallásküszöb dönti el.
""")

C(10, "számolás", "Moodle 2020.05.26., Q5 a) = vizsga 2022.05.24., 3.", r"""
Egy hangsugárzó $P_1=1\,\mathrm W$ teljesítménnyel $1\,\mathrm m$-re $L_1=93\,\mathrm{dB}$ hangnyomásszintet ad.
Kérdés: Mekkora $P_2$ teljesítmény kell ahhoz, hogy $1\,\mathrm m$-re a hangnyomásszint elérje a fájdalomküszöböt?
""", r"""
Fájdalomküszöb: $L_2=120\,\mathrm{dB}$ (H, fejből)
Képlet: $L_2-L_1=10\lg\dfrac{P_2}{P_1}$
Rendezve: $P_2=P_1\cdot10^{(L_2-L_1)/10}$
Behelyettesítés: $P_2=1\,\mathrm W\cdot10^{(120-93)/10}=10^{2{,}7}\,\mathrm W$
Eredmény: $P_2\approx<<round(10**2.7)>>\,\mathrm W$
A javító a $123\,\mathrm{dB}$-lel számolt megoldásra is teljes pontot adott ($P_2=1\cdot10^{(123-93)/10}=10^3=1000\,\mathrm W$), mert a hallgató leírta a feltevést.
""")

Ya, Cba, Cra = 0.220, -0.120, 0.280
Ra = Ya + Cra; Ba = Ya + Cba; Ga = (Ya - 0.3 * Ra - 0.11 * Ba) / 0.59
C(10, "számolás", "vizsga 2011.12.12., B csoport 7. a)", r"""
A színes TV színkülönbségi jelei $C_b=B-Y$ és $C_r=R-Y$. Egy képpont értékei: $Y=0{,}220$, $C_b=-0{,}120$, $C_r=0{,}280$.
Kérdés: Mekkora a képpont $R$, $G$ és $B$ összetevője, és melyik szín dominál?
""", r"""
Képlet: $R=Y+C_r$, $\ B=Y+C_b$, $\ Y=0{,}3R+0{,}59G+0{,}11B$ (H)
Rendezve: $G=\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$
Behelyettesítés: $R=0{,}220+0{,}280=<<n(Ra,1)>>$, $\ B=0{,}220+(-0{,}120)=<<n(Ba,1)>>$, $\ G=\dfrac{0{,}220-0{,}3\cdot0{,}5-0{,}11\cdot0{,}1}{0{,}59}$
Számolva: $G=\dfrac{0{,}220-0{,}150-0{,}011}{0{,}59}=<<n(Ga,1)>>$
Eredmény: $R=<<n(Ra,1)>>$, $G=<<n(Ga,1)>>$, $B=<<n(Ba,1)>>$: a vörös a domináns.
Ellenőrzés: $C_r$ nagy pozitív, a vörös sokkal erősebb a világosságnál.
""")

Yb, Cbb, Crb = 0.182, 0.118, 0.118
Rb = Yb + Crb; Bb = Yb + Cbb; Gb = (Yb - 0.3 * Rb - 0.11 * Bb) / 0.59
C(10, "számolás", "vizsga 2011.12.12., B csoport 7. b)", r"""
A színes TV színkülönbségi jelei $C_b=B-Y$ és $C_r=R-Y$. Egy képpont értékei: $Y=0{,}182$, $C_b=0{,}118$, $C_r=0{,}118$.
Kérdés: Mekkora a képpont $R$, $G$ és $B$ összetevője, és milyen színű?
""", r"""
Képlet: $R=Y+C_r$, $\ B=Y+C_b$, $\ G=\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}$ (az $Y=0{,}3R+0{,}59G+0{,}11B$ átrendezése)
Behelyettesítés: $R=0{,}182+0{,}118=<<n(Rb,1)>>$, $\ B=0{,}182+0{,}118=<<n(Bb,1)>>$, $\ G=\dfrac{0{,}182-0{,}3\cdot0{,}3-0{,}11\cdot0{,}3}{0{,}59}$
Számolva: $G=\dfrac{0{,}182-0{,}09-0{,}033}{0{,}59}=<<n(Gb,1)>>$
Eredmény: $R=B=<<n(Rb,1)>>$, $G=<<n(Gb,1)>>$: bíbor (magenta).
Miért: a vörös és a kék egyforma, a zöld kevés. Vörös és kék keveréke a bíbor.
""")

C(10, "elmélet", "vizsga 2014.01.14., 4. = 5-ösöm", r"""
Egy hangszóró $10\,\mathrm{kHz}$-es szinuszt ad. A hangerőt addig növeljük, amíg a hang éppen hallható lesz, ekkor a mért hangnyomásszint $10\,\mathrm{dB}$. Ezután $1\,\mathrm{kHz}$-re váltunk, és a mért szint $30\,\mathrm{dB}$.
Kérdés: Hány phon a két hang hangossága?
""", r"""
Definíció: annyi phon, ahány dB-es az egyformán hangosnak hallott $1\,\mathrm{kHz}$-es hang.
Eredmény: a $10\,\mathrm{kHz}$-es, éppen hallható hang $0$ phon. Az $1\,\mathrm{kHz}$-es, $30\,\mathrm{dB}$-es hang $30$ phon.
Miért $0$: a hallásküszöb mindig $0$ phon, bármilyen frekvencián, akárhány dB is az. $1\,\mathrm{kHz}$-en a phon számértéke a dB.
Csapda: $10\,\mathrm{kHz}$-en a $10\,\mathrm{dB}$ nem $10$ phon.
""")

C(10, "számolás", "Tankönyv 8.3. feladat", r"""
Egy $1\,\mathrm{kHz}$-es hang hangnyomása a hallásküszöbhöz tartozó hangnyomás ezerszerese: $p=1000\,p_0$, ahol $p_0=20\,\mu\mathrm{Pa}$.
Kérdés: Mekkora a hang $L$ hangnyomásszintje, és hány phon a hangossága?
""", r"""
Képlet: $L=20\lg\dfrac p{p_0}$ (hangnyomásnál $20$, intenzitásnál $10$ a szorzó)
Behelyettesítés: $L=20\lg\dfrac{1000\,p_0}{p_0}=20\lg1000=20\cdot3$
Eredmény: $L=60\,\mathrm{dB}$, és mivel $1\,\mathrm{kHz}$-es, $60$ phon.
Csapda: ha az intenzitás lenne $1000$-szeres, $L=10\lg\dfrac I{I_0}=10\lg1000=30\,\mathrm{dB}$ jönne ki. Az intenzitás a hangnyomás négyzetével arányos.
""")

# ================================================================ 11. műsorszórás
C(11, "számolás", "vizsga 2022.05.24., 5. a)", r"""
Egy FM-adó vivőfrekvenciája $f_v=88{,}3\,\mathrm{MHz}$. A szuperheterodin vevő középfrekvenciája $f_{KF}=10{,}7\,\mathrm{MHz}$, és felső keverést használ.
Kérdés: Mekkora az $f_o$ helyi oszcillátor frekvenciája?
""", r"""
Felső keverés: az oszcillátor a vett jel fölött van.
Képlet: $f_o=f_v+f_{KF}$
Behelyettesítés: $f_o=88{,}3+10{,}7$
Eredmény: $f_o=99\,\mathrm{MHz}$
Miért: a keverő a különbséget állítja elő, $f_o-f_v=99-88{,}3=10{,}7\,\mathrm{MHz}$, ezt a KF-szűrő átengedi. (A 2020-as változatban a vivő $83{,}3\,\mathrm{MHz}$ volt, ott $f_o=83{,}3+10{,}7=94\,\mathrm{MHz}$.)
""")

C(11, "számolás", "vizsga 2022.05.24., 5. (kiegészítés)", r"""
Egy szuperheterodin vevő az $f_v=88{,}3\,\mathrm{MHz}$-es adót veszi, a középfrekvencia $f_{KF}=10{,}7\,\mathrm{MHz}$, a keverés felső.
Előző részből: a helyi oszcillátor frekvenciája $f_o=99\,\mathrm{MHz}$.
Kérdés: Mekkora az $f_t$ tükörfrekvencia?
""", r"""
A tükörfrekvenciás jelből a keverő szintén $f_{KF}$-et állít elő, csak az oszcillátor másik oldaláról.
Képlet: $f_t=f_o+f_{KF}=f_v+2f_{KF}$
Behelyettesítés: $f_t=99+10{,}7$
Eredmény: $f_t=109{,}7\,\mathrm{MHz}$
Ellenőrzés: $f_v+2f_{KF}=88{,}3+2\cdot10{,}7=109{,}7\,\mathrm{MHz}$ ✓
Miért baj: ha ott adó szól, azt is halljuk. Ezért kell a keverő előtt sáváteresztő szűrő.
""")

C(11, "számolás", "vizsga 2014.12.22., 9. a)", r"""
Egy DVB-C kábeltévés csatorna $B=8\,\mathrm{MHz}$ széles. Az adó $\alpha=1/3$ lekerekítésű emelt koszinuszos szűrőt és 256-QAM modulációt használ, RS-kódolás nincs.
Kérdés: Mekkora az $R_s$ szimbólumsebesség?
""", r"""
Jelölés: $R_s=1/T$ a szimbólumsebesség (szimbólum/s, $\mathrm{Bd}$), $\alpha$ a szűrő lekerekítése, $B$ a csatorna sávszélessége. Csatorna = a kábelhálózat egy $8\,\mathrm{MHz}$-es frekvenciasávja; egy csatornában több műsor (TV-program) megy együtt.
Képlet: vivős jelnél $B=(1+\alpha)R_s\ \Rightarrow\ R_s=\dfrac{B}{1+\alpha}$
Behelyettesítés: $R_s=\dfrac{8\cdot10^6\,\mathrm{Hz}}{1+1/3}=\dfrac{8\cdot10^6}{4/3}\,\mathrm{Bd}$
Eredmény: $R_s=6\,\mathrm{MBd}$
A bitsebesség ebből $R_b=R_s\log_2M=6\cdot10^6\cdot\log_2256=6\cdot10^6\cdot8=48\,\mathrm{Mbit/s}$ ($M=256$ a konstelláció pontjainak száma).
Csapda: vivős jelnél nincs kettes osztó, mert a moduláció két oldalsávot hoz létre.
""")

C(11, "számolás", "vizsga 2014.12.22., 9. b)", r"""
Egy DVB-C kábeltévés csatornába $1{,}5\,\mathrm{Mbit/s}$-os műsorokat teszünk.
Előző részből: $R_s=6\,\mathrm{MBd}$ és 256-QAM, tehát a csatorna bitsebessége $R_b=48\,\mathrm{Mbit/s}$.
Kérdés: Hány műsor fér el egy csatornában?
""", r"""
Képlet: $\text{műsorok}=\left\lfloor\dfrac{R_b}{R_\text{műsor}}\right\rfloor$
Behelyettesítés: $\left\lfloor\dfrac{48}{1{,}5}\right\rfloor$
Eredmény: $32$ műsor
Összevetés: $6\,\mathrm{Mbit/s}$-os kódolással $\left\lfloor\dfrac{48}{6}\right\rfloor=8$ férne el, de jobb minőségben. RS$(204,188)$ kóddal $R_b=48\cdot\dfrac{188}{204}=44{,}2\,\mathrm{Mbit/s}$, abból $\left\lfloor\dfrac{44{,}2}{1{,}5}\right\rfloor=29$ műsor.
""")

C(11, "elmélet", "Moodle 2020.06.02., Q2 c)", r"""
Az FM-sztereó adó az $M=L+R$ összegjelet és az $S=L-R$ különbségi jelet viszi át. Az átvitel során az $S$ jel $6\,\mathrm{dB}$-lel csillapodik (feszültségben a felére), az $M$ nem.
Kérdés: Mi jelenik meg a vevő $L'$ és $R'$ kimenetén?
""", r"""
Vevő: $L'=\dfrac{M+S'}2$, $\ R'=\dfrac{M-S'}2$, ahol $S'=0{,}5\,S=0{,}5(L-R)$
$$L'=\frac{L+R+0{,}5L-0{,}5R}{2}=0{,}75L+0{,}25R,\qquad R'=\frac{L+R-0{,}5L+0{,}5R}{2}=0{,}25L+0{,}75R$$
Eredmény: áthallás keletkezik, a szeparáció $20\lg\dfrac{\text{saját}}{\text{áthallott}}=20\lg\dfrac{0{,}75}{0{,}25}=20\lg3=<<n(20*log10(3),1)>>\,\mathrm{dB}$.
Javítói tanulság: a „zaj miatt rosszabb minőség” válasz 0 pontot ért. A lényeg az áthallás.
""")

C(11, "elmélet", "vizsga 2022.05.24., 5. d)", r"""
Az FM-sztereó alapsávi jelben ott van az $M=L+R$ összegjel ($0\ldots15\,\mathrm{kHz}$), a $38\,\mathrm{kHz}$-es segédvivőre DSB-SC modulációval ültetett $S=L-R$ különbségi jel, és egy $19\,\mathrm{kHz}$-es pilotjel.
Kérdés: Mi a $19\,\mathrm{kHz}$-es pilotjel szerepe?
""", r"""
Az $S$ jel elnyomott vivővel megy, a $38\,\mathrm{kHz}$-es segédvivőt nem viszik át, mert csak teljesítményt pazarolna.
A demodulációhoz viszont fázishelyes $38\,\mathrm{kHz}$ kell.
Eredmény: a vevő a $19\,\mathrm{kHz}$-es pilot kétszerezésével ($2\cdot19=38\,\mathrm{kHz}$) állítja vissza a segédvivőt. A pilot azt is jelzi, hogy az adás sztereó.
Miért $19\,\mathrm{kHz}$: az $M$ ($15\,\mathrm{kHz}$-ig) és az $S$ ($38\mp15=23\ldots53\,\mathrm{kHz}$) közötti üres résbe esik, könnyen kiszűrhető.
""")

# ================================================================ 12. GSM
C(12, "számolás", "vizsga 2011.12.20., B csoport 2.", r"""
Budapest területe $525\,\mathrm{km^2}$. Egy GSM-hálózat $525$ cellával fedi le, a klaszterméret (frekvencia-újrahasznosítási tényező, FRF) $N=12$.
Kérdés: Hány klaszter kell a terület lefedéséhez?
""", r"""
Jelölés: cella = egy bázisállomás lefedett területe; klaszter = $N$ szomszédos cella, amelyen belül egy vivő csak egyszer szerepel.
Képlet: $\text{klaszterek}=\dfrac{\text{cellák}}{N}$
Behelyettesítés: $\dfrac{525}{12}=<<n(525/12)>>$
Eredmény: kb. $44$ klaszter (a lefedéshez felfelé kerekítünk)
Egy cella átlagosan $\dfrac{\text{terület}}{\text{cellák}}=\dfrac{525\,\mathrm{km^2}}{525}=1\,\mathrm{km^2}$, egy klaszter $N\cdot1\,\mathrm{km^2}=12\,\mathrm{km^2}$.
""")

C(12, "számolás", "vizsga 2011.12.20., B csoport 2.", r"""
Egy GSM 900-as hálózatban a klaszter $N=12$ cellából áll.
Kérdés: Hány beszélgetés lehet folyamatban egyszerre egy klaszterben?
""", r"""
Jelölés: vivő = egy $200\,\mathrm{kHz}$-es frekvenciapár (a régi vizsgákon „FDM-csatorna”), számuk $K$; beszédcsatorna = egy vivő egy időrése.
Adat (GSM 900, fejből): a sáv $25\,\mathrm{MHz}$, a vivőtávolság $200\,\mathrm{kHz}$, $\dfrac{25\,\mathrm{MHz}}{200\,\mathrm{kHz}}=125$, ebből egy védősávnak marad, így $K=124$ vivő. Vivőnként $8$ időrés.
Képlet: $\text{beszédcsatornák klaszterenként}=K\cdot8$
Behelyettesítés: $124\cdot8$
Eredmény: $992$ egyidejű beszélgetés klaszterenként (kb. $1000$)
Miért nem kell $N$: egy klaszterben minden vivő pontosan egyszer kerül ki, akárhány cellára osztják. Az eredmény csak a sávtól, a vivőtávolságtól és az időrések számától függ. Az $N$ ahhoz kell, hány klaszter fér a területre, és mennyi jut egy cellára.
Felső becslés: cellánként néhány időrést a vezérlőcsatornák (BCCH stb.) foglalnak.
Összevetés: Budapest $43{,}75$ klaszterével ($525$ cella, $N=12$) $43{,}75\cdot992\approx43\,400$ egyidejű beszélgetés.
""")

C(12, "számolás", "vizsga 2011.12.20., B csoport 2. c); 2016.06.07., 3. c); TMIT P.9.3", r"""
A GSM 900-as sávban $K=124$ vivő van, vivőnként $8$ időrés, a klaszterméret $N=12$. A vivőkön három szolgáltató osztozik egyenlő arányban.
Kérdés: Egy cellában egyszerre hány beszélgetés lehet egy szolgáltatónál?
""", r"""
Mit osztunk szét: a szolgáltató vivőit, egész $200\,\mathrm{kHz}$-es frekvenciapárokat. Szomszédos cellák nem használhatják ugyanazt a frekvenciát, ezért a klaszterben minden vivő egyetlen cellához kerül, és a $8$ időrése vele megy. Időréseket nem lehet cellák között szétosztani.
Képlet: $\text{vivő/cella}=\dfrac{K_\text{szolg}}{N}$, $\ \text{beszélgetés/cella}=\text{vivő/cella}\cdot8$
Behelyettesítés: $K_\text{szolg}=\dfrac{124}{3}\approx<<n(124/3,1)>>$ vivő, $\ \dfrac{<<n(124/3,1)>>}{12}\approx<<n(124/3/12,2)>>$ vivő/cella
Számolva: $<<n(124/3/12,2)>>\cdot8\approx<<n(124/3*8/12,1)>>$
Eredmény: átlagosan kb. $27$–$28$ beszélgetés. Valójában egy cella egész vivőt kap: $3$ vagy $4$ vivőt, vagyis $24$ vagy $32$ beszélgetést.
Győri változat ($40$ vivő): $\dfrac{40}{12}=<<n(40/12,2)>>$, így $4$ cella kap $4$ vivőt, $8$ cella $3$-at ($4\cdot4+8\cdot3=40$): $32$ vagy $24$ beszélgetés, átlagosan $<<n(40*8/12,1)>>$.
Összevetés: mindhárom szolgáltató együtt $\dfrac{124\cdot8}{12}\approx<<n(124*8/12,1)>>$ beszélgetés egy cellában.
""")

C(12, "elmélet", "vizsga 2014.12.22., 8. a)", r"""
Az MS-A1 és az MS-A2 mobil egyaránt az $\alpha$ hálózat előfizetője. MS-A2 a $\beta$ hálózatban barangol (roaming), és onnan felhívja MS-A1-et.
Kérdés: Melyik HLR-t kérdezik le a hívás felépítésekor?
""", r"""
Eredmény: az $\alpha$-HLR-t, a hívott fél (MS-A1) honos HLR-jét.
Ökölszabály: mindig a hívott fél honos HLR-jét kérdezik le. Csak ott van meg az MSISDN (hívószám) és az IMSI összerendelése, és az, hogy a hívott melyik MSC/VLR alatt van.
A hívó helye nem számít: MS-A2 $\beta$-ból hív, a válasz mégis az $\alpha$-HLR.
""")

C(12, "elmélet", "vizsga 2014.12.22., 8. c) = Moodle 2020.05.26., Q8", r"""
MS-A2 az $\alpha$ hálózat előfizetője, de a $\beta$ hálózatban barangol. Beszélgetés közben mozog, és a $\beta$ hálózat több cellájába is átkerül.
Kérdés: Mely hálózati elemek szereznek tudomást a mozgásáról?
""", r"""
Eredmény: $\beta$-BTS, $\beta$-BSC, $\beta$-MSC.
Hívás közben cellaváltáskor handover történik. Ezt a látogatott hálózat rádiós része (BTS, BSC) és kapcsolóközpontja (MSC) intézi. A VLR és a HLR ilyenkor nem kap helyzetfrissítést, csak a hívás után, ha a mobil közben másik helyterületre került.
Csapda: egy régi hallgatói megoldás a $\beta$-VLR-t és az $\alpha$-HLR-t is felsorolta; a kidolgozások (2013.12.16., 2014.12.22.) szerint ezek nem kellenek.
Javítói tanulság (2020): aki kihagyta a BSC-t és a BTS-t, pontot vesztett.
""")

C(12, "elmélet", "vizsga 2014.12.22., 8. d)", r"""
MS-A2 az $\alpha$ hálózat előfizetője, és a $\beta$ hálózatban barangol. SMS-t küld MS-A1-nek, aki szintén $\alpha$-előfizető, de a telefonja éppen lemerült.
Kérdés: Melyik hálózati elemben jegyzik fel, hogy MS-A1 bejelentkezésekor szólni kell az SMS-központnak (SMSC)?
""", r"""
Eredmény: az $\alpha$-HLR-ben (MS-A1 honos HLR-jében).
Az út: MS-A2 $\to$ a küldő honos SMSC-je ($\alpha$-SMSC) tárolja $\to$ lekérdezi a címzett HLR-jét $\to$ a kézbesítés nem sikerül.
A HLR feljegyzi, hogy üzenet vár. Amikor MS-A1 bejelentkezik, a HLR értesíti az SMSC-t, és az SMSC újra megpróbálja kézbesíteni az üzenetet.
""")

C(12, "elmélet", "vizsga 2016.01.12., 5. (ritka)", r"""
A GSM a hitelesítéshez és a rádiós szakasz titkosításához három algoritmust használ: az A3-at, az A8-at és az A5-öt.
Kérdés: Mi az egyes algoritmusok feladata, mi a bemenetük és mi a kimenetük?
""", r"""
A3: hitelesítés. $K_i+\mathrm{RAND}\to\mathrm{SRES}$ (32 bit). A SIM és az AuC is kiszámolja, az MSC/VLR összeveti.
A8: kulcsképzés. $K_i+\mathrm{RAND}\to K_c$ (64 bit), ez a titkosító kulcs.
A5: titkosítás. $K_c$-ből kulcsfolyam lesz, ezt XOR-olják a rádiós burst bitjeivel.
$K_i$ a SIM titkos kulcsa, soha nem megy át a levegőn. A RAND-ot ($128$ bit) az AuC generálja.
Gyakoriság: ritka. Egyszer volt teljes feladat (2016.01.12., 5.: egy ábrán az AuC/HLR, az MSC/VLR és a mobil között kellett megnevezni a RAND-ot, az SRES-t és a dobozokat), kétszer részkérdés az AuC szerepéről (2013.06.11., 2016.06.07. e). Az előadáson csak az AuC szerepe hangzott el.
""")

# ================================================================ 13. VoIP
C(13, "számolás", "vizsga 2010.01.20., 3. a)", r"""
Egy VoIP-kodek $t_{sz}=5\,\mathrm{ms}$-onként ad egy $L_{sz}=10\,\mathrm{byte}$-os beszédszegmenst.
Kérdés: Mekkora a kodek $R_\text{kodek}$ bitsebessége?
""", r"""
Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $R_\text{kodek}$ a kodek bitsebessége (a tankönyvben $v_\text{forrás}$).
Képlet: $R_\text{kodek}=\dfrac{L_{sz}}{t_{sz}}$
Behelyettesítés: $\dfrac{10\cdot8\,\mathrm{bit}}{5\,\mathrm{ms}}=\dfrac{80\,\mathrm{bit}}{0{,}005\,\mathrm s}$
Eredmény: $R_\text{kodek}=16\,\mathrm{kbit/s}$
Ez a kodek sebessége, nem függ attól, hány szegmens kerül egy csomagba.
""")

C(13, "számolás", "vizsga 2010.01.20., 3. b)", r"""
Egy VoIP-kodek $t_{sz}=5\,\mathrm{ms}$-onként ad egy $L_{sz}=10\,\mathrm{byte}$-os szegmenst. Minden szegmens külön csomagba kerül ($n=1$), egy csomag fejrésze (a 2. réteg, az IP, az UDP és az RTP együtt) $L_\text{fej}=47\,\mathrm{byte}$.
Előző részből: így másodpercenként $r_{cs}=200$ csomag megy.
Kérdés: Mekkora $B_c$ sávszélességet foglal egy hívás egy iránya?
""", r"""
Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $L_\text{fej}$ fejrész, $n$ szegmens/csomag, $L_{cs}$ csomagméret, $r_{cs}$ csomagsebesség, $B_c$ egy hívásirány sávigénye.
Képlet: $B_c=L_{cs}\cdot r_{cs}$, ahol $L_{cs}=(L_{sz}+L_\text{fej})\cdot8$ bit
Behelyettesítés: $L_{cs}=(10+47)\cdot8=456\,\mathrm{bit}$, $\ B_c=456\,\mathrm{bit}\cdot200\,\tfrac1{\mathrm s}$
Eredmény: $B_c=91{,}2\,\mathrm{kbit/s}$
Miért ennyi: a fejrész ($47\,\mathrm{byte}$) sokkal nagyobb a hasznos tehernél ($10\,\mathrm{byte}$), ezért a $16\,\mathrm{kbit/s}$-os beszédhez $\dfrac{91{,}2}{16}=<<n(91.2/16,1)>>$-szeres sáv kell.
""")

C(13, "számolás", "vizsga 2010.01.20., 3. c)", r"""
Egy VoIP-kodek $t_{sz}=5\,\mathrm{ms}$-onként ad egy $L_{sz}=10\,\mathrm{byte}$-os szegmenst, egy csomag fejrésze $L_\text{fej}=47\,\mathrm{byte}$. Most minden csomagba $n=2$ szegmens kerül.
Kérdés: Mekkora $B_c$ sávszélességet foglal így egy hívás egy iránya?
""", r"""
Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $L_\text{fej}$ fejrész, $n$ szegmens/csomag, $L_{cs}$ csomagméret, $r_{cs}$ csomagsebesség, $B_c$ egy hívásirány sávigénye.
Képlet: $B_c=L_{cs}\cdot r_{cs}$, ahol $L_{cs}=(n\,L_{sz}+L_\text{fej})\cdot8$ bit és $r_{cs}=\dfrac1{n\,t_{sz}}$
Behelyettesítés: $L_{cs}=(2\cdot10+47)\cdot8=536\,\mathrm{bit}$, $\ r_{cs}=\dfrac1{2\cdot5\cdot10^{-3}\,\mathrm s}=100\,\tfrac1{\mathrm s}$
Számolva: $B_c=536\,\mathrm{bit}\cdot100\,\tfrac1{\mathrm s}$
Eredmény: $B_c=53{,}6\,\mathrm{kbit/s}$ ($n=1$-nél $91{,}2$ volt)
Ára: a csomagolási késleltetés $t_\text{csomagolás}=n\,t_{sz}$, $1\cdot5=5$-ről $2\cdot5=10\,\mathrm{ms}$-ra nő, és egy elveszett csomag kétszer annyi beszédet visz el.
""")

C(13, "számolás", "Moodle 2020.06.02., Q6 a)", r"""
Egy vállalati VoIP-rendszer G.711 kodeket használ, amely $t_{sz}=10\,\mathrm{ms}$ alatt $L_{sz}=80\,\mathrm{byte}$ beszédet ad. Egy csomagba $n=2$ szegmens kerül, a fejrész $L_\text{fej}=47\,\mathrm{byte}$.
Kérdés: Mekkora az $r_{cs}$ csomagsebesség, vagyis hány csomagot küld másodpercenként egy hívás egy iránya?
""", r"""
Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $L_\text{fej}$ fejrész, $n$ szegmens/csomag, $L_{cs}$ csomagméret, $r_{cs}$ csomagsebesség, $B_c$ egy hívásirány sávigénye.
Egy csomag $n\,t_{sz}=2\cdot10=20\,\mathrm{ms}$ beszédet visz.
Képlet: $r_{cs}=\dfrac1{n\,t_{sz}}$
Behelyettesítés: $\dfrac1{20\,\mathrm{ms}}$
Eredmény: $r_{cs}=50$ csomag/s
Javítói tanulság: a hallgató „50 bit/s”-ot írt, és elvesztette a pontot. Csomag/s és bit/s nem ugyanaz.
""")

C(13, "számolás", "Moodle 2020.06.02., Q6 b)", r"""
Egy vállalati VoIP-rendszer G.711 kodeket használ ($L_{sz}=80\,\mathrm{byte}$ beszéd $t_{sz}=10\,\mathrm{ms}$ alatt). Egy csomagba $n=2$ szegmens kerül, a fejrész $L_\text{fej}=47\,\mathrm{byte}$.
Előző részből: egy irányban $r_{cs}=50$ csomag/s megy.
Kérdés: Mekkora $B_c$ sávszélességet foglal egy hívás egy iránya?
""", r"""
Jelölés: $t_{sz}$ szegmensidő, $L_{sz}$ szegmensméret, $L_\text{fej}$ fejrész, $n$ szegmens/csomag, $L_{cs}$ csomagméret, $r_{cs}$ csomagsebesség, $B_c$ egy hívásirány sávigénye.
Képlet: $B_c=L_{cs}\cdot r_{cs}$, ahol $L_{cs}=(n\,L_{sz}+L_\text{fej})\cdot8$ bit
Behelyettesítés: $L_{cs}=(2\cdot80+47)\cdot8=207\cdot8=1656\,\mathrm{bit}$, $\ B_c=1656\,\mathrm{bit}\cdot50\,\tfrac1{\mathrm s}$
Eredmény: $B_c=<<n(207*8*50/1000,1)>>\,\mathrm{kbit/s}$
Összevetés: a G.711 maga $64\,\mathrm{kbit/s}$. $n=4$-nél $r_{cs}=\dfrac1{4\cdot10\,\mathrm{ms}}=25$ csomag/s, és $B_c=(4\cdot80+47)\cdot8\cdot25=<<n((4*80+47)*8*25/1000,1)>>\,\mathrm{kbit/s}$ lenne, de $t_\text{csomagolás}=n\,t_{sz}=4\cdot10=40\,\mathrm{ms}$ késleltetéssel.
""")

C(13, "számolás", "vizsga 2012.01.17., A csoport 4. b)", r"""
Egy hálózaton rögzített UDP-csomagok mind $L_{cs}=294\,\mathrm{byte}$ hosszúak. Beszéd alatt $t_{sz}=30\,\mathrm{ms}$-onként jönnek, a nagyobb kimaradások beszédszünetek. A fejrész (a 2. réteg, az IP, az UDP és az RTP együtt) $L_\text{fej}=54\,\mathrm{byte}$.
Kérdés: Mekkora a beszédkodek $R_\text{kodek}$ bitsebessége, és melyik kodek lehet?
""", r"""
Hasznos teher: $L_{cs}-L_\text{fej}=294-54=240\,\mathrm{byte}$, vagyis $240\cdot8=1920\,\mathrm{bit}$, ez $30\,\mathrm{ms}$ beszéd.
Képlet: $R_\text{kodek}=\dfrac{(L_{cs}-L_\text{fej})\cdot8}{t_{sz}}$
Behelyettesítés: $\dfrac{1920\,\mathrm{bit}}{0{,}03\,\mathrm s}$
Eredmény: $R_\text{kodek}=64\,\mathrm{kbit/s}$, ez G.711 (PCM).
Ellenőrzés: G.711-nél $R_\text{kodek}=f_s\cdot b=8000\cdot8=64\,\mathrm{kbit/s}$ ($b$: bit/minta), és $30\,\mathrm{ms}$ alatt $f_s\cdot t_{sz}=8000\cdot0{,}03=240$ minta $=240\,\mathrm{byte}$ ✓.
""")

# ================================================================ 14. Erlang
C(14, "számolás", "vizsga 2016.06.07., 7. a) = 2012.01.17., A 7.", r"""
Egy autókölcsönzőnek $2$ autója van. Naponta átlagosan $\lambda=4$ ügyfél érkezik (Poisson-folyamat), egy bérlés átlagosan $h=1{,}5$ napig tart (exponenciális eloszlás). Akinek nem jut autó, elmegy.
Kérdés: Mekkora az $A$ felajánlott forgalom?
""", r"""
Képlet: $A=\lambda\cdot h$ (azonos időegységben)
Behelyettesítés: $A=4\,\tfrac1{\text{nap}}\cdot1{,}5\,\text{nap}$
Eredmény: $A=6\,\mathrm{Erl}$
Jelentése: végtelen sok autónál átlagosan 6 lenne egyszerre kint. Csak 2 van, sok ügyfelet el kell küldeni.
""")

pb14 = 18 / 25
C(14, "számolás", "vizsga 2016.06.07., 7. a)", r"""
Egy autókölcsönzőnek $N=2$ autója van. Akinek nem jut autó, elmegy, nem vár.
Előző részből: a felajánlott forgalom $A=6\,\mathrm{Erl}$.
Kérdés: Mekkora a $P_B$ valószínűsége annak, hogy egy érkező ügyfél nem kap autót?
""", r"""
Képlet: Erlang-B: $P_B=\dfrac{A^N/N!}{\sum_{k=0}^{N}A^k/k!}$
Behelyettesítés: számláló $\dfrac{A^2}{2!}=\dfrac{6^2}{2}=18$, nevező $\dfrac{6^0}{0!}+\dfrac{6^1}{1!}+\dfrac{6^2}{2!}=1+6+18=25$
Eredmény: $P_B=\dfrac{18}{25}=<<n(pb14)>>$
Ellenőrzés rekurzióval, $B(k)=\dfrac{A\,B(k-1)}{k+A\,B(k-1)}$, $B(0)=1$: $\ B(1)=\dfrac{6\cdot1}{1+6\cdot1}=\dfrac67$, $\ B(2)=\dfrac{6\cdot\frac67}{2+6\cdot\frac67}=<<n(erlb(6,2))>>$ ✓
""")

C(14, "számolás", "vizsga 2016.06.07., 7. b)", r"""
Egy autókölcsönzőnek $N=2$ autója van, akinek nem jut, elmegy.
Előző részből: $A=6\,\mathrm{Erl}$ és $P_B=0{,}72$.
Kérdés: Mekkora egy autó $a$ átlagos kihasználtsága?
""", r"""
Képlet: $a=\dfrac AN\,(1-P_B)$. Az $A(1-P_B)$ a ténylegesen kiszolgált forgalom, ezt osztjuk el az autók között.
Behelyettesítés: $a=\dfrac62\cdot(1-0{,}72)=3\cdot0{,}28$
Eredmény: $a=<<n(3*0.28)>>$ ($84\,\%$)
Kint lévő autók átlagosan: $N\cdot a=2\cdot0{,}84=1{,}68$.
""")

C(14, "számolás", "vizsga 2016.06.07., 7. c)", r"""
Egy autókölcsönző $2$ autójának bérleti díja $100\,\mathrm{USD}$ naponta. A fenntartás autónként napi $60\,\mathrm{USD}$, akkor is, ha az autó áll.
Előző részből: átlagosan $1{,}68$ autó van kint.
Kérdés: Mekkora a kölcsönző átlagos napi haszna?
""", r"""
Bevétel: $\text{kint lévő autók}\cdot\text{díj}=1{,}68\cdot100=168\,\mathrm{USD/nap}$
Költség: $\text{autók}\cdot\text{fenntartás}=2\cdot60=120\,\mathrm{USD/nap}$ (minden autó után, akkor is, ha áll)
Képlet: haszon $=$ bevétel $-$ költség
Eredmény: haszon $=168-120=48\,\mathrm{USD/nap}$
""")

C(14, "számolás", "vizsga 2016.01.12., 3. b)", r"""
Egy központba percenként átlagosan $\lambda=5$ hívás érkezik. A hívások tartási ideje exponenciális eloszlású, átlagosan $h=3$ perc.
Kérdés: $100$ hívásból átlagosan hány tart $6$ percnél tovább?
""", r"""
Képlet: $P(\text{tartás}>t)=e^{-t/h}$
Behelyettesítés: $e^{-6/3}=e^{-2}=<<n(exp(-2),3)>>$
Számolva: $100\cdot P=100\cdot<<n(exp(-2),3)>>\approx<<round(100*exp(-2))>>$
Eredmény: $100$ hívásból kb. $<<round(100*exp(-2))>>$
(A felajánlott forgalom közben $A=\lambda h=5\,\tfrac1{\text{perc}}\cdot3\,\text{perc}=15\,\mathrm{Erl}$.)
""")

N14 = 1
while erlb(15, N14) > 0.001: N14 += 1
C(14, "számolás", "vizsga 2016.01.12., 3. c)", r"""
Egy központba percenként átlagosan $\lambda=5$ hívás érkezik, az átlagos tartási idő $h=3$ perc. A blokkolás valószínűsége legfeljebb $P_B=0{,}1\,\%$ lehet.
Előző részből: a felajánlott forgalom $A=\lambda h=15\,\mathrm{Erl}$.
Erlang-B táblázat, $A=15\,\mathrm{Erl}$: $N=<<N14-2>>$: $<<n(erlb(15,N14-2)*100,3)>>\,\%$, $\ N=<<N14-1>>$: $<<n(erlb(15,N14-1)*100,3)>>\,\%$, $\ N=<<N14>>$: $<<n(erlb(15,N14)*100,3)>>\,\%$.
Kérdés: Legalább hány kiszolgáló ($N$) kell?
""", r"""
Képlet: a legkisebb $N$, amelyre az Erlang-B blokkolás $B(N,A)\le P_B$
Behelyettesítés: $P_B=0{,}1\,\%$. $\ N=<<N14-1>>$: $<<n(erlb(15,N14-1)*100,3)>>\,\%>0{,}1\,\%$ ✗, $\ N=<<N14>>$: $<<n(erlb(15,N14)*100,3)>>\,\%\le0{,}1\,\%$ ✓
Táblázat nélkül rekurzióval: $B(0)=1$, $\ B(k)=\dfrac{A\,B(k-1)}{k+A\,B(k-1)}$, $k=1,2,\ldots$ (sok lépés, a vizsgán táblázatot adnak).
Eredmény: $N=<<N14>>$
Kihasználtság: $a=\dfrac AN\,(1-P_B)=\dfrac{15}{<<N14>>}\cdot(1-0{,}001)\approx<<n(15/N14*0.999,3)>>$. Kis veszteséghez sok tartalék kell.
""")

lo, hi = 30.0, 90.0
for _ in range(60):
    mid = (lo + hi) / 2
    if erlb(mid, 82) > 0.01: hi = mid
    else: lo = mid
A82 = lo
C(14, "számolás", "elővizsga 2014.12.15., 9.", r"""
Egy GSM 900-as hálózat klasztere $N=12$ cellás, az átlagos hívásidő $h=2$ perc. A blokkolás valószínűsége legfeljebb $P_B=1\,\%$ lehet.
Erlang-B táblázat: $N=82$ csatornánál $P_B=1\,\%$-hoz $A=<<n(A82,1)>>\,\mathrm{Erl}$ tartozik.
Kérdés: Óránként hány hívást tud kiszolgálni egy cella?
""", r"""
Képlet: csatornák cellánként $=\dfrac{\text{vivők}\cdot\text{időrések}}{N}$ (H: GSM 900, $124$ vivő, $8$ időrés)
Behelyettesítés: $\dfrac{124\cdot8}{12}=<<n(124*8/12,1)>>$, lefelé kerekítve $82$ csatorna. A táblázatból ehhez $A\approx<<n(A82,1)>>\,\mathrm{Erl}$.
Képlet: $A=\lambda h\ \Rightarrow\ \lambda=\dfrac Ah$
Behelyettesítés: $\lambda=\dfrac{<<n(A82,1)>>}{2\,\text{perc}}=<<n(A82/2,1)>>$ hívás/perc
Átváltás órára: $\lambda=<<n(A82/2,1)>>\cdot60\approx<<round(A82/2*60)>>$ hívás/óra
Eredmény: $\lambda\approx<<round(A82/2*60)>>$ hívás/óra
Csapda: $A$ nem $82$, a blokkolás miatt a csatornák nem lehetnek folyamatosan foglaltak.
""")

# ================================================================ 15. elmélet: hallás, látás, beszéd
C(15, "elmélet", "hallás-látás tétel, Tankönyv 8. fejezet", r"""
A fül érzékenysége függ a hang frekvenciájától.
Kérdés: Mi a phon, és miért van rá szükség a decibel mellett?
""", r"""
Definíció: egy hang annyi phon, ahány dB-es az az $1\,\mathrm{kHz}$-es szinusz, amelyet ugyanolyan hangosnak hallunk.
Miért kell: a fül érzékenysége frekvenciafüggő. Ugyanakkora hangnyomásszint mély vagy nagyon magas hangnál halkabbnak hangzik, mint $1\ldots4\,\mathrm{kHz}$ körül.
Az egyforma hangosságú pontokat összekötő görbék az izofonok (Fletcher-Munson). A hallásküszöb a 0 phonos izofon.
$1\,\mathrm{kHz}$-en a phon számértéke egyenlő a dB SPL-lel.
""")

C(15, "elmélet", "hallás-látás tétel", r"""
Sok erősítőn van loudness kapcsoló, amelyet halk zenehallgatáskor kapcsolnak be.
Kérdés: Mi a hallási oka annak, hogy szükség van rá, és mit csinál a kapcsoló?
""", r"""
Az izofonok halk szinten meredekebbek: halkan a fül a mély (és a nagyon magas) hangokra még kevésbé érzékeny, mint hangosan.
Halkra véve a zenét a mélyek arányosan jobban eltűnnek, a hangzás vékony lesz.
Eredmény: a loudness halk hangerőnél kiemeli a mélyeket (és a magasakat), hogy az arányok olyanok maradjanak, mint hangosan.
A fül $2\ldots4\,\mathrm{kHz}$ körül a legérzékenyebb, ez a beszéd érthetőségéhez fontos tartomány.
""")

C(15, "elmélet", "hallás-látás tétel, Koma ea08", r"""
A hangtömörítők (például az MP3) a hallás egyik tulajdonságát, az elfedést használják ki.
Kérdés: Mi az elfedés, milyen fajtái vannak, és hogyan épít rá a tömörítés?
""", r"""
Frekvenciabeli: egy erős hang megemeli a környező frekvenciákon a hallásküszöböt, a halk szomszédot nem halljuk.
Időbeli: egy erős hang után kb. $100\,\mathrm{ms}$-ig (utóelfedés), előtte $5\ldots20\,\mathrm{ms}$-ig (előelfedés) a halk hangok elvesznek.
Használat: a hangtömörítők (MP3, AAC) a nem hallható összetevőket nem kódolják, így sok bitet spórolnak.
""")

C(15, "elmélet", "hallás-látás tétel, Tankönyv 8. fejezet", r"""
A szem ideghártyáján kétféle fényérzékelő sejt van, a pálcikák és a csapok.
Kérdés: Miben különbözik a két sejtfajta, és mi következik ebből a színes képátvitelre?
""", r"""
Pálcikák: a világosságot érzékelik, nagyon érzékenyek, sötétben dolgoznak. Színt nem látnak, ezért sötétben minden szürke.
Csapok: a színt érzékelik, háromféle van (vörös, zöld, kék tartomány), világosban dolgoznak.
Nappal a szem $555\,\mathrm{nm}$-en (zöld) a legérzékenyebb, sötétben ez a kék felé tolódik.
Ezért elég három alapszín a színes képhez: a három csapfajtát kell gerjeszteni.
""")

C(15, "elmélet", "Tankönyv 8.10. feladat", r"""
Két fényforrás spektruma különbözik, a szem mégis egyformának látja a színüket.
Kérdés: Hogyan nevezzük az ilyen színeket, mi az oka, és hogyan használja ki ezt a képátvitel?
""", r"""
Definíció: metamer színek. Különböző spektrumú fények, amelyeket a szem mégis azonos színűnek lát.
Ok: a szemben csak háromféle csap van, a teljes spektrumból csak három számot mér. Ha két fény ugyanazt a három ingert adja, egyformának látjuk.
Ezen alapul a színes TV és a monitor: $R$, $G$, $B$ keverékével ugyanazt az érzetet keltik, mint a valódi, folytonos spektrumú szín.
""")

C(15, "elmélet", "02 régi vizsgák 9., Tankönyv 8.10.", r"""
A mozgókép egymás után vetített állóképekből áll.
Kérdés: Hány kép/s kell a mozgás érzetéhez, mekkora képváltás kell a villogásmentességhez, és mire jó a váltott soros letapogatás?
""", r"""
Mozgásérzet: kb. $16\ldots20$ kép/s-tól.
Villogásmentesség: a fúziós frekvencia felett, kb. $50\ldots60\,\mathrm{Hz}$-től (világosabb képnél nagyobb kell).
Váltott soros letapogatás (interlace): $50$ félkép/s, a páros és a páratlan sorok felváltva. A szem $50\,\mathrm{Hz}$-et lát, ezért nem villog, de csak $\dfrac{50\ \text{félkép/s}}{2}=25$ teljes kép/s sávszélessége kell.
""")

C(15, "elmélet", "Marosi 2016 mg9\\_7", r"""
A TV a világosságjelet ($Y=0{,}3R+0{,}59G+0{,}11B$) és két színkülönbségi jelet visz át, a harmadikat nem.
Kérdés: Miért elég két színkülönbségi jel, és miért éppen az $R-Y$ és a $B-Y$?
""", r"""
A három színkülönbségi jel súlyozott összege mindig nulla:
$$0{,}3(R-Y)+0{,}59(G-Y)+0{,}11(B-Y)=Y-Y=0$$
Eredmény: a harmadik a másik kettőből kiszámolható.
A $G-Y$-t hagyják el: $G-Y=-\frac{0{,}3}{0{,}59}(R-Y)-\frac{0{,}11}{0{,}59}(B-Y)$. A kis együtthatók miatt a visszaállított jel zaja kicsi.
Szürke képnél $R=G=B$, mindkét színkülönbségi jel nulla.
""")

C(15, "elmélet", "Tankönyv 2. fejezet, összefoglaló 01 §9 és §11", r"""
A digitális telefonhálózat a beszédet $8\,\mathrm{kHz}$-cel mintavételezi, és csatornánként $64\,\mathrm{kbit/s}$-os jelet visz.
Kérdés: Honnan jön a $8\,\mathrm{kHz}$-es mintavételi frekvencia és a $64\,\mathrm{kbit/s}$?
""", r"""
A telefonos beszédsáv kb. $300\ldots3400\,\mathrm{Hz}$ (H). Ez az érthetőséghez elég, a felette lévő részt a $B=4\,\mathrm{kHz}$-es sávkorlát levágja.
Mintavétel: Nyquist szerint $f_s\ge2B=2\cdot4\,\mathrm{kHz}=8\,\mathrm{kHz}$.
Képlet: $R_b=f_s\cdot b$, ahol $b=8$ bit/minta
Eredmény: $R_b=8000\,\tfrac{\text{minta}}{\mathrm s}\cdot8\,\text{bit}=64\,\mathrm{kbit/s}$ (G.711, PCM, logaritmikus kvantálással).
GSM-ben a beszédkódoló $20\,\mathrm{ms}$-onként $260$ bitet ad: $R_b=\dfrac{260\,\mathrm{bit}}{20\,\mathrm{ms}}=13\,\mathrm{kbit/s}$, mert a beszéd jól jósolható.
""")

# ================================================================ 16. elmélet: telefónia
C(16, "elmélet", "Tankönyv 9. és 10. fejezet, Marosi 2016 mgM", r"""
Egy GSM-előfizetőt felhívnak. A hálózat előre nem tudja, melyik cellában van a hívott készülék.
Kérdés: Milyen lépésekben találja meg a hálózat a hívott mobilt?
""", r"""
1. A hívó MSC-je a hívott MSISDN-je (hívószáma) alapján, a GMSC-n át, a hívott honos HLR-jéhez fordul: SRI (Send Routing Information).
2. A HLR tudja, melyik MSC/VLR alatt van a hívott (az IMSI és az MSISDN összerendelése csak itt van meg), és útvonal-információt ad.
3. A hívás az adott MSC-hez jut, a VLR megadja a helyterületet.
4. Paging: a helyterület összes BTS-e szólítja a mobilt (TMSI-vel).
5. A mobil válaszol: hitelesítés, csatornakiosztás, kicsengetés.
""")

C(16, "elmélet", "Marosi 2016 mgM\\_4, mgM\\_5", r"""
Egy GSM-előfizető SMS-t küld egy másik előfizetőnek.
Kérdés: Milyen úton, mely hálózati elemeken át jut el az SMS a címzetthez?
""", r"""
1. SUBMIT: MS $\to$ BTS $\to$ BSC $\to$ MSC $\to$ a küldő honos SMSC-je, ez tárolja.
2. Az SMSC lekérdezi a címzett honos HLR-jét (SRI4SM). Számhordozásnál az FNR irányít a jó HLR-hez.
3. ForwardSM: az SMSC a látogatott MSC-nek küldi, onnan paging után TMSI-vel a készülékhez.
4. Kézbesítési jelentés (delivery report) megy vissza a küldőnek.
Ha a címzett nem érhető el, az SMSC tárolja, a HLR pedig feljegyzi, hogy üzenet vár.
""")

C(16, "elmélet", "Marosi 2016 mgM\\_2", r"""
A GSM-hálózat háromféle eljárással követi a mobilok helyét: helyfrissítéssel (location update, LU), hívásátadással (handover, HO) és kereséssel (paging).
Kérdés: Mikor használja a hálózat az egyes eljárásokat, és mi történik közben?
""", r"""
LU (helyfrissítés): ha nincs folyamatban hívás, és a mobil új helyterületre kerül vagy bekapcsol. Emellett időzítve, rendszeresen is. A VLR frissül, VLR-váltáskor a HLR is. Helyterületen belüli cellaváltás nem jár LU-val.
HO (átadás): folyamatban lévő hívásnál cellaváltáskor, a hívás nem szakad meg. A BSC és az MSC intézi.
Paging (keresés): a hálózat keresi a mobilt bejövő hívásnál vagy SMS-nél, a helyterület összes cellájában.
""")

C(16, "elmélet", "összefoglaló 01 §11 (VoIP)", r"""
Egy VoIP-hívást SIP protokollal építenek fel.
Kérdés: Milyen SIP-üzenetek mennek a hívó és a hívott között, mire a beszéd megindul?
""", r"""
1. INVITE (SDP-vel: kodek, IP-cím, port) a hívótól
2. 100 Trying: a kérés megérkezett
3. 180 Ringing: a hívott készülék cseng
4. 200 OK: a hívott felvette
5. ACK: a hívó nyugtázza, és indul a beszéd RTP-csomagokban (UDP felett)
Bontás: BYE, majd 200 OK.
Miért UDP: a TCP újraküldése késleltetést okozna, a valós idejű hangnak a késés rosszabb, mint egy elveszett csomag.
""")

dly = (20 + 1 + 8 * 4.615) * 2
C(16, "számolás", "Marosi 2016, mgM\\_1", r"""
A és B ugyanabban a GSM-hálózatban beszélnek egymással. A beszédkeret $20\,\mathrm{ms}$, a beszédkódolás $1\,\mathrm{ms}$-ig tart. Az átlapolás (interleaving) $8$ TDMA-keretre szórja szét a biteket, egy TDMA-keret $T_\text{TDMA}=4{,}615\,\mathrm{ms}$.
Kérdés: Mekkora késleltetéssel hallja B azt, amit A mond?
""", r"""
Képlet: $\tau=(t_\text{keret}+t_\text{kód}+8\,T_\text{TDMA})\cdot2$
A beszéd kétszer halad át a rádiós szakaszon (A felfelé, B lefelé), innen a $2$-es szorzó.
Behelyettesítés: egy rádiós szakasz $20+1+8\cdot4{,}615=<<n(20+1+8*4.615,1)>>\,\mathrm{ms}$, $\ \tau=<<n(20+1+8*4.615,1)>>\cdot2$
Eredmény: $\tau\approx<<round(dly)>>\,\mathrm{ms}$
Ez a $150\,\mathrm{ms}$-os határon belül van (ITU-T G.114), tehát elfogadható. Az átlapolás a hibacsomókat szétszórja, de késleltetést okoz.
""")


# ================================================================ ÚJ KÁRTYÁK (2026-12-06): hiányzó képletek és telefóniaelmélet
# A K lista végén témakör szerint rendezzük (stabil rendezés), így minden új kártya a saját témakörébe kerül.

# ---- 1. jelek

# ---- 2. mintavétel
C(2, "számolás", "korábbi jegyzet M3-T043 (összefoglaló 01 §2)", r"""
Egy jel két szinuszból áll, az egyik $1\,\mathrm{kHz}$-es, a másik $3\,\mathrm{kHz}$-es. A jelet $f_s=4\,\mathrm{kHz}$-cel mintavételezzük, és $f_s/2=2\,\mathrm{kHz}$-ig áteresztő ideális szűrővel állítjuk vissza.
Kérdés: Milyen frekvenciájú összetevők jelennek meg a kimeneten?
""", r"""
Képlet: az $f$ frekvenciájú összetevő a mintavétel után az $|f-k f_s|$ frekvenciákon is megjelenik ($k$ egész).
Behelyettesítés: a $3\,\mathrm{kHz}$-es összetevő képei $k=1$: $|3-4|=1\,\mathrm{kHz}$, $\ k=2$: $|3-8|=5\,\mathrm{kHz}$, $\ k=-1$: $|3+4|=7\,\mathrm{kHz}$ stb.
A szűrő csak a $2\,\mathrm{kHz}$ alattiakat engedi át: az $1\,\mathrm{kHz}$-es eredetit és a $3\,\mathrm{kHz}$-es összetevő $1\,\mathrm{kHz}$-re esett képét.
Eredmény: a kimeneten csak $1\,\mathrm{kHz}$ van, a két $1\,\mathrm{kHz}$-es összetevő összeadódik. A $3\,\mathrm{kHz}$-es hang eltűnik.
Miért: $3\,\mathrm{kHz}>f_s/2=4/2=2\,\mathrm{kHz}$, ezért átlapolódás (aliasing) történik. Ezt csak a mintavétel elé tett, $2\,\mathrm{kHz}$-ig áteresztő szűrő akadályozza meg.
""")

# ---- 3. forráskódolás
C(3, "kódolás", "Koma 2021, kg06\\_6", r"""
Egy ötfokozatú értékelés jegyeinek valószínűsége csökkenő sorrendben $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac1{16}$ és $\tfrac1{16}$. A jegyeket bináris kóddal tároljuk, egyenletes kóddal jegyenként $3$ bit kellene.
Kérdés: Milyen kóddal lehet átlagosan $2$ bitnél kevesebbel tárolni egy jegyet, és mekkora így az $\bar L$ átlagos kódszóhossz?
""", r"""
Egyenletes kód: $\lceil\log_25\rceil=\lceil2{,}32\rceil=3$ bit/jegy.
Huffman: mindig a két legkisebbet vonjuk össze: $\tfrac1{16}+\tfrac1{16}=\tfrac18$, $\tfrac18+\tfrac18=\tfrac14$, $\tfrac14+\tfrac14=\tfrac12$, $\tfrac12+\tfrac12=1$.
Kódszavak: $0,\ 10,\ 110,\ 1110,\ 1111$
Képlet: $\bar L=\sum p_i\,l_i$
$$\bar L=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac1{16}\cdot4+\tfrac1{16}\cdot4=0{,}5+0{,}5+0{,}375+0{,}25+0{,}25=<<n(1.875,3)>>\ \text{bit}$$
Eredmény: $\bar L=<<n(1.875,3)>>$ bit/jegy, ez kisebb $2$-nél.
Ellenőrzés: $H=\sum p_i\log_2\frac1{p_i}=\tfrac12\log_22+\tfrac14\log_24+\tfrac18\log_28+2\cdot\tfrac1{16}\log_216=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+2\cdot\tfrac1{16}\cdot4=<<n(1.875,3)>>$ bit, tehát $\bar L=H$, és $\eta=\dfrac H{\bar L}=\dfrac{1{,}875}{1{,}875}=1$.
Miért lehet pontos: minden valószínűség $2^{-l_i}$ alakú, ilyenkor $l_i=\log_2\frac1{p_i}$ egész szám.
""")

# ---- 4. hibavédő kódolás
C(4, "kódolás", "összefoglaló 01 §5, ellenőrzött CRC-példa", r"""
Egy ciklikus kód generátorpolinomja $g(x)=x^3+x+1$, bitekben $1011$. Az elküldendő üzenet $1101$.
Kérdés: Mi a hárombites ellenőrző rész (FCS), és mi a teljes kódszó?
""", r"""
Képlet: kódszó $=x^r u(x)+\big[x^r u(x)\bmod g(x)\big]$, $r=3$ a $g(x)$ fokszáma
1. $x^3u(x)$: az üzenet után $r=3$ nulla, $1101\,000$.
2. Írásbeli osztás $1011$-gyel, kivonás helyett XOR ($1\oplus1=0$, $0\oplus1=1$, nincs átvitel). Ha a vezető bit $1$, alá írjuk $1011$-et, XOR, majd lehozzuk a következő bitet:
$$\def\arraystretch{0.9}\begin{array}{ccccccc}1&1&0&1&0&0&0\\1&0&1&1&&&\\\cline{1-4}\rule{0pt}{2.3ex}0&1&1&0&0&&\\&1&0&1&1&&\\\cline{2-5}\rule{0pt}{2.3ex}&0&1&1&1&0&\\&&1&0&1&1&\\\cline{3-6}\rule{0pt}{2.3ex}&&0&1&0&1&0\\&&&1&0&1&1\\\cline{4-7}\rule{0pt}{2.3ex}&&&0&0&0&1\end{array}$$
Eredmény: a maradék az FCS $=001$ (hányados $1111$), a kódszó $1101\,000\oplus001=1101\,001$.
Ellenőrzés: hányados$\,\cdot\,g=1111\cdot1011=1101001$, ez épp a kódszó, maradék $000$.
""")

# ---- 5. antenna
Gp = 4 * pi * pi * 0.25 / 0.1**2
C(5, "számolás", "Marosi 2016, mgP\\_4b", r"""
Egy parabolaantenna tükrének sugara $R=0{,}5\,\mathrm m$, az üzemi frekvencia $f=3\,\mathrm{GHz}$. A hatásos felület a tükör felületével egyezik meg.
Kérdés: Mekkora az antenna $G$ nyeresége?
""", r"""
Képlet: $G=\dfrac{4\pi A_h}{\lambda^2}$, parabolánál $A_h\approx R^2\pi$
Hullámhossz: $\lambda=\dfrac cf=\dfrac{3\cdot10^8\,\mathrm{m/s}}{3\cdot10^9\,\mathrm{Hz}}=0{,}1\,\mathrm m$ ($c$: H)
Hatásos felület: $A_h=R^2\pi=0{,}5^2\cdot\pi=0{,}25\pi\,\mathrm{m^2}$
Behelyettesítés: $G=\dfrac{4\pi\cdot0{,}25\pi}{0{,}1^2}=\dfrac{\pi^2}{0{,}01}=100\,\pi^2$
Eredmény: $G\approx<<round(Gp)>>$, dB-ben $G_\mathrm{dB}=10\lg G=10\lg<<round(Gp)>>\approx<<n(10*log10(Gp),1)>>\,\mathrm{dB}\approx30\,\mathrm{dB}$
Tipp: $\pi^2\approx10$, így fejben $G\approx100\cdot10=1000$, és $10\lg1000=30\,\mathrm{dB}$. A nyereség a frekvencia négyzetével nő, azonos tükörrel.
""")

# ---- 6. kétutas
C(6, "számolás", "Koma 2021, kg04\\_3", r"""
Kétutas terjedésnél a vevőantennát függőlegesen mozgatjuk. A vett teljesítmény eközben $P_{\min}=10\,\mathrm{nW}$ és $P_{\max}=90\,\mathrm{nW}$ között ingadozik. A visszavert hullám ellenfázisba fordul.
Kérdés: Mekkora a talaj $\Gamma$ reflexiós tényezője?
""", r"""
Képlet: $\dfrac{E_{\max}}{E_{\min}}=\dfrac{1+|\Gamma|}{1-|\Gamma|}$, és a térerősség a teljesítmény négyzetgyöke.
Behelyettesítés: $\dfrac{E_{\max}}{E_{\min}}=\sqrt{\dfrac{90}{10}}=3$
Rendezve: $1+|\Gamma|=3-3|\Gamma|\ \Rightarrow\ |\Gamma|=\dfrac{3-1}{3+1}$
Eredmény: $|\Gamma|=0{,}5$, és mivel a visszavert hullám ellenfázisú, $\Gamma=-0{,}5$.
Csapda: a teljesítményarányt ($9$) nem szabad közvetlenül a képletbe írni, előbb gyököt kell vonni belőle.
""")

# ---- 7. analóg moduláció
C(7, "számolás", "Marosi 2016, mg6\\_6", r"""
Egy FM-jel fázislökete (modulációs indexe) $\Phi_D=3{,}4\,\mathrm{rad}$, a moduláló jel $f_m=20\,\mathrm{kHz}$-es szinusz.
Kérdés: Mekkora a jel $B$ sávszélessége a Carson-szabály és a pontosabb (Bessel-függvényes) becslés szerint?
""", r"""
Frekvencialöket: $f_D=\Phi_D f_m=3{,}4\cdot20=68\,\mathrm{kHz}$
Képlet: Carson: $B\approx2\,(f_D+f_m)$, pontosabban $B\approx2f_m\left(1+\Phi_D+\sqrt{\Phi_D}\right)$
Behelyettesítés: $2\,(68+20)=2\cdot88$, illetve $2\cdot20\cdot(1+3{,}4+\sqrt{3{,}4})=40\cdot(4{,}4+<<n(sqrt(3.4))>>)$
Eredmény: Carson szerint $B\approx176\,\mathrm{kHz}$, a pontosabb becsléssel $B\approx<<round(2*20*(1+3.4+sqrt(3.4)))>>\,\mathrm{kHz}$.
Jelentése: a Carson-szabály durvább, kisebb értéket ad. Keskenysávú FM: $\Phi_D<0{,}1$, szélessávú: $\Phi_D>10$.
""")

# ---- 8. PAM
from statistics import NormalDist
pe2 = NormalDist().cdf(-4)
C(8, "számolás", "tárgyi képletgyűjtemény (Infokommunikáció-képletek-FINAL)", r"""
Egy bináris PAM-rendszerben a minta távolsága a döntési küszöbtől $h_0$. A vevőben Gauss-eloszlású zaj van, a szórása $\sigma$, és $h_0/\sigma=4$. Táblázatból: $\Phi(-4)\approx<<n(pe2*1e5)>>\cdot10^{-5}$, ahol $\Phi$ a standard normális eloszlásfüggvény.
Kérdés: Mekkora a $p$ bithiba-valószínűség, és mekkora lenne négyszintű PAM-nál ugyanekkora $h_0$ mellett?
""", r"""
Hiba akkor van, ha a zaj a mintát a küszöb rossz oldalára viszi, vagyis $h_0$-nál nagyobb és ellentétes előjelű.
Képlet: kétszintű: $p=\Phi\!\left(-\dfrac{h_0}{\sigma}\right)$. $L$ szintű: $p=2\cdot\dfrac{L-1}{L}\cdot\Phi\!\left(-\dfrac{h_0}{\sigma}\right)$, $L$ a szintek száma
Behelyettesítés: kétszintű: $p=\Phi(-4)$. $\ L=4$: $p=2\cdot\dfrac{4-1}{4}\cdot\Phi(-4)=1{,}5\cdot<<n(pe2*1e5)>>\cdot10^{-5}$
Eredmény: kétszintű: $p\approx<<n(pe2*1e5,1)>>\cdot10^{-5}$, négyszintű: $p\approx<<n(1.5*pe2*1e5,1)>>\cdot10^{-5}$
Miért $1{,}5$-szörös: a két szélső szint csak egy irányba tévedhet, a két belső mindkét irányba.
Csapda: a TMIT-gyakorlat $\Phi$-je a komplementer függvény, ott ugyanez $\Phi(4)$. Írd le, melyiket használod.
""")

C(8, "számolás", "összefoglaló 01 §6, ellenőrzött duobináris példa", r"""
Duobináris (Nyquist II.) átvitelnél az adó előbb prekódol: $b_k=a_k\oplus b_{k-1}$, a kezdőérték $b_0=0$. Az átvitt szint $c_k=b_k+b_{k-1}\in\{0,1,2\}$. Az elküldendő bitsor $a=1011001$.
Kérdés: Milyen $c_k$ szintsorozat megy át a vonalon, és hogyan kapja vissza a vevő a biteket?
""", r"""
Képlet: $b_k=a_k\oplus b_{k-1}$ ($b_0=0$), és $c_k=b_k+b_{k-1}$
Számolva: például $b_1=a_1\oplus b_0=1\oplus0=1$, $\ c_1=b_1+b_0=1+0=1$, majd $b_2=a_2\oplus b_1=0\oplus1=1$, $\ c_2=b_2+b_1=1+1=2$, és így tovább:
$$\begin{array}{c|ccccccc}k&1&2&3&4&5&6&7\\\hline a_k&1&0&1&1&0&0&1\\b_k=a_k\oplus b_{k-1}&1&1&0&1&1&1&0\\c_k=b_k+b_{k-1}&1&2&1&1&2&2&1\end{array}$$
Eredmény: $c=1,2,1,1,2,2,1$. A vevő $a_k=c_k\bmod2$ alapján dönt: $1\to1$, $0$ és $2\to0$, így $1011001$ jön vissza.
Miért jó a prekódolás: a vevő minden szimbólumról önállóan dönt, egy hibás döntés nem terjed tovább.
Ára: két szint helyett három van, ezért azonos csúcsértéknél kisebb a zajtartalék. Cserébe a sávszélesség $1/(2T)$ lehet.
""")

C(8, "számolás", "5-ösöm 11. oldal (Tankönyv o3.3)", r"""
Egy elemi jel spektruma $0{,}8\,\mathrm{MHz}$-ig állandó, onnan $1{,}2\,\mathrm{MHz}$-ig nullára csökken, és $1\,\mathrm{MHz}$-en éppen a fele. A rendszer négyszintű.
Kérdés: Mekkora $R_s=1/T$ jelzési sebességgel nincs ISI, mekkora így az $R_b$ bitsebesség, és mekkora az $\alpha$ lekerekítés?
""", r"""
Jelölés: $T$ a jelzési idő, $R_s=1/T$ a jelzési (szimbólum)sebesség, egysége a baud ($\mathrm{Bd}$ = szimbólum/s); $R_b$ a bitsebesség (a tankönyvben $v$). $M=4$ a szintek száma (négyszintű jel).
Nyquist-feltétel: nincs ISI, ha a lecsengés az $\dfrac1{2T}$ pontra szimmetrikus. Ott a spektrum éppen a felére esett.
Rendezve: $\dfrac1{2T}=1\,\mathrm{MHz}\ \Rightarrow\ \dfrac1T=2\cdot1\,\mathrm{MHz}=2\,\mathrm{MBd}$
Képlet: $R_b=R_s\log_2M$
Behelyettesítés: $R_b=2\cdot10^6\,\mathrm{Bd}\cdot\log_24=2\cdot10^6\cdot2\,\mathrm{bit/s}$
Képlet: alapsávban a sávszélesség $B=\dfrac{1+\alpha}{2T}$, ez a spektrum vége: $B=1{,}2\,\mathrm{MHz}$
Rendezve: $\alpha=\dfrac{B}{1/(2T)}-1$
Behelyettesítés: $\alpha=\dfrac{1{,}2\,\mathrm{MHz}}{1\,\mathrm{MHz}}-1$
Eredmény: $R_s=1/T=2\,\mathrm{MBd}$, $R_b=4\,\mathrm{Mbit/s}$, $\alpha=0{,}2$ ($20\,\%$)
""")

# ---- 9. digitális moduláció
C(9, "számolás", "Tankönyv 7.9. (36-QAM négyzetrácson)", r"""
Egy 36-QAM konstelláció pontjai $6\times6$-os négyzetrácson vannak, a koordináták $\pm1$, $\pm3$ és $\pm5$.
Kérdés: Mekkora a jel $P_\text{átl}$ átlagteljesítménye, és mekkora a csúcs- és az átlagteljesítmény aránya (PAPR)?
""", r"""
Képlet: négyzetes $M$-QAM-nál ($M$ a pontok száma, koordináták $\pm1,\pm3,\ldots$) $P_\text{átl}=\dfrac{2(M-1)}{3}$
Behelyettesítés: $P_\text{átl}=\dfrac{2\cdot(36-1)}{3}=\dfrac{70}{3}=<<n(70/3)>>$
Csúcs: a sarokpont $(5,5)$, ennek teljesítménye $P_\text{csúcs}=5^2+5^2=50$.
Képlet: $\mathrm{PAPR}=\dfrac{P_\text{csúcs}}{P_\text{átl}}$, dB-ben $10\lg\mathrm{PAPR}$
Eredmény: $\mathrm{PAPR}=\dfrac{50}{<<n(70/3)>>}=<<n(50*3/70)>>$, vagyis $10\lg<<n(50*3/70)>>=<<n(10*log10(50*3/70),1)>>\,\mathrm{dB}$
Ellenőrzés: egy tengelyen a négyzetek átlaga $\dfrac{1^2+3^2+5^2}{3}=\dfrac{35}3$, két tengelyre $2\cdot\dfrac{35}3=\dfrac{70}3$ ✓. 16-QAM-nál $P_\text{átl}=\dfrac{2\cdot15}{3}=10$.
""")

C(9, "elmélet", "Koma ea05 (többszörös hozzáférés)", r"""
Egy rádiós rendszerben sok felhasználó osztozik ugyanazon a frekvenciasávon.
Kérdés: Hogyan választja szét a felhasználókat az FDMA, a TDMA, a CDMA és az OFDMA?
""", r"""
FDMA: minden felhasználó saját frekvenciasávot kap. A sávok között védősáv kell, hogy ne zavarják egymást.
TDMA: ugyanazon a vivőn felváltva adnak, mindenki a saját időrésében. Pontos időzítés kell (GSM: $8$ időrés).
CDMA: mindenki egyszerre és ugyanabban a sávban ad, de más szórókóddal. A vevő a saját kódjával szorozva és szűrve választja ki a jelét.
OFDMA: sok, egymásra ortogonális alvivő, ezeket osztják ki a felhasználók között. Az alvivők egymástól $1/T_0$ távolságra vannak ($T_0$ a hasznos szimbólumidő), FFT-vel szétválaszthatók, és nem kell köztük védősáv.
Ökölszabály: FDMA frekvenciában, TDMA időben, CDMA kóddal, OFDMA alvivőkkel oszt.
""")

# ---- 10. hang
Lsum = 10 * log10(10**8.2 + 2 * 10**8.5)
C(10, "számolás", "összefoglaló 01 §12 (akusztika)", r"""
Egy teremben három, egymástól független zajforrás szól. Külön-külön mérve a hangnyomásszintjük $L_1=82\,\mathrm{dB}$, $L_2=85\,\mathrm{dB}$ és $L_3=85\,\mathrm{dB}$.
Kérdés: Mekkora az $L$ eredő hangnyomásszint, ha mindhárom egyszerre szól?
""", r"""
Független forrásoknál nem a dB-értékek, hanem az intenzitások adódnak össze.
Képlet: $L=10\lg\displaystyle\sum_i10^{L_i/10}$
Behelyettesítés: $L=10\lg\left(10^{82/10}+2\cdot10^{85/10}\right)=10\lg\left(10^{8{,}2}+2\cdot10^{8{,}5}\right)$
Eredmény: $L\approx<<n(Lsum,1)>>\approx89\,\mathrm{dB}$
Ökölszabály: két egyforma forrás $+10\lg2\approx+3\,\mathrm{dB}$ ($85+3=88$). A $82\,\mathrm{dB}$-es harmadik ennél $88-82=6\,\mathrm{dB}$-lel halkabb, és $10\lg\left(1+10^{-6/10}\right)\approx<<n(10*log10(1+10**-0.6),1)>>\,\mathrm{dB}$-t ad hozzá.
Csapda: $82+85+85=252\,\mathrm{dB}$ értelmetlen. A dB-eket soha nem adjuk össze közvetlenül.
""")

# ---- 11. műsorszórás
vbT = 6048 / (1.25 * 896e-6) * 6 * 0.75 * 188 / 204
C(11, "számolás", "5-ösöm P.9.2 (DVB-T)", r"""
Egy DVB-T multiplex $6817$ vivőt használ, ebből $6048$ visz adatot. A hasznos szimbólumidő $T_0=896\,\mu\mathrm s$, a védőintervallum ennek $1/4$-e. A moduláció 64-QAM, a belső hibavédő kód aránya $3/4$, a külső kód RS$(204,188)$.
Multiplex = egy frekvencián, egy OFDM-jelben együtt sugárzott műsorok csomagja; a vivők itt az OFDM alvivői.
Kérdés: Mekkora a multiplex $R_b$ nettó bitsebessége?
""", r"""
Képlet: $R_s=\dfrac{k}{(1+GI)\,T_0}$, a másodpercenként átvitt QAM-szimbólumok száma. $k$ az adatvivők száma, $GI$ a védőintervallum aránya, $(1+GI)\,T_0$ egy OFDM-szimbólum teljes hossza.
Behelyettesítés: $R_s=\dfrac{6048}{(1+1/4)\cdot896\cdot10^{-6}\,\mathrm s}=\dfrac{6048}{1{,}25\cdot896\cdot10^{-6}\,\mathrm s}=<<n(6048/(1.25*896e-6)/1e6,1)>>\cdot10^6\,\mathrm{Bd}$
Képlet: $R_b=R_s\cdot\log_2M\cdot\text{FEC}\cdot\dfrac{188}{204}$, ahol $M=64$, $\log_264=6$ bit/szimbólum, $\text{FEC}=3/4$ a belső kód aránya
Behelyettesítés: $R_b=<<n(6048/(1.25*896e-6)/1e6,1)>>\cdot10^6\,\mathrm{Bd}\cdot6\cdot\frac34\cdot\frac{188}{204}$
Eredmény: $R_b\approx<<n(vbT/1e6,1)>>\,\mathrm{Mbit/s}$
A sávszélesség $B=\dfrac{n+1}{T_0}$, ahol $n=6817$ a vivők száma: $B=\dfrac{6817+1}{896\,\mu\mathrm s}\approx<<n(6818/896e-6/1e6,2)>>\,\mathrm{MHz}$, ez elfér a $8\,\mathrm{MHz}$-es csatornában.
""")

C(11, "elmélet", "Tankönyv 9.10., Marosi 2016 mg13\\_3", r"""
Egyfrekvenciás hálózatban (SFN) több DVB-T adó szinkronban, ugyanazon a frekvencián sugározza ugyanazt a műsort. A DVB-T védőintervalluma $T_{GI}=224\,\mu\mathrm s$.
Kérdés: Miért nem zavarják egymást az adók, és legfeljebb mekkora útkülönbség engedhető meg köztük?
""", r"""
A vevőben a többi adó jele késleltetett visszhangként jelenik meg.
Az OFDM szimbólumai hosszúak, és védőintervallum előzi meg őket. A védőintervallumon belül érkező visszhang nem okoz ISI-t, sőt a teljesítménye hasznosul.
Képlet: $\Delta l=c\,T_{GI}$ ($c$: H)
Behelyettesítés: $\Delta l=3\cdot10^8\,\mathrm{m/s}\cdot224\cdot10^{-6}\,\mathrm s$
Eredmény: $\Delta l\approx<<n(3e8*224e-6/1e3,1)>>\,\mathrm{km}$
Összevetés: a DAB $246\,\mu\mathrm s$-os védőintervallumával $\Delta l=c\,T_{GI}=3\cdot10^8\cdot246\cdot10^{-6}\,\mathrm m=<<n(3e8*246e-6/1e3,1)>>\,\mathrm{km}$.
""")

C(11, "számolás", "ALL-IN, Tankönyv 9.4. (műholdvevő)", r"""
Egy műholdvevő a $10{,}7\ldots11{,}7\,\mathrm{GHz}$-es sávot egyetlen, állandó frekvenciájú oszcillátorral keveri le az $1\ldots2\,\mathrm{GHz}$-es beltéri sávba. Az oszcillátor a vett sáv alatt van (alsó keverés).
Kérdés: Mekkora az $f_o$ oszcillátorfrekvencia, és hol van a tükörfrekvenciák sávja?
""", r"""
Alsó keverésnél a kimenet $f_{KF}=f_v-f_o$. A sáv alja az $1$, a teteje a $2\,\mathrm{GHz}$-re kerül.
Képlet: $f_o=f_v-f_{KF}$
Behelyettesítés: $f_o=10{,}7-1=11{,}7-2$
Eredmény: $f_o=9{,}7\,\mathrm{GHz}$, a tükörfrekvenciák sávja $f_t=f_o-f_{KF}=9{,}7-(1\ldots2)=7{,}7\ldots8{,}7\,\mathrm{GHz}$.
Miért ott: a tükör az oszcillátor másik oldalán, a vett jeltől $2f_{KF}$-re van, mert onnan is $1\ldots2\,\mathrm{GHz}$ különbség jön ki.
Összevetés: felső keveréssel $f_{KF}=f_o-f_v$, a sáv megfordul ($10{,}7\to2$, $11{,}7\to1\,\mathrm{GHz}$), így $f_o=f_v+f_{KF}=10{,}7+2=12{,}7\,\mathrm{GHz}$, a tükörfrekvenciák pedig $f_o+f_{KF}=12{,}7+(1\ldots2)=13{,}7\ldots14{,}7\,\mathrm{GHz}$-en vannak.
""")

# ---- 12. GSM
C(12, "elmélet", "Koma 2021, ea13 (vizsgafelkészítő) 6. példa", r"""
Egy GSM-szolgáltató sík terepen $N=7$-es klaszterekkel tervez ($N$: klaszterméret, frekvencia-újrahasznosítási tényező, FRF).
Kérdés: Hogyan épül fel egy klaszter, mire való az $N$, és mi a nagy $N$ előnye és hátránya a kicsihez képest?
""", r"""
Klaszter: $7$ szomszédos hatszögletű cella, egy középső és körülötte hat. Mindegyik más vivőket kap. A klaszterek ugyanígy ismétlődnek, a szomszéd klaszterben az azonos sorszámú cella ugyanazokat a frekvenciákat használja.
Jelentése: $N$ megadja, hány részre osztjuk a vivőket, egy cellára $K/N$ vivő jut.
Nagy N előnye: messzebb van a legközelebbi azonos frekvenciájú (társcsatornás) cella, kisebb a zavar, jobb a jel/interferencia viszony.
Nagy N hátránya: egy cellára kevesebb vivő, így kevesebb egyidejű beszélgetés jut.
Az előadás szerint: $N=3$ a gyakorlatban nem jellemző, $N=7$ és $N=12$ igen.
Kiegészítés (nem vizsgaanyag, a hatszögek geometriájából): $N$ csak $i^2+ij+j^2$ alakú lehet ($1,3,4,7,12,\ldots$), és az azonos frekvenciájú cellák középpontjainak távolsága $D=R\sqrt{3N}$, ahol $R$ a cellasugár. $N=7$: $D=R\sqrt{21}\approx<<n(sqrt(21))>>\,R$, $N=12$: $D=6R$.
""")

C(12, "számolás", "Marosi 2016 mgM\\_0, Koma ea10", r"""
A GSM-mobil a beszédet $8\,\mathrm{kHz}$-cel mintavételezi, $13$ bites mintákkal. A beszédkódoló $20\,\mathrm{ms}$-onként $260$ bitet ad, a hibavédő kódolás ezt $456$ bitre növeli.
Kérdés: Mekkora a bitsebesség a mintavétel után, a beszédkódoló kimenetén és a hibavédő kódolás után?
""", r"""
Képlet: mintavétel után $R_b=f_s\cdot b$ ($b$: bit/minta), keretenként $R_b=\dfrac{\text{bitek}}{\text{keretidő}}$
Behelyettesítés: $R_b=8000\,\tfrac1{\mathrm s}\cdot13\,\text{bit}$, $\ \dfrac{260\,\mathrm{bit}}{20\cdot10^{-3}\,\mathrm s}$, illetve $\dfrac{456\,\mathrm{bit}}{20\cdot10^{-3}\,\mathrm s}$
Eredmény: $104\,\mathrm{kbit/s}\to13\,\mathrm{kbit/s}$ (beszédkódoló) $\to22{,}8\,\mathrm{kbit/s}$ (hibavédelemmel)
A $456$ bit $4$ burstbe kerül, burstönként $\dfrac{456}{4}=114$ bit. Egy TDMA-keret $4{,}615\,\mathrm{ms}$ (H), egy időrés $\dfrac{4{,}615\,\mathrm{ms}}{8}\approx577\,\mu\mathrm s$.
""")

C(12, "számolás", "Marosi 2016, mgM\\_3", r"""
Egy SMS hasznos része $140\,\mathrm{byte}$. Egy $160$ karakteres, ékezetes betűket is tartalmazó üzenetet küldünk, ezért karakterenként $16$ bites kódolás kell. Összefűzött üzenetnél egy rész $67$ karaktert visz.
Kérdés: Hány SMS-be kerül az üzenet?
""", r"""
Képlet: $\text{karakter/SMS}=\dfrac{\text{hasznos bitek}}{\text{bit/karakter}}$
Egy SMS ékezetes karakterekkel: $\dfrac{140\cdot8}{16}=\dfrac{1120}{16}=70$ karakter. A $160$ karakter ebbe nem fér bele.
Összefűzéskor minden rész elején fejléc van, ezért egy rész csak $67$ karaktert visz.
Képlet: $\text{részek}=\left\lceil\dfrac{\text{karakterek}}{67}\right\rceil$
Behelyettesítés: $\left\lceil\dfrac{160}{67}\right\rceil=\lceil<<n(160/67)>>\rceil$
Eredmény: $3$ SMS
Összevetés: $7$ bites (ékezet nélküli) karakterekkel $\dfrac{140\cdot8}{7}=\dfrac{1120}{7}=160$ karakter, az üzenet $1$ SMS lenne.
""")

# ---- 13. VoIP
C(13, "számolás", "Koma 2021, kg12\\_2", r"""
Egy VoIP-hívás G.729 kodeket használ, amely $t_{sz}=10\,\mathrm{ms}$ alatt $L_{sz}=10\,\mathrm{byte}$ beszédet ad. A kódolási és a dekódolási késleltetés egyaránt $5\,\mathrm{ms}$. A vonal $2\,\mathrm{Mbit/s}$-os, egy csomag továbbítása kb. $0{,}4\,\mathrm{ms}$. A hívás $20\,000\,\mathrm{km}$-re megy, a terjedési késleltetés $100\,\mathrm{ms}$, a sorban állás $10\,\mathrm{ms}$. A teljes késleltetés $150\,\mathrm{ms}$ alatt maradjon.
Kérdés: Legfeljebb hány szegmenst ($n$) tehetünk egy csomagba?
""", r"""
Jelölés: a késleltetés hat része az út sorrendjében. Zárójelben Koma jelölése, a vizsgán ezzel találkozhatsz.
$t_\text{csomagolás}=n\,t_{sz}$ (várunk $n$ szegmensre), $t_\text{kódolás}$ ($p_d$), $t_\text{továbbítás}$ ($T$, a csomag kiküldése a vonalra), $t_\text{terjedés}$ ($\tau$, a tankönyvben $\gamma$), $t_\text{sor}$ ($t_r$, várakozás a routerekben), $t_\text{dekódolás}$ ($p_d$).
Képlet: $t_\text{össz}=n\,t_{sz}+t_\text{kódolás}+t_\text{továbbítás}+t_\text{terjedés}+t_\text{sor}+t_\text{dekódolás}$ (Kománál $\delta=n\,t_{sz}+p_d+T+\tau+t_r+p_d$)
Behelyettesítés: $t_\text{össz}=10n+5+0{,}4+100+10+5=120{,}4+10n\ \mathrm{ms}$
Rendezve: $120{,}4+10n<150\ \Rightarrow\ n<\dfrac{150-120{,}4}{10}=2{,}96$
Eredmény: $n\le2$ ($n=2$: $120{,}4+10\cdot2=140{,}4\,\mathrm{ms}$, $n=3$: $120{,}4+10\cdot3=150{,}4\,\mathrm{ms}$, már túl sok)
Sávszélesség $n=2$-nél (a $L_\text{fej}=47\,\mathrm{byte}$-os fejrész feltevés, a többi VoIP-feladatból): $r_{cs}=\dfrac1{n\,t_{sz}}=\dfrac1{2\cdot10\,\mathrm{ms}}=50$ csomag/s, $B_c=(n\,L_{sz}+L_\text{fej})\cdot8\cdot r_{cs}=(20+47)\cdot8\cdot50=26{,}8\,\mathrm{kbit/s}$.
""")

# ---- 14. Erlang
C(14, "számolás", "Marosi 2016, mg10\\_4", r"""
Egy rádiós csatornán $50$ mobil osztozik, egyszerre csak egy beszélhet. Mobilonként óránként átlagosan $0{,}4$ hívás indul, egy hívás átlagosan $1$ percig tart. Aki foglaltat kap, nem vár.
Kérdés: Mekkora a $P_B$ blokkolási valószínűség?
""", r"""
Képlet: $A=\lambda h$, és $N=1$ kiszolgálónál az Erlang-B képlet $P_B=\dfrac{A}{1+A}$
Behelyettesítés: $\lambda=\text{mobilok}\cdot\text{hívás/óra}=50\cdot0{,}4=20$ hívás/óra, $h=1\,\text{perc}=\frac1{60}$ óra, $A=20\cdot\dfrac1{60}=\dfrac13\,\mathrm{Erl}$
Számolva: $P_B=\dfrac{1/3}{1+1/3}=\dfrac{1/3}{4/3}=\dfrac14$
Eredmény: $P_B=25\,\%$
Lebonyolított forgalom: $Y=A(1-P_B)=\frac13\cdot\left(1-\frac14\right)=\frac13\cdot\frac34=\frac14\,\mathrm{Erl}$, a csatorna az idő negyedében foglalt.
""")

C(14, "számolás", "Marosi 2016, mg10\\_2, mg10\\_3", r"""
A hívásokat megkezdett percenként $20\,\mathrm{Ft}$-tal számlázzák. A hívások hossza exponenciális eloszlású, átlagosan $2$ perc ($\mu=0{,}5$ /perc).
Kérdés: Átlagosan mennyibe kerül egy hívás?
""", r"""
A hívás hossza átlagosan $h=2$ perc, ezért $\mu=\dfrac1h=\dfrac12=0{,}5$ /perc.
Annak valószínűsége, hogy a hívás a $k$-adik percben ér véget: $e^{-\mu(k-1)}-e^{-\mu k}$ ($k=1$: $1-e^{-0{,}5}=<<n(1-exp(-0.5),3)>>$, $k=2$: $e^{-0{,}5}-e^{-1}=<<n(exp(-0.5)-exp(-1),3)>>$, ...).
Képlet: a megkezdett percek várható száma $E=\dfrac{1}{1-e^{-\mu}}$, a díj $E\cdot20\,\mathrm{Ft}$
Behelyettesítés: $E=\dfrac{1}{1-e^{-0{,}5}}=\dfrac1{<<n(1-exp(-0.5),3)>>}=<<n(1/(1-exp(-0.5)),2)>>$ perc
Eredmény: $<<n(1/(1-exp(-0.5)),2)>>\cdot20\approx<<n(20/(1-exp(-0.5)),1)>>\,\mathrm{Ft}$
Összevetés: másodperc alapú számlázással $h\cdot20=2\cdot20=40\,\mathrm{Ft}$ lenne. A különbség a megkezdett perc felfelé kerekítéséből jön.
""")

C(14, "számolás", "Marosi 2016, mg10\\_1", r"""
Két digitális központ E1-es vonallal kapcsolódik, mindkettőnek saját órája van. Az órák pontossága $\delta=\pm1\,\mathrm{ppm}$, a keretfrekvencia $f_0=8\,\mathrm{kHz}$.
Kérdés: Legrosszabb esetben milyen gyakran csúszik meg egy keret?
""", r"""
Legrosszabb eset: az egyik óra $+\delta$-val siet, a másik $-\delta$-val késik, a különbség $2\delta=2\cdot10^{-6}$.
Képlet: $T=\dfrac{1}{2\delta f_0}$ (ennyi idő alatt gyűlik össze egy teljes keretnyi eltérés)
Behelyettesítés: $T=\dfrac{1}{2\cdot10^{-6}\cdot8000\,\mathrm{Hz}}=\dfrac1{0{,}016}\,\mathrm s$
Eredmény: $T=62{,}5\,\mathrm s$, vagyis kb. percenként egy keretcsúszás.
Miért baj: a csúszáskor egy keret ($\dfrac1{f_0}=\dfrac1{8000\,\mathrm{Hz}}=125\,\mu\mathrm s$) elveszik vagy megduplázódik. Ezért szinkronizálják a központokat egy közös órához.
""")

C(14, "számolás", "5-ösöm 30. oldal (Tankönyv o10.4)", r"""
Egy üzletbe átlagosan $10$ percenként érkezik egy vásárló. Egyszerre $4$ vásárló fér be, aki nem fér be, nem vár. Átlagosan $0{,}6$ vásárló van bent, és a visszautasítás valószínűsége $P_B=0{,}2\,\%$.
Kérdés: Mekkora a $h$ átlagos kiszolgálási idő?
""", r"""
A bent lévők átlagos száma a lebonyolított forgalom: $Y=A(1-P_B)$.
Rendezve: $A=\dfrac{Y}{1-P_B}=\dfrac{0{,}6}{1-0{,}002}=\dfrac{0{,}6}{0{,}998}=<<n(0.6/0.998,3)>>\,\mathrm{Erl}$
Képlet: $A=\lambda h\ \Rightarrow\ h=\dfrac A\lambda$, ahol $\lambda=\dfrac1{10\,\text{perc}}=0{,}1$ /perc
Behelyettesítés: $h=\dfrac{<<n(0.6/0.998,3)>>}{0{,}1\,\text{/perc}}$
Eredmény: $h\approx6\,\mathrm{perc}$
Csapda: a $10$ perc nem $\lambda$, hanem $1/\lambda$, a két érkezés közti átlagos idő.
""")

ADT = 60000 / 3600 * 10
NDT = 1
while erlb(ADT, NDT) > 0.002: NDT += 1
C(14, "számolás", "vizsga 2016.01.05., 3.", r"""
Egy telefonközpontban minden tárcsázáshoz egy DTMF-vevő kell, a tárcsázás átlagosan $h=10\,\mathrm s$-ig tart. Óránként $60\,000$ hívás érkezik, a blokkolás legfeljebb $P_B=0{,}2\,\%$ lehet.
Erlang-B táblázat, $A=167\,\mathrm{Erl}$: $N=<<NDT-1>>$: $<<n(erlb(167,NDT-1)*100,3)>>\,\%$, $\ N=<<NDT>>$: $<<n(erlb(167,NDT)*100,3)>>\,\%$.
Kérdés: Legalább hány DTMF-vevő ($N$) kell?
""", r"""
Képlet: $A=\lambda h$ (azonos időegységben)
Behelyettesítés: $A=\dfrac{60\,000}{3600\,\mathrm s}\cdot10\,\mathrm s=<<n(ADT/10,2)>>\,\tfrac1{\mathrm s}\cdot10\,\mathrm s=<<n(ADT,1)>>\,\mathrm{Erl}$
Táblázatból: $A$-t felfelé kerekítjük, $167\,\mathrm{Erl}$. $N=<<NDT-1>>$: $<<n(erlb(167,NDT-1)*100,3)>>\,\%>0{,}2\,\%$ ✗, $\ N=<<NDT>>$: $<<n(erlb(167,NDT)*100,3)>>\,\%\le0{,}2\,\%$ ✓
Eredmény: $N=<<NDT>>$
Kihasználtság: $a=\dfrac AN\,(1-P_B)=\dfrac{<<n(ADT,1)>>}{<<NDT>>}\cdot(1-<<n(erlb(ADT,NDT),4)>>)\approx<<round(ADT*(1-erlb(ADT,NDT))/NDT*100)>>\,\%$
Csapda: a táblázatban felfelé ($167\,\mathrm{Erl}$) kell kerekíteni, a $166$-tal kapott $197$ kevés.
DTMF: minden gomb egy alsó ($697\ldots941\,\mathrm{Hz}$) és egy felső ($1209\ldots1633\,\mathrm{Hz}$) frekvencia összege.
""")

# ---- 16. telefónia, fogalmak (legalább három fogalom kártyánként)
C(16, "elmélet", "Tankönyv 9.4. és 10.6. (5-ösöm, ALL-IN)", r"""
A GSM-hálózat négy adatbázist használ: HLR, VLR, AuC és EIR.
Kérdés: Mit tárolnak, és mire valók az egyes adatbázisok?
""", r"""
HLR: honi előfizetői adatbázis. Az előfizető törzsadatai, és hogy éppen melyik VLR területén van. Csak itt van meg az IMSI és a hívószám összerendelése.
VLR: látogatói adatbázis. A területén éppen tartózkodó mobilok ideiglenes adatai (például a TMSI és a helyterület).
AuC: hitelesítési központ. A SIM titkos kulcsát ($K_i$) tárolja, és előállítja a RAND, SRES, $K_c$ hármasokat.
EIR: készülék-nyilvántartás. IMEI-listák: fehér (engedélyezett), fekete (tiltott, például lopott), szürke (megfigyelt, de használható).
""")

C(16, "elmélet", "Tankönyv 9.4. (betűszavak)", r"""
A GSM-hálózat elemei között van a BTS, a BSC, az MSC és a GMSC.
Kérdés: Mi az egyes elemek feladata?
""", r"""
BTS: bázisállomás. A rádiós adó-vevő egy cellában, ezzel beszél közvetlenül a mobil.
BSC: bázisállomás-vezérlő. Több BTS-t irányít, kiosztja a rádiós csatornákat, és intézi a hívásátadás egy részét.
MSC: mobil kapcsolóközpont. Hívásirányítás és kapcsolás, mellette a VLR.
GMSC: átjáró MSC. A hálózatba kívülről érkező hívást fogadja, és lekérdezi a hívott HLR-jét.
Ökölszabály: egy esemény (hívásindítás, bontás) először a kezdeményező mobil saját BTS-én jelenik meg.
""")

C(16, "elmélet", "összefoglaló 01 §9 (azonosítók)", r"""
A GSM-ben egy előfizetőhöz és a készülékéhez négyféle azonosító tartozik: IMSI, IMEI, MSISDN és TMSI.
Kérdés: Mit azonosítanak az egyes azonosítók, és hol használják őket?
""", r"""
IMSI: az előfizető nemzetközi azonosítója, a SIM-en van. A hálózaton belül ez azonosítja az előfizetést.
IMEI: a készülék gyári azonosítója. Az EIR ezt ellenőrzi.
MSISDN: a hívószám. Ezt tárcsázzák, a HLR rendeli hozzá az IMSI-t.
TMSI: ideiglenes, $32$ bites azonosító, a VLR osztja ki. A rádiós szakaszon (például pagingnél) ezt küldik az IMSI helyett, hogy az előfizető ne legyen követhető.
""")

C(16, "elmélet", "Tankönyv 9.4. és 10.6. (VAD, FNR, FDM, TDM)", r"""
A GSM-ről három állítást kell megmagyarázni: hangaktivitás-érzékelést (VAD) használ, FDM-et és TDM-et is alkalmaz, és van FNR-adatbázisa.
Kérdés: Mit jelent a VAD, mit jelent az FDM és a TDM együttes használata, és mire való az FNR?
""", r"""
VAD: felismeri a beszédszünetet, ilyenkor a mobil nem ad. GSM-ben az akkumulátort és a rádiós interferenciát kíméli, VoIP-ban kevesebb csomag megy. A vevő komfortzajt állít elő, hogy a vonal ne tűnjön megszakadtnak.
FDM: a sáv $200\,\mathrm{kHz}$-es vivőkre van osztva.
TDM: minden vivőn egy keret $8$ időrésből áll, egy időrés egy beszélgetésé. Egy beszélgetést tehát egy vivő és egy időrés jelöl ki.
FNR: számhordozhatósági adatbázis. Megmondja, melyik szolgáltatóhoz került át egy hívószám, így a hívás és az SMS a jó HLR-hez jut.
""")

C(16, "elmélet", "5-ösöm 27. oldal (Tankönyv o9.2)", r"""
MS-A az $\alpha$ hálózat előfizetője és a $\beta$ hálózatban van. MS-B a $\beta$ előfizetője és az $\alpha$ hálózatban van. MS-A felhívja MS-B-t, a beszélgetés végén MS-B bont, később MS-A SMS-t küld MS-B-nek.
Kérdés: Melyik EIR ellenőrzi MS-A készülékét, ki értesül elsőként a bontásról, és melyik SMSC kézbesíti az SMS-t?
""", r"""
EIR: a készüléket az a hálózat ellenőrzi, ahol éppen van. MS-A a $\beta$-ban van, tehát az MSC$_\beta$ az EIR$_\beta$-nál ellenőrzi.
Bontás: MS-B bont, és ő a saját BTS-ével beszél közvetlenül, ezért elsőként a BTS$_\alpha$ értesül. Utána értesül a hívás útjának minden eleme.
SMS: a küldő (MS-A) honi SMSC-je fogadja és kézbesíti, akárhol van: SMSC$_\alpha$.
Eredmény: EIR$_\beta$, BTS$_\alpha$, SMSC$_\alpha$.
Ökölszabály: HLR a hívotté, SMSC a küldőé, EIR a kiszolgáló hálózaté.
""")

C(16, "elmélet", "ALL-IN, Tankönyv 11.6. (IP-média)", r"""
Hang- és képátvitelt akarunk megoldani best effort IP-hálózaton. A beszédet RTP-ben, UDP felett viszik, az IPTV pedig csoportos (multicast) címzést használ.
Kérdés: Mi nehezíti a valós idejű médiát IP-n, miért nem jó erre a TCP, és mire való az IGMP?
""", r"""
IP-hálózat: változó késleltetés (jitter), csomagvesztés, sorrendcsere, és nincs garantált sávszélesség. A valós idejű média ezekre érzékeny.
TCP: az elveszett csomagot újraküldi, de mire megérkezik, a lejátszásnál már késő. A torlódásvezérlése ráadásul visszafogja a sebességet. A vevő a későn érkező csomagot inkább eldobja. Az RTP időbélyeget és sorszámot ad a csomagokhoz.
IGMP: a multicast csoporttagság kezelése. A vevő ezzel jelzi a routernek, melyik csoport (például melyik IPTV-csatorna) forgalmát kéri.
""")

C(16, "elmélet", "ALL-IN, Tankönyv 11.6. és o10.5 (ütemezés)", r"""
Egy router kimenetén több forgalmi folyam osztozik, és el kell dönteni, melyik csomag mehet ki előbb.
Kérdés: Hogyan működik a szigorú prioritás, a fair queuing és a súlyozott fair queuing (WFQ), és mi az előnyük?
""", r"""
Szigorú prioritás: mindig a magasabb prioritású sor megy előbb. Hátránya, hogy a nagy forgalmú, magas prioritású sor kiéheztetheti a többit.
Fair queuing: folyamonként külön sor van, az ütemező ezeket körbejárva szolgálja ki. Nincs kiéheztetés, minden folyam egyenlő részt kap.
WFQ: ugyanez súlyokkal. A folyamok a súlyuk arányában kapnak sávot, így a fontosabb többet kap, de mindenkinek van garantált minimuma.
""")

C(16, "elmélet", "ALL-IN, Tankönyv 9.11. (PDH, E1)", r"""
Az európai digitális telefonhálózat első szintje az E1: $2{,}048\,\mathrm{Mbit/s}$, $125\,\mu\mathrm s$-os keret, $32$ időrés, időrésenként $8$ bit.
Kérdés: Hány beszédcsatornát visz az E1, mire való a TS0 és a TS16 időrés, és mekkora egy időrés hossza?
""", r"""
Keret: $8\,\mathrm{kHz}$-es mintavétel, ezért $T_\text{keret}=\dfrac1{f_s}=\dfrac1{8000\,\mathrm{Hz}}=125\,\mu\mathrm s$-onként jön egy keret.
Képlet: $R_b=\text{időrések}\cdot\text{bit/időrés}\cdot f_s=32\cdot8\cdot8000=2{,}048\,\mathrm{Mbit/s}$
TS0: keretszinkron. TS16: jelzés. A maradék $32-2=30$ időrés visz beszédet.
Időrés: $\dfrac{T_\text{keret}}{32}=\dfrac{125\,\mu\mathrm s}{32}\approx<<n(125/32,2)>>\,\mu\mathrm s$
Jelzés: a TS16 egy $16$ keretes multikeretben ($16\cdot125\,\mu\mathrm s=2\,\mathrm{ms}$) váltva viszi a $30$ csatorna jelzését, csatornánként $4$ bitet multikeretenként: $\dfrac{4\,\mathrm{bit}}{2\,\mathrm{ms}}=2\,\mathrm{kbit/s}$.
Eredmény: $30$ beszédcsatorna, TS0 szinkron, TS16 jelzés, egy időrés kb. $3{,}9\,\mu\mathrm s$.
PDH: pleziokron digitális hierarchia. A központok órái csak közel egyformák, nem közösek.
""")

# ---------------------------------------------------------------- rendezés témakör szerint
K.sort(key=lambda c: c["tema"])
assert len(K) == 131, len(K)
