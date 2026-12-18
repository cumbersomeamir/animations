# Werbens · English-40 30 s #01 — "SOAP / OPERA?" (why TV dramas are called soap operas)

The brief asked for "how the Guinness Book of Records turned pub arguments into brand recall". That topic was already delivered as
**#36 English-34** ("WHO'S RIGHT?", 2026-12-09, context/50), so it was replaced by a verified same-genre topic that no delivered
episode covers: **why TV dramas are called soap operas** — soap makers paid for 1930s daily radio dramas, put their name on them,
repeated it in every episode, and kept listeners coming back with stories that never ended. See `english40-30s-01.md` §2.

- **Final video:** `werbens-30s-english40-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions in the upper safe band (y 280–460).
  - Frame 0 (candidate A) is a 1930s-style radio from the front, its grille lit, with a white soap bar marked SOAP on top and bubbles
    rising, under "SOAP / OPERA?" (first-frame rule, context/27 §5).
  - The opening pays it off: the camera pulls back while the radio turns into a TV showing a drama, the soap bar hops, a "?" pops,
    then the TV turns back into the radio for "the 1930s".
- **Separate vertical thumbnail:** `werbens-30s-english40-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (A) is exported.
  - See context/56 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english40-30s-01.md` (copy of
  `../../../context/56-english40-30s-01.md`).
- **Brand source:** app.werbens.com. On 2026-12-16 the live site returned HTTP 402 (deployment disabled) again, so the last verified
  snapshot (2026-12-14) and the committed logo were used, unchanged; dark-navy theme. See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js`: a sideboard and a striped wall; an extruded rounded-shoulder radio cabinet with a canvas grille, an amber
    dial with a needle, knobs and an episode ring; a 1950s-style TV (screen with a canvas drama, a heart, rabbit ears); a soap bar;
    three sponsor bars and coins; a weekday strip (tiles that stand up and light); a show card on an easel with two swappable text
    lines; listener pawns and a radio-mother pawn; bubble sprites (plain and "named" ones with a soap bar inside); sound rings; a
    ribbon; one dynamic chip.
  - `scene_frame.part.js`: two frame-0 candidates (`CAND=A|B`; A is the default); the set morphs radio → TV → radio → TV (`setState`,
    the soap bar hops across each swap); the camera trucks along the sideboard and moves in and out, with one wide shot (pull back and
    payoff) that holds the whole show card and all four listeners; props that would be clipped by a frame edge leave the shot instead;
    24 named bubbles drive the ×N counter; a caption-band guard fades bubbles out before they rise into the caption band; the chip counts 1937 → 2009 and the radio turns into a TV as it passes 1952; the stage sinks before the CTA.
  - `timeline.js`, `narration.js` (spoken forms via `say`: "nineteen thirties", "P and G's", "seventy-two"; one new phoneme override
    for "G's"), `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs` (new foley: `bubble`, `tune`), `qa_dom.mjs`,
    `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=B` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
