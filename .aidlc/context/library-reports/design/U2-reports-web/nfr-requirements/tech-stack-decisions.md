# Tech Stack Decisions - U2-reports-web

| Area | Decision | Rationale |
|---|---|---|
| Language and UI | React with TypeScript | Specified in `specs.md` |
| Build and dev server | Vite, port 5174, `strictPort: true` | Specified; matches the API's CORS default |
| Styling | Plain CSS tokens with CSS modules, light and dark themes | Approved in Functional Design; keeps the bundle small |
| Data fetching | Approved approach from the architecture plan, typed against the contracts in `code-map.md` | Website has no API code, so types come from that file |
| Token storage | In memory plus `sessionStorage` | NFR-U2-3 |
| Configuration | `VITE_API_BASE_URL` build-time variable, `.env.example` | NFR-U2-9 |
| Unit testing | Vitest and Testing Library | NFR-U2-11 |
| Lint and types | ESLint and `tsc` | NFR-U2-12 |
| Coverage | At least 80% | NFR-U2-12 |
| Browsers | Latest two of Chrome, Edge, Firefox, Safari | NFR-U2-8 |
