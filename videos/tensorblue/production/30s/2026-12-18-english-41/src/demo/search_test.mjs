// The test behind every block, tag and results card in the video. Runs the three clients against our local server
// and asserts what the narration says. Writes demo/out/search-test.json (event order only, so reruns are identical).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN, CATALOG, startServer, runClient } from './search.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let fails = 0;
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${JSON.stringify(got)}${ok ? '' : ' (want ' + JSON.stringify(want) + ')'}`); };
const evs = (log) => log.map((e) => `${e.ev}#${e.id}`);

const out = { node: process.version, plan: PLAN, catalog: CATALOG, runs: {} };
for (const strategy of ['naive', 'ids', 'abort']) {
  const srv = await startServer();
  const r = await runClient(strategy, srv.port);
  await new Promise((res) => setTimeout(res, 1000));                     // let the server finish its own timers
  srv.server.close();
  out.runs[strategy] = { client: r.log, screen: r.screen, server: srv.log };
}
const N = out.runs.naive, I = out.runs.ids, A = out.runs.abort;
// naive: the newer answer (#2) arrives first; the old one (#1) lands last and replaces it
check('naive: client events', evs(N.client), ['send#1', 'send#2', 'arrive#2', 'show#2', 'arrive#1', 'show#1']);
check('naive: screen (typed / showing)', [N.screen.field, N.screen.resultsFor, N.screen.correct], ['javascript', 'java', false]);
// ids: #1 still arrives, but its id is not the latest (2), so it is ignored
check('ids: client events', evs(I.client), ['send#1', 'send#2', 'arrive#2', 'show#2', 'arrive#1', 'ignore#1']);
check('ids: ignored answer and latest id', [I.client.find((e) => e.ev === 'ignore').latest], [2]);
check('ids: screen (typed / showing)', [I.screen.field, I.screen.resultsFor, I.screen.correct], ['javascript', 'javascript', true]);
// abort: starting #2 aborts #1; its fetch rejects with AbortError and nothing from #1 is shown
check('abort: client events', evs(A.client), ['send#1', 'abort#1', 'send#2', 'rejected#1', 'arrive#2', 'show#2']);
check('abort: #1 rejected with', A.client.find((e) => e.ev === 'rejected').error, 'AbortError');
check('abort: screen (typed / showing)', [A.screen.field, A.screen.resultsFor, A.screen.correct], ['javascript', 'javascript', true]);
check('abort: the server saw #1 go away and never answered it', [A.server.some((e) => e.ev === 'server-saw-cancel' && e.id === 1), A.server.some((e) => e.ev === 'server-answered' && e.id === 1)], [true, false]);
check('same requests sent in every run', [N, I, A].map((r) => r.client.filter((e) => e.ev === 'send').map((e) => e.q)), [['java', 'javascript'], ['java', 'javascript'], ['java', 'javascript']]);

fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'out/search-test.json'), JSON.stringify(out, null, 1) + '\n');
console.log(fails ? `${fails} CHECK(S) FAILED` : 'ALL CHECKS PASSED');
process.exit(fails ? 1 : 0);
