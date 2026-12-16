# QA: courtlens-30s-english40-01.mp4 (English, India; batch 40) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-16-english-40/courtlens-30s-english40-01.mp4`
  sha256 `7303028c90666f6318069074fcff2e0943ee9171f4d9bbeece3167e57879a5f8` (24576002 bytes)
- Thumbnail: `courtlens-30s-english40-01-thumbnail.png` (PNG 1080x1920).
  sha256 `334375d5be8df04620802b521dff4d9256278adbb1eccd00ca43c03f42d29798`
  - It is the frame-zero composition plus the series chip.
  - It won the A/B test in `notes/STORYBOARD.md`; the 160 px grid is in `thumb-compare-160.png`.

Machine-readable: `qa_report.json` and `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (34 beats and cuts) and `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors (`ffmpeg -xerror … -f null -`) |
| Loudness / clipping | −16.0 LUFS integrated, LRA 3.8 LU, true peak −2.4 dBFS (no clipping); mix gain 6.0 dB; music ducked under the narration |
| Music bed | Present from frame 0 (−34.5 dB mean over 0–0.045 s), in the hook→story gap (−35.5 dB over 1.56–1.74 s) and between the payoff and the CTA (−34.3 dB over 25.0–26.6 s); fades to silence at the end (−91.0 dB over the last 0.08 s) |
| Narration placement | 7/7 English lines at planned start +3 ms (similarity 0.950–0.984) |
| Pacing | Hook 0.05–1.54 s; story 1.75–7.02 s; proof 7.65–15.04 s; exception (coins) 15.65–19.37 s; payoff 20.10–24.80 s; CTA 26.95–29.90 s (final 3.05 s) |
| First frame | See note 1 below the table |
| Hook headline (0–1.6 s, intended large) | Ink x **114..884**, y 294..554: inside the 100–900 band, below the y<280 account-UI zone and away from the bottom/right controls |
| Regular captions (1.6–30 s) | Ink in band 230–470: x 105..895, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | Every 5th frame (180 frames): darkest pixel 204/255, so the zone is clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill on screen |
| Bottom/right controls | Pills at y≈1438–1448; vital labels at x ≤ 900; nothing below y≈1660 apart from the frame-zero UPI stand (decoration) and notes flying in |
| Missing assets | None: the Inter faces (including ₹ and ✓/✕), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (133.2 s), no capture retries, no partial re-render |

**Note 1, first frame:**
- Decoded frame 0 is the full composition: a fan of stylised rupee notes (₹500 in front) under a big red prohibition
  ring and slash, a small UPI ONLY stand bottom right and a red glow, under "NO CASH, ONLY UPI?" in large type.
- Mean luma 194/255; there is no fade or logo intro.
- It matches the thumbnail at mean abs diff 1.61/255 (99th percentile 6.3), with the chip band y 580–655 excluded.
- Voice starts at 0.05 s.

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** rupee notes under a big red no-cash sign, with a small UPI ONLY stand, red glow.
  - **B:** a UPI ONLY QR stand, with a hand from above pushing a fan of notes away and a red ✕.
  - Both were downscaled to 160×284 and compared in a grid with the episode 38–39 thumbnails (`thumb-compare-160.png`).
- **A states the hook by itself:** one focal point (the red ring) over an object that says "cash". In B the hand and
  the QR merge into one shape, so the idea needs a second look.
- **Measured on the 160 px versions:**

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.228 | 0.192 |
  | Dark pixels | 1798 | 2331 |
  | Red pixels | 3283 | 698 |
  | Headline contrast | 0.89 | 0.89 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render (`cmp`), re-checked after the last
  scene edit.
- **The opening uses that exact frame and pays it off:**
  - Rewind (1.6–2.1 s): the sign fades and the notes drop away.
  - The plate arrives on "dinner"; the BILL slides in on "bill" and counts to ₹640 on "640".
  - Your notes slide up on "cashier"; the UPI ONLY stand pops up on "pushes".
  - The cashier's hand pushes the notes back; the red no-cash sign slams over them on "back" (6.61 s), rebuilding the
    frame-zero idea inside the story.

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–6 are word-perfect after normalisation. These include "Under the RBI Act, rupee notes are legal tender
    anywhere in India", "valid by law to pay what you owe", "only up to a thousand rupees at once" and "the exact
    amount in valid notes is a lawful way to pay".
  - The only miss is the brand in line 7, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook / story:**
  - the cover frame, the rewind, the plate
  - the BILL counting ₹0 → ₹640
  - the notes sliding up beside it, UPI ONLY popping up, the hand entering from the right (below the caption band) and
    pushing the notes down
  - the no-cash sign slamming with shake and red glow
  - the series chip during the story
- **Proof:**
  - RESERVE BANK OF INDIA ACT card slams on as line 3 starts (7.6 s)
  - ₹500 note on "rupee"; LEGAL TENDER stamps in on "legal" (10.31) and the note glows
  - six location pins pop in on "anywhere" (no map)
  - bill = notes with a matching ₹640 on "valid"; the notes glow on "law", slide onto the bill on "pay"
  - ✓ on "owe", then the pill VALID PAYMENT
- **Exception:**
  - coins drop one by one onto a stack; a ₹10 coin face with ✓ on "count", fading on "only"
  - the dashed ₹1,000 limit line on "thousand"
  - one red coin too many lands above the line with ✕ on "once", then COINS: UP TO ₹1,000
- **Payoff:**
  - the plate is whisked away on "eaten"; a bill tray with the BILL slides in
  - ₹500, ₹100, ₹20 and ₹20 are counted onto it with a running total (₹500 → ₹600 → ₹620 → ₹640)
  - the total turns cyan with ✓ on "notes"; LAWFUL PAYMENT on "lawful"
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:**
  - Crossfades carry content through every cut.
  - At ~16.0 s the ₹10 coin face springs in from a dot for two or three frames, a normal pop-in.
  - At ~21.0 s the tray grows in beside the departing plate.
  - Both are intended motion; no defect needed a re-render.

## Defects found and fixed
- **Script:** the first draft ran 29.5 s; lines 4–6 were tightened (24.9 s of speech).
- **Thumbnail A draft:** the UPI ONLY stand sat under the edge of the ring, hiding its label. It was moved clear to
  (CX+330, 1660).
- **Stills review:**
  - The stage was empty at 7.6 s; the law card now slams on as line 3 starts.
  - The hook bill was enlarged (s 1.05) and raised.
- **First full render (rejected, not committed):** the QA failed and the file was rebuilt.
  - **Hand in the top zone:** the cashier's hand entered from the top right, through the y<280 account-UI zone and
    the caption band (5.67–5.93 s; darkest pixel 10, ink at y 452–470 in 3 frames). Its path now starts at
    (CX+800, 900), off-screen right and below the caption band.
  - **Stray dot:** the value-scene notes started as a stray dot at 12.6 s. They now fade in with their spring.
  - After the rebuild, every check above passes.
- **Loudness:** a test mix at 7.0 dB gain measured −15.1 LUFS; set to 6.0 dB (final −16.0 LUFS, true peak −2.4).
