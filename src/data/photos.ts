/**
 * Zdjęcia. Żeby podmienić ilustrację zastępczą, zapisz fotografię pod tą samą nazwą w src/assets/photos/
 * (JPG, proporcje 3:2, najlepiej 2400 × 1600 px lub więcej). Wersje AVIF i WebP powstaną przy budowaniu.
 * Potem dopasuj opis `alt` do tego, co naprawdę widać na zdjęciu.
 */
import type { ImageMetadata } from 'astro';
import mainView from '@/assets/photos/widok-z-salonu.jpg';
import livingRoom from '@/assets/photos/salon.jpg';
import kitchen from '@/assets/photos/kuchnia.jpg';
import bedroom from '@/assets/photos/sypialnia.jpg';
import desk from '@/assets/photos/strefa-pracy.jpg';
import bathroom from '@/assets/photos/lazienka.jpg';
import gear from '@/assets/photos/miejsce-na-sprzet.jpg';
import house from '@/assets/photos/kamienica.jpg';
import mountains from '@/assets/photos/widok-na-gory.jpg';
import detail from '@/assets/photos/detal.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export const photos = {
  mainView: { src: mainView, alt: 'Salon z dużym oknem i widokiem na góry' },
  livingRoom: { src: livingRoom, alt: 'Salon z sofą' },
  kitchen: { src: kitchen, alt: 'Aneks kuchenny z drewnianym blatem' },
  bedroom: { src: bedroom, alt: 'Sypialnia z podwójnym łóżkiem' },
  desk: { src: desk, alt: 'Biurko do pracy przy oknie' },
  bathroom: { src: bathroom, alt: 'Łazienka z prysznicem' },
  gear: { src: gear, alt: 'Miejsce na rowery i narty' },
  house: { src: house, alt: 'Kamienica widziana od frontu' },
  mountains: { src: mountains, alt: 'Karkonosze widziane z okolic Kowar' },
  detail: { src: detail, alt: 'Detal wnętrza: wazon i książki na drewnianej półce' },
} satisfies Record<string, Photo>;

/** Pierwsze zdjęcie jest na stronie głównej największe. */
export const teaserPhotos: Photo[] = [photos.livingRoom, photos.bedroom, photos.kitchen, photos.desk, photos.gear];

export const galleryPhotos: Photo[] = [
  photos.mainView,
  photos.livingRoom,
  photos.kitchen,
  photos.bedroom,
  photos.desk,
  photos.bathroom,
  photos.gear,
  photos.detail,
  photos.house,
];
