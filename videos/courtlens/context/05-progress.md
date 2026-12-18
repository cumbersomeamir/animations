# Progress

Rounds are listed newest first. Earlier rounds are preserved verbatim from previous Courtlens chats.
Context files: 06-style-test.md + 07-test-progress.md (2026-11-01 15 s style test), 08-series-format.md (durable
series format from 2026-11-02, newest direction), episodes/ (per-episode briefs; 2026-11-03 hindi-03 is Hindi).

## Round 2026-12-18 (english-41, batch 41): "No paper bill, no complaint?": a digital receipt is still proof

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at b9c8892
  - **no batch-41 folder or file locally or remotely**; no render active
- **Topic:**
  - **Not a repeat:** episodes 01–40 never cover a digital receipt as proof, the IT Act's recognition of electronic
    records, or who admits a consumer complaint.
    - Nearest neighbours are different questions: episode 16 (where/how to file, limitation), episode 23 (DigiLocker
      licence at a police check), episodes 10/32 (issuing a bill), episodes 01/04/38 (defective-goods refunds).
    - Filing location, e-filing and the time limit are not repeated.
  - **The brief's own question is answered (no),** limited to what the primary sources say:
    - IT Act 2000 **s.4**: a writing requirement is satisfied by an electronic record accessible for later reference
    - CPA 2019 **s.2(7)(i)** + Expl. (b): a buyer for consideration paid or promised, online or offline, is a consumer
    - CPA 2019 **s.36(2)**: the District Commission admits or rejects a complaint, after hearing the complainant
    - **payoff (INTERPRETATION):** keep the e-bill and the payment message; digital proof is still proof
  - **Not claimed:** any outcome; document-attachment rules; the BSA 2023 (official text unreachable).
  - Record: `context/episodes/2026-12-18-english41-digital-receipt-proof.md`.
- CHECKPOINT (commit 966f416, pushed): sources, narration, audio lines, timeline, scene, notes and the winning
  thumbnail.
- DELIVERED:
  - `production/30s/2026-12-18-english-41/courtlens-30s-english41-01.mp4`
    sha256 `7bb4a872fa2528e4d215a12fc1b424bf7a378a0addd09edde16da85ccfd24f2a` (25819985 bytes)
  - `courtlens-30s-english41-01-thumbnail.png`
    sha256 `4a35f6b1f29cabf54deaf3cc91ad8458955ad05a49ba63ff3c6ea82e3ba8b73c`
  - QA: `production/30s/2026-12-18-english-41/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-18-english-41/notes/LEGAL-SOURCES.md`)
- **IT Act 2000** (Gazette No. 27, 9 June 2000, via cca.gov.in, sha256 4e0dd7be…5f1514; Maharashtra Police copy
  matches, sha256 e806047c…3873e):
  - s.4: "such requirement shall be deemed to have been satisfied if such information or matter is— (a) rendered or
    made available in an electronic form; and (b) accessible so as to be usable for a subsequent reference"
  - s.2(1)(t): "electronic record" includes data "stored, received or sent in an electronic form"
  - s.1(4) exclusions (negotiable instruments, powers of attorney, trusts, wills, immovable-property contracts,
    notified classes) do not include bills or receipts
- **CPA 2019** (DoCA PDF, sha256 0ae7f82a…d50756):
  - s.2(7)(i) consumer = buys goods "for a consideration which has been paid or promised"; excludes resale/commercial
    purpose; Expl. (b) "includes offline or online transactions through electronic means"
  - s.36(2): "the District Commission may, by order, admit the complaint … or reject the same", not without hearing
    the complainant; s.36(3) deemed admitted if not decided in time
  - s.38(9): civil-court powers incl. production of documents and evidence on affidavits; s.49(1)/s.59(1) apply
    ss.35–39 to the State/National Commissions
- **SECONDARY only, not narrated:** BSA 2023 s.61/s.63 commentary. India Code served its script-only shell (sha256
  ff3cc0f5…a4a6c) and the e-Gazette host reset the connection.

### Creative decisions
- **Hook:** "No paper bill, no complaint?" (large two-line headline, min size 76; ink x 110–890 on the thumbnail).
- **One concrete example** carries every beat: a ₹3,499 mixer that cracks within a week, and an e-bill on a phone that
  the store stamps REJECTED. Amounts are stylised; no brand, store or payment app is shown; no map.
- **Script:** the first line-3 draft pushed speech to 27.3 s, so it was shortened (26.1 s total). Per-line ASR is
  word-perfect except the brand ("Courtlands").
- **Thumbnail A/B at 160 px** (vs episodes 39–40):
  - A = phone e-bill stamped REJECTED, cracked mixer bottom left (winner)
  - B = paper bill ✓ beside a smaller e-bill with ✕
  - A wins on subject contrast (RMS 0.223 vs 0.195), red focal mass (455 vs 168 px) and a single focal point;
    headline contrast 0.90 each. Exported PNG == A render (max diff 0).
  - A's stamp was enlarged (s 0.6 → 0.86) with a stronger glow first.
- **Beats:**
  1. frame zero
  2. rewind; mixer cracks; DAY 7; store counter; envelope → e-bill; REJECTED slams
  3. IT ACT card; paper BILL = e-bill (stamp knocked off); IN WRITING ✓
  4. CPA card; shield COVERED; rupee token ✓; online ✓ / offline ✓
  5. shop ✕ vs Commission; COMPLAINT flies over; ADMITTED ✓
  6. e-bill ✓ + PAID message ✓; glow; DIGITAL PROOF pill
  7. CTA
- **Stills review fixes (before the full render):** the IT-scene bill and phone, the Commission complaint sheet and
  ADMITTED stamp, and the payoff phone and bubble were enlarged; the payoff props moved up, clear of the pill.
- **Sound:** original pad (chords on v2c, store, v3, v4, v5, v6, digital, v9) + synthesized SFX. Mix gain 5.8 dB
  (a 6.0 dB test measured −15.8 LUFS; 5.8 dB measured −16.0, TP −2.4).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-18-english-41/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand41 candA.png; VARIANT=B node render.cjs thumb $S/cand41 candB.png
python3 -I $S/thumbcmp.py $S/cand41/grid.png $S/cand41/candA.png $S/cand41/candB.png <ep40 ep39 thumbs>
node render.cjs stills $S/st41b <times>; python3 -I $S/sheet38.py $S/st41b $S/st41b/sheet.png
node render.cjs thumb .. courtlens-30s-english41-01-thumbnail.png      # = A (default); pixel-identical to candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build41 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english41-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english41-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english41-01.mp4 ../courtlens-30s-english41-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- **Format:** 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- **Audio:**
  - −16.0 LUFS, LRA 2.9, true peak −2.5 dBFS
  - music bed present from frame 0 (−34.7 dB), in the hook gap (−35.7 dB) and the payoff→CTA gap (−33.1 dB);
    silent at the end (−91.0 dB)
  - 7/7 lines at +3 ms (similarity 0.950–0.983); CTA 26.95–29.90 s
- **ASR:** WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- **Captions:**
  - hook ink x 110–890, y 337–496 (intended large)
  - regular captions x 104–893, y 305–449, with no ink at y 452–470 in any frame
  - y<280 clear (darkest 204)
- **Frame zero:** vs the thumbnail, mean abs diff 1.62/255 (p99 9.0); the thumbnail is pixel-identical to the A render.
- **Render:** 900/900 frames in one pass (105.1 s); the contact sheet and 35 transition frames were reviewed with no
  defects found (≈0.3 s empty stages at 11.9 s and 16.5 s sit inside crossfades).

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **IT Act s.4 after the 2008 amendment:** checked against the 2000 Gazette text and Indian Kanoon (SECONDARY);
  India Code's consolidated copy was unreachable.
- **BSA 2023:** official text unreachable; not narrated.
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build41/frames` is deleted
  after delivery.

## Round 2026-12-16 (english-40, batch 40): "No cash, only UPI?": rupee notes are legal tender for a restaurant bill

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 9bc8d01
  - **no batch-40 folder or file locally or remotely**; no render active
- **Topic:**
  - **Not a repeat:** episodes 01–39 never cover a business refusing cash, legal tender, UPI-only counters or coin
    limits.
    - Nearest neighbours are different questions: episode 28 (cash-only wages) and episode 13 (torn-note exchange
      at a bank).
    - No bank-counter scene is used.
  - **The brief's own question is answered,** limited to what the primary sources say:
    - RBI Act **s.26(1)**: notes are legal tender anywhere in India
    - RBI FAQ: legal tender = for discharge of a debt or obligation
    - **exception:** coins of ₹1+ only up to ₹1,000 per transaction (Coinage Act s.6 via the RBI FAQ)
    - **payoff (INTERPRETATION):** once you've eaten, the exact amount in valid notes is a lawful way to pay
  - **Not claimed:** a penalty for refusing; pay-before-ordering digital-only counters; a duty to give change.
  - Record: `context/episodes/2026-12-16-english40-restaurant-cash-legal-tender.md`.
- CHECKPOINT (commit 016326a, pushed): sources, narration, audio lines, timeline, scene, notes and the winning
  thumbnail.
- DELIVERED:
  - `production/30s/2026-12-16-english-40/courtlens-30s-english40-01.mp4`
    sha256 `7303028c90666f6318069074fcff2e0943ee9171f4d9bbeece3167e57879a5f8` (24576002 bytes)
  - `courtlens-30s-english40-01-thumbnail.png`
    sha256 `334375d5be8df04620802b521dff4d9256278adbb1eccd00ca43c03f42d29798`
  - QA: `production/30s/2026-12-16-english-40/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-16-english-40/notes/LEGAL-SOURCES.md`)
- **RBI Act 1934 s.26** (RBI official text, sha256 a1356a2a…65f1):
  - (1) "every bank note shall be legal tender at any place in India in payment or on account for the amount
    expressed therein"
  - (2) a series can cease to be legal tender by Gazette notification
- **RBI FAQ "Indian Currency" Q2** (updated 15 Apr 2025, sha256 c4fdadb4…9d41b):
  - "Legal Tender is a coin or a banknote that is legally tenderable for discharge of debt or obligation"
  - coins of ₹1+ are legal tender "for any sum not exceeding one thousand rupee in any single transaction"; 50 paise
    up to ₹10; "anyone cannot be forced to accept coins beyond the limits"
- **RBI press releases:**
  - 17 Jan 2018: ₹10 coins in all 14 designs "are legal tender" (sha256 7c7a959a…0ca7)
  - 20 Nov 2016: accept coins "as legal tender in all their transactions" (sha256 0ea4a356…179b1f)
- **Coinage Act 2011 s.6:**
  - The India Code PDF could not be fetched: a 301 to a script-only shell, sha256 ff3cc0f5…a4a6c.
  - The limits are recorded via the RBI FAQ, as VERIFIED-OFFICIAL.
- **SECONDARY only, not narrated:** reports of a September 2026 legal notice to a cinema chain in Ahmedabad (disputed;
  no business is named in the video).
- **NOT FOUND:** a statutory penalty for refusing legal tender; any ruling on restaurants refusing cash.

### Creative decisions
- **Hook:** "No cash, only UPI?" (large two-line headline; ink x 114–883 on the thumbnail).
- **One concrete example** carries every beat: a ₹640 restaurant bill, your notes, a cashier's hand and a UPI ONLY
  stand. The banknotes are stylised colour blocks (₹500/100/20), not replicas. "Anywhere in India" is shown with
  location pins, not a map.
- **Script:** the first draft ran 29.5 s, so lines 4–6 were tightened to 24.9 s of speech. Per-line ASR is
  word-perfect except the brand ("Courtlands").
- **Thumbnail A/B at 160 px** (vs episodes 38–39):
  - A = notes under a big red no-cash sign (winner)
  - B = a hand pushing notes past a UPI ONLY stand
  - A wins on subject contrast (RMS 0.228 vs 0.192), red focal mass (3283 vs 698 px) and message; headline contrast
    0.89 each. Exported PNG == A render.
  - A's UPI stand was moved clear of the ring edge first, so its label reads.
- **Beats:**
  1. frame zero
  2. rewind; plate; BILL counts to ₹640
  3. notes slide up; UPI ONLY; the hand pushes them back; the no-cash sign slams
  4. RBI ACT card; ₹500 note; LEGAL TENDER; pins
  5. bill = notes; they merge ✓; VALID PAYMENT
  6. coins stack; ₹10 ✓; ₹1,000 limit line; the extra coin ✕; COINS: UP TO ₹1,000
  7. plate whisked away; tray; ₹500+₹100+₹20+₹20 counted to ₹640 ✓; LAWFUL PAYMENT
  8. CTA
- **Stills review fixes (before the full render):**
  - the law card now slams on as line 3 starts, so the stage is no longer empty at 7.6 s
  - the hook bill is larger (s 1.05) and sits higher
- **Sound:** original pad (chords on v2c, cashier, v3, v4, v5, v6, lawful, v9) + synthesized SFX. Mix gain 6.0 dB
  (a 7.0 dB test measured −15.1 LUFS; 6.0 dB measured −16.0).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-16-english-40/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand40 candA.png; VARIANT=B node render.cjs thumb $S/cand40 candB.png
python3 -I $S/thumbcmp.py $S/cand40/grid.png $S/cand40/candA.png $S/cand40/candB.png <ep39 ep38 thumbs>
node render.cjs stills $S/st40 <times>; python3 -I $S/sheet38.py $S/st40 $S/st40/sheet.png
node render.cjs thumb .. courtlens-30s-english40-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build40 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english40-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english40-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english40-01.mp4 ../courtlens-30s-english40-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- **Format:** 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- **Audio:**
  - −16.0 LUFS, LRA 3.8, true peak −2.4 dBFS
  - music bed present from frame 0 (−34.5 dB) and in the payoff→CTA gap (−34.3 dB)
  - 7/7 lines at +3 ms (similarity 0.950–0.984); CTA 26.95–29.90 s
- **ASR:** WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- **Captions:**
  - hook ink x 114–884, y 294–554 (intended large)
  - regular captions x 105–895, y 305–450, with no ink at y 452–470 in any frame
  - y<280 clear (darkest 204)
- **Frame zero:** vs the thumbnail, mean abs diff 1.61/255 (p99 6.3); the thumbnail is byte-identical to the A render.
- **Render:** 900/900 frames in one pass (133.2 s).
- **First full render rejected:** the cashier's hand entered through the y<280 zone (5.67–5.93 s), and a stray dot
  appeared at 12.6 s. The hand path was lowered and the notes fade in. The rebuild passes every check.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Coinage Act s.6:** recorded via the RBI FAQ because the India Code PDF was unreachable.
- **Scope:** pay-before-ordering digital-only terms, change-giving and penalties are not covered (notes only).
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build40/frames` is deleted
  after delivery.

## Round 2026-12-15 (english-39, batch 39): "No refund, ever?": a one-sided gym contract can be an unfair contract

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at ff5c9ae
  - **no batch-39 folder or file locally or remotely**; no render active
- **Topic:**
  - **Not a repeat:** episodes 01–38 never cover gyms, memberships, unfair contract terms or CPA 2019 s.2(46).
  - **The brief's literal question** ("Can an Indian gym refuse a copy of the membership agreement?"): no primary
    provision was found either way, so the video makes no claim about a right to a copy (recorded in LEGAL-SOURCES.md
    §0).
  - **Closely related, clearly supported scenario used:** the same agreement's one-sided "no refund, ever" term.
    - CPA 2019 **s.2(46)(ii)/(vi)** (unfair contract) + **s.49(2)** (a State Commission may declare it null and void)
    - payoff: get the full terms in writing before paying; keep every receipt
  - Record: `context/episodes/2026-12-15-english39-gym-no-refund-unfair-contract.md`.
- CHECKPOINT (commit 2e95484, pushed): sources, narration, audio lines, timeline, scene, notes and the winning
  thumbnail.
- DELIVERED:
  - `production/30s/2026-12-15-english-39/courtlens-30s-english39-01.mp4`
    sha256 `fec57c385dbe6c4fd695b52a36e2550c396068971ff35d43f1bae540f8709c4a` (26172056 bytes)
  - `courtlens-30s-english39-01-thumbnail.png`
    sha256 `8dbc75c8d6aea35095dec628b414716b68c54ac77565aaf50a17d3f6fdb68c37`
  - QA: `production/30s/2026-12-15-english-39/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-15-english-39/notes/LEGAL-SOURCES.md`)
- **CPA 2019** (DoCA official PDF, sha256 0ae7f82a…0756, identical to episodes 04/16/35/38):
  - s.2(46): an "unfair contract" has terms which "cause significant change in the rights of such consumer",
    including (ii) a penalty "wholly disproportionate to the loss occurred due to such breach to the other party" and
    (vi) "any unreasonable charge, obligation or condition which puts such consumer to disadvantage"
  - s.2(6)(i): a complaint may allege an unfair contract
  - s.47(1)(a)(ii): State Commission, unfair-contract complaints up to ₹10 crore; s.58(1)(a)(ii): National Commission
    above that
  - s.49(2): the State Commission "may also declare any terms of contract, which is unfair to any consumer, to be null
    and void" (s.59(2): the same for the National Commission)
  - s.69(1): two-year limitation (episode 16's notes)
- **Interpretation (labelled):** the 2021 Jurisdiction Rules revise only the general limits under the provisos, not
  the unfair-contract clauses.
- **NOT FOUND:** a primary rule obliging a gym to give a copy of its agreement.
- **SECONDARY only, not narrated:**
  - LiveLaw (10 Nov 2026): the NCDRC held a holiday-membership "no refund" clause one-sided and unfair (Country Club v.
    Sangeeth Bhadran)
  - news reports of gym refund orders by District Commissions

### Creative decisions
- **Hook:** "No refund, ever?" (large two-line headline; ink x 106–887 on the thumbnail).
- **One concrete example** carries every beat: a ₹18,000 prepaid 12-month gym membership card, a 12-month calendar
  (2 months used), a move to another city, and a NO REFUND stamp.
- **Script fix:** "the fine print says" was heard by ASR as "fine prints as", so it became "the contract says". All
  lines are word-perfect except the brand ("Courtlands").
- **Thumbnail A/B at 160 px** (vs episodes 37–38):
  - A = the red NO REFUND stamp on the gym card (winner)
  - B = a dumbbell pinning the ₹18,000 receipt
  - A wins on subject contrast (RMS 0.293 vs 0.251), red accent (702 vs 0 px) and message; headline contrast 0.87
    each. Exported PNG == A render.
  - The first A draft had the stamp over the price row; the card was redesigned with a clear lower half first.
- **Beats:** frame zero → rewind (stamp lifts, PAID ✓) → 12-month calendar, months 1–2 ✓ → the pin hops to a new city,
  ten months grey out → card back, fine print red, the stamp slams NO REFUND → CONSUMER PROTECTION ACT + a balance
  tipping to one side + UNFAIR CONTRACT → PENALTY bar vs tiny LOSS bar; a TERMS clause squiggled ✕ + ONE-SIDED →
  commission building, stamp strikes VOID + NULL AND VOID → PAY ₹18,000 held off, TERMS photographed ✓, RECEIPT ✓ →
  CTA.
- **Stills review fixes (before the full render):**
  - the stamp tool no longer passes through the caption band (it fades in at hover height)
  - the balance moved down and grew so it no longer touches the Act card
  - the VOID stamp has an opaque backing, and the tool swings in from the right instead of crossing the building
  - the payoff phone is larger, the flash is a radial glow instead of a hard-edged rectangle, and the finger exits
    fully off-screen
  - the LOSS / PENALTY labels were spaced apart
- **Sound:** original pad (chords on v2c, contract, v3, v4, v5, v6, writing, v9) + synthesized SFX. Mix gain 7.0 dB
  (a 6.0 dB test measured −17.0 LUFS; 7.0 dB measured −16.1).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-15-english-39/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand39 candA.png; VARIANT=B node render.cjs thumb $S/cand39 candB.png
python3 -I $S/thumbcmp.py $S/cand39/grid.png $S/cand39/candA.png $S/cand39/candB.png <ep38 ep37 thumbs>
node render.cjs stills $S/st39 <times>; python3 -I $S/sheet38.py $S/st39 $S/st39/sheet.png
node render.cjs thumb .. courtlens-30s-english39-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build39 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english39-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english39-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english39-01.mp4 ../courtlens-30s-english39-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- **Format:** 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- **Audio:**
  - −16.1 LUFS, LRA 3.3, true peak −2.4 dBFS
  - music bed present from frame 0 (−33.6 dB) and in the payoff→CTA gap (−32.0 dB)
  - 7/7 lines at +3 ms (similarity 0.943–0.983); CTA 26.95–29.90 s
- **ASR:** WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- **Captions:**
  - hook ink x 107–887, y 309–534 (intended large)
  - regular captions x 117–884, y 305–450, with no ink at y 452–470 in any frame
  - y<280 clear (darkest 205)
- **Frame zero:** vs the thumbnail, mean abs diff 1.71/255 (p99 9.3); the thumbnail is byte-identical to the A render.
- **Render:** 900/900 frames in one pass (138.5 s). Frame review (contact sheet, 34 transition frames) found no defect
  needing a re-render; the breath cuts at ~12.0 and ~17.0 s are recorded in QA.md.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Brief:** the literal "copy of the agreement" question has no primary rule found either way; the video states none.
- **Scope:** forum choice (District Commission for deficiency or UTP), fact-specific weighing and limitation are in
  the notes and caption only.
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build39/frames` is deleted
  after delivery.

## Round 2026-12-14 (english-38, batch 38): "No cover, no phone?": a forced add-on is a restrictive trade practice

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at b5438f2
  - **no batch-38 folder or file locally or remotely**; no render active
- **Topic:**
  - **Repeat:** the proposed "no-refunds sign for defective goods" question repeats **episode 04** (4 Nov, Hindi: a
    shop's "no refund" bill, CPA 2019 s.2(47)(viii), 30 days) and **episode 01** (2 Nov: the online version).
  - **Replacement:** a substantially different subject in the same genre (unfair conditions at the shop counter):
    - a **forced add-on / tie-in** (a phone sold only with the shop's ₹999 cover)
    - CPA 2019 **s.2(41)(ii)** (restrictive trade practice) + **s.39(1)(g)** (order to discontinue)
    - payoff: ask for the item alone; if refused, the National Consumer Helpline **1915**
  - Record: `context/episodes/2026-12-14-english38-forced-add-on-tie-in.md`.
- CHECKPOINT (commit 1322f34, pushed): sources, narration, audio lines, timeline, scene, notes and the winning
  thumbnail.
- DELIVERED:
  - `production/30s/2026-12-14-english-38/courtlens-30s-english38-01.mp4`
    sha256 `2eacedfcb8666039b5b706767e2e48346625f47a20f3bd8ce32f2be9ffaa685f` (27415713 bytes)
  - `courtlens-30s-english38-01-thumbnail.png`
    sha256 `7e3116c41a8618cc19fe120ca610a70080350c59702997db10431f2560dbd998`
  - QA: `production/30s/2026-12-14-english-38/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-14-english-38/notes/LEGAL-SOURCES.md`)
- **CPA 2019** (DoCA official PDF, sha256 0ae7f82a…0756, identical to episodes 04/16/35):
  - s.2(41): a restrictive trade practice "shall include … (ii) any trade practice which requires a consumer to buy …
    any goods … as condition precedent for buying … other goods"
  - s.2(6)(i): a complaint may allege a restrictive trade practice; s.2(9)(v): the right to seek redressal against it
  - s.35(1): who may file with a District Commission; s.39(1)(g): order "to discontinue the … restrictive trade
    practice and not to repeat them"
  - in force since 20/24 July 2020 (episode 35's notes); no amending Act found on 2026-12-14
- **NCH contact page** (sha256 a0738e0c…4a06): toll free 1915 (8 AM–8 PM), 1800-11-4000, SMS/WhatsApp 8800001915.
- **Interpretation (labelled):** "an optional combo is fine" = a combo you may decline is not a condition precedent.

### Creative decisions
- **Hook:** "No cover, no phone?" (replaced "No phone without the cover?" so the two-line headline fits x 100–900 large).
- **One concrete example** carries every beat: the blue phone, the orange ₹999 cover, the chain and the padlock.
- **Thumbnail A/B at 160 px** (vs episodes 35–37): A = phone and cover chained with a padlock and a ₹999 tag (winner);
  B = the cover slammed in front of the phone with a ₹999 tag and a hand reaching. Contrast nearly equal (RMS 0.32 vs
  0.33; headline 0.89 each); A wins on message (it shows the tie-in itself). Exported PNG == A render.
- **Beats:** frame zero → rewind → awning / phone / hand → cover slams, chains, padlock + ₹999 tag → CONSUMER
  PROTECTION ACT / RESTRICTIVE TRADE PRACTICE → clause 2(41)(ii) pictogram + SECTION 2(41) → optional ✓ vs forced ✕
  + FORCED COMBO → commission building, gavel, ORDER TO STOP, chain bursts → phone alone ✓, "NO" → 1915 → CTA.
- **Sound:** original pad (chords on v2c, only, v3, v4, v5, v6, v7, v9) + synthesized SFX; mix gain 6.0 dB.

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-14-english-38/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand38 candA.png; VARIANT=B node render.cjs thumb $S/cand38 candB.png
python3 -I $S/thumbcmp.py $S/cand38/grid.png $S/cand38/candA.png $S/cand38/candB.png <ep37 ep36 ep35 thumbs>
node render.cjs thumb .. courtlens-30s-english38-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build38 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english38-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english38-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english38-01.mp4 ../courtlens-30s-english38-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, LRA 2.5, true peak −2.4 dBFS; music bed present from frame 0 (−34.5 dB) and in the payoff→CTA gap
  (−33.1 dB); 8/8 lines at +3 ms (similarity 0.950–0.986); CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook ink x 111–889, y 306–538 (intended large); regular captions x 108–891, y 305–450, with no ink at y 452–470 in
  any frame; y<280 clear (darkest 205).
- Frame 0 vs thumbnail mean abs diff 1.69/255 (p99 7.3); the thumbnail is byte-identical to the A render.
- Render: 900/900 frames in one pass (120.0 s). Frame review (contact sheet, 39 transition frames) found no defect
  needing a re-render; the breath cuts at ~6.5, ~11.0, ~15.0 and ~18.3 s are recorded in QA.md.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** optional bundles, one-product-vs-two, who may complain and the CCPA route are in the notes only.
- **Not checked:** the Competition Act 2002 tie-in provisions (not relied on).
- **Interpretation:** "an optional combo is fine" is our reading of "requires … as condition precedent" (labelled in
  LEGAL-SOURCES.md).
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build38/frames` is deleted
  after delivery.

## Round 2026-12-13 (english-37, batch 37): "Can't find the cancel button?": subscription trap + the 24-hour autopay alert

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at b34d5cc
  - **no batch-37 folder or file locally or remotely**; no render active
- **Topic:**
  - **Repeat:** the proposed "optional donation added to the basket by default" question repeats **episode 05**
    (5 Nov, Hindi): same scenario, same CCPA Annexure 1(2) basket-sneaking clause, same consent answer.
  - **Replacement:** a substantially different subject in the same genre (online dark patterns):
    - the **subscription trap** (CCPA Dark Patterns Guidelines 2023, cl.4/cl.5 + Annexure 1(5))
    - payoff: the **RBI E-mandate Framework 2026** pre-debit alert (at least 24 h) with an opt-out (paras 6(a), 6(c))
  - Record: `context/episodes/2026-12-13-english37-subscription-trap-autopay-alert.md`.
- CHECKPOINT (before the full render, commit 93b72b2, pushed): sources, narration, audio lines, timeline, scene,
  notes and the winning thumbnail.
- HOOK FIT (commit 1448295, pushed): QA of the first full render found the long hook inked at x 58–940; added a
  per-caption hook `minSize` (84 px) in `layoutCaption`, re-exported frame zero (A/B re-measured; A still wins) and
  re-rendered the whole video.
- DELIVERED:
  - `production/30s/2026-12-13-english-37/courtlens-30s-english37-01.mp4`
    sha256 `61f604244a64b58ac1964efc4a291e412e97c2695dc48b2e6b7af3e528f79256` (24154632 bytes)
  - `courtlens-30s-english37-01-thumbnail.png`
    sha256 `5b7560174174becea3f5a2ffd6431f626360119a85d49c5ef68ad8e1e0b75eac`
  - QA: `production/30s/2026-12-13-english-37/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-13-english-37/notes/LEGAL-SOURCES.md`)
