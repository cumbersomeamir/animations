# Source — Tensorblue 30s english-39 · episode 01 (NOBODY MOVED IT. 1 HOUR EARLY?: how a calendar app expands a recurring event across time zones and daylight saving)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (unchanged from english-38). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/tzrule.mjs` | Our minimal weekly-recurrence expander, Node built-ins only (time zone data comes from Node's ICU through `Intl.DateTimeFormat`). **Stored event:** a start in a named IANA zone (`TZID=America/New_York:20270308T090000`) plus a rule (`FREQ=WEEKLY` with `COUNT` or `UNTIL`). **Expand:** step the *local* date by 7 days, keep the local wall-clock time, then turn each local time into UTC with that zone's offset on that date. **Gaps and overlaps** follow RFC 5545 §3.3.5 / §3.3.10: a repeated local time takes its first occurrence; a skipped local time uses the offset from before the gap. **Shortcut for comparison:** store the first instance's UTC time and add 7 × 24 h. Educational demo only; not a full RFC 5545 implementation and not meant for reuse in a product. |
| `demo/tz_test.mjs` | The test. Checks the expander against RFC 5545's own examples (the repeated 1:30 AM on 2007-11-04 → 05:30Z; the skipped 2:30 AM on 2007-03-11 → 07:30Z, 3:30 AM EDT; the "weekly until December 24, 1997" list: 17 instances, all 9:00 AM, 8 in EDT then 9 in EST). Then expands the episode's rule (Mondays 9 AM New York from 2027-03-08, `COUNT=4`), finds both March 2027 clock changes to the minute (New York 2027-03-14T07:00Z, London 2027-03-28T01:00Z) and asserts every number the video uses. Writes `demo/out/tz-test.json` (deterministic; a rerun is checked byte for byte). |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. Times are spelled for the voice ("nine a.m.", "March fourteenth"); captions show "9 a.m.", "March 14". |
| `scene.mjs` | The stage. **Props:** the tilted week board (header tiles, one tile per Monday for New York and for London, all texts drawn from the test's own results), the per-date offset chips, the two clock-change strips, the "stored UTC 14:00" chips, the stored-event card (our own design), tick and cross chips and the Google Calendar API docs card. **Truth checks:** re-expands the rule and stops unless the dates, the New York times, the London times (2, 1, 1, 2 PM), the offsets, the clock-change instants and the fixed-UTC shortcut (9, 10, 10, 10 AM) all match `demo/out/tz-test.json`. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen close-up: London's "1 PM" tile under "2 PM" with a "−1 h" chip) or `B` (the rejected full board, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time (never during a wipe), captions at y 280–460, blue wipes, CTA, SFX list, thumbnail. Exports `KEYS` (the points each shot must frame) for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so the `KEYS` points from `scene.mjs` fill the target box; an optional JSON argument overrides viewing directions. The results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261215, 9 chords, D major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `toy3d.mjs`, `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in english-38, unchanged |

## Rebuild
```bash
npm ci
```
```bash
node demo/tz_test.mjs
```
```bash
python3.12 -m venv venv && . venv/bin/activate
```
```bash
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
```
```bash
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
```
```bash
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
```
```bash
node qa.mjs ../qa/pixel-qa.json
```
```bash
node color-extent.mjs 0:26.5:0.1 --summary
```
```bash
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
```
```bash
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english39-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english39-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english39-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english39-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

Run `qa.mjs` and `color-extent.mjs` one at a time: together they can run out of memory.

The time zone results depend on the tz data inside Node's ICU. This build used Node v22.23.5 (ICU 78.3, tzdata 2026e); `scene.mjs` refuses to render if a different engine gives different instants. `demo/out/` holds the committed test result. The test makes no network requests.
