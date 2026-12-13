"""Audio for Media Diet 30 s English episode 37, "Bendy beats stiff." (same accepted recipe as the Bean special / feedback round), all from code: committed Kokoro English narration (af_bella 0.7 + am_puck 0.3, 0.98, en-us),
a subtle sustained pad (no repeating ostinato/loops, per feedback) and paper-world foley tied to on-screen events.
Usage: python build/audio.py -> audio/{narration,music,sfx,mix_prenorm}.wav (loudness normalised in build.sh). Seeded."""
import json, os, wave, math
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(os.path.join(ROOT, 'src', 'timeline.json'))); E = TL['events']
SR = 48000; DUR = TL['duration']; NS = int(round(DUR * SR)); rng = np.random.default_rng(20261213 + 37)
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
for (t0, t1, notes, *g) in [(0.0, 6.3, [45, 52, 57, 60]), (5.82, 9.3, [41, 48, 55, 57]), (8.75, 13.8, [43, 50, 55, 59], 0.07), (13.26, 16.5, [45, 52, 57, 61]), (15.96, 22.6, [40, 47, 52, 55]), (22.08, 26.5, [41, 48, 53, 57]), (26.06, 30.0, [45, 52, 57, 60, 64])]:
    gain = g[0] if g else 0.11   # english-37: the chord under the 164 % line is quieter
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
def plip(): m = int(0.12 * SR); return sweep(m, 700, 1500) * env(m, 0.002, 0.03)
def slosh(d): m = int(d * SR); tt = tax(m); return lp(noise(m), 700) * (0.55 + 0.45 * np.sin(2 * np.pi * 0.62 * tt)) ** 2 * np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 0.4))
place(fx, slosh(1.4) * 0.5, 0.0, 0.03, 0.5); place(fx, plip(), 0.12, 0.015, 0.4)                                                       # hook: boat on a wave
place(fx, whoosh(1.0), 1.37, 0.035, 0.6); place(fx, slosh(4.4) * 0.5, 1.39, 0.03, 0.5); place(fx, plip(), E['bob'], 0.02, 0.35); place(fx, plip(), E['bob'] + 0.8, 0.016, 0.65)   # waves lift and drop the hull
place(fx, rustle(0.5, 800, 3500) * 0.5, E['fins'] - 0.05, 0.02, 0.5); place(fx, rise(0.6, 300, 700) * 0.4, E['thrust'] - 0.1, 0.03, 0.55)   # fins flap; thrust arrows
place(fx, whoosh(0.8), 5.8, 0.03, 0.5); place(fx, motor(1.6, 70, 110) * 0.35, E['stiff'] - 0.1, 0.025, 0.4); place(fx, motor(1.0, 70, 110) * 0.35, E['soft'] - 0.1, 0.025, 0.6)   # lab rigs start heaving
place(fx, whoosh(0.8), 8.73, 0.03, 0.5); place(fx, pop(), E['soft1'] - 0.05, 0.03, 0.55); place(fx, rise(1.0, 300, 900) * 0.45, E['n164'] - 0.05, 0.03, 0.55)   # bar card; soft bar grows
[place(fx, tick(1900 + 40 * k), E['n164'] + 0.1 * k, 0.014, 0.4 + 0.03 * k) for k in range(10)]; place(fx, ping(1318), E['n164'] + 1.0, 0.025, 0.6)   # +164 % counter
place(fx, whoosh(0.8), 13.24, 0.03, 0.5); [place(fx, plip(), 13.5 + 0.5 * k, 0.014, 0.35 + 0.1 * (k % 3)) for k in range(5)]; place(fx, whoosh(1.0) * 0.5, E['jet'] - 0.1, 0.025, 0.4)   # swirls shed; jet
place(fx, whoosh(0.8), 15.94, 0.03, 0.5); place(fx, thud() * 0.5, E['collide'], 0.035, 0.45); place(fx, crackle(0.6, 40) * 0.2, E['collide'], 0.02, 0.45)   # stiff swirls collide
place(fx, whoosh(1.0) * 0.6, 18.0, 0.025, 0.5); [place(fx, plip(), E['spacing'] + 0.3 * k, 0.014, 0.4 + 0.08 * k) for k in range(4)]; place(fx, rise(1.0, 400, 800) * 0.35, E['jet2'] - 0.1, 0.025, 0.4)   # soft swirls spread; jet lasts
place(fx, whoosh(0.8), 22.06, 0.03, 0.5); place(fx, slosh(3.9) * 0.45, 22.08, 0.03, 0.5); place(fx, rise(0.8, 300, 750) * 0.45, E['push'] - 0.15, 0.03, 0.55); place(fx, ping(1175), E['waves'] + 0.1, 0.02, 0.55)   # soft fins: more push
place(fx, rustle(0.45, 900, 5000), E['sign'], 0.2, 0.55)
fx *= (1 - 0.5 * venv)[:, None]   # voice-forward: foley dips under speech so no effect masks a word (QA fix)
fx *= fade[:, None]
mix = np.stack([narr, narr], axis=1) + mus + fx
mix /= max(1.0, np.max(np.abs(mix)) / 0.97)
for name, x_ in (('narration', narr), ('music', mus), ('sfx', fx), ('mix_prenorm', mix)): write(os.path.join(ROOT, 'audio', f'{name}.wav'), x_)
print('narration windows', lines); print('mix peak', round(float(np.max(np.abs(mix))), 3))
