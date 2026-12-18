# Werbens · English-41 30 s #01 — "LIVE FROM / 39 KM UP" (how Red Bull Stratos turned a live event into a marketing story)

The brief's topic, used as given: no delivered episode covers Red Bull Stratos (topic check in `english41-30s-01.md` §2). In 2012 a
drink brand's name was on a stratospheric balloon mission; its own media house produced the live show; weather delays added to the
buzz; the jump broke the speed of sound; more than 8 million concurrent live streams set a YouTube record; TV in 50 countries carried
it. The lesson: don't just buy the ad break — be the event.

- **Final video:** `werbens-30s-english41-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions in the upper safe band (y 280–460).
  - Frame 0 (candidate A) is a generic white capsule hanging under the balloon's lines high above the Earth, a suited figure with no
    face standing in its open door, a boom camera and a LIVE tag, under "LIVE FROM / 39 KM UP" (first-frame rule, context/27 §5).
  - The opening pays it off: the camera pulls back as broadcast rings leave the boom camera and the 39 KM UP chip lands.
- **Separate vertical thumbnail:** `werbens-30s-english41-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (A) is exported.
  - See context/57 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check, brand re-check, tagged sources, script, decisions, storyboard:** `english41-30s-01.md` (copy of
  `../../../context/57-english41-30s-01.md`).
- **Brand source:** app.werbens.com, re-checked on 2026-12-18 (HTTP 200 again; colours, fonts and logo identical to the 2026-12-14
  snapshot); dark-navy theme, the unchanged logo. See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js`: a generic Earth (a sphere with a canvas land/cloud texture and a horizon glow), stars, clouds; the column —
    a balloon (lathe with a gore texture) and its load lines, a rounded capsule with a framed open door, a step and a boom camera; a
    suited figure (helmet with a visor band and no face, chest pack, arms; a parachute with lines); a plain drink can with no logo; a
    ground station on a pad (a van with a LIVE panel and a dish, a tripod camera with a tally light, a 10 × 5 wall of screens with
    off / feed / AD faces); three date tiles with crosses and a tick; sprites for the LIVE tag, rings, shock rings, chat bubbles,
    phones, streaks, gusts, signal dashes and sparks; one dynamic chip.
  - `scene_frame.part.js`: two frame-0 candidates (`CAND=A|B`; A is the default); the camera only rides up and down the column (and
    in or out along it); the jumper's poses (stand → lean → dive → flat → upright under the canopy) and a fall curve that follows him;
    the phones orbit him; the wall lights one screen per country and flips to AD and back; two cuts on the spoken word (to the TV wall, then out to the whole column for the payoff);
    bands guard the caption area; the column sinks before the CTA.
  - `timeline.js`, `narration.js` (spoken forms via `say`: "thirty-nine", "twenty twelve", "eight million", "fifty"; new phoneme
    overrides for "Stratos" and "Baumgartner"), `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs` (new foley: `air`,
    `gust`, `boom`, `rush`, `tvOn`), `qa_dom.mjs`, `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=B` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
