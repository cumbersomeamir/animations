# 50 — Batch `2026-12-12-english-36` (batch36) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-12-english-36/tensorblue-30s-english36-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english36-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-12-english-36/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (12 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 35 was complete:** pushed as `283c38a`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-36 duplicate:** no `*english-36*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 12 Dec 2026)
- **Proposed topic:** "How a video app switches to smaller chunks when bandwidth drops, visualized with one buffer timeline and purposeful 3D."
- **Rules:** "Check actual delivered topic history and use a substantially different verified same-genre subject if this repeats. Preserve approved creative format and app feedback."
- **Thumbnail:** "Compare two truthful 160px thumbnail concepts and use the strongest as frame zero, with a striking focal point and sparse large text."
- **Kept:** a clear hook, animated visual proof, a useful payoff and a short relevant CTA; English narration and upper-safe-area English captions; licensed or original music under speech; exact current tensorblue.com branding.

## Topic decision (replaced: the proposal repeats a delivered episode)
- **Adaptive bitrate is already delivered.** english-19 (`32-production-30s-english19-01.md`, commit `e8e9a3d`, 17 Nov, "why a video turns blurry for a moment instead of freezing"):
  - chunks stored in several qualities (HLS, RFC 8216);
  - the player picks each next chunk from its buffer level (BBA, SIGCOMM 2014), with a buffer simulation.
- **Declined once already.** english-26 (`40-…`) declined "How a video app swaps quality midstream without restarting" as the same mechanism (segment-level switching between renditions).
- **This proposal is the same again:** smaller chunks when bandwidth drops, on a buffer timeline. The format rule applies: "If the proposed topic was covered, choose a genuinely different topic in the same genre using the same story criteria."
- **Rejected alternatives:**
  - HTTP Range resume: too close to english-29 (rsync, "not the whole file");
  - responsive images (`srcset`): the same "pick a smaller version" idea as ABR;
  - consistent hashing: needs a ring visual, which the format bans.
- **Replacement (same genre: app development, something a well-known app does):** *why an authenticator app makes the right sign-in code in airplane mode.*
  - At setup the phone and the server store the same secret key.
  - Every 30 seconds both compute HOTP(key, time slot) (RFC 6238 TOTP), so they get the same six digits without talking.
  - **Builder payoff** (RFC 6238 §5.2): accept at most one slot back for late codes, and never accept the same code twice.
  - The brief's "one timeline" is kept: the story runs on one 3D timeline of four 30-second slots.
- **New to the channel:** searched all of `context/` for TOTP, HOTP, authenticator, two-factor, 2-step, 2FA, one-time, RFC 6238, RFC 4226 and HMAC. No episode covers it. The nearest are Hindi 04 (passkeys: WebAuthn challenge signing) and Hindi 03 (password manager), which are different mechanisms.

## Branding check (12 Dec, tensorblue.com)
- Homepage HTTP 200, with the same three Next.js stylesheets as in batch 35 (`0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`).
- **Unchanged since the 11 Dec check:** the homepage HTML, all three stylesheets and the logo are byte-identical to the files fetched for batch 35. The palette and token counts recorded in `48-…` therefore still hold:
  - core: `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`;
  - tokens: red-500, green-400, blue-500, cyan-400, amber-400.
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`).
- **Colours used this round:** the core palette, plus:
  - amber-400 `#FFB900`: the "Airplane mode" pill, the secret-key cards, the slot bar and "SAME SECRET KEY";
  - green-400 `#05DF72`: "CODE WORKS?", "NO SIGNAL NEEDED", "18 / 18 MATCH", the ✓ chips and the matching-code glow;
  - red-500 `#FB2C36`: "NEVER TWICE", the "no messages" chip, the replayed code's edge and the ✗ chip;
  - blue-500 `#3B82F6`: "KEY + CLOCK", "ONE SLOT BACK", the current slot and the accept window.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** an authenticator app keeps making valid codes with no connection (Google's help page: "You can still generate codes without an internet connection or mobile service.").
- **Candidate A ("one phone"):**
  - Hook **AIRPLANE MODE.** (white) / **CODE WORKS?** (green-400).
  - One 3D phone in close-up: the amber "Airplane mode" pill, a generic "Authenticator" screen, the raised code plate **129 480** and a green ✓.
- **Candidate B ("phone and server"):**
  - Hook **NO SIGNAL.** / **SAME CODE?**.
  - The phone and the server side by side, both showing 129 480, a red "no signal" chip between them.
- **Comparison:** both were rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-35, 34, 33, 32), as a phone feed would show them. It was done twice: first, and again after the ✓ chip was moved off the last digit.
- **A wins:**
  - one object and one big number;
  - the code reads fully at 160 px, and the green ✓ is the focal point.
