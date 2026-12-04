# Werbens · English-31 30 s #01 — "DON'T BUY THIS?" (how Patagonia's "Don't Buy This Jacket" ad made a point about repair and product life)

- **Final video:** `werbens-30s-english31-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is a fleece jacket lying on a newspaper page under "DON'T BUY / THIS?" (first-frame rule, context/27 §5).
  - The opening pays it off: the camera rises to top-down, and on "printed" (2.43 s) DON'T / BUY / THIS / JACKET is stamped onto
    the page.
- **Separate vertical thumbnail:** `werbens-30s-english31-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/47 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english31-30s-01.md` (copy of
  `../../../context/47-english31-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-04 (batch31), unchanged; dark-navy theme.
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
  - `render.mjs` (`CAND=A` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is installed in this folder (gitignored): `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; use `/* */`.
- **Rebuild:** `bash build.sh`
