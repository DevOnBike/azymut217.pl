# Review instructions

A small public website that must bring guests and must not mislead them. `CLAUDE.md` holds the conventions. This file
says what a review reports, and at what severity.

## What Important means here

Report as Important only a finding that has one of these effects:

- a guest reads something false: a price, a distance, a rule, equipment that the apartment does not have;
- a guest cannot make contact: a wrong `tel:`, `mailto:` or WhatsApp link, a button that leads nowhere;
- a secret or private data reaches the public repository or the site;
- the site contacts another server or stores a cookie before the consent, against its own privacy policy;
- a page leaves Google: `noindex`, a wrong canonical, a changed address with no replacement, a broken sitemap;
- a page cannot be used with a keyboard, a screen reader or a phone;
- the build or the publication fails.

Style, naming, structure and refactoring ideas are Nit at most.

## Evidence

- A claim about behaviour needs a `file:line` in the source, not a guess from a name.
- Give the page, the width of the screen or the data that starts the failure, and the wrong result.
- Before you report a missing check, read the component, `src/lib/` and the data. The check is often in one of them.
- If you could not verify a finding, say so in the finding.

## Nits

Report at most five Nits in one review.

## Do not report

- What the build already stops: type errors, a missing photo.
- `[UZUPEŁNIJ …]` markers. They are the list of open work of the owner, and the build counts them.
- Generated files: `src/data/horizon.ts`, `package-lock.json`.
- Decisions of the owner: GitHub Pages as the host, `FAQPage` in JSON-LD although Google no longer shows it, the
  colours of the palette.

## Always check: content

- A fact about the area has a source, and the comment in `src/data/site.ts` says from when it is.
- The same value is not written in two places. The FAQ and the terms take it from `rules` and `booking`.
- The privacy policy still describes what the site really does.

## Always check: SEO

- One `<h1>` on each page, no skipped level of headings, a unique title and description.
- Each internal link ends with `/` and gives 200, not 301.
- JSON-LD says only what the page shows, and holds no marker of missing data.

## Always check: front end

- Text has the contrast of WCAG AA. `wood` (`#c8a986`) is only for lines and decoration, never for text on a light
  background; for text there is `bark`.
- An image has an `alt` that says what is on the photo, and goes through `astro:assets`.
- A new script is small, and the page still works without it.
