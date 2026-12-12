"""Build timeline.json for english-36 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.25, "l03": 6.9, "l04": 10.0, "l05": 12.05, "l06": 15.75, "l07": 19.3, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"bent1": ("l01", 4), "your2": ("l02", 0), "sink2": ("l02", 1), "sewer2": ("l02", 5), "but2": ("l02", 6), "stink2": ("l02", 9), "the2": ("l02", 10), "secret2": ("l02", 11), "bend2": ("l02", 14),
     "pour3": ("l03", 0), "in3": ("l03", 2), "and3": ("l03", 3), "pushes3": ("l03", 5), "old3": ("l03", 7), "out3": ("l03", 9),
     "when4": ("l04", 0), "stops4": ("l04", 2), "dip4": ("l04", 4), "full4": ("l04", 6),
     "sewer5": ("l05", 0), "gas5": ("l05", 1), "up5": ("l05", 3), "drain5": ("l05", 5), "but5": ("l05", 6), "past5": ("l05", 10), "water5": ("l05", 12),
     "so6": ("l06", 0), "water6": ("l06", 2), "seal6": ("l06", 5), "no6": ("l06", 6), "valve6": ("l06", 7), "moving6": ("l06", 9), "parts6": ("l06", 10),
     "leave7": ("l07", 0), "unused7": ("l07", 2), "dry7": ("l07", 6), "and7": ("l07", 8), "smell7": ("l07", 11), "in7": ("l07", 12), "run7": ("l07", 13), "tap7": ("l07", 15), "refill7": ("l07", 17), "it7": ("l07", 18)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, T["the2"] - 0.06), ("cafe_trap", T["the2"] - 0.06, 6.75), ("giant_pour", 6.75, 11.85), ("giant_gas", 11.85, 15.55), ("giant_seal", 15.55, 19.05),
         ("giant_dry", 19.05, 22.8), ("giant_refill", 22.8, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY IS THIS", 0)], [("PIPE BENT?", 1)], title=True),
    C(2.25, T["but2"] - 0.06, [("Your sink drains", 0)], [("to the ", 0), ("sewer,", 1)]),
    C(T["but2"] - 0.06, T["the2"] - 0.06, [("but it ", 0), ("doesn't stink.", 1)]),
    C(T["the2"] - 0.06, 6.75, [("The secret is", 0)], [("this ", 0), ("bend.", 1)]),
    C(6.9, T["and3"] - 0.06, [("Pour ", 0), ("water", 1), (" in,", 0)]),
    C(T["and3"] - 0.06, 9.85, [("and it pushes the", 0)], [("old water", 1), (" out.", 0)]),
    C(10.0, 11.85, [("When it stops,", 0)], [("the ", 0), ("dip stays full.", 1)]),
    C(12.05, T["but5"] - 0.06, [("Sewer gas", 1), (" comes", 0)], [("up the drain,", 0)]),
    C(T["but5"] - 0.06, 15.55, [("but it ", 0), ("can't get past", 1)], [("the water.", 0)]),
    C(15.75, T["no6"] - 0.06, [("So the water", 0)], [("is the ", 0), ("seal.", 1)]),
    C(T["no6"] - 0.06, 19.05, [("No valve,", 0)], [("no moving parts.", 0)]),
    C(19.3, T["and7"] - 0.06, [("Leave it ", 0), ("unused,", 1)], [("and it can dry out", 0)]),
    C(T["and7"] - 0.06, T["run7"] - 0.06, [("and let the ", 0), ("smell", 1), (" in.", 0)]),
    C(T["run7"] - 0.06, 26.45, [("Run the tap", 1)], [("to refill it.", 0)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 6.75, [53, 57, 60, 64]], [6.75, 11.85, [50, 53, 57, 60, 64]], [11.85, 15.55, [48, 53, 55, 58]], [15.55, 19.05, [46, 50, 53, 57]],
         [19.05, 22.8, [45, 48, 52, 57]], [22.8, 26.45, [48, 52, 55, 60]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
