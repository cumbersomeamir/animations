# QA — Werbens English-35 30 s #01 "WHY GROW THIS?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-11-english-35/werbens-30s-english35-01.mp4`
**sha256:** `d3d85a0cc473dc165b8748e2b2b59591c8c7a98fb43b7bc471142ed1aa860b81` · 11,889,717 bytes · checked 2026-12-11
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english35-01-thumbnail.png` (1080×1920; sha256 `caeedd214486fe0248a0175218bddeabc6049c70673e0b4ec2e02146afbd9f1d`)
- `.jpg` (sha256 `1e89fe38479de5972f06cdaf0fc49ddaf15cfaffa037c95eb28de24e631ed43e`)
- Re-rendered after render 2 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG and to the candidate-B render
  used in the 160 px comparison.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch35 brief (ground it in campaign records; check delivered history for repeats; two truthful frame-0
covers compared at 160 px; immediate hook, visual proof, payoff, short app CTA).
**Topic:** the brief named the ALS Ice Bucket Challenge nomination mechanism. That repeats #31 English-29 "WHO'S NEXT?" (2026-12-02,
same angle: each person named who was next, with a 24-hour deadline), so it was replaced by a same-genre charity participation topic
not covered before: Movember, where the moustache itself makes taking part visible for a month and prompts the questions. See
`context/51` §2.
**Sources:** cited and quoted in `context/51` §4 — Movember's own history, article and FAQ pages and its Annual Report FY2006-2007.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~194 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render2.log`: video written in 537.4 s, EXIT 0, "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch35 brief)
**Frame 0** (`qa/frames/f000.jpg`): a close three-quarter view from the left of a white ceramic bust with a bushy ink-navy handlebar
moustache, on a dark stage with a mint-ringed plinth. "WHY GROW / THIS?" is set large on clear dark navy above the head. There is no
intro and no fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the moustache, the thing the headline asks about;
- immediate curiosity: an odd object (a big moustache on a bust) and a direct question;
- spare large text: 3 words, white + mint, with nothing behind them;
- palette: navy, teal, mint, white; the moustache in ink navy.

**Two candidates, compared at 160 px:**
- **The candidates:** A was frontal: the whole bust on its plinth with the donation jar beside it. B was a close three-quarter view
  from the left on the face and its moustache. Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone
  grid. A first pass had a thin moustache low on the face that read as a grin, and the jar was cut by the frame edge; the moustache was
  redrawn as a bushy handlebar tucked under the nose, the jar moved in and A re-solved before the comparison.
