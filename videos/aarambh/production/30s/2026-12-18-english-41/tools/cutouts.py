"""Archival crops for english-41 (Ellen Swallow Richards). Usage: python -I tools/cutouts.py <download dir>
Inputs (downloaded 2026-12-18 into <download dir>):
  shi/full_bcd1un8.jpg  2371x3514; frontispiece portrait of Ellen H. Richards in Caroline L. Hunt, "The Life of Ellen H. Richards"
                        (Boston: Whitcomb & Barrows, 1912); Science History Institute Digital Collections, work bu08e7l, Public Domain Mark 1.0
  shi/full_f42s2u2.jpg  3413x2360; plate "The Water Laboratory, showing the famous chlorine map", same book and work
  chlor_full.jpg        4636x3098; fold-out "State Board of Health Map of the State of Massachusetts showing Normal Chlorine" in
                        "Examinations by the State Board of Health of the Water Supplies and Inland Waters of Massachusetts, 1887-1890,
                        Part I" (Boston, 1890); Internet Archive b2499649x (London School of Hygiene & Tropical Medicine copy), page n706,
                        Public Domain Mark
  full6.jpg             4753x3230; fold-out "... Map of the State of Massachusetts showing River Basins, and places at which samples of
                        water were collected", same volume, page n6
Outputs in assets/: crops and downscales only (no retouching)."""
import sys
from pathlib import Path
from PIL import Image
SRC = Path(sys.argv[1]); OUT = Path(__file__).resolve().parent.parent / "assets"
# her portrait: the oval print with a margin of the book page around it, 900 px wide (sepia kept)
p = Image.open(SRC / "shi/full_bcd1un8.jpg").convert("RGB").crop((570, 535, 2075, 2540))
p.resize((900, round(900 * p.height / p.width)), Image.LANCZOS).save(OUT / "richards-portrait-1912-pd.jpg", quality=92)
# the water laboratory photo (the plate's photograph only, caption excluded), grey, 1600 px wide
l = Image.open(SRC / "shi/full_f42s2u2.jpg").convert("L").crop((645, 435, 2876, 1950))
l.resize((1600, round(1600 * l.height / l.width)), Image.LANCZOS).save(OUT / "water-laboratory-1912-pd.jpg", quality=92)
# the 1890 normal chlorine map and the sample-places map, whole sheets, 2400 px wide (colour kept)
for src, name in [("chlor_full.jpg", "normal-chlorine-map-1890-pd.jpg"), ("full6.jpg", "sample-places-map-1890-pd.jpg")]:
    m = Image.open(SRC / src).convert("RGB")
    m.resize((2400, round(2400 * m.height / m.width)), Image.LANCZOS).save(OUT / name, quality=90)
