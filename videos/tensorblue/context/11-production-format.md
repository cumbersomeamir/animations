# 11 — Tensorblue production format (recurring rules for every round)

Durable context for future rounds and any later automation. **No automation exists; do not create one unless the user asks.**
**Latest user feedback overrides older style details.** The current default is **Blue Receipt Theatre** (from the 2026-11-02 feedback round). It supersedes the batch-02 "software cutaway" and the round-01 crosshatch notebook (both kept below as history only).

## Story, pacing and presentation rules (approved 2026-11-11 from the Published apps "Satisfied?" column — these override older storyboard/caption details below)
**Theory of Marketing — every episode follows:** thumbnail → hook → optional super hook → build-up + proof → payoff → CTA.
- **Hook** answers "why should I care?" **Build-up** sustains one specific, real unanswered question. **Proof** makes the answer credible. **Payoff** gives useful knowledge. **CTA** gives a relevant next step.
- Suspense comes only from a real unanswered question, never from false claims. Do not repeat the answer in every scene or pad with generic statements.

**Pacing (adapt naturally, always exactly 30.000 s):**
- 0–3 s: an immediate striking image plus the hook.
- 3–5 s: optional escalation (super hook).
- 5–21 s: visual explanation and proof, with scene changes.
- 21–27 s: resolve the question with a concrete takeaway.
- 27–30 s: a concise, app-relevant CTA.

**Thumbnail:** a separate, attractive vertical thumbnail (1080×1920 PNG) tied to the hook, with 2–4 large words. Deliver it with the MP4.

**Frame zero (approved 2026-11-15):**
- No logo intro, fade from black or empty setup.
- Frame 0 is a beautifully composed, surprising subject, readable on a phone, with at most 2–5 truthful curiosity words fully on screen.
- It should work as the thumbnail. Click-worthy, never misleading.
- Hook audio starts immediately, promises a specific useful answer, and the episode delivers it.

**One visual idea at a time:**
- No paragraph cards. On-screen labels are large and brief; the voice explains the detail.
- Never show the caption, diagram labels and an explanatory paragraph competing at the same time.
- Reveal diagrams sequentially. Use deliberate depth, lighting and transitions, and meaningful motion that explains the topic. No decorative or distracting lines.

**Captions:** readable inside **x 100–900, y 230–1500**, clear of platform overlays. House setting from english-12 on: band ink y 340–520, centred at x 500, max line width 760 px.

**Facts:**
- Verify claims from primary or reliable sources before the final script.
- Distinguish measured facts, estimates and illustrative assumptions.
- Sources go in the project notes, not on screen as clutter.
- Never invent prices, returns, news, app functionality or scientific certainty.
- No boilerplate warning or disclaimer narration: omit risky procedures instead. Essential legal qualifications stay concise and accurate.
- If a fresh-news claim can't be verified, pick another verified story; never present rumour as news.

**Topics:** review this app's previous episodes. If the proposed topic was covered, choose a genuinely different topic in the same genre using the same story criteria.

**Isolation:**
- Use only this app's conversation, account, repo and branch.
- Never borrow another app's visuals, voice, CTA or assets, and never overwrite earlier outputs.
- Educational episodes are separate from any unrelated short-film requests.

**Delivery and QA honesty:**
- Only completed MP4s go to the user's video-review folder, when one exists. Source, citations, prompts and QA stay outside it.
- Render, full-decode, check duration and codecs, inspect transitions and frames, and check caption sync, clipping and missing assets.
- Never claim a watched or listened check that was not performed. Where listening isn't possible, say verification was ASR plus metering.
- Attach the finished MP4 **and** the thumbnail.

**Tensorblue-specific (2026-11-11):**
- Useful app-development / clever app-engineering stories; no dry paper or repository diagrams.
- Motion needs real 3D depth and fun: tactile miniature 3D objects, parallax, physical layers, purposeful camera changes and cause/effect, not flat node charts.
- Use the exact current tensorblue.com colours and logo.
- Ground stories in a documented real example or a clearly generic engineering model; never imply unverified Tensorblue app features.

## Channel genre (locked)
Practical system design · useful new GitHub tools · research explained through something viewers can actually understand. Not academic research diagrams, not generic AI news. See `00-channel.md` for scope and claim rules.

## Default style: "Blue Receipt Theatre" (custom style recipe — a rendering library is not the style)
**Recipe:** premium kinetic typography **+** tactile minimal UI cards **+** a simple isometric stage — joined by purposeful wipes, staged as clear before/after.

| ingredient | rules |
|---|---|
| **Kinetic typography** | Inter Display ExtraBold, large (80–136 px) and simple; words rise out of a mask line on the beat they are spoken; one key word in electric blue `#3B82F6`, the rest white. Max ~3 words per kinetic line. Lives in the stage area, never in the caption band. |
| **Tactile minimal UI cards** | Pale cards (`#D8E3F5`, or white `#FFFFFF` for paper) with dark readable text (`#030610`), generous corner radius, a darker base edge and a soft contact shadow so they feel like physical objects. One recognisable UI per story (e.g. one checkout). |
| **Simple isometric stage** | One flat slab (navy) and at most one physical machine (pale faces `#D8E3F5`/`#B7C7DF`/blue-gray mix) with a meaningful part (e.g. a duplicate-check slot). Label text skewed onto the face; no wiring diagrams. |
| **Story objects** | A single **blue token** = the active thing (in round feedback-01: one purchase; its white notch bars ARE the key, so "same key" is visible as the same bars without reading code). A **white receipt** = the result. Repeat the same token to show "same"; change the bars to show "different". |
| **Transitions** | ≥ 5 purposeful scene changes per 30 s, using solid electric-blue wipe bands (L→R, R→L, bottom→top) or object hand-offs. A new scene must change the staging, not just move a camera over one diagram. |
| **Staging** | Spacious composition, one idea per scene, clear before/after (e.g. two receipts = the fear → one receipt = the fix). |

**Never:** moving-line networks, drifting particles, decorative rings, wandering connector lines, persistent fine-grid motion, camera bobbing over a static page, mascots/random characters, brown/orange/cream-dominant looks, research-paper diagram slides, contact-sheet-as-video.

### Feedback log (append-only)
- **2026-11-03 round 02:** "Current style is fine." Keep the Blue Receipt Theatre grammar, official palette/logo, accepted caption treatment, voice, pacing and the accepted CTA ("Follow Tensorblue for software explained simply."). Use simpler content and readable everyday examples (e.g. one photo, one logo), not abstract moving-line research diagrams. Captions may also use the tighter accepted band y 350–470. Update context only with requested corrections plus the episode record.

- **2026-11-03 Hindi batch 03:** latest correction — narration and captions in natural **Hindi (Devanagari)** for this batch. Done with the same model's Hindi pipeline (Kokoro-82M `lang_code='h'`, official voices `hf_alpha`×0.7 + `hm_omega`×0.3, speed ~1.12), never the English voices; Devanagari set in **Mukta** (OFL) with zero letter-spacing; Hindi ASR with faster-whisper `medium`, `language='hi'`, sentence by sentence. Brand wordmark "Tensorblue" stays Latin; CTA spoken/captioned as "टेंसरब्लू फ़ॉलो करें, सॉफ़्टवेयर आसान भाषा में।" (TTS spelling "टेन्सर ब्लू"). Details: `16-production-30s-hindi03-01.md`.

- **2026-11-04 Hindi batch 04:** keep the satisfied design exactly; the renderer is the original Node + `@napi-rs/canvas` code (`brt.mjs` + per-episode `scene.mjs`) — **not Three.js**; the *style* is the Blue Receipt Theatre recipe. Re-fetch tensorblue.com colours each round (unchanged on 2026-11-04). Hindi wording rule: prefer native "चाबी" over the loanword "की" (espeak-hi makes "की" = postposition /ki/). Listening is not supported in the build container: record ASR-only verification. Details: `17-production-30s-hindi04-01.md`.

- **2026-11-05 feedback-05:** keep the satisfied design and Hindi setup; treat the user's performance snapshot as a controlled topic/opening test, not causal evidence or a reason to change style. Open on the working result inside 1–2 s. Real demos must use invented documents only and run the actual tool (here OCRmyPDF + Tesseract on a fictional slip). Hindi TTS: spell acronyms with spaces in `tts` ("ओ सी आर", "पी डी एफ़") — espeak-hi glides unspaced acronyms. Check every "how it works" claim against the tool's actual output (the OCR text layer is *beneath* the image, not on top). Publishing caption = the final transcript verbatim + sources + Tensorblue CTA only. Details: `18-production-30s-feedback05-01.md`.

