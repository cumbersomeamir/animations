"""English-39 episode mix (man-made noise: the same faint call drowns in hiss downtown but comes through out of town).
Same Transit-Map sound palette and quiet bed as the earlier English episodes; original synthesis only, via this app's own
helpers (education/pilot-01/audio/mix.py): two soft sustained pad chords under the voice, three sparse glock glints in speech
gaps (after the hook, after line 4, CTA), and cue SFX from src/hiss.mjs (a quiet open-squelch hiss under the downtown scenes,
ignition-like crackle, a low mains-like hum, static dots, clicks, clear relay bells, chime). No recording, sample or real
device sound is used or imitated.
usage: python audio/mix_e39.py build/cues.json audio/narration build/mix.wav
"""
import json, sys, wave, importlib.util
from pathlib import Path
import numpy as np
from scipy.signal import lfilter
spec = importlib.util.spec_from_file_location("m", str(Path(__file__).resolve().parents[4] / "education/pilot-01/audio/mix.py")); M = importlib.util.module_from_spec(spec); spec.loader.exec_module(M)
SR = M.SR; DUR = 30.0; N = int(DUR * SR)
cue = json.loads(Path(sys.argv[1]).read_text()); nar = Path(sys.argv[2]); out = Path(sys.argv[3])

def felt(d):  # felt-tip glide: band-limited noise with slight scratch modulation
    t = M.T(d); return M.bp(M.noise(d), 1500, 5500) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.sin(np.pi * t / d) ** 0.6 * 0.22

