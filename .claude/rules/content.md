---
paths:
  - "src/data/**"
  - "src/pages/**"
  - "src/assets/photos/**"
---

# Content

## Voice

- Polish, concrete, calm. Facts, distances, equipment and clear rules. No exclamation marks and no advertising words
  (`wyjątkowy`, `magiczny`, `niezapomniany`, `idealny`).
- Speak to one guest (`dostajesz`, `zostawisz`). The owner speaks as `my`.
- `zadatek`, never `zaliczka`: the two have different effects in Polish law. The terms, the FAQ and the steps of a booking
  use the same word.

## Facts

- A fact about the apartment comes only from the owner. Until then it is `[UZUPEŁNIJ: hint]`.
- A fact about the area needs a source: OpenStreetMap for a position and a walk in the town, Google Maps for a drive,
  mapa-turystyczna.pl for a trail, the official site for opening hours. Round a time up. Correct the date in the comment
  above `origin` when you check again.
- All distances, azimuths and times start at the apartment (`origin`), not at the town hall: decision of the owner. A drive is
  the average of the routes that Google Maps offers. Only places within about 25 minutes by car.
- The name Azymut 217 is the direction from the apartment to Śnieżka (confirmed by the owner). The caption of the skyline
  says it once; do not repeat it in other places.

## `src/data/site.ts`

- A field of type `Fillable<number>` takes a number without quotes. `npm run check` finds a wrong type.
- `coordinates` and `maxGuests` switch the JSON-LD from `LodgingBusiness` to `VacationRental`. The coordinates need at
  least 5 decimal places.
- `registrationId` stays the same after the first publication.
- `amenities` is confirmed by the owner. Add or remove an entry only on the word of the owner.
- Show text of this file with `<Text value={...} />`: it marks missing data and keeps one-letter words off the end of a line.

## Photos

- Replace a file in `src/assets/photos/` under the same name, 3:2, at least 2400 × 1600. Then correct its `alt` in
  `src/data/photos.ts` to what the photo really shows.
- Remove the EXIF position before the commit: the photo could give away the exact address.
- `VacationRental` needs at least 8 photos, with a bedroom, a bathroom and a common area.
