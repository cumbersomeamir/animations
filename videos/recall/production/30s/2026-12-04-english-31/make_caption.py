"""Write publishing-caption.txt from script.json, so the post copy always matches the final spoken transcript.

Layout: the hook line; the explanation and payoff lines (l02-l08) as one paragraph; the CTA (l09); one illustration note;
sources; hashtags.
Usage: python3 make_caption.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(HERE, "script.json")))
L = {l["id"]: l["text"] for l in S["lines"]}
SOURCES = [
    ("Snap-on, US Patent 7,174,818, Click-type torque wrench", "https://patents.google.com/patent/US7174818B1/en"),
    ("Tohnichi, US Patent 5,617,766, Torque wrench device", "https://patents.google.com/patent/US5617766A/en"),
    ("Snap-on torque wrench instructions", "https://public.snapon.com/R_RRD/pdfs/ZQDTQTEINT.PDF"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "The wrench is a simplified cut-away of a common trip-block design; makers name the parts differently, and the swing at the click is exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
