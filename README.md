# azymut217.pl

Statyczna wizytówka apartamentu Azymut 217 w Kowarach. Astro, Tailwind CSS, GitHub Pages.

## Praca lokalna

Wymagany Node.js 22.23.4 lub nowszy.

```sh
npm install
npm run dev      # podgląd na http://localhost:4321
npm run check    # kontrola typów
npm run build    # wersja produkcyjna w dist/ i lista brakujących danych
npm run preview  # podgląd wersji produkcyjnej
```

## Co gdzie zmienić

| Co | Gdzie |
| --- | --- |
| Telefon, e-mail, metraż, ceny, wyposażenie, FAQ, okolica | `src/data/site.ts` |
| Zdjęcia | podmień plik w `src/assets/photos/` pod tą samą nazwą |
| Opisy zdjęć i ich kolejność | `src/data/photos.ts` |
| Regulamin i polityka prywatności | `src/pages/informacje-prawne.astro` |
| Kalendarz rezerwacji online | `bookingWidget` w `src/data/site.ts` |

Brakujące dane mają znacznik `[UZUPEŁNIJ …]`. Na stronie są podświetlone na żółto, a `npm run build` podaje, ile ich zostało.

Gdy wpiszesz współrzędne i liczbę gości, dane strukturalne na stronie głównej same zmienią typ
z `LodgingBusiness` na `VacationRental`.

## Kolejny język

1. Dopisz kod języka w `astro.config.mjs` i w `src/i18n/index.ts`. TypeScript wskaże brakujące adresy i napisy.
2. Utwórz strony w `src/pages/en/` (`de`, `cs`) i przekaż `locale` do `BaseLayout`.
3. Dodaj odpowiednik `src/data/site.ts` z przetłumaczonymi treściami.

Nawigacja, stopka, `og:locale` i `hreflang` dostosują się same.

## Publikacja

Każdy push do `main` buduje stronę i publikuje ją przez `.github/workflows/deploy.yml`.

1. **Settings → Pages → Build and deployment → Source:** `GitHub Actions`.
2. **Settings → Pages → Custom domain:** wpisz `azymut217.pl` i zapisz. Przy publikacji przez Actions GitHub nie czyta pliku `CNAME`, więc ten krok jest konieczny.
3. Ustaw rekordy DNS u rejestratora i usuń domyślne rekordy A i AAAA dla `@`:

   | Typ | Nazwa | Wartość |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `devonbike.github.io` |

4. Gdy GitHub wystawi certyfikat (do 24 godzin), zaznacz **Enforce HTTPS**.

## Źródła danych

- Położenie miejsc i czasy przejazdu: © autorzy OpenStreetMap (ODbL).
- Linia horyzontu w `src/data/horizon.ts`: Terrain Tiles (Mapzen, AWS Open Data), m.in. SRTM i EU-DEM.
- Fonty: Brygada 1918 i Hanken Grotesk (SIL Open Font License).
