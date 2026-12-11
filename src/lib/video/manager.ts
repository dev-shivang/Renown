'use client';

/**
 * Caps how many preview loops play at once. Decoding several high-bitrate
 * videos together drops frames on mid-range phones, so when a new one asks to
 * play, the one that started earliest is paused.
 */
const MAX_CONCURRENT = 2;
const playing: HTMLVideoElement[] = [];

export function requestPlay(video: HTMLVideoElement) {
  const i = playing.indexOf(video);
  if (i >= 0) playing.splice(i, 1);
  playing.push(video);
  while (playing.length > MAX_CONCURRENT) playing.shift()?.pause();
  const p = video.play();
  p?.catch(() => {
    /* autoplay refused (e.g. low-power mode): the poster stays up */
  });
}

export function releasePlay(video: HTMLVideoElement) {
  const i = playing.indexOf(video);
  if (i >= 0) playing.splice(i, 1);
  video.pause();
}

/** Pause every preview, e.g. while the full-screen player is open. */
export function pauseAll() {
  while (playing.length) playing.pop()?.pause();
}
