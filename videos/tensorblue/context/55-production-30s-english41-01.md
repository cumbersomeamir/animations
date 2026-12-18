# 55 — Batch `2026-12-18-english-41` (batch41) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-18-english-41/tensorblue-30s-english41-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english41-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-18-english-41/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (18 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 40 was complete:** pushed as `1ca815d`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-41 duplicate:** no `*english-41*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 18 Dec 2026)
- **Topic:** "How an app prevents a slow old search response from replacing newer results. Show request IDs and cancellation in purposeful 3D with exact current Tensorblue branding."
- **Rule:** "Guard against repeated topics using the actual episode history. Keep the approved app-specific format and feedback."
- **Thumbnail:** "Compare two truthful thumbnails at 160px and use the best as frame zero. Strong focal point, sparse text, immediate hook, animated proof, payoff and short app CTA."
- **Kept:** English narration and upper safe-area English captions only; original music; exactly 30.000 s vertical 1080×1920 H.264/yuv420p AAC; verify full decode, frames, audio and captions.

## Topic decision (kept: new to the channel)
- **Search:** all of `context/` for race condition, out of order, stale, abort, cancel, debounce, typeahead, autocomplete, request id, sequence number, switchMap and keystroke.
- **Only unrelated hits:**
  - round 01: a CDN's stale copy;
  - feedback-01 (14): idempotency keys ("matched request IDs" for retries);
  - english-09: a stale DNS cache;
  - english-13: Gmail's undo-send "cancel";
  - english-24: the sequence number inside a Snowflake ID;
  - english-26: a stale typing indicator;
  - english-28: stale-while-revalidate.
- **Closest delivered topic:** english-07 (two buyers, one last seat). That is a **server-side** database race fixed with a conditional UPDATE. This episode is about a **client** showing an answer that arrived out of order, fixed in the app with request IDs or cancellation. To keep them apart, the narration never leads with "race condition"; it says "Responses can arrive out of order".
- **Angle (app development):** you type "javascript" and see Java results, because the slow "java" answer arrived after the fast "javascript" one and replaced it. Two fixes: number each request and ignore answers that aren't the latest, or cancel the old request with AbortController.

## Branding check (18 Dec, tensorblue.com): **back up, unchanged**
- **Fetch:** `https://tensorblue.com/` returns HTTP 200; `https://www.tensorblue.com/` returns 308 to it. Title: "AI Development Company for Apps & Software | TensorBlue".
- **Identical to the 14 Dec copy:** the homepage HTML, the three stylesheets (`0a91c3848d592176`, `d62d7f7fb71b1aec`, `f4853a8061db570d`, `?dpl=dpl_8aS2GM6L2R8jP8jXwX8qkEspiJ81`) and `/tensorblue-logo.svg` are byte-identical to what was served on 14 Dec. The logo's SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69` equals the committed `assets/brand/tensorblue-logo.svg`.
- **Palette (unchanged):** core `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`; tokens red-500 `#FB2C36`, green-400 `#05DF72`, amber-400 `#FFB900`.
- **Colours used this round:**
  - **blue-500:** request #2 (chip, block, "LATEST #2"), "#2 BACK FIRST", "FIX 1: REQUEST IDS", "FIX 2: CANCEL IT", the MDN and code card glows, wipes;
  - **amber-400:** request #1 (chip, block, slow-crawl edge), "GOT JAVA?", "#1 IS SLOW", "OUT OF ORDER", the React card glow;
  - **red-500:** the app card's wrong-results edge, "OLD ANSWER WINS", "IGNORED", "ABORTED";
  - **green-400:** the fixed card's edge, the ✓, "IGNORE OLD ANSWERS", "ONLY THE NEWEST", the server's status LEDs.
