# Recall — english-40: "Why does it slow at the end?" (why a door closer slows a door just before it shuts: the piston covers the main oil port, so the last few degrees are metered by a second valve)

**Deliverables:**
- `recall-30s-english40-01.mp4`: 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english40-01-thumbnail.png`: vertical thumbnail (1080x1920). It is frame 0 ("WHY DOES IT / SLOW AT THE END?", candidate A chosen from two, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/53-production-english-40.md` (request, topic check: door closers are new in F01–E39, so the topic is kept; sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes).
- **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/closer.js` | **Giant cut-away closer:** body halves with a removable cover; section faces with lime outlines; oil bore, wall passage and two ports; piston with rack and check ball; 12-tooth pinion; helix spring; two needle valves; flow dots; port glows; giant door, frame and slide-track arm with its kinematics (`armKin`, `xlOf`, `thetaOfXl`). **Café:** the back-room door (sage) with a small closer and two-link arm |
| `web/choreo.js` | the closing run integrated over time (port covered on "covers", door shut on "in"); opening; café door fast then creeping; cameras; label timing; screw turns. Event times are exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly; captions (x 100–900) incl. the frame-0 title, brief tags, push arrow, café door trail, the thumbnail pill; café (back wall with a door opening) and performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite; `--cand B` renders the unused thumbnail candidate; `--cam` is a preview-only frame-0 camera override), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (oil hiss through two valves → thinner hush through one, port tick, latch click, check-valve ticks, screw turns) timed from the renderer's events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs what varies), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-16-english-40 && WORKERS=3 ./build.sh
```
