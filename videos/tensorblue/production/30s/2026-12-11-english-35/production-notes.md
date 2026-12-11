# 49 — Batch `2026-12-11-english-35` (batch35) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-11-english-35/tensorblue-30s-english35-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english35-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-11-english-35/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (11 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 34 was complete:** pushed as `cd20afc`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-35 duplicate:** no `*english-35*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 11 Dec 2026)
- **Proposed topic:** "How offline notes queue edits and reconcile on reconnection."
- **Rules:** "Check actual delivered history for repeats and replace with a fresh same-genre angle if needed. Keep the approved app format and feedback."
- **Thumbnail:** "Compare two truthful 160px cover candidates and use the stronger as frame zero."
- **Kept:** an immediate hook, visual proof, payoff, a short app CTA; English voiceover and upper-safe-area captions; licensed or original music; purposeful 3D; live Tensorblue branding.

## Topic decision (replaced: the proposal repeats a delivered episode)
- **Offline queue + reconcile is already delivered.** english-12 (`25-production-30s-english12-01.md`, commit `3563f58`, 11 Nov, "why an app keeps working offline"):
  - hook "OFFLINE. STILL WORKING.";
  - "local copy stores changes → queue waits → reconnect syncs → conflicting edits need a rule";
  - a real Automerge 3.5.0 demo of two offline edits merging on reconnect.
- **Declined once already.** A local-cache "keeps working on a weak connection" proposal was declined as a repeat of english-12 in english-28 (`11-production-format.md`).
- **The neighbours are taken too:** episode 02 (optimistic updates, pending → confirmed / rolled back), english-17 (Figma ordering edits), english-20 (WhatsApp store-and-forward until acknowledged) and episode 14 (idempotent retries). Notes apps do not change the mechanism. The format rule applies: "If the proposed topic was covered, choose a genuinely different topic in the same genre using the same story criteria."
- **Replacement (same genre: app development; the same notes-app setting):** *why a shared link shows a gray bubble instead of a preview card.*
  - Apple's Messages builds a rich link preview from Open Graph `<meta>` tags in the page.
  - Its link previews don't run JavaScript, so tags an app adds with JavaScript never reach the preview.
  - **Builder payoff:** put the tags in the HTML your server sends.
- **New to the channel:** no earlier round file mentions Open Graph, `og:` tags, unfurling or link previews (searched all of `context/` for "open graph", "og:", "unfurl", "link preview"; also checked the commit list).

## Branding check (11 Dec, tensorblue.com)
- Homepage HTTP 200, with the same three Next.js stylesheets as in batch 34 (`0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`).
- **Unchanged since the 10 Dec check:** the homepage HTML, all three stylesheets and the logo are byte-identical to the files fetched for batch 34. The palette and token counts recorded in `48-…` therefore still hold:
  - core: `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`;
  - tokens: red-500, green-400, blue-500, cyan-400, amber-400.
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`).
- **Colours used this round:** the core palette, plus:
  - amber-400 `#FFB900`: the `app.js` crate, the highlighted `<script app.js>` line, "TAGS ADDED BY JS", "6 TAGS vs 0" and the sun in our preview image;
  - red-500 `#FB2C36`: "NO CARD?", "NO JAVASCRIPT", "NEVER SEEN", the gray bubble's edge in the hook, "0 og tags" and the ✗ badges;
  - green-400 `#05DF72`: "CARD SHOWS UP", "6 og tags", the server's pulse and the ✓ badges.
- The preview image (`demo/ogimage.mjs`) uses only these colours and their mixes.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** the same page, shared as two links, gives one rich card and one gray bubble (our test's two pages look identical in a browser; only one has its tags in the HTML).
- **Candidate A ("one phone"):**
  - Hook **SAME PAGE.** (white) / **NO CARD?** (red-500).
  - One 3D phone holding a rich card ("Weekend hike: packing list", our landscape image, ✓) above a gray "Notes · notes.example" bubble with a red edge and ✗.
- **Candidate B ("browser vs bubble"):**
  - Hook **LOOKS PERFECT.** / **NO CARD?**.
  - Our Chromium screenshot of page B in a 3D window (✓) and a gray bubble (✗).
- **Comparison:** both were rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-34 … english-31), as a phone feed would show them. It was done twice: first, and again after the final hook framing change (the hook was lifted 42 px; B was byte-identical both times).
- **A wins:**
  - one object, a larger two-word hook;
  - the card-vs-gray-bubble contrast reads at 160 px.
