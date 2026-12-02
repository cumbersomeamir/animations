"""Build timeline.json for english-29 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.6, "l03": 5.7, "l04": 7.95, "l05": 11.4, "l06": 15.75, "l07": 18.9, "l08": 23.0, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"click1": ("l01", 1), "how": ("l01", 2), "click2": ("l02", 1), "same": ("l02", 5), "tiny": ("l02", 6), "lead2": ("l02", 9),
     "jaws3": ("l03", 2), "grip": ("l03", 3), "spring4": ("l04", 1), "pulls": ("l04", 2), "ring4": ("l04", 7), "squeezes": ("l04", 9),
     "click5": ("l05", 0), "jaws5": ("l05", 1), "slide": ("l05", 5), "until": ("l05", 7), "ring5": ("l05", 9), "stop": ("l05", 12),
     "keep": ("l06", 2), "springopen": ("l06", 4), "letgo": ("l06", 7),
     "rubber": ("l07", 1), "holds": ("l07", 3), "while": ("l07", 6), "spring7": ("l07", 8), "pulls7": ("l07", 9), "back7": ("l07", 12),
     "short": ("l08", 1), "travel": ("l08", 3), "sliver": ("l08", 6)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.4), ("cafe_react", 2.4, 5.5), ("giant_jaws", 5.5, 7.8), ("giant_ring", 7.8, 11.2), ("giant_press", 11.2, 15.6),
         ("giant_open", 15.6, 18.7), ("giant_return", 18.7, 22.8), ("payoff", 22.8, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("ONE CLICK.", 0)], [("HOW?", 1)], title=True),
    C(2.6, 5.5, [("Each click feeds out the", 0)], [("same ", 0), ("tiny length", 1), (" of lead.", 0)]),
    C(5.7, 7.8, [("Inside, little ", 0), ("jaws", 1)], [("grip the lead.", 0)]),
    C(7.95, T["ring4"] - 0.17, [("A ", 0), ("spring", 1), (" pulls them", 0)], [("back into", 0)]),
    C(T["ring4"] - 0.17, 11.2, [("a ", 0), ("ring", 1), (" that", 0)], [("squeezes them shut.", 0)]),
    C(11.4, T["until"] - 0.06, [("Click: jaws, ring and lead", 0)], [("slide ", 0), ("forward", 1)]),
    C(T["until"] - 0.06, 15.6, [("until the ring", 0)], [("hits a ", 0), ("stop.", 1)]),
    C(15.75, 18.7, [("The jaws keep going,", 0)], [("spring open", 1), (" and let go.", 0)]),
    C(18.9, T["while"] - 0.06, [("A ", 0), ("rubber grip", 1)], [("holds the lead", 0)]),
    C(T["while"] - 0.06, 22.8, [("while the spring", 0)], [("pulls the jaws back.", 0)]),
    C(23.0, 26.45, [("That short ", 0), ("ring travel", 1)], [("is the ", 0), ("sliver", 1), (" you get.", 0)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.5, [53, 57, 60, 64]], [5.5, 11.2, [50, 53, 57, 60, 64]], [11.2, 18.7, [48, 53, 55, 58]], [18.7, 22.8, [46, 50, 53, 57]],
         [22.8, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:13s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
