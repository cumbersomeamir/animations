"""30 s soundtrack for english-31 #01 (Janaki Ammal and the sugarcane x maize hybrid) (accepted voice-forward recipe): Kokoro English narration
(Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: a warm shimmer
from frame 0 (the glowing cut cane), the cell opening, counter ticks to 80, hard cut, the cross, "?", push, the 1938 stamp, pollen sparkles, the seedling
sprouting, the dive into its cell, chromosome groups popping in (cane, maize, extras), the 52 chime, page turn, the halves from each parent, the
TRUE HYBRID stamp, push, the dividing cell stretching, the lagging chromosome, "held back", page slide, outside / inside, the card and CTA chimes.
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
# hook: a warm shimmer under the glowing face; the cell opens; counter ticks to 80
at(S, 0.0, B.sweep_noise(3.0, 900, 2600, q=1.2), 0.025); at(S, 0.0, B.bell(B.midi(81), 1.6), 0.035)
at(S, Q["openCell"], B.sweep_noise(0.6, 600, 2000, q=1.4), 0.05); at(S, Q["openCell"] + 0.35, B.bell(B.midi(86), 1.2), 0.05)
c0, c1 = Q["countHook"]
for k in range(24): at(S, c0 + (c1 - c0) * k / 24, B.click(2000 + 50 * k, 0.01, 1.0), 0.035)
at(S, c1, B.bell(B.midi(88), 1.0), 0.05)
# the question: hard cut; the cross; "?"
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
at(S, Q["cross"], B.thump(170, 90, 0.12, 0.3)); at(S, Q["cross"] + 0.02, B.bell(B.midi(72), 1.0), 0.05)
at(S, Q["qmark"], B.bell(B.midi(76), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# 1938: stamp; pollen drifting onto the cane flower; one seedling sprouts
at(S, Q["st38"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["st38"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
l0, l1 = Q["pollen"]
for k in range(7): at(S, l0 + (l1 - l0) * k / 7, B.tink(1.0), 0.02)
at(S, Q["seed"], B.chirp(300, 900, 0.6, 1.0), 0.03); at(S, Q["seed"] + 0.5, B.bell(B.midi(79), 1.2), 0.05)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.2, 2000, 300, q=1.2), 0.07); at(S, d1, B.thump(180, 90, 0.15, 0.25))
# the hybrid cell: groups pop in; the sum chimes
for k in range(10): at(S, Q["g40"] + k * 0.05, B.click(1400 + 30 * k, 0.012, 1.0), 0.05)
for k in range(5): at(S, Q["g10"] + k * 0.03, B.click(2600, 0.012, 1.0), 0.06)
at(S, Q["g10"], B.bell(B.midi(79), 0.8), 0.04)
for k in range(2): at(S, Q["g2"] + k * 0.08, B.click(3400, 0.015, 1.0), 0.07)
at(S, Q["sum"], B.bell(B.midi(84), 1.2), 0.06)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# both parents: two halves arrive; TRUE HYBRID
at(S, Q["parent1"], B.sweep_noise(0.4, 1800, 700, q=1.6), 0.05); at(S, Q["parent2"], B.sweep_noise(0.4, 1900, 800, q=1.6), 0.05)
at(S, Q["hybrid"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["hybrid"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
for k, m in enumerate([76, 81, 84]): at(S, Q["hybrid"] + 0.2 + k * 0.1, B.bell(B.midi(m), 1.0), 0.05)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# later: the cell stretches and divides; the lagging chromosome; held back
s0_, s1_ = Q["split"]; at(S, s0_, B.chirp(220, 330, s1_ - s0_, 1.0), 0.02)
at(S, Q["uneven"], B.bell(B.midi(70), 1.0), 0.05); at(S, Q["uneven"] + 0.04, B.bell(B.midi(71), 1.0), 0.035)
at(S, Q["held"], B.chirp(600, 250, 0.45, 1.0), 0.04); at(S, Q["held"] + 0.4, B.thump(110, 60, 0.15, 0.3))
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: outside, inside (the lens), the card
at(S, Q["outside"], B.bell(B.midi(76), 1.0), 0.05)
at(S, Q["inside"], B.sweep_noise(0.4, 800, 2200, q=1.4), 0.04); at(S, Q["inside"] + 0.2, B.bell(B.midi(83), 1.0), 0.05)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [52, 59, 64], 4.4), (4.2, [48, 55, 60], 1.9), (6.0, [50, 57, 62], 4.2), (10.0, [53, 60, 65], 4.5), (14.4, [55, 62, 67], 3.2), (17.5, [52, 59, 64], 5.3), (22.7, [53, 60, 65], 4.1), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.6, 76), (2.3, 79), (4.7, 72), (6.6, 76), (8.2, 79), (10.5, 81), (12.2, 77), (13.9, 81), (15.6, 83), (17.9, 76), (19.6, 79), (21.2, 74), (23.1, 79), (24.7, 81), (26.0, 79), (27.4, 79)]:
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
