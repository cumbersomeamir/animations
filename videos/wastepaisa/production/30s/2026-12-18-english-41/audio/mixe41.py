#!/usr/bin/env python3
"""english-41 episode 01 audio (retired lobster float rope woven into doormats, English): accepted voice-forward mix (subtle pad, no loops), copied from english-40 mixe40.py (chords and cues re-timed to this episode)
(instruments reused from education/pilot-01/audio/synth.py, numpy synthesis, fixed seed) -> audio/mix.wav,
48 kHz stereo, exactly 30.000 s (1,440,000 samples), two-pass loudnorm -15 LUFS / -1.5 dBTP."""
import importlib.util, json, os, re, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('syn', os.path.join(HERE, '../../../../education/pilot-01/audio/synth.py'))
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
SR, N = 48000, 1440000
music, sfx, voice, speech = np.zeros((N + SR, 2)), np.zeros((N + SR, 2)), np.zeros((N, 2)), np.zeros(N)
tim = json.load(open(os.path.join(HERE, 'narration', 'timing.json')))
for L in tim['lines']:
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-i', os.path.join(HERE, 'narration', L['id'] + '.wav'), '-ar', str(SR), '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(pcm, np.int16).astype(np.float64) / 32768; i = int(round(L['start'] * SR))
    voice[i:i + len(a)] += a[:, None][: N - i]; speech[i:i + len(a)] = 1
# SFX that coincide with a line's first word are kept low (ASR on the export showed onsets masked otherwise)
# music: subtle evolving pad, slow chord changes, no rhythmic loop; soft resolve under the CTA
chords = [(0.0, ['E3', 'G3', 'B3', 'F#4']), (3.0, ['C3', 'E3', 'G3', 'B3']), (7.62, ['A2', 'E3', 'G3', 'C4']), (10.72, ['F3', 'A3', 'C4', 'E4']), (14.86, ['D3', 'F#3', 'A3', 'E4']), (17.9, ['G3', 'B3', 'D4', 'F#4']), (21.2, ['C3', 'E3', 'G3', 'D4']), (24.3, ['A2', 'E3', 'A3', 'C4']), (27.0, ['G3', 'B3', 'D4', 'A4'])]
for i, (t0, tones) in enumerate(chords):
    dur = (chords[i + 1][0] if i + 1 < len(chords) else 30.0) - t0 + 1.2
    S.add(music, S.pad([S.hz(x) for x in tones], dur, attack=1.2, release=1.4), max(0, t0 - 0.6), 0.09)
