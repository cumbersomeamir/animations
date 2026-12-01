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
    ("Stanley Works (E. C. Rutty), US Patent 3,942,738, Coilable rule", "https://patents.google.com/patent/US3942738A/en"),
    ("Milwaukee Electric Tool, US Patent 11,092,418, spiral spring retraction system", "https://patents.google.com/patent/US11092418B2/en"),
    ("Cooper Brands, US Patent 7,555,845, Automatic locking tape measure", "https://patents.google.com/patent/US7555845B2/en"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "The tape measure is a simplified model; designs vary (some brake the reel, some put the spring beside it), and sizes and speeds are illustrative.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
