/** Behind-the-scenes loops for the process timeline. */
import type { BtsMode, SceneRef } from '@/types/content';
import { industryById } from '@/content/industries';
import { timecode } from '@/lib/format';
import { drawScene, label, logLook } from './scenes';

const look = (id: string, seed?: number): SceneRef => {
  const i = industryById[id];
  return { scene: i.scene, palette: i.palette, seed: seed ?? i.seed };
};

export function drawBts(x: CanvasRenderingContext2D, W: number, H: number, t: number, mode: BtsMode) {
  const m = Math.min(W, H);
  const fs = Math.max(12, m * 0.055);
  const p = m * 0.06;

  if (mode === 'mood') {
    const g = m * 0.02;
    const w = (W - g) / 2;
    const h = (H - g) / 2;
    x.fillStyle = '#000';
    x.fillRect(0, 0, W, H);
    ['skincare', 'fragrance', 'fashion', 'hospitality'].forEach((id, k) => {
      const X = (k % 2) * (w + g);
      const Y = Math.floor(k / 2) * (h + g);
      x.save();
      x.beginPath();
      x.rect(X, Y, w, h);
      x.clip();
      x.translate(X, Y);
      drawScene(x, w, h, t + k * 2, look(id, industryById[id].seed + k));
      x.restore();
    });
    label(x, 'Moodboard', p, p, fs);
    return;
  }

  if (mode === 'board') {
    drawScene(x, W, H, t * 0.4, look('automotive', 777));
    x.save();
    x.globalCompositeOperation = 'saturation';
    x.fillStyle = '#808080';
    x.fillRect(0, 0, W, H);
    x.restore();
    x.fillStyle = 'rgba(236,232,224,.5)';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(20,20,20,.45)';
    x.lineWidth = Math.max(1, m * 0.004);
    x.beginPath();
    for (let k = 1; k < 3; k++) {
      x.moveTo((W * k) / 3, 0);
      x.lineTo((W * k) / 3, H);
      x.moveTo(0, (H * k) / 3);
      x.lineTo(W, (H * k) / 3);
    }
    x.stroke();
    label(x, 'Shot 04: low tracking, 35mm', p, p, fs);
    label(x, '3.5s', W - p, H - p, fs, 'right');
    return;
  }

  if (mode === 'shoot') {
    drawScene(x, W, H, t, look('fragrance', 212));
    const L = m * 0.09;
    const i = p;
    x.strokeStyle = 'rgba(237,232,224,.9)';
    x.lineWidth = Math.max(1.5, m * 0.006);
    x.beginPath();
    for (const [X, Y, a, b] of [
      [i, i, 1, 1],
      [W - i, i, -1, 1],
      [i, H - i, 1, -1],
      [W - i, H - i, -1, -1],
    ]) {
      x.moveTo(X, Y + L * b);
      x.lineTo(X, Y);
      x.lineTo(X + L * a, Y);
    }
    x.moveTo(W / 2 - L * 0.4, H / 2);
    x.lineTo(W / 2 + L * 0.4, H / 2);
    x.moveTo(W / 2, H / 2 - L * 0.4);
    x.lineTo(W / 2, H / 2 + L * 0.4);
    x.stroke();
    x.strokeStyle = 'rgba(201,169,110,.9)';
    x.strokeRect(W * 0.4, H * 0.38, W * 0.2, H * 0.3);
    if (Math.floor(t * 1.6) % 2 === 0) {
      x.fillStyle = '#e0503f';
      x.beginPath();
      x.arc(i + fs * 0.6, i + fs * 1.6, fs * 0.35, 0, Math.PI * 2);
      x.fill();
    }
    label(x, `REC  ${timecode(t % 60)}`, i + fs * 1.3, i + fs * 1.6, fs);
    label(x, '4K  24 fps  T2.0', W - i, H - i - fs * 0.9, fs, 'right');
    return;
  }

  if (mode === 'grade') {
    const ref = look('skincare', 606);
    drawScene(x, W, H, t, ref);
    const s = W * (0.5 + Math.sin(t * 0.6) * 0.18);
    x.save();
    x.beginPath();
    x.rect(0, 0, s, H);
    x.clip();
    drawScene(x, W, H, t, ref);
    logLook(x, W, H);
    x.restore();
    x.fillStyle = 'rgba(237,232,224,.9)';
    x.fillRect(s - 1, 0, 2, H);
    label(x, 'Log', p, p, fs);
    label(x, 'Graded', W - p, p, fs, 'right');
    return;
  }

  // deliver: one shot cut to every aspect ratio
  drawScene(x, W, H, t, look('fashion', 404));
  const h = H * 0.52;
  const y = (H - h) / 2 - fs * 0.5;
  const widths = [(h * 16) / 9, h * 0.8, (h * 9) / 16];
  const g = m * 0.05;
  let X = (W - widths.reduce((a, b) => a + b) - g * 2) / 2;
  const rects = widths.map((w) => {
    const r = [X, y, w, h] as const;
    X += w + g;
    return r;
  });
  x.beginPath();
  x.rect(0, 0, W, H);
  rects.forEach((r) => x.rect(...r));
  x.fillStyle = 'rgba(5,5,6,.78)';
  x.fill('evenodd');
  x.strokeStyle = 'rgba(237,232,224,.85)';
  x.lineWidth = Math.max(1, m * 0.004);
  rects.forEach((r, k) => {
    x.strokeRect(...r);
    label(x, ['16:9', '4:5', '9:16'][k], r[0] + r[2] / 2, y + h + fs * 1.3, fs, 'center');
  });
}
