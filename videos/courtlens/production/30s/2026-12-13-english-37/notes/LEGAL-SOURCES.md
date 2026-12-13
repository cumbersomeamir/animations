# Legal sources: "Can't find the cancel button?" (subscription trap + the 24-hour autopay alert), India

Research date: 2026-12-13. Language of the video: English. The example (a 7-day free trial that renews at ₹499/month,
card ending 4821) is fictional; no app or brand is named or shown.

Status key:
- **VERIFIED-PRIMARY:** the instrument's own text from the issuing authority's host.
- **VERIFIED-OFFICIAL:** an official government page.
- **SECONDARY:** news or commentary, used only to look for later changes.

## 0. Topic decision (brief vs history)
- **Brief:** "Can an Indian online marketplace add an optional donation to the basket by default?"
- **Delivered history:** **episode 05** (2026-11-05, Hindi, `context/episodes/2026-11-05-feedback05-basket-sneaking.md`)
  already covered this precise scenario:
  - a ₹49 donation added to the cart at checkout
  - the same instrument (the CCPA Dark Patterns Guidelines 2023, cl.4 + Annexure 1(2) "basket sneaking", whose
    definition names "payments to charity or donation")
  - the same consent answer and the 1915 helpline
- An English re-cut would repeat that subject, so it is replaced, as the brief allows.
- **Replacement, same genre** (online dark patterns that take your money), substantially different:
  - the **subscription trap** (Annexure 1(5))
  - plus the RBI rule that gives a practical exit: the **pre-debit alert with an opt-out** for card/UPI autopay
  - none of episodes 01–36 covers subscriptions, free trials, autopay or e-mandates (searched the episode records
    and notes)
- For the record, the brief's own question (checked in the same PDF):
  - Annexure 1(2) basket sneaking = "inclusion of additional items such as products, services, payments to charity or
    donation at the time of checkout from a platform, without the consent of the user, such that the total amount
    payable by the user is more than the amount payable for the product or service chosen by the user"
  - illustration (a): "automatic addition of paid ancillary services with a pre-ticked box or otherwise to the cart"
  - So a donation added by default, without consent, is a specified dark pattern; one the user ticks themselves is
    not. Not narrated here (already episode 05).

## 1. CCPA, Guidelines for Prevention and Regulation of Dark Patterns, 2023 [VERIFIED-PRIMARY]
- **Issuer and date:** Central Consumer Protection Authority, under s.18 of the Consumer Protection Act, 2019.
  Notification F. No. CCPA-1/1/2023-CCPA-(Reg), **30 November 2023**, Gazette of India Extraordinary Part III Sec. 4
  (signed by Nidhi Khare, Chief Commissioner).
- **Official PDF** (Department of Consumer Affairs), fetched 2026-12-13:
  https://consumeraffairs.gov.in/public/upload/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf
  - sha256 `5961a07f1bc0778ee362165b262cd29cd99291ac76bd8b79bb2fa2bd50aa0472`, identical to the copy used for
    episode 05
  - text extracted with `pdftotext -layout`; it is clean
- **Clause 2(1)(e), "dark patterns":** "any practices or deceptive design pattern using user interface or user
  experience interactions on any platform that is designed to mislead or trick users to do something they originally
  did not intend or want to do … amounting to misleading advertisement or unfair trade practice or violation of
  consumer rights".
- **Clause 2(1)(g), "platform":** as in the Consumer Protection (E-Commerce) Rules, 2020, which covers apps.
- **Clause 3, application:** "(i) all platforms, systematically offering goods or services in India; (ii)
  advertisers; (iii) sellers."
- **Clause 4:** "No person, including any platform, shall engage in any dark pattern practice."
- **Clause 5:** "Any person, including any platform, shall be considered to be engaging in a dark pattern practice
  if it engages in any practice specified in Annexure 1 of the guidelines."
- **Annexure 1(5), verbatim:**
  > "Subscription trap" means the process of-
  > (i) making cancellation of a paid subscription impossible or a complex and lengthy process; or
  > (ii) hiding the cancellation option for a subscription; or
  > (iii) forcing a user to provide payment details or authorization for auto debits for availing a free
  > subscription; or
  > (iv) making the instructions related to cancellation of subscription ambiguous, latent, confusing, cumbersome.
- **Related, notes only:**
  - Annexure 1(12) "SaaS billing", illustration (a): "no notification is given to the user when free trial is
    converted to paid"
  - illustration (b): "silent recurring transactions … auto-renewing monthly subscriptions without telling users"
- **Caveat recorded:** Annexure 1's preamble says its practices and illustrations "provide only guidance and shall
  not be construed as an interpretation of law or as a binding opinion or decision as different facts or conditions
  may entail different interpretations".
  - Clauses 4 and 5 (operative text) still prohibit engaging in any Annexure-1 practice, and cl.7 makes the CCPA's
    interpretation final.
  - The narration's "is banned" reflects cl.4 + cl.5; whether a particular app's flow meets the definition depends on
    its facts.
- **No later change found:**
  - searches on 2026-12-13 found no amendment to these guidelines
  - commentary reports enforcement under them, e.g. the CCPA's orders against PhysicsWallah and McAfee (SECONDARY;
    not narrated)
  - Episode 05's notes record the Consumer Protection (E-Commerce) (Amendment) Rules, 2026 (G.S.R. 789(E), self-audit
    + compliance certificate, in force 1 Jan 2027). They are not in force yet, so they are not narrated (not
    re-fetched today).

