# 51 — Batch `2026-12-13-english-37` (batch37) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-13-english-37/tensorblue-30s-english37-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english37-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-13-english-37/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (13 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 36 was complete:** pushed as `cb2836a`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-37 duplicate:** no `*english-37*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 13 Dec 2026)
- **Proposed topic:** "How a large file upload resumes after a connection drops by tracking confirmed chunks."
- **Rules:** "Check delivered episode history and substitute a substantially different verified same-genre subject if this repeats one. Keep the approved creative format and feedback."
- **Thumbnail:** "Compare two truthful thumbnail options at 160px and use the clearer as frame zero, with one strong focal point, visual tension and minimal large text."
- **Kept:** the hook, animated proof, a useful payoff and a short app CTA; English narration and upper-safe-area English captions; original or licensed music under speech; purposeful 3D and current tensorblue.com branding.

## Topic decision (kept: not a repeat)
- **Searched all of `context/`** for resum, tus, multipart, upload, offset, Range and chunk. No episode covers resumable uploads.
- **The nearest episodes, and why they differ:**
  - **english-29** (`43-…`, rsync rolling checksum, "not the whole file"): two versions of a file; rolling checksums find the blocks the receiver already has. Nothing breaks, and nothing resumes.
  - **english-21** (`34-…`, a progress bar stuck at 99 %): what the bar measures versus the work after the download. No connection drop and no resume.
  - **english-27** (`41-…`, exponential backoff with jitter): when to retry, not where to continue.
  - **english-14** (idempotency, "pay twice"): a retried request must not repeat its side effect. This episode does not use that angle; the format notes say idempotency must not be proposed again without a genuinely new one.
  - **english-20** (store-and-forward with delivery ticks): messages are acknowledged whole; no byte offsets.
  - **english-11 / english-34** (WhatsApp media compression; EXIF after upload): what happens to the content, not to the transfer.
- **Batch 36 had rejected "HTTP Range resume"** as too close to english-29. That was a download framed as "fetch only what's missing". This brief is different:
  - the server confirms each chunk, the client's own counter runs ahead of what the server kept, and the client must ask the server where to continue;
  - a wrong guess is refused (409 Conflict).
  - That mechanism is not in any delivered episode, so the proposal was produced as written.
- **Builder payoff** (Google Drive API docs: "Don't assume that the server received all bytes sent in the previous request"; tus 1.0.0 HEAD → `Upload-Offset`): resume from the server's offset, never from your own counter.

## Branding check (13 Dec, tensorblue.com)
- Homepage HTTP 200, with the same three Next.js stylesheets as in batch 36 (`0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`).
- **Unchanged since the 12 Dec check:** the homepage HTML, all three stylesheets and the logo are byte-identical to the 12 Dec fetch. The palette recorded in `48-…` / `50-…` still holds:
  - core: `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`;
  - tokens: red-500, green-400, blue-500, amber-400.
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`).
- **Colours used this round:** the core palette, plus:
  - **red-500 `#FB2C36`:** "No Wi-Fi", the cracked chunk's edges, the ✗ chips, "CHUNK 8 BREAKS", "409 CONFLICT" and "NOT YOUR COUNTER";
  - **green-400 `#05DF72`:** confirmed chunks, the server's "confirmed" panel, the server's answer token, ✓ chips, "SERVER CONFIRMS", "SEND FROM 28", "2 MB, NOT 30", "FILE MATCHES" and "SERVER'S OFFSET";
  - **amber-400 `#FFB900`:** the app's counter (glow, bar while offline, the "from 30 MB" token, "your counter") and "RESUME AT 30?";
  - **blue-500 `#3B82F6`:** chunks in flight, "Wi-Fi on", "how much?", "10 CHUNKS" and "ASK FIRST".

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** in our test the connection is cut when the app's own counter is at 30,000,000 of 40,000,000 bytes (75 %). Resuming continues from the server's offset, not from zero.
- **Candidate A ("phone close-up"):**
  - Hook **WI-FI DIED AT 75%** (white) / **NO RESTART** (green-400).
  - One 3D phone: the red "No Wi-Fi" pill, the raised counter plate "sent · 75% / 30 MB", the amber bar at 75 %, chunks 9 and 10 still in the tray, and chunk 8 cracked in two beside the phone.
- **Candidate B ("whole bench"):** the same headline over the phone, the cracked chunk in mid-air and the server with seven confirmed chunks and its "confirmed 28 MB" panel.
- **Comparison:** both were rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-36, 35, 34, 33).
- **A wins:**
  - one object and one big number ("30 MB");
  - the red pill and the cracked chunk carry the tension.
