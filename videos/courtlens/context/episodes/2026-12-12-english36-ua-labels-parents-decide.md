# Episode brief 36 (English): "Too young for this film?" UA age labels are for parents; "A" is adults only (INDIA)

Output: `production/30s/2026-12-12-english-36/courtlens-30s-english36-01.mp4`
Thumbnail: `production/30s/2026-12-12-english-36/courtlens-30s-english36-01-thumbnail.png` (= frame-zero composition
+ chip; the winner of an A/B test at 160 px)
Format: `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
precedence. Batch 36 was authorised on 12 Dec in this continuation session.

## Brief received (12 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can an Indian cinema prohibit outside food?" Verify the applicable Supreme Court decision, the
  drinking-water nuance and exceptions.
- **History:** check actual delivered topics and substitute a fresh same-genre angle if repeated.
- **Format:** preserve the approved creative format and feedback.
- **Thumbnail:** compare two truthful 160 px thumbnails and use the strongest as frame zero.
- **Structure:** immediate hook, animated visual proof, payoff and a short relevant CTA.
- **Video:** English narration and upper safe-area English captions only; original or licensed music under the voice.
- **Output:** exactly 30.000 s vertical 1080×1920 H.264/yuv420p with AAC; verify full decode, frames, audio and
  captions.
- **Delivery:** commit and push the MP4 and first-frame thumbnail to `claude-video/courtlens` without overwriting past
  work; report commit and QA.

## Checks [VERIFIED 2026-12-12]
- **Duplicate check:** no batch-36 folder or file locally or on the remote; branch in sync at 60a7f3c.
- **Topic history:**
  - **Episode 18** (15 Nov, `2026-11-15-english18-cinema-outside-food.md`) already covered cinema outside food: the same
    SC judgment (K C Cinema v. State of J&K, CA 77/2023, 3 Jan 2023), the same water / infant-food / medical points.
  - Batch 26 already rejected this proposal; batch 27 rejected a cinema-MRP variant.
  - A search found no later SC change.
- **Replacement:** same genre (your rights at the cinema), different law.
  - Cinematograph Act 1952 as amended by Act 12 of 2023: s.2(i) (UA 7+/13+/16+ markers); s.4(2)(i) proviso and
    Explanation (b) (the endorsement lets parents decide and "shall not be enforced by any person other than the
    parents or lawful guardian")
  - s.7(1)(d) (as substituted by the Jan Vishwas Act 2023): showing an "A" film to any minor carries a penalty up to
    ₹10,000 per person for every such exhibition
  - New in episodes 01–35.

## Final English script (as spoken) [VERIFIED]
"Too young for this film? Your kid is twelve, the film is UA sixteen-plus, and the cinema says no. India's
Cinematograph Act says: UA seven, thirteen and sixteen-plus are guidance for parents, and only parents or guardians can
enforce it, not the cinema. But A-rated films are adults only, with penalties up to ten thousand rupees per child, per
show. So UA is your call; A-rated means eighteen-plus. Follow Courtlens for everyday Indian law explained."
- 26.8 s of speech. A first draft ran 28.0 s and was shortened.
- TTS spellings: "Cinema-tograph" (otherwise heard as "Cinemagraph"), "UA" (not "U-A", heard as "U.S."), "A-rated
  means" (not "A means", heard as "Amines").

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- Cinematograph Act 1952, MIB consolidated PDF (2024-12), sha256 1b374f37…f900a: ss.2(a), 2(i), 4(2)(i) proviso +
  Explanation (b), 4(2)(ii), 5A(1)(b), 7(1)(d), and the s.7(1) second proviso (no exhibitor liability over a "UA"
  endorsement).
- PIB 15 Nov 2024 (categories from 24.10.2024); PIB 31 Jul 2023 (markers "only recommendatory"); CBFC FAQ.
- **Not amended by the Jan Vishwas Act 2026:** its Schedule lists Acts 30 and 62 of 1952, not 37. The Gazette copy of
  Act 12 of 2023 and India Code were unreachable.

## Listening limitation
ASR-only: a local faster-whisper "medium" (en) check on each line and the final mix, plus caption alignment. Nobody
listened to it or watched it in real time in this environment.
