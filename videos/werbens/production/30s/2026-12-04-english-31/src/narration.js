// English-31 script (sources, claim tags and story structure in context/47-english31-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
// english-31: "Patagonia" stressed on the 3rd syllable (Kokoro gave pa-TAG-…); split the joined "two-thirds" and "thirty-five".
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "pætˈæɡənˌiə": "pˌæɾəɡˈoʊniə", "tˈuːθˈɜɹdz": "tˈuː θˈɜɹdz", "θˈɜɹɾifˈaɪv": "θˈɜɹɾi fˈaɪv", "ænd ɪt lˈɛft": "ænd ˈɪt lˈɛft", "wˈeɪt ɪn wˈeɪst": "wˈeɪt ˈɪn wˈeɪst" }; // weak "it"/"in" in L4 were heard as "at"/"and"
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Don't buy this jacket? Patagonia really printed that." },
  { id: "L2", start: 3.85, text: "Black Friday 2011, in The New York Times.", say: "Black Friday, twenty eleven, in The New York Times." },
  { id: "L3", start: 7.25, text: "Making it took 135 liters of water.", say: "Making it took a hundred and thirty-five liters of water." },
  { id: "L4", start: 11.1, text: "And it left two-thirds its weight in waste." },
  { id: "L5", start: 13.65, text: "Its pledge: we help you repair your gear; you fix what's broken." },
  { id: "L6", start: 17.68, text: "It listed no price, no discount. It asked: buy less, keep it longer." },
  { id: "L7", start: 22.35, text: "If your product lasts, promise the repair, not just the sale." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 1: 0.38, 2: 0.6, 3: 0.83 },
  L2: { 1: 4.1, 2: 4.8, 3: 5.54, 4: 5.64, 5: 5.72, 6: 5.88, 7: 6.16 },
  L3: { 1: 7.55, 2: 7.79, 3: 7.92, 4: 8.4, 5: 8.9, 6: 9.52, 7: 9.98, 8: 10.08 },
  L4: { 1: 11.38, 2: 11.6, 3: 11.76, 4: 11.95, 5: 12.3, 6: 12.38, 7: 12.6, 8: 12.74 },
  L5: { 1: 13.96, 2: 14.48, 3: 14.58, 4: 14.76, 5: 14.88, 6: 15.2, 7: 15.44, 8: 16.05, 9: 16.15, 10: 16.35, 11: 16.75 },
  L6: { 1: 17.98, 2: 18.355, 4: 18.78, 5: 19.015, 7: 20.04 }, // from the voiced segments (5 ms energy): Whisper placed the 2nd "no" and "discount" ~0.3 s late
  L7: { 1: 22.6, 2: 22.78, 3: 23.12, 8: 24.96, 10: 25.3 },
};
// Whisper wrote "135" (said "a hundred and thirty-five") as three tokens "100 / and / 35": relabel them so the caption word "135" spans all three
export const WORD_TEXT_FIX = { L3: { 3: "1", 4: "3", 5: "5" } };
