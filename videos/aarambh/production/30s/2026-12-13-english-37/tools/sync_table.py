"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a spinning cobalt-60 nucleus, a cracked standing mirror, its reflection spinning the other way + "MIRROR / BROKEN"; bell from 0.00 s, narration 0.05 s', 0.0),
 (6, 'headline fades', Q['headlineFade']),
 (7, 'MIRROR FLIP -> the spinning tops and the mirror (flip 1.88-2.22; placed S2 2.22)', T['flip'][0]),
 (8, 'pill "MIRROR RULE"; light sweeps the mirror', Q['mirrorRule']),
 (16, 'two check marks (both tops work)', Q['same']),
 (17, 'SLIDE -> her page (5.79-6.10; placed S3 6.12)', T['slide'][0]),
 (18, '"1956" written', Q['year']),
 (19, 'her name highlighted on the 1957 paper header; light sweeps her portrait', Q['name']),
 (23, 'the NBS team print lands; the colleagues highlighted', Q['colleagues']),
 (26, 'PAGE TURN -> the NBS sketch of the apparatus (9.70-10.00; placed S4 10.00)', T['turn'][0]),
 (28, 'ring on the cobalt specimen; pill "COBALT-60"', Q['cobalt']),
 (31, 'camera in; readout 300 K -> 0.003 K; cold glow', Q['cold']),
 (32, 'DIVE into the specimen -> the nuclei (12.57-13.02)', T['dive'][0]),
 (33, 'the nuclei line up (spin arrows up)', Q['align']),
 (38, 'focus on one nucleus with UP and DOWN counters', Q['focus']),
 (41, 'electrons fly out; counters click and fill', Q['emit']),
 (45, 'pill "PREDICTED: EQUAL" (bars equal)', Q['equal']),
 (48, 'counters reset (prediction kept as a dashed outline); lopsided emission starts', Q['instead']),
 (52, 'pill "OPPOSITE THE SPIN"; down arrow', Q['opposite']),
 (54, 'the glass cracks across the frame', Q['crack']),
 (55, 'SHATTER -> Ambler\'s notebook (21.48-21.95; placed S7 21.80)', T['shatter'][0]),
 (57, 'camera in; "Dec 27. 1956." highlighted', Q['date']),
 (58, '"PARITY NOT CONSERVED!" highlighted', Q['parity']),
 (61, 'SLIDE -> the lesson page (23.75-24.08; placed S8 24.10)', T['slide2'][0]),
 (62, 'TRUSTED struck through', Q['test']),
 (66, 'TESTED stamp', Q['trusts']),
 (67, 'CTA SLIDE (26.65-27.05) (placed S9 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
