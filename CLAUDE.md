# azymut217.pl

**The static website of one apartment for short stays in Kowary (Karkonosze, Poland).** Its goal is a direct
booking: a phone call, an e-mail or a WhatsApp message to the owner, with no commission of a portal.

Technology: Astro 7 (static output), TypeScript strict, Tailwind CSS 4, GitHub Pages through GitHub Actions.
`README.md` (Polish) is for the owner: what to change where, how to publish. `.claude/rules/` has the details for
each part of the code.

How an agent works here (the same rules for each tool): @AGENTS.md

## Commands

```powershell
npm install
npm run dev        # http://localhost:4321, only while the command runs
npm run check      # types of .astro and .ts files
npm run build      # dist/, and the list of pages that still have [UZUPEŁNIJ]
npm run preview    # the built version
```

- CI (`.github/workflows/deploy.yml`) runs `check` and `build`. **Each push to `main` publishes the site.**
- The `/verify` skill runs both commands and explains the result.
- To look at a page use the `chrome-devtools` server of `.mcp.json`: DOM, console, network, performance. Its version is
  pinned and its statistics are off; keep both.
- `/web-design-guidelines src/pages` reviews the interface by the rules of Vercel. The files of that skill are a copy: do not
  edit them.

## Layout

| Path | Role |
|---|---|
| `src/data/site.ts` | All data and most of the text: contact, prices, equipment, rules, FAQ, guide to the area |
| `src/data/photos.ts` | Photos: file, `alt`, order in the galleries |
| `src/data/horizon.ts` | The skyline of the Karkonosze, calculated from a terrain model |
| `src/i18n/index.ts` | Languages, addresses of the pages, labels of the interface |
| `src/lib/` | `fillable` (missing data), `opening` (before and after the opening), `contact` (links), `geo` (azimuth, distance), `schema` (JSON-LD) |
| `src/layouts/BaseLayout.astro` | The `<head>` of each page: title, description, canonical, Open Graph, JSON-LD |
| `src/components/` | Header, footer, contact bar, skyline, gallery, booking widget |
| `src/pages/` | `/`, `/apartament/`, `/okolica/`, `/rezerwacja/`, `/informacje-prawne/`, 404 |
| `integrations/postbuild.mjs` | Writes `/sitemap.xml` and counts the missing data after a build |

## Conventions

- **Data does not go into a component.** A value that the owner can change belongs in `src/data/site.ts`.
- **Missing data is a marker, never a guess:** `[UZUPEŁNIJ: hint]`. The build counts it. The page shows it in
  yellow when `opening.isOpen` is `true`, and hides it before the opening.
  `isFilled` keeps it out of links and of JSON-LD.
- **The apartment is not open yet.** `opening` in `src/data/site.ts` switches the whole site. A new text, button or list must
  be correct in both states; `known()` of `src/lib/opening.ts` removes the entries that still have a marker.
- **0 KB of JavaScript by default.** Only the gallery, the booking widget, the countdown and the skyline (its start in older browsers) have a script, in plain TypeScript. No
  React, Vue, jQuery or library for the interface.
- **No request to another server** before the visitor clicks: no external fonts, maps, statistics or cookies. The
  privacy policy promises this, so a change here also changes `src/pages/informacje-prawne.astro`.
- **Each internal link ends with `/`** and comes from `pathFor()`.
- **Language:** the text of the site, the comments in the code and `README.md` are Polish. Identifiers, commits and the
  files for agents are English.

## Privacy

The repository is public. Do not commit a password, a key, an entry code of the apartment, data of a guest, or notes
about a server. Private notes go to `CLAUDE.local.md`, which git ignores.

## Do not edit by hand

- `src/data/horizon.ts` (calculated), `package-lock.json`, `dist/`, `.astro/`

## Working agreements

- Before you say that a change is done: `/verify`. Report each failure with its output.
- Do not commit, push or change the settings of the repository unless asked. A push to `main` is a publication.
- The working tree may hold uncommitted work of the owner. Stage only the files that you changed for the task.
