# TableVerse — "Light the Bridge!" (counting in twos on a number line: a 14 m bridge with a post every 2 m is 7 jumps of 2 m, 7 × 2 = 14, but 8 posts — always one more post than jumps; 4 wagons × 2 lanterns = 8 lanterns, just right) · batch 2026-12-09 · english-34 · 01

Deliverables (this folder):
- `tableverse-30s-english34-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english34-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). A
  frightened fox, fur on end, at the mouth of a pitch-dark bridge, two glowing eyes on the next post; headline "TOO
  DARK!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation cards: the maths is shown by the number line itself (tags 0–14, jump arcs 1–7, post counters 1–8, "+1")
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames)
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (jumps and posts on a number line instead of the covered 4 × 2 equal groups), the cover
comparison, the script and the sources are in `context/32-episode-light-the-bridge.md`. The QA report is `qa/QA.md`.

Code base: the approved english-33 renderer (with the BT.709 colour-matrix fix), book, lamp, bunting, captions, CTA
card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/fox.mjs`: a cut-paper fox (eyes, mouth, brows, bristling fur, swishing tail, arm poses) carrying a lantern stick
  with up to 8 lanterns; fox kits peeking over a wagon rim.
- `src/bridge.mjs`: paper lanterns (unlit/lit, additive halo), bridge posts with hook arms, number tags, little wagons
  with two lantern poles each, and a sleepy owl (eyes open/half/closed/wide, glowing eyes in the dark).
- The night page print (stars, crescent moon, clouds, pine hills, the gorge with a river, two cliffs, the plank bridge
  with rope rails and 8 posts) and a blurred reeds-and-fireflies foreground.
- A per-frame darkness layer with light holes cut by every lit lantern (wagons, stick, posts, in-flight), so the bridge
  brightens post by post.
- Actions: the fright jump and the owl reveal; the 14 m arrow, tags and 2 m bracket; the wagon bounce and lantern
  flashes; lanterns hopping wagon → stick → post; 7 hops with dashed arcs; "Done!"; the uh-oh with the "1" tag; the dark
  start with a dashed "?" lantern on post 0; post counters 1–8; glowing jump arcs 1–7; the zip back; "+1"; the eighth
  lantern; the wagons crossing.
- Music in A minor → C major at 100 bpm (it stops dead on "Uh-oh!"), with crickets, hoot, creak, glow, clink, chime,
  tick, blip, zip and roll foley (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject, for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the fox at the dark bridge, glowing eyes on post 1. The eyes blink (f17) and hoot (f20); the fox leaps with fur on end (f18–34); it's a sleepy owl, who flaps onto post 0 (f26–44). The headline folds away (f26–40) | "Too dark to cross!" |
| 54–162 | cut: wide | the bridge over the gorge. A 14 m arrow draws along it (f56–76), tags 0, 2 … 14 pop under the posts (f109–130), a 2 m bracket (f126) | "Fourteen metres of bridge, with a post every two metres." |
| 162–252 | cut: medium on the cliff path | the four wagons bounce (f163–175), kits peeking out; each lantern pair flashes (f184–196); all 8 lanterns hop onto the fox's stick (f216–237) | "Four wagons, two lanterns each: eight lanterns!" |
| 252–288 | cut: close | the fox at post 0 points along the bridge (f262) and crouches (f280–292) | "Hang one every two metres:" |
| 288–432 | cut: follow | 7 hops of 2 m landing on the count words (f306, 324 … 414); each landing hangs a lantern on the post (+3 f), with a chime and a dashed arc | "Two! Four! Six! Eight! Ten! Twelve! Fourteen!" |
| 432–486 | cut: medium at the far end | the whole bridge lit but the start; the fox dusts its paws (f477) | "Seven jumps of two. Done!" |
| 486–522 | cut: close | the fox lifts its stick: one lantern left (f498), a yellow "1" pops (f514) | "Uh-oh! One lantern left…" |
| 522–576 | cut: close at the start | post 0 dark, the owl's eyes glowing, the kits shivering; a dashed "?" lantern on post 0 (f548); hoot (f570) | "…and the start is still dark!" |
| 576–666 | cut: wide | counters 1–8 pop over the posts (f600–635) | "Count the posts:" "Eight!" |
| 666–720 | cut: punch in on the arcs | jump arcs 1–7 glow (f668–680), the posts glow (f691); the fox zips back to post 0 (f698–716) | "Seven jumps, but eight posts:" |
| 720–756 | cut: close at the start | "+1" pops at post 0 (f729); the eighth lantern goes on (f742); the kits cheer | "…always one more post!" |
| 756–810 | cut: wide | the whole bridge glows; the wagons roll across (f762–806); the owl hoots happily | "Eight lanterns: just right!" |
| 810–900 | wide | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-09-english-34
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english34-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english34-01.mp4 54,162,252,288,432,486,522,576,666,720,756,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english34-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, lamp,
    floor props, captions and CTA card.
  - New in this episode: the fox, kits, wagons, lanterns, posts, tags, owl, night page and foreground.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/32):
  - England NC KS1–2, Year 2: "count in steps of 2, 3, and 5 from 0…"; "identify, represent and estimate numbers using
    different representations, including the number line"; "recall and use multiplication and division facts for the
    2, 5 and 10 multiplication tables…"; "…measure length/height in any direction (m/cm)…".
  - CCSS 2.MD.B.6: "Represent whole numbers as lengths from 0 on a number line diagram with equally spaced points
    corresponding to the numbers 0, 1, 2, ..."
