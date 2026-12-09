"""Build timeline.json for english-33 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.1, "l04": 7.45, "l05": 11.1, "l06": 15.05, "l07": 18.4, "l08": 21.3, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"key1": ("l01", 3), "wrong2": ("l02", 1), "budge2": ("l02", 4), "this2": ("l02", 5), "turns2": ("l02", 7),
     "plug3": ("l03", 2), "fixed3": ("l03", 6), "shell3": ("l03", 7),
     "springs4": ("l04", 0), "stacks4": ("l04", 2), "across4": ("l04", 6), "gap4": ("l04", 8),
     "split5": ("l05", 3), "and5": ("l05", 6), "bottom5": ("l05", 8), "differ5": ("l05", 10), "length5": ("l05", 12),
     "right6": ("l06", 1), "lifts6": ("l06", 3), "every6": ("l06", 4), "exactly6": ("l06", 6), "gap6": ("l06", 9),
     "nothing7": ("l07", 0), "so7": ("l07", 3), "turn7": ("l07", 7),
     "copy8": ("l08", 1), "bad8": ("l08", 4), "leaves8": ("l08", 6), "across8": ("l08", 9), "and8": ("l08", 10), "jams8": ("l08", 12)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 4.95), ("giant_shell", 4.95, 7.35), ("giant_springs", 7.35, 11.0), ("giant_lengths", 11.0, 14.95),
         ("giant_insert", 14.95, 18.3), ("giant_turn", 18.3, 21.2), ("giant_copy", 21.2, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0, hookTurn=0.55)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY ONLY", 0)], [("THIS KEY?", 1)], title=True),
    C(2.3, T["this2"] - 0.06, [("The wrong key ", 0), ("won't budge.", 1)]),
    C(T["this2"] - 0.06, 4.95, [("This one ", 0), ("turns.", 1)]),
    C(5.1, 7.35, [("Inside, a ", 0), ("plug", 1), (" sits", 0)], [("in a fixed ", 0), ("shell.", 1)]),
    C(7.45, 11.0, [("Springs push stacks of pins", 0)], [("down ", 0), ("across the gap", 1), (" between them.", 0)]),
    C(11.1, T["and5"] - 0.06, [("Each stack is ", 0), ("split", 1), (" in two,", 0)]),
    C(T["and5"] - 0.06, 14.95, [("and the bottom pins", 0)], [("differ in length.", 1)]),
    C(15.05, 18.3, [("The right key lifts every", 0)], [("split", 1), (" exactly to the ", 0), ("gap.", 1)]),
    C(18.4, T["so7"] - 0.06, [("Nothing", 1), (" crosses it,", 0)]),
    C(T["so7"] - 0.06, 21.2, [("so the plug ", 0), ("can turn.", 1)]),
    C(21.3, T["and8"] - 0.06, [("A copy with one ", 0), ("bad cut", 1)], [("leaves a pin across,", 0)]),
    C(T["and8"] - 0.06, 26.45, [("and it ", 0), ("jams.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 4.95, [53, 57, 60, 64]], [4.95, 11.0, [50, 53, 57, 60, 64]], [11.0, 18.3, [48, 53, 55, 58]], [18.3, 21.2, [46, 50, 53, 57]],
         [21.2, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
