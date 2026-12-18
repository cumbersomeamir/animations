// English-41 script (sources, claim tags and story structure in context/57-english41-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
// english-41: "Stratos" came out as stɹˈɑːɾoʊz ("STRAH-dose") → "STRAT-ohs"; "Baumgartner" as bˈɔːmɡɑːɹtnɚ ("BAWM-") → "BOWM-gart-ner"
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "stɹˈɑːɾoʊz": "stɹˈætoʊs", "bˈɔːmɡɑːɹtnɚ": "bˈaʊmɡɑːɹtnɚ" };
// captions show numerals; the voice reads the spoken forms (say)
export const NARRATION = [
  { id: "L1", start: 0.12, text: "A live stream from 39 kilometers up.", say: "A live stream from thirty-nine kilometers up." },
  { id: "L2", start: 2.95, text: "The mission wore a drink brand's name: Red Bull Stratos." },
  { id: "L3", start: 6.5, text: "Red Bull's own media house produced the live show." },
  { id: "L4", start: 9.4, text: "Weather delays only built the buzz." },
  { id: "L5", start: 11.65, text: "In 2012, Felix Baumgartner jumped, and fell faster than sound.", say: "In twenty twelve, Felix Baumgartner jumped, and fell faster than sound." },
  { id: "L6", start: 16.2, text: "At peak, over 8 million live streams: a YouTube record then.", say: "At peak, over eight million live streams. A YouTube record, then." },
  { id: "L7", start: 20.4, text: "TV stations in 50 countries carried it.", say: "TV stations in fifty countries carried it." },
  { id: "L8", start: 23.25, text: "Don't just buy the ad break. Be the event." },
  { id: "L9", start: 26.95, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line (pauses and stop closures in the 100 Hz envelope) and the phoneme lengths. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 4: 1.16, 5: 1.75, 6: 2.3 },
  L2: { 4: 3.72, 5: 3.99, 6: 4.34, 8: 5.29, 9: 5.46 },
  L4: { 2: 10.29, 3: 10.79, 4: 10.98, 5: 11.07 },
  L5: { 2: 12.7, 3: 13.05, 4: 13.77, 5: 14.4, 6: 14.56, 7: 14.8, 8: 15.18, 9: 15.4 },
  L6: { 1: 16.38, 2: 16.65, 3: 16.94, 4: 17.13, 5: 17.6, 6: 17.89, 8: 18.82, 9: 19.25, 10: 19.68 },
  L7: { 1: 20.89, 3: 21.58, 4: 21.88, 5: 22.42, 6: 22.7 },
  L8: { 1: 23.65, 2: 23.85, 3: 23.98, 4: 24.1, 5: 24.27, 7: 24.96, 8: 25.08 },
  L9: { 2: 27.95 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L2: { 2: "wore", 3: "a", 4: "drink" }, L9: { 1: "Werbens" } };
