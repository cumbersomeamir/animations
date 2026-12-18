"""List every sound effect whose audible span (above -30 dB of its own peak) overlaps a narration line.
Usage (episode folder): <venv>/bin/python -I qa/sfx_vo_overlap.py   (needs timeline.json and build/vo_spans.json)"""
import json, os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "audio"))
import build_audio as B  # noqa: E402
spans = json.load(open(os.path.join(ROOT, "build", "vo_spans.json")))
words = {s["id"]: s for s in spans}
one_word = {"v03", "v05", "c1", "c2", "c3", "c4"}
bad = 0
for name, f, p in B.TL["sfx"]:
    if name == "crickets":
        continue
    x = B.SFX[name](p)
    a = np.abs(x)
    idx = np.where(a > a.max() * 10 ** (-30 / 20))[0]
    t0, t1 = f / B.FPS + idx[0] / B.SR, f / B.FPS + idx[-1] / B.SR
    hits = [s for s in spans if t0 < s["end"] and t1 > s["start"]]
    for s in hits:
        ov = min(t1, s["end"]) - max(t0, s["start"])
        tag = "ONE-WORD LINE" if s["id"] in one_word else ""
        if s["id"] in one_word and name in ("tick", "chime"):
            tag = "(count chime, by design)"
        print(f"{name:10s} f{f:4d} {t0:6.2f}-{t1:6.2f}s overlaps {s['id']:4s} {s['start']:6.2f}-{s['end']:6.2f} by {ov:5.2f}s {tag}")
        bad += tag == "ONE-WORD LINE"
print("one-word-line overlaps (excluding count chimes):", bad)
