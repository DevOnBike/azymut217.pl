---
name: verify
description: Check the types and build the azymut217.pl site, then report the result and the data that is still missing. Use before you say a change is done, or when the user asks to build, test or check the site.
allowed-tools: Bash(npm run check), Bash(npm run build), PowerShell(npm run check), PowerShell(npm run build)
---

# Verify the site

Run from the root of the repository.

## Steps

1. Types: `npm run check`. The goal is 0 errors, 0 warnings, 0 hints. An error in `src/data/site.ts` is often a number in
   quotes, or a text where a number must be.
2. Build: `npm run build`. It must end with `Complete!` and `Zapisano /sitemap.xml`.
3. Read the lines `N × [UZUPEŁNIJ]`. They are not a failure of the build. The line of `src/data/site.ts` counts the missing
   data; a line of a page means that guests see the marker. Before the opening no page may have one.
4. For a visible change open the changed page with `npm run dev`, at 390 px and at 1440 px. Look for text that leaves its
   box, a horizontal scroll bar, and an error in the console.

## Report

- The result of the types and of the build. For a failure: the file, the line and the message.
- The number of markers, and how it changed.
- What you did not check. Do not describe a run with failures as successful.

A piped `npm` command hides its exit code. Read the summary, not only the code.
