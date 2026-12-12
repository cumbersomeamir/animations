# Recall — english-36: "Why is this pipe bent?" (how the U-bend under a sink keeps sewer gas out — replaces the requested cistern-float topic, a repeat of E27)

**Deliverables:**
- `recall-30s-english36-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english36-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("WHY IS THIS / PIPE BENT?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/49-production-english-36.md` (request, topic check — replaced, E27 repeat —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/trap.js` | the giant trap cut-away (basin, tap, tailpiece, U-bend, outlet, weir, trap arm, drain stack; water drawn per leg with clipping planes, an old/new colour boundary along the pipe, the stream, the spill over the weir and down the stack) and the café counter sink with its chrome trap |
| `web/choreo.js` | water levels over time (pour, settle, dry-out below the dip, refill), the sewer-gas puffs (a seeded fixed-step simulation run once at setup: they stop at the water while the dip is covered, rush through when it is not), café sink and acting, cameras, label timing; water event times exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly (gas puffs and wisps face the camera); captions (x 100–900) incl. the frame-0 title, brief labels, the seal's level lines, the thumbnail pill; the café (now with a sink hole and an open niche) and performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (tap streams, splashes, gurgles, sewer-gas murmur, sniff, evaporation hiss, fill tone, chimes) timed from the renderer's water events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check and replacement reason, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-12-english-36 && WORKERS=3 ./build.sh
```
