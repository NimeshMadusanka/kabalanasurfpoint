/**
 * Single source of truth for business data.
 * Anything marked TODO is a placeholder — confirm before going live.
 */

import type { PhotoSlug } from './photos';

export const site = {
  name: 'Kabalana Surf Point',
  shortName: 'Kabalana Surf',
  tagline: 'Surf school, surf camp & local guide at The Rock, Kabalana — Ahangama, Sri Lanka',
  description:
    'Kabalana Surf Point: surf lessons, surf camp packages and an in-depth guide to The Rock — the A-frame reef break at Kabalana beach, Ahangama, on Sri Lanka’s south coast.',
  // TODO: real WhatsApp number in international format, digits only (e.g. 94771234567)
  whatsapp: '94770000000',
  // TODO: real contact email
  email: 'hello@kabalanasurfpoint.com',
  phoneDisplay: '+94 77 000 0000', // TODO
  address: {
    street: 'Kabalana Beach, Galle–Matara Road', // TODO confirm
    locality: 'Ahangama',
    region: 'Southern Province',
    postalCode: '80650',
    country: 'LK',
  },
  // Approximate position of Kabalana beach — TODO: replace with your exact pin.
  geo: { lat: 5.9722, lng: 80.3773 },
  openingHours: 'Mo-Su 06:00-18:30',
  priceRange: '$$',
  currency: 'USD',
  social: {
    instagram: '', // TODO
    facebook: '', // TODO
    tripadvisor: '', // TODO
  },
} as const;

export const nav = [
  { href: '/kabalana-surf-guide/', label: 'Surf Guide' },
  { href: '/surf-lessons/', label: 'Lessons' },
  { href: '/surf-camp/', label: 'Surf Camp' },
  { href: '/packages/', label: 'Packages' },
  { href: '/surf-forecast/', label: 'Forecast' },
  { href: '/blog/', label: 'Journal' },
  { href: '/contact/', label: 'Contact' },
];

/** Facts about the break, compiled from public surf guides (rewritten, not copied). */
export const spot = {
  name: 'The Rock (Kabalana Main Point)',
  type: 'Reef break — A-frame peak',
  direction: 'Lefts and rights',
  level: 'Intermediate to advanced (beginners learn on the inside beach)',
  bestSwell: 'South-west',
  bestWind: 'North-east (offshore)',
  bestTide: 'Low to mid',
  size: 'Works from about 2 ft, holds up to 8–10 ft on big days',
  season: 'November – April (main season)',
  bottom: 'Shallow reef and rock — booties recommended',
  crowd: 'Busy in peak season, especially mornings',
};

/** Month-by-month conditions for the south coast. 3 = prime, 2 = good, 1 = fair/off-season. */
export const seasons: { month: string; rating: 1 | 2 | 3; note: string }[] = [
  { month: 'Jan', rating: 3, note: 'Peak season, clean offshore mornings' },
  { month: 'Feb', rating: 3, note: 'Consistent swell, glassy days' },
  { month: 'Mar', rating: 3, note: 'Warm water, solid swells' },
  { month: 'Apr', rating: 2, note: 'Season tails off, still fun' },
  { month: 'May', rating: 1, note: 'Monsoon arrives, onshore winds' },
  { month: 'Jun', rating: 1, note: 'Big, messy — experienced only' },
  { month: 'Jul', rating: 1, note: 'Onshore; head east to Arugam Bay' },
  { month: 'Aug', rating: 1, note: 'Off-season on the south coast' },
  { month: 'Sep', rating: 1, note: 'Off-season, occasional clean days' },
  { month: 'Oct', rating: 2, note: 'Transition, winds start to clean up' },
  { month: 'Nov', rating: 3, note: 'Season opens, uncrowded' },
  { month: 'Dec', rating: 3, note: 'Prime conditions, busy holidays' },
];

export type Package = {
  id: string;
  name: string;
  category: 'lesson' | 'camp' | 'guiding' | 'rental';
  price: number; // USD — TODO confirm all prices
  unit: string;
  duration: string;
  level: string;
  summary: string;
  includes: string[];
  featured?: boolean;
  image: PhotoSlug;
};

