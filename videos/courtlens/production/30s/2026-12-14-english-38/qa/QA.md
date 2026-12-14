# QA: courtlens-30s-english38-01.mp4 (English, India; batch 38) + thumbnail

- Video: `videos/courtlens/production/30s/2026-12-14-english-38/courtlens-30s-english38-01.mp4`
  sha256 `2eacedfcb8666039b5b706767e2e48346625f47a20f3bd8ce32f2be9ffaa685f` (27415713 bytes)
- Thumbnail: `courtlens-30s-english38-01-thumbnail.png` (PNG 1080x1920; = frame-zero composition + series chip; the
  winner of the A/B test in `notes/STORYBOARD.md`)
  sha256 `7e3116c41a8618cc19fe120ca610a70080350c59702997db10431f2560dbd998`

Machine-readable: `qa_report.json`, `asr_check.json`. Decoded from the final MP4: `frame-zero.jpg`,
`contact-sheet-1fps.jpg`, `transition-frames.jpg` (39 beats and cuts), `final-frame.jpg`.

## Automated checks (all PASS, on the final file)
| Check | Result |
|---|---|
| Duration | 30.000000 s (container, video and audio) |
| Video | H.264 High, 1080x1920, yuv420p, 30/1 fps, 900 frames counted by full read, BT.709 |
| Audio | AAC-LC 48 kHz stereo |
| Full FFmpeg decode | exit 0, no errors |
| Loudness / clipping | −16.0 LUFS integrated, LRA 2.5 LU, true peak −2.4 dBFS (no clipping); mix gain 6.0 dB; music under the narration (ducked) |
| Music bed | present from frame 0 (−34.5 dB mean over 0–0.05 s) and in the gap between the payoff and the CTA (−33.1 dB mean over 25.5–26.9 s); fades to silence at the end (−91.0 dB over the last 0.08 s) |
| Narration placement | 8/8 English lines at planned start +3 ms (similarity 0.950–0.986) |
| Pacing | hook 0.05–1.24 s; superhook 1.50–6.25 s; proof 6.60–17.95 s; remedy 18.35–21.02 s; payoff 21.45–25.44 s; CTA 26.95 → 29.90 s (final 3.05 s) |
| First frame | Decoded frame 0 is the full composition: a blue phone and an orange cover on a shop counter, wrapped in two steel chains, a gold padlock in the middle and a red ₹999 tag, with a red glow, under "NO COVER, NO PHONE?" in large type (mean luma 171/255; no fade or logo intro). It matches the thumbnail at mean abs diff 1.69/255 outside the chip band y 580–655 (99th percentile 7.3). Voice starts at 0.05 s. |
| Hook headline (0–1.45 s, intended large) | ink x **111..889**, y 306..538. It stays inside the 100–900 band, below the y<280 account-UI zone and away from the bottom/right controls. |
| Regular captions (1.45–30 s) | ink in band 230–470: x 108..891, **y 305..450**; no frame has ink at y 452–470 after the hook (all 900 frames checked) |
| Top zone y<280 | every 5th frame (180), darkest pixel 205/255 → clear |
| Captions | 16 English chunks, ≤ 2 lines, non-overlapping; at most the caption plus one short pill |
| Bottom/right controls | Pills sit at y≈1418; vital labels at x ≤ 900. The shop counter fills the bottom of the hook and payoff as decoration only (no text there). |
| Missing assets | none: Inter faces (including ₹ and ✓/✕), the icon and all drawn props render (frames reviewed) |
| Render | 900/900 frames in one pass (120.0 s), no capture retries, no partial re-render |

## Thumbnail check (phone-grid size)
- **Candidates:**
  - **A:** a blue phone and an orange cover chained together with a gold padlock and a red ₹999 tag on a shop
    counter, red glow.
  - **B:** the orange cover slammed down in front of the phone (red slam lines), a big ₹999 tag, a customer's hand
    reaching in.
  - Both were downscaled to 160×284 and compared in a grid with the episode 35–37 thumbnails.
- **A reads at once as "forced together":** one focal point (the padlock joining two products) with built-in tension.
  B reads as "a ₹999 cover"; the condition (no phone without it) is less clear.
- Measured on the 160 px versions:

  | Measure | A (final) | B |
  |---|---|---|
  | Subject RMS contrast | 0.32 | 0.33 |
  | Dark pixels | 2161 | 2300 |
  | Red pixels | 2862 | 3601 |
  | Headline contrast | 0.89 | 0.89 |

