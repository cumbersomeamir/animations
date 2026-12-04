"""Frame-zero candidate comparison at phone-grid size: each candidate placed among earlier Meshline thumbnails in a
3x2 feed grid of 160 px-wide tiles (no upscaling afterwards). Usage: python3 thumb_grid.py candA.png candB.png out.png"""
import sys
from PIL import Image, ImageDraw, ImageFont
a, b, out = sys.argv[1:4]
nb = ['../2026-12-03-english-30/meshline-30s-english30-01-thumbnail.png', '../2026-12-02-english-29/meshline-30s-english29-01-thumbnail.png',
      '../2026-12-01-english-28/meshline-30s-english28-01-thumbnail.png', '../2026-11-30-english-27/meshline-30s-english27-01-thumbnail.png',
      '../2026-11-29-english-26/meshline-30s-english26-01-thumbnail.png']
TW, TH, GUT = 160, 284, 4
def grid(cand):
    tiles = [cand] + nb
    g = Image.new('RGB', (3 * TW + 4 * GUT, 2 * TH + 3 * GUT), (0, 0, 0))
    for k, p in enumerate(tiles):
        im = Image.open(p).convert('RGB').resize((TW, TH), Image.LANCZOS)
        g.paste(im, (GUT + (k % 3) * (TW + GUT), GUT + (k // 3) * (TH + GUT)))
    return g
ga, gb = grid(a), grid(b)
sheet = Image.new('RGB', (ga.width * 2 + 40, ga.height + 40), (255, 255, 255))
sheet.paste(ga, (0, 40)); sheet.paste(gb, (ga.width + 40, 40))
d = ImageDraw.Draw(sheet); f = ImageFont.load_default()
d.text((4, 12), 'A  "THE CABLE IS AN ANTENNA" (top-left tile)', fill=(0, 0, 0), font=f); d.text((ga.width + 44, 12), 'B  "IT LEAKS ON PURPOSE" (top-left tile)', fill=(0, 0, 0), font=f)
sheet.save(out); print('grid ->', out, sheet.size)
