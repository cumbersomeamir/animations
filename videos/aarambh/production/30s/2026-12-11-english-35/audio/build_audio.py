"""30 s soundtrack for english-35 #01 (Charles Booth: he doubted London's poverty claims, so he counted) (accepted voice-forward recipe): Kokoro
English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen
actions: a soft paper-and-bell bed under the cover from frame 0, the question mark drawn, the map fading to grey, the dive into the map, the colours
coming back street by street (soft ticks), the "street by street" pill, slide, a light sweep over the 1898-9 map, the camera onto the black streets
and the "Lowest class" key, the pan to yellow Belgravia and the "Wealthy" key, push, the camera onto his 30.7, the three bars of his chart filling,
the three figures and "NEARLY 1 IN 3", page turn, his 1892 title landing and "OLD AGE" highlighted, the 1908 stamp, slide, the doubting speech
bubble and its wobble, the tally marks, "COUNT IT", CTA chimes.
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
# hook: a soft paper rustle and bell under the cover from frame 0; the question mark is drawn; the map fades to grey
at(S, 0.0, B.sweep_noise(1.6, 1800, 4200, q=1.4), 0.018); at(S, 0.0, B.bell(B.midi(69), 1.6), 0.03); at(S, 0.02, B.tink(1.0), 0.015)
at(S, Q["question"], B.sweep_noise(0.7, 1200, 3600, q=1.5), 0.035); at(S, Q["question"] + 0.62, B.click(1800, 0.03, 1.0), 0.07)
at(S, Q["grey"], B.sweep_noise(Q["greyEnd"] - Q["grey"], 3000, 900, q=1.2), 0.02)
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
def land(t0, g=1.0): at(S, t0, B.sweep_noise(0.3, 2600, 900, q=1.6), 0.035 * g); at(S, t0 + 0.28, B.thump(170, 90, 0.08, 0.2)); at(S, t0 + 0.3, B.click(1400, 0.02, 1.0), 0.06 * g)
# dive into the map; the colours come back street by street (soft, uneven ticks); the "street by street" pill
v0, v1 = T["dive"]; at(S, v0, B.sweep_noise(v1 - v0 + 0.15, 900, 3200, q=1.3), 0.07); at(S, v1, B.thump(110, 60, 0.15, 0.3))
r0, r1 = Q["reveal"], Q["revealEnd"]
for k in range(14): at(S, r0 + (r1 - r0) * (k / 14) + 0.05 * (k % 3), blip(1700 + 90 * ((k * 5) % 7), 0.04), 0.014)
at(S, r0, B.sweep_noise(r1 - r0, 700, 2200, q=1.2), 0.02)
at(S, Q["streetByStreet"] + 0.05, B.pluck(B.midi(79), 0.8, 0.3), 0.06)
s0_, s1_ = T["slide"]; at(S, s0_, B.sweep_noise(s1_ - s0_ + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1_, B.click(2000, 0.03, 1.0), 0.1)
# the 1898-9 map: a light sweep ("coloured"); camera onto the black streets + the "Lowest class" key; pan to Belgravia + the "Wealthy" key
marker(Q["coloured"], 0.8, 0.025)
at(S, Q["black"] - 0.1, B.sweep_noise(0.6, 600, 1800, q=1.3), 0.04); land(Q["black"], 0.8); at(S, Q["black"] + 0.35, B.bell(B.midi(62), 1.2), 0.05)
at(S, Q["yellow"], B.sweep_noise(0.5, 1500, 3800, q=1.5), 0.045); at(S, Q["yellow"] + 0.3, B.click(1600, 0.03, 1.0), 0.07); at(S, Q["yellow"] + 0.35, B.bell(B.midi(81), 1.2), 0.06)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# his 1891 table: camera onto "In poverty, 30.7 per cent" (highlighted); out to his chart, the three poverty bars fill; three figures, "NEARLY 1 IN 3"
at(S, Q["count"] - 0.25, B.sweep_noise(0.55, 800, 2600, q=1.3), 0.04); marker(Q["count"], 0.55); at(S, Q["count"] + 0.45, B.bell(B.midi(76), 1.1), 0.06)
for k, m_ in enumerate([72, 76, 79]): at(S, Q["poverty"] + 0.15 * k + 0.3, B.pluck(B.midi(m_), 0.6, 0.25), 0.05)
for k in range(3): at(S, Q["oneInThree"] + 0.1 * k + 0.2, B.click(900 + 200 * k, 0.03, 1.0), 0.06)
at(S, Q["oneInThree"] + 0.55, B.bell(B.midi(84), 1.3), 0.07)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# his 1892 book lands; "ENDOWMENT OF OLD AGE" highlighted; the 1908 stamp
land(u1 + 0.05, 0.8); marker(Q["oldAge"], 0.6)
at(S, Q["law"] + 0.12, B.thump(150, 80, 0.1, 0.35)); at(S, Q["law"] + 0.14, B.click(900, 0.04, 1.0), 0.09); at(S, Q["law"] + 0.3, B.bell(B.midi(79), 1.2), 0.05)
s0, s1 = T["slide2"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the doubting speech bubble pops, wobbles on "argue"; tally marks scratched one by one; "COUNT IT"
at(S, Q["doubt"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.07)
for k in range(4): at(S, Q["argue"] + 0.1 * k, blip(900 + 120 * (k % 2), 0.05), 0.03)
for k in range(20): at(S, Q["countIt"] + 0.045 * k + 0.01 * (k % 3), hiss(0.06, 2500, 6000), 0.02)
at(S, Q["countIt"] + 0.55, B.bell(B.midi(86), 1.0), 0.1)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [48, 55, 60], 4.4), (4.05, [45, 52, 57], 3.2), (6.97, [53, 60, 65], 5.0), (11.8, [50, 57, 62], 5.5), (17.03, [48, 55, 60, 67], 5.6), (22.32, [53, 60, 65], 4.6), (26.65, [55, 62, 67, 74], 3.35)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.6, 72), (2.1, 76), (5.3, 74), (6.5, 71), (8.2, 77), (10.1, 74), (12.5, 76), (13.6, 79), (15.2, 77), (16.6, 74), (18.4, 81), (19.9, 79), (21.3, 84), (23.0, 79), (24.2, 77), (25.6, 81), (27.6, 76)]:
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
