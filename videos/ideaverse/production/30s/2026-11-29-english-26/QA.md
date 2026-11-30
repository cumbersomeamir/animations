# QA — ideaverse-30s-english26-01.mp4 (English, batch 2026-11-29-english-26 / batch26)
sha256 0ad3f43a01f7a972a05344a338347bbf57c7be8fb71770dd66cfe67bff1ce2c2 · thumbnail `ideaverse-30s-english26-01-thumbnail.png`
(1080x1920 PNG, sha256 41f5efd9a5d857f8f10de8615593c9b7e05bf7f60bcd02042119c37359c936a6) · evidence in `qa/` (regenerate: `ASRPY=<python with faster-whisper> ./qa.sh`).

## Technical
- 30.000 s · H.264 High yuv420p 1080x1920 30/1 · 900 frames (count_frames 900) · AAC-LC 48 kHz stereo ≈194 kb/s · faststart.
- Full FFmpeg decode: OK, no errors. Loudness −15.0 LUFS, true peak −1.8 dBFS; music ducked under voice; key clacks on each tap,
  a soft "wrong" two-note on the swap, rising ticks as the columns grow, a glide + chime on the likelihood bars, low notes on
  "not in the dictionary", a whoosh + clack as Lump lands, backspace clack, Add tap + chimes.

## Captions (2026-11-19 brief band ≈ y 280–460, horizontal safe margins)
- English only, ≤ 2 lines, 60 px; pill x 127..873 / y 282..458 → SPEC PASS. Above the band (y 0..270): scene only, no text.

## English audio ↔ captions (faster-whisper base.en on the final MP4)
- All seven lines MATCH ("café" ↔ "cafe" via the accent-insensitive checker); every recognised word inside a caption that shows
  it (qa/asr-narration.txt).
- Limitation: I cannot listen. Narration, sync and clipping were checked by ASR, loudness/true-peak and the spectrum image
  only — not by ear. A human listen is recommended before publishing.

## Picture review (qa/contact-sheet-full.png, qa/contact-sheet-transitions.png, qa/fix-check.png, key frames, thumbnail)
- Frame 0: a giant keyboard, the fingertip on space, "Coffee at Lumo"; SPELLED RIGHT, / STILL CHANGED? → "Coffee at Lump"
  (ghost "Lumo" struck). Replay: the tap lands between O and P, an amber cloud (FUZZY TAP); O and P columns rise, smaller L/I/K
  (TOUCH MODEL). Card: LANGUAGE MODEL — Lumo (not in the dictionary) vs Lump (in the dictionary ✓) (MOST LIKELY WORD). Field:
  Lumo struck (NOT IN DICTIONARY), Lump (COMMON WORD) lands; reply "Lump??" (COMMON WORD WINS). DOCKET's phone: backspace →
  "Lumo" with a red underline → Add to dictionary → ✓ ADDED. CTA.
- Fixed during review: field text clipped left, fingertip hiding the columns, column tags under the caption band (before the
  full render); after the full render: the lifted fingertip hid "Lump" in the hook (now exits right), the card showed only
  its question for 0.35 s after its cut (chip from the cut), a 0.05 s caption gap at 6.90 s where ASR heard "A" — frames
  15–112, 200–212 and 307–320 re-rendered, score re-mixed, thumbnail re-rendered.
- Session note: the container restarted after the full render; all 900 frames were verified intact and reused.

## Content
- Sources and claim types in context/41 (Google Research "The Machine Intelligence Behind Gboard"; Gboard Help 7068415; Apple
  Support 104995). "Lumo", the message, the cloud, columns, bars and screens are illustrations (EXAMPLE); no keyboard UI copied.

## Preservation
- All 31 earlier MP4s (incl. english25-01) re-hashed unchanged.
