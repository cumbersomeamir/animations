"""Archival crops for english-37 (assets/*, committed). Run with `python -I tools/cutouts.py <download dir>`.
Inputs in <download dir> (sources and licences in README.md):
  wu_aip.jpg          Commons "Informal portrait of Chien-shiung Wu.jpg", 1280 px thumbnail (AIP Emilio Segrè Visual Archives, Segrè Collection; CC BY 4.0)
  nist_figure3.jpg    NIST "The Fall of Parity": NBS photograph, physicists assembling the low-temperature apparatus (1957; U.S. government work)
  nist_figure2-8.gif  NIST "The Reversal of Parity Law in Nuclear Physics": NBS sketch of the apparatus (cryostat, specimen, counter, magnet poles)
  sp958.pdf           NIST SP 958 pp. 111-115 (2001), Fig. 1: page 90 of Ernest Ambler's NBS notebook, Dec. 27, 1956 (1-bit scan)
Nothing is retouched; the portrait is cropped to head and shoulders, the sketch to its drawing (the photo beside it is left out), and the notebook
scan (stored inverted, white on black, in the PDF) is turned back to ink on paper and toned."""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageOps

src = Path(sys.argv[1]); out = Path(__file__).resolve().parent.parent / "assets"
INK, PAPER = (30, 34, 52), (250, 246, 232)

def tone(g):  # grey (0 ink .. 255 paper) -> ink on warm paper
    g = g.convert("L")
    return Image.merge("RGB", [g.point(lambda v, a=a, b=b: round(a + (b - a) * v / 255)) for a, b in zip(INK, PAPER)])

# 1. portrait (AIP ESVA, CC BY 4.0): head and shoulders
Image.open(src / "wu_aip.jpg").convert("RGB").crop((170, 40, 850, 906)).save(out / "wu-portrait-aip-esva-ccby.jpg", quality=92)
# 2. NBS team at the apparatus (as published by NIST)
Image.open(src / "nist_figure3.jpg").convert("RGB").save(out / "nbs-1957-team-apparatus-pd.jpg", quality=95)
# 3. NBS sketch of the apparatus (drawing only), 2x Lanczos for print size
sk = Image.open(src / "nist_figure2-8.gif").convert("L").crop((0, 0, 372, 526))
tone(sk.resize((744, 1052), Image.LANCZOS)).save(out / "nbs-1957-apparatus-sketch-pd.png")
# 4. Ambler's notebook p. 90 (Dec. 27, 1956), from the PDF's embedded 1-bit image, inverted back to ink on paper, halved
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["pdfimages", "-png", str(src / "sp958.pdf"), f"{td}/nb"], check=True)
    nb = ImageOps.invert(Image.open(f"{td}/nb-000.png").convert("L"))
    nb = nb.resize((nb.width // 2, nb.height // 2), Image.LANCZOS)
    tone(nb).save(out / "ambler-notebook-p90-1956-12-27-pd.jpg", quality=92)
for f in sorted(out.iterdir()): print(f.name, Image.open(f).size)
