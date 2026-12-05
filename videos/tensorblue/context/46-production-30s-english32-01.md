# 46 — Batch `2026-12-05-english-32` (batch32) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-05-english-32/tensorblue-30s-english32-01.mp4`, thumbnail `…/tensorblue-30s-english32-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-05-english-32/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (5 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 31 was complete:** pushed as `e9e3065`; its MP4 hash matches its notes (`1cd7b496…`); the working tree was clean.
- **No batch-32 duplicate:** no `*english-32*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 5 Dec 2026)
- **Topic:** "How map apps reuse cached tiles as you pan. Use purposeful 3D motion and verify current tensorblue.com branding."
- **Rule:** "Check actual past deliveries in this app branch and use a materially different verified angle if this repeats one."
- **Thumbnail:** "two truthful frame-zero thumbnail candidates and compare at 160px. Choose the clearest one: one strong focal point, immediate visual tension, spare large text. Use that exact opening frame, then hook, visual proof, payoff and short app CTA."
- **Kept:** the established creative format and feedback; English VO and captions only, readable safe placement; original music below narration.

## Topic decision (kept: not a repeat)
I checked every round file (12–45) for tiles, Leaflet, OpenStreetMap, slippy maps and map caching.
- **No episode covers map tiles.** "Leaflet", "OpenStreetMap" and "map tile" appear in no earlier round file.
- **Nearest map episodes, different questions:**
  - **english-16** (`29-…`): how a maps app *reroutes* before a traffic jam (a routing graph with travel-time edge costs).
  - **english-22** (`36-…`): how a map keeps the *blue dot* moving in a tunnel (dead reckoning and map matching).
- **Nearest caching episode:** **round 01** (`12-…`): CDN edge caches, "keep copies close to you" (server-side copies near the user). This round is about the *client* keeping what it already downloaded and fetching only the tiles that newly come into view.
- **So the topic was kept**, with its own angle: the map as an addressed grid of 256 px tiles, and a real count of what a pan downloads. No routing, positioning or CDN visuals were reused.
- **Builder payoff:** *fetch only the new edge; keep the rest.*

## Branding check (5 Dec, tensorblue.com)
- Homepage (HTTP 200, title "AI Development Company for Apps & Software | TensorBlue") and its three Next.js stylesheets were fetched.
- **Core palette present and unchanged:** `#030610` (3 uses in the CSS), `#3B82F6` (25), `#FFFFFF` (54), `#D8E3F5` (1), `#B7C7DF` (2), logo blue `#0A6CFF` (2 in the CSS, 2 in the HTML).
- **Site tokens still defined** (as oklch in the CSS): red-500 (18 uses), green-400 (7 uses, 160 classes), blue-500 (45), cyan-400 (19), amber-400 (8).
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43…`).
- Colours used this round: the core palette, plus green-400 `#05DF72` (kept / 0 downloads / caching on), red-500 `#FB2C36` (caching off), and cyan-400 `#00D3F2` mixed into the map's parks.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** you pan back and the tile you already saw is still there. Both candidates use the same board, the same phone viewport (sized to the test's 390 × 844 px viewport) and the hook **PAN BACK.** (white) / **0 DOWNLOADS?** (green-400).
- **Candidate A ("board"):** the inclined map board with the phone frame one tile to the right of the start, and the kept column dimmed on the left.
- **Candidate B ("held tile"):** the same board, with the kept tile 16389/16380 lifted up to the lens, green-edged, with a green ✓ badge.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-31 … english-28), as a phone feed would show them.
  - **B wins:** one strong focal point (a big crisp tile with a green tick) and immediate tension against "0 DOWNLOADS?".
  - In A, the map texture turns to noise at 160 px and the thin blue frame does not read as a phone.
  - Hook ink spans x 102–895, y 526–702 (two lines). The held tile and its tick span x 223–847, y 837–1417 (green-pixel extent).
  - Only B was exported. The comparison image is not part of the output. A exists only as the `HOOK_VARIANT=A` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark: the held tile.
  - On "pan" (0.18 s) the tile drops back into its slot while the phone frame slides back one tile onto it; the frame lands at 0.76 s and the tile by 0.84 s.
  - The kept column lights up green as it comes back into view: nothing downloaded.
