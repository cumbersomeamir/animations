// Our own search-as-you-type demo, Node built-ins only (node:http, global fetch, AbortController).
// A local HTTP server answers /search?q=…&id=… after a delay that WE set per query (the delays are part of the demo,
// not a measurement). A client types "java", then "javascript" 300 ms later, and sends one request for each.
// Three ways to handle the answers:
//   naive  — show every answer as it arrives (the last one to arrive wins)
//   ids    — number each request; show an answer only if its id is the latest one sent
//   abort  — cancel the previous request with AbortController when a new one starts
// The event log records the ORDER of what happened (not times), so the result file is deterministic.
// Educational demo only.
import http from 'node:http';

export const CATALOG = {
  java: ['Java tutorial', 'Java classes', 'Java streams'],
  javascript: ['JavaScript tutorial', 'JavaScript arrays', 'JavaScript promises'],
};
export const PLAN = {
  typed: [{ at: 0, q: 'java' }, { at: 300, q: 'javascript' }],          // ms after the first keystroke pause
  delayMs: { java: 900, javascript: 200 },                               // the server's answer delay per query (our setting)
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function startServer(plan = PLAN) {
  const log = [];
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    const q = u.searchParams.get('q'), id = Number(u.searchParams.get('id'));
    log.push({ ev: 'server-got', id, q });
    let closed = false;
    res.on('close', () => { if (!res.writableEnded) { closed = true; log.push({ ev: 'server-saw-cancel', id, q }); } });
    setTimeout(() => {
      if (closed) return;                                                  // the client went away: nothing to send
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ id, q, results: CATALOG[q] }));
      log.push({ ev: 'server-answered', id, q });
    }, plan.delayMs[q]);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, log, port: server.address().port })));
}

export async function runClient(strategy, port, plan = PLAN) {
  const log = [];
  const screen = { field: '', resultsFor: null, results: [] };
  let latestId = 0, controller = null;
  const pending = [];
  const search = (q) => {
    const id = ++latestId;
    screen.field = q;
    let signal;
    if (strategy === 'abort') {
      if (controller) { controller.abort(); log.push({ ev: 'abort', id: id - 1 }); }
      controller = new AbortController(); signal = controller.signal;
    }
    log.push({ ev: 'send', id, q });
    const p = fetch(`http://127.0.0.1:${port}/search?q=${encodeURIComponent(q)}&id=${id}`, { signal })
      .then((r) => r.json())
      .then((data) => {
        log.push({ ev: 'arrive', id: data.id, q: data.q });
        if (strategy === 'ids' && data.id !== latestId) { log.push({ ev: 'ignore', id: data.id, q: data.q, latest: latestId }); return; }
        screen.resultsFor = data.q; screen.results = data.results;
        log.push({ ev: 'show', id: data.id, q: data.q });
      })
      .catch((e) => { log.push({ ev: 'rejected', id, q, error: e.name }); });
    pending.push(p);
  };
  const t0 = Date.now();
  for (const k of plan.typed) { await sleep(Math.max(0, k.at - (Date.now() - t0))); search(k.q); }
  await Promise.all(pending);
  return { log, screen: { ...screen, correct: screen.resultsFor === screen.field } };
}
