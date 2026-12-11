import type { ProcessStep, Testimonial } from '@/types/content';

/** Section copy, kept in one place so wording can change without touching components. */
export const copy = {
  hero: {
    titleLines: ['We make', 'brands'],
    titleEmphasis: 'feel.',
    body: 'Scroll-stopping product and brand videos for brands that refuse to look ordinary. Skincare to supercars, perfume to penthouses.',
    cue: 'Scroll to play the reel',
  },
  manifesto: {
    eyebrow: 'Why it works',
    text: 'Nobody falls in love with a spec sheet. They fall for a feeling: the weight of the bottle, the slip of the serum, the silence of the cabin at night. We put that feeling on screen, so your customer wants it before they ever touch it.',
  },
  industries: {
    eyebrow: 'Industries',
    title: 'Every industry. One obsession.',
    body: 'If it can be desired, we can make people want it. A few of the worlds we shoot, each with its own light, pace and texture.',
    next: {
      eyebrow: 'Your industry',
      title: 'Not on the list? Good.',
      body: 'The best work comes from categories nobody has shot well yet. Tell us what you sell.',
      cta: 'Pitch us your product',
    },
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Work, frame by frame.',
    note: 'The studio name, brands, quotes and videos here are sample content. Each video is a generated loop until real footage replaces it.',
  },
  grade: {
    eyebrow: 'Colour grade',
    title: "Raw footage doesn't sell. The grade does.",
    body: 'Drag across the frame. Left is what the camera saw. Right is what your customer feels.',
  },
  clients: {
    eyebrow: 'Brands that stopped blending in (sample names)',
  },
  process: {
    eyebrow: 'Process',
    title: 'Brief to launch-ready in four weeks.',
    body: 'One team, one point of contact, no hand-offs. What you approve on paper is exactly what goes live.',
  },
  testimonials: {
    eyebrow: "Don't take our word for it",
  },
  contact: {
    eyebrow: 'Book a call',
    title: 'Ready to be the brand people stop for?',
    body: "Tell us about your brand and what's launching next. You get a first creative idea and an honest budget range. No obligation, no hard sell.",
    messageLabel: "What's launching, and how should people feel about it?",
    submit: 'Send my brief',
    budgets: ['Under $10k', '$10k to $30k', '$30k to $80k', 'Over $80k'],
  },
  footer: {
    line: 'Scroll-stopping product and brand videos for brands that refuse to look ordinary.',
  },
} as const;

export const processSteps: ProcessStep[] = [
  { when: 'Week 1', title: 'Brief and moodboard', bts: 'mood', body: 'We dig into your product, your customer and your competitors, then lock the mood, palette and references before anything is booked. No surprises later.' },
  { when: 'Week 1 to 2', title: 'Script and storyboard', bts: 'board', body: 'Every shot drawn, timed and scored before the shoot. You see the video before it exists.' },
  { when: 'Week 2 to 3', title: 'Shoot', bts: 'shoot', body: "Macro texture, tabletop, location, car-to-car. Styling, talent and hand models handled. You show up, or you don't have to." },
  { when: 'Week 3 to 4', title: 'Edit, colour and sound', bts: 'grade', body: 'Cut to hook in the first two seconds, graded to make your product glow, mixed to land on phone speakers and cinema screens alike.' },
  { when: 'Week 4', title: 'Delivery', bts: 'deliver', body: 'Hero video, 15 and 6 second cutdowns, 9:16 and 4:5 for every platform, plus graded stills. One shoot, a whole campaign.' },
];

/** Placeholder quotes: replace with real clients' words before launch, or remove the section. */
export const testimonials: Testimonial[] = [
  { quote: 'They understood the texture of our product before we explained it. The launch video still runs on our homepage.', attribution: 'Head of Brand, Velour Skin', placeholder: true },
  { quote: 'The first car video we have made that feels like the car, not a spec sheet.', attribution: 'Marketing Director, Aurel EV', placeholder: true },
  { quote: 'Guests tell us they booked after watching it. That was the whole brief.', attribution: 'Owner, Casa Solenne', placeholder: true },
];
