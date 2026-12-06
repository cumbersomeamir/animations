"""30 s soundtrack for english-33 #01 (Margaret Knight's flat-bottomed paper-bag machine and the 1870 claim) (accepted voice-forward recipe): Kokoro
English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions:
a warm paper rustle under the lit bag from frame 0, her portrait, the two name tags landing, the claimant's name highlighted, hard cut, the 1860s
stamp, the envelope seam traced, the bag tipping over and landing, push, the knife cut, the folds (paper creases), the paste, the finished bag rising,
the tube highlight, slide, the pencil note ringed and highlighted, the 1870 stamp, the drawings fanning out, the three pills, page turn, the date
highlight, the PATENTED stamp, her name highlighted and her portrait, slide, the record ringed, the arrow, the card and CTA chimes.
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
# hook: a warm paper rustle under the lit bag from frame 0; her portrait; two name tags land; the claimant's name is highlighted on "his own"
at(S, 0.0, B.sweep_noise(2.2, 600, 2400, q=1.1), 0.025); at(S, 0.0, B.bell(B.midi(69), 1.6), 0.03)
at(S, Q["portrait"], B.bell(B.midi(81), 1.0), 0.04)
for k_ in ("claimed", "knight"): at(S, Q[k_], B.sweep_noise(0.3, 2600, 900, q=1.6), 0.035); at(S, Q[k_] + 0.28, B.thump(170, 90, 0.08, 0.2)); at(S, Q[k_] + 0.3, B.click(1400, 0.02, 1.0), 0.06)
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
marker(Q["his"], 0.5); at(S, Q["his"] + 0.1, B.bell(B.midi(64), 1.0), 0.04)
# hard cut: the 1860s stamp, the envelope seam traced, the bag tips over and lands
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
at(S, Q["e60"] + 0.12, B.thump(150, 80, 0.1, 0.35)); at(S, Q["e60"] + 0.14, B.click(900, 0.04, 1.0), 0.09)
at(S, Q["envelope"], B.sweep_noise(0.6, 1500, 3500, q=1.5), 0.03); at(S, Q["envelope"] + 0.5, B.bell(B.midi(76), 0.9), 0.04)
at(S, Q["tip"], B.sweep_noise(0.42, 700, 2200, q=1.2), 0.05); at(S, Q["tip"] + 0.42, B.thump(120, 60, 0.15, 0.45)); at(S, Q["tip"] + 0.44, B.click(700, 0.05, 1.0), 0.1)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# her machine: knife cut, two folds (paper creases), paste, the finished bag rises, the tube highlight
at(S, Q["cut3"], B.sweep_noise(0.25, 5000, 2500, q=2.0), 0.05); at(S, Q["cut3"] + 0.22, B.click(2600, 0.02, 1.0), 0.14)
for k_ in ("fold", "glue"): at(S, Q[k_], B.sweep_noise(0.22, 1200, 3200, q=1.4), 0.05); at(S, Q[k_] + 0.2, B.click(1800, 0.015, 1.0), 0.1)
at(S, Q["glue"] + 0.15, B.chirp(300, 180, 0.25, 1.0), 0.03)
at(S, Q["flat"], B.sweep_noise(0.45, 600, 2000, q=1.3), 0.04); at(S, Q["flat"] + 0.4, B.thump(140, 70, 0.12, 0.3)); at(S, Q["flat"] + 0.42, B.bell(B.midi(79), 1.2), 0.06)
marker(Q["tube"], 0.55)
s0_, s1_ = T["slide"]; at(S, s0_, B.sweep_noise(s1_ - s0_ + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1_, B.click(2000, 0.03, 1.0), 0.1)
# the proof: the pencil note ringed and highlighted, 1870 stamp; drawings fan out; drawings / models / witnesses
at(S, Q["prove"], B.bell(B.midi(74), 1.0), 0.05); marker(Q["annan"], 0.5); marker(Q["annan"] + 0.5, 0.4)
at(S, Q["annan"] + 0.8, B.thump(150, 80, 0.1, 0.35)); at(S, Q["annan"] + 0.82, B.click(900, 0.04, 1.0), 0.09)
at(S, Q["drawings"], B.sweep_noise(0.5, 900, 3000, q=1.3), 0.05)
for k_, m_ in (("drawings", 76), ("models", 79), ("witnesses", 83)): at(S, Q[k_] + 0.05, B.pluck(B.midi(m_), 0.8, 0.3), 0.07)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# 1871: date highlight, the PATENTED stamp, her name and portrait
marker(Q["y1871"], 0.5)
at(S, Q["won"] + 0.2, B.thump(130, 70, 0.14, 0.5)); at(S, Q["won"] + 0.22, B.click(800, 0.05, 1.0), 0.12)
for k, m in enumerate([76, 81, 84]): at(S, Q["won"] + 0.3 + k * 0.1, B.bell(B.midi(m), 1.0), 0.045)
marker(Q["hers"] + 0.45, 0.5); at(S, Q["hers"] + 0.25, B.bell(B.midi(79), 1.0), 0.05)
s0, s1 = T["slide2"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the record ringed, the arrow to the stamp, the card
at(S, Q["record"], B.bell(B.midi(76), 1.0), 0.05)
at(S, Q["prove6"], B.sweep_noise(0.4, 800, 2200, q=1.4), 0.04); at(S, Q["prove6"] + 0.3, B.bell(B.midi(83), 1.0), 0.05)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [48, 55, 60], 4.5), (4.1, [45, 52, 57], 4.3), (8.2, [53, 60, 65], 4.6), (12.6, [50, 57, 62], 5.9), (18.3, [48, 55, 60, 67], 3.9), (22.0, [53, 60, 65], 4.8), (26.6, [55, 62, 67, 74], 3.4)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.6, 72), (2.2, 76), (4.9, 74), (6.9, 71), (8.7, 77), (10.3, 79), (12.1, 76), (13.5, 74), (15.2, 77), (17.1, 79), (18.9, 81), (20.4, 84), (22.5, 79), (23.9, 77), (25.4, 81), (26.3, 79), (27.5, 76)]:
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