- **Why B won:**
  - the moustache is about twice the size at 160 px and reads at a glance; in A it is a small dark shape and the jar's heart label is
    too small to say "charity";
  - B has one focal point (the face); nothing competes with the headline;
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the camera pulls back to show the donation jar (0.3–2.1 s); a coin drops into it after "charity" (0.74–1.08 s);
- the moustache twitches on "moustache" (1.58 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.1 s | L1 "Why would a charity want your moustache?" 0.15–1.76 s. Pull back to the jar; coin in; twitch. |
| Super hook | 2.1–7.2 s | L2 "Movember's rule: on November first, start clean-shaven. Then grow it all month." 2.23–6.79 s. The calendar pops up at OCT 31 on "rule", flips to NOV 1 on "November"; the razor shaves the moustache off on "clean-shaven" (CLEAN-SHAVEN); on "grow it all month" the calendar runs NOV 1 → 30 while the moustache grows back from under the nose. |
| Build-up | 7.2–13.2 s | **L3 (7.39–8.83 s):** four people pop up on "new moustache"; question bubbles on "gets questions". **L4 (9.30–12.92 s):** speech rings from the moustache on "answer"; the questions flip to hearts (MEN'S HEALTH); on "reason to donate" a coin arcs from each person into the jar, which glows. |
| Proof | 13.2–22.9 s | **L5 (13.37–18.43 s):** 2006 REPORT chip; the DAY tiles slide in and the bust walks towards us along them, DAY 1 … 7; two people per day ask as it passes and get a heart once answered (TWICE A DAY). **L6 (19.01–22.65 s):** MOVEMBER'S COUNT chip; crane high as a crowd pops up round the path; a wave of light runs out through it (3,000,000+); the crowd sinks. |
| Payoff | 22.9–26.5 s | L7 "Make taking part visible. Give people a reason to ask." 23.15–26.26 s. The dais returns; the spotlight and ring switch on at "visible" (MAKE IT VISIBLE); a person pops up on "Give people", asks on "reason", and the question flips to a heart on "ask". |
| CTA | 26.5–30 s | L8 "Follow Werbens to decode how brands sell." 27.08–29.29 s. The stage clears at 26.45 s; the logo tile pops up 26.62–26.98 s; the wordmark appears at 27.53 s. |

**Claims** (tagged in `context/51` §4):
- **Documented (Movember FAQ and article):** start clean-shaven on 1 November and regrow the moustache through the month; Movember
  lasts one month; "each Mo is a conversation starter for men's health"; donating to a friend's Mo Space.
- **Documented (Movember history; Annual Report FY2006-2007):** grow moustaches, raise money and get people talking about men's
  health; participants "spread the word and raise funds through sponsorship donations".
- **Movember's own figures, attributed (Annual Report FY2006-2007, 2006 campaign awareness outcomes):** growers explained their new
  look "on average twice per day throughout the month" (L5, said as "Movember's report on 2006", 2006 REPORT chip), and the message was
  given "first hand to over 3 million people" (L6, said as "By its count", MOVEMBER'S COUNT chip). The report gives no method.
- **Hook question:** rhetorical framing (L1).
- **Advice:** L7.
- **Illustration:** all props. A generic bust, moustache, razor, calendar, jar, coins, people, tiles and crowd. No Movember logo,
  wordmark or campaign art; no real person; the crowd is illustrative (not one figure per person); seven DAY tiles stand for the month.
- **Not claimed anywhere:** money raised in 2006 or since; participant numbers; that the moustache caused a measured rise in donations.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. "Movember" uses a new phoneme override (`muːvˈɛmbɚ → moʊvˈɛmbɚ`). Pauses between lines (voiced segments):
0.45–0.60 s between L1–L7; 0.82 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** every script word is heard, in order: "Why would a charity want your moustache? Movember's rule, on November
  1st, start clean shaven, then grow it all month. A new moustache gets questions. Each answer is a talk about men's health and a
  reason to donate. Movember's report on 2006, growers had to explain it about twice a day. By its count, over 3 million people heard
  the message firsthand. Make taking part visible. Give people a reason to ask. Follow Wurbans to decode how brands sell." The only
  differences are spelling ("1st", "clean shaven", "firsthand") and the app name.
- **Per-line pass:** L3, L4, L5, L6 and L7 match word for word (5/5, 13/13, 12/12, 11/11, 10/10 as the checker counts tokens).
  - L1 6/7: "moustache" is written "mustache" (US spelling, same sound).
  - L2 10/13: the line's window (from 2.05 s) drops the opening "Movember's rule:" and writes "clean-shaven" as two words. The full-mix
    pass and the narration-only check both hear "Movember's rule".
  - L8 6/7: the app name "Werbens" is transcribed "Warbins" (full-mix pass "Wurbans"). This is the same known ASR limit with the
    established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.
- Render 1's mix gave the same transcript; render 2 uses the identical sound track.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 13 groups, each on screen for 1.65–3.13 s (the shortest is "over 3 million people…" second half of L6, 21.38–23.03 s,
and the first half of L1, 0.42–2.11 s, once the headline clears); the CTA group holds from 26.93 s to the end. Words brighten at their
onsets (Whisper timing plus `WORD_FIX` pins for L1–L8, read from the voiced segments of the envelope). `src/qa_caption_cover.mjs`
checks that the groups cover every script word in order, with no gap (`qa/caption-coverage.txt`: all words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.90 dBFS), LRA 1.9 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.6, music −31.6, foley −37.9 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley, no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span y 309–429 (inside the y 280–460 band). At most 2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 116–884, y 330–664, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 173–827, y 562–1457. None is in y < 300, none is under the caption,
  never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7). The
calendar, the razor, the people and their bubbles, the coins, the walkers and their bubbles, the payoff asker and the CTA tile all
stay below the caption pill. In the crane shot the far crowd and the far end of the path now fade into the navy before the pill (see
§7).

## 6. Brand (live app.werbens.com, re-checked 2026-12-11; `context/17`, `context/51` §3)
- The saved page snapshot is byte-identical to 2026-12-10.
- The dark-navy app theme and app palette are used throughout (teal / mint / white props; the moustache in the app's ink navy; the
  bust in white ceramic).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Movember logo, wordmark or campaign art; no real people and no platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s); the pull back, the coin drop and the twitch (0.3–2.1 s);
