# Asset sources and licenses (Meshline videos)

| Item | Source | License |
|---|---|---|
| `assets/icon.png`, `assets/listing.json` | Approved app assets (saved public Play listing, Oct 2026), sha256 in `context/03-assets.json` | App owner's assets |
| All animation, characters, backgrounds, UI glyphs | Original, code-drawn in `project/src` (and `tests/*/src`) | Original work for this app |
| Music and SFX | Synthesised from scratch with numpy/scipy oscillators, noise and filters (`project/audio/mix.py`, `tests/15s/audio`). No samples. | Original work |
| Narration WAVs | Generated locally with Kokoro-82M (onnx-community/Kokoro-82M-v1.0-ONNX, voice `af_heart`) via `kokoro-onnx` | Apache-2.0 (model and voices) |
| Fonts | Inter / Inter Display (rsms/inter, Debian `fonts-inter`) | OFL-1.1, see `project/fonts/LICENSE-Inter-debian-copyright.txt` |
| Renderer | `@napi-rs/canvas` 1.0.11 (npm) + FFmpeg 6.1 (system) | MIT / LGPL-GPL (system tool, not redistributed) |
| text-message-animation skill (15s test) | iart-ai/text-message-video-skills, read as reference only and reimplemented in original code (`tests/15s/SKILL-NOTES.md`) | MIT |
| Educational pilot 01 (cast, score, voice blend) | Original code in `education/pilot-01/` — see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s #01 (transit map) | Original code in `production/30s/2026-11-02/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s #02 (transit map, walkie-talkie) | Original code in `production/30s/2026-11-02-batch-02/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s store-and-forward (2026-11-03) | Original code in `production/30s/2026-11-03/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s round 02 (2026-11-03, direct radio vs network route) | Original code in `production/30s/2026-11-03-round-02/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s Hindi batch 03 (2026-11-03, airplane mode) | Original code in `production/30s/2026-11-03-hindi-03/`; Noto Sans Devanagari (OFL-1.1) in its `fonts/`; Kokoro Hindi voice hf_beta; see its `LICENSE-NOTES.md` | Original work / OFL-1.1 font / Apache-2.0 voice model |
| Production 30s Hindi batch 04 (2026-11-04, GPS without data / offline maps) | Original code in `production/30s/2026-11-04-hindi-04/`; Noto Sans Devanagari (OFL-1.1) in its `fonts/`; Kokoro Hindi voice hf_beta; see its `LICENSE-NOTES.md` | Original work / OFL-1.1 font / Apache-2.0 voice model |
| Production 30s batch 2026-11-05-feedback-05 (Hindi, headphones behind a wall) | Original code in `production/30s/2026-11-05-feedback-05/`; Noto Sans Devanagari (OFL-1.1) in its `fonts/`; Kokoro Hindi voice hf_beta; see its `LICENSE-NOTES.md` | Original work / OFL-1.1 font / Apache-2.0 voice model |
| Production 30s batch 2026-11-06-english-06 (English, sent vs delivered) | Original code in `production/30s/2026-11-06-english-06/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-06-english-07 (English, upload vs download) | Original code in `production/30s/2026-11-06-english-07/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-07-english-08 (English, latency vs bandwidth) | Original code in `production/30s/2026-11-07-english-08/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-08-english-09 (English, packet loss and jitter) | Original code in `production/30s/2026-11-08-english-09/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-09-english-10 (English, full Wi-Fi bars but no internet) | Original code in `production/30s/2026-11-09-english-10/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-09-english-11 (English, why a text gets through when a call won't) | Original code in `production/30s/2026-11-09-english-11/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-11-english-12 (English, why concrete walls shrink Bluetooth range) + thumbnail | Original code in `production/30s/2026-11-11-english-12/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-13-english-13 (English, how two phones talk with no SIM card) + thumbnail | Original code in `production/30s/2026-11-13-english-13/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-14-english-14 (English, why a hand's width can bring the signal back: multipath dead spots) + thumbnail | Original code in `production/30s/2026-11-14-english-14/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-15-english-15 (English, one channel, many routers: listen-before-talk and backoff) + thumbnail | Original code in `production/30s/2026-11-15-english-15/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-15-english-16 (English, why Bluetooth hops 1,600 times a second) + thumbnail | Original code in `production/30s/2026-11-15-english-16/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-15-english-17 (English, why one message can fill the air: flood control) + thumbnail | Original code in `production/30s/2026-11-15-english-17/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-15-english-18 (English, why a route that worked a minute ago can fail now) + thumbnail | Original code in `production/30s/2026-11-15-english-18/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-17-english-19 (English, why two nearby radios can collide without hearing each other) + thumbnail | Original code in `production/30s/2026-11-17-english-19/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-17-english-20 (English, why your phone skips the nearest tower) + thumbnail | Original code in `production/30s/2026-11-17-english-20/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-18-english-21 (English, why pairing shows the same six digits on both phones) + thumbnail | Original code in `production/30s/2026-11-18-english-21/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-19-english-22 (English, why two short wireless hops can beat one long hop) + thumbnail | Original code in `production/30s/2026-11-19-english-22/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-21-english-23 (English, why your phone keeps changing its Bluetooth address) + thumbnail | Original code in `production/30s/2026-11-21-english-23/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-23-english-24 (English, why a weak signal drains your battery faster) + thumbnail | Original code in `production/30s/2026-11-23-english-24/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-27-english-25 (English, why a radio can send farther by slowing down) + thumbnail | Original code in `production/30s/2026-11-27-english-25/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-29-english-26 (English, why a sideways antenna can make someone harder to hear) + thumbnail | Original code in `production/30s/2026-11-29-english-26/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-11-30-english-27 (English, why tap to pay only works when you almost touch) + thumbnail | Original code in `production/30s/2026-11-30-english-27/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
| Production 30s batch 2026-12-01-english-28 (English, why raising an antenna can bring a signal back) + thumbnail | Original code in `production/30s/2026-12-01-english-28/`; see its `LICENSE-NOTES.md` | Original work / Apache-2.0 voice model |
