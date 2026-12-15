# Recall — english-39: "Why is the hook loose?" (why a tape measure's end hook slides: it moves by its own thickness, so pulled and pushed readings both start at true zero)

**Deliverables:**
- `recall-30s-english39-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english39-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("WHY IS THE / HOOK LOOSE?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/52-production-english-39.md` (request, topic check — the requested lock + spring-retract tape measure repeats E28, replaced by the sliding end hook —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/hook.js` | the giant cut-away tape end (cream blade with graduations, the steel hook: lip + tab with a slot around the rivet, cut faces in light steel with lime outlines, the lime case behind), slide/gap glows, the board edge (pull case), the wall (push case), the dashed lime zero line, pull/push arrows, the bendable lip (payoff), and the small café tape measure |
| `web/choreo.js` | blade position X and hook slide h over time (the lip catches the edge / meets the wall and the hook slides to its stop), wiggles, the bent lip, café acting, cameras, label timing; event times exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly; captions (x 100–900) incl. the frame-0 title, brief labels, brackets (slide vs thickness), the slide double-arrow, the thumbnail pill; café and performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite; `--cand B` renders the unused thumbnail candidate; `--cam` is a preview-only frame-0 camera override), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (hook slide clack, blade scrape on wood, edge/wall taps, bending creak) timed from the renderer's events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-15-english-39 && WORKERS=3 ./build.sh
```
