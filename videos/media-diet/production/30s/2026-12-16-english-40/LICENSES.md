# Licences & provenance — Media Diet 30 s English episode 40 ("A fourth color.")

| element | origin | licence / status |
|---|---|---|
| Paper-diorama code (`src/`, `build/`) | written in this session for Media Diet (english-29/30: hook caption enlarged to ≤ 150 px for the thumbnail rule; english-30: hook cue held until the first cut); renderer core, paper stock, lights, table/hills backdrop, English caption overlay (accepted Space Grotesk treatment), vignette, caption auto-fit, label helper and sign copied from the accepted english-12…26 `src/film.js` | original work for the app owner |
| Set pieces (paper easel with a CIE 1931 color chart: spectral locus drawn from tabulated CIE values, sRGB-approximate fill, wavelength ticks; red, green, blue and cyan push-pins that drop onto it; a white thread that joins them and stretches to the fourth corner; a dark veil that dims colors outside the reachable shape; the blue-green slice glow; "sea" and "sky" tag pins; a gold dashed BT.2020 outline; a flip-up area ruler with 0–100 and 100–130 bars; an RGB light-mixing card with three additive discs; a generic TV with a sea-and-sky picture under a lifting paper cover; a generic LED backlight board of red, green, blue and cyan chip clusters) | written in this session (`src/film.js`) | original; illustrative and not to scale, no LG, Verge or other artwork, imagery, footage or logos; the color chart is a diagram from public colorimetric data (CIE 1931 chromaticities, ITU-R BT.2020 primaries) |
| App icon `../../../assets/icon.png` | approved app asset (context/03-assets.json) | Media Diet's own asset, used only on the paper sign |
| three.js 0.170.0 (npm-installed in ../2026-12-02-english-29, symlinked here) | renderer, EffectComposer, BokehPass, OutputPass, PMREMGenerator, RoomEnvironment, RoundedBoxGeometry | MIT |
| Fonts: Space Grotesk 5.2.10, Inter 5.2.8, IBM Plex Mono 5.2.7 (@fontsource, npm-installed in ../2026-12-02-english-29, symlinked) | npm | SIL OFL 1.1 / MIT |
| Voice: kokoro-onnx 0.6.1 + Kokoro-82M v1.0 (cached), approved English blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us | local, offline | MIT / Apache-2.0; stock voices, no imitation of any person |
| Music + foley | synthesized in `build/audio.py` (accepted recipe, re-timed for this episode) | original; no samples |
| QA ASR: faster-whisper 1.1.1 + Systran/faster-whisper-medium (cached in ../2026-12-02-english-29/.cache/models, symlinked; audio decoded with FFmpeg) | QA only | MIT |
| Playwright + Chromium (pre-installed), FFmpeg 6.1.1 | tools | Apache-2.0 / BSD / LGPL-GPL |

No paid APIs, Blender, secrets, third-party scripts or social publishing. Facts, calculations and assumptions: SOURCES.md.
