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
    ("G. de Mestral, US Patent 3,009,235 (1961), Separable fastening device", "https://patents.google.com/patent/US3009235A/en"),
    ("Velcro USA, US Patent 4,271,566 (1981), Shear attachments using hook and loop fastener elements", "https://patents.google.com/patent/US4271566A/en"),
    ("Velcro Industries, US Patent 4,984,339 (1991), Hook for hook and loop fasteners", "https://patents.google.com/patent/US4984339A/en"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Hooks and loops are drawn huge and few; real hook tape has around a hundred hooks per square centimetre.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
