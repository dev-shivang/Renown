import type { Project } from '@/types/content';

/**
 * Portfolio entries: add as many as you like, in display order.
 * Brands and work below are sample content.
 *
 * To attach real footage, add `media`:
 *
 *   media: {
 *     poster: '/media/dew-state/poster.avif',
 *     blurDataURL: 'data:image/webp;base64,…',
 *     preview: [
 *       { src: '/media/dew-state/preview-av1.mp4', type: 'video/mp4; codecs="av01.0.05M.08"' },
 *       { src: '/media/dew-state/preview-h264.mp4', type: 'video/mp4' },
 *     ],
 *     stream: 'https://stream.mux.com/<playback-id>.m3u8',
 *     captions: '/media/dew-state/captions.vtt',
 *   }
 */
export const projects: Project[] = [
  { slug: 'dew-state', title: 'Dew State', client: 'Velour Skin', industry: 'skincare', year: 2026, durationSec: 45, aspect: '16:9', seed: 101, deliverables: ['Launch video', 'Macro texture', '15s cutdown'], summary: 'A serum launch shot almost entirely in macro: droplets, skin and morning light.' },
  { slug: 'nuit-ambre', title: "Nuit d'Ambre", client: 'Maison Ardent', industry: 'fragrance', year: 2026, durationSec: 60, aspect: '16:9', seed: 202, deliverables: ['Hero video', 'Tabletop', 'Original score'], summary: 'An amber eau de parfum shot through smoke, glass and candlelight.' },
  { slug: 'silent-line', title: 'The Silent Line', client: 'Aurel EV', industry: 'automotive', year: 2026, durationSec: 90, aspect: '16:9', seed: 303, deliverables: ['Brand video', 'Car-to-car', 'Night shoot'], summary: 'An electric saloon introduced by what you do not hear: a night drive in near silence.' },
  { slug: 'drape', title: 'Drape', client: 'Atelier Nove', industry: 'fashion', year: 2026, durationSec: 40, aspect: '9:16', seed: 404, deliverables: ['Campaign video', 'Vertical reels', 'Stills'], summary: 'Silk, wind and a single light. A capsule collection told in fabric alone.' },
  { slug: 'slow-mornings', title: 'Slow Mornings', client: 'Casa Solenne', industry: 'hospitality', year: 2025, durationSec: 80, aspect: '16:9', seed: 505, deliverables: ['Destination video', 'Drone', 'Sound design'], summary: 'A coastal hotel from first light to the last swim at dusk.' },
  { slug: 'barrier', title: 'Barrier', client: 'Oro Botanics', industry: 'skincare', year: 2025, durationSec: 30, aspect: '9:16', seed: 606, deliverables: ['Product video', 'Vertical reels'], summary: 'A barrier cream explained through texture: rich, slow and close.' },
  { slug: 'fig-smoke', title: 'Fig & Smoke', client: 'Selk Parfums', industry: 'fragrance', year: 2025, durationSec: 30, aspect: '9:16', seed: 707, deliverables: ['Social video', 'Tabletop', '6s cutdowns'], summary: 'A fig and incense fragrance made for the phone screen.' },
  { slug: 'night-run', title: 'Night Run', client: 'Strada GT', industry: 'automotive', year: 2025, durationSec: 45, aspect: '16:9', seed: 808, deliverables: ['Launch video', 'Tracking vehicle', 'Colour grade'], summary: 'A coupe on an empty city ring road, lit only by street lamps and tail lights.' },
  { slug: 'blue-hour', title: 'Blue Hour', client: 'Hotel Meridia', industry: 'hospitality', year: 2026, durationSec: 50, aspect: '16:9', seed: 909, deliverables: ['Brand video', 'Timelapse', 'Cutdowns'], summary: 'The twenty minutes after sunset, when the whole hotel turns gold and blue.' },
  { slug: 'ss27', title: 'SS27 Collection', client: 'Kaya Studio', industry: 'fashion', year: 2026, durationSec: 70, aspect: '16:9', seed: 1010, deliverables: ['Lookbook video', 'Studio shoot', 'Stills'], summary: 'A spring collection shot as one continuous move through the studio.' },
  { slug: 'morning-water', title: 'Morning Water', client: 'Hanae', industry: 'skincare', year: 2026, durationSec: 20, aspect: '9:16', seed: 1111, deliverables: ['Vertical reel', 'Macro'], summary: 'A twenty-second ritual: water, cleanser, light on skin.' },
  { slug: 'vetiver-hour', title: 'Vetiver Hour', client: 'Oud Atelier', industry: 'fragrance', year: 2026, durationSec: 45, aspect: '16:9', seed: 1212, deliverables: ['Hero video', 'Set build'], summary: 'A smoky vetiver in a library at the end of the day.' },
  { slug: 'coastal', title: 'Coastal Drive', client: 'Norde', industry: 'automotive', year: 2026, durationSec: 60, aspect: '16:9', seed: 1313, deliverables: ['Brand video', 'Drone', 'Sound design'], summary: 'A touring estate car following the coast road from dusk into night.' },
  { slug: 'first-light', title: 'First Light', client: 'Maison Oriel', industry: 'jewellery', year: 2026, durationSec: 30, aspect: '9:16', seed: 1515, deliverables: ['Launch video', 'Macro', 'Vertical reels'], summary: 'A solitaire ring and a single beam of light. Thirty seconds, one feeling.' },
  { slug: 'midnight-pour', title: 'Midnight Pour', client: 'Verde Distillery', industry: 'food', year: 2026, durationSec: 30, aspect: '16:9', seed: 1616, deliverables: ['Product video', 'Liquid shoot', 'Cutdowns'], summary: 'A botanical gin, shot slowly enough to taste.' },
  { slug: 'the-view', title: 'The View', client: 'Altura Residences', industry: 'realestate', year: 2025, durationSec: 60, aspect: '16:9', seed: 1717, deliverables: ['Brand video', 'Drone', 'Twilight shoot'], summary: 'Penthouses sold on the hour the city lights come on.' },
  { slug: 'zero-noise', title: 'Zero Noise', client: 'Halo Audio', industry: 'tech', year: 2026, durationSec: 45, aspect: '16:9', seed: 1818, deliverables: ['Launch video', 'Studio lighting', 'Cutdowns'], summary: 'Noise-cancelling headphones sold without one word about decibels.' },
  { slug: 'heirloom', title: 'Heirloom', client: 'Carrow Watches', industry: 'jewellery', year: 2025, durationSec: 45, aspect: '16:9', seed: 1919, deliverables: ['Brand video', 'Macro', 'Stills'], summary: 'A mechanical watch shot like it will outlive us all.' },
  { slug: 'long-table', title: 'The Long Table', client: 'Villa Arun', industry: 'hospitality', year: 2025, durationSec: 35, aspect: '9:16', seed: 1414, deliverables: ['Social video', 'Food styling'], summary: 'Dinner on the terrace, shot as the sun drops into the sea.' },
];

export const projectBySlug: Record<string, Project> = Object.fromEntries(
  projects.map((p) => [p.slug, p]),
);
