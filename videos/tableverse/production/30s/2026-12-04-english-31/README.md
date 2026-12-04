# TableVerse — "Seven Crabs Save the Castle" (prime numbers: 7 cannot make equal rows of 2–6; only 1 × 7 works) · batch 2026-12-04 · english-31 · 01

Deliverables (this folder):
- `tableverse-30s-english31-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english31-01-thumbnail.png` — frame 0 of the film (the winning cover candidate A of two): a
  determined captain crab, claws up, in front of a looming wave; headline "SAVE THE CASTLE!".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only, cover-sized), the only equation is the payoff sign, hard cuts on the beat grid (100 bpm here: an 18-frame beat),
2× page texture for close shots, music ducked −11 dB under speech. Brief, topic decision (prime numbers instead of the
covered 4 × 3 = 12 equal groups), cover comparison, script, sources: `context/29-episode-seven-crabs.md`. QA:
`qa/QA.md`.
Code base: the approved english-30 renderer, book, lamp, bunting, captions, CTA card, floor props and baker (folded
flat in close shots). New: cut-paper crab with split-pin claws, captain's cap, whistle, eyes/mouth acting, rain cloud
and fish hat (`src/crab.mjs`); sandcastle, layered wave with a curling foam lip, splash and foam wash (`src/beach.mjs`);
beach page print (sky, sun, gulls, sea, sand, starfish, shells); row formations with dashed gaps, red X stamps and the
left-over spotlight; the sign 7 = 1 × 7 with a PRIME! stamp; the crab wall, crash and fish; blurred bucket-and-spade
foreground; surf, scuttle, buzzer, claw-snap and crash foley; music in A minor → C major at 100 bpm. `THUMB_CAND=B`
renders the rejected cover candidate for comparison only; `HIDE_SUBJECT=1` renders frame 0 without the cover subject
for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–72 | close (frame 0 = thumbnail), pull back from f34 | the captain under the curling wave; claw snaps (f4, f12); looks back at the wave (f36); headline folds (f30–44); whistle (f70); the castle comes into view | "Save the castle! A big wave is coming!" |
| 72–162 | cut: wide | six more crabs pop out of the sand (f86–101), seven in all; panic scurry (f112–150) | "Quick! Seven crabs, make equal rows!" |
| 162–252 | cut: medium | rows of two form (f168–186): 2, 2, 2 and one crab alone in a red dashed gap (f200) | "Two in each row? One crab is left over!" |
| 252–324 | cut: medium | rows of three (f258–276): 3, 3 and one left over again; rain cloud (f290) | "Three in each row? Left over again!" |
| 324–360 | cut: close | rows of four: 4 + 3, a gap, red X + buzzer (f340) | "Four? Nope!" |
| 360–396 | cut: close | rows of five: 5 + 2, three X's (f376) | "Five? Nope!" |
| 396–432 | cut: close | rows of six: 6 + 1, five X's (f410) | "Six? Nope!" |
| 432–522 | cut: wide | one long row of seven forms (f440–470); ding + glow (f477) | "Only one long row of seven works!" |
| 522–612 | cut: medium | the sign 7 = 1 × 7 stands up (f526–540), PRIME! stamp (f541); "1" glows (f569), "7" glows (f601) | "Seven is a prime number: just one times… seven!" |
| 612–666 | cut: wide | the wave towers; the crabs reach out and lock claws (f635); drum roll; the lip topples (f646–666) | "Crab wall! Hold on tight!" |
| 666–720 | cut: punch-in | crash + splash on the crab wall (f666), camera shake; the foam stops at their feet and recedes (f690–720) | |
| 720–756 | cut: medium | confetti, the baker cheers; the sign folds away; a fish leaps out of the foam and lands on the captain's head (f730–752, boing) | "Castle saved!" |
| 756–810 | cut: close | the captain wears the fish like a hat; it flops twice (f764, f782) | "Nice hat, Captain!" |
| 810–900 | wide | page turns to the TableVerse card (f810–834); baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-04-english-31
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english31-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english31-01.mp4 72,162,252,324,360,396,432,522,612,666,720,756,810 18
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, craft primitives, book,
  bunting, lamp, floor props, captions and CTA card reused from the approved earlier TableVerse episodes (same repo); the
  crabs, beach, wave, castle, sign and foreground are new. App icon = verified asset `videos/tableverse/assets/icon.png`
  (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: England NC KS1–2 (Year 5: prime numbers; "establish whether a number up to 100 is prime"); CCSS 4.OA.B.4
  ("Determine whether a given whole number in the range 1–100 is prime or composite") — see context/29.
