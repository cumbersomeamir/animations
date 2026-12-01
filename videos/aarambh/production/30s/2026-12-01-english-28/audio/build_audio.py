"""30 s soundtrack for english-28 #01 (Louis Pasteur and the swan-neck flask) (accepted voice-forward recipe): Kokoro English narration (Meshline
blend) placed per audio/script.json; subtle NON-repetitive music (long pads + sparse notes); SFX tied to on-screen actions: soft dust twinkles settling
in the flask's bend from frame 0, a light sweep over the portrait, hard cut, a breath of air for "AIR?", twinkles for "DUST?", push, the lamp and the
broth boiling, the 1861 stamp, the neck bending, the dive into the neck, airflow, dust settling chimes, DUST STOPS HERE, page turn, the clear glow and
CLEAR, whip, the glass snap, dust pattering in, day ticks, the spoil (a low murky tone), SPOILED, page slide, the suspect cards, the divider, the
verdict, the card and CTA chimes.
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
def airy(dur, lo=300, hi=1800):
    x = B.bandnoise(dur, lo, hi); x = x / (np.abs(x).max() + 1e-9); return x * env(len(x), 0.25, 0.4)
# hook: dust specks settling into the bend (soft twinkles); a light sweep over the portrait
for k in range(9): at(S, 0.05 + k * 0.42, B.tink(1.0), 0.018)
at(S, 0.0, airy(T["cut"], 400, 2000), 0.012)
at(S, Q["sweep"], B.sweep_noise(0.7, 1600, 3600, q=1.6), 0.03)
# the question: hard cut; portrait chip; a breath of air for AIR?; twinkles for DUST?
at(S, T["cut"], B.click(3000, 0.025, 1.0), 0.3); at(S, T["cut"], B.thump(140, 80, 0.12, 0.2))
at(S, Q["name"], B.click(1800, 0.03, 1.0), 0.06)
at(S, Q["airQ"], airy(0.7, 300, 1500), 0.06); at(S, Q["airQ"] + 0.05, B.bell(B.midi(74), 0.8), 0.04)
for k in range(6): at(S, Q["dustQ"] + k * 0.07, B.tink(1.0), 0.03)
at(S, Q["dustQ"] + 0.05, B.bell(B.midi(79), 0.8), 0.04)
p0, p1 = T["push"]; at(S, p0, B.sweep_noise(p1 - p0 + 0.1, 2400, 900, q=1.6), 0.06)
# boiling and bending: the lamp, bubbles, the 1861 stamp, the neck bending (a rising glassy tone)
at(S, Q["boil"] - 0.3, B.bandnoise(0.4, 200, 1200) * env(int(0.4 * SR), 0.05, 0.2), 0.04)
for k in range(18): at(S, Q["boil"] + k * 0.11 + 0.03 * np.sin(k), B.click(700 + 120 * (k % 5), 0.02, 1.0), 0.03)
at(S, Q["st61"] + 0.1, B.thump(150, 80, 0.1, 0.35)); at(S, Q["st61"] + 0.12, B.click(900, 0.04, 1.0), 0.09)
b0, b1 = Q["bend"]; at(S, b0, B.chirp(500, 900, b1 - b0, 1.0), 0.03)
d0, d1 = T["dive"]; at(S, d0, B.sweep_noise(d1 - d0 + 0.2, 2000, 300, q=1.2), 0.07); at(S, d1, B.thump(180, 90, 0.15, 0.25))
# inside the neck: airflow; dust settling chimes; DUST STOPS HERE
at(S, Q["airIn"], airy(2.6, 250, 1400), 0.05)
for k in range(8): at(S, Q["dustSet"] - 0.2 + k * 0.1, B.tink(1.0), 0.03)
at(S, Q["dustPill"], B.click(2000, 0.03, 1.0), 0.1); at(S, Q["dustPill"] + 0.05, B.bell(B.midi(81), 1.0), 0.05)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the real flask: a clear glow; CLEAR
at(S, Q["clear"], B.sweep_noise(0.9, 1200, 4200, q=2.0), 0.04); for_ = [at(S, Q["clear"] + 0.1 + k * 0.12, B.bell(B.midi(m), 0.8), 0.04) for k, m in enumerate([84, 88, 91])]
w0, w1 = T["whip"]; at(S, w0 - 0.05, B.sweep_noise(0.35, 800, 5200, q=1.1), 0.08)
# the snap: glass crack, the piece falls, dust patters in, day ticks, the spoil, SPOILED
at(S, Q["snap"], B.click(4200, 0.02, 1.0), 0.25); at(S, Q["snap"] + 0.01, B.sweep_noise(0.12, 7000, 3000, q=1.0), 0.12); at(S, Q["snap"] + 0.6, B.tink(1.0), 0.05); at(S, Q["snap"] + 0.75, B.tink(1.0), 0.04)
for k in range(14): at(S, Q["snap"] + 0.3 + k * 0.1 + 0.03 * np.sin(k), B.click(5000 - 200 * (k % 4), 0.008, 1.0), 0.03)
at(S, Q["day1"], B.click(1600, 0.03, 1.0), 0.09); at(S, Q["day2"], B.click(1900, 0.03, 1.0), 0.09)
at(S, Q["day1"], B.chirp(300, 180, Q["spoil"] - Q["day1"] + 0.5, 1.0), 0.03)
at(S, Q["spoil"], B.thump(110, 60, 0.3, 0.45)); at(S, Q["spoil"] + 0.02, B.chirp(240, 160, 0.4, 1.0), 0.06)
s0, s1 = T["slide"]; at(S, s0, B.sweep_noise(s1 - s0 + 0.1, 2500, 1200, q=2.5), 0.06); at(S, s1, B.click(2000, 0.03, 1.0), 0.1)
# lesson: the cards pinned; "?"; the divider; the verdict; the card
at(S, s1 + 0.05, B.click(1500, 0.02, 1.0), 0.07); at(S, s1 + 0.15, B.click(1700, 0.02, 1.0), 0.07)
at(S, Q["mix"], B.bell(B.midi(74), 0.8), 0.05)
at(S, Q["sep"], B.sweep_noise(0.6, 900, 2400, q=1.6), 0.06)
at(S, Q["verdict"], B.thump(150, 80, 0.1, 0.3)); for_ = [at(S, Q["verdict"] + 0.05 + k * 0.1, B.bell(B.midi(m), 1.0), 0.06) for k, m in enumerate([76, 79, 84])]
at(S, Q["card"], B.click(2200, 0.04, 1.0), 0.14); at(S, Q["card"] + 0.3, B.bell(B.midi(86), 1.0), 0.12)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [50, 57, 62], 4.5), (4.4, [46, 53, 58], 3.6), (7.9, [48, 55, 60], 3.4), (11.2, [53, 60, 65], 3.5), (14.6, [52, 59, 64], 1.8), (16.2, [45, 52, 57], 4.2), (20.3, [50, 57, 62], 6.5), (26.7, [55, 62, 67, 74], 3.3)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.5, 74), (2.4, 77), (4.9, 70), (6.8, 74), (8.6, 77), (10.3, 79), (11.9, 76), (13.4, 79), (15.0, 81), (17.0, 72), (18.9, 70), (21.0, 74), (22.7, 77), (24.3, 81), (25.8, 79), (27.4, 79)]:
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