- **CCPA Guidelines 2023** (30 Nov 2023; DoCA PDF sha256 5961a07f…0472, identical to episode 05's copy):
  - cl.4 "No person, including any platform, shall engage in any dark pattern practice"
  - cl.5: any Annexure-1 practice is a dark pattern practice
  - Annexure 1(5) subscription trap:
    - (i) cancellation "impossible or a complex and lengthy process"
    - (ii) "hiding the cancellation option"
    - (iii) "forcing a user to provide payment details or authorization for auto debits for availing a free
      subscription"
    - (iv) ambiguous instructions
  - The Annexure-1 preamble ("provide only guidance") caveat is recorded.
- **RBI Digital Payments – E-mandate Framework, 2026** (RBI/DPSS/2026-27/396, 21 Apr 2026; RBI notification page
  text, sha256 48ada9b4…b9f7; the rbidocs PDF is behind a captcha):
  - para 2: cards / PPI / UPI recurring transactions
  - 6(a): a pre-transaction notification "at least 24 hours prior to the actual charge / debit"
  - 6(c): a facility "to opt-out of any particular transaction or the e-mandate" (AFA-validated)
  - 4(b): withdraw the e-mandate at any time
  - 6(d): FASTag/NCMC exempt
  - 11: repeals the 2019–2024 circulars
- **No later change found:** searches on 2026-12-13 found none to either instrument (SECONDARY sources only).

### Creative decisions
- **Thumbnail A/B at 160 px** (vs episodes 34–36):
  - **A won:** a navy phone with "₹499 / month", a giant glowing KEEP PLAN button and a magnifier enlarging a tiny red
    "cancel" (subject RMS contrast 0.243 vs 0.214; dark pixels 2316 vs 876; headline 0.86 vs 0.86, re-measured after the hook fit).
  - B (a mousetrap mid-snap on a bank card with a FREE TRIAL bait) needed a beat to read, its wood blended into the
    paper, and its lower half was empty.
  - Fixed before the decision: A's phone collided with the chip; B's tag crossed x 900; B's bar had no tension.
  - Only A is exported (the default variant). The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand37/grid.png`.
- **Opening payoff:**
  - rewind (the lens slides away, the screen flips to 7 DAYS FREE)
  - flip to ₹499 / month with a red DEBITED banner on "paid"
  - five numbered screens tapped deeper and deeper
  - the magnifier finds the tiny "cancel" on screen 5
- **Proof beats:**
  - DARK PATTERN GUIDELINES stamp with SUBSCRIPTION TRAP and a trap snapping on "trap"
  - three tiles: KEEP + hidden cancel with a crossed eye, a maze drawn on "lengthy", a card forced into a FREE box;
    ✕ marks and a BANNED pill
  - card / UPI / autopay icons; the AUTOPAY ALERT card; a 24-HRS ring on "at least a day" (pill AT LEAST 24 HRS);
    OPT OUT glows
- **Payoff:** the maze is ✕'d on "skip the maze"; a finger taps OPT OUT → ₹499 struck through, ✓ OPTED; pill OPT
  OUT ✓. The CTA is unchanged.
- **Narration:** 27.1 s of speech (drafts of 29.4 s and 25.8 s). Per-line ASR WER 0 except "Courtlens" →
  "Courtlands".
- **Mix:** gain 6.5 dB (5.8 gave −16.7 LUFS; 6.5 gives −16.1, true peak −2.4).
- **Stills fixes:**
  - the lens now fades as it leaves
  - tiles and icons enlarged; tile 3 lifted clear of the pill
  - the alert card is bigger; the skip-maze tile moved off the alert header
  - the OPTED button is wider; the ₹ in the autopay icon stays upright

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-13-english-37/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand37 candA.png; VARIANT=B node render.cjs thumb $S/cand37 candB.png
python3 -I $S/thumbcmp.py $S/cand37/grid.png $S/cand37/candA.png $S/cand37/candB.png <ep36 ep35 ep34 thumbs>
node render.cjs thumb .. courtlens-30s-english37-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build37 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english37-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english37-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english37-01.mp4 ../courtlens-30s-english37-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, LRA 2.9, true peak −2.4 dBFS; music bed present from frame 0 (−34.0 dB) and in the payoff→CTA gap
  (−32.2 dB); 8/8 lines at +3 ms (similarity 0.947–0.978); CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook ink x 104–894, y 341–490 (intended large); regular captions x 112–888, y 305–450, with no ink at y 452–470 in
  any frame; y<280 clear (darkest 178).
- Frame 0 vs thumbnail mean abs diff 1.68/255 (p99 6.7); the thumbnail is byte-identical to the A render.
- Render: 900/900 frames in one pass (126.7 s). Frame review (contact sheet, 34 transition frames, full-res strip)
  found no defect needing another render; the breath cuts at ~6.5, ~10.0 and ~17.5 s are recorded in QA.md.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:**
  - Opting out stops the debit but doesn't settle the contract.
  - NACH / net-banking mandates are not covered.
  - Whether a given flow is "complex and lengthy" is fact-specific; the Annexure illustrations are guidance.
  - These points are in the notes and the publishing caption only.
- **Not checked:** the RBI PDF on rbidocs is behind a captcha; the framework text is from the RBI notification page
  (hashed in LEGAL-SOURCES.md). Any 2026 amendment to the E-Commerce Rules was not re-verified (not relied on).
- **Hook size:** the large hook is kept (84 px floor for this long line), pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build37/frames` is deleted
  after delivery.

## Round 2026-12-12 (english-36, batch 36): "Too young for this film?": UA age labels are for parents; "A" is adults only

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 60a7f3c
  - **no batch-36 folder or file locally or remotely**; no render active
- **Topic:** the proposed cinema outside-food question repeats **episode 18** (same SC judgment, K C Cinema v. State of
  J&K, 3 Jan 2023; same water / infant-food / medical points). Batch 26 already rejected it and batch 27 rejected a
  cinema-MRP variant; a search found no later SC change. Replaced with a fresh angle in the same genre (your rights at
  the cinema): Cinematograph Act 1952 ss.2(i), 4(2)(i) proviso + Explanation (b), 7(1)(d). Record:
  `context/episodes/2026-12-12-english36-ua-labels-parents-decide.md`.
- CHECKPOINT (before the full render, commit 5ab71eb, pushed): sources, narration, audio lines, timeline, scene,
  notes and the winning thumbnail.
- DELIVERED:
  - `production/30s/2026-12-12-english-36/courtlens-30s-english36-01.mp4`
    sha256 `ae63c4b71cf0c1f0cbf23f335c279c602488fec96ea63e8f55abab2262619062`
  - `courtlens-30s-english36-01-thumbnail.png`
    sha256 `722a11ec0ad1d93449baee01655c1a9d3f691cc77a85d3ad24a366d17bf634a5`
  - QA: `production/30s/2026-12-12-english-36/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-12-english-36/notes/LEGAL-SOURCES.md`)
- **s.4(2)(i) proviso:** where viewing by any child between seven and eighteen "is subject to guidance of parents or
  lawful guardian", the Board may sanction unrestricted exhibition with an endorsement containing a UA marker.
  s.2(i): markers "UA 7+", "UA 13+" or "UA 16+".
- **Explanation (b):** the endorsement "shall enable the parents and lawful guardian of the child to consider whether
  such child should view such a film, and shall not be enforced by any person other than the parents or lawful guardian
  of the child".
- **s.7(1)(d)** (Jan Vishwas Act 2023, w.e.f. 7 Sep 2023): exhibiting an "A" film "to any minor" → "penalty not
  exceeding ten thousand rupees per person for every such exhibition". The s.7(1) second proviso protects exhibitors
  from punishment over a "UA" endorsement. s.2(a): adult = completed 18 years.
- **CBFC categories:** U, UA 7+, UA 13+, UA 16+ and A, from 24.10.2024 (PIB, 15 Nov 2024). The markers are "only
  recommendatory" (PIB, 31 Jul 2023).
- **Sources** (fetched 2026-12-12; sha256 in the notes): the MIB consolidated Act PDF (read from page images, the OCR
  being garbled), PIB 2073592 and 1944435, the CBFC FAQ.
- **Jan Vishwas Act 2026:** its Schedule does not list the Cinematograph Act.
- **Not checked:** egazette (Act 12 of 2023) failed TLS verification; India Code timed out.

### Creative decisions
- **Thumbnail A/B:**
  - **B won:** a dark cinema screen with a glowing UA 16+ badge, a red velvet rope, and a kid with popcorn in front of
    the rope (subject RMS contrast 0.343 vs 0.235; dark pixels 3855 vs 2197; headline 0.87 vs 0.87).
  - A (a ticket with a UA 16+ stub, the kid's hand, a gloved stop hand, an AGE 12 sticker, seats) split attention.
  - Before the decision the kid was moved in front of the rope (they first stood behind it, i.e. inside) and lifted
    clear of the bottom UI zone.
  - Only B is exported (the default variant). The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand36/grid.png`.
- **Opening payoff:** a rewind, then the kid walks in, "AGE 12" pops, UA 16+ stamps onto the screen, the rope posts
  spring up and a gloved stop hand slides in with a red glow.
- **Beats:**
  - CINEMATOGRAPH ACT / FILM RATINGS stamp
  - UA 7+/13+/16+ pop in on the words, dashed lines to a parent-and-child pictogram ✓, the usher's hand ✕: PARENTS
    DECIDE
  - the red A slams in, an 18+ padlock, a PENALTY · UP TO notice counting to ₹10,000, a coin per child
  - UA 16+ + family ✓ vs A + padlock: CHECK THE LABEL
  - unchanged CTA
- **Narration:** 26.8 s of speech (a 28.0 s first draft was cut). TTS spellings: "Cinema-tograph", "UA", "A-rated
  means".
  - Per-line ASR WER 0 except "Courtlens" → "Courtlands".
  - `textnorm.py` gained the number words 12/13/16, "plus" folding, letter–digit splitting and the cinematograph
    phrases.
  - Mix gain 5.8 dB (test mix −16.0 LUFS, peak −2.4).
- **Stills fixes:**
  - a missing `coin` helper (it lived in the ep35 props), which stopped renders after 20.2 s
  - the shrunk stamp kicker → "CINEMATOGRAPH ACT"
  - the rope sinking into view during the superhook (it now sinks fully off-screen)
  - the stop hand crowding the age tag (moved)
  - small badges, kids and coins (enlarged)

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-12-english-36/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand36 candA.png; VARIANT=B node render.cjs thumb $S/cand36 candB.png
python3 -I $S/thumbcmp.py $S/cand36/grid.png $S/cand36/candA.png $S/cand36/candB.png <ep35 ep34 ep33 thumbs>
node render.cjs thumb .. courtlens-30s-english36-01-thumbnail.png      # = B (default); cmp == candB.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build36 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english36-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english36-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english36-01.mp4 ../courtlens-30s-english36-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.5 dBFS; music bed present from frame 0 and in the narration gaps; 8/8 lines at +3 ms; CTA
  26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 329–506 (intended); regular captions y 305–448, with no ink at y 452–470 in any frame; y<280 clear (darkest
  180).
- Frame 0 vs thumbnail mean abs diff 1.65/255; the thumbnail was re-exported before the checkpoint, byte-identical to B.
- Render: 900/900 frames in one pass (106.5 s). Frame review found no defect needing a re-render; the brief breath cuts
  at 6.3, ~8.0, ~16.0 and 22.5–22.9 s are recorded in QA.md.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** cinemas only (not TV or OTT). "S" films, old "UA" (12) certificates, how penalties are levied and the Jan
  Vishwas revision clause (marked "not fully verified") are in the notes only.
- **Not checked:** egazette (Act 12 of 2023) failed TLS verification and India Code timed out; the text is from the MIB
  consolidated PDF (read from page images).
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build36/frames` is deleted
  after delivery.

## Round 2026-12-11 (english-35, batch 35): "Is a refund enough?": product liability for harm from a defective product

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at b982df6
  - **no batch-35 folder or file locally or remotely**; no render active
- **Topic:** the proposed "online seller refuses returns for a defective product" question repeats **episode 01**
  (E-Commerce Rules 2020 r.6(3)/r.7(4); related: the Hindi episode of 4 Nov; no-returns repeats already replaced at
  batches 21 and 23). Replaced with a fresh angle in the same genre (defective products): CPA 2019 Chapter VI product
  liability, ss.83, 84(1), 2(22), 2(35), 69(1). Record:
  `context/episodes/2026-12-11-english35-product-liability-refund-not-enough.md`.
- CHECKPOINT (before the full render, commit 4293d4c, pushed): sources, narration, audio lines, timeline, scene,
  notes and the winning thumbnail.
- DELIVERED:
  - `production/30s/2026-12-11-english-35/courtlens-30s-english35-01.mp4`
    sha256 `ae446342704d9cc1c7fb4df066c54f55c00bd403c79c1940cb1b4babd682402e`
  - `courtlens-30s-english35-01-thumbnail.png`
    sha256 `68d1c4abf577b595673485f730a2483dfbd3da5042091e16c2e7303bc7c3d0ac`
  - QA: `production/30s/2026-12-11-english-35/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-11-english-35/notes/LEGAL-SOURCES.md`)
- **s.84(1):** a product manufacturer is liable in a product liability action if (a) the product contains a
  manufacturing defect, (b) it is defective in design, (c) it deviates from manufacturing specifications, (d) it does
  not conform to the express warranty, or (e) it lacks adequate instructions or any warning regarding improper or
  incorrect usage. Under s.84(2) the maker is liable even if not negligent or fraudulent in making the express warranty.
- **s.2(22) "harm":** damage to any property other than the product itself; personal injury, illness or death; mental
  agony attendant to these; consequential loss of consortium. It excludes harm to the product itself, damage from
  breach of warranty conditions, and commercial or economic loss.
- **s.2(35):** a product liability action is a complaint before a District, State or National Commission for
  compensation for the harm. **s.69(1):** two years from the cause of action; s.69(2) allows condonation.
- **Exceptions (notes only):**
  - s.87(1): no action against the seller if the product was misused, altered or modified
  - s.87(2): warning-based exceptions (employer, component, expert-only, alcohol or unprescribed drug)
  - s.87(3): obvious or commonly known dangers
  - s.86: a non-manufacturing seller is liable only in limited cases
- **Sources** (fetched 2026-12-11; sha256 in the notes):
  - the official DoCA PDF of the Act (Gazette No. 54, 9 Aug 2019) and its corrigendum (24 Apr 2020; s.38 only)
  - S.O. 2351(E), 15 Jul 2020: Chapter VI, ss.28–73 and s.2 in force from 20 Jul 2020
  - S.O. 2421(E): the rest from 24 Jul 2020
  - PIB, 20 Jul 2020
  - the DoCA acts page (no amending Act listed)
- **Not checked:** India Code timed out. The amendment check is search-level plus the DoCA page.

### Creative decisions
- **Thumbnail A/B:**
  - **A won:** a big swollen power bank glowing red-orange with smoke on a scorched cushion, a bandaged hand and a small
    ₹ refund coin, under "IS A REFUND ENOUGH?" (subject RMS contrast 0.280 vs 0.196; heat pixels 1786 vs 110; headline
    0.85 vs 0.85).
  - B (a balance weighing the ₹ coin against the injury) shrank the harm to an unreadable detail at 160 px.
  - The hand was enlarged 0.85 → 1.0 before the decision. Only A is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand35/grid.png`.
- **Opening payoff:** a rewind to a cool power bank charging, then it heats, swells and smokes; a hand touches it, a burn
  flash, a recoil and a bandage; the ₹ refund coin slides in.
- **Beats:**
  - INDIA · CPA 2019 / PRODUCT LIABILITY stamp
  - a factory with three defect tiles (cracked gear, flawed blueprint, crossed-out warning sign): MAKER IS LIABLE
  - the product and its refund coin sit apart; the bandaged hand and the scorched cushion pop in; a cyan "harm" bracket
    with a ₹ coin; the product dims: COVERS THE HARM
  - the product in a zip bag, a photo, both into a folder, which flies to the consumer commission; a "2" calendar ✓:
    WITHIN 2 YEARS
  - unchanged CTA
- **Narration:** 26.1 s of speech. Per-line ASR WER 0 except "Courtlens" → "Courtlands". Mix gain 5.8 dB (test mix
  −16.0 LUFS, peak −2.4).
- **Legal-precision fix:** line 5 "…not just the product" → "…beyond the product itself" (s.2(22) excludes the product
  itself). All lines were re-synthesised and l5/l6 retimed.
- **Stills fixes:**
  - the smoke was blurred (it looked like grey balls)
  - the stamp moved earlier, to 7.25 s (the stage was empty)
  - the harm and payoff props were enlarged

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-11-english-35/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand35 candA.png; VARIANT=B node render.cjs thumb $S/cand35 candB.png
python3 -I $S/thumbcmp.py $S/cand35/grid.png $S/cand35/candA.png $S/cand35/candB.png <ep34 ep33 ep32 thumbs>
node render.cjs thumb .. courtlens-30s-english35-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build35 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english35-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english35-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english35-01.mp4 ../courtlens-30s-english35-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.5 dBFS; music bed present from frame 0 and in the narration gaps; 7/7 lines at +3 ms; CTA
  26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 310–532 (intended); regular captions y 305–450, with no ink at y 452–470 in any frame; y<280 clear (darkest
  178).
- Frame 0 vs thumbnail mean abs diff 1.57/255; the thumbnail was re-exported after the retiming, byte-identical to A.
- Render: 900/900 frames in one pass (129 s). Frame review found no defect needing a re-render; the brief breath cuts
  at 6.95–7.2 s and 9.0–9.3 s are recorded in QA.md.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** the video names the maker; seller liability (s.86) and the s.87 exceptions are in the notes and the
  publishing caption only.
- **Not checked:** India Code was unreachable; the no-amendment check is search-level plus the DoCA acts page.
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build35/frames` is deleted
  after delivery.

## Round 2026-12-09 (english-34, batch 34): "Stuck at discharge?": the insurer's 1-hour and 3-hour clocks

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 4201697
  - **no batch-34 folder or file locally or remotely**; no render active
- **Topic:** the proposed packaged-water-above-MRP question repeats **episode 02** (Legal Metrology r.18(2); MRP
  repeats were already replaced at batches 07 and 27). Replaced with a verified, unrelated topic in the same genre:
  IRDAI Master Circular on Health Insurance Business (29.05.2024) paras 15(b), 16(a), 16(b). Record:
  `context/episodes/2026-12-09-english34-discharge-insurance-3-hours.md`.
