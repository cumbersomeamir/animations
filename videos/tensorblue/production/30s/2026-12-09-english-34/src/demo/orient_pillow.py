"""english-34 test, step 2: Pillow (pinned in requirements-pillow.txt) reads the files from step 1,
then applies the documented fix, ImageOps.exif_transpose ("If an image has an EXIF Orientation tag,
other than 1, transpose the image accordingly, and remove the orientation data."), and saves fixed.jpg.
Writes out/pillow.json."""
import json
import pathlib
import PIL
from PIL import Image, ImageOps

OUT = pathlib.Path(__file__).resolve().parent / "out"
ORIENT = 274


def info(path):
    with Image.open(path) as im:
        exif = im.getexif()
        return {"file": path.name, "format": im.format, "size": list(im.size),
                "orientation": exif.get(ORIENT)}


rec = {"pillow": PIL.__version__}
rec["tagged"] = info(OUT / "tagged.jpg")
rec["stripped"] = info(OUT / "stripped.jpg")
assert rec["tagged"]["orientation"] == 6 and rec["tagged"]["size"] == [800, 600], rec
assert rec["stripped"]["orientation"] is None and rec["stripped"]["size"] == [800, 600], rec

with Image.open(OUT / "tagged.jpg") as im:
    fixed = ImageOps.exif_transpose(im)
    rec["after_exif_transpose"] = {"size": list(fixed.size), "orientation": fixed.getexif().get(ORIENT)}
    fixed.save(OUT / "fixed.jpg", quality=92, exif=fixed.getexif())
rec["fixed"] = info(OUT / "fixed.jpg")
assert rec["fixed"]["size"] == [600, 800] and rec["fixed"]["orientation"] is None, rec
(OUT / "pillow.json").write_text(json.dumps(rec, indent=2) + "\n")
print(json.dumps(rec, indent=2))
