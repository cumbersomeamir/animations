# QA: courtlens-30s-english35-01.mp4 (English, India; batch 35) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-11-english-35/courtlens-30s-english35-01.mp4`
  sha256 `ae446342704d9cc1c7fb4df066c54f55c00bd403c79c1940cb1b4babd682402e` (23879122 bytes)
- Thumbnail: `courtlens-30s-english35-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `68d1c4abf577b595673485f730a2483dfbd3da5042091e16c2e7303bc7c3d0ac`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (33 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 3.3 LU, true peak −2.5 dBFS (no clipping); mix gain 5.8 dB; music under the narration (ducked) |
| Music bed | present from frame 0 (−34.7 dB mean over 0–0.05 s) and in the gap between the payoff and the CTA (−33.2 dB mean over 25.2–26.7 s); fades to silence at the end (−91 dB over the last 0.08 s) |
| Narration placement | 7/7 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–1.06 s; superhook 1.55–6.49 s; proof 6.85–20.05 s; payoff 20.30–24.96 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a swollen power bank glowing red-orange with smoke on a scorched cushion, a bandaged hand and a small ₹ refund coin, under "IS A REFUND ENOUGH?" in large type (mean luma 188/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.57/255 outside the chip band y 580–655 (99th percentile 5.3). Voice starts at 0.05 s. |
| Hook headline (0–1.55 s, intended large) | ink x 108..893, **y 310..532**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (2.05–30 s) | ink in band 230–470: x 117..884, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | every 5th frame (180), darkest pixel 178/255 → clear |
| Captions | 15 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (129 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A (a hot, smoking power bank with a bandaged hand and a small ₹ refund coin) and B (a balance weighing the
  ₹ coin against the injury) were downscaled to 160×284 and compared in a 3×2 grid with the episode 32–34
  thumbnails.
- A reads at once as "this thing burned me": one big, glowing object, smoke and a bandage.
- Measured on the 160 px versions (A final vs B):

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.280 | 0.196 |
  | Warm "heat" pixels | 1786 | 110 |
  | Headline contrast | 0.85 | 0.85 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render (re-exported and compared after
  the final retiming).
- **The opening uses that exact frame and pays it off:**
  - the scene rewinds to a cool power bank charging (1.7 s)
  - it heats, swells and smokes (2.4 s); a hand touches it (3.2 s)
  - burn flash (3.45 s); a bandage (4.1 s); the ₹ refund coin slides in on "refund" (5.0 s)

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–6 are word-perfect after normalisation, including "the maker is liable for harm from a manufacturing or
    design defect, or missing warnings", "And harm means your injury, or damage to your other things, beyond the
    product itself" and "file at the consumer commission within two years".
  - The only miss is the brand in line 7, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the hot power bank smokes on the cushion; bandaged hand; ₹ coin; slow push-in. The chip appears in the
  superhook; then the rewind, heat, touch, burn, bandage and refund coin.
- **Proof:**
  - INDIA · CPA 2019 / PRODUCT LIABILITY stamp (7.25 s)
  - the factory lands (9.25 s); a cracked gear (11.35), a flawed blueprint (12.3) and a crossed-out warning sign
    (13.9) pop in on the words (MAKER IS LIABLE)
  - the product with its refund coin; the bandaged hand on "injury" (16.05); the scorched cushion on "other things"
    (17.6); a dashed cyan bracket with a ₹ coin around the hand and cushion while the product dims on "beyond the
    product itself" (18.3) (COVERS THE HARM)
- **Payoff:**
  - the power bank in a zip bag (20.5 s); a photo (21.45)
  - both drop into a folder (22.45); the commission building appears and the folder flies in (23.1–23.45)
  - a "2" calendar (24.25); ✓ (25.0) (WITHIN 2 YEARS)
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:**
  - Crossfades carry content through most cuts.
  - At 6.95–7.2 s and 9.0–9.3 s the stage is near-empty for about 6–9 frames: the caption stays up while the next
    prop (stamp, factory) pops in. These are intended breath cuts, the same rhythm as the accepted episode 34 at
    5.9–6.5 s.
  - At 20.2 s the stage is briefly empty as the harm scene fades and the bag lands.
  - No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Thumbnail A:** the hand was too small at 160 px (enlarged 0.85 → 1.0); the smoke looked like grey balls (blurred,
  lower alpha).
- **Stamp:** it landed late and left an empty stage (moved to 7.25 s).
- **Harm and payoff:** the props were too small (enlarged).
- **Legal precision:** line 5 "…not just the product" could suggest the product itself is "harm" (s.2(22) excludes
  it). It became "…beyond the product itself"; all lines were re-synthesised and l5/l6 retimed.
- **Captions:** multi-word highlight strings were split into per-word tokens so every highlight matches.
