"""Cut the archival scans into the episode's assets (run once; outputs are committed in assets/).
Usage: python -I tools/cutouts.py <download_dir>
Inputs (downloaded 2026-12-11, see README):
  sheet1.jpg, sheet7.jpg  LSE Library, Maps Descriptive of London Poverty 1898-9, sheets 1 and 7 (Public Domain Mark)
  v2_n28.jpg              Labour and Life of the People, vol. II (1891), p. 21 (Internet Archive b24764486_0002, Public Domain Mark)
  pa_n6.jpg               Pauperism, a picture; and The endowment of old age (1892), title page (Internet Archive pauperismpicture00bootuoft)
  booth_wellcome.jpg      Charles Booth, photograph by Russell & Sons, Wellcome Collection M0013547 (CC BY 4.0)"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None
src = Path(sys.argv[1]); out = Path(__file__).resolve().parent.parent / "assets"
def save(im, name, q=90): im.convert("RGB").save(out / name, quality=q); print(name, im.size)
s1 = Image.open(src / "sheet1.jpg"); s7 = Image.open(src / "sheet7.jpg")
save(s1.crop((1750, 2700, 4450, 5700)).resize((1350, 1500), Image.LANCZOS), "booth-map-1898-9-sheet1-east-lse-pdm.jpg")
save(s7.crop((5530, 3829, 8679, 7488)).resize((1300, 1511), Image.LANCZOS), "booth-map-1898-9-sheet7-westminster-lse-pdm.jpg")
leg = s7.crop((2127, 7650, 7488, 7811)); save(leg.resize((leg.width // 2, leg.height // 2), Image.LANCZOS), "booth-map-1898-9-sheet7-legend-lse-pdm.png")
p21 = Image.open(src / "v2_n28.jpg"); save(p21.crop((180, 1480, 2420, 3700)).resize((1344, 1332), Image.LANCZOS), "booth-1891-labour-life-v2-p21-pdm.jpg")
pa = Image.open(src / "pa_n6.jpg").convert("RGB"); tt = pa.crop((55, 265, 1500, 945))
from PIL import ImageDraw, ImageFilter  # mask a later library-stamp fragment ("Onta[rio]") in the top-right corner with the page's own paper tone
m = Image.new("L", tt.size, 0); ImageDraw.Draw(m).rectangle((1215, 0, 1445, 100), fill=255); m = m.filter(ImageFilter.GaussianBlur(10))
paper = tuple(int(v) for v in tt.crop((1000, 150, 1200, 250)).resize((1, 1), Image.BOX).getpixel((0, 0)))
tt = Image.composite(Image.new("RGB", tt.size, paper), tt, m)
save(tt.resize((1084, 510), Image.LANCZOS), "booth-1892-pauperism-title-pd.jpg")
por = Image.open(src / "booth_wellcome.jpg"); save(por.resize((1280, round(1280 * por.height / por.width)), Image.LANCZOS), "booth-russell-wellcome-m0013547-ccby.jpg")
