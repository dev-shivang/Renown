'use client';

import type { Media } from '@/types/content';

const BW_KEY = 'lf-bw';

function storedBandwidth(): number | undefined {
  try {
    const v = Number(localStorage.getItem(BW_KEY));
    return v > 0 ? v : undefined;
  } catch {
    return undefined;
  }
}

function storeBandwidth(bps: number) {
  try {
    if (bps > 0) localStorage.setItem(BW_KEY, String(Math.round(bps)));
  } catch {
    /* ignore */
  }
}

const canPlayNativeHls = (v: HTMLVideoElement) => v.canPlayType('application/vnd.apple.mpegurl') !== '';

/**
 * Attaches the best available source for full playback:
 * - Safari / iOS: native HLS (hardware ABR, AirPlay);
 * - elsewhere: hls.js, loaded only when a player opens, starting at a quality
 *   picked from last visit's measured bandwidth and capped to the player size;
 * - no stream: progressive MP4.
 * Returns a cleanup function.
 */
export async function attachStream(video: HTMLVideoElement, media: Media): Promise<() => void> {
  const { stream, mp4 } = media;

  if (stream && canPlayNativeHls(video)) {
    video.src = stream;
    return () => {
      video.removeAttribute('src');
      video.load();
    };
  }

  if (stream) {
    const { default: Hls } = await import('hls.js');
    if (Hls.isSupported()) {
      const estimate = storedBandwidth();
      const hls = new Hls({
        capLevelToPlayerSize: true,
        startLevel: -1,
        ...(estimate ? { abrEwmaDefaultEstimate: estimate } : {}),
        maxBufferLength: 30,
        backBufferLength: 30,
      });
      hls.loadSource(stream);
      hls.attachMedia(video);
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
        else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
        else if (mp4) {
          hls.destroy();
          video.src = mp4;
        }
      });
      return () => {
        storeBandwidth(hls.bandwidthEstimate);
        hls.destroy();
      };
    }
  }

  if (mp4) {
    video.src = mp4;
    return () => {
      video.removeAttribute('src');
      video.load();
    };
  }

  return () => {};
}

export const hasPlayableMedia = (media?: Media): media is Media => !!(media?.stream || media?.mp4);
