"""Audio for Media Diet 30 s English episode 40, "A fourth color." (same accepted recipe as the Bean special / feedback round), all from code: committed Kokoro English narration (af_bella 0.7 + am_puck 0.3, 0.98, en-us),
a subtle sustained pad (no repeating ostinato/loops, per feedback) and paper-world foley tied to on-screen events.
Usage: python build/audio.py -> audio/{narration,music,sfx,mix_prenorm}.wav (loudness normalised in build.sh). Seeded."""
import json, os, wave, math
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(os.path.join(ROOT, 'src', 'timeline.json'))); E = TL['events']
SR = 48000; DUR = TL['duration']; NS = int(round(DUR * SR)); rng = np.random.default_rng(20261216 + 40)
def tax(n): return np.arange(n) / SR
def env(n, a, d): t = tax(n); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def lp(x, fc): a = math.exp(-2 * math.pi * fc / SR); k = np.arange(min(len(x), int(SR * 0.08))); return np.convolve(x, (1 - a) * a ** k)[:len(x)]
def hp(x, fc): return x - lp(x, fc)
def noise(n): return rng.standard_normal(n)
def midi(m): return 440.0 * 2 ** ((m - 69) / 12)
def sweep(n, f0, f1): t = tax(n); T = n / SR; f = f0 * (f1 / f0) ** (t / T); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def write(path, x):
    x = np.asarray(x, dtype=np.float32); x = x[:, None] if x.ndim == 1 else x
    with wave.open(path, 'wb') as w: w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
def place(buf, x, t, gain=1.0, pan=0.5):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s: buf[s:e, 0] += x[:e - s] * gain * (1 - pan) * 2 ** 0.5; buf[s:e, 1] += x[:e - s] * gain * pan * 2 ** 0.5
def place_pan(buf, x, t, gain, p0, p1):
    s = int(round(t * SR)); e = min(len(buf), s + len(x)); n = e - s; pan = np.linspace(p0, p1, n)
    buf[s:e, 0] += x[:n] * gain * (1 - pan) * 2 ** 0.5; buf[s:e, 1] += x[:n] * gain * pan * 2 ** 0.5

# narration
narr = np.zeros(NS); lines = []
for ln in TL['narration']:
    with wave.open(os.path.join(ROOT, 'audio', 'narration', f"{ln['id']}.wav")) as w: a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32767
    s = int(round(ln['start'] * SR)); narr[s:s + len(a)] += a; lines.append((ln['id'], ln['start'], round(ln['start'] + len(a) / SR, 3)))
for (i1, s1, e1), (i2, s2, e2) in zip(lines, lines[1:]): assert e1 + 0.25 < s2, f'{i1} runs into {i2}'
assert lines[-1][2] < DUR - 0.5
narr *= 0.89 / np.max(np.abs(narr))
venv = lp(np.abs(narr), 8.0); venv = np.clip(venv / (np.max(venv) + 1e-9) * 2.5, 0, 1)

# subtle sustained pad: five long chords with overlapping fades (no rhythmic loop)
mus = np.zeros((NS, 2))
def pad(notes, t0, t1, gain, bright=1800):
    n = int((t1 - t0) * SR); tt = tax(n); e = np.minimum(1, tt / 1.2) * np.minimum(1, (t1 - t0 - tt) / 1.2)
    x = sum(np.sin(2 * np.pi * midi(m) * tt + 0.7 * k) + 0.35 * np.sin(2 * np.pi * midi(m) * 1.004 * tt) for k, m in enumerate(notes)) / len(notes)
    return lp(x * e, bright) * gain
for (t0, t1, notes, *g) in [(0.0, 3.1, [45, 52, 57, 61]), (2.3, 6.6, [42, 49, 54, 57], 0.09), (5.9, 9.7, [38, 45, 50, 54], 0.09), (9.0, 12.6, [40, 47, 52, 56], 0.09), (11.9, 15.6, [45, 52, 57, 61], 0.09), (14.9, 18.1, [47, 54, 59, 62], 0.09), (17.3, 21.0, [42, 49, 54, 57, 61], 0.09), (20.3, 26.4, [38, 45, 50, 54, 57], 0.08), (25.7, 30.0, [45, 52, 57, 61, 64])]:
    gain = g[0] if g else 0.11   # english-40: chords under speech start lower (music ≥ 12 dB under speech, checked with the stems)
    x = pad(notes, t0, t1, gain); place(mus, x, t0, 1.0, 0.45); place(mus, lp(x, 900), t0 + 0.02, 0.6, 0.6)