def sfx(e):
    ty = e['type']
    if ty == 'ptt':   # push-to-talk: short squelch burst + key-up beep (radio voice packet leaves)
        sq = M.bp(M.noise(0.07), 900, 4500) * M.dec(int(0.07 * SR), 45) * 0.35
        return M.add(sq, np.pad(np.sin(2 * np.pi * 1450 * M.T(0.05)) * M.dec(int(0.05 * SR), 30) * 0.22, (int(0.06 * SR), 0)))
    if ty == 'buzz':  # soft phone vibration (not an alert tone): amplitude-modulated low hum
        d = 0.38; t = M.T(d); x = np.sin(2 * np.pi * 165 * t) * (0.55 + 0.45 * np.sin(2 * np.pi * 28 * t)) * np.minimum(1, t / 0.02) * M.dec(len(t), 5)
        return M.lp(x, 900) * 0.4
    if ty == 'tail':  # short receive tail as a call ends (generic, no device imitation)
        return M.bp(M.noise(0.12), 1200, 6000) * M.dec(int(0.12 * SR), 30) * 0.3
    if ty == 'rain':  # soft synthesised rain bed: band-limited noise + sparse droplet ticks, gentle fade in/out
        d = e['dur']; t = M.T(d); rng = np.random.default_rng(38); x = M.bp(M.noise(d), 400, 4500) * 0.35
        ticks = (rng.random(len(t)) > 0.9988).astype(float) * rng.uniform(0.3, 1.0, len(t)); x = x + M.hp(ticks, 2500) * 0.5
        return x * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.5).clip(0) * 0.5
    if ty == 'hiss':  # quiet open-squelch hiss: band-limited noise with soft fade in/out
        d = e['dur']; t = M.T(d); return M.bp(M.noise(d), 2000, 8000) * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.12).clip(0) * 0.5
    if ty == 'crackle':  # sparse ignition-like crackle: random short band-passed impulses (synthesised)
        d = e['dur']; t = M.T(d); rng = np.random.default_rng(39); imp = (rng.random(len(t)) > 0.9975).astype(float) * rng.uniform(0.4, 1.0, len(t))
        return M.bp(imp, 1500, 7000) * 3.0 * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.2).clip(0)
    if ty == 'hum':  # low mains-like hum with a few harmonics and a faint buzz (synthesised)
        d = e['dur']; t = M.T(d); x = sum(np.sin(2 * np.pi * 120 * k * t) / k for k in (1, 2, 3, 5)) + 0.15 * M.bp(M.noise(d), 600, 2400)
        return M.lp(x, 1400) * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.3).clip(0) * 0.3
    if ty == 'pttFail': return M.bp(M.noise(0.18), 1200, 6000) * M.dec(int(0.18 * SR), 14) * 0.3
    if ty == 'fizz':  # signal breaking up
        d = 0.45; x = M.bp(M.noise(d), 1500, 7000); g = (np.sin(2 * np.pi * 37 * M.T(d)) > 0.2).astype(float)
        return x * g * M.dec(len(x), 5) * 0.32
    if ty == 'offline': t = M.T(0.4); return np.sin(2 * np.pi * np.cumsum(330 - 160 * t / 0.4) / SR) * M.dec(len(t), 6) * 0.3
    if ty == 'stamp': t = M.T(0.12); return M.add(np.sin(2 * np.pi * np.cumsum(180 + 120 * np.exp(-t * 40)) / SR) * M.dec(len(t), 30) * 0.45, M.hp(M.noise(0.01), 2000) * 0.4)
    if ty == 'click': return M.add(M.hp(M.noise(0.008), 2500) * M.dec(int(0.008 * SR), 300) * 0.7, np.pad(M.hp(M.noise(0.008), 2500) * M.dec(int(0.008 * SR), 300) * 0.5, (int(0.05 * SR), 0)))
    if ty == 'sweep': return M.whooshf(500, 2500, e['dur']) * 0.3
    if ty == 'relay': return M.bell(M.midi(88), 0.3, 0.25)
    if ty == 'tick':  # soft clock tick while a message waits
        return M.hp(M.noise(0.006), 3500) * M.dec(int(0.006 * SR), 500) * 0.35 + np.sin(2 * np.pi * 2600 * M.T(0.006)) * 0.05
    if ty == 'clacks':  # rail clacks in pairs while the relay travels (style §7)
        d = e['dur']; o = np.zeros(int(d * SR) + 4000); k = 0; tt = 0.0
        while tt < d - 0.1:
            for off in (0.0, 0.09):
                c = M.bp(M.noise(0.025), 600, 3000) * M.dec(int(0.025 * SR), 120) * 0.5; i = int((tt + off) * SR); o[i:i + len(c)] += c
            tt += 0.42; k += 1
        return o * 0.6
    if ty == 'bar': return M.bell(M.midi([84, 88, 91, 96][e['step']]), 0.35, 0.35)
    if ty == 'retry': t = M.T(0.12); return np.sin(2 * np.pi * np.cumsum(520 - 200 * t / 0.12) / SR) * M.dec(len(t), 25) * 0.25
    if ty in ('pen', 'penShort'): return felt(e['dur'])
    if ty == 'land':
        t = M.T(0.35); thump = np.sin(2 * np.pi * np.cumsum(60 + 110 * np.exp(-t * 28)) / SR) * M.dec(len(t), 11) * 0.8
        return M.add(thump, M.marimba(M.midi(74), 0.4, 0.5), M.marimba(M.midi(81), 0.4, 0.3))
    if ty == 'chime':  # two-note station chime motif
        o = np.zeros(int(1.2 * SR)); a = M.bell(M.midi(81), 0.9, 0.45); b = M.bell(M.midi(76), 0.9, 0.4)
        o[:len(a)] += a; i = int(0.22 * SR); o[i:i + len(b)] += b[:len(o) - i]; return o
    if ty == 'slot': return M.hp(M.noise(0.012), 2500) * M.dec(int(0.012 * SR), 250) * 0.6
    if ty == 'stop': return M.marimba(M.midi(86), 0.25, 0.35)
    if ty == 'turn': return M.hp(M.noise(0.008), 3000) * M.dec(int(0.008 * SR), 350) * 0.5
    if ty == 'zip': return M.whooshf(600, 3200, 0.45) * 0.4
    if ty == 'thunk': t = M.T(0.15); return np.sin(2 * np.pi * np.cumsum(140 + 80 * np.exp(-t * 40)) / SR) * M.dec(len(t), 22) * 0.5
    if ty == 'callout': return M.whooshf(2500, 800, 0.35) * 0.25
    if ty == 'dots':
        d = e['dur']; o = np.zeros(int(d * SR) + 2000)
        for k in range(int(d / 0.11)): c = M.hp(M.noise(0.006), 2500) * M.dec(int(0.006 * SR), 400) * 0.35; i = int(k * 0.11 * SR); o[i:i + len(c)] += c
        return o
    raise ValueError(ty)

