// Tensorblue english-31: three ORIGINAL procedural "photos" (our own drawing code, seeded, deterministic).
// They stand in for a user's photos so the BlurHash test and the video need no third-party images.
//   lake  - sunset over a mountain lake with a cabin (the hero photo)
//   city  - a night skyline over a river
//   beach - a sunny beach with a red umbrella
// usage: import { makePhoto, PHOTO_W, PHOTO_H } from './photos.mjs'
import { createCanvas } from '@napi-rs/canvas';

export const PHOTO_W = 1080, PHOTO_H = 1350;   // 4:5, a common feed photo shape

function rng(seed) {   // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const grad = (g, stops) => { stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };

function ridge(ctx, r, { y, amp, rough = 0.55, color, haze, peakAt = null }) {
  // fractal midpoint displacement: a natural ridge line; filled with a vertical haze gradient
  const N = 256, h = new Float64Array(N + 1);
  h[0] = (r() - 0.5) * amp * 0.6; h[N] = (r() - 0.5) * amp * 0.6;
  for (let step = N, a = amp; step > 1; step /= 2, a *= rough) {
    for (let i = step / 2; i < N; i += step) h[i] = (h[i - step / 2] + h[i + step / 2]) / 2 + (r() - 0.5) * a;
  }
  if (peakAt !== null) for (let i = 0; i <= N; i++) { const d = (i / N - peakAt) / 0.22; h[i] += amp * 1.1 * Math.exp(-d * d); }
  let top = Infinity; for (let i = 0; i <= N; i++) top = Math.min(top, y - h[i]);
  const g = ctx.createLinearGradient(0, top, 0, y + 60); g.addColorStop(0, color); g.addColorStop(1, haze || color);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, PHOTO_H);
  for (let i = 0; i <= N; i++) ctx.lineTo((i / N) * PHOTO_W, y - h[i]);
  ctx.lineTo(PHOTO_W, PHOTO_H); ctx.closePath(); ctx.fill();
}
function pine(ctx, x, base, h, color) {
  ctx.fillStyle = color; ctx.beginPath();
  const tiers = 5;
  for (let k = 0; k < tiers; k++) {
    const y0 = base - h * (k / tiers) * 0.95, w = h * 0.36 * (1 - k / tiers);
    ctx.moveTo(x - w, y0); ctx.lineTo(x, y0 - h * 0.34); ctx.lineTo(x + w, y0);
  }
  ctx.closePath(); ctx.fill(); ctx.fillRect(x - h * 0.025, base - h * 0.06, h * 0.05, h * 0.08);
}
function grain(ctx, r, k) {
  const im = ctx.getImageData(0, 0, PHOTO_W, PHOTO_H), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * k; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  ctx.putImageData(im, 0, 0);
}

