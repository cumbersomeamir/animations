"""Archival crops for english-36 (assets/*, committed). Run with `python -I tools/cutouts.py <download dir>`.
Inputs in <download dir> (sources and licences in README.md):
  Laszlo_biro_inventor.jpg  Commons "Laszlo biro inventor.jpg" (1920x2422, c. 1950s; PD-AR-Photo + PD-1996)
  gb498997.pdf              GB 498,997 "Improved Fountain Pen" (applied 15 June 1938), DPMA's copy of the 1939 print
  birome_ad.jpg             Commons "Bolígrafo marca birome I.jpg", 1280 px thumbnail (Revista Leoplán, 1945; PD-AR anonymous + PD-1996)
The portrait crop stops above his mouth so that the cigarette holder in the original photograph is left out; nothing is retouched."""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

src = Path(sys.argv[1]); out = Path(__file__).resolve().parent.parent / "assets"
INK, PAPER = (34, 30, 24), (250, 244, 228)

def paper_tone(im):  # 1-bit/grey patent scan -> warm printed page (ink on cream), no other change
    g = im.convert("L")
    return Image.merge("RGB", [g.point(lambda v, a=a, b=b: round(a + (b - a) * v / 255)) for a, b in zip(INK, PAPER)])

# 1. portrait, c. 1950s: his whole head, from above the crown to just above the upper lip (the bottom 20 px are later torn away)
por = Image.open(src / "Laszlo_biro_inventor.jpg").convert("RGB")
por.crop((180, 0, 1640, 1330)).resize((1100, 1002), Image.LANCZOS).save(out / "biro-portrait-c1950s-pd-ar.jpg", quality=92)

# 2-4. GB 498,997 rendered at 220 dpi (1901 x 2573 per page)
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["pdftoppm", "-r", "220", "-png", str(src / "gb498997.pdf"), f"{td}/p"], check=True)
    p1, p3 = Image.open(f"{td}/p-1.png"), Image.open(f"{td}/p-3.png")
    # header + opening statement (below a later Dutch receipt stamp, which is left out): date, number, "Journalist", "rotatably mounted small ball"
    paper_tone(p1.crop((170, 265, 1560, 1030))).save(out / "gb498997-1938-p1-header-pd.jpg", quality=92)
    # "Owing to the fact that the dye is / hermetically closed in the space 5, it will / not become dry ..."
    paper_tone(p1.crop((845, 1858, 1455, 1972))).save(out / "gb498997-1938-p1-dry-pd.jpg", quality=92)
    # the drawing sheet: Fig. 1 (the pen in section) and Fig. 2 (the ball in the point)
    paper_tone(p3.crop((300, 280, 1580, 2340))).save(out / "gb498997-1938-sheet-pd.jpg", quality=90)

# 5. the 1945 Birome advertisement (Revista Leoplán), as published
Image.open(src / "birome_ad.jpg").convert("RGB").save(out / "birome-1945-leoplan-ad-pd-ar.jpg", quality=92)
for f in sorted(out.glob("*")): print(f.name, Image.open(f).size)
