// English-32 script (sources, claim tags and story structure in context/48-english32-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "θˈɜɹɾifˈaɪv": "θˈɜɹɾi fˈaɪv", "twˈɛntiwˌʌn": "twˈɛnti wˈʌn" }; // english-32: split the joined "thirty-five" and "twenty-one"
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Who posts raw data? Spotify Wrapped turns it into cards." },
  { id: "L2", start: 4.15, text: "In 2019, Wrapped moved into the app as stories.", say: "In twenty nineteen, Wrapped moved into the app as stories." },
  { id: "L3", start: 7.75, text: "Each story got its own shareable card." },
  { id: "L4", start: 10.45, text: "Spotify pre-made about 535 million images.", say: "Spotify pre-made about five hundred thirty-five million images." },
  { id: "L5", start: 14.85, text: "In 2021, your top two moods became a color aura.", say: "In twenty twenty-one, your top two moods became a color aura." },
  { id: "L6", start: 18.95, text: "And this year, top artists come as trading cards." },
  { id: "L7", start: 22.2, text: "Don't send customers a report. Give each fact its own card." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift (here mostly
// 0.2–0.3 s late mid-line): read from the voiced segments of each line (5 ms RMS frames; scratchpad e32/segs.py). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 4: 1.52, 5: 2.0, 6: 2.52, 7: 2.8 },
  L2: { 1: 4.36, 3: 5.64, 4: 6.0, 7: 6.59, 8: 6.8 },
  L3: { 1: 7.9, 2: 8.12, 3: 8.38, 4: 8.5, 5: 8.63, 6: 9.33 },
  L4: { 1: 11.21, 4: 13.27, 5: 13.68 },
  L5: { 1: 15.08, 3: 16.4, 4: 16.72, 5: 16.98, 6: 17.26, 7: 17.53, 8: 17.75, 9: 18.07 },
  L6: { 1: 19.15, 2: 19.3, 3: 19.77, 4: 20.02, 5: 20.48, 6: 20.8, 7: 20.88, 8: 21.17 },
  L7: { 1: 22.52, 2: 22.74, 4: 23.3, 6: 24.28, 7: 24.57, 8: 24.82, 9: 24.92, 10: 25.19 },
};
// "Wrapped" and "rapt" are homophones: Whisper wrote "wrap" (L1) and "Rapped" (L2); relabel the token so the caption aligns to the script
export const WORD_TEXT_FIX = { L1: { 5: "Wrapped" }, L2: { 2: "Wrapped" } };
