# Guide for coding agents

The personal site and CV of Dmytro Ivanchyshyn, live at <https://divanchyshyn.com/>. Commands and deployment are in [README.md](README.md). This file holds what the code does not show.

## Principles

- **One source.** Every visible fact and sentence is in `src/data/cv.ts`. Components contain labels, never content.
- **Static.** No server code, no runtime API, no framework in the browser. The only script is the theme toggle, and the site works without it.
- **Simple.** Before adding a dependency, a component library or an abstraction, ask. The site is a handful of pages.

## Writing

- Plain, factual and modest, in British English. The readers are mostly Nordic, and self-promotion reads badly there. Facts before adjectives, short sentences, credit to the team where it was teamwork.
- Never add or sharpen a claim, number, title or skill without the owner confirming it. Everything must hold up in an interview.
- No email address, phone number or other private contact details, on the pages or in the PDF.
- The projects are for children. Never write anything about a particular child.
- The CV should fit on two A4 pages. Look at the PDF after every change to the text.

## Design

- Text on a plain background, one accent colour, one typeface. No cards, chips, gradients or decorative animation.
- Colours are `light-dark()` tokens in `src/styles/global.css`. The theme follows the system. A visitor's own choice is stored in `localStorage.theme` as `light` or `dark`: read in `src/lib/theme-bootstrap.js`, written in `src/components/ThemeToggle.astro`.
- Styles are scoped to their component. `global.css` is for tokens, the reset and what several components share.
- Check changes at 320px, on a laptop and on a very wide screen, in both themes.

## Things that break easily

- **Content security policy.** Astro hashes its own scripts and styles. An inline script it does not know, or a `style` attribute, is blocked. `astro.config.mjs` adds the hash for the theme script. The policy tag only covers what comes after it, so inline scripts belong in the body.
- **Links in the header and footer** also appear on `/cv/` and the 404 page, so they start with `/`.
- **Job names in `ci.yml`** are required by the ruleset on `main`.
- **`scripts/render-documents.mjs`** imports `src/data/cv.ts` directly in Node, so that file may only import types.

## Tests

- Unit tests cover the date helpers and rules for the data that types cannot express. Do not test that a component repeats its input.
- Browser tests (`e2e/`) cover what a visitor would notice: navigation, themes, accessibility, links, the PDF.

## Done means

`format:check`, `lint`, `check`, `test`, `build` and `test:e2e` pass, and you have looked at the result. In PowerShell on the owner's machine, use `npm.cmd`.

Do not push, open a pull request or deploy unless asked.
