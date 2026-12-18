"""Windowed ASR (faster-whisper base.en): cut each short narration line out of the delivered MP4 with its neighbouring
gap (from the end of the previous line to the start of the next) and transcribe that window alone. Long-form Whisper can
skip a lone one-word line; this shows whether the word itself is audible in the final mix.
Usage: <venv>/bin/python -I qa/asr_clip_windows.py <model-cache> <mp4> build/vo_spans.json [ids...]"""
import json, sys, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("base.en", device="cpu", compute_type="int8", download_root=sys.argv[1])
mp4, spans = sys.argv[2], json.load(open(sys.argv[3]))
ids = sys.argv[4:] or [s["id"] for s in spans]
for i, s in enumerate(spans):
    if s["id"] not in ids:
        continue
    a = spans[i - 1]["end"] + 0.05 if i else 0.0
    b = spans[i + 1]["start"] - 0.05 if i + 1 < len(spans) else 30.0
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", mp4, "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, dtype=np.float32), word_timestamps=True, beam_size=5)
    words = [(w.word.strip(), a + w.start) for sg in segs for w in sg.words]
    print(f"{s['id']:4s} window {a:6.2f}-{b:6.2f}s (line {s['start']:.2f}-{s['end']:.2f}) -> " + (' | '.join(f"{w}@{t:.2f}" for w, t in words) or "[NO WORDS]"))
