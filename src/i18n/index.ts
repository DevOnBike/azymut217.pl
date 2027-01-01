/**
 * Szkielet pod kolejne języki. Dodanie np. angielskiego:
 * 1. dopisz 'en' do `locales` tutaj i w astro.config.mjs,
 * 2. uzupełnij `routes` i `ui` (TypeScript wskaże każdy brak),
 * 3. utwórz strony w src/pages/en/ i przekaż locale="en" do BaseLayout.
 * Nagłówek, stopka, pasek kontaktu i znaczniki hreflang dostosują się same.
 */
import { opening } from '@/data/site';

export const locales = ['pl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pl';

export type PageKey = 'home' | 'apartment' | 'area' | 'booking' | 'legal';

const routes: Record<Locale, Record<PageKey, string>> = {
  pl: {
    home: '/',
    apartment: '/apartament/',
    area: '/okolica/',
    booking: '/rezerwacja/',
    legal: '/informacje-prawne/',
  },
};

interface UiStrings {
  ogLocale: string;
  skipToContent: string;
  menu: string;
  mainNav: string;
  footerNav: string;
  quickContact: string;
  nav: Record<PageKey, string>;
  call: string;
  write: string;
  whatsapp: string;
  notify: string;
  askForDates: string;
  phone: string;
  email: string;
}

export const ui: Record<Locale, UiStrings> = {
  pl: {
    ogLocale: 'pl_PL',
    skipToContent: 'Przejdź do treści',
    menu: 'Menu',
    mainNav: 'Główna nawigacja',
    footerNav: 'Podstrony',
    quickContact: 'Szybki kontakt',
    nav: {
      home: 'Strona główna',
      apartment: 'Apartament',
      area: 'Okolica',
      booking: opening.isOpen ? 'Rezerwacja' : 'Kontakt',
      legal: 'Informacje prawne',
    },
    call: 'Zadzwoń',
    write: 'Napisz e-mail',
    whatsapp: 'WhatsApp',
    notify: 'Powiadom mnie o otwarciu',
    askForDates: opening.isOpen ? 'Zapytaj o termin' : 'Napisz do nas',
    phone: 'Telefon',
    email: 'E-mail',
  },
};

export const pathFor = (page: PageKey, locale: Locale = defaultLocale): string => routes[locale][page];

/** Wszystkie wersje językowe danej strony, do znaczników hreflang. */
export const alternatesFor = (page: PageKey) => locales.map((locale) => ({ locale, path: pathFor(page, locale) }));
