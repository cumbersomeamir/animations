# Media Diet · 30 s English episode 29 — "Same AI. Five times faster?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the batch-29 thumbnail direction (one dominant subject, bold silhouette, a
2–5-word hook readable at 160 px). Story: Amazon unveiled Trainium3SR on 1 Dec 2026. Mechanism (Amazon's own explanation): an AI model
writes one token at a time and must read all its weights for every token, so memory beside the chip (HBM) limits speed; memory inside the
chip (SRAM) is far faster. Proof (Amazon's figures): its Ergo model went from more than 400 to up to 2,200 output tokens/s. Payoff: one
chip (Trainium3) reads the prompt, the new SRAM chip writes the reply. Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of
`../../../context/44-production-30s-english29-01.md`); candidates, facts and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english29-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english29-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate ("SAME AI. / 5× FASTER?" over the glowing SRAM chip) |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected frame-zero candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

The container restarted without caches before this episode, so dependencies were installed into this folder (`npm install`,
`python3 -m venv .cache/venv && .cache/venv/bin/pip install -r build/requirements.txt requests`, Kokoro model files checked against the
SHA-256 sums in build.sh, Whisper medium downloaded by faster-whisper). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english29-01.jpg`.
