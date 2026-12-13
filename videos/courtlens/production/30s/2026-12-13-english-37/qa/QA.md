# QA: courtlens-30s-english37-01.mp4 (English, India; batch 37) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-13-english-37/courtlens-30s-english37-01.mp4`
  sha256 `61f604244a64b58ac1964efc4a291e412e97c2695dc48b2e6b7af3e528f79256` (24154632 bytes)
- Thumbnail: `courtlens-30s-english37-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `5b7560174174becea3f5a2ffd6431f626360119a85d49c5ef68ad8e1e0b75eac`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (34 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 2.9 LU, true peak −2.4 dBFS (no clipping); mix gain 6.5 dB; music under the narration (ducked) |
| Music bed | present from frame 0 (−34.0 dB mean over 0–0.05 s) and in the gap between the payoff and the CTA (−32.2 dB mean over 25.7–26.9 s); fades to silence at the end (−90.3 dB over the last 0.08 s) |
| Narration placement | 8/8 English lines at planned start +3 ms (similarity 0.947–0.978) |
| Pacing | hook 0.05–1.45 s; superhook 1.60–6.19 s; proof 6.45–22.95 s; payoff 23.20–25.60 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a navy phone showing "₹499 / month" with a giant glowing KEEP PLAN button, and a magnifier enlarging a tiny red "cancel", under "CAN'T FIND THE CANCEL BUTTON?" in large type (mean luma 203/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.68/255 outside the chip band y 580–655 (99th percentile 6.7). Voice starts at 0.05 s. |
| Hook headline (0–1.6 s, intended large) | ink x **104..894**, y 341..490 (per-caption minimum size 84 px so the long hook fits the 100–900 band). It stays below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (1.6–30 s) | ink in band 230–470: x 112..888, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | every 5th frame (180), darkest pixel 178/255 → clear |
| Captions | 19 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1418; vital labels at x ≤ 900 (the ✕ badges were nudged inside x 900). No text in the bottom-right corner. |
| Missing assets | none: Inter faces (including ₹ and ✓/✕), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (126.7 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** a navy phone with "₹499 / month", a giant glowing KEEP PLAN button and a tiny faint "cancel"; a
    magnifier enlarges "cancel" in red.
  - **B:** a spring mousetrap caught mid-snap toward a bank card on the plate, a FREE TRIAL bait tag, speed lines
    and a red glow.
  - Both were downscaled to 160×284 and compared in a grid with the episode 34–36 thumbnails.
- **A reads at once as "the cancel button is hidden":** one focal point (phone + lens) and built-in tension (a
  giant KEEP vs a cancel that needs a magnifier). B's trap metaphor needs a beat, its wood blends into the beige
  background, and its lower half is empty.
- Measured on the 160 px versions (re-measured after the hook-fit fix):

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.243 | 0.214 |
  | Dark pixels | 2316 | 876 |
  | Headline contrast | 0.86 | 0.86 |

- **A was exported; B was not.** The exported PNG is byte-identical to the A render (re-exported after the hook-fit
  fix and compared with `cmp`). B's trap returns in the proof on "subscription trap" (9.39 s).
- **The opening uses that exact frame and pays it off:**
  - rewind: the lens slides away and fades, the screen flips back to 7 DAYS FREE on "free trial" (1.6–1.95 s)
  - flip to ₹499 / month with a red "₹499 DEBITED" banner, red flash and shake on "paid" (2.98 s)
  - a finger taps five screens deeper (4.1–5.6 s); the magnifier finds the tiny "cancel" on screen 5 on "deep"
    (5.85 s)

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.012**.
  - Lines 1–7 are word-perfect after normalisation, including "Your free trial became a paid plan", "India's
    dark-pattern guidelines call it a subscription trap", "Even forcing card details for free trials is banned" and
    "for card or UPI autopay, you must get an alert at least a day ahead, with an opt-out".
  - The only miss is the brand in line 8, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the cover frame, the rewind to the free trial, the paid flip with the debit banner, the five-screen hunt
  and the magnifier finding "cancel" (with the series chip in the superhook).
- **Proof:**
  - DARK PATTERN GUIDELINES stamp (7.0 s); SUBSCRIPTION TRAP pops in red (9.0); a small trap snaps shut on a card
    (9.39)
  - tile 1: KEEP + faded "cancel" + crossed eye on "hiding cancel" (10.05); tile 2: a maze whose long red path draws
    on "lengthy" (11.75–12.4); ✕ on both + BANNED pill (13.1)
  - tile 3: a card pushed into a FREE gift box (14.5–15.55); ✕ and the BANNED pill pulse (16.6)
  - card, UPI badge and spinning autopay arrows pop in on the words (17.62 / 18.25 / 18.95)
  - the AUTOPAY ALERT card drops (₹499, debit in 24 hrs, OPT OUT) (20.45); the 24-HRS ring fills + pill AT LEAST
    24 HRS (21.05); OPT OUT glows on "opt-out" (22.45)
- **Payoff:** the small maze tile is ✕'d and leaves on "skip the maze" (23.45); the finger taps OPT OUT (24.62) →
  ₹499 struck through, ✓ OPTED; pill OPT OUT ✓ (25.25).
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:**
  - Crossfades carry content through most cuts.
  - At ~6.5 s, ~10.0 s and ~17.5 s the stage is near-empty for a few frames while the caption stays up and the next
    prop (stamp card, tiles, icon row) pops in. These are intended breath cuts, the same rhythm as accepted episodes
    34–36.
  - The stamp shows its kicker only from 7.0 to 9.0 s before SUBSCRIPTION TRAP replaces it (by design).
  - No defect needed a re-render after the second build.

## Defects found and fixed
- **Thumbnail (before the comparison):**
  - A: the phone's top bezel collided with the series chip (phone moved to y 1124, scale 0.86).
  - B: the FREE TRIAL tag crossed x 900 (moved inward); the flat cocked bar had no tension (frame zero now catches
    the bar mid-snap with speed lines and a red glow).
- **Stills (before the full render):**
  - the rewind magnifier stayed opaque (it now fades)
  - the banned tiles were small (enlarged); tile 3 overlapped the pill (moved up)
  - the icon row and alert card were small (enlarged; alert at 1.14×); the skip-maze tile overlapped the alert
    header (moved to y 680)
  - the OPTED button was cramped (widened); the ₹ inside the spinning autopay icon rotated (kept upright)
  - a ✕ badge crossed x 900 (nudged inside)
- **TTS:**
  - the first script ran 29.35 s (shortened)
  - "turned paid" was heard as "turn paid" (now "became a paid plan")
  - "So is forcing" was heard as "so as" (now "Even forcing card details for free trials is banned"; the article
    "a" was dropped because ASR skipped it)
- **Loudness:** the 5.8 dB mix gain gave −16.7 LUFS; raised to 6.5 dB (final −16.0 LUFS, true peak −2.4).
- **First full render → re-render:** QA of the first render found the 34-character hook headline inked at
  x 58–940, outside the 100–900 band (the 96 px hook floor overflowed). Added a per-caption minimum size (84 px for
  this hook) to `layoutCaption`, re-exported the thumbnail (A/B re-measured; A still wins), re-rendered the whole
  video and re-ran every check above on the new file. Hook ink is now x 104..894.
