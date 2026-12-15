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
    ("US Patent 4,930,227 (Stanley Works): the hook's slotted holes let it slide a distance equal to its thickness; true zero from its inside surface when pulled, from its outer surface when pushed", "https://patents.google.com/patent/US4930227A/en"),
    ("US Patent 7,627,958 (Fisco Tools): the hook's limited travel compensates for its thickness, giving a true zero in both butt-on and hook-on use", "https://patents.google.com/patent/US7627958B2/en"),
    ("US Patent 6,032,379 (Kyoto Measuring Instruments): the travel distance is equal to the thickness of the hook's catch", "https://patents.google.com/patent/US6032379A/en"),
    ("Fine Homebuilding, 25' Tapes (2004): the hook moves the distance of its own thickness; if its 90 degree angle changes, accuracy is diminished", "https://www.finehomebuilding.com/membership/pdf/16368/021161080.pdf"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: one common hook design is drawn (slots in the hook, one rivet cut in half); the hook thickness and slide are drawn several times larger than real, and the bend is exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #tools #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
