# QA — Werbens English-41 30 s #01 "LIVE FROM / 39 KM UP" (final export = render 3)

**File:** `videos/werbens/production/30s/2026-12-18-english-41/werbens-30s-english41-01.mp4`
**sha256:** `2a790508cd98c8dc7246f38e8940b8378ddc548b9680ba037dc5aeb09264f9a4` · 9,714,602 bytes · checked 2026-12-18
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english41-01-thumbnail.png` (1080×1920; sha256 `b9fbe7ae0ded8ed6950c0f0148ecfa9e4b70ea7dd1a1d29fcf78d5f11c9ccaab`)
- `.jpg` (1080×1920; sha256 `4ae825725a66b5d59ecf6776141c4806f97ad4c8d84c77185b01a8c661bce188`)
- Rendered from the final scene (`build/thumb3/t_0.00.png`). It is byte-identical to the thumbnail rendered after render 2 (`build/thumb/`)
  and to the final candidate-A render in the 160 px grid (`build/candA/t_0.00.png`). Above the logo row it matches frame 0 of the MP4
  (PSNR 43.6 dB over y 0–1500; the difference is H.264 compression).

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch41 brief:
- verify the campaign details; guard against repeated topics using the actual episode history;
- two truthful thumbnails compared at 160 px, the best as frame zero; a strong focal point, sparse text;
- an immediate hook, animated proof, a payoff and a short app CTA;
- English narration and upper safe-area English captions only; original or licensed music.

**Topic:** the brief's topic, **how Red Bull Stratos turned a live event into a marketing story**, is not a repeat: no delivered
episode covers it (`context/57` §2; `context/11` rows 01–42 and a `git grep` over the whole workspace).
**Sources:** cited and quoted in `context/57` §4:
- YouTube Official Blog, 14 Oct 2012 (more than 8 million concurrent livestreams at peak; the most concurrent views ever on YouTube);
- Sports Video Group, 16 Oct 2012 (Red Bull Media House's live production with partners; 80 TV outlets in 50 countries; weather
  delays Oct 9 → Oct 11 → Oct 14 "only added to the buzz");
- Mashable, 15 Oct 2012 (more than 8 million concurrent streams; 7.1 million before the jump);
- Wikipedia, "Red Bull Stratos" and "Felix Baumgartner" (14 Oct 2012, Roswell; FAI-ratified 1,357.6 km/h and 38,969.4 m).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render3.log`: video written in 296.1 s, EXIT 0; "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch41 brief)
**Frame 0** (`qa/frames/f000.jpg`): a generic white capsule seen straight on, hanging under the balloon's lines high above the
Earth's curved horizon. A suited figure with a visor band and no face stands in its lit, open door; a camera on a boom points at him,
and a LIVE tag sits to the left. "LIVE FROM / 39 KM UP" (white + mint) is set large on the dark sky above. There is no intro and no
fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the capsule with the figure in its door — "live" and "39 km up" in one picture;
- tension: someone is about to step out, live, from the edge of the stratosphere;
- little text: 5 short words (+ the LIVE tag);
- truthful: the jump was streamed live from about 39 km; the capsule, figure and balloon are generic (no logo, livery or likeness);
- palette: navy, teal, mint, white; amber (from the app palette) only for the LIVE dot and the tally light.

**Two candidates, compared at 160 px:**
- **The candidates:** both show the same truthful picture: the capsule under the balloon's lines, the figure in the door, the boom
  camera and the LIVE tag, under "LIVE FROM / 39 KM UP".
  - A: the capsule straight on, the figure framed in the door at the centre, the headline on the dark sky above.
  - B: a three-quarter view from the left: the shell fills the left half, the figure small on the step at the right.
  - Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid.
- **First-pass fixes before the comparison:** B's first framing put the white headline over the white capsule (re-framed); A's LIVE
  tag was small and overlapped the boom camera (enlarged, moved left); the clouds and Earth were dimmed; the boom was shortened so its
  camera stays in frame.
- **Why A won:**
  - at 160 px the symmetric capsule with the figure in the lit door reads at once; in B the figure is small and off-centre and the
    shell is a large blank shape;
  - B's LIVE tag sits on the door frame, its bright horizon line cuts across the capsule, and its boom camera is cropped by the
    right edge.
