"""Archival crops for english-40 (Dorothy Vaughan). Usage: python -I tools/cutouts.py <download dir>
Inputs (downloaded 2026-12-16 into <download dir>):
  dorothy-vaughan-10people.jpg  2376x3180 grey; header photo of NASA's biography "Dorothy Vaughan" (nasa.gov/people/dorothy-vaughan/)
  gpn-2000-001932.jpg           1536x1229; NASA LRC-1952-B701_P-74753 "Computer at her work with microscope and the Friden calculating machine"
                                (nasa.gov/history/langleys-computers-1935-1970/)
  lrc1957_704_large.jpg         1920x1224; NASA LRC-1957-B701_P-05391 "IBM 704 Computer Operations", 1957-12-16, NACA/Taub (images.nasa.gov)
  westarea-cafe.jpg             8722x5679 grey; NACA drawing LD-13899 sheet 42 "West Area Cafeteria, Bldg. No. 1227", drawn 8-8-44
                                (NASA Langley Engineering Drawing Files; nasa.gov/history/langleys-computers-1935-1970/)
Outputs in assets/: crops only (no retouching); the drawing is toned from black-on-white to ink on cream."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
SRC = Path(sys.argv[1]); OUT = Path(__file__).resolve().parent.parent / "assets"

def tone(g, ink=(38, 44, 52), paper=(246, 240, 226)):
    a = np.asarray(g.convert("L"), dtype=np.float32) / 255.0
    rgb = np.stack([ink[i] + (paper[i] - ink[i]) * a for i in range(3)], -1)
    return Image.fromarray(rgb.clip(0, 255).astype(np.uint8))

# her portrait: crop inside the vignette (face and shoulders), 800 px wide
p = Image.open(SRC / "dorothy-vaughan-10people.jpg").convert("L")
p.crop((277, 436, 2138, 2772)).resize((800, 1004), Image.LANCZOS).save(OUT / "vaughan-portrait-nasa.jpg", quality=92)
# a human computer at her Friden, 1952 (whole frame)
Image.open(SRC / "gpn-2000-001932.jpg").convert("L").save(OUT / "computer-friden-1952-nasa.jpg", quality=92)
# the IBM 704 room at Langley, 1957 (whole frame)
Image.open(SRC / "lrc1957_704_large.jpg").convert("L").save(OUT / "ibm704-langley-1957-nasa.jpg", quality=92)
# the 1944 West Area Cafeteria plan: the floor plan (dining rooms, kitchen, wash rooms) at 1/2.5 scale, toned
c = Image.open(SRC / "westarea-cafe.jpg")
plan = c.crop((580, 2150, 5500, 4900)); plan = plan.resize((round(plan.width / 2.5), round(plan.height / 2.5)), Image.LANCZOS)
tone(plan).save(OUT / "westarea-cafeteria-1944-plan-nasa.jpg", quality=92)
# its title block (WEST AREA CAFETERIA / NATIONAL ADVISORY COMMITTEE FOR AERONAUTICS ... LD-13899), toned
tb = c.crop((7330, 5040, 8722, 5520)); tb = tb.resize((round(tb.width / 2), round(tb.height / 2)), Image.LANCZOS)
tone(tb).save(OUT / "westarea-cafeteria-1944-title-nasa.jpg", quality=92)
for f in sorted(OUT.glob("*-nasa.jpg")): print(f.name, Image.open(f).size)
