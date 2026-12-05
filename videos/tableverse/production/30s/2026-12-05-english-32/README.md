# TableVerse — "Escape the Croc!" (fractions of a set by fair sharing: ⅓ of 15 = 5; three shares become three rows: 3 × 5 = 15) · batch 2026-12-05 · english-32 · 01

Deliverables (this folder):
- `tableverse-30s-english32-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english32-01-thumbnail.png` — frame 0 of the film (the winning cover candidate A of two): a scared
  frog clutching a stone with a purple croc's jaws wide open right behind it; headline "ESCAPE THE CROC!".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only, cover-sized), the only equations are the payoff sign (⅓ of 15 = 5, flipping to 3 × 5 = 15), hard cuts on the
beat grid (100 bpm: an 18-frame beat), 2× page texture for close shots, music ducked −11 dB under speech. Brief,
topic decision (fair sharing / fractions of a set instead of the covered 3 × 5 = 15 equal groups), cover comparison,
script, sources: `context/30-episode-escape-the-croc.md`. QA: `qa/QA.md`.
Code base: the approved english-31 renderer, book, lamp, bunting, captions, CTA card, floor props and baker (folded
flat in close shots); the frog puppet is the approved english-25 frog, adapted (`src/frog.mjs`: holding a stone, jump
legs, cap / bow tie / neckerchief). New: cut-paper croc with split-pin jaw, rounded throat and tongue, sly / wide /
ouch / dizzy / happy eyes and a chipped tooth (`src/croc.mjs`); stones, ripples, plops, the hollow home log with a
glowing door, fraction and number tags (`src/river.mjs`); jungle-river page print (sky, sun, leaf layers, vines,
waterfall, far bank, river strips, lilies); the sandy island; dealing flights, share rings, ⅓ tags, the sign and its
flip, throws into three coloured rows, the crossing, lunge, crunch burst, dizzy stars and bubbles; blurred cattail and
lily-pad foreground; river, chomp, stone-clack, hop-patter, crunch and bubble foley; music in E minor → G major at
100 bpm. `THUMB_CAND=B` renders the rejected cover candidate for comparison only; `HIDE_SUBJECT=1` renders frame 0
without the cover subject for the tonal-separation measurement. Encoder fix in `src/render.mjs`: RGB → YUV now uses
the BT.709 matrix that the stream is tagged with (see qa/QA.md).

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the croc's open jaws behind the frog with a stone; the jaws snap on "croc" (f16), the frog leaps clear (f13–31); headline folds (f26–40); the croc sinks to its eyes | "Escape the croc!" |
| 54–144 | cut: wide | river, island, heap, home log across the water; door glows (f54), dotted route (f58), heap tag 15 (f64); the frogs pop up and wave (f134–146) | "Build a path home with fifteen stones! Share them fairly between three frogs!" |
| 144–216 | cut: medium | the leader deals one stone to each frog: rounds 1 and 2 (f180, f198), count tags 1, 2 | "One! Two!" |
| 216–288 | cut: closer | rounds 3, 4, 5 (f216, f234, f252); the heap is empty; tags 5, 5, 5 | "Three! Four! Five!" |
| 288–378 | cut: medium | the three piles glow (f292–304), sparkle on "five each" (f323); ⅓ tags pop over each pile (f364–372) | "Three equal shares: five each! Each share is one third." |
| 378–450 | cut: wide | the sign "⅓ of 15 = 5" stands up on the far bank (f386–398) and glows on "five" (f423) | "One third of fifteen is five!" |
| 450–504 | cut: wide | each frog throws its 5 stones into the river: one coloured row each (plops f462–498) | |
| 504–594 | cut: wide | rows glow with a 5 tag each (f508–520); the sign flips to "3 × 5 = 15" (f538–550), ding (f574) | "Three rows of five: three times five is fifteen!" |
| 594–666 | cut: follow | the frogs hop the winding path of 15 stones home (from f596); the croc rises and opens wide at the far end (f650–664) | "Jump! Jump! Jump! Home!" |
| 666–720 | cut: punch-in | CRUNCH on the last stone (f668), starburst, tooth chips, camera jolt; ouch eyes, then dizzy spirals (f676) | "Crunch! Ouch, my teeth!" |
| 720–810 | cut: medium | the frogs laugh on their log, the baker cheers; the croc grins sheepishly and sinks (f784–806), bubbles | "Stones are not snacks, Croc!" |
| 810–900 | wide | page turns to the TableVerse card (f810–834); baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-05-english-32
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english32-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english32-01.mp4 54,144,216,288,378,450,504,594,666,720,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english32-01.mp4 build/stems/vo.wav
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, craft primitives, book,
  bunting, lamp, floor props, captions and CTA card reused from the approved earlier TableVerse episodes (same repo);
  the frog adapted from the approved english-25 frog; the croc, river page, island, stones, log, tags, sign and
  foreground are new. App icon = verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: England NC KS1–2 (Year 2: "recognise, find, name and write fractions 1/3 … of a … set of objects", unit
  fractions connected to equal sharing; Year 3: fractions of a discrete set of objects); CCSS 3.OA.A.2 ("the number of
  objects in each share when … partitioned equally") — see context/30.
