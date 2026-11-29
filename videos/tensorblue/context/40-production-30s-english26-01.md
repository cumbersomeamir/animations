# 40 — Batch `2026-11-29-english-26` (batch26) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-11-29-english-26/tensorblue-30s-english26-01.mp4`, thumbnail `…/tensorblue-30s-english26-01-thumbnail.png`.
This file is copied to `production/30s/2026-11-29-english-26/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (29 Nov):**
- **Batch 25 is complete and pushed** (`373abf1`), and its files match the commit (no working-tree diff). Nothing in it was touched.
- **No batch-26 duplicate:** no `*english-26*` folder existed locally or on `origin/claude-video/tensorblue`.
- **Disk:** 27 GB free. Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 29 Nov 2026)
- **Proposed topic:** "How a video app swaps quality midstream without restarting": 3D segments and a buffer, verified with HLS primary documentation.
- **Rule:** "If already covered, choose a substantially different question in the established app genre and record the reason." Keep the latest approved visual style, branding and feedback; verify claims against primary sources.
- **Kept:**
  - the 2026-11-18 feedback: app development, real 3D depth, fun;
  - the exact current tensorblue.com branding;
  - upper captions at y 280–460;
  - nothing vital near the bottom/right UI;
  - one question, one mechanism.

## Topic decision (why the proposal was replaced)
- **Already covered by english-19** (`32-production-30s-english19-01.md`, 17 Nov): *"why a video turns blurry for a moment instead of freezing"*.
  - That episode covered adaptive bitrate streaming: chunks stored in several qualities, and the player picking each next chunk from its buffer level.
  - Swapping quality midstream without restarting is the same mechanism (segment-level switching between renditions). HLS was that episode's domain too.
- **Chosen instead:** *Why does "typing…" disappear by itself when the other person's phone dies?*
  - Discord's API documents a **Typing Start** event and **no stop event**; the indicator **expires after 10 seconds** unless sent again.
  - It's a concrete app-builder pattern: expiring signals instead of "off" messages, because a crashed or offline device can never send "stopped".
- **New to the channel.** english-20 (WhatsApp store-and-forward) covered **message delivery** and acknowledgment ticks, not presence. No episode covers typing or presence signals, expiry or heartbeats.
- **Different from batch25** (Spotify shuffle):
  - question: presence that cleans itself up, not perceived randomness;
  - setting: phones, an event card, a timer block, a timeline board and status chips, not song queues, coins and decks;
  - mechanism: an expiring signal plus refresh, not best-of-N candidates.

## Branding
Unchanged since the 27 Nov re-check of tensorblue.com:
- `#030610`, `#3B82F6`, `#D8E3F5` and `#B7C7DF`;
- red-500 `#FB2C36` (dead phone / does not exist / still on) and green-400 `#05DF72` (cleared / fresh), both site tokens;
- the accepted logo, wordmark and end card.

## The test (`src/demo/typing_test.py`; Python 3 stdlib)
- **What it is:** our own model of the documented rule. It is not Discord's code.
  - **Expiring signal:** shown until (last signal + 10 s). While typing, the signal is re-sent at most every **8 s**. **8 s is our choice**: Discord doesn't document its app's resend cadence, and the choice only needs to be under 10 s.
  - **On/off switch:** "start" when typing begins and "stop" when it ends, but a dead phone never sends "stop".
- **Scenario:** the friend types from 0 to 14 s, and then the phone dies mid-sentence. Sampled every 0.1 s over 60 s.

| design | signals sent | "typing…" after the phone died |
|---|---|---|
| expiring (10 s), re-sent every 8 s | **2** (at 0 s and 8 s) | cleared at 18 s: **4 s** after the phone died |
| on/off switch | 1 start, 0 stop | **still showing** at 60 s (46 s stale, and counting) |

- **Worst case for the expiring design:** 10 s of stale "typing…", if the phone dies just after a signal.
- `scene.mjs` reads the numbers from `demo/out/typing-test.json` and stops if they change.

