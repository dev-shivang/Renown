import type { Showreel, SiteConfig } from '@/types/content';

/** Sample studio identity: replace before launch. */
export const site: SiteConfig = {
  name: 'Lumen & Frame',
  email: 'hello@lumenandframe.com',
  year: 2026,
  tagline: 'We make brands feel.',
  description:
    'Scroll-stopping product and brand videos for brands that refuse to look ordinary. Skincare to supercars, perfume to penthouses.',
  url: 'https://lumenandframe.com',
};

/**
 * The hero showreel. Without `media` the hero cycles the featured industries'
 * placeholder scenes and scrolling scrubs through them. With real footage,
 * add `media.preview` (a short, high-bitrate loop) and `chapters` so the
 * "Now showing" label follows the video.
 */
export const showreel: Showreel = {
  title: 'Showreel 2026',
  durationSec: 84,
  // media: {
  //   poster: '/media/showreel/poster.avif',
  //   preview: [
  //     { src: '/media/showreel/loop-av1.mp4', type: 'video/mp4; codecs="av01.0.08M.08"' },
  //     { src: '/media/showreel/loop-h264.mp4', type: 'video/mp4' },
  //   ],
  //   stream: 'https://stream.mux.com/<playback-id>.m3u8',
  // },
  // chapters: [
  //   { at: 0, industry: 'skincare', project: 'dew-state' },
  //   { at: 12, industry: 'fragrance', project: 'nuit-ambre' },
  // ],
};
