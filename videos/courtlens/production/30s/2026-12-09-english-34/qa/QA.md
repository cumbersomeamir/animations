# QA: courtlens-30s-english34-01.mp4 (English, India; batch 34) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-09-english-34/courtlens-30s-english34-01.mp4`
  sha256 `a49fdecb21a5ab293b136c25c9f9896c78db1ba5af97cb7b9bfdd950e1beb0d8` (24536060 bytes)
- Thumbnail: `courtlens-30s-english34-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `f6ed9c0e1590a6a737bf5e673c4b0d6c529441d9378e3cc716ea596baef51dd4`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (33 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.1 LUFS integrated, LRA 4.3 LU, true peak −2.4 dBFS (no clipping); mix gain 6.3 dB; music under the narration (ducked) |
| Narration placement | 8/8 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–1.10 s; superhook 1.75–5.48 s; proof 5.90–20.28 s; payoff 21.50–24.46 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy hospital exit with a glowing cyan cross, a red-and-white barrier across the doors, a hanging hourglass tag and a packed suitcase, under "STUCK AT DISCHARGE?" in large type (mean luma 165/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.60/255 outside the chip band y 580–655 (99th percentile 5.7). Voice starts at 0.05 s. |
| Hook headline (0–1.6 s, intended large) | ink x 109..890, **y 316..524**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (2.1–30 s) | ink in band 230–470: x 110..889, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | every 5th frame (180), darkest pixel 178/255 → clear |
| Captions | 14 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (144 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A (a barred hospital exit with an hourglass tag and a suitcase) and B (a wall clock with a red waiting
  arc over a HOSPITAL BILL stamped PENDING) were downscaled to 160×284 and compared in a 3×2 grid with the episode
  31–33 thumbnails.
- A reads at once as "I can't get out of the hospital": one dominant navy silhouette, a cross, a barrier, an
  hourglass.
- Measured on the 160 px versions (A final vs B):

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.534 | 0.253 |
  | Dark-silhouette pixels | 6893 | 2604 |
  | Headline contrast | 0.85 | 0.85 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render.
- The opening uses that exact frame and pays it off: the doctor's DISCHARGE note ✓ pops in (2.3 s), the BILL slides in
  (3.8 s), PENDING stamps and the barrier rattles (4.65 s). The payoff reopens the same door (24.3 s).

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.015**.
  - Lines 1–7 are word-perfect after normalisation, including "insurers must decide a cashless request within one
    hour", "and give final approval within three hours of the hospital's discharge request" and "After that, delay
    charges are the insurer's, not yours".
  - The only miss is the brand in line 8, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the barred exit; the hourglass tag swings; slow push-in. Chip in the superhook; DISCHARGE ✓, BILL, PENDING.
- **Proof:**
  - INDIA · IRDAI / HEALTH INSURANCE stamp
  - the 1h / CASHLESS ring fills ✓ (1 HOUR); the 3h / DISCHARGE ring arrives and fills ✓ (3 HOURS)
  - the wall clock fills to the 3h mark, red overtime creeps past; the ₹ coin flies to INSURER; YOU ✓ (INSURER PAYS)
- **Payoff:** "WHEN WAS IT SENT?"; the small clock runs; the barrier lifts and the doors open to daylight ✓ (WATCH THE
  CLOCK).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. At 5.9–6.5 s the stage is briefly near-empty while the
  hook fades and the stamp lands on "regulator"; this is the intended crossfade. No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Thumbnail A:** the hourglass tag was too small at 160 px (enlarged 1.3×).
- **Superhook:** the DISCHARGE ✓ covered the note's title (moved to the bottom-right corner); both notes enlarged.
- **Delay clock:** no visible link to "three hours" (a "3h" marker added at the 3 o'clock edge).
- **Payoff:** the one-line bubble text was too small and the lifting barrier crossed it (two-line bubble with larger
  text, moved right; the clock moved left).
- **Narration:** the first draft ran 27.7 s; it was shortened to 24.0 s before the final synthesis.
