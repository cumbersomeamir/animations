# 57 — English-41 (batch41, 2026-12-18) 30 s #01: "LIVE FROM / 39 KM UP" (how Red Bull Stratos turned a live event into a marketing story)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-18-english-41`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 40 had already been delivered and pushed (60bca6d); local and
  origin `claude-video/werbens` were both at 60bca6d with a clean tree.
- No batch 41 existed: no `2026-12-18-english-41` folder and no context/57.
- CLAUDE.md, `05-progress.md`, all topic records (`context/11` rows 01–42) and the app notes (context/17, 27) were read.
- The project was created from the english-40 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-18-english-41/werbens-30s-english41-01.mp4`.
- Thumbnail: `werbens-30s-english41-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch41, authorised 18 December 2026)
- **Topic:** how Red Bull Stratos turned a live event into a marketing story. Verify the campaign details; use the current
  app.werbens.com branding.
- **Check:** guard against repeated topics using the actual episode history. Keep the approved app-specific format and feedback.
- **Cover:** two truthful thumbnails compared at 160 px; the best is frame zero. A strong focal point, sparse text, an immediate hook,
  animated proof, a payoff and a short app CTA.
- **Sound and type:** English narration and upper safe-area English captions only; original or licensed music.
- **Deliver:** exactly 30.000 s, vertical 1080×1920, H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Push the
  MP4 and first-frame thumbnail to `claude-video/werbens`, preserving earlier outputs. MP4 path:
  `videos/werbens/production/30s/2026-12-18-english-41/werbens-30s-english41-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against the actual delivered history → not a repeat
- `context/11` rows 01–42 (every delivered episode) and `git grep -i` over the whole Werbens workspace for Stratos, Baumgartner,
  Red Bull, space jump, stratosphere, skydive, livestream / live stream and "concurrent": **no delivered episode covers Red Bull
  Stratos** or any other Red Bull campaign, and none is about a brand-owned live event. The only hits are English-34's own search-term
  list (context/50 §2 names "Red Bull" among the terms it searched for), not an episode. The brief's topic is used as given.
- Nearest neighbours, for the angle: English-40 (sponsor-made radio dramas) and other "brand-made content" episodes. This one is about
  a different mechanism — a brand staging and broadcasting its own live event, so the event itself is the media — with a different
  payoff ("Don't just buy the ad break. Be the event.").
- Nothing from another episode's sources, lines, visuals or camera grammar is reused. The camera grammar is new: "the column" (§7).

## 3. Brand re-check (facts; 2026-12-18, batch41)
- **Live site back.** `https://app.werbens.com/` was re-checked with the batch-31 check script (scratchpad `appweb-dl-1218`,
  2026-12-18 10:33 UTC) and once with curl: **HTTP 200**, redirect to `/app`; fonts Manrope / Space Grotesk; logo URL
  `/app/werbens-logo.svg`.
- The script's readout `app-info.json` is **byte-identical** to the last verified snapshot (`appweb-dl-1214`): the same colour table
  (navy `rgb(15,23,42)`, mint `rgb(240,253,250)`, teal `rgb(49,104,121)`, amber `rgb(245,158,11)`, white), fonts and logo URL.
- The live logo downloaded today (sha256 `816c1761552aa2aa8468b3313c2e83512924f838a54b0c560aabf00fe017fe9b`) is byte-identical to
  the committed `assets/brand/app-werbens-logo.svg`. Colour tokens are unchanged from English-40: dark navy, teal / mint / white, amber
  from the palette as an accent (the LIVE dot, tally lights, the crosses on the date tiles).

## 4. Facts used (verified 2026-12-18) — tagged
Each page was saved and read as text (scratchpad `e41/dl-*`); the quotes below are verbatim.
1. **YouTube Official Blog, "Mission complete: Red Bull Stratos lands safely back on Earth"** (Tim Katz, 14 Oct 2012; read
   2026-12-18):
   - "the world tuned in to Red Bull's YouTube Channel to see it all. At peak, you were watching more than 8 million concurrent
     livestreams of this mission";
   - "Following five years of preparations and a two-hour livestream on YouTube";
   - "for creating a livestream with the most concurrent views ever on YouTube";
   - records as stated that day: 128,100 ft, 119,846 ft, "Maximum vertical velocity: 833.9 mph (Mach 1.24)".
