# Terminal Portfolio

![Terminal Portfolio](https://terminal.gunaseelan.dev/guna-terminal-og.png)

A WebShell-inspired terminal portfolio built with the React feature set from
[`satnaing/terminal-portfolio`](https://github.com/satnaing/terminal-portfolio)
and the visual direction from
[`dabit3/terminal-portfolio`](https://github.com/dabit3/terminal-portfolio).

## Features

- React + TypeScript + Vite app architecture.
- styled-components theme system with persisted theme selection.
- WebShell-style framed terminal, sticky title bars, neon prompt colors, and
  responsive mobile styling.
- Commands for `welcome`, `banner`, `help`, `about`, `projects`, `socials`,
  `education`, `themes`, `theme`, `history`, `echo`, `pwd`, `whoami`, `email`,
  `gui`, `repo`, `home`, and `clear`.
- Keyboard support for autocomplete, command history, input clearing, and
  terminal clearing.
- PWA/offline generation through `vite-plugin-pwa`.
- Vitest + React Testing Library coverage for terminal behavior.
- GitHub Actions CI with Bun install, format check, lint, tests, and build.

## Tech Stack

- Runtime and package manager: [Bun](https://bun.sh/)
- Frontend: [React](https://react.dev/) and
  [TypeScript](https://www.typescriptlang.org/)
- Build: [Vite](https://vitejs.dev/)
- Styling: [styled-components](https://styled-components.com/)
- Testing: [Vitest](https://vitest.dev/) and
  [React Testing Library](https://testing-library.com/)
- PWA: [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)

## Commands

```bash
bun install
bun run dev
bun run format
bun run format:check
bun run lint
bun run test:once
bun run build
bun run preview
```

## Customize

Portfolio content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
Update the profile, projects, socials, education items, URLs, and command
metadata there.

Theme tokens live in
[`src/components/styles/themes.ts`](src/components/styles/themes.ts). The
default theme is `cyberpunk`, with additional `green`, `light`, `blue-matrix`,
`espresso`, and `ubuntu` schemes.

## CI

The workflow in [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on
pushes and pull requests:

```bash
bun install --frozen-lockfile
bun run format:check
bun run lint
bun run test:once
bun run build
```

## Credits

Built with inspiration from:

- [satnaing/terminal-portfolio](https://github.com/satnaing/terminal-portfolio)
- [dabit3/terminal-portfolio](https://github.com/dabit3/terminal-portfolio)
