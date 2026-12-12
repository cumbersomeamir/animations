# Licences & provenance — Media Diet 30 s English episode 36 ("One wheel short.")

| element | origin | licence / status |
|---|---|---|
| Paper-diorama code (`src/`, `build/`) | written in this session for Media Diet (english-29/30: hook caption enlarged to ≤ 150 px for the thumbnail rule; english-30: hook cue held until the first cut); renderer core, paper stock, lights, table/hills backdrop, English caption overlay (accepted Space Grotesk treatment), vignette, caption auto-fit, label helper and sign copied from the accepted english-12…26 `src/film.js` | original work for the app owner |
|| Set pieces (paper Mars desk globe on a stand with a polar orbit ring and a small orbiter leaving a trail; generic box-and-wing orbiter with a gold body that turns see-through, edge frame, single solar wing, dish, boom, four nozzles with thruster puffs, orange tank; four reaction wheels with spoke faces, glow rings and red crosses; flat arc arrows; three axis arrows; tally card with four wheels and three "needed" slots; tank-pressure dial without a scale) | written in this session (`src/film.js`) | original; illustrative and not to scale, no NASA/JPL artwork, imagery, footage or logos || App icon `../../../assets/icon.png` | approved app asset (context/03-assets.json) | Media Diet's own asset, used only on the paper sign |
| three.js 0.170.0 (npm-installed in ../2026-12-02-english-29, symlinked here) | renderer, EffectComposer, BokehPass, OutputPass, PMREMGenerator, RoomEnvironment, RoundedBoxGeometry | MIT |
| Fonts: Space Grotesk 5.2.10, Inter 5.2.8, IBM Plex Mono 5.2.7 (@fontsource, npm-installed in ../2026-12-02-english-29, symlinked) | npm | SIL OFL 1.1 / MIT |
| Voice: kokoro-onnx 0.6.1 + Kokoro-82M v1.0 (cached), approved English blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us | local, offline | MIT / Apache-2.0; stock voices, no imitation of any person |
| Music + foley | synthesized in `build/audio.py` (accepted recipe, re-timed for this episode) | original; no samples |
| QA ASR: faster-whisper 1.1.1 + Systran/faster-whisper-medium (cached in ../2026-12-02-english-29/.cache/models, symlinked; audio decoded with FFmpeg) | QA only | MIT |
| Playwright + Chromium (pre-installed), FFmpeg 6.1.1 | tools | Apache-2.0 / BSD / LGPL-GPL |

No paid APIs, Blender, secrets, third-party scripts or social publishing. Facts, calculations and assumptions: SOURCES.md.
