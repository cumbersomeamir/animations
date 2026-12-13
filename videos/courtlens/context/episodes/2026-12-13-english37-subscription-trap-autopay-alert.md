# Episode brief 37 (English): "Can't find the cancel button?" Subscription trap + the 24-hour autopay alert (INDIA)

Output: `production/30s/2026-12-13-english-37/courtlens-30s-english37-01.mp4`
Thumbnail: `production/30s/2026-12-13-english-37/courtlens-30s-english37-01-thumbnail.png` (= frame-zero composition
+ chip; the winner of an A/B test at 160 px)
Format: `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
precedence. Batch 37 was authorised on 13 Dec in this continuation session.

## Brief received (13 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can an Indian online marketplace add an optional donation to the basket by default?" Verify the precise
  scenario under applicable primary guidelines; use the approved minimal-text style.
- **History:** check delivered episode history and substitute a substantially different verified same-genre subject
  if this repeats one.
- **Format:** keep the approved creative format and feedback.
- **Thumbnail:** compare two truthful options at 160 px and use the clearer as frame zero (one strong focal point,
  visual tension, minimal large text).
- **Structure:** hook, animated proof, useful payoff, short app CTA.
- **Video:** English narration and upper safe-area English captions only; original music under speech.
- **Output:** exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; verify decode, frames, audio and captions.
- **Delivery:** commit and push the MP4 and frame-zero thumbnail on `claude-video/courtlens`, preserving previous
  outputs.

## Checks [VERIFIED 2026-12-13]
- **Duplicate check:** no batch-37 folder or file locally or on the remote; branch in sync at b34d5cc.
- **Topic history:**
  - **Episode 05** (5 Nov, Hindi, `2026-11-05-feedback05-basket-sneaking.md`) already covered this precise scenario:
    a ₹49 donation added at checkout, CCPA Dark Patterns Guidelines 2023 Annexure 1(2) "basket sneaking" (whose
    definition names "payments to charity or donation"), consent, 1915.
  - Hindi episodes count as delivered history (as for batch 35).
- **Brief's answer** (re-read in the same PDF, not narrated): a default-added donation without consent is basket
  sneaking.
- **Replacement:** same genre (online dark patterns that take your money).
  - Annexure 1(5) "subscription trap": hiding the cancellation option, a complex and lengthy cancellation, forcing
    payment details for a free subscription
  - payoff: RBI Digital Payments – E-mandate Framework, 2026 (21 Apr 2026) para 6(a)/(c): a pre-debit alert at least
    24 hours ahead with an opt-out, for card/PPI/UPI e-mandates
  - new in episodes 01–36

## Final English script (as spoken) [VERIFIED]
"Can't find the cancel button? Your free trial became a paid plan, and cancel is buried five screens deep. India's
dark-pattern guidelines call it a subscription trap. Hiding cancel, or making it complex and lengthy, is banned. Even
forcing card details for free trials is banned. And for card or UPI autopay, you must get an alert at least a day
ahead, with an opt-out. So skip the maze: opt out from that alert. Follow Courtlens for everyday Indian law
explained."
- 27.1 s of speech. Drafts ran 29.4 s, then 25.8 s.
- Rewrites for ASR clarity:
  - "turned paid" was heard as "turn paid" → "became a paid plan"
  - "So is forcing…" was heard as "so as" → "Even forcing card details for free trials is banned"

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- CCPA Dark Patterns Guidelines 2023, official DoCA PDF, sha256 5961a07f…0472 (identical to episode 05's copy):
  - cl.4 and cl.5
  - Annexure 1(5)(i)–(iv)
  - Annexure 1(2) and 1(12) (notes only)
  - the Annexure-1 "guidance" preamble caveat is recorded
- RBI E-mandate Framework 2026 (RBI/DPSS/2026-27/396), RBI notification page text (sha256 48ada9b4…b9f7; the rbidocs
  PDF is behind a captcha): paras 2, 4(b), 6(a)–(d), 8, 10(a), 11.

## Listening limitation
ASR-only: a local faster-whisper "medium" (en) check on each line and the final mix, plus caption alignment. Nobody
listened to it or watched it in real time in this environment.