## Final script (as spoken; 79 words incl. CTA, 29.55 s; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.13 | Their phone died mid-sentence. Why did typing vanish? |
| L2 | 3.43–6.68 | Discord has a started typing event, but no stopped one. |
| L3 | 6.98–9.74 | Instead, the signal expires after ten seconds. |
| L4 | 9.99–12.00 | To stay on, it has to be sent again. |
| L5 | 12.25–13.94 | Stop or crash, and it runs out. |
| L6 | 14.24–17.17 | Our test: fourteen seconds of typing, two signals. |
| L7 | 17.42–21.74 | Four seconds after the phone died, it cleared. An on-off switch never did. |
| L8 | 22.04–22.83 | Building chat? |
| L8B | 23.23–25.96 | Make status expire, and resend it while it's true. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Pronunciation:** "Discord" → /dˈɪskˌɔɹd/ in misaki, so no override is needed; `[Tensorblue](/tˈɛnsəɹblˌu/)` is the accepted override.

**Edits:**
- The first draft ran 28.1 s of speech; the hook, L5, L6 and L7 were shortened.
- **"Building chat? Make status…"** was first one line, and ASR heard "Building chat **makes** status…". The question became its own line with a 0.4 s pause, and ASR now hears "Building chat. Make status expire…".

## Source → claim map (read 2026-11-29; raw docs, quotes verbatim)
| claim | kind | source and what it says |
|---|---|---|
| Discord has a "started typing" event | documented | **Discord Developer Docs, Gateway Events** https://docs.discord.com/developers/events/gateway-events — receive-events table: "Typing Start \| User started typing in a channel"; section *Typing Start*: "Sent when a user starts typing in a channel." |
| …but no "stopped" one | documented (by its absence) | the same page's full list of gateway events (91 headings) has **Typing Start** and no typing-stop event; the channel docs describe only the Typing Start route |
| The signal expires after ten seconds | documented | **Discord Developer Docs, Channel resource — Trigger Typing Indicator** https://docs.discord.com/developers/resources/channel: "Post a typing indicator for the specified channel, which expires after 10 seconds. Returns a 204 empty response on success. Fires a Typing Start Gateway event." |
| To stay on, it has to be sent again | follows from the documented expiry | a signal that expires after 10 s must be re-sent to keep showing (our model re-sends every 8 s) |
| Stop or crash, and it runs out | follows from the documented expiry | no stop event is needed or sent; the 10-second expiry ends it |
| Our test: 14 s of typing, 2 signals; cleared 4 s after the phone died; an on/off switch never did | measured on our model | above |
| Building chat? Make status expire, and resend it while it's true | our advice, generalising the documented design | — |

**Illustrative, not claims:**
- the phones and their screens (generic chat: "Alex", "Sam", "Where are you?", a draft "On my way, I'll be th…"), the bubble, the timer block, the tokens, the board and the status chips;
- no Discord logo, UI or colours are reproduced. "TYPING START" is the documented event's name; "TYPING STOP" is shown as a ghost slot because it does not exist.

**Deliberately not claimed:**
- how often Discord's own app re-sends the signal;
- that every chat app uses 10 s;
- anything about Discord's server internals beyond the documented API.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.31 | **1 Hook — frame zero** | The friend's phone (back left) is dead: black screen, a red empty battery, slumped. Your phone (front right) shows "Alex · Where are you?", and a 3D typing bubble keeps bouncing in front of it. **PHONE DIED. / STILL TYPING?** (red / white). |
| 3.31–6.86 | **2 No stop event** | A solid blue **TYPING START** card lands at the cut. On "no", a dashed ghost **TYPING STOP** slot appears; a red ✕ badge pops on "stopped", and the ghost drops through the floor. **NO STOP EVENT** |
| 6.86–9.87 | **3 Expires in 10 s** | The friend's phone (typing a draft) and a timer block appear; the bubble rides on the timer, which drains with a live countdown (10.0 → 7.6 s). **EXPIRES IN 10 S** |
| 9.87–12.13 | **4 Resend** | Two "typing" tokens hop from the friend's phone into the timer on "sent… again", and each refills it to 10.0 s. **RESEND TO STAY** |
| 12.13–14.12 | **5 Runs out** | On "Stop" the friend's phone dies; no more tokens. The timer drains through red to **0.0s** and the bubble pops on "out". **NO RESEND, GONE** |
| 14.12–17.30 | **6 Our test** | A standing board rises: a "typing" lane fills 0–14 s and the two signal tokens land at 0 s and 8 s; a "shown" lane fills alongside; ticks at 0/8/14/18 s. **14 S, 2 SIGNALS** |
| 17.30–21.92 | **7 Cleared** | A red ✕ marks the phone dying at 14 s; the "shown" lane grows on to 18 s and a green **+4s** pops on "cleared". On "on-off", a red "on/off" lane runs past the board's edge with **still on**. **CLEARED 4 S LATER** |
| 21.92–26.60 | **8 Payoff** | Three status chips ("typing…", "online", "in a call") ride their own timers. Tokens refresh the first two on "expire / resend / true"; "in a call" gets no refresh, drains and disappears. **EXPIRE + RESEND** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Thumbnail** (`tensorblue-30s-english26-01-thumbnail.png`): frame zero (without the caption) plus the logo and wordmark. **PHONE DIED. STILL TYPING?** (4 words).

