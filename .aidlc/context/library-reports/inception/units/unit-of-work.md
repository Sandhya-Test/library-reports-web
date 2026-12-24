# Units of Work

Two units, built in order: U1 first, then U2 (website stories depend on the new endpoints and the CORS default).

## U1-api-reports — Library API changes
- **Type**: Module changes inside the existing FastAPI service (brownfield)
- **Repository**: this repository (Library API)
- **Stories**: US-1, US-2, US-3
- **Responsibilities**:
  - New `GET /api/reports/overdue-loans` (librarian/admin) returning `{items, total, limit, offset}`, using `fine_service.days_overdue`
  - Open `GET /api/reports/most-borrowed` to librarians (update the existing librarian-403 test in place; member stays 403)
  - Add `http://localhost:5174` to default `CORS_ORIGINS` in `app/core/config.py`
- **Code organisation**: existing layout. Router `app/routers/reports.py`, loans repository query, schemas in `app/schemas.py`, settings in `app/core/config.py` (not the duplicate `app/config.py`), tests alongside existing tests.
- **Design folder**: `design/U1-api-reports/`

## U2-reports-web — Librarian reports website
- **Type**: New standalone single-page app (greenfield)
- **Repository**: `Sandhya-Test/library-reports-web` (new, empty), kept separate from the API
- **Stories**: US-4, US-5, US-6, US-7
- **Responsibilities**: Vite + React + TypeScript site on port 5174 (strictPort); app shell, design tokens, light/dark themes and reusable states; sign-in and role gate; overdue loans report; most-borrowed report
- **Code organisation**: single package at the repository root: `src/` (api client, auth, components, pages, theme tokens), tests with Vitest + Testing Library, `.env.example`, README
- **Design folder**: `design/U2-reports-web/`

## Communication
The website calls the Library API over HTTP with the librarian's existing bearer token (`POST /api/auth/login`, then bearer on report calls). No shared code or generated client.
