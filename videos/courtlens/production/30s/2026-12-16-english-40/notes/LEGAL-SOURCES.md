# Legal sources: "No cash, only UPI?" (paying an ordinary restaurant bill in rupee notes), India

Research date: 2026-12-16. Language of the video: English. The example is fictional:
- a diner whose restaurant bill is ₹640
- the cashier pushes their notes back
- a "UPI ONLY" stand

No restaurant, brand, chain, bank or payment app is named or shown. The notes and coins on screen are stylised (plain
colour blocks with a "₹" value), not replicas of real currency. No map of India is drawn.

Status key:
- **VERIFIED-PRIMARY:** the instrument's own text, or the regulator's own publication, from the issuing authority's
  host.
- **VERIFIED-OFFICIAL:** the regulator's official explanation of a statute whose own text could not be fetched.
- **INTERPRETATION:** our plain reading of the verified text, stated as such.
- **SECONDARY:** news or commentary, used only for context.
- **NOT FOUND:** searched for and not found in a primary source.

## 0. Topic decision (brief vs history)
- **Brief:** "Can an Indian restaurant refuse cash for an ordinary bill? Verify current primary sources and exceptions,
  or pick a closely related supported scenario."
- **Delivered history:** none of episodes 01–39 covers a business refusing cash, legal tender, UPI-only payment or
  the coin limits.
  - Search: the episode records in `context/episodes/`, the production notes and `05-progress.md`, for "cash",
    "legal tender", "UPI", "coin" and "RBI Act".
  - Nearest neighbours, which are different questions:
    - **Episode 28:** can an employer insist on paying wages in cash (Code on Wages s.15)? That is wages, not a
      customer paying a bill.
    - **Episode 13:** exchanging torn notes at a bank (RBI Master Direction). That is a bank counter, not a
      restaurant. This episode therefore avoids any bank-counter scene or payoff.
  - So this is **not a repeat**, and the brief's own question is answered.
- **What the primary sources support, and what the video claims:**
  1. RBI banknotes are **legal tender at any place in India** for the amount on them (RBI Act s.26(1)).
  2. Legal tender means a coin or banknote that is legally tenderable **to discharge a debt or obligation** (RBI FAQ).
  3. **Exception:** coins of ₹1 and above are legal tender only **up to ₹1,000 in a single transaction** (Coinage Act
     2011 s.6, as the RBI FAQ states it). Past that, nobody can be forced to take them.
  4. **Payoff (INTERPRETATION):** once you have eaten, the bill is an amount you already owe. The exact amount in
     valid notes is a lawful way to pay it.
- **Not claimed** (no primary source found, or unsettled):
  - any penalty, fine or offence for a shop that refuses cash
  - how a "digital payments only" term agreed before ordering would be treated
  - whether a restaurant must give change
  - consumer-commission outcomes

## 1. Reserve Bank of India Act, 1934, s.26 [VERIFIED-PRIMARY]
- **Official text** (RBI publication "Reserve Bank of India Act, 1934"), fetched 2026-12-16:
  https://rbi.org.in/Scripts/PublicationsView.aspx?id=6449
  - sha256 `a1356a2ad0cdd4eab1e96e60e7888bc5c72ad0e69a4ef869e8fc12e7259865f1` (HTML as served)
- **s.26, verbatim** (amendment footnote markers removed):
  > 26. Legal tender character of notes. (1) Subject to the provisions of sub-section (2), every bank note shall be
  > legal tender at any place in India in payment or on account for the amount expressed therein, and shall be
  > guaranteed by the Central Government.
  > (2) On recommendation of the Central Board the Central Government may, by notification in the Gazette of India,
  > declare that, with effect from such date as may be specified in the notification, any series of bank notes of any
  > denomination shall cease to be legal tender save at such office or agency of the Bank and to such extent as may be
  > specified in the notification.
- **s.26A** (not narrated) separately ended the legal-tender status of certain old high-denomination notes.

## 2. RBI FAQ "Indian Currency" [VERIFIED-PRIMARY for the RBI's statements; VERIFIED-OFFICIAL for Coinage Act s.6]
- **Page:** https://www.rbi.org.in/Scripts/FS_FAQs.aspx?Id=136 ("Updated as on April 15, 2025"), fetched 2026-12-16
  - sha256 `c4fdadb445d329dccfe4c1fdfab7e49e86c488a290a6c3b0e5edd16f19c9d41b`
