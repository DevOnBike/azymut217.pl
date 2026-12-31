import { opening } from '@/data/site';

/** Przed otwarciem gość widzi tylko to, co już ustalone. Po otwarciu braki wracają jako żółte znaczniki. */
export const known = <T>(items: T[]): T[] =>
  opening.isOpen ? items : items.filter((item) => !JSON.stringify(item).includes('[UZUPEŁNIJ'));
