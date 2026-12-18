"""Write publishing-caption.txt from script.json, so the post copy always matches the final spoken transcript.

Layout: the hook line; the explanation and payoff lines as one paragraph; the CTA (last line); one illustration note;
sources; hashtags.
Usage: python3 make_caption.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(HERE, "script.json")))
L = {l["id"]: l["text"] for l in S["lines"]}
SOURCES = [
    ("ETA 2824-2 technical communication: oscillating weight on a ball bearing, reversing wheel and auxiliary reversing wheel, ratchet wheel; minimum power reserve 38 h", "https://shopb2b.eta.ch/technicaldocuments/index/pdf/id/1883"),
    ("ETA 2824-2: self-winding mechanism, bidirectional (the ETA 7750 is unidirectional)", "https://portal.eta.ch/en/2824-2-2824-2-5.html"),
    ("US Patent 6,543,929: the rotor can rotate 360° in either direction; arm movements swing it back and forth; 36-48 hours whether worn or not", "https://patents.google.com/patent/US6543929"),
    ("US Patent 10,338,527 (Swatch Group): winding in a single direction or both; lying flat, the effect of gravity is negligible", "https://patents.google.com/patent/US10338527B2/en"),
    ("Horopedia, Oscillating weight: a half-disc pivoting freely, heavy rim, drawn toward the ground by gravity", "https://horopedia.org/oscillating-weight/"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: one generic bidirectional automatic is drawn in cut-away; parts are simplified and enlarged, the rotor and balance are slowed down and the spring winds far faster than real. Some automatics wind in one direction only, and the rotor's inertia helps too.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #watches #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