- **Q2 "What is legal tender?", verbatim:**
  > Legal Tender is a coin or a banknote that is legally tenderable for discharge of debt or obligation. The coins
  > issued by Government of India under Section 6 of The Coinage Act, 2011, shall be legal tender in payment or on
  > account provided that a coin has not been defaced and has not lost weight so as to be less than such weight as may
  > be prescribed in its case. Coin of any denomination not lower than one rupee shall be legal tender for any sum not
  > exceeding one thousand rupee in any single transaction. Fifty paise (half rupee) coin shall be legal tender for any
  > sum not exceeding ten rupee. While anyone cannot be forced to accept coins beyond the limits mentioned above,
  > voluntarily accepting coins for amounts exceeding the limits mentioned above is not prohibited.
  > Every banknote issued by Reserve Bank of India (₹2, ₹5, ₹10, ₹20, ₹50, ₹100, ₹200, ₹500, and ₹2000*), unless
  > withdrawn from circulation, shall be legal tender at any place in India in payment or on account for the amount
  > expressed therein, and shall be guaranteed by the Central Government, subject to provisions of sub-section (2)
  > Section 26 of RBI Act, 1934. ₹1 notes issued by Government of India are also Legal Tender. …
- The same answer records two things not narrated:
  - The Mahatma Gandhi series ₹500 and ₹1000 notes issued up to 8 November 2016 have ceased to be legal tender.
  - ₹2000 notes continue to be legal tender (RBI press release 2023-2024/851).

## 3. Coinage Act, 2011, s.6 [VERIFIED-OFFICIAL via the RBI FAQ]
- **India Code PDF:** https://www.indiacode.nic.in/bitstream/123456789/2112/1/A201111.pdf
  - Could not be fetched on 2026-12-16. The host redirects (301) to India Code's script-only home page, and both
    `curl` and a web-fetch agent got an HTML shell, not the PDF.
  - The shell's sha256 is `ff3cc0f5714a9f409d7ca854d87e4878dcfada1ed3f05ffa7b21f64f74fa4a6c`, kept only to show
    what was served.
- **Fallback:** the s.6 limits are therefore taken from the RBI FAQ above, the central bank's official statement of
  s.6. A search-engine snippet of the India Code PDF showed the same structure:
  - (a) coins of ₹1 or more: legal tender up to ₹1,000
  - (b) half-rupee coins: up to ₹10
  - (c) other coins: up to ₹1
- The narration uses only (a): "only up to a thousand rupees at once".

## 4. RBI press releases on coins [VERIFIED-PRIMARY, context for "coins count too"]
- **17 January 2018:** https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=42887
  - sha256 `7c7a959af41ea7268d05750837ded45c071381d14d4e158261c4db7614e60ca7`
  - > It has come to the notice of the Reserve Bank that in certain places there is reluctance on part of traders and
    > members of public to accept ₹ 10 coins due to suspicion about their genuineness … So far the Reserve Bank has
    > issued ₹ 10 coins in 14 designs … All these coins are legal tender and can be accepted for transactions …
- **20 November 2016:** https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=38636
  - sha256 `0ea4a3562f5fb8270aebcc6a1af3683f8c7daef1382e57b91011c7a7ae179b1f`
  - The public should "continue to accept these coins as legal tender in all their transactions without any
    hesitation".
- These support showing a ₹10 coin as an ordinary, valid coin. The ₹10 coin face on screen is a stylised bimetallic
  disc with "₹ 10", not a copy of any issued design.

## 5. Context [SECONDARY, not narrated]
- **PVR INOX Ahmedabad cash-refusal legal notice** (September 2026). Reports say a lawyer sent a legal notice after
  being told to pay by UPI; the reports also carry PVR's denial. The facts are disputed and the matter is not decided,
  so it is context only. The video names no business.
  - Business Today: https://www.businesstoday.in/india/story/cash-payment-denied-at-pvr-inox-ahmedabad-lawyer-sends-legal-notice-over-upi-payment-demand-556247-2026-09-17
  - Organiser: https://organiser.org/2026/09/21/381826/bharat/no-cash-only-upi-at-pvr-inox-heres-what-the-rules-actually-say-the-real-story-behind-the-viral-claim/
  - Trak.in: https://trak.in/stories/pvr-inox-gets-legal-notice-over-denying-cash-forcing-upi/
  - Legal Suvidha: https://legalsuvidha.com/latest-updates/pvr-inox-demands-upi-only-sends-legal-notice-over-cash-refusal-180926
