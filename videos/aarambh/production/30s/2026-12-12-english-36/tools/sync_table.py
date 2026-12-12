"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a lit ballpoint tip writing on paper + his portrait + "WHY A / BALL?"; bell from 0.00 s, narration 0.05 s', 0.0),
 (4, 'the ball writes on (looping line)', Q['write']),
 (7, 'the ball glows ("tiny ball")', Q['tinyBall']),
 (8, 'headline fades', Q['headlineFade']),
 (9, 'PUSH -> his GB 498,997 clipping, "Journalist," highlighted (push 2.38-2.70; placed S2 2.70)', Q['journalist']),
 (14, 'camera onto the newspaper page', Q['newspaper']),
 (16, 'finger swipe starts; pill "DRIES FAST"', Q['dry']),
 (18, 'swipe passes: newsprint crisp, wet pen ink smeared', Q['smudge']),
 (20, 'SLIDE -> the nib (7.47-7.78); the ink drop falls and lands (placed S3 7.80)', Q['drop']),
 (23, 'pill "TOO THICK"', Q['thick']),
 (26, 'the drop strains at the slit and stops', Q['flow']),
 (31, 'PAGE TURN -> his GB 498,997 (10.30-10.60; placed S4 10.60)', T['turn'][0]),
 (32, 'camera onto "Application Date: June 15, 1938." (highlighted)', Q['date']),
 (34, 'camera down and in to his Fig. 2 ball; ring', Q['ball']),
 (39, 'the ball turns gold, spin arrows', Q['turn']),
 (42, 'DIVE into the ball -> the cut-away (14.80-15.25; placed S5 15.15)', T['dive'][0]),
 (43, 'the ball rolls; paper moves; ink line laid', Q['roll']),
 (46, 'ink in the channel highlighted', Q['thickInk']),
 (50, 'glow where ink meets paper', Q['onto']),
 (53, 'camera pulls back; paper lifts; air dots kept out; seal ring', Q['seal']),
 (59, '"will not become dry" highlighted (his 1938 text)', Q['dryOut']),
 (62, 'SLIDE -> his 1945 Birome ad (21.95-22.28; placed S7 22.30)', Q['lesson']),
 (66, '"Seca en el acto" highlighted; pill "dries on the spot"', Q['material']),
 (69, 'ring on the pen tip; stamp "REDESIGN / THE TOOL"', Q['redesign']),
 (72, 'CTA SLIDE (26.65-27.05) (placed S8 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
