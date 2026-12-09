"""Archival crops and derived graphics (run once; outputs are committed in assets/ and assets/derived/).
Source: Alexander Fleming, "On the antibacterial action of cultures of a penicillium...", British Journal of Experimental Pathology 10(3):226-236,
June 1929, the Internet Archive scan of that issue (sim_international-journal-of-experimental-pathology_1929-06_10_3, PDF pages 38, 39, 41),
rendered at its native 400 ppi in greyscale. Crops only; no retouching.
- fleming-1929-bjep-p226-title-pd.png: the title, his name, "Received for publication May 10th, 1929" and the opening paragraph
- fleming-1929-bjep-p227-name-pd.png: the lines where he names the "mould broth filtrate" "penicillin"
- fleming-1929-bjep-plate-figs-pd.jpg: the plate page with Fig. 1 (photograph of the culture-plate) and Fig. 2 (his drawing of the test plate)
- derived/fig1-plate-photo.png: Fig. 1's photograph alone, levels stretched (black/white points only) so it reads on a phone
Usage: python tools/cutouts.py <bjep-1929-06.pdf>   (needs pdftoppm, numpy, pillow)"""
import sys, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent
A, D = ROOT / "assets", ROOT / "assets/derived"
D.mkdir(parents=True, exist_ok=True)
pdf = sys.argv[1]

def page(n):
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["pdftoppm", "-r", "400", "-gray", "-png", "-f", str(n), "-l", str(n), pdf, f"{td}/p"], check=True)
        return Image.open(next(Path(td).glob("p*.png"))).convert("L").copy()

p226, p227, plates = page(38), page(39), page(41)
p226.crop((360, 560, 2260, 1545)).save(A / "fleming-1929-bjep-p226-title-pd.png", optimize=True)
p227.crop((280, 980, 2260, 1225)).save(A / "fleming-1929-bjep-p227-name-pd.png", optimize=True)
plates.crop((560, 330, 2330, 3000)).save(A / "fleming-1929-bjep-plate-figs-pd.jpg", quality=92)   # Fig. 1 at x 206..1183, y 89..1077 of this crop
f1 = np.asarray(plates.crop((766, 419, 1744, 1408)), np.float32)
lo, hi = np.percentile(f1, 1), np.percentile(f1, 99.7)
Image.fromarray(np.clip((f1 - lo) / (hi - lo) * 255, 0, 255).astype(np.uint8)).save(D / "fig1-plate-photo.png", optimize=True)
for f in sorted(list(A.glob("fleming-1929*")) + list(D.glob("*.png"))): print(f.name, Image.open(f).size)
