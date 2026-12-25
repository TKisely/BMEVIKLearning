import type { KepletTema } from '../../engine/types'

// Képletgyűjtemény, 9–16. téma: a vizsgán ténylegesen felírt és behelyettesített képletek, a feladatmenet sorrendjében.
// Források: kártyák (ka09–ka16), elővizsga f01/f04, tankönyv tk07, tk10, tk11, kvszam_b, 01_Kidolgozas_Kepletek_es_Receptek.md.

export const temak: KepletTema[] = [
  // ───────────── 9. Digitális moduláció (PSK, FSK, QAM) ─────────────
  {
    tema: 9,
    kepletek: [
      {
        cim: 'Szimbólumsebesség',
        tex: 'R_s=\\dfrac{R_b}{\\log_2M}',
        mire: 'Szimbólumsebesség a bitsebességből és a konstelláció méretéből (QPSK: 2, 16-QAM: 4 bit/szimbólum).',
        jel: [['R_s', 'szimbólumsebesség [Bd]'], ['R_b', 'bitsebesség [bit/s]'], ['M', 'a konstelláció pontjainak száma [–]']],
      },
      {
        cim: 'Modulált jel sávszélessége',
        tex: 'B=(1+\\alpha)\\,R_s',
        mire: 'A modulált (sávátviteli) jel sávszélessége emelt koszinuszos szűrésnél; fordítva $R_s=B/(1+\\alpha)$ a megadott sávból.',
        jel: [['B', 'a modulált jel sávszélessége [Hz]'], ['\\alpha', 'lekerekítési tényező (roll-off) [–]'], ['R_s', 'szimbólumsebesség [Bd]']],
        tipp: 'Sávátvitelnél nincs 1/2-es szorzó, az csak az alapsávi Nyquist-sávban van.',
      },
      {
        cim: 'Nettó bitsebesség',
        tex: 'R_{b,\\text{nettó}}=R_s\\log_2M\\cdot\\dfrac{k}{n}',
        mire: 'Hasznos bitsebesség, ha a jelet $[n,k]$ hibavédő kóddal kódolják (pl. 16-QAM + [160,100] kód).',
        jel: [['R_{b,\\text{nettó}}', 'hasznos (nettó) bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség [Bd]'], ['M', 'a konstelláció pontjainak száma [–]'], ['k', 'üzenetbitek száma kódszavanként [–]'], ['n', 'a kódszó hossza [bit]']],
      },
      {
        cim: 'PSK fázistűrése',
        tex: '\\Delta\\varphi_{\\max}=\\pm\\dfrac{180^\\circ}{M}',
        mire: 'M-PSK fázistűrése: ekkora elfordulásig marad a pont a saját döntési szektorában (QPSK: ±45°, 8-PSK: ±22,5°).',
        jel: [['\\Delta\\varphi_{\\max}', 'megengedett fázishiba [°]'], ['M', 'a PSK-pontok száma [–]']],
      },
      {
        cim: 'QAM fázistűrése',
        tex: '\\Delta\\varphi_{\\max}=45^\\circ-\\operatorname{arcsin}\\dfrac{K}{r_\\text{sarok}},\\quad r_\\text{sarok}=\\sqrt{I^2+Q^2}',
        mire: 'Négyzetes QAM fázistűrése: a sarokpont elfordulását a legkülső döntési küszöb korlátozza.',
        jel: [['\\Delta\\varphi_{\\max}', 'megengedett fázishiba [°]'], ['K', 'a legkülső döntési küszöb (36-QAM: 4) [–]'], ['r_\\text{sarok}', 'a sarokpont távolsága az origótól [–]'], ['I', 'a sarokpont fázisban lévő koordinátája [–]'], ['Q', 'a sarokpont kvadratúra koordinátája [–]']],
        tipp: '16-QAM ≈ 16,9°, 36-QAM ≈ 10,6°, 64-QAM ≈ 7,7°; nem a szomszédos pontig mért szög kell.',
      },
      {
        cim: 'QAM erősítéstűrése',
        tex: '\\dfrac{L-2}{L-1}<g<\\dfrac{L-2}{L-3}',
        mire: 'Négyzetes QAM erősítés- és csillapítástűrése zajmentesen (minden pont $g$-szeresére változik): alul a legkülső, felül a második legkülső pont dönt.',
        jel: [['L', 'szintek száma tengelyenként, $L=\\sqrt M$ [–]'], ['g', 'a pontok közös erősítése [–]']],
        tipp: 'Százalékban $(g-1)\\cdot100\\,\\%$; 36-QAM: 4/5 és 4/3, azaz −20 % és +33 %.',
      },
      {
        cim: 'Csúcstényező (PAPR)',
        tex: 'P=\\dfrac{2(M-1)}{3},\\quad \\mathrm{PAPR}=\\dfrac{P_\\text{csúcs}}{P}',
        mire: 'Négyzetes M-QAM átlagteljesítménye ±1, ±3, … koordinátáknál, és a csúcs/átlag arány; a csúcs a sarokpont $I^2+Q^2$-e.',
        jel: [['P', 'átlagteljesítmény (egységnyi ellenálláson) [–]'], ['M', 'a konstelláció pontjainak száma [–]'], ['P_\\text{csúcs}', 'a legkülső pont teljesítménye [–]'], ['I', 'a sarokpont fázisban lévő koordinátája [–]'], ['Q', 'a sarokpont kvadratúra koordinátája [–]']],
        tipp: 'dB-ben $10\\lg$ (36-QAM: 50/23,33 = 2,14 ≈ 3,3 dB); nem négyzetes konstellációnál pontonként átlagolj.',
      },
      {
        cim: 'FSK frekvenciaeltérés és bitsebesség',
        tex: 'f_D=\\dfrac{|f_2-f_1|}{2},\\quad R_b=4f_D',
        mire: 'FSK/MSK frekvencialöket a két jelzőfrekvenciából; MSK-nál ($f_D\\,T=1/4$) ebből a bitsebesség.',
        jel: [['f_D', 'frekvencialöket [Hz]'], ['f_1', 'az egyik jelzőfrekvencia [Hz]'], ['f_2', 'a másik jelzőfrekvencia [Hz]'], ['R_b', 'bitsebesség [bit/s]'], ['T', 'bitidő [s]']],
        tipp: 'A vivő a kettő közepe, $(f_1+f_2)/2$; 22,2 és 24,2 kHz → 1 kHz → 4 kbit/s.',
      },
      {
        cim: 'Doppler-fázisforgás',
        tex: '\\Delta\\varphi=360^\\circ\\cdot\\Delta f\\cdot T,\\quad \\Delta f=\\dfrac{u}{\\lambda}',
        mire: 'Doppler-eltolódás miatti konstellációforgás szimbólumonként; hiba, ha eléri a fázistűrést.',
        jel: [['\\Delta\\varphi', 'elfordulás szimbólumonként [°]'], ['\\Delta f', 'Doppler-eltolódás [Hz]'], ['T', 'szimbólumidő [s]'], ['u', 'a vevő sebessége [m/s]'], ['\\lambda', 'a vivő hullámhossza [m]']],
        tipp: 'A sebességet m/s-ba váltsd (km/h ÷ 3,6).',
      },
    ],
  },
  // ───────────── 10. Hang és kép (számolás) ─────────────
  {
    tema: 10,
    kepletek: [
      {
        cim: 'Hangnyomásszint',
        tex: 'L=20\\lg\\dfrac{p}{p_0}=10\\lg\\dfrac{I}{I_0}',
        mire: 'Hangnyomásszint a hangnyomásból vagy az intenzitásból.',
        jel: [['L', 'hangnyomásszint [dB]'], ['p', 'hangnyomás (effektív) [Pa]'], ['p_0', 'vonatkoztatási hangnyomás, 20 µPa [Pa]'], ['I', 'hangintenzitás [W/m²]'], ['I_0', 'vonatkoztatási intenzitás, $10^{-12}$ W/m² [W/m²]']],
        tipp: 'A hangnyomás 100-szorosa +40 dB, az intenzitásé csak +20 dB: nézd meg, melyik adott.',
      },
      {
        cim: 'Szint változása távolsággal',
        tex: 'L_2=L_1-20\\lg\\dfrac{r_2}{r_1}',
        mire: 'Pontforrás szintje más távolságban, szabad térben (dupla távolság −6 dB, tízszeres −20 dB).',
        jel: [['L_1', 'szint az $r_1$ távolságban [dB]'], ['L_2', 'szint az $r_2$ távolságban [dB]'], ['r_1', 'eredeti távolság [m]'], ['r_2', 'új távolság [m]']],
      },
      {
        cim: 'Teljesítmény szintkülönbségből',
        tex: 'P_2=P_1\\cdot10^{(L_2-L_1)/10}',
        mire: 'Hangsugárzó szükséges teljesítménye egy másik szinthez (pl. 1 W → 93 dB, 120 dB-hez ×501).',
        jel: [['P_1', 'ismert teljesítmény [W]'], ['P_2', 'keresett teljesítmény [W]'], ['L_1', 'a $P_1$-hez tartozó szint [dB]'], ['L_2', 'az elérendő szint [dB]']],
      },
      {
        cim: 'Hangszintek összegzése',
        tex: 'L=10\\lg\\sum_i10^{L_i/10}',
        mire: 'Független (inkoherens) források eredő szintje (két egyforma: +3 dB; 82, 85, 85 dB → 89 dB).',
        jel: [['L', 'eredő szint [dB]'], ['L_i', 'az $i$-edik forrás szintje [dB]']],
      },
      {
        cim: 'Hangosságszint (phon)',
        tex: 'L_\\text{phon}=L\\quad\\text{(1 kHz-en)}',
        mire: 'Hangosságszint: 1 kHz-en a phon számértéke a dB-es hangnyomásszint, más frekvencián az izofongörbéről olvasod.',
        jel: [['L_\\text{phon}', 'hangosságszint [phon]'], ['L', 'hangnyomásszint [dB]']],
        tipp: 'Az éppen hallható hang bármely frekvencián 0 phon.',
      },
      {
        cim: 'Luminancia számítása',
        tex: 'Y=0{,}3R+0{,}59G+0{,}11B',
        mire: 'Világosságjel a három színjelből.',
        jel: [['Y', 'világosságjel [–]'], ['R', 'vörös színjel [–]'], ['G', 'zöld színjel [–]'], ['B', 'kék színjel [–]']],
      },
      {
        cim: 'Színkülönbségi jelek',
        tex: 'R=Y+C_r,\\quad B=Y+C_b',
        mire: 'A vörös és a kék színjel visszaállítása a színkülönbségi jelekből.',
        jel: [['R', 'vörös színjel [–]'], ['B', 'kék színjel [–]'], ['Y', 'világosságjel [–]'], ['C_r', 'színkülönbségi jel, $R-Y$ [–]'], ['C_b', 'színkülönbségi jel, $B-Y$ [–]']],
      },
      {
        cim: 'Zöld komponens visszaszámítása',
        tex: 'G=\\dfrac{Y-0{,}3R-0{,}11B}{0{,}59}',
        mire: 'A zöld színjel az $Y$-ból, ha $R$ és $B$ már megvan.',
        jel: [['G', 'zöld színjel [–]'], ['Y', 'világosságjel [–]'], ['R', 'vörös színjel [–]'], ['B', 'kék színjel [–]']],
        tipp: 'Ellenőrzés: szürkénél (R = G = B) mindkét színkülönbségi jel 0.',
      },
    ],
  },
  // ───────────── 11. Műsorszórás, FM-sztereó, DVB ─────────────
  {
    tema: 11,
    kepletek: [
      {
        cim: 'Oszcillátor- és tükörfrekvencia',
        tex: 'f_\\mathrm{LO}=f_\\mathrm{be}\\pm f_\\mathrm{KF},\\quad f_t=f_\\mathrm{be}\\pm2f_\\mathrm{KF}',
        mire: 'Szuperheterodin vevő oszcillátor- és tükörfrekvenciája; + felső, − alsó keverésnél.',
        jel: [['f_\\mathrm{LO}', 'helyi oszcillátor frekvenciája [Hz]'], ['f_\\mathrm{be}', 'a vett jel (vivő) frekvenciája [Hz]'], ['f_\\mathrm{KF}', 'középfrekvencia (FM: 10,7 MHz) [Hz]'], ['f_t', 'tükörfrekvencia [Hz]']],
        tipp: 'A tükör mindig $2f_\\mathrm{KF}$-re van a vett jeltől, az oszcillátor túloldalán (ábra: lásd „FM-sztereó multiplex jel”, B rész); az LNB alsó keverésű (9,7 GHz).',
      },
      {
        cim: 'DVB-C szimbólumsebesség',
        tex: 'R_s=\\dfrac{B}{1+\\alpha}',
        mire: 'DVB-C csatorna szimbólumsebessége a csatorna sávszélességéből (8 MHz, α = 0,15 → 6,957 MBd).',
        jel: [['R_s', 'szimbólumsebesség [Bd]'], ['B', 'a csatorna sávszélessége [Hz]'], ['\\alpha', 'lekerekítési tényező [–]']],
      },
      {
        cim: 'Műsorok száma csatornában',
        tex: 'N_\\text{műsor}=\\left\\lfloor\\dfrac{R_s\\log_2M\\cdot\\frac{188}{204}}{R_\\text{műsor}}\\right\\rfloor',
        mire: 'Hány műsor fér egy DVB-C csatornába: bruttó bitsebesség, Reed–Solomon (204,188) levonva, osztva a műsoronkénti sebességgel.',
        jel: [['N_\\text{műsor}', 'műsorok száma [–]'], ['R_s', 'szimbólumsebesség [Bd]'], ['M', 'a QAM pontjainak száma [–]'], ['R_\\text{műsor}', 'egy műsor bitsebessége [bit/s]']],
        tipp: 'Lefelé kerekíts: töredék műsor nem fér el.',
      },
      {
        cim: 'DVB-T szimbólumsebesség',
        tex: 'R_s=\\dfrac{k}{(1+g)\\,T_0}',
        mire: 'DVB-T (OFDM) szimbólumsebessége az adatvivők számából és a védőintervallummal megnyújtott szimbólumidőből.',
        jel: [['R_s', 'szimbólumsebesség (összes adatvivőn) [Bd]'], ['k', 'adatvivők száma (pl. 6048) [–]'], ['g', 'a védőintervallum aránya (pl. 1/4) [–]'], ['T_0', 'hasznos szimbólumidő (pl. 896 µs) [s]']],
      },
      {
        cim: 'DVB bitsebesség',
        tex: 'R_b=R_s\\log_2M\\cdot r_\\text{FEC}\\cdot\\dfrac{188}{204}',
        mire: 'DVB-T multiplex nettó bitsebessége (64-QAM, FEC 3/4, GI 1/4 → 22,4 Mbit/s).',
        jel: [['R_b', 'nettó bitsebesség [bit/s]'], ['R_s', 'szimbólumsebesség [Bd]'], ['M', 'a QAM pontjainak száma [–]'], ['r_\\text{FEC}', 'a belső hibavédő kód aránya [–]']],
      },
      {
        cim: 'OFDM sávszélesség',
        tex: 'B=\\dfrac{n+1}{T_0}',
        mire: 'Az OFDM-jel sávszélessége az összes (pilot + adat) vivő számából (6817 vivő, 896 µs → 7,61 MHz).',
        jel: [['B', 'sávszélesség [Hz]'], ['n', 'az összes vivő száma [–]'], ['T_0', 'hasznos szimbólumidő [s]']],
      },
      {
        cim: 'Védőintervallum és úthossz',
        tex: '\\Delta l=c\\,T_{GI}',
        mire: 'Egyfrekvenciás hálózat (SFN): legfeljebb ekkora útkülönbséget visel el a védőintervallum (DVB-T 224 µs → 67,2 km).',
        jel: [['\\Delta l', 'megengedett útkülönbség [m]'], ['c', 'fénysebesség, $3\\cdot10^8$ m/s [m/s]'], ['T_{GI}', 'a védőintervallum hossza, $g\\,T_0$ [s]']],
      },
      {
        cim: 'FM-sztereó multiplex jel',
        tex: 'M=L+R:\\ 0\\ldots15\\ \\mathrm{kHz},\\quad \\text{pilot}: 19\\ \\mathrm{kHz},\\quad S=L-R:\\ 23\\ldots53\\ \\mathrm{kHz},\\quad \\text{RDS}: 57\\ \\mathrm{kHz}',
        mire: 'Az FM-sztereó multiplex jel felépítése; az $S$ DSB-SC-vel a 38 kHz-es (2 × pilot) segédvivőn ül.',
        abra: { src: '/kepletek/fm_sztereo_tukor.svg', alt: 'A) FM-sztereó multiplex spektrum: M = L+R 0,05–15 kHz, 19 kHz pilot, S = L−R DSB-SC 23–53 kHz elnyomott 38 kHz-es segédvivővel, RDS 57 kHz; mono vevő 15 kHz-es aluláteresztővel. B) Felső keverés: f_v = 97,6, f_o = 108,3, f_t = 119 MHz, köztük f_KF = 10,7 MHz, a tükör 2 f_KF-re' },
        tipp: 'A pilot 19 kHz, nem 38: a vevő kétszerezi, így kapja a szinkron demodulációhoz kellő 38 kHz-es segédvivőt. A mono vevő csak 15 kHz-ig szűr, ezért $L+R$-t, vagyis mindkét csatornát hallja.',
        jel: [['M', 'összegjel (mono) [V]'], ['S', 'különbségi jel [V]'], ['L', 'bal csatorna [V]'], ['R', 'jobb csatorna [V]']],
      },
      {
        cim: 'Csatornaszeparáció',
        tex: 'a=20\\lg\\dfrac{U_\\text{saját}}{U_\\text{áthallott}}',
        mire: 'Csatornaszeparáció, ha az $S$ jel csillapodik (6 dB-nél $L\'=0{,}75L+0{,}25R$ → 9,5 dB).',
        jel: [['a', 'csatornaszeparáció [dB]'], ['U_\\text{saját}', 'a saját csatorna amplitúdója [V]'], ['U_\\text{áthallott}', 'a másik csatornából áthallott amplitúdó [V]'], ['S', 'különbségi jel [V]'], ["L'", 'vett bal csatorna [V]'], ['L', 'bal csatorna [V]'], ['R', 'jobb csatorna [V]']],
      },
    ],
  },
  // ───────────── 12. Cellás rendszer, GSM ─────────────
  {
    tema: 12,
    kepletek: [
      {
        cim: 'Vivők száma',
        tex: 'K=\\dfrac{B_\\text{sáv}}{\\Delta f}-1',
        mire: 'Vivők száma a sávból; GSM 900: 25 MHz / 200 kHz − 1 védősáv = 124.',
        jel: [['K', 'vivők (frekvenciapárok) száma [–]'], ['B_\\text{sáv}', 'egy irány sávja [Hz]'], ['\\Delta f', 'vivőosztás, 200 kHz [Hz]']],
        tipp: 'A 124 már duplex pár, nem kell felezni; több szolgáltatónál előbb oszd szét ($K/3$).',
      },
      {
        cim: 'Klaszterek száma',
        tex: '\\text{klaszterek}=\\left\\lceil\\dfrac{\\text{cellák}}{N}\\right\\rceil',
        mire: 'Hány klaszter fed le egy területet adott cellaszámmal.',
        jel: [['N', 'klaszterméret (cella/klaszter) [–]']],
        tipp: 'Lefedéshez felfelé kerekíts (43,75 → 44); kapacitásnál írd le, melyiket veszed.',
      },
      {
        cim: 'Csatornák száma klaszterben',
        tex: 'n_\\text{klaszter}=8K',
        mire: 'Egyidejű beszélgetések egy klaszterben: minden vivő pontosan egyszer szerepel, vivőnként 8 időrés.',
        jel: [['n_\\text{klaszter}', 'egyidejű beszélgetések klaszterenként [–]'], ['K', 'vivők száma [–]']],
      },
      {
        cim: 'Csatornák száma cellánként',
        tex: 'n_\\text{cella}=\\left\\lfloor\\dfrac{8K}{N}\\right\\rfloor',
        mire: 'Beszédcsatornák (időrések) egy cellában, átlagosan (124 vivő, N = 12 → 82).',
        jel: [['n_\\text{cella}', 'beszédcsatornák cellánként [–]'], ['K', 'vivők száma [–]'], ['N', 'klaszterméret [–]']],
        tipp: 'Egy cella csak egész vivőt kap (pl. 10 vagy 11), a 82 ezek átlaga.',
      },
      {
        cim: 'Újrahasznosítási távolság',
        tex: 'D=R\\sqrt{3N}',
        mire: 'Társcsatornás (azonos vivőt használó) cellák távolsága; nagyobb $N$ kisebb interferencia, de kevesebb vivő cellánként.',
        jel: [['D', 'társcsatornás távolság [m]'], ['R', 'cellasugár [m]'], ['N', 'klaszterméret [–]']],
      },
      {
        cim: 'Klasztermérethez tartozó N',
        tex: 'N=i^2+ij+j^2',
        mire: 'Hatszögrácsban hézag nélkül ismételhető klaszterméret ($N=1,3,4,7,9,12,\\ldots$; $N=7$: $i=2$, $j=1$).',
        jel: [['N', 'klaszterméret [–]'], ['i', 'lépésszám az egyik irányban [–]'], ['j', 'lépésszám a 60°-kal elfordított irányban [–]']],
      },
      {
        cim: 'Bitsebesség keretből',
        tex: 'R_b=\\dfrac{b_\\text{keret}}{t_\\text{keret}}',
        mire: 'GSM beszédlánc bitsebességei: 260 bit/20 ms = 13 kbit/s (beszédkódoló), 456 bit/20 ms = 22,8 kbit/s (hibavédelem után).',
        jel: [['R_b', 'bitsebesség [bit/s]'], ['b_\\text{keret}', 'bitek száma beszédkeretenként [bit]'], ['t_\\text{keret}', 'beszédkeret hossza, 20 ms [s]']],
        tipp: 'A 456 bit 4 burstbe kerül, burstönként 114 bit.',
      },
      {
        cim: 'Időrés hossza',
        tex: 'T_\\text{időrés}=\\dfrac{T_\\text{TDMA}}{8}=\\dfrac{4{,}615\\ \\mathrm{ms}}{8}\\approx577\\ \\mu\\mathrm{s}',
        mire: 'GSM időrés hossza a TDMA-keretből; a vivő rádiós bitsebessége 270,833 kbit/s.',
        jel: [['T_\\text{időrés}', 'egy időrés hossza [s]'], ['T_\\text{TDMA}', 'TDMA-keret hossza [s]']],
      },
      {
        cim: 'SMS részek száma',
        tex: 'n_\\text{rész}=\\left\\lceil\\dfrac{n_\\text{kar}}{67}\\right\\rceil',
        mire: 'Hosszú ékezetes SMS részeinek száma: 140 byte = 160 hétbites vagy 70 tizenhat bites karakter, összefűzve 67/rész.',
        jel: [['n_\\text{rész}', 'SMS-részek száma [–]'], ['n_\\text{kar}', 'karakterek száma [–]']],
        tipp: 'Felfelé kerekíts: 160 ékezetes karakter → 3 SMS.',
      },
    ],
  },
  // ───────────── 13. VoIP ─────────────
  {
    tema: 13,
    kepletek: [
      {
        cim: 'Kodek bitsebessége',
        tex: 'R_\\text{kodek}=\\dfrac{8\\,L_{sz}}{t_{sz}}',
        mire: 'A kodek bitsebessége egy szegmens méretéből és idejéből (10 byte / 5 ms = 16 kbit/s).',
        jel: [['R_\\text{kodek}', 'a kodek bitsebessége [bit/s]'], ['L_{sz}', 'egy szegmens mérete [byte]'], ['t_{sz}', 'szegmensidő [s]'], ['L_{cs}', 'csomagméret [bit]'], ['L_\\text{fej}', 'fejrész mérete [byte]']],
        tipp: 'Rögzített csomagból: $L_{sz}=L_{cs}/8-L_\\text{fej}$ (a fejrészt vond le).',
      },
      {
        cim: 'Csomagküldési sebesség',
        tex: 'r_{cs}=\\dfrac{1}{n\\,t_{sz}}',
        mire: 'Csomagsebesség, ha egy csomagba $n$ szegmens kerül.',
        jel: [['r_{cs}', 'csomagsebesség [csomag/s]'], ['n', 'szegmensek száma csomagonként [–]'], ['t_{sz}', 'szegmensidő [s]']],
      },
      {
        cim: 'Csomaghossz bitben',
        tex: 'L_{cs}=(n\\,L_{sz}+L_\\text{fej})\\cdot8',
        mire: 'Egy csomag mérete bitben: $n$ szegmens és egyetlen fejrész.',
        jel: [['L_{cs}', 'csomagméret [bit]'], ['n', 'szegmensek száma csomagonként [–]'], ['L_{sz}', 'szegmensméret [byte]'], ['L_\\text{fej}', 'fejrész mérete [byte]']],
        tipp: 'A fejrészt nem szorozd $n$-nel.',
      },
      {
        cim: 'Sávszélesség csatornánként',
        tex: 'B_c=L_{cs}\\cdot r_{cs}',
        mire: 'Egy hívásirány sávigénye a fejrészekkel együtt.',
        jel: [['B_c', 'sávigény [bit/s]'], ['L_{cs}', 'csomagméret [bit]'], ['r_{cs}', 'csomagsebesség [csomag/s]']],
        tipp: 'Jelzési többlettel $1{,}05\\,B_c$; több egyidejű hívásra szorozd a hívások számával.',
      },
      {
        cim: 'Fejléc hossza',
        tex: 'L_\\text{fej}=20+8+12=40\\ \\mathrm{byte}\\quad(\\text{Ethernettel }58\\ \\mathrm{byte})',
        mire: 'IP + UDP + RTP fejrész, ha a feladat nem ad meg mást (G.711, 20 ms, 58 byte → 87,2 kbit/s).',
        jel: [['L_\\text{fej}', 'fejrész mérete [byte]']],
        tipp: 'Ha a feladat megadja (pl. 47 byte), azzal számolj.',
      },
      {
        cim: 'Késleltetési költségvetés',
        tex: 't_\\text{össz}=n\\,t_{sz}+t_\\text{kódolás}+t_\\text{továbbítás}+t_\\text{terjedés}+t_\\text{sor}+t_\\text{dekódolás}<150\\ \\mathrm{ms}',
        mire: `Késleltetési költségvetés: ebből adódik, legfeljebb hány szegmens kerülhet egy csomagba. Koma jelölésével: $\\delta=n\\,t_{sz}+p_d+T+\\tau+t_r+p_d$.

| tag | Koma | jelentés |
| $n\\,t_{sz}$ | $n\\,t_{sz}$ | **összevárás**: $n$ szegmens összegyűjtése |
| $t_\\text{kódolás}$ | $p_d$ (1.) | **kódolás + csomagolás**, adóoldal |
| $t_\\text{továbbítás}$ | $T$ | **kiküldés** a vonalra: $L_{cs}/R_\\text{vonal}$ |
| $t_\\text{terjedés}$ | $\\tau$ | terjedés: $d/v$ |
| $t_\\text{sor}$ | $t_r$ | sorban állás (routerek, vevőoldali puffer) |
| $t_\\text{dekódolás}$ | $p_d$ (2.) | **kicsomagolás + dekódolás**, vevőoldal |
| $t_\\text{össz}$ | $\\delta$ | a teljes egyirányú késleltetés |`,
        jel: [['t_\\text{össz}', 'végpontok közti egyirányú késleltetés [s]'], ['n', 'szegmensek száma csomagonként [–]'], ['t_{sz}', 'szegmensidő [s]'], ['t_\\text{kódolás}', 'kódolás + csomagolás ideje, adóoldal [s]'], ['t_\\text{továbbítás}', 'továbbítási (kiküldési) idő [s]'], ['t_\\text{terjedés}', 'terjedési idő [s]'], ['t_\\text{sor}', 'sorban állási idő [s]'], ['t_\\text{dekódolás}', 'kicsomagolás + dekódolás ideje, vevőoldal [s]'], ['\\delta', 'Koma: teljes egyirányú késleltetés [s]'], ['p_d', 'Koma: csomagolási, ill. kicsomagolási (+kódolási/dekódolási) idő [s]'], ['T', 'Koma: kiküldési idő [s]'], ['\\tau', 'Koma: terjedési idő [s]'], ['t_r', 'Koma: sorban állási idő [s]'], ['L_{cs}', 'csomagméret [bit]'], ['R_\\text{vonal}', 'a vonal bitsebessége [bit/s]'], ['d', 'távolság [m]'], ['v', 'terjedési sebesség [m/s]']],
        tipp: 'Az $n$-t lefelé kerekítsd (2,96 → 2).',
      },
      {
        cim: 'Továbbítási és terjedési idő',
        tex: 't_\\text{továbbítás}=\\dfrac{L_{cs}}{R_\\text{vonal}},\\quad t_\\text{terjedés}=\\dfrac{d}{v}',
        mire: 'A költségvetés két tagja: a csomag kiküldése a vonalra és a jel terjedése.',
        jel: [['t_\\text{továbbítás}', 'továbbítási idő [s]'], ['L_{cs}', 'csomagméret [bit]'], ['R_\\text{vonal}', 'a vonal bitsebessége [bit/s]'], ['t_\\text{terjedés}', 'terjedési idő [s]'], ['d', 'távolság [m]'], ['v', 'terjedési sebesség, kb. $2\\cdot10^8$ m/s [m/s]']],
        tipp: '20 000 km → 100 ms.',
      },
      {
        cim: 'Kodek bitsebességek',
        tex: '\\text{G.711}: 64\\ \\mathrm{kbit/s},\\quad \\text{G.729}: 8\\ \\mathrm{kbit/s}',
        mire: 'Fejből tudandó kodekadatok: G.711 = PCM (8 kHz × 8 bit), G.729 = 10 byte / 10 ms.',
        jel: [],
      },
    ],
  },
  // ───────────── 14. Forgalmi méretezés (Erlang) ─────────────
  {
    tema: 14,
    kepletek: [
      {
        cim: 'Forgalom (Erlang)',
        tex: 'A=\\lambda\\,h',
        mire: 'Felajánlott forgalom a hívásintenzitásból és az átlagos tartási időből.',
        jel: [['A', 'felajánlott forgalom [Erl]'], ['\\lambda', 'hívásintenzitás [hívás/s]'], ['h', 'átlagos tartási idő [s]']],
        tipp: 'A két mennyiséget azonos időegységben add meg (hívás/óra × óra vagy hívás/perc × perc).',
      },
      {
        cim: 'Összes hívásintenzitás',
        tex: '\\lambda=M\\,\\lambda_1',
        mire: 'Az összes hívásintenzitás sok előfizetőből (500 előfizető × 2 hívás/óra).',
        jel: [['\\lambda', 'összes hívásintenzitás [hívás/óra]'], ['M', 'előfizetők száma [–]'], ['\\lambda_1', 'egy előfizető hívásintenzitása [hívás/óra]']],
      },
      {
        cim: 'Erlang-B méretezés',
        tex: 'P_B(A;N)\\le P_{B,\\max}',
        mire: 'Erlang-B táblázatból: a legkisebb $N$, amelyre a blokkolás még a megengedett alatt van (vagy adott $N$-hez a legnagyobb $A$).',
        jel: [['P_B', 'blokkolási valószínűség [–]'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók (csatornák) száma [–]'], ['P_{B,\\max}', 'megengedett blokkolás [–]'], ['k', 'a rekurzió lépése (kiszolgálók száma) [–]']],
        tipp: 'Táblázat nélkül rekurzióval: $P_B(k)=\\dfrac{A\\,P_B(k-1)}{k+A\\,P_B(k-1)}$, $P_B(0)=1$.',
      },
      {
        cim: 'Erlang-B blokkolási valószínűség',
        tex: 'P_B=\\dfrac{A^N/N!}{\\sum_{k=0}^{N}A^k/k!}',
        mire: 'Erlang-B zárt alakban, kis $N$-re kézzel (N = 2, A = 6 → 18/25).',
        jel: [['P_B', 'blokkolási valószínűség [–]'], ['A', 'felajánlott forgalom [Erl]'], ['N', 'kiszolgálók száma [–]'], ['k', 'összegzési index [–]']],
        tipp: 'Egy kiszolgálóra $P_B=A/(1+A)$.',
      },
      {
        cim: 'Kihasználtság és átvitt forgalom',
        tex: 'Y=A\\,(1-P_B),\\quad a=\\dfrac{Y}{N}',
        mire: 'Lebonyolított forgalom (átlagosan foglalt kiszolgálók) és egy kiszolgáló kihasználtsága.',
        jel: [['Y', 'lebonyolított forgalom [Erl]'], ['A', 'felajánlott forgalom [Erl]'], ['P_B', 'blokkolási valószínűség [–]'], ['a', 'egy kiszolgáló kihasználtsága [–]'], ['N', 'kiszolgálók száma [–]']],
        tipp: 'Visszafelé: $A=Y/(1-P_B)$.',
      },
      {
        cim: 'Hívás tartási idejének eloszlása',
        tex: 'P(\\tau>t)=e^{-t/h}=e^{-\\mu t}',
        mire: 'Exponenciális tartási időnél annak valószínűsége, hogy egy hívás $t$-nél tovább tart.',
        jel: [['P', 'valószínűség [–]'], ['\\tau', 'egy hívás tartási ideje [s]'], ['t', 'a vizsgált időtartam [s]'], ['h', 'átlagos tartási idő [s]'], ['\\mu', 'a tartási idő paramétere, $1/h$ [1/s]']],
        tipp: 'Ha a valószínűség adott: $\\mu=-\\ln P/t$.',
      },
      {
        cim: 'Átlagos számlázott percek',
        tex: 'E=\\dfrac{1}{1-e^{-\\mu}}',
        mire: 'Megkezdett perces számlázásnál a kifizetett percek átlagos száma (átlag 2 perc, $\\mu=0{,}5$ → 2,54 perc).',
        jel: [['E', 'kifizetett percek várható száma [perc]'], ['\\mu', 'a tartási idő paramétere [1/perc]']],
      },
      {
        cim: 'Keretcsúszás időköze',
        tex: 'T=\\dfrac{1}{2\\,\\delta\\,f_0}',
        mire: 'Két ±δ pontosságú óra között a keretcsúszások legrövidebb időköze (1 ppm, 8 kHz → 62,5 s).',
        jel: [['T', 'keretcsúszások időköze [s]'], ['\\delta', 'az órák relatív pontossága [–]'], ['f_0', 'keretfrekvencia, 8 kHz [Hz]']],
      },
    ],
  },
  // ───────────── 15. Elmélet: hallás, látás, beszéd ─────────────
  {
    tema: 15,
    kepletek: [
      {
        cim: 'Hangosság phonban',
        tex: 'L_\\text{phon}=L\\quad\\text{(1 kHz-en)}',
        mire: 'A phon definíciója: annyi phon, ahány dB-es az egyformán hangosnak hallott 1 kHz-es szinusz.',
        jel: [['L_\\text{phon}', 'hangosságszint [phon]'], ['L', 'hangnyomásszint [dB]']],
        tipp: 'A fül 2…4 kHz körül a legérzékenyebb; a hallásküszöb a 0 phonos izofon.',
      },
      {
        cim: 'Képfrekvencia',
        tex: 'f_\\text{kép}=\\dfrac{f_\\text{félkép}}{2}',
        mire: 'Váltott soros letapogatásnál a teljes képek száma (50 félkép/s → 25 kép/s).',
        jel: [['f_\\text{kép}', 'teljes kép/s [1/s]'], ['f_\\text{félkép}', 'félkép/s [1/s]']],
        tipp: 'Mozgásérzet 16…20 kép/s-tól, villogásmentes kép 50…60 Hz-től.',
      },
      {
        cim: 'Zöld színkülönbségi jel',
        tex: 'G-Y=-\\dfrac{0{,}3}{0{,}59}(R-Y)-\\dfrac{0{,}11}{0{,}59}(B-Y)',
        mire: 'Miért elég két színkülönbségi jel: a harmadik a másik kettőből számolható.',
        jel: [['G', 'zöld színjel [–]'], ['R', 'vörös színjel [–]'], ['B', 'kék színjel [–]'], ['Y', 'világosságjel [–]']],
      },
      {
        cim: 'Mintavételi feltétel',
        tex: 'f_s\\ge2B',
        mire: 'Telefonos beszéd mintavételi frekvenciája: a 300…3400 Hz-es sávot $B=4\\ \\mathrm{kHz}$-re kerekítve 8 kHz.',
        jel: [['f_s', 'mintavételi frekvencia [Hz]'], ['B', 'a beszédsáv felső határa [Hz]']],
      },
      {
        cim: 'Bitsebesség mintavételből',
        tex: 'R_b=f_s\\cdot b',
        mire: 'PCM bitsebessége: 8 kHz × 8 bit = 64 kbit/s (GSM-ben 13 bites mintákkal 104 kbit/s).',
        jel: [['R_b', 'bitsebesség [bit/s]'], ['f_s', 'mintavételi frekvencia [Hz]'], ['b', 'bitek száma mintánként [bit]']],
      },
      {
        cim: 'Bitsebesség keretből',
        tex: 'R_b=\\dfrac{b_\\text{keret}}{t_\\text{keret}}',
        mire: 'Beszédkódoló bitsebessége keretenkénti bitszámból (GSM: 260 bit / 20 ms = 13 kbit/s).',
        jel: [['R_b', 'bitsebesség [bit/s]'], ['b_\\text{keret}', 'bitek száma keretenként [bit]'], ['t_\\text{keret}', 'keretidő [s]']],
      },
    ],
  },
  // ───────────── 16. Elmélet: telefónia, hívásfolyamatok ─────────────
  {
    tema: 16,
    kepletek: [
      {
        cim: 'GSM beszédkésleltetés',
        tex: 't_\\text{össz}=2\\,\\bigl(t_\\text{keret}+t_\\text{kód}+8\\,T_\\text{TDMA}\\bigr)',
        mire: 'GSM beszédkésleltetés mobiltól mobilig átlapolással: két rádiós szakasz (20 + 1 + 8 · 4,615 ms) → 115,8 ms.',
        jel: [['t_\\text{össz}', 'végpontok közti késleltetés [s]'], ['t_\\text{keret}', 'beszédkeret, 20 ms [s]'], ['t_\\text{kód}', 'beszédkódolás, 1 ms [s]'], ['T_\\text{TDMA}', 'TDMA-keret, 4,615 ms [s]']],
        tipp: 'A 150 ms-os határon belül van, tehát elfogadható.',
      },
      {
        cim: 'GSM rádiós felület',
        tex: 'B_\\text{vivő}=200\\ \\mathrm{kHz},\\quad 8\\ \\text{időrés/vivő}',
        mire: 'GSM rádiós felület: FDM (200 kHz-es vivők) és rajtuk TDM (8 időrés).',
        jel: [['B_\\text{vivő}', 'egy GSM-vivő sávszélessége [Hz]']],
        tipp: 'A 32 időrés az E1-é, nem a GSM-é.',
      },
      {
        cim: 'Beszédcsatornák száma E1-ben',
        tex: 'n_\\text{beszéd}=32-2=30',
        mire: 'Beszédcsatornák száma E1-ben: a TS0 (szinkron) és a TS16 (jelzés) nem visz beszédet.',
        jel: [['n_\\text{beszéd}', 'beszédcsatornák száma [–]']],
      },
      {
        cim: 'PCM keretidő',
        tex: 'T_\\text{keret}=\\dfrac{1}{f_s}=125\\ \\mu\\mathrm{s}',
        mire: 'Az E1-keret ideje: minden csatornából egy minta, 8 kHz-es mintavétellel.',
        jel: [['T_\\text{keret}', 'E1-keretidő [s]'], ['f_s', 'mintavételi frekvencia, 8 kHz [Hz]']],
      },
      {
        cim: 'Időrés hossza E1-ben',
        tex: 'T_\\text{időrés}=\\dfrac{T_\\text{keret}}{32}\\approx3{,}9\\ \\mu\\mathrm{s}',
        mire: 'Egy E1-időrés hossza; mind a 32 időrés helyet foglal a keretben.',
        jel: [['T_\\text{időrés}', 'egy időrés hossza [s]'], ['T_\\text{keret}', 'E1-keretidő [s]']],
      },
      {
        cim: 'E1 bitsebessége',
        tex: 'R_\\text{E1}=32\\cdot8\\ \\mathrm{bit}\\cdot f_0=2{,}048\\ \\mathrm{Mbit/s}',
        mire: 'Az E1 vonali bitsebessége.',
        jel: [['R_\\text{E1}', 'az E1 bitsebessége [bit/s]'], ['f_0', 'keretfrekvencia, 8 kHz [Hz]']],
      },
      {
        cim: 'Jelzéscsatorna bitsebessége',
        tex: 'r_\\text{jelzés}=\\dfrac{4\\ \\mathrm{bit}}{16\\,T_\\text{keret}}=2\\ \\mathrm{kbit/s}',
        mire: 'Egy beszédcsatorna jelzéssebessége a TS16-ban: 16 keretes multikeretenként 4 bit.',
        jel: [['r_\\text{jelzés}', 'csatornánkénti jelzéssebesség [bit/s]'], ['T_\\text{keret}', 'E1-keretidő, 125 µs [s]']],
      },
    ],
  },
]
