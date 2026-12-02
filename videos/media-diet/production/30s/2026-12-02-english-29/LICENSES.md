# Licences & provenance — Media Diet 30 s English episode 29 ("Same AI. Five times faster?")

| element | origin | licence / status |
|---|---|---|
| Paper-diorama code (`src/`, `build/`) | written in this session for Media Diet (english-29: hook caption enlarged to ≤ 150 px for the thumbnail rule); renderer core, paper stock, lights, table/hills backdrop, English caption overlay (accepted Space Grotesk treatment), vignette, caption auto-fit, label helper and sign copied from the accepted english-12…26 `src/film.js` | original work for the app owner |
| Set pieces (generic SRAM-based decode chip with cyan SRAM-bank grid and violet compute band, generic accelerator package with four HBM stacks and bridges, data beads, word-piece token tiles, proof bar chart with sprite labels, prompt card) | written in this session (`src/film.js`) | original; illustrative, no Amazon artwork, die shots, logos or exact chip layouts |
| App icon `../../../assets/icon.png` | approved app asset (context/03-assets.json) | Media Diet's own asset, used only on the paper sign |
| three.js 0.170.0 (npm install in this folder; the container restarted without caches) | renderer, EffectComposer, BokehPass, OutputPass, PMREMGenerator, RoomEnvironment, RoundedBoxGeometry | MIT |
| Fonts: Space Grotesk 5.2.10, Inter 5.2.8, IBM Plex Mono 5.2.7 (@fontsource, npm install in this folder) | npm | SIL OFL 1.1 / MIT |
| Voice: kokoro-onnx 0.6.1 + Kokoro-82M v1.0 (cached), approved English blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us | local, offline | MIT / Apache-2.0; stock voices, no imitation of any person |
| Music + foley | synthesized in `build/audio.py` (accepted recipe, re-timed for this episode) | original; no samples |
| QA ASR: faster-whisper 1.1.1 + Systran/faster-whisper-medium (downloaded to .cache/models this session; audio decoded with FFmpeg) | QA only | MIT |
| Playwright + Chromium (pre-installed), FFmpeg 6.1.1 | tools | Apache-2.0 / BSD / LGPL-GPL |

No paid APIs, Blender, secrets, third-party scripts or social publishing. Facts, calculations and assumptions: SOURCES.md.