## 2. RBI, Digital Payments – E-mandate Framework, 2026 [VERIFIED-OFFICIAL]
- **Identity:** RBI/DPSS/2026-27/396, RBI/CO.DPSS.POLC.No.S56/02.14.003/2026-27, **21 April 2026**, under ss.10(2)
  and 18 of the Payment and Settlement Systems Act, 2007; "effective immediately".
- **Source page:** RBI notification page https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13374&Mode=0
  - fetched 2026-12-13, sha256 `48ada9b4f3acbc6990e3798146a2144fe1613eafa6ecf90b8cf9247ad433b9f7`
  - the full direction text was extracted from the page HTML
  - the rbidocs PDF link returned a human-verification page (captcha), so the PDF itself was not used
- **Para 2, applicability:** "all Payment System Providers and Payment System Participants in respect of processing
  of recurring transactions, domestic or cross-border, using cards / PPI / UPI".
- **Para 4(b):** "The issuer shall provide the customer with a facility to modify the validity period or withdraw the
  e-mandate at any point of time."
- **Para 6, verbatim:**
  > (a) An issuer shall send a pre-transaction notification to the customer, at least 24 hours prior to the actual
  > charge / debit.
  > (b) The pre-transaction notification shall, at the minimum, inform the customer about the merchant's name,
  > transaction amount, date / time of debit, reference number of e-mandate, reason for debit …
  > (c) The issuer shall provider [sic] a customer with a facility to opt-out of any particular transaction or the
  > e-mandate. Any such opt-out shall be validated by the issuer using AFA. An intimation to this effect shall be sent
  > to the customer.
  > (d) Pre-transaction notification is not required for e-mandates registered to auto-replenish balances of FASTag,
  > and National Common Mobility Card (NCMC).
- **Para 8, limits:** ≤ ₹15,000 per transaction without AFA (₹1,00,000 for insurance premiums, mutual funds and credit
  card bills).
- **Para 10(a):** no charges for the e-mandate facility.
- **Para 11:** repeals the earlier e-mandate circulars (2019–2024).
- **No later change found:** a search on 2026-12-13 found commentary (KPMG, Taxmann, SCC Online, Business Today) on
  this framework but no later amendment (SECONDARY).

## 3. Narration ↔ source
| Narration | Basis | Verdict |
|---|---|---|
| "Can't find the cancel button?" | Hook | — |
| "Your free trial became a paid plan, and cancel is buried five screens deep." | Fictional scenario | Not a claim. |
| "India's dark-pattern guidelines call it a subscription trap." | CCPA Dark Patterns Guidelines 2023, Annexure 1(5) | Accurate. |
| "Hiding cancel, or making it complex and lengthy, is banned." | Annexure 1(5)(ii) and (i) + cl.4/cl.5 | Accurate (the guidelines' words: "hiding the cancellation option", "a complex and lengthy process"; the prohibition is cl.4). |
| "Even forcing card details for free trials is banned." | Annexure 1(5)(iii) + cl.4/cl.5 | Accurate ("forcing a user to provide payment details or authorization for auto debits for availing a free subscription"). |
| "And for card or UPI autopay, you must get an alert at least a day ahead, with an opt-out." | RBI E-mandate Framework 2026, paras 2, 6(a), 6(c) | Accurate. "At least a day ahead" = "at least 24 hours prior"; the opt-out covers the transaction or the whole e-mandate. PPI wallets are also covered (not named); FASTag/NCMC top-ups are exempt (notes only). |
| "So skip the maze: opt out from that alert." | Para 6(c) | Practical step. It says nothing about the merchant contract, and the issuer validates the opt-out with AFA. |
| "Follow Courtlens for everyday Indian law explained." | Accepted series CTA | No app capability claimed. |

## 4. Exceptions and limits (notes and publishing caption only)
- **Not a refund rule:** opting out stops the debit, but it doesn't by itself end the subscription contract or
  settle any dues.
- **Payment rails:** cards/PPI/UPI e-mandates only. NACH / net-banking mandates are under other rules and are not
  covered here.
- **No pre-debit alert:** FASTag and NCMC auto-replenishment.
- **What the guidelines decide:** whether a given cancellation flow is "complex and lengthy" is fact-specific
  (Annexure 1 preamble; cl.7, the CCPA's decision is final).
- **Remedy channels** (not narrated; from episode 05's checked NCH page):
  - a complaint to the platform
  - the National Consumer Helpline (1915 / 1800-11-4000)
  - the issuer's grievance redressal (para 9 of the RBI framework)

## 5. Fact classification
- **VERIFIED-PRIMARY:** CCPA Guidelines 2023 cl.2(1)(e), 3, 4, 5, 7, Annexure 1(2), 1(5), 1(12).
- **VERIFIED-OFFICIAL:** RBI E-mandate Framework 2026 paras 2, 4(b), 6(a)–(d), 8, 10(a), 11 (RBI notification page
  text).
- **SECONDARY** (no change found): commentary and news on both instruments; the CCPA enforcement examples.
- **NOT VERIFIED today:** the E-Commerce (Amendment) Rules 2026 (taken from episode 05's notes; not narrated).
