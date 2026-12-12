# QA — Media Diet · 30 s English episode 36 · "One wheel short."

**File:** `videos/media-diet/production/30s/2026-12-12-english-36/media-diet-30s-english36-01.mp4`
**SHA-256:** `959330caa3ac6e780c4574aaeede2e7e46c556f154d1a6e4848b9070ab97c260` · 15,934,171 bytes · video ≈ 4.0 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english36-01.jpg` = frame 0 = frame-zero candidate B (1080×1920, JPEG q2, 382,935 bytes, SHA-256
`aa1baf8e4330c0d9e376eb83e2dcfc96394487675ad8ea532a202f2819196bb7`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-B comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 2.10/255 (lossless render vs MP4 frame 0: 2.07/255).
Hook "ONE WHEEL" ink x 187–896, y 354–452; "SHORT." x 320–757, y 496–594; chip "illustration · NASA 2001 Mars Odyssey, not to scale"
x 235–846, y 1453–1476 (`thumbnail-english36-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present; chunks 240–479 re-rendered
after the chip fix below (frames outside the two chip windows bit-identical to the first render; changed pixels only in y 1439–1484);
continuity checked at all 15 chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes, 0 large non-cut jumps), then
`SKIP_FRAMES=1 bash build/build.sh`; thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | A · orbiter in front of Mars (rejected, `?hook=A`, not exported) | B · close on the four wheels (exported) |
|---|---|---|
| image | the whole orbiter (solar wing, dish, boom, see-through gold body with four wheels, two crossed out) in front of the Mars globe and its orbit ring | inside the see-through body: two wheels crossed out in red, two spinning cyan wheels, the orange tank |
| hook | "ONE WHEEL" / "SHORT." (134 px) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 17.0 : 1 | 16.7 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 7.8 | ≈ 10.0 |
| edge density (clutter) | 0.13 | 0.15 |
| reads as | a small box on a busy planet; the crosses shrink to dots | "two wheels dead, two alive" at a glance — the riddle's answer in one picture |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-32…35 thumbnails, inspected as an image. B wins on focal contrast and
read-at-a-glance (hook contrast within 2%). The film opens on that exact frame; the same end state (two red crosses) returns in S7.
Both candidates are truthful, labelled illustrations of Odyssey's final state: four wheels, two no longer usable.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0) | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **354–594**, x **187–896** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **188–893**, y **1343–1476**; **0 violations** in 900 frames (first build: 172, fixed — see below) | qa/text-bounds.json |
| caption ↔ speech | **10/10 cues OK** (hook cue from frame 0 to the first cut; V6 and V7 have two cues each) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line (incl. the CTA), spoken numbers ↔ digits normalised (25, 2013, 3, 4); the full pass adds a stray "You" in the music tail after the CTA | qa/asr.json |
| music beneath speech (stems, per line) | speech −21.1…−19.3 dB RMS; music −41.1…−30.9 dB (10.9–21.8 dB under); foley −53.8…−41.0 dB | measured during QA |
| cuts | 7 cuts at 1.47 · 6.34 · 9.89 · 13.10 · 15.89 · 20.72 · 25.60 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes, 0 large non-cut jumps; 15 chunk starts continuous | scans run during QA |
| timing | hook 0–1.47 s; news named 1.47 s ("end of mission · 7 Dec 2026" on "ended", 2.37 s; "over 25 years" on "25", 4.47 s); mechanism 6.34–15.89 s (wheels inside, wheel one way / craft the other, needs 3 / launched with 4); payoff (2013, November, two left, one short; thrusters, tanks nearly dry) spoken and shown 15.89–25.60 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.47 s | inside the see-through gold body: two wheels crossed out in red, two spinning cyan wheels, orange tank; hook in two 134-px lines; "not to scale" chip. |
| Orbit 1.47–6.34 s | Mars desk globe on a stand with a gold polar orbit ring; a small orbiter laps it, trailing gold dots; "end of mission · 7 Dec 2026", then "at Mars: 2001 → 2026" counting up, then "over 25 years at Mars" + NASA chip. |
| Wheels inside 6.34–9.89 s | the big orbiter (wing, dish, boom) slews; its gold body turns see-through with an edge frame and three wheels spin up with cyan rings; "aiming = turning the craft" → "reaction wheels inside" + NASA/JPL chip. |
| Mechanism 9.89–13.10 s | from above: the horizontal wheel spins up clockwise (cyan arc) and the whole craft, wing included, yaws counter-clockwise (gold arc) in proportion; "wheel spins one way" → "craft turns the other way" + NASA/JPL chip. |
| Axes 13.10–15.89 s | three arrows (magenta, gold, cyan) along the body axes, each lighting one wheel; the fourth, skewed wheel pops in; "needs 3 to aim" → "launched with 4" + NASA chip. |
| Tally 15.89–20.72 s | card "REACTION WHEELS / LAUNCHED WITH 4": four spinning wheels; the first coasts to a stop, turns red with a cross and "2013"; the second with "Nov 2026"; the two survivors drop into "NEEDED TO AIM: 3"; the empty third slot pulses red with "?"; labels in turn ending "one wheel short" + NASA chip. |
| Fuel 20.72–25.60 s | orbiter in front of Mars, end state (two crosses); thruster puffs from the four nozzles; the orange tank fades; the scale-less "TANK PRESSURE" dial needle drops; "thrusters burn hydrazine to aim" → "6 Dec: tank pressure drops" + NASA chip. |
| CTA 25.60–30 s | Media Diet sign flips up in front of the Mars globe; caption only. |
| Notes | orbiter shape, wheel positions, tank, dial and globe are illustrations (stated on frame 0). No clipped text or missing assets. |

## Fixes during this round
1. First build: 172 label violations — two source chips ran to x 160–920 and 175–906 (S4 "NASA/JPL, 2023: wheel torque turns Odyssey
   the opposite way", S5 "NASA, 8 Dec 2026: at least 3 wheels needed; launched with 4"). Shortened to "NASA/JPL, 2023: torque turns
   Odyssey the opposite way" and "NASA, 8 Dec 2026: 3+ wheels needed, launched with 4"; chunks 240–479 re-rendered; 0 violations.
2. Preview passes before rendering: antenna dish brightened (read as a black hole); gold foil re-textured (read as cheese); tally-card tags
   no longer clip each other (transparent planes stopped writing depth) and the card made landscape and larger; the S4 craft arc shrunk
   and raised clear of the label band; the S7 pressure dial moved left and lowered out of the caption band; orbiter in S2 enlarged.

## Known limitations (honest)
- NASA's 8 Dec post is just outside the 72-hour window; NASA's 11 Dec post (inside it) confirms the end of operations and "more than 25
  years", and the wheel/fuel details come from the 8 Dec post.
- Odyssey has no fuel gauge; the S7 dial is labelled tank pressure, has no scale or numbers and only illustrates the 6 Dec pressure drop.
- The wheel-to-craft turn ratio in S4 and the 2001 → 2026 counter are animations, not data. Which wheel failed when is not shown by
  NASA; the crossed-out wheels are illustrative.
- All models (orbiter, wheels, tank, globe, card, dial) are illustrations without NASA/JPL artwork or imagery.
- Not listened to or watched by a human yet.
