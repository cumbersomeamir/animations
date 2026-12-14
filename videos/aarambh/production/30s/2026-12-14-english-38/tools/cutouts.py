"""Archival crops for english-38 (assets/*, committed). Run with `python -I tools/cutouts.py <download dir>`.
Inputs in <download dir> (sources and licences in README.md):
  mccoy_c1895.jpg   Commons "Elijah McCoy c1895.jpg", 1280 px thumbnail (scan from The Henry Ford, accession 96.0.32.48; cabinet card,
                    Sexton & Maxwell, St. Louis; public domain in the US, published before 1931)
  US129843.pdf      U.S. Patent 129,843, "Improvement in Lubricators for Steam-Engines", patented July 23, 1872 (Google Patents PDF of the
                    USPTO scan; two 300 dpi 1-bit pages)
Nothing is retouched: the portrait is cropped inside the print (the archive's handwritten margin note is left out); the patent pages are
cropped and toned from black-on-white to ink on warm paper; in the page-2 strip, ink pieces of the neighbouring lines that the crop cuts
through (tips of the line above, tops of the line below) are blanked so only the three quoted lines remain."""
import subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

src = Path(sys.argv[1]); out = Path(__file__).resolve().parent.parent / "assets"
INK, PAPER = (30, 34, 52), (250, 246, 232)

def tone(g):  # grey (0 ink .. 255 paper) -> ink on warm paper
    g = g.convert("L")
    return Image.merge("RGB", [g.point(lambda v, a=a, b=b: round(a + (b - a) * v / 255)) for a, b in zip(INK, PAPER)])

# 1. portrait (c. 1895): head and shoulders, inside the print border
Image.open(src / "mccoy_c1895.jpg").convert("RGB").crop((110, 80, 1190, 1380)).save(out / "mccoy-portrait-c1895-pd.jpg", quality=92)
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["pdfimages", "-png", str(src / "US129843.pdf"), f"{td}/p"], check=True)
    p1 = Image.open(f"{td}/p-000.png").convert("L"); p2 = Image.open(f"{td}/p-001.png").convert("L")
    # 2. page 1: header (name, title, number, date) and the drawing (the oil cup in section), halved with Lanczos
    tone(p1.crop((150, 300, 2170, 2320)).resize((1010, 1010), Image.LANCZOS)).save(out / "us129843-1872-p1-pd.png")
    # 3. page 2: "When the steam presses upon the piston the valve rises and allows the oil or other lubricating material used to pass out."
    q = p2.crop((1095, 1450, 1960, 1588)); a = np.array(q); lab, n = ndimage.label(a < 128, structure=np.ones((3, 3)))
    for i, sl in enumerate(ndimage.find_objects(lab)):  # quoted lines span rows 8..137; pieces lying wholly in rows 0..2 or starting at row 124+ belong to other lines
        if sl[0].stop <= 3 or sl[0].start >= 124: a[lab == i + 1] = 255
    tone(Image.fromarray(a)).save(out / "us129843-1872-p2-steam-quote-pd.png")
print("assets written")
