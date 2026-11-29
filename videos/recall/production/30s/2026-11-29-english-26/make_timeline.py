"""Build timeline.json for english-26 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 4.95, "l04": 7.55, "l05": 10.2, "l06": 13.2, "l07": 17.25, "l08": 22.15, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"click1": ("l01", 1), "out1": ("l01", 2), "click2": ("l01", 4), "in1": ("l01", 5),
     "push": ("l02", 1), "so": ("l02", 2), "know": ("l02", 7),
     "spring": ("l03", 2), "pushes": ("l03", 3), "up": ("l03", 7),
     "drives": ("l04", 2), "cam4": ("l04", 4), "past": ("l04", 6), "ridges": ("l04", 7),
     "slanted": ("l05", 0), "turn": ("l05", 2), "little": ("l05", 6),
     "letgo": ("l06", 1), "catches": ("l06", 5), "ledge": ("l06", 8), "tip": ("l06", 10), "out6": ("l06", 12),
     "again": ("l07", 1), "turns": ("l07", 3), "long": ("l07", 6), "channel": ("l07", 7), "and7": ("l07", 8), "spring7": ("l07", 10), "in7": ("l07", 14),
     "ledgeA": ("l08", 0), "chanA": ("l08", 1), "ledgeB": ("l08", 2), "chanB": ("l08", 3), "outA": ("l08", 4), "inA": ("l08", 5), "outB": ("l08", 6), "inB": ("l08", 7)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.1), ("pen_react", 2.1, 4.8), ("giant_spring", 4.8, 7.4), ("giant_press", 7.4, 10.0), ("giant_turn", 10.0, 13.0),
         ("giant_ledge", 13.0, T["tip"] - 0.05), ("tip_out", T["tip"] - 0.05, 17.1), ("giant_channel", 17.1, T["and7"] - 0.05),
         ("giant_retract", T["and7"] - 0.05, 21.6), ("path_trail", 21.6, T["outA"] - 0.1), ("pen_click", T["outA"] - 0.1, 26.45), ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("ONE CLICK OUT.", 0)], [("NEXT CLICK IN.", 1)], title=True),
    C(2.3, T["so"], [("Same push.", 0)]),
    C(T["so"], 4.8, [("So how does", 0)], [("the pen ", 0), ("know?", 1)]),
    C(4.95, 7.4, [("Inside, a ", 0), ("spring", 1), (" pushes", 0)], [("the ink tube up.", 0)]),
    C(7.55, 10.0, [("A click drives a ", 0), ("cam", 1)], [("down past ", 0), ("ridges.", 1)]),
    C(10.2, 13.0, [("Slanted teeth", 1), (" turn", 0)], [("the cam a little each time.", 0)]),
    C(13.2, T["tip"], [("Let go, and the cam", 0)], [("catches on a ", 0), ("ledge.", 1)]),
    C(T["tip"], 17.1, [("The tip ", 0), ("stays out.", 1)]),
    C(17.25, T["and7"], [("Click again, it turns", 0)], [("into a ", 0), ("long channel,", 1)]),
    C(T["and7"], 21.6, [("and the spring", 0)], [("pushes it ", 0), ("back in.", 1)]),
    C(22.15, T["outA"], [("Ledge, channel,", 0)], [("ledge, channel:", 0)]),
    C(T["outA"], 26.45, [("out, in, out, in.", 1)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 4.8, [53, 57, 60, 64]], [4.8, 10.0, [50, 53, 57, 60, 64]], [10.0, 17.1, [48, 53, 55, 58]], [17.1, 21.6, [46, 50, 53, 57]],
         [21.6, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:14s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
