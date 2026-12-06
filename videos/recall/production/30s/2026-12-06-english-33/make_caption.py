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
    ("M. Dolev, US Patent 8,950,226, Cylinder lock assembly", "https://patents.google.com/patent/US8950226B2/en"),
    ("L. Yale Jr., US Patent 48,475, Improvement in Locks (1865)", "https://patents.google.com/patent/US48475A/en"),
    ("Newfrey, US Patent 7,104,098, Front loading lock assembly", "https://patents.google.com/patent/US7104098B2/en"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "The lock is a simplified 5-pin cut-away; real locks vary and many add security features.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
