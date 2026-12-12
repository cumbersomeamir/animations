"""30 s soundtrack for english-36 #01 (Laszlo Biro and the rotating ball that made his pen practical) (accepted voice-forward recipe): Kokoro
English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen
actions: a soft paper-and-bell bed under the cover from frame 0, the ball writing (a light scratch), a glint on "tiny ball", push, the patent
clipping landing and "Journalist," highlighted, the camera onto the newspaper, the finger swipe and the wet ink smearing, "DRIES FAST", slide,
the ink drop falling and landing on the nib, "TOO THICK", the blob straining at the slit, page turn, "Application Date: June 15, 1938."
highlighted, the camera onto his Fig. 2 ball, its spin, the dive into the cut-away, the ball rolling (a soft hiss) and laying ink on the paper,
the seal (a low chime, air kept out), "will not become dry" highlighted, slide, a sweep over the 1945 ad, "Seca en el acto" highlighted,
the REDESIGN THE TOOL stamp, CTA chimes.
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
# hook: a soft paper rustle and bell under the cover from frame 0; the ball writes on (light scratch); a glint on "tiny ball"
at(S, 0.0, B.sweep_noise(1.6, 1800, 4200, q=1.4), 0.018); at(S, 0.0, B.bell(B.midi(69), 1.6), 0.03); at(S, 0.02, B.tink(1.0), 0.015)
w0, w1 = Q["write"], T["push"][1]
for k in range(int((w1 - w0) / 0.09)): at(S, w0 + 0.09 * k + 0.015 * (k % 3), hiss(0.08, 3000, 7500), 0.012)
at(S, Q["tinyBall"], B.tink(1.2), 0.05); at(S, Q["tinyBall"] + 0.02, B.bell(B.midi(84), 1.0), 0.03)
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
def land(t0, g=1.0): at(S, t0, B.sweep_noise(0.3, 2600, 900, q=1.6), 0.035 * g); at(S, t0 + 0.28, B.thump(170, 90, 0.08, 0.2)); at(S, t0 + 0.3, B.click(1400, 0.02, 1.0), 0.06 * g)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# his patent clipping, "Journalist," highlighted; the camera onto the newspaper; finger swipe, the wet ink smears; "DRIES FAST"
land(p1 - 0.1, 0.7); marker(Q["journalist"] + 0.15, 0.45)
at(S, Q["newspaper"], B.sweep_noise(0.65, 700, 2000, q=1.3), 0.04)
at(S, Q["dry"] - 0.1, B.sweep_noise(Q["smudge"] + 0.5 - Q["dry"], 900, 2600, q=1.1), 0.035)
at(S, Q["smudge"] - 0.1, hiss(0.7, 500, 1600), 0.03)
at(S, Q["dry"] + 0.4, B.pluck(B.midi(79), 0.8, 0.3), 0.06)
s0_, s1_ = T["slide"]; at(S, s0_, B.sweep_noise(s1_ - s0_ + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1_, B.click(2000, 0.03, 1.0), 0.1)
# the ink drop falls and lands on the nib (soft, heavy); "TOO THICK"; the blob strains at the slit and stops
at(S, Q["drop"], B.sweep_noise(0.42, 1400, 500, q=1.8), 0.03); at(S, Q["drop"] + 0.42, B.thump(120, 60, 0.12, 0.3)); at(S, Q["drop"] + 0.44, hiss(0.15, 300, 900), 0.04)
at(S, Q["thick"] + 0.05, B.pluck(B.midi(67), 0.8, 0.3), 0.06)
at(S, Q["flow"], B.sweep_noise(0.5, 300, 900, q=1.5), 0.03); at(S, Q["flow"] + 0.55, B.thump(90, 55, 0.1, 0.25))
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# his 1938 patent: date highlighted (camera in); camera down and in to the Fig. 2 ball (ring); the ball turns (gold, spin ticks)
land(u1 + 0.05, 0.7); at(S, Q["date"] + 0.05, B.sweep_noise(0.55, 800, 2400, q=1.3), 0.035); marker(Q["date"], 0.45); at(S, Q["date"] + 0.5, B.bell(B.midi(76), 1.1), 0.05)
at(S, Q["ball"] - 0.15, B.sweep_noise(0.75, 600, 2200, q=1.3), 0.045); at(S, Q["ball"] + 0.45, B.click(1600, 0.03, 1.0), 0.06)
for k in range(6): at(S, Q["turn"] + 0.08 * k, blip(1500 + 110 * (k % 3), 0.04), 0.02)
at(S, Q["turn"] + 0.1, B.bell(B.midi(81), 1.2), 0.05)
v0, v1 = T["dive"]; at(S, v0, B.sweep_noise(v1 - v0 + 0.15, 900, 3200, q=1.3), 0.07); at(S, v1, B.thump(110, 60, 0.15, 0.3))
# the cut-away: the ball rolls (a soft continuous hiss) and lays ink on the paper; the seal (low chime, air kept out)
r0, r1 = Q["roll"], Q["seal"] + 0.3; at(S, r0, hiss(r1 - r0, 1200, 3200), 0.016)
at(S, Q["thickInk"], B.pluck(B.midi(72), 0.8, 0.3), 0.05); at(S, Q["onto"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.06)
at(S, Q["seal"] - 0.3, B.sweep_noise(1.0, 2200, 700, q=1.3), 0.035); at(S, Q["seal"] + 0.35, B.thump(140, 70, 0.1, 0.3)); at(S, Q["seal"] + 0.4, B.bell(B.midi(62), 1.4), 0.06)
for k in range(5): at(S, Q["seal"] + 0.7 + 0.13 * k, blip(2200 - 150 * k, 0.04), 0.012)
land(Q["dryOut"] - 0.45, 0.6); marker(Q["dryOut"], 0.55); at(S, Q["dryOut"] + 0.5, B.bell(B.midi(79), 1.1), 0.05)
s0, s1 = T["slide2"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: a sweep over his 1945 ad; "Seca en el acto" highlighted; the ring on the pen's tip + the REDESIGN THE TOOL stamp
at(S, Q["lesson"], B.sweep_noise(1.2, 1500, 3800, q=1.5), 0.025)
marker(Q["material"], 0.5); at(S, Q["material"] + 0.45, B.pluck(B.midi(77), 0.8, 0.3), 0.05)
at(S, Q["redesign"] + 0.12, B.thump(150, 80, 0.1, 0.35)); at(S, Q["redesign"] + 0.14, B.click(900, 0.04, 1.0), 0.09); at(S, Q["redesign"] + 0.3, B.bell(B.midi(86), 1.0), 0.08)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [48, 55, 60], 2.6), (2.38, [45, 52, 57], 5.3), (7.47, [50, 57, 62], 3.0), (10.30, [53, 60, 65], 4.7), (14.80, [48, 55, 60, 67], 4.0), (18.6, [52, 59, 64], 3.6), (21.95, [53, 60, 65], 4.9), (26.65, [55, 62, 67, 74], 3.35)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.6, 72), (2.1, 76), (4.0, 74), (6.4, 71), (8.4, 74), (9.9, 77), (11.6, 76), (13.2, 79), (15.6, 77), (17.1, 74), (19.5, 79), (21.0, 81), (23.1, 79), (24.4, 77), (25.7, 81), (27.6, 76)]:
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
