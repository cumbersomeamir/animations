"""30 s soundtrack for english-29 #01 (the Wright brothers and wing warping) (accepted voice-forward recipe): Kokoro English narration (Meshline
blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: wind from frame 0, the gust
that tips the glider, a rising swell as the wingtips twist and it levels, a light sweep over the portrait, hard cut, the stiff wing's rattle, "?", push,
the press on the box, cardboard creaks as it twists (one corner up, one down), the 1899 stamp, page turn, the box opening into wings, wire tension,
the lift swell, LEVEL, push, the kite flutter, the 1902 photograph and stamp, page slide, the small box and the big glider, the card and CTA chimes.
Wind is band-limited noise, not a recording. Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py.
Loudnorm -15 LUFS / TP -1.5."""
import sys, json, wave, subprocess
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT.parents[2] / "education/pilot-01/audio"))
import build_audio as B
SR, DUR = 48000, 30.0
N = int(SR * DUR)
Q = json.loads((ROOT / "src/cues.json").read_text())
T = Q["T"]
def at(buf, t, x, g=1.0):
    i = int(round(t * SR)); m = min(len(x), N - i)
    if m > 0 and i >= 0: buf[i:i + m] += x[:m] * g
def readwav(p):
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
def writewav(p, x):
    x = np.clip(x, -1, 1); x = x[:, None] if x.ndim == 1 else x
    with wave.open(str(p), "wb") as w:
        w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def env(n, a=0.05, r=0.3):
    t_ = np.arange(n) / SR; d = n / SR; return np.minimum(1, t_ / a) * np.clip((d - t_) / r, 0, 1)
def hiss(dur, lo, hi):
    x = B.bandnoise(dur, lo, hi); return x / (np.abs(x).max() + 1e-9) * env(len(x), 0.08, 0.4)
def blip(f, d=0.06):
    n = int(d * SR); t_ = np.arange(n) / SR; return np.sin(2 * np.pi * f * t_) * np.exp(-t_ * 40)
(ROOT / "build").mkdir(exist_ok=True)
V = np.zeros(N)
for s in json.loads((ROOT / "audio/script.json").read_text())["sentences"]:
    tmp = ROOT / f"build/{s['id']}_48.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ROOT / f"audio/narration/{s['id']}.wav"), "-af", "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=90", "-ar", "48000", "-ac", "1", str(tmp)], check=True)
    x = readwav(tmp); at(V, s["start"], x / (np.abs(x).max() + 1e-9) * 0.85)
t = np.arange(N) / SR
M = np.zeros(N); S = np.zeros(N)
def wind(dur, lo=200, hi=1600, a=0.25):
    x = B.bandnoise(dur, lo, hi); x = x / (np.abs(x).max() + 1e-9); n = len(x); tt = np.arange(n) / SR
    return x * env(n, a, 0.5) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.7 * tt + 1.3))
def creak(dur=0.35, f=140):
    n = int(dur * SR); tt = np.arange(n) / SR; x = np.sign(np.sin(2 * np.pi * (f + 40 * np.sin(2 * np.pi * 9 * tt)) * tt)) * (np.random.default_rng(7).random(n) > 0.55)
    return x * env(n, 0.03, 0.15) * 0.6
