# 41 — Production 30s english26-01 (English): "You typed it right. So why did autocorrect change it?"

Batch 2026-11-29-english-26 ("NEXT EPISODE — English batch 26", authorized 29 November). No batch26 folder existed before this
session (checked). Batch25 (unfinished at the start) was finished and pushed first as its own commit (acb6c4e), preserving all its
assets. Workspace `production/30s/2026-11-29-english-26/` · deliverables `ideaverse-30s-english26-01.mp4` +
`ideaverse-30s-english26-01-thumbnail.png`. Free disk checked first (11 GB). Style: accepted pilot-01 DOCKET identity (colours,
DOCKET, caption pill, labels, voice, music engine, CTA card) with new choreography: a giant keyboard. LIVE feedback applied: CTA
exactly "Download the Ideaverse app."; icon re-checked (unchanged); a non-obvious mechanism behind a daily annoyance with a
concrete fix — not an AI-usage tip.

## Topic check (all records read: context/09, 12–40; batch25 actually used Android Theft Detection Lock, context/40)
- Proposed: "Why an AI answer can confidently cite a paper that does not exist" (staged grocery/hobby research; DOI/publisher check).
- Already covered: the approved **pilot-01** (context/09, "Why an AI can sound certain and still be wrong": fluent ≠ evidence; the
  support chain has a missing link; check a reliable source; label it unconfirmed) and production **#01** (context/12, a better
  prompt does not make every claim true; Kalai et al., "Why Language Models Hallucinate"). A citation check is also the
  "obvious how to use AI" format the LIVE feedback rejects. → replaced with a substantially different question.
- Chosen (same fixed genre: everyday AI with a tangible mechanism and a useful fix): **autocorrect** — why it changes a correctly
  typed word (a touch model for fuzzy taps + a language model / lexicon; a name outside the dictionary loses to a common word);
  backspace right away to undo; add the word to the dictionary. No earlier record covers keyboards or autocorrect.

## Script (English, 66 words incl. CTA) — placements from ASR word timings
| id | start (s) | beat | line |
|---|---|---|---|
| s1 | 0.20 | hook | You typed it right. So why did autocorrect change it? |
| s2 | 3.90 | mechanism | Your keyboard treats every tap as a fuzzy guess. |
| s3 | 7.00 | mechanism | A touch model weighs the keys around your fingertip. |
| s4 | 10.40 | mechanism | Then a language model asks which word is most likely. |
| s5 | 14.20 | the example | Your café's name isn't in its dictionary. A common word is, so it wins. |
| s6 | 21.30 | payoff | Hit backspace right away to undo it, then add the word to your dictionary. |
| s7 | 27.20 | CTA | Download the Ideaverse app. |
All lines transcribed exactly by base.en and small.en (punctuation, accent aside). Rejected: "…still changed it. Why?" (the
word-timestamp ASR heard "Why? Why?").

## Facts → sources (accessed 2026-11-29)
| claim | type | source |
|---|---|---|
| your keyboard treats every tap as a fuzzy guess; a touch model weighs the keys around your fingertip | documented (Gboard's published design) | Google Research blog (F. Beaufays, 24 May 2017), "The Machine Intelligence Behind Gboard", https://research.google/blog/the-machine-intelligence-behind-gboard/ — "we created robust spatial models that map fuzzy sequences of raw touch points to keys on the keyboard"; "Mobile keyboard input is subject to errors that are generally attributed to 'fat finger typing'"; "Gboard used a Gaussian model to quantify the probability of tapping neighboring keys" (later replaced by a neural spatial model). |
| then a language model asks which word is most likely | documented | Same — "A lexicon tells us what words occur in a language and a probabilistic grammar tells us what words are likely to follow other words. To encode this information we use finite-state transducers." |
| a name not in its dictionary loses to a common word | illustrative consequence of the documented design | A lexicon lists the words the decoder knows; a word outside it (an unusual café name) can lose to a likely in-lexicon word whose keys are adjacent (o/p). "Lumo" is invented; real outcomes vary by keyboard, language and history. |
| hit backspace right away to undo it | documented (Gboard) | Gboard Help, https://support.google.com/gboard/answer/7068415 — "Misspelled words might be corrected as you type. To undo any corrections that may have been made automatically, tap Backspace." iPhone (iOS 17+): Apple Support, https://support.apple.com/en-us/104995 — "Auto-Correction temporarily underlines words that it corrects. To quickly edit an auto-correction, tap the underlined word and choose an option from the pop-up menu." (in the publishing caption, not the narration). |
| then add the word to your dictionary | documented (Gboard) | Gboard Help 7068415 — "Add words to your dictionary … Tap the word underlined in red. Tap Add to dictionary." |
| Ideaverse | — | Name + current Play icon only. No claim of any Ideaverse keyboard feature. |
Noted, not narrated: Gboard's blog says reverted auto-corrections were used as training signals for its models (aggregate), so
undoing is not claimed to personalise your own keyboard immediately.
Illustrative (not measured): the café name, the message, the touch cloud, column heights, the likelihood bars, the screens.

## Storyboard (cues.js)
1. 0–3.75 hook: a giant keyboard, the fingertip hits space; "Coffee at Lumo" becomes "Coffee at Lump"; SPELLED RIGHT, / STILL CHANGED?
2. 3.75–6.9 close-up replay: the last tap lands between O and P; an amber cloud spreads over both (FUZZY TAP).
3. 6.9–10.25 columns rise on O and P (tags), smaller ones on L, I, K (TOUCH MODEL).
4. 10.25–14.05 card: LANGUAGE MODEL — Lumo (not in the dictionary, tiny bar) vs Lump (in the dictionary, tall bar ✓) (MOST LIKELY WORD).
5. 14.05–21.15 text field: Lumo struck (NOT IN DICTIONARY), Lump (COMMON WORD) flies into the slot; reply "Lump??" (COMMON WORD WINS).
6. 21.15–26.85 DOCKET's phone: backspace → "Lumo" with a red underline → Add to dictionary → ✓ ADDED.
7. 26.85–30 CTA "Download the / [icon] Ideaverse app."
Thumbnail: the hook scene after the swap + "SPELLED / RIGHT?".

## QA / status — DELIVERED 2026-11-30
- Output: production/30s/2026-11-29-english-26/ideaverse-30s-english26-01.mp4 · sha256 0ad3f43a…e2c2, plus
  ideaverse-30s-english26-01-thumbnail.png ("SPELLED / RIGHT?"). QA.md in that folder.
- 30.000 s, 900 frames, H.264 High yuv420p 1080x1920 30 fps, AAC-LC 48 kHz stereo; full decode clean; −15.0 LUFS / −1.8 dBTP.
- English ASR on the final MP4: all seven lines MATCH, no word outside its caption; caption band SPEC PASS; text-free above the band.
- Frames: 900 in 922 s (verified intact after a container restart) + re-renders 15–112, 200–212, 307–320; score re-mixed.
  Finished at the start of the batch27 session (batch27's brief: finish and push batch26 first).
- Limitation: ASR-only listening check (no by-ear listen possible here).
