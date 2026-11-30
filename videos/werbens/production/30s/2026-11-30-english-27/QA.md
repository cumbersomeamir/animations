# QA — Werbens English-27 30 s #01 "THE AD REPLIED?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-11-30-english-27/werbens-30s-english27-01.mp4`
**sha256:** `691a4defc683d16171614743ce9edbf576853351650fb836763c067457aabe8b` · 11,047,577 bytes · checked 2026-11-30
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english27-01-thumbnail.png` (1080×1920; sha256 `4d80e5cced5492c6b8a9dc4e2395a8eb7342a8935c5b3c9cbd08ace43c208741`)
- `.jpg` (sha256 `1d5f9e67500ae7e477b96719d4db28f9d48526d99ca1e55ddb916768c45baec4`)

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch27 brief.
**Topic:** how Old Spice turned viewer comments into personal video replies (not covered before; scoped to the response loop; see
`context/43` §2).
**Sources:** the campaign agency's own work page (Wieden+Kennedy) and the D&AD case study and archive entry (`context/43` §4). No
view, follower, sales or impression figures are used anywhere (they are self-reported and differ between sources).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~194 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 1489.0 s; `build/page-log.txt`: no console errors or warnings | PASS |

## 2. First frame + story structure + pacing (context/27 incl. §5)
**Frame 0** (`qa/frames/f000-firstframe.png`): a comment card (generic avatar + text bars) on a stand, an arrow down to a reply video
tile (play icon; the same avatar colour on its badge) on a plinth; headline "THE AD / REPLIED?" (3 words) over clean floor. The
camera angle was solved by projection so the comment wall and the stage are out of view. No intro, no fade. The same image is the
thumbnail, with the app logo row added.

| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.25 s | L1 "What if an ad answered your comment?" 0.15–1.73 s; a glow runs along the arrow on "answered", the card bounces on "comment". |
| Super hook | 2.25–6.6 s | L2 "In 2010, Old Spice did, with personal video replies." 2.28–6.10 s. The camera pulls back as the comment wall, posted wall, stage, teleprompter and camera rise from the floor and the host pops onto the stage. The card's avatar and the tile's badge glow together on "personal". Rewind (5.75–6.5 s): the card flies into the wall and the tile back into the camera lens. |
| Build-up + proof | 6.6–21.9 s | **L3 (6.63–11.02 s):** the card is picked, flies to the writers' desk, screens light and a script card rises; the script flies into the teleprompter; spotlight on "star"; REC on "camera". **L4 (11.53–13.95 s):** a 20-minute stopwatch reaches 10 on "10" and 15 on "15", and the 10–15 band fills (10–15 MIN); the reply tile pops out of the lens on "start" and docks on the commenter's card on "finish". **L5 (14.48–17.97 s):** star-badge cards glow and get their replies first; rings spread and a crowd of avatar dots lights up; new comment cards rise into the wall (BIG NAMES FIRST). **L6 (18.33–21.64 s):** 186 mini tiles fill the posted wall; two day markers light, then half of a third (186 REPLIES). |
| Payoff | 21.9–26.25 s | L7 "Answer fast, in public, and every reply invites more." 22.18–25.61 s. A high overview: the loop path draws, the posted wall glows on "public", replies run the loop and new comments rise (REPLY IN PUBLIC). |
| CTA | 26.25–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; stage sinks 26.25 s; logo tile 26.38–26.74 s; wordmark 27.55 s. |

**Claims** (tagged in `context/43` §4):
- **Documented** in the agency and D&AD records: 2010; personal video replies to fans' comments; writers selected comments and wrote
  answers, which went to a teleprompter for the character's actor; many replies took 10 to 15 minutes start to finish; the first
  hours went to influencers to spread the word and encourage others to comment; 186 replies in two and a half days.
- **Stated as the team's aim, not a measured result:** "Big names came first, to spread the word and invite comments."
- **Interpretation / advice:** "Answer fast, in public, and every reply invites more."

## 3. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (word timings, `src/words.json`): 0.36–0.55 s, and 1.42 s before the CTA.

**Final-mix ASR (Whisper base.en):** per-line windows:
- L1 7/7, L2 8/8, L4 7/7, L5 11/11, L6 9/9, L7 9/9.
- L3 12/13: "the ad's star" heard as "the ad star" (the possessive "s" is not separated; the word is on screen in the caption).
- L8 6/7: "Werbens" heard as "Warbins" (known; the name is on screen).

Apart from those two words, the whole-mix transcript matches the script, including "2010", "Old Spice", "10 to 15 minutes" and
"186 replies".

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§6).

**Captions:** 10 groups (shortest 1.44 s, L5 group 1); words brighten at their onsets (Whisper + `WORD_FIX` pins; `WORD_TEXT_FIX`
restores "ad's").

**Audio:** −15.0 LUFS integrated, peak −1.9 dBFS, LRA 2.6 LU, flat factor 0 (float mix and stems: 0 NaN/Inf). Stems: voice
−20.9, music −31.6, foley −36.2 LUFS. Same recipe as earlier episodes: held pads, piano cued to events, synthesised foley, no loops.

## 4. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
| Element | Measured | Allowed |
|---|---|---|
| Caption pill (text) | x 120–880 (text x 150–850), y 293–447 (text y 309–429), at most 2 lines | x 100–900 / y 280–460 |
| Frame-0 headline | 13 frames, x 197–803, y 330–652 | x 100–900 / y 230–1500 |
| Big labels, wordmark, tagline | x 137–863, y 574–1456 | x 100–900 / y 560–1500 |

All 900 frames were sampled: 0 captions outside, 0 elements outside, 0 overlaps, never two big labels, no headline conflicts, and
nothing in y 0–300 except the pill's top edge. Labels carry a dark drop-shadow halo for contrast (colours unchanged). Result: PASS.

## 5. Brand (live app.werbens.com, re-checked 2026-11-30; `context/17`, `context/43` §3)
Dark-navy hero theme and the app palette on the cards, tiles, studio props and labels. The logo tile uses the unchanged app logo
SVG (sha256 816c1761…); the wordmark is Space Grotesk 700 with the 135° gradient. No Old Spice logo, colours, packaging or imagery,
no actor likeness (the host is a generic pawn), no platform logos, no real names or handles.

## 6. Visual review of the final MP4 (frames as stills; `qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0; headline → caption; arrow glow (1.1 s)
- reveal: walls, stage and host rise (2.5–4.6 s); personal glow; rewind into the wall and the lens (5.3–6.2 s)
- pick (6.8–7.5 s); writers' desk and script card (8.0–8.8 s); spotlight, host and REC (9.6–10.7 s)
- stopwatch 0 → 10 → 15 with the band (11.6–13.4 s); tile out of the lens and docked on the card (13.7–14.0 s)
- star cards, rings, crowd and new comments (14.5–18.0 s)
- posted wall filling and day markers (18.7–21.3 s)
- overview loop and replies (22.7–25.2 s)
- stage sink, tile, wordmark, tagline (26.3–29.97 s)

Objects stay in frame through every move, no assets are missing, and the ending holds to the last frame.

**Render 1 was rejected after review** (kept in the scratchpad, not committed). Its stream checks passed (30.000 s, 900 frames,
0 decode errors, −15.0 LUFS), but on the comment-wall camera the reply tile docked on the commenter's card underneath the
"10–15 MIN" label, and "BIG NAMES FIRST" then covered that card (13.9–17.75 s). Render 2 reframes that camera so the wall sits
below the label band; everything else is unchanged. Render 2 is the delivered file.

## 7. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app.

## 8. Earlier outputs
All 29 earlier Werbens MP4s (including english-25 `498f69d9…` and english-26 `c5276aef…`) match their committed git blobs; nothing was
deleted or overwritten.