- The numbers are near-equal, so the decision rests on which picture tells the tie-in; that is A.
- **A was exported; B was not.** The exported PNG is byte-identical to the A render (`cmp`).
- **The opening uses that exact frame and pays it off:**
  - rewind: the padlock lifts away, the chains slide off, the cover slides out (1.45–1.9 s)
  - a shop awning drops on "shop" (1.7 s); the phone glows on "phone" (2.44 s); a hand reaches for it on "sold"
  - the cover slams in on "only" (3.16 s), the chains whip round on "with" (3.64 s), and the padlock clicks shut with
    the ₹999 tag on "999" (4.18 s): frame zero rebuilt

## English audio/caption timing check (ASR-only; limitation stated)
- **Not performed:** nobody watched the video in real time or listened to the audio. The listening proxy is a local
  faster-whisper "medium" (language=en) run on the final mix.
- **Final mix:** full WER **0.013**.
  - Lines 1–7 are word-perfect after normalisation, including "India's Consumer Protection Act calls that a
    restrictive trade practice", "Making you buy one thing to get another is listed in the Act" and "If they refuse,
    call 1915".
  - The only miss is the brand in line 8, heard as "Courtlands" (an ASR spelling, as in all accepted episodes).
- **Caption alignment:** all recognised words fall inside the on-screen caption window (`words_outside_captions = []`).

## Visual review (decoded frames)
- **Hook:** the cover frame, the rewind, the awning, the phone alone, the reaching hand, the cover slam, the chains and
  the padlock with the ₹999 tag (with the series chip in the superhook).
- **Proof:**
  - CONSUMER PROTECTION ACT card (6.7 s); RESTRICTIVE TRADE PRACTICE stamps in red (9.5); a mini bundle locks under
    it on "practice" (10.22)
  - the Act page with clause 2(41)(ii): a cover on "buy" (11.88), arrow + padlock on "get" (12.74), a phone on
    "another" (12.88); the highlighter sweep + SECTION 2(41) on "listed" (13.68)
  - optional combo tile (phone + dashed cover) with ✓ on "fine" (16.24); the chained tile with ✕ and FORCED COMBO on
    "not" (17.64)
- **Remedy:** the commission building; a gavel rises on "order" with ORDER TO STOP (19.77); it strikes the padlock on
  "stop" (20.73): the chains burst, the lock springs open, phone and cover part.
- **Payoff:** the phone alone with ✓ on "alone" (22.29), a red NO on "refuse" (23.41), a ringing handset and 1 · 9 · 1 · 5
  on "call 1915" (24.11–24.9) with a small NATIONAL CONSUMER HELPLINE label.
- **CTA:** the Courtlens icon, arc and "Follow Courtlens / Everyday Indian law, explained" (unchanged layout).
- **Transitions:**
  - Crossfades carry content through most cuts; the payoff → helpline crossfade (24.0–24.3 s) briefly overlaps the
    handset with the dimmed phone, by design.
  - At ~6.5 s, ~11.0 s, ~15.0 s and ~18.3 s the stage is near-empty for a few frames while the caption stays up and
    the next prop (card, Act page, tile, building) pops in: intended breath cuts, the same rhythm as accepted
    episodes 34–37.
  - No defect needed a re-render.

## Defects found and fixed (before the full render)
- **Hook fit:** the first hook, "No phone without the cover?", needed a ~16-character line; rewritten to "No cover, no
  phone?" (lines re-synthesised and re-aligned) so the headline fits x 100–900 at a large size.
- **Stills review:**
  - the customer's hand stayed parked at the left edge after the cover landed (it now withdraws fully)
  - the Act card arrived late, leaving ~0.9 s of empty stage (it now lands at 6.7 s)
  - the optional-combo tile sat off-centre alone for ~2 s (it now starts centred and slides left as the forced tile
    arrives); the "+" overlapped the phone (moved above)
  - the gavel's "raised" pose pointed down and overlapped the building; the ORDER TO STOP pill appeared only 0.3 s
    before the cut and overlapped the freed phone (gavel pivot/angles, building and bundle positions fixed; the pill
    now appears on "order")
  - a sliver of the departing cover stayed at the right edge in the payoff (it now leaves the frame)
- **Loudness:** a test mix at 6.5 dB gain measured −15.5 LUFS; set to 6.0 dB (final −16.0 LUFS, true peak −2.4).
