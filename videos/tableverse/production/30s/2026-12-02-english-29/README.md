# TableVerse — "Only 7 Guests?" (pictogram key: each balloon means 5 guests, 7 × 5 = 35) · batch 2026-12-02 · english-29 · 01

Deliverables (this folder):
- `tableverse-30s-english29-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english29-01-thumbnail.png` — frame 0 of the film (the hook image is the thumbnail; the winning
  candidate A of two): Rocco the raccoon chef holding up his tiny cake, headline "ONLY 7 GUESTS?".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only — larger than usual on the user's thumbnail direction), the only equation is the payoff sign, hard cuts on the beat
grid (75 bpm here: a 24-frame beat fits the long counted words), 2× page texture for close shots, music ducked −11 dB
under speech. Brief, topic decision (pictogram key instead of the covered three groups of five), thumbnail comparison,
script, sources: `context/27-episode-only-7-guests.md`. QA: `qa/QA.md`.
Code base: the approved english-25/28 renderer, book, lamp, bunting, captions, CTA card, floor props and baker (folded
flat in close shots); new: cut-paper raccoon chef Rocco, identical party-hat guest heads, chart balloons, tiny and giant
cakes (`src/raccoon.mjs`); party-room page with the chart and its key; balloon pops with guests tumbling into columns;
the payoff sign; the comic stare; the rolling giant cake; confetti; party-balloon foreground; party-horn foley; music
in D major at 75 bpm. `THUMB_CAND=B` renders the rejected frame-zero candidate for comparison only;
`HIDE_SUBJECT=1` renders frame 0 without Rocco for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 24-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–48 | close → pull back (frame 0 = thumbnail) | Rocco + tiny cake; headline folds (f30–44); pull back to the chart | "Rocco baked a cake for seven guests." |
| 48–96 | cut: chart | Rocco counts the 7 balloons (f52–76) | "But wait!…" |
| 96–168 | cut: close on the key | the key glows (f100); one balloon = 5 heads pop in (f139–151) | "…The key says each balloon means five guests!" |
| 168–240 | cut: wide | the party room, chart above, empty floor space | "Pop the balloons and count by fives!" |
| 240–408 | cut: wide | balloon k pops on f240 + 24k; its 5 guests tumble into the column below | "Five! … Thirty-five!" |
| 408–504 | cut: medium | the balloons glow in turn; sign 7 × 5 = 35 (f444) | "Seven balloons times five is thirty-five guests!" |
| 504–552 | cut: close | 35 guests stare (f512); Rocco gulps, sweats | "That tiny cake won't do!" |
| 552–624 | cut: wide | the giant cake rolls in on its trolley (f566–606) | "Roll in the giant cake!" |
| 624–816 | cut: wide | candles (f628), party horn, confetti (f652), everyone cheers | "Happy birthday, Rocco!" |
| 816–900 | wide | page turns to the TableVerse card; baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-02-english-29
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (~80 s on 4 cores; frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english29-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english29-01.mp4 48,96,168,240,408,504,552,624,816 24   # cut QA
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected candidate, for comparison only
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, craft primitives, book,
  bunting, lamp, floor props, captions and CTA card reused from the approved earlier TableVerse episodes (same repo);
  raccoons, balloons, chart, cakes, sign, confetti and foreground are new. App icon = verified asset
  `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: England NC KS1–2 (Year 2–3 statistics, pictograms with scales); CCSS 3.MD.B.3 — see context/27.