export const packages: Package[] = [
  {
    id: 'beginner-lesson',
    image: 'weligama-surfer',
    name: 'Beginner Surf Lesson',
    category: 'lesson',
    price: 35,
    unit: 'per person',
    duration: '2 hours',
    level: 'First timers',
    summary: 'Learn to stand up on the gentle inside waves of Kabalana beach with a certified local coach.',
    includes: ['Soft-top board & rash vest', 'Beach safety briefing', '1.5 hrs in the water', 'Photos of your session'],
  },
  {
    id: 'beginner-course',
    image: 'surf-lesson',
    name: '5-Day Beginner Course',
    category: 'lesson',
    price: 150,
    unit: 'per person',
    duration: '5 sessions',
    level: 'First timers → green waves',
    summary: 'Five progressive sessions taking you from white water to catching your own unbroken waves.',
    includes: ['Board & rash vest all week', 'Daily 2-hr lesson', 'Video analysis session', 'Ocean & tide theory'],
    featured: true,
  },
  {
    id: 'intermediate-coaching',
    image: 'reef-wave',
    name: 'Intermediate Coaching',
    category: 'lesson',
    price: 45,
    unit: 'per session',
    duration: '2 hours',
    level: 'Paddling out & catching green waves',
    summary: 'Technique coaching for turns, trimming and line-up etiquette on the reef breaks around Kabalana.',
    includes: ['Hard or soft board', 'In-water coaching', 'Video feedback', 'Spot selection by conditions'],
  },
  {
    id: 'private-lesson',
    image: 'golden-hour',
    name: 'Private Lesson',
    category: 'lesson',
    price: 55,
    unit: 'per person',
    duration: '2 hours',
    level: 'All levels',
    summary: 'One coach, one surfer. The fastest way to progress, timed to the best tide of the day.',
    includes: ['1:1 coaching', 'All equipment', 'Flexible timing', 'Photos & video'],
  },
  {
    id: 'reef-guiding',
    image: 'hero-surfer',
    name: 'Guided Session at The Rock',
    category: 'guiding',
    price: 30,
    unit: 'per session',
    duration: '2–3 hours',
    level: 'Intermediate & advanced',
    summary: 'A local guide shows you the take-off zone, channel and reef hazards at The Rock, then surfs with you.',
    includes: ['Local spot knowledge', 'Tide & swell timing', 'Safety cover', 'Tuk-tuk to nearby breaks'],
  },
  {
    id: 'board-rental',
    image: 'run-to-surf',
    name: 'Board Rental',
    category: 'rental',
    price: 10,
    unit: 'per day',
    duration: 'Daily / weekly ($50)',
    level: 'All levels',
    summary: 'Soft-tops, mid-lengths and shortboards — leash included, wax on the house.',
    includes: ['Leash & wax', 'Swap boards anytime', 'Weekly rate $50', 'Booties available'],
  },
  {
    id: 'surf-camp-3',
    image: 'midigama-sunset',
    name: '3-Night Surf Escape',
    category: 'camp',
    price: 290,
    unit: 'per person',
    duration: '3 nights',
    level: 'All levels',
    summary: 'A long weekend of surf, rice & curry and sunsets steps from the break.',
    includes: ['3 nights twin-share stay', 'Daily breakfast', '3 surf lessons or guided sessions', 'Board rental'],
  },
  {
    id: 'surf-camp-5',
    image: 'surf-friends',
    name: '5-Night Surf Camp',
    category: 'camp',
    price: 460,
    unit: 'per person',
    duration: '5 nights',
    level: 'All levels',
    summary: 'Our most popular package: daily coaching, video analysis and a sunset yoga flow.',
    includes: ['5 nights twin-share stay', 'Breakfast & 3 dinners', '5 lessons + video analysis', 'Board rental', 'Airport pickup (one way)'],
    featured: true,
  },
  {
    id: 'surf-camp-7',
    image: 'stilt-fishermen',
    name: '7-Night Surf Week',
    category: 'camp',
    price: 620,
    unit: 'per person',
    duration: '7 nights',
    level: 'All levels',
    summary: 'A full week to progress properly, with a surf trip to Midigama and Weligama included.',
    includes: ['7 nights twin-share stay', 'Breakfast & 5 dinners', '7 lessons or guided sessions', 'Surf safari day trip', 'Return airport transfers'],
  },
];

export const faqs = [
  {
    q: 'Where is Kabalana surf point?',
    a: 'Kabalana surf point — known locally as The Rock — is on Kabalana beach in Ahangama, on the south coast of Sri Lanka. It is roughly 30–40 minutes east of Galle and 15–20 minutes west of Weligama along the Galle–Matara road.',
  },
  {
    q: 'When is the best time to surf Kabalana?',
    a: 'The main season runs from November to April, when north-east offshore winds groom the south-west swell. December to March is the most consistent period.',
  },
  {
    q: 'Is Kabalana good for beginners?',
    a: 'The Rock itself is a shallow reef A-frame best suited to intermediate and advanced surfers. Beginners learn on the softer waves on the inside of Kabalana beach with a coach, then move out as they progress.',
  },
  {
    q: 'What tide is best at The Rock, Kabalana?',
    a: 'Low to mid tide usually works best. At very low tide the reef gets shallow, so wear booties and ask a local guide about the channel.',
  },
  {
    q: 'How much do surf lessons in Kabalana cost?',
    a: 'Group beginner lessons start from around $35 per person for two hours including board and rash vest. A 5-day beginner course is $150. See the packages page for current prices.',
  },
  {
    q: 'How do I book?',
    a: 'Tap any “Book on WhatsApp” button. It opens a message with the package already filled in — tell us your dates and group size and we reply with availability.',
  },
];

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const packageWaText = (p: Package) =>
  `Hi ${site.name}! I'd like to book: ${p.name} (${p.duration}, $${p.price} ${p.unit}).\nDates: \nNumber of people: \nSurf level: `;