- **Why B lost:** two devices make both codes small (illegible at 160 px), and the red chip competes with the headline.
- **Output:** only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark, and the first spoken words are "Airplane mode on".
  - The pill lifts out of the screen on "Airplane" (0.10 s); the code plate glows and the ✓ pulses on "code" (1.26 s); the phone wobbles on "How?" (2.27 s).
- **Exported thumbnail:** verified byte-identical to candidate A rendered from the final scene (`cmp`, SHA256 `21cdc0452f40ebb29c46acdc597e90cd7793c407456d90d3b491fa9e349a8d67`).

## The test (`src/demo/`; our own code, Node built-ins only)
**Setup:**
- `totp.mjs`: our TOTP written from RFC 4226 / RFC 6238 with Node's `crypto` HMAC (Node v22.23.5, OpenSSL 3.5.9).
  - HOTP: 8-byte big-endian counter, HMAC, dynamic truncation (`offset = mac[19] & 0x0f`, 31-bit value), modulo 10^digits.
  - TOTP: `T = floor((unix − 0) / 30)`; base32 per RFC 4648.
  - A verifier that checks the current step and one step back and remembers the last accepted step.
- `device.mjs`: prints the codes for a list of times, given a role and a base32 secret. It opens no sockets.
- Demo secret: `W6JK2L4I4NHXE7TYIRMFLTOWURQI743X` (base32 of SHA-1 of a fixed phrase; not a real account).
- Demo clock: 2026-12-12 09:00:00 UTC plus 0, 5, 29, 30, 31, 59, 60, 61, 89, 90 and 119 s.

**Four parts** (`totp_test.mjs`):
1. **RFC 4226 Appendix D:** 10 / 10 codes and the HMAC-SHA-1 hex values match.
2. **RFC 6238 Appendix B:** 18 / 18 published values match (SHA-1, SHA-256 and SHA-512 with the 20-, 32- and 64-byte seeds, 8 digits).
3. **Two programs that never talk:** `device.mjs` runs twice as two separate processes (`phone`, `server`) with the same secret and times. Both print the same code at all 11 readings.
4. **The server check** at server clock 09:01:10 (one verifier, window = this step and one back):

| case | code | result |
|---|---|---|
| code from this slot | 180077 | **ACCEPT** |
| the same code again | 180077 | REJECT (already used) |
| code from one slot back (shown 09:00:58, arrives 09:01:10) | 884421 | **ACCEPT** (step −1) |
| that late code again | 884421 | **REJECT (already used)** |
| code from two slots back (shown 09:00:20) | 129480 | REJECT (no match in window) |
| phone clock 2 minutes fast | 065456 | REJECT (no match in window) |
| a different secret | 469675 | REJECT (no match in window) |

**Results** (`demo/out/totp-test.json`, without process ids; two runs byte-identical):

| slot starts (demo clock) | code (phone = server) | readings |
|---|---|---|
| 09:00:00 | 129 480 | 09:00:00, 09:00:05, 09:00:29 |
| 09:00:30 | 884 421 | 09:00:30, 09:00:31, 09:00:59 |
| 09:01:00 | 180 077 | 09:01:00, 09:01:01, 09:01:29 |
| 09:01:30 | 281 803 | 09:01:30, 09:01:59 |

**Checks:**
- **Independent cross-check:** a separate Python script (standard library `hmac`, `hashlib`, `struct`; run in scratch, not committed) gave the same four slot codes.
- **The scene stops if anything changed.** `scene.mjs` reads the JSON and asserts: 4 slots, all 11 readings the same, RFC 6238 18/18, RFC 4226 10/10, the late code accepted at step −1 and equal to slot 2's code, the replay rejected as "already used", and server clock 09:01:10.
- **Every code, clock reading and count on screen comes from that JSON.**

