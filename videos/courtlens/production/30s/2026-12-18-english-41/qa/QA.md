# QA: courtlens-30s-english41-01.mp4 (English, India; batch 41) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-18-english-41/courtlens-30s-english41-01.mp4`
  sha256 `7bb4a872fa2528e4d215a12fc1b424bf7a378a0addd09edde16da85ccfd24f2a` (25819985 bytes)
- Thumbnail: `courtlens-30s-english41-01-thumbnail.png` (PNG 1080x1920).
  sha256 `4a35f6b1f29cabf54deaf3cc91ad8458955ad05a49ba63ff3c6ea82e3ba8b73c`
  - It is the frame-zero composition plus the series chip.
  - It won the A/B test in `notes/STORYBOARD.md`; the 160 px grid is in `thumb-compare-160.png`.

Machine-readable: `qa_report.json` and `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (35 beats and cuts) and `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 2.9 LU, true peak −2.5 dBFS (no clipping); mix gain 5.8 dB; music ducked under the narration |
| Music bed | Present from frame 0 (−34.7 dB mean over 0–0.05 s), in the hook→story gap (−35.7 dB over 1.58–1.74 s) and between the payoff and the CTA (−33.1 dB over 25.05–26.9 s); fades to silence at the end (−91.0 dB mean over the last 0.08 s, max −78.3 dB) |
| Narration placement | 7/7 English lines at planned start +3 ms (similarity 0.950–0.983) |
| Pacing | Hook 0.05–1.57 s; story 1.75–6.21 s; proof (IT Act) 6.60–11.53 s; proof (CPA) 11.95–16.15 s; proof (Commission) 16.55–20.41 s; payoff 20.80–25.00 s; CTA 26.95–29.90 s (final 3.05 s) |
| First frame | See note 1 below the table |
| Hook headline (0–1.6 s, intended large) | Ink x **110..890**, y 337..496: inside the 100–900 band, below the y<280 account-UI zone and away from the bottom/right controls |
| Regular captions (1.6–30 s) | Ink in band 230–470: x 104..893, **y 305..449**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | Every 5th frame (180 frames): darkest pixel 204/255, so the zone is clear |
| Captions | 12 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill on screen |
| Bottom/right controls | The only pill (DIGITAL PROOF) sits at y≈1448; vital labels at x ≤ 900; nothing below y≈1660 apart from the frame-zero mixer (decoration) and the shop counter band in the story beat |
| Missing assets | None: the Inter faces (including ₹ and ✓/✕), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (105.1 s), no capture retries, no partial re-render |

**Note 1, first frame:**
- Decoded frame 0 is the full composition, with no fade or logo intro:
  - a big phone showing a cyan E-BILL (₹3,499, PAID)
  - a large red REJECTED stamp across it, with a red glow
  - a cracked mixer bottom left
  - "NO PAPER BILL, NO COMPLAINT?" in large type above
- Mean luma 207/255.
- It matches the thumbnail at mean abs diff 1.62/255 (99th percentile 9.0), with the chip band y 580–655 excluded.
- Voice starts at 0.05 s.

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** a phone e-bill stamped REJECTED, a cracked mixer, red glow.
  - **B:** a paper BILL with ✓ beside a smaller e-bill phone with a red ✕.
  - Both were downscaled to 160×284 and compared in a grid with the episode 39–40 thumbnails (`thumb-compare-160.png`).
- **A states the hook by itself:** one focal point (the stamp across the e-bill). B splits attention between two
  documents and needs reading.
- **Measured on the 160 px versions:**

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.223 | 0.195 |
  | Dark pixels | 1824 | 1630 |
  | Red pixels | 455 | 168 |
  | Headline contrast | 0.90 | 0.90 |

- **A was exported; B was not.** The exported PNG is pixel-identical to the A render (max diff 0), checked after the
  last scene edit.
- **The opening uses that exact frame and pays it off:**
  - Rewind (1.6–2.0 s): the phone and stamp lift away.
  - The mixer pops in on "mixer" and cracks on "broke"; DAY 7 pops on "week".
  - The shop counter slides in on "store"; an envelope lands on a rising e-bill phone on "emailed".
  - A stamper swings in on "doesn't" and slams REJECTED onto the phone on "count" (5.85 s), rebuilding the
    frame-zero idea inside the story.

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–6 are word-perfect after normalisation. These include "Under India's IT Act, a saved electronic record
    counts as writing in law", "covers you if you paid, online or offline", "the Consumer Commission, not the store,
    that admits a complaint" and "Digital proof is still proof".
  - The only miss is the brand in line 7, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook / story:**
  - the cover frame and the rewind
  - the mixer cracking, with a spark burst
  - DAY 7; the counter band; the envelope and e-bill
  - the stamper hovering, then REJECTED on the phone
- **IT Act:**
  - the card slams on
  - BILL ₹3,499 and the e-bill phone with the save badge
  - the REJECTED stamp knocked off
  - "=", then IN WRITING with ✓ on both bills
- **CPA:**
  - the card and the shield drawing on, then COVERED
  - the rupee token ✓
  - online (phone with cart) ✓ and offline (shop) ✓ tiles inside the shield
- **Commission:**
  - the shop and the COMPLAINT sheet, then the Commission building
  - ✕ on the dimmed shop
  - the sheet flies over and ADMITTED stamps onto it, then ✓
- **Payoff:**
  - the e-bill phone ✓ and the ₹3,499 PAID message ✓
  - the glow, then the DIGITAL PROOF pill
- **CTA:** unchanged.
- **Transitional frames:** short empty stages (≈0.3 s) at 11.9 s and 16.5 s while the next scene's first prop springs
  in, inside the crossfade. No stray marks, clipped props or text overlap found.

## Limitations
- Listening is ASR-only (above).
- The BSA 2023 is not narrated; its official text was unreachable (see `notes/LEGAL-SOURCES.md`).
