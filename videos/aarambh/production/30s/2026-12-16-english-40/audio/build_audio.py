"""30 s soundtrack for english-40 #01 (Dorothy Vaughan: from human computer to FORTRAN programmer) (accepted voice-forward recipe):
Kokoro English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to
on-screen actions: a quiet office room tone with distant calculator clicks under the 1952 photo of a human computer from frame 0, the
punched-card wipe (a card riffle), the IBM 704 room (relay hum, a ring, "IBM 704"), slide, her portrait (light sweep), "1949" and "FIRST BLACK
SUPERVISOR", page turn to the 1944 cafeteria drawing (highlighter strokes on COLORED and WHITE), the page rising, pencil on the computing sheet,
keys pressed and the result register rolling, the whip pan, the "ABOLISHED 1958" stamp, the IBM 704 print sliding in (hum, ring), the dive,
one keypunch chunk per punched column, "FORTRAN", the lesson page dropping in, the arrow and the check ring, CTA chimes. Times come from the
renderer (src/cues.json). Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py.
Loudnorm -15 LUFS / TP -2.0 on the WAV (AAC overshoot then stays within -1.5 dBTP)."""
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
def plink(t0, g=0.03): at(S, t0, blip(1250, 0.09), g); at(S, t0 + 0.012, blip(1900, 0.05), g * 0.4)
def shimmer(t0, d, g=0.012, seed=39):  # glassy sparkle bed (random high tinks, no loop)
    rng = np.random.default_rng(seed)
    for x in np.sort(rng.uniform(t0, t0 + d, int(d * 7))): at(S, x, blip(rng.uniform(2600, 4200), 0.07), g * rng.uniform(0.5, 1.2))
def hum(t0, d, f=110, g=0.012): n = int(d * SR); t_ = np.arange(n) / SR; at(S, t0, (np.sin(2 * np.pi * f * t_) + 0.4 * np.sin(4 * np.pi * f * t_)) * env(n, 0.3, 0.5), g)
def keyclick(t0, g=0.06): at(S, t0, tick(900, 0.02), g); at(S, t0 + 0.004, B.thump(220, 120, 0.03, 0.06), 0.5)
def punch(t0, g=0.07): at(S, t0, B.thump(150, 80, 0.05, 0.12), 0.8); at(S, t0 + 0.006, tick(1400, 0.02), g)
def pencil(t0, d, g=0.012, seed=40):  # short scratchy strokes
    rng = np.random.default_rng(seed); x = t0
    while x < t0 + d: L = rng.uniform(0.08, 0.2); at(S, x, hiss(L, 2500, 6500), g * rng.uniform(0.6, 1.1)); x += L + rng.uniform(0.03, 0.12)