for i, m in enumerate([74, 78, 81]):          # one gentle bell figure on the brand sign (not a loop)
    n = int(1.6 * SR); tt = tax(n); f = midi(m); place(mus, (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt / 0.2)) * env(n, 0.004, 0.6), E['sign'] + 0.15 + i * 0.22, 0.05, 0.4 + 0.1 * i)
fade = np.ones(NS); fs = int((DUR - 0.7) * SR); fade[fs:] = np.linspace(1, 0, NS - fs) ** 1.3
mus *= fade[:, None]; mus *= (1 - 0.6 * venv)[:, None]

# paper-world foley, each tied to an on-screen event
fx = np.zeros((NS, 2))
def tap(f=900): m = int(0.07 * SR); return lp(noise(m), f) * env(m, 0.001, 0.012) * 1.6 + 0.4 * np.sin(2 * np.pi * 160 * tax(m)) * env(m, 0.001, 0.02)
def rustle(d, f0=1200, f1=5000): m = int(d * SR); tt = tax(m); return lp(hp(noise(m), f0), f1) * np.sin(np.pi * tt / d) ** 1.5 * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 11 * tt)))
def pop(): m = int(0.09 * SR); return sweep(m, 320, 820) * env(m, 0.002, 0.03)
def ping(f): m = int(0.5 * SR); tt = tax(m); return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt)) * env(m, 0.002, 0.12)
def tick(f=2200): m = int(0.05 * SR); return np.sin(2 * np.pi * f * tax(m)) * env(m, 0.0008, 0.01)
def whir(d): m = int(d * SR); tt = tax(m); x = sum(np.sin(2 * np.pi * 95 * h * tt) / h for h in range(1, 5)) * (1 + 0.1 * np.sin(2 * np.pi * 23 * tt)); return lp(x, 600) * np.minimum(1, np.minimum(tt / 0.15, (d - tt) / 0.2))
def thread(f): m = int(0.4 * SR); tt = tax(m); return (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * 2.01 * f * tt)) * env(m, 0.001, 0.09)
def thud(): m = int(0.25 * SR); return sweep(m, 150, 60) * env(m, 0.002, 0.07) + 0.3 * lp(noise(m), 400) * env(m, 0.001, 0.03)
def rise(d, f0, f1): m = int(d * SR); tt = tax(m); return sweep(m, f0, f1) * np.sin(np.pi * tt / d) ** 2 * 0.6
def whoosh(d): m = int(d * SR); tt = tax(m); return lp(hp(noise(m), 500), 3500) * np.sin(np.pi * tt / d) ** 2
def motor(d, f0, f1): m = int(d * SR); tt = tax(m); f = f0 * (f1 / f0) ** (tt / d); ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * np.minimum(1, np.minimum(tt / 0.25, (d - tt) / 0.4)); return lp(x, 2500)
for c in [s_['in'] for s_ in TL['shots'][1:]]: place(fx, tap(), c, 0.14, 0.5)
def crackle(d, rate=90):
    m = int(d * SR); x = np.zeros(m); k = rng.integers(0, m - 400, int(d * rate))
    for i in k: x[i:i + 200] += hp(noise(200), 2500) * np.exp(-np.arange(200) / 40)
    return x
