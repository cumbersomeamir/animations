"""Derived cut-outs from the public-domain archival assets (run once; outputs committed in assets/derived/).
- stone: Buckland 1829 Pl. XXIX fig. 1 (large coprolite with fish scales), background paper removed
- section: Buckland 1829 Pl. XXVIII fig. 12 (transverse section: spiral lamina with fish scales), paper removed
- skeleton_lines: Conybeare 1824 Pl. XLIX fig. 6 detail as an alpha line mask (ink -> opaque), for drawing the engraving in cream on dark
Usage: python tools/cutouts.py"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
A = Path(__file__).resolve().parent.parent / "assets"; D = A / "derived"; D.mkdir(exist_ok=True)

def cutout(src, box, out, thr=236, close=9):
    im = Image.open(A / src).convert("RGB").crop(box); L = np.asarray(im.convert("L"), np.float32)
    m = L < thr
    m = ndi.binary_closing(m, structure=np.ones((close, close)), iterations=2)
    m = ndi.binary_fill_holes(m)
    lab, n = ndi.label(m); sizes = ndi.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sizes)))
    m = ndi.binary_fill_holes(ndi.binary_opening(m, structure=np.ones((5, 5))))
    a = ndi.gaussian_filter(m.astype(np.float32), 1.6)
    rgba = np.dstack([np.asarray(im), (np.clip(a, 0, 1) * 255).astype(np.uint8)])
    ys, xs = np.where(a > 0.02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    Image.fromarray(rgba[y0:y1, x0:x1], "RGBA").save(D / out); print(out, x1 - x0, y1 - y0)

cutout("buckland-1829-coprolites-plate29-pd.jpg", (215, 170, 705, 1150), "stone-pl29-fig1.png")
cutout("buckland-1829-coprolites-plate28-pd.jpg", (1065, 1505, 1500, 2010), "section-pl28-fig12.png", thr=238, close=7)

im = Image.open(A / "conybeare-1824-ichthyosaurus-restoration-pl49-detail-pd.jpg").convert("L"); L = np.asarray(im, np.float32)
paper = ndi.median_filter(L, size=41)  # local paper tone
a = np.clip((paper - L - 18) / 90, 0, 1)
a[:110, 760:] = 0  # drop the plate header text from the line mask (the header stays on the print version)
a[:70, :260] = 0   # drop the "Communis." label fragment
Image.fromarray(np.dstack([np.full_like(L, 255), np.full_like(L, 255), np.full_like(L, 255), a * 255]).astype(np.uint8), "RGBA").save(D / "skeleton-lines-pl49.png"); print("skeleton-lines-pl49.png", im.size)