# hook (frame 0 = a 1952 Langley computer at her Friden): quiet office room tone, distant calculator clicks, a soft bell
at(S, 0.0, hiss(T["wipe"][0] + 0.3, 200, 900), 0.012)
rng = np.random.default_rng(40)
for x in np.sort(rng.uniform(0.1, T["wipe"][0], 9)): at(S, x, tick(rng.uniform(700, 1100), 0.02), 0.02 * rng.uniform(0.6, 1.2))
at(S, 0.0, B.bell(B.midi(74), 1.6), 0.03); marker(Q["people"] - 0.1, 0.35, 0.02)
# punched-card wipe: a card riffle; the IBM 704 room: relay hum, ring + pill
w0, w1 = T["wipe"]; at(S, w0, B.sweep_noise(w1 - w0 + 0.1, 3000, 1500, q=2.0), 0.05)
for x in np.arange(w0, w1, 0.035): at(S, x, tick(1800, 0.01), 0.025)
hum(w1, T["slide"][0] - w1 + 0.2, 60, 0.012); at(S, Q["mach"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["mach"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
swoosh(*T["slide"])
# her portrait (light sweep), 1949, FIRST BLACK SUPERVISOR
at(S, Q["dorothy"], B.sweep_noise(1.0, 1500, 3500, q=1.5), 0.015)
at(S, Q["year"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["year"] + 0.04, B.pluck(B.midi(72), 0.8, 0.3), 0.045)
at(S, Q["first"], B.click(1600, 0.03, 1.0), 0.05); at(S, Q["first"] + 0.04, B.bell(B.midi(79), 1.0), 0.035)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the 1944 drawing: highlighter strokes on COLORED / DINING ROOM, then WHITE / DINING ROOM
marker(Q["segregated"], 0.35); marker(Q["segregated"] + 0.15, 0.35); marker(Q["white"], 0.35); marker(Q["white"] + 0.15, 0.35)
r0, r1 = T["rise"]; at(S, r0, B.sweep_noise(r1 - r0 + 0.15, 700, 2400, q=1.4), 0.06); at(S, r1, B.click(1400, 0.02, 1.0), 0.05)
# by hand: pencil on the computing sheet; with calculating machines: four keys, the register rolls, a ding
pencil(Q["research"], Q["hand"] + 0.8 - Q["research"])
for i in range(4): keyclick(Q["calc"] - 0.9 + i * 0.16)
for x in np.arange(Q["calc"] + 0.05, Q["calc"] + 0.75, 0.045): at(S, x, tick(1100, 0.015), 0.03)
at(S, Q["calc"] + 0.62, B.bell(B.midi(84), 0.7), 0.035)
h0, h1 = T["whip"]; at(S, h0, B.sweep_noise(h1 - h0 + 0.1, 3500, 800, q=2.2), 0.08)
# ABOLISHED 1958 stamp; the IBM 704 print slides in; hum; ring on the console
at(S, Q["closed"], B.thump(110, 60, 0.12, 0.3), 1.0); at(S, Q["closed"] + 0.01, B.click(900, 0.04, 1.0), 0.08)
swoosh(Q["moved"], Q["moved"] + 0.5, 2600, 1300, 0.05); hum(Q["moved"] + 0.4, T["dive"][1] - Q["moved"] - 0.4, 60, 0.012)
at(S, Q["electronic"], B.chirp(600, 1200, 0.4, 1.0), 0.02); at(S, Q["electronic"] + 0.3, B.pluck(B.midi(79), 0.8, 0.3), 0.04)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.15, 600, 3500, q=1.3), 0.07)
# keypunch: one chunk per character column; FORTRAN pill
step = (Q["fortran"] + 0.2 - Q["punch0"]) / Q["nchars"]
for i in range(Q["nchars"]): punch(Q["punch0"] + i * step + 0.02, 0.06)
at(S, Q["fortran"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["fortran"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
# the lesson page drops in; the arrow; the check ring
p0, p1 = T["turn2"]; at(S, p0, B.sweep_noise(p1 - p0, 1200, 600, q=1.5), 0.05); at(S, p1 - 0.02, B.thump(140, 80, 0.06, 0.18), 0.9)
swoosh(Q["tool"], Q["tool"] + 0.4, 2200, 1200, 0.04)
at(S, Q["learn"], B.chirp(700, 1400, 0.35, 1.0), 0.015); at(S, Q["learn"] + 0.2, B.bell(B.midi(81), 1.1), 0.04)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads at the scene starts plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 2.7), (2.45, [46, 53, 58, 62], 1.65), (3.85, [48, 55, 60, 64], 6.85), (10.55, [45, 52, 57, 60], 2.45), (12.85, [50, 57, 62, 65], 4.1),
                    (16.8, [46, 53, 58, 62], 4.95), (21.6, [48, 55, 60, 67], 2.65), (24.1, [53, 60, 65, 69], 3.05), (27.05, [50, 57, 62, 69], 2.95)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(1.0, 69), (2.9, 74), (4.7, 72), (6.6, 76), (8.4, 71), (10.1, 74), (11.6, 69), (13.3, 77), (15.0, 74), (16.4, 72), (18.0, 70), (19.7, 74), (21.0, 77), (22.7, 79), (24.5, 77), (25.9, 81), (27.8, 81)]:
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
