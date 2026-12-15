"""Build timeline.json for english-39 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.1, "l03": 5.5, "l04": 8.5, "l05": 10.9, "l06": 16.1, "l07": 20.8, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"loose1": ("l01", 4), "wiggles2": ("l02", 1), "but2": ("l02", 2), "broken2": ("l02", 5), "its2": ("l02", 6), "loose2": ("l02", 7), "purpose2": ("l02", 9),
     "hook3": ("l03", 1), "riveted3": ("l03", 3), "slots3": ("l03", 5), "so3": ("l03", 6), "slide3": ("l03", 9),
     "and4": ("l04", 0), "slides4": ("l04", 2), "far4": ("l04", 4), "hook4": ("l04", 7), "thick4": ("l04", 9),
     "hook5": ("l05", 0), "edge5": ("l05", 4), "pull5": ("l05", 6), "it5": ("l05", 7), "slides5": ("l05", 8), "out5": ("l05", 9), "so5": ("l05", 10),
     "measure5": ("l05", 12), "from5": ("l05", 13), "inside5": ("l05", 15), "face5": ("l05", 16),
     "push6": ("l06", 0), "wall6": ("l06", 4), "it6": ("l06", 5), "slides6": ("l06", 6), "in6": ("l06", 7), "so6": ("l06", 8), "measure6": ("l06", 10),
     "from6": ("l06", 11), "outside6": ("l06", 13), "face6": ("l06", 14),
     "either7": ("l07", 0), "reading7": ("l07", 3), "true7": ("l07", 6), "zero7": ("l07", 7), "so7": ("l07", 8), "wiggle7": ("l07", 10), "fine7": ("l07", 12),
     "a7": ("l07", 13), "bent7": ("l07", 14), "hook7": ("l07", 15), "isnt7": ("l07", 16)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 1.95), ("cafe_react", 1.95, 5.38), ("giant_parts", 5.38, 8.38), ("giant_thick", 8.38, 10.8), ("giant_pull", 10.8, 15.95),
         ("giant_push", 15.95, 20.6), ("giant_both", 20.6, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 1.95, [("WHY IS THE", 0)], [("HOOK LOOSE?", 1)], title=True),
    C(2.1, T["its2"] - 0.06, [("It ", 0), ("wiggles,", 1)], [("but it isn't broken.", 0)]),
    C(T["its2"] - 0.06, 5.38, [("It's ", 0), ("loose", 1)], [("on purpose.", 0)]),
    C(5.5, T["so3"] - 0.06, [("The hook is riveted", 0)], [("through ", 0), ("slots,", 1)]),
    C(T["so3"] - 0.06, 8.38, [("so it can ", 0), ("slide.", 1)]),
    C(8.5, 10.8, [("And it slides as far", 0)], [("as the hook is ", 0), ("thick.", 1)]),
    C(10.9, T["it5"] - 0.06, [("Hook it over an edge", 0)], [("and ", 0), ("pull.", 1)]),
    C(T["it5"] - 0.06, T["from5"] - 0.06, [("It slides ", 0), ("out,", 1)], [("so you measure", 0)]),
    C(T["from5"] - 0.06, 15.95, [("from its ", 0), ("inside face.", 1)]),
    C(16.1, T["it6"] - 0.06, [("Push", 1), (" it against a wall.", 0)]),
    C(T["it6"] - 0.06, T["from6"] - 0.06, [("It slides ", 0), ("in,", 1)], [("so you measure", 0)]),
    C(T["from6"] - 0.06, 20.6, [("from its ", 0), ("outside face.", 1)]),
    C(20.8, T["so7"] - 0.06, [("Either way, the reading", 0)], [("starts at ", 0), ("true zero,", 1)]),
    C(T["so7"] - 0.06, T["a7"] - 0.06, [("so the ", 0), ("wiggle", 1), (" is fine.", 0)]),
    C(T["a7"] - 0.06, 26.45, [("A ", 0), ("bent", 1), (" hook isn't.", 0)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.38, [53, 57, 60, 64]], [5.38, 8.38, [50, 53, 57, 60, 64]], [8.38, 10.8, [48, 53, 55, 58]], [10.8, 15.95, [46, 50, 53, 57]],
         [15.95, 20.6, [48, 52, 55, 60]], [20.6, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