## Final script (as spoken; 79 words incl. CTA, 25.05 s of speech before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.65 | Airplane mode on. Your code still works. How? |
| L2 | 2.90–6.29 | At setup, your phone and the server save the same secret key. |
| L3 | 6.54–9.59 | Every thirty seconds, both mix that key with the clock. |
| L4 | 9.84–13.38 | Same key, same slot, same six digits. No signal needed. |
| L5 | 13.68–20.01 | Our test: two programs that never talk, same codes. And the standard's test values: eighteen of eighteen. |
| L6 | 20.31–23.47 | Building the check? Accept one slot back for late codes, |
| L7 | 23.62–25.05 | but never the same code twice. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"At setup … save the same secret key", not "scan a QR code".** RFC 6238 requires a shared secret; Google's help page does not describe how the key is delivered at setup, so the video does not say how.
- **"Mix that key with the clock"** is the plain-language version of HMAC over the time-step counter. The screen shows the slot's start time hopping into both devices.
- **"No signal needed"** follows Google's help text for Google Authenticator. Our measured part is two programs that open no sockets, not a phone in airplane mode.
- **"The standard's test values: eighteen of eighteen"** is the RFC 6238 Appendix B table (the RFC 4226 10/10 is in the notes, not spoken).
- **"Accept one slot back for late codes"** follows RFC 6238's recommendation ("at most one time step … as the network delay"), and our test case 3 measures it.
- **Timing:** proof by 20.01 s and payoff by 25.05 s, inside the 21 s / 27 s marks. The first take ran 30.85 s; lines L1, L3, L4 and L5 were shortened and the voice re-synthesized.

