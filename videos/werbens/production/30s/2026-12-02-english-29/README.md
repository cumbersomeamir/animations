# Werbens · English-29 30 s #01 — "WHO'S NEXT?" (why the ALS Ice Bucket Challenge spread by naming the next person)

- Final video: `werbens-30s-english29-01.mp4` (1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s;
  English narration + English captions). Frame 0 is a sheet of ice water frozen a split second before it hits one person, with two
  people waiting behind under faint question marks + "WHO'S / NEXT?" (first-frame rule, context/27 §5). The opening pays it off:
  the water lands on "bucket" (1.0 s).
- Separate vertical thumbnail: `werbens-30s-english29-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark. Two
  frame-0 candidates were compared at phone-grid size (160 px); only the winner is exported (context/45 §7, QA.md §2).
- Rules applied: `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460)
- Brief, topic check, brand re-check, tagged sources (incl. what could not be verified), script, decisions, storyboard:
  `english29-30s-01.md` (copy of `../../../context/45-english29-30s-01.md`)
- Brand source (live app.werbens.com, re-checked 2026-12-02 (batch29), unchanged; dark-navy theme): `../../../context/17-brand-app-werbens-2026-11-03.md`
- Accepted style recipe + episode log: `../../../context/11-production-format.md` · English voice (Meshline/Recall): context/11, context/16
- QA report + evidence: `QA.md`, `qa/` · rights/licenses: `LICENSES.md` · post caption (= final transcript) with sources: `publishing-caption.txt`
- Source: `src/` (scene.html; scene.js assembled by `src/assemble.py` from the english-28 framework + scene_props.part.js +
  scene_frame.part.js; timeline.js; narration.js; tts.mjs; words.mjs; words_fix.mjs; asr_mix.mjs; audio.mjs; render.mjs
  (`CAND=B` renders the losing frame-0 candidate for comparison); qa_dom.mjs)
- `node_modules` is installed in this folder (gitignored): `npm ci --onnxruntime-node-install-cuda=skip`.
- Rebuild: `bash build.sh`
