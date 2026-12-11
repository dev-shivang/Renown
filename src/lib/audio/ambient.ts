'use client';

/**
 * A soft generated pad that plays under the placeholder reel. Starts only
 * when the visitor turns sound on, and follows the reel's industry.
 * Replace with the showreel's own soundtrack once real footage exists.
 */
const CHORDS = [
  [220, 277.18, 329.63],
  [196, 233.08, 293.66],
  [146.83, 174.61, 220],
  [174.61, 220, 261.63],
  [164.81, 207.65, 246.94],
];

let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
let oscs: OscillatorNode[] = [];
let on = false;
let chord = 0;

function build(): boolean {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return false;
  const c = new AC();
  const g = c.createGain();
  const lp = c.createBiquadFilter();
  g.gain.value = 0;
  lp.type = 'lowpass';
  lp.frequency.value = 900;
  lp.connect(g);
  g.connect(c.destination);

  // Brown noise bed
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  let l = 0;
  for (let i = 0; i < d.length; i++) {
    l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = l * 3.5;
  }
  const noise = c.createBufferSource();
  const ng = c.createGain();
  noise.buffer = buf;
  noise.loop = true;
  ng.gain.value = 0.22;
  noise.connect(ng);
  ng.connect(lp);
  noise.start();

  oscs = [0, 1, 2].map(() => {
    const o = c.createOscillator();
    const og = c.createGain();
    o.type = 'sine';
    og.gain.value = 0.07;
    o.connect(og);
    og.connect(lp);
    o.start();
    return o;
  });

  ctx = c;
  gain = g;
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (on) ctx.resume();
  });
  setAmbientChord(chord);
  return true;
}

export function setAmbientChord(i: number) {
  chord = i;
  if (!ctx) return;
  const t = ctx.currentTime;
  CHORDS[i % CHORDS.length].forEach((f, k) => oscs[k].frequency.setTargetAtTime(f / 2, t, 1.2));
}

export function ambientSoundOn(): boolean {
  if (!ctx && !build()) return false;
  ctx!.resume();
  gain!.gain.setTargetAtTime(0.5, ctx!.currentTime, 0.8);
  on = true;
  return true;
}

export function ambientSoundOff() {
  if (ctx && gain) gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
  on = false;
}

export const isAmbientOn = () => on;