- the calendar popping up and flipping (2.88–3.78 s); the razor in, the shave and the razor out (4.1–5.3 s);
- the calendar running to NOV 30 while the moustache grows back (5.86–7.32 s);
- the people and questions (7.55–8.62 s); the rings and hearts (9.42–11.17 s); the coins arcing into the jar and the glow (12.0–13.0 s);
- the people sinking, the 2006 REPORT chip and the tiles sliding in (13.05–14.85 s);
- the walk: DAY 1–7, the two askers per day, their bubbles and the heart flips (14.9–18.85 s);
- the crane up, MOVEMBER'S COUNT, the crowd, the wave and 3,000,000+ (18.9–22.75 s); the crowd sinking (22.72–23.15 s);
- the dais returning, the spotlight, the asker, the question and the heart (22.95–26.3 s);
- the CTA tile (26.62 s) and the CTA hold to the last frame (27.0–29.97 s).

The dense sheets show the main moves every 2–4 frames:
- `qa/cuts.png`: 0.30–1.20 s (pull back, coin) and 4.10–5.30 s (shave);
- `qa/cuts-b.png`: 12.00–13.00 s (coins) and 14.53–15.87 s (tiles in, the start of the walk);
- `qa/cuts-c.png`: 22.67–23.57 s (the crowd sinking, the dais returning) and 24.80–26.97 s (the asker, the question, the heart, the CTA tile);
- `qa/cuts-crowd.png`: every 8th frame 18.67–23.73 s (the crane, the crowd, the wave, the fog fade below the caption pill, the crowd sinking).

Objects stay in frame through every move and no frame is empty. People and the calendar may be partly cut by the frame edge only
while they pass by or while the camera moves past them (the walkers on the path; the calendar at the left edge in the close shave
shot, 4.3–5.3 s).

**Reviews and fixes before the final render** (stills passes `build/s1`–`build/s6`, then renders 1–2):
- frame 0: the moustache redrawn as a bushy handlebar; the jar moved in; candidate A re-solved;
- stills passes: the calendar's flipping page showed mirrored text (now a blank back); the razor handle crossed the face (now angled
  down and towards the camera); the regrowth read as a smile (now grows out from under the nose); people and bubbles were cut by the
  frame edge and the bust's answer bubble reached the caption band (people moved in; the answer is now speech rings); the side-on walk
  was crowded (now a path running towards the camera); the spotlight was over-bright; labels sat over the head (shots reframed);
- a pre-render check caught one mid-line `//` comment that swallowed code;
- render 1's frame review:
  - in the crane shot (19.0–23.2 s) the far crowd and the far end of the path filled the top of the frame and sat behind the caption
    pill, and the busy lit crowd sat directly behind 3,000,000+. During that shot the fog now starts just behind the bust (near = the
    camera's distance to the bust + 0.15, far = + 1.8, blended in over 18.9–19.7 s and out over 23.0–23.4 s), and crowd places beyond
    z −2.3 (always fully fogged) were removed. The crowd now fades into the navy just below the pill, and the label sits on a darker
    background;
  - in the payoff (24.9–26.3 s) the asker was cut in half by the left frame edge and its bubble was 24 px from it. The asker moved in
    (x −0.27 → −0.25) and the payoff camera panned left (x −0.03); the asker's body is now fully in frame (left edge ≈ 65–94 px) with a
    73 px gap between its bubble and the bust's head.
  - compared frame by frame with render 1 (PSNR filter), render 2's picture changes only in frames 568–804 (MSE > 1: the crane shot and the payoff); frames 0–522 are bit-identical, and the other frames differ only by encoder noise (MSE ≤ 0.4).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: the delivered file. Its sound track is the same mix as render 1 (no timings changed).

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 37 earlier Werbens MP4s (including english-34, git blob `752867ef…`) match their committed git blobs; nothing was deleted or overwritten.
