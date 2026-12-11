import type { Industry } from '@/types/content';

/**
 * Industries, in display order. Add one by appending an entry: filters,
 * counts, the industries rail and the contact form pick it up automatically.
 * `featured` industries appear in the hero reel.
 */
export const industries: Industry[] = [
  {
    id: 'skincare',
    label: 'Skincare',
    line: 'Make them feel the texture through the screen.',
    tint: '#E2BFB2',
    featured: true,
    scene: 'skincare',
    seed: 11,
    palette: { a: [244, 224, 214], b: [204, 152, 136], c: [92, 58, 52] },
  },
  {
    id: 'fragrance',
    label: 'Fragrance',
    line: 'Sell a scent through a screen. Yes, it can be done.',
    tint: '#C28A52',
    featured: true,
    scene: 'fragrance',
    seed: 23,
    palette: { a: [234, 182, 120], b: [110, 58, 34], c: [18, 11, 9] },
  },
  {
    id: 'automotive',
    label: 'Automotive',
    line: 'Horsepower is a number. Desire is a feeling.',
    tint: '#6F8BAA',
    featured: true,
    scene: 'automotive',
    seed: 37,
    palette: { a: [150, 182, 224], b: [44, 61, 84], c: [6, 9, 15] },
  },
  {
    id: 'fashion',
    label: 'Fashion',
    line: 'Fabric that moves the way your customer wants to.',
    tint: '#D8D2C8',
    featured: true,
    scene: 'fashion',
    seed: 41,
    palette: { a: [244, 239, 231], b: [38, 35, 33], c: [12, 11, 11] },
  },
  {
    id: 'hospitality',
    label: 'Hotels',
    line: 'Make them book before the video ends.',
    tint: '#D39E72',
    featured: true,
    scene: 'hospitality',
    seed: 53,
    palette: { a: [255, 198, 142], b: [176, 92, 70], c: [32, 28, 52] },
  },
  {
    id: 'jewellery',
    label: 'Jewellery & watches',
    line: 'Light, sparkle and the moment someone says yes.',
    tint: '#D9B66A',
    featured: true,
    scene: 'skincare',
    seed: 61,
    palette: { a: [255, 238, 196], b: [178, 134, 62], c: [30, 22, 10] },
  },
  {
    id: 'food',
    label: 'Food & drink',
    line: 'Make the screen taste of something.',
    tint: '#9DB57E',
    scene: 'fragrance',
    seed: 67,
    palette: { a: [200, 226, 170], b: [52, 84, 48], c: [10, 16, 10] },
  },
  {
    id: 'realestate',
    label: 'Real estate',
    line: 'Sell the life, not the square footage.',
    tint: '#8EA3CF',
    scene: 'hospitality',
    seed: 71,
    palette: { a: [206, 222, 255], b: [72, 92, 142], c: [14, 18, 38] },
  },
  {
    id: 'tech',
    label: 'Tech',
    line: 'Make the spec sheet irrelevant.',
    tint: '#9C8CF0',
    scene: 'automotive',
    seed: 79,
    palette: { a: [176, 160, 255], b: [42, 32, 84], c: [6, 5, 18] },
  },
];

export const featuredIndustries = industries.filter((i) => i.featured);

export const industryById: Record<string, Industry> = Object.fromEntries(
  industries.map((i) => [i.id, i]),
);
