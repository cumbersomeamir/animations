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
    ("NSK Autoliv, US Patent 6,726,141 (emergency locking retractor)", "https://patents.google.com/patent/US6726141B1/en"),
    ("TRW, US Patent 5,014,926, Web sensitive and vehicle sensitive retractor", "https://patents.google.com/patent/US5014926A/en"),
    ("US FMVSS No. 209 (49 CFR 571.209)", "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.209"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "One locking mechanism is shown, simplified; designs differ (many use a two-stage sensor chain, and not all retractors have both sensors). Angles and speeds are exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
