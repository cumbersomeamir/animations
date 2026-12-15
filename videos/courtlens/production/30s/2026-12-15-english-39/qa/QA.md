# QA: courtlens-30s-english39-01.mp4 (English, India; batch 39) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-15-english-39/courtlens-30s-english39-01.mp4`
  sha256 `fec57c385dbe6c4fd695b52a36e2550c396068971ff35d43f1bae540f8709c4a` (26172056 bytes)
- Thumbnail: `courtlens-30s-english39-01-thumbnail.png` (PNG 1080x1920). It is the frame-zero composition plus the
  series chip, and won the A/B test in `notes/STORYBOARD.md`; the 160 px grid is in `thumb-compare-160.png`.
  sha256 `8dbc75c8d6aea35095dec628b414716b68c54ac77565aaf50a17d3f6fdb68c37`

Machine-readable: `qa_report.json` and `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (34 beats and cuts) and `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.1 LUFS integrated, LRA 3.3 LU, true peak −2.4 dBFS (no clipping); mix gain 7.0 dB; music ducked under the narration |
| Music bed | Present from frame 0 (−33.6 dB mean over 0–0.05 s) and in the gap between the payoff and the CTA (−32.0 dB mean over 25.6–26.9 s); fades to silence at the end (−90.3 dB over the last 0.08 s) |
| Narration placement | 7/7 English lines at planned start +3 ms (similarity 0.943–0.983) |
| Pacing | Hook 0.05–0.98 s; superhook 1.35–6.55 s; proof 7.00–16.77 s; remedy 17.25–20.48 s; payoff 21.00–25.23 s; CTA 26.95–29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a GYM MEMBERSHIP card (12 MONTHS · ₹18,000) with a big red NO REFUND stamp across its lower half, a dumbbell beneath and a red glow, under "NO REFUND, EVER?" in large type (mean luma 197/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.71/255 (99th percentile 9.3), with the chip band y 580–655 excluded. Voice starts at 0.05 s. |
| Hook headline (0–1.3 s, intended large) | Ink x **107..887**, y 309..534: inside the 100–900 band, below the y<280 account-UI zone and away from the bottom/right controls |
| Regular captions (1.3–30 s) | Ink in band 230–470: x 117..884, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | Every 5th frame (180 frames): darkest pixel 205/255, so the zone is clear |
| Captions | 14 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill on screen |
| Bottom/right controls | Pills at y≈1418–1438; vital labels at x ≤ 900; nothing below y≈1600 apart from the hook dumbbell (decoration) |
| Missing assets | None: the Inter faces (including ₹ and ✓/✕), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (138.5 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** the gym membership card with a big red NO REFUND stamp across it, a dumbbell beneath, red glow.
  - **B:** a ₹18,000 receipt pinned under a big dumbbell, red glow.
  - Both were downscaled to 160×284 and compared in a grid with the episode 37–38 thumbnails (`thumb-compare-160.png`).
- **A states the hook by itself:** one focal point (the red stamp) on an object that says "gym" and "₹18,000". B
  reads as "gym + receipt", and the no-refund idea depends on the headline.
- Measured on the 160 px versions:

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.293 | 0.251 |
  | Dark pixels | 3450 | 3192 |
  | Red pixels | 702 | 0 |
  | Headline contrast | 0.87 | 0.87 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render (`cmp`).
- **The opening uses that exact frame and pays it off:**
  - Rewind (1.3–1.7 s): the stamp fades and the card rises; PAID ✓ on "prepaid" (1.59).
  - The 12-month calendar arrives on "year"; months 1–2 tick on "gym"; the pin hops cities on "moved"; ten months grey
    out on "month two".
  - The card drops back on "contract" (4.99), its fine print turns red, and the stamp slams NO REFUND on "no refunds"
    (5.65), rebuilding frame zero.

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–6 are word-perfect after normalisation. These include "the contract says no refunds", "calls one-sided
    terms an unfair contract", "a penalty far bigger than the gym's loss, or an unreasonable condition" and "A State
    Consumer Commission can declare such terms void".
  - The only miss is the brand in line 7, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:**
  - the cover frame, the rewind, PAID ✓
  - the calendar with months 1–2 ticked, the pin hop and ten greyed months
  - the card's return, the stamper hovering, the NO REFUND slam with impact lines and red glow
  - the series chip during the superhook
- **Proof:**
  - CONSUMER PROTECTION ACT card (7.0 s), with a level balance arriving below; it tips to the gym's side on
    "one-sided" (9.34); UNFAIR CONTRACT stamps in red (10.64)
  - PENALTY bar shoots up (12.5–13.6) beside a tiny LOSS bar on "loss" (14.26); a TERMS tile with a red squiggle on
    "condition" (15.48), ✕, and the pill ONE-SIDED
- **Remedy:** the stamped card; the commission building rises on "Commission"; a navy stamper swings in from the right
  on "declare" and strikes on "void" (19.97). NO REFUND is struck through, VOID lands on top, then NULL AND VOID.
- **Payoff:**
  - a phone with PAY ₹18,000; the finger hovers with a red ring on "pay" and backs off
  - the TERMS sheet slides in on "ask"; the phone becomes a camera and photographs it with a flash and ✓ on "writing"
    (23.54)
  - a ₹18,000 RECEIPT slides up on "keep", with ✓ on "receipt" (24.8)
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:** crossfades carry content through every cut. At ~12.0 s and ~17.0 s the stage is near-empty for a
  few frames while the caption stays up and the next prop (the penalty tile, the gym card) springs in. These are
  intended breath cuts, the same rhythm as accepted episodes 34–38. No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Script:** ASR heard "the fine print says" as "fine prints as"; changed to "the contract says" (lines
  re-synthesised and re-aligned).
- **Thumbnail A draft:** the stamp covered the price row and "12 MONTHS" collided with "₹18,000". The card was
  redesigned with a clear lower half for the stamp and smaller price text, and the dumbbell was moved out from under
  the card.
- **Stills review:**
  - The stamper passed through the caption band on its way down; it now fades in at hover height and lifts only
    slightly.
  - The balance touched the Act card; the card moved up and the balance down and larger, arriving earlier so the stage
    is not empty.
  - The VOID stamp landed over the header under a crossing tool. It now has an opaque backing, and the tool swings in
    from the right.
  - The payoff phone was small. It is larger, the flash is a radial glow (it was a hard-edged rectangle), and the
    finger exits fully off-screen.
  - The LOSS / PENALTY labels touched; they were spaced apart.
- **Loudness:** a test mix at 6.0 dB gain measured −17.0 LUFS; set to 7.0 dB (final −16.1 LUFS, true peak −2.4).
