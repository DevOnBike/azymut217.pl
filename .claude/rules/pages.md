---
paths:
  - "src/pages/**"
  - "src/components/**"
  - "src/layouts/**"
  - "src/styles/**"
  - "src/i18n/**"
  - "src/lib/**"
  - "integrations/**"
  - "astro.config.mjs"
---

# Pages and components

## A page

- Each page uses `BaseLayout` with its own `title` (up to about 60 characters) and `description` (up to about 155).
  Neither may hold data that can be `[UZUPEŁNIJ]`.
- The canonical address comes from `Astro.url.pathname`. Do not write it by hand.
- A new page: a key in `PageKey` and `routes` (`src/i18n/index.ts`), a label in `ui`, a link in the footer and on the home page.
- The sitemap makes itself. `integrations/postbuild.mjs` turns the files of `@astrojs/sitemap` into `/sitemap.xml`, the
  address in `robots.txt`.

## Look

- Modern Chalet / Japandi: much space, thin lines, corners of 3 px, no shadows and no gradients.
- Colours and sizes are in `@theme` of `src/styles/global.css`. The default palette of Tailwind is off, so `text-gray-500`
  does nothing. `pine` is for actions, `bark` for coloured text, `wood` for lines, `linen` for a section background.
- Headings: Brygada 1918. Text: Hanken Grotesk. Both are local files, only `latin` and `latin-ext`.
- The skyline with the azimuth of 217° is the sign of the site. Use it one time, on the home page.
- Mobile first. The contact bar covers the last 4 rem of the screen on a phone; `body` has the space for it.

- When a design skill or plugin disagrees with this section, this section wins, unless the owner asks for a new look. No
  stock photos and no generated photos of the apartment: a guest must see the real one.

## Interaction

- The menu is a native `popover`, the FAQ is `<details>`, the gallery is `<dialog>`. Prefer a native element to a script.
- Without JavaScript a photo of the gallery is a link to the large file. Keep it.
- `BookingWidgetSlot` loads the frame of the provider only after a click. Keep this order: click first, request second.
- An animation respects `prefers-reduced-motion`.

## Another language

The steps are in `README.md`, "Kolejny język". The addresses of the Polish pages do not change.
