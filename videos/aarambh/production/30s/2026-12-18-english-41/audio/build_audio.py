"""30 s soundtrack for english-41 #01 (Ellen Swallow Richards and the salt map of Massachusetts water) (accepted voice-forward recipe):
Kokoro English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to
on-screen actions: a quiet glassy room tone under the glass of clear water from frame 0, the lens (a soft glint), salt appearing (tiny
tinks), the drop falling into the glass and the ripple that opens onto her portrait, "1887" and "MASSACHUSETTS", the light sweep, slide to
the water laboratory, the ring on the sample jugs and the counter ticking to 20,000, the tide wash, wind and surf under the sea-salt
diagram, the map unfolding (paper), highlighter strokes and rings on the 1890 map, the dive, the gauge filling (a rising bubbly tone), the
excess turning red, the SEWAGE stamp, page turn, the FIRST IN THE NATION stamp, the lesson page dropping in, one drop rising and its
ring, CTA chimes. Times come from the renderer (src/cues.json). Audio starts at frame 0 (first-frame rule). Helpers from this app's
education/pilot-01/audio/build_audio.py. Loudnorm -15 LUFS / TP -2.0 on the WAV (AAC overshoot then stays within -1.5 dBTP)."""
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
def tick(f, d=0.012):
    n = int(d * SR); t_ = np.arange(n) / SR; return np.sin(2 * np.pi * f * t_) * np.exp(-t_ * 380) + B.bandnoise(d, 2500, 7000)[:n] * np.exp(-t_ * 500) * 0.6
(ROOT / "build").mkdir(exist_ok=True)
V = np.zeros(N)
for s in json.loads((ROOT / "audio/script.json").read_text())["sentences"]:
    tmp = ROOT / f"build/{s['id']}_48.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ROOT / f"audio/narration/{s['id']}.wav"), "-af", "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=90", "-ar", "48000", "-ac", "1", str(tmp)], check=True)
    x = readwav(tmp); at(V, s["start"], x / (np.abs(x).max() + 1e-9) * 0.85)
t = np.arange(N) / SR
M = np.zeros(N); S = np.zeros(N)
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
def land(t0, g=1.0): at(S, t0, B.sweep_noise(0.3, 2600, 900, q=1.6), 0.035 * g); at(S, t0 + 0.28, B.thump(170, 90, 0.08, 0.2)); at(S, t0 + 0.3, B.click(1400, 0.02, 1.0), 0.06 * g)
def swoosh(a, b, lo=2500, hi=1200, g=0.06): at(S, a, B.sweep_noise(b - a + 0.1, lo, hi, q=2.5), g); at(S, b, B.click(2000, 0.03, 1.0), 0.1)
def plink(t0, g=0.03): at(S, t0, blip(1250, 0.09), g); at(S, t0 + 0.012, blip(1900, 0.05), g * 0.4)
def shimmer(t0, d, g=0.012, seed=39):  # glassy sparkle bed (random high tinks, no loop)
    rng = np.random.default_rng(seed)
    for x in np.sort(rng.uniform(t0, t0 + d, int(d * 7))): at(S, x, blip(rng.uniform(2600, 4200), 0.07), g * rng.uniform(0.5, 1.2))