- **2026-11-06 english-06:** language override back to **English** narration + captions for this batch (Kokoro `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98; Hindi audio never reused). "Approved voice character" = Tensorblue's own voice; other apps named in a brief are not read. Same satisfied design. For tool demos, decode/verify the final MP4's own frames, not just the test images (QR: segno + zbar + OpenCV). English ASR: run `asr.py` on the narration span only (`clip_timestamps`), because Whisper hallucinates on the music-only tail. Details: `19-production-30s-english06-01.md`.

- **2026-11-06 english-07:** the suggested topic (Pay twice / idempotency key + retry) duplicated episode 14, so a fresh same-genre topic was chosen per the brief: two buyers, one last seat (race condition, fixed by a one-step conditional UPDATE). Always check `1N-production-*.md` topics before accepting a suggested subject. Same satisfied design, English voice and CTA; real demo with the actual tool (SQLite) driving the on-screen numbers. Details: `20-production-30s-english07-01.md`.

- **2026-11-07 english-08:** "software mystery" framing (why a deleted photo is still on another device). Same satisfied design, English voice and CTA. First second must be visibly intriguing (here: deleted on the phone, still on the laptop by 0.9 s). Fictional systems are fine when backed by a real-tool run (real folders + rsync) whose states drive the on-screen result; say "often" where retention varies by service. Kit note: `rr()` begins a new path, so fill compound shapes separately. Details: `21-production-30s-english08-01.md`.

- **2026-11-08 english-09:** "engineering mystery" framing (works for your friend, fails for you: stale DNS cache). Same satisfied design, English voice and CTA. Real demo on localhost (dnslib + dnsmasq + dig) with reserved names/addresses (.example, RFC 5737). Include one practical tip from the primary source when it fits (RFC 1034: lower the TTL before a move). English pronunciation: check compound terms (misaki read "time-to-live" with the verb "live"). Captions: each phrase once, no repeated words across groups. Details: `22-production-30s-english09-01.md`.

- **2026-11-09 english-10:** private browsing vs being seen online. Same satisfied design, English voice and CTA. Real demo in the pre-installed Chromium via Playwright (use `channel: 'chromium'`: the headless-shell build writes no History file). Draw browser UI ourselves (no real product chrome). When a primary source is a single vendor, keep narration non-universal ("mainly", "can") and say which browser the demo ran. Before each new episode, confirm all accepted earlier jobs are committed/pushed; never invent analytics. Details: `23-production-30s-english10-01.md`.

- **2026-11-09 english-11:** sent photos losing tiny text (lossy re-save vs original file). Same satisfied design, English voice and CTA. Naming a real app: say only what its help pages state, as a quoted card with the URL; never reproduce its UI or logo. Image comparisons must be fair: same crop, same enlargement filter; judge readability by eye as well as OCR, and word the result to match what a viewer sees ("a guess", not "gone"). After rewording a line, recheck caption cues keyed to repeated words (`VW(..., n)`). Details: `24-production-30s-english11-01.md`.

- **2026-11-11 rules (Published apps, "Satisfied?" column):** Theory of Marketing story structure, the new pacing, a separate thumbnail, one visual idea at a time, captions inside x 100–900 / y 230–1500, fact discipline, no boilerplate disclaimers, honest QA, MP4 + thumbnail delivery, and real 3D depth for Tensorblue motion. Full text: "Story, pacing and presentation rules" at the top of this file. First applied in english-12: `25-production-30s-english12-01.md`.

- **2026-11-13 english-13 (Published apps, "Satisfied?" column; latest approved feedback retained):** topic "how an app can undo a mistake after the screen has changed". Same rules and Tensorblue 3D feedback (useful app engineering, real 3D depth and fun, exact palette/logo, no distracting lines). Built as a tactile "time-machine" bench:
  - each change lands as a physical entry tile on a HISTORY machine;
  - undo lifts the newest tile, flips it to its reversed side and runs it back into the phone;
  - the stack has a limit (Office's documented default of 100; the oldest drops off);
  - an email leaves through an OUT door after Gmail's 5–30 s Undo Send window.
  Naming real products: state only what their own docs say (Apple UndoManager, Microsoft Support, Gmail Help) and never imitate their UI. Unknown words for misaki (e.g. "Gmail's") get a phoneme override. Notes: `26-production-30s-english13-01.md`.

- **2026-11-14 english-14 (latest approved feedback retained):** the suggested topic ("why pressing Pay twice should not charge you twice", idempotency keys) duplicated episode 14 (`14-production-30s-feedback-01.md`), as it already had in english-07. Per the brief, a fresh topic in the same genre was chosen: how a long feed scrolls 10,000 posts with a few recycled rows (Android RecyclerView / Compose lazy lists / iOS cell reuse).
  - Tactile 3D: a phone with a 12-row feed; each row leaving the top flies round the side, spins and returns at the bottom with its next post (14 cards in all).
  - A 10,000-row tower is the plain list.
  - Real proof measured in Chromium (row counts only; timings are machine-specific and not narrated).
  - The idempotency / pay-twice subject must not be proposed again without a genuinely new angle.
  - Notes: `27-production-30s-english14-01.md`.

- **2026-11-15 english-15 (latest approved feedback retained) — NEW STANDING RULE: frame zero is critical.**
  - No logo intro, fade from black or empty setup.
  - Frame 0 must be a beautifully composed, surprising subject, readable on a phone, plus at most 2–5 truthful curiosity words already fully on screen (no animate-in).
  - The first image should work as the thumbnail. Click-worthy never means misleading.
  - Hook audio starts immediately (narration lead 0.1 s, a sound on frame 0), promises a specific useful answer, and the episode delivers it.
  - Applied here: a phone glowing "Saved ✓" at 1% in a blacked-out room with **WAS IT REALLY SAVED?**. The thumbnail is frame 0 plus the wordmark.
  - Topic: write-ahead logs and durability ("your app says saved but the power just went out"), new to the channel. Tactile 3D: a LOG notebook of receipt slips (stamped COMMIT once on disk), a MAIN FILE cabinet updated later, crash → replay, a FULL/FAST sync switch.
  - Real proof: a SQLite app-crash test (honestly an app crash, not a power cut).
  - Notes: `28-production-30s-english15-01.md`.

- **2026-11-15 english-16 (batch16; latest approved feedback retained):** topic "how a maps app reroutes before you reach the traffic jam", new to the channel.
  - Frame zero: a miniature 3D city with **YOUR ROUTE JUST CHANGED.**, a red jam on the old (blue) route and the new cyan detour; it doubles as the thumbnail.
  - Mechanism: streets as a graph with minute costs → live traffic raises one cost → a shortest-time search from the car, lit in the real settle order → the detour.
  - Proof: a real Dijkstra run on a made-up city (9 → old 14 vs detour 10).
  - Attribution: Google is cited only for what its own blog says (fastest routes from current traffic, automatic rerouting, predicted traffic); no claim about its secret algorithm.
  - **Colour rule clarified:** semantic colours are allowed when tensorblue.com's own stylesheet uses them. The site's Tailwind tokens red-500 `#FB2C36`, cyan-400 `#00D3F2` and green-400 `#05DF72` (checked 2026-11-15) are site colours; colours the site does not use stay out.
  - Notes: `29-production-30s-english16-01.md`.

- **2026-11-15 english-17 (batch17; latest approved feedback retained):** topic "how Figma lets two people move the same shape without destroying the file".
  - New to the channel. english-12 covered offline CRDT sync and episode 02 one user's optimistic like; this one covers two people at once through one central server.
  - Frame zero: one blue shape on a 3D canvas, tugged both ways by Ana's (cyan) and Ben's (green) cursors, with **TWO HANDS. ONE FILE.**; it doubles as the thumbnail.
  - Mechanism, from Figma's own 2019 engineering post:
    - your edit shows instantly;
    - edits go to the server, which orders them;
    - the same property ends with the last value the server gets, on every copy;
    - different properties both survive;
    - "not a true CRDT".
  - Proof: our event simulation of those rules (not Figma's code).
  - Each person's own screen is a translucent copy shown only where it differs from the file; edit cards dock in the server in arrival order.
  - Sources stay off screen (a "FIGMA BLOG, 2019" tag was removed in QA).
  - Colours: amber-400 `#FFB900` (defined and used on tensorblue.com) joins the allowed site tokens; it is the recolour, distinct from both cursor colours.
  - Notes: `30-production-30s-english17-01.md`.

- **2026-11-15 english-18 (batch18; latest approved feedback retained):** topic "how Shazam recognizes a song in a noisy café", new to the channel.
  - Frame zero: a café table (black coffee, a phone at "0:10") under a floating dark-glass "sound shard" whose spectrogram stands up as glowing 3D terrain, with **TEN SECONDS. ONE SONG.**; it doubles as the thumbnail.
  - Mechanism, from Shazam's own 2003 paper (Wang, ISMIR 2003):
    - spectrogram peaks become a star map (the paper's own "constellation" image);
    - peak pairs become hashes (two frequencies + gap);
    - lookups give random hits, but the right recording's hits share one time offset;
    - the sample's stars line up on the song like the paper's transparency on a strip chart.
  - Proof: our own implementation on made-up songs and café noise at 0 dB SNR (21 aligned hits vs 4). A hummed version finds no match.
  - Humming vs fingerprinting is kept accurate: the paper says the method is version-specific; the melody-based method is attributed to Google's hum-to-search post, not to Shazam.
  - Two worlds (café → database) are joined by a purposeful wipe. Peaks are drawn as small beads on dark glass so they read as stars, not bristles.
  - Notes: `31-production-30s-english18-01.md`.

- **2026-11-17 english-19 (batch19; latest approved feedback retained):** the proposed topic (a database surviving a power cut: WAL, commit, replay) duplicated english-15, so a different same-genre topic was chosen. That follows the brief's own rule.
  - Topic: why a video turns blurry for a moment instead of freezing (adaptive bitrate streaming), new to the channel.
  - Frame zero: a phone playing a visibly blurry "SD" film beside a glass buffer tower of chunk tiles, with **BLURRY, NOT FROZEN.**; it doubles as the thumbnail.
  - Mechanism:
    - chunks stored in several qualities (RFC 8216 HLS);
    - the next chunk chosen from buffer level (Stanford/Netflix SIGCOMM 2014, BBA-0);
    - a weak signal drains the buffer and the player picks smaller chunks.
  - Proof: our stdlib simulation on a made-up network: always-HD froze 11.6 s, adaptive 0 s. The notes also report the rate-map settings that froze 2.6 s or never reached HD.
  - Tiles carry quality as colour, sharpness and size; height stays 4 s of buffer. The tower's back wall shows the rate-map bands. A red-500 counter shows frozen time live.
  - Notes: `32-production-30s-english19-01.md`.

- **2026-11-18 account move + NEW FEEDBACK (Published apps "Satisfied?", Tensorblue only): "No, content is shit, make it about app development or something cool that some app did in the past, motion graphics lack 3d depth and are not fun at all."** The app moved to a new account (app-isolated continuation, same repo and branch; see `35-continuation-2026-11-18.md`). Standing response from english-20 on:
  - **Content:** a documented thing a real app did (cited only from its own help, policy or engineering pages), or a practical app-development insight, ending with a payoff an app builder can use. No dry repository or paper diagrams.
  - **3D depth (`toy3d.mjs`, new):**
    - every story object is a thick extruded toy with lit side walls and a glossy, textured front;
    - distance fog and a horizon fade;
    - stops laid out in a **zigzag into depth** so the vertical frame is filled from near to far;
    - big foreground objects framing shots, and the camera travelling through space;
    - no large empty dark areas.
  - **Fun:** hops with squash-and-stretch; things fall, bounce, pop, scramble and wake up; confirmations fly back as tokens; playful hop/fall/pop SFX. Physical comedy must still explain the mechanism.
  - **Texture seam:** two clipped texture triangles leave a faint diagonal line, so the first triangle paints the whole face.
  - english-20 (batch20): how WhatsApp's ticks map a store-and-forward journey. Frame zero **ONE TICK. / WHERE IS IT?**; proof from a real UDP model, send-once 3/20 vs store-and-forward 20/20. Notes: `33-production-30s-english20-01.md`.
  - english-21 (batch21): why a progress bar races to 99 % and then waits.
    - Frame zero: **WHY STUCK?** over a 3D scoreboard bar at 99 %.
    - The world is a parcel pipeline on a conveyor into depth: hopper → glowing VERIFY gate → UNPACK burst → INSTALL into a phone.
    - Proof is a real four-stage update run: the bytes-only bar hit 99 % at 3.0 s and was stuck for 1.8 s, while the staged bar stayed within 6 points of elapsed time.
    - Microsoft's own design guide is quoted ("particularly uninformative and annoying").
    - Layout lesson: put a story's key indicator where every shot looks (here a scoreboard at the far end of the belt), and draw large base objects (belts, floors) first rather than sorting them as one object.
    - Notes: `34-production-30s-english21-01.md`.

- **2026-11-19 brief (batch22) — NEW STANDING LAYOUT RULES (apply from english-22 on):**
  - **Captions** sit in the upper band at about **y 280–460**, centred x 500, ≤ 760 px lines. `qa.mjs` checks ink inside x 100–900 / y 280–460, the top 0–280 clean, and no stage pixels in y 280–479. The stage starts at **y 480**.
  - **Text density:** no more than **one short headline plus the spoken caption** at any moment. Use one kinetic headline per shot, not stacked tags.
  - **Placement:** keep vital information away from the right-side and bottom platform controls. Measure key elements on frame 0; for example, the english-22 phone dot sits at y ≈ 1460.
  - **Interfaces:** an interface shown must be accurate, or visibly illustrative and internally consistent. **No fictional buttons.**
  - **QA:** "watch fully" means a 2-frames-per-second review of the whole exported file, plus full-resolution crops, and the notes say so honestly. Check the silent render has 900 frames **before** muxing; an english-22 crash once produced a 798-frame export.
  - **Audio:** if the AAC export overshoots, lower `TP_CEIL_DB` in `mix.py`. english-22 used −3.0, because −1.6 overshot to +0.5 dBTP after encoding.
  - english-22: how a map keeps the blue dot moving in a tunnel.
    - Frame zero: **GPS IS GONE. WHY MOVE?**
    - Our simulation shows straight-line dead reckoning leaving the road, and turn sensor + map matching staying on the road but drifting 92 m ahead until the next fix.
    - Waze Beacons appear as the real thing an app did.
    - The payoff is the Google Maps blue accuracy circle.
    - Notes: `36-production-30s-english22-01.md`.

- **2026-11-21 brief (batch23) — english-23:**
  - **Topic replaced (third time).** The proposal ("How an app avoids charging you twice after a retry", idempotency) duplicated episode 14 and had already been declined in english-07 and english-14. Following the brief, an unrelated subject was chosen. It also differs from batch22 (a map tunnel; positioning) in its question, setting and mechanism.
  - **Subject:** how an app checks whether your password leaked without sending it. 1Password Watchtower uses the Have I Been Pwned range API, which is k-anonymity with a SHA-1 prefix. The test made real API queries with public sample passwords only.
  - **Frame zero:** **LEAKED. NEVER SENT.**
  - **New standing checks (from english-23 on):**
    - **Headlines must never sit on a 3D prop or a flying object.** The 2-fps watch-through missed a capsule crossing a headline for about 6 frames. `qa.mjs` check 4 now compares every 2nd frame before the CTA: inside each headline's ink box (+12 px), the world without headline must match the bare background (RGB-sum threshold 90; 45 trips on the lit floor itself).
    - Headlines are centred on the caption axis (x 500) and fitted to ≤ 700 px. If a prop sits on the right, shorten the words instead of shrinking the text.
    - Time a headline out before an object flies through its zone (one visual idea at a time).
    - Screen textures throw if a line overflows its card.
  - Notes: `37-production-30s-english23-01.md`.

- **2026-11-23 brief (batch24) — english-24:**
  - **Topic replaced.** The proposal ("Why deleting an app does not always delete its data": uninstall vs separate account-deletion request) overlapped english-08. That episode asked the same question ("deleted here, why does it still exist there?") with the same mechanism: local copy vs server copy, a separate delete path, retention.
  - **Chosen instead:** Twitter's Snowflake (2010, GitHub): unique, time-sorted IDs from many servers with no central counter. It is new to the channel and differs from batch23 in question, setting and mechanism. Payoff: keep 64-bit IDs as strings in JavaScript (X and Discord docs; our test shows 12 IDs → 6 Numbers).
  - **Frame zero:** **SAME MILLISECOND. NO REPEATS.**
  - **Choreography varied, identity kept:** a toy server room, flying ID plates, blocks sized by their bits, a sorted wall and a flip/merge payoff, with the same palette, type, captions and end card.
  - **New standing practices (from english-24 on):**
    - **Watch sheets sample exact frame numbers** (`select=not(mod(n,15))`, labelled with source pts). The old `fps=2` + pts-label sheets led the content by ~0.23 s (a labelled 21.0 s frame was really 21.23 s), and that applies to earlier rounds' sheets.
    - **`mix.py` raises on unknown SFX types.** Before, an unknown type was silently dropped.
    - Every scene texture measures its text and throws on overflow (not only phone screens).
    - **A headline's exit finishes before its shot cuts** (`HEAD_OUT` 0.32 s). If that leaves a headline under ~0.7 s, move the cut or the entry cue rather than overlapping the next shot.
    - **Keep SFX impacts off the narration.** A buzz on the tail of "number" made ASR hear a phantom "4". Put impacts just after the word ends.
    - The camera screen centre (`camera(..., cx, cy)`) can move content into the lower stage. english-24 used cy 1250 so the frame isn't half empty floor; keep vital items above y ≈ 1650 and away from the right edge.
  - Notes: `38-production-30s-english24-01.md`.

- **2026-11-27 brief (batch25) — english-25:**
  - **Topic replaced.** The proposal ("How Figma keeps two cursors from overwriting each other") is the same mechanism and sources as english-17: the central server, separate properties both survive, and the same property takes the last value received.
  - **Chosen instead:** Spotify's 2025 "Fewer Repeats" shuffle (Spotify Engineering, 13 Nov 2025): several random orders, each scored for freshness, the freshest kept. Our model: a just-played song came first 24.6 % → 8.1 %. Payoff: "keep it random, then pick the freshest of a few".
  - **Frame zero:** **JUST PLAYED. UP AGAIN?**
  - **Branding re-checked on tensorblue.com (27 Nov):** the core palette is unchanged; amber-400 `#FFB900` (16 homepage uses) for "just played", green-400 `#05DF72` (160 uses) for fresh/winner.
  - **Practices added:**
    - Measure the rightmost pixel of any vital coloured label on the hook and moving shots (`amber-extent.mjs`). A lift toward the camera pushed a pill to x 1079; keep it ≤ ~910.
    - When a shot shows many parallel candidates, stage them in depth (a receding, rising deck) rather than a flat row. Ten flat columns were unreadable; the deck kept every score badge visible.
    - Start a shot's first object at the cut. Two shots opened with 0.2–1.7 s of empty stage.
    - Check free disk at the start of a resumed session (27 GB here). Renders stream frames into ffmpeg, so no frame files are written.
  - Notes: `39-production-30s-english25-01.md`.

- **2026-11-29 brief (batch26) — english-26:**
  - **Topic replaced.** The proposal ("How a video app swaps quality midstream without restarting", HLS) is english-19's mechanism: adaptive bitrate, with renditions switched per segment by buffer level.
  - **Chosen instead:** why "typing…" disappears by itself. Discord's API documents a Typing Start event, no stop event, and an indicator that expires after 10 s. Our model: 2 signals for 14 s of typing; it cleared 4 s after the phone died, while an on/off switch stayed on. Payoff: "make status expire, and resend it while it's true".
  - **Frame zero:** **PHONE DIED. STILL TYPING?**
  - **Practices added:**
    - Draw symbols (✕, ✓) as shapes. Inter Display has no "✕"; it rendered as a fallback box.
    - Give a spoken question its own TTS line with a ≥ 0.4 s pause. Otherwise "Building chat? Make…" ran together and ASR heard "makes".
    - Present timelines as a **standing board** with lane labels facing the camera, not lying flat on the floor.
    - Batch 25 was verified as committed and untouched before starting; no batch-26 folder existed locally or remotely.
  - Notes: `40-production-30s-english26-01.md`.

- **2026-11-30 brief (batch27) — english-27:**
  - **Topic replaced.** The proposal ("Why two people can see different delivery estimates for the same route": route vs ETA) overlaps english-16's mechanism. That episode covered segment travel times from live and predicted traffic and a route compared by time; it would reuse the same Google/OSRM sources and city setting.
  - **Chosen instead:** why a server gets swamped right after an outage, and the fix: exponential backoff with jitter (Amazon Builders' Library, AWS Architecture Blog, AWS SDK retry docs). Our model: without jitter, 160 of 1,000 phones were served in 60 s; with full jitter, all by 21 s, peak 35 per 100 ms. Payoff: "back off, then add randomness".
  - **Frame zero:** **OUTAGE OVER. SWAMPED AGAIN?**
  - Batch 26 was verified as already pushed (`efc6bdd`, hash matches its notes) before starting.
  - **Practices added:**
    - Crowds seen from behind need a readable signal, such as lit backs. Rows of dark phone backs read as an anonymous mass.
    - Proof charts start at the moment the comparison starts (here when the server is back) and use bins that make the visual honest. Pre-recovery attempts in 0.5 s bins looked like over-capacity spikes in both rows.
    - Draw chart bars to true scale relative to the reference line, and move labels instead of clipping bars.
    - Measure the rightmost pixel of the result-tag colours (`color-extent.mjs`) after every camera push-in. A push-in moved tags to x ≈ 980.
  - Notes: `41-production-30s-english27-01.md`.

- **2026-12-01 brief (batch28) — english-28:**
  - **Topic replaced.** The proposal ("Why a grocery app can keep working on a weak connection using a local cache", stale-while-revalidate) repeats round 01 (CDN cache: "stale copy, then refresh") and english-12 (offline-first local copy).
  - **Chosen instead:** how a database says "not stored" without opening a file — the Bloom filter (Bigtable OSDI 2006, Cassandra docs, NIST DADS; Bloom 1970). Our test: 1,000 keys in 1,200 bytes; 9,909 of 10,000 never-stored keys got a definite "no"; 91 false "maybe"; 0 stored keys missed. Payoff: "ask a tiny filter before the slow disk".
  - **Frame zero:** **NOT STORED. DISK UNTOUCHED.**
  - **Practices added:**
    - **Every on-screen example must be true in the model.** A hook name that would be a false positive in the 20-bit model was caught and replaced; the scene now recomputes the hashes and asserts each "no".
    - **Wrap long arrays for portrait.** A 20-cell single row gave 45 px cells and clipped; two stepped rows of 10 doubled the size and kept depth.
    - **Phantom words can come from the voice.** If ASR inserts a word with no SFX nearby, run ASR on `voice.wav` alone; if the voice is clean, the mix exposes a drawn-out syllable (misaki gave "lookup" a secondary stress on "up"). Rephrase rather than accept it.
    - Measure both edges of each shot (`left-extent.mjs`) as well as the right-side label colours.
  - Notes: `42-production-30s-english28-01.md`.

- **2026-12-02 brief (batch29) — english-29 — NEW STANDING THUMBNAIL PROCESS:**
  - **Topic replaced.** The proposal ("How undo works after deleting an email", delayed send or soft delete) repeats english-13 (Gmail's Undo Send window, with an email envelope at an OUT door) and english-08 (the 30-day trash). The proposed trapdoor-envelope thumbnail was replaced with it.
  - **Chosen instead:** the rsync algorithm (Tridgell & Mackerras 1996; rsync manual). Our implementation: one 56-byte sentence in a 1 MB file → 14.4 KB sent (fixed-position compare: 500 KB). Payoff: "fingerprints first, then only what's new".
  - **Frame zero:** **NOT THE WHOLE FILE.**
  - **Thumbnail art direction (standing from english-29 on):**
    - one dominant subject with a bold silhouette;
    - tonal separation and strong depth;
    - a restrained brand palette, with the accent colour reserved for the subject;
    - a very large 2–5 word hook (≥ 120 px, ≤ 800 px wide, ending by x 900), readable at 160 px.
  - **Two candidates:** build two frame-zero candidates (an `HOOK_VARIANT` switch in `scene.mjs`). Compare them at 160 px wide in a 3 × 2 grid with the last five delivered thumbnails. Export only the winner, and verify the exported thumbnail is pixel-identical to the winning candidate rendered from the final scene. The opening seconds must pay off the thumbnail's subject.
  - **Practices added:**
    - **Line-final consonant clusters can make ASR invent a word.** If a phantom repeat of the last word persists on `voice.wav` alone, check the envelope (a detached low burst after the word) and end the line on an open vowel.
    - **Close-up scans of a long row:** pan the camera with the moving subject, and start the next shot from the panned camera so the cut doesn't jump.
    - When the item being "sent" also stays at the sender, leave it in place and fly a copy.
    - Fetch samba.org pages with curl's default user agent; the site rejects browser-like user-agent strings with 403.
  - Notes: `43-production-30s-english29-01.md`.

- **2026-12-03 brief (batch30) — english-30:**
  - **Topic replaced.** The proposal ("How an app keeps its screen smooth while loading hundreds of rows", list virtualization) repeats english-14: a feed of 10,000 posts with only a handful of live rows, using RecyclerView, Compose lazy lists and iOS cell reuse, and rows flying round a phone. The proposed "rows flowing through one phone / ONLY THESE EXIST?" cover was replaced with it.
  - **Chosen instead:** typo-tolerant search with PostgreSQL `pg_trgm` (official PostgreSQL 16 docs).
    - Our test ran the real extension (PostgreSQL 16.15, pg_trgm 1.6) on a throwaway local cluster with 1,025 seeded typos of 205 products.
    - A plain `ILIKE` contains-search found the intended product for 1; trigram `%` + similarity put it on top for 902 (88 %).
    - "choclate" vs "chocolate": 7 shared of 12 trigrams = 0.58, above the default threshold of 0.3.
    - Payoff: "match the pieces, and typos find their way".
  - **Frame zero:** **TYPO. / STILL FOUND.** over a big "choclate" search bar and a green "chocolate" card. Candidate A (hero search bar) beat B (phone overview), whose screen text is illegible at 160 px. The ✓ lands on "found" at 1.55 s.
  - **Practices added:**
    - **Run the real thing when it's already in the container.** PostgreSQL 16 ran as a throwaway cluster: `initdb` as `postgres`, a Unix socket only, removed in `finally`. Assert a documented example (`show_trgm('cat')`) and the default setting before trusting the numbers.
    - **A narrated number needs something on the board at once.** While "a thousand typos" was spoken the board was empty; it now shows real samples from the test, which clear before the bars.
    - **Rows of small tiles:** put both rows at near-equal depth, so perspective doesn't widen the front one into the right-hand controls. Centre the stage under the x 500 headline.
    - **ASR plurals at word junctions** ("trigram‿search" → "trigrams search") are expected and are not phantom words. Confirm on `voice.wav` alone and record them; don't rewrite for them.
  - Notes: `44-production-30s-english30-01.md`.

- **2026-12-04 brief (batch31) — english-31:**
  - **Topic kept** after the history check: BlurHash placeholders, "how a photo app shows a blurry preview before the photo". The nearest episodes differ:
    - english-19: adaptive video quality, "BLURRY, NOT FROZEN.";
    - round-02: zoom blur, raster vs vector;
    - english-11: lossy re-compression.
    - No episode covered image placeholders. english-19's phone/buffer-tower visuals and "the app chose blurry" framing were avoided.
  - **Test:** the official npm `blurhash` 2.0.5 (woltapp/blurhash, MIT) on our own procedural photos.
    - Lake photo: JPEG q85 = 218,484 bytes; its 4 × 3 BlurHash `L6EKHM5T0f^g}dbJspad01-U^QNL` = 28 bytes.
    - Our per-component decoder matches the official decoder pixel for pixel, so the on-screen waves and partial blurs are the real components.
    - Mastodon's documented MediaAttachment example hash was decoded with the official decoder.
    - Payoff: "send the blur with the post; the photo comes later".
  - **Frame zero:** **BLUR / FIRST?** over one half-sharp 3D photo tile (left half the real decoded blur). Candidate A (one tile) beat B (a feed of three small posts, mush at 160 px). The opening rewinds the tile to all blur, then the photo sweeps in on "before the photo".
  - **Practices added:**
    - **Prove your own visualisation against the official library.** When showing an algorithm's internals (components, partial sums), write the per-part decoder yourself, but assert it equals the official decoder exactly before showing it.
    - **Right-side controls are a per-shot check, not a final one.** Measure every shot's extents after layout passes; centre each composition near x 500 by moving the camera, not each prop. Here five shots ended at x 930–961 until their cameras moved.
    - **Base.en phantom repeats can be decoding-context artefacts.** If the extra word sits *inside* the real word's span, the voice is silent afterwards, and the same audio decoded in a short window (or by small.en) gives one word, record it rather than rewrite. The english-29 open-vowel rule still applies when a detached burst follows the word.
    - **A spoken name ASR mishears ("Wolt's" → "Walt's") can move to an on-screen tag.**
  - Notes: `45-production-30s-english31-01.md`.

- **2026-12-05 brief (batch32) — english-32:**
  - **Topic kept** after the history check: how a map app reuses cached tiles as you pan. No episode covered map tiles, Leaflet or OpenStreetMap. The nearest episodes differ:
    - english-16: rerouting around a jam (routing graph);
    - english-22: the blue dot in a tunnel (dead reckoning);
    - round 01: server-side CDN copies. This one is the client keeping what it already downloaded.
  - **Branding re-checked on tensorblue.com (5 Dec):** core palette and tokens unchanged; the site logo SVG is byte-identical to `assets/brand/tensorblue-logo.svg`.
  - **Test:** real Leaflet 1.9.4 (npm, BSD-2-Clause) in the pre-installed headless Chromium, with tiles from our own local server drawing our own procedural city. The server counted every request.
    - A 390 × 844 viewport: the opening view is 12 tiles, one pan right adds exactly 4, panning back adds 0.
    - Twice around a 2 × 2 block: 30 downloads with Leaflet's defaults and a 7-day cache header; 76 with keepBuffer 0 and `no-store`.
    - The browser HTTP cache alone also gives 30.
    - OSM's tile usage policy requires apps to "Cache tiles locally according to HTTP caching headers (or at least 7 days…)".
    - Payoff: "fetch only the new edge; keep the rest".
  - **Frame zero:** **PAN BACK. / 0 DOWNLOADS?** with the kept tile held up to the lens, green ✓. Candidate B (held tile) beat A (the whole board, which turns to texture noise at 160 px). On "pan" the tile drops into its slot as the phone frame slides back onto it.
  - **Practices added:**
    - **Fit cameras to the content, don't eyeball them.** `fitcam.mjs` takes a shot's tiles and every phone-frame position along its path and solves the camera distance and target for a fixed viewing direction, so the vital content fills x 120–900 above y 1525. Three hand-placed passes had left content at y 1680–1860 and past x 1040.
    - **Measure transients, not just resting layouts.** A dropping tile and an overshooting slip crossed x 920 for a few frames only. Sample extents every 0.2 s per shot, and prefer ease-out over back-overshoot near an edge.
    - **Make the visual follow the real data step by step.** The proof shot asserts that the tiles it drops at each step are exactly the tiles the real test downloaded, by address, and the counters count completed steps.
    - **A chip that repeats the headline is clutter.** "+4 tiles" under "ONLY 4 NEW" was dropped. When a shot's numbers are the story, the counters can be the headline.
  - Notes: `46-production-30s-english32-01.md`.
- **2026-12-06 brief (batch33) — english-33:**
  - **Topic replaced** after the history check. The proposal (show an outgoing bubble at once, reconcile on the server's acknowledgement) repeats:
    - episode 02: optimistic updates, pending → confirmed / rolled back;
    - english-20: WhatsApp keeps and resends until the server acknowledges (one tick), de-duplicated by message id;
    - english-17: Figma applies local changes before acknowledgement;
    - its retry side is the idempotency topic (episode 14), already declined three times.
  - **Replacement, same genre (a messaging app):** why one family emoji counts as 11 characters, and why cutting it at 10 breaks it. No earlier round mentions emoji, Unicode, graphemes or UTF-16.
  - **Branding re-checked on tensorblue.com (6 Dec):** core palette and tokens unchanged; the logo SVG is byte-identical. amber-400 is used for the family figures.
  - **Test:** Node's built-ins only (v22.23.5, ICU 78.3, Unicode 17.0), on the RGI sequence "family: man, woman, girl, boy".
    - `length` 11, 7 code points, 25 UTF-8 bytes, 1 grapheme (`Intl.Segmenter`).
    - `s.slice(0, 10)` leaves a lone `D83D` that UTF-8 turns into U+FFFD.
    - A grapheme-safe cut keeps the whole emoji or nothing.
    - Telegram's Bot API documents MessageEntity offset and length "in UTF-16 code units".
  - **Frame zero:** **ONE EMOJI. / 11 CHARACTERS?** with our drawn family tile and a red "length 11" counter. Candidate A (one tile) beat B (the tile above all 11 numbered units, a busy strip at 160 px).
  - **Practices added:**
    - **Answer "lacks 3D depth" with perspective, not decoration.** A row of tiles seen front-on wasted the portrait frame and looked flat. A strong diagonal (camera about 45° off the row) makes the near tiles big, the row recede and the sides and shadows read. Fit it with `fitcam.mjs`; a lens shift (principal point x 510) centres the stage in the safe box.
    - **Keep the source object in frame through a transition.** A 70° camera swing while blocks hopped out of the tile sent them off-screen. Gliding the tile into the next shot's view first, then popping it, reads as cause and effect.
    - **A screen-placed card must use the camera it will be seen through.** A card placed with one shot's camera drifted into the headline when the camera pushed in. Either hold the camera or place the card with the final camera.
    - **Draw our own emoji.** Platform emoji art belongs to its vendors. An original pictogram plus the real code points keeps the video truthful and legal; note that real rendering varies by app and font.
  - Notes: `47-production-30s-english33-01.md`.
- **2026-12-09 brief (batch34) — english-34:**
  - **Topic replaced** after the history check. The proposal (how a photo gallery recycles offscreen cells) repeats english-14 (a feed of 10,000 posts served by 14 recycled rows: RecyclerView, Compose lazy lists, iOS cell reuse). List virtualisation was already declined as a repeat in english-30. A photo grid uses the same mechanism.
  - **Replacement, same genre (a photo app):** why a photo that is upright in your gallery can turn sideways after upload. No earlier round mentions EXIF or image orientation.
  - **Branding re-checked on tensorblue.com (10 Dec):** core palette and tokens unchanged; the logo SVG is byte-identical.
  - **Test:** our own three steps.
    - Node + `@napi-rs/canvas` writes a JPEG whose pixels lie on their side (800 × 600) plus our own 36-byte Exif segment, Orientation (274) = 6, and a copy with only that segment removed (image data byte-identical).
    - Pillow 12.0.0 reads 6 / none, and `ImageOps.exif_transpose` gives 600 × 800 with no tag.
    - Chromium 157 with default CSS (`image-orientation: from-image`) shows the tagged and fixed files upright and the stripped one sideways.
    - Apple documents that iOS stores portrait captures in the sensor's landscape orientation with orientation "right" (rotate 90° clockwise to display).
  - **Frame zero:** **UPLOADED. / SIDEWAYS?** with one large 3D "Uploaded" screen holding the sideways photo and a red ✗. Candidate A (one card) beat B (Gallery + Uploaded side by side: two small cards, illegible labels at 160 px).
  - **Practices added:**
    - **A photo topic needs a picture with a known "up".** Our lighthouse has one amber lamp, the only amber in the image, so the test can locate it and report which side is up. That makes "upright / sideways" a measured fact, not a judgement.
    - **Show the real test output on the proof card.** The card shows Chromium's own screenshots, unedited, and the headline names the browser build from the test's JSON. The narration says "a browser" so as not to overclaim for other browsers.
    - **One stage object can play two roles.** The phone that takes the photo flips round to become the Gallery, so the viewer follows a single object instead of a cut to a new prop.
    - **Rotating objects sweep a bigger box.** A print turning 90° briefly reaches up with its diagonal. Shrink it slightly mid-turn (or lift it less) so it stays out of the headline box, and check the turn frame by frame.
  - Notes: `48-production-30s-english34-01.md`.
- **2026-12-11 brief (batch35) — english-35:**
  - **Topic replaced** after the history check. The proposal (how offline notes queue edits and reconcile on reconnection) repeats english-12 ("why an app keeps working offline": local copy → queue → reconnect sync → conflict rule, with a real Automerge demo). A local-cache variant was already declined as a repeat of english-12 in english-28, and the neighbours (episode 02, english-17, english-20, episode 14) are delivered too.
  - **Replacement, same genre (the same notes app, now sharing a link):** why a shared link shows a gray bubble instead of a preview card. Apple's Messages builds the card from Open Graph tags; its link previews don't run JavaScript, so tags added by JavaScript are never seen. Fix: put them in the HTML the server sends. No earlier round mentions Open Graph or link previews.
  - **Branding re-checked on tensorblue.com (11 Dec):** the homepage, all three stylesheets and the logo are byte-identical to the 10 Dec fetch.
  - **Test:** one note served two ways from a local server.
    - Page A has 6 `og:` tags in its HTML; page B adds the same tags with `app.js`.
    - Chromium 157 renders both pixel-identical (6 tags in the DOM after scripts).
    - Our fetcher never downloads `app.js`, and open-graph-scraper 6.13.0 finds 6 fields vs 0 in the HTML as sent.
    - The library refuses loopback URLs (SSRF protection), so it parses the fetched HTML through its `html` option.
  - **Frame zero:** **SAME PAGE. / NO CARD?** with one 3D phone holding a rich card (✓) above a gray bubble (✗). Candidate A beat B (a browser window plus a gray bubble: illegible list text and a smaller headline at 160 px).
  - **Practices added:**
    - **Match the platform's own words.** Apple calls the default gray bubble an inline preview, so "NO PREVIEW?" would have been wrong. The story became card vs gray bubble.
    - **A library's safety rule can shape the test.** open-graph-scraper blocks private and loopback addresses. Instead of weakening that, fetch the HTML yourself (logged as the preview fetcher) and pass it in; the request log then proves which files a fetcher actually downloaded.
    - **Normalise volatile values in committed test output.** Replacing the random port with `http://test-server` made reruns byte-identical, so a reviewer can diff them.
    - **Push-ins: let the aim lead the dolly.** A straight eye-and-aim mix raised the back props into the headline box. Turning toward the subject first (aim at 1.7× the dolly's pace) pans them out sideways; the headline check went from 792 prop pixels to 0.
    - **Check the cover's lowest edge, not just its text.** The hook bubble's outline dipped to y 1565 while its text stayed above 1525. A 42 px lift fixed it, and the 160 px comparison was rerun because frame zero changed.
  - Notes: `49-production-30s-english35-01.md`.
- **2026-12-12 brief (batch36) — english-36:**
  - **Topic replaced** after the history check. The proposal (a video app switching to smaller chunks when bandwidth drops, on a buffer timeline) repeats english-19 ("blurry, not frozen": chunks in several qualities, the next chunk picked from the buffer level). english-26 had already declined "swaps quality midstream" as the same mechanism.
  - **Replacement, same genre (something a well-known app does):** why an authenticator app makes the right sign-in code in airplane mode. Phone and server share a secret key; every 30 s both compute HOTP(key, time slot) (RFC 6238 TOTP). Payoff for builders (RFC 6238 §5.2): accept at most one slot back, never the same code twice. The brief's "one timeline" became one 3D timeline of four 30 s slots. No earlier round mentions TOTP, HOTP or authenticator codes.
  - **Branding re-checked on tensorblue.com (12 Dec):** the homepage, all three stylesheets and the logo are byte-identical to the 11 Dec fetch.
  - **Test (Node built-ins only, no new packages):** our own TOTP matches RFC 4226 10/10 and RFC 6238 18/18; two separate processes with the same demo secret print the same code at 11/11 readings with no network; a verifier at 09:01:10 accepts a code from one slot back once, then rejects it as already used.
  - **Frame zero:** **AIRPLANE MODE. / CODE WORKS?** with one phone close-up: amber airplane pill, a big raised code 129 480 and a green ✓. Candidate A beat B (phone + server, both codes illegible at 160 px).
  - **Practices added:**
    - **Measure the exact case the payoff shows.** "Never the same code twice" is narrated over the late code being replayed, so the test gained that case ("that late code again" → already used) instead of relying on a different code's replay.
    - **Transparent colours don't survive the shader.** `lit()` parses hex only, so an `rgba(0,0,0,0)` fill painted the airplane pill black. Glows are now raised duplicates with an edge, never transparent boxes.
    - **`scale` doesn't scale depth.** A box scaled from 0 shows as a thin sliver. Enter thick objects by moving them (drop in) rather than scaling them.
    - **Sweep the bottom edge too, for all vital colours.** `color-extent.mjs` now reports y as well as x for red, green and amber, over a time range; it caught a green LED at y 1637 during an entrance.
  - Notes: `50-production-30s-english36-01.md`.
- **2026-12-13 brief (batch37) — english-37:**
  - **Topic kept** after the history check: how a large upload resumes after the connection drops by tracking confirmed chunks. No episode covers resumable uploads. english-29 (rsync: which blocks two versions share), english-21 (progress bar at 99 %) and english-27 (when to retry) are different mechanisms. Batch 36 had rejected "HTTP Range resume" as a download framed like rsync; this brief is the upload side, where the client's counter runs ahead of what the server confirmed.
  - **Story:** each chunk is confirmed with its new offset (tus 204 + `Upload-Offset`); the link dies mid-chunk 8; the app counted 30 MB, the server kept 28; resuming from the app's count gets 409 Conflict; asking first (HEAD) returns 28 and the upload finishes. Payoff for builders (Google Drive docs: "Don't assume that the server received all bytes sent in the previous request"): resume from the server's offset, not your own counter.
  - **Branding re-checked on tensorblue.com (13 Dec):** the homepage, all three stylesheets and the logo are byte-identical to the 12 Dec fetch.
  - **Test (Node built-ins only, no new packages):** our own tus-core-style server and client on 127.0.0.1, 40,000,000 bytes in 10 chunks, the connection destroyed after 2,000,000 bytes of chunk 8. Result: 409 from the app's counter, HEAD → 28,000,000, SHA-256 match, 2,000,000 bytes sent twice (starting over would re-send 30,000,000). Our server keeps whole chunks only, a stated simplification (tus: a server SHOULD keep as much as it received).
  - **Frame zero:** **WI-FI DIED AT 75% / NO RESTART** with one phone close-up: red "No Wi-Fi" pill, a big raised "30 MB" plate and chunk 8 cracked beside it. Candidate A beat B (the whole bench: small and busy at 160 px).
  - **Practices added:**
    - **Stage in depth, not width.** With a phone and a server side by side, the fit was width-limited and every prop was small. Put the second object behind and to the side, raise the camera, and fly things into the distance.
    - **Never start a headline during a wipe.** Three headlines rose while the blue band crossed the headline zone; headlines now wait for `SHOTS[j] + 0.27`.
    - **Enter cards by popping, not sliding from off-screen.** A card sliding in from x 1300 put green at x 1079; `color-extent.mjs` caught it.
    - **Split one face, not two copies.** A broken cube reads as broken only if each half keeps its half of the same texture (half-outline `pts` with the full-width texture).
    - **Run the heavy QA scripts one at a time** (they share one memory limit).
  - Notes: `51-production-30s-english37-01.md`.
- **2026-12-14 brief (batch38) — english-38:**
  - **Topic replaced** after the history check. The proposal ("how image editors keep undo history using snapshots and changes") repeats english-13 (undo: "a reversible history entry (or snapshot)", history limit). Its "store changes, checkpoint later" angle repeats english-15 (write-ahead log) and english-29 (send only the changes). Batch 29 had declined undo on the same grounds.
  - **Chosen instead:** seam carving (Avidan & Shamir, ACM SIGGRAPH 2007), the image-editing method ImageMagick documents as `-liquid-rescale`. An explained paper that apps ship; no episode covers resizing, energy maps or seams.
  - **Story:** normal resizing squeezes the lighthouse thin; score each pixel (flat sky cheap, edges costly); the cheapest top-to-bottom path is a seam; remove it and repeat 32 times (40 % narrower); the lighthouse is still 8 px wide where scaling left 5. Payoff: cut what nobody will miss; ImageMagick calls it liquid rescale.
  - **Branding re-checked on tensorblue.com (14 Dec):** the homepage, all three stylesheets and the logo are byte-identical to the 13 Dec fetch.
  - **Test (Node built-ins only, no new packages):** our own 80 × 60 picture and our own implementation of the paper's e1 energy plus dynamic-programming seam, 32 seams. Result: 1,920 pixels removed, all sky or sea; lighthouse/boat/rock 0; lighthouse 8 / 8 / 5 px (original / carved / scaled). The scene recomputes the carve and stops if any number or picture hash differs.
  - **Frame zero:** **SHRINK IT / KEEP THE TOWER** with the picture split open along the real first seam, its 60 pixels as blue cubes in the gap, the intact lighthouse beside it. Candidate A beat B (carved vs scaled tiles with tags: two competing focal points at 160 px).
  - **Practices added:**
    - **Split along a real path with a stair-stepped outline.** `toy3d.extrude` takes `ccw: true` to set wall normals from the outline's winding. The old centre test mis-culls the cut walls of concave outlines.
    - **Mind the camera side when lifting objects off a face.** Seen from the left, the lifted seam cubes projected across the lighthouse, which contradicted the story. Look from the side where the parallax keeps them clear of the subject.
    - **Drop removed objects down, never up past the headline.** Cubes flying up put 371 prop pixels into "REMOVE. REPEAT."; pixel QA caught it.
    - **Rerun the 160 px comparison after any change to frame zero.** A camera refit for the x 920 edge changed frame zero, so both candidates were re-rendered and compared again.
  - Notes: `52-production-30s-english38-01.md`.
- **2026-12-15 brief (batch39) — english-39:**
  - **Topic kept** after the history check: how a calendar app expands a recurring event across time zones and daylight saving. No episode covers recurrence, time zones or clock changes (the only hits were a "Calendar" screen in english-13, a "30 DAYS" block in english-20 and a clock-sync note in english-36).
  - **Story:** a Monday 9 AM New York meeting is stored as a rule plus a named zone (RFC 5545 DTSTART;TZID + RRULE); each Monday gets New York's offset for that date; the US changes on 14 March 2027, the UK on 28 March, so London sees 1 PM instead of 2 PM for two Mondays; storing fixed UTC instead would move it to 10 AM in New York. Payoff (Google Calendar API: start.timeZone is "required" for recurring events, "the time zone in which the recurrence is expanded"): store the time zone name, not the offset.
  - **Branding: tensorblue.com was down on 15 Dec** (HTTP 402 `DEPLOYMENT_DISABLED` from Vercel on the homepage, www, http and the logo; the Wayback API gave 429). The last served copy (14 Dec: homepage, three stylesheets, logo; byte-identical to 13 Dec) and the committed logo (same SHA256) were used. Re-check the site next round.
  - **Test (Node built-ins only, no new packages):** our own weekly expander on Node's ICU tz data (2026e) reproduces RFC 5545's examples (repeated 1:30 AM → 05:30Z, skipped 2:30 AM → 07:30Z, the 1997 weekly list: 17 instances, 8 EDT + 9 EST) and gives UTC 14/13/13/13, London 2/1/1/2 PM, fixed-UTC New York 9/10/10/10 AM. Python `zoneinfo` agrees. The scene re-expands the rule and stops if anything differs.
  - **Frame zero:** **NOBODY MOVED IT / 1 HOUR EARLY?** with London's "2 PM" tile above an amber "1 PM" tile and a red "−1 h" chip. Candidate A beat B (the full 8-tile board: busy at 160 px).
  - **Practices added:**
    - **Scope paste helpers to their block.** The camera paste regex also matched the `KEYS` block (same 2-space keys) and overwrote it; `pastecam.py` now edits only inside `const CAM = {` … `};`.
    - **Fit the camera to the background object's top as well.** When a card stands in front of the board, add the board's top corners to that shot's key points, or the board rises into the headline zone.
    - **Pop foreground cards only after the camera pulls back.** A card that popped while the camera was still close flashed huge and cropped.
    - **Key wrong-state flips to the word that names them.** New York's tiles turned red before "ten a.m." was said; the flip now starts on "York".
    - **Run ASR on the final mix, not only on the voice.** The voice alone was transcribed perfectly while the mix lost a word ("time") under an SFX; test phrasings on the mix.
  - Notes: `53-production-30s-english39-01.md`.
- **2026-12-16 brief (batch40) — english-40:**
  - **Topic kept** after the history check: how an app groups background requests to cut radio wake-ups. No episode covers radio states, tail time, batching or JobScheduler (the only hits were battery props in english-15/26, "no battery figure" notes in english-14/32 and "not a real Wi-Fi radio" in english-37; english-27's backoff is about server retries).
  - **Story:** one 1 s transfer keeps the radio on 18 s (Android's documented 3G example: 5 s tail at full power, then 12 s low); three separate 1 s requests a minute keep it awake 54 of 60 s with 3 wake-ups; queued and sent together they cost 1 wake-up, 20 s on, 40 s asleep (the page's own numbers). Proof card: JobScheduler "attempt to batch and defer them as much as possible". Payoff ("Batch network requests": "queue a set of network requests and process them together"): if a request can wait, batch it.
  - **Branding: tensorblue.com still down on 16 Dec** (HTTP 402 `DEPLOYMENT_DISABLED`; the Wayback API's latest snapshot is from 11 Oct). The 14 Dec copy and the committed logo (same SHA256) were used again.
  - **Test (Node built-ins only, no new packages):** our own model of the documented state machine reproduces 18 s, 54/6 s with 3 wake-ups and 20/40 s with 1; with power-up latency the separate pattern never reaches standby ("perpetually active"). The scene rebuilds the timelines and stops if anything differs.
  - **Frame zero:** **1 SECOND OF DATA / RADIO ON FOR 18** with one tall amber hump on a thin blue 1 s slice. Candidate A beat B (both full tracks with five chips: busy at 160 px).
  - **Practices added:**
    - **Run the vital-colour extent check on every push and close-up, not only on held shots.** The queue close-up left the far red WAKE-UP chip at x 1053 and an amber bar at x 949; chips that have done their job now step aside for close-ups and return for the wide view, and the camera direction was turned so the background track stays inside the safe width.
    - **Size cards to the bottom limit with their tilt.** A perspective-tilted docs card centred at y 1340 reached y 1533; measure the tilted bounds, not the flat height.
    - **Treat ASR homophones as passes, but say so.** "queue" is transcribed as "cue" by both models; the caption and headline show "queue", and the QA table reports it rather than normalising it away.
    - **Speak the source before the numbers.** "Android's three G example" is said before 5 s / 12 s so the figures are never presented as universal.
  - Notes: `54-production-30s-english40-01.md`.
- **2026-12-18 brief (batch41) — english-41:**
  - **Topic kept** after the history check: how an app stops a slow old search response from replacing newer results. No episode covers out-of-order client responses, request IDs for stale answers or AbortController (hits were only a CDN stale copy in round 01, idempotency "request IDs" in feedback-01, stale DNS in english-09, undo-send in english-13, Snowflake sequence numbers in english-24, the typing indicator in english-26 and stale-while-revalidate in english-28). The closest, english-07, is a server-side database race fixed with a conditional UPDATE; this narration says "Responses can arrive out of order" rather than leading with "race condition".
  - **Story:** typed "javascript", got Java results: "java" went out first and was slow, "javascript" came back first, and the late "java" answer landed on top. Proof card: React's `useEffect` "network responses may arrive in a different order than you sent them". Fix 1: number each request and ignore answers that aren't the latest (React: "ignore stale responses"). Fix 2: cancel the old request; MDN card "AbortController.abort() … able to abort fetch requests". Payoff: only the newest request may update the screen.
  - **Branding: tensorblue.com is back up on 18 Dec** (HTTP 200; www 308). Homepage HTML, the three stylesheets and the logo are byte-identical to the 14 Dec copy; the logo SHA256 equals the committed asset.
  - **Test (Node built-ins only, no new packages):** a local server with our delays (java 900 ms, javascript 200 ms) and a client using fetch: naive ends on javascript/java; request IDs ignore #1 (latest 2); AbortController rejects #1 with AbortError and the server never answers it. The scene reads the result and stops if any order differs.
  - **Frame zero:** **TYPED JAVASCRIPT / GOT JAVA?** with one large app card (field "javascript", Java results, amber #1 chip). Candidate A beat B (the wide race: card, lanes, blocks and server too small at 160 px).
  - **Practices added:**
    - **Rewinds replay the broken timeline.** When a fix shot rewinds demo time, draw the uncorrected strategy until the replay starts; otherwise the first frames show the fix's result (IGNORED, a vanished block) before the narration explains it.
    - **Keep keyframes monotonic when they are built from word times.** A rewind end computed from the shot start landed after a hold computed from a word, and demo time jumped; tie both to the same word.
    - **Break code ligatures on code cards.** JetBrains Mono merges `!==` into one glyph; draw each character in its own monospace cell.
    - **Name decorative colour hits in the extent check.** Status LEDs on a prop count as green-400; recolour them for one check run to show that every vital green item is inside the safe width, then restore the file byte for byte.
  - Notes: `55-production-30s-english41-01.md`.

### References (from the user's sheet; borrow spacing, strong type, clean physical forms, purposeful wipes, before/after staging — never their characters or claims)
- https://www.instagram.com/p/De9jkaXhMo0/
- https://www.instagram.com/p/DfKmIL6C5vq/
- https://www.instagram.com/p/DfLY1llu3AT/
- https://www.instagram.com/p/DfFEMw3BPui/

These posts could not be viewed from the build container (Instagram shows a logged-out page); the recipe follows the user's written description of what to borrow.

### Palette (exact, checked by the user at https://www.tensorblue.com/ and confirmed in the site CSS on 2026-11-02)
| role | colour |
|---|---|
| background | near-black navy `#030610` |
| active object / highlight / key word | electric blue `#3B82F6` |
| text on dark, receipt paper | white `#FFFFFF` |
| cards | cool pale blue `#D8E3F5` |
| secondary text, machine side | muted blue-gray `#B7C7DF` |
| logo mark only | logo blue `#0A6CFF` (from `assets/brand/tensorblue-logo.svg`) |
Shades are only mixes of these (e.g. token base `#2757A6`, stage slab `#0C1834`). **Logo relationship:** blue drop with a white tensor grid; wordmark "Tensor" in white + "blue" in electric blue.

### Type
Inter Display ExtraBold/Bold for kinetic type and titles; Inter SemiBold for captions; Inter Medium/Bold for small UI text (`assets/fonts/inter/`, SIL OFL 1.1). Keep type large: nothing essential under ~30 px; captions 54 px.

### Brand / CTA
Final 3–4 s: logo drop + "Tensorblue" wordmark + one short useful line (round feedback-01: "Follow Tensorblue for software explained simply." spoken, with a blue "Follow" pill). The CTA must say "Tensorblue" explicitly and stay short; no app advert, no invented capability.

## Storyboard clock (30 s)
Strong opening (real UI on frame 0) · problem/hook by ~4.5 s · mechanism in distinct scenes as it is narrated · clear takeaway · CTA in the final 3–4 s. Narration is the clock: every visual cue is keyed to a word time from Kokoro. **Superseded in detail by the 2026-11-11 pacing (hook 0–3 s, escalation 3–5 s, proof 5–21 s, payoff 21–27 s, CTA 27–30 s).**

## Technical spec (export gate)
1080×1920 · 30 fps · exactly 900 frames · H.264 High yuv420p (CRF 18, cap 12 Mb/s) · AAC-LC 48 kHz stereo · exactly 30.000 s · `+faststart`.

## Caption and safe areas (from the feedback round)
- **y < 300: no meaningful text** (platform account overlays).
- *(2026-11-11: captions must now read inside x 100–900, y 230–1500 — see the rules section; house band y 340–520 centred at x 500, ≤ 760 px lines.)* Earlier rounds: captions in the **upper safe region: text ink inside y 340–520, x 90–990**, max two readable lines, Inter SemiBold 54 px / 64 px leading, split by word groups (renderer rejects lines wider than 880 px). No overlaps with stage content: the stage is clipped to start at y 540.
- Crucial visuals inside x 90–950, y 540–1480 (keep out of side and bottom platform UI).
- Verified by `qa.mjs` each round (pixel diff with/without captions; y 0–539 must equal the background except captions, every 10th frame).

## Audio configuration
- **Narration:** Kokoro-82M (`hexgrad/Kokoro-82M` rev `f3ff3571791e39611d31c381e3a41a3af07b4987`) via `kokoro==0.9.4`/`misaki[en]==0.9.4`, `lang_code='a'` (en-us), voice **`af_bella`×0.7 + `am_puck`×0.3**, **speed 0.98** — the established cached voice; run with `HF_HUB_OFFLINE=1`. No Piper, no imitation of real people.
- **Pronunciation:** check misaki phonemes for brand/technical words before rendering; use inline overrides `[word](/phonemes/)` when needed. Known: `[Tensorblue](/tˈɛnsəɹblˌu/)` (not in the lexicon). Avoid "retrying" (misaki stresses it on the first syllable); "retry" is fine.
- Script length ~65–75 words (≈ 22–23 s of speech) so scenes have breathing room.
- **Music:** subtle and non-repetitive: one sustained chord per scene + one soft felt note at each scene change (no arpeggio loop), ~20 dB under the voice during speech, ducked further.
- **SFX:** synthesized, each tied to an on-screen action (tap, token clack, wipe, receipt paper, slot, match, chime).
- **Targets:** −14 to −16 LUFS integrated (aim −15), true peak ≤ −1 dBTP.

## QA gates (every round)
1. ffprobe streams/codecs, 900 frames counted, 30.000 s; whole-file decode with zero errors; `+faststart`.
2. Loudness + true peak (ffmpeg `ebur128=peak=true`) on the exported MP4.
3. Caption bounds and clean top band (`qa.mjs`).
4. 1-fps contact sheet and a transitions sheet from the exported MP4 viewed; full-resolution crops for small/obstructed text and compression artefacts. Re-render if text is small, obstructed or scenes are static.
5. ASR (faster-whisper base.en) on the exported audio: WER and word-start drift vs caption timing.
6. Claims mapped to original/official sources; provenance and licences recorded; MP4 checksum recorded.
7. (2026-11-11) A separate 1080×1920 thumbnail with 2–4 large words is rendered, viewed and attached with the MP4. Listening checks are reported honestly (ASR + metering when listening is impossible).

## History (superseded looks — do not reuse unless asked)
- **Batch 02 (2026-11-02):** brand-aligned software cutaway (dark navy UI panels, static crosshatch texture, match-cut layers, palette `#0A6CFF`-led). Superseded because the feedback round asked for kinetic type + tactile cards + isometric stage and banned connector lines.
- **Round 01 (2026-11-02):** Crosshatch notebook (cream paper, brown ink, boiling lines) from `cth9191/animate` STYLE.md (read-only, never run). Retired by batch-02 feedback ("replace distracting boiling/moving crosshatch lines").