- CHECKPOINT (before the full render, commit d59a923, pushed): sources, narration, audio lines, timeline, scene,
  notes and the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-09-english-34/courtlens-30s-english34-01.mp4`
    sha256 `a49fdecb21a5ab293b136c25c9f9896c78db1ba5af97cb7b9bfdd950e1beb0d8`
  - `courtlens-30s-english34-01-thumbnail.png`
    sha256 `f6ed9c0e1590a6a737bf5e673c4b0d6c529441d9378e3cc716ea596baef51dd4`
  - QA: `production/30s/2026-12-09-english-34/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-09-english-34/notes/LEGAL-SOURCES.md`)
- **Para 15(b):** "Insurer shall decide on the request for cashless authorization immediately but not more than one
  hour of receipt of request." (systems by 31 Jul 2024)
- **Para 16(a):** "Insurer shall grant final authorization within three hours of the receipt of discharge authorization
  request from the hospital. In no case, the policyholder shall be made to wait to be discharged from the Hospital."
- **Para 16(b):** "If there is any delay beyond three hours, the additional amount if any charged by the hospital shall
  be borne by the insurer from shareholder's fund."
- **Sources:** the official English PDF linked from irdai.gov.in document-detail 4942918 (sha256 fdc70264…9134) and the
  IRDAI Health Department FAQ 24 (sha256 5d9b9fb4…c0c), both fetched 2026-12-10. IRDAI was reachable this time
  (it was not in batch 29).
- **Currency:** no superseding circular found (search-level); 2024 press coverage and a May 2026 Mint article treat
  the rule as current.

### Creative decisions
- **Thumbnail A/B:**
  - **A won:** a navy hospital exit with a cyan cross, a red-and-white barrier, a hanging hourglass tag and a packed
    suitcase (subject RMS contrast 0.534 vs 0.253; dark silhouette 6893 vs 2604; headline 0.85 vs 0.85).
  - B (a wall clock with a red waiting arc over a HOSPITAL BILL stamped PENDING) split attention between two objects.
  - The hourglass tag was enlarged 1.3× before the decision. Only A is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand34/grid.png`.
- **Opening payoff:** a DISCHARGE note ✓ pops in, a BILL slides in, PENDING stamps, the barrier rattles.
- **Beats:**
  - INDIA · IRDAI / HEALTH INSURANCE stamp
  - 1h / CASHLESS ring fills ✓ → 3h / DISCHARGE ring fills ✓ (1 HOUR → 3 HOURS)
  - a wall clock fills to a 3h mark, red overtime creeps past; a ₹ coin flies to INSURER; YOU ✓ (INSURER PAYS)
  - back at the exit: "WHEN WAS IT SENT?" bubble, a running clock, the barrier lifts and the doors open ✓
    (WATCH THE CLOCK)
  - unchanged CTA
- **Narration:** 24.0 s of speech (a 27.7 s first draft was cut). Per-line ASR WER 0 except "Courtlens" →
  "Courtlands". Mix gain 6.3 dB (test mix −16.0 LUFS).
- **Stills fixes:**
  - the DISCHARGE ✓ covered the note's title (moved to the bottom-right corner); both notes enlarged
  - a "3h" marker added to the delay clock
  - the payoff bubble became two lines with larger text and moved right; its clock moved left, clear of the lifting
    barrier

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-09-english-34/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand34 candA.png; VARIANT=B node render.cjs thumb $S/cand34 candB.png
python3 -I $S/thumbcmp.py $S/cand34/grid.png $S/cand34/candA.png $S/cand34/candB.png <ep33 ep32 ep31 thumbs>
node render.cjs thumb .. courtlens-30s-english34-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build34 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english34-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english34-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english34-01.mp4 ../courtlens-30s-english34-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.1 LUFS, true peak −2.4 dBFS; 8/8 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.015 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 316–524 (intended); regular captions y 305–450, with no ink at y 452–470 in any frame; y<280 clear (darkest
  178).
- Frame 0 vs thumbnail mean abs diff 1.60/255.
- Render: 900/900 frames in one pass (144 s). Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Currency of the circular:** "reviewed every year"; no superseding circular was found, but the check was
  search-level (IRDAI's circular list is script-driven).
- **Scope:** IRDAI-regulated health policies, cashless claims only; government schemes are not covered. Stated in the
  notes and the publishing caption, not in the narration.
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26, 28 and 33 remain open as recorded.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build34/frames` is deleted
  after delivery.

## Round 2026-12-06 (english-33, batch 33): "Not our area?": police can't refuse your complaint over jurisdiction

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 2212cbe
  - **no batch-33 folder or file locally or remotely**; no render active; disk 25 GB free
- **Topic:** the proposed restaurant service-charge question repeats **episode 06** (already rejected as a repeat in
  batches 14 and 22). Replaced with a verified, unrelated topic in the same genre: BNSS 2023 s.173 (zero FIR). Record:
  `context/episodes/2026-12-06-english33-zero-fir-not-our-area.md`.
- CHECKPOINT (before the full render, commit 07268da): sources, narration, audio lines, timeline, scene, notes and
  the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-06-english-33/courtlens-30s-english33-01.mp4`
    sha256 `4621e3fdc00187efed5e9870eb7eb84bf343650775d91efee17c8f85fb890a6c`
  - `courtlens-30s-english33-01-thumbnail.png`
    sha256 `e395df8539d73ba0ef45d58f19e3432728b7a200952609834ddaf36afaab9c7d`
  - QA: `production/30s/2026-12-06-english-33/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-06-english-33/notes/LEGAL-SOURCES.md`)
- **BNSS s.173(1)** (Gazette print, PRS copy):
  - information on a cognizable offence "irrespective of the area where the offence is committed" may be given to
    an officer in charge of a police station
  - oral information "shall be reduced to writing … and be read over to the informant"
- **s.173(2):** a copy "shall be given forthwith, free of cost, to the informant or the victim".
- **s.173(4):** if refused, send it "in writing and by post, to the Superintendent of Police concerned"; then the
  Magistrate.
- **Theft:** cognizable (First Schedule 303(2)).
- **In force since 1 Jul 2024** (Akashvani). PIB Annexure-I uses "Zero FIR" and "free copy of FIR".
- **Maharashtra 2026 bills** change only s.173(3)(i) (14 days → six weeks).
- **Service-charge status (search-level only):** the Division Bench admitted the appeals without interim relief;
  episode 06 is unaffected.

### Creative decisions
- **Thumbnail A/B:**
  - **A won:** a navy police station shoving out a COMPLAINT sheet with a red ✕ (subject RMS contrast 0.516 vs 0.314;
    dark silhouette 6991 vs 4304; headline 0.84 vs 0.85).
  - B (a map pin outside a red jurisdiction line) read as "location".
  - Only A is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand33/grid160_x3.png`.
- **Opening payoff:** the complaint rewinds into the slot; the phone is stolen (it zips away, leaving a dashed outline
  and ✕); on "turns you away" the complaint is shoved back out (the frame-zero state).
- **Beats:**
  - INDIA · BNSS 2023 / SECTION 173 stamp
  - a map with dissolving jurisdiction lines; every station ✓ (ANY STATION)
  - an FIR written down; YOUR COPY with a ₹0 tag (FREE COPY)
  - refused ✕ → envelope → red pillar post box → SP shield ✓ (POST TO THE SP)
  - "ZERO FIR, PLEASE." → an FIR comes out ✓ (RIGHT THERE)
  - unchanged CTA
- **Narration:** 24.7 s of speech; line 7 was rephrased after ASR heard "and your" as "in your". Mix gain 5.7 dB
  (the test mix measured −15.8 LUFS at 5.9 dB).
- **Stills fixes:**
  - the phone covered the POLICE sign (moved up and shrunk)
  - the theft pin overlapped a station marker (repositioned)
  - the folding sheet left a thin line (now fades out)

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-06-english-33/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand33 candA.png; VARIANT=B node render.cjs thumb $S/cand33 candB.png
$S/tts/venv/bin/python $S/thumbcmp.py $S/cand33/grid160_x3.png <ep30 ep31 thumbs> $S/cand33/candA.png <ep32 thumb> $S/cand33/candB.png <ep29 thumb>
node render.cjs thumb .. courtlens-30s-english33-01-thumbnail.png      # = A (default); cmp == candA.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build33 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english33-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english33-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english33-01.mp4 ../courtlens-30s-english33-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.1 LUFS, true peak −2.3 dBFS; 8/8 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 294–554 (intended); regular captions y 305–450, with no ink at the band edge; y<280 clear (darkest 178).
- Frame 0 vs thumbnail mean abs diff 1.55/255.
- Render: 900/900 frames in one pass. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **BNSS text:** taken from the PRS copy of the Gazette print; the eGazette, Legislative Department and India Code
  were unreachable. The commencement notification number is from secondary sources; the 1 Jul 2024 date is from
  Akashvani.
- **Maharashtra 2026 bills:** assent not checked; they change only s.173(3)(i), which is not narrated.
- **Service-charge appeal status:** search-level only, not verified on the Delhi HC site.
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26 and 28 remain open.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build33/frames` is deleted
  after delivery.

## Round 2026-12-05 (english-32, batch 32): "No bill under ₹200?": the GST small-sale exception and its limit

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at ab4c256
  - **no batch-32 folder or file locally or remotely**; no render active; disk 25 GB free
- **Topic:** the bill-refusal question overlaps **episode 10** (CPA s.2(47)(vii) general rule). A materially different
  verified angle was used: CGST s.31(3)(b) with the r.46 proviso. Record:
  `context/episodes/2026-12-05-english32-no-bill-under-200.md`.
- CHECKPOINT (before the full render, commit 0fb6c67): sources, narration, audio lines, timeline, scene, notes and
  the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-05-english-32/courtlens-30s-english32-01.mp4`
    sha256 `da1fe5f668a01f0399d3b1106b438f82dc4a6b2f4b49e1ef3c970eb46552ab8a`
  - `courtlens-30s-english32-01-thumbnail.png`
    sha256 `6490934b3a81b7fcc648cd6f11d902df9cb35a3052c5cf3640575afb22990a95`
  - QA: `production/30s/2026-12-05-english-32/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-05-english-32/notes/LEGAL-SOURCES.md`)
- **CGST Act s.31(3)(b):** no tax invoice needed under ₹200 "subject to such conditions…" (CBIC updated text).
- **CGST Rules r.46 proviso** (CBIC rules page; current consolidated State GST copy):
  - conditions: (a) the recipient is unregistered, and (b) the recipient does not require an invoice
  - a consolidated tax invoice at the close of each day
  - multiplex cinema tickets are excluded
  - Notification 20/2024-CT omitted a different proviso.
- **GST Council flyer:** the same ₹200 rule.

### Creative decisions
- **Thumbnail A/B:**
  - **A won:** a big navy receipt printer at ₹150 with a torn stub and a red ✕ (subject RMS contrast 0.53 vs 0.139;
    dark silhouette 4852 vs 73).
  - B (the ₹200 line, a bag and a drifting receipt) was diffuse.
  - Only A is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand32/grid160_x3.png`.
- **Opening payoff:** the bill starts printing, then is torn off on "too small for a bill".
- **Beats:**
  - INDIA · GST / SMALL-SALE INVOICE stamp
  - the ₹200 line, a ghost receipt, "BILL, PLEASE?", the bill prints ✓ (ASK, AND GET IT)
  - CLOSING TIME, six slips merge into a DAY INVOICE (ONE INVOICE, DAY END)
  - "BILL, PLEASE." prints (JUST ASK)
  - unchanged CTA
- **Narration:** 23.7 s of speech. Mix gain 5.9 dB (the pre-render mix measured −15.2 LUFS at 6.7 dB).
- **Engine fix:** the large-hook layout floor was lowered to 96 px, with a two-line fallback, so a long hook can't
  leave the layout empty.
- **Stills fixes:**
  - payoff bubble covered by the receipt
  - small rule printer
  - ₹200 line drawn over the receipt
  - printer base touching the pill

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-05-english-32/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand32 candA.png; VARIANT=B node render.cjs thumb $S/cand32 candB.png
node render.cjs thumb .. courtlens-30s-english32-01-thumbnail.png      # = A (default)
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build32 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english32-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english32-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english32-01.mp4 ../courtlens-30s-english32-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 320–518 (intended); regular captions y 305–448, with no ink at the band edge; y<280 clear (darkest 178).
- Frame 0 vs thumbnail mean abs diff 1.56/255.
- Render: 900/900 frames in one pass. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Rule 46 source:** the current consolidated text is from a State GST department copy (c. Aug 2025); the CBIC rules
  page carries the same proviso. CBIC's taxinformation portal was not reachable (episode 10 note).
- **Hook size:** the large hook is kept, pending the user's view.
- **Earlier checkpoints:** batches 25, 26 and 28 remain open.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build32/frames` is deleted
  after delivery.

## Round 2026-12-04 (english-31, batch 31): "Must you say why?": RTI without a reason

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 7be34ee
  - **no batch-31 folder or file locally or remotely**; no render active; disk 25 GB free
- **Topic:** the proposed landlord water cut-off **repeats episode 11** (TN Act s.20 essential supplies, water listed).
  Replaced by the RTI Act (s.6(2) no reason; s.7 time limits; s.19 appeal). Record:
  `context/episodes/2026-12-04-english31-rti-no-reason.md`.
- CHECKPOINT (before the full render, commit 111155c): sources, narration, audio lines, timeline, scene, notes and
  the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-04-english-31/courtlens-30s-english31-01.mp4`
    sha256 `bc63a5abc6eabdaf86ea483145e8e7a5969f428b7327624710640f321f0118b0`
  - `courtlens-30s-english31-01-thumbnail.png`
    sha256 `75e699723c02b8e4eaa9f027daf54a38bf525c6b8f16611b9aabe8e57c100314`
  - QA: `production/30s/2026-12-04-english-31/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-04-english-31/notes/LEGAL-SOURCES.md`)
- **RTI Act 2005** (Gazette text via PRS; GoI consolidated copy, Ministry of Heavy Industries, 17 May 2021):
  - s.6(2) no reason or personal details beyond contact
  - s.7(1) 30 days; 48 h for life or liberty
  - s.7(2) deemed refusal
  - s.19(1) first appeal within 30 days
  - s.7(5) BPL fee exemption (notes)
- The 2019 amendment (ss.13, 16, 27) and the DPDP Act s.44(3) (s.8(1)(j)) don't touch these sections.
- The RTI portal reset the connection; the fee rules were not read.

### Creative decisions
- **Thumbnail A/B:**
  - **B won:** a navy counter window with a white "WHY?" bubble and an RTI slip (subject RMS contrast 0.444 vs
    0.256; dark silhouette 1942 vs 1271).
  - A (the form with a WHY? stamp) had a weak figure–ground, and its stamp hid the REASON label.
  - Only B is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand31/grid160_x3.png`.
- **Opening payoff:** the slip slides under the glass, then the bubble punches "WHY?" on "asks why".
- **Beats:**
  - INDIA · RTI ACT 2005 / RIGHT TO INFORMATION stamp
  - form: REASON / AGE / JOB struck, ADDRESS kept (NO REASON NEEDED)
  - 30-day ring → red 48h life-or-liberty ring (30 DAYS → 48 HOURS)
  - hourglass → REFUSED → appeal climbs to SENIOR OFFICER (APPEAL IN 30 DAYS)
  - form "— not required —" plus a FILED receipt (KEEP THE RECEIPT)
  - unchanged CTA
- **Narration:** trimmed from 28.1 s to 25.3 s of speech. Mix gain 6.7 dB (the pre-render mix measured −16.8 LUFS at
  5.9 dB).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-04-english-31/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand31 candA.png; VARIANT=B node render.cjs thumb $S/cand31 candB.png
node render.cjs thumb .. courtlens-30s-english31-01-thumbnail.png      # = B (default)
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build31 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english31-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english31-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english31-01.mp4 ../courtlens-30s-english31-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.1 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 298–548 (intended); regular captions y 305–448, with no ink at the band edge; y<280 clear (darkest 178).
- Frame 0 vs thumbnail mean abs diff 1.53/255.
- Render: 900/900 frames in one pass. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Sources:** the official RTI portal was unreachable. The text is from the Gazette copy (PRS) and the GoI
  consolidated copy (Ministry of Heavy Industries, 2021). The DPDP s.44(3) commencement was not verified (not
  narrated).
- **Hook size:** the large hook is kept as in batches 29–30, pending the user's view.
- **Earlier checkpoints:** batches 25, 26 and 28 remain open.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build31/frames` is deleted
  after delivery.

## Round 2026-12-03 (english-30, batch 30): "Stolen? Your loss?": online-fraud liability (RBI)

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 7b63fd0
  - **no batch-30 folder or file locally or remotely**; no render active; disk 26 GB free
- **Topic:** the proposed carry-bag question **is episode 19** ("₹18 for their bag?"). Replaced by customer liability
  in unauthorised electronic banking transactions (RBI section D). Record:
  `context/episodes/2026-12-03-english30-online-fraud-liability.md`.
- CHECKPOINT (before the full render, commit 05ddeca): sources, narration, audio lines, timeline, scene, notes and
  the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-03-english-30/courtlens-30s-english30-01.mp4`
    sha256 `1f34e9af7015c6d13ca797bc156b6c10bec761cb83242c88e542e75eecfeb762`
  - `courtlens-30s-english30-01-thumbnail.png`
    sha256 `dcffba790513ef15dc31d4e811749556024a3b57b7c95f23e851ae12250a2084`
  - QA: `production/30s/2026-12-03-english-30/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-03-english-30/notes/LEGAL-SOURCES.md`)
- **RBI (Commercial Banks – RBC) Directions 2025**, section D (updated as on 1 Oct 2026; fetched 3 Dec; section D text
  identical to the 30 Nov copy):
  - 67(2) zero liability for a third-party breach reported within three working days
  - 68(1) shared credentials: the entire loss is yours until you report
  - 72 shadow credit within 10 working days of your report
  - 75 the bank bears the burden of proof
  - Notes: 68(2) / Table 1 caps for 4–7 days; 69; 71; 73 (90 days).

### Creative decisions
- **Thumbnail A/B:**
  - **A won:** a phone with a red "DEBITED −₹20,000" alert, balance ₹4,000 and a broken padlock (subject RMS
    contrast 0.294 vs 0.206; dark silhouette 1228 vs 751; red accent 2052 vs 203).
  - B (a phishing hook pulling a note) was rejected, partly for truthfulness: it implies shared credentials, which
    is the case where the loss is the viewer's.
  - Only A is exported. The grid is in scratch at
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand30/grid160_x3.png`
    (not committed).
- **Opening payoff:** the alert pulses and the notes fly out through the broken lock.
- **Beats:**
  - RBI / ONLINE FRAUD stamp
  - YOU/BANK ✓, working-day strip, report on day 2, ₹0 shield (YOU LOSE ₹0)
  - 10-day bar, money back in, balance restored (CREDITED BACK)
  - "?" at you, PROOF on the bank's side (BANK MUST PROVE)
  - OTP bubble, leaking money stopped by REPORTED (LOSS UNTIL REPORTED)
  - REPORT button tap (REPORT IT TODAY)
  - unchanged CTA
- **Narration:** 25.1 s of speech. l7 (burden of proof, para 75) was added to fill a gap; l8 was tightened.
- **Mix gain:** 5.9 dB (the pre-render mix measured −15.6 LUFS at 6.3 dB).
- **Stills fixes:**
  - B's line crossed the headline
  - both candidates showed a balance inconsistent with the debit (now ₹4,000)
  - the credit-back beat landed during the fade-out (now on "within ten working days")
  - the day strip faded in under the moving cards

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-03-english-30/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand30 candA.png; VARIANT=B node render.cjs thumb $S/cand30 candB.png
node render.cjs thumb .. courtlens-30s-english30-01-thumbnail.png      # = A (default)
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build30 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english30-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english30-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english30-01.mp4 ../courtlens-30s-english30-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook y 311–530 (intended); regular captions y 305–448; y<280 clear (darkest 182).
- Frame 0 vs thumbnail mean abs diff 1.63/255.
- **Band check:** found the PROOF sheet brushing the caption band at 16.1 s. Fixed by re-rendering frames 475–500
  (boundary frames byte-identical), then `SKIP_FRAMES=1 ./build.sh`, and all checks were re-run.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** commercial banks only (other bank types' directions not read).
- **Hook size:** the large hook is kept as in batch 29, pending the user's view.
- **Earlier checkpoints:** batches 25, 26 and 28 remain open.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build30/frames` is deleted
  after delivery.

## Round 2026-12-02 (english-29, batch 29): "₹99 to cancel?": an app can't charge a one-way cancellation fee

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at d679cc8
  - **no batch-29 folder or file locally or remotely**; no render active; disk 26 GB free
- **Topic:** the proposed employer-keeps-degree question **is episode 15** (same question; frame zero was a degree
  behind a locked drawer).
  - Replaced by online-order cancellation fees (E-Commerce Rules 2020 r.4(8)).
  - The IRDAI moratorium was considered but its official text wasn't retrievable.
  - Record: `context/episodes/2026-12-02-english29-cancellation-fee.md`.
- CHECKPOINT (before the full render, commit 7060451): sources, narration, audio lines, timeline, scene, notes and
  the winning thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-02-english-29/courtlens-30s-english29-01.mp4`
    sha256 `4f2554e80e08107847376011c006b31797a34f8f56b3052ae9ed96644bd4642a`
  - `courtlens-30s-english29-01-thumbnail.png`
    sha256 `31762785f8aa6c0c250290756993cf41fcdb09d8fc61904e7996d17b119372a7`
  - QA: `production/30s/2026-12-02-english-29/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-02-english-29/notes/LEGAL-SOURCES.md`)
- **Consumer Protection (E-Commerce) Rules 2020** (G.S.R. 462(E), DoCA PDF sha256 3012b37f…3bd0c):
  - r.4(8) no cancellation charges on consumers unless similar charges are borne by the entity when it cancels
    unilaterally
  - r.4(4) a grievance officer is appointed and displayed; r.4(5) acknowledge within 48 h, redress within a month
  - r.3(1)(b) "e-commerce entity" = the platform, not marketplace sellers
- **Amendments:** 2021 (r.4(1) only) and 2026 (in force 1 Jan 2027; r.4(8) untouched; r.4(5) keeps 48 h) were read.

### Creative decisions
- **Thumbnail A/B (new brief):**
  - Two frame-zero candidates were rendered (`VARIANT=A|B node render.cjs thumb …`).
  - Compared at 160×284 in a 3×2 grid with the episode 25–28 thumbnails (viewed ×3) and measured.
  - **A won** (navy phone, red CANCEL ORDER button, ₹99 tag in front; subject RMS contrast 0.267 vs 0.153; strong
    dark silhouette).
  - Only A is exported; B stays in scratch. The scratch grid is
    `/tmp/claude-0/-home-user-animations/26c71293-3026-5150-a819-735137bad454/scratchpad/cand29/grid160_x3.png`
    (not committed).
- **Big hook:** ≈150 px over two lines (y≈294–555); the thumbnail chip is at y 590.
- **Opening payoff:** tap → FEE ₹99 toast.
- **Then:**
  - INDIA / E-COMMERCE RULES stamp
  - a balance: one-way fee ✕ → the app's ₹99 levels it ✓ → ⇄ (SAME BOTH WAYS)
  - a policy card with a magnifier on "APP CANCELS ₹0" (CHECK BOTH WAYS)
  - an envelope to the GRIEVANCE OFFICER plus a 48h clock (WITHIN 48 HOURS)
  - unchanged CTA
