"""30 s soundtrack for english-30 #01 (William Harvey and the one-way valves) (accepted voice-forward recipe): Kokoro English narration (Meshline
blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: a soft heartbeat from frame 0,
the finger press, a flow swish toward the heart, the empty-stretch bracket, hard cut, the bead stopping at the valve, "?", push, the 1628 stamp, the valve
rings, the dive, the flaps opening, the flaps clicking shut, the heart, page turn, counter ticks to 1,000+, the jar filling and overflowing, MORE, push,
the circulation loop, A CIRCLE, page slide, the tick, the book, the card and CTA chimes. Heartbeats are synthesized thumps, not recordings.
Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py. Loudnorm -15 LUFS / TP -2.0 on the WAV (AAC overshoot then stays within -1.5 dBTP)."""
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
def lubdub(t0, g):
    at(S, t0, B.thump(70, 40, 0.12, 0.6), g * 0.55); at(S, t0 + 0.18, B.thump(60, 35, 0.1, 0.5), g * 0.4)
# hook: a soft heartbeat; the press; a flow swish toward the heart; the empty-stretch bracket
for k in range(5): lubdub(0.0 + k * 0.9, 0.5)
at(S, Q["press"], B.thump(260, 160, 0.08, 0.3)); at(S, Q["press"], B.click(1500, 0.02, 1.0), 0.05)
f0, f1 = Q["flow"]; at(S, f0, B.sweep_noise(f1 - f0, 1800, 500, q=1.4), 0.04)
at(S, Q["empty"], B.bell(B.midi(81), 1.0), 0.06)
# the question: hard cut; the bead pushes back and is stopped; "?"
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
at(S, Q["back"], B.chirp(300, 200, 0.3, 1.0), 0.04); at(S, Q["back"] + 0.28, B.click(900, 0.03, 1.0), 0.12)
at(S, Q["qmark"], B.bell(B.midi(74), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# the 1628 figures: stamp; the valve rings
at(S, Q["st28"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["st28"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
for k in range(4): at(S, Q["valves"] + k * 0.12, B.bell(B.midi(79 + 2 * k), 0.5), 0.03)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.2, 2000, 300, q=1.2), 0.07); at(S, d1, B.thump(180, 90, 0.15, 0.25))
# the valve: flow upward, the flaps click shut against backflow, the heart
at(S, Q["open"], B.sweep_noise(1.0, 600, 1800, q=1.2), 0.04)
at(S, Q["shut"], B.click(1200, 0.03, 1.0), 0.16); at(S, Q["shut"] + 0.01, B.thump(200, 120, 0.06, 0.3))
lubdub(Q["heart"], 0.6); at(S, Q["heart"] + 0.05, B.bell(B.midi(84), 1.0), 0.04)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the math: heartbeats; counter ticks; the jar fills; MORE
for k in range(6): lubdub(T["turn"][1] + 0.1 + k * 0.78, 0.35)
c0, c1 = Q["count"]
for k in range(22): at(S, c0 + (c1 - c0) * k / 22, B.click(2200 + 40 * k, 0.01, 1.0), 0.04)
at(S, c0, B.bandnoise(c1 - c0 + 1.4, 150, 900) * env(int((c1 - c0 + 1.4) * SR), 0.2, 0.4), 0.02)
at(S, Q["over"] + 0.6, B.thump(120, 60, 0.2, 0.45)); at(S, Q["over"] + 0.62, blip(300, 0.2), 0.06)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# the circle: a looping whoosh; A CIRCLE
at(S, T["push2"][1], B.sweep_noise(2.6, 400, 1600, q=1.2), 0.035); lubdub(T["push2"][1] + 0.2, 0.4); lubdub(T["push2"][1] + 1.1, 0.4)
at(S, Q["circle"], B.bell(B.midi(79), 1.2), 0.07); at(S, Q["circle"] + 0.1, B.bell(B.midi(84), 1.2), 0.05)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the test tick, the book, the card
for k, m in enumerate([76, 79, 84]): at(S, Q["trust"] + 0.2 + k * 0.1, B.bell(B.midi(m), 1.0), 0.06)
at(S, Q["written"], B.thump(160, 90, 0.1, 0.3)); at(S, Q["written"] + 0.05, B.sweep_noise(0.3, 2000, 900, q=2.0), 0.03)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 4.7), (4.6, [46, 53, 58], 2.0), (6.3, [48, 55, 60], 4.8), (11.1, [53, 60, 65], 5.7), (16.7, [55, 62, 69], 3.2), (19.9, [50, 57, 62], 6.8), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.5, 74), (2.4, 77), (4.9, 70), (6.8, 74), (8.6, 77), (10.3, 79), (12.0, 76), (13.7, 79), (15.4, 81), (17.3, 76), (19.0, 81), (20.8, 74), (22.4, 77), (24.0, 81), (25.6, 79), (27.4, 79)]:
    at(M, x_, B.pluck(B.midi(m), 2.0, 0.3), 0.2)
at(M, T["cta"][1], B.bell(B.midi(88), 1.4), 0.22)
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
