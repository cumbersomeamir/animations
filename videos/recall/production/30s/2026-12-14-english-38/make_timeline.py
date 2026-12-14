"""Build timeline.json for english-38 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.15, "l03": 5.6, "l04": 9.3, "l05": 12.85, "l06": 18.4, "l07": 21.9, "l08": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"halfway1": ("l01", 4), "press2": ("l02", 0), "slowly2": ("l02", 4), "and2": ("l02", 5), "jumps2": ("l02", 8), "click2": ("l02", 11),
     "button3": ("l03", 2), "spring3": ("l03", 4), "presses3": ("l03", 5), "down3": ("l03", 6), "on3": ("l03", 7), "rocking3": ("l03", 9), "bar3": ("l03", 11),
     "press4": ("l04", 0), "spring4": ("l04", 3), "tilts4": ("l04", 4), "middle4": ("l04", 7), "and4": ("l04", 8), "squeezes4": ("l04", 9), "tighter4": ("l04", 10),
     "beyond5": ("l05", 0), "middle5": ("l05", 2), "spring5": ("l05", 4), "snaps5": ("l05", 5), "over5": ("l05", 8), "the5": ("l05", 9), "contacts5": ("l05", 10), "touch5": ("l05", 11), "light5": ("l05", 14), "on5": ("l05", 16),
     "so6": ("l06", 0), "middle6": ("l06", 2), "tipping6": ("l06", 5), "point6": ("l06", 6), "and6": ("l06", 7), "switch6": ("l06", 9), "wont6": ("l06", 10), "rest6": ("l06", 11),
     "and7": ("l07", 0), "fast7": ("l07", 2), "snap7": ("l07", 3), "spark7": ("l07", 6), "short7": ("l07", 7), "so7": ("l07", 8), "contacts7": ("l07", 10), "wear7": ("l07", 11), "less7": ("l07", 12)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.05), ("cafe_react", 2.05, 5.47), ("giant_parts", 5.47, 9.18), ("giant_press", 9.18, 12.72), ("giant_snap", 12.72, 18.27),
         ("giant_tip", 18.27, 21.75), ("giant_off", 21.75, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 1.95, [("WHY WON'T IT", 0)], [("STAY HALFWAY?", 1)], title=True),
    C(2.15, T["and2"] - 0.06, [("Press a light switch", 0)], [("slowly,", 1)]),
    C(T["and2"] - 0.06, 5.47, [("and it still ", 0), ("jumps", 1)], [("with a ", 0), ("click.", 1)]),
    C(5.6, T["on3"] - 0.06, [("Under the button,", 0)], [("a ", 0), ("spring", 1), (" presses down", 0)]),
    C(T["on3"] - 0.06, 9.18, [("on a ", 0), ("rocking metal bar.", 1)]),
    C(9.3, T["and4"] - 0.06, [("Press, and the spring", 0)], [("tilts toward the ", 0), ("middle", 1)]),
    C(T["and4"] - 0.06, 12.72, [("and ", 0), ("squeezes tighter.", 1)]),
    C(12.85, T["the5"] - 0.06, [("Beyond the middle,", 0)], [("the spring ", 0), ("snaps", 1), (" the bar over.", 0)]),
    C(T["the5"] - 0.06, 18.27, [("The contacts ", 0), ("touch,", 1)], [("and the ", 0), ("light comes on.", 1)]),
    C(18.4, T["and6"] - 0.06, [("So the middle is", 0)], [("a ", 0), ("tipping point,", 1)]),
    C(T["and6"] - 0.06, 21.75, [("and the switch", 0)], [("won't rest", 1), (" there.", 0)]),
    C(21.9, T["so7"] - 0.06, [("And a ", 0), ("fast snap", 1)], [("keeps the ", 0), ("spark short,", 1)]),
    C(T["so7"] - 0.06, 26.45, [("so the contacts", 0)], [("wear less.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.47, [53, 57, 60, 64]], [5.47, 9.18, [50, 53, 57, 60, 64]], [9.18, 12.72, [48, 53, 55, 58]], [12.72, 18.27, [46, 50, 53, 57]],
         [18.27, 21.75, [48, 52, 55, 60]], [21.75, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
