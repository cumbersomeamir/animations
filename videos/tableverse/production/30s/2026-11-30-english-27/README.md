# TableVerse — "Can We Reach Pip?" (3 times as far, 3 times as many lanterns: 3 × 7 = 21) · batch 2026-11-30 · english-27 · 01

Deliverables (this folder):
- `tableverse-30s-english27-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english27-01-thumbnail.png` — frame 0 of the film (the hook image is the thumbnail): a cave cut-away
  with the bat family under the rim and baby bat Pip far below; headline "PIP IS STUCK!".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only), the only equation is the payoff sign, hard cuts on the 100 bpm beat grid, 2× page texture for close shots, music
ducked −11 dB under speech. Brief, topic decision (multiplicative comparison instead of the covered four groups of
three), script, sources: `context/25-episode-can-we-reach-pip.md`. QA: `qa/QA.md`.
Code base: the approved english-25/26 renderer, book, lamp, bunting, captions, CTA card and baker (folded flat in close
shots); new: cut-paper bat puppets (hanging upside down or flying, wing beats on split pins) and paper lanterns
(`src/bat.mjs`); cave cut-away page (rim with stalactites, crystals, glowing mushrooms, first ledge, Pip's ledge);
test chain that feeds down from the rim; span copies with numbered brackets; flown-in rescue chains; one-vs-three
comparison glows; Pip's climb with lantern flashes and a tracking camera; hug and loop; stalagmite foreground; clink and
flutter foley; music in A minor → A major. The bakery floor props are left out (the close shots look down onto the
floor page).

## Shot / scene table (frames @ 30 fps; cuts on the beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | wide (frame 0 = thumbnail) | the cave; the family worried; Pip far below; headline folds (f36–50) | "Oh no! Our Pip is stuck…" |
| 54–90 | cut: close | Pip waves and squeaks (f64) | "…way down there!" |
| 90–198 | cut: medium | the 7-lantern chain feeds down, lanterns light (f86–160); stops level with the first ledge (f160) | "Our lantern chain has seven lanterns, but it only reaches the first ledge." |
| 198–270 | cut: wide | span 1 glows (f206); copies 2 and 3 slide down (f216, f234) to Pip's level (f246) | "Pip is three times as far down!" |
| 270–414 | cut: medium-wide on the line | three kids fly off, then fly chains in and clip them (f324, f360, f396) | "So we need three chains of seven." "Seven! Fourteen! Twenty-one!" |
| 414–540 | cut: wide | one chain glows (f434), then the three chains (f446–462); sign 3 × 7 = 21 (f490) | "Three times as many lanterns: three times seven is twenty-one!" |
| 540–576 | cut: close | Pip hops onto the bottom lantern (f572) | "Grab on, Pip!" |
| 576–666 | cut: tracking up | Pip climbs the 21 lanterns to the top (f588–654) | "Up you come!" |
| 666–810 | cut: wide | hug (f672), loop round the cave (f700–760), everyone hangs up again | "Hooray! You are safe, Pip!" |
| 810–900 | wide | page turns to the TableVerse card; baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-11-30-english-27
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (~75 s on 4 cores; frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english27-01-thumbnail.png   # = frame 0
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english27-01.mp4 54,90,198,270,414,540,576,666,810   # cut QA
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, craft primitives, book,
  bunting, lamp, captions and CTA card reused from the approved earlier TableVerse episodes (same repo); bats, lanterns,
  cave, chains, brackets, sign and foreground are new. App icon = verified asset `videos/tableverse/assets/icon.png`
  (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: CCSS 4.OA.A.1, 4.OA.A.2, Table 2 "Compare"; England NC KS1–2 (Years 3–4 scaling problems) — see context/25.