- **Why B lost:** at 160 px the server, its bays and two numbers compete, and every element is small.
- **Output:** only A was exported. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **Frame zero was not changed after the comparison:** candidate A rendered again from the final scene is byte-identical to the compared candidate.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark, and the first spoken words are "Wi-Fi drops at seventy-five percent".
  - The pill lifts on "Wi-Fi" (0.12 s), the plate glows amber on "seventy-five" (0.94 s), the halves drift apart, and the phone wobbles on "How?" (3.16 s).
- **Exported thumbnail:** byte-identical to candidate A (`cmp`), SHA256 `d55b900dde01e8c57eb58bc65bddda1924428b732c920b189aba58c182f4eb52`.

## The test (`src/demo/`; our own code, Node built-ins only)
**Setup:**
- **Server** (`upload_server.mjs`): our small tus-1.0.0-core-style server on 127.0.0.1.
  - `POST /files` (`Upload-Length`) → 201 with a `Location`.
  - `HEAD` → 200 with `Upload-Offset` and `Cache-Control: no-store`.
  - `PATCH` with `Upload-Offset` → 204 with the new `Upload-Offset`, or **409 Conflict** if the offset isn't the current one (the upload is left unchanged).
  - **Design choice (stated, not hidden):** a PATCH body is stored only when it arrives whole, so the server's offset moves in confirmed chunks. tus says "The Server SHOULD always attempt to store as much of the received data as possible."; a real tus server could therefore report a higher offset after a cut. The client rule is the same either way: ask, then continue from the number the server reports.
- **Client** (`upload_test.mjs`):
  - A deterministic 40,000,000-byte file (SHA-256 counter mode over a fixed phrase), sent as 10 PATCH requests of 4,000,000 bytes.
  - Each chunk is written in 250,000-byte pieces. The "app counter" adds every byte handed to the socket, as a naive progress bar would.
