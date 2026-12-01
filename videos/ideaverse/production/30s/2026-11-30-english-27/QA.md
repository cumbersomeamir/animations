# QA — ideaverse-30s-english27-01.mp4 (English, batch 2026-11-30-english-27 / batch27)
sha256 14290f63130f19f0367500de35c3d4efcc695e2fd5c1d4927ce31a8c5fabdffc · thumbnail `ideaverse-30s-english27-01-thumbnail.png`
(1080x1920 PNG, sha256 0561c896cc1ff9983676e4cbcf1dc9b21c8b9148b7b4eacd538ab9d4cf2cf373) · evidence in `qa/` (regenerate: `ASRPY=<python with faster-whisper> ./qa.sh`).

## Technical
- 30.000 s · H.264 High yuv420p 1080x1920 30/1 · 900 frames (count_frames 900) · AAC-LC 48 kHz stereo 192 kb/s · faststart.
- Full FFmpeg decode: OK, no errors. Loudness −15.0 LUFS, true peak −1.6 dBFS; music ducked under voice; pops on each poster,
  "?" notes after "How come?", rising ticks as the candidates fan out, a glide as histories link, bright/warm two-notes as each
  poster lands, a glide + chime on the plays card, count-up ticks on 82%, a tap + swell on the title page, closing chime.

## Captions (2026-11-19 brief band ≈ y 280–460, horizontal safe margins)
- English only, ≤ 2 lines, 60 px; pill inside x 100..900, y 282..458 → SPEC PASS. Above the band: scene only, no text.

## English audio ↔ captions (faster-whisper base.en on the final MP4)
- All seven lines MATCH; every recognised word inside a caption that shows it (qa/asr-narration.txt).
- Limitation: I cannot listen. Narration, sync and clipping were checked by ASR, loudness/true-peak and the spectrum image
  only — not by ear. A human listen is recommended before publishing.

## Picture review (qa/contact-sheet-full.png, qa/contact-sheet-transitions.png, qa/fix-check.png, key frames, thumbnail)
- Frame 0: two phones on stands, each with its own "You watched" history and a different poster for the same invented film;
  SAME FILM, / TWO POSTERS?. Candidates fan out, histories link to their picks (PICKED FOR YOU); comedy fan → funny poster,
  romance fan → couple (COMEDY FAN / ROMANCE FAN); plays card with the leader ✓ (LEARNS FROM PLAYS); research card: #1 INFLUENCE,
  82% of browsing focus, source line (ARTWORK SELLS IT); DOCKET's phone: poster → tap → genre + description (THE POSTER IS A
  PITCH → READ THE DESCRIPTION); CTA.
- Fixed during review: small hook phones, candidates under the caption band, tight single-phone close-ups (before the full
  render); after the full render: two caption boundaries let "it shows you" and "which" fall under the next caption (5.35 → 6.0 s,
  13.6 → 13.12 s), the candidate posters appeared 0.4 s after their cut and the research card was blank for 0.85 s after its
  cut (both now start at the cut) — frames 115–181, 392–409, 472–510 re-rendered, score re-mixed.
- Session note: the container was replaced after the first full render; the gitignored frames were lost, so all 900 frames
  were re-rendered from the committed checkpoint with re-installed tools (voice verified bit-identical).

## Content
- Sources and claim types in context/42 (QCon SF 2018 "Artwork Personalization @Netflix" talk page + interview with Netflix's
  Justin Basilico; Netflix "The Power of a Picture", 03 May 2016; Netflix Help 100639). The film, posters, histories, bars and
  screens are invented illustrations (EXAMPLE); no Netflix UI or real artwork; no Ideaverse recommendation feature implied.

## Preservation
- All 32 earlier MP4s (incl. english26-01) re-hashed unchanged.
