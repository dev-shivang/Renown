/**
 * Generated "footage": procedural canvas loops that stand in for video until
 * real media is supplied. Each industry maps to one of five looks, recoloured
 * with its own palette, and each project gets a different seed.
 */
import type { RGB, SceneId, SceneRef } from '@/types/content';

type Ctx = CanvasRenderingContext2D;

const rgba = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const TAU = Math.PI * 2;

interface Rand {
  x: number;
  y: number;
  k: number;
  bub: { x: number; s: number; sp: number; o: number }[];
  tr: { l: number; sp: number; o: number; red: boolean; w: number }[];
  hill: number[];
  dots: { x: number; y: number; p: number }[];
}

const randCache = new Map<number, Rand>();

/** Deterministic per-seed layout, so server and client agree and loops repeat. */
function rand(seed: number): Rand {
  const hit = randCache.get(seed);
  if (hit) return hit;
  let s = (seed * 9301 + 49297) % 2147483647 || 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const d: Rand = {
    x: r(),
    y: r(),
    k: r(),
    bub: Array.from({ length: 18 }, () => ({ x: r(), s: 0.3 + r() * 0.9, sp: 0.4 + r() * 0.8, o: r() })),
    tr: Array.from({ length: 24 }, () => ({ l: r() * 2 - 1, sp: 0.3 + r() * 0.5, o: r(), red: r() < 0.5, w: 0.6 + r() })),
    hill: Array.from({ length: 9 }, () => r()),
    dots: Array.from({ length: 44 }, () => ({ x: r(), y: r(), p: r() * 6 })),
  };
  randCache.set(seed, d);
  return d;
}

function roundRect(x: Ctx, X: number, Y: number, w: number, h: number, r: number) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}

type Painter = (x: Ctx, W: number, H: number, t: number, p: SceneRef['palette'], R: Rand, m: number) => void;

