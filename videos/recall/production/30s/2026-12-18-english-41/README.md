# Recall — english-41: "Who winds this watch?" (how a self-winding watch's rotor moves when you move: a heavy half-moon rotor hangs down under gravity, the case turns around it as the arm swings, and that relative motion winds the mainspring)

**Deliverables:**
- `recall-30s-english41-01.mp4`: 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english41-01-thumbnail.png`: vertical thumbnail (1080x1920). It is frame 0 ("WHO WINDS / THIS WATCH?", candidate A chosen from two, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/54-production-english-41.md` (request, topic check: watches and self-winding are new in F01–E40, so the topic is kept; sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes).
- **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/watch.js` | **Giant cut-away automatic watch:** case with a cut wedge and lime section outline, lifting caseback, grained plate, half-moon rotor on a lime bearing, two reversing wheels with clutch glows, reduction wheel, ratchet wheel with its click, barrel with a cut-away cover and a live mainspring strip, balance; gear angles from meshing (`mesh`, `K_R`, `K_W`). **Café:** a small wrist watch |
| `web/choreo.js` | the case's rocking (arm swing), a fixed-step rotor simulation (gravity, bearing drag, one flick), wound angle → mainspring; café walk and wrist lift; cameras (close-ups ride with the case); label timing. Event times, pawl-tick times and the rotor speed envelope are exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly; captions (x 100–900) incl. the frame-0 title, tags, gravity arrow, turn arc, rotor and wrist trails, the thumbnail pill; café and performer builders (forearm roll added) |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite; `--cand B` renders the unused thumbnail candidate; `--cam` is a preview-only frame-0 camera override), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (rotor whirr following the simulated rotor speed, pawl ticks per ratchet tooth, balance ticks, caseback tink, footsteps, swing whooshes, spring creak, unwind tone) timed from the renderer's events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs what varies), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-18-english-41 && WORKERS=3 ./build.sh
```
