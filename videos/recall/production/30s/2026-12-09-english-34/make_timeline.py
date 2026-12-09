"""Build timeline.json for english-34 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.35, "l04": 9.62, "l05": 14.28, "l06": 18.08, "l07": 20.82, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"hot1": ("l01", 2), "bike2": ("l02", 2), "fast2": ("l02", 4), "and2": ("l02", 5), "barrel2": ("l02", 7), "warms2": ("l02", 8),
     "air3": ("l03", 1), "countless3": ("l03", 3), "molecules3": ("l03", 5), "bouncing3": ("l03", 6), "walls3": ("l03", 9),
     "push4": ("l04", 0), "piston4": ("l04", 2), "down4": ("l04", 3), "and4": ("l04", 4), "each4": ("l04", 5), "hits4": ("l04", 8), "bounces4": ("l04", 10), "faster4": ("l04", 12),
     "faster5": ("l05", 0), "hotter5": ("l05", 3), "your5": ("l05", 5), "push5": ("l05", 6), "heat5": ("l05", 9),
     "pump6": ("l06", 0), "fast6": ("l06", 1), "heat6": ("l06", 4), "escape6": ("l06", 6), "time6": ("l06", 8),
     "diesel7": ("l07", 0), "squeeze7": ("l07", 2), "until7": ("l07", 4), "hot7": ("l07", 6), "light7": ("l07", 9), "fuel7": ("l07", 10),
     "with7": ("l07", 11), "spark7": ("l07", 13), "plug7": ("l07", 14)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 5.25), ("giant_air", 5.25, 9.52), ("giant_bounce", 9.52, 14.18), ("giant_heat", 14.18, 17.98),
         ("giant_fast", 17.98, 20.72), ("giant_diesel", 20.72, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY SO", 0)], [("HOT?", 1)], title=True),
    C(2.3, T["and2"] - 0.06, [("Pump a bike tire ", 0), ("fast,", 1)]),
    C(T["and2"] - 0.06, 5.25, [("and the barrel ", 0), ("warms up.", 1)]),
    C(5.35, T["bouncing3"] - 0.06, [("Inside, air is countless", 0)], [("tiny ", 0), ("molecules,", 1)]),
    C(T["bouncing3"] - 0.06, 9.52, [("bouncing off the walls.", 0)]),
    C(9.62, T["and4"] - 0.06, [("Push the piston ", 0), ("down,", 1)]),
    C(T["and4"] - 0.06, 14.18, [("and each molecule that hits it", 0)], [("bounces back ", 0), ("faster.", 1)]),
    C(14.28, T["your5"] - 0.06, [("Faster molecules", 0)], [("mean ", 0), ("hotter air.", 1)]),
    C(T["your5"] - 0.06, 17.98, [("Your push turns into ", 0), ("heat.", 1)]),
    C(18.08, 20.72, [("Pump fast, and the heat", 0)], [("can't escape in time.", 1)]),
    C(20.82, T["until7"] - 0.06, [("Diesel engines ", 1), ("squeeze air", 0)]),
    C(T["until7"] - 0.06, T["with7"] - 0.06, [("until it's hot enough", 0)], [("to ", 0), ("light fuel,", 1)]),
    C(T["with7"] - 0.06, 26.45, [("with ", 0), ("no spark plug.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.25, [53, 57, 60, 64]], [5.25, 9.52, [50, 53, 57, 60, 64]], [9.52, 17.98, [48, 53, 55, 58]], [17.98, 20.72, [46, 50, 53, 57]],
         [20.72, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