- **Why B lost:** the browser window's list text is illegible at 160 px, the headline is smaller, and "looks perfect" needs the viewer to know what the page should look like.
- **Output:** only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark, and the first spoken words are "Same page, two links".
  - The card's ✓ pulses on "preview card" (2.17 s); the gray bubble and its ✗ wobble on "Why?" (3.15 s).
- **Exported thumbnail:** verified byte-identical to candidate A rendered from the final scene (`cmp`, SHA256 `3300952574d774ca4cfedbe268476b3aed6f373b6bbd2bc51a87bc96e59e6031`).

## The test (`src/demo/preview_test.mjs`; our own code)
**Setup:**
- Node v22.23.5 runs a local HTTP server (127.0.0.1, random port; recorded as `http://test-server`).
- It serves one note ("Weekend hike: packing list", "A shared note with 8 items.", site "Notes") two ways:
  - **page A** (`/a/note`, 815 bytes): 6 `og:` meta tags in the HTML (title, type `article`, url, image `/og.png`, description, site_name), no script;
  - **page B** (`/b/note`, 284 bytes): `<title>Notes</title>`, `<div id="root">` and `<script src="/b/app.js">`. `app.js` adds the same 6 tags, sets the same title and renders the same content in the browser.
- `/og.png` is our 1200 × 630 landscape (no text, as Apple recommends; wider than its 900 px guideline).

**Three steps:**
0. **Raw HTML:** count the `og:` tags, the `<title>` and any script in the bytes as sent.
1. **A preview fetcher:** our plain GET of each page (User-Agent "preview-fetcher (english-35 test)"), then `open-graph-scraper` 6.13.0 parses the HTML as sent: `ogs({ html, onlyGetOpenGraphInfo: true })`, and again with fallbacks on.
   - The library's SSRF protection refuses loopback addresses ("Requests to non-public IP addresses are not allowed"), so it gets the fetched HTML through its documented `html` option instead of the URL.
2. **A browser:** the pre-installed Playwright Chromium 157.0.8103.78 (headless, 390 × 640, device scale 2) loads both pages (`waitUntil: networkidle`), reads the `og:` tags and title from the DOM, and screenshots each page.

**Results** (`demo/out/preview-test.json`; two runs byte-identical):

| | page A (tags in the HTML) | page B (tags added by JS) |
|---|---|---|
| raw HTML: `og:` tags / `<title>` / script | **6** / "Weekend hike: packing list" / none | **0** / "Notes" / `app.js` |
| open-graph-scraper, Open Graph only | **6 fields** (ogTitle "Weekend hike: packing list", ogImage, ogDescription, ogSiteName, ogType, ogUrl) | **0 fields** |
| open-graph-scraper, with fallbacks | the same 6 | only ogTitle "Notes" (from `<title>`), no image |
| Chromium: title / `og:` tags in the DOM / image | "Weekend hike: packing list" / 6 / loaded | "Weekend hike: packing list" / 6 / loaded |
| Chromium screenshots | SHA256 `83cfe4c1…` | **identical** (`83cfe4c1…`) |

**Request log:**
- **The fetcher** requested only `/a/note` and `/b/note`. `app.js` was downloaded 0 times and `og.png` 0 times.
- **The browser** requested `/a/note`, `/b/note`, `/b/app.js` (once) and `/og.png` (twice).

**Checks:**
- **The scene stops if anything changed.** `scene.mjs` reads the JSON and asserts: raw tags 6 / 0, page B has a script, scraper 6 / 0 fields, 6 / 6 tags in the browser DOM, identical screenshots, and the fetcher downloaded `app.js` 0 times.
- **Real screenshots on screen:** the proof windows show `browser-a.png` and `browser-b.png` unedited. "Chromium 157" and "open-graph-scraper 6.13.0" on screen come from the JSON.
- **The screenshots were viewed:** the image, the title and the 8-item list.

