# Production notes — Ideaverse 30s english27-01 (English, lesson style, 2026-11-30 brief + first-frame rule)
Why two people see different posters for the same film: Netflix picks the image it shows you from your viewing habits — comedy
fans may see a funny scene, romance fans the couple — and keeps learning which picture gets people to press play (contextual
bandits, a closed feedback loop). Proof: Netflix's own research found artwork was the biggest influence on what members chose
to watch (82% of browsing focus). Payoff: the poster is a pitch — read the description before you press play. Record context/42.
Proposed topic (why a voice note sounds clear in a noisy room; what speech enhancement removes and can mistakenly erase)
replaced: it repeats english13-01 (context/28, AI hearing aids: slice sound into time-frequency bits, keep the speech-like ones,
clatter fades, overlapping voices are the limit).
- New setting (choreography varied, identity kept): two big phones on stands in the newsroom, each with its own "You watched"
  history (hearts vs laughs) and its own poster for the same invented film "Harbor Lights".
- Beats: 0–3.85 hook (two phones, same film, two posters; SAME FILM, / TWO POSTERS?) · 3.85–7.45 four candidate posters fan out
  above the phones; each history lights and links to its pick (PICKED FOR YOU) · 7.45–12.4 the comedy fan's phone: funny poster
  lands (COMEDY FAN); pan to the romance fan's phone: the couple lands (ROMANCE FAN) · 12.4–15.75 card: plays from each picture,
  the leader ✓ and a loop arrow (LEARNS FROM PLAYS) · 15.75–20.95 card: #1 INFLUENCE · 82% of browsing focus on the artwork ·
  "Netflix consumer research, 2014 (published 2016)" (ARTWORK SELLS IT) · 20.95–26.85 DOCKET's phone: the poster → tap →
  title, genre chip "Romantic comedy", description (THE POSTER IS A PITCH → READ THE DESCRIPTION) · CTA.
- Illustrative: the film "Harbor Lights", all four posters, the histories, the plays bars, the title page (EXAMPLE; generic,
  not Netflix's UI; no real film artwork). Measured: only the 82% figure (Netflix's 2014 research, with its source line).
- Thumbnail: `render.mjs --thumb` (hook scene + "WHY THIS / POSTER?").
- Commands: build.sh (PY + KOKORO_DIR with af_bella.bin + am_puck.bin; 7 narration clips), qa.sh (ASRPY=<python with faster-whisper>).
