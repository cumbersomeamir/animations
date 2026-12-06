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
    ("B.F. Goodrich, US Patent 3,184,807, Gasket containing a permanent magnet", "https://patents.google.com/patent/US3184807A/en"),
    ("M. Baermann, US Patent 2,959,832, Flexible or resilient permanent magnets", "https://patents.google.com/patent/US2959832A/en"),
    ("16 CFR part 1750 (refrigerator doors must open from inside)", "https://www.ecfr.gov/current/title-16/chapter-II/subchapter-D/part-1750"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "The gasket is a simplified cross-section; profiles and pole layouts vary by maker, and gaps and motion are exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
