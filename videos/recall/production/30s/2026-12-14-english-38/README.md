# Recall — english-38: "Why won't it stay halfway?" (why a light switch snaps: a spring pressing on a rocking contact bar flips it over once past the middle)

**Deliverables:**
- `recall-30s-english38-01.mp4` — 30.000 s, 1080x1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo. English narration and English captions. Frame 0 is the thumbnail composition.
- `recall-30s-english38-01-thumbnail.png` — vertical thumbnail (1080x1920): frame 0 ("WHY WON'T IT / STAY HALFWAY?"; chosen from two candidates, see docs/STORYBOARD.md) plus the Recall pill.

- **Episode record:** `../../../context/51-production-english-38.md` (request, topic check — the requested click-pen cam repeats E26, replaced by the light-switch snap —, sources, CTA, progress, QA).
- **Format:** `../../../context/11-production-format.md` (with the 2026-11-13 and 2026-11-15 batch notes). **Style:** `../../../context/15-style-low-poly-everyday-discovery.md` (unchanged).

| path | what |
|---|---|
| `script.json`, `make_timeline.py`, `timeline.json` | English lines and voice settings; timeline generator (caption groups split at measured word starts); shots, cues, captions (the first group is the frame-0 title), music sections |
| `web/switch.js` | the giant cut-away rocker switch (housing with lime cut edges, wall plate, rocker on its axle, half-cut plunger tube with the spring and plunger, copper rocking bar on a brass fulcrum terminal, silver contacts, insulating stop, terminals, wires and a lamp), the spring/plunger geometry (`plungerL`, `springLen`), the contact spark and glow sprites, the press arrow, and the café wall switch + globe lamp |
| `web/choreo.js` | rocker angle over time (slow presses, the snap past the middle, the let-go that falls back, the firm switch-off), bar flip from the plunger side, café switch/lamp and acting, cameras, label timing; event times exported for the foley |
| `web/main.js`, `web/overlay.js`, `web/lowpoly.js` | frame assembly (café lighting follows the lamp); captions (x 100–900) incl. the frame-0 title, brief labels, the thumbnail pill; café (restored solid back wall) and performer builders |
| `render.mjs`, `mux.sh`, `build.sh` | deterministic Chromium frame renderer (explicit 3D + overlay composite; `--cand B` renders the unused thumbnail candidate), mux, thumbnail (`--sheet`), full build |
| `audio/tts.py`, `audio/asr_words.py`, `audio/narration/` | English narration (cached Kokoro model) and its per-line ASR check |
| `audio/mix.py` | accepted score engine (retimed sections), new foley (snap click, spring strain, contact spark crackle, lamp on/off, tipping-point wobble, fall-back click) timed from the renderer's events, ducking, loudness + true-peak limiter |
| `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, `qa/QA.md` | verification and results (caption area x 100–900, y 230–1500) |
| `docs/` | `SOURCES.md` (topic check, quotes, claim map, facts vs assumptions), `LICENSES.md`, `STORYBOARD.md` (incl. the thumbnail art direction) |
| `make_caption.py`, `publishing-caption.txt` | post copy generated from `script.json` (exact final transcript) with sources |

`audio/.venv` links to `videos/recall/project/.venv` (identical pinned packages); `audio/.cache/kokoro/model.onnx` links to the cached
model (sha256 8fbea51e…34cb); `node_modules` links to the E23 install (same pinned three.js / Fredoka). `build.sh` creates fresh ones if the links are missing.

```bash
cd videos/recall/production/30s/2026-12-14-english-38 && WORKERS=3 ./build.sh
```