function lake(ctx) {
  const r = rng(31001), HZ = 760;
  ctx.fillStyle = grad(ctx.createLinearGradient(0, 0, 0, HZ), [[0, '#17204F'], [0.38, '#5B2E78'], [0.68, '#C9507A'], [0.88, '#F59A4A'], [1, '#FFD27A']]);
  ctx.fillRect(0, 0, PHOTO_W, HZ);
  ctx.fillStyle = grad(ctx.createRadialGradient(700, 640, 10, 700, 640, 420), [[0, 'rgba(255,240,190,0.95)'], [0.12, 'rgba(255,214,130,0.7)'], [1, 'rgba(255,150,90,0)']]);
  ctx.fillRect(0, 0, PHOTO_W, HZ);
  ctx.fillStyle = '#FFF4D6'; ctx.beginPath(); ctx.arc(700, 640, 46, 0, Math.PI * 2); ctx.fill();
  for (let k = 0; k < 7; k++) {   // thin cloud streaks
    const y = 150 + k * 62 + r() * 30, x = r() * 700 - 100, w = 260 + r() * 420;
    ctx.fillStyle = `rgba(255,${150 + r() * 70 | 0},${150 + r() * 60 | 0},${0.12 + r() * 0.18})`;
    ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 7 + r() * 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  ridge(ctx, r, { y: 640, amp: 190, color: '#8A5A92', haze: '#D9788A', peakAt: 0.3 });
  ridge(ctx, r, { y: 705, amp: 120, color: '#57396F', haze: '#A9587E', peakAt: 0.78 });
  ridge(ctx, r, { y: 750, amp: 60, color: '#2A2350', haze: '#4A2D5E' });
  // lake: mirrored sky, darker, with ripples
  ctx.fillStyle = grad(ctx.createLinearGradient(0, HZ, 0, PHOTO_H), [[0, '#E9874E'], [0.18, '#9C4570'], [0.55, '#3A2660'], [1, '#121637']]);
  ctx.fillRect(0, HZ, PHOTO_W, PHOTO_H - HZ);
  for (let k = 0; k < 140; k++) {   // sun glitter column
    const y = HZ + 6 + Math.pow(r(), 1.4) * 560, w = 20 + r() * (90 + (y - HZ) * 0.35);
    ctx.fillStyle = `rgba(255,${200 + r() * 50 | 0},${120 + r() * 60 | 0},${0.25 + r() * 0.5})`;
    ctx.fillRect(700 - w / 2 + (r() - 0.5) * 60, y, w, 2 + r() * 3);
  }
  for (let k = 0; k < 260; k++) {   // ripples
    const y = HZ + 4 + r() * (PHOTO_H - HZ), w = 30 + r() * 200;
    ctx.fillStyle = `rgba(${r() < 0.5 ? '255,190,150' : '20,20,60'},${0.08 + r() * 0.14})`;
    ctx.fillRect(r() * PHOTO_W, y, w, 1.5 + r() * 2);
  }
  // left shore with pines, right shore with a cabin
  ctx.fillStyle = '#0E0F26'; ctx.beginPath(); ctx.moveTo(0, 700); ctx.quadraticCurveTo(260, 760, 380, 800); ctx.lineTo(0, 830); ctx.closePath(); ctx.fill();
  for (let k = 0; k < 16; k++) pine(ctx, 10 + k * 23 + r() * 10, 790 - k * 2.5 + r() * 8, 120 + r() * 110 - k * 4, '#0B0C20');
  ctx.fillStyle = '#100F28'; ctx.beginPath(); ctx.moveTo(PHOTO_W, 720); ctx.quadraticCurveTo(900, 770, 820, 800); ctx.lineTo(PHOTO_W, 812); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A1530'; ctx.fillRect(900, 736, 92, 52);
  ctx.beginPath(); ctx.moveTo(890, 740); ctx.lineTo(946, 700); ctx.lineTo(1002, 740); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFC86A'; ctx.fillRect(918, 752, 18, 16); ctx.fillRect(956, 752, 18, 16);
  ctx.fillStyle = 'rgba(255,200,106,0.35)'; ctx.fillRect(918, 800, 18, 40); ctx.fillRect(956, 806, 18, 34);
  for (let k = 0; k < 6; k++) pine(ctx, 1010 + k * 14, 790, 90 + r() * 60, '#0B0C20');
  grain(ctx, r, 14);
}

function city(ctx) {
  const r = rng(31002), HZ = 900;
  ctx.fillStyle = grad(ctx.createLinearGradient(0, 0, 0, HZ), [[0, '#050A24'], [0.55, '#14205A'], [0.85, '#3B2C78'], [1, '#7A3C7E']]);
  ctx.fillRect(0, 0, PHOTO_W, HZ);
  for (let k = 0; k < 160; k++) { ctx.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; ctx.fillRect(r() * PHOTO_W, r() * 520, 2, 2); }
  ctx.fillStyle = grad(ctx.createRadialGradient(250, 230, 10, 250, 230, 200), [[0, 'rgba(230,240,255,0.5)'], [1, 'rgba(230,240,255,0)']]); ctx.fillRect(0, 0, 600, 500);
  ctx.fillStyle = '#EEF3FF'; ctx.beginPath(); ctx.arc(250, 230, 52, 0, Math.PI * 2); ctx.fill();
  let x = -10;
  const blds = [];
  while (x < PHOTO_W) { const w = 70 + r() * 110, h = 200 + r() * 460; blds.push([x, w, h]); x += w + 4 + r() * 8; }
  blds.forEach(([bx, w, h], i) => {
    const top = HZ - h;
    ctx.fillStyle = i % 3 === 0 ? '#0B1030' : i % 3 === 1 ? '#101640' : '#0D1236'; ctx.fillRect(bx, top, w, h);
    if (r() < 0.3) { ctx.fillRect(bx + w * 0.45, top - 40, 5, 40); ctx.fillStyle = '#FF4B4B'; ctx.fillRect(bx + w * 0.45 - 2, top - 44, 9, 6); }
    for (let wy = top + 14; wy < HZ - 16; wy += 20) for (let wx = bx + 8; wx < bx + w - 12; wx += 16) {
      if (r() < 0.45) { ctx.fillStyle = r() < 0.75 ? `rgba(255,${190 + r() * 50 | 0},${90 + r() * 60 | 0},0.9)` : 'rgba(170,210,255,0.85)'; ctx.fillRect(wx, wy, 8, 11); }
    }
  });
  ctx.fillStyle = grad(ctx.createLinearGradient(0, HZ, 0, PHOTO_H), [[0, '#1B1C52'], [1, '#04071A']]); ctx.fillRect(0, HZ, PHOTO_W, PHOTO_H - HZ);
  for (let k = 0; k < 700; k++) {   // window reflections
    const b = blds[(r() * blds.length) | 0], y = HZ + 8 + Math.pow(r(), 1.3) * 420;
    ctx.fillStyle = `rgba(255,${180 + r() * 60 | 0},${100 + r() * 60 | 0},${0.1 + r() * 0.4})`;
    ctx.fillRect(b[0] + r() * b[1], y, 6 + r() * 30, 2 + r() * 2);
  }
  ctx.fillStyle = '#05081C'; ctx.fillRect(0, HZ - 6, PHOTO_W, 10);
  grain(ctx, r, 12);
}

function beach(ctx) {
  const r = rng(31003), HZ = 600;
  ctx.fillStyle = grad(ctx.createLinearGradient(0, 0, 0, HZ), [[0, '#2C7FD6'], [0.6, '#6FB6EE'], [1, '#CDE9FA']]); ctx.fillRect(0, 0, PHOTO_W, HZ);
  for (let c = 0; c < 5; c++) {   // clouds
    const cx = r() * PHOTO_W, cy = 120 + r() * 300;
    for (let k = 0; k < 9; k++) { ctx.fillStyle = `rgba(255,255,255,${0.55 + r() * 0.35})`; ctx.beginPath(); ctx.ellipse(cx + (r() - 0.5) * 220, cy + (r() - 0.5) * 50, 50 + r() * 70, 26 + r() * 30, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.fillStyle = grad(ctx.createLinearGradient(0, HZ, 0, 900), [[0, '#0E6FA8'], [0.5, '#18A7B5'], [1, '#5FD8C8']]); ctx.fillRect(0, HZ, PHOTO_W, 300);
  for (let k = 0; k < 220; k++) { ctx.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.4})`; ctx.fillRect(r() * PHOTO_W, HZ + 6 + r() * 290, 20 + r() * 80, 2); }
  ctx.fillStyle = '#F4E2B8'; ctx.beginPath(); ctx.moveTo(0, 880); for (let i = 0; i <= 20; i++) ctx.lineTo(i * 54, 880 + Math.sin(i * 0.8) * 14); ctx.lineTo(PHOTO_W, PHOTO_H); ctx.lineTo(0, PHOTO_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(i * 54, 878 + Math.sin(i * 0.8) * 14); ctx.stroke();
  ctx.fillStyle = grad(ctx.createLinearGradient(0, 880, 0, PHOTO_H), [[0, 'rgba(230,200,150,0)'], [1, 'rgba(200,160,110,0.6)']]); ctx.fillRect(0, 880, PHOTO_W, PHOTO_H - 880);
  for (let k = 0; k < 2500; k++) { ctx.fillStyle = `rgba(150,110,70,${r() * 0.25})`; ctx.fillRect(r() * PHOTO_W, 890 + r() * 460, 2, 2); }
  // umbrella and towel
  ctx.fillStyle = '#E8E0D0'; ctx.save(); ctx.translate(640, 1130); ctx.rotate(0.12); ctx.fillRect(-3, -330, 9, 330); ctx.restore();
  ctx.save(); ctx.translate(600, 820); ctx.rotate(0.12);
  for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? '#FFFFFF' : '#E5383B'; ctx.beginPath(); ctx.moveTo(0, -10); const a0 = Math.PI + k * Math.PI / 8, a1 = a0 + Math.PI / 8; ctx.arc(0, 60, 250, a0, a1); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(80,60,40,0.25)'; ctx.beginPath(); ctx.ellipse(640, 1150, 260, 50, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(420, 1180); ctx.rotate(-0.08);
  for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#FFD23F' : '#2EC4B6'; ctx.fillRect(k * 40, 0, 40, 120); }
  ctx.restore();
  grain(ctx, r, 10);
}

export const PHOTOS = { lake, city, beach };
export function makePhoto(name) {
  const cv = createCanvas(PHOTO_W, PHOTO_H), ctx = cv.getContext('2d');
  PHOTOS[name](ctx);
  return cv;
}
