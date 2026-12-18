# 17 — Brand source for Hindi episode 03 (2026-11-03): app.werbens.com (MANDATORY per latest brief)

The latest user brief requires the visible colours and logo of **https://app.werbens.com** in the video ("not a guessed
palette or werbens.com substitute"). This file records that source and the exact values. It supersedes the palette and
logo decisions in `context/15` for episodes from `production/30s/2026-11-03-hindi-03/` on; context/15 stays as the record of
the Play listing / werbens.com inspection. Renderer, style recipe, motion, caption treatment and pacing are unchanged.

## Facts (inspected 2026-11-03 in headless Chromium; computed styles read from the live DOM)
- URL: `https://app.werbens.com/` → redirects to `https://app.werbens.com/app` (HTTP 200); page title "Werbens - Marketing
  Company and AI Content Platform". Visible header lockup: square **logo mark** + **"Werbens"** wordmark; light glass header
  over a dark-navy hero; mint/teal accents.
- **Logo file:** `https://app.werbens.com/app/werbens-logo.svg` (HTTP 200, image/svg+xml, 1388×812, viewBox 0 0 694 406;
  `<title>Werbens Logo</title>`, desc "Werbens angular W logo recreated from the original silhouette as clean SVG geometry").
  Geometry: rect fill **#7FE7DC** + angular W path fill **#316879**, drop shadows (#316879 @ 35 %, #5CE0D2 @ 25 %).
  Saved verbatim: `assets/brand/app-werbens-logo.svg` (sha256 816c1761552aa2aa8468b3313c2e83512924f838a54b0c560aabf00fe017fe9b).
- **Wordmark:** "Werbens" in **Space Grotesk 700**, 30.4 px, letter-spacing −1.216 px (−0.04 em), gradient text
  `linear-gradient(135deg, #7FE7DC, #316879)` (background-clip: text).
- **Fonts:** body Manrope; headings + wordmark Space Grotesk.
- **Colours (computed; most frequent first):**
  | Token | Value | Where seen |
  |---|---|---|
  | ink | **#0F172A** rgb(15,23,42) | main text (164 elements) |
  | mint-white | **#F0FDFA** rgb(240,253,250) | text on dark, light header tint |
  | deep teal | **#316879** rgb(49,104,121) | logo W, active nav text, Login button background, borders @ 8–12 % |
  | mint | **#7FE7DC** rgb(127,231,220) | logo field, accent text, gradient start |
  | teal | **#5CE0D2** rgb(92,224,210) | gradient mid, logo glow |
  | navy | **#0B1120** rgb(11,17,32) | dark sections / panels |
  | slate | **#64748B** rgb(100,116,139) | secondary text |
  | amber | **#F59E0B** rgb(245,158,11) | small accent text |
  | white | **#FFFFFF** | cards, header glass `linear-gradient(rgba(255,255,255,.88), rgba(240,253,250,.72))` |
  Hero headline gradient: `linear-gradient(135deg, #7FE7DC, #5CE0D2 50%, #FFFFFF)`; dark panels
  `linear-gradient(rgba(9,16,30,.94), rgba(8,20,34,.78))`.
- Not repeated anywhere (unverified marketing figures on the page): "97% brand voice match", "10,000+ creators", "50M+", etc.
- Note: the Google Play icon (context/15, violet #6435FC) differs from this web-app logo. Per the latest brief the video uses
  the app.werbens.com logo and palette; the Play icon is not shown in this episode.

## Decisions (applied in hindi-03)
- 3D hero accents: deep teal #316879 + mint #7FE7DC (lit bases pre-compensated for the accepted ACES renderer, measured in
  QA); negative space #F0FDFA / white; ink #0F172A; secondary #64748B; navy #0B1120 for dark props.
- Caption treatment unchanged (pill, size, word groups, brighten as spoken) — pill #0F172A @ 92 %, highlights #7FE7DC;
  the Devanagari captions use Noto Sans Devanagari 800 (Inter has no Devanagari glyphs).
