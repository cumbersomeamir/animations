# QA: courtlens-30s-english27-01.mp4 (English, India; batch 27) + thumbnail

- Video: `videos/courtlens/production/30s/2026-11-30-english-27/courtlens-30s-english27-01.mp4`
  sha256 `6df27fd393e17215b8ab63e3077871365d4ee7b5d3ead24dd446fc47ce9dcf83` (23133740 bytes)
- Thumbnail: `courtlens-30s-english27-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip)
  sha256 `01559672754c810f0c056ed7513dc5af4ad333ecb9018c8aa8ff3ea0ee6510c1`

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
| Loudness / clipping | −16.0 LUFS integrated, LRA 3.1 LU, true peak −2.4 dBFS (no clipping); mix gain 6.4 dB |
| Narration placement | 9/9 English lines at planned start +3 ms (similarity 0.95–0.97) |
| Pacing | hook 0.05–2.37 s; superhook 2.65–6.06 s; proof 6.35–21.23 s; payoff 22.40–25.41 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a phone banking app (SAVINGS A/C) with a big red −₹500, the zero-line marker in the red, a "MIN BAL. FINE −₹500" row, a red ↓ badge and a red glow, under "YOUR BALANCE: −₹500?" (mean luma 204/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.57/255 outside the chip band (99th percentile 6.3). Voice starts at 0.05 s. |
| Caption band (y≈280–460) | Caption ink in decoded frames (every 3rd frame): **x 104..893, y 285..449** |
| Top zone y<280 | 180 sampled frames, darkest pixel 205/255 → clear |
| Captions | 14 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1356–1456; vital labels at x ≤ 900 (the hook's ↓ badge edge at x 824) |
| Missing assets | none: Inter faces (including ₹ and −), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (123 s); then a partial re-render of frames 74–91, 143–157 and 743–771 (see below) and an audio re-mux onto the same frames |

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.012**.
  - Lines 1–8 are word-perfect: "minus 500 rupees", "fined you for a low balance and pushed you below zero", "RBI's
    rules for banks say", "that fine alone can't take your savings account below zero", "warn you by SMS, email, or
    letter", "at least a month to top up", "in proportion to the shortfall", "ask your bank to reverse it".
  - The only miss is the brand in line 9, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the red −₹500 balance with a pulsing ↓ badge. In the superhook the balance rolls back to ₹0, the fine row
  slides in on "fined", and on "pushed" the number rolls down to −₹500, the phone shakes and the marker slides into
  the red. Chip shown.
- **Proof, one condition per shot:**
  - RBI / MINIMUM BALANCE stamp
  - the FINE brick falls onto the ₹200 balance, presses it down to the steel floor at ₹0, strains, clangs and cracks;
    the red "−" zone stays empty: NEVER BELOW ₹0
  - the LOW BALANCE alert with a ringing bell; SMS, email and letter icons pop on each word: WARNED FIRST
  - the 1 MONTH calendar fills day by day; a ₹ coin drops ✓: AT LEAST A MONTH
  - the SHORTFALL bar grows and shrinks with the linked FINE bar following: IN PROPORTION
- **Payoff:** the phone at −₹500; a tap on the fine; a cyan reverse arrow; the balance rolls back to ₹0 and the fine is
  struck ✓: ASK TO REVERSE.
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. The RBI stamp slams in over the fading hook.

## Defects found and fixed
- **Stills review, before the full render:**
  - the bell overlapped LOW BALANCE (text and bell repositioned)
  - the fine-row label was cramped (shortened to "MIN BAL. FINE")
  - the reverse arrow and tick collided with the phone top (arc widened, tick moved beside the balance)
  - the warn card arrived 0.5 s into its scene (now springs at the cut)
  - the thumbnail was strengthened (red ↓ badge, stronger red glow)
- **Decoded-frame review of the full render:**
  - **Defect:** while the counter rolled through zero, the balance briefly read "−₹0" for a frame or two (about
    2.9 s, 4.9 s and 25.4 s), and the marker stayed red at ₹0.
  - **Fix:** the sign and colours now follow the displayed (rounded) amount.
  - **Re-render:** frames 74–91, 143–157 and 743–771 only. The boundary frames 74, 143, 743 and 771 are
    byte-identical to the original render, confirming deterministic output. The audio was re-muxed (`SKIP_FRAMES=1`)
    and all checks above were re-run on the final file.
  - **Verified:** decoded frames at 2.88, 4.90 and 25.40 s now show "₹0" with a cyan marker.