- **Narration:** 24.5 s of speech.
  - l7 was rephrased twice: TTS turned "Charged to" and "Charged a" into "Charge to", so the line became "Got that
    fee? …".
  - l9 (48 hours) was added to fill a silent gap with a verified practical fact.
- **Mix gain:** 6.3 dB (the pre-render mix measured −15.3 LUFS at 7.0 dB).
- **Stills fix:** the lighting-pool gradient left a hard edge at y 600; it is now full-frame.

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-02-english-29/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
VARIANT=A node render.cjs thumb $S/cand29 candA.png; VARIANT=B node render.cjs thumb $S/cand29 candB.png
node render.cjs thumb .. courtlens-30s-english29-01-thumbnail.png      # = A (default)
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build29 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english29-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english29-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english29-01.mp4 ../courtlens-30s-english29-01-thumbnail.png ../qa/frame-zero.jpg 230 600 580 655
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −15.9 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.014 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Hook headline y 293–554 (intended, 0–2.05 s); regular captions y 305–448; y<280 clear (darkest 183).
- Frame 0 vs thumbnail mean abs diff 1.64/255.
- Render: 900/900 frames in one pass. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Hook size (decision for the user):** this episode's large hook (≈150 px, to y≈554) is new, following the 160 px
  readability brief. Keep or revert in future batches as the user prefers.
- **Earlier checkpoints:** batch 28 (India Code consolidated text), 26 (s.134A) and 25 (DGCA Part II final) remain
  open.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build29/frames` is deleted
  after delivery.

## Round 2026-12-01 (english-28, batch 28): "Salary: cash only?": cash wages are legal; the wage slip and the 7th are not optional

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 202261d
  - **no batch-28 folder or file locally or remotely**; no render process active; disk 26 GB free
- **Topic:** new (no wage episode in 01–27); used as given. Record:
  `context/episodes/2026-12-01-english28-cash-wages-slip.md`.
- CHECKPOINT (before the full render, commit 38ee7bc): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-12-01-english-28/courtlens-30s-english28-01.mp4`
    sha256 `4dd023ff3dc0a98e43a59652d28c5f683a8b3c1465e95e14710cc3887e3171af`
  - `courtlens-30s-english28-01-thumbnail.png`
    sha256 `5c795ac209bc3cdf0e06a16fbb729f53d7a1090e75d48136aceab2828345f1a0`
  - QA: `production/30s/2026-12-01-english-28/qa/QA.md`

### Verified facts (details: `production/30s/2026-12-01-english-28/notes/LEGAL-SOURCES.md`)
- **Code on Wages, 2019** (text as passed by Lok Sabha, Bill 184-C, sha256 a87a31ca…3a838f; the Rajya Sabha passed it
  unamended; assent 8 Aug 2019):
  - s.15 cash, cheque, bank credit or electronic mode; proviso: notified establishments pay only by cheque or bank
  - s.17(1)(iv) monthly wages before the 7th day of the next month expires
  - s.50(3) wage slips (s.50(4): exemption for ≤ 5 agricultural/domestic workers)
  - s.25 Chapter III doesn't apply to Government establishments unless notified
- **Commencement:** S.O. 5322(E), 21 Nov 2025 (ss.1–41, 43–66 …), read from the Puducherry Gazette republication
  (sha256 9e9c7032…40fc09).
- **Wages (Central) Rules 2026:** G.S.R. 343(E), 8 May 2026 (central sphere; payslip formats), via the PRS review.
  The Gazette text was not read.
- **India Code:** the PDF was refused (403). Checkpoint: read the consolidated text when reachable.

### Creative decisions
- **Frame zero = thumbnail:** a kraft SALARY envelope with ₹ notes and a red CASH ONLY stamp on a desk under a warm
  spotlight; "SALARY: CASH ONLY?"
- **Distinction:** the way you are paid (cash is legal) vs the proof and timing (a slip is required; pay by the 7th).
- **Beats:**
  - bank card refused ✕, envelope thump
  - INDIA / CODE ON WAGES stamp
  - four mode tiles, cash glowing (CASH IS LEGAL)
  - workplace with a BANK ONLY notice; cash bounces off, bank goes in (UNLESS NOTIFIED)
  - the slip rises out of the envelope and is clipped on (WAGE SLIP, ALWAYS)
  - calendar flips, the 7th circled (BY THE 7TH)
  - three monthly envelopes with slips (ASK FOR THE SLIP)
  - unchanged CTA
- **Narration:** 22.5 s of speech. Mix gain 7.0 dB (the pre-render mix measured −16.6 LUFS at 6.4 dB).
- **Stills fixes:**
  - the CASH ONLY stamp collided with "SALARY" and the envelope edge
  - the payoff envelopes were too small, then overlapped
  - blank beats at the stamp → modes cut (tiles now start at 6.85) and the due → payoff cut (first envelope at 21.7)

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-12-01-english-28/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st28 <times>
node render.cjs thumb .. courtlens-30s-english28-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build28 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english28-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english28-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english28-01.mp4 ../courtlens-30s-english28-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 110..889, y 285..449; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.57/255.
- Render: 900/900 frames in one pass, no retries. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Code on Wages text:** read from the Bill as passed by Lok Sabha (the Rajya Sabha passed it unamended). The India
  Code consolidated PDF returned 403 (checkpoint).
- **Wages (Central) Rules 2026:** the G.S.R. 343(E) Gazette text was not read (dates via PRS).
- **Bank-only notifications:** whether any have been issued under the s.15 proviso was not checked. The video states
  only the rule.
- **Earlier checkpoints:** batch 26 (s.134A text) and batch 25 (DGCA Part II final text) remain open.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build28/frames` is deleted
  after delivery.

## Round 2026-11-30 (english-27, batch 27): "Your balance: −₹500?": a minimum-balance fine can't push you below zero

### Status
- **Confirmed before edits:**
  - CLAUDE.md and this file reread; remote fetched; clean and in sync at 1de908f
  - **no batch-27 folder or file locally or remotely**; disk 26 GB free
- **Batch 26 checkpoint first (MV Act s.134A text):** retried and **still blocked**:
  - India Code returns 403 / an edge error
  - eGazette fails TLS verification (curl 60, also with the proxy CA bundle)
  - the MoRTH "Motor Vehicles (Amendment) Act 2019.pdf" path serves its web app (HTML)
  - The PIB 2019 commencement summary (static.pib.gov.in/WriteReadData/userfiles/MVA.pdf, sha256 bfde83e7…db33a5)
    does not list s.134A among the sections in force from 1 Sep 2019.
  - The batch 26 delivery stands on PIB's 1 Oct 2020 statement; the checkpoint stays open.
- **Topic:** the proposed cinema / above-MRP question **duplicates episode 02** (r.18(2) + the SC 2017 FHRAI
  shop-vs-service split; its notes also cover r.18(2A) dual MRP) in **episode 18's** cinema setting. Replaced by
  minimum-balance fines on savings accounts (RBI); record:
  `context/episodes/2026-11-30-english27-min-balance-below-zero.md`.
- CHECKPOINT (before the full render, commit d4e4ff1): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-30-english-27/courtlens-30s-english27-01.mp4`
    sha256 `6df27fd393e17215b8ab63e3077871365d4ee7b5d3ead24dd446fc47ce9dcf83`
  - `courtlens-30s-english27-01-thumbnail.png`
    sha256 `01559672754c810f0c056ed7513dc5af4ad333ecb9018c8aa8ff3ea0ee6510c1`
  - QA: `production/30s/2026-11-30-english-27/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-30-english-27/notes/LEGAL-SOURCES.md`)
- **RBI (Commercial Banks – RBC) Directions 2025** (RBI/2025-26/170, updated as on 1 Oct 2026; re-fetched 30 Nov,
  sha256 5b88cc0a…68cda84f):
  - para 160(1) notify the shortfall by SMS / email / letter; charges apply only if not restored within a month
  - 160(2) not less than one month from the notice
  - 160(4) charges proportionate to the shortfall (a fixed % of the difference; slabs allowed)
  - 160(6) the savings balance must not turn negative solely because of these charges
  - Notes: 159 disclosure; 160(5) reasonable; 209 none on inoperative accounts; BSBD needs no minimum.
  - Applies to commercial banks (para 3).

### Creative decisions
- **Frame zero = thumbnail:** a phone banking app (SAVINGS A/C) with a big red −₹500, a zero-line marker in the red,
  a "MIN BAL. FINE −₹500" row and a pulsing red ↓ badge; "YOUR BALANCE: −₹500?"
- **Mechanism:** a glass balance gauge (₹200, illustrative) pressed by a FINE brick down to a hard steel floor at ₹0,
  where it stops with a clang and cracks (NEVER BELOW ₹0).
- **Then:**
  - LOW BALANCE alert + SMS/email/letter (WARNED FIRST)
  - a 1 MONTH calendar filling + a ₹ coin (AT LEAST A MONTH)
  - linked SHORTFALL/FINE bars (IN PROPORTION)
  - payoff: tap, reverse arrow, −₹500 → ₹0 (ASK TO REVERSE)
  - unchanged CTA
- **Narration:** 25.0 s of speech. Mix gain 6.4 dB (the pre-render mix measured −16.4 LUFS at 6.0 dB).
- **Stills fixes:**
  - the bell overlapped LOW BALANCE
  - the fine-row label was cramped (now "MIN BAL. FINE")
  - the reverse arrow and tick collided with the phone top
  - the warn card arrived 0.5 s into its scene (now springs at the cut)
  - the thumbnail was strengthened (red ↓ badge, stronger glow)

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-30-english-27/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st27 <times>
node render.cjs thumb .. courtlens-30s-english27-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build27 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english27-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english27-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english27-01.mp4 ../courtlens-30s-english27-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 104..893, y 285..449; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.57/255.
- **Decoded-frame review:** a "−₹0" flash while the counter rolled through zero was fixed by re-rendering frames
  74–91, 143–157 and 743–771 (`node render.cjs range $S/build27/frames <a>-<b>`). Boundary frames are byte-identical.
  Then `SKIP_FRAMES=1 ./build.sh`, and all checks were re-run.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Batch 26 checkpoint (MV Act s.134A text):** still open (see Status).
- **Scope:** the RBI directions read cover commercial banks only. Small Finance, Payments, Local Area and co-operative
  banks have their own directions (not read).
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build27/frames` is deleted
  after delivery.

## Round 2026-11-29 (english-26, batch 26): "You helped. Now you pay?": Good Samaritan rights at the hospital

### Status
- **Confirmed before edits:**
  - CLAUDE.md, START_HERE, context 00–05, 08–10 and the animation skill reread
  - remote fetched; clean and in sync at a35502c
  - **no batch-26 folder or file locally or remotely**; disk 26 GB free
- **Topic:** the proposed cinema outside-food question is **already episode 18** (same SC judgment, same water /
  infant-food / medical distinction), so a substantially different question was chosen:
  - Good Samaritan protections when you take a road-accident victim to hospital
  - record: `context/episodes/2026-11-29-english26-good-samaritan-hospital.md`
- CHECKPOINT (before the full render, commit 5feb503): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-29-english-26/courtlens-30s-english26-01.mp4`
    sha256 `8a022dbe55bc6dc14b4b030d64743ccfab38eab95da2e7b118ea3c73abfc8102`
  - `courtlens-30s-english26-01-thumbnail.png`
    sha256 `7ef8770248c9e5b24b36bd575a6938f9917439d52a58dd30bd900cb315f1d611`
  - QA: `production/30s/2026-11-29-english-26/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-29-english-26/notes/LEGAL-SOURCES.md`)
- **CMVR Chapter IX** (G.S.R. 594(E), 29 Sep 2020, under MV Act s.134A; Gazette scan annexed to MoRTH letter
  RT-25050/03/2020-RS, sha256 f74f2ad7…21f56):
  - r.168(2) no further requirements by police or hospital; permitted to leave immediately
  - r.168(3) no one may compel name, identity or address; becoming an eye-witness is solely their choice
  - r.168(4) the hospital can't force (a) personal info incl. for the MLC form, (b) admission procedure, (c) medical
    expenses
  - r.169(2) examination at a time and place of their convenience
- **s.134A(1):** no civil or criminal liability for the victim's injury or death from negligence while helping (PIB
  1 Oct 2020, Release 1660551). **The Act text itself was not retrieved** (India Code 403; eGazette 503/TLS):
  checkpoint.

### Creative decisions
- **Frame zero = thumbnail:** a night emergency entrance (glowing EMERGENCY sign, glass doors, a stretcher at the
  edge) with the ADMISSION form (NAME / PHONE / red DEPOSIT ₹) in front; "YOU HELPED. NOW YOU PAY?"
- **One object transformation:** the form's demands are struck out one by one (DEPOSIT struck → NOT YOUR BILL;
  NAME/PHONE padlocked → NAME? OPTIONAL).
- **Then:**
  - WITNESS? YES/NO card with your finger choosing, then calendar + house (YOUR CHOICE)
  - gavel bouncing off a shield over a first-aid kit (NOT LIABLE)
  - payoff map: scooter → route to hospital → walk out (FREE TO LEAVE)
  - unchanged CTA
- **Narration:** 22.8 s of speech; no trims needed. Mix gain 6.0 dB (the pre-render mix measured −15.4 LUFS at
  6.6 dB).
- **Stills fixes:**
  - the hook → stamp blank beat was removed (the hook now fades out to v3+0.2; the stamp is at 6.0)
  - the witness card now starts larger
  - the finger withdraws before the calendar appears
  - the name-scene form scale was reduced so it clears the pill

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-29-english-26/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st26 <times>
node render.cjs thumb .. courtlens-30s-english26-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build26 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english26-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english26-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english26-01.mp4 ../courtlens-30s-english26-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 117..884, y 285..449; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.55/255.
- Render: 900/900 frames in one pass, no retries. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **MV Act s.134A text:** not read from India Code or the Gazette (403 / 503 / TLS). The liability line rests on PIB's
  official statement of s.134A. Re-read the Act, including the Explanation defining "Good Samaritan", when reachable.
- The rules were read from the Gazette scan annexed to a MoRTH letter on a state portal; the MoRTH-hosted PDF
  returned HTML here.
- Batch-25 checkpoints (DGCA Part II final 2026 text) remain open.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build26/frames` is deleted
  after delivery.

## Round 2026-11-27 (english-25, batch 25): "Flight cancelled. Voucher only?": DGCA refunds vs vouchers

### Status
- **Confirmed before edits:**
  - resumed after a usage-limit pause; CLAUDE.md and this file reread; remote fetched
  - clean and in sync at 1375737
  - **no batch-25 folder locally or remotely and no batch-25 scratch files**, so nothing was lost or duplicated
- **Topic:** new (no flight episode in 01–24; episode 08 was a late train) and used as given. Record:
  `context/episodes/2026-11-27-english25-flight-voucher-refund.md`.
- CHECKPOINT (before the full render, commit d065289): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-27-english-25/courtlens-30s-english25-01.mp4`
    sha256 `1644447a6c04307c39db6008a6de7efda651fbad4d2e247305099848e87a64c8`
  - `courtlens-30s-english25-01-thumbnail.png`
    sha256 `ee10b3dbf7e08d2498ba9be3e49313bef28ea377bc5d87870c55d86bb08837a2`
  - QA: `production/30s/2026-11-27-english-25/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-27-english-25/notes/LEGAL-SOURCES.md`)
- **DGCA CAR S3 Series M Part IV, Rev. 4** (25 Jan 2023, effective 15 Feb 2023; official PDF, sha256 3b4b5084…3ff4a):
  - 3.3.1 alternate flight or refund "as acceptable to the passenger"
  - 3.3.2 under 24 h notice: an acceptable alternate flight, or compensation (₹5,000 / 7,500 / 10,000 by block time,
    or fare + fuel if less) in addition to the full refund
  - 3.3.4 / 1.5 no compensation for causes beyond control, incl. meteorological conditions
  - 3.7.1 compensation in cash or bank transfer; vouchers only with the passenger's signed agreement
- **Part II clause 3(f):** the credit shell is the passenger's prerogative, not the airline's default. It comes from
  the DGCA portal copy, apparently the Nov 2025 draft; the **final 24 Feb 2026 revision was not retrieved
  (checkpoint)**. The SC (1 Oct 2020) records the clause as the petitioners' description; 2026 reports are consistent.

### Creative decisions
- **Frame zero = thumbnail:** an airport gate at dusk (plane at the gate, "FL 214 BOM CANCELLED" screen), the boarding
  pass stamped CANCELLED with a gold VOUCHER card pushed over its corner; "FLIGHT CANCELLED. VOUCHER ONLY?"
- **Mechanism:** the voucher flips into NEW FLIGHT / FULL REFUND (YOUR CHOICE).
- **Conditions:** credit shell switch, DEFAULT struck (YOUR CALL); < 24h ring + unsuitable alternate ✕ (< 24 HOURS);
  refund + ₹ bars by flight length → bank (CASH OR BANK); weather: compensation ✕, refund ✓ (NO COMPENSATION).
- **Payoff:** the voucher pushed away + a written request (REFUND, IN WRITING).
- **Narration:** trimmed from 30.6 s to 26.9 s of speech; "D.G.C.A." for the TTS.
- **Mix gain:** 6.6 dB (−16.2 LUFS on the pre-render mix).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-27-english-25/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st25 <times>
node render.cjs thumb .. courtlens-30s-english25-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build25 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english25-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english25-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english25-01.mp4 ../courtlens-30s-english25-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Fixed before the full render (stills review)
- The departures-screen "CANCELLED" chip covered "BOM", so the font and chip were resized.
- The boarding-pass stamp overflowed the card, so it was resized and lowered; the voucher now overlaps only the corner.
- A ghost-money cue was removed as clutter.
- The DEFAULT stamp collided with the CREDIT SHELL title, so it moved.
- The bank icon overlapped the ₹10,000 label, so the icon and arrow moved up.

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.2 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 108..891, y 303..448; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.67/255.
- Render: 900/900 frames in one pass, no retries. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Part II final text:** the final 24 Feb 2026 revision was not retrieved. The credit-shell clause rests on the DGCA
  portal copy (apparently the Nov 2025 draft), the SC's 2020 record and consistent 2026 reports. Re-read the final CAR
  when reachable.
- **Part IV:** Rev. 4 (2023) is treated as current. No later official revision was found.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build25/frames` is deleted
  after delivery.

## Round 2026-11-23 (english-24, batch 24): "Locker robbed. Who pays?": bank locker liability (RBI)

### Status
- **Confirmed before edits:** CLAUDE.md and this file reread; current remote branch fetched; clean and in sync at
  9e7008d. Batch 23 was delivered, so nothing was pending or duplicated. Only english-24 is generated.
- **The proposed topic (landlord entry) repeats episode 12** (TN s.17; 24-h written notice; 7 am–8 pm). Episodes 11
  and 20 used the same Act.
- **Replacement (unrelated, and different from batch 23's licence in question, setting and mechanism):** bank locker
  liability. Record: `context/episodes/2026-11-23-english24-bank-locker-liability.md`.
- CHECKPOINT (before the full render, commit 8c03998): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-23-english-24/courtlens-30s-english24-01.mp4`
    sha256 `ff23f4c838fb125c9099267acfd3a6ce68795a139975239576f769eeb3ea11a5`
  - `courtlens-30s-english24-01-thumbnail.png`
    sha256 `6df8176563c4048ca572d95070b3d7b49f6a346fe2e171b1793d401ca9911f58`
  - QA: `production/30s/2026-11-23-english-24/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-23-english-24/notes/LEGAL-SOURCES.md`)
- **RBI Commercial Banks – Responsible Business Conduct Directions 2025** (RBI/2025-26/170, updated 1 Oct 2026; HTML
  sha256 bfcd0d09…120c8):
  - para 258: fire, theft / burglary / robbery, dacoity, building collapse or employee fraud → liability = 100 × the
    prevailing annual locker rent
  - para 257: no liability for acts of God (earthquake, floods, lightning, thunderstorm) or the customer's sole
    negligence; appropriate care still required
  - para 260: no record of contents; the bank may not offer contents insurance
- **Scope:** commercial banks (excluding SFBs, payments banks and LABs). Other bank types have separate directions
  (not read).

### Creative decisions
- **Frame zero = thumbnail:**
  - a dark vault with a wall of two-key steel lockers, locker 212 hanging open and empty, a red alarm sweep (clipped to
    the vault), and an empty red velvet jewellery box in the foreground
  - "LOCKER ROBBED. WHO PAYS?"
  - voice at 0.05 s
- **Beats:**
  - RBI LOCKER RULES stamp
  - theft / fire / collapse icons
  - staff badge stamped FRAUD
  - one rent coin → ×100 stack (100 × RENT)
  - storm, flood and quake ✕ (NOT LIABLE)
  - bank policy pushed back ✕ (NOT FROM THE BANK)
  - payoff: rent slip ×100 + own insurance shield (OWN INSURANCE)
- **Narration:**
  - "RBI rules for banks say" (heard "banksay") became "RBI's locker rules say"
  - "insure" (heard "ensure") became "buy your own insurance"
  - the normaliser maps "one hundred times" and "jewelry"
- **Mix gain:** 6.3 dB (−16.1 LUFS on the pre-render mix).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-23-english-24/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st24 <times>
node render.cjs thumb .. courtlens-30s-english24-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build24 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english24-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english24-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english24-01.mp4 ../courtlens-30s-english24-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Fixed before the full render (stills review)
- **Alarm sweep:** the red beam crossed the hook caption and the y<280 zone, so it is now clipped inside a new dark
  vault backdrop. The backdrop also gives frame zero more contrast.
- **Flood:** the floodwater had a hard flat bottom edge, so it now fades out.
- **Rent slip:** the "×100" chip covered "RENT", so it moved outside the slip.

### Fixed after the full render (decoded review)
- The events shot was near-empty for about 0.5 s (7.0–7.5 s), so dashed placeholder slots now fill on each word.
- **Re-render and re-mux:**
  ```bash
  node render.cjs range $S/build24/frames 200-305
  SKIP_TTS=1 SKIP_FRAMES=1 PY=$S/tts/venv/bin/python WORK=$S/build24 PYTHONDONTWRITEBYTECODE=1 ./build.sh
  ```
- Neighbours 197–199, 306–308, 0 and 899 were bit-identical.

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.1 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 104..894, y 285..449; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.68/255.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** commercial banks only (SFBs, payments banks, LABs and co-operative banks have separate directions, not
  read). The narration says "RBI's locker rules"; the scope is in the notes.
- **Brief light frames:** about 5.35 s and 11.95 s, each under 0.3 s.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build24/frames` is deleted
  after delivery.

## Round 2026-11-21 (english-23, batch 23): "Paper or phone?": driving licence in DigiLocker at a traffic check

### Status
- **Confirmed before edits:** CLAUDE.md and this file reread; branch clean and in sync at 9d17ffb. Batch 22 was
  delivered, so nothing was pending or duplicated. Caches were intact.
- **The proposed topic (a NO RETURNS bill vs a defective toaster) repeats episodes 04 and 01.** Batches 08, 13, 16 and
  21 rejected it too.
- **Replacement (unrelated, and different from batch 22's valet in question, setting and mechanism):** a licence on
  your phone at a traffic check. Record: `context/episodes/2026-11-21-english23-licence-digilocker.md`.
- CHECKPOINT (before the full render, commit 8587172): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-21-english-23/courtlens-30s-english23-01.mp4`
    sha256 `8ac285b09c85f9d5eedea53e37fe659eac4884ea2ced5f0ede1c70b80546ffe4`
  - `courtlens-30s-english23-01-thumbnail.png`
    sha256 `3971a769b510b8fff6687d06f7c0d58ca175b7a57c2f2857f198160bb523f6fd`
  - QA: `production/30s/2026-11-21-english-23/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-21-english-23/notes/LEGAL-SOURCES.md`)