- **Evidence:** `qa/thumbnail-phone-grid.png`, built from candidates re-rendered after the stills passes. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s while the camera pulls back (0.25–1.0 s); the LIVE tag pulses on "live" (0.49 s);
- broadcast rings leave the boom camera on "stream" (0.67–1.7 s); the 39 KM UP chip lands on "39" (1.16 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.75 s | L1 "A live stream from 39 kilometers up." 0.12–2.62 s. Pull back; LIVE pulse; rings from the boom camera; 39 KM UP. |
| Super hook | 2.75–10.3 s | **L2 (2.95–6.23 s):** closer on the capsule; a plain drink can (no logo) pops beside it on "drink"; RED BULL / STRATOS on "Red"; the can sinks away. **L3 (6.50–9.06 s):** crane down the column to the ground station; IN-HOUSE on "own"; the van's LIVE panel and the camera's tally light on "produced"; a signal runs down from the boom camera to the dish on "live show". |
| Build-up | 9.3–11.5 s | **L4 (9.40–11.30 s):** three date tiles pop with a gust on "Weather"; OCT 9 and OCT 11 crossed on "delays"; chat bubbles pile up on "buzz"; OCT 14 ticked. |
| Proof | 11.5–23.0 s | **L5 (11.65–15.81 s):** crane up to the capsule; 14 OCT 2012 on "2012"; on "jumped" the figure leans out and dives; the camera falls with him; shock cone + 1,357.6 KM/H from "faster"; a soft ring on "sound". **L6 (16.20–20.01 s):** phones pop round the falling figure from "peak"; the counter climbs to 8M+ STREAMS; YOUTUBE RECORD on "YouTube". **L7 (20.40–22.87 s):** cut down to the station on "TV stations"; the TV wall powers up; screens light one by one, 1 → 50 COUNTRIES; the dish beams the feed to the wall on "carried". |
| Payoff | 23.0–26.55 s | **L8 (23.25–25.54 s):** every screen flips to AD on "ad break"; on "Be" the camera cuts out to the whole column; on "event" the parachute opens, the screens flip back to the jump and BE THE EVENT lands above the balloon. |
| CTA | 26.55–30 s | L9 "Follow Werbens to decode how brands sell." 26.95–29.27 s. The column sinks onto the rising logo tile (26.55–26.9 s); cut to the CTA at 26.9 s; the tile settles (27.05 s); the wordmark appears at 27.5 s, then the tagline. |

**Claims** (tagged in `context/57` §4):
- **Documented, rounded:** about 39 km (exit altitude 38,969.4 m; the live feed of the 128,100-ft free fall) (L1 / frame 0; chip).
- **Documented:** the mission was named Red Bull Stratos and shown on Red Bull's YouTube channel (L2).
- **Documented, paraphrased (Sports Video Group):** Red Bull Media House led the live production, with named partners (L3).
- **Documented, near-exact (Sports Video Group; Wikipedia):** weather delays (Oct 9, Oct 11) "only added to the buzz"; launch Oct 14
  (L4; date tiles).
- **Documented, exact (Wikipedia; YouTube):** 14 Oct 2012; FAI-ratified maximum vertical speed 1,357.6 km/h, faster than sound (L5;
  chips).
- **Documented (YouTube; SVG; Mashable):** more than 8 million concurrent live streams at peak, a YouTube record at the time (L6).
- **Documented (Sports Video Group):** picked up by 80 TV outlets in 50 countries (L7). The 50 screens stand for 50 countries.
- **Advice:** L8.
- **Illustration:** all props. No Red Bull or YouTube logo, can design, livery or footage; the figure has no face. The phones and
  chat bubbles illustrate the count and the buzz; the counters are story numbers.
- **Not claimed anywhere:** "edge of space"; the 9.5 million figure; records as still standing; any sales or brand-value effect;
  anything about Baumgartner's later life.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only.
- Spoken forms: "39" is read "thirty-nine", "2012" "twenty twelve", "8 million" "eight million", "50" "fifty"; L6 is read with full
  stops ("At peak, over eight million live streams. A YouTube record, then.").
- New phoneme overrides: "Stratos" (`stɹˈɑːɾoʊz` → `stɹˈætoʊs`) and "Baumgartner" (`bˈɔːm…` → `bˈaʊm…`).

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Per-line pass:** L1–L8 match the script word for word (L2 "The Mission wore a drink brand's name. Red Bull Stratos."; L6 "At
  peak over 8 million live streams. A YouTube record then."; differences are capitals and punctuation only); L9 "Follow Warbins to
  decode how brands sell." (the app name).
- **Full-mix pass:** "a live stream from 39 kilometers up. The Mission wore a drink brand's name, Red Bull Stratos. Red Bull's own
  media house produced the live show, whether delays only built the buzz. In 2012, Felix Baumgartner jumped and fell faster than
  sound. At peak over 8 million live streams, a YouTube record then. TV stations in 50 countries carried it. Don't just buy the ad
  break. Be the event. Follow Warbins to decode how brands sell." Apart from punctuation, the differences are "whether" for "Weather"
  (a homophone; the per-line pass hears "Weather") and the app name.
- **Every script word is heard in at least one pass, except the app name.** "Werbens" is transcribed "Warbins". This is the known ASR
  limit with the established brand pronunciation; the caption and the wordmark spell it correctly. "Stratos" and "Baumgartner" (new
  phoneme overrides) are transcribed correctly in both passes.
- The AAC stream is bit-identical in renders 2 and 3 (MD5 `b37131328bda78d833eb709dbe10f634`), so the audio checks apply to the
  final file.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 17 groups, each on screen for about 0.84–3.2 s:
- the shortest is L4's "Weather delays" (9.33–10.17 s), on screen for as long as it is spoken;
- render 2's short groups "At peak," (0.40 s), "A live stream from" (0.62 s) and "The mission wore" (0.70 s) were each merged with the
  next group into one two-line caption;
- the first group waits for the headline (0.42 s); the CTA group holds to the end.
- Words brighten at their onsets: Whisper timing, plus `WORD_FIX` pins in L1, L2 and L4–L9 read from the pauses and stop closures of
  the envelope.
- `src/qa_caption_cover.mjs` checks that the groups cover every script word in order, with no gap (`qa/caption-coverage.txt`: all
  words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.91 dBFS), LRA 2.2 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −21.0, music −31.8, foley −36.8 LUFS (pre-mix levels; the mix is then normalised to −15 LUFS).

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types: `air`,
`gust`, `boom` — a soft, muffled pulse — `rush`, `tvOn`), no loops or samples. Seed 20261218. The mix was rebuilt once after render 1
(the transition whooshes moved to the new cuts); renders 2 and 3 use the same mix.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final scene and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 118–882, y 330–689, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 185–815, y 562–1494. None is in y < 300, none is outside the safe
  area, never two at once, no overlaps. (The first DOM check had found four labels reaching y 1506–1612 and BE THE EVENT at 529; all
  were moved inside before render 1.)

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in band crops (y 220–780).
- **Render 1:** the crane down to the TV wall carried the falling figure up through the pill (about 20.4 s), and the payoff pull-out
  put the figure under the canopy behind the pill (about 25.0 s) and ran the balloon's crown under BE THE EVENT. Both moves are now
  cuts on the spoken word (frames 610 and 742), and the payoff framing is lower.
- **Render 2:** band crops of 19.7–21.0 s and 24.3–27.0 s, every frame: nothing crosses the band around the cuts; BE THE EVENT stays
  clear of the balloon. The camera move into the CTA flew through the balloon (no caption on screen at that moment); now a cut.
- **Left as it is** (checked in full-resolution band crops; the pill keeps the caption legible over the plain white shell):
  - the balloon's load lines run behind the pill in the hook and name shots (0.4–6.3 s);
  - the capsule passes behind the pill during the two column cranes (about 6.4–6.7 s and 11.9–12.3 s), stays behind its top in the
    jump shot (12.45–13.95 s) and leaves through it as the camera falls with the figure (13.95–15.6 s).

## 6. Brand (app.werbens.com; `context/17`, `context/57` §3)
- On 2026-12-18 the live site was back: **HTTP 200** → `/app`; fonts Manrope / Space Grotesk; the check script's readout is
  byte-identical to the 2026-12-14 snapshot, and the live logo is byte-identical to the committed `assets/brand/app-werbens-logo.svg`
  (sha256 816c1761…).
- The dark-navy app theme and app palette are used throughout: teal capsule trim, van, wall and Earth; mint glows, rings, chips and
  labels; white capsule, suit, balloon and screens; amber from the palette only for the LIVE dots, tally lights and the crosses.
- The logo tile uses the unchanged app logo SVG. The wordmark is Space Grotesk 700 with the gradient.
- No Red Bull or YouTube logo, can design or livery; no real capsule or suit; no real person's face.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0, the headline-to-caption handover, the pull back, the LIVE pulse, the rings and 39 KM UP (0–2.85 s);
- the closer capsule shot, the can on "drink", RED BULL / STRATOS, the can sinking (2.85–6.3 s);
- the crane down the column, IN-HOUSE, the van's LIVE panel and tally on "produced", the signal down the column (6.3–9.3 s);
- the date tiles and gust, OCT 9 / OCT 11 crossed, the chat bubbles, OCT 14 ticked on the tile's corner (9.3–11.45 s);
- the crane up, 14 OCT 2012, the lean and dive on "jumped", the follow, the shock cone, 1,357.6 KM/H, the soft ring (11.45–16.2 s);
- the phones, the 8M+ STREAMS count, YOUTUBE RECORD (16.2–20.33 s);
- the cut to the TV wall at frame 610, the wall powering on, screens 1 → 50, 50 COUNTRIES, the beam on "carried", the AD flip
  (20.33–24.73 s);
- the cut to the whole column at frame 742, the chute opening, BE THE EVENT (24.73–26.55 s);
- the column sinking onto the rising tile, the cut to the CTA at frame 807, the wordmark and tagline, the hold to the last frame.

The dense sheets show the main moves every 1–4 frames:
- `qa/cuts.png`: 0.00–2.87 s (frame 0, headline out, the pull back, rings, 39 KM UP), 6.20–7.20 s (the crane down) and
  11.47–12.67 s (the crane up);
- `qa/cuts-b.png`: 20.00–20.60 s (the cut to the TV wall), 24.33–26.70 s (the cut to the whole column, the payoff) and
  26.77–29.97 s (the column sinking, the cut to the CTA, the wordmark).

Objects stay in frame through every move, except as noted below. Seen in motion only, and left as they are:
- the boom camera leaves through the right edge, and the capsule through the top edge, as the camera falls with the figure
  (14.5–16.4 s), and the clouds pass the lens in the cranes (6.7–6.9 s, 11.7–12.1 s; about 0.3 s of sky and cloud at 12.0 s);
- the capsule behind the caption pill in the cranes and the jump shot (§5);
- some chat bubbles overlap each other and the tripod at the right of the station shot (10.9–11.5 s; the buzz).

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st7`, then renders 1–3):
- frame 0 (before the comparison): B re-framed; A's LIVE tag enlarged and moved; the clouds and Earth dimmed; the boom shortened;
- stills pass 1: the capsule raised so the clouds sit well below it; the LIVE tag, van, tripod, can and phones moved inside the frame
  edges; a closer name shot and a wider station shot; thinner crosses on the dates; BE THE EVENT moved to the sky above the balloon;
- the DOM check: four labels moved up from y 1506–1612 and BE THE EVENT down from 529;
- render 1's review: two cuts on the spoken word in place of the crane to the TV wall and the payoff pull-out (§5); the OCT 14 tick
  on the tile's corner; the "At peak," caption merged; the mix rebuilt for the moved whooshes;
- render 2's review: the camera move into the CTA flew through the balloon (about 3 frames, 26.77–26.87 s); now the column sinks in
  the held payoff shot and the camera cuts to the CTA at frame 807. Two short caption groups were merged.

**Renders:**
- render 1: the first full render; superseded after the frame and band review (not delivered);
- render 2: superseded after its review (not delivered);
- render 3: the delivered file.
  - Against render 2 it differs only in frames 13–85 and 87–146 (0.43–4.87 s, the merged L1 and L2 caption groups) and 798–809
    (26.6–26.97 s, the cut to the CTA). 548 frames are identical, and the rest differ only by encoder noise (PSNR ≥ 50 dB).
  - The audio is identical to render 2's, and frame 0 is unchanged in all three renders.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).
- phys.org (the AP story) returned HTTP 403 and was not retried; a search-result snippet of it is not quoted. Every claim rests on the
  sources in `context/57` §4.

## 9. Earlier outputs
All 43 earlier Werbens MP4s (including english-40, `werbens-30s-english40-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten.