- The exported thumbnail is verified byte-identical to candidate B rendered from the final scene (`cmp`, SHA256 `d6683429…`).

## The test (`src/demo/tile_test.mjs`; real Leaflet 1.9.4 in headless Chromium)
- **What it is:** Leaflet 1.9.4 (npm, BSD-2-Clause, pinned) runs in the pre-installed Chromium 157.0.8103.78 through Playwright 1.63.0. It is not a project dependency.
  - The tiles come from a local HTTP server (127.0.0.1 only) that draws our own procedural city (`src/demo/citymap.mjs`) as standard `{z}/{x}/{y}.png` tiles of 256 × 256 px.
  - The server counts every tile request it actually receives. No external tile server is contacted.
- **Setup:** a phone-sized 390 × 844 CSS px viewport at scale 1, zoom 15, centre 100 px right and 60 px below the top-left corner of tile 16390/16380.
  - That puts the centre near 0.041° N, 0.070° E, an empty stretch of ocean. The city is invented and drawn by us.
  - Fade and zoom animations and inertia are off, and pans use `panBy` without animation, so every step settles before it is counted.
- **Pan path in whole tiles:** one tile right, back left, then twice around the block (2 right, 2 down, 2 left, 2 up, twice). Then a separate jump: 6 tiles right and straight back.
- **Three configurations**, each in a fresh browser context (empty cache):

