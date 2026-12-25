# A kartyak_adat.py-ból elkészíti:
#   kartyak.csv                    adatbázis (LaTeX-képletekkel, későbbi webes felülethez, KaTeX)
#   kartyak.tex -> Infokomm_tanulokartyak.pdf   A7 fekvő, pdflatex, kattintható linkek
#   Infokomm_tanulokartyak.epub    fix elrendezésű EPUB3 a PDF oldalképeiből
# Futtatás: python3 build.py
import csv, html, re, os, shutil, subprocess, zipfile, uuid, datetime, glob
from kartyak_adat import K, TEMAK

N = len(K)
for i, c in enumerate(K, 1):
    c["id"] = f"K{i:03d}"
    c["tema_nev"] = TEMAK[c["tema"]]

# ---------------------------------------------------------------- CSV
with open("kartyak.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["id", "tema_szam", "tema", "tipus", "forras", "kerdes", "valasz"])
    for c in K:
        w.writerow([c["id"], c["tema"], c["tema_nev"], c["tipus"], c["forras"], c["kerdes"], c["valasz"]])

# ---------------------------------------------------------------- kártyaszöveg -> LaTeX
ELSO_SZO = {"Jelölés", "Adat", "Képlet", "Rendezve", "Behelyettesítés", "Számolva", "Eredmény", "Ellenőrzés", "Előző", "Kérdés",
            "Saját", "Miért", "Csapda", "Jelentése", "Javítói", "Összevetés", "Tipp", "Ökölszabály", "Hullámhossz",
            "Definíció", "Ok", "Használat", "Huffman", "Kódszavak", "Párok", "Teljesítmény", "Doppler", "Bruttó",
            "Kód", "Vevő", "Honnan", "Átváltás", "Táblázatból", "Táblázat", "Küszöbök", "Hibás", "Gyors", "Bevétel", "Költség", "Csomagsebesség", "Csomagméret", "Hasznos", "Mintavétel",
            "Interlace", "Mozgásérzet", "Villogásmentesség", "Frekvenciabeli", "Időbeli", "Pálcikák", "Csapok",
            "A3", "A8", "A5", "LU", "HO", "Paging", "Ami", "Ára", "Kihasználtság", "Nyquist-feltétel",
            "Legrosszabb", "Egy", "Csatornák", "Erlang-B", "Bontás", "Útkülönbség", "Csillapítás", "Erősítés",
            "Fontos", "Vivő", "Gyakoriság", "Kiegészítés", "Klaszter", "Nagy", "Mit", "Győri", "Multiplex", "Fájdalomküszöb", "Általánosan", "Az",
            "Négyszög", "Szinusz", "Prekódolás", "Frekvencialöket", "Csúcs", "FDMA", "TDMA", "CDMA", "OFDMA",
            "Lebonyolított", "Sávszélesség", "Bitsebesség", "Jelzés", "Keret", "TS0", "Időrés", "PDH", "HLR", "VLR",
            "AuC", "EIR", "BTS", "BSC", "MSC", "GMSC", "IMSI", "IMEI", "MSISDN", "TMSI", "VAD", "FDM", "TDM", "FNR",
            "SMS", "IP-hálózat", "TCP", "IGMP", "Szigorú", "Fair", "WFQ", "DTMF", "Ára", "Háromszög"}

def mat(s):
    # $$...$$ -> \[...\]
    return re.sub(r"\$\$(.+?)\$\$", r"\\[\1\\]", s, flags=re.S)

def tex_sorok(t):
    t = t.replace(r"=\,?", r"={?}")
    out = []
    for sor in t.split("\n"):
        sor = sor.strip()
        if not sor:
            continue
        if sor.startswith("$$") and sor.endswith("$$"):
            out.append(r"\kiemelt{" + sor[2:-2] + "}")
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", sor)
        if m:
            out.append(r"\lepes{%s.}{%s}" % (m.group(1), mat(m.group(2))))
            continue
        m = re.match(r"^([^:]{1,48}?):\s+(.*)$", sor)
        if m and not m.group(1).startswith("$") and m.group(1).split()[0] in ELSO_SZO \
                and (m.group(1).split()[0] != "Az" or m.group(1) == "Az út") \
                and (m.group(1).split()[0] != "Egy" or m.group(1) in ("Egy jó kód", "Egy rádiós szakasz")):
            cim, szoveg = m.group(1), mat(m.group(2))
            if cim == "Eredmény":
                out.append(r"\eredmeny{" + szoveg + "}")
            elif cim == "Kérdés":
                out.append(r"\kerdes{" + szoveg + "}")
            else:
                out.append(r"\cimke{%s}{%s}" % (cim, szoveg))
            continue
        out.append(r"\bek{" + mat(sor) + "}")
    return "\n".join(out)

PREAMB = r"""\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage[magyar]{babel}
\usepackage{amsmath,amssymb}
\usepackage[p,osf=false]{XCharter}
\usepackage[charter,vvarbb,scaled=1.02]{newtxmath}
\usepackage{microtype}
\usepackage[paperwidth=105mm,paperheight=74mm,left=5.5mm,right=5.5mm,top=8.2mm,bottom=7.6mm,
            headheight=10pt,headsep=2.6mm,footskip=5.2mm]{geometry}
\usepackage{graphicx}
\usepackage{ragged2e}
\usepackage{fancyhdr}
\usepackage[hidelinks,pdfusetitle,bookmarksopen]{hyperref}
\hypersetup{pdftitle={Infokommunikáció tanulókártyák},pdfauthor={},pdfstartview=Fit,pdfpagemode=UseOutlines}
\DeclareUnicodeCharacter{2713}{\ensuremath{\checkmark}}
\DeclareUnicodeCharacter{2717}{\ensuremath{\times}}
\setlength{\parindent}{0pt}
\setlength{\topskip}{0pt}
\setlength{\parskip}{0pt}
\lineskiplimit=1.5pt \lineskip=2.5pt
\frenchspacing
\delimitershortfall=-1pt
\setlength{\fboxsep}{2.2pt}
\setlength{\fboxrule}{0.4pt}

% --------- fej és láb (oldalanként átírt makrókkal)
\newcommand\fejbal{}\newcommand\fejjobb{}\newcommand\lab{}
\pagestyle{fancy}\fancyhf{}
\renewcommand{\headrulewidth}{0.4pt}
\fancyhead[L]{\footnotesize\fejbal}
\fancyhead[R]{\footnotesize\fejjobb}
\fancyfoot[C]{\footnotesize\lab}

% --------- kártyaelemek
\newlength\tavolsag \setlength\tavolsag{3.2pt}
\newcommand\bek[1]{\par#1\par\vspace{\tavolsag}}
\newcommand\cimke[2]{\par\textbf{#1:}\enspace#2\par\vspace{\tavolsag}}
\newcommand\lepes[2]{\par\hangindent=1.1em\hangafter=1\makebox[1.1em][l]{#1}#2\par\vspace{\tavolsag}}
\newcommand\kiemelt[1]{\par\vspace{1.5pt}{\centering$\displaystyle #1$\par}\vspace{\tavolsag}\vspace{2pt}}
\newcommand\kerdes[1]{\par\vspace{1.5pt}\hrule height 0.25pt\vspace{3.5pt}\textbf{Kérdés:}\enspace#1\par}
\newcommand\eredmeny[1]{\par\vspace{1pt}\fbox{\parbox{\dimexpr\linewidth-2\fboxsep-2\fboxrule\relax}{\RaggedRight\textbf{Eredmény:}\enspace#1}}\par\vspace{\tavolsag}\vspace{1pt}}
\newcommand\forras[1]{{\footnotesize\itshape #1}\par\vspace{4pt}}

% --------- illesztés: a test egy dobozba kerül, ha nem fér el, kisebb betűvel újra, végül kicsinyítés
\newsavebox\kbox
\newcommand\probal[2]{\sbox\kbox{\parbox[t]{\textwidth}{#1\setlength\tavolsag{3.2pt}#2}}}
\newcommand\meret{\dimexpr\ht\kbox+\dp\kbox\relax}
\newcommand\test[1]{%
  \probal{\normalsize}{#1}%
  \ifdim\meret>\textheight \typeout{SZINT small \thepage}\probal{\small\setlength\tavolsag{2.6pt}}{#1}\fi
  \ifdim\meret>\textheight \typeout{SZINT footnotesize \thepage}\probal{\footnotesize\setlength\tavolsag{2pt}}{#1}\fi
  \ifdim\meret>\textheight \typeout{SZINT scriptsize \thepage}\probal{\scriptsize\setlength\tavolsag{1.6pt}}{#1}\fi
  \ifdim\meret>\textheight
    \typeout{KICSINYITES oldal \thepage}%
    \resizebox*{!}{\textheight}{\usebox\kbox}%
  \else
    \usebox\kbox
  \fi
  \clearpage}
"""
# a \probal második argumentuma elé tett \setlength felülírná a méretfüggő térközt, ezért egyszerűbben:
PREAMB = PREAMB.replace(r"\newcommand\probal[2]{\sbox\kbox{\parbox[t]{\textwidth}{#1\setlength\tavolsag{3.2pt}#2}}}",
                        r"\newcommand\probal[2]{\sbox\kbox{\parbox[t]{\textwidth}{\RaggedRight\setlength\tavolsag{3.2pt}#1#2}}}")

def esc(s):
    return s.replace("&", r"\&").replace("%", r"\%").replace("#", r"\#")

def elso(tema):
    return next(i for i, c in enumerate(K) if c["tema"] == tema)

lapok = []
# tartalom
sorok = []
for t, nev in TEMAK.items():
    i = elso(t); db = sum(1 for c in K if c["tema"] == t)
    sorok.append(r"\hyperlink{k%03d}{%d.\enspace %s} \dotfill\ %d--%d" % (i + 1, t, esc(nev), i + 1, i + db))
fel = (len(sorok) + 1) // 2
lapok.append(r"""\renewcommand\fejbal{Infokommunikáció}\renewcommand\fejjobb{%d tanulókártya}
\renewcommand\lab{\hyperlink{k001}{Kezdés: 1. kártya $\rightarrow$}}
\hypertarget{tart}{}\pdfbookmark[0]{Tartalom}{tart}%%
{\scriptsize\itshape Kártyánként két oldal: kérdés, majd válasz. Lapozással vagy a lenti linkkel lehet továbblépni.\par}
\vspace{2pt}
{\scriptsize\setlength\parskip{0pt}%%
%s\par}
\clearpage""" % (N, r"\par ".join(sorok)))

for i, c in enumerate(K):
    nr = i + 1
    fej = r"%d.\enspace %s" % (c["tema"], esc(c["tema_nev"]))
    bm = ""
    if i == elso(c["tema"]):
        bm = r"\pdfbookmark[0]{%d. %s}{tema%d}" % (c["tema"], esc(c["tema_nev"]), c["tema"])
    kov = r"\hyperlink{k%03d}{következő $\rightarrow$}" % (nr + 1) if nr < N else r"\hyperlink{tart}{vége}"
    lapok.append(
        r"\renewcommand\fejbal{%s}\renewcommand\fejjobb{%d/%d \textperiodcentered\ kérdés}" % (fej, nr, N) + "\n"
        r"\renewcommand\lab{\hyperlink{v%03d}{\textbf{Válasz $\rightarrow$}}}" % nr + "\n"
        r"\hypertarget{k%03d}{}%s" % (nr, bm) + "\n"
        r"\test{\forras{%s}%s}" % (c["forras"], tex_sorok(c["kerdes"])))
    lapok.append(
        r"\renewcommand\fejbal{%s}\renewcommand\fejjobb{%d/%d \textperiodcentered\ \textbf{válasz}}" % (fej, nr, N) + "\n"
        r"\renewcommand\lab{\hyperlink{k%03d}{$\leftarrow$ kérdés}\hspace{1.6em}\hyperlink{tart}{tartalom}\hspace{1.6em}%s}" % (nr, kov) + "\n"
        r"\hypertarget{v%03d}{}" % nr + "\n"
        r"\test{\vspace{1pt}%s\par\vspace{2pt}{\footnotesize\textit{Témakör:} %s}}" % (tex_sorok(c["valasz"]), fej))

with open("kartyak.tex", "w", encoding="utf-8") as f:
    f.write(PREAMB + "\\begin{document}\n" + "\n\n".join(lapok) + "\n\\end{document}\n")

# ---------------------------------------------------------------- PDF
for _ in range(2):
    r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "kartyak.tex"],
                       capture_output=True, text=True, errors="replace")
    if r.returncode:
        print(r.stdout[-3000:]); raise SystemExit("pdflatex hiba")
