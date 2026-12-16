// English-40 script (sources, claim tags and story structure in context/56-english40-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
// english-40: "P and G's" came out as dʒˌiːtˌɪkˈɛs ("G-tic-S") → "Gees"
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "dʒˌiːtˌɪkˈɛs": "dʒˈiːz" };
// captions show numerals and "P&G's"; the voice reads the spoken forms (say)
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why is a TV drama called a soap opera?" },
  { id: "L2", start: 2.85, text: "In the 1930s, soap makers paid for daily radio dramas.", say: "In the nineteen thirties soap makers paid for daily radio dramas." },
  { id: "L3", start: 7.25, text: "One was even called Oxydol's Own Ma Perkins.", say: "One was even called Oxydol's Own, Ma Perkins." },
  { id: "L4", start: 10.55, text: "Each episode usually named the soap at least two dozen times." },
  { id: "L5", start: 14.4, text: "The story never ended, so listeners came back each day." },
  { id: "L6", start: 17.9, text: "P&G's Guiding Light ran for 72 years.", say: "P and G's Guiding Light ran for seventy-two years." },
  { id: "L7", start: 21.6, text: "The name stuck: soap opera.", say: "The name stuck. Soap opera." },
  { id: "L8", start: 23.7, text: "Give people a story to come back for, and sign it." },
  { id: "L9", start: 26.95, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line (pauses and stop closures in the 100 Hz envelope) and the phoneme lengths. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 5: 5.13 },
  L3: { 5: 9.31, 6: 9.77 },
  L4: { 5: 12.6, 6: 12.94, 7: 13.03, 8: 13.17, 9: 13.34, 10: 13.55 },
  L6: { 4: 19.71 },
  L8: { 1: 23.97, 8: 25.7 },
  L9: { 2: 27.95 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L3: { 4: "Oxydol's" }, L6: { 2: "Guiding", 3: "Light" }, L9: { 1: "Werbens" } };