## Source → claim map (read 2026-12-12; quotes verbatim)
Primary sources:
- **RFC 6238, "TOTP: Time-Based One-Time Password Algorithm"** (M'Raihi et al., May 2011): https://www.rfc-editor.org/rfc/rfc6238.txt
- **RFC 4226, "HOTP: An HMAC-Based One-Time Password Algorithm"** (Dec 2005): https://www.rfc-editor.org/rfc/rfc4226.txt
- **Google Account Help, "Get verification codes with Google Authenticator":** https://support.google.com/accounts/answer/1066447?hl=en

| claim | kind | source and what it says |
|---|---|---|
| Airplane mode on. Your code still works. | documented (illustrated) | Google Help: "The Google Authenticator app can generate one-time verification codes for sites and apps that support Authenticator app 2-Step Verification."; "You can still generate codes without an internet connection or mobile service." The phone is our illustration. |
| At setup, your phone and the server save the same secret key | documented | RFC 6238 R2: "The prover and verifier MUST either share the same secret or the knowledge of a secret transformation to generate a shared secret." |
| Every thirty seconds, both mix that key with the clock | documented + measured | RFC 6238 §4: "X represents the time step in seconds (default value X = 30 seconds)"; "T = (Current Unix time - T0) / X"; "TOTP = HOTP(K, T)"; §5.2: "We RECOMMEND a default time-step size of 30 seconds." R1: both "MUST know or be able to derive the current Unix time". Our `totp.mjs` does exactly this. |
| Same key, same slot, same six digits | documented + measured | RFC 6238 §5.2: "An OTP generated within the same time step will be the same." RFC 4226: "Implementations MUST extract a 6-digit code at a minimum". Our test: phone = server at 11/11 readings, 6 digits. |
| No signal needed | documented + measured | Google Help, as above. Our test: `device.mjs` opens no sockets; the two processes share only the secret and the clock readings. |
| Our test: two programs that never talk, same codes | measured | `totp_test.mjs` part 3: two separate `device.mjs` processes; the same code at all 11 readings (the four slot codes above). |
| And the standard's test values: eighteen of eighteen | measured | RFC 6238 Appendix B: our code matches all 18 published values (SHA-1/256/512 seeds from Appendix A). Also RFC 4226 Appendix D: 10/10. |
| Building the check? Accept one slot back for late codes | documented + measured | RFC 6238 §5.2: "We RECOMMEND that at most one time step is allowed as the network delay." Test case 3: a code shown at 09:00:58 and checked at 09:01:10 is accepted (step −1). |
| but never the same code twice | documented + measured | RFC 6238 §5.2: "The verifier MUST NOT accept the second attempt of the OTP after the successful validation has been issued for the first OTP". Test case 4: that late code again is rejected, "already used". |

Also read (not quoted in the video): Google Help on time sync, "The time correction setting is no longer available in version 7.0. The app now uses the time setting on your operating system." and, under "Fix an incorrect code", "The time on your device is synced and correct for your local time zone." Our test case 6 (phone clock 2 minutes fast → rejected) shows why. Google's "Key Uri Format" wiki page returned HTTP 403 and was not used.

**Illustrative, not claims:**
- **The phone screen** is our own generic "Authenticator" design with a "Demo account". It does not reproduce Google Authenticator's (or any app's) UI, icons or fonts.
- **The server's "expects" panel, the key cards and the step tokens** picture the mechanism. "Expects" stands for the verifier computing the code itself.
- **The demo clock** starts at 09:00:16 and runs in real time, except in the "same slot" beat, where it hurries across 09:00:30 so both codes visibly change together.
- **The payoff timeline** shows the code the server expects in each slot (the test's slot codes) and the accept window (this slot and one back).

**Deliberately not claimed:**
- that we tested a real phone, a real authenticator app or airplane mode (the measured part is our own TOTP in two Node processes);
- that every service uses 30-second steps, 6 digits or SHA-1 (the RFC allows others);
- anything about SMS codes, push approvals or passkeys;
- any security-strength, speed or failure-rate figure.

## Storyboard as built (6 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.78 | **1 Hook — frame zero (candidate A)** | **AIRPLANE MODE. / CODE WORKS?** One 3D phone in close-up: the amber pill lifts out on "Airplane" (0.10); the raised code plate 129 480 glows and the ✓ pulses on "code" (1.26); the slot bar drains; the phone wobbles on "How?" (2.27). The camera eases round the phone. |
| 2.78–6.42 | **2 Setup: the same secret key** | Blue wipe. Close on the phone, its code blank (`--- ---`): before setup there is no code. The camera pulls back (aim first) and the server drops in on "server" (4.38). The amber key card pops above them on "same" (5.16), glows on "secret", splits on "key" (5.91), and one copy hops into each device and docks there. **SAME SECRET KEY** |
| 6.42–9.72 | **3 Key + clock** | The camera pulls back and the timeline rises in front: four 30 s slots (09:00:00 … 09:01:30) that light one after another on "thirty". The clock marker appears on "seconds" (09:00:23). On "mix" (8.28) the slot's start time hops from the timeline into both devices; the keys glow on "key"; both code plates flip from blank to 129 480 on "clock" (9.11). **KEY + CLOCK** |
| 9.72–13.56 | **4 Same six digits** | The clock hurries across 09:00:30 and both plates flip to 884 421 together on "slot" (10.65). An "=" chip pops between them and both plates glow green on "six" (11.21). The airplane pill lifts out on "No signal" (12.27). **SAME 6 DIGITS**, then **NO SIGNAL NEEDED** |
| 13.56–20.19 | **5 Proof** | Blue wipe. Two 3D program windows, "device.mjs phone" and "device.mjs server". A red "no messages" chip on "never". On "same codes" the four slot rows (clock + code) pop in pairs with ✓ chips between them. The card "RFC 6238 published test values — 18 / 18 match" rises on "standard's" and its edge flashes green on "eighteen" (19.35). **NEVER TALKED**, **SAME CODES**, **18 / 18 MATCH** |
| 20.19–26.60 | **6 Payoff: the check** | Blue wipe to the timeline, now showing each slot's expected code and a "server clock 09:01:10" marker. **THE CHECK**. The accept window (blue slab + edges) covers this slot on "Accept" (21.39) and stretches one slot back on "back" (22.28). The late code 884 421 hops in on "late" and drops into slot 09:00:30 → ✓ on "codes" (22.91). **ONE SLOT BACK**. On "never" (23.70) the slot is stamped USED; the same code hops in again and is stopped with a red ✗ on "twice" (24.53), then bounces away. **NEVER TWICE** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Depth:** the bench is a real 3D set: the phone at the left, the server at the right, the timeline rail and its standing slot tiles in front. All are extruded boxes with sides and shadows. The cameras move with the story: a close-up for setup that pulls back as the server arrives, a wide bench for the timeline, a tighter view for the flip, and a raised view of the timeline for the payoff.
- **Physical beats:** a pill lifting out of a screen, a server dropping in, a key splitting and hopping into two devices, time tokens hopping from the timeline, split-flap code plates, tiles dropping into a slot, a USED stamp, a rejected tile bouncing away.
- **Camera fitting:** cameras were fitted with `fitcam.mjs` (principal point x 510) so the props fill x 120–900 below the headline. Pull-backs use an aim-leads-dolly path.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/totp.mjs`, `src/demo/device.mjs`, `src/demo/totp_test.mjs` and `demo/out/totp-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch;
- `src/fitcam.mjs`, rewritten for the bench;
- `src/color-extent.mjs`: now also reports the lowest pixel and amber-400, and takes a time range.

**Reused from english-35:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: new heading, seed 20261212, and a 7-scene chord list in A major.

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins (`crypto`, `child_process`, `fs`). `@napi-rs/canvas` 1.1.0 is pinned as before (`package.json`, `package-lock.json`).
- The phone, server, key, timeline, windows and all props: original drawings in code.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en and, as a second QA pass, small.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

The RFCs and the help page were only read. No paid APIs, Blender, secrets, personal data or other apps' files were used. The test made no network requests.

## QA (final exported MP4)
File `…/tensorblue-30s-english36-01.mp4` · SHA256 `3cab4f5721ad5c1142e81cd4f799c27cc4f867804956c2982941fe7638a3d642` · 6,521,981 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, sparse large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px in a phone grid, twice (above). Hook 2 lines, 4 words. Exported thumbnail 1080 × 1920, byte-identical to candidate A from the final scene (SHA256 `21cdc045…8d67`). MP4 frame 0 vs thumbnail: mean abs difference 1.46 per channel in the stage (y ≥ 480; H.264 only). The top differs by design: the video shows the first caption from frame 0, the cover shows the wordmark. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.54 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~188 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.8 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 16 groups pass: ink x 153–844, y 312–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0), every 2nd frame up to the CTA |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | The vital colours were sampled every 0.1 s over the whole video (300 frames): red-500 x ≤ 644, y ≤ 1175; green-400 x ≤ 904, y ≤ 1492; amber-400 x ≤ 707, y ≤ 1369. The future slot (09:01:30) is cut by the right edge in the bench shots; it carries no vital information. The rail's dark front edge dips below 1525 for a few frames as the timeline rises (6.7 s). |
| narration (ASR on the final file) | intelligible | **small.en:** 76/79 matched, **WER 3.8 %**; the only differences are number style ("30", "18 of 18") and "TensorBlue"; mean start drift 0.05 s. **base.en:** 75/79, WER 6.3 %: the same number style, "standards" without the apostrophe, and a repeated "twice." at 24.68 s (confidence 0.35, inside the spoken word, which ends at 25.05 s). Max drift 0.38 s (base.en) is "Follow", timestamped from 26.62 s; the voice track is digitally silent from 25.15 to 26.95 s and the CTA starts at 27.0 s. Max drift 0.29 s (small.en) is "Accept", timestamped late; the voice energy rises at 21.39 s (−25 dB vs −40 dB just before). |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s from the final file (two sheets of 30, viewed), `qa/contact-sheet-1fps.png`, `qa/transitions.png` (19 frames decoded from the MP4), and stills of every shot |

