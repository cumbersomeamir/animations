# Legal sources: "Stuck at discharge?" How long can a health insurer keep you waiting? (India)

Research date: 2026-12-09/10 (episode english-34, batch 34). Language of the video: English.

## Topic decision (why not the proposed topic)
- **Proposed:** "Can an Indian retailer charge above MRP for packaged water?" Verify current primary sources and
  exceptions.
- **Already delivered, episode 02** (2026-11-03, `context/episodes/2026-11-03-mrp-packaged-water.md`):
  - the same question (a retail shop charging above the printed MRP on a packaged water bottle)
  - Legal Metrology (Packaged Commodities) Rules 2011 r.18(2) and the MRP declaration
  - Earlier MRP repeats were already replaced at batch 07 and batch 27 (cinema MRP → minimum-balance fine).
- **Requirement:** a substantially different, verified topic in the same genre (everyday consumer rights).
- **Chosen:** a patient is told to go home, but the hospital won't let them leave until the health insurer approves
  the cashless bill. How long can the insurer take, and who pays for the extra wait?
  - setting: a hospital exit barred by a red-and-white barrier with an hourglass tag
  - mechanism: the regulator's 1-hour and 3-hour clocks → delay charges move to the insurer → ask when the request went
    in
  - No episode 01–33 covers health insurance, IRDAI or hospital discharge. A grep of `context/` and every `notes/`
    folder found only batch 29's note that an IRDAI moratorium idea was dropped because the source was unreachable
    then. Episode 26 (Good Samaritan at a hospital) concerns road-accident helpers, not insurance.
- **Batch-34 duplication check:** no `2026-12-09-english-34` folder or batch-34 file existed locally or on
  `origin/claude-video/courtlens` (in sync at 4201697) before this work. Earlier outputs are untouched.

## Sources
1. **IRDAI Master Circular on Health Insurance Business** (English), Ref: IRDAI/HLT/CIR/PRO/84/5/2024, dated
   29.05.2024, issued under s.14(2)(e) of the IRDAI Act 1999.
   - Official document page: https://irdai.gov.in/document-detail?documentId=4942918
     (page sha256 `c2eff115a38b05d007d387fdf1508841dc3fc368dc9834437cd19b160c915a59`, fetched 2026-12-10)
   - English PDF linked from that page (irdai.gov.in `/documents/37343/991022/…Master+Circular+on+Health+Insurance+Business+-English.pdf/08a32828-dc1d-116f-0549-6db86d448651?version=1.0&t=1719833433399&download=true`),
     17 pages, sha256 `fdc70264ce307e0c0ead2de442881c907a03a638477c03a7aaf473d3cc139134`
   - Effective date clause: "This Master circular shall come into force with immediate effect except for provisions
     where specific effective date is mentioned." Para B: "shall be reviewed every year unless review or repeal is
     warranted earlier".
2. **IRDAI Health Department FAQ** (official): https://irdai.gov.in/health-dept
   - fetched 2026-12-10, sha256 `5d9b9fb4eb2d286fbc2a4e06944e630b49b9c6a0a33b942257f100487c46db0c`
   - FAQ 24 restates both limits: "Insurer shall decide on the request for cashless authorization immediately but not
     more than one hour of receipt of request. TAT for cashless final bill authorization: Insurer shall grant final
     authorization within three hours of the receipt of discharge authorization request from the hospital. Other than
     Cashless- 15 Days".
3. **Currency check (search-level, 2026-12-10):** no superseding 2025/2026 circular was found. Press coverage of the
   circular when issued (ThePrint, The Tribune, BW Businessworld) and a May 2026 Mint article republished by Bajaj
   General Insurance treat the 1-hour / 3-hour rules as current:
   - https://theprint.in/economy/cashless-claims-within-an-hour-and-discharge-from-hospital-in-3-hours-says-irdais-master-circular/2107998
   - https://tribuneindia.com/news/irdai-sets-three-hour-limit-to-settle-cashless-health-claims-626490
   - https://businessworld.in/article/cashless-claims-within-an-hour-discharge-from-hospital-in-3-hrs-irdai-521477
   - https://www.bajajgeneralinsurance.com/download-documents/news/may-2026/26.05.26_Mint-Online.pdf
   These are context only; every narrated fact rests on sources 1 and 2.

