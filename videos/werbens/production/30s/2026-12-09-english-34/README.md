# Werbens · English-34 30 s #01 — "WHO'S RIGHT?" (how the Guinness Book of Records began as a brewery promotion to settle pub arguments)

The brief asked how the Michelin Guide encouraged motorists to travel farther. That repeats #28 English-26 "WHY GIVE IT AWAY?" (the
same angle: a free guide → more trips → more miles → tyres), so this episode covers a different, verified brand-made book in the same
genre: the Guinness Book of Records (idea 1954, first edition 1955). See `english34-30s-01.md` §2.

- **Final video:** `werbens-30s-english34-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is two pints of stout on a pub table, their speech bubbles (a bird and "?" against a bird and "!") pressed together over
    a clash spark, under "WHO'S / RIGHT?" (first-frame rule, context/27 §5).
  - The opening pays it off: the bubbles butt on "Why", "brewery" and "publish", part, and a thick book drops between the pints on
    "book".
- **Separate vertical thumbnail:** `werbens-30s-english34-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (A) is exported.
  - See context/50 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english34-30s-01.md` (copy of
  `../../../context/50-english34-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-10 (batch34), unchanged; dark-navy theme.
  See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `timeline.js`, `narration.js`, `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs`, `qa_dom.mjs`.
  - `render.mjs` (`CAND=B` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