- **CMVR r.139 as amended by G.S.R. 1081(E), 2 Nov 2018:** "in physical or electronic form". Read via a reproduction;
  the MoRTH PDF was not retrievable here (checkpoint).
- **MoRTH letter RT-11036/64/2017-MVL, 8 Aug 2018** (official copy in Kerala Police Circular 25/2018):
  - DigiLocker/mParivahan records are "at par with the original documents"
  - impounding is reflected electronically via eChallan, with no physical seizure
- **PIB 26 Sep 2020 (ID 1659408; G.S.R. 584(E), w.e.f. 1 Oct 2020):** physical forms "shall not be demanded" once an
  officer validates electronically, "including in cases where there is an offence made out necessitating seizure".

### Creative decisions
- **Frame zero = thumbnail:**
  - a windshield view of a night POLICE checkpoint with red/cyan glow, road, cone and a fading dashboard (an empty
    wallet slot "?" and the phone glowing with a licence)
  - "PAPER OR PHONE?"
  - voice at 0.05 s
- **Beats:**
  - card → phone (ELECTRONIC FORM)
  - app tiles
  - card = phone (SAME AS ORIGINAL)
  - device scan → VERIFIED, paper ✕ (NO PAPER DEMANDED)
  - OFFENCE → record to database (RECORDED ONLINE)
  - + ADD (ADD IT NOW)
- **Narration:**
  - TTS spells "Diji Locker" and "M Pari-vaahan"; the normaliser maps phonetic/ASR spellings and licence/offence
    variants
  - "Stopped at…" became "You're stopped at…"
- **Mix gain:** 7.4 dB (−16.2 LUFS on the pre-render mix; fewer words than earlier episodes).
- **Self-check during research:** a retry of the MoRTH PDF with a browser user agent was blocked by the session's
  permission policy. It was not worked around; official copies via the Kerala Police and PIB were used instead.

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-21-english-23/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st23 <times>
node render.cjs thumb .. courtlens-30s-english23-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build23 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english23-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english23-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english23-01.mp4 ../courtlens-30s-english23-01-thumbnail.png ../qa/frame-zero.jpg 230 470 470 545
```

### Fixed before the full render (stills review)
- The dashboard ended in a hard horizontal edge at y≈1480. It now fades into the paper, and the steering wheel is
  clipped.

### Fixed after the full render
- **Frame 0 vs thumbnail:** they differed (2.81/255) because of the light phase, glow and wallet pulse. The t=0 values
  now equal the thumbnail's; frames 0–150 were re-rendered (neighbours 151–153, 600 and 899 bit-identical).
- **Proper noun on the final mix:** "M Pari-vaahan" was transcribed as "M. Perry Vaughan". The TTS spelling became
  "em Puh-ree-vaa-hun" (tested: "M. Parivahan"); l5 was re-synthesised.
- **Re-render and re-mux:**
  ```bash
  node render.cjs range $S/build23/frames 0-150
  SKIP_TTS=1 SKIP_FRAMES=1 PY=$S/tts/venv/bin/python WORK=$S/build23 PYTHONDONTWRITEBYTECODE=1 ./build.sh
  ```

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.3 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 113..885, y 285..449; y<280 clear.
- Frame 0 vs thumbnail mean abs diff 1.55/255.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **G.S.R. 1081(E):** the amending text was read via a reproduction. The MoRTH PDF was not retrievable here, so re-read
  the Gazette when reachable. The core "not demanded" claim rests on the official PIB release and MoRTH's letter.
- **Proper nouns:** "DigiLocker" and "mParivahan" use phonetic TTS spellings. A native listen is recommended to
  confirm they sound natural.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build23/frames` is deleted
  after delivery.

## Round 2026-11-19 (english-22, batch 22): "Your car. Your risk?": valet "owner's risk" ticket (SC, 2019)

### Status
- **Confirmed before edits:** CLAUDE.md and this file reread; branch claude-video/courtlens clean and in sync at
  94beeff. Batches 20 and 21 were delivered, so nothing was pending or duplicated. Scratchpad caches (Kokoro, whisper)
  were intact.
- **The proposed topic (restaurant service charge) repeats episode 06.** The replacement is the valet "owner's risk"
  ticket (new in 01–21). Record: `context/episodes/2026-11-19-english22-valet-owners-risk.md`.
- The 19 Nov layout brief is persisted as an addendum in `context/09-feedback-rules-2026-11-11.md`.
- CHECKPOINT (before the full render, commit 9d03229): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-19-english-22/courtlens-30s-english22-01.mp4`
    sha256 `592900abd62ccd2c60e44b0ac1ad98049d98270f4cbd0720940c0bffd0a44fc2`
  - `courtlens-30s-english22-01-thumbnail.png`
    sha256 `5716faf1c11dd39ce256f7416cf18bde761503c36201c52eff5dbb6dcb2577a3`
  - QA: `production/30s/2026-11-19-english-22/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-19-english-22/notes/LEGAL-SOURCES.md`)
- **SC, Taj Mahal Hotel v. United India Insurance Co. Ltd., CA 8611/2019, 14 Nov 2019** (official PDF, sha256
  44b4453a…db26104):
  - paras 18.2–18.3: valet custody = bailment; a mere parking licence is not
  - paras 18.7–18.8: even if complimentary
  - para 19: failure to return = prima facie negligence; the burden is on the hotel
  - paras 28–30: the s.151 care can't be contracted out of; "owner's risk" clauses don't rescue a negligent hotel
- **Scope:** limited to hotels (para 28). Later commission orders (2023, 2024) follow it (notes only). No later SC
  change was found.

### Creative decisions
- **Central object:** a thick 3D valet ticket with keys. Its red fine-print line "PARKED AT OWNER'S RISK" glows at
  frame zero, is struck on "can't excuse" and tears off on "negligence".
- **Beats:** keys to the valet → care shield; FREE tag; car lost (dashed) then scratched; a PROOF weight on the
  hotel's pan; a self-park bay with no handover ✕; payoff: keep the ticket + write.
- **Layout:** captions raised to y≈280–460 (baselines 396 or 354/434; hook 92 px); chip at y 478; pills at
  y≈1356–1456.
- **Narration:** l9 reordered to end on "in writing" (the ASR heard "in riding"). The normaliser maps "twenty
  nineteen".
- Mix gain is 6.0 dB (−16.1 LUFS / −2.4 dBTP measured on the pre-render mix).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-19-english-22/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st22 <times>
node render.cjs thumb .. courtlens-30s-english22-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build22 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english22-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english22-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english22-01.mp4 ../courtlens-30s-english22-01-thumbnail.png ../qa/frame-zero.jpg
```

### Fixed before the full render (stills review)
- **Frame zero:** the keys covered "VALET" and "No." collided with "047". The key ring moved to the corner (keys hang
  outside the card), "No." was removed, and VALET shrank slightly.
- **FREE tag:** it covered the stand's VALET sign, so it moved up between the post and the podium.

### Fixed after the full render (decoded review and final-mix ASR)
- **Hook caption:** the ink reached y 277, so it is now 90 px, centred at y 400 (ink ≥ 285). qa.py's top zone is now
  y<280, per the brief.
- **Transitions:** dips became cross-fades (incoming scenes start 0.18 s early). The self-park figure now appears
  after the car parks. The episode was fully re-rendered.
- **Masked hook word:** the final-mix ASR heard l1 as "Your car at your risk" because the key jingle at 0.3 s masked
  it. The swing and jingle moved to 1.2 s and the rustle was softened. Re-render, verify and re-mux:
  ```bash
  node render.cjs range $S/build22/frames 0-125
  SKIP_TTS=1 SKIP_FRAMES=1 PY=$S/tts/venv/bin/python WORK=$S/build22 PYTHONDONTWRITEBYTECODE=1 ./build.sh
  ```
  Neighbours 126–128 were bit-identical.

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.2 LUFS, true peak −2.4 dBFS; 10/10 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 117..884, y 285..452 (band y≈280–460); y<280 clear (darkest pixel 205).
- Frame 0 vs thumbnail mean abs diff 1.67/255.

### Unresolved
- Listening is ASR-only. Nobody watched or listened in real time.
- **Scope:** the ruling is limited to hotels (para 28). The narration says "a hotel's valet". Restaurant and other
  applications by consumer commissions are in the notes only, not read in full.
- **Brief light frames:** about 4.0–4.2 s and 23.0–23.3 s, while the stamp and ticket spring in.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build22/frames` is deleted
  after delivery.

## Round 2026-11-18 (english-21, batch 21): "Pay early, get fined?": loan pre-payment charges (RBI)

### Status
- Started after batch 20 was delivered, pushed (cba0f5e) and attached in this same continuation session.
- **The proposed topic repeats episodes 01/04:** the change-of-mind return vs faulty product vs disclosed policy was
  the core split of both, and batches 08, 13 and 16 rejected it as a repeat. The replacement is loan pre-payment charges
  (new in 01–20). Record: `context/episodes/2026-11-18-english21-loan-prepayment-charges.md`.
- CHECKPOINT (before the full render, commit 4d6631c): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-18-english-21/courtlens-30s-english21-01.mp4`
    sha256 `85523e0101cbc99c948f365609ce2a5a3bddd03a91859dc1cf304450604f537e`
  - `courtlens-30s-english21-01-thumbnail.png`
    sha256 `ea23b446272937fba3722132397977fe3004ddf2874c7c8f9a242c533350a1e6`
  - QA: `production/30s/2026-11-18-english-21/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-18-english-21/notes/LEGAL-SOURCES.md`)
- **RBI Commercial Banks – Responsible Business Conduct Directions 2025** (updated 1 Oct 2026):
  - para 352: no pre-payment charge on existing floating-rate non-business term loans to individuals
  - para 353: from 1 Jan 2026, none on floating-rate loans to individuals (non-business and business) and MSEs; any
    source of funds, part or full, no lock-in; other cases per policy, but only if disclosed in the sanction letter,
    agreement and KFS
- **RBI NBFC – Responsible Business Conduct Directions 2025** (updated 1 Jul 2026), paras 33–34: the same for
  non-business loans; business loans depend on the layer.
- **RBI (Pre-payment Charges on Loans) Directions 2025** (2 Jul 2025): applies to commercial banks (except payments
  banks), co-operative banks, NBFCs and AIFIs.

### Creative decisions (18 Nov feedback applied)
- **Central object:** the padlocked LOAN ball and chain with a red "2% FEE" tag (2% is illustrative). It is blocked in
  the escalation and springs open in the answer.
- **Inserts, one condition each:** a "%" buoy on waves (floating); home/studies/wallet tiles (not for business); a
  debt tower plus a new lender (part or full, any source); a "%" in concrete with the papers (fixed, if disclosed); the
  sanction letter and a magnifier (payoff).
- **Text:** one 1–3-word pill per beat.
- **Frame zero = thumbnail:** "PAY EARLY. GET FINED?" with a soft cyan halo; voice at 0.05 s.
- **Narration:** "NBFCs" was heard as "NBFC" (the plural dropped), so it became "banks and finance companies". The
  normaliser maps "two percent".
- Mix gain is 6.0 dB (−16.0 LUFS / −2.2 dBTP measured on the pre-render mix).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-18-english-21/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st21 <times>
node render.cjs thumb .. courtlens-30s-english21-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build21 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english21-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english21-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
$S/tts/venv/bin/python capcheck.py ../courtlens-30s-english21-01.mp4 ../courtlens-30s-english21-01-thumbnail.png ../qa/frame-zero.jpg
```

### Fixed before the full render (stills review)
- **Frame zero:** the lock and ball were enlarged, the chain made longer and visible, and a brand-cyan halo added.
- **Caption band:**
  - the opened shackle grazed the band at ~13.6 s, so the lift and rotation were reduced and the unlock scene lowered
    28 px
  - the torn tag's path would have crossed the band, so it now exits right
  - the concrete block's slam started at y≈496, so it now starts at 860
- **Fixed-rate beat:** the loan papers sat near the right edge, so they moved in (x 735) and the concrete moved left.

### Fixed after the full render (frame review)
- **"ANY SOURCE" too late:** the ✓ and pill appeared only as the tower scene faded. newLender/arc/anySrc moved to
  15.55/16.0/16.5, and the tower window was extended to 17.5.
- **Near-blank beat (8.7–9.1 s):** the icons now start at 8.95, and the buoy fades later.
- **Re-render and re-mux:**
  ```bash
  node render.cjs range $S/build21/frames 250-310
  node render.cjs range $S/build21/frames 460-526
  SKIP_TTS=1 SKIP_FRAMES=1 PY=$S/tts/venv/bin/python WORK=$S/build21 PYTHONDONTWRITEBYTECODE=1 ./build.sh
  ```
- Neighbour frames 247–249, 311–313, 457–459 and 527–529 were bit-identical on a fresh render.

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.0 LUFS, true peak −2.3 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 117..884, y 331..518; top zone darkest pixel 205.
- Frame 0 vs thumbnail mean abs diff 1.61/255 outside the chip band.

### Unresolved
- Listening is ASR-only. Nobody listened to it or watched it in real time.
- **Lender coverage:** Small Finance Banks, Payments Banks, RRBs, Local Area Banks and co-operative banks have
  separate consolidated directions, which were not read. The July 2025 Directions covered co-operative banks and all
  commercial banks except payments banks.
- **Loans before 2026:** the older-loan rule (paras 352/33) has no explicit "source of funds / part or full" wording.
  The narration's wording is in the new-loan text and is consistent with the unconditional older ban.
- **Crossfade dips:** brief dips to paper (≈0.2–0.3 s at 5.55, 9.0 and 21.5 s) remain; this is the established
  style.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request. No automation and no further episode unless asked. `$S/build21/frames` is deleted
  after delivery.

## Round 2026-11-18 (english-20, batch 20): "Deposit gone for wear and tear?": security deposit (Tamil Nadu)

### Status
- **Continuation:** new app-isolated Code session (account load-balancing, expressly authorised 18 Nov). Context:
  `context/10-continuation-2026-11-18.md`.
- **Confirmed before edits:**
  - repo cumbersomeamir/animations, branch claude-video/courtlens
  - working tree clean and in sync with origin at 8ac97e0
  - no batch-20/21 folder locally or on the remote (nothing to resume or duplicate)
  - caches restored, with model hashes matching
- **Topic:** new (no deposit or wear-and-tear episode in 01–19). Record:
  `context/episodes/2026-11-17-english20-deposit-wear-and-tear-tn.md`.
- **18 Nov feedback** persisted as an addendum in `context/09-feedback-rules-2026-11-11.md`.
- CHECKPOINT (before the full render, commit c5772d2): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-17-english-20/courtlens-30s-english20-01.mp4`
    sha256 `6b8d5ca09fa636e4fae6cd4635f2b6e204676b06f8e4b884d5b7e6bbf5bb6d14`
  - `courtlens-30s-english20-01-thumbnail.png`
    sha256 `e324e28eb87b1f325b04d0002ad460c55d1c18d0e3f5d6a432e69e342496dd24`
  - QA: `production/30s/2026-11-17-english-20/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-17-english-20/notes/LEGAL-SOURCES.md`)
- **TN Act 42 of 2017** (Gazette copy via PRS, sha256 09a11942…cc1a91; extends to the state's urban areas, s.1(2)):
  - s.11(2) as amended by Act 39 of 2018 s.9: refund "at the time of taking over of possession of the vacant premises
    by the landlord, after making due deduction of any liability of the tenant"
  - s.15(1): "Notwithstanding any contract in writing to the contrary… as good a condition as at the commencement…
    except for normal wear and tear"
  - s.16(a): no intentional or negligent damage
  - Second Schedule Part A item 2: whitewashing walls / painting doors and windows = landlord
- No 2023–2026 amendment found. Act 19 of 2022 doesn't touch these sections, and its commencement is unconfirmed.

### Creative decisions (18 Nov feedback applied)
- **One continuous rented-flat diorama** in one-point perspective with a keyframed camera (dolly/zoom to the back
  wall, the window and the door). No slides.
- **One short label per beat:** NORMAL WEAR, LANDLORD'S JOB, DEDUCTED, AT HANDOVER, IN WRITING.
- **Frame zero = thumbnail:**
  - the padlocked ₹45,000 envelope in the worn flat, with a red ring on a stain
  - "DEPOSIT GONE FOR WEAR & TEAR?"
  - voice at 0.05 s
- **Motion beats:**
  - keys drop
  - rewind to move-in day, then a day/night time-lapse
  - roller wipe and a struck agreement line
  - a cricket ball cracks the window; notes fly as the amount rolls ₹45,000 → ₹43,500
  - the envelope returns; keys arc onto the peg
  - phone flashes with polaroids IN/OUT; a pen writes
- Amounts are illustrative. No forum is named (it would need the s.4-A registration caveat, and the feedback asked for
  less information).
- Mix gain is 6.0 dB (−15.9 LUFS / −2.4 dBTP measured on the pre-render mix).

### Exact commands (S = session scratchpad)
```bash
cd videos/courtlens/production/30s/2026-11-17-english-20/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st20 <times>
node render.cjs thumb .. courtlens-30s-english20-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build20 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english20-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english20-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Phone viewfinder:** it rendered as a solid navy block because the even-odd path was reset by `rr()`. It is now
  one see-through path.
- **Frame zero:**
  - the worn layer was too faint, so the stains are stronger and the inner vignette deeper
  - a picture "ghost" plus the key hook read as a face, so the ghost was removed and the hook became a peg
  - two red rings overlapped, so there is now one at t=0 and a second drawn on "faded"
- **Keys:** they were hidden behind the envelope, so they moved left.
- **Window beat:** the crack was small, so a cricket ball now flies in, with a tighter zoom (1.65).
- **Odometer:** it now rolls in ₹100 steps. The chip moved up to y=548, off the room frame.
- **Narration:** trimmed from 28.4 s to 26.4 s. "Tamil Nadu's tenancy law draws the line" was heard with a break, so
  it became "…says:".

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −15.9 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 104..897, y 358..516 (`src/capcheck.py`); top zone darkest pixel 205.
- Frame 0 vs thumbnail mean abs diff 1.52/255 outside the chip band.
- Render: 900/900 frames in one pass (107 s), no retries. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody listened to it or watched it in real time.
- **Interpretation:** a cost the Act excludes (normal wear and tear) or assigns to the landlord (repainting) is not a
  "liability of the tenant" for s.11(2). No court ruling on this point was read.
- The commencement of Act 19 of 2022 is unconfirmed; it doesn't touch the sections used. The principal Act's
  22 Feb 2019 commencement rests on secondary sources plus the G.O. reference.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Batch 21 (English) in this session. `$S/build20/frames` is deleted after delivery.

## Round 2026-11-17 (english-19, batch 19): "₹18 for their bag?": carry bag charges

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at 464b92f. Batch 18 was delivered and is
  not repeated.
- The proposed topic ("Can a shop charge more than MRP?") repeats episode 02. The replacement is a carry bag charged at
  the billing counter. Record: `context/episodes/2026-11-17-english19-carry-bag-charge.md`.
- CHECKPOINT (before the full render, commit fafd99d): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-17-english-19/courtlens-30s-english19-01.mp4`
    sha256 `fee5078b4f9cf67d500ce9dd0b359207201535dfd2138a2a21b673146997ecac`
  - `courtlens-30s-english19-01-thumbnail.png`
    sha256 `7265fd8c64460c19b8253807d4509b6710cf577f4cef809efe8c41ecab049343`
  - QA: `production/30s/2026-11-17-english-19/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-17-english-19/notes/LEGAL-SOURCES.md`)
- **NCDRC, Bata India Ltd v. Dinesh Parshad Raturi, RP 1715/2019 with RP 774/2020, 27 Nov 2024 (full text read):**
  - 23.1: no obligation to give bags free
  - 23.2: purchase optional
  - 23.3: a bag with the seller's name or logo can't be charged for
  - 23.4: empty own bags allowed (unless local law prohibits)
  - 23.5: notices incl. at the entrance; invoice notice not enough
- **NCDRC, Big Bazaar v. Ashok Kumar, RP 975/2020, 22 Dec 2020:** prior notice before choosing the shop and goods.
- **Later orders, consistent:**
  - Uttarakhand State Commission, 30 Oct 2026: informed purchase, no law mandates free bags
  - South Delhi District Commission, 26 May 2026
- No Supreme Court ruling was found.

### Creative decisions
- **Frame zero = thumbnail:**
  - their "S · SHOP" logo bag with a red ₹18 tag on a lit billing counter, the receipt showing "CARRY BAG ₹18"
  - "₹18 FOR THEIR BAG?"
  - voice at 0.05 s
- **Beats:**
  - receipt line marked red
  - NATIONAL CONSUMER COMMISSION · 2024 stamp
  - the same bag returns plain: ✓/✕ "YOUR CHOICE"
  - the logo slams on and the tag flips to FREE: "LOGO BAG = FREE"
  - a tote swings in: "BRING YOUR OWN"
  - shopfront notice board "CARRY BAGS / ₹ EXTRA / OPTIONAL": "BEFORE YOU SHOP"
  - three steps
  - CTA
- **Attribution:** the conditions are "The National Consumer Commission said:" (directions in the Bata case).
- **Not narrated (no blanket "illegal" claim):** state orders, plain-bag pricing, local-law limits.
- **Narration:** trimmed from 29.0 s to 24.7 s (year moved to the stamp; "So at the counter" dropped).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-17-english-19/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st19 <times>
node render.cjs thumb .. courtlens-30s-english19-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build19 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english19-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english19-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The logo's rubber-stamp prop entered the caption band and pressed at the wrong spot. It was replaced by the
  series' slam-in of the logo itself (11.15 s, on "name or logo").
- The counter front was too heavy, so it now fades earlier. The receipt was enlarged so "CARRY BAG ₹18" reads.
- The bag stage was raised so "YOUR CHOICE" clears the bottom overlay zone.
- Per-line ASR before the render: lines 1–8 word-perfect; brand heard as "Courtlands" (as in all episodes).

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.3 LUFS, true peak −2.4 dBFS; 9/9 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.012 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 106..892, y 330..518; top zone darkest pixel 154 (the bag dropping in at 6.3 s).
- Frame 0 vs thumbnail mean abs diff 1.56/255 outside the chip band.
- Render: 900/900 frames in one pass, no retries. Frame review found no defect needing a re-render.

### Unresolved
- Listening is ASR-only. Nobody listened to it or watched it in real time.
- The conditions are NCDRC directions in the Bata case (copied to all State Commissions), not a statute. The video
  attributes them ("The National Consumer Commission said:"). State orders vary in detail (notes only).
- A Hindustan Times snippet about the Supreme Court and a commission judgment could not be opened (403) or
  identified. No Supreme Court carry-bag ruling was found.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.

### Next
- Await the next batch request.