## Final script (as spoken; 78 words incl. CTA, 25.42 s of speech before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.57 | Same page, two links. Only one gets a preview card. Why? |
| L2 | 3.82–8.36 | Apple's Messages builds it from tags in the HTML, like OG image. |
| L3 | 8.61–10.69 | But link previews don't run JavaScript. |
| L4 | 10.94–14.94 | This app adds its tags with JavaScript. The preview never sees them. |
| L5 | 15.24–20.54 | Our test: same pixels in a browser. A preview library: six tags here, zero there. |
| L6 | 20.84–24.25 | The fix: put the tags in the HTML your server sends. |
| L7 | 24.45–25.52 | Then the card shows up. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"Preview card" / "NO CARD?", not "no preview".** Apple calls the default gray bubble an inline preview too, so the story is card vs gray bubble.
- **"OG image"** is spoken as letters via an IPA override (/ˌOʤˈi/); the caption shows `og:image`.
- **"Link previews don't run JavaScript"** follows the sentence about Apple's Messages and quotes Apple's technote. We make no claim about how other apps build previews.
- **"A preview library: six tags here, zero there"** reports our scraper run on the HTML as sent. We don't say Messages uses this library.
- **Timing:** proof by 20.54 s and payoff by 25.52 s, inside the 21 s / 27 s marks.

## Source → claim map (read 2026-12-11; quotes verbatim)
Primary sources:
- **Apple Developer, TN3156 "Create rich previews for Messages":** https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages, read through its documentation JSON. Revision history: "2024-04-30 Republished as TN3156"; "2017-09-08 First published as TN2444 'Best Practices for Link Previews in Messages'". The old TN2444 URL redirects there.
- **The Open Graph protocol:** https://ogp.me/
- **open-graph-scraper 6.13.0** (npm, MIT), its README on npm: https://www.npmjs.com/package/open-graph-scraper

| claim | kind | source and what it says |
|---|---|---|
| Same page, two links. Only one gets a preview card. | measured (illustrated) | Our test: pages A and B render pixel-identical in Chromium; only A has its tags in the HTML. The phone and its bubbles are stage props. |
| Apple's Messages builds it from tags in the HTML, like OG image | documented | Apple TN3156: "The Messages app on iOS and macOS by default shows inline previews for links as gray bubbles with the page title, domain, and small icon belonging to the linked web page"; "You can display images and meaningful captions in these link previews by adding Open Graph metadata on your website pages."; "This appearance results from the following meta tags on the webpage:" `og:title`, `og:image`. ogp.me: "you'll place additional <meta> tags in the <head> of your web page." |
| But link previews don't run JavaScript | documented | Apple TN3156, "Ensure your metadata is reachable": "Link previews do not follow meta redirects, nor run JavaScript; metadata must be available directly on the linked page." |
| This app adds its tags with JavaScript. The preview never sees them. | documented + measured | As above. Our test: page B's HTML as sent has 0 `og:` tags; the tags exist only after `app.js` runs (6 in Chromium's DOM). Our fetcher never downloaded `app.js`. |
| Our test: same pixels in a browser | measured | Chromium 157: both pages' screenshots are byte-identical (SHA256 `83cfe4c1…`). |
| A preview library: six tags here, zero there | measured | open-graph-scraper 6.13.0 on the HTML as sent: page A 6 Open Graph fields, page B 0 (with fallbacks only the `<title>` "Notes", no image). README: "You can pass in an HTML string to run ogs on it." |
| The fix: put the tags in the HTML your server sends | documented + measured | Apple TN3156: "metadata must be available directly on the linked page"; "Serve the same metadata to both mobile and desktop versions of the page. Clients shouldn't have to change the User-Agent header to receive useful metadata." Our test: page A (tags in the served HTML) gives 6 fields. |
| Then the card shows up | documented (illustrated) | Apple TN3156: adding Open Graph metadata lets you "display images and meaningful captions in these link previews"; "Use the og:image property to include an image in your link preview." Our image is 1200 px wide ("Images should be at least 900 pixels in width"). The final card is our illustration; we did not run Messages. |

**Illustrative, not claims:**
- **The phone and bubbles** are stage props drawn in code to Apple's description (a rich card with image and title; a gray bubble with title and domain). They do not reproduce Messages' UI, icons or fonts.
- **`notes.example`** is an illustrative domain. The test ran on a local server.
- **The bench:** the server, the printed "HTML as sent" receipt, the `og:` tiles and the `app.js` crate picture the mechanism. The receipt lines are shortened versions of the real test pages.
- **The payoff receipt** keeps `app.js`: the app may still use JavaScript; only the tags move into the served HTML.

