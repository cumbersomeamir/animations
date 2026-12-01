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
    ("Super Star Toilet System, US Patent 8,276,610, Toilet cistern inlet valve", "https://patents.google.com/patent/US8276610B2/en"),
    ("W. S. Rice, US Patent 1,067,273, Ball-cock (1913)", "https://patents.google.com/patent/US1067273A/en"),
    ("US EPA, WaterSense at Work 3.1: Toilets", "https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.1_Toilets.pdf"),
]
text = "\n\n".join([
    L["l01"],
    " ".join(L[k] for k in ("l02", "l03", "l04", "l05", "l06", "l07", "l08")),
    L["l09"],
    "Shown: a classic float-arm valve (simplified); many modern cisterns use float-cup or diaphragm valves, and sizes and speeds are illustrative.",
    "Sources:\n" + "\n".join(f"{t}: {u}" for t, u in SOURCES),
    "#howitworks #engineering #everydayscience",
]) + "\n"
open(os.path.join(HERE, "publishing-caption.txt"), "w").write(text)
print(text)