# hook: wind; the gust that tips the glider; a rising swell as the tips twist and it levels; a sweep over the portrait
at(S, 0.0, wind(T["cut"] + 0.1), 0.05)
g0, g1 = Q["gust"]; at(S, g0, wind(g1 - g0 + 0.5, 400, 2600, 0.15), 0.09)
l0, l1 = Q["level"]; at(S, Q["twist"], B.chirp(300, 600, l1 - l0, 1.0), 0.035); at(S, l1, B.bell(B.midi(81), 1.2), 0.05)
# the question: hard cut; portrait sweep; the stiff wing rattles; "?"
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
at(S, Q["sweep"], B.sweep_noise(0.7, 1600, 3600, q=1.6), 0.03)
for k in range(8): at(S, Q["stiff"] + k * 0.05, B.click(600 + 40 * (k % 3), 0.02, 1.0), 0.06)
at(S, Q["qmark"], B.bell(B.midi(74), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# the box: the press, cardboard creaks as it twists, the up and down corners, the 1899 stamp
at(S, Q["press"], B.thump(200, 120, 0.1, 0.35))
m0, m1 = Q["move"]; at(S, m0, creak(m1 - m0), 0.03); at(S, m0, B.bandnoise(m1 - m0, 300, 1400) * env(int((m1 - m0) * SR), 0.1, 0.3), 0.015)
at(S, Q["up"], B.chirp(500, 800, 0.25, 1.0), 0.04); at(S, Q["down"], B.chirp(700, 420, 0.25, 1.0), 0.04)
at(S, Q["s99"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["s99"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the wings: the box opens into wings; wire tension; the lift swell; LEVEL
mo0, mo1 = Q["morph"]; at(S, mo0, B.sweep_noise(mo1 - mo0, 600, 2200, q=1.4), 0.04)
for k in range(5): at(S, mo0 + 0.3 + k * 0.25, B.pluck(B.midi(86 + (k % 2) * 3), 0.4, 1.0), 0.03)
at(S, Q["lift"], B.chirp(250, 700, 0.9, 1.0), 0.045); at(S, Q["lift"], wind(1.2, 300, 1800, 0.2), 0.05)
lv0, lv1 = Q["level4"]; at(S, lv1, B.bell(B.midi(79), 1.2), 0.07); at(S, lv1 + 0.1, B.bell(B.midi(84), 1.2), 0.05)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# kite and Kitty Hawk: flutter; the photograph and its stamp
at(S, Q["kite"], wind(1.4, 600, 3000, 0.2), 0.04); [at(S, Q["kite"] + k * 0.18, B.click(1200, 0.015, 1.0), 0.03) for k in range(7)]
at(S, Q["kittyHawk"], B.sweep_noise(0.35, 3000, 1200, q=2.0), 0.05); at(S, Q["kittyHawk"] + 0.3, B.thump(150, 80, 0.1, 0.3)); at(S, Q["kittyHawk"] + 0.32, B.click(900, 0.04, 1.0), 0.08)
at(S, Q["kittyHawk"], wind(1.4, 250, 1400, 0.3), 0.04)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the small box, the big glider, the card
at(S, s1 + 0.1, B.click(1400, 0.02, 1.0), 0.07); at(S, Q["big"], B.chirp(400, 900, 0.5, 1.0), 0.035)
at(S, Q["small"], B.bell(B.midi(76), 0.8), 0.05)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 4.7), (4.6, [46, 53, 58], 2.8), (7.2, [48, 55, 60], 5.6), (12.6, [53, 60, 65], 5.5), (18.0, [55, 62, 69], 3.4), (21.3, [50, 57, 62], 5.4), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.5, 74), (2.4, 77), (5.0, 70), (7.6, 74), (9.4, 77), (11.2, 79), (13.4, 76), (15.2, 79), (16.9, 81), (18.8, 76), (20.5, 81), (22.3, 74), (23.9, 77), (25.5, 81), (27.4, 79)]:
    at(M, x_, B.pluck(B.midi(m), 2.0, 0.3), 0.2)
at(M, T["cta"][1], B.bell(B.midi(88), 1.4), 0.22)
act = np.convolve((np.abs(V) > 0.02).astype(float), np.ones(9600) / 9600, mode="same")
M *= 1 - 0.6 * np.clip(act * 3, 0, 1)
mix = V + M * 0.7 + S
fade = np.minimum(1, t / 0.02) * np.clip((N - np.arange(N)) / (0.5 * SR), 0, 1)
mix = np.stack([mix * fade, mix * fade], 1); mix *= 0.5 / np.abs(mix).max()
writewav(ROOT / "build/mix_raw.wav", mix)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ROOT / "build/mix_raw.wav"), "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ROOT / "build/mix_raw.wav"), "-af", af + ",aresample=48000", "-ac", "2", "-t", "30", str(ROOT / "build/mix.wav")], check=True)
print("mix done", j["input_i"])
