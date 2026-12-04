"""Build timeline.json for english-31 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.45, "l04": 9.35, "l05": 10.95, "l06": 14.5, "l07": 17.2, "l08": 23.05, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"slowly2": ("l02", 1), "glides2": ("l02", 3), "tug2": ("l02", 4), "stops2": ("l02", 7),
     "belt3": ("l03", 2), "spool3": ("l03", 6), "kept3": ("l03", 7), "spring3": ("l03", 11),
     "toothed4": ("l04", 1), "turns4": ("l04", 3),
     "sens5": ("l05", 1), "tug5": ("l05", 2), "fast5": ("l05", 3), "wheel5": ("l05", 6), "lags5": ("l05", 7), "behind5": ("l05", 8),
     "lag6": ("l06", 1), "swings6": ("l06", 2), "pawl6": ("l06", 5), "teeth6": ("l06", 9),
     "vsens7": ("l07", 1), "brake7": ("l07", 2), "tilt7": ("l07", 5), "ball7": ("l07", 9), "rolls7": ("l07", 10), "its7": ("l07", 11), "arm7": ("l07", 12), "catches7": ("l07", 13), "wheel7": ("l07", 15),
     "lock8": ("l08", 3), "ease8": ("l08", 4), "lets8": ("l08", 8)}
T = {k: at(*v) for k, v in W.items()}
cut_spring = round(T["kept3"] - 0.06, 2)
shots = [("hook_giant", 0, 2.15), ("cafe_react", 2.15, 5.3), ("giant_spool", 5.3, cut_spring), ("giant_spring", cut_spring, 9.25), ("giant_wheel", 9.25, 10.85),
         ("giant_tug", 10.85, 14.4), ("giant_lock", 14.4, 17.05), ("giant_vehicle", 17.05, 22.95), ("giant_release", 22.95, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0, hookTug=1.05, hookLock=1.22, lock6=round(T["teeth6"] - 0.02, 2), lock7=round(T["wheel7"] + 0.35, 2))
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHY IT", 0)], [("LOCKS", 1)], title=True),
    C(2.3, T["tug2"] - 0.06, [("Pull slowly, it ", 0), ("glides.", 1)]),
    C(T["tug2"] - 0.06, 5.3, [("Tug", 1), (", and it ", 0), ("stops dead.", 1)]),
    C(5.45, cut_spring, [("Inside, the belt wraps", 0)], [("around a ", 0), ("spool,", 1)]),
    C(cut_spring, 9.25, [("kept snug by a ", 0), ("spring.", 1)]),
    C(9.35, 10.85, [("A ", 0), ("toothed wheel", 1)], [("turns with it.", 0)]),
    C(10.95, T["tug5"] - 0.06, [("Belt-sensitive:", 1)]),
    C(T["tug5"] - 0.06, 14.4, [("tug fast, and that", 0)], [("wheel ", 0), ("lags behind.", 1)]),
    C(14.5, 17.05, [("The lag swings a big", 0)], [("pawl", 1), (" into the spool's teeth.", 0)]),
    C(17.2, T["brake7"] - 0.06, [("Vehicle-sensitive:", 1)]),
    C(T["brake7"] - 0.06, T["its7"] - 0.06, [("brake hard or tilt,", 0)], [("and a steel ", 0), ("ball rolls.", 1)]),
    C(T["its7"] - 0.06, 22.95, [("Its arm ", 0), ("catches", 1), (" the wheel.", 0)]),
    C(23.05, T["ease8"] - 0.06, [("Same lag, same ", 0), ("lock.", 1)]),
    C(T["ease8"] - 0.06, 26.45, [("Ease off, and it ", 0), ("lets go.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.3, [53, 57, 60, 64]], [5.3, 10.85, [50, 53, 57, 60, 64]], [10.85, 17.05, [48, 53, 55, 58]], [17.05, 22.95, [46, 50, 53, 57]],
         [22.95, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
