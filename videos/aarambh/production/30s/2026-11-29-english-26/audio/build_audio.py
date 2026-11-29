"""30 s soundtrack for english-26 #01 (Wilhelm Röntgen and the rays that passed through) (accepted voice-forward recipe): Kokoro English narration
(Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: a faint
induction-coil buzz under the hook, a light sweep over the portrait, the green glow swelling on "glow", hard cut, the lab lights dimming, the coil
crackling, the black card sliding over the tube, the "?" bell, push, the clipping and its highlighter strokes, each test object sliding in (paper rustle,
book thud, wood knock, lead clunk, a hand whoosh), the screen dimming or keeping its glow, page turn, the plate's exposure flash, the 1895 stamp, the
light sweep over the bones, the ring circle, push, the X and X-RAYS, the Nobel bell and stamp, page slide, the "!" ping, the notebook rows ticking in
one at a time, the tick, the card and CTA chimes.
Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py. Loudnorm -15 LUFS / TP -1.5."""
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
def buzz(dur, f=100):
    n = int(dur * SR); tt = np.arange(n) / SR; x = np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + 0.5 * np.sin(2 * np.pi * 2 * f * tt); return x * env(n, 0.05, 0.2)
# hook: a faint induction-coil buzz; a light sweep over the portrait; the green glow swells on "glow"
at(S, 0.0, buzz(T["cut"], 100), 0.006)
at(S, Q["sweep"], B.sweep_noise(0.7, 1600, 3600, q=1.6), 0.03)
at(S, Q["glow"], B.sweep_noise(0.6, 600, 2400, q=1.4), 0.05); at(S, Q["glow"] + 0.05, B.bell(B.midi(81), 1.2), 0.05)
# the darkened lab: hard cut, lights dim, the coil crackles, the black card slides over the tube, "?"
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
l0, l1 = Q["labDim"]; at(S, l0 + 0.05, B.chirp(500, 220, l1 - l0, 1.0), 0.03)
for k in range(16): at(S, T["cut"] + 0.2 + k * 0.19 + 0.05 * np.sin(k * 2.3), B.click(3500 + 400 * (k % 3), 0.01, 1.0), 0.03)
at(S, T["cut"] + 0.1, buzz(T["push"][0] - T["cut"] - 0.1, 100), 0.01)
at(S, Q["wrap"], B.sweep_noise(0.5, 1800, 700, q=1.5), 0.06); at(S, Q["wrap"] + 0.45, B.thump(220, 120, 0.08, 0.25))
at(S, Q["qmark"], B.bell(B.midi(74), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# the test rig: the clipping and its highlighter strokes; each object slides in; the screen keeps glowing or goes dark
at(S, Q["clipIn"], B.sweep_noise(0.3, 3000, 1400, q=2.0), 0.04)
for a_, b_ in (Q["hlPaper"], Q["hlBook"]): at(S, a_, B.bandnoise(b_ - a_, 1500, 5000) * env(int((b_ - a_) * SR), 0.05, 0.2), 0.03)
o = Q["objs"]
at(S, o["paper"], B.bandnoise(0.3, 2500, 7000) * env(int(0.3 * SR), 0.02, 0.2), 0.05)
at(S, o["book"] + 0.28, B.thump(160, 90, 0.14, 0.45)); at(S, o["book"], B.sweep_noise(0.3, 1200, 600, q=1.5), 0.03)
at(S, o["wood"] + 0.28, B.click(700, 0.05, 1.0), 0.12); at(S, o["wood"] + 0.3, B.thump(300, 180, 0.06, 0.25))
at(S, o["lead"] + 0.28, B.thump(110, 60, 0.2, 0.6)); at(S, o["lead"] + 0.3, B.click(1200, 0.04, 1.0), 0.1); at(S, o["lead"] + 0.3, B.chirp(420, 260, 0.4, 1.0), 0.03)
at(S, o["hand"], B.sweep_noise(0.45, 900, 2600, q=1.2), 0.05); at(S, o["hand"] + 0.35, B.bell(B.midi(79), 1.0), 0.04)
for k in range(12): at(S, Q["clipIn"] + 0.1 + k * 0.37 + 0.06 * np.sin(k), B.click(3800, 0.008, 1.0), 0.02)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the photographic plate: exposure flash, developing, the 1895 stamp, a sweep over the bones, the ring
d0, d1 = Q["dev"]; at(S, d0 - 0.1, B.click(2500, 0.03, 1.0), 0.12); at(S, d0, B.sweep_noise(d1 - d0, 400, 1800, q=1.5), 0.04)
at(S, Q["st95"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["st95"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
b0, b1 = Q["bone"]; at(S, b0, B.sweep_noise(b1 - b0, 1600, 4200, q=2.0), 0.04)
at(S, Q["ring"], B.chirp(600, 1100, 0.35, 1.0), 0.03); at(S, Q["ring"] + 0.3, B.bell(B.midi(84), 1.0), 0.06)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# X-rays; the first Nobel Prize in Physics
at(S, Q["xname"], B.thump(120, 60, 0.25, 0.4)); at(S, Q["xname"] + 0.02, B.sweep_noise(0.45, 3500, 800, q=1.4), 0.05); at(S, Q["xname"] + 0.3, B.click(2000, 0.03, 1.0), 0.08)
at(S, Q["nobel"], B.bell(B.midi(86), 1.4), 0.1); at(S, Q["nobel"] + 0.3, B.thump(150, 80, 0.1, 0.3)); at(S, Q["nobel"] + 0.32, B.click(900, 0.04, 1.0), 0.08)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the "!" ping, the notebook rows ticking in one at a time, the tick, the card
at(S, Q["surp"], B.bell(B.midi(88), 0.8), 0.06); at(S, Q["surp"], B.click(2600, 0.02, 1.0), 0.06)
for k, r in enumerate(Q["rows"]): at(S, r + 0.05, B.click(1300 + 160 * k, 0.025, 1.0), 0.09); at(S, r + 0.07, B.bell(B.midi(76 + 2 * k), 0.5), 0.02)
for k, m in enumerate([76, 79, 84]): at(S, Q["ok"] + k * 0.1, B.bell(B.midi(m), 1.0), 0.07)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 3.6), (3.4, [46, 53, 58], 3.4), (6.7, [48, 55, 60], 6.5), (13.0, [53, 60, 65], 4.2), (17.0, [55, 62, 69], 4.6), (21.4, [50, 57, 62], 5.3), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.4, 74), (2.3, 77), (4.4, 70), (6.0, 74), (8.2, 77), (10.1, 79), (12.0, 76), (14.0, 79), (15.9, 81), (18.4, 76), (20.4, 81), (22.5, 74), (24.0, 77), (25.6, 81), (27.4, 79)]:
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
