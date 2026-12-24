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

Open http://localhost:5174 (the port is fixed; the server fails if it is taken). Signed-out visitors are sent to `/signin`; after sign-in `/` redirects to `/overdue`, and the other report route is `/most-borrowed`.

## Sign in

The site signs in with your Library API account (`POST /api/auth/login`), so start the Library API first and use an existing account.

- Librarians and admins can sign in and see the reports.
- Members are told access is denied and see no report data.
- The token is kept in `sessionStorage` only (never `localStorage`), so closing the tab ends the session.
- If the API ever answers 401, you are signed out and see "Your session has expired" with a button to sign in again.
- Use "Sign out" in the side navigation to end the session.

The Library API must allow this site's origin (`http://localhost:5174`) in its `CORS_ORIGINS`.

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

Component styles are CSS modules that use only the variables in `src/theme/tokens.css` (light and dark themes). The signature element is the thin teal bookmark ribbon on page headers, empty-state illustrations and the sign-in card.