log = open("kartyak.log", encoding="latin-1").read()
kics = re.findall(r"KICSINYITES oldal (\d+)", log)
print("kicsinyített oldalak:", kics or "nincs")
print("kisebb betű:", re.findall(r"SZINT (\w+) (\d+)", log))
print("Overfull:", len(re.findall(r"Overfull \\hbox", log)))
shutil.copy("kartyak.pdf", "Infokomm_tanulokartyak.pdf")  # kartyak.pdf marad az EPUB-képekhez

# ---------------------------------------------------------------- EPUB (fix elrendezés, oldalképek)
W, H = 1050, 740
kepdir = "_epub_kepek"
shutil.rmtree(kepdir, ignore_errors=True); os.makedirs(kepdir)
subprocess.run(["pdftoppm", "-png", "-scale-to-x", str(W), "-scale-to-y", str(H), "kartyak.pdf", f"{kepdir}/p"], check=True)
kepek = sorted(glob.glob(f"{kepdir}/p-*.png"))
assert len(kepek) == 2 * N + 1, len(kepek)

def nev(j):  # j: 0 = tartalom, 1.. = oldalak sorban
    return "tartalom.xhtml" if j == 0 else (f"k{(j + 1) // 2:03d}.xhtml" if j % 2 else f"v{j // 2:03d}.xhtml")