const painters: Record<SceneId, Painter> = {
  skincare(x, W, H, t, c, R, m) {
    let g = x.createLinearGradient(0, 0, W * 0.45, H);
    g.addColorStop(0, rgba(c.a));
    g.addColorStop(0.6, rgba(c.b));
    g.addColorStop(1, rgba(c.c));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const sx = (((t * 0.07 + R.k) % 1) * 1.8 - 0.4) * W;
    g = x.createLinearGradient(sx - W * 0.3, 0, sx + W * 0.3, H * 0.4);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,248,240,.24)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    for (const b of R.bub) {
      const r = m * 0.013 * b.s + 1;
      const y = H * 1.1 - ((t * b.sp * 0.08 + b.o) % 1) * H * 1.25;
      const xx = W * b.x + Math.sin(t * 0.8 + b.o * 9) * m * 0.012;
      x.beginPath();
      x.arc(xx, y, r, 0, TAU);
      x.strokeStyle = 'rgba(255,255,255,.45)';
      x.lineWidth = Math.max(1, r * 0.18);
      x.stroke();
    }
    const cx = W * (0.36 + R.x * 0.28);
    const cy = H * (0.5 + Math.sin(t * 0.7) * 0.025);
    const r = m * (0.2 + R.y * 0.07);
    x.fillStyle = rgba(c.c, 0.3);
    x.beginPath();
    x.ellipse(cx + r * 0.25, cy + r * 1.08, r * 0.9, r * 0.15, 0, 0, TAU);
    x.fill();
    g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.02, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(0.18, rgba(c.a, 0.8));
    g.addColorStop(0.7, rgba(c.b, 0.45));
    g.addColorStop(1, rgba(c.a, 0.9));
    x.fillStyle = g;
    x.beginPath();
    x.arc(cx, cy, r, 0, TAU);
    x.fill();
    x.strokeStyle = 'rgba(255,255,255,.55)';
    x.lineWidth = Math.max(1, m * 0.004);
    x.beginPath();
    x.arc(cx, cy, r * 0.93, Math.PI * 0.15, Math.PI * 0.65);
    x.stroke();
  },

  fragrance(x, W, H, t, c, R, m) {
    let g = x.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
    g.addColorStop(0, rgba(c.b));
    g.addColorStop(1, rgba(c.c));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const sx = W * (0.5 + Math.sin(t * 0.18 + i * 1.7) * 0.32);
      const sy = H * (0.35 + Math.cos(t * 0.13 + i * 2.1) * 0.28);
      const r = Math.max(W, H) * (0.22 + 0.06 * Math.sin(t * 0.3 + i));
      g = x.createRadialGradient(sx, sy, 0, sx, sy, r);
      g.addColorStop(0, rgba(c.a, 0.13));
      g.addColorStop(1, rgba(c.a, 0));
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
    }
    x.globalCompositeOperation = 'source-over';
    const bw = m * 0.3;
    const bh = bw * 1.2;
    const bx = W * (0.42 + R.x * 0.16) - bw / 2;
    const by = H * 0.6 - bh / 2 + Math.sin(t * 0.5) * m * 0.005;
    g = x.createLinearGradient(0, by + bh, 0, by + bh * 1.6);
    g.addColorStop(0, rgba(c.a, 0.18));
    g.addColorStop(1, rgba(c.a, 0));
    x.fillStyle = g;
    roundRect(x, bx, by + bh + 2, bw, bh * 0.6, bw * 0.12);
    x.fill();
    x.fillStyle = rgba(c.a, 0.55);
    x.fillRect(bx + bw * 0.4, by - bh * 0.08, bw * 0.2, bh * 0.1);
    g = x.createLinearGradient(bx + bw * 0.28, 0, bx + bw * 0.72, 0);
    g.addColorStop(0, '#1b1410');
    g.addColorStop(0.5, '#4a382a');
    g.addColorStop(1, '#120d0a');
    x.fillStyle = g;
    roundRect(x, bx + bw * 0.28, by - bh * 0.34, bw * 0.44, bh * 0.27, bw * 0.03);
    x.fill();
    x.fillStyle = 'rgba(201,169,110,.9)';
    x.fillRect(bx + bw * 0.28, by - bh * 0.08, bw * 0.44, Math.max(1, m * 0.004));
    g = x.createLinearGradient(bx, 0, bx + bw, 0);
    g.addColorStop(0, rgba(c.a, 0.95));
    g.addColorStop(0.35, rgba(c.b, 0.9));
    g.addColorStop(0.75, rgba(c.a, 0.75));
    g.addColorStop(1, rgba(c.b, 0.95));
    x.fillStyle = g;
    roundRect(x, bx, by, bw, bh, bw * 0.12);
    x.fill();
    x.fillStyle = 'rgba(60,25,10,.28)';
    roundRect(x, bx + bw * 0.06, by + bh * 0.38, bw * 0.88, bh * 0.56, bw * 0.08);
    x.fill();
    const lx = bx + (((t * 0.22) % 1.4) - 0.2) * bw;
    x.save();
    roundRect(x, bx, by, bw, bh, bw * 0.12);
    x.clip();
    g = x.createLinearGradient(lx - bw * 0.12, 0, lx + bw * 0.12, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,245,225,.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(bx, by, bw, bh);
    x.restore();
    x.strokeStyle = 'rgba(255,240,220,.35)';
    x.lineWidth = Math.max(1, m * 0.003);
    roundRect(x, bx, by, bw, bh, bw * 0.12);
    x.stroke();
  },

  automotive(x, W, H, t, c, R, m) {
    const hy = H * 0.56;
    const vx = W * (0.5 + (R.x - 0.5) * 0.25);
    let g = x.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, rgba(c.c));
    g.addColorStop(1, rgba(c.b));
    x.fillStyle = g;
    x.fillRect(0, 0, W, hy);
    g = x.createLinearGradient(0, hy, 0, H);
    g.addColorStop(0, '#07090d');
    g.addColorStop(1, '#020203');
    x.fillStyle = g;
    x.fillRect(0, hy, W, H - hy);
    const ds = Math.max(1, m * 0.004);
    for (const d of R.dots) {
      x.fillStyle = `rgba(255,${(200 + d.y * 40) | 0},${(150 + d.x * 80) | 0},${0.35 + 0.35 * Math.sin(t * 2 + d.p)})`;
      x.fillRect(d.x * W, hy - d.y * H * 0.07 - ds, ds, ds);
    }
    g = x.createRadialGradient(vx, hy, 0, vx, hy, W * 0.6);
    g.addColorStop(0, rgba(c.a, 0.35));
    g.addColorStop(1, rgba(c.a, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, W, hy);
    x.fillStyle = '#0b0d12';
    x.beginPath();
    x.moveTo(vx - W * 0.01, hy);
    x.lineTo(vx + W * 0.01, hy);
    x.lineTo(W * 1.1, H);
    x.lineTo(-W * 0.1, H);
    x.fill();
    x.fillStyle = 'rgba(230,235,245,.5)';
    for (let k = 0; k < 10; k++) {
      const z = (k / 10 + t * 0.25) % 1;
      const z2 = Math.min(1, z + 0.04);
      const y1 = hy + (H - hy) * z * z;
      const y2 = hy + (H - hy) * z2 * z2;
      const w = W * 0.004 * (1 + z * 6);
      x.beginPath();
      x.moveTo(vx - w / 2, y1);
      x.lineTo(vx + w / 2, y1);
      x.lineTo(vx + w, y2);
      x.lineTo(vx - w, y2);
      x.fill();
    }
    x.globalCompositeOperation = 'lighter';
    x.lineCap = 'round';
    for (const r of R.tr) {
      const s = (t * r.sp * 0.35 + r.o) % 1;
      const e = Math.min(1, s + 0.18);
      const y1 = hy + (H - hy) * s * s;
      const y2 = hy + (H - hy) * e * e;
      const sp = W * 0.9 * r.l;
      const x1 = vx + (sp * (y1 - hy)) / (H - hy);
      const x2 = vx + (sp * (y2 - hy)) / (H - hy);
      const col: RGB = r.red ? [255, 64, 52] : [255, 236, 210];
      g = x.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, rgba(col, 0));
      g.addColorStop(1, rgba(col, 0.9));
      x.strokeStyle = g;
      x.lineWidth = Math.max(1, m * 0.006 * r.w * (0.3 + e * 2));
      x.beginPath();
      x.moveTo(x1, y1);
      x.lineTo(x2, y2);
      x.stroke();
    }
    x.globalCompositeOperation = 'source-over';
  },

  fashion(x, W, H, t, c, R) {
    x.fillStyle = rgba(c.c);
    x.fillRect(0, 0, W, H);
    const n = 6 + Math.floor(R.k * 3);
    const step = H / 28;
    const amp = W * 0.035;
    const edge = (i: number, y: number) =>
      W * (i / n) + Math.sin((y / H) * 3.2 + t * 0.6 + i * 1.1 + R.x * 6) * amp + Math.sin((y / H) * 7 + t * 0.9 + i) * amp * 0.3;
    for (let i = -1; i <= n; i++) {
      x.beginPath();
      for (let y = -step; y <= H + step; y += step) x.lineTo(edge(i, y), y);
      for (let y = H + step; y >= -step; y -= step) x.lineTo(edge(i + 1, y), y);
      x.closePath();
      const lit = 0.55 + 0.45 * Math.sin(i * 1.9 + t * 0.3);
      const g = x.createLinearGradient(W * (i / n), 0, W * ((i + 1) / n), 0);
      g.addColorStop(0, rgba(c.b));
      g.addColorStop(0.55, rgba(c.a, 0.3 + lit * 0.6));
      g.addColorStop(1, rgba(c.b));
      x.fillStyle = g;
      x.fill();
    }
    const g = x.createRadialGradient(W * 0.5, -H * 0.1, 0, W * 0.5, -H * 0.1, H * 1.1);
    g.addColorStop(0, 'rgba(255,255,255,.12)');
    g.addColorStop(1, 'rgba(0,0,0,.45)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  },

  hospitality(x, W, H, t, c, R, m) {
    const hy = H * 0.6;
    let g = x.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, rgba(c.c));
    g.addColorStop(0.65, rgba(c.b));
    g.addColorStop(1, rgba(c.a));
    x.fillStyle = g;
    x.fillRect(0, 0, W, hy);
    const sx = W * (0.35 + R.x * 0.3);
    const sy = hy - m * 0.06 + Math.sin(t * 0.15) * m * 0.012;
    const sr = m * 0.09;
    g = x.createRadialGradient(sx, sy, 0, sx, sy, m * 0.6);
    g.addColorStop(0, rgba(c.a, 0.6));
    g.addColorStop(1, rgba(c.a, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, W, hy);
    x.fillStyle = 'rgba(255,236,205,.95)';
    x.beginPath();
    x.arc(sx, sy, sr, 0, TAU);
    x.fill();
    const pts = R.hill.map((h, i) => [(W * i) / (R.hill.length - 1), hy - H * (0.015 + h * 0.07) * (i % 3 ? 1 : 0.5)] as const);
    x.fillStyle = rgba(c.c, 0.88);
    x.beginPath();
    x.moveTo(0, hy);
    x.lineTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const mx = (pts[i - 1][0] + pts[i][0]) / 2;
      const my = (pts[i - 1][1] + pts[i][1]) / 2;
      x.quadraticCurveTo(pts[i - 1][0], pts[i - 1][1], mx, my);
    }
    const last = pts[pts.length - 1];
    x.lineTo(last[0], last[1]);
    x.lineTo(W, hy);
    x.fill();
    g = x.createLinearGradient(0, hy, 0, H);
    g.addColorStop(0, rgba(c.b, 0.95));
    g.addColorStop(1, rgba(c.c));
    x.fillStyle = g;
    x.fillRect(0, hy, W, H - hy);
    for (let j = 0; j < 34; j++) {
      const f = j / 34;
      const y = hy + Math.pow(f, 1.6) * (H - hy) + 2;
      const w = sr * (1.4 + f * 3) * (0.6 + 0.4 * Math.sin(t * 1.7 + j * 2.3));
      const a = (0.55 - f * 0.45) * (0.6 + 0.4 * Math.sin(t * 2.3 + j));
      x.fillStyle = `rgba(255,222,180,${Math.max(0, a)})`;
      x.fillRect(sx - w / 2 + Math.sin(t + j) * m * 0.01, y, w, Math.max(1, m * 0.004 * (1 + f * 2)));
    }
  },
};

