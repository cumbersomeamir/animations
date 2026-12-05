# Werbens · English-32 30 s #01 — "WHO POSTS RAW DATA?" (how Spotify Wrapped turned personal listening data into something users wanted to share)

- **Final video:** `werbens-30s-english32-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is a raw-data sheet lying flat with one card-shaped cut in it; the card stands up behind its empty cut, under
    "WHO POSTS / RAW DATA?" (first-frame rule, context/27 §5).
  - The opening pays it off: the sheet stands up behind the card, the card glows on "Spotify Wrapped", and on "turns it into cards"
    four more cards are dealt out of the sheet into a fan.
- **Separate vertical thumbnail:** `werbens-30s-english32-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/48 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english32-30s-01.md` (copy of
  `../../../context/48-english32-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-05 (batch32), unchanged; dark-navy theme.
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
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
