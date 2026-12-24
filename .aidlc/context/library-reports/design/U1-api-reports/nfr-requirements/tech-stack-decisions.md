# Tech Stack Decisions - U1-api-reports

The existing Library API stack is kept. No new technology or dependency is introduced.

| Area | Decision | Rationale |
|---|---|---|
| Framework | Existing FastAPI app | Reports are added to the current routers |
| Data access | Existing repository layer and ORM; SQL filter, order and count | Meets NFR-U1-1 and NFR-U1-2 |
| Database | Existing database, no migration, no new index | Small data; revisit only if the target is missed |
| Authorization | Existing `require_role` | Same pattern as other endpoints |
| CORS | Existing `CORSMiddleware`, `CORS_ORIGINS` in `app/core/config.py`, default `http://localhost:5173,http://localhost:5174` | Least access that works; no wildcard |
| Testing | Existing test framework and fixtures | Keeps the suite consistent |
| Dependencies | None added | Nothing needs a new package |
