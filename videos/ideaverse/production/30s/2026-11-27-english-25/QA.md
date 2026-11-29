# QA — ideaverse-30s-english25-01.mp4 (English, batch 2026-11-27-english-25 / batch25)
sha256 bf251cb4717476e41e5d6f4d83eae4278726f56de304555fd35d585b7d78393b · thumbnail `ideaverse-30s-english25-01-thumbnail.png`
(1080x1920 PNG, sha256 dcaade5c835d2f061c923e025f3583d617a23b8b776fe3dc3dfe87d7a8ce1e62) · evidence in `qa/` (regenerate: `ASRPY=<python with faster-whisper> ./qa.sh`).

## Technical
- 30.000 s · H.264 High yuv420p 1080x1920 30/1 · 900 frames (count_frames 900) · AAC-LC 48 kHz stereo ≈194 kb/s · faststart.
- Full FFmpeg decode: OK, no errors. Loudness −15.0 LUFS, true peak −2.1 dBFS; music ducked under voice; whoosh + clunk on the grab,
  running steps, a clack + chime on each lock, a hit on the GRAB spike, ticks on run/bike/drive, Wi-Fi/Bluetooth and the
  settings rows, the toggle chime and a chime after "Theft protection.".

## Captions (2026-11-19 brief band ≈ y 280–460, horizontal safe margins)
- English only, ≤ 2 lines, 58–60 px; pill x 111..889 / y 282..458 → SPEC PASS. Above the band (y 0..270): scene only, no text.

## English audio ↔ captions (faster-whisper base.en on the final MP4)
- All seven lines MATCH; every recognised word inside a caption that shows it (qa/asr-narration.txt).
- Limitation: I cannot listen. Narration, sync and clipping were checked by ASR, loudness/true-peak and the spectrum image
  only — not by ear. A human listen is recommended before publishing.

## Picture review (qa/contact-sheet-full.png, qa/contact-sheet-transitions.png, qa/fix-check.png, key frames, thumbnail)
- Frame 0: a gloved hand reaches for DOCKET's phone; IT LOCKS / ITSELF? The phone is yanked away, the camera pans with it past the
  shop fronts, the screen locks itself and stays in view until the cut. Cards: AI + motion sensors; calm trace → GRAB spike;
  RUN / BIKE / DRIVE (THEFT MOTION). Chase close-up: the running phone locks (LOCKED). Card: steady Wi-Fi + Bluetooth → grey lock
  "?" (FEWER FALSE ALARMS → MAY NOT TRIGGER). DOCKET's phone: Settings › Google › All services › Theft protection (dimmed until
  each is spoken) → Theft Detection Lock ON (CHECK IT'S ON). CTA.
- Fixed during review: hook framing, glove start and lamp-post placement, chase framing, larger settings text (before the full
  render); after the full render: the locked phone ran out of frame 0.5 s before its cut (it now holds in view), the motion
  card's trace started 0.2 s after its cut, the settings path appeared row by row from an empty screen (now dimmed until
  spoken) — frames 13–131, 258–320 and 639–727 re-rendered, score re-mixed. A comment-syntax error introduced while editing
  was caught by the still render and fixed before the re-render.

## Content
- Sources and claim types in context/40 (Android Help 15146908; Google blog 15 May 2024). Street, snatch, sensor traces and
  screens are illustrations (EXAMPLE); no Android/Google UI; no Ideaverse security feature implied.

## Preservation
- All earlier MP4s (30, incl. english24-01) re-hashed unchanged.
