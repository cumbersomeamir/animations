# Legal sources: "Stolen? Your loss?" Money taken in an online banking fraud (India)

Research date: 2026-12-03 (episode english-30, batch 30). Language of the video: English.

## Topic decision (why not the proposed topic)
- **Proposed:** "Can an Indian shop charge extra for a printed carry bag?" (jurisdiction, disclosure, consumer
  rulings). The proposed thumbnail was a bag and a receipt on opposite sides of the counter, with "EXTRA FOR THIS?".
- **Already covered precisely by episode 19** (2026-11-17, `context/episodes/2026-11-17-english19-carry-bag-charge.md`,
  "₹18 for their bag?"): whether a shop can charge you for a carry bag. The proposed episode would repeat it.
- **Requirement:** a substantially different subject in the genre, with a fresh truthful cover.
- **Chosen:** if money is taken from your account in an online fraud, do you bear the loss?
  - setting: your banking app showing a debit you never made
  - mechanism:
    - a 3-working-day window → ₹0 liability (when the fault is neither yours nor the bank's)
    - a 10-working-day credit back
    - the bank's burden of proof
    - the shared-OTP exception (your loss until you report)
  - No earlier episode (01–29) covers unauthorised electronic transactions. Episode 07 (failed ATM debit, a
    turnaround-time rule) and episode 27 (minimum-balance fines) are other banking questions.
- **Batch-30 duplication check:** no `2026-12-03-english-30` folder or batch-30 file existed locally or on
  `origin/claude-video/courtlens` before this work. No render was active. Batches 25–29 are untouched.

## Source (official, current)
**Reserve Bank of India (Commercial Banks – Responsible Business Conduct) Directions, 2025**
- RBI/2025-26/170, DOR.MCS.REC.No.89/01-01-032/2025-26, 28 Nov 2025, "Updated as on October 1, 2026"
- Section D, "Limiting Liability of Customers in Unauthorised Electronic Banking Transactions" (paras 64–76)
- URL: https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13140
- Fetched 2026-12-03 (still the version updated as on 1 Oct 2026); saved HTML sha256
  `03a4b0605cd87f535796daeb2f14e3fed1cfd9b99a6f2e0780aba82c2b91d2bb`. The page's HTML varies between fetches; the
  text of the paragraphs below was compared with the 30 Nov copy and is identical.
- **Applicability (para 3):** commercial banks (other than Small Finance Banks, Payments Banks and Local Area Banks),
  corresponding new banks and SBI. Other bank types have their own directions (not read).

### Paragraphs used (verbatim)
- **Para 67:**
  > A customer's entitlement to zero liability shall arise where the unauthorised transaction occurs in the following
  > events:
  > (1) Contributory fraud / negligence / deficiency on the part of the bank (irrespective of whether the transaction
  > is reported by the customer or not).
  > (2) Third party breach where the deficiency lies neither with the bank nor with the customer but lies elsewhere in
  > the system, and the customer notifies the bank within three working days of receiving the communication from the
  > bank regarding the unauthorised transaction.
- **Para 68(1):**
  > In cases where the loss is due to negligence by a customer, such as where she / he has shared the payment
  > credentials, the customer will bear the entire loss until she / he reports the unauthorised transaction to the
  > bank. Any loss occurring after the reporting of the unauthorised transaction shall be borne by the bank.
- **Para 68(2) and Table 1 (notes only):** a third-party breach reported within 4–7 working days caps the customer's
  per-transaction liability at the transaction value or ₹5,000 / ₹10,000 / ₹25,000 by account type, whichever is
  lower. Para 69: beyond 7 working days, per the bank's Board-approved policy.
- **Para 71:** working days are counted per the home branch's schedule, excluding the date of receiving the
  communication.
- **Para 72:**
  > On being notified by the customer, the bank shall credit (shadow reversal) the amount involved in the unauthorised
  > electronic transaction to the customer's account within 10 working days from the date of such notification by the
  > customer (without waiting for settlement of insurance claim, if any).
- **Para 73 (notes only):** the complaint must be resolved and liability established within the bank's policy time,
  not beyond 90 days; if it isn't, the compensation is paid.
- **Para 75:**
  > The burden of proving customer liability in case of unauthorised electronic banking transactions shall lie on the
  > bank.

## Narration ↔ source
| Line | Source |
|---|---|
| "Stolen online. Your loss? A debit you never made hits your account." | Illustrative scenario (₹20,000 and the balances are illustrative) |
| "RBI's rules for banks say:" | RBI Commercial Banks RBC Directions 2025, section D |
| "if it's no fault of yours or the bank's, report it within three working days, and you lose nothing." | Para 67(2) (third-party breach; notify within three working days of the bank's communication → zero liability) |
| "The bank must credit it back within ten working days." | Para 72 (shadow reversal within 10 working days of your notification) |
| "And if it blames you, the bank has to prove it." | Para 75 |
| "Shared your OTP? Then the loss is yours, until you report it." | Para 68(1) (shared payment credentials → entire loss until reported; after that, the bank) |
| "Strange debit? Report it to your bank right away." | Practical step following paras 66–68 |

## Scope notes (kept out of the narration)
- **Bank at fault:** zero liability even without reporting (para 67(1)). The video focuses on the third-party case and
  the OTP exception.
- **Four to seven working days:** liability is capped at ₹5,000–₹25,000 by account type (Table 1). Beyond seven, the
  bank's Board policy applies. Not narrated.
- **"Credit it back":** a shadow reversal value-dated to the transaction date (para 72). The bank still determines
  liability within 90 days (para 73).
- **Bank types:** commercial banks only (para 3); other bank types have separate directions.
- **No claim** about any particular bank, card or app, or about recovering money from fraudsters.

## Fact classification
- **Regulatory text:** paras 67, 68(1), 72 and 75 as quoted; notes on 68(2), 69, 71 and 73.
- **Illustrative:**
  - the "SAVINGS A/C" app, "DEBITED −₹20,000", the ₹4,000 / ₹24,000 balances, the broken padlock and the flying notes
  - the you/bank cards with ticks, the working-day strip, the ₹0 shield, the 10-working-day bar and the PROOF sheet
  - "OTP 4829" and the REPORT button
  - All are generic, with no real bank or app.
- **Practical suggestion:** report a strange debit to your bank right away.
