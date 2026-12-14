"""30 s soundtrack for english-38 #01 (Elijah McCoy and his 1872 lubricator, U.S. Patent 129,843) (accepted voice-forward recipe):
Kokoro English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to
on-screen actions: steam puffing in the cup's chest and soft oil drips under the cover from frame 0, the oil-drop match cut (a falling
bloop), the drop landing on the stopped engine's crank pin with "STOPPED", the camera pulling back, the steam-cloud wipe, his portrait
developing, "TRAINED ENGINEER", slide, the firebox (a crackle bed, the shovel tipping coal in on each pass of the drawn loop), ENGINEER struck
through, "FIREMAN", the oil can's drip, page turn, the patent print landing and scanning, the date and "Improvement" highlighted, the zoom
onto the cup, the dive, steam pushing in the chest, the valve lifting (a metallic tick), oil flowing (soft drips), the quote highlights, the
steam dying away, the spring snapping the valve shut, the whoosh, the running engine's chuffs, the ring on its oil cup, slide, the MANUAL /
AUTO switch clacking over, CTA chimes. Times come from the renderer (src/cues.json); the coal and drip times follow the drawn loops (formulas
below). Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py. Loudnorm -15 LUFS /
TP -2.0 on the WAV (AAC overshoot then stays within -1.5 dBTP)."""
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
def crackle(t0, t1, g=0.02, seed=38):  # firebox: low roar + random pops
    rng = np.random.default_rng(seed); d = t1 - t0; at(S, t0, hiss(d, 150, 900), g * 0.6)
    for x in np.sort(rng.uniform(t0, t1, int(d * 9))): at(S, x, B.click(rng.uniform(900, 3200), 0.015, 1.0), g * rng.uniform(0.6, 1.6))
