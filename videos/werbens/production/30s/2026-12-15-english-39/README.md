# Werbens · English-39 30 s #01 — "10,000 FANS / A NEW SET?" (LEGO Ideas: fans pitch, fans prove demand, LEGO decides)

The brief asked for "how the LEGO Ideas vote threshold turns fans into participants in product development". It is not a repeat:
no delivered episode covers LEGO Ideas, crowdsourced product ideas, a supporter threshold or fan designers ("lego" appears only in
English-13, the IKEA effect, as an experiment stimulus). The brief's topic is kept, and it is kept apart from the nearest episode
(English-38, Wendy's goal meter) by a new camera grammar, "the turntable", and a new payoff. See `english39-30s-01.md` §2.

- **Final video:** `werbens-30s-english39-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions in the upper safe band (y 280–460).
  - Frame 0 (candidate B) is a low three-quarter view close on a fan's brick-built house on its plinth at the support station, the
    fan crowd behind it and hearts flying up to the sign, under "10,000 FANS / A NEW SET?" (first-frame rule, context/27 §5).
  - The opening pays it off: the camera pulls back to the whole crowd (the sign folded while the camera moves), the ♥ 10,000 sign
    pops back at the end of "ten thousand", a ghost box and a "?" appear round the house, then the table spins to the start of the
    programme.
- **Separate vertical thumbnail:** `werbens-30s-english39-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/55 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english39-30s-01.md` (copy of
  `../../../context/55-english39-30s-01.md`).
- **Brand source:** app.werbens.com. On 2026-12-15 the live site returned HTTP 402 (deployment disabled), so the last verified
  snapshot (2026-12-14) and the committed logo were used, unchanged; dark-navy theme. See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js`: a round turntable with a central pillar and four low divider walls (four stations: POST, SUPPORT, REVIEW,
    PRODUCTION); a generic brick-model builder with instanced studs (a gable-roofed house, a rocket, a tree, a car, a robot); fan
    pawns and team pawns (white headband); an instanced crowd; hearts; a sign on the pillar with a canvas-drawn counter; a ghost box;
    a review desk with exactly 75 small models (72 + 3 winners), lifts, check badges and a scan light; a folding box with a lid;
    coins; two chips.
  - `scene_frame.part.js`: two frame-0 candidates (`CAND=A|B`; B is the default); the table turns to bring each station to the camera
    (a 270° spin, then quarter turns); the sign counts 0 → 10,000 as story numbers and folds away before each camera move that would
    carry it through the caption band, popping back once the camera has arrived (`signVis`); 72 models dim and sink and 3 rise; the
    stage sinks before the CTA.
  - `timeline.js`, `narration.js` (spoken forms only: "Lego", "ten thousand", "three of seventy-five"; no new phoneme override),
    `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs` (new foley: `spinWhirl`, `scan`), `qa_dom.mjs`,
    `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=A` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