**Fixed during the build/QA:**
1. **Topic.** The proposal repeated english-19 (and the english-26 decline); replaced with TOTP after the history check.
2. **Length.** The first take ended at 30.85 s (L5 was 7.4 s). Four lines were tightened; speech now ends at 25.05 s.
3. **A measured payoff.** The test gained the case "that late code again" so "never the same code twice" is measured on exactly the code the video shows.
4. **Hook layout.** The first phone sat under the headline and the ✓ covered the last digit. The cameras were refitted with `fitcam.mjs`; the ✓ moved above the plate.
5. **Code size.** The bench codes were ~25 px tall. The phone and server moved closer, the mix camera was fitted to three slots, and the code font was enlarged.
6. **Airplane-pill glow bug.** A transparent fill is not supported by the shader, so the glow painted the pill black (found on the watch sheet). It is now a raised amber pill that lifts out of the screen.
7. **Collisions.** The clock label covered the docked key (marker lowered, key docked top-right); the "=" chip covered the server's code (moved into the gap); the USED stamp covered the slot's code (moved onto its time label); the replayed tile touched the clock label (label hangs right of its post).
8. **Entrances.** The server appeared as a thin sliver while scaling (depth isn't scaled), with its green LED at y 1637; it now drops in from above after the camera pulls back. The timeline briefly rose through the bottom zone; the rise is shorter and the pull-back faster.

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **No real phone or app was tested.** The behaviour of Google Authenticator comes from Google's help page. Our measured test is our own RFC implementation in two separate processes, checked against the RFC's published values.
- **Delivery.** There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
