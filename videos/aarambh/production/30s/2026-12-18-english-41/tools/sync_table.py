"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a glass of clear water (illustration) + "SEWAGE IN / CLEAR WATER?"; glassy tone + bell from 0.00 s, narration 0.05 s', 0.0),
 (8, 'the lens moves onto the glass', Q['measure']),
 (10, 'salt specks appear in the water (illustration; dissolved salt is invisible)', Q['salt']),
 (11, 'RIPPLE -> her portrait (a drop falls; 3.18-3.56; placed S2 3.58)', T['ripple'][0]),
 (12, 'pill "1887"', Q['year']),
 (13, 'light sweep across her 1912 portrait', Q['name']),
 (16, 'pill changes to "MASSACHUSETTS"', Q['mass']),
 (21, 'SLIDE -> the water laboratory, 1912 plate (7.92-8.28; placed S3 8.30)', T['slide'][0]),
 (27, 'ring on the tagged sample jugs; counter starts', Q['over']),
 (30, 'counter reaches "20,000+ SAMPLES"', Q['samples'] + 0.15),
 (31, 'TIDE -> sea-salt diagram (11.21-11.61; placed S4 11.63); wind arrows inland', T['tide'][0]),
 (35, 'bar under the panel: salt fading away from the coast', Q['fading']),
 (40, 'UNFOLD -> the 1890 Normal Chlorine map (14.54-14.94; placed S5 14.96)', T['unfold'][0]),
 (41, '"NORMAL CHLORINE." title highlighted', Q['mapped']),
 (43, 'zoom to the coast; 2.16 (Nantucket) and 2.39 highlighted, ring on 2.16', Q['natural']),
 (45, 'pan west to .10, highlighted and ringed', Q['line']),
 (48, 'DIVE -> the gauge (17.53-17.93; placed S6 17.93); level at NORMAL', T['dive'][0]),
 (49, 'level rises past NORMAL', Q['saltier']),
 (51, 'the excess turns red', Q['normal']),
 (52, 'stamp "SEWAGE"', Q['sewer']),
 (55, 'PAGE TURN -> the 1890 sample-places map (20.50-20.90; placed S7 20.90)', T['turn'][0]),
 (59, 'stamp "FIRST IN / THE NATION"', Q['first']),
 (63, 'PAGE DROP -> the lesson page (23.30-23.70; placed S8 23.70); her portrait, a row of drops on a NORMAL line', T['drop'][0]),
 (68, 'one drop rises and turns red', Q['problems']),
 (69, 'gold ring on that drop', Q['standout']),
 (71, 'CTA SLIDE (26.65-27.05; placed S9 27.05)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