- **Note for the channel:** the 402 `DEPLOYMENT_DISABLED` outage reported in batches 39–40 is over; the live site matches the copy those rounds used.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** in our test without a guard, the field says "javascript" while the list shows the late "java" answer.
- **Candidate A ("wrong results"):** hook **TYPED JAVASCRIPT** (white) / **GOT JAVA?** (amber). One large app card: field "javascript", results Java tutorial / Java classes / Java streams, an amber "#1" chip, a red edge, and the #1 "java" answer block that just landed beside it.
- **Candidate B ("the race"):** hook **2 REQUESTS** / **OLD ONE WINS?**. The wide diagonal stage: card, two lanes, both blocks and the SERVER rack.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-40, 39, 38, 37): `qa/thumbnail-compare-160.png`.
- **A wins:** one focal object; the field text "javascript" and the Java rows are legible at 160 px, and the mismatch is the hook.
- **Why B lost:** at 160 px the card, blocks and server are small and compete; the block labels can't be read.
- **Output:** only A was exported. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`.
- **The opening pays off the thumbnail:** frame 0 is the thumbnail without the wordmark. The first words are "You searched for JavaScript. So why are these Java results?"; the red edge pulses on "Java". The next shot rebuilds the moment from an empty field.
- **Exported thumbnail:** byte-identical to the final candidate A (`cmp`), SHA256 `8fb8ad2c6fca722fce4fd1051921af28bc230cb6ed66e9ef0b07c52c7dc1bb26`.

## The test (`src/demo/`; our own code, Node built-ins only)
**Setup (`search.mjs`):**
- A local `node:http` server on 127.0.0.1 answers `/search?q=…&id=…` after a delay we set: **java 900 ms, javascript 200 ms**.
- A client sends "java" at 0 ms and "javascript" at 300 ms with global `fetch`, numbering each request (we assume a search that fires after the user pauses typing).
- Three strategies: `naive` (show every answer), `ids` (show only the latest id), `abort` (abort the previous request with `AbortController`).

**Results (`search_test.mjs`, 10 checks, all pass):**

| strategy | client events, in order | screen ends on |
|---|---|---|
| naive | send#1 send#2 arrive#2 show#2 arrive#1 show#1 | field "javascript", results for "java" (wrong) |
| request IDs | send#1 send#2 arrive#2 show#2 arrive#1 **ignore#1** (latest was 2) | "javascript" |
| AbortController | send#1 **abort#1** send#2 **rejected#1 (AbortError)** arrive#2 show#2 | "javascript" |

- **Server side of the abort run:** it saw #1's connection close and never answered it. That is our server; a real server may keep working after the client cancels.
- **Same requests in every run:** java, then javascript.
- **Result file:** `src/demo/out/search-test.json` (order only, no times), deterministic: byte-identical over five runs, SHA256 `2999fb18e45abb8038450cace1025fb3b762b19c6e68da83abfd611ecf9e0c83`.
- **The scene stops if anything changed:** `scene.mjs` reads the JSON at start-up and refuses to render unless the three event orders, the AbortError, the naive screen (javascript / java), the fixed screens, the "latest 2" and the plan's queries and delays all match. The on-screen race runs on the test's order: #1 sent first and slow, #2 sent 300 ms later and back first, #1 landing last.

## Final script (as spoken; 77 words incl. CTA; speech ends at 25.28 s before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.38 | You searched for JavaScript. So why are these Java results? |
| L2 | 3.60–6.32 | Two requests went out: java, then JavaScript. |
| L3 | 6.54–9.41 | The newer one came back first. The older one was slow, |
| L4 | 9.63–12.93 | and landed on top. Responses can arrive out of order. |
| L5 | 13.15–17.22 | Fix one: number each request, and ignore answers that aren't the latest. |
| L6 | 17.44–21.51 | Fix two: cancel the old request. Abort controller stops the fetch. |
| L7 | 21.73–25.28 | Building search? Only the newest request may update the screen. |
| L8 | 27.00–29.62 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"Responses can arrive out of order"** restates React's "network responses may arrive in a different order than you sent them" (shown verbatim on the card). It avoids "race condition" as the lead term to keep the episode distinct from english-07.
- **"Number each request, and ignore answers that aren't the latest"** is the request-ID form of React's documented fix ("add a cleanup function to ignore stale responses" … "all responses except the last requested one will be ignored"). React's own code uses an `ignore` flag per effect; the ID counter is the same idea in plain JavaScript, as in our test.
- **"Abort controller stops the fetch"**: MDN, "Aborts an asynchronous operation before it has completed. This is able to abort fetch requests…", and the fetch promise rejects with an AbortError (MDN AbortSignal and fetch; DOM Standard). It does not claim the server stops working.
- **"Only the newest request may update the screen"** is the shared rule of both fixes, not a quote.
- **Our example:** java / javascript (React's page uses "hell" arriving after "hello"). The delays are our settings, stated in the caption.
- **Fixed after the first TTS runs:** speech ended at 26.41 s, so L4 dropped a spoken "React's docs warn" (the card still shows the quote). ASR then heard "You type JavaScript" as unclear, so L1 became "You searched for JavaScript…" and L2 "Two requests went out…".
- **Timing:** proof by 21.51 s and payoff 21.73–25.28 s, inside the 27 s mark; speech ends 1.72 s before the CTA; the hook line is spoken by 3.38 s.

## Source → claim map (read 2026-12-18; quotes verbatim)
**Primary sources** (all fetched with curl on 18 Dec):
- **React docs, "You Might Not Need an Effect":** https://react.dev/learn/you-might-not-need-an-effect
- **React docs, `useEffect` reference:** https://react.dev/reference/react/useEffect
- **React docs, "Synchronizing with Effects":** https://react.dev/learn/synchronizing-with-effects
- **MDN, AbortController** (last modified Sep 17, 2025): https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- **MDN, AbortController: abort()** (last modified Sep 17, 2025): https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort
- **MDN, AbortSignal** (last modified Sep 1, 2026): https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal
- **MDN, Window: fetch()** (last modified Dec 16, 2025): https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch
- **WHATWG DOM Standard** (Last Updated 15 December 2026), §3 "Aborting ongoing activities": https://dom.spec.whatwg.org/

| claim | kind | source and what it says |
|---|---|---|
| You searched for JavaScript but see Java results | documented + tested | You Might Not Need an Effect: "This will kick off separate fetches, but there is no guarantee about which order the responses will arrive in. For example, the "hell" response may arrive after the "hello" response. Since it will call setResults() last, you will be displaying the wrong search results." Test (naive): field "javascript", results "java". |
| Two requests went out: java, then JavaScript | tested (our example) | Test: send#1 (java) at 0 ms, send#2 (javascript) at 300 ms. |
| The newer one came back first; the older one was slow and landed on top | tested (our delays) | Test (naive): arrive#2 show#2 arrive#1 show#1, with our delays java 900 ms, javascript 200 ms. |
| Responses can arrive out of order | documented | useEffect reference: "This ensures your code doesn't suffer from "race conditions": network responses may arrive in a different order than you sent them." Shown verbatim on the React card. Synchronizing with Effects: "…writing fetch calls in a way that doesn't suffer from bugs like race conditions." |
| Fix one: number each request, ignore answers that aren't the latest | documented + tested | You Might Not Need an Effect: "To fix the race condition, you need to add a cleanup function to ignore stale responses" / "This ensures that when your Effect fetches data, all responses except the last requested one will be ignored." Test (ids): arrive#1 → ignore#1, latest 2; screen javascript. |
| Fix two: cancel the old request; AbortController stops the fetch | documented + tested | MDN AbortController: "The AbortController interface represents a controller object that allows you to abort one or more Web requests as and when desired." / abort(): "Aborts an asynchronous operation before it has completed. This is able to abort fetch requests, consumption of any response bodies, and streams." (on the MDN card). AbortSignal: "When abort() is called, the fetch() promise rejects with a DOMException named AbortError." fetch(): "AbortError DOMException The request was aborted due to a call to the AbortController abort() method." DOM Standard: "AbortController is meant to support these requirements by providing an abort() method that toggles the state of a corresponding AbortSignal object." Test (abort): abort#1, rejected#1 AbortError; screen javascript. |
| Only the newest request may update the screen | rule drawn from the above | Both fixes leave only the last-sent request able to change the results (React: "all responses except the last requested one will be ignored"). |

**Also read (caption only):**
- MDN abort(): with no reason given, the reason is an "AbortError" DOMException.
- DOM Standard: "APIs that rely upon AbortController are encouraged to respond to abort() by rejecting any unsettled promise with the AbortSignal's abort reason."

**Illustrative, not claims:**
- The app card, lanes, blocks, SERVER rack, tags and docs cards are our own designs; the docs cards show the documented sentences and are not screenshots.
- The code card (`if (id !== latestId) return;` / `controller.abort();`) is our simplified sketch of the two fixes, not code from React's docs or any app.
- On screen, travel time is split into out / server / back for legibility; only the order and the two delays come from the test.

**Deliberately not claimed:**
- that cancelling stops work on the server (it depends on the server);
- that any particular app had this bug;
- any latency, speed or benchmark figure (the 900 ms / 200 ms delays are our settings);
- that request IDs or cancellation is always the better choice (both are shown as options).

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.48 | **1 Hook — frame zero (candidate A)** | **TYPED JAVASCRIPT / GOT JAVA?** The app card: field "javascript", Java results, amber #1 chip, the #1 "java" answer beside it; the red edge pulses on "Java". |
| 3.48–6.42 | **2 Two requests** | Blue wipe. Wide diagonal stage (card, two lanes, SERVER). The field types "java"; block #1 "java" slides out on "java" along the back lane; the field types "script"; block #2 "javascript" slides out on "JavaScript" on the front lane. **2 REQUESTS**. |
| 6.42–9.51 | **3 #2 back first, #1 slow** | #2 reaches the server, turns into an answer and is back first on "back": JavaScript results, blue #2 chip, blue edge pulse. #1 is still at the server; its amber edge pulses on "older" as the camera pushes in. **#2 BACK FIRST**, **#1 IS SLOW**. |
| 9.51–13.03 | **4 Old answer wins** | #1's answer drops in on "landed": the card flips to Java results with a red edge. The camera pushes to the card, then pulls back; the React `useEffect` card pops on "Responses" and its amber edge glows on "order". **OLD ANSWER WINS**, **OUT OF ORDER**. |
| 13.03–17.32 | **5 Fix 1: request IDs** | The tape rewinds the broken timeline (red Java list back to JavaScript, #1 crawling back), then replays: "LATEST #2" pops on "number", #1 pulses on "each", its late answer bounces off the card on "answers" (hop, roll, fall) with an "IGNORED" tag; green edge and ✓ on "latest". **FIX 1: REQUEST IDS**, **IGNORE OLD ANSWERS**. |
| 17.32–21.61 | **6 Fix 2: cancel** | Rewind again (wide), the field types "script"; on "cancel" #2 starts and #1 is stamped: it squashes, "ABORTED" pops and it crumbles away; #2 comes home, green ✓; the camera rises and the MDN `AbortController.abort()` card pops on "Abort"; blue edge on "fetch". **FIX 2: CANCEL IT**, **ABORTCONTROLLER**. |
| 21.61–26.60 | **7 Payoff** | Blue wipe. The card with JavaScript results and "LATEST #2" (pulses on "newest"); the code card pops below on "Only", blue edge on "update"; green edge and ✓ on "screen". **BUILDING SEARCH?**, **ONLY THE NEWEST**. |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Physical beats:** request blocks that pop out of the app and slide along 3D lanes; a server that turns requests into answers; an answer that drops onto the card and flips its results; a tape rewind and replay for each fix; a late answer that bounces off; a cancelled block that is stamped, squashes and crumbles.
- **Camera fitting:** cameras fitted with `fitcam.mjs` (principal point x 510) to `KEYS` points exported by the scene; shots 2–6 are one continuous set with orbit and push moves.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/search.mjs`, `src/demo/search_test.mjs` and `src/demo/out/search-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch, exported `KEYS` and the `stratAt` rewind rule;
- `src/fitcam.mjs`: new shot list and viewing directions.

**Reused from english-40:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: seed 20261218, and an 8-scene chord list in C major (Am7, Fmaj7, Dm7, Em7, Fmaj9, Gsus4, Cadd9, C).

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins. `@napi-rs/canvas` 1.1.0 is pinned as before.
- **Our own code:** the search server, client and strategies are written for this demonstration.
- **Drawings:** card, lanes, blocks, server, tags and docs/code cards are original drawings in code.
- **Fonts:** Inter / Inter Display, JetBrains Mono (SIL OFL 1.1). The code card draws one glyph per cell so JetBrains Mono's ligatures don't merge `!==`.
- **Voice:** Kokoro-82M (Apache-2.0), the approved blend.
- **ASR:** faster-whisper with Systran's official conversions of Whisper base.en and small.en (MIT).
- **Music and SFX:** original, synthesized by `mix.py`.

**Not used:** no paid APIs, Blender, secrets, personal data or other apps' files. The docs pages were only read. The test talks only to its own server on 127.0.0.1.

## QA (final exported MP4)
File `…/tensorblue-30s-english41-01.mp4` · SHA256 `2d40e7c462b93111a46d82b2712077627dbc34944c8ab179c49f2ab43b7dc45e` · 6,153,896 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one striking focal point, sparse text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px. Hook 2 lines, 4 words. Thumbnail 1080 × 1920, byte-identical to a fresh render of candidate A (SHA256 `8fb8ad2c…bb26`). MP4 frame 0 vs thumbnail: mean abs difference 1.50 per channel in the stage (y ≥ 480; H.264 only). The top differs by design (3.50): the cover shows the wordmark, the video does not. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.44 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render 900 frames; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.5 LU, **−3.1 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 14 groups pass: ink x 124–872, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0) |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | vital colours sampled every 0.1 s, 0–26.5 s (`qa/color-extent.json`): red-500 x ≤ 705, y ≤ 1505 (the hook card's edge); amber-400 x ≤ 870, y ≤ 1533 (the React card's glow at 12.8 s; its text ends near y 1455); green-400 y ≤ 1370 but x up to 1079 (worst 9.7 s): these are only the SERVER rack's decorative status LEDs at the right edge in the card close-ups. A check run with the LEDs temporarily recoloured (file restored byte-identical) puts every other green item (edges, ✓, tags) inside x ≤ 600, y ≤ 1370. |
| narration (ASR on the final file) | intelligible | **small.en:** identical to the script apart from punctuation and number style ("Fix one", "Abort controller" as said); WER 0.0 % (77/77); start drift mean 0.07 s, max 0.62 s. **base.en:** the same words plus one inserted duplicate "screen." in the silence after L7 at confidence 0.04 (a decoder artefact); WER 1.3 % (1/77); drift mean 0.11 s, max 0.51 s. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s from the MP4 (`qa/contact-sheet-1fps.png` plus a sheet at the half-second offsets, viewed), `qa/transitions.png` (22 frames decoded from the MP4, viewed), and still sheets of every wipe, push, both rewinds and the CTA |

**Fixed during the build/QA:**
1. **Speech overran** (ended at 26.41 s): L4 lost the spoken "React's docs warn"; L1 and L2 reworded after ASR; speech now ends at 25.28 s.
2. **The wide race was tiny:** shorter lanes (1.95 → 1.46), the server moved in, bigger blocks, and a diagonal camera direction for the wide shots.
3. **The card turned green during the abort rewind:** the green edge now waits for "cancel".
4. **The fix shots opened on their result:** the first frames of each fix shot showed "IGNORED" (or #1 already gone) before the narration explained it. While the tape rewinds, the scene now replays the broken timeline (red Java list, #1 crawling back) and applies the fix only from the replay (`stratAt`).
5. **Out-of-order keyframes in the abort shot** (rewind end after hold start) caused a small jump; the rewind now ends exactly where the "cancel" replay begins. The largest per-frame step left is the intentional fast rewind.
6. **`!==` rendered as a ligature** on the code card; each character is now drawn in its own monospace cell.
7. **Payoff card small:** a taller fit box (y 740–1190) and the code card moved to y 1352.
8. **Docs-card glow near the bottom limit:** React and MDN cards moved up ~20 px (amber glow 1554 → 1533).

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **A local demo, not a measurement.** The 900 ms / 200 ms delays are our settings on a local server; no real search service, network or device was measured.
- **Server-side cancellation is not shown as general:** our server noticed the closed connection; real servers may keep working.
- **Short gaps without a headline** at each hand-over (about 0.3–0.5 s) plus 3.2–3.7 s (wipe), 6.1–7.2 s and 21.3–21.9 s (payoff wipe). The caption carries the line.
- **No real device check.**
- **Delivery.** The MP4 and thumbnail are delivered as chat attachments and on the branch.
