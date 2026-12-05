# QA: courtlens-30s-english32-01.mp4 (English, India; batch 32) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-05-english-32/courtlens-30s-english32-01.mp4`
  sha256 `da1fe5f668a01f0399d3b1106b438f82dc4a6b2f4b49e1ef3c970eb46552ab8a` (22297649 bytes)
- Thumbnail: `courtlens-30s-english32-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `6490934b3a81b7fcc648cd6f11d902df9cb35a3052c5cf3640575afb22990a95`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 4.4 LU, true peak −2.4 dBFS (no clipping); mix gain 5.9 dB; music under the narration (ducked) |
| Narration placement | 9/9 English lines at planned start +3 ms (similarity 0.95–0.98) |
| Pacing | hook 0.05–1.84 s; superhook 2.10–6.00 s; proof 6.35–20.77 s; payoff 22.20–24.53 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a big navy receipt printer showing ₹150 with a red ✕ light, a torn zig-zag stub in the paper slot and a large red ✕, under "NO BILL UNDER ₹200?" in large type (mean luma 179/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.56/255 outside the chip band y 580–655 (99th percentile 4.3). Voice starts at 0.05 s. |
| Hook headline (0–1.9 s, intended large) | ink x 109..890, **y 320..518**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (2.0–30 s) | ink in band 230–470: x 109..890, **y 305..448**; no frame has ink at y 452–470 after the hook |
| Top zone y<280 | 180 sampled frames, darkest pixel 178/255 → clear |
| Captions | 11 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (114 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A (a stalled receipt printer) and B (the ₹200 line, a bag and a drifting receipt) were downscaled to
  160×284 and compared in a 3×2 grid with the episode 28–31 thumbnails.
- A reads at once as "the bill isn't coming": one dominant navy silhouette, a torn stub and a big red ✕.
- Measured on the 160 px versions (A final vs B):

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.53 | 0.139 |
  | Dark-silhouette pixels | 4852 | 73 |
  | Headline contrast | 0.85 | 0.85 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render.
- The opening uses that exact frame and pays it off: the bill starts printing (2.4 s), then the cashier's hand tears it
  off on "too small for a bill" (4.9 s).

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–8 are word-perfect after normalisation. The recogniser writes "a hundred and fifty" as "$150"; it is
    normalised to 150.
  - Matched lines include "No bill under 200 rupees", "can skip the invoice under 200 rupees", "Only if you don't ask
    for one", "Ask and they must give it to you", "one combined invoice at the end of the day", "just say bill
    please".
  - The only miss is the brand in line 9, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the stalled printer; the bill prints, then is torn off; ✕. Chip shown.
- **Proof:**
  - INDIA · GST / SMALL-SALE INVOICE stamp
  - the ₹200 line draws above the ₹150 printer; a dotted ghost receipt (skipped)
  - "BILL, PLEASE?"; the BILL prints and the light turns ✓ (ASK, AND GET IT)
  - CLOSING TIME; six slips fly in and merge into one DAY INVOICE ✓ (ONE INVOICE, DAY END)
- **Payoff:** "BILL, PLEASE."; the bill prints ✓ (JUST ASK).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Hook layout:** "UNDER ₹200?" did not fit at the large-hook minimum, so the layout returned no lines. The floor was
  lowered to 96 px and a two-line fallback added.
- **Thumbnail A:** the printer was enlarged and raised, the torn stub made visible and the big ✕ added; a redundant
  ₹150 tag was removed.
- **Rule scene:** the printer was enlarged; the ₹200 line was drawn over the receipt (now behind it); the printer base
  touched the pill (raised); the bubble grazed the receipt (moved).
- **Payoff:** the printing receipt covered the "BILL, PLEASE." bubble (the bubble moved, the receipt shortened).
