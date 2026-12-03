# QA: courtlens-30s-english30-01.mp4 (English, India; batch 30) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-03-english-30/courtlens-30s-english30-01.mp4`
  sha256 `1f34e9af7015c6d13ca797bc156b6c10bec761cb83242c88e542e75eecfeb762` (25268500 bytes)
- Thumbnail: `courtlens-30s-english30-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `dcffba790513ef15dc31d4e811749556024a3b57b7c95f23e851ae12250a2084`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 2.9 LU, true peak −2.4 dBFS (no clipping); mix gain 5.9 dB |
| Narration placement | 10/10 English lines at planned start +3 ms (similarity 0.95–0.98) |
| Pacing | hook 0.05–1.73 s; superhook 2.00–4.04 s; proof 4.35–21.17 s; payoff 22.00–24.84 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy phone with a red "DEBITED −₹20,000" alert, balance ₹4,000 and a broken padlock, with "STOLEN? YOUR LOSS?" in large type (mean luma 185/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.63/255 outside the chip band y 580–655 (99th percentile 7.0). Voice starts at 0.05 s. |
| Hook headline (0–1.9 s, intended large) | ink x 105..892, **y 311..530**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (2.0–30 s) | ink in band 230–470: x 104..893, **y 305..448**. The chip during the superhook is at y 478–536. Scene artwork ("✓" badges, PROOF sheet) appears at y≈600–640 during 8.6–16.9 s, below the band. |
| Top zone y<280 | 180 sampled frames, darkest pixel 182/255 → clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 (the padlock badge edge at x 845) |
| Missing assets | none: Inter faces (including ₹ and −), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (100 s); then a partial re-render of frames 475–500 (see below) and an audio re-mux onto the same frames |

## Thumbnail check (phone-grid size)
- Candidates A and B were downscaled to 160×284 and compared in a 3×2 grid with the episode 26–29 thumbnails.
- "STOLEN? YOUR LOSS?" reads clearly at 160 px. "DEBITED −₹20,000" also stays legible in A.
- Measured on the 160 px versions (A vs B):

  | Measure | A | B |
  |---|---|---|
  | Subject RMS contrast | 0.294 | 0.206 |
  | Dark-silhouette pixels | 1228 | 751 |
  | Red-accent pixels | 2052 | 203 |
  | Headline contrast | 0.86 | 0.86 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render.
- The opening scene pays off the cover at once: the alert pulses (2.2 s) and ₹ notes fly out through the broken lock
  (3.2 s).

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.012**.
  - Lines 1–9 are word-perfect, including "no fault of yours or the bank's", "within three working days, and you lose
    nothing", "credit it back within 10 working days", "the bank has to prove it", "Shared your OTP, then the loss
    is yours until you report it", "Report it to your bank right away".
  - The only miss is the brand in line 10, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).
- **Audio:** the SFX sit under the voice; the chords change at each scene.

## Visual review (decoded frames)
- **Hook:** the debit alert phone; the alert pulses with beeps; notes fly out through the lock. Chip shown.
- **Proof:**
  - RBI / ONLINE FRAUD stamp
  - YOU and BANK ✓; the cards rise; the WORKING DAYS strip lights days 1–3; the finger reports on day 2; the ₹0
    shield appears (YOU LOSE ₹0)
  - the 10 WORKING DAYS bar fills; the note flies back; ₹4,000 → ₹24,000 ✓ (CREDITED BACK)
  - "?" at you, then PROOF on the bank's side ✓ (BANK MUST PROVE)
  - "OTP 4829"; money leaks and the balance falls until REPORTED ✓ (LOSS UNTIL REPORTED)
- **Payoff:** a tap on REPORT ✓ (REPORT IT TODAY).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut.

## Defects found and fixed
- **Before the full render (thumbnail candidates and stills):**
  - B's fishing line crossed the headline (it now enters from the right edge below it)
  - both candidates showed ₹24,000 beside a "−₹20,000 debited" alert (now the post-debit ₹4,000)
  - the credit-back beat landed during the fade-out (now on "within ten working days", 13.35 s)
  - the day strip faded in under the moving cards (now delayed)
- **After the full render (decoded-frame band check):**
  - **Defect:** at 16.1 s the PROOF sheet entered from y 560 and its text brushed the bottom of the two-line caption
    band (y 452–469, x 692–739).
  - **Fix:** it now starts at y 660 with a fade-in.
  - **Re-render:** frames 475–500 only; boundary frames 475 and 500 are byte-identical to the original render.
  - **Re-checked:** frames 476–499 have no ink in that region. The audio was re-muxed (`SKIP_FRAMES=1`) and all checks
    above were re-run on the final file.
