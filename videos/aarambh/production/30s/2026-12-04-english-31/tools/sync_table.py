"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a cane stalk whose cut face glows, gold chromosomes in it, her portrait + "THE SECRET / IN CANE"; shimmer from 0.00 s, narration 0.05 s', 0.0),
 (2, 'the glowing face opens into a cell', Q['openCell']),
 (2, 'the counter starts (0 -> 80 chromosomes)', Q['countHook'][0]),
 (7, 'the counter reaches 80', Q['countHook'][1]),
 (8, 'HARD CUT (flash) to sugarcane and maize side by side', T['cut']),
 (10, 'the cross sign lights up', Q['cross']),
 (12, '"?"', Q['qmark']),
 (13, 'PUSH -> the 1938 page: her portrait and signature', T['push'][0]),
 (14, 'stamp "1938 / COIMBATORE"', Q['st38']),
 (15, 'maize pollen drifts onto the cane flower', Q['pollen'][0]),
 (17, 'one seedling sprouts in the pot ("1 seedling")', Q['seed']),
 (20, 'DIVE into the seedling -> its cell', T['dive'][0]),
 (22, '40 cane chromosomes appear (green); "40"', Q['g40']),
 (25, '10 maize chromosomes appear (gold); "+ 10"', Q['g10']),
 (29, 'two extras appear (coral); "+ 2"', Q['g2']),
 (30, '"= 52"', Q['sum']),
 (31, 'PAGE TURN -> both parents', T['turn'][0]),
 (33, 'cane 80 -> half: 40', Q['parent1']),
 (34, 'maize 20 + 2 -> half: 10 + 2', Q['parent2']),
 (37, 'stamp "TRUE HYBRID"', Q['hybrid']),
 (39, 'PUSH -> a dividing cell ("their 1972 study")', T['push2'][0]),
 (45, 'the lagging chromosome turns coral; "UNEVEN DIVISION"', Q['uneven']),
 (48, '"likely"', Q['likely']),
 (49, 'a down arrow on the short, many-shooted hybrid: "held back"', Q['held']),
 (53, 'SLIDE -> the lesson page (placed S7)', T['slide'][0]),
 (57, '"outside" under the cane plant', Q['outside']),
 (58, 'the lens shows the chromosomes: "inside"', Q['inside']),
 (60, 'card "count what\'s inside"', Q['card']),
 (61, 'CTA SLIDE (26.70-27.10) (placed S8 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