| config | keepBuffer | tile Cache-Control | pan path: placed / downloaded | jump: placed / downloaded |
|---|---|---|---|---|
| **cached** | 2 (Leaflet's default) | `public, max-age=604800` (7 days) | 30 / **30** | 24 / 12 |
| http_cache_only | 0 | `public, max-age=604800` | 76 / 30 | 24 / 12 |
| **no_cache** ("caching off") | 0 | `no-store` | 76 / **76** | 24 / 24 |

- **Per step, cached:**
  - open 12 tiles (range 16389–16391 × 16378–16381);
  - right +4 (column 16392 only);
  - back left 0;
  - loop 1: 0, 4, 3, 3, 2, 2, 0, 0;
  - loop 2: all 0.
- **Per step, no_cache:**
  - open 12, right 4, back left 4;
  - loop 1: 4, 4, 3, 3, 4, 4, 3, 3;
  - loop 2: the same again.
- **What it shows:**
  - A pan downloads only the tiles that newly enter the view.
  - Tiles already seen are not downloaded again while Leaflet keeps them in the page (keepBuffer).
  - Once they leave the page, the browser's HTTP cache serves them: http_cache_only also gets 30, and the jump back costs 0 downloads instead of 12.
  - With both off, every tile that comes back into view is downloaded again.
- **Resource timing is not used:** `transferSize == 0` counted 0 in every run, because Chromium's memory-cache hits create no entries. The server's request log is the ground truth.
- `scene.mjs` reads `demo/out/tile-test.json` and stops if anything changed. It asserts the zoom, tile size and centre tile; open 12, right 4, back left 0; and the totals 30 and 76.
  - It also asserts that the opening tile range it computes equals the test's range.
  - In the proof shot, the tiles the scene drops at each step are exactly the tiles the real test downloaded at that step, by address (e.g. `16392/16378`).
- **Reproducible:** `node demo/tile_test.mjs demo/out` writes the same counts. Tile drawing is deterministic (seeded hash).

## Final script (as spoken; 80 words incl. CTA, 25.99 s of speech; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.73 | You pan back, and the map is already there. How? |
| L2 | 3.03–6.02 | The map is cut into square tiles, each with an address. |
| L3 | 6.27–8.71 | Pan right, and only the new column downloads. |
| L4 | 8.96–12.41 | Pan back, and nothing downloads. Tiles you've seen stay cached. |
| L5 | 12.71–18.50 | Our test in Leaflet: twice around the block. Caching off, seventy-six downloads. On, thirty. |
| L6 | 18.80–22.05 | OpenStreetMap's rules even require apps to cache tiles. (TTS text "Open Street Map's", so the name is pronounced as three words) |
| L7 | 22.35–23.14 | Building a map? |
| L7B | 23.54–25.65 | Fetch only the new edge. Keep the rest. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- L1 was "You panned back…"; both ASR models heard "pan back", so it moved to the present tense.
- L5 was longer and pushed the speech to about 26.9 s; it was shortened to "Our test in Leaflet: …".
- "Building a map?" is its own line, with a 0.4 s pause after it.
- Proof by 18.50 s and payoff by 25.65 s, inside the 21 s / 27 s marks.

## Source → claim map (read 2026-12-05; quotes verbatim)
Primary sources:
- **OpenStreetMap Foundation, Tile Usage Policy**: https://operations.osmfoundation.org/policies/tiles/
- **Leaflet 1.9.4 API reference**: https://leafletjs.com/reference.html, plus the source `src/layer/tile/GridLayer.js` at tag v1.9.4 and its `LICENSE` (BSD-2-Clause)
- **Google Maps JavaScript API, Map and tile coordinates**: https://developers.google.com/maps/documentation/javascript/coordinates
- **OpenStreetMap Wiki, Slippy map tilenames**: https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames

| claim | kind | source and what it says |
|---|---|---|
| You pan back, and the map is already there | measured | Our test: "back left" = 0 downloads (cached and http_cache_only). |
| The map is cut into square tiles | documented | Google: "The API can't load all the map imagery at once for higher zoom levels. Instead, it breaks up the imagery at each zoom level into a set of map tiles"; "the basic Mercator Google Maps tile is 256 x 256 pixels". Leaflet: GridLayer is a "Generic class for handling a tiled grid of HTML elements, and the base class of all tile layers"; TileLayer is "Used to load and display tile layers on the map". |
| each with an address | documented | Google: "Tile coordinates identify a specific map tile at a particular zoom level"; "You reference each of these map tiles by using tile coordinates". OSM wiki, Slippy map tilenames: "Tiles are 256 × 256 pixel PNG files"; "Each zoom level is a directory, each column is a subdirectory, and each tile in that column is a file"; "Filename (URL) format is /zoom/x/y.png". OSM policy: "Use the correct URL: https://tile.openstreetmap.org/{z}/{x}/{y}.png". On screen: `15 / 16390 / 16380`, labelled "zoom · column · row", is the exact `{z}/{x}/{y}` our test requested. |
| Pan right, and only the new column downloads | documented + measured | Google: "When a map scrolls to a new location or a new zoom level, the API determines which tiles it needs by using pixel coordinates". Measured: "right" downloaded exactly 4 tiles, all in column 16392. |
| Pan back, and nothing downloads. Tiles you've seen stay cached | documented + measured | Leaflet `keepBuffer` (default 2): "When panning the map, keep this many rows and columns of tiles before unloading them." OSM policy: "Cache tiles locally according to HTTP caching headers". Measured: 0 downloads on the way back. |
| Our test in Leaflet: twice around the block. Caching off, seventy-six downloads. On, thirty | measured | The table above: no_cache 76, cached 30, same path. "Caching off" means keepBuffer 0 plus tiles sent with `no-store`; "on" means Leaflet's defaults plus a 7-day `max-age`. |
| OpenStreetMap's rules even require apps to cache tiles | documented | OSM Tile Usage Policy, "You must:" — "Cache tiles locally according to HTTP caching headers (or at least 7 days if your cache cannot read them)." And "You must not: … Send Cache-Control: no-cache , Pragma: no-cache , or similar no-cache headers by default." The policy applies "when using tiles from tile.openstreetmap.org". The slip on screen quotes the first sentence word for word. |
| Building a map? Fetch only the new edge. Keep the rest | our advice from the documented design and the test | Leaflet's tile loading plus keepBuffer, the OSM caching requirement, and our measurement (the payoff step down-right drops only the new L-shaped edge). |

**Illustrative, not claims:**
- the city map: our own procedural drawing, not OpenStreetMap data or style;
- the inclined board, the empty dark slots for tiles not loaded yet, the drop-in animation and edge colours (blue = just downloaded, green = kept);
- the phone frame (drawn to the test's 390 × 844 px viewport scale);
- the payoff move (one tile right and one down), which is drawn from the same tile-range rule as the test but was not a separate measured step;
- the coordinates: tile 16390/16380 at zoom 15 is a real tile address, but the place is open ocean and the city is invented.
- No Leaflet, OpenStreetMap or Google logo is reproduced; names appear as plain text.

**Deliberately not claimed:**
- any speed, load-time, data-cost or battery figure;
- that every map app uses Leaflet or keepBuffer, or the same counts;
- that 76 vs 30 is typical: it depends on the viewport, the path, keepBuffer and cache headers;
- that Google Maps or any particular app caches in this exact way.

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.91 | **1 Hook — frame zero (candidate B)** | The kept tile 16389/16380 held up to the lens with a green ✓, the board and phone frame behind it. **PAN BACK. / 0 DOWNLOADS?** On "pan" the tile drops into its slot and the frame slides back onto it; the kept column glows green. |
| 2.91–6.15 | **2 Square tiles** | The whole board shows one seamless map. On "cut" it splits into tiles with a ripple. Tile 16390/16380 lifts up to the lens and its address card `15 / 16390 / 16380` "zoom · column · row" pops on "address". **SQUARE TILES** |
| 6.15–8.84 | **3 Only 4 new** | The phone frame pans one tile right. Only column 16392's four tiles drop in, with blue edges. **ONLY 4 NEW** |
| 8.84–12.59 | **4 0 downloads** | The frame pans back: nothing drops; the kept column glows green. On "seen" every kept tile gets a green edge. **0 DOWNLOADS** |
| 12.59–18.68 | **5 Proof** | Two counters (red "caching off", green "caching on") and the tag "Leaflet · open-source maps · our test". The frame runs the test's real path, 18 steps. At each completed step the counters show the real running totals, and the tiles the test downloaded drop in. "Off" reaches 76 on "seventy-six"; "on" reaches 30 partway through the first lap and stays there for the second. |
| 18.68–22.23 | **6 Caching required** | A paper slip "OpenStreetMap tile usage policy" with the verbatim rule, highlighted on "require"; a green ✓ lands on "cache". **CACHING REQUIRED** |
| 22.23–26.60 | **7 Payoff** | The frame moves one tile right and one down: only the new L-shaped edge drops in, blue. On "keep" every kept tile turns green. **NEW EDGE ONLY** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion:** an inclined drafting-table board with real perspective; tiles lift and drop along the board's normal; the hook tile flies from the lens into its slot. Each shot has a slow camera orbit of 2–5° for parallax. Cameras were fitted with `fitcam.mjs` so each shot's tiles and phone frame fill x 120–900 above y 1525.

## Provenance and licences
New this round:
- `src/scene.mjs` (with the `HOOK_VARIANT` A/B switch);
- `src/demo/citymap.mjs`, `src/demo/tile_test.mjs`;
- `src/demo/out/tile-test.json`, `src/demo/out/leaflet-open.png`, `src/demo/out/leaflet-right.png` (screenshots of the real Leaflet page);
- dev helpers `src/fitcam.mjs` (camera fitting) and `src/bbox.mjs` (per-time extents).

Reused from english-31:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261205, an 8-scene chord list in E-flat major.

Licences and assets:
- Leaflet 1.9.4 from npm, pinned exactly in `package.json`/`package-lock.json` (BSD-2-Clause, "Copyright (c) 2010-2023, Volodymyr Agafonkin; Copyright (c) 2010-2011, CloudMade").
- Playwright 1.63.0 and its Chromium were pre-installed in the container and are not a project dependency.
- Map: our own procedural drawing (seeded), no OpenStreetMap or other third-party map data or style.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en (revision `3d3d5de…`) and, as a second QA pass, small.en (`d1d751a…`), MIT.
- Music and SFX: original, synthesized by `mix.py`.

The documentation pages were only read. No paid APIs, Blender, secrets, personal data, external tile servers or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english32-01.mp4` · SHA256 `a152349de96d7c9112c5cb01681190b8c000c1e93c1822be7ffb5c4926193c1c` · 9,915,063 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, visual tension, spare large text, chosen at 160 px; the opening pays it off | candidate B chosen over A at 160 px in a phone grid (above). Hook 4 words. Exported thumbnail 1080 × 1920, byte-identical to candidate B from the final scene (SHA256 `d668342912ea814233e023a76fdd6cc89bd66510c9d0fdae11ffb5d7b127d901`). The frame pans back by 0.76 s and the tile is in its slot by 0.84 s. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~2.45 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.0 LU, **−3.3 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 14 groups pass: ink x 134–864, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels, every 2nd frame up to the CTA |
| edges / right-side controls | vital items inside x ≈ 100–920, above the bottom UI | bright-object extents per shot, sampled every 0.2 s: hook 126–885 / y ≤ 1497; tiles 121–897 / ≤ 1513; only-4-new 116–899 / ≤ 1459; 0-downloads 128–879 / ≤ 1456; proof 114–890 / ≤ 1522; policy 138–910 / ≤ 1441; payoff 134–906 / ≤ 1505. Only empty board slots and the floor run past these. |
| narration (ASR on the final file) | intelligible | **base.en:** 76/80 matched, WER 8.9 %, mean start drift 0.09 s. Differences: "pan-write" for "Pan right" (homophone), "76" / "30" (number style), "Open Street Maps" for "OpenStreetMap's", "TensorBlue". Low confidence: "Street" (0.44). **small.en** (second pass): 75/80, WER 6.3 %, and it hears "Pan right". Differences: "76" / "30", "OpenStreet Maps", "TensorBlue". Low confidence: "Maps" (0.12), "Follow" (0.42). No word is missed by both models. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export (audio MD5 `64abf4988e1c3892c34b880d4d06f6d4`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (two sheets of 30, viewed), plus `qa/transitions.png` (22 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Map seams.** The first tiles broke the river and boulevard at tile edges. Canvas paths at global coordinates (~4.2 M px) lose float precision, so tiles now draw in tile-local coordinates. Each tile is also clipped to its own square, so edge blocks no longer paint over neighbours.
2. **Test script:**
   - Leaflet's `tileloadstart` listener was attached after `addTo`, so the first screen was not counted; it now attaches before.
   - The keepBuffer value was templated unsafely; it is now `Number(keep)`.
   - The Chromium version was read after the browser closed; it is now read before.
3. **Narration.** "panned back" was heard as "pan back", so L1 moved to the present tense. L5 was shortened to fit 30 s.
4. **Layout passes:**
   - The first board was far away and small, with chips over the headlines and below y 1650. Cameras were refitted per shot (`fitcam.mjs`).
   - The redundant "+4 tiles" / "0 downloads" chips were dropped; the headlines carry the numbers.
   - The proof counters became the shot's headline.
   - The address card and lifted tile now face the camera.
   - The policy slip was narrowed, and its tick moved inside the safe width.
   - A "How?" glow circle was removed (no rings).
5. **Headline QA.** At 7.13 s the newly dropping column touched "ONLY 4 NEW". The drop height went from 1.3 to 0.25 board units.
6. **Right edge.**
   - The dropping column reached x 939 at 7.3 s; the right-shot camera moved 0.07 right.
   - The policy slip's overshoot reached x 942 at 19.0 s; it now eases in without overshoot, and the camera orbit starts at 0.
7. **Counters.** They first counted a step when it began; now they count completed steps, so each total appears after its tiles land, and "off" reaches 76 on "seventy-six".

**Known limits:**
- I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- The test is one scripted path in one browser with one viewport. Real apps differ in viewport, prefetching, keepBuffer, cache size and headers, so the counts are an example, not a benchmark.
- The test map is our own drawing served locally; it does not use OpenStreetMap's tile servers.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
