"""30 s soundtrack for english-34 #01 (Alexander Fleming: the mould that dissolved his germs) (accepted voice-forward recipe): Kokoro English
narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions:
a glassy shimmer under the lit dish from frame 0, a soft fizz while the colonies dissolve, his portrait, the dive into the dish, the cleared ring,
the mould label, his 1929 photograph landing and its label highlighted, slide, the "chance observation" pill, his paper landing and his name
highlighted, push, the mould spreading on the broth, the broth turning yellow, a drip into his test plate, the penicillin strip, the germ streaks
swept one by one, the naming line and "penicillin" highlighted, page turn, the 1940 / OXFORD stamp, the pour into the vial, the vial's glow,
slide, the dish in his hand ringed, the card and its flip, CTA chimes.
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
# hook: a glassy shimmer under the lit dish from frame 0; a soft fizz while the colonies dissolve; his portrait
at(S, 0.0, B.sweep_noise(2.0, 2400, 5200, q=1.4), 0.02); at(S, 0.0, B.bell(B.midi(69), 1.6), 0.03); at(S, 0.02, B.tink(1.0), 0.015)
d0, d1 = Q["dissolve"], Q["dissolveEnd"]; at(S, d0, hiss(d1 - d0, 4500, 9000), 0.018)
for k in range(6): at(S, d0 + 0.45 * k + 0.1 * (k % 2), blip(2600 + 180 * k, 0.04), 0.012)
at(S, Q["portrait"], B.bell(B.midi(81), 1.0), 0.04)
def marker(t0, d=0.5, g=0.035): at(S, t0, hiss(d, 3500, 7000), g)
def land(t0, g=1.0): at(S, t0, B.sweep_noise(0.3, 2600, 900, q=1.6), 0.035 * g); at(S, t0 + 0.28, B.thump(170, 90, 0.08, 0.2)); at(S, t0 + 0.3, B.click(1400, 0.02, 1.0), 0.06 * g)
# dive into the dish; the cleared ring; the mould label; his 1929 photograph lands, its "undergoing lysis" label highlighted
v0, v1 = T["dive"]; at(S, v0, B.sweep_noise(v1 - v0 + 0.15, 900, 3200, q=1.3), 0.07); at(S, v1, B.thump(110, 60, 0.15, 0.3))
at(S, Q["around"], B.bell(B.midi(74), 1.2), 0.05); at(S, Q["around"] + 0.1, B.sweep_noise(0.55, 1800, 4200, q=1.6), 0.025)
at(S, Q["mouldLabel"] + 0.05, B.pluck(B.midi(79), 0.8, 0.3), 0.06)
land(Q["fig1"]); marker(Q["lysis"], 0.6)
s0_, s1_ = T["slide"]; at(S, s0_, B.sweep_noise(s1_ - s0_ + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1_, B.click(2000, 0.03, 1.0), 0.1)
# at his bench: the "chance observation" pill; his 1929 paper lands; his name highlighted
at(S, Q["chance"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.07)
land(Q["title"]); marker(Q["author"], 0.5)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# the broth flask: the mould spreads (a soft rising sweep), the broth turns yellow (bell); a drip into his test plate
at(S, Q["grow"], B.sweep_noise(1.0, 500, 1600, q=1.2), 0.03); at(S, Q["broth"] + 0.2, B.bell(B.midi(77), 1.1), 0.05)
r0, r1 = T["drop"]; at(S, r0, B.chirp(1400, 520, 0.12, 1.0), 0.06); at(S, r0 + 0.05, B.sweep_noise(r1 - r0 + 0.1, 1200, 3000, q=1.4), 0.05); at(S, r1, B.click(1200, 0.03, 1.0), 0.08)
# his Fig. 2: the penicillin strip; seven germ streaks swept one by one; the naming line lands, "penicillin" highlighted
at(S, Q["strip"], B.bell(B.midi(72), 1.0), 0.05)
for k, m_ in enumerate([76, 79, 81, 83, 81, 79, 84]): at(S, Q["test"] + 0.13 * k + 0.4, B.pluck(B.midi(m_), 0.5, 0.25), 0.045); at(S, Q["test"] + 0.13 * k, hiss(0.4, 3800, 7500), 0.012)
land(Q["named"]); marker(Q["pen"], 0.5); at(S, Q["pen"] + 0.35, B.bell(B.midi(84), 1.2), 0.06)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# 1940 / OXFORD stamp; the pour into the vial; the vial glows ("medicine")
at(S, Q["y1940"] + 0.12, B.thump(150, 80, 0.1, 0.35)); at(S, Q["y1940"] + 0.14, B.click(900, 0.04, 1.0), 0.09)
at(S, Q["concentrate"], hiss(1.3, 700, 2600), 0.03); [at(S, Q["concentrate"] + 0.15 * k, blip(1500 - 60 * k, 0.05), 0.02) for k in range(8)]
for k, m_ in enumerate([76, 81, 84]): at(S, Q["medicine"] + 0.05 + k * 0.1, B.bell(B.midi(m_), 1.0), 0.045)
s0, s1 = T["slide2"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the dish in his hand ringed ("something odd"); the card; its flip to "test it"
at(S, Q["odd"], B.bell(B.midi(76), 1.0), 0.05)
at(S, Q["ignore"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["ignore"] + 0.3, B.bell(B.midi(83), 1.0), 0.08)
at(S, Q["testit"], B.sweep_noise(0.25, 1500, 3500, q=1.6), 0.04); at(S, Q["testit"] + 0.12, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [48, 55, 60], 4.0), (3.65, [45, 52, 57], 4.0), (7.3, [53, 60, 65], 4.5), (11.55, [50, 57, 62], 6.0), (17.33, [48, 55, 60, 67], 4.5), (21.67, [53, 60, 65], 5.2), (26.6, [55, 62, 67, 74], 3.4)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.7, 72), (2.4, 76), (5.2, 74), (6.4, 71), (8.4, 77), (10.0, 79), (12.3, 76), (13.2, 74), (15.9, 77), (17.0, 79), (18.6, 81), (20.3, 84), (22.6, 79), (23.7, 77), (25.2, 81), (26.3, 79), (27.5, 76)]:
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