for k, nt in enumerate(['C5', 'F5', 'A5']): S.add(music, S.bell(S.hz(nt), 2.4, 0.4), 27.0 + k * 0.08, 0.07, (k - 1) * 0.4)
m = music[:N]; f = int(0.8 * SR); m[-f:] *= np.linspace(1, 0, f)[:, None]
m = S.lowpass(m[:, 0], 3500)[:, None] * np.array([[1.0, 0.0]]) + S.lowpass(m[:, 1], 3500)[:, None] * np.array([[0.0, 1.0]])
pin = lambda: S.mx((S.tap(1800, 0.06), 0.8), (S.thud(260, 0.08), 0.5))
drop = lambda: S.mx((S.tap(520, 0.1), 0.7), (S.thud(160, 0.12), 0.5))
paper = lambda d=0.3: S.sweep_noise(int(d * SR), 1500, 5000, 0.6) * np.hanning(int(d * SR))
stampfx = lambda: S.mx((S.thud(80, 0.28), 0.9), (S.tap(700, 0.1), 0.6))
clank = lambda f=900: S.mx((S.tink(f, 0.35), 0.7), (S.thud(140, 0.15), 0.6))
canhit = lambda: S.mx((S.tink(2600, 0.3), 0.6), (S.tink(3900, 0.25), 0.3), (S.tap(600, 0.08), 0.6))
grind = lambda d: S.bandnoise(int(d * SR), 200, 2500) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 18 * np.arange(int(d * SR)) / SR))) * np.hanning(int(d * SR))
scan = lambda d: (np.sin(2 * np.pi * np.cumsum(np.linspace(600, 1400, int(d * SR))) / SR) * 0.4 + S.bandnoise(int(d * SR), 2000, 7000) * 0.3) * np.hanning(int(d * SR))
ping = lambda f=1800: S.bell(f, 0.6, 0.3)
tick = lambda: S.tap(2200, 0.05)
pop = lambda: S.mx((S.tap(900, 0.06), 0.6), (S.thud(160, 0.12), 0.4))
sizzle = lambda d: S.bandnoise(int(d * SR), 3000, 9000) * (0.7 + 0.3 * np.random.default_rng(5).random(int(d * SR))) * np.hanning(int(d * SR))
pour = lambda d: S.bandnoise(int(d * SR), 250, 1100) * (0.55 + 0.45 * np.sin(2 * np.pi * 7 * np.arange(int(d * SR)) / SR)) * np.hanning(int(d * SR))
hum = lambda d: S.bandnoise(int(d * SR), 70, 260) * np.hanning(int(d * SR))
capclick = lambda: S.mx((S.tap(1500, 0.05), 0.7), (S.tap(900, 0.05), 0.4))
metalclink = lambda f=2400: S.mx((S.tink(f, 0.3), 0.6), (S.tink(f * 1.5, 0.22), 0.3), (S.tap(700, 0.05), 0.5))
shear = lambda: S.mx((S.thud(120, 0.12), 0.6), (S.tap(1800, 0.05), 0.6))
beep = lambda f=2600: S.bell(f, 0.25, 0.15)
beep = lambda f=2600: S.bell(f, 0.22, 0.12)
stampfx2 = lambda: S.mx((S.thud(90, 0.22), 0.9), (S.tap(700, 0.08), 0.5))
# SFX are kept off spoken words where they could mask them (lessons from hindi-03/04, feedback-05, english-13/14); visual events on words stay silent
knock = lambda f=520: S.mx((S.tap(f, 0.06), 0.7), (S.thud(180, 0.08), 0.4))
rustle = lambda: S.mx((S.tap(1700, 0.04), 0.4), (S.tap(1200, 0.05), 0.35), (S.thud(200, 0.06), 0.3))
cues = [(0.5, S.mx((S.tap(1700, 0.04), 0.4), (S.thud(160, 0.08), 0.3)), 0.025, 0.0, 'a glint runs round the mat border (short and low: it lands inside line 1)'),
        (2.98, S.whoosh(0.2, 350, 1200), 0.035, -0.1, 'down to the sea floor: traps and floating rope (between lines 1 and 2)'),
        (7.55, S.whoosh(0.2, 300, 1100), 0.035, 0.0, 'to the rope buyback and scale (between lines 2 and 3)'),
        (10.66, S.mx((S.tap(1300, 0.04), 0.45), (S.thud(170, 0.08), 0.35)), 0.045, 0.1, 'the weaving frame lands (between lines 3 and 4)'),
        (14.76, S.whoosh(0.18, 400, 1300), 0.035, -0.1, 'to the buyer (between lines 4 and 5)'),
        (17.78, S.whoosh(0.18, 380, 1250), 0.035, 0.1, 'to money in (between lines 5 and 6)'),
        (21.24, S.mx((S.tap(1100, 0.04), 0.35), (S.thud(170, 0.06), 0.3)), 0.03, 0.1, 'the shoppers side opens (between lines 6 and 7)'),
        (24.25, pop(), 0.04, -0.2, 'cost-per-mat ticket and the costs section (between lines 7 and 8)'),
        (27.05, pop(), 0.3, 0.0, 'WastePaisa icon pops')]
for t, sig, gn, pan, _ in cues: S.add(sfx, sig, t, gn, pan)
sx = sfx[:N]
g, duck = 0.0, np.zeros(N); a_c, r_c = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.1 * SR))
tgt = np.roll(speech, -int(0.06 * SR)); tgt[-int(0.06 * SR):] = 0
for i in range(N): c = a_c if tgt[i] > g else r_c; g = c * g + (1 - c) * tgt[i]; duck[i] = g
mix = voice * 1.35 + m * 0.28 * (10 ** (-10 * duck / 20))[:, None] + sx * 0.4 * (10 ** (-7 * duck / 20))[:, None]
pre, out = os.path.join(HERE, 'mix-pre.wav'), os.path.join(HERE, 'mix.wav')
def write(p, a):
    with wave.open(p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
write(pre, mix * 0.7 / np.abs(mix).max())
LN = 'loudnorm=I=-15:TP=-1.5:LRA=11'
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', pre, '-af', LN + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True)
J = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S).group(0))
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-i', pre, '-af', f"{LN}:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample={SR}",
                      '-ac', '2', '-f', 's16le', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float64).reshape(-1, 2) / 32768
a = a[:N] if len(a) >= N else np.vstack([a, np.zeros((N - len(a), 2))])
write(out, a); os.remove(pre)
json.dump({'sfx_cues': [(c[0], c[4]) for c in cues], 'samples': len(a), 'loudnorm_first_pass': J}, open(os.path.join(HERE, 'cues.json'), 'w'), indent=1)
print('mix', len(a), 'samples; first-pass input_i', J['input_i'])
