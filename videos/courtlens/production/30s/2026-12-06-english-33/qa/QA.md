# QA: courtlens-30s-english33-01.mp4 (English, India; batch 33) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-06-english-33/courtlens-30s-english33-01.mp4`
  sha256 `4621e3fdc00187efed5e9870eb7eb84bf343650775d91efee17c8f85fb890a6c` (24596538 bytes)
- Thumbnail: `courtlens-30s-english33-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `e395df8539d73ba0ef45d58f19e3432728b7a200952609834ddaf36afaab9c7d`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.1 LUFS integrated, LRA 4.2 LU, true peak −2.3 dBFS (no clipping); mix gain 5.7 dB; music under the narration (ducked) |
| Narration placement | 8/8 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–1.62 s; superhook 2.00–6.09 s; proof 6.40–20.50 s; payoff 22.10–25.07 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy police station with a "POLICE" sign, a red beacon glow and an officer silhouette, shoving a white "COMPLAINT" sheet out of the counter slot with a red ✕, under "NOT OUR AREA?" in large type (mean luma 170/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.55/255 outside the chip band y 580–655 (99th percentile 5.3). Voice starts at 0.05 s. |
| Hook headline (0–1.9 s, intended large) | ink x 165..839, **y 294..554**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (2.1–30 s) | ink in band 230–470: x 109..887, **y 305..450**; no frame has ink at y 452–470 after the hook |
| Top zone y<280 | every 5th frame (180), darkest pixel 178/255 → clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (147 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A (a police station shoving your complaint out) and B (a map pin outside a red jurisdiction line) were
  downscaled to 160×284 and compared in a 3×2 grid with the episode 29–32 thumbnails.
- A reads at once as "the police are turning me away": one dominant navy silhouette, POLICE, a pushed-out sheet and
  a red ✕.
- Measured on the 160 px versions (A final vs B):

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.516 | 0.314 |
  | Dark-silhouette pixels | 6991 | 4304 |
  | Headline contrast | 0.84 | 0.85 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render.
- The opening uses that exact frame and pays it off: the complaint rewinds into the slot, your phone is stolen (it zips
  away), and on "turns you away" the station shoves the complaint back out (5.2 s).

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–7 are word-perfect after normalisation. The recogniser writes "F.I.R." as "F -I -R"; it is normalised to
    FIR.
  - Matched lines include "you can report a crime like theft at any police station, wherever it happened", "They
    must write it down and give you a free copy", "send it in writing by post to the superintendent of police" and
    "ask for a zero FIR right there".
  - The only miss is the brand in line 8, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the station shoves the complaint out ✕. Chip shown in the superhook; the phone zips away leaving a dashed
  outline and ✕; the beacon pulses red/cyan.
- **Proof:**
  - INDIA · BNSS 2023 / SECTION 173 stamp
  - the map: the theft pin drops, each station lights up ✓, the jurisdiction lines dissolve (ANY STATION)
  - the FIR is handwritten line by line; YOUR COPY peels off with a ₹0 tag (FREE COPY)
  - COMPLAINT ✕ → envelope → red post box → SP shield ✓ (POST TO THE SP)
- **Payoff:** "ZERO FIR, PLEASE."; the complaint goes in and comes back as an FIR ✓; the beacon turns cyan (RIGHT
  THERE).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. No defect needed a re-render.
- **Moving object near the caption band:** at 3.0 s, the phone zipping off the left edge passes x<100 near y 546–600.
  It is below the caption band and clear of the chip (x≈290–710).

## Defects found and fixed (before the full render)
- **Thumbnail A:**
  - the ✕ covered the COMPLAINT header (moved onto the sheet body)
  - the motion lines sat on the ledge (moved below the station)
- **Superhook:** the phone covered the POLICE sign (moved up and shrunk).
- **Map:** the theft pin overlapped a station marker (repositioned).
- **Refusal:** the folding sheet collapsed to a thin line (now fades out).
- **Narration:** line 7 "…and your free copy" was heard as "in your free copy"; rephrased to "…right there."
