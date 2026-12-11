# Werbens · English-35 30 s #01 — "WHY GROW THIS?" (Movember: the moustache as a month-long conversation starter)

The brief asked for the ALS Ice Bucket Challenge nomination mechanism. That repeats #31 English-29 "WHO'S NEXT?" (the same angle:
each person named who was next, with a 24-hour deadline), so this episode covers a different, verified charity participation campaign
in the same genre: Movember, where the moustache itself is the visible prompt for questions, conversations and donations. See
`english35-30s-01.md` §2.

- **Final video:** `werbens-30s-english35-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions.
  - Frame 0 is a close three-quarter view of a white ceramic bust and its ink-navy handlebar moustache under "WHY GROW / THIS?"
    (first-frame rule, context/27 §5).
  - The opening pays it off: the camera pulls back to a donation jar, a coin drops in after "charity", and the moustache twitches on
    "moustache".
- **Separate vertical thumbnail:** `werbens-30s-english35-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/51 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english35-30s-01.md` (copy of
  `../../../context/51-english35-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-11 (batch35), unchanged; dark-navy theme.
  See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `timeline.js` (also exports the walk's day/pass times, `WALK`), `narration.js`, `tts.mjs`, `words.mjs`, `words_fix.mjs`,
    `asr_mix.mjs`, `audio.mjs`, `qa_dom.mjs`, `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=A` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