**Deliberately not claimed:**
- anything about WhatsApp, Slack, Discord, X or other apps' preview fetchers (WhatsApp's security whitepaper, read for this round, does not describe link previews; its help-centre text was found only on third-party sites, so it was not used);
- that Messages uses open-graph-scraper, or that every preview client behaves like it;
- anything about how Google Search or other crawlers handle JavaScript;
- any speed, size or failure-rate figure.

## Storyboard as built (6 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.70 | **1 Hook — frame zero (candidate A)** | **SAME PAGE. / NO CARD?** One 3D phone: the rich card (✓) above the gray "Notes" bubble (red edge, ✗). The ✓ pulses on "preview" (2.17); the gray bubble and ✗ wobble on "Why?" (3.15). The camera eases round the phone. |
| 3.70–8.49 | **2 Tags in the HTML** | Blue wipe to the bench. The printed "HTML as sent" receipt (page A) rises out of the server, holding the `og:title` and `og:image` tiles. The phone pops in on "Apple's" with a pasted link bubble. The tiles glow on "builds" and "OG"; from "like", copies hop from the receipt into the bubble, which flips into the card on "image" (7.82); ✓. **TAGS IN THE HTML** |
| 8.49–10.82 | **3 No JavaScript** | The amber `app.js` crate drops onto the bench on "But" (8.61). A red ✗ lands on it on "don't" (9.45); it shakes on "JavaScript" (9.90). **NO JAVASCRIPT** |
| 10.82–15.12 | **4 Tags added by JS** | On "adds" (11.43) the two tiles hop off the receipt into the crate and sink. The receipt flips to page B (`<title>Notes`, `<div id="root">`, an amber `<script app.js>`). From "The preview" the camera pushes in to the phone (aim first, then dolly); the card flips into the gray "Notes" bubble on "never" (13.96); ✗ on "them" (14.61). **TAGS ADDED BY JS**, then **NEVER SEEN** |
| 15.12–20.72 | **5 Proof** | Blue wipe. Two 3D Chromium windows show our real screenshots of page A ("tags in the HTML") and page B ("tags added by JS"). An "=" chip pops on "pixels" (16.16). The chip "preview library: open-graph-scraper 6.13.0" rises on "library"; "6 og tags" (green) pops on "six" (18.88), "0 og tags" (red) on "zero" (19.79). **SAME PIXELS**, then **6 TAGS vs 0** |
| 20.72–26.60 | **6 Payoff** | Blue wipe back to the bench (page B, the crate, the gray bubble with ✗). On "put" (21.51) the tiles rise out of the crate into the receipt. The server's edge pulses green and the receipt lifts on "server" / "sends". From "Then" the camera pushes in to the phone while copies of the tiles hop into the bubble; it flips into the card on "shows" (24.93); ✓ on "up" (25.23). **TAGS IN SERVER HTML**, then **CARD SHOWS UP** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Depth:** the bench is a real 3D set. The server and receipt stand at the back left, the phone at the right, and the crate in front. All are boxes with sides and shadows. The cameras move with the story: a side view of the whole bench, then two push-ins to the phone for the verdicts.
- **Physical beats:** tiles hopping from paper to phone, a crate dropping and shaking, tiles diving into the crate, a receipt flipping over, a bubble flipping between card and gray, a server pulsing.
- **Camera fitting:** cameras were fitted with `fitcam.mjs` (principal point x 510) so the props fill x 120–900. The push-ins use an aim-leads-dolly path so the bench pans out sideways before the camera closes in.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch;
- `src/demo/ogimage.mjs`, `src/demo/preview_test.mjs` and `demo/out/`;
- `src/fitcam.mjs`, rewritten for the bench.

**Reused from english-34:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: new heading, seed 20261211, and a 7-scene chord list in G major.

**Packages and licences:**
- **New package: open-graph-scraper 6.13.0** (MIT), from npm, published 29 Oct 2026; pinned in `package.json` and `package-lock.json`. 6.14.0 (5 Dec 2026) was skipped as too new.
  - Its 22 distinct transitive packages (26 lock entries, counting nested versions) are MIT, ISC (`boolbase`) or BSD-2-Clause (`css-select`, `css-what`, `domelementtype`, `domhandler`, `domutils`, `entities`, `nth-check`, `cheerio-select`).
  - Among them are `cheerio` 1.2.0, `undici` 7.30.5, `chardet` 2.2.0 and `iconv-lite` 0.7.3.
