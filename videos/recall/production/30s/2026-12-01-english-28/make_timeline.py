"""Build timeline.json for english-28 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.8, "l04": 8.6, "l05": 11.2, "l06": 14.6, "l07": 18.2, "l08": 20.8, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"back1": ("l01", 3), "lock2": ("l02", 0), "stays": ("l02", 4), "unlock2": ("l02", 5), "zips": ("l02", 9), "home": ("l02", 10),
     "steel": ("l03", 2), "tape3": ("l03", 3), "wound": ("l03", 5), "reel3": ("l03", 8),
     "coiled": ("l04", 1), "spring4": ("l04", 2), "links": ("l04", 3), "reel4": ("l04", 5), "case4": ("l04", 8),
     "pulling": ("l05", 0), "turns": ("l05", 3), "reel5": ("l05", 5), "and5": ("l05", 6), "tensions": ("l05", 7), "spring5": ("l05", 9),
     "lock6": ("l06", 1), "presses": ("l06", 2), "shoe": ("l06", 4), "tape6": ("l06", 7), "pinching": ("l06", 8), "case6": ("l06", 12),
     "friction": ("l07", 0), "holds": ("l07", 1), "against": ("l07", 3), "springs": ("l07", 5), "pull7": ("l07", 6),
     "unlock8": ("l08", 0), "spring8": ("l08", 4), "spins": ("l08", 5), "reel8": ("l08", 7), "winding": ("l08", 8), "back8": ("l08", 11)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.1), ("cafe_react", 2.1, 5.6), ("giant_reel", 5.6, 8.4), ("giant_spring", 8.4, 11.0), ("giant_pull", 11.0, 14.4),
         ("giant_lock", 14.4, 18.0), ("friction", 18.0, 20.6), ("giant_release", 20.6, 24.75), ("cafe_zip", 24.75, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHAT PULLS", 0)], [("IT BACK IN?", 1)], title=True),
    C(2.3, T["unlock2"], [("Lock it, and it ", 0), ("stays.", 1)]),
    C(T["unlock2"], 5.6, [("Unlock it,", 0)], [("and it ", 0), ("zips home.", 1)]),
    C(5.8, 8.4, [("Inside, the steel tape", 0)], [("is wound on a ", 0), ("reel.", 1)]),
    C(8.6, 11.0, [("A coiled ", 0), ("spring", 1), (" links", 0)], [("the reel to the case.", 0)]),
    C(11.2, T["and5"] - 0.06, [("Pulling the tape", 0)], [("turns the reel,", 0)]),
    C(T["and5"] - 0.06, 14.4, [("and ", 0), ("tensions", 1)], [("the spring.", 0)]),
    C(14.6, T["pinching"] - 0.06, [("The lock presses", 0)], [("a ", 0), ("shoe", 1), (" onto the tape,", 0)]),
    C(T["pinching"] - 0.06, 18.0, [("pinching it", 0)], [("to the case.", 0)]),
    C(18.2, 20.6, [("Friction", 1), (" holds it", 0)], [("against the spring's pull.", 0)]),
    C(20.8, T["winding"] - 0.06, [("Unlock it, and the spring", 0)], [("spins", 1), (" the reel,", 0)]),
    C(T["winding"] - 0.06, 26.45, [("winding the tape ", 0), ("back.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.6, [53, 57, 60, 64]], [5.6, 11.0, [50, 53, 57, 60, 64]], [11.0, 18.0, [48, 53, 55, 58]], [18.0, 20.6, [46, 50, 53, 57]],
         [20.6, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
