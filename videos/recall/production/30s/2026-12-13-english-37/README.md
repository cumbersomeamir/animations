# Recall — english-37: "How does it know it's here?" (how an elevator knows it has reached the floor: a metal strip at every landing and a two-beam slot sensor on the car)

**Deliverables:**
- `recall-30s-english37-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english37-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("HOW DOES IT / KNOW IT'S HERE?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/50-production-english-37.md` (request, topic check — kept: E13 asked a different elevator question —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/elevator.js` | the cut-away shaft (back-wall guide rails, numbered landings with cut slabs, a steel vane per landing on a bracket), the car (E13 design, front and left walls cut away, sling, crosshead, ropes), the two-beam slot sensor on the car (clear cut-away housing, emitters, receivers, beams that stop at a vane, status lamps), the beam logic (`beams(y)`), and the café lift (landing doors, car interior, indicator, call button) |
| `web/choreo.js` | the car's ride (cruise, slow-down, leveling speed, stop as both beams are cut), the sink and re-level, café lift and acting (incl. the performer stepping into the car), cameras, label timing; event times exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly (legs hinged at the hip for the step-in); captions (x 100–900) incl. the frame-0 title, brief labels, the landing / car-floor level lines, the thumbnail pill; the café (back wall split around the lift opening) and performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (machine hum following the car speed, beam hum, beam cut/clear blips, brake clunk, lift chime, door slide, footsteps, rope creak) timed from the renderer's events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-13-english-37 && WORKERS=3 ./build.sh
```
