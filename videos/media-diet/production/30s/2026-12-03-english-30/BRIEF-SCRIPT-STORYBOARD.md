# 45 · English episode 30 (30 s) — "Why white pixels?" (Fujifilm X-T6 white focus pixels)

Output: `videos/media-diet/production/30s/2026-12-03-english-30/media-diet-30s-english30-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english30-01.jpg` = frame 0 (winning frame-zero candidate B). Batch 30 (authorised 3 Dec
2026). Start check: the container had restarted again but the disk kept everything (checkout at the remote tip f3a5b6e, batch 29
delivered; episode-29 node_modules/venv/models intact, ~54 GB free); nothing rendering; no batch-30 folder, commit or checkpoint
anywhere. Session user videos2@tensorblue.com (CLAUDE.md lists info@tensorblue.com; noted, unchanged).

## Brief (verbatim essentials)
"Pick one real, dated hardware announcement within 72 hours of December 3 where possible and explain the surprising physical mechanism
using a primary source. Avoid previous topics. Thumbnail: visually isolate the actual component and write a 2–5 word question specific to
it. Verify actual topic history and primary sources. If repeated, choose a substantially different subject within the approved genre and
design a fresh truthful cover. Create two distinct frame-zero thumbnail candidates and compare at 160 px. One dominant subject, bold
silhouette, high contrast, very large 2–5 word hook, and immediate payoff in the opening scene." Keep app visuals, branding, feedback,
English VO and captions, original music, safe text placement, purposeful motion, brief app CTA; real 30.000 s 1080×1920 H.264/yuv420p
AAC MP4; full decode and QA; first-frame thumbnail; source notes. No paid APIs, Blender or social publishing.

## Subject (actual), topic-history check and feedback applied
Fujifilm X-T6 (Fujifilm news release, 2 Dec 2026; on sale 17 Dec): the new 40.2 MP X-Trans CMOS 6 HR sensor "uses highly sensitive white
pixels for phase-detection pixels, which are sensitive to red and blue light in addition to green light"; the X-T5's sensor "uses green
pixels"; this "enables phase-detection AF to operate in conditions one stop darker … One stop lower in EV means half the amount of light".
Surprising mechanism: the colour filter is what makes a pixel see colour — and what throws light away; a "white" pixel keeps red, green and
blue. Candidates compared: Insta360 Ace Pro 3 (1 Dec; rejected — no measurement), NVIDIA Kyber Galaxy (1 Dec; rejected — no figures,
AI-hardware repeat of english-29). No previous episode covered cameras, sensors, colour filters or autofocus (SOURCES.md).
Feedback applied: a component everyone carries in a pocket (image sensors), one physical idea (filters absorb light), a primary-source
measurement (one stop = half the light), and a payoff anyone recognises (focus in a dim room).

## Frame zero / thumbnail (two distinct candidates, compared at 160 px; only B exported)
- A (rejected, `?hook=A`): macro of a 6×6 pixel mosaic (wells, colour filters, microlenses), two white pixels lit by light beams.
- B (winner, default): the whole sensor isolated (dark package, gold pads, dense colour mosaic with white dots) and a loupe whose ring
  frames one white pixel among red, green and blue; the white cell pulses.
- Same hook on both: "WHY WHITE" / "PIXELS?" (gold/white, 150 px, two lines).
- 160-px phone grid beside the english-25…29 thumbnails: hook cap height ≈ 14 px and contrast ≈ 15–20 : 1 on both; A's subject zone is
  brighter (≈ 27× the margins vs ≈ 11.5× for B) but its busy mosaic hides which pixels are "white"; B's loupe ring is an instantly
  readable silhouette and points at the exact component → B exported.
- Immediate payoff: from 2.0 s the narration says what the white pixels are for ("to help it focus") while the camera pushes into a
  generic body's mount onto the sensor; the "X-T6: white focus pixels" label lands at 4.9 s.

## Story and pacing (9 shots, cuts on caption boundaries)
0–1.92 hook (B) → 1.92–6.48 generic mirrorless body, lens off; push into the mount until the sensor fills the frame; a ring marks a white
pixel at "sensor" ("X-T6: white focus pixels" + Fujifilm 2 Dec 2026 chip) → 6.48–10.19 macro mosaic: red, green and blue filters drop onto
the wells on "red, green or blue" ("a color filter on every pixel") → 10.19–13.25 one green pixel: a white beam splits into red, green and
blue rays; red and blue stop at the filter with a flash, green reaches the well ("green filter: red + blue blocked") → 13.25–15.36 the old
focus pixel is green (AF tag), its well fills partway ("X-T5 focus pixels: green") → 15.36–18.48 the new white focus pixel: all three rays
pass, the well fills high ("X-T6 focus pixels: white") → 18.48–23.23 proof: one lamp over a green and a white focus pixel dims to half at
"one stop"; the green level drops below the "AF needs this much" line (✗ hunts), the white stays above (✓ focuses) ("1 stop darker = ½ the
light" + "Fujifilm: phase-detection AF works 1 EV darker · illustration") → 23.23–25.93 payoff: dim room, over the shoulder; the rear
screen's AF box hunts, then locks green at "lock" ("focus locked") → 25.93–30 CTA sign.
Hook question on screen 0–1.90 s; answer starts at 2.0 s; proof spoken 20.8–22.9 s (on screen from 20.8 s); payoff 23.3–25.7 s.

## Narration = captions (approved English voice) — 83 words, 26.4 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Why white pixels? (hook cue from frame 0 to the first cut: "WHY WHITE" / "PIXELS?") |
| V2 | 2.00 | Fujifilm's new X-T6 adds them to its sensor to help it focus. (spoken "ex tee six"; Whisper writes "X-T6") |
| V3 | 6.56 | Normally each pixel wears a red, green or blue filter. |
| V4 | 10.27 | A green filter throws away the red and blue light. |
| V5 | 13.33 | The old focus pixels were green. The new white ones let red, green and blue in. (two cues) |
| V6 | 18.56 | Fujifilm says autofocus now works one stop darker: half the light. |
| V7 | 23.31 | So in a dim room, it can still lock focus. |
| V8 | 26.01 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.13) |
Every take transcribed exactly by Whisper medium ("X-T6" written as "X-T6" was first heard "X-D6" → spoken as "ex tee six").

## Operational
Dependencies reused from episode 29 via symlinks (node_modules, .cache/venv, .cache/models); `build/cues.py` holds a single-cue hook until
the next cue; frames and encode on disk; scratch in the session scratchpad.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 42fb1e6116ac6391d575ff23330f915ab89a803f64362bce03abb363bf0a0d07 (12.9 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −2.0 dBTP; captions ink y 356–593,
x 184–895; labels x 189–891, y 1345–1476; 0 violations; caption↔speech 9/9; Whisper 1.0 full pass and per line; 14 chunk starts
continuous; full 900-frame spike scan clean. Thumbnail = frame 0 = candidate B as JPEG (SHA-256 ce86f33a…f2c), mean abs diff vs encoded
frame 0 = 2.27/255. Cuts 1.92 · 6.48 · 10.19 · 13.25 · 15.36 · 18.48 · 23.23 · 25.93 s.
Fixes: candidate framing; "X-T6" pronunciation; hook held to the first cut; spike scan found the white well's fill hidden by
transparency sorting → wells no longer write depth, frames 180–719 re-rendered.
Limits: Fujifilm's own one-stop figure; illustrative pixel layout and AF-threshold model; not yet watched or listened to by a human.
