# Episode brief 41 (English): "No paper bill, no complaint?" A digital receipt is still proof for a consumer complaint (INDIA)

- **Output:** `production/30s/2026-12-18-english-41/courtlens-30s-english41-01.mp4`
- **Thumbnail:** `production/30s/2026-12-18-english-41/courtlens-30s-english41-01-thumbnail.png`. It is the
  frame-zero composition plus the chip, and won an A/B test at 160 px.
- **Format:** `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
  precedence.
- Batch 41 was authorised on 18 Dec in this continuation session.

## Brief received (18 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can an Indian store refuse a consumer complaint because the customer only has a digital receipt?" Verify
  primary sources or choose a closely related supported scenario.
- **History:** guard against repeated topics using the actual episode history.
- **Format:** keep the approved app-specific format and feedback.
- **Thumbnail:** compare two truthful thumbnails at 160 px and use the best as frame zero (strong focal point, sparse
  text).
- **Structure:** immediate hook, animated proof, payoff and short app CTA.
- **Video:** English narration and upper safe-area English captions only; original or licensed music.
- **Output:** exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; verify full decode, frames, audio and captions.
- **Delivery:** push the MP4 and first-frame thumbnail to `claude-video/courtlens`, preserving earlier outputs; report
  commit and QA.

## Checks [VERIFIED 2026-12-18]
- **Duplicate check:** no batch-41 folder or file locally or on the remote. The branch was clean and in sync at
  b9c8892.
- **Topic history:** episodes 01–40 never cover a digital receipt as proof, the IT Act's recognition of electronic
  records, or who admits a consumer complaint, so this is **not a repeat**.
  - Nearest neighbours are different questions:
    - episode 16: where to file a consumer complaint, e-filing and the two-year limit (not repeated here)
    - episode 23: a DigiLocker driving licence shown to police
    - episodes 10 and 32: a shop issuing a bill (phone number; GST ₹200 rule)
    - episodes 01, 04 and 38: refunds for defective goods (here the defect is only the set-up)
- **Answer to the brief, kept to what the sources support:** no.
  - IT Act 2000 **s.4**: where a law requires writing, an electronic record that stays accessible for later reference
    satisfies it.
  - CPA 2019 **s.2(7)(i)** + Explanation (b): a buyer for consideration paid or promised is a consumer, online or
    offline.
  - CPA 2019 **s.36(2)**: the District Commission admits or rejects a complaint, only after hearing the complainant;
    s.36(3) deems it admitted if not decided in time. The seller has no admitting role.
  - **Payoff (INTERPRETATION):** keep the e-bill and the payment message; digital proof is still proof.
  - **Not claimed:** any outcome; document-attachment rules; anything about the Bharatiya Sakshya Adhiniyam (its
    official text was unreachable; commentary recorded as SECONDARY only).

## Final English script (as spoken) [VERIFIED]
"No paper bill, no complaint? Your new mixer broke in a week, and the store says an emailed bill doesn't count. Under
India's IT Act, a saved electronic record counts as writing in law. The Consumer Protection Act covers you if you paid,
online or offline. And it's the Consumer Commission, not the store, that admits a complaint. So keep the e-bill and
the payment message. Digital proof is still proof. Follow Courtlens for everyday Indian law explained."
- **Length:** 26.1 s of speech.
- **Script change:** the first line-3 draft ("…if a law wants something in writing, a saved electronic record
  counts.") ran 6.1 s and pushed the total to 27.3 s, so it was shortened.
- **Per-line ASR:** word-perfect for lines 1–6. Line 7 hears "Courtlands" (the brand, as in all episodes).

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- **IT Act 2000, s.4 and s.2(1)(t):** Gazette of India Extraordinary No. 27, 9 June 2000, via the Controller of
  Certifying Authorities, sha256 4e0dd7be…5f1514. The Maharashtra Police copy matches (sha256 e806047c…3873e).
- **CPA 2019, s.2(7)(i), Expl. (b), s.36(2)–(3), s.38(9), s.49(1), s.59(1):** Department of Consumer Affairs PDF,
  sha256 0ae7f82a…d50756.
- **SECONDARY only, not narrated:** BSA 2023 s.61/s.63 commentary (Indian Kanoon, iPleaders, SCC Online, LiveLaw).

## Listening limitation
The audio check is ASR-only: a local faster-whisper "medium" (en) pass on each line and on the final mix, plus caption
alignment. Nobody listened to it or watched it in real time in this environment.
