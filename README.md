# ismailtiryaki.dev

My personal website, built with React, TypeScript, and Vite. It is a small,
fast portfolio that introduces me, my open-source projects, and the tools I
work with.

**Live:** [www.ismailtiryaki.dev](https://www.ismailtiryaki.dev)

## Features

- Bilingual content (English / Turkish) with a one-click toggle
- Material Design 3 color tokens generated from a single seed color
- Lightweight: no UI framework, no CSS-in-JS runtime, no analytics or tracking

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for dev server and builds
- Custom Material Design 3 CSS tokens (no component library)
- [Vercel](https://vercel.com) for hosting

## Getting started

You need [Bun](https://bun.sh) 1.2 or newer.

```bash
bun install
bun run dev      # start the dev server at http://localhost:5173
bun run build    # type-check and build to dist/
bun run preview  # preview the production build
bun run lint     # run ESLint
```

## Project structure

```
public/            static assets (favicon, robots.txt, sitemap, llms.txt)
scripts/theme.mjs  generates src/styles/tokens.css from a seed color
src/components/    page sections and icons
src/data/          projects and stack content
src/i18n.ts        English and Turkish translations
src/styles/        global styles and generated design tokens
```

## Theming

Colors are derived from a Material 3 seed color. To regenerate the tokens with
a different seed:

```bash
SEED="#5A6CF3" bun scripts/theme.mjs
```

The generated `src/styles/tokens.css` is committed, so the site builds without
running this script.

## Deployment

The site is deployed on Vercel with [Bun](https://bun.sh) as the package
manager. `vercel.json` installs with `bun install`, builds with `bun run build`,
and rewrites every path to `index.html` so the client-side router can handle
unknown routes with the 404 page.

## License

[MIT](LICENSE)
