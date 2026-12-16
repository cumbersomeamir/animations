"""CalMeter English 30 s english-40 (batch 40, banana sliced vs mashed: same food, same numbers per gram; a cup of mash holds more) audio: the accepted
sound design and foley set (english-20..39) plus a synthesized fork squish. This episode uses squish, whoosh, thud, chime, tick, patter, boing and swish.
Voice-forward Kokoro narration (cached CTA take), a very quiet original warm ambient bed with no beat or repeating figure, and subtle event-linked foley.
Everything synthesized here (no samples).
Output: build/mix.wav (exactly 30.000 s, 48 kHz stereo) and build/voice.wav. Loudness normalised afterwards (FFmpeg loudnorm)."""
import json, os, wave
import numpy as np
from scipy import signal
HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, '..', 'timeline.json')))
SR = 48000; DUR = TL['frames'] / TL['fps']; N = int(round(SR * DUR)); rng = np.random.default_rng(40)
E = TL['events']; fs = lambda fr: fr / TL['fps']; tt = lambda d: np.arange(int(d * SR)) / SR; db = lambda v: 10 ** (v / 20)
def bp(x, lo, hi, o=2): return signal.sosfilt(signal.butter(o, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, fc, o=2): return signal.sosfilt(signal.butter(o, fc, btype='low', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(d * SR))
def place(buf, x, t0, pan=0.0, g=1.0):
    i = int(round(t0 * SR)); x = x[: max(0, N - i)]
    buf[i:i + len(x), 0] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.41; buf[i:i + len(x), 1] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.41

# ---------------- ambient bed: slowly cross-fading warm chords (sine + soft detuned partials), low-passed air, no rhythm
bed = np.zeros((N, 2)); x = np.arange(N) / SR
TR = 2 ** (-2 / 12)   # same accepted chord bed, transposed down a whole tone so this episode has its own bed
chords = [(0.0, [146.83, 220.0, 277.18, 329.63]),     # (C) maj9 colour
          (7.5, [123.47, 185.0, 246.94, 293.66]),     # (A) minor 7
          (15.0, [110.0, 164.81, 220.0, 277.18, 329.63]),  # (G) add9
          (22.5, [130.81, 196.0, 246.94, 329.63])]    # (Bb) maj7 warm resolve
chords = [(t, [n * TR for n in ns]) for t, ns in chords]
S = np.zeros(N)   # english-40: sum of the chord envelopes (reaches 2 at each chord change)
for ci, (t0, notes) in enumerate(chords):
    t1 = chords[ci + 1][0] if ci + 1 < len(chords) else DUR
    env = np.clip((x - (t0 - 2.5)) / 2.5, 0, 1) * np.clip(((t1 + 2.5) - x) / 2.5, 0, 1); S += env
    for j, f in enumerate(notes):
        for det, pan in ((-0.0025, -0.5), (0.0025, 0.5)):
            ph = 2 * np.pi * f * (1 + det) * x + j
            tone = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
            trem = 0.85 + 0.15 * np.sin(2 * np.pi * (0.07 + 0.013 * j) * x + j)
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            bed[:, 0] += tone * env * trem * l / len(notes); bed[:, 1] += tone * env * trem * r / len(notes)
air = lp(noise(DUR), 900); air = air / np.max(np.abs(air)); air2 = np.stack([air, np.roll(air, 2400)], 1) * 0.08
fade = np.clip(x / 1.5, 0, 1) * np.clip((DUR - x) / 1.2, 0, 1)
shape = lambda b: np.stack([lp(b[:, 0], 2200), lp(b[:, 1], 2200)], 1) * fade[:, None]
ref = np.max(np.abs(shape(bed + air2)))           # the accepted bed's normalisation (its peak sits on a chord-change swell)
bed = shape(bed / np.maximum(S, 1)[:, None] + air2) / ref * 0.06   # same steady level as english-32..39; chord changes no longer swell to double level

# ---------------- foley
def sfx(kind, dur=None):
    if kind == 'slice':     # knife through firm fruit: short airy swish + wet crisp tear
        d = 0.5; n = int(d * SR); sw = bp(noise(d), 2500, 9000) * np.exp(-((np.linspace(0, 1, n) - 0.25) ** 2) / 0.02)
        tear = bp(noise(d), 900, 4000) * np.exp(-np.linspace(0, 1, n) * 9) * (np.linspace(0, 1, n) > 0.2)
        return sw * 0.8 + tear * 0.6
    if kind == 'juice':     # a couple of soft wet drips
        d = 0.6; out = np.zeros(int(d * SR))
        for t0 in (0.05, 0.27):
            i = int(t0 * SR); L = 0.08; fr = 650 + 500 * np.exp(-tt(L) / 0.015)
            b = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt(L) / 0.025); out[i:i + len(b)] += b
        return out
    if kind == 'page':      # paper sheet turned / laid (shorter when the gap between lines is short)
        d = dur or 0.55; n = int(d * SR); env = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
        return bp(noise(d), 600, 5000) * env * (0.7 + 0.3 * np.sin(np.linspace(0, 40, n)))
    if kind == 'pencil':    # graphite/burin micro-scratches
        d = dur or 1.5; out = np.zeros(int(d * SR))
        for k in range(int(d * 16)):
            i = int(rng.uniform(0, d - 0.08) * SR); L = rng.uniform(0.03, 0.07)
            s = bp(noise(L), 2500, 8000) * np.sin(np.pi * np.linspace(0, 1, int(L * SR))) ** 2; out[i:i + len(s)] += s * rng.uniform(0.4, 1)
        return out
    if kind == 'tick':      # a soft scribe tick as a roundel ring closes
        d = 0.12; return bp(noise(d), 2000, 7000) * np.exp(-tt(d) / 0.01) + np.sin(2 * np.pi * 2200 * tt(d)) * np.exp(-tt(d) / 0.03) * 0.3
    if kind == 'thud':      # fruit set down on the pan
        d = 0.35; fr = 140 * np.exp(-tt(d) / 0.08) + 60; return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt(d) / 0.07) + lp(noise(d), 600) * np.exp(-tt(d) / 0.02) * 0.6
    if kind == 'creak':     # beam tips
        d = 0.45; xx = tt(d); fr = 160 + 40 * np.sin(2 * np.pi * 2.5 * xx); saw = 2 * ((np.cumsum(fr) / SR) % 1) - 1
        return bp(saw, 300, 1600) * np.sin(np.pi * xx / d)
    if kind == 'tear':      # peel lifted away from the arils: soft fibrous tear
        d = 0.45; n = int(d * SR); env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
        crack = np.zeros(n); idx = rng.integers(0, n, 40); crack[idx] = rng.uniform(0.3, 1, 40)
        return bp(noise(d), 700, 3500) * env * 0.6 + bp(crack, 1500, 6000) * 3
    if kind == 'patter':    # arils landing on the pan: a run of tiny soft wet clicks
        d = dur or 1.0; out = np.zeros(int(d * SR))
        for k in range(int(d * 18)):
            i = int(rng.uniform(0, d - 0.05) * SR); L = 0.03; fr = 1300 + rng.uniform(-200, 300)
            b = np.sin(2 * np.pi * fr * tt(L)) * np.exp(-tt(L) / 0.006) + bp(noise(L), 2000, 6000) * np.exp(-tt(L) / 0.004) * 0.5; out[i:i + len(b)] += b * rng.uniform(0.4, 1)
        return out
    if kind == 'clink':     # small glass set down
        d = 0.6; xx = tt(d); return (np.sin(2 * np.pi * 2350 * xx) + 0.6 * np.sin(2 * np.pi * 3720 * xx) + 0.3 * np.sin(2 * np.pi * 5200 * xx)) * np.exp(-xx / 0.12) + bp(noise(d), 3000, 8000) * np.exp(-xx / 0.005)
    if kind == 'pop':       # one popcorn kernel bursting: a sharp broadband crack over a short low thump
        d = 0.12; xx = tt(d); crack = bp(noise(d), 1500, 9000) * np.exp(-xx / 0.006)
        fr = 220 * np.exp(-xx / 0.03) + 90; thump = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-xx / 0.035)
        return crack + 0.7 * thump
    if kind == 'popping':   # a run of pops, densest in the middle (kernels popping in a pot)
        d = dur or 1.2; out = np.zeros(int(d * SR))
        for k in range(int(d * 14)):
            u = rng.beta(2, 2); i = int(u * (d - 0.13) * SR); L = 0.12; xx = tt(L)
            b = bp(noise(L), 1200, 8000) * np.exp(-xx / 0.005) + 0.5 * np.sin(2 * np.pi * rng.uniform(160, 260) * xx) * np.exp(-xx / 0.03)
            out[i:i + len(b)] += b * rng.uniform(0.4, 1)
        return out
    if kind == 'pour':      # a thin warm liquid stream (oil, melted butter)
        d = dur or 0.9; n = int(d * SR); env = np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8
        return lp(bp(noise(d), 300, 2500), 1800) * env * (0.8 + 0.2 * np.sin(np.linspace(0, 70, n)))
    if kind == 'sprinkle':  # sugar crystals: many tiny dry ticks
        d = dur or 0.9; out = np.zeros(int(d * SR))
        for k in range(int(d * 60)):
            i = int(rng.uniform(0, d - 0.01) * SR); L = 0.008; b = bp(noise(L), 5000, 11000) * np.exp(-tt(L) / 0.0015); out[i:i + len(b)] += b * rng.uniform(0.2, 1)
        return out
    if kind == 'snap':      # a square of chocolate snapped off: two sharp dry cracks over a short woody knock
        d = 0.16; xx = tt(d); out = bp(noise(d), 2500, 11000) * np.exp(-xx / 0.004)
        i = int(0.022 * SR); out[i:] += 0.6 * (bp(noise(d), 3000, 11000) * np.exp(-xx / 0.003))[: len(out) - i]
        return out + 0.5 * np.sin(2 * np.pi * 420 * xx) * np.exp(-xx / 0.018)
    if kind == 'clack':     # sugar cubes landing on a card: a run of small hard clicks
        d = dur or 0.6; out = np.zeros(int(d * SR)); k = max(3, int(d * 14))
        for j in range(k):
            i = int((j / k) * (d - 0.04) * SR); L = 0.04; xx = tt(L)
            b = bp(noise(L), 1500, 7000) * np.exp(-xx / 0.003) + 0.4 * np.sin(2 * np.pi * rng.uniform(900, 1400) * xx) * np.exp(-xx / 0.01); out[i:i + len(b)] += b * rng.uniform(0.6, 1)
        return out
    if kind == 'ticks':     # energy tokens popping in: nine soft scribe ticks in a row
        d = dur or 0.6; out = np.zeros(int(d * SR))
        for j in range(9):
            i = int((j / 9) * (d - 0.12) * SR); L = 0.1; xx = tt(L)
            b = bp(noise(L), 2000, 7000) * np.exp(-xx / 0.008) + 0.3 * np.sin(2 * np.pi * (1900 + 60 * j) * xx) * np.exp(-xx / 0.025); out[i:i + len(b)] += b
        return out
    if kind == 'crack':     # a handful of pistachio shells bursting open: a cluster of sharp dry cracks over a short knock
        d = 0.5; out = np.zeros(int(d * SR))
        for j in range(14):
            i = int(rng.beta(1.2, 3) * (d - 0.06) * SR); L = 0.05; xx = tt(L)
            b = bp(noise(L), 2200, 11000) * np.exp(-xx / 0.003) + 0.35 * np.sin(2 * np.pi * rng.uniform(600, 1100) * xx) * np.exp(-xx / 0.01); out[i:i + len(b)] += b * rng.uniform(0.4, 1)
        xx = tt(d); out += 0.6 * np.sin(2 * np.pi * np.cumsum(180 * np.exp(-xx / 0.05) + 70) / SR) * np.exp(-xx / 0.05)
        return out
    if kind == 'whoosh':    # whip-pan: band-passed air sweeping up then down
        d = dur or 0.4; n = int(d * SR); u = np.linspace(0, 1, n); env = np.sin(np.pi * u) ** 1.6
        x1 = bp(noise(d), 500, 2500); x2 = bp(noise(d), 2500, 7000); w = np.clip(np.sin(np.pi * u), 0, 1)
        return (x1 * (1 - w) + x2 * w) * env
    if kind == 'slash':     # a quick marker slash across a number: short swish + soft knock
        d = 0.3; n = int(d * SR); u = np.linspace(0, 1, n); sw = bp(noise(d), 3000, 9000) * np.exp(-((u - 0.2) ** 2) / 0.006)
        return sw + 0.5 * np.sin(2 * np.pi * 160 * tt(d)) * np.exp(-tt(d) / 0.04) * (u > 0.25)
    if kind == 'boing':     # a soft playful spring as the character peeks in
        d = 0.45; xx = tt(d); fr = 330 + 120 * np.sin(2 * np.pi * 9 * xx) * np.exp(-xx / 0.15)
        return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-xx / 0.12)
    if kind == 'swish':     # a heavy velvet curtain sweeping: low band-passed noise swell with a soft fabric flutter
        d = dur or 0.6; n = int(d * SR); u = np.linspace(0, 1, n); env = np.sin(np.pi * u) ** 1.2
        return bp(noise(d), 180, 1400) * env * (0.75 + 0.25 * np.sin(2 * np.pi * 14 * u * d))
    if kind == 'chime':     # a soft bell for the vitamin C star: a few inharmonic sine partials with a slow decay
        d = 1.2; xx = tt(d); f0 = 1318.5
        return sum(a * np.sin(2 * np.pi * f0 * k * xx) * np.exp(-xx / (0.5 / k)) for k, a in ((1, 1.0), (2.01, 0.45), (2.76, 0.25), (5.4, 0.1)))
    if kind == 'zip':       # the peeler whirling round the apple: a fast fluttering swish that rises in pitch, with fine peel crackle
        d = dur or 0.7; n = int(d * SR); u = np.linspace(0, 1, n); env = np.sin(np.pi * u) ** 1.3
        lo = bp(noise(d), 700, 2600); hi = bp(noise(d), 2600, 8000); w = u ** 1.2
        flutter = 0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(10 + 16 * u) / SR)
        crk = np.zeros(n); idx = rng.integers(0, n, 30); crk[idx] = rng.uniform(0.2, 0.8, 30)
        return (lo * (1 - w) + hi * w) * env * flutter + bp(crk, 2000, 7000) * 2 * env
    if kind == 'buzz':      # a UV lamp flickering on: a soft electrical hum (fundamental + odd harmonics) with two quick flickers, then steady
        d = dur or 0.7; xx = tt(d); n = len(xx); u = np.linspace(0, 1, n)
        hum = sum(a * np.sin(2 * np.pi * 120 * k * xx) for k, a in ((1, 1.0), (3, 0.4), (5, 0.2), (7, 0.1)))
        flick = np.ones(n); flick[(u > 0.08) & (u < 0.13)] = 0.2; flick[(u > 0.2) & (u < 0.24)] = 0.3
        env = np.clip(u / 0.03, 0, 1) * np.clip((1 - u) / 0.25, 0, 1)
        return hum * flick * env + bp(noise(d), 3000, 8000) * env * flick * 0.15
    if kind == 'bubbles':   # water simmering in a pot: sparse soft rising blips (sine chirps) with random spacing
        d = dur or 2.0; out = np.zeros(int(d * SR)); t0 = 0.02
        while t0 < d - 0.1:
            L = 0.05 + rng.random() * 0.04; f0 = 380 + rng.random() * 420; fr = f0 * (1 + 1.6 * tt(L) / L)
            b = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * tt(L) / L) ** 2 * (0.5 + 0.5 * rng.random())
            i = int(t0 * SR); out[i:i + len(b)] += b[: len(out) - i]; t0 += 0.06 + rng.random() * 0.16
        env = np.clip(tt(d) / 0.3, 0, 1) * np.clip((d - tt(d)) / 0.4, 0, 1); return out * env
    if kind == 'hiss':      # steam escaping under a lid: soft high band-passed noise swelling and settling
        d = dur or 0.8; n = int(d * SR); u = np.linspace(0, 1, n); env = np.clip(u / 0.15, 0, 1) * np.clip((1 - u) / 0.5, 0, 1)
        return bp(noise(d), 3000, 9000) * env * (0.8 + 0.2 * np.sin(np.linspace(0, 60, n)))
    if kind == 'sizzle':    # a patty in a hot pan: dense fine crackle over soft high hiss, gently fluctuating, with sparse tiny fat pops
        d = dur or 1.5; n = int(d * SR); u = np.linspace(0, 1, n); env = np.clip(u / 0.08, 0, 1) * np.clip((1 - u) / 0.3, 0, 1)
        crk = np.zeros(n); k = int(d * 900); idx = rng.integers(0, n, k); crk[idx] = rng.uniform(0.1, 1, k) * np.sign(rng.standard_normal(k))
        hissy = bp(noise(d), 4000, 10000) * 0.25 * (0.8 + 0.2 * np.sin(2 * np.pi * 0.9 * u * d))
        out = bp(crk, 2500, 9000) * 1.6 + hissy
        for j in range(int(d * 3)):
            i = int(rng.uniform(0, d - 0.06) * SR); L = 0.05; xx = tt(L)
            b = bp(noise(L), 1500, 8000) * np.exp(-xx / 0.004); out[i:i + len(b)] += b * rng.uniform(0.5, 1)
        return out * env
    if kind == 'squish':    # a fork pressing ripe banana: a soft wet squelch (noise through a falling formant) over a muffled low press, with a few wet clicks
        d = dur or 0.45; n = int(d * SR); u = np.linspace(0, 1, n); env = np.clip(u / 0.05, 0, 1) * np.exp(-u * d / 0.2)
        out = lp(noise(d), 450) * 0.9; L = int(0.024 * SR); win = np.hanning(L)
        for k in range(0, n - L, L // 2):
            fc = 1500 - 1000 * (k / n); out[k:k + L] += bp(noise(0.03), fc * 0.7, fc * 1.3)[:L] * win * 1.2
        for j in range(4):
            i = int(rng.uniform(0.02, d * 0.6) * SR); Lc = 0.015; b = bp(noise(Lc), 700, 3200) * np.exp(-tt(Lc) / 0.003); out[i:i + len(b)] += b * 0.7
        return out * env
    raise ValueError(kind)
fx = np.zeros((N, 2))
for c in TL['sfx']:
    s = sfx(c['type'], c.get('dur')); s = s / (np.max(np.abs(s)) + 1e-9)
    place(fx, s, fs(E[c['ev']]), pan=0.1, g=db(c['gain']))
# ---------------- voice
vo = np.zeros((N, 2))
for v in TL['voice']:
    with wave.open(os.path.join(HERE, 'voice-takes', v['id'] + '.wav')) as w:
        sr = w.getframerate(); s = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768
    place(vo, signal.resample_poly(s, SR, sr), v['at'], g=0.85)
env = signal.sosfilt(signal.butter(1, 4, fs=SR, output='sos'), np.abs(vo[:, 0])); env = np.clip(env / env.max() * 3, 0, 1)
from scipy.ndimage import maximum_filter1d
env = maximum_filter1d(env, size=int(0.3 * SR))   # english-40: hold the duck about 150 ms either side of speech so soft line tails (a final 's') stay clear of the bed
mix = vo + bed * (1 - 0.5 * env)[:, None] + fx * (1 - 0.3 * env)[:, None]
pk = np.max(np.abs(mix)); mix = mix / pk * db(-3)
os.makedirs(os.path.join(HERE, '..', 'build'), exist_ok=True)
for name, sig in (('mix.wav', mix), ('voice.wav', vo / pk * db(-3))):
    with wave.open(os.path.join(HERE, '..', 'build', name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(sig, -1, 1) * 32767).astype(np.int16).tobytes())
print('ok', N / SR)
