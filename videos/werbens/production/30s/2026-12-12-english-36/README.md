# Werbens · English-36 30 s #01 — "WHICH IS HER?" (Dove Real Beauty Sketches: the two-drawing mechanism)

The brief's topic was checked against every earlier record and is not a repeat (no earlier episode covers Dove, Real Beauty or a
sketch experiment), so it is made as asked. See `english36-30s-01.md` §2.

- **Final video:** `werbens-30s-english36-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is the two finished pencil sketches of one (invented, illustrated) woman side by side under "WHICH IS / HER?"
    (first-frame rule, context/27 §5).
  - The opening pays it off: number badges 1 and 2 pop on "two sketches" and a ≠ sign pops between them on "different?".
- **Separate vertical thumbnail:** `werbens-30s-english36-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/52 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english36-30s-01.md` (copy of
  `../../../context/52-english36-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-12 (batch36), unchanged; dark-navy theme.
  See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js` draws the two portraits as stroke lists (Catmull-Rom smoothed polylines in a 512×640 design space) revealed by
    drawn length, so the pencil tip sits on the line being drawn.
  - `timeline.js`, `narration.js`, `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs` (new foley: `pencil`,
    `rewind`, `curtain`), `qa_dom.mjs`, `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=A` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
