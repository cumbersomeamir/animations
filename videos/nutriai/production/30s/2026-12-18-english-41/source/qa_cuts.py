"""QA: caption line starts checked on the isolated voice stem (build/voice.wav), independent of full-mix word timestamps.
For each caption line at time t:
  1. gap onset: the end of the nearest pause (>= 60 ms below -45 dBFS, 10 ms RMS) ending within t-0.5 .. t+0.8 s, if any;
  2. bracket test: small.en on the stem cut t-0.25 .. t+1.2 s must start with the line's first word, and the cut
     t+0.25 .. t+1.2 s must not, which puts the spoken onset inside t +/- 0.25 s.
Usage: python qa_cuts.py > ../qa/sync-cuts.txt (needs faster-whisper and FFmpeg)."""
import json, os, re, subprocess, numpy as np
from faster_whisper import WhisperModel
here = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(here, 'timeline.json')))
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(here, 'build', 'voice.wav'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, dtype=np.float32)
H = SR // 100
db = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + H] ** 2)) + 1e-9) for i in range(0, len(x) - H, H)])
quiet = db < -45
gaps = []; i = 0
while i < len(quiet):
    if quiet[i]:
        j = i
        while j < len(quiet) and quiet[j]: j += 1
        if j - i >= 6: gaps.append((i / 100, j / 100))
        i = j
    else: i += 1
m = WhisperModel('small.en', device='cpu', compute_type='int8')
norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower())
alias = {'fibre': 'fiber', 'calmeter': 'cal'}
def first(a, b):
    seg = x[int(max(0, a) * SR):int(b * SR)]
    segs, _ = m.transcribe(seg, language='en', beam_size=5, vad_filter=False)
    t = ' '.join(s.text.strip() for s in segs).strip()
    w = t.split()
    return (norm(w[0]) if w else ''), t
lines = [(s, f0 / 30) for c in TL['captions'] for s, f0 in c['lines']]
print('Caption line starts on the voice stem (build/voice.wav). Gap onset = end of the nearest pause (>= 60 ms below -45 dBFS) ending within t-0.5..t+0.8 s.')
print('Bracket = small.en on the stem from t-0.25 s starts with the first word, and from t+0.25 s it does not (onset within t +/- 0.25 s).')
ok = 0
for k, (s, t) in enumerate(lines):
    exp = alias.get(norm(s.split()[0]), norm(s.split()[0]))
    end = min(t + 1.2, len(x) / SR)
    cand = [g for g in gaps if t - 0.5 <= g[1] <= t + 0.8]
    on = min(cand, key=lambda g: abs(g[1] - t))[1] if cand else None
    a, ta = first(t - 0.25, end); b, tb = first(t + 0.25, end)
    a = alias.get(a, a); b = alias.get(b, b)
    br = a.startswith(exp) and not b.startswith(exp)
    gp = on is not None and abs(t - on) <= 0.25
    good = br or gp
    ok += good
    ons = f'{on:6.2f}s diff {t - on:+.2f}' if on is not None else '   n/a          '
    print(f'{s:27s} caption {t:6.2f}s  gap onset {ons}  bracket {"pass" if br else "FAIL"} (from -0.25: "{ta[:28]}" | from +0.25: "{tb[:28]}")  {"OK" if good else "CHECK"}')
print(f'{ok} of {len(lines)} caption lines confirmed within +/- 0.25 s (gap onset or bracket)')
