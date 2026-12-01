"""Build timeline.json for english-27 from the narration (audio/narration/lines.json + words.json).
Caption groups split at measured word starts (ASR word indices), so captions follow the real voice."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
lines = {l["id"]: l for l in json.load(open(os.path.join(HERE, "audio/narration/lines.json")))["lines"]}
words = {l["id"]: l["words"] for l in json.load(open(os.path.join(HERE, "audio/narration/words.json")))["lines"]}
START = {"l01": 0.05, "l02": 2.3, "l03": 5.55, "l04": 8.55, "l05": 11.2, "l06": 14.4, "l07": 17.8, "l08": 21.2, "l09": 26.45}


def at(lid, k):
    return round(START[lid] + words[lid][k]["start"], 2)


for lid, s in START.items():   # no overlaps, >= 0.15 s gap
    nxt = [v for v in START.values() if v > s]
    assert not nxt or s + lines[lid]["duration"] < min(nxt) - 0.15, lid

W = {"off": ("l01", 4), "flush": ("l02", 0), "refills": ("l02", 3), "then": ("l02", 4), "same": ("l02", 8), "line": ("l02", 9),
     "hollow": ("l03", 2), "float3": ("l03", 3), "rides": ("l03", 4), "long4": ("l04", 4), "arm4": ("l04", 5), "hinged": ("l04", 6), "valve": ("l04", 9),
     "other": ("l05", 1), "presses": ("l05", 3), "small": ("l05", 5), "plunger": ("l05", 6), "washer5": ("l05", 9),
     "rises": ("l06", 3), "washer6": ("l06", 5), "closes": ("l06", 6), "inlet": ("l06", 8),
     "long7": ("l07", 1), "leverage": ("l07", 5), "against": ("l07", 6), "water7": ("l07", 8), "pressure": ("l07", 9),
     "flush8": ("l08", 0), "drops": ("l08", 3), "flows": ("l08", 6), "set": ("l08", 7), "lower": ("l08", 9), "tank": ("l08", 12), "fills": ("l08", 13), "less": ("l08", 14)}
T = {k: at(*v) for k, v in W.items()}
shots = [("hook_giant", 0, 2.1), ("flush_react", 2.1, 5.4), ("giant_float", 5.4, 8.4), ("giant_arm", 8.4, 11.05), ("valve_cut", 11.05, 14.25),
         ("valve_seal", 14.25, 17.65), ("leverage", 17.65, 21.05), ("flush_drop", 21.05, T["set"] - 0.14), ("adjust", T["set"] - 0.14, 26.45),
         ("cafe_cta", 26.45, 30.0)]
cues = dict(T, cta=26.45, smile2=27.0, end=29.0)
C = lambda a, b, *ls, title=False: {"start": a, "end": b, "lines": [list(map(list, l)) for l in ls], **({"title": True} if title else {})}  # noqa: E731
caps = [
    C(0.0, 2.0, [("WHO TURNS", 0)], [("THE WATER OFF?", 1)], title=True),
    C(2.3, T["then"], [("Flush, and it refills,", 0)]),
    C(T["then"], 5.4, [("then stops at", 0)], [("the ", 0), ("same line.", 1)]),
    C(5.55, 8.4, [("Inside, a ", 0), ("hollow float", 1)], [("rides up with the water.", 0)]),
    C(8.55, 11.05, [("It sits on a ", 0), ("long arm", 1)], [("hinged at the valve.", 0)]),
    C(11.2, T["small"] - 0.07, [("The other end presses", 0)]),
    C(T["small"] - 0.07, 14.25, [("a small ", 0), ("plunger", 1)], [("with a ", 0), ("washer.", 1)]),
    C(14.4, 17.65, [("As the float rises, the", 0)], [("washer ", 0), ("closes the inlet.", 1)]),
    C(17.8, T["against"], [("The long arm gives", 0)], [("it ", 0), ("leverage", 1)]),
    C(T["against"], 21.05, [("against the", 0)], [("water pressure.", 0)]),
    C(21.2, T["set"] - 0.14, [("Flush, the float ", 0), ("drops,", 1)], [("and water flows.", 0)]),
    C(T["set"] - 0.14, 26.45, [("Set it ", 0), ("lower,", 1)], [("and the tank fills less.", 0)]),
    C(26.45, 30.0, [("Download ", 0), ("Recall", 1), (" to turn your", 0)], [("study material into lessons.", 0)]),
]
music = [[0, 5.4, [53, 57, 60, 64]], [5.4, 11.05, [50, 53, 57, 60, 64]], [11.05, 17.65, [48, 53, 55, 58]], [17.65, 21.05, [46, 50, 53, 57]],
         [21.05, 26.45, [45, 48, 52, 57]], [26.45, 30.0, [46, 50, 53, 55, 62]]]
tl = {"fps": 30, "frames": 900, "duration": 30.0, "language": "en",
      "narration": [{"id": k, "start": v} for k, v in START.items()],
      "shots": [{"id": i, "t0": a, "t1": b} for i, a, b in shots], "cues": cues, "captions": caps, "music_sections": music}
json.dump(tl, open(os.path.join(HERE, "timeline.json"), "w"), indent=1)
for s in shots:
    print(f"{s[0]:12s} {s[1]:6.2f}-{s[2]:6.2f} ({s[2] - s[1]:.2f}s)")
print(json.dumps(cues))
