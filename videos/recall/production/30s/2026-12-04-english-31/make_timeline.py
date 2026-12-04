"""Build timeline.json for english-30 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.25, "l03": 5.75, "l04": 8.8, "l05": 12.1, "l06": 14.85, "l07": 20.15, "l08": 24.15, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"click1": ("l01", 2), "pull2": ("l02", 2), "torque2": ("l02", 7), "clicks2": ("l02", 9), "then2": ("l02", 10), "stop2": ("l02", 12),
     "tube3": ("l03", 2), "spring3": ("l03", 5), "pushes3": ("l03", 6), "plunger3": ("l03", 8),
     "traps": ("l04", 1), "block4": ("l04", 4), "against4": ("l04", 5), "pivot4": ("l04", 11), "arm4": ("l04", 12),
     "head5": ("l05", 3), "straight5": ("l05", 4), "line5": ("l05", 6),
     "above6": ("l06", 0), "arm6": ("l06", 4), "it6": ("l06", 6), "tips6": ("l06", 7), "pivots6": ("l06", 10), "smacks6": ("l06", 12), "tube6": ("l06", 14), "click6": ("l06", 15),
     "turning7": ("l07", 0), "handle7": ("l07", 2), "squeezes7": ("l07", 3), "spring7": ("l07", 5), "so7": ("l07", 6), "more7": ("l07", 9), "click7": ("l07", 12),
     "letgo8": ("l08", 1), "spring8": ("l08", 4), "resets8": ("l08", 5)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 5.6), ("giant_spring", 5.6, 8.65), ("giant_block", 8.65, 12.0), ("giant_straight", 12.0, 14.7),
         ("giant_break", 14.7, 20.0), ("giant_adjust", 20.0, 24.0), ("giant_reset", 24.0, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0, hookClick=1.12, strike=round(T["tube6"] - 0.12, 2))
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY THE", 0)], [("CLICK?", 1)], title=True),
    C(2.25, T["then2"] - 0.06, [("Set it, pull, and at the", 0)], [("right torque it ", 0), ("clicks.", 1)]),
    C(T["then2"] - 0.06, 5.6, [("Then you ", 0), ("stop.", 1)]),
    C(5.75, 8.65, [("Inside the tube, a strong", 0)], [("spring", 1), (" pushes a ", 0), ("plunger.", 1)]),
    C(8.8, T["against4"] - 0.06, [("It traps a small ", 0), ("block", 1)]),
    C(T["against4"] - 0.06, 12.0, [("against the end of", 0)], [("the head's ", 0), ("pivot arm.", 1)]),
    C(12.1, 14.7, [("That holds the head straight,", 0)], [("in line", 1), (" with the tube.", 0)]),
    C(14.85, T["it6"] - 0.06, [("Above the setting,", 0)], [("the ", 0), ("arm wins:", 1)]),
    C(T["it6"] - 0.06, T["click6"] - 0.06, [("it tips the block, pivots,", 0)], [("and ", 0), ("smacks the tube.", 1)]),
    C(T["click6"] - 0.06, 20.0, [("Click.", 1)]),
    C(20.15, T["so7"] - 0.06, [("Turning the handle", 0)], [("squeezes", 1), (" the spring,", 0)]),
    C(T["so7"] - 0.06, 24.0, [("so it takes ", 0), ("more torque", 1)], [("to click.", 0)]),
    C(24.15, 26.45, [("Let go, and the", 0)], [("spring ", 0), ("resets", 1), (" it.", 0)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.6, [53, 57, 60, 64]], [5.6, 12.0, [50, 53, 57, 60, 64]], [12.0, 20.0, [48, 53, 55, 58]], [20.0, 24.0, [46, 50, 53, 57]],
         [24.0, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
