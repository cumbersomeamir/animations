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
    ("City of Phoenix Water Services, Guidance Supplement 9: Sewer odors in a building or house", "https://www.phoenix.gov/waterservicessite/Documents/092000.pdf"),
    ("University of Pittsburgh EH&S Guideline 03-010, Dry Sink Traps", "https://safety.pitt.edu/sites/default/files/docs/03-010DrySinkTraps.pdf"),
    ("International Plumbing Code 2024, ch. 10 Traps (sections 1002.3, 1002.4)", "https://up.codes/viewer/general-services-administration/ipc-2024/chapter/10/traps-interceptors-and-separators"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in sorted(L)[1:-1]),
    L[sorted(L)[-1]],
    "Illustration: sewer gas is invisible (drawn as violet puffs), and the drying is shown as a time-lapse.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
