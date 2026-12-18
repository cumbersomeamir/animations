# TableVerse — "Not Ivy, IV!" (reading Roman numerals: the night train's carriages each need IV lanterns; the red raccoon reads "Ivy?" and stuffs his carriage with ivy, the teal raccoon sees VI, hangs six and the rail snaps; a pop-up card shows V is five, and an I in FRONT of the V takes one away — 1, 2, 3, 4 — IV is four; three raccoons hang four lanterns each and the train rolls off; "I before V? One less: four! I after V? One more: six!") · batch 2026-12-18 · english-41 · 01

Deliverables (this folder):
- `tableverse-30s-english41-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english41-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). Close
  on the red raccoon scratching his head under his carriage's brass "IV" plaque; headline "WHAT'S / IV?".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text; the count is a caption that grows ("1" → "1, 2, 3, 4!"), and the payoff caption says the rule in
  words ("I before V: 4! / I after V: 6!")
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech; sound effects kept off the one-word lines (the english-40 lesson)

The brief, the topic decision (Roman numerals IV and VI instead of the covered 3 groups of 4 = 12), the cover
comparison, the script and the sources are in `context/39-episode-not-ivy-iv.md`. The QA report is `qa/QA.md`.

Code base: the approved english-40 renderer (with the english-32 BT.709 colour-matrix fix and the continuous page clamp
of the camera), book, bunting, captions, CTA card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/craft.mjs`: `spacedText` / `spacedWidth`. In the rounded Fredoka face a plain "IV" kerns into something that
  reads as "N", so `label`, `measure` and the headline draw IV and VI letter by letter with a 0.13 em gap.
- `src/raccoon.mjs`: a round cut-paper raccoon facing the viewer (bandit mask, striped tail, neckerchief in red, teal or
  yellow; eyes open / happy / closed / wide / dizzy / squint, a puzzled brow, head tilt, arms that lift, hop, lean, an
  ivy crown); a round paper lantern (dim, or lit with a warm halo); ivy leaves and bunches; a spoked train wheel; steam
  puffs.
- `src/scene.mjs`: the moonlit station page (stars, moon, two hill layers with lit cottages, a lamp post with an ivy
  planter at its foot, rails and a planked platform); the night train (three plum carriages with dark windows that
  light up, a lantern rail with four hooks each, a brass plaque with a lantern and "IV", trim in each raccoon's colour;
  an engine with a headlamp that switches on, a chimney that steams, driving wheels with a coupling rod); crates of
  unlit lanterns; the thought bubble where I V swaps to V I; the proof card (a big V, five lanterns, a coral I that hops
  in front and kicks the fifth lantern away, count badges 1–4, a "4" badge); the "4" badges over the three lit
  carriages; the two stacked payoff cards (IV with four lanterns and an empty slot, VI with six) over the train rolling
  away; confetti stars.
- Actions: the red raccoon scratches his head; the plaques glow; the light-bulb idea, the scamper to the planter, the
  tug, the run back with an armful of ivy, the toss — a puff of leaves, ivy bursting from his carriage's windows, an
  ivy garland on its roof and an ivy crown on his head (it stays for the rest of the film); the teal raccoon's letters
  swap, he tosses six lanterns onto four hooks, the rail sags and snaps, the lanterns tumble and one bonks him (dizzy
  stars); the proof; three raccoons toss four lanterns each onto their own carriage (four lit lanterns, the windows
  glow, a "4" badge pops over each carriage: three groups of four); the headlamp; "All aboard!" — three hops into the
  carriages, three faces waving from the middle windows; the whistle and steam; the train rolls slowly away under the
  payoff cards.
- Music in B-flat major at 100 bpm (a hushed G-minor tiptoe, a questioning rise that rests for "Ivy?", a scamper, a
  build that stops at the snap, a bright step for "V is five", a thin bar and a bare bar under the count chimes, three
  groups of four rising notes, a short fanfare, a chugging start, a warm climb, the CTA resolution), with night
  crickets, steam sighs, a light-bulb click, scampering paws, rustling ivy and a puff of leaves, a "hmm", a swish,
  lantern clinks, a crack and a soft bonk, pops, a boing and thud, a flick, ticks + rising chimes, soft clinks, a glow,
  the headlamp click, hops, a steam whistle and chug, rises and dings, confetti, a far whistle and the page
  (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate (the dark train and the three raccoons with
unlit lanterns, "NO LIGHTS!"), for comparison only. `HIDE_SUBJECT=1` renders frame 0 without the cover subject (the
red raccoon and his plaque for A; the train and the three raccoons for B), for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the red raccoon scratching his head under the "IV" plaque, the teal raccoon with an unlit lantern; the headline folds away (f40–52); pull back to the dark train | "The night train has no lights!" |
| 54–126 | wide on the station | three dark carriages with an IV plaque each, three raccoons and their crates; the plaques glow (f88); a shrug (f96–122) | "Each carriage needs eye vee lanterns." |
| 126–216 | cut: close on the red raccoon | the light-bulb idea (f128); scamper to the planter (f146), tug, back with an armful of ivy (f160–172), toss — a puff of leaves (f180), ivy in every window, an ivy crown; the teal raccoon giggles | "Ivy?" "Not ivy, silly!" |
| 216–306 | cut: medium on the teal raccoon | thought bubble: I V swaps to V I (f222–230); six lanterns tossed onto four hooks (f248–268); the rail snaps (f270), they tumble, one bonks him (f276) | "Six?" "Oops! Too many!" |
| 306–522 | cut: the proof card | V (f306); five lanterns pop (f334–350); the I hops in front (f348–360) and kicks the fifth one away to the teal raccoon (f388); 1, 2, 3, 4 glow with badges (f422, 439, 456, 473); the "4" badge (f504) | "V is five." "I before V? Take one away!" "One!" "Two!" "Three!" "Four!" "Eye vee is four!" |
| 522–612 | cut: medium on the train | each raccoon tosses four lanterns onto its own carriage (from f526, f546, f566); windows glow; a "4" over each carriage (f554, f574, f594); the headlamp (f600) | "Three raccoons hang four lanterns each!" |
| 612–666 | cut: the train | the three hop aboard (f636–658) and wave from the windows; the whistle and steam (f654); the train starts (f662) | "All aboard!" |
| 666–810 | cut: page with the payoff cards | IV card (f670): four lanterns, the fifth floats away (f699), "4" (f712) · VI card (f737): the sixth lantern pops in (f766), "6" (f775); the lit train rolls away below; confetti stars | "I before V? One less: four!" "I after V? One more: six!" |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-18-english-41
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
/tmp/av/bin/python -I qa/sfx_vo_overlap.py        # every SFX that overlaps a narration line (none on one-word lines)
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english41-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english41-01.mp4 126,216,306,522,612,666,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english41-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the raccoons, lanterns, ivy, the night train and the station page.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
  - "IV" is sent to the narrator as "eye vee" (spoken letter names); "TableVerse" as "Table Verse".
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/39):
  - England NC KS1–2, Year 3 statutory: "tell and write the time from an analogue clock, including using Roman numerals
    from I to XII …"; Year 4 statutory: "read Roman numerals to 100 (I to C) and know that over time, the numeral
    system changed to include the concept of zero and place value."; Year 5: "read Roman numerals to 1000 (M) and
    recognise years written in Roman numerals."
  - Roman numerals: I = 1, V = 5; a smaller numeral written before a larger one is subtracted (IV = 4), after it is
    added (VI = 6). Many clock faces show four as IIII instead (noted in context/39; not used in the film). The
    raccoons, the ivy mix-up and the night train are fiction.
