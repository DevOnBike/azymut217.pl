/** Znacznik brakujących danych. Wszystkie wystąpienia znajdziesz, szukając „[UZUPEŁNIJ” w src/data/site.ts. */
export type Placeholder = `[UZUPEŁNIJ${string}`;

/** Wartość docelowa albo znacznik, że trzeba ją dopiero wpisać. */
export type Fillable<T> = T | Placeholder;

export function isFilled<T>(value: Fillable<T>): value is Exclude<T, Placeholder> {
  return !(typeof value === 'string' && value.includes('[UZUPEŁNIJ'));
}
