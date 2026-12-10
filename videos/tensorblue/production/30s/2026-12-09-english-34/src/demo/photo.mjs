// english-34: the upright test picture (our own drawing). Shared by the test and the scene renderer.
// --- the upright picture: a lighthouse; the amber lamp is the only amber thing in it ---
export function drawPhoto(ctx, W, H) {
  ctx.fillStyle = '#D8E3F5'; ctx.fillRect(0, 0, W, H);                 // sky
  ctx.fillStyle = '#3B82F6'; ctx.fillRect(0, H * 0.70, W, H * 0.30);   // sea
  ctx.fillStyle = '#0C1834';                                           // rock
  ctx.beginPath(); ctx.moveTo(W * 0.18, H); ctx.lineTo(W * 0.30, H * 0.80); ctx.lineTo(W * 0.70, H * 0.79);
  ctx.lineTo(W * 0.84, H); ctx.closePath(); ctx.fill();
  // tower (tapered), white with two blue bands
  const tx = W * 0.5, top = H * 0.27, bot = H * 0.80, wt = W * 0.10, wb = W * 0.17;
  const at = (k) => [tx - (wt + (wb - wt) * k), tx + (wt + (wb - wt) * k), top + (bot - top) * k];
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(tx - wt, top); ctx.lineTo(tx + wt, top); ctx.lineTo(tx + wb, bot); ctx.lineTo(tx - wb, bot); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0A6CFF';
  for (const [a, b] of [[0.28, 0.42], [0.62, 0.76]]) {
    const [l0, r0, y0] = at(a), [l1, r1, y1] = at(b);
    ctx.beginPath(); ctx.moveTo(l0, y0); ctx.lineTo(r0, y0); ctx.lineTo(r1, y1); ctx.lineTo(l1, y1); ctx.closePath(); ctx.fill();
  }
  // lantern room + amber lamp + roof
  ctx.fillStyle = '#0C1834'; ctx.fillRect(tx - wt * 1.25, top - H * 0.012, wt * 2.5, H * 0.02);
  ctx.fillStyle = '#FFB900'; ctx.fillRect(tx - wt * 0.8, top - H * 0.085, wt * 1.6, H * 0.072);
  ctx.fillStyle = '#0C1834';
  ctx.beginPath(); ctx.moveTo(tx - wt * 1.15, top - H * 0.085); ctx.lineTo(tx, top - H * 0.15); ctx.lineTo(tx + wt * 1.15, top - H * 0.085); ctx.closePath(); ctx.fill();
}

