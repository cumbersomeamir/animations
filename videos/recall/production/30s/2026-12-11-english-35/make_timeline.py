"""Build timeline.json for english-35 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.25, "l03": 6.15, "l04": 9.8, "l05": 12.55, "l06": 16.75, "l07": 20.15, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"peel1": ("l01", 3), "tug2": ("l02", 0), "sideways2": ("l02", 2), "holds2": ("l02", 5), "peel2": ("l02", 6), "edge2": ("l02", 8), "rips2": ("l02", 11), "open2": ("l02", 12),
     "hooks3": ("l03", 5), "the3": ("l03", 6), "soft3": ("l03", 9), "loops3": ("l03", 10),
     "press4": ("l04", 0), "together4": ("l04", 2), "and4": ("l04", 3), "hooks4": ("l04", 5), "catch4": ("l04", 6), "loops4": ("l04", 8),
     "pull5": ("l05", 0), "one5": ("l05", 3), "hook5": ("l05", 4), "and5": ("l05", 5), "bends5": ("l05", 7), "open5": ("l05", 8), "until5": ("l05", 9), "loop5": ("l05", 11), "slips5": ("l05", 12), "off5": ("l05", 13),
     "tug6": ("l06", 0), "sideways6": ("l06", 1), "and6": ("l06", 2), "every6": ("l06", 3), "shares6": ("l06", 5), "once6": ("l06", 9),
     "peel7": ("l07", 0), "only7": ("l07", 2), "front7": ("l07", 4), "pull7": ("l07", 8), "so7": ("l07", 9), "let7": ("l07", 11), "row7": ("l07", 13), "last7": ("l07", 15)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 6.05), ("giant_parts", 6.05, 9.7), ("giant_press", 9.7, 12.45), ("giant_one", 12.45, 16.65),
         ("giant_shear", 16.65, 20.05), ("giant_peel", 20.05, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY DOES", 0)], [("THIS PEEL?", 1)], title=True),
    C(2.25, T["peel2"] - 0.06, [("Tug it sideways,", 0)], [("and it ", 0), ("holds.", 1)]),
    C(T["peel2"] - 0.06, 6.05, [("Peel the edge,", 0)], [("and it ", 0), ("rips open.", 1)]),
    C(6.15, T["the3"] - 0.06, [("One strip has", 0)], [("tiny tough ", 0), ("hooks.", 1)]),
    C(T["the3"] - 0.06, 9.7, [("The other has soft ", 0), ("loops.", 1)]),
    C(9.8, T["and4"] - 0.06, [("Press them together,", 0)]),
    C(T["and4"] - 0.06, 12.45, [("and the hooks ", 0)], [("catch", 1), (" the loops.", 0)]),
    C(12.55, T["and5"] - 0.06, [("Pull hard on ", 0), ("one hook,", 1)]),
    C(T["and5"] - 0.06, 16.65, [("and it ", 0), ("bends open", 1)], [("until the loop slips off.", 0)]),
    C(16.75, T["and6"] - 0.06, [("Tug sideways,", 0)]),
    C(T["and6"] - 0.06, 20.05, [("and ", 0), ("every hook", 1)], [("shares the pull at once.", 0)]),
    C(20.15, T["so7"] - 0.06, [("Peel, and only the ", 0), ("front row", 1)], [("takes the pull,", 0)]),
    C(T["so7"] - 0.06, 26.45, [("so they let go", 0)], [("row by row.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 6.05, [53, 57, 60, 64]], [6.05, 9.7, [50, 53, 57, 60, 64]], [9.7, 16.65, [48, 53, 55, 58]], [16.65, 20.05, [46, 50, 53, 57]],
         [20.05, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