## Provisions used (verbatim, official English PDF)
- **Para 15(b), "Approval for Cashless facility":**
  > Insurer shall decide on the request for cashless authorization immediately but not more than one hour of receipt
  > of request. Necessary systems and procedures shall be put in place by the Insurer immediately and not later than
  > 31st July, 2024.
- **Para 16(a), "Final authorization for Discharge from the hospital":**
  > Insurer shall grant final authorization within three hours of the receipt of discharge authorization request from
  > the hospital. In no case, the policyholder shall be made to wait to be discharged from the Hospital.
- **Para 16(b):**
  > If there is any delay beyond three hours, the additional amount if any charged by the hospital shall be borne by
  > the insurer from shareholder's fund.

## Narration ↔ source
| Line | Source |
|---|---|
| "Stuck at discharge? The doctor says go home, but the insurer hasn't approved your bill." | Illustrative scenario (cashless claim awaiting final authorization) |
| "India's insurance regulator says:" | IRDAI Master Circular, 29.05.2024; on screen "INDIA · IRDAI / HEALTH INSURANCE" |
| "insurers must decide a cashless request within one hour," | Para 15(b) "immediately but not more than one hour of receipt of request"; FAQ 24 |
| "and give final approval within three hours of the hospital's discharge request." | Para 16(a) "within three hours of the receipt of discharge authorization request from the hospital"; FAQ 24 |
| "After that, delay charges are the insurer's, not yours." | Para 16(b) "delay beyond three hours, the additional amount if any charged by the hospital shall be borne by the insurer" |
| "Waiting? Ask when the request went in, and watch the clock." | Practical suggestion: both clocks run from receipt of the request (15(b), 16(a)) |

## Scope notes (kept out of the narration)
- **Who it binds:** IRDAI-regulated insurers' health policies, for cashless claims at network hospitals. Government
  schemes (e.g. PM-JAY, CGHS) are not IRDAI health policies and are not covered by this video.
- **The clock starts with the hospital's request:** 16(a) runs from receipt of the hospital's discharge authorization
  request, not from when the doctor says "go home". Hence the payoff: ask when the request went in.
- **"Immediately" is the standard;** one hour and three hours are the outer limits. The video narrates only the outer
  limits.
- **"Additional amount if any":** the text covers the additional amount the hospital charges for a delay beyond
  three hours. The video makes no claim about the rest of the bill (non-payables, co-pay, deductibles) or about
  whether the claim itself is admissible. It says "delay charges", not "the whole bill".
- **Reimbursement claims** (not cashless) are settled within 15 days (FAQ 24). Not narrated.
- **Death during treatment:** 16(c) requires immediate processing and release of the mortal remains. Not narrated.
- **Documents:** 17(c) says insurers/TPAs collect documents from hospitals. Not narrated.
- **Grievances:** the insurer's grievance officer, Bima Bharosa and the Insurance Ombudsman are the routes if the rule
  is ignored. Not narrated (time), and no penalty claim is made.

## Fact classification
- **Regulator's circular:** IRDAI Master Circular paras 15(b), 16(a), 16(b), as quoted.
- **Official explainer:** IRDAI Health Department FAQ 24.
- **Context only:** ThePrint, The Tribune, BW Businessworld, Mint via Bajaj General (currency of the rule).
- **Illustrative:**
  - the navy hospital exit with a cyan cross, the red-and-white barrier, the hourglass tag and the suitcase
  - the "DISCHARGE" note ✓, the "BILL" sheet and the PENDING stamp
  - the 1h / 3h rings, the wall clock with a red overtime arc, the ₹ coin, the YOU wallet and INSURER umbrella cards
  - the "WHEN WAS IT SENT?" bubble and the small clock
  - All are generic, with no real hospital or insurer.
- **Practical suggestion:** ask when the discharge request went in, and watch the clock.
