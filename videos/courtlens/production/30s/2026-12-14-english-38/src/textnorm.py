"""English text normalisation shared by align.py and asr_check.py (word error rate on comparable tokens)."""
import re

WORDNUM = [("two hundred rupees", "200 rupees"), ("a hundred and fifty", "150"), ("one hundred and fifty", "150"), ("thirty days", "30 days"), ("forty-eight hours", "48 hours"), ("three working days", "3 working days"), ("ten working days", "10 working days"), ("forty-eight hours", "48 hours"), ("forty eight hours", "48 hours"), ("ninety-nine rupees", "99 rupees"), ("ninety nine rupees", "99 rupees"), ("seventh", "7th"), ("five hundred rupees", "500 rupees"), ("ten thousand rupees", "10000 rupees"), ("10 000", "10000"), ("twenty four", "24"), ("one hundred times", "100 times"), ("a hundred times", "100 times"), ("two percent", "2 percent"), ("twenty nineteen", "2019"), ("twenty twenty four", "2024"), ("twenty twenty three", "2023"), ("twenty twenty five", "2025"), ("twenty four", "24"), ("two thousand", "2000"), ("one thousand", "1000"), ("three hundred", "300"),
           ("a hundred", "100"), ("thirty", "30"), ("ten", "10"), ("five", "5"), ("four", "4"), ("three", "3"), ("twenty four", "24"), ("seven", "7"), ("eight", "8"), ("fifteen", "15"), ("eighteen", "18"), ("sixteen", "16"), ("thirteen", "13"), ("twelve", "12"), ("twenty twelve", "2012"), ("nine hundred seventy", "970"), ("thirty", "30"), ("one", "1")]

ALIAS = {"adhar": "aadhaar", "aadhar": "aadhaar", "aadhaars": "aadhaars", "license": "licence", "licenses": "licences", "offense": "offence", "jewelry": "jewellery", "canceled": "cancelled", "e-mail": "email", "payslip": "wage slip", "ecommerce": "e commerce", "canceling": "cancelling", "otp": "otp", "r t i": "rti", "g s t": "gst", "o t p": "otp", "bankonly": "bank only", "sms": "sms", "cancels": "cancels"}
# phonetic TTS spellings (narration input) and common ASR spellings, mapped to one token
PHRASE = [("cinema tograph", "cinematograph"), ("cinemagraph", "cinematograph"), ("diji locker", "digilocker"), ("digi locker", "digilocker"), ("digital locker", "digilocker"),
          ("m pari vaahan", "mparivahan"), ("m parivahan", "mparivahan"), ("m perivahan", "mparivahan"), ("m paravehan", "mparivahan"), ("m parivaahan", "mparivahan"), ("em puh ree vaa hun", "mparivahan"), ("m parivahan", "mparivahan")]

def tokens(s):
    s = s.lower().replace("%", " percent").replace("₹", " ")
    s = re.sub(r"(?<=\d),(?=\d)", "", s)
    s = re.sub(r"[^a-z0-9' ]+", " ", s).replace("'", "")
    s = re.sub(r"(?<=[a-z])(?=\d)", " ", s)  # ua16 -> ua 16
    s = " " + re.sub(r"\s+", " ", s).strip() + " "
    s = re.sub(r"(?<= )(?:[a-z] )+[a-z](?= )", lambda m: m.group().replace(" ", ""), s)  # c c p a -> ccpa
    s = re.sub(r"(?<= )(?:\d )+\d(?= )", lambda m: m.group().replace(" ", ""), s)        # 1 9 1 5 -> 1915
    for w, n in WORDNUM:
        s = s.replace(f" {w} ", f" {n} ")
    s = s.replace(" plus ", " ")  # "16+" and "sixteen plus" compare equal
    for w, n in PHRASE:
        s = s.replace(f" {w} ", f" {n} ")
    return [ALIAS.get(w, w) for w in s.split()]

def wer(ref, hyp):
    a, b = tokens(ref), tokens(hyp)
    d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p = d[:]; d[0] = i
        for j, cb in enumerate(b, 1):
            d[j] = min(p[j] + 1, d[j - 1] + 1, p[j - 1] + (ca != cb))
    return d[len(b)] / max(1, len(a))
