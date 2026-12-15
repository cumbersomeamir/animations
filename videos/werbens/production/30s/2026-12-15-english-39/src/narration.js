// English-39 script (sources, claim tags and story structure in context/55-english39-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list); english-38 "retweets".
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "ɹᵻtwˈiːts": "ɹˌiːtwˈiːts" };
// captions show "LEGO" (the programme's own capitalisation) and numerals; the voice reads the spoken forms (say)
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Can 10,000 fans turn an idea into a real set?", say: "Can ten thousand fans turn an idea into a real set?" },
  { id: "L2", start: 3.85, text: "On LEGO Ideas, fans post their own set designs.", say: "On Lego Ideas, fans post their own set designs." },
  { id: "L3", start: 7.45, text: "Other fans vote to support the ones they want." },
  { id: "L4", start: 10.35, text: "At 10,000 supporters, the idea goes to LEGO review.", say: "At ten thousand supporters, the idea goes to Lego review." },
  { id: "L5", start: 14.4, text: "Few get picked: in one recent round, 3 of 75 passed.", say: "Few get picked. In one recent round, three of seventy-five passed." },
  { id: "L6", start: 18.8, text: "LEGO designers finish the winners, and the fan earns a royalty.", say: "Lego designers finish the winners, and the fan earns a royalty." },
  { id: "L7", start: 22.95, text: "Let fans pitch and prove demand, but keep the final call." },
  { id: "L8", start: 26.95, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line (pauses and stop closures in the 100 Hz envelope) and the phoneme lengths. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 4: 1.69, 5: 2.02 },
  L2: { 7: 6.27, 8: 6.49 },
  L3: { 1: 7.78, 2: 8.0, 3: 8.39, 4: 8.5 },
  L4: { 1: 10.5, 3: 11.3, 6: 12.52, 7: 12.88, 8: 13.0, 9: 13.38 },
  L5: { 1: 14.84, 3: 15.65, 4: 15.8, 5: 16.02, 6: 16.4, 7: 16.92, 8: 17.2, 9: 17.3, 10: 17.89 },
  L6: { 4: 20.22 },
  L7: { 1: 23.17, 3: 23.97 },
  L8: { 2: 27.95, 3: 28.08 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L5: { 10: "passed." }, L8: { 1: "Werbens" } };