- **The cut:** in chunk 8 the client writes 2,000,000 bytes and then destroys the connection. The server notices the broken request and keeps none of it. (How many of those bytes reached the server varies by run, 1 to 2,000,000; none are kept, so the results don't vary.)

**Results** (`demo/out/upload-test.json`; no ports or timings; two runs byte-identical, SHA256 `74c069a2…bd23f`):

| step | request | answer |
|---|---|---|
| chunks 1–7 | PATCH from 0, 4 M, … 24 M | 204, `Upload-Offset` 4,000,000 … 28,000,000 |
| chunk 8 | PATCH from 28,000,000; cut after the client wrote 2,000,000 bytes | connection lost; server keeps 0 bytes of it |
| at the cut | app counter **30,000,000 (75 %)**; server confirmed **28,000,000 (70 %)** | |
| resume from the app's counter | PATCH `Upload-Offset: 30000000` (4,000,000-byte body) | **409 Conflict**; HEAD afterwards still 28,000,000 |
| ask first | HEAD | 200, `Upload-Offset: 28000000`, `Cache-Control: no-store` |
| chunks 8–10 | PATCH from 28 M, 32 M, 36 M | 204, `Upload-Offset` 32,000,000, 36,000,000, 40,000,000 |
| result | server file 40,000,000 bytes | **SHA-256 = original** (`941f65b71ea9600de27052b1498338700fa23de1c7d38964644d030962521850`) |

**Bytes sent:**

| path | bytes |
|---|---|
| the right way | **42,000,000**: 40,000,000 plus 2,000,000 written twice (the cut half of chunk 8) |
| starting over from zero (arithmetic, not run) | would have re-sent the **30,000,000** already written, 70,000,000 in all |
| the 409 attempt (reported apart) | 4,000,000 bytes sent and ignored |

**The scene stops if anything changed.** `scene.mjs` asserts:
- 10 chunks of 4 MB;
- drop chunk 8, app counter 30 MB = 75 %, server 28 MB, nothing kept from the cut chunk;
- receipts 4 … 28 MB;
- the wrong resume is 409 from 30 MB, leaving the server at 28 MB;
- HEAD returns 28 MB, then 32 / 36 / 40 MB;
- the SHA matches, 2 MB is sent twice and 30 MB would have been re-sent.

Its bench counters are checked against the same numbers. Every number on screen comes from the JSON.

## Final script (as spoken; 72 words incl. CTA; 25.36 s of speech before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.57 | Wi-Fi drops at seventy-five percent. No restart. How? |
| L2 | 3.79–6.42 | Each chunk goes up, and the server confirms it. |
| L3 | 6.64–11.27 | Chunk eight breaks. The app counted thirty megabytes; the server kept twenty-eight. |
| L4 | 11.49–14.31 | Resume from the app's count? Rejected: conflict. |
| L5 | 14.53–17.15 | So it asks the server, then sends from twenty-eight. |
| L6 | 17.37–21.12 | Our test: two megabytes sent twice, not thirty. File matches. |
| L7 | 21.34–25.36 | Building uploads? Resume from the server's offset, not your own counter. |
| L9 | 27.00–29.54 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **Units:** "megabytes" means 1,000,000 bytes. The test file and chunks are decimal (40,000,000 / 4,000,000 bytes), so "30 MB" and "28 MB" are exact.
- **"Wi-Fi drops"** is the everyday cause. Our measured cut is a destroyed local TCP connection standing in for it, not a real Wi-Fi radio.
- **"The server confirms it"** = 204 + `Upload-Offset` per chunk (tus). **"Kept twenty-eight"** is our server's whole-chunk rule, explained above.
- **"Rejected: conflict"** is the tus 409 rule, measured.
- **"Not thirty"** is the re-send that starting over would cost. It is arithmetic from the measured counter and is labelled as such here.
- **Timing:** proof by 21.12 s and payoff by 25.36 s, inside the 21 s / 27 s marks.
  - The first take ran 31.76 s; the second ended at 29.55 s, with L7 too close to the CTA.
  - Lines L1, L2, L3, L5 and L7 were tightened and the gaps shortened to 0.22 s.

## Source → claim map (read 2026-12-13; quotes verbatim)
Primary sources:
- **tus resumable upload protocol 1.0.0** (version 1.0.0, dated 2016-03-25): https://tus.io/protocols/resumable-upload
- **Google Drive API, "Upload file data"** (resumable upload): https://developers.google.com/drive/api/guides/manage-uploads
- **Google Cloud Storage, "Resumable uploads":** https://cloud.google.com/storage/docs/resumable-uploads (served from docs.cloud.google.com).
- **Google Cloud Storage, "Perform resumable uploads":** https://docs.cloud.google.com/storage/docs/performing-resumable-uploads

| claim | kind | source and what it says |
|---|---|---|
| Wi-Fi drops at 75 %. No restart. | documented (illustrated) + measured | Drive: "A resumable upload lets you resume an upload operation after a communication failure interrupts the flow of data." Cloud Storage: "A resumable upload lets you resume data transfer operations to Cloud Storage after a communication failure has interrupted the flow of data." tus: "The core protocol describes how to resume an interrupted upload." Our test: the app counter is at 30,000,000 / 40,000,000 bytes when the link is cut. |
| Each chunk goes up, and the server confirms it | documented + measured | tus: "The Server MUST acknowledge successful `PATCH` requests with the `204 No Content` status." / "It MUST include the `Upload-Offset` header containing the new offset." The client "MAY also use multiple small requests successively". Drive: "Create chunks in multiples of 256 KB (256 x 1024 bytes) in size, except for the final chunk that completes the upload." Test: seven 204 receipts, 4 … 28 MB. |
| The app counted thirty megabytes; the server kept twenty-eight | measured + documented | Test: counter 30,000,000, `HEAD` 28,000,000. Drive: "Don't assume that the server received all bytes sent in the previous request." |
| Resume from the app's count? Rejected: conflict. | documented + measured | tus: "The `Upload-Offset` header's value MUST be equal to the current offset of the resource." / "If the offsets do not match, the Server MUST respond with the `409 Conflict` status without modifying the upload resource." Test: PATCH from 30,000,000 → 409; the offset stays 28,000,000. |
| So it asks the server, then sends from twenty-eight | documented + measured | tus: "A `HEAD` request is used to determine the offset at which the upload should be continued." / "The Server MUST always include the `Upload-Offset` header in the response for a `HEAD` request". Cloud Storage: "Ensure that that object data you're about to upload begins at the byte following the upper value in the `Range` header." Drive: "continue to upload the file beginning with the next byte." Test: HEAD → 28,000,000, then 204s to 40,000,000. |
| Our test: two megabytes sent twice, not thirty. File matches. | measured (+ arithmetic) | Test: 42,000,000 bytes written in all = 40,000,000 + 2,000,000 twice; starting over would re-send the 30,000,000 already written (arithmetic); server file SHA-256 = original. |
| Building uploads? Resume from the server's offset, not your own counter. | documented | Drive: "Use the `Range` header in the response to determine where to start the next chunk." / "Don't assume that the server received all bytes sent in the previous request." tus HEAD sentence above. |

**Also read (not quoted in the video):**
- Cloud Storage: "A `308 Resume Incomplete` response indicates that you need to continue uploading the data."; its status check is an empty PUT with `Content-Range: bytes */OBJECT_SIZE`.
- Drive: "A resumable session URI expires after one week."
- tus: "The Server SHOULD always attempt to store as much of the received data as possible." (why our server's whole-chunk rule is stated as a simplification).
- tus: "The Server MUST prevent the client and/or proxies from caching the response" (our HEAD sends `Cache-Control: no-store`).

**Illustrative, not claims:**
- **The phone screen** ("Uploading", "trip-video.mp4", "sent · 75%") is our own generic design. It does not reproduce Google Drive's or any app's UI.
- **The server's ten bays** picture the confirmed chunks. **"confirmed"** stands for the server's `Upload-Offset`.
- **The tokens** ("from 30 MB", "how much?", "28 MB") picture the PATCH, the HEAD and its answer.
- **The proof bricks** are 2 MB each: 15 grey bricks = 30 MB, one green brick = 2 MB.

**Deliberately not claimed:**
- that we tested Google Drive, Cloud Storage, YouTube or any real app or phone;
- that every upload service uses tus, 4 MB chunks or whole-chunk confirmation;
- any speed, time-saved or failure-rate figure.

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.67 | **1 Hook — frame zero (candidate A)** | **WI-FI DIED AT 75% / NO RESTART**. Phone close-up: the red "No Wi-Fi" pill lifts on "Wi-Fi", the counter plate (30 MB, sent · 75%) glows amber on "seventy-five", chunk 8's two halves drift apart, and the phone wobbles on "How?". |
| 3.67–6.52 | **2 Send** | Blue wipe with a rewind sound, back to the start. Wide bench: the phone in front, the server behind it. Chunks 1–7 hop one by one from the phone's tray in high arcs into the server's bays (3.95–6.07 s). Each turns green on landing, the "confirmed" panel counts 4 → 28 MB, and the app counter runs ahead while each chunk flies. **10 CHUNKS**, **SERVER CONFIRMS** (panel flash on "confirms"). |
| 6.52–11.37 | **3 Drop** | Chunk 8 leaves; on "breaks" (7.15 s) the pill turns red "No Wi-Fi" and the cube cracks into two halves (red edges, ✗) that fall to the floor. The app counter stops at 30 MB, the bar turns amber, and chunk 8 pops back into the tray (the phone still has the file). The plate glows amber on "thirty" and the panel glows green on "twenty-eight". **CHUNK 8 BREAKS**, **30 MB ≠ 28 MB**. |
| 11.37–14.41 | **4 Wrong resume** | Wi-Fi comes back. An amber "from 30 MB" token hops to the server, hits on "Rejected" (12.99 s; panel edge red, ✗) and bounces off; a red **409 Conflict** stamp lands on the panel on "conflict" (13.60 s). **RESUME AT 30?**, **409 CONFLICT**. |
| 14.41–17.37 | **5 Ask** | A blue "how much?" token hops to the server on "asks"; a green "28 MB" token hops back, and the phone's plate flips to 28 MB. On "sends" chunks 8, 9 and 10 fly into the last bays; the panel reaches 40 MB and a green ✓ pops. **ASK FIRST**, **SEND FROM 28**. |
| 17.37–21.22 | **6 Proof** | Blue wipe. The "our test" card. On "two" one green 2 MB brick drops in ("ask the server · 2 MB again"); on "not thirty" 15 grey 2 MB bricks stack up fast ("start over · 30 MB again"). On "File" a SHA-256 card pops ("server copy vs original · 941f65b7… · match") with a ✓ on "matches". **OUR TEST**, **2 MB, NOT 30**, **FILE MATCHES**. |
| 21.22–26.60 | **7 Payoff** | Blue wipe. Two cards pop in: "server's offset · 28 MB · HEAD → Upload-Offset" and "your counter · 30 MB · bytes you wrote". ✓ on "offset" (green edge); ✗ on "counter", and the counter card tips over backwards and falls away. A source tag appears ("rule: tus 1.0.0 · Google Drive upload docs"). **BUILDING UPLOADS?**, **SERVER'S OFFSET**, **NOT YOUR COUNTER**. |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Depth:** the bench is staged in depth: the phone in front at the left, the server about 1.5 units behind it at the right. Every chunk flies up and into the distance in a high arc, growing from tray size to bay size.
- **Physical beats:** chunks hopping into bays, a cube cracking in mid-air and its halves falling, a token bouncing off, a stamp, tokens going back and forth, bricks dropping and stacking, a card tipping over.
- **Camera fitting:** cameras fitted with `fitcam.mjs` (principal point x 510). The continuous bench (send → drop → wrong → ask) uses aim-leads-dolly pushes.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/upload_server.mjs`, `src/demo/upload_test.mjs` and `demo/out/upload-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch;
- `src/fitcam.mjs`, rewritten for the bench and the proof.

**Reused from english-36:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: seed 20261213, and an 8-scene chord list in B♭ major.

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins (`http`, `crypto`, `events`, `fs`, `assert`). `@napi-rs/canvas` 1.1.0 is pinned as before.
- The phone, server, chunks, tokens, bricks and cards: original drawings in code (our own Wi-Fi glyph).
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en and small.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

The spec and docs were only read. No paid APIs, Blender, secrets, personal data or other apps' files were used. The test talked only to 127.0.0.1.

## QA (final exported MP4)
File `…/tensorblue-30s-english37-01.mp4` · SHA256 `37eca00fc03908ce38ef789e6eb962ba8de4ae4881df14f3284f404968f66dc9` · 5,811,989 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, minimal large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px (above). Hook 2 lines, 6 words. Thumbnail 1080 × 1920, byte-identical to candidate A (SHA256 `d55b900d…eb52`). MP4 frame 0 vs thumbnail: mean abs difference 1.46 per channel in the stage (y ≥ 480; H.264 only). The top differs by design: the video shows the first caption from frame 0, the cover shows the wordmark. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.35 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.8 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 17 groups pass: ink x 153–844, y 312–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0), every 2nd frame up to the CTA |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | vital colours sampled every 0.1 s (300 frames): red-500 x ≤ 882, y ≤ 1498; green-400 x ≤ 899, y ≤ 1503; amber-400 x ≤ 796, y ≤ 1376. The phone's lower body and tray reach about y 1500–1600 in the drop and wrong shots; they carry no vital information. |
| narration (ASR on the final file) | intelligible | **small.en:** transcript identical to the script except number style ("75 percent", "8", "30", "28", "2") and "TensorBlue". Raw WER 13.2 % (64/72) is all numerals; **numeral-normalised WER 0.0 %**; mean start drift 0.06 s. **base.en:** the same, plus a repeated "counter." (confidence 0.08) over the music. Raw WER 15.8 %, **numeral-normalised 1.4 %**. The voice track is digitally silent from 25.45 to 26.95 s, so that word is a hallucination. Max drift 0.66 s (small.en) is "Follow", timestamped at 26.34 s inside that silence; the CTA voice starts at 27.0 s. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s stills of the whole timeline (two sheets of 30, viewed), `qa/contact-sheet-1fps.png` and `qa/transitions.png` (22 frames decoded from the MP4) |

**Fixed during the build/QA:**
1. **Length.** The first take ran 31.76 s and the second put L7's end 0.6 s before the CTA. Lines were tightened; speech now ends at 25.36 s.
2. **Small props, then overlap.** The first bench set the phone and server side by side, so everything was small. Staging the server deeper made the phone cover the server's bays; the final layout spreads them apart in x and z.
3. **The break point** overlapped the server's bays on screen. The chunk arc was raised (0.42 → 0.72) so chunk 8 breaks in clear air between the devices.
4. **The cracked chunk** first read as two separate "8" tiles. Each half now carries its half of the same face, so it reads as one broken cube.
5. **Headline collisions** (pixel QA): falling proof bricks crossed the headline (drop height 0.8 → 0.22); three headlines started while the blue wipe band crossed them (they now wait for the wipe to finish).
6. **Edges** (colour sweep): the payoff card slid in from off-screen right (green at x 1079), and the "done" ✓ sat at x 945. Both are inside x ≤ 920 now.
7. A QA run was killed for lack of memory while it ran beside the colour sweep. Both were rerun one at a time; the results above come from the reruns.

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **No real app, phone or Wi-Fi was tested.** The measured part is our own tus-style server and client on one machine with a destroyed connection. Google's and tus's behaviour comes from their docs and spec.
- **Delivery.** The MP4 and thumbnail are delivered as chat attachments and on the branch.
