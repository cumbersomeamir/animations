# QA: courtlens-30s-english29-01.mp4 (English, India; batch 29) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-02-english-29/courtlens-30s-english29-01.mp4`
  sha256 `4f2554e80e08107847376011c006b31797a34f8f56b3052ae9ed96644bd4642a` (23633531 bytes)
- Thumbnail: `courtlens-30s-english29-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `31762785f8aa6c0c250290756993cf41fcdb09d8fc61904e7996d17b119372a7`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −15.9 LUFS integrated, LRA 3.2 LU, true peak −2.4 dBFS (no clipping); mix gain 6.3 dB |
| Narration placement | 10/10 English lines at planned start +3 ms (similarity 0.95–0.98) |
| Pacing | hook 0.05–1.85 s; superhook 2.15–5.23 s; proof 5.60–14.67 s; payoff 15.50–25.02 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy phone with a giant red CANCEL ORDER button, a ₹99 tag hanging in front, and "₹99 TO CANCEL?" in ≈150 px type (mean luma 198/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.64/255 outside the chip band y 580–655 (99th percentile 6.3). Voice starts at 0.05 s. |
| Hook headline (0–2.05 s, intended large) | ink x 145..852, **y 293..554**. It stays below the y<280 account-UI zone and well above the bottom/right controls. |
| Regular captions (2.1–30 s, chip excluded) | ink x 108..892, **y 305..448** (inside the y≈280–460 band); the chip during the superhook is at y 478–536 |
| Top zone y<280 | 180 sampled frames, darkest pixel 183/255 → clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (136 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A and B were downscaled to 160×284 and compared in a 3×2 grid with the episode 25–28 thumbnails.
- The headline "₹99 TO CANCEL?" reads clearly at 160 px. It is about 1.6× the cap height of earlier hooks.
- Measured on the 160 px versions (A vs B):

  | Measure | A | B |
  |---|---|---|
  | Headline contrast | 0.87 | 0.87 |
  | Subject RMS contrast | 0.267 | 0.153 |
  | Dark-silhouette pixels | 1151 | 0 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render.
- The opening scene pays off the thumbnail: the finger taps CANCEL at 2.5 s, the FEE ₹99 toast drops at 2.85 s, and
  the tag jerks and grows.

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.014**.
  - Lines 1–9 are word-perfect: "Cancelled your order. Now a fee", "99 rupees, just for cancelling", "India's
    e-commerce rules say", "an app can't charge you to cancel", "unless it bears similar charges when it cancels your
    order itself", "Same rule both ways", "Ask if the app pays when it cancels", "complain to its grievance officer",
    "acknowledge your complaint within 48 hours".
  - The only miss is the brand in line 10, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).
- **Audio:** the SFX sit under the voice (the hook accent at −34 dB relative); the chords change at each scene and at
  the beam levelling (10.15 s) and the clock (22.0 s).

## Visual review (decoded frames)
- **Hook:** the CANCEL ORDER phone with the ₹99 tag swinging; the finger taps; FEE ₹99 drops in. Chip shown.
- **Proof:**
  - INDIA / E-COMMERCE RULES stamp
  - the balance tips to YOU; ✕ on your ₹99 (ONE-WAY FEE)
  - a ₹99 drops into the APP pan and the beam levels; ✓ on yours
  - ⇄ arrows (SAME BOTH WAYS)
- **Payoff:**
  - a CANCELLATION POLICY card; the magnifier lands on "APP CANCELS ₹0" ✕ (CHECK BOTH WAYS)
  - an envelope flies to the GRIEVANCE OFFICER; the 48h ring fills; ✓ (WITHIN 48 HOURS)
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. The envelope enters from off-frame left at 19.4 s
  (intended). No defect needed a re-render.

## Defects found and fixed (stills review, before the full render)
- **Hard edge:** the lighting-pool gradient was clipped at y 600 and left a visible edge in both thumbnail candidates;
  it is now full-frame.
- **Narration:** line 7 was rephrased twice. TTS turned "Charged to" and "Charged a" into "Charge to", so the line
  became "Got that fee? …".
- **Pacing:** line 9 (48 hours, r.4(5)) was added to remove a 3.9 s silent gap.