## Round 2026-11-15 (english-18, batch 18): "Your snack. Their rule?": cinema outside food

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at d849161. Batch 17 was delivered and is
  not repeated.
- The proposed topic is new (no overlap with 01–17). Record:
  `context/episodes/2026-11-15-english18-cinema-outside-food.md`.
- CHECKPOINT (before the full render, commit 0ca9e30): sources, narration, audio lines, timeline, scene, notes and
  thumbnail were committed.
- DELIVERED:
  - `production/30s/2026-11-15-english-18/courtlens-30s-english18-01.mp4`
    sha256 `60feee0992051e7b5c50696e8855f20e282ddc26bbe295f75e5d5977983b540b`
  - `courtlens-30s-english18-01-thumbnail.png`
    sha256 `cc535470b202d501ac9294e2717fe31cd33b56eb67b733d4c9998281c4b5dcfb`
  - QA: `production/30s/2026-11-15-english-18/qa/QA.md`

### Verified facts (details: `production/30s/2026-11-15-english-18/notes/LEGAL-SOURCES.md`)
- **SC, K C Cinema (K C Theatre) v. State of J&K, CA 77/2023, 3 Jan 2023 (official PDF):**
  - paras 23/32/35: cinemas are private property and may set entry conditions, including no outside food
  - para 33: the cinemas' recorded statements of free hygienic drinking water, and reasonable food for an infant or
    young child in practice
  - para 34: the Court requests owners to consider medical/dietary cases case by case
- No later change was found.

### Creative decisions
- **Frame zero = thumbnail:**
  - a giant foil snack bag stopped (✕) at a lit cinema entrance with "NO OUTSIDE FOOD", a rope and a red carpet
  - "YOUR SNACK. THEIR RULE?"
  - voice at 0.05 s
- **Beats:**
  - the SUPREME COURT · 2023 stamp
  - the door ✓ "THEIR ENTRY RULES"
  - a glass fills with water + FREE
  - bottle + lunchbox ✓ "CHILD'S FOOD / REASONABLE AMOUNT"
  - DIET note + ASK bubble "CASE BY CASE"
  - three steps
  - CTA