- **NOT FOUND:**
  - a consumer-commission or court ruling on a restaurant refusing cash
  - any statutory penalty for refusing legal tender
- **Not used:**
  - **Cash-receipt limits under income-tax law.** Large cash receipts are restricted for the *recipient's* tax
    purposes, and that law was re-enacted in 2025, so section numbers may have changed. It was not verified this round
    and is irrelevant at ₹640.
  - **Indian Contract Act s.38** (offer of performance). An interpretation idea that was not verified, so not used.

## 6. Narration ↔ source
| Narration | Basis | Verdict |
|---|---|---|
| "No cash, only UPI?" | Hook | Not a claim. |
| "Dinner's done, the bill is 640 rupees, and the cashier pushes your notes back." | Fictional scenario | Not a claim. |
| "Under the RBI Act, rupee notes are legal tender anywhere in India." | RBI Act s.26(1) | Accurate: "every bank note shall be legal tender at any place in India". "Rupee notes" means notes in circulation; withdrawn series are excluded by s.26(2) and s.26A (section 7). |
| "That means they're valid by law to pay what you owe." | RBI FAQ Q2 | Accurate plain-English paraphrase of "legally tenderable for discharge of debt or obligation". |
| "Coins count too, but only up to a thousand rupees at once." | Coinage Act s.6 via the RBI FAQ; RBI 2018 and 2016 releases | Accurate for coins of ₹1 and above: "legal tender for any sum not exceeding one thousand rupee in any single transaction". "At once" = "in any single transaction". |
| "So once you've eaten, the exact amount in valid notes is a lawful way to pay." | s.26(1) + FAQ definition | **INTERPRETATION.** A finished meal is a sum owed; tendering that exact sum in valid notes is a lawful way to discharge it. It does not say refusing cash is an offence, promise any remedy, or speak to pay-before-you-order counters. |
| "Follow Courtlens for everyday Indian law explained." | Accepted series CTA | No app capability claimed. |

On-screen text that is not narration:
- the example props: "BILL", "₹640", "UPI ONLY", the "₹" values on the stylised notes and coin
- "RESERVE BANK OF INDIA ACT", "LEGAL TENDER", "VALID PAYMENT", "₹1,000", "COINS: UP TO ₹1,000", "LAWFUL PAYMENT"

All match the narration and the sources above.

## 7. Exceptions and limits (notes and publishing caption only)
- **Notes must be valid:**
  - Series withdrawn under s.26(2) / s.26A (e.g. the old ₹500/₹1000 notes of up to 8 Nov 2016) are not legal tender.
  - Soiled or torn notes are a bank-exchange matter (episode 13).
  - The video says "valid notes".
- **Coins:**
  - ₹1 and above: up to ₹1,000 per transaction; 50 paise: up to ₹10.
  - Coins must not be defaced or underweight.
  - Above the limit, a shop may still choose to accept coins voluntarily.
- **Exact amount:** the payoff uses the exact sum because the sources say nothing about a duty to give change.
- **Before ordering:** if a counter says "digital only" before you buy, the question is different (no debt exists
  yet). It is not covered here.
- **No penalty claimed:** no statutory penalty for refusing legal tender was found, so none is stated.

## 8. Fact classification
- **VERIFIED-PRIMARY:**
  - RBI Act 1934 s.26(1)–(2)
  - the RBI FAQ Q2 definition of legal tender and its banknote statement
  - the RBI press releases of 17 Jan 2018 and 20 Nov 2016
- **VERIFIED-OFFICIAL:** Coinage Act 2011 s.6 limits, as stated by the RBI FAQ (India Code PDF unreachable).
- **INTERPRETATION:**
  - the payoff (exact amount in valid notes after eating = a lawful way to pay)
  - "at once" = "in any single transaction"
- **SECONDARY:** the PVR INOX notice reports (disputed; not narrated).
- **NOT FOUND:**
  - a statutory penalty for refusing legal tender
  - a ruling on restaurants refusing cash
  - a rule on pay-before-ordering digital-only counters
