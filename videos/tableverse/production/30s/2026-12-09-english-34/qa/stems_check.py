"""Stem checks for tableverse-30s-english34-01 (run from the episode folder after audio/build_audio.py):
  python -I qa/stems_check.py  -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
Integrated loudness per stem (ffmpeg ebur128), VO-stem silence in every narration-free gap, and the VO level above the
music inside every spoken line (RMS over the clip span, both stems as mixed)."""
import json, subprocess
import numpy as np
from scipy.io import wavfile

def lufs(p):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    s = out[out.rfind('Summary:'):]
    i = [l.strip() for l in s.splitlines() if l.strip().startswith('I:')][0]
    pk = [l.strip() for l in s.splitlines() if l.strip().startswith('Peak:')][0]
    return i, pk

def load(p):
    sr, x = wavfile.read(p)
    x = x.astype(np.float64)
    if x.dtype != np.float32 and np.abs(x).max() > 2: x /= 32768.0
    if x.ndim > 1: x = x.mean(1)
    return sr, x

with open('qa/stem_loudness.txt', 'w') as fo:
    for s in ['vo', 'sfx', 'music']:
        i, pk = lufs(f'build/stems/{s}.wav')
        fo.write(f'{s}:  {i}  true {pk}\n')
    spans = json.load(open('build/vo_spans.json'))
    sr, vo = load('build/stems/vo.wav'); _, mu = load('build/stems/music.wav')
    fo.write('VO RMS above music RMS inside each spoken line (stems as mixed):\n')
    for sp in spans:
        a, b = int(sp['start'] * sr), int(sp['end'] * sr)
        v = 20 * np.log10(np.sqrt((vo[a:b] ** 2).mean()) + 1e-12); m = 20 * np.log10(np.sqrt((mu[a:b] ** 2).mean()) + 1e-12)
        fo.write(f"  {sp['id']:4s} {sp['start']:6.2f}-{sp['end']:6.2f} s  VO {v:6.1f} dBFS  music {m:6.1f} dBFS  margin {v - m:5.1f} dB\n")

with open('qa/vo_stem_gaps.txt', 'w') as fo:
    fo.write('VO stem (build/stems/vo.wav): peak level inside every narration-free gap (2 ms excluded at each clip edge)\n')
    sr, vo = load('build/stems/vo.wav'); dur = len(vo) / sr
    spans = sorted(json.load(open('build/vo_spans.json')), key=lambda s: s['start'])
    edges = [0.0] + [t for s in spans for t in (s['start'], s['end'])] + [dur]
    for a, b in zip(edges[0::2], edges[1::2]):
        x = vo[int((a + 0.002) * sr):int((b - 0.002) * sr)] if b - a > 0.004 else np.zeros(1)
        fo.write(f'  gap {a:6.2f}-{b:6.2f} s ({(b - a) * 30:5.1f} frames): gap peak {np.abs(x).max():.6f}\n')
    ok = all(s2['start'] >= s1['end'] for s1, s2 in zip(spans, spans[1:]))
    fo.write(f'clips never overlap: {ok}\n')
