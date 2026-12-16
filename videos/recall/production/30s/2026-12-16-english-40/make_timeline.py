"""Build timeline.json for english-40 ("Why does it slow at the end?") from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 1.6, "l03": 4.5, "l04": 8.0, "l05": 10.0, "l06": 15.3, "l07": 21.9, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"slow1": ("l01", 3), "end1": ("l01", 6),
     "fast2": ("l02", 0), "first2": ("l02", 2), "then2": ("l02", 3), "creeps2": ("l02", 5), "last2": ("l02", 7), "inches2": ("l02", 9),
     "up3": ("l03", 0), "closer3": ("l03", 3), "hides3": ("l03", 4), "a3": ("l03", 5), "spring3": ("l03", 6), "piston3": ("l03", 9), "oil3": ("l03", 11),
     "opening4": ("l04", 0), "door4": ("l04", 2), "squeezes4": ("l04", 3), "spring4": ("l04", 5),
     "let5": ("l05", 0), "go5": ("l05", 1), "spring5": ("l05", 4), "pushes5": ("l05", 5), "back5": ("l05", 6), "but5": ("l05", 7), "oil5": ("l05", 9),
     "squeeze5": ("l05", 11), "out5": ("l05", 12), "narrow5": ("l05", 14), "valves5": ("l05", 15),
     "near6": ("l06", 0), "end6": ("l06", 2), "piston6": ("l06", 4), "covers6": ("l06", 5), "main6": ("l06", 7), "port6": ("l06", 8), "so6": ("l06", 9),
     "oil6": ("l06", 10), "leaves6": ("l06", 11), "second6": ("l06", 14), "valve6": ("l06", 15), "set6": ("l06", 16), "ease6": ("l06", 18), "door6": ("l06", 20), "in6": ("l06", 21),
     "two7": ("l07", 0), "screws7": ("l07", 1), "speeds7": ("l07", 3), "one7": ("l07", 4), "swing7": ("l07", 7), "oneb7": ("l07", 8), "last7": ("l07", 11), "degrees7": ("l07", 13)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 1.5), ("cafe_react", 1.5, 4.45), ("giant_parts", 4.45, 7.9), ("giant_open", 7.9, 9.9), ("giant_sweep", 9.9, 15.2),
         ("giant_latch", 15.2, 21.75), ("giant_screws", 21.75, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 1.5, [("WHY DOES IT", 0)], [("SLOW AT THE END?", 1)], title=True),
    C(1.6, T["then2"] - 0.06, [("Fast", 1), (" at first,", 0)]),
    C(T["then2"] - 0.06, 4.45, [("then it ", 0), ("creeps", 1)], [("the last few inches.", 0)]),
    C(4.5, T["a3"] - 0.06, [("Up top, the ", 0), ("closer", 1), (" hides", 0)]),
    C(T["a3"] - 0.06, 7.9, [("a spring and a piston", 0)], [("in ", 0), ("oil.", 1)]),
    C(8.0, 9.9, [("Opening the door", 0)], [("squeezes", 1), (" the spring.", 0)]),
    C(10.0, T["but5"] - 0.06, [("Let go, and the spring", 0)], [("pushes back,", 1)]),
    C(T["but5"] - 0.06, 15.2, [("but the oil must squeeze", 0)], [("out through ", 0), ("narrow valves.", 1)]),
    C(15.3, T["so6"] - 0.06, [("Near the end, the piston", 0)], [("covers", 1), (" the main port,", 0)]),
    C(T["so6"] - 0.06, T["set6"] - 0.06, [("so oil leaves through", 0)], [("a ", 0), ("second valve,", 1)]),
    C(T["set6"] - 0.06, 21.75, [("set to ", 0), ("ease", 1), (" the door in.", 0)]),
    C(21.9, T["one7"] - 0.06, [("Two screws,", 0)], [("two speeds:", 1)]),
    C(T["one7"] - 0.06, T["oneb7"] - 0.06, [("one for the ", 0), ("swing,", 1)]),
    C(T["oneb7"] - 0.06, 26.45, [("one for the ", 0), ("last", 1)], [("few degrees.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 4.45, [53, 57, 60, 64]], [4.45, 7.9, [50, 53, 57, 60, 64]], [7.9, 9.9, [48, 53, 55, 58]], [9.9, 15.2, [46, 50, 53, 57]],
         [15.2, 21.75, [48, 52, 55, 60]], [21.75, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
