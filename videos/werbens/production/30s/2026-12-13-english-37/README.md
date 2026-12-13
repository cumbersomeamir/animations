# Werbens · English-37 30 s #01 — "HOW DID IT RISE?" (Hyundai Assurance, US, 2009: a promise that took the buyer's fear away)

The brief asked for "how IKEA used its flat-pack packaging as part of the customer promise". That repeats a delivered episode:
English-13 (#15) already explained IKEA's "we do our part, you do yours" promise with a flat-pack parcel and hex key, and English-24
(#26) showed flat packs in IKEA's self-serve. As the brief allows, this episode substitutes a substantially different, verified case
from the same genre (a customer promise as the selling mechanism): the Hyundai Assurance programme, US, 2009. No earlier episode
covers Hyundai, a guarantee or a risk-reversal promise. See `english37-30s-01.md` §2.

- **Final video:** `werbens-30s-english37-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions in the upper safe band (y 280–460).
  - Frame 0 is the mint toy car high on its sales column, with the grey market cars sunk low at the edges, under "HOW DID / IT RISE?"
    (first-frame rule, context/27 §5).
  - The opening pays it off: the grey cars jolt down on "crashed" and the mint column glows with an up arrow on "rise".
- **Separate vertical thumbnail:** `werbens-30s-english37-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (B) is exported.
  - See context/53 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check and replacement, brand re-check, tagged sources, script, decisions, storyboard:** `english37-30s-01.md` (copy
  of `../../../context/53-english37-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-13 (batch37), unchanged; dark-navy theme.
  See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js`: generic toy cars (no make or model), a five-column sales chart, pawn buyers, a worry cloud with a briefcase
    and bolt, a turntable, a promise seal, a 12-month ring, an instanced car park, a table with three tokens and a lens.
  - `scene_frame.part.js`: column heights follow the January 2009 data (market 0.63× a level start for −37%, the mint column 1.14×
    for +14%); the chart sinks into the floor for the promise scene and rises again for the proof.
  - `timeline.js`, `narration.js`, `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`, `audio.mjs` (new foley: `step`, `zap`,
    `drive`), `qa_dom.mjs`, `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=A` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
