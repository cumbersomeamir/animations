# QA — Werbens English-32 30 s #01 "WHO POSTS RAW DATA?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-05-english-32/werbens-30s-english32-01.mp4`
**sha256:** `1694669f1c3c5edd45ffb583e6805b04df69591c137566b1adf6b44f63b60c64` · 6,796,328 bytes · checked 2026-12-05
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english32-01-thumbnail.png` (1080×1920; sha256 `85f3cfcf3335d955ffb749d88ab5863e10d24314f9dadd0ae8d9d6016494142a`)
- `.jpg` (sha256 `2e60f9e6a3c247bf6cc1aa40e83e49b6112004864ef0cce97ee277558374b279`)
- Re-rendered at the start of render 2 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch32 brief (verify the case; check past deliveries and use a materially different angle on a repeat; two
frame-0 candidates compared at 160 px).
**Topic:** how Spotify Wrapped turned personal listening data into something users wanted to share. It repeats #25 English-23
(Wrapped as identity sharing), so this episode takes a materially different angle: the card format and how it was produced. See
`context/48` §2.
**Sources:** cited and quoted in `context/48` §4 — Spotify's own engineering blog (Unwrapped 2019; The Audio Aura Story) and newsroom
(2021 Wrapped; Audio Aura; a decade of Wrapped; 2026 Wrapped Explained).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 402.2 s, EXIT 0, "PAGE ERRORS/WARNINGS:" empty. `build/page-log.txt`: only 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), the same as in batches 29–31 | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch32 art direction)
**Frame 0** (`qa/frames/f000.jpg`): a light raw-data sheet lies flat on a dark-navy table, seen from a high three-quarter angle. A
dark, card-shaped cut sits in it, and the teal card that came out of it stands up just behind the cut. "WHO POSTS / RAW DATA?" is set
large on clear dark ground above. There is no intro and no fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the teal card standing alone against dark navy;
- immediate visual tension: the card has come out of the data, and its empty cut is still in front of it;
- spare large text: a 4-word hook, white + mint, with nothing behind it;
- a palette restricted to navy, teal, mint and the light sheet.

**Two candidates, compared at 160 px:**
- **The candidates:** A was a frontal close-up of the standing sheet with the card half pulled out of its cut. B was the sheet lying
  flat with the card standing behind its cut. Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone
  grid. A first pass of both had the light sheet behind the headline; both were reframed so the headline sits on dark navy before the
  comparison.
- **Why B won:**
  - B's card is the only bright shape against dark navy; in A the card competes with the busy rows of the sheet behind it;
  - B shows the tension at once (the card is out, the hole is empty);
  - both headlines read at 160 px, but A's lower 60 % is a busy light sheet.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the sheet stands up behind the card while the camera pulls back (0.42–1.4 s), staying below the caption band;
- the card glows on "Spotify Wrapped" (1.55 s);
- on "turns it into cards" four more cards are dealt out of the sheet into a fan (2.5–3.12 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–4 s | L1 "Who posts raw data? Spotify Wrapped turns it into cards." 0.15–3.60 s. The sheet stands; the card glows; four cards are dealt into a fan; the sheet sinks. |
| Super hook | 4–7.6 s | L2 "In 2019, Wrapped moved into the app as stories." 4.18–7.29 s. A phone rises; 2019 chip; the fan flies into the app on "moved into the app"; close on the phone as the segmented story bar appears on "stories". |
| Build-up | 7.6–14.6 s | **L3 (7.78–9.75 s):** pull back as each story pops out of the phone as its own card (2 × 2); share badges on "shareable" (1 STORY, 1 CARD). **L4 (10.48–14.25 s):** crane up as towers of pre-made cards rise and mini cards stream into them (535 MILLION). |
| Proof | 14.6–21.9 s | **L5 (14.88–18.47 s):** one card rises; 2021 chip; six mood orbs; two grow on "two moods", fly in on "became", and the face blooms into a two-colour aura on "color aura" (TOP 2 MOODS). **L6 (18.98–21.66 s):** 2026 chip; the card flips into a trading card on "top artists"; two more fan out on "trading cards"; a sheen. |
| Payoff | 21.9–26.2 s | L7 "Don't send customers a report. Give each fact its own card." 22.23–25.60 s. The trading cards sink as a report slides in; it slams down on "report"; its pages peel off one by one and become cards with share badges (1 FACT, 1 CARD). |
| CTA | 26.2–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s. The stage clears at 26.2 s; the logo tile pops up 26.33–26.69 s; the wordmark appears at 27.55 s. |

**Claims** (tagged in `context/48` §4):
- **Documented (Spotify Engineering, Unwrapped 2019):** the first in-app Wrapped; a stories container; "the personalized, shareable
  card for each story and user"; a 42-hour job that pre-generated "around 535 million images" for launch traffic.
- **Documented (Spotify Newsroom):** 2019 "We built Wrapped directly into the Spotify app"; 2021 Audio Aura "based on your top two
  music moods"; 2026 "your top artists first appear on shareable trading cards".
- **Wording kept to the source:** L4 says "images", not share cards, because the source does not say which images the job made.
- **Advice:** L7.
- **Illustration:** all props. Generic card icons; the aura uses app-palette tints (amber + mint), not Spotify's six aura colours; the
  trading cards show a generic silhouette. No Spotify logo, app screens, Wrapped artwork, artist images or real data.
- **Not claimed anywhere:** any share count, reach or "viral" figure. None of the sources gives one.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (`src/words.json`):
- 0.58 s after the hook;
- 0.49–0.73 s between the later lines;
- 1.43 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **L3, L5, L6 and L7 match the script word for word** (7/7, 9/9, 9/9, 11/11).
- **L1 9/10 and L2 7/8:** the per-line pass writes "Wrapped" as "wrap" and "Rapped" (homophones). The full-mix pass writes "Spotify
  wrapped turns it into cards" and "In 2019, wrapped moved into the app". The captions show "Wrapped".
- **L4 4/6 as spoken:** "premade" for "pre-made" (one token for two script words); "535 million images" is exact.
- **L8 6/7:** the app name "Werbens" is transcribed "Warbins" (the full-mix pass gives "Wurbins"). This is the same known ASR limit
  with the established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 10 groups, each on screen for 0.98–4.38 s (the shortest is the first half of L1, 0.42–1.40 s, after the headline
clears). Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L1–L7, read from the voiced segments of the
envelope). `WORD_TEXT_FIX` relabels the "wrap" / "Rapped" tokens as "Wrapped".

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −2.0 dBFS (astats peak −1.98 dBFS), LRA 2.4 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −21.0, music −31.6, foley −36.8 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley, no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 128–872, y 293–447; the caption lines span x 158–842, y 309–429 (inside the y 280–460 band). At most 2
  lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 116–884, y 330–652, never with a caption or a label.
- **Labels:** the big labels span x 207–793, y 574–1456. None is in y < 300, none is under the caption, never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7):
- The sheet's swing-up (0.42–1.4 s) stays below the caption pill: measured on the final MP4 (frames 13–60, light pixels below
  y 470), its highest point is y 537 at 0.93 s, 90 px under the pill's bottom edge (447); standing, its top edge settles at y 678.
- The report slides in from the side at hover height (it no longer drops through the band).

## 6. Brand (live app.werbens.com, re-checked 2026-12-05; `context/17`, `context/48` §3)
- The saved page snapshot is byte-identical to 2026-12-04.
- The dark-navy app theme and app palette are used on every prop, including the aura tints.
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Spotify logo, colours, app screens or Wrapped artwork. No artist images, real people or platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts.png`, `qa/cuts-b.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s);
- the sheet standing up and the pull back (0.5–1.4 s); the glow and the deal (1.57–3.13 s); the sheet sinking (3.67 s);
- the phone rising, the 2019 chip and the fan flying into the app (4.2–6.5 s); the phone close-up and story bar (6.5–7.6 s);
- the pull back and the four pops with badges (7.6–9.6 s);
- the crane up over the towers and the mini-card stream (11.17–14.27 s); towers out (14.27–14.6 s);
- the aura card, chip, orbs, merge and bloom (14.6–18.53 s);
- the 2026 chip, the flip (edge-on for one or two frames at 20.0 s) and the trading-card fan with sheen (19.17–21.5 s);
- the trading cards sink as the report slides in (22.0–22.6 s); the slam; the peel into fact cards and badges (23.3–25.2 s);
- the stage clears (26.33 s) and the CTA holds to the last frame (27.67–29.97 s).

The dense sheets show the main transitions every 3–6 frames:
- `qa/cuts.png`: 0.40–1.20, 6.50–7.90 and 14.20–15.00 s;
- `qa/cuts-b.png`: 19.60–20.40, 22.00–23.00 and 25.80–26.80 s.

Objects stay in frame through every move and no frame is empty. At 26.33 s the fact cards are shrinking out about 0.1 s before the
CTA tile lands; this is transitional.

**Reviews and fixes before the final render** (stills passes `build/s1`–`build/s5`, then render 1):
- both frame-0 candidates were reframed (the light sheet sat behind the headline);
- the camera reaches the wide hook framing by 1.3 s so the standing sheet stays below the caption band;
- the fan was raised above the phone; a phone close-up shows the story bar;
- a tighter aura-card shot with a brighter pre-bloom face; a smaller, weaker aura glow (it washed out the frame at 18.2 s);
- a report close-up; the report slides in at hover height before it slams down;
- render 1 still had a nearly empty frame at 22.4 s (the trading cards gone, the report not yet in). The report now starts its slide
  as the trading cards begin to clear (21.95 s), and render 2 has no gap there.

**Renders:**
- render 1: the full render; superseded after the frame review for the 22.4 s gap (not delivered);
- render 2: the delivered file.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 34 earlier Werbens MP4s (including english-31 `418d42fb…`) match their committed git blobs; nothing was deleted or overwritten.