def plink(t0, g=0.03): at(S, t0, blip(1250, 0.09), g); at(S, t0 + 0.012, blip(1900, 0.05), g * 0.4)
def chuff(t0, g=0.05): x = B.bandnoise(0.16, 300, 2600); x = x / (np.abs(x).max() + 1e-9) * env(len(x), 0.008, 0.13); at(S, t0, x, g)
# hook (frame 0 = the cup cover): steam puffing in the chest, drops leaving the stem (every third drawn drop: t = n / 1.6), a warm bell
at(S, 0.0, hiss(1.95, 1800, 6500), 0.022); at(S, 0.0, B.bell(B.midi(74), 1.5), 0.03)
for n in range(1, 4): plink(n / 1.6, 0.025)
# oil-drop match cut: a falling bloop as the drop fills the frame, then the drop lands on the stopped engine's crank pin ("STOPPED")
d0, d1 = T["drip"]; at(S, d0, B.chirp(900, 260, d1 - d0 + 0.05, 1.0), 0.05); at(S, d0, B.sweep_noise(d1 - d0 + 0.1, 2400, 700, q=2.0), 0.05)
plink(2.63, 0.05); at(S, 2.64, B.thump(120, 60, 0.14, 0.35))
pb0 = Q["pullBack"]; at(S, pb0, B.sweep_noise(T["puff"][0] - pb0 + 0.1, 600, 1500, q=1.4), 0.03)
# steam-cloud wipe to his portrait; the print develops; TRAINED ENGINEER
p0, p1 = T["puff"]; at(S, p0, hiss(p1 - p0 + 0.35, 900, 7000), 0.07)
at(S, p1 + 0.25, B.sweep_noise(1.0, 1500, 3500, q=1.5), 0.015)
at(S, Q["engineer"], B.click(1800, 0.03, 1.0), 0.06); at(S, Q["engineer"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
swoosh(*T["slide"])
# the firebox: crackle bed; coal tips in when the drawn shovel loop (ph = (t * 0.75) % 1) reaches ph 0.52; ENGINEER struck, FIREMAN
crackle(T["slide"][1], T["turn"][0] + 0.2)
for n in range(5, 9):
    tc = (n + 0.52) / 0.75
    if T["slide"][1] < tc < T["turn"][0]: at(S, tc, B.bandnoise(0.22, 200, 1400) * env(int(0.22 * SR), 0.005, 0.18), 0.06); at(S, tc - 0.3, hiss(0.25, 2500, 6000), 0.012)
at(S, Q["discrimination"], B.click(1500, 0.03, 1.0), 0.05)
at(S, Q["kept"], hiss(0.35, 2500, 6000), 0.035); at(S, Q["kept"] + 0.05, B.thump(110, 70, 0.1, 0.25))
at(S, Q["fireman"], B.thump(150, 80, 0.1, 0.3)); at(S, Q["fireman"] + 0.04, B.pluck(B.midi(69), 0.8, 0.3), 0.045)
at(S, Q["oiling"] + 0.1, B.tink(0.6), 0.03); plink(Q["oiling"] + 0.9, 0.035)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the patent: print lands and scans, the date and "Improvement" highlighted, the camera moves onto the cup
land(u1 + 0.02, 0.6); at(S, u1 + 0.1, hiss(0.9, 1200, 3000), 0.012)
marker(Q["year"], 0.45); marker(Q["improved"], 0.5); at(S, Q["improved"] + 0.45, B.bell(B.midi(79), 1.1), 0.045)
at(S, Q["cup"], B.sweep_noise(T["dive"][0] - Q["cup"] + 0.1, 700, 2200, q=1.4), 0.03)
v0, v1 = T["dive"]; at(S, v0, B.sweep_noise(v1 - v0 + 0.15, 900, 3200, q=1.3), 0.07); at(S, v1, B.thump(110, 60, 0.15, 0.3))
# the cut-away: steam pushes in the chest (bed from "push" to "noSteam"), the valve lifts, oil flows (soft drips), steam dies, spring shuts
ps, ns = Q["push"], Q["noSteam"]; at(S, ps, hiss(ns - ps + 0.45, 1500, 7000), 0.03); at(S, ps, B.sweep_noise(0.5, 900, 3000, q=1.2), 0.03)
marker(ps + 0.05, 0.5)
at(S, Q["lift"], B.click(3200, 0.02, 1.0), 0.07); at(S, Q["lift"] + 0.02, B.chirp(700, 1300, 0.25, 1.0), 0.02); marker(Q["lift"] + 0.05, 0.4)
for k, x in enumerate(np.arange(Q["flow"] + 0.2, Q["spring"], 0.42)): plink(x, 0.022 + 0.004 * (k % 2))
marker(Q["flow"] + 0.05, 0.35); marker(Q["flow"] + 0.35, 0.35)
at(S, ns, B.sweep_noise(0.6, 3000, 900, q=1.3), 0.03)
sp = Q["spring"]; at(S, sp + 0.15, B.chirp(900, 300, 0.18, 1.0), 0.04); at(S, sp + 0.32, B.click(2600, 0.03, 1.0), 0.08); at(S, sp + 0.33, B.thump(160, 90, 0.08, 0.25))
w0, w1 = T["whoosh"]; at(S, w0, B.sweep_noise(w1 - w0 + 0.25, 700, 3500, q=1.2), 0.08)
# the running engine: chuffs (two per wheel turn, the drawn wheels turn at 9 rad/s), ring on its oil cup
for k, x in enumerate(np.arange(w1, T["slide2"][0] + 0.1, np.pi / 9)): chuff(x, 0.04 if k % 2 == 0 else 0.026)
at(S, Q["ran"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["ran"] + 0.05, B.bell(B.midi(81), 1.2), 0.055)
swoosh(*T["slide2"])
# lesson: the MANUAL / AUTO switch clacks over on "automate", the AUTO lamp chimes
a_ = Q["automate"]; at(S, a_ + 0.12, B.click(1100, 0.04, 1.0), 0.12); at(S, a_ + 0.13, B.thump(140, 80, 0.09, 0.35)); at(S, a_ + 0.32, B.bell(B.midi(86), 1.0), 0.07)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads at the scene starts plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [45, 52, 57], 2.3), (2.23, [43, 50, 55], 1.45), (3.58, [48, 55, 60], 3.55), (7.06, [45, 52, 57, 60], 4.85), (11.85, [43, 50, 55, 59], 3.65),
                    (15.43, [48, 55, 60, 64], 5.75), (21.43, [50, 57, 62, 66], 2.35), (23.73, [43, 50, 55, 62], 3.35), (27.05, [50, 57, 62, 69], 2.95)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.8, 69), (2.6, 67), (4.2, 72), (5.9, 76), (8.1, 69), (9.6, 72), (11.0, 71), (12.6, 74), (14.0, 79), (16.2, 76), (17.9, 79), (19.6, 72), (20.7, 74), (22.0, 78), (24.6, 79), (25.9, 83), (27.9, 81)]:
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
