# QA: courtlens-30s-english28-01.mp4 (English, India; batch 28) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-01-english-28/courtlens-30s-english28-01.mp4`
  sha256 `4dd023ff3dc0a98e43a59652d28c5f683a8b3c1465e95e14710cc3887e3171af` (23197446 bytes)
- Thumbnail: `courtlens-30s-english28-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip)
  sha256 `5c795ac209bc3cdf0e06a16fbb729f53d7a1090e75d48136aceab2828345f1a0`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (36 beats and cuts), `final-frame.jpg`. Caption bounds and frame
zero: `src/capcheck.py <mp4> <thumb> <out> 230 470 470 545`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 4.1 LU, true peak −2.4 dBFS (no clipping); mix gain 7.0 dB |
| Narration placement | 9/9 English lines at planned start +3 ms (similarity 0.94–0.97) |
| Pacing | hook 0.05–1.31 s; superhook 1.75–4.76 s; proof 5.35–20.27 s; payoff 21.95–24.88 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a kraft SALARY envelope with ₹ notes and a red CASH ONLY stamp on a desk under a warm spotlight, with "SALARY: CASH ONLY?" (mean luma 190/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.57/255 outside the chip band (99th percentile 4.3). Voice starts at 0.05 s. |
| Caption band (y≈280–460) | Caption ink in decoded frames (every 3rd frame): **x 110..889, y 285..449** |
| Top zone y<280 | 180 sampled frames, darkest pixel 205/255 → clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900. The desk surface reaching the lower corners is decoration only. |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (136 s), no capture retries, no partial re-render |

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–8 are word-perfect: "Salary only in cash", "no bank transfer, cash or nothing", "India's new wage code
    says", "Cash is a legal way to pay wages", "unless the government notifies your workplace for bank-only pay",
    "they must give you a wage slip", "due by the seventh of the next month", "Ask for your wage slip every month".
  - The only miss is the brand in line 9, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the CASH ONLY envelope on the desk. A bank card slides in and is refused ✕ and pushed away; on "cash or
  nothing" the envelope thumps. Chip shown.
- **Proof, one condition per shot:**
  - INDIA / CODE ON WAGES stamp
  - four tiles (notes, cheque, bank, phone ₹) pop in with ticks; the cash tile grows and glows: CASH IS LEGAL
  - a workplace gets a BANK ONLY notice; the bank token goes in ✓ and the cash bounces off ✕: UNLESS NOTIFIED
  - the WAGE SLIP rises out of the envelope and is paper-clipped on ✓: WAGE SLIP, ALWAYS
  - the calendar flips from PAY MONTH to NEXT MONTH and a red ring circles the 7th: BY THE 7TH
- **Payoff:** three monthly envelopes arrive in turn, each with its slip clipped on ✓: ASK FOR THE SLIP.
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut.
  - The calendar flip passes edge-on for about 3 frames (17.8 s); this is intended motion.
  - No defect needed a re-render.

## Defects found and fixed (stills review, before the full render)
- **CASH ONLY stamp:** it collided with "SALARY" and the envelope's left edge (stamp resized and raised; "SALARY"
  lowered).
- **Payoff envelopes:** too small, then overlapping (now scale 0.46 at 255 px spacing).
- **Blank beats at two cuts:** stamp → modes (the tiles now start at 6.85 s) and due → payoff (the first envelope
  arrives at 21.7 s).
