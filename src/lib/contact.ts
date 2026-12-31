import { contact, opening } from '@/data/site';
import { pathFor, type Locale } from '@/i18n';
import { isFilled } from './fillable';

const inquirySubject = opening.isOpen ? 'Zapytanie o termin – Azymut 217' : 'Pytanie o apartament Azymut 217';
const inquiryBody = opening.isOpen
  ? 'Dzień dobry,\n\nproszę o informację o wolnym terminie.\n\nPrzyjazd: \nWyjazd: \nLiczba osób: \n'
  : 'Dzień dobry,\n\n';
const chatText = opening.isOpen
  ? 'Dzień dobry, piszę w sprawie wolnego terminu w Azymut 217.'
  : 'Dzień dobry, mam pytanie o apartament Azymut 217.';

export interface ContactLinks {
  phone: string | null;
  email: string | null;
  whatsapp: string | null;
}

/** Linki kontaktowe. null oznacza, że dana nie jest jeszcze wpisana w src/data/site.ts. */
export const contactLinks: ContactLinks = {
  phone: isFilled(contact.phone) ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : null,
  email: isFilled(contact.email)
    ? `mailto:${contact.email}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`
    : null,
  whatsapp: isFilled(contact.whatsapp)
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(chatText)}`
    : null,
};

/** Sekcja ze wszystkimi danymi kontaktowymi. */
export const contactSection = (locale: Locale) => `${pathFor('booking', locale)}#kontakt`;
