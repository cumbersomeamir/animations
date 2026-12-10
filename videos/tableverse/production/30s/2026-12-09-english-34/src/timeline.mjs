// "Light the Bridge!" (counting in twos on a number line: jumps and posts. The bridge is 14 m long with a post every
// 2 m: 7 jumps of 2 m make 14 m (7 × 2 = 14), but the posts stand at 0, 2, 4, 6, 8, 10, 12 and 14 — 8 posts, always one
// more post than jumps. The fox's 4 wagons carry 2 lanterns each = 8 lanterns: one for every post. England NC Y2 "count in
// steps of 2, 3, and 5 from 0", "identify, represent and estimate numbers using different representations, including the
// number line", "recall and use multiplication and division facts for the 2 … multiplication tables"; CCSS 2.MD.B.6
// "Represent whole numbers as lengths from 0 on a number line diagram with equally spaced points corresponding to the
// numbers 0, 1, 2, …")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every count lands on
// the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): a fox at the mouth of a pitch-dark bridge, fur on end, two
// glowing eyes in the dark ahead; headline "TOO DARK!". The eyes blink and hoot — it's a sleepy owl, who flaps onto the
// first post.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: a fox at the mouth of a pitch-dark bridge, glowing eyes ahead — "TOO DARK!"; the eyes blink, hoot: an owl' },
  { id: 'S2-bridge', from: 54, to: 162, name: 'Wide: the dark bridge over the gorge — 14 m, a post every 2 m (tags 0, 2 … 14)' },
  { id: 'S3-wagons', from: 162, to: 252, name: 'The four wagons, two lanterns each; the eight lanterns hop onto the fox\'s stick' },
  { id: 'S4-plan', from: 252, to: 288, name: 'The fox at post 0: "hang one every two metres"' },
  { id: 'S5-count', from: 288, to: 432, name: 'Seven hops of 2 m: 2, 4, 6, 8, 10, 12, 14 — a lantern on each landing post' },
  { id: 'S6-done', from: 432, to: 486, name: '"Seven jumps of two. Done!" at the far end' },
  { id: 'S7-uhoh', from: 486, to: 522, name: 'Uh-oh: one lantern left on the stick' },
  { id: 'S8-dark', from: 522, to: 576, name: 'The start is still dark: post 0, the owl\'s eyes, the shivering kits' },
  { id: 'S9-posts', from: 576, to: 666, name: 'Count the posts: 1 … 8 — eight!' },
  { id: 'S10-jumps', from: 666, to: 720, name: 'Seven jumps (arcs 1–7), but eight posts; the fox zips back' },
  { id: 'S11-eighth', from: 720, to: 756, name: 'Always one more post: the eighth lantern on post 0' },
  { id: 'S12-cross', from: 756, to: 810, name: 'The whole bridge glows; the wagons cross: just right' },
  { id: 'S13-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the owl lands on the first post
  { from: 0, to: 30, z: [3.0, 2.96], f: [[300, 1035], [302, 1036]] },
  { from: 30, to: 54, z: [2.96, 1.55], f: [[302, 1036], [380, 1010]] },
  { from: 54, to: 162, z: [1.08, 1.11], f: [[540, 1000], [540, 1004]] },
  { from: 162, to: 252, z: [1.62, 1.68], f: [[357, 1030], [360, 1032]] },
  { from: 252, to: 288, z: [2.05, 2.1], f: [[320, 1010], [322, 1012]] },
  { from: 288, to: 432, z: [1.6, 1.64], f: [[420, 1030], [700, 1030]], ease: 'inOutSine' }, // follows the hops
  { from: 432, to: 486, z: [1.65, 1.7], f: [[740, 1020], [742, 1022]] },
  { from: 486, to: 522, z: [2.25, 2.3], f: [[815, 1000], [815, 1002]] },
  { from: 522, to: 576, z: [2.0, 2.06], f: [[300, 1020], [300, 1022]] },
  { from: 576, to: 666, z: [1.06, 1.08], f: [[540, 1000], [540, 1002]] },
  { from: 666, to: 720, z: [1.24, 1.28], f: [[600, 1040], [598, 1042]] }, // punch in on the arcs: 7 jumps, 8 posts
  { from: 720, to: 756, z: [2.0, 2.06], f: [[300, 1010], [300, 1012]] },
  { from: 756, to: 810, z: [1.04, 1.08], f: [[540, 1000], [540, 1004]], ease: 'outSine' }, // fx stays 540: the page clamp engages at z 1.06
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const BLINK = 17; // "Too dark to cross!": the eyes in the dark blink on "cross"…
export const HOOT1 = 20; // …and hoot: the fox jumps, fur on end
export const FRIGHT = [18, 34];
export const OWL_FLY = [26, 44]; // the owl flaps into the light and lands on post 0
export const HEADLINE_OUT = [26, 40];
export const ARROW14 = [56, 76]; // "Fourteen metres": the 14 m arrow draws along the bridge
export const TAGS = 109; // "…a post every two metres": tags 0, 2 … 14 pop (one per 3 frames)
export const BRACKET2 = 126; // "two metres": a 2 m bracket between the first two posts
export const WAG_BOUNCE = 163; // "Four wagons": the wagons bounce in turn (every 4 frames)
export const LANT_FLASH = 184; // "two lanterns each": each wagon's pair flashes (every 4 frames)
export const LOAD = 216; // "Eight lanterns!": the 8 lanterns hop onto the fox's stick (one per 3 frames)
export const POINT = 262; // "…every two metres": the fox points along the bridge
export const CROUCH = [280, 292];
export const LAND = (k) => 306 + 18 * (k - 1); // hop k (k = 1..7) lands on post k on the count word (2, 4 … 14)
export const HOP_LEN = 14;
export const HANG = (k) => LAND(k) + 3; // the lantern hops from the stick onto the post's hook
export const DONE = 477; // "Done!": the fox dusts its paws
export const UHOH = 498; // "Uh-oh!": the fox looks at its stick…
export const LEFT1 = 514; // …"one lantern left": the last lantern on the stick pulses
export const DARK = 548; // "and the start is still dark!": post 0, the owl's eyes, the kits shiver
export const HOOT2 = 570;
export const PCOUNT = (k) => 600 + 5 * k; // "Count the posts:" counters 1–8 pop over posts 0 … 14
export const EIGHT = 646; // "Eight!"
export const JCOUNT = (k) => 668 + 2 * k; // "Seven jumps": arcs 1–7 glow (k = 0..6)
export const POSTS_GLOW = 691; // "…but eight posts"
export const ZIP = [698, 716]; // the fox zips back to post 0
export const PLUS1 = 729; // "always one more post": post 0's counter gets a "+1"
export const HANG8 = 742; // the eighth lantern goes on post 0
export const CROSS = [762, 806]; // "Eight lanterns: just right!" — the wagons cross the glowing bridge
export const JUST = 789;
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = { v01: 2, v02: 56, v03: 158, v04: 248, c2: 306, c4: 324, c6: 342, c8: 360, c10: 378, c12: 396, c14: 414, v05: 438, v06: 496, v07: 590, v07b: 646, v08: 666, v09: 758, v10: 838 };
export const VO_CLIP = {};

// The headline carries "Too dark!"; captions start with the next line. A caption whose first line repeats the previous
// one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['14 m of bridge,', ''], 56, 106],
  [['14 m of bridge,', 'a post every 2 m.'], 106, 156],
  [['4 wagons, 2 lanterns each:', ''], 158, 214],
  [['4 wagons, 2 lanterns each:', '8 lanterns!'], 214, 246],
  [['Hang one every 2 m:', ''], 248, 305],
  [['Hang one every 2 m:', '2'], 305, 323],
  [['Hang one every 2 m:', '2, 4'], 323, 341],
  [['Hang one every 2 m:', '2, 4, 6'], 341, 359],
  [['Hang one every 2 m:', '2, 4, 6, 8'], 359, 377],
  [['Hang one every 2 m:', '2, 4, 6, 8, 10'], 377, 395],
  [['Hang one every 2 m:', '2, 4, 6, 8, 10, 12'], 395, 413],
  [['Hang one every 2 m:', '2, 4, 6, 8, 10, 12, 14!'], 413, 434],
  [['7 jumps of 2.', ''], 438, 476],
  [['7 jumps of 2.', 'Done!'], 476, 494],
  [['Uh-oh! 1 lantern left…', ''], 496, 545],
  [['Uh-oh! 1 lantern left…', 'and the start is still dark!'], 545, 586],
  [['Count the posts:', ''], 590, 645],
  [['Count the posts:', '8!'], 645, 662],
  [['7 jumps, but 8 posts:', ''], 666, 721],
  [['7 jumps, but 8 posts:', 'always 1 more post!'], 721, 756],
  [['8 lanterns: just right!'], 758, 808],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['crickets', 0, { dur: UHOH - 4 }], ['crickets', UHOH + 22, { dur: 812 - UHOH - 22 }]); // the night bed; it falls silent on "Uh-oh!" (with the music)
  ev.push(['hoot', HOOT1, { pitch: 1.0 }], ['boing', FRIGHT[0] + 2, { pitch: 1.5 }], ['flutter', OWL_FLY[0], { dur: 18 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  ev.push(['whoosh', ARROW14[0], {}], ['creak', 90, { pitch: 1.0 }]);
  for (let k = 0; k < 8; k++) ev.push(['tick', TAGS + 3 * k, { pitch: 0.9 + k * 0.05 }]);
  for (let k = 0; k < 4; k++) ev.push(['clack', WAG_BOUNCE + 4 * k, { pitch: 0.7 + 0.05 * k }]);
  for (let k = 0; k < 4; k++) ev.push(['glow', LANT_FLASH + 4 * k, { pitch: 1.0 + 0.06 * k }]);
  for (let k = 0; k < 8; k++) ev.push(['clink', LOAD + 3 * k, { pitch: 0.9 + 0.04 * k }]);
  ev.push(['pop', POINT, { pitch: 1.2 }]);
  for (let k = 1; k <= 7; k++) {
    ev.push(['hop', LAND(k) - 1, { pitch: 1.0 + 0.04 * k }], ['chime', LAND(k), { step: k - 1 }], ['clink', HANG(k), { pitch: 1.1 }], ['glow', HANG(k) + 1, { pitch: 1.0 + 0.05 * k }]);
  }
  ev.push(['creak', 440, { pitch: 1.2 }], ['sparkle', DONE, {}], ['blip', LEFT1, { pitch: 1.1 }]);
  ev.push(['hoot', HOOT2, { pitch: 0.95 }], ['creak', DARK + 4, { pitch: 0.85 }]);
  for (let k = 0; k < 8; k++) ev.push(['tick', PCOUNT(k), { pitch: 1.0 + 0.07 * k }]);
  ev.push(['ding', EIGHT + 1, { pitch: 1.3 }]);
  for (let k = 0; k < 7; k++) ev.push(['blip', JCOUNT(k), { pitch: 1.0 + 0.06 * k }]);
  ev.push(['zip', ZIP[0], {}], ['pop', PLUS1, { pitch: 1.3 }], ['clink', HANG8, { pitch: 1.1 }], ['glow', HANG8 + 1, { pitch: 1.5 }], ['ding', HANG8 + 4, { pitch: 1.5 }], ['sparkle', HANG8 + 6, {}]);
  ev.push(['roll', CROSS[0], { dur: CROSS[1] - CROSS[0] }], ['hoot', 772, { pitch: 1.15 }], ['sparkle', JUST, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
