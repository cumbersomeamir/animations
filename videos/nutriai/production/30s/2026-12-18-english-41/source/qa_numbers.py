"""QA: spoken numbers on the pre-master stems (english-41). Each number's start comes from small.en cuts of the voice stem (build/voice.wav)
every 0.02 s after the preceding word ("the cut stops starting with the previous word"); its end is the last 10 ms frame above -40 dBFS before the
next pause of 60 ms or more. Reports voice vs background (build/mix.wav - voice) in that window and any foley event placed inside it.
Usage: python qa_numbers.py > ../qa/spoken-numbers-balance.txt (needs faster-whisper and FFmpeg)."""
import json, os, re, subprocess, numpy as np
from faster_whisper import WhisperModel
here = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(os.path.join(here, 'timeline.json')))
load = lambda n, sr: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(here, 'build', n), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32)
v16 = load('voice.wav', 16000); v = load('voice.wav', 48000); mx = load('mix.wav', 48000); bg = mx - v
m = WhisperModel('small.en', device='cpu', compute_type='int8'); norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower())
def head(a):
    segs, _ = m.transcribe(v16[int(a * 16000):int((a + 1.0) * 16000)], language='en', beam_size=5, vad_filter=False)
    w = [norm(t) for t in ' '.join(s.text for s in segs).split() if norm(t)]; return w[0] if w else ''
H = 480; db = np.array([20 * np.log10(np.sqrt(np.mean(v[i:i + H] ** 2)) + 1e-9) for i in range(0, len(v) - H, H)])
def end_of_speech(t):
    i = int(t * 100); quiet = 0
    while i < len(db):
        quiet = quiet + 1 if db[i] < -40 else 0
        if quiet >= 6: return (i - 5) / 100
        i += 1
    return len(db) / 100
lvl = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
# (label, previous word as small.en spells it, words that count as the number, scan from s)
NUM = [('three times (the calories)', ['same', 'peach', 'half'], ['three', '3', 'times'], 1.20), ('one (canned half)', ['usda', 'sda', 'da', 'a'], ['one', '1'], 4.60),
       ('twenty-four', ['about'], ['24', 'twentyfour', 'twenty', 'calories'], 8.05), ('seventy-three', ['about'], ['73', 'seventythree', 'seventy'], 10.99),
       ('twenty', ['about'], ['20', 'twenty'], 14.58), ('fifty-three', ['about'], ['53', 'fiftythree', 'fifty'], 18.02)]
fx = [(TL['events'][s['ev']] / TL['fps'], s['type'], s.get('dur')) for s in TL['sfx']]
print('Spoken numbers: voice vs background (mix - voice) on the pre-master stems. Start from small.en cuts of the voice stem every 0.02 s (where the previous word stops');
print('appearing first), end = last frame above -40 dBFS before the next >= 60 ms pause; not from full-mix word timestamps.')
for name, prev, nums, t0 in NUM:
    a = t0; last = None
    while a < t0 + 0.9:
        h = head(a)
        if h in nums: break
        if h: last = a
        a = round(a + 0.02, 2)
    if last is None:  # the number follows a pause: start = first frame above -40 dBFS from the scan start
        i = int(t0 * 100)
        while db[i] < -40: i += 1
        s = i / 100
    else: s = (last + a) / 2
    e = end_of_speech(s + 0.15)
    if name.startswith('one'): e = min(e, s + 0.3)  # "one canned half" runs on without a pause; 0.3 s covers "one"
    i0, i1 = int(s * 48000), int(e * 48000); vb, bb = lvl(v[i0:i1]), lvl(bg[i0:i1]); pk = 20 * np.log10(np.max(np.abs(bg[i0:i1])) + 1e-9)
    hits = [f'{k} at {t:.2f}s' for t, k, d in fx if t < e and t + (d or 0.3) > s]
    print(f'"{name}"'.ljust(30) + f'{s:6.2f}-{e:5.2f}s  voice {vb:6.1f} dBFS  background {bb:6.1f} dBFS (peak {pk:6.1f})  ratio {vb - bb:5.1f} dB  foley: {", ".join(hits) or "none"}')
