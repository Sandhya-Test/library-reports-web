# Library Reports Web

React + TypeScript + Vite front end for the librarian reports (overdue loans, most borrowed).

## Setup

Prerequisites: Node.js 20 or newer and npm.

```
npm install
cp .env.example .env
```

Environment variables:

| Variable | Example | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000` | Base URL of the Library API (this is the default if unset) |

## Run

```
npm run dev
```

Open http://localhost:5174 (the port is fixed; the server fails if it is taken). `/` redirects to `/overdue`; the other route is `/most-borrowed`.

## Test

```
npm test
npm run lint
npm run typecheck
```

- `npm test` runs Vitest with Testing Library (jsdom)
- `npm run lint` runs ESLint (`eslint .`)
- `npm run typecheck` runs `tsc --noEmit`
- `npm run build` typechecks and builds for production

## Styling

Component styles are CSS modules that use only the variables in `src/theme/tokens.css` (light and dark themes). The signature element is the thin teal bookmark ribbon on page headers and empty-state illustrations.
