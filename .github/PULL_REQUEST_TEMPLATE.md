<!--
Thanks for contributing to the QuickLook docs site!
Fill in what applies and delete what does not. Screenshots are required for any visual change.
-->

## Summary

<!-- One or two sentences: what changes, and why. -->

## Type of Change

- [ ] UI / UX update
- [ ] Bug fix
- [ ] Content update (page, section, wording)
- [ ] Translation (fix or new language)
- [ ] New page added
- [ ] Performance improvement
- [ ] Accessibility improvement
- [ ] Refactor / code cleanup
- [ ] Tooling / CI (lint, workflows, templates)
- [ ] Dependency update
- [ ] Config change

## What Changed

<!-- Short bullet list. Name the files or components if it helps the reviewer. -->

- …
- …
- …

## Testing

**Required** (CI runs the first two on every PR)

- [ ] `npm run lint` reports **0 problems** (warnings fail the check)
- [ ] `npm run docs:build` passes
- [ ] The site runs locally without console errors (`npm run docs:dev`)

**For UI changes**

- [ ] Checked in **light** and **dark** theme
- [ ] Checked on **phone**, **tablet** and **desktop** widths
- [ ] Animations still work, and the page is fine with **reduce motion** turned on
- [ ] Keyboard focus (Tab) looks right on anything new
- [ ] Uses the `--ql-*` colour variables and the radius scale (no hardcoded colours or pixel radii)
- [ ] Links and navigation work

**For translations or anything that shows text on the home page**

- [ ] New text uses `t('key')` and the key exists in **every** `messages.json` (English first)
- [ ] Checked the home page of every language you changed (`/` and `/<code>/`), on desktop and phone width
- [ ] The language switcher lists and opens every language
- [ ] Translation is reviewed by a native speaker, or marked below as unreviewed

## Screenshots / Recordings

**Required for UI changes.** Show both themes if the change is visual.

| Before | After |
| :----: | :---: |
|        |       |

## Related Issues

<!-- Closes #123 -->

## Final Checklist

- [ ] Follows the project structure (see `file-structure.md`)
- [ ] No unnecessary files or unrelated changes
- [ ] I reviewed my own changes before submitting
