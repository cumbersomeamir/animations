"""30 s soundtrack for english-32 #01 (Mary Anning and the "bezoar stones": coprolites) (accepted voice-forward recipe): Kokoro English narration
(Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: a low glow and a
crackle under the cracked stone from frame 0, her portrait, the stone sinking into the rib cage, hard cut, highlighter strokes on Buckland's page, the
LYME REGIS stamp, a shimmer over the plate, push, the stone appearing in the belly, highlighter strokes on her words, the dive, the crack and split, the
fish-scale rings, "bones", push, the vertebra rings, the smaller ichthyosaur, page turn, the 1829 stamp, highlights, the COPROLITES pill, "fossil dung",
the credit and portrait, page slide, the ring, the arrow, the card and CTA chimes.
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
# hook: a low warm glow and a faint crackle along the stone's crack; her portrait; the stone sinks into the rib cage
at(S, 0.0, B.sweep_noise(2.4, 500, 1600, q=1.2), 0.03); at(S, 0.0, B.bell(B.midi(69), 1.6), 0.03)
for k in range(9): at(S, 0.05 + 0.13 * k + 0.04 * (k % 3), B.click(1800 + 140 * (k % 4), 0.008, 1.0), 0.03)
at(S, Q["portrait"], B.bell(B.midi(81), 1.0), 0.04)
i0, i1 = Q["into"]; at(S, i0, B.sweep_noise(i1 - i0, 1800, 500, q=1.4), 0.05); at(S, i1 - 0.1, B.thump(150, 80, 0.12, 0.25)); at(S, i1, B.bell(B.midi(76), 1.2), 0.05)
# hard cut to Buckland's page: highlighter strokes, the LYME REGIS stamp, a shimmer over the stones
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
marker(Q["lyme"], 0.6); at(S, Q["lymeStamp"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["lymeStamp"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
marker(Q["bezoar"], 0.45); at(S, Q["bezoar"] + 0.1, B.sweep_noise(0.8, 1200, 3200, q=1.6), 0.03)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# her words; the stone in the belly; the leader to "within the ribs"
marker(Q["she"] + 0.2, 0.5); at(S, Q["belly"], B.bell(B.midi(79), 1.2), 0.06); marker(Q["belly"] + 0.05, 0.45); marker(Q["every"], 0.55)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.2, 2000, 300, q=1.2), 0.07); at(S, d1, B.thump(180, 90, 0.15, 0.25))
# broken open: crack, split, fish-scale rings, bones
at(S, Q["crack"], B.click(2600, 0.02, 1.0), 0.16); at(S, Q["crack"] + 0.03, B.click(1700, 0.03, 1.0), 0.12)
s0_, s1_ = Q["split"]; at(S, s0_, B.thump(120, 60, 0.2, 0.4)); at(S, s0_, B.sweep_noise(s1_ - s0_ + 0.2, 600, 2400, q=1.3), 0.06); at(S, s1_, B.bell(B.midi(84), 1.2), 0.05)
for k in range(5): at(S, Q["fish"] + 0.07 * k, B.tink(1.0), 0.03)
at(S, Q["bones"], B.click(1200, 0.03, 1.0), 0.12); at(S, Q["bones"] + 0.02, B.bell(B.midi(72), 0.8), 0.04)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# vertebrae ringed; the smaller ichthyosaur
for k, m in enumerate([76, 79, 83]): at(S, Q["vert"] + 0.12 * k, B.bell(B.midi(m), 0.9), 0.045)
at(S, Q["small"], B.chirp(500, 260, 0.45, 1.0), 0.03); at(S, Q["small"] + 0.4, B.thump(110, 60, 0.12, 0.25))
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# 1829: stamp, highlights, COPROLITES, fossil dung, the credit and her portrait
marker(Q["y1829"], 0.5); at(S, Q["y1829"] + 0.25, B.thump(150, 80, 0.1, 0.35)); at(S, Q["y1829"] + 0.27, B.click(900, 0.04, 1.0), 0.09)
marker(Q["buckland"], 0.45); marker(Q["coprolites"], 0.4); at(S, Q["coprolites"] + 0.15, B.bell(B.midi(79), 1.0), 0.06)
marker(Q["dung"], 0.4); at(S, Q["dung"] + 0.1, B.pluck(B.midi(67), 0.8, 0.3), 0.08)
at(S, Q["credit"], B.sweep_noise(0.35, 1800, 700, q=1.6), 0.04); marker(Q["credit"] + 0.25, 0.6)
for k, m in enumerate([76, 81, 84]): at(S, Q["credit"] + 0.3 + k * 0.1, B.bell(B.midi(m), 1.0), 0.045)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the ring (where), the arrow to the stone (what), the card
at(S, Q["where"], B.bell(B.midi(76), 1.0), 0.05)
at(S, Q["what"], B.sweep_noise(0.4, 800, 2200, q=1.4), 0.04); at(S, Q["what"] + 0.25, B.bell(B.midi(83), 1.0), 0.05)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 4.6), (4.5, [48, 55, 60], 2.6), (7.0, [53, 60, 65], 3.8), (10.5, [45, 52, 57], 3.4), (13.6, [52, 59, 64], 3.0), (16.4, [50, 57, 62], 6.4), (22.7, [53, 60, 65], 4.1), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.7, 74), (2.1, 77), (4.8, 72), (6.5, 76), (8.0, 77), (10.1, 81), (12.0, 76), (13.8, 79), (15.5, 83), (17.4, 74), (19.1, 77), (20.7, 79), (22.3, 81), (23.6, 79), (25.0, 81), (26.2, 77), (27.4, 79)]:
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
