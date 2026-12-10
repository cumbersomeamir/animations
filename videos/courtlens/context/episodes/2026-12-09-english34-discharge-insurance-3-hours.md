# Episode brief 34 (English): "Stuck at discharge?" The insurer's 1-hour and 3-hour clocks (INDIA)

Output: `production/30s/2026-12-09-english-34/courtlens-30s-english34-01.mp4`
Thumbnail: `production/30s/2026-12-09-english-34/courtlens-30s-english34-01-thumbnail.png` (= frame-zero composition
+ chip; the winner of an A/B test at 160 px)
Format: `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
precedence. Batch 34 was authorised on 9 Dec in this continuation session.

## Brief received (9 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can an Indian retailer charge above MRP for packaged water?" Verify current primary sources and
  exceptions.
- **History:** check past deliveries for repeats; preserve the approved creative format and app feedback.
- **Thumbnail:** compare two truthful 160 px thumbnails and use the winner as frame zero.
- **Structure:** hook, visual proof, payoff and relevant CTA.
- **Video:** English narration and upper safe-area captions; original or licensed music.
- **Output:** 30.000 s, 1080×1920 H.264/yuv420p with AAC; verify full decode, frames, captions and audio.
- **Delivery:** push the MP4 and frame-zero thumbnail to `claude-video/courtlens`, preserving older work; report
  commit and QA.

## Checks [VERIFIED 2026-12-09]
- **Duplicate check:** no batch-34 folder or file locally or on the remote; branch in sync at 4201697.
- **Topic history:** **episode 02** (3 Nov, `2026-11-03-mrp-packaged-water.md`) already covered a shop charging above
  the printed MRP for packaged water (Legal Metrology (Packaged Commodities) Rules 2011 r.18(2)). MRP repeats were
  already replaced at batches 07 and 27.
- **Replacement:** being kept at hospital discharge while the health insurer approves a cashless bill: IRDAI Master
  Circular 29.05.2024 para 15(b) (cashless decision within one hour), 16(a) (final authorization within three hours of
  the hospital's discharge request; the policyholder must not be made to wait), 16(b) (charges for a delay beyond three
  hours are borne by the insurer). Same genre (everyday consumer rights); new in 01–33.

## Final English script (as spoken) [VERIFIED]
"Stuck at discharge? The doctor says go home, but the insurer hasn't approved your bill. India's insurance regulator
says: insurers must decide a cashless request within one hour, and give final approval within three hours of the
hospital's discharge request. After that, delay charges are the insurer's, not yours. Waiting? Ask when the request
went in, and watch the clock. Follow Courtlens for everyday Indian law explained."
(24.0 s of speech. A first, longer draft ran 27.7 s and was cut before synthesis of the final lines.)

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- IRDAI Master Circular on Health Insurance Business, IRDAI/HLT/CIR/PRO/84/5/2024, 29.05.2024, paras 15(b), 16(a),
  16(b) (official English PDF, sha256 fdc70264…9134).
- IRDAI Health Department FAQ 24 (official page, sha256 5d9b9fb4…c0c): restates the 1-hour and 3-hour limits.
- No superseding circular found (search-level, 2026-12-10).

## Listening limitation
ASR-only: a local faster-whisper "medium" (en) check on each line and the final mix, plus caption alignment. Nobody
listened to it or watched it in real time in this environment.
