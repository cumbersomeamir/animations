# Werbens · English-30 30 s #01 — "WILL IT BLEND?" (how Blendtec's Will It Blend? turned a demo into a repeatable series)

- Final video: `werbens-30s-english30-01.mp4` (1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s;
  English narration + English captions). Frame 0 is an ordinary phone hanging tilted over an open blender jar, back-lit, under
  "WILL IT / BLEND?" (first-frame rule, context/27 §5). The opening pays it off: the phone drops in on "blend?" (0.42 s) and is
  blended into dust.
- Separate vertical thumbnail: `werbens-30s-english30-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark. Two
  frame-0 candidates were compared at 160 px in a phone grid; only the winner (B) is exported (context/46 §7, QA.md §2,
  `qa/thumbnail-phone-grid.png`).
- Rules applied: `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460)
- Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard: `english30-30s-01.md` (copy of
  `../../../context/46-english30-30s-01.md`)
- Brand source (live app.werbens.com, re-checked 2026-12-03 (batch30), unchanged; dark-navy theme): `../../../context/17-brand-app-werbens-2026-11-03.md`
- Accepted style recipe + episode log: `../../../context/11-production-format.md` · English voice (Meshline/Recall): context/11, context/16
- QA report + evidence: `QA.md`, `qa/` · rights/licenses: `LICENSES.md` · post caption (= final transcript) with sources: `publishing-caption.txt`
- Source: `src/` (scene.html; scene.js assembled by `src/assemble.py` from the english-28 framework + scene_props.part.js +
  scene_frame.part.js; timeline.js; narration.js; tts.mjs; words.mjs; words_fix.mjs; asr_mix.mjs; audio.mjs; render.mjs
  (`CAND=A` renders the losing frame-0 candidate for comparison); qa_dom.mjs)
- `node_modules` is installed in this folder (gitignored): `npm ci --onnxruntime-node-install-cuda=skip`.
- Before a render: `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing (a mid-line `//` comment swallows the rest
  of the line; use `/* */`).
- Rebuild: `bash build.sh`
