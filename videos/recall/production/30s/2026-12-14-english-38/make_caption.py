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
    ("US Patent 5,207,317 (Lutron), snap-action switch actuator: the spring snaps the paddle over once it passes its midpoint", "https://patents.google.com/patent/US5207317"),
    ("US Patent 3,770,920 (Leviton), rocker-type electrical wall switch: a compressed coil spring tilts with the rocker and acts on a pivoted contact", "https://patents.google.com/patent/US3770920"),
    ("US Patent 7,468,492 (Defond), rocker switch: a spring-loaded plunger slides across the contact lever's apex and flicks it over", "https://patents.google.com/patent/US7468492B2/en"),
    ("Omron, What are basic switches? (snap action shortens the arc and reduces contact wear)", "https://forum.digikey.com/t/what-are-basic-switches/35295"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: one common rocker design is shown (many wall switches use a spring pressing directly on a pivoted contact; some AC switches part their contacts slowly on purpose); angles, sizes and the spark are exaggerated.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
