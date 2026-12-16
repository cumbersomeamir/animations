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
    ("US Patent 4,378,612 (Schlage): the door closes under the main speed valve until the piston head passes the fluid passage; then oil reaches only the latch speed valve and is metered at the latch speed rate", "https://patents.google.com/patent/US4378612A/en"),
    ("US Patent 10,858,872 (Schlage): the spring drives the door closed while the hydraulic fluid resists and slows it; adjustment screws change the passage area for the main swing", "https://patents.google.com/patent/US10858872B2/en"),
    ("US Patent 4,793,023 (Yale): passages in the closer wall are covered or opened by the piston as it moves; latch speed can be set slow or fast", "https://patents.google.com/patent/US4793023A/en"),
    ("LCN 4050A installation instructions (Allegion): latch speed controls door speed during the last few degrees of closing; closing time evenly divided between main and latch speed", "https://us.allegion.com/content/dam/allegion-us-2/web-documents-2/InstallInstructions/LCN_4050A_Series_EDA_HEDA_Installation_Instructions_013435.pdf"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: one common rack-and-pinion closer is drawn in cut-away; ports, valves and oil flow are drawn larger than real and the closing is slowed down. The latch valve can also be set faster, to give the door a final push to latch.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
