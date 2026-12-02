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
    ("Pentel, US Patent 4,140,408, Push type mechanical pencil", "https://patents.google.com/patent/US4140408A/en"),
    ("Kotobuki, US Patent 4,386,865, Automatic sharp pencil", "https://patents.google.com/patent/US4386865A/en"),
    ("Kotobuki, US Patent 4,714,365, Mechanical pencil", "https://patents.google.com/patent/US4714365A/en"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "The pencil is a simplified cut-away (proportions compressed, the lead steps exaggerated); chucks have two, three or more jaws depending on the maker.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
