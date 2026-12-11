"""Compare the two frame-zero thumbnail candidates at phone-feed size (english-35).
Writes ../qa/thumbnail-candidates/phone-grid-compare.png (each candidate in the centre of a 3 x 3 feed of this app's earlier thumbnails, 130 px cells,
plus both candidates at 160 x 284) and measures.txt (Rec.709 luminance at 160 x 284)."""
import os, glob
import numpy as np
from PIL import Image, ImageDraw
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '..', 'qa', 'thumbnail-candidates'); os.makedirs(out, exist_ok=True)
cands = {'A': os.path.join(here, 'build', 'thumbnail.png'), 'B': os.path.join(here, 'build', 'thumbnail-candB.png')}
me = os.path.basename(os.path.dirname(here))  # this episode's folder: its own exported thumbnail is not a feed neighbour
prev = sorted(p for p in glob.glob(os.path.join(here, '..', '..', '2026-1*-english-*', 'nutriai-30s-english*-thumbnail.png')) if os.path.basename(os.path.dirname(p)) != me)[-8:]
def lum(im): a = np.asarray(im.convert('RGB')).astype(float) / 255; return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
lines = ['Measured on each candidate scaled to 160 x 284 px (Rec.709 luminance, 0-1). Hook background = rows 30-49 (x 20-140, above the headline) plus the 8 px side margins beside the headline (rows 85-129). Subject band = rows 160-249.']
small = {}
for k, p in cands.items():
    im = Image.open(p).convert('RGB').resize((160, 284), Image.LANCZOS); small[k] = im; L = lum(im)
    bgv = np.concatenate([L[30:50, 20:140].ravel(), L[85:130, :8].ravel(), L[85:130, -8:].ravel()])
    lines.append(f'{k} @160 px: mean luminance {L.mean():.3f}; background luminance around the hook {bgv.mean():.3f} (lower = more contrast for white/yellow type); frame luminance spread (std) {L.std():.3f}; subject-band spread {L[160:250].std():.3f}')
cw, ch = 130, 231; W = 2 * (3 * cw + 4 * 6) + 40 + 2 * 160 + 30; H = max(3 * ch + 4 * 6, 284) + 60
canvas = Image.new('RGB', (W, H), (245, 245, 245)); d = ImageDraw.Draw(canvas)
for gi, k in enumerate(cands):
    x0 = 10 + gi * (3 * cw + 4 * 6 + 20); d.text((x0, 8), f'candidate {k} in a feed of earlier thumbnails (130 px cells)', fill=(0, 0, 0))
    tiles = [Image.open(p).convert('RGB') for p in prev]
    for i in range(9):
        r, c = divmod(i, 3); im = Image.open(cands[k]).convert('RGB') if i == 4 else tiles[(i if i < 4 else i - 1) % len(tiles)]
        canvas.paste(im.resize((cw, ch), Image.LANCZOS), (x0 + 6 + c * (cw + 6), 28 + 6 + r * (ch + 6)))
    d.rectangle([x0 + 6 + cw + 6 - 3, 28 + 6 + ch + 6 - 3, x0 + 6 + 2 * cw + 6 + 2, 28 + 6 + 2 * ch + 6 + 2], outline=(255, 0, 0), width=3)
xs = 10 + 2 * (3 * cw + 4 * 6 + 20)
for i, k in enumerate(cands): canvas.paste(small[k], (xs + i * 170, 34)); d.text((xs + i * 170, 8), f'{k} @160', fill=(0, 0, 0))
canvas.save(os.path.join(out, 'phone-grid-compare.png'))
open(os.path.join(out, 'measures.txt'), 'w').write('\n'.join(lines) + '\nFeed neighbours: ' + ', '.join(os.path.basename(p) for p in prev) + '\n'); print('\n'.join(lines))