def lap(j):
    cel = nev(j + 1) if j + 1 <= 2 * N else nev(0)
    return ('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
            '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="hu" xml:lang="hu">'
            f'<head><meta charset="utf-8"/><meta name="viewport" content="width={W}, height={H}"/><title>{j}</title>'
            '<style>html,body{margin:0;padding:0;width:%dpx;height:%dpx;overflow:hidden}img{display:block;width:%dpx;height:%dpx}</style></head>'
            % (W, H, W, H) +
            f'<body><a href="{cel}"><img src="img/{j:03d}.png" alt="{j}. oldal"/></a></body></html>')

nav_li = "".join(f'<li><a href="k{elso(t) + 1:03d}.xhtml">{t}. {html.escape(nv)}</a></li>' for t, nv in TEMAK.items())
nav = ('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
       '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="hu" xml:lang="hu">'
       '<head><meta charset="utf-8"/><title>Tartalom</title></head><body>'
       f'<nav epub:type="toc" id="toc"><h1>Témakörök</h1><ol><li><a href="tartalom.xhtml">Tartalom</a></li>{nav_li}</ol></nav>'
       '</body></html>')
uid = "urn:uuid:" + str(uuid.uuid5(uuid.NAMESPACE_URL, "infokomm-tanulokartyak"))
most = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
man = ['<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>']
spine = []
for j in range(2 * N + 1):
    man.append(f'<item id="p{j}" href="{nev(j)}" media-type="application/xhtml+xml"/>')
    man.append(f'<item id="i{j}" href="img/{j:03d}.png" media-type="image/png"' + (' properties="cover-image"' if j == 0 else '') + '/>')
    spine.append(f'<itemref idref="p{j}"/>')
