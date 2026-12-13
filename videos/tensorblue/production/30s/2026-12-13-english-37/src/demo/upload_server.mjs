// Our own small upload server for the english-37 test (Node built-ins only; listens on 127.0.0.1).
// Modelled on the core of the tus resumable upload protocol 1.0.0 (https://tus.io/protocols/resumable-upload):
//   POST  /files           Upload-Length       -> 201 Created, Location
//   HEAD  /files/<id>                          -> 200, Upload-Offset (+ Cache-Control: no-store)
//   PATCH /files/<id>      Upload-Offset, body -> 204 No Content with the new Upload-Offset,
//                                                 or 409 Conflict if Upload-Offset != current offset (upload unchanged).
// Design choice for this demo (not a tus requirement): a PATCH body is stored only when it arrives WHOLE.
// If the connection dies mid-body, the partial bytes are dropped, so the server's offset only ever moves
// in confirmed chunks. (tus itself says a server SHOULD try to keep as much of the received data as possible;
// either way the client must ask the server for the offset instead of trusting its own counter.)
import http from 'node:http';
import { EventEmitter } from 'node:events';

export function startServer() {
  const uploads = new Map(); // id -> { length, offset, parts: Buffer[] }
  const events = new EventEmitter();
  const log = [];
  let nextId = 1;

  const server = http.createServer((req, res) => {
    const send = (status, headers = {}) => {
      res.writeHead(status, { 'Tus-Resumable': '1.0.0', ...headers });
      res.end();
    };
    if (req.method === 'POST' && req.url === '/files') {
      const length = Number(req.headers['upload-length']);
      const id = `u${nextId++}`;
      uploads.set(id, { length, offset: 0, parts: [] });
      log.push({ method: 'POST', status: 201, id, length });
      req.resume();
      return send(201, { Location: `/files/${id}` });
    }
    const m = /^\/files\/(u\d+)$/.exec(req.url || '');
    const up = m && uploads.get(m[1]);
    if (!up) { req.resume(); return send(404); }

    if (req.method === 'HEAD') {
      log.push({ method: 'HEAD', status: 200, offset: up.offset });
      return send(200, { 'Upload-Offset': String(up.offset), 'Upload-Length': String(up.length), 'Cache-Control': 'no-store' });
    }
    if (req.method === 'PATCH') {
      const claimed = Number(req.headers['upload-offset']);
      const declared = Number(req.headers['content-length']);
      if (claimed !== up.offset) {
        // tus: "If the offsets do not match, the Server MUST respond with the 409 Conflict status
        // without modifying the upload resource." We drain the body first so the socket stays clean.
        let drained = 0;
        req.on('data', (b) => { drained += b.length; });
        req.on('end', () => {
          log.push({ method: 'PATCH', status: 409, claimedOffset: claimed, serverOffset: up.offset, bodyBytesIgnored: drained });
          events.emit('conflict', { claimed, serverOffset: up.offset });
          send(409);
        });
        return;
      }
      const chunks = [];
      let got = 0;
      let done = false;
      req.on('data', (b) => { chunks.push(b); got += b.length; });
      req.on('end', () => {
        done = true;
        if (got !== declared) { log.push({ method: 'PATCH', status: 400, got, declared }); return send(400); }
        up.parts.push(Buffer.concat(chunks));
        up.offset += got;
        log.push({ method: 'PATCH', status: 204, from: claimed, bytes: got, newOffset: up.offset });
        events.emit('stored', { from: claimed, newOffset: up.offset });
        send(204, { 'Upload-Offset': String(up.offset) });
      });
      req.on('close', () => {
        if (done) return;
        // the connection died before the whole chunk arrived: keep nothing from this PATCH
        log.push({ method: 'PATCH', status: 'connection lost', from: claimed, bytesArrivedThenDropped: got, serverOffset: up.offset });
        events.emit('dropped', { from: claimed, arrived: got, serverOffset: up.offset });
      });
      return;
    }
    req.resume();
    send(405);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({
        port: server.address().port,
        events,
        log,
        file: (id) => Buffer.concat(uploads.get(id).parts),
        close: () => new Promise((r) => { server.closeAllConnections?.(); server.close(() => r()); }),
      });
    });
  });
}
