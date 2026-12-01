# QA — ideaverse-30s-english28-01.mp4 (English, batch 2026-12-01-english-28 / batch28)
sha256 4c8da47ccf9eee1cb66f32873553458ad6e8902ffd047ace9fa8712589ca68e3 · thumbnail `ideaverse-30s-english28-01-thumbnail.png`
(1080x1920 PNG, sha256 56a1a091ccaefff4d985590eaf5710f11af1e8421f674b25ddd46961b3a22e44) · evidence in `qa/` (regenerate: `ASRPY=<python with faster-whisper> ./qa.sh`).

## Technical
- 30.000 s · H.264 High yuv420p 1080x1920 30/1 · 900 frames (count_frames 900) · AAC-LC 48 kHz stereo 192 kb/s · faststart.
- Full FFmpeg decode: OK, no errors. Loudness −15.0 LUFS, true peak −2.7 dBFS; music ducked under voice; pings on the dot,
  ticks as signals bounce, a clunk on the car, glides as the compass needle swings, a whoosh as the phone rises, link ticks on the
  match card, chimes as the dot snaps into place, taps on the phone, a "done" chime, closing bell.

## Captions (2026-11-19 brief band ≈ y 280–460, horizontal safe margins)
- English only, ≤ 2 lines, 50–60 px; pill inside x 104..896, y 282..458 → SPEC PASS. Above the band: scene only, no text.

## English audio ↔ captions (faster-whisper base.en on the final MP4)
- All seven lines MATCH; every recognised word inside a caption that shows it (qa/asr-narration.txt).
- Limitation: I cannot listen. Narration, sync and clipping were checked by ASR, loudness/true-peak and the spectrum image
  only — not by ear. A human listen is recommended before publishing.

## Picture review (qa/contact-sheet-full.png, qa/contact-sheet-transitions.png, key frames, thumbnail)
- Frame 0: high view of a street canyon; the blue dot sits across the street from DOCKET with a wide beam pointing the wrong way;
  YOUR MAP SAYS / WRONG WAY. Satellite rays bounce off facades (SIGNALS BOUNCE); a car drops in and a compass over DOCKET swings
  (COMPASS THROWN OFF); DOCKET raises the phone, facade outlines light up (CAMERA VIEW); card YOUR CAMERA ⇄ STREET VIEW with match
  lines (OUTLINES MATCHED), tree + person greyed (TREES + PEOPLE IGNORED); high side view: the dot slides to DOCKET and the beam
  narrows (POSITION + DIRECTION); DOCKET's phone: wide beam → tap the dot → Calibrate → aim at buildings → ✓ location updated
  (WIDE BEAM? CALIBRATE → AIM AT BUILDINGS); CTA "Download the / [icon] Ideaverse app."
- Fixed during review: camera too close / street too narrow / thin rays / over-shoulder occlusion / fixed dot hidden behind DOCKET
  (before the full render); after the full render: ASR put "then" at 23.33 s, still under "tap the blue dot," → boundary moved
  23.38 → 23.25 s, frames 693–705 re-rendered, re-encoded and re-muxed with the same master mix.

## Content
- Sources and claim types in context/43 (Google AI blog "Using Global Localization to Improve Navigation", 11 Feb 2019; Google
  Maps Help 2839911). The street, buildings, rays, car, compass, card sketches and phone screens are invented illustrations
  (EXAMPLE; generic, not Google Maps' UI); no Ideaverse navigation feature implied.

## Preservation
- All 33 earlier MP4s (incl. english27-01) re-hashed unchanged.
