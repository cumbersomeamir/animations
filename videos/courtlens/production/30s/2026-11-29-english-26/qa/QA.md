# QA: courtlens-30s-english26-01.mp4 (English, India; batch 26) + thumbnail

- Video: `videos/courtlens/production/30s/2026-11-29-english-26/courtlens-30s-english26-01.mp4`
  sha256 `8a022dbe55bc6dc14b4b030d64743ccfab38eab95da2e7b118ea3c73abfc8102` (24192167 bytes)
- Thumbnail: `courtlens-30s-english26-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip)
  sha256 `7ef8770248c9e5b24b36bd575a6938f9917439d52a58dd30bd900cb315f1d611`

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
| Loudness / clipping | −16.0 LUFS integrated, LRA 3.1 LU, true peak −2.4 dBFS (no clipping); mix gain 6.0 dB |
| Narration placement | 9/9 English lines at planned start +3 ms (similarity 0.95–0.98) |
| Pacing | hook 0.05–1.20 s; superhook 1.80–5.65 s; proof 6.10–20.64 s; payoff 22.20–25.33 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a night hospital emergency entrance (glowing EMERGENCY sign, glass doors, a stretcher at the edge) with the ADMISSION form (NAME / PHONE / red DEPOSIT ₹) in front, and "YOU HELPED. NOW YOU PAY?" (mean luma 187/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.55/255 outside the chip band (99th percentile 6.0). Voice starts at 0.05 s. |
| Caption band (y≈280–460) | Caption ink in decoded frames (every 3rd frame): **x 117..884, y 285..449** |
| Top zone y<280 | 180 sampled frames, darkest pixel 205/255 → clear |
| Captions | 13 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 (the payoff ✓ badge centre is at x 850) |
| Missing assets | none: Inter faces (including ₹), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (139 s), no capture retries, no partial re-render |

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.012**.
  - Lines 1–8 are word-perfect: "India's Good Samaritan law says", "you can't be made to pay for their treatment", "or
    give your name and phone number", "Be a witness only if you choose, when and where it suits you", "You're not
    liable for their injury", "Get them to hospital. Then you're free to leave".
  - The only miss is the brand in line 9, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the EMERGENCY sign glows; the glass doors slide open and warm light spills out; a stretcher rolls in and
  recedes into depth. On "deposit" the form is pushed towards you and the DEPOSIT row pulses. Chip shown.
- **Proof, one condition per shot:**
  - INDIA / GOOD SAMARITAN stamp
  - your cash slides towards the form; DEPOSIT is struck out with ✕ and the cash drops back: NOT YOUR BILL
  - the camera closes on NAME / PHONE; the pen backs off; padlocks spring on: NAME? OPTIONAL
  - WITNESS? YES / NO; your finger hovers and chooses YES, then withdraws; calendar and house pop in: YOUR CHOICE
  - a gavel lifts over a first-aid kit; a shield springs up; the gavel strikes and bounces off with a flash: NOT LIABLE
- **Payoff:** a map: a fallen scooter, a car driving the route to the hospital (cyan trail, ✓), a dotted walk back out:
  FREE TO LEAVE.
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. The GOOD SAMARITAN stamp slams in over the fading hook
  (about 5.9 s). No defect needed a re-render.

## Defects found and fixed (stills review, before the full render)
- **Blank beat at the hook → stamp cut (about 5.95 s):** the hook now fades out to v3+0.2 and the stamp lands at 6.0.
- **Witness card too small at its cut:** its spring now starts earlier.
- **Finger overlapped the calendar:** the finger now withdraws before the icons arrive.
- **Name-scene clipboard crowded the pill:** reduced from 1.35× to 1.28×.
