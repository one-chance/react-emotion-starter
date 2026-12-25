# React-Emotion-Starter

This starter provides a minimal setup for creating a react application.

### 👉 [View Demo and Document](https://dx30rj3h3cqsq.cloudfront.net)

## Quick Start

Use Node.js 22.22.0 or later and pnpm 12.30.1. The CLI includes a snapshot of the app and its lockfile. It creates a private project in a new directory and installs dependencies with pnpm.

```
pnpm dlx react-emotion-starter my-app
cd my-app
pnpm dev
```

For a local checkout, install the locked dependencies with pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Development

- `pnpm lint` runs type-aware Oxlint checks and formatting with Oxfmt.
- `pnpm format` formats files and sorts imports.
- `pnpm typecheck` checks the app and Vite configuration.
- `pnpm build` runs type checks and creates the production bundle in `dist/`.
- `pnpm preview` serves the production build locally.

Configure path aliases in `tsconfig.paths.json`. Vite reads them directly.
For editor integration, enable the Oxc extension and use Oxfmt as the formatter.

## Styling

Import tokens from `@styles/index`. The palette in `src/styles/tokens/colors.ts` defines both CSS variables and the corresponding `Colors` entries. Shared components use `splitBoxProps` and `splitTextProps` to keep styling props off DOM elements. Numeric dimensions use pixels and accept zero.

## Packaging the CLI

Run `pnpm build:cli` to type-check and build the app, then package the CLI and its template in `dist-cli/`. Run `npm pack ./dist-cli` to inspect the tarball locally. The repository root is private. For a new release, update the root version, rebuild and publish from `dist-cli/` with `npm publish ./dist-cli --access public`.

## Tech Stack

- React 19, TypeScript 7, Emotion, Jotai, TanStack Query
- React Router 8, Vite 8, i18next, Oxlint, Oxfmt

## Folder Structure

```
src
├─ apis          # API calls
├─ assets        # Static assets
├─ components    # Reusable components
├─ constants     # Reusable constants
├─ hooks         # Custom hooks
├─ interfaces    # Type definitions
├─ locales       # Localization
├─ pages         # Page components
├─ routes        # Routes configuration
├─ states        # Global states
├─ styles        # Global styles
└─ utils         # Utility functions
```

## Common Components

```
components
└─shared
  ├─ input         # Button, Input, Select, Textarea, TextField
  ├─ layout        # Box, Flex, Grid
  ├─ media         # Icon, Image, Svg
  ├─ navigation    # Link, NavLink, Pagination
  └─ typography    # Label, Heading, Paragraph, Text
```

## License

MIT License

## Author

Github: [one-chance](https://github.com/one-chance)<br/>
Email: woody.front@gmail.com