- `@napi-rs/canvas` 1.1.0 is pinned as before.
- The browser is the container's pre-installed Playwright Chromium; nothing was installed for it.
- The preview image, phone, bubbles, server, receipt, crate and all props: original drawings in code.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en and, as a second QA pass, small.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

The documentation pages were only read. No paid APIs, Blender, secrets, personal data or other apps' files were used. No external site was fetched by the test; it ran on a local server.

## QA (final exported MP4)
File `…/tensorblue-30s-english35-01.mp4` · SHA256 `51c470933a3d1734efacad22779c2fae3c60e228353a7813d3cf758a1abc403a` · 6,848,640 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, visual tension, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px in a phone grid, twice (above). Hook 2 lines, 4 words. Exported thumbnail 1080 × 1920, byte-identical to candidate A from the final scene (SHA256 `33009525…6031`). MP4 frame 0 vs thumbnail: mean abs difference 1.49 per channel in the stage (y ≥ 480; H.264 only). The caption band differs by design: the video shows the first caption from frame 0, the cover has none. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.63 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing (29.2 s); final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.4 LU, **−3.0 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 13 groups pass: ink x 122–873, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0), every 2nd frame up to the CTA |
| edges / right-side controls | vital items inside x ≈ 100–920, above the bottom UI | The vital colours (red-500 / green-400: badges, counts, verdict edges) were sampled every 0.1 s up to the CTA: x ≤ 909 and y ≤ 1523 everywhere. Below x 100 only during the two push-ins (13.5 s, 24.3 s), when the server's green LED pans out left. The proof counts sit at y ≤ 1511. Out-of-focus slivers of the server and crate show at the bottom-left of the phone close-ups (below y 1525, under the platform UI). |
| narration (ASR on the final file) | intelligible | **base.en:** 78/78 matched, **WER 0 %**, mean start drift 0.12 s. **small.en** (second pass): 76/78 matched, WER 2.6 %; the only differences are "TensorBlue" for "Tensorblue" and "OGImage" for "OG image" (word joins). Max drift 1.6 s (base.en) / 1.54 s (small.en) is "Follow", timestamped from 25.4 s across the music gap. The voice track is digitally silent from 25.6 to 26.95 s, and the CTA starts at 27.0 s. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (two sheets of 30, viewed), `qa/contact-sheet-1fps.png`, `qa/transitions.png` (19 frames decoded from the MP4), and stills of every shot |

**Fixed during the build/QA:**
1. **Accuracy of the hook.** "NO PREVIEW?" was wrong, because Apple calls the gray bubble an inline preview. It became "NO CARD?" and "Only one gets a preview card", and the voice was re-synthesized.
2. **Length.** The first take ran the proof to 22.64 s. The lines were tightened ("six tags here, zero there"), and "Then the card shows up." was added as the payoff beat.
3. **Framing.** The hook phone touched the headline and the bench was small and high. The cameras were refitted with `fitcam.mjs`, the bench moved closer together, and the hook bubbles were enlarged.
4. **Proof layout.** The windows crowded the headline and the library chip covered the window labels. Windows, chip and counts were re-laid out (y 1010 / 1368 / 1462).
5. **Text overflow.** "preview library: …" overflowed its chip (widened), and the counts were cut to one line.
6. **Caption width.** Two long captions were split into two lines.
7. **Payoff close-up.** The crate filled the bottom of the phone close-up. The close-up camera was refitted to the phone top and bubble only.
8. **Push-ins.** The receipt rose under the headline during both push-ins (413 and 792 prop pixels at 13.67 s and 24.47 s). With the aim leading the dolly it pans out left instead (now 0).
9. **Hook bottom edge.** The gray bubble's outline dipped to y 1565. The hook was lifted 42 px (now ≤ 1523; 42 px below the headline), and the two covers were compared again.
10. **Test harness.** The library refused loopback URLs (SSRF protection), so it now parses the fetched HTML via its `html` option. The random port made the JSON differ per run; it is now normalised to `http://test-server`.

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- **Messages itself was not run.** The Messages behaviour comes from Apple's technote. Our measured test is a library and a browser on a local server, which show the same split (tags in the HTML vs only after JavaScript), not Messages' own fetcher.
- **Browser coverage.** The browser result is for Chromium 157 only.
- **Delivery.** There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
