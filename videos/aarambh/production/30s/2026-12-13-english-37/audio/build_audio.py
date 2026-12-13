"""30 s soundtrack for english-37 #01 (Chien-Shiung Wu and the cobalt-60 experiment that showed parity is not conserved) (accepted
voice-forward recipe): Kokoro English narration (Meshline blend) placed per audio/script.json; subtle NON-repetitive music (long pads +
sparse notes); SFX tied to on-screen actions: a glassy shimmer and bell under the cracked-mirror cover from frame 0, the mirror flip
(whoosh + glass ting), the spinning tops' soft whir and the two check marks, slide, the "1956" tag, her name and the colleagues highlighted,
the NBS team print landing, page turn, the ring on the cobalt specimen, the cold (a falling frosty sweep with readout ticks), the dive, the
nuclei lining up (a rising run of notes), the counters clicking once per electron that reaches them (times exported by the renderer in
src/cues.json "hits", so every click matches a drawn arrival), "PREDICTED: EQUAL", the lopsided result, the glass cracking and shattering,
Ambler's notebook landing, the date and "PARITY NOT CONSERVED!" highlighted, slide, TRUSTED struck through, the TESTED stamp, CTA chimes.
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
# hook: glassy shimmer + bell under the cracked mirror from frame 0; light running down the glass; the nucleus hums
at(S, 0.0, B.sweep_noise(1.7, 5200, 2600, q=1.6), 0.02); at(S, 0.0, B.bell(B.midi(76), 1.6), 0.03); at(S, 0.02, B.tink(1.0), 0.015)
at(S, 0.3, hiss(1.3, 4000, 8000), 0.008)
for k in range(9): at(S, 0.15 + 0.19 * k + 0.03 * (k % 2), blip(2600 + 140 * (k % 4), 0.03), 0.006)
# mirror flip (whoosh + glass ting at the edge-on moment)
f0, f1 = T["flip"]; at(S, f0, B.sweep_noise(f1 - f0 + 0.1, 1200, 4200, q=1.4), 0.06); at(S, (f0 + f1) / 2, B.tink(1.4), 0.05)
# the spinning tops (a soft whir), MIRROR RULE, the two check marks
at(S, f1, hiss(T["slide"][0] - f1, 700, 1600) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * np.arange(int((T["slide"][0] - f1) * SR)) / SR)), 0.01)
at(S, Q["mirrorRule"], B.click(1800, 0.03, 1.0), 0.06); at(S, Q["mirrorRule"] + 0.05, B.pluck(B.midi(74), 0.8, 0.3), 0.05)
at(S, Q["same"] + 0.05, B.pluck(B.midi(79), 0.6, 0.3), 0.05); at(S, Q["same"] + 0.22, B.pluck(B.midi(83), 0.6, 0.3), 0.05)
swoosh(*T["slide"])
# her page: "1956" written, her name highlighted, the NBS team print lands, the colleagues highlighted
marker(Q["year"], 0.35, 0.03); marker(Q["name"], 0.5); at(S, Q["name"] + 0.45, B.bell(B.midi(79), 1.1), 0.045)
land(Q["colleagues"] - 0.35, 0.6); marker(Q["colleagues"] + 0.05, 0.5)
u0, u1 = T["turn"]; at(S, u0, B.sweep_noise(u1 - u0 + 0.1, 900, 3800, q=1.3), 0.09)
# the NBS sketch: ring on the cobalt-60 specimen; the cold (camera in, a falling frosty sweep, the readout ticking down)
land(u1 + 0.05, 0.6); at(S, Q["cobalt"], B.click(1600, 0.03, 1.0), 0.06); at(S, Q["cobalt"] + 0.1, B.pluck(B.midi(76), 0.8, 0.3), 0.05)
at(S, Q["cold"] - 0.1, B.sweep_noise(0.9, 6500, 1800, q=1.2), 0.035); at(S, Q["cold"] + 0.6, B.bell(B.midi(88), 1.2), 0.035)
for k in range(8): at(S, Q["cold"] + 0.09 * k, blip(1800 - 90 * k, 0.03), 0.012)
v0, v1 = T["dive"]; at(S, v0, B.sweep_noise(v1 - v0 + 0.15, 900, 3200, q=1.3), 0.07); at(S, v1, B.thump(110, 60, 0.15, 0.3))
# the nuclei line up (a rising run); focus on one nucleus with two counters
for k, m in enumerate([67, 71, 74, 79]): at(S, Q["align"] + 0.16 * k, B.pluck(B.midi(m), 0.5, 0.3), 0.035)
at(S, Q["focus"], B.sweep_noise(0.5, 1500, 3500, q=1.5), 0.025)
# counter clicks: one per electron reaching a counter (exported by the renderer), up and down pitched apart
for ta, up in Q["hits"]: at(S, ta, tick(3400 if up else 2600), 0.03)
at(S, Q["equal"] + 0.05, B.pluck(B.midi(72), 0.8, 0.3), 0.05)
at(S, Q["instead"], B.thump(130, 70, 0.1, 0.3)); at(S, Q["opposite"] + 0.05, B.bell(B.midi(70), 1.3), 0.06)
# the glass cracks across the frame, then shatters away to Ambler's notebook
for k in range(7): at(S, Q["crack"] + 0.06 * k + 0.02 * (k % 3), B.click(2400 + 300 * (k % 3), 0.02, 1.0), 0.05)
at(S, Q["crack"], hiss(0.45, 3000, 8000), 0.02)
s0_, s1_ = T["shatter"]; at(S, s0_, hiss(0.6, 2500, 9000), 0.06)
for k in range(10): at(S, s0_ + 0.05 + 0.045 * k, B.tink(0.5 + 0.1 * (k % 3)), 0.025)
at(S, s0_, B.thump(140, 60, 0.12, 0.3))
# the notebook: "Dec 27. 1956." and "PARITY NOT CONSERVED!" highlighted (camera in)
land(s1_ - 0.1, 0.5); at(S, Q["date"] - 0.1, B.sweep_noise(0.6, 800, 2400, q=1.3), 0.035); marker(Q["date"] + 0.3, 0.45)
marker(Q["parity"], 0.5); at(S, Q["parity"] + 0.45, B.bell(B.midi(81), 1.2), 0.06)
swoosh(*T["slide2"])
# lesson: TRUSTED struck through on "test", the TESTED stamp on "trusts"
at(S, Q["test"], hiss(0.35, 2500, 6000), 0.03)
at(S, Q["trusts"] + 0.08, B.thump(150, 80, 0.1, 0.35)); at(S, Q["trusts"] + 0.1, B.click(900, 0.04, 1.0), 0.09); at(S, Q["trusts"] + 0.25, B.bell(B.midi(86), 1.0), 0.08)
c_0, c_1 = T["cta"]; at(S, c_0, B.sweep_noise(0.4, 2500, 1200, q=2.5), 0.06); at(S, c_1, B.click(2400, 0.04, 1.0), 0.25)
# music: long pads at the scene starts plus a few sparse, non-periodic notes (no loops)
for t0, ch, dur in [(0.0, [45, 52, 57], 2.4), (2.22, [50, 57, 62], 4.0), (6.1, [48, 55, 60], 4.0), (10.0, [41, 48, 53, 57], 3.1), (13.02, [45, 52, 57], 2.4),
                    (15.25, [50, 57, 62], 3.9), (19.08, [46, 53, 58], 2.9), (21.95, [48, 55, 60, 64], 2.2), (24.08, [53, 60, 65], 3.0), (27.05, [55, 62, 67, 74], 2.95)]:
    at(M, t0, B.pad([B.midi(n) for n in ch], dur, a=0.6, r=1.4), 0.9)
for x_, m in [(0.7, 69), (2.5, 74), (4.3, 72), (6.6, 71), (8.9, 76), (10.4, 77), (12.2, 72), (13.5, 76), (16.0, 74), (17.4, 81), (19.4, 70), (20.9, 74), (22.6, 79), (24.5, 77), (25.9, 81), (27.8, 79)]:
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
