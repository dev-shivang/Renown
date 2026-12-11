export const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');

/** SMPTE-style timecode at 24 fps: HH:MM:SS:FF */
export function timecode(seconds: number): string {
  const s = Math.max(0, seconds);
  const whole = Math.floor(s);
  const frames = Math.floor((s - whole) * 24);
  return `${pad2(whole / 3600)}:${pad2((whole / 60) % 60)}:${pad2(whole % 60)}:${pad2(frames)}`;
}

/** Duration as M:SS */
export function mmss(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
