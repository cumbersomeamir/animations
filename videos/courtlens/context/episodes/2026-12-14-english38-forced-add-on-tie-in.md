# Episode brief 38 (English): "No cover, no phone?" A forced add-on is a restrictive trade practice (INDIA)

Output: `production/30s/2026-12-14-english-38/courtlens-30s-english38-01.mp4`
Thumbnail: `production/30s/2026-12-14-english-38/courtlens-30s-english38-01-thumbnail.png` (= frame-zero composition
+ chip; the winner of an A/B test at 160 px)
Format: `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
precedence. Batch 38 was authorised on 14 Dec in this continuation session.

## Brief received (14 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can a store enforce a no-refunds sign for defective goods in India?" Verify applicable law and
  exceptions in primary sources; use one concrete example.
- **History:** check delivered topic history and substitute a verified new same-genre subject if this repeats.
- **Format:** keep the approved app format and feedback.
- **Thumbnail:** compare two truthful 160 px concepts and use the strongest as frame zero (one striking focal point,
  sparse large text).
- **Structure:** immediate hook, animated proof, payoff, short relevant CTA.
- **Video:** English narration and upper safe-area English captions only; original or licensed music below speech.
- **Output:** exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; verify full decode, frames, audio and captions.
- **Delivery:** commit and push the MP4 and first-frame thumbnail to `claude-video/courtlens` without overwriting
  prior work; report commit and QA.

## Checks [VERIFIED 2026-12-14]
- **Duplicate check:** no batch-38 folder or file locally or on the remote; branch clean and in sync at b5438f2.
- **Topic history:**
  - **Episode 04** (4 Nov, Hindi, `2026-11-04-hindi-bill-no-refund.md`) covered this precise scenario: a physical
    shop's "no refund" bill vs defective goods, CPA 2019 s.2(47)(viii) and the 30-day window.
  - **Episode 01** (2 Nov, `2026-11-02-no-refunds-defective.md`) covered the online version (a "NO REFUNDS" banner on
    a broken item).
  - No-returns topics were also rejected at batches 21 and 23; episode 35 covered product liability.
- **Replacement:** same genre (unfair conditions a shop imposes at the counter), new in episodes 01–37:
  - a **forced add-on (tie-in)**: a phone sold only with the shop's ₹999 cover
  - CPA 2019 **s.2(41)(ii)**: a practice requiring a consumer to buy goods "as condition precedent" for buying other
    goods is a restrictive trade practice; **s.39(1)(g)**: the commission may order it discontinued
  - payoff: ask for the item alone; if refused, the National Consumer Helpline 1915

## Final English script (as spoken) [VERIFIED]
"No cover, no phone? The shop says the phone is sold only with their 999-rupee cover. India's Consumer Protection Act
calls that a restrictive trade practice. Making you buy one thing to get another is listed in the Act. An optional
combo is fine. A forced one is not. A consumer commission can order the shop to stop. Ask for the phone alone. If
they refuse, call 1915. Follow Courtlens for everyday Indian law explained."
- 26.1 s of speech. The first hook, "No phone without the cover?", was replaced by "No cover, no phone?" so the large
  two-line headline fits x 100–900 at a bigger size.
- Per-line ASR: word-perfect for lines 1–7; line 8 hears "Courtlands" (brand, as in all episodes). "1915" is
  synthesised from "1 9 1 5".

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- Consumer Protection Act, 2019, official DoCA PDF, sha256 0ae7f82a…0756 (identical to episodes 04, 16 and 35):
  ss.2(6)(i), 2(9)(v), 2(41)(i)–(ii), 2(45), 17, 35(1), 39(1)(g).
- National Consumer Helpline contact page (sha256 a0738e0c…4a06): 1915 / 1800-11-4000, 8 AM–8 PM.
- "An optional combo is fine" is recorded as an interpretation of "requires … as condition precedent".

## Listening limitation
ASR-only: a local faster-whisper "medium" (en) check on each line and the final mix, plus caption alignment. Nobody
listened to it or watched it in real time in this environment.
