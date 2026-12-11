/** An sRGB colour as [r, g, b], 0–255. */
export type RGB = readonly [number, number, number];

/** Generated placeholder visuals, used until real footage is supplied. */
export type SceneId = 'skincare' | 'fragrance' | 'automotive' | 'fashion' | 'hospitality';

export interface Palette {
  /** Highlight */
  a: RGB;
  /** Mid tone */
  b: RGB;
  /** Shadow */
  c: RGB;
}

export interface SceneRef {
  scene: SceneId;
  palette: Palette;
  seed: number;
}

export type Aspect = '16:9' | '9:16' | '4:5' | '1:1' | '21:9';

export interface VideoSource {
  src: string;
  /** Full MIME type with codecs, e.g. `video/mp4; codecs="av01.0.05M.08"`. */
  type: string;
}

/**
 * Every video ships as three tiers so the page never loads more than it shows:
 * a poster (instant), a short muted preview loop (hover / in view) and a full
 * adaptive stream (player only). All fields are optional: anything missing
 * falls back to the generated placeholder scene.
 */
export interface Media {
  /** First frame, AVIF or WebP. Shown before any video loads. */
  poster?: string;
  /** Tiny inline blurred placeholder (data URI), shown before the poster decodes. */
  blurDataURL?: string;
  /** 5–8 s muted loop, ordered best codec first (AV1 → HEVC → H.264). */
  preview?: VideoSource[];
  /** HLS manifest (.m3u8) for full adaptive playback. */
  stream?: string;
  /** Progressive MP4 fallback when no stream exists. */
  mp4?: string;
  /** WebVTT captions for the full video. */
  captions?: string;
}

export interface Industry {
  id: string;
  label: string;
  /** One-line hook shown on the industry panel. */
  line: string;
  /** Ambient glow colour used while this industry is on screen. */
  tint: string;
  /** Shown in the hero reel. */
  featured?: boolean;
  /** Placeholder look for this industry. */
  scene: SceneId;
  palette: Palette;
  seed: number;
  /** Optional real footage for the industry panel. */
  media?: Media;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  industry: Industry['id'];
  year: number;
  durationSec: number;
  aspect: Aspect;
  deliverables: string[];
  summary: string;
  /** Seed for the placeholder scene, so each project looks different. */
  seed: number;
  media?: Media;
}

export interface ShowreelChapter {
  /** Seconds into the showreel where this chapter starts. */
  at: number;
  industry: Industry['id'];
  project?: Project['slug'];
}

export interface Showreel {
  title: string;
  durationSec: number;
  media?: Media;
  chapters?: ShowreelChapter[];
}

export type BtsMode = 'mood' | 'board' | 'shoot' | 'grade' | 'deliver';

export interface ProcessStep {
  when: string;
  title: string;
  body: string;
  bts: BtsMode;
}

export interface Testimonial {
  quote: string;
  attribution: string;
  /** True until replaced with a real client's words. */
  placeholder?: boolean;
}

export interface SiteConfig {
  name: string;
  email: string;
  year: number;
  tagline: string;
  description: string;
  url: string;
}
