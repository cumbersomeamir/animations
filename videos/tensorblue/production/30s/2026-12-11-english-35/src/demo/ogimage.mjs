// english-35: the shared note's preview picture (our own drawing, site palette only, no text — Apple's TN3156
// advises against text in preview images). Used by the test server (og:image) and by the scene renderer.
export function drawOgImage(ctx, W, H) {
  ctx.fillStyle = '#D8E3F5'; ctx.fillRect(0, 0, W, H);                              // sky
  ctx.fillStyle = '#FFB900';                                                        // sun
  ctx.beginPath(); ctx.arc(W * 0.70, H * 0.42, H * 0.15, 0, Math.PI * 2); ctx.fill();
  const hill = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (const [x, y] of pts) ctx.lineTo(W * x, H * y); ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); };
  hill([[0, 0.62], [0.22, 0.40], [0.42, 0.60], [0.62, 0.36], [0.86, 0.58], [1, 0.50]], '#3B82F6');   // far hills
  hill([[0, 0.80], [0.30, 0.66], [0.55, 0.78], [0.80, 0.64], [1, 0.74]], '#0C1834');                 // near hills
  // the tent: white, with a navy door
  const tx = W * 0.36, ty = H * 0.71, tw = W * 0.13, th = H * 0.21;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(tx - tw / 2, ty + th * 0.35); ctx.lineTo(tx, ty - th * 0.65); ctx.lineTo(tx + tw / 2, ty + th * 0.35); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0A6CFF';
  ctx.beginPath(); ctx.moveTo(tx - tw * 0.13, ty + th * 0.35); ctx.lineTo(tx, ty - th * 0.12); ctx.lineTo(tx + tw * 0.13, ty + th * 0.35); ctx.closePath(); ctx.fill();
}
