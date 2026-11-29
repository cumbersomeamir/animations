# QA — Werbens English-26 30 s #01 "WHY GIVE IT AWAY?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-11-29-english-26/werbens-30s-english26-01.mp4`
**sha256:** `c5276aef122246ecae9429004c840f271ca4c2bc110690ec3fd53573f407fae2` · 10,953,317 bytes · checked 2026-11-29
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english26-01-thumbnail.png` (1080×1920; sha256 `f8e27bae5ab2d2d2d24a823018d9795ce83101dbe31c79081740684aa7b682fe`)
- `.jpg` (sha256 `57be36d7acab8fa151cff39154765c8babddb54d14eaf5961cb8f9b208901668`)

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch26 brief.
**Topic:** how the Michelin Guide gave motorists a reason to drive more (not covered before; see `context/42` §2).
**Sources:** Michelin-owned pages only (`context/42` §4). Pages that refused automated access were not used, and figures that
could not be verified were left out. No campaign results, sales or tyre figures appear anywhere.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 1298.5 s; `build/page-log.txt`: no console errors or warnings | PASS |

## 2. First frame + story structure + pacing (context/27 incl. §5)
**Frame 0** (`qa/frames/f000-firstframe.png`): a big tyre on a plinth and a small closed guidebook ("1900" and a car on the
cover) on a dark map table; headline "WHY GIVE / IT AWAY?" (4 words) in the dark space above. No intro, no fade. The same image is
the thumbnail, with the app logo row added.

| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3 s | L1 "Why did a tyre company give away a guidebook?" 0.15–2.40 s; the tyre nudges on "tyre company", the guide hops on "guidebook". |
| Super hook | 3–7.5 s | L2 "In 1900, the Michelin brothers made one free for motorists." 2.93–7.03 s; close on the cover, "1900" glows, a FREE tag pops on "free"; the cover opens, a small folded map lifts out of the guide, flips open and grows into the full map (6.75–7.75 s). |
| Build-up + proof | 7.5–21.9 s | L3 7.53–12.09 s: the road draws itself, blank posts rise, the car laps and the posts flip to fuel / garage / food / bed on their words. L4 12.58–14.08 s: top-down, two more cars join (MORE TRIPS). L5 14.58–18.08 s: tread macro, the tyre spins and the tread wears (TYRES WEAR OUT); the worn tyre rolls out as a new one drops in (17.75–18.2 s). L6 18.63–21.69 s: overview; a star pops over a far restaurant, the road extends off the map and a car drives it (WORTH A TRIP). |
| Payoff | 21.9–26.2 s | L7 "Don't just sell the product. Give people a reason to use it." 22.23–25.51 s: the tyre alone under a spotlight, then the guide, map, road, cars and star light up around it (SELL A REASON). |
| CTA | 26.2–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; stage sinks 26.25 s; logo tile 26.38–26.74 s; wordmark 27.55 s. |

**Claims** (tagged in `context/42` §4): 1900, the Michelin brothers, a free guide for motorists, poor and unsigned roads, and
listings of fuel, garages, restaurants and accommodation are documented on Michelin-owned pages. Stars date from 1926, and three
stars mean "worth a special journey" (also documented). "Easier trips mean more trips" and "more miles mean more tyres wearing
out" are spoken as interpretation and plain logic, not as measured results. There are no figures.

## 3. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Phoneme overrides: "Michelin" (/ˈmɪʃəlɪn/) and "Werbens".

Pauses between lines (word timings, `src/words.json`): 0.52–0.58 s, and 1.55 s before the CTA.

**Final-mix ASR (Whisper base.en):** per-line windows:
- L1 8/9 and L5 9/11: the only differences are US spellings, "tire"/"tires" for "tyre"/"tyres"; the words were heard correctly.
- L2 9/9, L3 13/13, L4 5/5, L6 8/8, L7 12/12.
- L8 6/7: "Werbens" heard as "Warbins" (known; the name is on screen).

Apart from those spellings and the brand name, the whole-mix transcript matches the script word for word, including "Michelin",
"1900", "unsigned" and "special journey".

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§6).

**Captions:** 11 groups (shortest 1.34 s, L5 group 1); words brighten at their onsets (Whisper + `WORD_FIX` pins).

**Audio:** −15.0 LUFS integrated, peak −1.9 dBFS, LRA 2.3 LU, flat factor 0 (float mix and stems: 0 NaN/Inf). Stems: voice
−21.0, music −31.7, foley −35.5 LUFS. Same recipe as earlier episodes: held pads, piano cued to events, synthesised foley, no loops.

## 4. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
| Element | Measured | Allowed |
|---|---|---|
| Caption pill (text) | x 101–899 (text x 131–869), y 293–447 (text y 309–429), at most 2 lines | x 100–900 / y 280–460 |
| Frame-0 headline | 13 frames, x 188–812, y 330–652 | x 100–900 / y 230–1500 |
| Big labels, wordmark, tagline | x 129–871, y 574–1456 | x 100–900 / y 560–1500 |

All 900 frames were sampled: 0 captions outside, 0 elements outside, 0 overlaps, never two big labels, no headline conflicts, and
nothing in y 0–300 except the pill's top edge. The widest pill ("so it listed fuel, / garages, food and beds.") sits 1 px inside
the band edges. Labels carry a dark drop-shadow halo for contrast (colours unchanged). Result: PASS.

## 5. Brand (live app.werbens.com, re-checked 2026-11-29; `context/17`, `context/42` §3)
Dark-navy hero theme and the app palette on the guide, map, road, cars, tyre and labels. The logo tile uses the unchanged app logo
SVG (sha256 816c1761…); the wordmark is Space Grotesk 700 with the 135° gradient. No Michelin logo, Bibendum, red cover, guide
typography or star artwork; every prop is original.

## 6. Visual review of the final MP4 (frames as stills; `qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0; headline → caption; tyre nudge and guide hop (0.4–1.9 s)
- close on the cover, FREE tag (4.0–6.0 s)
- pull-back over the open guide, folded map lifts out and grows (6.5–7.5 s)
- road draws, posts rise and flip (8.0–11.5 s)
- top-down laps (12.8–14.0 s)
- tread macro and wear (15.0–17.7 s)
- swap (17.9–18.2 s)
- overview, star, extension and drive (18.7–22.0 s)
- tyre alone, everything back (22.7–25.5 s)
- stage sink, tile, wordmark, tagline (26.3–29.97 s)

Objects stay in frame through every move, no assets are missing, and the ending holds to the last frame.

**Render 1 was rejected after review** (kept in the scratchpad, not committed). All its automated checks passed, but two shots
failed:
- **6.55–6.8 s:** the 0.42 × 0.26 folded map appeared at full size over the 0.13-wide guide and swung up through the close
  camera, so the frame showed only a flat grid. Now the folded map starts small inside the open guide and grows as it unfolds, and
  a camera key frames the guide and map together.
- **17.8–18.35 s:** the worn tyre left an empty plinth while the new tyre dropped in cut off at the top of the frame. Now the new
  tyre drops in while the worn one rolls out, with the two never closer than two tyre radii, and lands on T.swap[1]. The label
  ends at 18.15 s.

Render 2 is the delivered file.

## 7. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app.

## 8. Earlier outputs
All 28 earlier Werbens MP4s (including english-24 `1835159a…` and english-25 `498f69d9…`) match their committed git blobs;
nothing was deleted or overwritten.
