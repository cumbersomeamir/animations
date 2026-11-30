"""30 s soundtrack for english-27 #01 (Benjamin Franklin and the lightning rod) (accepted voice-forward recipe): Kokoro English narration (Meshline blend)
placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: rain and a lightning crack with
thunder at frame 0, a second strike on "burn", a light sweep over the portrait, hard cut, the bolt on "giant", the tabletop spark crackle, the "?" bell,
push, the gold ring on his 1751 plate, the 1752 stamp, whip, rain and the Marly sparks, page turn, the 1753 stamp, the rod drawing up and down with
ticks, the dimension marks, push, the strike, the current running down the rod, the earth rings, SAFE, page slide, rain and the safe paths, the card
and CTA chimes. Thunder is band-limited noise, not a recording.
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
def thunder(dur, amp=1.0):
    x = B.bandnoise(dur, 30, 180); x = x / (np.abs(x).max() + 1e-9); n = len(x); tt = np.arange(n) / SR
    e = np.minimum(1, tt / 0.04) * np.exp(-tt / (dur * 0.35)) * (0.7 + 0.3 * np.sin(2 * np.pi * 3.1 * tt)); return x * e * amp
def crack(): return B.sweep_noise(0.25, 6000, 1500, q=1.0) * 1.0
def rainbed(t0, t1, g):
    d = t1 - t0; x = B.bandnoise(d, 2500, 9000); x = x / (np.abs(x).max() + 1e-9) * env(len(x), 0.3, 0.4); at(S, t0, x, g)
# hook: rain; a crack and thunder at frame 0; a second strike on "burn"; a light sweep over the portrait
rainbed(0.0, T["cut"], 0.035)
at(S, 0.0, crack(), 0.12); at(S, 0.08, thunder(2.6), 0.32)
at(S, Q["restrike"], crack(), 0.1); at(S, Q["restrike"] + 0.1, thunder(2.0), 0.25)
at(S, Q["sweep"], B.sweep_noise(0.7, 1600, 3600, q=1.6), 0.03)
# the question: hard cut; the bolt on "giant"; the tabletop spark crackles; "?"
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], thunder(1.4), 0.2)
rainbed(T["cut"], T["push"][0], 0.02)
at(S, Q["giant"], crack(), 0.1); at(S, Q["giant"] + 0.05, thunder(1.6), 0.22)
for k in range(10): at(S, Q["spark"] + k * 0.05, B.click(4200 - 150 * (k % 4), 0.008, 1.0), 0.08)
at(S, Q["qm"], B.bell(B.midi(74), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# his 1751 plate: the gold ring, the 1752 stamp; whip to Marly: rain, sparks
at(S, Q["ring"], B.chirp(600, 1000, 0.4, 1.0), 0.03); at(S, Q["ring"] + 0.35, B.bell(B.midi(81), 1.0), 0.04)
at(S, Q["y52"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["y52"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
w0, w1 = T["whip"]; at(S, w0 - 0.05, B.sweep_noise(0.35, 800, 5200, q=1.1), 0.08)
rainbed(w1, T["turn"][0] + 0.2, 0.03); at(S, w1, thunder(2.2), 0.18)
for k in range(16): at(S, Q["sparks52"] + k * 0.07 + 0.02 * np.sin(k), B.click(3800 + 300 * (k % 3), 0.01, 1.0), 0.09)
at(S, Q["sparks52"] + 0.2, B.bell(B.midi(86), 0.8), 0.04)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the 1753 instructions: stamp; the rod draws up (ticks), the dimension marks; down into the ground
at(S, Q["printed"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["printed"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
for k in range(6): at(S, Q["pointed"] - 0.3 + k * 0.1, B.click(1500 + 120 * k, 0.015, 1.0), 0.05)
at(S, Q["pointed"], B.bell(B.midi(84), 0.8), 0.04); at(S, Q["above"] + 0.15, B.click(2000, 0.03, 1.0), 0.08)
at(S, Q["down"], B.chirp(700, 300, 0.6, 1.0), 0.03); at(S, Q["moist"] + 0.05, B.click(1800, 0.03, 1.0), 0.08)
q0 = T["push2"][0]; at(S, q0, B.sweep_noise(0.35, 2400, 900, q=1.6), 0.06)
# the strike: crack, current down the rod, rings in the earth, SAFE
rainbed(T["push2"][1], T["slide"][0] + 0.2, 0.035)
at(S, Q["hit"], crack(), 0.16); at(S, Q["hit"] + 0.06, thunder(2.8), 0.34)
f0, f1 = Q["flow"]; at(S, f0, B.chirp(1200, 300, f1 - f0, 1.0), 0.04)
e0, e1 = Q["earth"]; at(S, e0, B.thump(90, 45, 0.5, 0.5)); at(S, e0, B.sweep_noise(e1 - e0, 900, 200, q=1.2), 0.04)
at(S, Q["safe"], B.bell(B.midi(79), 1.2), 0.08); at(S, Q["safe"] + 0.1, B.bell(B.midi(84), 1.2), 0.06)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: soft rain, the safe paths fill (water and spark), the card
rainbed(T["slide"][1], T["cta"][0], 0.015); at(S, Q["stop"], thunder(1.4), 0.12)
at(S, Q["path"], B.sweep_noise(0.9, 700, 2400, q=1.6), 0.04); at(S, Q["path"] + 0.55, crack(), 0.05)
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 4.2), (4.1, [46, 53, 58], 2.6), (6.5, [48, 55, 60], 4.2), (10.6, [53, 60, 65], 3.3), (13.8, [52, 59, 64], 4.9), (18.6, [55, 62, 69], 3.5), (22.0, [50, 57, 62], 4.8), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.6, 74), (2.6, 77), (4.6, 70), (6.9, 74), (8.8, 77), (11.0, 79), (12.9, 76), (14.4, 79), (16.3, 81), (18.2, 76), (20.4, 81), (22.6, 74), (24.1, 77), (25.7, 81), (27.4, 79)]:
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