opf = ('<?xml version="1.0" encoding="utf-8"?>'
       '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="hu">'
       '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">'
       f'<dc:identifier id="uid">{uid}</dc:identifier><dc:title>Infokommunikáció tanulókártyák</dc:title>'
       f'<dc:language>hu</dc:language><meta property="dcterms:modified">{most}</meta>'
       '<meta property="rendition:layout">pre-paginated</meta><meta property="rendition:spread">none</meta>'
       '<meta property="rendition:orientation">auto</meta></metadata>'
       f'<manifest>{"".join(man)}</manifest><spine>{"".join(spine)}</spine></package>')
container = ('<?xml version="1.0" encoding="utf-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">'
             '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
with zipfile.ZipFile("Infokomm_tanulokartyak.epub", "w") as z:
    z.writestr(zipfile.ZipInfo("mimetype"), "application/epub+zip", compress_type=zipfile.ZIP_STORED)
    z.writestr("META-INF/container.xml", container, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr("OEBPS/content.opf", opf, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr("OEBPS/nav.xhtml", nav, compress_type=zipfile.ZIP_DEFLATED)
    for j, kep in enumerate(kepek):
        z.write(kep, f"OEBPS/img/{j:03d}.png", compress_type=zipfile.ZIP_STORED)
        z.writestr("OEBPS/" + nev(j), lap(j), compress_type=zipfile.ZIP_DEFLATED)
shutil.rmtree(kepdir)
for e in ("aux", "log", "out", "toc"):
    if os.path.exists("kartyak." + e) and e != "log":
        os.remove("kartyak." + e)
print(N, "kártya: CSV, PDF, EPUB kész")