2. **Sports Video Group, "Red Bull Media House Takes Live Production to New Heights With Stratos Space Jump"** (16 Oct 2012; read
   2026-12-18):
   - "The Red Bull Stratos skydive teamed Red Bull Media House with a hodgepodge of production partners, including Flightline Films,
     Riedel Communications, Origin Digital, 3G Wireless, and others."
   - "the live feed of Baumgartner's 128,100-ft. free fall garnered a YouTube-record 8 million concurrent streams (280 digital
     syndication partners streamed it) and was picked up by 80 TV outlets in 50 countries."
   - "the event suffered from several weather-related delays, which only added to the buzz surrounding the Stratos jump. Originally
     scheduled for Oct. 9 and then Oct. 11, Baumgartner's capsule and the stratospheric balloon finally took flight from Roswell
     International Air Center in New Mexico on the morning of Oct. 14."
3. **Mashable, "Final Numbers Are In: Space Jump Breaks YouTube Record"** (Anita Li, 15 Oct 2012; read 2026-12-18): "more than 8 million concurrent live streams, YouTube said"; "had already set
   an online record before his jump when more than 7.1 million people tuned in to watch him on YouTube at once".
4. **Wikipedia, "Red Bull Stratos"** (read 2026-12-18): "On 14 October 2012, Baumgartner flew approximately 39 km into the stratosphere
   over New Mexico … in capsule N502FB carried by helium balloon"; on 9 October "the launch was aborted due to a 40 kph gust of wind
   at the launch site. The launch was rescheduled for the morning of 11 October"; the "edge of space" label used in the media is
   questioned (the Kármán line is at 100 km); "According to YouTube, the jump was viewed live by over 9.5 million users" (this differs
   from YouTube's own blog, so the lower, first-hand figure is used); the capsule is on display at the Steven F. Udvar-Hazy Center.
5. **Wikipedia, "Felix Baumgartner"** (read 2026-12-18): "The FAI ratified the three world records claimed by Austrian parachutist
   Felix Baumgartner for Maximum Vertical Speed without a drogue (#16669) 1357.6 km/h, Exit Altitude (#16670) 38969.4 m, and Vertical
   Distance of Freefall (#16671) 36402.6 m"; "the first human to break the sound barrier outside a vehicle"; he died on 17 July 2025.
6. **Not reachable / not used:** phys.org (the AP story) returned HTTP 403 and was not retried. A search-result snippet of the AP story
   ("more than 40 TV stations in 50 countries") was not read in full and is not quoted; it agrees on 50 countries.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "A live stream from 39 kilometers up." / LIVE FROM · 39 KM UP, 39 KM UP chip | **Documented, rounded** (exit altitude 38,969.4 m, "approximately 39 km"; the live feed of the 128,100-ft free fall) | 1, 2, 4, 5 |
| L2 | "The mission wore a drink brand's name: Red Bull Stratos." / RED BULL · STRATOS | **Documented** (the project was named Red Bull Stratos and shown on Red Bull's YouTube channel) | 1, 4 |
| L3 | "Red Bull's own media house produced the live show." / IN-HOUSE | **Documented, paraphrased** (Red Bull Media House led the live production, with named production partners) | 2 |
| L4 | "Weather delays only built the buzz." / OCT 9 ✕ · OCT 11 ✕ · OCT 14 ✓ | **Documented, near-exact** ("weather-related delays, which only added to the buzz"; Oct. 9 → Oct. 11 → Oct. 14) | 2, 4 |
| L5 | "In 2012, Felix Baumgartner jumped, and fell faster than sound." / 14 OCT 2012 chip, 1,357.6 KM/H chip | **Documented, exact** (14 Oct 2012; FAI-ratified maximum vertical speed 1,357.6 km/h, above the speed of sound) | 1, 4, 5 |
| L6 | "At peak, over 8 million live streams: a YouTube record then." / 8M+ STREAMS, YOUTUBE RECORD | **Documented** ("At peak … more than 8 million concurrent livestreams"; "the most concurrent views ever on YouTube"; "then" because it was the record at the time) | 1, 2, 3 |
| L7 | "TV stations in 50 countries carried it." / 50 COUNTRIES, a wall of 50 screens | **Documented** ("picked up by 80 TV outlets in 50 countries") | 2 |
| L8 | "Don't just buy the ad break. Be the event." / BE THE EVENT | **Practical advice** drawn from the case — not a measured result | — |
| — | capsule, balloon, suited figure, drink can, van, dish, tripod camera, TV wall, phones, chat bubbles, date tiles, rings, beam, chips | **Illustration** | Original generic props (§7): no Red Bull logo, can design or livery; no real capsule markings; the jumper is a generic suited figure with a visor band and **no face** (no likeness); the 30 phones and the chat bubbles illustrate the stream count and the buzz; the 50 screens stand for 50 countries (the 80 outlets are not drawn one by one); the 1M → 8M+ and 1 → 50 counters are story numbers |

**Not used:** the "edge of space" label (questioned); the 9.5 million figure; altitude records as still standing (the exit-altitude
record was later surpassed); any sales, brand-value or "most successful campaign" claim; numbers of views after the event; anything
about Baumgartner's death or other parts of his life (the treatment stays factual and respectful; nothing makes light of danger).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Spoken forms (`say`):** "39" is read "thirty-nine"; "2012" "twenty twelve"; "50" "fifty"; L6 is read "At peak, over eight million
  live streams. A YouTube record, then." (full stops for clearer pauses).
- **New phoneme overrides:** "Stratos" `stɹˈɑːɾoʊz` → `stɹˈætoʊs` (STRAT-ohs); "Baumgartner" `bˈɔːmɡɑːɹtnɚ` → `bˈaʊmɡɑːɹtnɚ` (BOWM-,
  the German vowel). The general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **ASR of the narration only (Whisper base.en, per line):** L1, L3–L8 word for word; L2 "The Mission War-a-Drink brand's name, Red
  Bull Stratos." (9 of 10: "wore a drink" run together); L9 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_FIX` pins onsets in L1, L2, L4–L9 from the pauses and stop closures of the 100 Hz envelope;
  `WORD_TEXT_FIX` relabels L2's run-together words ("wore", "a", "drink") and "Warbins" → "Werbens" in `words.json`; the caption text
  is the script text.

## 6. Final script (= final transcript) — 76 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: LIVE FROM / 39 KM UP) | L1 | 0.12–2.62 | A live stream from 39 kilometers up. |
| Super hook (the name) | L2 | 2.95–6.23 | The mission wore a drink brand's name: Red Bull Stratos. |
| Super hook (the producer) | L3 | 6.50–9.06 | Red Bull's own media house produced the live show. |
| Build-up (the delays) | L4 | 9.40–11.30 | Weather delays only built the buzz. |
| Proof (the jump) | L5 | 11.65–15.81 | In 2012, Felix Baumgartner jumped, and fell faster than sound. |
| Proof (the audience) | L6 | 16.20–20.01 | At peak, over 8 million live streams: a YouTube record then. |
| Proof (the reach) | L7 | 20.40–22.87 | TV stations in 50 countries carried it. |
| Payoff | L8 | 23.25–25.54 | Don't just buy the ad break. Be the event. |
| CTA | L9 | 26.95–29.27 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`). Both show the same truthful picture: a generic white capsule hanging under the balloon's
lines high above the Earth's curved horizon, a suited figure (no face) standing in its open door, a camera on a boom and a LIVE tag,
under "LIVE FROM / 39 KM UP".
- **A (chosen):** the capsule straight on, the figure framed in the door at the centre, the LIVE tag to the left, the headline on the
  dark sky above.
- **B:** a three-quarter view from the left, the capsule's shell filling the left half, the figure small on the step at the right.

First-pass fixes before the comparison: B's first framing (a close-up) put the white headline over the white capsule and the logo row
over the figure (re-framed as the three-quarter view); A's LIVE tag was small and overlapped the boom camera (enlarged, moved left);
the clouds and the Earth were too bright behind the headline (dimmed); the boom was shortened so its camera stays inside the frame.

Why A won:
- One strong focal point: at 160 px the symmetric capsule with the figure in the lit door reads at once; in B the figure is small and
  off-centre and the shell is a large blank shape.
- Sparse, legible text: both headlines sit on the dark sky, but B's LIVE tag sits on the door frame and its bright horizon line cuts
  across the capsule; B's boom camera is cropped by the right edge.
- It sets up the hook: from A the camera pulls back as the rings leave the boom camera and the 39 KM UP chip lands.

Both candidates were re-rendered after the stills passes, so `qa/thumbnail-phone-grid.png` shows the final scene. The exported
thumbnail is the final candidate-A render.

**Camera grammar (new): "the column".** One vertical line from the balloon down through the capsule and the clouds to a ground
station (a van with a dish, a tripod camera and a wall of 50 screens). The camera only rides up and down that line, or in and out
along it — never sideways: frame 0 at the capsule → pull back → the capsule and the can (the name) → crane down to the station
(in-house, the delays) → crane back up → fall with the jumper (faster than sound, the streams) → **cut** down the column to the TV
wall on "TV stations" (50 countries) → **cut** out to the whole column on "Be the event" for the payoff → the column sinks onto the
rising logo tile → **cut** to the CTA. The payoff shot holds the whole column at once (balloon, capsule, the figure under the canopy,
the station). The first two cuts replaced render 1's cranes, which dragged the falling figure through the caption band; the third
replaced render 2's camera move into the CTA, which flew through the balloon (§10). Side props are either fully in frame or out of the shot (the van and tripod were moved in;
the can and the chat bubbles were kept off the frame edges).

**Meaningful motion:**
- the LIVE tag pulses on "live"; broadcast rings leave the boom camera on "stream"; 39 KM UP on "39";
- a plain drink can (no logo) pops beside the capsule on "drink"; RED BULL / STRATOS on "Red"; the can sinks away;
- crane down the column; IN-HOUSE on "own"; the van's LIVE panel and the tripod's tally light on "produced"; a dashed signal runs from
  the boom camera down to the dish on "live show";
- three date tiles pop with a gust on "Weather"; OCT 9 and OCT 11 are crossed on "delays"; chat bubbles pile up on "buzz"; OCT 14 is
  ticked;
- crane back up; 14 OCT 2012 on "2012"; on "jumped" the figure leans out and dives; the camera falls with him; the shock cone and
  1,357.6 KM/H from "faster"; a soft ring on "sound";
- phones pop round the falling figure from "peak"; the counter climbs to 8M+ STREAMS on "8 million"; YOUTUBE RECORD on "YouTube";
- cut down to the station on "TV stations"; the TV wall powers up; the screens light one by one on "50 countries" (1 → 50 COUNTRIES);
  the dish beams the feed to the wall on "carried";
- every screen flips to AD on "ad break"; on "Be" the camera cuts out to the whole column; on "event" the screens flip back to the
  jump in a wave, the parachute opens and BE THE EVENT lands above the balloon.

**Respect.** Felix Baumgartner is a real person who died in 2025. He is named once, for the documented jump; he is drawn only as a
generic suited figure with no face; the fall is shown as a controlled dive and a parachute landing, with no crash, joke or danger
played for laughs.

**Sparse type.** At most one big label at a time: RED BULL / STRATOS · IN-HOUSE · 8M+ STREAMS · 50 COUNTRIES · BE THE EVENT (y
1268–1494, BE THE EVENT over the sky at y 562–672). Other text: the headline (frame 0 only), one chip at a time (39 KM UP · 14 OCT 2012
· 1,357.6 KM/H · YOUTUBE RECORD), the LIVE tags, the date tiles and the AD screens.

**Captions.** English, in the upper band y 280–460, with 17 groups (each on screen 0.84–3.2 s); every script word is in a group
(`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (D for the hook, B minor for the
name, G for the media house, A for the delays, F♯ minor 7 for the jump, B minor 7 for the streams, G for the TV wall, D add9 for the
payoff and CTA); event-tied piano notes (RED BULL STRATOS, IN-HOUSE, OCT 14, the jump, 8M+ STREAMS, 50 COUNTRIES, BE THE EVENT, CTA
spread); foley for tags, ticks, pops, whooshes, stamps, the gust, the fall, the soft boom, the rush of air, TVs powering on, the
chute's flap, chimes and the tile; −15 LUFS. New synthesised foley types: `air`, `gust`, `boom` (a soft, muffled pulse), `rush`,
`tvOn`. Seed 20261218.

**Brand.** Dark navy, the app palette (teal / mint / white; amber from the palette as an accent) and the unchanged logo on the CTA
tile and the thumbnail (§3: the live site was re-checked today and matches the last snapshot).

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (A) | the capsule under the balloon's lines, the figure in the door, the boom camera, LIVE tag; LIVE FROM / 39 KM UP |
| 0.42–2.85 | pull back | LIVE pulse (0.49); rings from the boom camera (0.67–1.7); 39 KM UP chip (1.16–2.85) |
| 2.85–6.3 | the capsule, closer | the can pops (3.72); RED BULL / STRATOS (5.02–6.3); the can sinks (6.12–6.42) |
| 6.3–9.3 | crane down to the station | IN-HOUSE (7.22–9.15); van LIVE panel + tally (7.91); signal down the column (8.52–9.45) |
| 9.3–11.45 | the station, low | date tiles + gust (9.43); OCT 9 ✕ (9.9), OCT 11 ✕ (10.12); chat bubbles (10.29–11.5); OCT 14 ✓ (11.3) |
| 11.45–13.95 | crane up to the capsule | 14 OCT 2012 (12.02–13.72); the figure leans out and dives (13.77) |
| 13.95–20.33 | falling with the jumper | shock cone + 1,357.6 KM/H (14.8–16.1); soft ring (15.4); phones (16.38–18.3); 8M+ STREAMS (16.94–18.72); YOUTUBE RECORD (18.82–20.1) |
| 20.33–24.73 | cut to the TV wall (frame 610) | wall on (20.43); screens light 1 → 50, 50 COUNTRIES (21.58–23.0); beam on "carried" (22.42); AD flip (24.1) |
| 24.73–26.55 | cut to the whole column (frame 742) | the chute opens (24.84–25.25); screens flip back to the jump; BE THE EVENT (24.84–26.5) |
| 26.55–30 | CTA | the column sinks onto the rising logo tile (26.55–26.9); cut to the CTA at frame 807 (26.9); the tile settles (27.05); wordmark (27.5) + tagline |

## 9. QA (details in `production/30s/2026-12-18-english-41/QA.md`)
Final export = render 3: `werbens-30s-english41-01.mp4`, sha256 `2a790508cd98c8dc…`, 9,714,602 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p, 30/1; AAC-LC 48 kHz stereo,
  ~192 kb/s; full decode with `-xerror`: 0 errors. The render log has no page errors (only driver performance notices).
- **Audio:** −15.0 LUFS integrated, true peak −1.9 dBFS, LRA 2.2 LU, flat factor 0; 0 NaN / 0 Inf in the float mix and stems;
  stems voice −21.0 / music −31.8 / foley −36.8 LUFS. The AAC stream is bit-identical in renders 2 and 3.
- **ASR (Whisper base.en on the final mix):** the per-line pass matches L1–L8 word for word (capitals and punctuation aside); the full
  pass hears "whether" for "Weather" (the per-line pass hears "Weather"); the app name is "Warbins" in both (the known limit).
  "Stratos" and "Baumgartner" are transcribed correctly.
- **Captions:** coverage complete (17 groups, 0.84–3.2 s each). The DOM check found 0 issues across all 900 frames: caption lines
  y 309–429 inside the y 280–460 band; labels y 562–1494; the headline in frames 0–12 only; one big label at a time.
- **Thumbnail:** byte-identical to the final candidate-A render in the 160 px grid; frame 0 PSNR 43.6 dB above the logo row.
- **Frame review** (transition and contact sheets, dense cut sheets, caption-band crops):
  - render 1's fixes: cuts on the spoken word to the TV wall and to the whole column (the cranes had dragged the falling figure
    through the caption band); a lower payoff framing; the OCT 14 tick on the corner; a merged caption group;
  - render 2's fixes: the cut to the CTA after the column sinks (the camera had flown through the balloon); two more merged groups;
  - left as is: the capsule behind the caption pill in the column cranes, the jump shot and the start of the fall (legible over the
    plain shell); the balloon's lines behind the pill in the hook and name shots; about 0.3 s of sky and cloud at 12.0 s in the crane
    up; overlapping chat bubbles at the station (the buzz).
- **Earlier outputs:** all 43 earlier Werbens MP4s match their committed git blobs.
- **Not done:** human listening, real-time viewing, phone playback.

## 10. Progress / provenance log (this round)
- Topic check: no delivered episode covers Red Bull Stratos (§2); the brief's topic is used.
- Sources read on 2026-12-18 and saved as text (§4). phys.org (AP) returned 403 and was not retried.
- Brand re-check: app.werbens.com HTTP 200 again; readout and logo byte-identical to the 2026-12-14 snapshot (§3).
- Narration synthesised (9 lines, 76 words, ends 29.27 s); two new phoneme overrides (Stratos, Baumgartner); `WORD_FIX` pins applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `air`, `gust`, `boom`, `rush`, `tvOn` in `src/audio.mjs`.
- Frame-0 candidates rendered and fixed (B re-framed; A's LIVE tag enlarged and moved; clouds and Earth dimmed; boom shortened);
  compared at 160 px; A chosen.
- Stills pass `build/st1` reviewed and fixed:
  - the capsule was raised (y 1.2 → 1.8) so the clouds sit well below it and the payoff shot can hold the whole column;
  - the LIVE tag was clipped by the left edge in the hook and the jump shot (moved in);
  - the NAME shot was too far away (closer);
  - the van and tripod were clipped at the frame edges in the station shots (moved in, the van scaled 0.85); the low station shot
    is wider; the TV wall is smaller;
  - the crosses on OCT 9 / OCT 11 hid the dates (thinner, slightly transparent);
  - the phones reached the frame edges (a tighter orbit);
  - BE THE EVENT sat on the canopy and the wall (moved to the sky above the balloon in a wider payoff shot);
  - the fall now stops at the chute and descends slowly under it.
- Stills passes `build/st2`–`build/st4`: the can and the chat bubbles kept off the right edge; labels moved inside the y 560–1500 label
  band (the DOM check had found RED BULL / STRATOS, IN-HOUSE, 8M+ STREAMS and 50 COUNTRIES reaching y 1506–1612, BE THE EVENT at 529).
- WIP commit 2f16176 pushed before the full render.
- Render 1 (full) reviewed with the transition and contact sheets and caption-band crops (`crop=1080:560:0:220`, every 4th frame):
  - the crane down to the TV wall (20.1–20.95) carried the falling figure up through the caption band, and the payoff pull-out
    (24.62–25.95) put the figure under the canopy behind the caption pill and ran the balloon's crown under BE THE EVENT. Both are now
    cuts on the spoken word (frame 610 "TV stations", frame 742 "Be"); the payoff framing is lower (target +0.1) and the label at
    y 618, so the balloon's crown stays about 50 px below the label;
  - the OCT 14 tick covered the date (now a small tick on the tile's corner);
  - the caption group "At peak," was on screen for 0.40 s (merged with the next group: "At peak, over 8 million / live streams:");
  - the cut whooshes were moved to the cuts in the cue sheet and the mix was rebuilt (`node src/audio.mjs`);
  - left as is: the capsule passes behind the caption pill during the two column cranes (6.3–6.7 s and 11.9–12.3 s), stays behind it
    in the jump shot (12.45–13.95 s) and leaves through it as the camera falls with the figure (13.95–15.6 s); the pill keeps the
    caption legible over the plain white shell (checked in full-resolution band crops); the balloon's load lines run behind the pill
    in the hook and name shots (0.4–6.3 s);
  - stills pass `build/st5` checked these fixes; DOM check 0 issues; WIP commit bd0cb33 pushed before render 2.
- Render 2 (full) reviewed the same way (`qa/transition-sheet.png`, `qa/cuts.png`, `qa/cuts-b.png`, band crops of 19.7–21.0 s and
  24.3–27.0 s every frame): the two cuts are clean and nothing crosses the caption band around them; BE THE EVENT stays clear of the
  balloon. One new issue: the camera move into the CTA (26.55–27.0) flew through the sinking balloon, which filled the frame for about
  3 frames (26.77–26.87 s). The payoff shot now holds while the column sinks onto the rising tile and cuts to the CTA at frame 807
  (26.9 s), once the column has gone (stills pass `build/st6`–`build/st7`). WIP commit 18ad2e7.
- Caption groups: "A live stream from" (0.62 s) and "The mission wore" (0.70 s) were short; each is now merged with the next group into
  one two-line caption (17 groups; the shortest is "Weather delays", 0.84 s). DOM check 0 issues. Render 3 was restarted for this
  (the first attempt was stopped early, before frame 100). WIP commit 66d426e.
- Render 3 is the delivered file; QA in §9 and `QA.md`. WIP commits pushed: 2f16176, bd0cb33, 18ad2e7, 66d426e.
