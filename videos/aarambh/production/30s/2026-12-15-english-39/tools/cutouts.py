"""Archival crops for english-39 (assets/*, committed). Run with `python -I tools/cutouts.py <download dir>`.
Inputs in <download dir> (sources and licences in README.md):
  telkes_1956.jpg   Commons "Maria Telkes NYWTS.jpg", 960 px thumbnail (Library of Congress, New York World-Telegram & Sun Newspaper
                    Photograph Collection, cph.3c13268, Sept. 4, 1956; staff photographer; no known copyright restrictions)
  US2595905.pdf     U.S. Patent 2,595,905, M. Telkes, "Radiant Energy Heat Transfer Device", application Aug. 29, 1946, patented May 6, 1952
                    (Google Patents PDF of the USPTO scan; 300 dpi 1-bit pages)
  US2677664.pdf     U.S. Patent 2,677,664, M. Telkes, "Composition of Matter for the Storage of Heat", filed Feb. 19, 1951, patented
                    May 4, 1954 (same source)
Nothing is retouched: the portrait is cropped to head and shoulders; the patent pieces are cropped and toned from black-on-white to ink on
warm paper; in the quote strip the word after the quoted sentence ("The") is blanked so the strip ends on the sentence's full stop."""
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

# 1. portrait (Sept. 4, 1956): head and shoulders
Image.open(src / "telkes_1956.jpg").convert("RGB").crop((100, 40, 910, 1053)).save(out / "telkes-portrait-1956-loc-nywts.jpg", quality=92)
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["pdfimages", "-png", str(src / "US2677664.pdf"), f"{td}/a"], check=True)
    subprocess.run(["pdfimages", "-png", str(src / "US2595905.pdf"), f"{td}/b"], check=True)
    # 2. U.S. 2,677,664 drawing sheet: header (date, name, number, title, filed) + Fig. 1 (a bin of salt containers) + Figs. 2-3, halved
    s = Image.open(f"{td}/a-000.png").convert("L").crop((200, 290, 1780, 2560))
    tone(s.resize((s.width // 2, s.height // 2), Image.LANCZOS)).save(out / "us2677664-1951-sheet-pd.png")
    # 3. U.S. 2,595,905, col. 2, lines 44-49: "found that the substance known as Glauber's salt, the deca-hydrate of sodium sulfate, is
    #    particularly suited for use in the heating of houses; it has a melting point of 90° F., and a relatively high heat of fusion of
    #    103 B. t. u. per pound."
    q = Image.open(f"{td}/b-002.png").convert("L").crop((985, 2874, 1860, 3078)); a = np.array(q)
    lab, n = ndimage.label(a < 128, structure=np.ones((3, 3)))
    for i, sl in enumerate(ndimage.find_objects(lab)):  # blank: "The" (last line, right of the word gap at page x 1733-1764), the tail of the
        (y0, y1), x0 = (sl[0].start, sl[0].stop), sl[1].start  # line above (wholly in rows 0..7) and tops of the line below (from row 193, left part)
        if (y0 >= 162 and x0 >= 1764 - 985) or (y0 == 0 and y1 <= 8) or (y0 >= 193 and x0 < 400): a[lab == i + 1] = 255
    tone(Image.fromarray(a)).save(out / "us2595905-1946-glauber-quote-pd.png")
print("assets written")
