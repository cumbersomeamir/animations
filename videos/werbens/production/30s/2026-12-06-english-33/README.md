# Werbens · English-33 30 s #01 — "WRAP RAGE?" (how Amazon's Frustration-Free Packaging redesigned the opening of a package)

The brief asked for Share a Coke (names on bottles). That repeats #27 English-25 "FIND YOUR NAME?", so this episode covers a
different, verified packaging topic in the same genre: Amazon's Frustration-Free Packaging (2008). See `english33-30s-01.md` §2.

- **Final video:** `werbens-30s-english33-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is a sealed clear clamshell pack (a generic speaker tied down inside) with open scissors jammed in its rim, under
    "WRAP / RAGE?" (first-frame rule, context/27 §5).
  - The opening pays it off: the blades bite and slip on "Need scissors to open it?", and on "wrap rage" they jump out of the rim
    and the pack shakes.
- **Separate vertical thumbnail:** `werbens-30s-english33-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (A) is exported.
  - See context/49 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english33-30s-01.md` (copy of
  `../../../context/49-english33-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-06 (batch33), unchanged; dark-navy theme.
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
