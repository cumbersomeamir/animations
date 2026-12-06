"""Derived graphics from the public-domain patent scans (run once; outputs are committed in assets/derived/).
- machine-fig1-lines.png: Fig. 1 of her 1871 drawing sheet 1 (NARA) as an alpha line mask (ink = opaque), for light-on-dark use.
- bag-fig9-kraft.png: Fig. 9 of the printed patent ("a perspective view of the finished bag"), its three faces filled with kraft-paper
  tones (original colouring) under the patent's own ink lines; transparent outside the bag.
Usage: python tools/cutouts.py   (needs numpy, scipy, pillow)"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
ROOT = Path(__file__).resolve().parent.parent
A, D = ROOT / "assets", ROOT / "assets/derived"
D.mkdir(exist_ok=True)

def line_mask(img, box, lo=18, hi=90):
    """ink darkness relative to the local paper (median-filtered) -> alpha"""
    g = np.asarray(img.crop(box).convert("L"), dtype=np.float32)
    paper = ndi.median_filter(g, size=31)
    d = np.clip(paper - g, 0, None)
    return np.clip((d - lo) / (hi - lo), 0, 1)

# Fig. 1 (front elevation of the machine), sheet 1, asset px
s1 = Image.open(A / "knight-1871-patent-116842-sheet1-nara-pd.jpg")
FIG1 = (380, 560, 1645, 1385)
m = line_mask(s1, FIG1)
out = np.zeros(m.shape + (4,), np.uint8); out[..., :3] = 255; out[..., 3] = (m * 255).astype(np.uint8)
Image.fromarray(out, "RGBA").save(D / "machine-fig1-lines.png"); print("machine-fig1-lines.png", out.shape[1], out.shape[0])

# Fig. 9 (finished bag), printed patent sheet 3 crop (USPTO), crop px
f9 = Image.open(A / "knight-1871-patent-116842-fig9-uspto-pd.png").convert("L")
SC = 3                                                     # supersample the fills for smooth edges
P = {1: (47, 150), 2: (360, 147), 3: (290, 273), 4: (603, 273), 5: (603, 467), 6: (290, 467), 7: (47, 340)}
FACES = [((1, 2, 4, 3), (214, 176, 122)), ((1, 3, 6, 7), (168, 124, 72)), ((3, 4, 5, 6), (190, 148, 92))]
FLAP = [(297, 280), (410, 443), (483, 443), (597, 277)]  # the folded flap on the bottom face (from the figure's lines)
W_, H_ = f9.size
fill = Image.new("RGB", (W_ * SC, H_ * SC), (40, 28, 16)); alpha = Image.new("L", (W_ * SC, H_ * SC), 0)
df, da = ImageDraw.Draw(fill), ImageDraw.Draw(alpha)
for idx, col in FACES:
    poly = [(P[i][0] * SC, P[i][1] * SC) for i in idx]; df.polygon(poly, fill=col); da.polygon(poly, fill=255)
df.polygon([(x * SC, y * SC) for x, y in FLAP], fill=(204, 163, 104))
fill = fill.resize((W_, H_), Image.LANCZOS); alpha = alpha.resize((W_, H_), Image.LANCZOS).filter(ImageFilter.MaxFilter(5))
ink = np.asarray(f9, np.float32) / 255                     # 1 = paper, 0 = ink
ink = ndi.gaussian_filter(np.clip((ink - 0.25) / 0.6, 0, 1), 0.6)
rgb = np.asarray(fill, np.float32) * (0.18 + 0.82 * ink[..., None])
rng = np.random.default_rng(7); rgb *= (1 + rng.normal(0, 0.025, ink.shape))[..., None]   # paper grain
out = np.dstack([np.clip(rgb, 0, 255), np.asarray(alpha, np.float32)]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(D / "bag-fig9-kraft.png"); print("bag-fig9-kraft.png", W_, H_)

# the pencil note at the foot of sheet 1 ("Interference declared with Chas. F. Annan, Sep. 13 1870"): faint graphite, so its contrast
# is raised against the local paper (no retouching of the strokes); kept on its own paper colour
PN = (110, 2835, 1220, 2935)
g = np.asarray(s1.crop(PN).convert("RGB"), np.float32)
L = g.mean(2); paper = ndi.median_filter(L, size=41)
dark = np.clip((paper - L - 6) / 40, 0, 1) ** 0.8                     # 0 = paper, 1 = darkest graphite
pc = np.array([238, 228, 200], np.float32); ink_c = np.array([62, 58, 66], np.float32)
rgb = pc * (1 - dark[..., None]) + ink_c * dark[..., None]
Image.fromarray(rgb.astype(np.uint8)).save(D / "pencil-note-1870.png"); print("pencil-note-1870.png", rgb.shape[1], rgb.shape[0])
