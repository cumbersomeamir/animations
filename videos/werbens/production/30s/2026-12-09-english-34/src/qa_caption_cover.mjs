// english-34: check that the caption groups (timeline.js CAPTIONS) cover every script word of every line, in order, with no gap or
// overlap (render 2 was stopped because two groups ended one word short). Exit 1 on any problem. Run: node src/qa_caption_cover.mjs
import { NARRATION } from "./narration.js";
import { CAPTIONS } from "./timeline.js";
let bad = 0;
for (const l of NARRATION) {
  const n = l.text.trim().split(/\s+/).length, gs = CAPTIONS.filter((c) => c.line === l.id);
  let at = 0; for (const g of gs) { if (g.from !== at || g.to <= g.from || (g.br !== undefined && (g.br <= g.from || g.br >= g.to))) bad++; at = g.to; }
  const ok = at === n && gs.length > 0; if (!ok) bad++;
  console.log(`${l.id} words ${n} groups ${gs.map((g) => `${g.from}-${g.to}`).join(",")} ${ok ? "OK" : "INCOMPLETE"}`);
}
console.log(bad ? `caption coverage: ${bad} problem(s)` : "caption coverage: all words covered");
process.exit(bad ? 1 : 0);
