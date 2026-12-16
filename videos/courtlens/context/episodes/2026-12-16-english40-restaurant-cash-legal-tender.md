# Episode brief 40 (English): "No cash, only UPI?" Rupee notes are legal tender for a restaurant bill (INDIA)

- **Output:** `production/30s/2026-12-16-english-40/courtlens-30s-english40-01.mp4`
- **Thumbnail:** `production/30s/2026-12-16-english-40/courtlens-30s-english40-01-thumbnail.png`. It is the
  frame-zero composition plus the chip, and won an A/B test at 160 px.
- **Format:** `../08-series-format.md`, with `../09-feedback-rules-2026-11-11.md` (15, 18 and 19 Nov addenda) taking
  precedence.
- Batch 40 was authorised on 16 Dec in this continuation session.

## Brief received (16 Dec 2026) [USER DIRECTIVE, kept for future iterations]
- **Topic:** "Can an Indian restaurant refuse cash for an ordinary bill?" Verify current primary sources and
  exceptions, or pick a closely related supported scenario.
- **History:** check actual delivered history and substitute a verified same-genre topic if repeated.
- **Format:** preserve the approved app-specific format and feedback.
- **Thumbnail:** compare two truthful thumbnails at 160 px and use the stronger as frame zero (strong focal point,
  sparse large text).
- **Structure:** hook, animated proof, payoff, relevant CTA.
- **Video:** English narration and upper safe-area English captions only; original or licensed music below speech.
- **Output:** exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; verify full decode, frames, captions and audio.
- **Delivery:** commit and push the MP4 and frame-zero thumbnail on `claude-video/courtlens`, preserving prior
  outputs; report commit and QA.

## Checks [VERIFIED 2026-12-16]
- **Duplicate check:** no batch-40 folder or file locally or on the remote. The branch was clean and in sync at
  9bc8d01.
- **Topic history:** episodes 01–39 never cover a business refusing cash, legal tender, UPI-only counters or coin
  limits, so this is **not a repeat**.
  - Nearest neighbours are different questions:
    - episode 28: cash-only *wages* (Code on Wages s.15)
    - episode 13: torn-note exchange at a *bank*
  - No bank-counter scene is used.
- **Answer to the brief, kept to what the sources support:**
  - RBI Act **s.26(1)**: every bank note is legal tender at any place in India.
  - RBI FAQ: legal tender = legally tenderable for discharge of a debt or obligation.
  - **Exception:** coins of ₹1+ are legal tender only up to ₹1,000 per transaction (Coinage Act s.6, via the RBI FAQ;
    the India Code PDF was unreachable).
  - **Payoff (INTERPRETATION):** once you've eaten, the exact amount in valid notes is a lawful way to pay.
  - **Not claimed:** a penalty for refusing, how a digital-only term agreed before ordering would be treated, or a
    duty to give change.

## Final English script (as spoken) [VERIFIED]
"No cash, only UPI? Dinner's done, the bill is 640 rupees, and the cashier pushes your notes back. Under the RBI Act,
rupee notes are legal tender anywhere in India. That means they're valid by law to pay what you owe. Coins count too,
but only up to a thousand rupees at once. So once you've eaten, the exact amount in valid notes is a lawful way to
pay. Follow Courtlens for everyday Indian law explained."
- **Length:** 24.9 s of speech.
- **Script change:** the first draft ran 29.5 s, so lines 4–6 were tightened.
- **Per-line ASR:** word-perfect for lines 1–6. Line 7 hears "Courtlands" (the brand, as in all episodes).

## Citations [VERIFIED; full text in production notes/LEGAL-SOURCES.md]
- **RBI Act 1934, s.26** (RBI official text), sha256 a1356a2a…65f1.
- **RBI FAQ "Indian Currency", Q2** (updated 15 Apr 2025), sha256 c4fdadb4…9d41b. It covers:
  - the legal tender definition
  - the coin limits (Coinage Act 2011 s.6)
  - the banknote statement
- **RBI press releases:**
  - 17 Jan 2018 (₹10 coins are legal tender), sha256 7c7a959a…0ca7
  - 20 Nov 2016, sha256 0ea4a356…179b1f
- **SECONDARY only, not narrated:** reports of a September 2026 legal notice to a cinema chain in Ahmedabad over
  cash refusal. They are disputed and name a business, so they are not used on screen.

## Listening limitation
The audio check is ASR-only: a local faster-whisper "medium" (en) pass on each line and on the final mix, plus caption
alignment. Nobody listened to it or watched it in real time in this environment.
