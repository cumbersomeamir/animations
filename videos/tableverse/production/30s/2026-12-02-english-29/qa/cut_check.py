"""Cut check: mean absolute luma difference between consecutive frames of the delivered MP4 (decoded at 270×480), at
every planned cut (src/timeline.mjs SHOTS) vs the median difference of the 20 frames around it; and every frame whose
difference is a strong outlier that is not a planned cut. Usage: python -I qa/cut_check.py <mp4> <planned cuts csv> [beat frames, default 18]"""
import subprocess, sys
import numpy as np
mp4, planned = sys.argv[1], [int(v) for v in sys.argv[2].split(",")]
beat = int(sys.argv[3]) if len(sys.argv) > 3 else 18
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp4, "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 480, 270).astype(np.float32)
d = np.concatenate([[0.0], np.abs(np.diff(v, axis=0)).mean(axis=(1, 2))])
print(f"frames decoded: {len(v)}; median frame-to-frame difference {np.median(d[1:]):.2f} (0–255 luma)")
print(f"planned cut  beat-grid ({beat} f)  diff(f-1→f)  local median  ratio  verdict")
for f in planned:
    loc = np.median(np.r_[d[max(1, f - 10):f], d[f + 1:f + 11]])
    print(f"  {f:4d}       {'yes' if f % beat == 0 else 'NO '}            {d[f]:7.2f}      {loc:7.2f}   {d[f] / max(loc, 0.05):6.1f}  {'cut' if d[f] > 4 * loc and d[f] > 3 else 'soft (transition)'}")
thr = max(6.0, 6 * np.median(d[1:]))
extra = [int(i) for i in np.where(d > thr)[0] if int(i) not in planned]
print(f"strong changes (> {thr:.1f}) that are not planned cuts: {extra if extra else 'none'}")
