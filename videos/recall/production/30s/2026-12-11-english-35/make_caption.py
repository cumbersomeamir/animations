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
    ("UCSB Physics Lecture Demonstrations, 52.24 Fire syringe", "https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/52.24.html"),
    ("M. Fowler, University of Virginia, 1D One-Atom Gas", "https://galileoandeinstein.phys.virginia.edu/more_stuff/Applets/OneDGas/oneDGas.html"),
    ("US DOE Alternative Fuels Data Center, How Do Diesel Vehicles Work?", "https://afdc.energy.gov/vehicles/how-do-diesel-cars-work"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Molecules are drawn far fewer and far slower than real air; the diesel cylinder is a simplified stand-in.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
