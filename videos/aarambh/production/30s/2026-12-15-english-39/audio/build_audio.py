"""30 s soundtrack for english-39 #01 (Maria Telkes and the Dover Sun House, which stored solar heat in Glauber's salt) (accepted voice-forward
recipe): Kokoro English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied
to on-screen actions: a winter-night wind bed and glass shimmer on the glowing jar from frame 0, the match cut (a soft glassy swell as the jar
becomes the container drawn in her patent), the camera pulling back, the title highlight, the ring and "GLAUBER'S SALT", slide, her portrait
developing, "1948" and "DOVER, MASSACHUSETTS", the sun-ray reveal, the sunlit collector (a warm shimmer), air moving (a soft airflow bed), the
fans' hum, the ring on the drums and "GLAUBER'S SALT", the zoom into the bin, the salt melting (low warm swells, the quote highlights), the
sunset sweep, crystals forming (tiny glassy tinks), warm air flowing back into the rooms, the snow white-out, the three winter badges filling
(a soft chime each), page turn, the jar filling from the sun and glowing toward the moon, CTA chimes. Times come from the renderer
(src/cues.json). Audio starts at frame 0 (first-frame rule). Helpers from this app's education/pilot-01/audio/build_audio.py. Loudnorm -15 LUFS /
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
def plink(t0, g=0.03): at(S, t0, blip(1250, 0.09), g); at(S, t0 + 0.012, blip(1900, 0.05), g * 0.4)
def shimmer(t0, d, g=0.012, seed=39):  # glassy sparkle bed (random high tinks, no loop)
    rng = np.random.default_rng(seed)
    for x in np.sort(rng.uniform(t0, t0 + d, int(d * 7))): at(S, x, blip(rng.uniform(2600, 4200), 0.07), g * rng.uniform(0.5, 1.2))
def wind(t0, d, g=0.02): at(S, t0, hiss(d, 250, 1300), g); at(S, t0, B.sweep_noise(d, 500, 900, q=1.2), g * 0.5)
def hum(t0, d, f=110, g=0.012): n = int(d * SR); t_ = np.arange(n) / SR; at(S, t0, (np.sin(2 * np.pi * f * t_) + 0.4 * np.sin(4 * np.pi * f * t_)) * env(n, 0.3, 0.5), g)
def swell(t0, d, f, g=0.03): n = int(d * SR); t_ = np.arange(n) / SR; at(S, t0, np.sin(2 * np.pi * f * t_) * np.sin(np.pi * t_ / d) ** 2, g)
# hook (frame 0 = the glowing jar on snow, under the moon): winter wind, glass shimmer on the stored light, a warm bell
wind(0.0, T["match"][0] + 0.3, 0.02); shimmer(0.05, 2.2, 0.01); at(S, 0.0, B.bell(B.midi(74), 1.6), 0.03)
# match cut: a glassy swell as the jar becomes the container in her patent drawing; the camera pulls back; title highlighted; ring + pill
m0, m1 = T["match"]; at(S, m0, B.sweep_noise(m1 - m0 + 0.2, 1800, 5200, q=2.0), 0.04); at(S, m0, B.chirp(520, 1040, m1 - m0 + 0.1, 1.0), 0.02)
at(S, m1, B.sweep_noise(0.7, 1400, 700, q=1.4), 0.025)
marker(Q["store"] + 0.3, 0.4)
at(S, Q["salt"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["salt"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
swoosh(*T["slide"])
# her portrait develops (light sweep), 1948, DOVER, MASSACHUSETTS
at(S, Q["maria"], B.sweep_noise(1.0, 1500, 3500, q=1.5), 0.015)
at(S, Q["year"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["year"] + 0.04, B.pluck(B.midi(72), 0.8, 0.3), 0.045)
at(S, Q["mass"], B.click(1600, 0.03, 1.0), 0.05); at(S, Q["mass"] + 0.04, B.pluck(B.midi(69), 0.8, 0.3), 0.045)
# sun-ray reveal of the house
r0, r1 = T["rays"]; at(S, r0, B.sweep_noise(r1 - r0 + 0.3, 1200, 5000, q=1.3), 0.06); at(S, r1, B.bell(B.midi(79), 1.2), 0.035)
# the house by day: sunlit collector shimmer, air moving, fans humming, ring on the drums, GLAUBER'S SALT
shimmer(Q["sunlit"], 0.9, 0.012, 7)
at(S, Q["air"], hiss(T["sunset"][0] - Q["air"], 600, 2600), 0.016)
hum(Q["fans"], T["snow"][0] - Q["fans"], 98, 0.010)
at(S, Q["drums"], B.thump(120, 70, 0.1, 0.25)); at(S, Q["drums"] + 0.02, B.click(1500, 0.03, 1.0), 0.04)
at(S, Q["glauber"], B.click(1800, 0.03, 1.0), 0.05); at(S, Q["glauber"] + 0.05, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
# zoom into the bin; the salt melts (warm low swells), the quote's highlights; heat soaks up
z0 = json.loads((ROOT / "audio/script.json").read_text())["sentences"][4]["start"]; at(S, z0 - 0.2, B.sweep_noise(0.8, 700, 2000, q=1.4), 0.04)
for k, x in enumerate(np.arange(Q["melted"], Q["heat"] + 0.3, 0.55)): swell(x, 0.7, [196, 220, 247, 262][k % 4], 0.03)
marker(Q["melted"] + 0.05, 0.45); marker(Q["heat"] - 0.25, 0.45)
# sunset: a falling sweep, the zoom back out
s0, s1 = T["sunset"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.4, 2600, 600, q=1.3), 0.05); at(S, s1, B.bell(B.midi(67), 1.4), 0.03)
# night: crystals form (glassy tinks), the heat flows back into the rooms (a warm airflow)
rng = np.random.default_rng(391)
for x in np.sort(rng.uniform(Q["crystallized"], Q["back"] + 0.2, 16)): at(S, x, blip(rng.uniform(2200, 3600), 0.06), 0.022 * rng.uniform(0.6, 1.2))
at(S, Q["giving"] - 0.3, hiss(T["snow"][0] - Q["giving"] + 0.3, 400, 1800), 0.02); at(S, Q["back"], B.bell(B.midi(72), 1.2), 0.035)
# snow white-out to the house in winter
w0, w1 = T["snow"]; at(S, w0, hiss(w1 - w0 + 0.5, 1500, 7000), 0.06); wind(w1, T["turn"][0] - w1, 0.015)
# three winter badges fill: warmed, two, and a half
at(S, Q["warmed"] + 0.1, B.bell(B.midi(79), 0.9), 0.04); at(S, Q["two"] + 0.1, B.bell(B.midi(83), 0.9), 0.04); at(S, Q["half"] + 0.1, B.bell(B.midi(86), 0.7), 0.03)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# lesson: the jar fills from the sun ("save"), then glows out toward the moon ("scarce")
at(S, Q["save"], B.chirp(400, 900, 0.9, 1.0), 0.02); shimmer(Q["save"], 0.9, 0.012, 13)
at(S, Q["scarce"], B.chirp(900, 500, 0.6, 1.0), 0.018); at(S, Q["scarce"] + 0.3, B.bell(B.midi(81), 1.1), 0.04)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads at the scene starts plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [45, 52, 57], 2.75), (2.73, [41, 48, 53, 57], 1.6), (4.28, [43, 50, 55, 59], 5.4), (9.63, [48, 55, 60, 64], 3.8), (13.4, [45, 52, 57, 60], 3.6),
                    (16.98, [41, 48, 53, 57], 3.55), (20.48, [43, 50, 55, 62], 2.95), (23.4, [48, 55, 60, 64], 3.7), (27.05, [50, 57, 62, 69], 2.95)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.9, 69), (2.8, 72), (4.6, 74), (6.3, 71), (8.2, 67), (9.9, 76), (11.3, 72), (12.9, 79), (14.6, 76), (16.1, 74), (17.6, 69), (19.2, 72), (20.9, 79), (22.3, 83), (24.2, 76), (25.6, 81), (27.8, 81)]:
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
