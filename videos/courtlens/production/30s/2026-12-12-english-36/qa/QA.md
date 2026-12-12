# QA: courtlens-30s-english36-01.mp4 (English, India; batch 36) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-12-english-36/courtlens-30s-english36-01.mp4`
  sha256 `ae63c4b71cf0c1f0cbf23f335c279c602488fec96ea63e8f55abab2262619062` (23662040 bytes)
- Thumbnail: `courtlens-30s-english36-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `722a11ec0ad1d93449baee01655c1a9d3f691cc77a85d3ad24a366d17bf634a5`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (32 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 2.6 LU, true peak −2.5 dBFS (no clipping); mix gain 5.8 dB; music under the narration (ducked) |
| Music bed | present from frame 0 (−34.7 dB mean over 0–0.05 s) and in the gap between the payoff and the CTA (−32.6 dB mean over 26.0–26.9 s); fades to silence at the end (−91 dB over the last 0.08 s) |
| Narration placement | 8/8 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–1.15 s; superhook 1.55–5.93 s; proof 6.25–22.31 s; payoff 22.70–25.95 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a dark cinema screen with a glowing orange UA 16+ badge, a red velvet rope on brass posts, and a kid with popcorn in front of the rope, under "TOO YOUNG FOR THIS FILM?" in large type (mean luma 187/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.65/255 outside the chip band y 580–655 (99th percentile 5.7). Voice starts at 0.05 s. |
| Hook headline (0–1.55 s, intended large) | ink x 106..893, **y 329..506**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (1.55–30 s) | ink in band 230–470: x 104..891, **y 305..448**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | every 5th frame (180), darkest pixel 180/255 → clear |
| Captions | 16 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1340; vital labels at x ≤ 900. The usher's glove (5.0–6.2 s) reaches the bottom-right corner as a moving prop only; no text is there. |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (106.5 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** a ticket stub stamped UA 16+, the kid's hand holding it, a white-gloved usher's stop hand, an AGE 12
    sticker, cinema seats.
  - **B:** a dark cinema screen with a glowing UA 16+ badge, a red velvet rope, and a kid with popcorn in front of
    the rope.
  - Both were downscaled to 160×284 and compared in a grid with the episode 33–35 thumbnails.
- **B reads at once as "kept out of this film":** one high-contrast focal point (the glowing screen badge), with the
  rope as the barrier. A splits attention between four small props.
- Measured on the 160 px versions:

  | Measure | A | B (final) |
  |---|---|---|
  | Subject RMS contrast | 0.235 | 0.343 |
  | Dark (screen) pixels | 2197 | 3855 |
  | Red/orange accent pixels | 378 | 1302 |
  | Headline contrast | 0.87 | 0.87 |

- **B was exported; A was not.** The exported PNG is byte-identical to the B render (re-exported and compared right
  before the checkpoint commit).
- **The opening uses that exact frame and pays it off:**
  - rewind: the screen badge fades, the rope sinks away, the kid slides out (1.6–1.9 s)
  - the kid walks back in; "AGE 12" pops on "twelve" (2.15 s)
  - the UA 16+ badge stamps onto the screen with a glow on "UA sixteen-plus" (3.45 s)
  - the rope springs back up and a gloved usher's hand slides in with a red glow on "says no" (5.0–5.5 s)

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–7 are word-perfect after normalisation, including "India's Cinematograph Act says", "only parents or
    guardians can enforce it, not the cinema" and "penalties up to 10,000 rupees per child, per show".
  - The only miss is the brand in line 8, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the cover frame, then the rewind, age tag, badge stamp, rope and usher's glove (with the series chip in
  the superhook).
- **Proof:**
  - CINEMATOGRAPH ACT / FILM RATINGS stamp (6.45 s)
  - UA 7+, 13+ and 16+ badges pop in on the words (8.25 / 9.4 / 10.05 s); dashed lines run to a parent-and-child
    pictogram (11.05)
  - ✓ on "parents" (12.85); PARENTS DECIDE (14.3); the usher's glove with a red ✕ on "not the cinema" (15.25)
  - the red A badge slams in with a shockwave (16.42); an 18+ padlock on "adults only" (17.65)
  - a PENALTY · UP TO notice counts ₹0 → ₹10,000 (18.95–19.9); three kid pictograms with a ₹ coin each on "per child,
    per show" (21.1–21.95)
- **Payoff:**
  - UA 16+ with the family and ✓ on "your call" (23.05)
  - A with the 18+ padlock on "eighteen-plus" (24.3); CHECK THE LABEL (25.2)
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:**
  - Crossfades carry content through most cuts.
  - At 6.3 s, ~8.0 s, ~16.0 s and 22.5–22.9 s the stage is near-empty for a few frames: the caption stays up while
    the next prop (stamp, first badge, A badge, payoff badge) pops in. These are intended breath cuts, the same
    rhythm as accepted episodes 34–35.
  - No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Thumbnail:**
  - B: the kid first stood behind the rope (i.e. already inside); moved in front and lifted clear of the bottom
    zone.
  - A: the film-strip holes collided with "ADMIT ONE", and the thumb read as a bar (both fixed before the
    comparison).
- **Superhook:**
  - the sinking rope showed at the bottom edge (it now sinks fully off-screen)
  - the glove's end position covered the age tag (moved)
- **Renders:** stills failed after 20.2 s ("coin is not defined"); added the coin prop.
- **Small elements:**
  - the stamp kicker was tiny (shortened to "CINEMATOGRAPH ACT")
  - the guidance badges, family, penalty kids, coins and payoff props were enlarged
- **TTS:**
  - "U-A" was heard as "U.S." and "Cinematograph" as "Cinemagraph"
  - "A films" was heard as "if films" and "A means" as "Amines"
  - fixed with the spellings "UA", "Cinema-tograph" and "A-rated"; all lines re-synthesised and re-timed
