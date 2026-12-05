"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate B): one giant archival coprolite (Buckland Pl. XXIX fig. 1) with a glowing crack + "WHAT\'S / INSIDE?"; glow from 0.00 s, narration 0.05 s', 0.0),
 (0, 'her portrait (NHM painting) pops in', Q['portrait']),
 (6, 'the stone sinks into the 1824 skeleton\'s rib cage; ring', Q['into'][0]),
 (9, 'HARD CUT (flash) to Buckland\'s first paragraph; "collectors of fossils at Lyme Regis" highlighted', T['cut']),
 (11, 'stamp "LYME REGIS"', Q['lymeStamp']),
 (14, '"Bezoar stones" highlighted; light over the plate of stones', Q['bezoar']),
 (17, 'PUSH -> the 1824 skeleton print; her words as Buckland printed them ("Miss Anning informs me")', T['push'][0]),
 (22, 'a stone appears inside the ribs; "within the ribs or near the pelvis" highlighted; leader line', Q['belly']),
 (24, '"of almost every perfect skeleton" highlighted', Q['every']),
 (28, 'DIVE into the stone in the belly', T['dive'][0]),
 (28, 'the stone cracks', Q['crack']),
 (29, 'the halves part; Buckland\'s cut section appears', Q['split'][0]),
 (32, 'rings on the fish-scale sections; "fish scales"', Q['fish']),
 (35, '"bones"', Q['bones']),
 (36, 'PUSH -> the largest coprolite with ichthyosaur vertebrae (Pl. XXIX figs 4-5)', T['push2'][0]),
 (39, 'rings on the vertebrae; "ichthyosaur backbone"', Q['vert']),
 (41, 'a smaller ichthyosaur (the restoration, small) with a leader line', Q['small']),
 (42, 'PAGE TURN -> clippings of Buckland\'s 1829 paper (turn ends 16.80)', T['turn'][0]),
 (44, '"[Read Feb. 6th, 1829.]" highlighted; stamp "1829"', Q['y1829']),
 (45, '"W. BUCKLAND" highlighted', Q['buckland']),
 (49, '"Coprolites" highlighted; pill "COPROLITES"', Q['coprolites']),
 (51, '"Fossil Faeces" highlighted; "= fossil dung"', Q['dung']),
 (53, '"the skill and industry of Miss Mary Anning" clipping + her portrait', Q['credit']),
 (56, 'SLIDE -> the lesson page (placed S7)', T['slide'][0]),
 (57, 'ring on the stone in the belly; "in the belly"', Q['where']),
 (64, 'arrow to the stone: "fossil dung"', Q['what']),
 (66, 'card "check where it lies"', Q['card']),
 (67, 'CTA SLIDE (26.70-27.10) (placed S8 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
