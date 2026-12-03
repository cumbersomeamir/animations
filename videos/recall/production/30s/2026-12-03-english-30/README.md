# Recall — english-30: "Why the click?" (how a click torque wrench tells your hand to stop)

**Deliverables:**
- `recall-30s-english30-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english30-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("WHY THE / CLICK?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/43-production-english-30.md` (request, topic check — kept, not covered before —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/wrench.js` | the giant click-wrench cut-away (tube half, grip, scale collar, adjuster and spring seat, main spring rebuilt per frame, plunger, trip block, head with pivot arm and striker, pivot pin, socket/bolt/block, impact flash) and the small café wrench on a bolt |
| `web/choreo.js` | per-shot states (break-over 0..1 drives the arm's swing, the block's tip and the plunger's push-back; preload drives the spring seat and collar), glows and flash, café wrench turn and acting, cameras (rolled diagonal profiles), label timing |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly; captions (x 100–900) incl. the frame-0 title, brief labels, the thumbnail pill; the shared café/performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (torque clicks at each strike, spring creaks, ratchet ticks, thunks, ticks, blips), ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-03-english-30 && WORKERS=3 ./build.sh
```
