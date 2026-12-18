"""Build timeline.json for english-41 ("Who winds this watch?") from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 1.6, "l03": 4.0, "l04": 8.2, "l05": 13.45, "l06": 17.1, "l07": 21.2, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"winds1": ("l01", 1), "watch1": ("l01", 3),
     "you2": ("l02", 0), "do2": ("l02", 1), "just2": ("l02", 2), "moving2": ("l02", 4), "arm2": ("l02", 6),
     "inside3": ("l03", 0), "heavy3": ("l03", 2), "half3": ("l03", 3), "rotor3": ("l03", 5), "turns3": ("l03", 6), "freely3": ("l03", 7),
     "center3": ("l03", 10), "pivot3": ("l03", 11),
     "gravity4": ("l04", 0), "pulls4": ("l04", 1), "heavy4": ("l04", 3), "edge4": ("l04", 4), "down4": ("l04", 5), "so4": ("l04", 6), "swing4": ("l04", 9),
     "arm4": ("l04", 11), "watch4": ("l04", 13), "turns4": ("l04", 14), "around4": ("l04", 15),
     "that5": ("l05", 0), "motion5": ("l05", 1), "drives5": ("l05", 2), "gears5": ("l05", 4), "thatb5": ("l05", 5), "wind5": ("l05", 6),
     "mainspring5": ("l05", 8), "tighter5": ("l05", 9),
     "in6": ("l06", 0), "many6": ("l06", 1), "watches6": ("l06", 2), "reversing6": ("l06", 3), "wheels6": ("l06", 4),
     "both6": ("l06", 6), "directions6": ("l06", 7), "wind6": ("l06", 8),
     "off7": ("l07", 0), "wrist7": ("l07", 2), "the7": ("l07", 3), "wound7": ("l07", 4), "spring7": ("l07", 5), "gently7": ("l07", 6), "unwinds7": ("l07", 7),
     "keeping7": ("l07", 8), "ticking7": ("l07", 10), "overnight7": ("l07", 11)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 1.5), ("cafe_react", 1.5, 3.95), ("giant_parts", 3.95, 8.1), ("giant_gravity", 8.1, 13.3),
         ("giant_wind", 13.3, 16.95), ("giant_both", 16.95, 21.1), ("giant_rest", 21.1, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 1.5, [("WHO WINDS", 0)], [("THIS WATCH?", 1)], title=True),
    C(1.6, 3.95, [("You do,", 1)], [("just by moving your arm.", 0)]),
    C(4.0, T["turns3"] - 0.06, [("Inside, a heavy", 0)], [("half-moon ", 0), ("rotor", 1)]),
    C(T["turns3"] - 0.06, 8.1, [("turns freely", 0)], [("on a center ", 0), ("pivot.", 1)]),
    C(8.2, T["so4"] - 0.06, [("Gravity", 1), (" pulls its", 0)], [("heavy edge down,", 0)]),
    C(T["so4"] - 0.06, 13.3, [("so when you swing your arm,", 0)], [("the watch ", 0), ("turns around it.", 1)]),
    C(13.45, T["thatb5"] - 0.06, [("That motion drives", 0)], [("tiny ", 0), ("gears", 1)]),
    C(T["thatb5"] - 0.06, 16.95, [("that wind the ", 0), ("mainspring", 1)], [("tighter.", 0)]),
    C(17.1, T["reversing6"] - 0.06, [("In many watches,", 0)]),
    C(T["reversing6"] - 0.06, 21.1, [("reversing wheels", 1)], [("make both directions wind.", 0)]),
    C(21.2, T["the7"] - 0.06, [("Off your wrist,", 0)]),
    C(T["the7"] - 0.06, T["keeping7"] - 0.06, [("the wound spring", 0)], [("gently ", 0), ("unwinds,", 1)]),
    C(T["keeping7"] - 0.06, 26.45, [("keeping it ticking", 0)], [("overnight.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 3.95, [53, 57, 60, 64]], [3.95, 8.1, [50, 53, 57, 60, 64]], [8.1, 13.3, [48, 53, 55, 58]], [13.3, 16.95, [46, 50, 53, 57]],
         [16.95, 21.1, [48, 52, 55, 60]], [21.1, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