def roar(d): m = int(d * SR); tt = tax(m); return lp(noise(m), 700) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * tt)) * np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.4))
def bell(f, d=1.4): m = int(d * SR); tt = tax(m); return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / 0.25)) * env(m, 0.004, d / 3)
def pluck(f0, f1, d=0.5): m = int(d * SR); return sweep(m, f0, f1) * env(m, 0.002, d / 4)
CUTS = [s_['in'] for s_ in TL['shots'][1:]]
for c in CUTS[:-1]: place(fx, whoosh(0.7), c - 0.02, 0.025, 0.5)                                                                        # purposeful cut transitions (none into the CTA)
# the sound demonstrates the mechanism: each light is a note (red C, green E, blue G); the cyan light adds a fourth note (B)
NOTE = {'r': 523.25, 'g': 659.25, 'b': 783.99, 'c': 987.77}
place(fx, rise(1.4, 220, 440) * 0.5, 0.0, 0.02, 0.5); place(fx, bell(NOTE['c']), E['fourth0'] - 0.05, 0.016, 0.4)                     # hook: the cyan corner glows on 'fourth'
place(fx, rise(0.5, 300, 620), E['mix'] - 0.1, 0.02, 0.5)                                                                               # the white disc of light appears
for k, w_ in (('r', 'red'), ('g', 'green'), ('b', 'blue')): place(fx, bell(NOTE[k], 1.6), E[w_], 0.016, {'r': 0.35, 'g': 0.65, 'b': 0.5}[k])   # each light slides out as its note
[place(fx, tap(1800), t_ + 0.22, 0.09, 0.4 + 0.1 * i) for i, t_ in enumerate((E['three'] - 0.08, E['three'] + 0.1, E['lights'] + 0.08))]   # three pins land on the chart
[place(fx, thread(f), E['reach'] - 0.1 + 0.32 * k + 0.35, 0.018, 0.4 + 0.1 * k) for k, f in enumerate((330, 392, 494))]                 # the thread joins them, edge by edge
place(fx, whoosh(0.5), E['inside'] - 0.1, 0.02, 0.5)                                                                                    # outside dims
[place(fx, tap(2100), t_ + 0.2, 0.08, 0.35) for t_ in (E['sea'] - 0.1, E['sky'] - 0.1)]                                                 # sea / sky tags pinned
place(fx, rise(0.8, 600, 1200), E['outside'] - 0.15, 0.015, 0.35)                                                                       # the blue-green slice lights up
place_pan(fx, rustle(0.85, 900, 5000), E['unveiled'] - 0.12, 0.17, 0.4, 0.6); place(fx, pop(), E['dec'], 0.03, 0.55)                    # cover lifts off the TV; date label
place(fx, bell(NOTE['c'], 1.8), E['cyan'], 0.02, 0.6); [place(fx, tick(2400 + 60 * k), E['cyan'] + 0.07 * k, 0.006, 0.4 + 0.02 * k) for k in range(10)]   # cyan chips light (the fourth note)
[place(fx, bell(NOTE[k], 0.9), t_, 0.011, 0.45) for k, t_ in (('r', E['other'] - 0.12), ('g', E['other'] + 0.04), ('b', E['three2'] + 0.04))]   # the other three pulse
place(fx, tap(1700), E['fourth'] + 0.15, 0.09, 0.3); place(fx, bell(NOTE['c']), E['fourth'], 0.012, 0.3)                                # cyan pin lands
place(fx, pluck(260, 400, 0.95), E['stretches'] - 0.1, 0.02, 0.35)                                                                      # the thread stretches to the fourth corner
place(fx, bell(1318.5, 1.2), E['toward'], 0.012, 0.4)                                                                                   # the tags now sit inside
place(fx, rustle(0.4, 900, 5000), E['area'] - 0.15, 0.12, 0.6); place(fx, rise(0.8, 300, 600), E['area'] + 0.25, 0.02, 0.6)           # ruler flips up; bar runs to 100
place(fx, rise(0.65, 600, 900), E['n130'] - 0.05, 0.024, 0.65); place(fx, bell(1568, 1.2), E['n130'] + 0.6, 0.016, 0.65)                # on to 130
place(fx, bell(1174.7, 1.0), E['bt'], 0.011, 0.45)                                                                                      # BT.2020 outline flashes
place(fx, rustle(0.45, 900, 5000), E['sign'], 0.2, 0.55)
fx *= (1 - 0.5 * venv)[:, None]   # voice-forward: foley dips under speech so no effect masks a word (QA fix)
fx *= fade[:, None]
mix = np.stack([narr, narr], axis=1) + mus + fx
mix /= max(1.0, np.max(np.abs(mix)) / 0.97)
for name, x_ in (('narration', narr), ('music', mus), ('sfx', fx), ('mix_prenorm', mix)): write(os.path.join(ROOT, 'audio', f'{name}.wav'), x_)
print('narration windows', lines); print('mix peak', round(float(np.max(np.abs(mix))), 3))
