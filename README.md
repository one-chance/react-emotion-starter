# React-Emotion-Starter

This starter provides a minimal setup for creating a react application.

### 👉 [View Demo and Document](https://dx30rj3h3cqsq.cloudfront.net)

## Quick Start

Use Node.js 22.22.0 or later and pnpm 12.30.1.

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

- `pnpm lint` checks code with Oxlint and formatting with Oxfmt.
- `pnpm format` formats files and sorts imports.
- `pnpm typecheck` checks the app and Vite configuration.
- `pnpm build` runs type checks and creates the production bundle in `dist/`.
- `pnpm preview` serves the production build locally.

Configure path aliases in `tsconfig.paths.json`. Vite reads them directly.
For editor integration, enable the Oxc extension and use Oxfmt as the formatter.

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
  ├─ input         # Button, Input, Select, TextArea, TextField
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
