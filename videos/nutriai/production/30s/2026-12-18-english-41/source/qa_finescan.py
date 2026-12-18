"""QA: fine cut scans on the isolated voice stem (build/voice.wav) for caption lines with no pause before them (english-41).
small.en transcribes stem cuts of 1.0 s starting every 0.04 s around the caption time; the spoken onset of a line's first word is taken
as the midpoint between the last cut whose transcript still starts with an earlier word and the next cut that starts with a word of the line.
Usage: python qa_finescan.py >> ../qa/sync-cuts.txt (needs faster-whisper and FFmpeg)."""
import json, os, re, subprocess, numpy as np
from faster_whisper import WhisperModel
here = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(here, 'timeline.json')))
SR = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(here, 'build', 'voice.wav'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                                 capture_output=True, check=True).stdout, dtype=np.float32)
m = WhisperModel('small.en', device='cpu', compute_type='int8')
norm = lambda w: re.sub(r"[^a-z0-9]", '', w.lower())
def words(a, L=1.0):
    segs, _ = m.transcribe(x[int(a * SR):int((a + L) * SR)], language='en', beam_size=5, vad_filter=False)
    return [norm(w) for w in ' '.join(s.text for s in segs).split() if norm(w)]
# lines checked here (no pause before them); a cut counts as "new" once its first word is the line's first word or a later word of the line
LINES = ['the calories?', 'one canned half', 'with its liquid.', 'about 24 calories.', 'about 73.', 'about 20.', 'soaked up sugar,', 'about 53.', 'or syrup,', 'that matches.', 'with CalMeter.']
ALIAS = {'one': ['one', '1'], 'calmeter': ['calmeter', 'cal', 'calmetre', 'meter']}
starts = {s: f0 / TL['fps'] for c in TL['captions'] for s, f0 in c['lines']}
print('\nFine scans for the lines with no pause before them (small.en on 1.0 s stem cuts every 0.04 s; onset = where the previous word stops appearing first):')
ok = 0
for line in LINES:
    t = starts[line]; ws = [norm(w) for w in line.split()]; ok_heads = set(sum((ALIAS.get(w, [w]) for w in ws), []))
    last_prev = None; first_new = None
    for a in np.round(np.arange(t - 0.4, t + 0.42, 0.04), 2):
        w = words(a); head = w[0] if w else ''
        if not head: continue  # an empty transcript says nothing either way
        if head not in ok_heads: last_prev = a
        elif last_prev is not None: first_new = (a, ' '.join(w[:3])); break  # first cut that starts inside the line after one that did not
    if last_prev is None or first_new is None: print(f'  {line:<22} no boundary found in {t - 0.4:.2f}..{t + 0.4:.2f} s  CHECK'); continue
    on = (last_prev + first_new[0]) / 2; d = t - on; ok += abs(d) <= 0.25
    print(f'  {line:<22} previous word first up to cuts from {last_prev:.2f} s, "{first_new[1]}" from {first_new[0]:.2f} s -> onset ~{on:.2f} s; caption {t:.2f} s  diff {d:+.2f}  {"OK" if abs(d) <= 0.25 else "CHECK"}')
print(f'{ok} of {len(LINES)} fine-scanned lines within +/- 0.25 s')