/** Paints one frame of a scene, with a soft vignette. */
export function drawScene(x: Ctx, W: number, H: number, t: number, ref: SceneRef) {
  const m = Math.min(W, H);
  x.save();
  painters[ref.scene](x, W, H, t, ref.palette, rand(ref.seed), m);
  x.restore();
  const v = x.createRadialGradient(W / 2, H / 2, m * 0.3, W / 2, H / 2, Math.hypot(W, H) * 0.6);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,.55)');
  x.fillStyle = v;
  x.fillRect(0, 0, W, H);
}

/** Seconds each industry holds in the generated showreel. */
export const REEL_SEGMENT = 6;

/** A showreel cut from several scenes, with a dip to black between them. */
export function drawReel(x: Ctx, W: number, H: number, t: number, refs: SceneRef[], seg = REEL_SEGMENT) {
  const i = Math.floor(t / seg) % refs.length;
  const ph = t % seg;
  drawScene(x, W, H, t + i * 3, refs[i]);
  const a = ph < 0.35 ? 1 - ph / 0.35 : ph > seg - 0.2 ? (ph - (seg - 0.2)) / 0.2 : 0;
  if (a > 0) {
    x.fillStyle = `rgba(4,4,5,${a})`;
    x.fillRect(0, 0, W, H);
  }
}

export const reelIndexAt = (t: number, count: number, seg = REEL_SEGMENT) => Math.floor(t / seg) % count;

/** Flat, desaturated "camera log" look for the colour grade comparison. */
export function logLook(x: Ctx, W: number, H: number) {
  x.save();
  x.globalCompositeOperation = 'saturation';
  x.fillStyle = 'rgba(128,128,128,.75)';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = 'rgba(118,120,124,.4)';
  x.fillRect(0, 0, W, H);
  x.restore();
}

export function label(x: Ctx, s: string, X: number, Y: number, fs: number, align: CanvasTextAlign = 'left') {
  x.font = `600 ${fs}px Manrope, system-ui, sans-serif`;
  x.textAlign = align;
  x.textBaseline = 'middle';
  x.lineWidth = Math.max(2, fs * 0.25);
  x.strokeStyle = 'rgba(0,0,0,.55)';
  x.strokeText(s, X, Y);
  x.fillStyle = 'rgba(237,232,224,.95)';
  x.fillText(s, X, Y);
}
