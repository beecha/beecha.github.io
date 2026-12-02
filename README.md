# Bee Frank Cha — Portfolio Site

[![Typing SVG](https://readme-typing-svg.demolab.com/?lines=Welcome+To+My+Portfolio)](https://git.io/typing-svg)

My personal portfolio site, published via GitHub Pages at https://beecha.github.io.

This site was built and developed using [Claude Code](https://claude.com/claude-code) —
content scaffolded from my resume, along with some of Claude Code's extensibility features
wired up for practice:

- `.claude/commands/commitpush.md` — a `/commitpush` command that stages, commits, and pushes
- `.claude/agents/site-reviewer.md` — a read-only agent that reviews the site for accessibility,
  mobile-friendliness, and privacy issues
- `.claude/hooks/` — a hook that blocks phone numbers from ever being committed to `index.html`
- `CLAUDE.md` — project conventions for Claude Code

Feel free to clone this repo and poke around at the agents/commands/hooks if you're curious how
they work.

## How it's built

A hand-written static site: HTML, CSS, and a small amount of vanilla JavaScript. There's no
framework, no bundler, and no build step. GitHub Pages serves the files straight from `master`.

- **Layout:** a two-column design. The left sidebar (name, pitch, section nav, contact icons) uses
  CSS `position: sticky` so it stays in place while the right column scrolls through About,
  Experience, Work Projects, Skills, and Education. On phones it stacks into a single column with
  pinned section headings.
- **Hover highlight:** pure CSS. Hovering or tabbing into a card highlights it and dims the others
  in the same list (`:hover` / `:focus-within`).
- **Cursor spotlight:** a fixed radial-gradient layer whose position `js/main.js` updates on pointer
  move. It's turned off on touch devices.
- **Active nav link:** `js/main.js` uses an `IntersectionObserver` to mark the section on screen.
- **Progressive enhancement:** the JavaScript only adds polish. With it disabled, all content and
  navigation still work.
- **Accessibility:** semantic landmarks and headings, a skip link, visible focus outlines,
  and `prefers-reduced-motion` support.

## Structure

- `index.html` — the single page: sticky sidebar plus scrolling content sections
- `css/styles.css` — all styling (colors are CSS variables at the top of the file)
- `js/main.js` — small enhancements: cursor spotlight and active-section nav highlight
- `favicon.svg` — site icon (`</>` code symbol); `favicon.png` (32×32) and `apple-touch-icon.png` (180×180) are PNG copies rendered from it
- `.claude/` — Claude Code configuration (commands, agents, hooks)
- `CLAUDE.md` — project context Claude Code reads automatically