def hum(t0, d, f=110, g=0.012): n = int(d * SR); t_ = np.arange(n) / SR; at(S, t0, (np.sin(2 * np.pi * f * t_) + 0.4 * np.sin(4 * np.pi * f * t_)) * env(n, 0.3, 0.5), g)
def drip(t0, g=0.05): n = int(0.12 * SR); t_ = np.arange(n) / SR; at(S, t0, np.sin(2 * np.pi * (900 + 1400 * t_ / 0.12) * t_) * np.exp(-t_ * 45), g)
def paper(t0, d, g=0.05): at(S, t0, hiss(d, 1200, 5000), g); at(S, t0 + d * 0.6, B.click(900, 0.03, 1.0), g * 0.8)
def swell(t0, d, f, g): n = int(d * SR); t_ = np.arange(n) / SR; at(S, t0, np.sin(2 * np.pi * f * t_) * env(n, d * 0.4, d * 0.5), g)
def wind(t0, d, g): at(S, t0, B.sweep_noise(d, 300, 900, q=0.8) * env(int(d * SR), d * 0.3, d * 0.4)[:int(d * SR)], g)
Q_ = Q
# hook (frame 0 = a glass of clear water): a quiet glassy tone, a soft bell; the lens glints; salt shows (tiny tinks); the drop falls
at(S, 0.0, hiss(T["ripple"][0] + 0.3, 300, 1100), 0.010); at(S, 0.0, B.bell(B.midi(79), 1.8), 0.028); swell(0.2, 2.0, 523, 0.006)
at(S, Q_["measure"], B.chirp(1800, 2600, 0.25, 1.0), 0.012)
shimmer(Q_["salt"], 0.7, 0.012, 41)
drip(T["ripple"][0] - 0.02, 0.06); r0, r1 = T["ripple"]; at(S, r0, B.sweep_noise(r1 - r0 + 0.3, 600, 2200, q=1.3), 0.04); swell(r0, 0.8, 392, 0.02)
# her portrait: 1887, light sweep, MASSACHUSETTS
at(S, Q_["year"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q_["year"] + 0.04, B.pluck(B.midi(72), 0.8, 0.3), 0.045)
at(S, Q_["name"], B.sweep_noise(1.0, 1500, 3500, q=1.5), 0.015)
at(S, Q_["mass"], B.click(1600, 0.03, 1.0), 0.05); at(S, Q_["mass"] + 0.04, B.pluck(B.midi(76), 0.8, 0.3), 0.045)
swoosh(*T["slide"])
# the water laboratory: glass clinks near the jugs, the ring, the counter ticking to 20,000 (decelerating ticks), a ding
rng = np.random.default_rng(41)
for x in np.sort(rng.uniform(T["slide"][1], Q_["over"], 4)): at(S, x, blip(rng.uniform(2400, 3400), 0.05), 0.012)
cnt = [Q_["over"] + (Q_["samples"] + 0.15 - Q_["over"]) * (1 - (1 - k / 18) ** 0.5) for k in range(18)]
for x in cnt: at(S, x, tick(1500, 0.012), 0.03)
at(S, Q_["samples"] + 0.16, B.bell(B.midi(84), 0.8), 0.035)
# tide wash; wind and surf under the sea-salt diagram; the fading bar
w0, w1 = T["tide"]; at(S, w0, B.sweep_noise(w1 - w0 + 0.5, 500, 1800, q=1.0), 0.08); at(S, w1 - 0.05, hiss(0.6, 300, 1200), 0.04)
wind(w1, T["unfold"][0] - w1, 0.016); at(S, w1, hiss(T["unfold"][0] - w1, 150, 700), 0.012)
at(S, Q_["fading"], B.chirp(900, 450, 0.7, 1.0), 0.012)
# the 1890 map unfolds (paper); title highlighted; rings on 2.16 and .10; the pan
u0, u1 = T["unfold"]; paper(u0, u1 - u0 + 0.1, 0.06)
marker(Q_["mapped"], 0.4); marker(Q_["natural"] + 0.3, 0.3); at(S, Q_["natural"] + 0.32, B.pluck(B.midi(81), 0.6, 0.3), 0.03)
at(S, Q_["line"], B.sweep_noise(0.9, 1600, 800, q=1.4), 0.025); marker(Q_["line"] + 0.6, 0.3); at(S, Q_["line"] + 0.62, B.pluck(B.midi(69), 0.6, 0.3), 0.03)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.15, 600, 3500, q=1.3), 0.07)
# the gauge fills to normal, then past it (rising bubbly tone); the excess turns red; SEWAGE stamp
at(S, Q_["saltier"], B.chirp(300, 700, 0.7, 1.0), 0.02)
for x in np.arange(Q_["saltier"], Q_["saltier"] + 0.7, 0.07): at(S, x, blip(rng.uniform(700, 1300), 0.04), 0.012)
at(S, Q_["normal"], B.chirp(500, 380, 0.35, 1.0), 0.015)
at(S, Q_["sewer"], B.thump(110, 60, 0.12, 0.3), 1.0); at(S, Q_["sewer"] + 0.01, B.click(900, 0.04, 1.0), 0.08)
p0, p1 = T["turn"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 900, 3800, q=1.3), 0.09)
# FIRST IN THE NATION stamp, a bright bell
at(S, Q_["first"], B.thump(130, 70, 0.1, 0.25), 0.9); at(S, Q_["first"] + 0.02, B.click(1200, 0.04, 1.0), 0.07); at(S, Q_["first"] + 0.15, B.bell(B.midi(84), 1.1), 0.035)
# the lesson page drops in; one drop rises (a rising pluck) and is ringed
q0, q1 = T["drop"]; at(S, q0, B.sweep_noise(q1 - q0, 1200, 600, q=1.5), 0.05); at(S, q1 - 0.02, B.thump(140, 80, 0.06, 0.18), 0.9)
at(S, Q_["problems"], B.chirp(500, 1000, 0.4, 1.0), 0.016); drip(Q_["problems"] + 0.02, 0.03)
at(S, Q_["standout"], B.chirp(700, 1400, 0.35, 1.0), 0.012); at(S, Q_["standout"] + 0.2, B.bell(B.midi(81), 1.1), 0.04)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads at the scene starts plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [52, 59, 64], 3.7), (3.5, [48, 55, 60, 64], 4.9), (8.2, [45, 52, 57, 60], 3.5), (11.55, [50, 57, 62, 66], 3.5), (14.9, [47, 54, 59, 62], 3.1),
                    (17.85, [45, 52, 57, 60], 3.1), (20.85, [48, 55, 60, 67], 2.95), (23.65, [53, 60, 65, 69], 3.45), (27.05, [50, 57, 62, 69], 2.95)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(1.1, 76), (2.7, 71), (4.5, 72), (6.4, 76), (8.6, 69), (10.2, 72), (12.1, 74), (13.8, 78), (15.6, 71), (17.0, 74), (18.6, 69), (20.1, 72), (21.6, 79), (23.0, 76), (24.6, 77), (25.9, 81), (27.8, 81)]:
    at(M, x_, B.pluck(B.midi(m), 2.0, 0.3), 0.2)
at(M, T["cta"][1], B.bell(B.midi(86), 1.4), 0.22)
act = np.convolve((np.abs(V) > 0.02).astype(float), np.ones(9600) / 9600, mode="same")
M *= 1 - 0.6 * np.clip(act * 3, 0, 1)
mix = V + M * 0.7 + S
fade = np.minimum(1, t / 0.02) * np.clip((N - np.arange(N)) / (0.5 * SR), 0, 1)
mix = np.stack([mix * fade, mix * fade], 1); mix *= 0.5 / np.abs(mix).max()
writewav(ROOT / "build/mix_raw.wav", mix)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ROOT / "build/mix_raw.wav"), "-af", "loudnorm=I=-15:TP=-2.0:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = f"loudnorm=I=-15:TP=-2.0:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ROOT / "build/mix_raw.wav"), "-af", af + ",aresample=48000", "-ac", "2", "-t", "30", str(ROOT / "build/mix.wav")], check=True)
print("mix done", j["input_i"])