fx = np.zeros((2, N))
for e in cue['events']: M.place(fx, sfx(e), e['t'], e['gain'], 0.0)
# quiet bed: two soft sustained pad chords + three sparse glock glints in speech gaps (no repetitive beat)
mus = np.zeros((2, N))
M.place(mus, M.pad([M.midi(n) for n in (50, 57, 62, 65)], 15.5, 2.5, 3.0, 1100), 0.0, 0.20)
M.place(mus, M.pad([M.midi(n) for n in (53, 57, 60, 64)], 15.0, 3.0, 2.5, 1200), 14.5, 0.20)
for tt, m in ((4.33, 86), (17.05, 89), (26.14, 93)): M.place(mus, M.bell(M.midi(m), 1.2, 0.07), tt, 1.0, 0.0)
vo = np.zeros((2, N)); env = np.zeros(N); meta = json.loads((nar / 'narration_meta.json').read_text())
for ln in meta['lines']:
    x = M.hp(M.read_wav(nar / ln['file']), 90); x = x + 0.2 * M.bp(x, 2500, 5000); x = M.compress(x); x /= np.max(np.abs(x)) + 1e-9
    M.place(vo, x, ln['start'], 1.0); i0 = int(ln['start'] * SR); env[i0:i0 + len(x)] = 1
ka, kr = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.35 * SR))
sm = np.clip(np.maximum(lfilter([1 - kr], [1, -kr], env), lfilter([1 - ka], [1, -ka], env)), 0, 1)
musm = M.reverb(mus, 1.4, 0.22) * (1 - 0.7 * sm); fxm = M.reverb(fx, 0.7, 0.12) * (1 - 0.45 * sm); vom = M.reverb(vo, 0.45, 0.05)
mix = musm + fxm + 1.25 * vom
mix *= np.minimum(1, np.arange(N) / (0.01 * SR)) * np.minimum(1, (N - np.arange(N)) / (0.4 * SR))
mix = M.hp(mix, 30)
# soft-clip short transients before the sample-peak limiter (STYLE.md §7 note on inter-sample peaks)
mix = np.tanh(mix * 1.0)
mix *= 0.12 / np.sqrt(np.mean(mix ** 2)); mix = M.limiter(mix, 0.6)   # dense narration: 1 dB lower target + lower ceiling keeps the AAC true peak under -1 dBTP
rows = []
for ln in meta['lines']:
    i0, i1 = int(ln['start'] * SR), int((ln['start'] + ln['duration']) * SR)
    v = np.sqrt(np.mean(M.bp(1.25 * vom[0, i0:i1], 300, 4000) ** 2)); b = np.sqrt(np.mean(M.bp((musm + fxm)[0, i0:i1], 300, 4000) ** 2))
    rows.append({'id': ln['id'], 'start': ln['start'], 'end': ln['end'], 'text': ln['text'], 'speech_band_db': round(20 * np.log10(v / b), 1)})
    print(f"  {ln['id']} {ln['start']:5.2f}-{ln['end']:5.2f}s voice/bed {rows[-1]['speech_band_db']:5.1f} dB")
(out.parent / 'voice_balance.json').write_text(json.dumps(rows, indent=1))
with wave.open(str(out), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).T.copy().tobytes())
print('mix ->', out)
