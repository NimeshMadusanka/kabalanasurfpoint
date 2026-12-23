import { site, spot, packages, faqs, type Package } from './site';

import { SITE_URL as SITE } from '../../site.config.mjs';
const url = (p: string) => new URL(p, SITE).href;

export const businessId = url('/#business');
export const spotId = url('/#the-rock');

export const businessSchema = () => ({
  '@type': ['SportsActivityLocation', 'LocalBusiness'],
  '@id': businessId,
  name: site.name,
  description: site.description,
  url: url('/'),
  image: url('/og-default.jpg'),
  logo: url('/favicon.svg'),
  telephone: site.phoneDisplay,
  email: site.email,
  priceRange: site.priceRange,
  currenciesAccepted: 'USD, LKR, EUR',
  openingHours: site.openingHours,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
  areaServed: ['Kabalana', 'Ahangama', 'Midigama', 'Weligama', 'Galle'],
  sameAs: Object.values(site.social).filter(Boolean),
  knowsAbout: ['Surfing', 'Surf lessons', 'Kabalana surf point', 'The Rock Kabalana', 'Sri Lanka surf'],
});

export const spotSchema = () => ({
  '@type': ['TouristAttraction', 'Beach'],
  '@id': spotId,
  name: 'Kabalana Surf Point (The Rock)',
  alternateName: ['The Rock Kabalana', 'Kabalana Main Point', 'Kabalana Beach surf break'],
  description: `${spot.type} with ${spot.direction.toLowerCase()} at Kabalana beach, Ahangama. Best on ${spot.bestTide.toLowerCase()} tide with a ${spot.bestSwell.toLowerCase()} swell and ${spot.bestWind.toLowerCase()} winds. Season: ${spot.season}.`,
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  address: { '@type': 'PostalAddress', addressLocality: 'Ahangama', addressCountry: 'LK' },
  touristType: ['Surfers', 'Surf beginners', 'Intermediate surfers'],
  isAccessibleForFree: true,
});

export const offerSchema = (p: Package) => ({
  '@type': 'Offer',
  name: p.name,
  description: p.summary,
  price: p.price,
  priceCurrency: site.currency,
  availability: 'https://schema.org/InStock',
  url: url(`/packages/#${p.id}`),
  seller: { '@id': businessId },
});

export const catalogSchema = (list: Package[] = packages, name = 'Surf packages') => ({
  '@type': 'OfferCatalog',
  name,
  itemListElement: list.map(offerSchema),
});

export const serviceSchema = (name: string, description: string, list: Package[]) => ({
  '@type': 'Service',
  name,
  description,
  serviceType: name,
  provider: { '@id': businessId },
  areaServed: { '@id': spotId },
  hasOfferCatalog: catalogSchema(list, name),
});

export const faqSchema = (items = faqs) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
