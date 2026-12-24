# System Architecture

## System Overview
Layered FastAPI monolith: routers -> services -> repositories -> SQLAlchemy models (SQLite default, PostgreSQL driver present). JWT bearer auth (`/api/auth/login`, `/api/auth/me`).

## Architecture Diagram
```mermaid
flowchart TD
  Routers --> Services --> Repositories --> DB[(SQL DB)]
  Routers --> Deps[core.deps auth and roles]
  Main[main.py CORS and lifespan] --> Routers
```

## Component Descriptions
- **routers**: auth, books, loans, reservations, fines, reports.
- **services**: auth, catalogue, lending, reservation, fine, report.
- **repositories**: books, loans, fines, reservations, users.
- **core**: config, db, deps (role guards), security (JWT), clock, migrations, seed.

## Data Flow
```mermaid
sequenceDiagram
  Client->>API: POST /api/auth/login
  API-->>Client: access_token + user(role)
  Client->>API: GET /api/reports/most-borrowed (Bearer)
  API->>API: require_admin
  API-->>Client: ranked books
```

## Integration Points
- **External APIs**: none. **Databases**: SQLite / PostgreSQL. **Third-party**: none.
- **CORS**: allowed origins from `CORS_ORIGINS` env (default `http://localhost:5173`); a separate website origin must be added.

## Infrastructure Components
- None in repo beyond a GitHub workflow folder; no Docker/Terraform.
