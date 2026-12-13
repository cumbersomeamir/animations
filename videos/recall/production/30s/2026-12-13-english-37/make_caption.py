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
    ("US Patent 4,750,592 (U.S. Elevator Corp.), elevator position sensing with vanes and car-mounted sensors", "https://patents.google.com/patent/US4750592A/en"),
    ("US Patent 4,245,721 (Otis), floor distance sensor: a U-shaped sensor the landing vane passes through", "https://patents.google.com/patent/US4245721A/en"),
    ("ASME A17.1-2004 Safety Code for Elevators and Escalators, 1.3 Definitions (leveling, leveling zone, two-way automatic maintaining leveling device)", "https://archive.org/details/gov.law.asme.a17.1.2004"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: one common design is shown (others use magnets or a third, middle sensor); sizes, speeds and the sink are exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