## Provenance and licences
New this round:
- `src/scene.mjs`;
- `src/demo/typing_test.py` + `src/demo/out/typing-test.json`.

Reused from english-25:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `amber-extent.mjs` (dev helper), `requirements-audio.txt`;
- `mix.py`: heading, seed 20261129, a 9-scene chord list.

Licences and assets:
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper base.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english26-01.mp4` · SHA256 `1bd5dfbe81c070cc59b8a5feb7546e6dc61ee2d39c474eb1e4469c4a918f0a58` · 3,913,388 bytes.

| gate | target | result |
|---|---|---|
| frame zero | composed subject + 2–5 words, no fade/logo intro | dead phone + live typing bubble + "PHONE DIED. STILL TYPING?"; narration from 0.10 s, a sound at 0.00 s |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~0.84 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 1.8 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 13 groups pass: ink x 146–850, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels in 396 sampled frames |
| legibility | board / chip labels readable | checked on half-scale crops at 21.5 s and 24.5 s (lane labels, ticks, +4s, still on, chips, countdowns) |
| text density | ≤ one headline + caption | one kinetic headline at a time; each exits before its cut |
| narration (one ASR pass on the final audio) | intelligible | Every scripted word heard. 74/79 matched, WER 4.9 %: "10"/"14" as numerals, "re-send" split, "TensorBlue". Low confidence: "and" (0.52), "two" (0.59), "re" (0.36). Mean start drift 0.12 s. |
| ASR max drift | — | 1.28 s on "Follow" is a Whisper boundary in silence: voice RMS 0.0000 at 25.96–26.95 s, speech from 27.0 s |
| audio identity | ASR-checked audio = final audio | the ASR pass ran on this exact file (audio MD5 `c6bffffd…`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file, plus `qa/transitions.png` (25 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Caption width.** Two lines were too wide, and the guard threw; they were re-split.
2. **Missing glyph.** The red ✕ was a font fallback box (IDXB has no "✕"). The cross is now drawn as shapes, and the source asserts the glyph isn't used.
3. **Ghost card.** The ✕ covered "STOP" on the ghost card; it became a corner badge.
4. **Right edge.** The timer block reached x ≈ 1070 (right-side controls zone); it was recentred and narrowed to ≈ 990.
5. **Timeline.** It first lay flat at the bottom-left, cut off and small. It became a standing board with lane labels; that was then tightened so the "on/off" label wasn't cropped.
6. **Payoff.** The chips were clipped at the left edge, so the camera was recentred.
7. **Merged question.** "Building chat? Make…" was heard as "makes"; it was split with a pause.
8. **Empty openings.** Shot 2 opened with ~1 s of empty stage and the payoff with ~0.1 s; objects now enter at the cut.

**Known limits:**
- I can't listen here. Clarity rests on one ASR pass plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, crops, stills and pixel checks, not real-time playback.
- The test models the documented 10-second rule with our own resend interval; it does not measure Discord's app.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
