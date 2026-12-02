# beecha.github.io

Personal portfolio site for Bee Frank Cha, published via GitHub Pages at https://beecha.github.io.

## What this is

A static site — plain HTML/CSS, no build step, no framework, no JavaScript unless a future
feature genuinely needs it. GitHub Pages serves `index.html` directly from the `master` branch
root, so there's nothing to compile or deploy beyond pushing to `master`.

## Structure

- `index.html` — single page: sticky left sidebar (name, pitch, nav, contact icons) + scrolling About, Experience, Work Projects, Skills, Education
- `css/styles.css` — all styling
- `js/main.js` — small progressive enhancements only (cursor spotlight, active-section nav highlight); the page works without it
- `favicon.svg` — site icon (`</>` code symbol); `favicon.png` (32×32) and `apple-touch-icon.png` (180×180) are PNG copies rendered from it

## Conventions

- Keep it a single-page static site. Don't introduce a framework, bundler, or JS framework
  unless there's a concrete feature that requires it.
- Content in Experience/Skills/Education is sourced from the resume at
  `C:\Users\frank\Documents\BeeFrankCha_Resume26.pdf`. When the resume is updated, update this
  page to match.

## Privacy rule (do not violate)

Never add a phone number to any public-facing page in this repo. Contact section shows email
and GitHub profile link only. This is a deliberate decision, not an oversight — a
`PostToolUse` hook (`.claude/hooks/`) also enforces this on `index.html` edits.