- CTA: the app.werbens.com logo (SVG unchanged) on the accepted landing tile + the wordmark (Space Grotesk 700, −0.04 em,
  135° #7FE7DC→#316879 gradient). Amber is not used.

## Re-check 2026-11-04 (hindi-04)
app.werbens.com re-loaded: computed palette, wordmark styling and `werbens-logo.svg` (byte-identical, sha256 816c1761…)
unchanged. No token changes.

## Re-check 2026-11-05 (feedback-05)
Re-loaded again: palette, wordmark styling and logo SVG (sha256 816c1761…) unchanged. Amber #F59E0B is used only for clutter stickers.

## Re-check for english-06 (batch 2026-11-06; container clock 2026-11-05)
Re-loaded again: top-40 computed colour list identical, wordmark styling (Space Grotesk 700, −1.216 px, 135° #7FE7DC→#316879)
and logo SVG (sha256 816c1761…) unchanged. Amber #F59E0B is used only for the "25% FAT" card and the fat block.

## Re-check for english-07 (2026-11-06)
Re-loaded again: top-40 computed colour list identical, wordmark styling unchanged, logo SVG sha256 816c1761… unchanged.
Amber #F59E0B is used only for the fake "WAS ₹500" sticker and the "pricey" end of the gauge.

## Re-check for english-08 (batch 2026-11-07; container clock 2026-11-06)
Re-loaded again: top-40 computed colour list identical, wordmark styling unchanged, logo SVG sha256 816c1761… unchanged.
Amber #F59E0B is used only for the fake "ONLY 2 LEFT!" tag.

## Re-check for english-09 (2026-11-08)
Re-loaded again: top-40 computed colour list identical, wordmark styling unchanged, logo SVG sha256 816c1761… unchanged.
Amber is not used in this episode.

## Re-check for english-10 (2026-11-09)
Re-loaded again: top-40 computed colour list identical, wordmark styling unchanged, logo SVG sha256 816c1761… unchanged.
Amber is not used in this episode.

## Re-check for english-11 (2026-11-09)
Re-loaded again: top-40 computed colour list identical, wordmark styling unchanged, logo SVG sha256 816c1761… unchanged.
Amber is not used in this episode.

## Re-check for english-12 (2026-11-11) + colour-theme change
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to 2026-11-09, wordmark styling unchanged (Space
Grotesk 700, 30.4 px, −1.216 px, 135° #7FE7DC→#316879), hero headline gradient `linear-gradient(135deg, #7FE7DC, #5CE0D2 50%,
#FFFFFF)`, logo SVG sha256 816c1761… unchanged. Per the 2026-11-11 feedback ("change color theme and logo to actual
app.werbens.com … not … guessed light blue") the episode now uses the site's rendered **dark-navy hero theme** in every scene
(navy #0B1120 stage + fog, ink #0F172A plinths, deep teal #316879 / mint #7FE7DC accents, mint-white #F0FDFA props, dark-glass
caption pill with mint border, hero-gradient labels) instead of the light #F0FDFA studio; values and rendered measurements in
context/28 §3. Amber unused.

## Re-check for english-13 (2026-11-13)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to 2026-11-11; wordmark styling and hero-headline
gradient unchanged; Login button #316879; logo SVG sha256 816c1761… unchanged. The dark-navy hero theme (context/28 §3) is kept
in every scene; rendered values in context/29 §3. Amber unused.

## Re-check for english-14 (2026-11-14)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to 2026-11-13; wordmark styling, hero-headline gradient
and Login button #316879 unchanged; logo SVG sha256 816c1761… unchanged. Dark-navy hero theme kept in every scene (context/30 §3).

## Re-check for english-15 (2026-11-15)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to 2026-11-14; wordmark styling, hero-headline gradient
and Login button #316879 unchanged; logo SVG sha256 816c1761… unchanged. Dark-navy hero theme kept in every scene (context/31 §3).

## Re-check for english-16 (batch16, 2026-11-15)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-15 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Dark-navy hero theme kept in every scene (context/32 §3).

## Re-check for english-17 (batch17, 2026-11-15)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-16 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged (re-downloaded from https://app.werbens.com/app/werbens-logo.svg). Dark-navy hero theme kept
in every scene (context/33 §3).

## Re-check for english-18 (batch18, 2026-11-15)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-17 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Dark-navy hero theme kept in every scene (context/34 §3).

## Re-check for english-19 (batch19, 2026-11-17)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-18 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Dark-navy hero theme kept in every scene (context/35 §3).

## Re-check for english-20 (batch20, 2026-11-17)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-19 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Live feedback "only color theme and logo needs to be changed, take from app.werbens.com"
applied: dark-navy hero theme and the unchanged logo SVG in every scene (context/36 §3).

## Re-check for english-21 (batch21, 2026-11-18)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-20 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Live feedback "only color theme and logo needs to be changed, take from app.werbens.com"
applied: dark-navy hero theme and the unchanged logo SVG in every scene (context/37 §3).

## Re-check for english-22 (batch22, 2026-11-19)
Re-loaded again (HTTP 200 → /app): top-40 computed colour list identical to the batch-21 check; wordmark styling unchanged;
logo SVG sha256 816c1761… unchanged. Live feedback "only color theme and logo needs to be changed, take from app.werbens.com"
applied: dark-navy hero theme and the unchanged logo SVG in every scene (context/38 §3).

## Re-check for english-23 (batch23, 2026-11-21)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1121`): top-40 computed colour list identical to the batch-22 check;
wordmark styling unchanged (Space Grotesk 700, 135° #7FE7DC→#316879); logo SVG sha256 816c1761… unchanged. Live feedback
"only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, the card face uses
the app's 135° gradient, and the unchanged logo SVG is on the CTA tile and the thumbnail (context/39 §3).

## Re-check for english-24 (batch24, 2026-11-23)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1123`): top-40 computed colour list identical to the batch-23 check;
wordmark styling unchanged (Space Grotesk 700, 30.4 px, 135° #7FE7DC→#316879); logo SVG sha256 816c1761… unchanged. Live
feedback "only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, app palette
on every prop, and the unchanged logo SVG on the CTA tile and the thumbnail (context/40 §3).

## Re-check for english-25 (batch25, 2026-11-27)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1127`): top-40 computed colour list identical to the batch-24 check;
wordmark styling unchanged (Space Grotesk 700, 30.4 px, 135° #7FE7DC→#316879); logo SVG sha256 816c1761… unchanged. Live
feedback "only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, app palette
on the cooler, bottles and labels, the unchanged logo SVG on the CTA tile and the thumbnail (context/41 §3).

## Re-check for english-26 (batch26, 2026-11-29)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1129`): top-40 computed colour list identical to the batch-25 check;
wordmark styling unchanged (Space Grotesk 700, 30.4 px, 135° #7FE7DC→#316879); logo SVG sha256 816c1761… unchanged. Live
feedback "only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, app palette
on the guide, map, road, cars, tyre and labels, the unchanged logo SVG on the CTA tile and the thumbnail (context/42 §3).

## Re-check for english-27 (batch27, 2026-11-30)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1130`): top-40 computed colour list identical to the batch-26 check;
Space Grotesk on the page; logo SVG (https://app.werbens.com/app/werbens-logo.svg) sha256 816c1761… unchanged. Live feedback
"only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, app palette on the cards,
tiles, studio props and labels, the unchanged logo SVG on the CTA tile and the thumbnail (context/43 §3).

## Re-check for english-28 (batch28, 2026-12-01)
Re-loaded again (HTTP 200 → /app, scratchpad `appweb-dl-1201`): top-40 computed colour list identical to the batch-27 check;
Space Grotesk on the page; logo SVG (https://app.werbens.com/app/werbens-logo.svg) sha256 816c1761… unchanged. Live feedback
"only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy hero theme, app palette on the street,
stores, signs and labels, the unchanged logo SVG on the CTA tile and the thumbnail (context/44 §3).

## Re-check for english-29 (batch29, 2026-12-02)
Re-loaded (HTTP 200 → /app, scratchpad `appweb-dl-1202`, check script recreated after the container was re-provisioned): the leading
computed colours appear in the same order as in the batch-28 snapshot (#0F172A, #F0FDFA, #316879, #F59E0B, white…); the core palette is
present; Space Grotesk in use; logo SVG sha256 816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. (The
previous snapshot file was lost with the scratchpad, so the comparison is by colour order and palette, not a file diff.) Live feedback
"only color theme and logo needs to be changed, take from app.werbens.com" applied (context/45 §3).

## Re-check for english-30 (batch30, 2026-12-03)
Re-loaded with the batch-29 check script (HTTP 200 → /app, scratchpad `appweb-dl-1203`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-02 snapshot (`appweb-dl-1202`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the test bench, the unchanged logo SVG on the CTA tile and
the thumbnail (context/46 §3).

## Re-check for english-31 (batch31, 2026-12-04)
Re-loaded with the batch-30 check script (HTTP 200 → /app, scratchpad `appweb-dl-1204`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-03 snapshot (`appweb-dl-1203`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the press table, the unchanged logo SVG on the CTA tile and
the thumbnail (context/47 §3).

## Re-check for english-32 (batch32, 2026-12-05)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1205`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-04 snapshot (`appweb-dl-1204`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the card table (including the aura tints), the unchanged
logo SVG on the CTA tile and the thumbnail (context/48 §3).

## Re-check for english-33 (batch33, 2026-12-06)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1206`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-05 snapshot (`appweb-dl-1205`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the packing bench (amber only in the "rage" burst; kraft
for the cardboard), the unchanged logo SVG on the CTA tile and the thumbnail (context/49 §3).

## Re-check for english-34 (batch34, 2026-12-10)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1210`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-06 snapshot (`appweb-dl-1206`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the pub table (amber only in the clash spark; dark wood and
stout as natural materials), the unchanged logo SVG on the CTA tile and the thumbnail (context/50 §3).

## Re-check for english-35 (batch35, 2026-12-11)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1211`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-10 snapshot (`appweb-dl-1210`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the walking billboard (teal / mint / white; the moustache
in the app's ink navy, the bust in white ceramic), the unchanged logo SVG on the CTA tile and the thumbnail (context/51 §3).

## Re-check for english-36 (batch36, 2026-12-12)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1212`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-11 snapshot (`appweb-dl-1211`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette in the sketch studio (teal easels and curtain, mint rail and
accents, the graphite in the app's ink navy on off-white paper), the unchanged logo SVG on the CTA tile and the thumbnail (context/52 §3).

## Re-check for english-37 (batch37, 2026-12-13)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1213`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-12 snapshot (`appweb-dl-1212`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette in the showroom (teal / mint / white; the market cars grey,
the hero car mint, the worry cloud slate), the unchanged logo SVG on the CTA tile and the thumbnail (context/53 §3).

## Re-check for english-38 (batch38, 2026-12-14)
Re-loaded with the batch-31 check script (HTTP 200 → /app, scratchpad `appweb-dl-1214`): the saved `app-info.json` (status, computed-
colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the 2026-12-13 snapshot (`appweb-dl-1213`); logo SVG sha256
816c1761… unchanged and byte-identical to `assets/brand/app-werbens-logo.svg`. Live feedback "only color theme and logo needs to be
changed, take from app.werbens.com" applied: dark-navy theme, app palette on the goal meter (teal / mint / white; amber from the
palette, darkened, for the nuggets only), the unchanged logo SVG on the CTA tile and the thumbnail (context/54 §3).

## Re-check for english-39 (batch39, 2026-12-15)
Re-loaded with the batch-31 check script (scratchpad `appweb-dl-1215`) and once with curl: **HTTP 402**, `x-vercel-error:
DEPLOYMENT_DISABLED`, body "Payment required DEPLOYMENT_DISABLED" (2026-12-15 10:00 GMT). The page served no colours, fonts or logo,
so nothing could be re-measured; it was not retried and no workaround was used. Used instead: the last verified snapshot
(`appweb-dl-1214`, HTTP 200 → /app, byte-identical to 1213 and 1212) and the committed `assets/brand/app-werbens-logo.svg` (sha256
816c1761…, byte-identical to the live logo downloaded on 2026-12-14). Live feedback "only color theme and logo needs to be changed,
take from app.werbens.com" applied: dark-navy theme, app palette on the turntable (teal / mint / white; amber from the palette as an
accent on the door, chimney and coins), the unchanged logo SVG on the CTA tile and the thumbnail (context/55 §3). If the site stays
down, the next batch should say so again and keep using the last verified snapshot.

## Re-check for english-40 (batch40, 2026-12-16)
Re-loaded with the batch-31 check script (scratchpad `appweb-dl-1216`) and once with curl: **HTTP 402** again, `x-vercel-error:
DEPLOYMENT_DISABLED`, body "Payment required DEPLOYMENT_DISABLED" (2026-12-16 08:49 GMT). The script's colour and font readout
(black/grey text, "sf pro text" / Menlo, no logo) is of that error page, not the app, so it differs from the 2026-12-14 result and was
not used; nothing could be re-measured, it was not retried and no workaround was used. Used instead: the last verified snapshot
(`appweb-dl-1214`, HTTP 200 → /app) and the committed `assets/brand/app-werbens-logo.svg` (sha256 816c1761552aa2aa…, unchanged).
Live feedback "only color theme and logo needs to be changed, take from app.werbens.com" applied: dark-navy theme, app palette on the
set (teal / mint / white; amber from the palette as an accent on the radio dial, one sponsor bar, the apron band and the coins), the
unchanged logo SVG on the CTA tile and the thumbnail (context/56 §3). If the site stays down, the next batch should say so again and
keep using the last verified snapshot.

## Re-check for english-41 (batch41, 2026-12-18)
Re-loaded with the batch-31 check script (scratchpad `appweb-dl-1218`, 2026-12-18 10:33 UTC) and once with curl: **HTTP 200** again,
redirect to `/app`. The script's readout (`app-info.json`: colour table, fonts Manrope / Space Grotesk, logo URL
`/app/werbens-logo.svg`) is byte-identical to the 2026-12-14 snapshot, and the live logo downloaded today (sha256 816c1761552aa2aa…)
is byte-identical to the committed `assets/brand/app-werbens-logo.svg`. Nothing changed. Live feedback "only color theme and logo
needs to be changed, take from app.werbens.com" applied: dark-navy theme, app palette in the scene (teal / mint / white; amber from the
palette as an accent on the LIVE dots, tally lights and the crosses on the date tiles), the unchanged logo SVG on the CTA tile and the
thumbnail (context/57 §3).
