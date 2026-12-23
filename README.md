# Library Reports Web

React + TypeScript + Vite front end for the librarian reports (overdue loans, most borrowed).

## Run

```
npm install
npm run dev        # http://localhost:5174
```

The API base URL comes from `VITE_API_BASE_URL` (default `http://localhost:8000`, the library API). Copy `.env.example` to `.env` to change it.

## Scripts

- `npm run dev` - start the dev server on port 5174
- `npm run build` - typecheck and build
- `npm test` - run unit tests (Vitest, jsdom)
- `npm run lint` - ESLint (`eslint .`)
- `npm run typecheck` - `tsc --noEmit`

## Routes

- `/` redirects to `/overdue`
- `/overdue` - overdue loans
- `/most-borrowed` - most borrowed titles

## Styling

Component styles are CSS modules that use only the variables in `src/theme/tokens.css` (light and dark themes). The signature element is the thin teal bookmark ribbon on page headers and empty-state illustrations.