- **Strength-accurate wording:** "cinemas told the court", "they also said", "the court asked".
- Mix gain is 6.0 dB (−16.1 LUFS measured on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-15-english-18/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st18 <times>
node render.cjs thumb .. courtlens-30s-english18-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build18 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english18-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english18-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Frame zero:** the ✕ on the bag covered the "N" of "NO OUTSIDE FOOD", so the sign moved right and the ✕ moved to
  the bag's other corner.
- **Child-food beat:** a ~0.85 s empty start, so the items now enter at 11.75.
- **Narration:** trimmed from 28.2 s to 25.2 s (the year moved onto the stamp). The WER normaliser now maps "twenty
  twenty three".

### Fixed after the full render (frame review)
- Two near-blank beats: the stamp moved 4.55 → 4.3 s; the DIET note moved 16.3 → 15.95 s (with "On a medical diet?").
- Only the affected frames were re-rendered, then re-muxed:
  ```bash
  node render.cjs range $S/build18/frames 118-181
  node render.cjs range $S/build18/frames 475-503
  SKIP_TTS=1 SKIP_FRAMES=1 PY=$S/tts/venv/bin/python WORK=$S/build18 PYTHONDONTWRITEBYTECODE=1 ./build.sh
  ```
- Neighbour frames 112–117, 182–186, 469–474 and 504–505 were bit-identical on a fresh render. 501–503 differed, so
  the range was extended to 503.

### Verification (final MP4, all PASS)
- 30.000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −16.2 LUFS, true peak −2.5 dBFS; 8/8 lines at +3 ms; CTA 26.95–29.90 s.
- ASR WER 0.013 (only "Courtlens" → "Courtlands"); no words outside caption windows.
- Caption ink x 107..892, y 330..518; top zone darkest pixel 204.
- Frame 0 vs thumbnail mean abs diff 1.93/255 outside the chip band.

### Unresolved
- Listening is ASR-only. Nobody listened to it or watched it in real time.
- Water and child food are the cinemas' statements recorded by the Court (para 33), not directions. The video words
  them that way.
- The desktop review folder is not reachable from this environment. The MP4 is delivered in the repo and attached in
  chat.
- The thumbnail's marquee bulbs are at a slightly different chase phase from frame 0 (99th-percentile diff 11.3/255).

### Next
- Await the next batch request.

### Next
- Full render, QA, QA.md, delivery commit and push, attach the MP4 and thumbnail, then delete `$S/build18/frames`.

## Round 2026-11-15 (english-17, batch 17): "30 grams missing. Legal?": short net quantity in a sealed pack

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at d9f80f0. Batch 16 was delivered and is
  not repeated.
- The proposed topic (a delivery app charging above MRP) repeats Episode 02's MRP ceiling and overlaps Episode 05's
  checkout instrument, so a fresh same-genre question was chosen. Record:
  `context/episodes/2026-11-15-english17-short-weight-pack.md`.
- A worker restart and a "Try again" happened mid-research. Work resumed from the scratchpad, with nothing lost.
- Checkpoint commit 72e683d was made before the full render.
- DELIVERED: `production/30s/2026-11-15-english-17/courtlens-30s-english17-01.mp4`
  (sha256 759e4aee5821d171fcefcb7a3568458e63f8bcd05d1dccf1a31715889098db28) and the thumbnail
  `courtlens-30s-english17-01-thumbnail.png` (sha256 8a450791f2b5f5f323173b07334c4e6726b03d92540df3fbf32d902ec4ef6b00;
  = frame-zero composition + chip).

### Verification (final MP4)
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −15.9 LUFS / −2.4 dBTP.
- Narration 8/8 at +3 ms; CTA 26.95–29.90 s.
- Frame 0 = the thumbnail composition (mean diff 1.6/255); voice at 0.05 s.
- Caption ink x 108..892, y 347..514; y<300 clear.
- English ASR on the final mix: WER 0.014 (only "Courtlands"); all words fall in caption windows.
- The frame review found no defects needing a re-render.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-15-english-17/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- The principal Rules are a scanned Gazette PDF read visually (no text layer, no OCR here). The quoted passages were
  transcribed from pp.43, 63–64 and 72.
- The review folder is not reachable from this cloud session, so the MP4 and thumbnail are attached in chat.

### Verified facts (details: `production/30s/2026-11-15-english-17/notes/LEGAL-SOURCES.md`)
- **Packaged Commodities Rules 2011** (DoCA Gazette scan):
  - r.6(1)(c): net quantity = the commodity contained in the package
  - First Schedule Table I: 500–1000 g → maximum permissible error 15 g
  - r.21: a complaint triggers a test at the retailer; short beyond the error → seize and act against the dealer;
    "when packed" proviso for environmental loss; within the error → may be sold
- No amendment through 21 Sep 2026 changes these.

### Creative decisions
- **Frame zero = thumbnail:**
  - the big sealed "RICE · NET QTY 1 kg" pack, a bowl of contents on the scale at 970 g, and a "−30 g" tag
  - "30 GRAMS MISSING. LEGAL?"
  - the tag pulses on "missing"; voice at 0.05 s
- **Beats:**
  - the label glows and the scale blinks
  - a gram gauge with the 15 g allowed band, then the needle drops to 970 ("30 g SHORT = 2×")
  - the officer badge, tested at the shop, the SEIZED stamp
  - the WHEN PACKED caveat (sun and moisture, "MAY BE EXCUSED")
  - three steps
  - CTA
- Mix gain is 6.0 dB (−15.2 LUFS measured at 6.8 dB on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-15-english-17/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st17 <times>
node render.cjs thumb .. courtlens-30s-english17-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build17 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english17-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english17-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Frame zero:** the "−30 g" tag and the label highlight only appeared later, so they are now present at t=0 (= the
  thumbnail) and pulse on their words.
- **"When packed" beat:** the strip on the pack was too small, so a large "WHEN PACKED" label was added. "MAY BE
  EXCUSED" moved clear of the pack.
- **A caption overflowed two lines and threw in the renderer:** "Marked 'when packed'? Environmental loss can be
  excused." was split at the pause.
- **Narration:**
  - "Complain, and a Legal Metrology officer" was heard as "an illegal metrology officer", so it became "Complain. A
    Legal Metrology officer".
  - Speech was trimmed from 27.5 s to 25.6 s.

### Next
- Await the next request. No automation and no further episode unless asked. `$S/build17/frames` was deleted after
  delivery.

## Round 2026-11-15 (english-16, batch 16): "Their city, or yours?": file a consumer complaint where you live

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at 6b7b006. Batch 15 was finished and was
  not repeated.
- The proposed topic (a shop refusing a refund for a defective product) duplicates Episodes 01 and 04, so a fresh
  same-genre topic was chosen. Record: `context/episodes/2026-11-15-english16-consumer-court-your-city.md`.
- A usage-limit pause and a worker restart happened mid-research. Work resumed from the scratchpad
  (`$S/legal16`), with nothing lost.
- Checkpoint commit b1e936d was made before the full render.
- DELIVERED: `production/30s/2026-11-15-english-16/courtlens-30s-english16-01.mp4`
  (sha256 38f107c106022de6cd70b369b6f9a01ff7261448fc6ced2ed8e36e9853966ad9) and the thumbnail
  `courtlens-30s-english16-01-thumbnail.png` (sha256 3f469b9c11244e39cb101b2df8484d2da617ffe5cfee57e045d8eee47729e6b1;
  = frame-zero composition + chip).

### Verification (final MP4)
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.1 LUFS / −2.4 dBTP.
- Narration 8/8 at +3 ms; CTA 26.95–29.90 s.
- Frame 0 = the thumbnail composition (mean diff 1.5/255); voice at 0.05 s.
- Caption ink x 106..894, y 330..518; y<300 clear.
- English ASR on the final mix: WER 0.051. The only misses are spellings: "companies" for "company's", "EJGreedy" for
  "e-Jagriti", and "Courtlands". All words fall in caption windows.
- **Frame review fixes:** remedy placeholders (17.6–18.9 s), a DEADLINE label, the stamp moved to 5.5 s, and
  sequential payoff labels.
  - Frames 150–210 and 430–805 were re-rendered in place and the file re-muxed.
  - Neighbouring frames were verified bit-identical.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-15-english-16/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- **Fee rule:** the nil fee up to ₹5 lakh (2023 amendment) is in the notes only, from a legal-database reproduction.
  The e-Gazette was unreachable (TLS failure / 503).
- **Regulation 3(4):** read via a reproduction (taxguru), not the NCDRC PDF.
- **e-Jagriti screens:** not fetched. The video shows a generic form with the portal name only.
- **Review folder:** not reachable from this cloud session, so the MP4 and thumbnail are attached in chat.

### Verified facts (details: `production/30s/2026-11-15-english-16/notes/LEGAL-SOURCES.md`)
- **CPA 2019:**
  - s.34(2)(d): file where the complainant resides or personally works for gain
  - s.35(1)(a): the consumer files, and may file electronically
  - s.39(1): remove the defect, replace, refund with interest, compensation
  - s.69: two years, with condonation possible
- **Jurisdiction Rules 2021:** District Commission up to ₹50 lakh.
- **NCDRC Procedure Regulations 2020, reg. 3(4):** appear in person, through an agent or through counsel.
- **PIB 23 Dec 2025:** e-Jagriti (from 1 Jan 2025) is operational in all states and UTs.

### Creative decisions
- **Frame zero = thumbnail:**
  - your home in front, their HQ tower far away, YOURS/THEIRS pins
  - "THEIR CITY, OR YOURS?"
  - the pins bounce on their words; voice at 0.05 s
- **Beats:**
  - phone cracks, NO REPLY, ANOTHER STATE
  - the CPA stamp
  - a commission rises by your home while the tower fades ("WHERE YOU LIVE")
  - the generic e-Jagriti form: FILE → FILED ✓
  - YOU vs LAWYER "OPTIONAL"
  - a 2-year bar with a PROBLEM pin
  - four remedy tiles
  - bill + replies → folder → district commission
  - CTA
- Mix gain is 6.8 dB (−16.5 LUFS measured at 6.3 dB on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-15-english-16/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st16 <times>
node render.cjs thumb .. courtlens-30s-english16-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build16 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english16-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english16-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Frame zero:** the pins were missing (they popped in later), so they are now present at t=0 and bounce on their
  words. Frame 0 now equals the thumbnail composition.
- **"THEIRS" label:** it touched the series chip, so the tower moved right.
- **YOU/LAWYER labels:** they were overlapped by the figures' legs, so they moved down.
- **Evidence folder:** it flew into the caption band, so it now scales about its own centre and lands on the
  commission.
- **Narration:** trimmed from 28.9 s to 27.4 s of speech. "Keep the bill and every reply" became "Keep your bill, and
  every reply," (ASR heard "in").

### Next
- Await the next request. No automation and no further episode unless asked. `$S/build16/frames` was deleted after
  delivery.

## Round 2026-11-15 (english-15): can your employer keep your original certificates? (one Madras HC case)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at d62f13a. No job was running: english-14
  was delivered.
- The proposed topic is new (no overlap with 01–14). Record:
  `context/episodes/2026-11-15-english15-employer-certificates.md`.
- The new "FIRST FRAME IS CRITICAL" directive is persisted as an addendum in `context/09-feedback-rules-2026-11-11.md`.
- Checkpoint commit 3026771 was made before the full render.
- DELIVERED: `production/30s/2026-11-15-english-15/courtlens-30s-english15-01.mp4`
  (sha256 c85d0109e5530db43a653d7b7bd29dc419f921e9c47202f9bf2cc32f549720bb) and the thumbnail
  `courtlens-30s-english15-01-thumbnail.png` (sha256 04cedb68e587a5f7329fb3223cd87a776bc3df156892292ec17f96ba684c4f02;
  = frame zero + chip).

### Verification (final MP4)
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.0 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA 26.95–29.90 s.
- Frame 0 = the hero composition (matches the thumbnail, mean diff 1.6/255); voice onset 0.08 s.
- Caption ink x 109..889, y 330..518; y<300 clear.
- English ASR on the final mix: WER 0.013 (only "Courtlands"); all words fall in caption windows.
- Frame review found a ~0.9 s near-empty beat at 21.05–21.95 s. The first payoff step moved to 21.35, frames 630–805
  were re-rendered in place (`node render.cjs range $S/build15/frames 630-805`), and the file was re-muxed with
  `SKIP_FRAMES=1`. Neighbouring frames were verified bit-identical.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-15-english-15/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- The judgment text was read from Indian Kanoon's reproduction; the Madras HC's own copy was not fetched.
- The BNS s.316 mapping is per secondary concordances (the video cites no section number).
- The scope is one single-judge HC order (TN). Other HCs (Kerala, Madras 2008) were cited in the Delhi 2018 judgment
  but not read.
- The desktop review folder is not reachable from this cloud session, so the MP4 and thumbnail are attached in chat.

### Verified facts (details: `production/30s/2026-11-15-english-15/notes/LEGAL-SOURCES.md`)
- **Madras HC, *A. John Paul v. State* (Crl.OP 9920/2012, 10.07.2012):**
  - a school kept teachers' originals after they resigned, citing a "repay three months' salary" clause
  - certificates are "only entrusted" and "cannot be retained like a ransom"
  - the management may sue for money owed
  - police were directed to register a s.406 IPC case
- **Delhi HC, *Tomar v. UoI* (2018):** degrees cannot be held "by way of ransom" absent a bond clause. Supporting, not
  narrated.

### Creative decisions
- **Frame zero = thumbnail:**
  - the degree locked in an office glass drawer (HR plate, padlock, lit well, glass sheen) on a desk
  - "YOUR DEGREE. THEIR LOCK?"
  - `renderThumb` = `render(0)` + chip
  - voice onset 0.08 s
- **Beats:**
  - glass sheen + padlock rattle
  - resignation letter + "PAY UP FIRST" tag
  - degree handed to the HR tray (CUSTODY / WITH CONSENT)
  - MADRAS HIGH COURT · 2012 stamp
  - tag torn off: "NOT A RANSOM"
  - ₹ coin → courthouse: "SUE FOR IT"
  - police shield + case file "REGISTERED" / "BREACH OF TRUST"
  - three evidence steps
  - CTA
- Mix gain is 6.3 dB (−16.4 LUFS measured at 5.9 dB on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-15-english-15/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st15 <times>
node render.cjs thumb .. courtlens-30s-english15-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build15 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english15-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english15-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The drawer read like a screen, so a desk surface and an "HR" plate were added to make it an office drawer.
- The custody scene was small and its tick collided with "WITH CONSENT", so the scene was enlarged and the tick moved.
- The falling ransom tag crossed "NOT A RANSOM", so the label moved above the cabinet.

### Next
- Await the next request. No automation and no further episode unless asked. `$S/build15/frames` was deleted after
  delivery.

## Round 2026-11-14 (english-14): can the electricity company cut your power over a bill you dispute? (India)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at b782fd6. No job was running: english-13
  was delivered.
- The proposed topic (restaurant service charge) duplicates Episode 06, so a new same-genre topic was chosen. Record:
  `context/episodes/2026-11-14-english14-electricity-disconnection.md`.
- The approved rules in `context/09-feedback-rules-2026-11-11.md` were re-sent unchanged and apply as written.
- Checkpoint commit 5397727 (sources, narration, audio lines, timeline, scene, notes, thumbnail) was made before the
  full render.
- DELIVERED: `production/30s/2026-11-14-english-14/courtlens-30s-english14-01.mp4`
  (sha256 57cbf3ed137dcb85947a628c652e4606f8054ab4154c5632254aba72c24980ff) and the thumbnail
  `courtlens-30s-english14-01-thumbnail.png` (sha256 0931017c372a3c34248fc6e5b2bbefe2bf93aa522b317202922ab580b159be2f).

### Verification (final MP4)
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.0 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA 26.95–29.90 s (final 3.05 s); y<300 clear.
- Caption ink in decoded frames: x 104..891, y 330..518.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in caption
  windows.
- Render 900/900 with no capture retries.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-14-english-14/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- The official India Code copy of the Act was unreachable (CDN error or 403). s.56 is quoted from the Supreme Court's
  reproduction (2020).
- The Electricity (Amendment) Bill 2025: no enactment was found. The PRS bill page shows an unexplained "Passed" label,
  but the published draft does not amend s.56. Re-check if it is enacted.
- The desktop review folder is not reachable from this cloud session, so the MP4 and thumbnail are attached in chat.

### Verified facts (details: `production/30s/2026-11-14-english-14/notes/LEGAL-SOURCES.md`)
- Electricity Act 2003 s.56(1): disconnection for non-payment only after "not less than fifteen clear days' notice in
  writing".
- Proviso: no cut-off if the consumer deposits under protest the lower of (a) the sum claimed or (b) each month's
  charge at the preceding six months' average, "pending disposal of any dispute".
- The text is verbatim from the Supreme Court in *Bihar SEB v. Iceberg Industries* (27 Apr 2020).
- The Draft Electricity (Amendment) Bill 2025 does not amend s.56. No enactment was found as of 14 Nov 2026
  (checkpoint).

### Creative decisions
- Engine: english-13, with new props (bill with a disputed line, pendant lamp, plug/socket, notice envelope, 15-tile
  strip, bills bar chart with an average line, hourglass, step icons).
- Beats:
  - the lights die over a wrong bill (hook)
  - the "pay all or disconnect" notice and the plug yanked out (escalation)
  - the ELECTRICITY ACT stamp
  - notice + 15 clear days
  - bars → claim tower → UNDER PROTEST → PAY THE LOWER → average line ✓
  - the plug back in, the light returns, "SUPPLY STAYS ON / WHILE PENDING"
  - three steps + "PAID UNDER PROTEST"
  - CTA
- Hook words = thumbnail words = spoken hook: "Wrong bill. Lights out?"
- Amounts are illustrative.
- Mix gain is 5.9 dB (−15.6 LUFS measured at 6.3 dB on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-14-english-14/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st14 <times>
node render.cjs thumb .. courtlens-30s-english14-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build14 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english14-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english14-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Bill:** "THIS MONTH" collided with the amount, so the rows were resized.
- **Hook:** the bill stayed bright in the dark room, so the room now dims over the bill while the disputed line glows
  on top.
- **Hook → escalation:** the hook's zoom muddied the cut to the plug, so it became a short crossfade.
- **Notice:** the envelope was enlarged.
- **Chart:** "CLAIMED ₹9,800" collided with the UNDER PROTEST stamp, so the bar was shortened and the stamp moved.
- **Payoff:** the hourglass sat on the cable, so it was moved. The steps list was left-heavy, so it was centred.
- **Thumbnail:** the lamp cord showed through the chip, so the cord now starts below it.

### Next
- Await the next request. No automation and no further episode unless asked. `$S/build14/frames` was deleted after
  delivery (disk hygiene).

## Round 2026-11-13 (english-13): can a bank refuse to exchange your torn note? (India)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com. The working tree was clean and in sync with origin at 479fe5b. No older job was pending:
  english-12 was delivered.
- The proposed topic ("NO RETURNS" vs a defective product) duplicates Episodes 01 and 04, so a new same-genre topic
  was chosen. Record: `context/episodes/2026-11-13-english13-torn-note-exchange.md`.
- The approved rules in `context/09-feedback-rules-2026-11-11.md` were re-sent unchanged on 13 Nov and apply as
  written.
- Checkpoint commit 58a6580 (sources, narration, audio lines, timeline, scene, notes, thumbnail) was made before the
  full render.
- DELIVERED: `production/30s/2026-11-13-english-13/courtlens-30s-english13-01.mp4`
  (sha256 dbc4f175950a4bfe6e3e6618e820002ca6e824ac21f4aea844f4943d568b6913) and the thumbnail
  `courtlens-30s-english13-01-thumbnail.png` (sha256 60c3a9a030fc79761a8440e7332bab95593607d33a5b04d924aeee90beba67d5).

### Verified facts (details: `production/30s/2026-11-13-english-13/notes/LEGAL-SOURCES.md`)
- **RBI Master Direction – Exchange of Notes and Coins** (RBI/DCM/2026-27/395, updated 16 Oct 2026):
  - all branches exchange notes for customers and others, without discrimination (1.1/1.3/1.7)
  - a two-piece note pasted together with nothing missing is "soiled" (3); up to 20 notes / ₹5,000 a day are exchanged
    free over the counter (6.1.1)
  - mutilated notes may be presented at any branch and are adjudicated under the NRR (4.1)
  - complaint to the branch, then the Ombudsman after 30 days or a rejection (9)
- **NRR 2009 (amended 2018)** r.8(2), for ₹50 and above: full value if the largest piece is > 80%; half value at
  40–80%; otherwise rejected.
- **RB-IOS 2026** (from 1 Jul 2026, replacing 2021): first approach the bank with proof; escalate after 30 days or an
  unsatisfactory reply, within 90 days.

### Creative decisions
- The english-12 engine is reused with new props:
  - a stylised ₹500 note (tear / tape / missing-piece clipping)
  - a teller window and sign
  - branch fronts with lit exchange boards
  - people, the complaint letter, a calendar and the Ombudsman building
- Beats:
  - the note rips (hook)
  - the sign "NO ACCOUNT? NO EXCHANGE" and the tray pushed back (escalation)
  - the RBI RULES stamp
  - every branch's board lights, customer or not
  - halves taped → SOILED → FREE SWAP at the counter
  - a piece falls → ACCEPTED → the "what's left" size morphs through FULL / HALF / NOTHING
  - REFUSED? → a written complaint
  - a calendar 1→30 → envelope to the RBI Ombudsman
  - CTA
- Hook words = thumbnail words = spoken hook: "Torn note. Worthless?"
- Mix gain is 6.3 dB (−16.3 LUFS measured at 6.0 dB on the pre-render mix).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-13-english-13/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st13 <times>
node render.cjs thumb .. courtlens-30s-english13-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build13 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english13-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english13-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- **Narration:**
  - Trimmed from 30.2 s to 26.1 s of speech so the CTA lands in the last 3 s.
  - "Complain to the branch in writing" was heard as "complained", so it became "Make a written complaint".
- **Hook:** the torn halves drifted off-frame, so the scale and separation were reduced. Dash-like paper fibres were
  removed because they read as a decorative line.
- **Proof 2:**
  - The side branches' boards were clipped behind the centre branch, so the branches were spaced out.
  - The "CUSTOMER OR NOT" label overlapped the people, so the people were moved up and the label down.
- **Free swap:**
  - A floating navy bar read as a decorative line, so it became a full-width counter that the old note sinks behind.
  - The swap was faster so the "FREE SWAP" label is not crossed.
- **Transitions:** the RBI stamp now lands at 5.35, closing a blank gap after the counter scene. The Ombudsman building
  now enters after the calendar moves aside.

### Render issues and fixes
- **Two full renders failed** at ~450 frames (Chromium "Unable to capture screenshot", then the browser closed).
  - Cause: the session disk was full (86 MB free) from eleven old episodes' 900-frame PNG folders in the scratchpad.
  - Those reproducible intermediate folders were deleted, leaving 26 GB free. The delivered MP4s are in git.
  - `render.cjs` now retries a failed capture up to 3 times.
- **Frame review of the first complete render:**
  - The sign overlapped the chip (~2.9 s), so it now drops from the window top.
  - A stray shrinking tick appeared (~13.5 s), so it now fades with the swap.
  - The ✕ and the letter cross-faded (~21.2 s), so they are now sequential, and the ✕ pops at 20.5.
  - The episode was re-rendered in full.
- **Frame review of the second complete render:**
  - The fading "EVERY BRANCH" label sat behind the people (~9.0 s), so it now fades before they step in.
  - Frames 250–285 were re-rendered (`node render.cjs range $S/build13/frames 250-285`) and re-muxed
    (`SKIP_FRAMES=1 ./build.sh`).
  - Determinism evidence: frames 245–249 and 286–290 re-rendered with the new code are bit-identical to the full
    render.
- **Disk hygiene for future rounds:** delete `$S/buildNN/frames` after an episode is delivered (use literal paths).

### Verification (final MP4)
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.0 LUFS / −2.4 dBTP.
- Narration 8/8 at +3 ms; CTA 26.95–29.90 s (final 3.05 s); y<300 clear.
- Caption ink in decoded frames: x 103..894, y 330..518.
- English ASR on the final mix: WER 0.014 (the only miss is the ASR spelling "Courtlands"); all words fall in caption
  windows.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-13-english-13/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- The RB-IOS 2026 scheme PDF was blocked by a human-verification page. Claims rest on the official RBI FAQ and on
  Master Direction para 9, which still names the 2021 scheme.
- The Note Refund Rules were read via a fetch summary of the RBI page (partial quotes).
- The desktop review folder is not reachable from this cloud session, so the MP4 and thumbnail are attached in chat.

### Next
- Await the next request. No automation and no further episode unless asked.

## Round 2026-11-11 (english-12): can a landlord enter your rented home whenever they want? (Tamil Nadu)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens, assigned account
  info@tensorblue.com.
- The checkpointed english-11 render was finished first: it was re-rendered after a worker restart killed it at
  592/900 frames, then QA'd, pushed (04e1f5e) and attached.
- New approved feedback rules are persisted in `context/09-feedback-rules-2026-11-11.md` (5ad84ce); 08 points to them.
- DELIVERED: `production/30s/2026-11-11-english-12/courtlens-30s-english12-01.mp4`
  (sha256 fbedfed53307a8741b8aafd51a87f252006c6bc836699be0ea6f12af8663c6d2) and the thumbnail
  `courtlens-30s-english12-01-thumbnail.png` (sha256 250436d7efbb611fc7a68844206b79fef7684557272f7524652c86daef6c965b).
- Episode record: `context/episodes/2026-11-11-english12-landlord-entry-tn.md`.

### Verified facts
- TN Act 42 of 2017:
  - s.17(1)(a)–(c): entry only for repairs, an inspection, or a reasonable reason specified in the agreement
  - s.17(1): written notice at least 24 hours before entry
  - s.17(2): the notice states the reason, the day and a time between 7 am and 8 pm
  - TN Act 19 of 2022 would allow notice "in writing or through electronic mode"; commencement unconfirmed
- Forum: the Rent Court (s.34 as numbered in 2018). The Rent Authority's s.31 powers don't include s.17.
- Details: `production/30s/2026-11-11-english-12/notes/LEGAL-SOURCES.md`.

### Creative decisions (per the 11 Nov rules)
- A new engine:
  - one visual idea per beat; large labels of 1–3 words
  - depth and lighting: full-width hallway, warm light spill, day/night contrast
  - push-through and scale crossfades
  - captions centred at x=500 (max 800); a thumbnail render mode
- Beats:
  - key turns and the door opens (hook)
  - shadow over the tenant (escalation)
  - TAMIL NADU stamp
  - three reasons, one by one
  - notice + 24 h ring
  - why/day/time + 7–8 dial
  - day/night contrast
  - Rent Court
  - CTA
- The hook words, thumbnail words and spoken hook are all "Their house. Your home?".

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-11-english-12/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st12 <times>
node render.cjs thumb .. courtlens-30s-english12-01-thumbnail.png
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build12 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english12-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english12-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The hallway wall and floor were partial panels with hard edges; they are now full-width gradients with a vignette.
- The thumbnail's key floated beside a barely open door; the door is now half-open with warm light and a large
  foreground key.
- The "Agreed reason" label was shrinking; it now has more width.
- Frame review of the first full render: the push-through zoom crossed the caption/chip, and the room panel had hard
  edges. Both were fixed and the episode was re-rendered in full. The superseded render was not committed.

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −15.9 LUFS / −2.5 dBTP.
- Narration 8/8 at +3 ms; CTA 26.95–29.90 s (final 3.05 s); y<300 clear.
- 10 captions, ≤2 lines, centred inside x 100..900.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Not performed: an actual listen-through or real-time watch.
- Details: `production/30s/2026-11-11-english-12/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen and watch is recommended.
- The commencement of TN Act 19 of 2022 (electronic notice) is unconfirmed.
- Official TN hosts were unreachable (Gazette reproduction used).

### Next
Await review. No further episode or automation unless asked.

## Round 2026-11-09 (english-11): English episode 11, can a landlord cut the power to force you out? (Tamil Nadu)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync, clean; english-10
  delivered at ff5f4d7), assigned account info@tensorblue.com. No earlier job pending. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-09-english-11/courtlens-30s-english11-01.mp4`
  (sha256 b3fe05b18d28157b8068a7eb2d30dbf6fc55992299905f6cc49d5b5f61e8a588).
- Episode record: `context/episodes/2026-11-09-english11-landlord-power-cut-tn.md`.

### Verified facts
- Jurisdiction: Tamil Nadu. TN Act 42 of 2017 (Gazette copy, amendments to 2022):
  - s.20(1): no landlord shall cut off or withhold essential supply or service; the Explanation includes electricity
  - s.20(2): the Rent Authority may order interim restoration immediately, pending inquiry
  - s.20(3): inquiry within one month
  - s.20(4): penalty up to ₹5,000 (Act 39 of 2018)
  - s.21: eviction only by a Rent Court order on listed grounds
- Maharashtra (Rent Control Act 1999 s.29) was considered, but no official text was reachable.
- Details: `production/30s/2026-11-09-english-11/notes/LEGAL-SOURCES.md`.

### Checkpoint
- Official TN hosts unreachable; the PRS Gazette reproduction was used. No post-2022 amendment found.

### Creative decisions
- Performer: an apartment block with a meter. The breaker swings OFF and Flat 3B flickers dark (hook by 1.35 s). In
  the split, the same flat relights when the Rent Authority restores power.
- Other changes:
  - "LANDLORD · 'Vacate this week'" sign
  - tag flips "Power off to evict?" → "Court order only"
  - rule card with chips: electricity / water / lifts
  - split: Rent Court vs Rent Authority, with "penalty ≤ ₹5,000" and an "Inquiry: 1 month" sticker
  - envelope with rent receipt + dated meter photo, written "TN Rent Authority"

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-09-english-11/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st11 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build11 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english11-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english11-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- On the rent receipt, "November" ran into "₹18,000", so the labels are now "Oct rent" / "Nov rent".

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −15.9 LUFS / −2.4 dBTP. It was −14.5 at first; the gain went from 7.5 to 6.0 dB and the audio was
  re-muxed onto the same frames.
- Narration 7/7 at +3 ms; CTA final 3.73 s; y<300 clear; 11 captions, ≤2 lines.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Interruption: a worker restart killed the first render at 592/900 frames; it was re-rendered in full.
- Details: `production/30s/2026-11-09-english-11/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen is recommended.
- The official TN hosts were unreachable (Gazette reproduction used).

### Next
Delivered. The next request is english-12 (landlord entry), the first episode under
`context/09-feedback-rules-2026-11-11.md`.

## Round 2026-11-09 (english-10): English episode 10, no phone number, no bill?

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync), assigned account
  info@tensorblue.com.
- Earlier accepted jobs were finished in order first: english-08 (187508a) and english-09 (2244205) were delivered
  and attached. The repeated english-09 request was not duplicated. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-09-english-10/courtlens-30s-english10-01.mp4`
  (sha256 8fe29ca85c95242a0ef6375e15f50c888cc142425c1e347a4c4de57d04187464).
- The english-09 and english-10 requests were re-delivered mid-turn; each was handled once, with no duplicates.
- Episode record: `context/episodes/2026-11-09-english10-phone-number-bill.md`.

### Verified facts
- CPA 2019 (DoCA PDF):
  - s.2(47)(vii): "not issuing bill or cash memo or receipt for the goods sold … in such manner as may be
    prescribed" is an unfair trade practice
  - (ix): disclosing personal information given in confidence
- GST tax invoice particulars (CBIC Invoice Rules page): no phone field; recipient name and address only for
  unregistered recipients at ₹50,000 or more.
- NCH 1915 (Lok Sabha USQ 4041, 12.08.2026).
- Details: `production/30s/2026-11-09-english-10/notes/LEGAL-SOURCES.md`.

### Checkpoint (secondary only, not narrated)
- The DoCA advisory of May 2023 on mobile numbers is reported in the news, but its text was not found on PIB or DoCA.
  It is kept as context only. The IT Act "offence" claims in some reports were not used.
- taxinformation.cbic.gov.in failed TLS verification (not bypassed); the cbic-gst.gov.in invoice-rules page was used.

### Creative decisions
- Performer: a POS terminal; the receipt prints, then stops half-out with a red ✕, and the screen shows "Mobile no.
  required" (hook by 1.35 s).
- Other changes:
  - "CASHIER · 'Number first'" sign
  - tag flips "No number, no bill?" → "Bill anyway"
  - rule card with two chips ("bill is due", "invoice: no phone field")
  - split: bill vs loyalty/e-bill, with a rewards phone and a "Skip is fine" sticker
  - envelope: printed bill with "Mobile —" plus the NCH 1915 slip, written "Keep the bill"
- "GST" was heard as "GSD", so the TTS input uses "G S T" (as in episode 06).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-09-english-10/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st10 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build10 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english10-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english10-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The POS screen's "required" sat on the screen border; it is now one line, "Mobile no. required", above the input.
- The NCH slip was visible for only about 0.3 s before the envelope closed. The flap, label and seal moved to
  24.85 / 25.05 / 25.30 s, after "call 1915".

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.0 LUFS / −2.3 dBTP. It was −17.3 at first; the gain went from 6.2 to 7.5 dB and the audio was
  re-muxed onto the same frames.
- Narration 7/7 at +3 ms; CTA final 3.85 s; y<300 clear; 10 captions, ≤2 lines, in y 340–520.
- English ASR on the final mix: WER 0.014 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Details: `production/30s/2026-11-09-english-10/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen is recommended.
- The 2023 DoCA mobile-number advisory text is unverified (news-only).
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review. No further episode or automation unless asked.

## Round 2026-11-08 (english-09): English episode 09, can a hotel keep your original Aadhaar?

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync), assigned account
  info@tensorblue.com.
- Older work finished first: english-08's render had been killed by a worker restart (596/900 frames). It was
  re-rendered in full, QA'd, pushed (187508a) and attached before any english-09 edits. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-08-english-09/courtlens-30s-english09-01.mp4`
  (sha256 0988a85a9eb70822b47316e41f377f5ff4347ca57917ab0f6bd3e669124dff33).
- The same english-09 request arrived again mid-turn; it was treated as this one episode, not duplicated.
- Episode record: `context/episodes/2026-11-08-english09-hotel-aadhaar.md`.

### Verified facts
- UIDAI Aadhaar (Authentication and Offline Verification) Regulations, 2021 (clean copy updated 15.12.2025):
  - 2(1)(mb): any entity wanting offline verification is an OVSE
  - 5(3): no denial of service if you identify through a viable alternative
  - 6: consent
  - 14A(1)(b): an OVSE shall not collect, use or store the Aadhaar number except per the Act/regs
  - 16B/16C: verification through the secure QR code
  - 20A: logs, but never the Aadhaar number
  - 2(1)(mc) and 14(1)(mb): masking (first 8 digits)
- PIB, 10 Jan 2023 (UIDAI guideline to OVSEs): don't store the number; any copy masked and irretrievable; QR
  verification; alternative ID.
- Not used: the PIB release of 27 May 2022 claiming an "offence". The underlying release was withdrawn by MeitY on
  29 May 2022 (PIB 1829162).
- Details: `production/30s/2026-11-08-english-09/notes/LEGAL-SOURCES.md`.

### Creative decisions
- Performer: a generic ID card labelled "AADHAAR" (no emblem or official layout; number shown as dots) hops into a
  front-desk DEPOSIT box and the padlock snaps shut (hook by 1.45 s).
- Other changes:
  - check-in card; "Card stays here" sign; tag flips "Leave your card?" → "Scan & return"
  - UIDAI rule card with three short chips
  - show vs leave split with a "QR scanned" sticker
  - hotel-record envelope with a masked copy (XXXX XXXX 4821) and a QR-verified phone
- "UIDAI" can't be voiced cleanly ("U of I", "UID AI", or a sentence break with full stops), so the narration says
  "Aadhaar's own rules" and the screen shows UIDAI.

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-08-english-09/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st9 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build9 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english09-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english09-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The third rule chip overflowed the card edge, so the labels were shortened to "scan the QR / no storing / mask
  copies".
- "Room 204 · 1 night" crowded the price, so the title is now "Room 204" with the subtitle "1 night · check-out 11:00".

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −15.6 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.74 s; y<300 clear; 12 captions, ≤2 lines, in y 340–520.
- English ASR on the final mix: WER 0.012 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Details: `production/30s/2026-11-08-english-09/qa/QA.md`.

### Unresolved
- ASR-only listening; a human listen is recommended.
- UIDAI hosts were intermittently unreachable (503 / reset). The masked-Aadhaar FAQ wording was read from the search
  index; the regulations PDF was downloaded and hashed.
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Delivered. Next queued request: english-10 (phone number for a bill).

## Round 2026-11-07 (english-08): English episode 08, train 3+ hours late (full fare via TDR)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync, clean; english-07
  delivered at 99c85ca), assigned account info@tensorblue.com. No older job running. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-07-english-08/courtlens-30s-english08-01.mp4`
  (sha256 2cd33c985432adf8f64a678df308691a3a87597de8e9e0807ee20759a4ce7ef9).
- Topic: the suggested "changed my mind vs defective" e-commerce returns subject duplicates Episode 01, so a fresh
  subject was chosen (episode record: `context/episodes/2026-11-07-english08-train-late-tdr.md`).

### Verified facts
- IRCTC Refund Rules and TDR Filing (PDF generated 19 Jan 2026; based on the 2015 Refund Rules):
  - clause 6: train more than 3 h late and passenger not travelling means full fare, no cancellation charge or
    clerkage; e-ticket TDR must be filed online before the actual departure
  - note (5) and TDR table row 2 restate this
  - clause 1(d): no refund on a confirmed ticket cancelled within 4 h of scheduled departure (8 h for VB Sleeper /
    Amrit Bharat II)
- Details: `production/30s/2026-11-07-english-08/notes/LEGAL-SOURCES.md`.

### Checkpoint (unconfirmed)
- News reports say the 8-hour no-refund cut-off was extended to all trains in April 2026. The official Railway Board
  2026 circulars returned 404 here. No report says clause 6 changed. The narration ("an hour before departure, that
  can return nothing") is true under either cut-off.
- Considered and not used: the DGCA 48-hour flight "look-in" rule (CAR issued 24 Feb 2026, effective 26 Mar 2026).
  The official DGCA PDF could not be retrieved; recorded for a future episode.

### Creative decisions
- Performer: a departure board with a split-flap status that scrambles in the first second and settles on "LATE 4H
  10M" (hook at 0.85–1.55 s).
- Other changes:
  - e-ticket card; "Cancel now? Refund: ₹0" sign
  - tag flips from "₹1,450 gone?" to "Full fare back"
  - rule card with two chips
  - split: TDR "₹1,450 back" vs press-cancel "refund ₹0", with a phone and sticker
  - envelope with e-ticket + running-status screenshot, written "TDR · train late"
- Plain "TDR" in the TTS input. "T.D.R." made the voice end the sentence (an awkward 1 s break). l6 was reworded to
  "Instead, file a TDR online for the late train, before it actually leaves."

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-07-english-08/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st8 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build8 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english08-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english08-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Fixed before the full render (stills review)
- The board's "18:00" overlapped "EXPRESS · 3A", so the board now shows "EXPRESS" (class is on the ticket) at a
  smaller size.
- The rule card's first line now reveals at 7.95 s, right after "rules say:", instead of 8.55 s.
- The ticket line "now 22:10" read like the current time; it is now "expected 22:10".

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.4 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.76 s; y<300 clear; 11 captions, ≤2 lines, in y 340–520.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Details: `production/30s/2026-11-07-english-08/qa/QA.md`.
- Interruption: a worker restart killed the first render at 596/900 frames. It was re-rendered cleanly in full
  (deterministic frames) before QA.

### Unresolved
- ASR-only listening; a human listen is recommended.
- The April 2026 slab change is a checkpoint (see above).
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Delivered. The next request (english-09) follows.

## Round 2026-11-06 (english-07): English episode 07, ATM debited but no cash (RBI failed-transaction rules)

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync, clean; english-06
  delivered at ffe0f5c), assigned account info@tensorblue.com. No active jobs. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-06-english-07/courtlens-30s-english07-01.mp4`
  (sha256 f89efc47f2468e44e319d8b7f91d5456f76acb3e653626b8aa805e6434d7cab4).
- Topic: the suggested "above printed MRP" subject duplicates Episode 02, so a fresh subject was chosen (episode
  record: `context/episodes/2026-11-06-english07-failed-atm.md`).

### Verified facts
- RBI DPSS.CO.PD No.629/02.01.014/2019-20 (20 Sep 2019):
  - for an ATM debit with no cash, the reversal is due within T+5 days
  - after that, ₹100 per day of delay goes to the account holder
  - compensation is credited suo moto, without a claim
- The circular is not in RBI's withdrawn-circular lists (checked 2026-11-06, including the 28 Nov 2025 consolidation).
  The RBI ATM FAQ (updated 4 Jul 2025, Q20–Q21) restates the rule and puts the payment on the card-issuing bank.
- RB-IOS 2026 is in force from 1 Jul 2026 and replaces RB-IOS 2021:
  - approach the bank first
  - go to the Ombudsman after no reply in 30 days, or after an unsatisfactory reply, within 90 days
  - complaints at cms.rbi.org.in
- Details: `production/30s/2026-11-06-english-07/notes/LEGAL-SOURCES.md`.

### Creative decisions
- Performer: an ATM whose screen fails while the cash tray slides out empty (hook at 1.75 s).
- Other changes:
  - alert card: balance ₹12,450 → ₹10,450
  - "Under review" helpline sign; tag flips from "₹2,000 lost?" to "Back in 5 days"
  - RBI rule card with three chips
  - on-time vs 3-days-late split: one "+₹100" chip per late day, "+ ₹300 extra"
  - ATM slip + SMS evidence; envelope written "cms.rbi.org.in"
- No status stamp (no litigation).
- Plain "RBI" in the TTS input is voiced letter by letter and recognised correctly.
- l3 and l6 were shortened so the CTA has the final 3.74 s.

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-06-english-07/src
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st7 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build7 PYTHONDONTWRITEBYTECODE=1 ./build.sh
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python qa.py ../courtlens-30s-english07-01.mp4 timeline.json ../audio/lines ../qa
PYTHONDONTWRITEBYTECODE=1 $S/tts/venv/bin/python asr_check.py ../courtlens-30s-english07-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −15.9 LUFS / −2.3 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.74 s; y<300 clear; 12 captions, ≤2 lines, in y 340–520.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Details: `production/30s/2026-11-06-english-07/qa/QA.md`.

### Fixed
- Stills review: the ATM slip label is now "Amount"; the bubble now reads "Not my bank" instead of duplicating
  the header.
- After the full render: −14.4 LUFS, so the gain went from 7.8 to 6.2 dB. Audio was re-muxed with SKIP_FRAMES=1,
  giving −15.9 LUFS. QA was re-run.

### Unresolved
- ASR-only listening; a human listen is recommended.
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review. No further episode or automation unless asked.

## Round 2026-11-06 (english-06): English episode 06, restaurant service charge vs tip vs GST

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync with origin),
  assigned account info@tensorblue.com. No active jobs; Kokoro/whisper caches intact. Earlier MP4s untouched.
- DELIVERED: `production/30s/2026-11-06-english-06/courtlens-30s-english06-01.mp4`
  (sha256 b8c88442376ac02c14867226f279f67c6ae20b425a5c9940dc679ba5e8f50aea).
- Episode record (brief, script, citations, approved style notes): `context/episodes/2026-11-06-english06-service-charge.md`.

### Verified facts
- CCPA guidelines on service charge, 4 Jul 2022 (official PDF):
  - para 7: no adding by default, no other name, no forcing, no entry restriction, no GST on a service-charge total
  - para 9: ask for removal, NCH 1915, Consumer Commission/e-Daakhil, District Collector
- Delhi High Court, 28 Mar 2025 (W.P.(C) 10683/2022 and 10867/2022):
  - guidelines upheld; petitions dismissed with ₹1 lakh costs each
  - para 174(iii): service charge/tip is voluntary
- What applies today: CCPA enforcement continued in 2026 (27 restaurants on 10 Jan; LPG-charge advisory on 25 Mar;
  41 restaurants on 19 Jul).
- GST: standalone restaurants 5% without ITC (GST Council note); unchanged by the 56th Council FAQs.
- Details: `production/30s/2026-11-06-english-06/notes/LEGAL-SOURCES.md`.

### Checkpoint (unconfirmed)
- NRAI/FHRAI Division Bench appeal: filed about Apr 2025, heard May and Aug 2025 per news reports. No ruling or stay
  found as of 2026-11-05. The court site is unreachable from this environment. The narration says only "upheld … in
  2025".

### Creative decisions
- English narration and captions only. The approved English voice (af_bella 0.7 + am_puck 0.3, en-us, 0.98) was
  freshly synthesised.
- "C.C.P.A." is spelled with full stops so all four letters are voiced; "C C P A" was heard as "CCP".
- Changes from the accepted renderer (feedback-05 copy):
  - performer: a plate onto which a "+10%" table card hops
  - bill total jumps ₹1,050 → ₹1,155
  - "Upheld · Delhi HC, 2025" stamp on the rule card
  - tip/service charge vs GST split
  - bill + payment slip evidence
- English caption treatment from round-02 (Inter only; marker offsets 0.74/0.92). Devanagari fonts were removed
  from this round's src.

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-06-english-06/src
$S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
$S/tts/venv/bin/python align.py ../audio/lines narration.json $S/asr
node render.cjs stills $S/st6 <times>
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build6 ./build.sh
$S/tts/venv/bin/python qa.py ../courtlens-30s-english06-01.mp4 timeline.json ../audio/lines ../qa
$S/tts/venv/bin/python asr_check.py ../courtlens-30s-english06-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean.
- Loudness −16.0 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.43 s; y<300 clear; 12 captions, ≤2 lines, in y 340–520.
- English ASR on the final mix: WER 0.013 (the only miss is the ASR spelling "Courtlands"); all words fall in
  caption windows.
- Details: `production/30s/2026-11-06-english-06/qa/QA.md`.

### Fixed
- Before the full render: the "Upheld" stamp overlapped "Hotels & restaurants", so it was moved right and shrunk.
  The rule card's second line and chips now reveal earlier (6.30 / 8.40), so the card is no longer half-empty.
- After the full render: −16.9 LUFS, so the gain went from 6.8 to 7.8 dB in build.sh. Audio was re-muxed with
  SKIP_FRAMES=1, giving −16.0 LUFS. QA was re-run.

### Unresolved
- ASR-only listening; a human listen is recommended.
- The Division Bench appeal status is unconfirmed (see Checkpoint).
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review. No further episode or automation unless asked.

## Round 2026-11-05 (feedback-05): Hindi episode 05, basket sneaking at an online checkout

### Status
- Confirmed before edits: repo cumbersomeamir/animations, branch claude-video/courtlens (in sync), assigned account
  info@tensorblue.com. No active jobs; caches intact.
- DELIVERED: `production/30s/2026-11-05-feedback-05/courtlens-30s-feedback05-01.mp4`
  (sha256 21365cadb22eb7568e7968319a800478ea77e649ed047752738f419b2e2d7ea4). Earlier MP4s untouched.
- Episode record (sheet feedback, script, citations, approved style notes): `context/episodes/2026-11-05-feedback05-basket-sneaking.md`.

### Verified facts
- CCPA Guidelines for Prevention and Regulation of Dark Patterns, 2023 (30 Nov 2023; CPA 2019 s.18), official DoCA PDF:
  - Clause 4: no person, including any platform, shall engage in any dark pattern
  - Annexure 1(2): basket sneaking means adding items or donations at checkout without consent so the total rises;
    free samples, complimentary services and disclosed necessary fees are excluded
- NCH contact re-checked 2026-11-05.
- Details: `production/30s/2026-11-05-feedback-05/notes/LEGAL-SOURCES.md`.

### Creative decisions
- The performance snapshot (1546 plays / 52 likes / median 133) is treated as a controlled topic and opening test.
  Only change: the problem is shown on the object within 2 s.
- Accepted renderer, Hindi voice, font, caption band and audio kept, via the hindi-04 copy. Changes:
  - performer: a shopping cart, into which a ₹49 donation parcel sneaks
  - checkout card whose total jumps
  - CCPA rule card
  - sneaked vs opted-in split
  - receipt + screenshot evidence
- The publishing caption matches the final transcript and uses only "Courtlens".

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-05-feedback-05/src
$S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
$S/tts/venv/bin/python -I align.py ../audio/lines narration.json $S/asr
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build5 ./build.sh
$S/tts/venv/bin/python qa.py ../courtlens-30s-feedback05-01.mp4 timeline.json ../audio/lines ../qa
$S/tts/venv/bin/python -I asr_check.py ../courtlens-30s-feedback05-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean; −15.9 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.38 s; y<300 clear; captions ≤2 lines in y 340–520.
- Hindi ASR on the final mix: CER 0.079, all words in caption windows. One full render; one layout defect fixed before it.

### Unresolved
- ASR-only listening; a native-speaker listen is recommended.
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review. No further episode or automation unless asked.

## Round 2026-11-04 (hindi-04): Hindi episode 04, shop bill says "रिफ़ंड नहीं" on a defective product

### Status
- No generation active at start (clean tree, no jobs, remote not ahead). Caches intact.
- DELIVERED: `production/30s/2026-11-04-hindi-04/courtlens-30s-hindi04-01.mp4`
  (sha256 3e2b194f1725f8c0165d1ce7ca4ebc3c3f92cfcfac9bcd1860bf203054ac4f57). Earlier MP4s untouched.
- Episode record (topic-overlap decision vs episode 01, Hindi script, citations, reusable Hindi adjustments):
  `context/episodes/2026-11-04-hindi-bill-no-refund.md`.

### Verified facts (details: production/30s/2026-11-04-hindi-04/notes/LEGAL-SOURCES.md)
- Consumer Protection Act 2019 (official DoCA PDF):
  - s.2(47)(viii): refusing to take back defective goods and refund, within the bill's stated period or else 30
    days, is an unfair trade practice
  - s.2(10) defect
  - s.35 complaint
  - s.39(1)(a)–(c) repair, replacement, refund
- Change of mind: no statutory right; shop policy decides.
- NCH contact re-checked 2026-11-04 (1915 / 1800-11-4000).
- DoCA (consumeraffairs.gov.in) also hosts the official E-Commerce Rules 2020 and E-Commerce Amendment Rules 2026 PDFs.
  These could close episode-01 checkpoints A/B if a revision is ever requested (not done; out of scope).

### Creative decisions
- Topic kept despite overlap with episode 01: different setting (physical shop vs online), different provision
  (CPA s.2(47)(viii) vs E-Commerce Rules), new lesson (bill period / 30 days; bill as evidence), Hindi audience.
- Same accepted engine, Hindi voice, font, caption band and pacing as hindi-03. Changes:
  - performer: a leaking kettle
  - shop-bill card with the "रिफ़ंड नहीं · बिका माल वापस नहीं होगा" clause
  - shopkeeper's sign
  - CPA rule card with two time-window chips
  - defective vs change-of-mind split, with the shop's sign as a sticker on the change-of-mind side
  - bill + leak photo in the envelope, then the CTA

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-04-hindi-04/src
$S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
$S/tts/venv/bin/python -I align.py ../audio/lines narration.json $S/asr
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build4 ./build.sh
$S/tts/venv/bin/python qa.py ../courtlens-30s-hindi04-01.mp4 timeline.json ../audio/lines ../qa
$S/tts/venv/bin/python -I asr_check.py ../courtlens-30s-hindi04-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean; −15.8 LUFS / −2.4 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.25 s; y<300 clear; captions ≤2 lines in y 340–520.
- Hindi ASR on the final mix: CER 0.063, every word recognised, all inside caption windows.
- One full render. Two wording defects were fixed before it (see `qa/QA.md`).

### Unresolved / checkpoints
- ASR-only listening: no direct audio listening in this environment; a native-speaker listen is recommended.
- Ernakulam order (secondary) and e-Daakhil URL not used on screen; see LEGAL-SOURCES.md.
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review of courtlens-30s-hindi04-01.mp4. No further episode or automation unless asked.

## Round 2026-11-03 (hindi-03): Hindi episode 03, recording a call you are part of

### Status
- No generation was active at start (clean tree, no jobs, remote not ahead).
- The session's worker restarted mid-round and the user's usage limit was hit once. All state was intact in the repo
  and scratchpad (Hindi lines, word times, cached models). Work resumed without duplicate generation.
- DELIVERED: `production/30s/2026-11-03-hindi-03/courtlens-30s-hindi03-01.mp4`
  (sha256 5035fbf9220c0246d9fbe06456eab891cce0ea8accceeed224ffac39f2949e37). Earlier MP4s untouched.
- Episode record (topic check, Hindi script, citations, user corrections): `context/episodes/2026-11-03-hindi-call-recording.md`.

### Verified facts (details: production/30s/2026-11-03-hindi-03/notes/LEGAL-SOURCES.md)
- Vibhor Garg v. Neha, 2025 INSC 829 (SC, 14 Jul 2025), para 9.5, official PDF: three-fold test (relevance,
  identification, accuracy); recording without consent or knowledge doesn't bar admissibility.
- R.M. Malkani (1973), official PDF.
- R. Rajagopal (1994) para 26(1), publishing private matters without consent can bring damages (via Indian Kanoon).
- Narrowed claim: no blanket legal/illegal answer. Evidence and posting are treated separately.

### Creative decisions
- **Language:** all narration and captions in Hindi (Devanagari); on-screen labels Hindi; "Courtlens" in Latin only on
  the icon CTA card.
- **Voice:** Kokoro v1.0 native Hindi voices hf_alpha 0.7 + hm_psi 0.3 (keeps the accepted 0.7/0.3 female-lead
  character), lang hi, speed 1.05 (Hindi pace; tested for clarity). English voices not used for Hindi.
- **Glyphs:** Noto Sans Devanagari 5.3.0 (OFL, npm @fontsource) as Devanagari fallback; no letter-spacing on Hindi.
- **Engine:** the accepted engine reused via the round-02 copy. Changes:
  - phone performer
  - call card with the landlord's quote
  - landlord's sign
  - SC rule card with three chips
  - evidence vs posting split
  - audio file + call log in the envelope
  - Hindi action card and CTA
- **New tools:** `src/align.py` (word times + ASR per line) and `src/asr_check.py` (ASR on the final mix + caption alignment).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-03-hindi-03/src
$S/tts/venv/bin/pip install faster-whisper            # local ASR, model 'medium' cached in $S/asr
$S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
$S/tts/venv/bin/python -I align.py ../audio/lines narration.json $S/asr
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build3 ./build.sh          # SKIP_FRAMES=1 re-muxes audio only
$S/tts/venv/bin/python qa.py ../courtlens-30s-hindi03-01.mp4 timeline.json ../audio/lines ../qa
$S/tts/venv/bin/python -I asr_check.py ../courtlens-30s-hindi03-01.mp4 narration.json timeline.json $S/asr ../qa/asr_check.json
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz; full decode clean; −15.9 LUFS / −2.5 dBTP.
- Narration 7/7 at +3 ms; CTA final 3.33 s; y<300 clear; captions ≤2 lines in y 340–520.
- Hindi ASR on the final mix: CER 0.097, every word recognised, all words inside caption windows. Glyphs verified at
  full resolution. Six defects fixed (see `qa/QA.md`).

### Unresolved / checkpoints
- A: R. Rajagopal official PDF (digiscr.sci.gov.in) returned 502; text read via Indian Kanoon.
- B: BSA 2023 s.63 (electronic records) not verified from India Code; not used in the video.
- The ASR proxy can't judge accent naturalness; a native-speaker listen is recommended before posting.
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review of courtlens-30s-hindi03-01.mp4. No further episode or automation unless asked.

## Round 2026-11-03 (round-02): "Is this legal in India?" episode 02, MRP on a packaged water bottle

### Status
- No generation was active at start (clean tree, no running jobs, remote not ahead); nothing to checkpoint.
- DELIVERED: `production/30s/2026-11-03-round-02/courtlens-30s-round02-01.mp4`
  (sha256 f12d786e3a8824a87d788891dee6e0e0a697b5ed4f0c47d7f860fb59583291bb). Earlier MP4s untouched.
- Episode record (topic-history check, script, citations, sheet feedback applied):
  `context/episodes/2026-11-03-mrp-packaged-water.md`.

### Verified facts (details: production/30s/2026-11-03-round-02/notes/LEGAL-SOURCES.md)
- Legal Metrology (Packaged Commodities) Rules, 2011:
  - Rule 18(2), read in the Gazette scan from consumeraffairs.gov.in.
  - Rule 2(m), MRP inclusive of all taxes (G.S.R. 629(E), 2017).
  - Rule 6(1)(e), MRP must be printed (as amended 2017/2021).
  - No amendment through G.S.R. 826(E) of 21 Sep 2026 changes these rules.
- Supreme Court, CA 21790/2017, 12 Dec 2017, para 17 (hotels/restaurants: a different case). NCH contact page:
  1915 / 1800-11-4000, WhatsApp 8800001915.
- consumeraffairs.gov.in (new DoCA domain) and api.sci.gov.in are reachable from the container. `*.nic.in` and the
  NCH FAQ page are not.

### Creative decisions (sheet feedback: Satisfied = Yes)
- Reused the accepted feedback-01 renderer, palette, captions, voice, pacing, motion and CTA unchanged. Copied
  `src/` and swapped only episode performers and copy. `08-series-format.md` is not rewritten.
- Script: 74 words, 27.01 s speech; "1 9 1 5" is spelled as digits for correct reading.
- Audio: same pad voicings and SFX palette; chord changes now follow the episode's scene events (`CHORD_EVENTS`).

### Exact commands
```bash
cd videos/courtlens/production/30s/2026-11-03-round-02/src
$S/tts/venv/bin/python tts.py --model-dir $S/tts --lines narration.json --out ../audio/lines
SKIP_TTS=1 PY=$S/tts/venv/bin/python WORK=$S/build2 ./build.sh          # SKIP_FRAMES=1 re-muxes audio only
$S/tts/venv/bin/python qa.py ../courtlens-30s-round02-01.mp4 timeline.json ../audio/lines ../qa
```

### Verification
- 30.000000 s; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo; full decode clean.
- −15.9 LUFS / −2.0 dBTP; narration 7/7 lines at +3 ms; CTA final 3.38 s; y<300 clear; captions ≤2 lines in y 340–520.
- Fixed: bottle scale (stills re-checked); true peak −1.2 → −2.0 dBTP (audio re-mux). See `qa/QA.md`.

### Unresolved / checkpoints
- A: NCH Legal Metrology FAQ wording seen only via search snippet (page returns 403 to the container).
- B: no national circular specifically on "cooling charges"; "chilled or not" rests on the Rule 18(2) text.
- Episode-01 checkpoint B can now be re-checked: DoCA hosts the E-Commerce Amendment Rules 2026 PDF on
  consumeraffairs.gov.in (not done in this round; outside its scope).
- Desktop/video-review is not reachable from this cloud session; the MP4 is attached in chat and pushed.

### Next
Await review of courtlens-30s-round02-01.mp4. No further episode or automation unless asked.

## Round 2026-11-02 (feedback round): "Is this legal in India?" no refunds vs defective item

### Verified facts
- App identity and branch: Courtlens, courtlens.tensorblue.app, branch `claude-video/courtlens`, account info@tensorblue.com.
- Product evidence (`assets/listing.json`): "Court records, case tracking and an AI assistant for advocates."
  Free, Android, rated 12+. No other product claims are used.
- Brand palette sampled from `assets/icon.png` (2026-11-02): navy #02193B, cyan accent #12AAD3, gold #D7A351,
  ivory #F0E9DD (details in `08-series-format.md` §3).
- Legal research for the 2026-11-02 episode: see
  `production/30s/2026-11-02-feedback-round/notes/LEGAL-SOURCES.md`. Key provisions: E-Commerce Rules 2020
  Rule 6(3) and Rule 7(4) (Gazette text read); 2026 amendment (G.S.R. 789(E)) in force 1 Jan 2027, refund duties reportedly unchanged.

### Creative decisions
- 2026-11-02: durable series format, style recipe "Tiny Clause, Big Consequence", approved voice, palette and
  safe-caption rules stored in `context/08-series-format.md`; episode brief in
  `context/episodes/2026-11-02-no-refunds-defective.md`. 02/04 marked as superseded where they conflict.
- Narration: user draft used verbatim (fits 30 s: 26.75 s speech). The longer "can't refuse to take back or refund"
  wording would overflow 30 s, so that exact rule text is shown on the rule card instead.
- Layout: captions y 340–520; series chip y≈560; stage y≈560–1460; nothing enters the caption band or y<300,
  including mid-transition (banner exits sideways; mug emerges from behind the order card; action card rises from below).
- Rendering: original Canvas 2D scene (`src/scene.js`) drawn in pre-installed headless Chromium via Playwright,
  frame-exact (t = frame/30), encoded with ffmpeg. No Blender, no paid API.
- Audio: Kokoro v1.0 ONNX, af_bella 0.7 + am_puck 0.3, en-us, speed 0.98. Original synthesized pad + SFX, no loops,
  music ducked about 15 dB under voice, final about −16 LUFS / ≤ −1.5 dBTP.

### Completed (2026-11-02 feedback round)
- Episode "Can an online seller use 'NO REFUNDS' to refuse a defective item?" (INDIA): ONE new English 30 s video.
- Output: `videos/courtlens/production/30s/2026-11-02-feedback-round/courtlens-30s-feedback-01.mp4`
- Sources: `.../src/` (scene.js, index.html, render.cjs, timeline.json, narration.json, tts.py, audio_mix.py, build.sh, qa.py, fonts/, icon.png)
- Narration stems: `.../audio/lines/l1..l7.wav` + `line_durations.json`
- Notes: `.../notes/LEGAL-SOURCES.md`, `PUBLISHING.md`, `STORYBOARD.md`; QA: `.../qa/` (QA.md, qa_report.json, sheets)

### Exact commands
```bash
# one-time: TTS runtime (scratch venv) + Kokoro v1.0 model files
python3 -m venv $S/tts/venv && $S/tts/venv/bin/pip install kokoro-onnx soundfile
curl -sSL -o $S/tts/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -sSL -o $S/tts/voices-v1.0.bin  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
# sha256: kokoro-v1.0.onnx 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5
#         voices-v1.0.bin  bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d
# full build (TTS → mix → loudness → 900 frames → H.264/AAC)
cd videos/courtlens/production/30s/2026-11-02-feedback-round/src
KOKORO_DIR=$S/tts PY=$S/tts/venv/bin/python WORK=$S/build ./build.sh      # SKIP_TTS=1 reuses audio/lines
# stills for inspection
node render.cjs stills $S/stills 0,2.5,6.1,13.35,15.5,22,26.6,29.9
# QA
$S/tts/venv/bin/python qa.py ../courtlens-30s-feedback-01.mp4 timeline.json ../audio/lines ../qa
```

### Verification (final render, 2026-11-02)
- `courtlens-30s-feedback-01.mp4` sha256 8df8a15e524a71b22a7c648948e428f299e2525710b62558b108f590f42bad08, 18.6 MB.
- 30.000000 s format/video/audio; H.264 High 1080x1920 yuv420p 30 fps, 900 frames; AAC-LC 48 kHz stereo.
- Full FFmpeg decode: exit 0, no errors. Loudness −15.9 LUFS, true peak −2.0 dBFS.
- Narration: all 7 lines measured at planned start +3 ms (cross-correlation); CTA occupies final 3.38 s.
- y<300 clear on 180 sampled frames; captions ≤2 lines, non-overlapping, in y 340–520.
- Visual review of the contact sheet, transition frames and targeted stills: 8 defects found and fixed, then re-rendered
  (list in `qa/QA.md`). Render time is about 9 min for 900 frames on 4 workers.

### Unresolved / checkpoints
- Carried over from the 2026-11-01 round (not part of this request, left untouched): the earlier 30 s film's QA.md is still marked pending below.
- A: `*.nic.in` (Department of Consumer Affairs, India Code) and eGazette were unreachable from the build container;
  the E-Commerce Rules text was read from the Gazette PDF reproduced by LiveLaw. Re-check against the DoCA copy.
- B: 2026 Amendment Rules (G.S.R. 789(E)) official Gazette text not read directly; PIB + two clause-by-clause analyses
  say 6(3)/7(4) are untouched. Re-confirm before/after 1 Jan 2027.
- C: CPA 2019 s.2(47)(viii) read via Indian Kanoon only (not used on screen).
- The Meshline/Recall cached voice files were not present in this fresh container (and other app branches are off-limits);
  identical public Kokoro v1.0 files were downloaded with the user-specified blend parameters.
- The user's local Desktop/video-review folder is not reachable from this cloud session; the finished MP4 is
  delivered as a Claude attachment and pushed to the branch.

### Next
Await user review of courtlens-30s-feedback-01.mp4. Do not start another episode or automation unless asked.

## Round 2026-11-01: Courtlens 30 s production video (preserved from the earlier chat)

### Verified facts (from assets/listing.json + icon.png only)
- Listing line: "Court records, case tracking and an AI assistant for advocates." Android, Business, rated 12+, author Tensorblue AI, Play offer price 0 INR.
- Icon: navy tile, ivory courthouse, gold disc, cyan chat bubble with gold sparkle. Hashes match 03-assets.json.
- Unknowns kept unknown: pricing beyond listing, metrics, endorsements, real UI screens (none approved → all UI drawn as labelled illustration).

### Creative decisions
- Editorial paper-cutout world + original stick-figure advocate (black coat, white bands). Story: file slam → paper mountain collapses → paper maze → Courtlens lens collects walls into the phone → cards become a case trail → AI assistant answer verified against an official record with a magnifier → navy end card + "Explore on Google Play".
- Palette from icon (navy/ivory/gold/cyan) on warm paper; Fraunces + Inter (OFL, pinned via npm @fontsource).
- Narration: local Kokoro-82M v1.0 ONNX (Apache-2.0), voice af_heart; "Courtlens" spoken via "Court lens" spelling. Music + SFX synthesised in numpy (original).
- Storyboard: docs/storyboard.md. SFX cue sheet exported from the same timing constants as the animation (src/scenes.js → build/cues.json).

### Status (2026-11-01)
- RENDERED: output/courtlens-30s.mp4 — H.264 1080x1920 30fps 900 frames, AAC 48 kHz stereo, 30.000 s, loudnorm -14 LUFS; full ffmpeg decode OK.
- Narration ASR check (faster-whisper base.en): all 7 lines recognised (sim 0.80–1.00; lower scores are only "Court Lens" word split).
- Mix: VO 6.4–10.2 dB above music+SFX bed per line after compression/ducking.
- QA PENDING (paused when the 15 s diagram-animation test was requested): full post-mux contact sheet, scene-boundary frame review of the final encode, QA.md write-up.

### Exact commands (from videos/courtlens/project)
- `python3 -m venv .venv && .venv/bin/pip install kokoro-onnx==0.6.1 soundfile faster-whisper==1.2.1 scipy==1.17.0`; `npm ci`
- `./tools/fetch_models.sh` (sha256-verified HuggingFace download)
- `.venv/bin/python audio/narration.py && .venv/bin/python audio/asr_check.py && .venv/bin/python audio/captions.py`
- `node src/render.js cues build/cues.json && .venv/bin/python audio/score.py`
- `node src/render.js video build/video_noaudio.mp4`
- `ffmpeg -i build/video_noaudio.mp4 -i build/audio/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart ../output/courtlens-30s.mp4`

### Next
- Finish 30 s QA.md after the 15 s test is delivered.
- 15 s diagram-animation style test (2026-11-01): see 07-test-progress.md.
