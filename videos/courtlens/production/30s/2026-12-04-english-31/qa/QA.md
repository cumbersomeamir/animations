# QA: courtlens-30s-english31-01.mp4 (English, India; batch 31) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-04-english-31/courtlens-30s-english31-01.mp4`
  sha256 `bc63a5abc6eabdaf86ea483145e8e7a5969f428b7327624710640f321f0118b0` (24539615 bytes)
- Thumbnail: `courtlens-30s-english31-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `75e699723c02b8e4eaa9f027daf54a38bf525c6b8f16611b9aabe8e57c100314`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.1 LUFS integrated, LRA 2.6 LU, true peak −2.4 dBFS (no clipping); mix gain 6.7 dB |
| Narration placement | 10/10 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–1.36 s; superhook 1.65–5.07 s; proof 5.40–21.44 s; payoff 22.00–24.72 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy government counter window, a white speech bubble with a big red "WHY?" and an "RTI" slip in the counter slot, under "MUST YOU SAY WHY?" in large type (mean luma 178/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.53/255 outside the chip band y 580–655 (99th percentile 5.3). Voice starts at 0.05 s. |
| Hook headline (0–1.5 s, intended large) | ink x 106..890, **y 298..548**. It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (1.6–30 s) | ink in band 230–470: x 105..895, **y 305..448**; no frame has ink at y 452–470 after the hook |
| Top zone y<280 | 180 sampled frames, darkest pixel 178/255 → clear |
| Captions | 11 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 (the window's right edge at x 890) |
| Missing assets | none: Inter faces (including italic), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (108 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- Candidates A (an RTI form with a red WHY? stamp) and B (a counter window with a WHY? bubble) were downscaled to
  160×284 and compared in a 3×2 grid with the episode 27–30 thumbnails.
- In B, "MUST YOU SAY WHY?" and the bubble's "WHY?" both read at once.
- Measured on the 160 px versions (A vs B):

  | Measure | A | B |
  |---|---|---|
  | Subject RMS contrast | 0.256 | 0.444 |
  | Dark-silhouette pixels | 1271 | 1942 |
  | Red-accent pixels | 585 | 317 |
  | Headline contrast | 0.86 | 0.86 |

- **B was exported; A was not.** The exported PNG is byte-identical to the B render.
- The opening pays off the cover: your RTI slip slides back under the glass (2.3 s), and the bubble punches "WHY?"
  with a thud as the voice says "asks why" (4.6 s).

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.012**.
  - Lines 1–9 are word-perfect, including "You don't have to give any reason", "other than how to contact you", "within
    30 days", "48 hours, if a life or liberty is at stake", "No answer in time is a refusal. Appeal within 30 days",
    "keep your filing receipt".
  - The only miss is the brand in line 10, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).
- **Audio:** the SFX sit under the voice; the chords change at each scene and at the 48h ring.

## Visual review (decoded frames)
- **Hook:** the counter window with the WHY? bubble; the slip slides in; the bubble punches. Chip shown.
- **Proof:**
  - INDIA · RTI ACT 2005 / RIGHT TO INFORMATION stamp
  - the RTI APPLICATION form: REASON struck ✕, then AGE and JOB struck, ADDRESS outlined ✓ (NO REASON NEEDED)
  - the 30-day ring fills, then slides aside for the red 48h ring with a heart, "LIFE OR LIBERTY" (30 DAYS → 48 HOURS)
  - the hourglass runs out, REFUSED slams, the APPEAL sheet climbs to the SENIOR OFFICER (APPEAL IN 30 DAYS)
- **Payoff:** the form with REASON "— not required —"; a dated FILED receipt prints ✓ (KEEP THE RECEIPT).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Candidate B:** its "WHY?" touched the bubble edges (font reduced). The window was moved down 50 px so the thumbnail
  chip clears its frame.
- **Narration:** trimmed from 28.1 s to 25.3 s of speech before timing the visuals.
- **Scope notes:** two unverified claims (a fee amount and a territorial note) were removed from the source notes; the
  s.7(5) BPL exemption was confirmed in the Gazette text.
