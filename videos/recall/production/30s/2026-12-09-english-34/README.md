# Recall — english-34: "Why so hot?" (why a bike pump warms up during compression)

**Deliverables:**
- `recall-30s-english34-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english34-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("WHY SO / HOT?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/47-production-english-34.md` (request, topic check — kept, not covered before —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/pump.js` | the giant pump-barrel cut-away (barrel with heat bands, base, piston, rod and handle, warm tint, featured molecule with trail and speed arrow, injector, spray and flame), the deterministic molecule simulation (`simulate()`: wall bounces, moving-piston bounces, energy-keeping speed mixing) and the café hand pump with tyre |
| `web/choreo.js` | per-shot piston paths and simulation seeds, the scripted featured molecule (back-solved to meet the piston on the cue), heat/flame states, café strokes and touch, cameras (front cut-away views; 180° roll for the diesel shot), label timing |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly; captions (x 100–900) incl. the frame-0 title, brief labels, the thumbnail pill; the shared café/performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (pump strokes, molecule pings, piston blips, heating tones, injector hiss, ignition thump), ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-09-english-34 && WORKERS=3 ./build.sh
```
