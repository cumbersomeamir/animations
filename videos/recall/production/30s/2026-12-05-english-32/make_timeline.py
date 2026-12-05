"""Build timeline.json for english-32 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.3, "l04": 8.85, "l05": 12.15, "l06": 15.0, "l07": 18.2, "l08": 23.0, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"seal1": ("l01", 4), "holds2": ("l02", 3), "shut2": ("l02", 6), "no2": ("l02", 7), "latch2": ("l02", 8),
     "hollow3": ("l03", 2), "flexible3": ("l03", 6), "magnet3": ("l03", 7),
     "poles4": ("l04", 1), "swap4": ("l04", 2), "stripes4": ("l04", 4), "so4": ("l04", 5), "grips4": ("l04", 8), "close4": ("l04", 10),
     "reaches5": ("l05", 2), "clamps5": ("l05", 5), "steel5": ("l05", 8),
     "bellows6": ("l06", 1), "flexes6": ("l06", 2), "bump6": ("l06", 5), "seal6": ("l06", 7), "cold6": ("l06", 10),
     "why7": ("l07", 1), "american7": ("l07", 4), "law7": ("l07", 5), "open7": ("l07", 9), "inside7": ("l07", 12),
     "seals8": ("l08", 1), "yet8": ("l08", 3), "push8": ("l08", 5), "pops8": ("l08", 6), "open8": ("l08", 8)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 5.2), ("giant_strip", 5.2, 8.75), ("giant_poles", 8.75, 12.05), ("giant_reach", 12.05, 14.9),
         ("giant_seal", 14.9, 18.1), ("giant_why", 18.1, 22.9), ("giant_pop", 22.9, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0, hookSnap=1.25)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("A MAGNET", 0)], [("IN THE SEAL", 1)], title=True),
    C(2.3, T["no2"] - 0.06, [("This soft seal holds", 0)], [("the door ", 0), ("shut.", 1)]),
    C(T["no2"] - 0.06, 5.2, [("No latch.", 1)]),
    C(5.3, 8.75, [("Inside the hollow rubber runs", 0)], [("a ", 0), ("flexible magnet", 1), (" strip.", 0)]),
    C(8.85, T["so4"] - 0.06, [("Its poles swap in ", 0), ("stripes,", 1)]),
    C(T["so4"] - 0.06, 12.05, [("so it only grips", 0)], [("up close.", 1)]),
    C(12.15, 14.9, [("Closing, it ", 0), ("reaches out", 1)], [("and clamps onto the steel.", 0)]),
    C(15.0, 18.1, [("The ", 0), ("bellows", 1), (" flexes over", 0)], [("every bump to ", 0), ("seal", 1), (" in the cold.", 0)]),
    C(18.2, T["american7"] - 0.06, [("So why a magnet?", 1)]),
    C(T["american7"] - 0.06, 22.9, [("American law says fridges", 0)], [("must ", 0), ("open from the inside.", 1)]),
    C(23.0, T["yet8"] - 0.06, [("It seals tight,", 0)]),
    C(T["yet8"] - 0.06, 26.45, [("yet a push ", 0), ("pops it open.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.2, [53, 57, 60, 64]], [5.2, 12.05, [50, 53, 57, 60, 64]], [12.05, 18.1, [48, 53, 55, 58]], [18.1, 22.9, [46, 50, 53, 57]],
         [22.9, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:12s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
