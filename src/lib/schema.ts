import { getImage } from 'astro:assets';
import { contact, faq, location, property, site } from '@/data/site';
import { galleryPhotos } from '@/data/photos';
import { isFilled } from './fillable';

const absolute = (path: string) => new URL(path, site.url).href;

/** Nazwa strony dla Google. Potrzebna tylko na stronie głównej, także przed otwarciem. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#strona`,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: 'pl',
  };
}

/**
 * Dane strukturalne obiektu. Google wymaga dla VacationRental liczby gości, współrzędnych i co najmniej 8 zdjęć.
 * Dopóki czegoś brakuje, strona podaje ogólniejszy typ LodgingBusiness, a znaczniki [UZUPEŁNIJ] nigdy tu nie trafiają.
 */
export async function lodgingSchema() {
  const images = await Promise.all(
    galleryPhotos.map(async ({ src }) => absolute((await getImage({ src, width: 1800, format: 'webp' })).src)),
  );
  const { areaM2, bedroomCount, maxGuests, registrationId } = property;
  const { coordinates, postalCode, street, town } = location;

  const base = {
    '@context': 'https://schema.org',
    '@id': `${site.url}/#obiekt`,
    name: site.name,
    description: site.description,
    url: `${site.url}/`,
    image: images,
    address: {
      '@type': 'PostalAddress',
      ...(isFilled(street) && { streetAddress: street }),
      addressLocality: town,
      addressRegion: 'dolnośląskie',
      postalCode,
      addressCountry: 'PL',
    },
    ...(isFilled(contact.phone) && { telephone: contact.phone }),
    ...(isFilled(contact.email) && { email: contact.email }),
  };

  if (!isFilled(coordinates) || !isFilled(maxGuests) || images.length < 8) {
    return { ...base, '@type': 'LodgingBusiness' };
  }

  return {
    ...base,
    '@type': 'VacationRental',
    additionalType: 'Apartment',
    identifier: registrationId,
    latitude: coordinates.lat,
    longitude: coordinates.lng,
    containsPlace: {
      '@type': 'Accommodation',
      additionalType: 'EntirePlace',
      occupancy: { '@type': 'QuantitativeValue', value: maxGuests },
      ...(isFilled(bedroomCount) && { numberOfBedrooms: bedroomCount }),
      ...(isFilled(areaM2) && { floorSize: { '@type': 'QuantitativeValue', value: areaM2, unitCode: 'MTK' } }),
      amenityFeature: ['wifi', 'kitchen'].map((name) => ({
        '@type': 'LocationFeatureSpecification',
        name,
        value: true,
      })),
    },
  };
}

/** Do danych strukturalnych trafiają tylko pytania z kompletną odpowiedzią. */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq
      .filter(({ answer }) => isFilled(answer))
      .map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
  };
}
