# Production notes — Ideaverse 30s english26-01 (English, lesson style, 2026-11-29 brief + first-frame rule)
Why autocorrect changes a word you typed right: the keyboard treats every tap as a fuzzy guess; a touch (spatial) model weighs
the keys around your fingertip; then a language model asks which word is most likely. A café's name ("Lumo", invented for the
video) isn't in its dictionary; a common word ("lump") is, so it wins. Payoff: hit backspace right away to undo it, then add the
word to your dictionary. Record context/41.
Proposed topic (an AI answer confidently citing a paper that doesn't exist; DOI/publisher check) replaced: it repeats the lesson
of the approved pilot-01 (context/09, "Why an AI can sound certain and still be wrong": the support chain has a missing link,
check a reliable source) and production #01's hallucination point, and a citation-checking tip is the "obvious how to use AI"
format the LIVE feedback rejects.
- New setting (choreography varied, identity kept): a giant 3D QWERTY keyboard on the newsroom floor with a DOCKET-white
  fingertip, a text field above it, probability columns rising from the keys.
- Beats: 0–3.75 hook (the fingertip hits space; "Coffee at Lumo" becomes "Coffee at Lump"; SPELLED RIGHT, / STILL CHANGED?) ·
  3.75–6.9 close-up replay: the last tap lands between O and P; an amber touch cloud spreads over both (FUZZY TAP) · 6.9–10.25
  columns rise on O and P, smaller ones on L, I, K (TOUCH MODEL) · 10.25–14.05 card: LANGUAGE MODEL — "Lumo" (not in the
  dictionary, tiny bar) vs "Lump" (in the dictionary, tall bar ✓) (MOST LIKELY WORD) · 14.05–21.15 the text field: Lumo struck,
  NOT IN DICTIONARY; Lump, COMMON WORD; Lump flies into the slot; a friend replies "Lump??" (COMMON WORD WINS) · 21.15–26.85
  DOCKET's phone: "Coffee at Lump" → backspace → "Lumo" (red underline) → Add to dictionary → ✓ ADDED (BACKSPACE = UNDO → ADD
  IT TO YOUR DICTIONARY) · CTA.
- Illustrative: "Lumo" and the message, the touch cloud, column heights, the likelihood bars, the phone screen (EXAMPLE;
  generic, not Gboard's or iOS's UI).
- Thumbnail: `render.mjs --thumb` (hook scene after the swap + "SPELLED / RIGHT?").
- QA tool change: tools/asr_check.py normalises accents (café ↔ cafe) before comparing.
- Commands: build.sh (PY + KOKORO_DIR with af_bella.bin + am_puck.bin; 7 narration clips), qa.sh (ASRPY=<python with faster-whisper>).
