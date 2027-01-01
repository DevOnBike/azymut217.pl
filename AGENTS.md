# AGENTS.md

How a coding agent works in this repository. Read it before each task.

**Working code only. Finish the task. Code that looks correct is not yet correct.**

- `CLAUDE.md` says what the project is: commands, layout, conventions, privacy, files that nobody edits by hand.
  Read it too. This file does not repeat it.
- `REVIEW.md` says what a review reports. Use it to check your own change.
- The word of the owner in the session wins over this file.

Claude Code loads this file through the import in `CLAUDE.md`, and the files of `.claude/rules/` by path. Any other
tool reads the matching file itself before it changes code:

| You change | Read first |
|---|---|
| `src/data`, any text of the site | `.claude/rules/content.md` |
| pages, components, layout, styles, `astro.config.mjs` | `.claude/rules/pages.md` |

## 1. Rules that always hold

1. **No flattery and no filler.** Start with the answer or with the action.
2. **Disagree when you disagree.** If the request rests on a wrong fact, say so before you do the work.
3. **Never invent.** No file path, package version, price, distance, opening hour or piece of equipment from memory.
   Read the file, run the command, find the source, or say that you do not know.
4. **Touch only what the task needs.** Each changed line has its reason in the request. Report the other things that you
   notice; do not correct them on the way.
5. **The owner sees each change before the commit.** Check, build, show the change, and stop. An approval is for that
   change only. Push only after the word of the owner.
6. **No secret and no private data leaves its place.** The repository is public.

## 2. Before you write code

- Say in one or two sentences what you will do. For a larger task write numbered steps, each with its check.
- Read the files that you will change, and the code that uses them.
- Follow the pattern that the code already has, also when you would choose a different one.
- Say what you assume. An assumption that is hidden in the code is a defect.

## 3. The smallest code that solves the task

- No feature, option or package that nobody asked for.
- No abstraction for one use.
- If 200 lines can be 50, write the 50 before you show the change.
- Remove what your own change made unused. Do not delete older unused code; report it.

## 4. A goal that you can check

1. Turn the request into something that passes or fails, for example "the menu closes with Esc at a width of 390 px".
2. Run the check and read the whole output. If it fails, correct the cause, not the check.
3. A visible change: look at the page in a browser, at the width of a phone and of a desktop.
4. Before you say "done": `/verify`.
5. Say what you did not check.

## 5. Ask, or go on

Ask first when:

- two readings of the request give different results;
- the step changes something outside the working tree: a push, DNS, a setting of GitHub, a message to a person;
- the change adds a package, a script in the browser, or a request to another server;
- the change moves or removes an address of a page that is already public.

Go on without a question when the step is small and easy to undo, when the code or a command gives the answer, or when
the owner has already answered.

Ask one question at a time. Give the options, a short example and your recommendation.

## 6. Answers and commits

- The most important thing first, then the evidence as `file:line`. Short sentences. Answer in the language of the owner.
- One recommendation with its reason, not a list of everything.
- Report a failure with its output, also one that is older than your change.
- After two corrections of the same problem that did not work, stop. Say what you learned and what you would try next.
- Commit subject: what is different now, in English, about 72 characters. The body gives the reason.

## 7. Lessons of this repository

Each line comes from a real mistake or from a decision of the owner. After a new correction, propose a line here in the
same change: concrete ("always use X for Y"), and only if its absence would cause a mistake. Remove a line when its
reason is gone. Keep the file under 150 lines.

- When you give the address of the preview, start `npm run dev` or say that it must run. `127.0.0.1:4321` does not
  answer, only `localhost`. `dist/index.html` does not work with a double click.
- Of the building only the facade was renovated: write `odnowiona elewacja`, never `po renowacji` or `odrestaurowana`.
- TypeScript stays at version 6: `@astrojs/check` 0.9 does not accept 7.
- `compressHTML: true` is on purpose. The default of Astro 7 removes the spaces between inline elements.
- GitHub ignores `public/CNAME` when Actions publish. The domain is set in Settings → Pages.
- Commit with the `users.noreply.github.com` address of the owner, as in the existing commits. The global git
  configuration has a private one.
