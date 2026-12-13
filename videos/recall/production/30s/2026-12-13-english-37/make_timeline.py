"""Build timeline.json for english-37 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.25, "l03": 6.35, "l04": 9.15, "l05": 12.85, "l06": 16.8, "l07": 20.3, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"know1": ("l01", 3), "here1": ("l01", 5), "doors2": ("l02", 1), "open2": ("l02", 2), "floors2": ("l02", 5), "line2": ("l02", 6), "up2": ("l02", 7), "the2": ("l02", 8), "secret2": ("l02", 9), "shaft2": ("l02", 13),
     "floor3": ("l03", 1), "metal3": ("l03", 4), "strip3": ("l03", 5), "fixed3": ("l03", 6), "shaft3": ("l03", 9),
     "car4": ("l04", 2), "sensor4": ("l04", 4), "shines4": ("l04", 5), "two4": ("l04", 6), "beams4": ("l04", 7), "one4": ("l04", 8), "above4": ("l04", 9), "other4": ("l04", 11),
     "near5": ("l05", 0), "floor5": ("l05", 2), "car5": ("l05", 4), "slows5": ("l05", 5), "and5": ("l05", 6), "strip5": ("l05", 8), "cuts5": ("l05", 9), "top5": ("l05", 11), "beam5": ("l05", 12),
     "both6": ("l06", 1), "beams6": ("l06", 2), "cut6": ("l06", 4), "the6": ("l06", 5), "car6": ("l06", 6), "level6": ("l06", 8), "stops6": ("l06", 11),
     "people7": ("l07", 1), "step7": ("l07", 2), "sinks7": ("l07", 6), "little7": ("l07", 8), "only7": ("l07", 9), "top7": ("l07", 11), "beam7": ("l07", 12), "stays7": ("l07", 13), "cut7": ("l07", 14),
     "so7": ("l07", 15), "nudges7": ("l07", 17), "back7": ("l07", 18), "up7": ("l07", 19)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 6.2), ("shaft_wide", 6.2, 9.0), ("shaft_sensor", 9.0, 12.7), ("shaft_slow", 12.7, 16.65), ("shaft_level", 16.65, 20.15),
         ("shaft_relevel", 20.15, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("HOW DOES IT", 0)], [("KNOW IT'S HERE?", 1)], title=True),
    C(2.25, T["the2"] - 0.06, [("The doors ", 0), ("open,", 1)], [("and the floors ", 0), ("line up.", 1)]),
    C(T["the2"] - 0.06, 6.2, [("The secret is", 0)], [("in the ", 0), ("shaft.", 1)]),
    C(6.35, 9.0, [("Each floor has a ", 0), ("metal strip", 1)], [("fixed in the shaft.", 0)]),
    C(9.15, T["one4"] - 0.06, [("On the car, a ", 0), ("sensor", 1)], [("shines ", 0), ("two beams,", 1)]),
    C(T["one4"] - 0.06, 12.7, [("one above the other.", 0)]),
    C(12.85, T["and5"] - 0.06, [("Near the floor,", 0)], [("the car ", 0), ("slows,", 1)]),
    C(T["and5"] - 0.06, 16.65, [("and the strip cuts", 0)], [("the ", 0), ("top beam.", 1)]),
    C(16.8, T["the6"] - 0.06, [("When ", 0), ("both beams", 1)], [("are cut,", 0)]),
    C(T["the6"] - 0.06, 20.15, [("the car is ", 0), ("level,", 1)], [("so it stops.", 0)]),
    C(20.3, T["only7"] - 0.06, [("If people step in,", 0)], [("the car ", 0), ("sinks", 1), (" a little.", 0)]),
    C(T["only7"] - 0.06, T["so7"] - 0.06, [("Only the ", 0), ("top beam", 1)], [("stays cut,", 0)]),
    C(T["so7"] - 0.06, 26.45, [("so it ", 0), ("nudges back up.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 6.2, [53, 57, 60, 64]], [6.2, 9.0, [50, 53, 57, 60, 64]], [9.0, 12.7, [48, 53, 55, 58]], [12.7, 16.65, [46, 50, 53, 57]],
         [16.65, 20.15, [48, 52, 55, 60]], [20.15, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
