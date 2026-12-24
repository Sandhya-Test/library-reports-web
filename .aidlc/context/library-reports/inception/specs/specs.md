# Specification: Library Reports Website

## 1. Overview
A separate reports website for librarians, built from scratch in the new repository `https://github.com/Sandhya-Test/library-reports-web`. The Library API (this repository) supplies any data the site lacks. Librarians sign in with their existing Library API accounts.

## 2. Scope
### In scope
- Reports website (React + TypeScript, Vite) with sign-in, overdue loans report and most-borrowed books report.
- Library API changes: new overdue-loans endpoint, most-borrowed opened to librarians, default CORS origin for the site.

### Out of scope
- New account types or registration; changes to the existing `/api/loans/active` response; time-window filters for most-borrowed; persistent (localStorage) sessions.

## 3. Functional Requirements

### Library API (this repository)
- **FR-API-1** New `GET /api/reports/overdue-loans`, accessible to librarian and admin roles only. It returns only overdue loans, using the existing overdue rule (`fine_service.days_overdue`). Each item has: member full name, member username, book title, due date, `days_overdue`.
- **FR-API-2** Overdue list is ordered by most days overdue first and paginated with `limit`/`offset`. The response shape is `{items, total, limit, offset}`: `items` is the page of overdue loans, `total` is the count of all overdue loans (before paging), and `limit`/`offset` echo the values applied.
- **FR-API-3** `GET /api/reports/most-borrowed` allows both admin and librarian (previously admin only). The all-time ranking and selectable top-N `limit` stay as they are. Members remain denied.
- **FR-API-4** CORS: keep the existing `CORSMiddleware` driven by the `CORS_ORIGINS` environment variable. Add `http://localhost:5174` to the default value (alongside `http://localhost:5173`). Deployed origins are set via the variable. No new mechanism.
- **FR-API-5** `/api/loans/active` and other existing endpoints are unchanged.

### Reports website
- **FR-WEB-1** Sign-in form calls `POST /api/auth/login` with Library API credentials.
- **FR-WEB-2** Only librarian and admin roles may use the site. A member who signs in sees an "access denied" message and no report data.
- **FR-WEB-3** Session: bearer token kept in memory/sessionStorage only. The user is signed out on a 401 response or when the tab closes. A sign-out control is provided.
- **FR-WEB-4** Overdue loans report: table with member, title, due date and days overdue, sorted most overdue first, with paging through limit/offset using `total`.
- **FR-WEB-5** Most-borrowed books report: ranked list of titles with borrow counts, all time, with a selectable top-N limit.
- **FR-WEB-6** Loading, empty and error states are designed for each report (no data, API failure, expired session).
- **FR-WEB-7** API base URL is configurable (environment variable); dev server runs on port 5174.

## 4. Non-Functional Requirements
- **Security**: role enforcement on the API (server-side) for both reports; no token in localStorage; CORS limited to the configured allow-list.
- **Performance**: the overdue query must be paginated and efficient as data grows.
- **Quality**: API changes covered by automated tests (role access, overdue rule, ordering, paging). Website tested with Vitest and Testing Library.
- **UI**: meets the Moderate-tier enterprise UI baseline (app shell, own visual identity tokens, rich tables, skeleton loading, designed states).
- **Documentation**: the site's README covers install, run and test commands.

## 5. Technology
- Website: React + TypeScript, Vite, dev server port 5174, Vitest + Testing Library.
- API: existing Library API stack (FastAPI; `app/main.py`).

## 6. Fit with the existing code
How this specification meets the current Library API codebase (from the reverse-engineering assessment).

| Existing element | Where | Current state | What this spec does with it |
|---|---|---|---|
| Most-borrowed endpoint and its role guard | `app/routers/reports.py` (`GET /api/reports/most-borrowed`), guarded by `require_admin`; comment cites story US-12 | Admin only; librarians get 403 | Change the guard to allow admin and librarian (FR-API-3). Ranking, `limit` and response shape unchanged. Update the US-12 comment. |
| Existing test expecting librarians get 403 | pytest suite in `tests/` covering most-borrowed access | Asserts a librarian receives 403 | **Update, do not delete**: it now asserts a librarian gets 200, and keep or add assertions that a member still gets 403 and an unauthenticated caller gets 401. |
| `fine_service.days_overdue(due_at, now)` | `app/services/fine_service.py` | Calendar-day overdue rule, used by `GET /api/loans` (`MyLoanOut`) | Reuse as the single source of truth for "overdue" and `days_overdue` (FR-API-1). No second overdue calculation. |
| `User.full_name` | `app/models.py` (`User`); returned by `/api/auth/login` | Available on the member record | Source of the member full name in each overdue item. `/api/loans/active` lacks it, hence the new endpoint. |
| `require_role` | `app/core/deps.py` (alongside `require_admin`, `require_librarian`) | Dependency-injected role guard | Use `require_role` with librarian and admin for the new overdue endpoint and the opened most-borrowed endpoint. |
| `CORSMiddleware` with `CORS_ORIGINS` | `app/main.py` registers the middleware; setting lives in `app/core/config.py` | Default allows `http://localhost:5173` only | Add `http://localhost:5174` to the default in **`app/core/config.py`** (FR-API-4). Do **not** edit the duplicate `app/config.py`, which is a known technical debt and is out of scope. |
| `/api/loans/active` | `app/routers/loans.py` | No `days_overdue`, no member full name, includes non-overdue loans | Left unchanged (FR-API-5); the new reports endpoint is added instead. |
| Router/service/repository layering | `app/routers`, `app/services`, `app/repositories/loans.py` | Established pattern | New overdue endpoint follows it: route in `app/routers/reports.py`, query in the loans repository, new schema in `app/schemas.py`. |
| New reports repository | `https://github.com/Sandhya-Test/library-reports-web` | Empty | Website is built from scratch there; nothing to reconcile with existing code. |

## 7. Decisions (from clarification)
| # | Decision |
|---|---|
| Q1 | Keep the existing CORS mechanism; add `http://localhost:5174` to the default `CORS_ORIGINS` |
| Q2 | Allow admin and librarian on the existing most-borrowed endpoint |
| Q3 | New `GET /api/reports/overdue-loans` |
| Q4 | Most days overdue first, limit/offset paging |
| Q5 | Most-borrowed all time, selectable top-N |
| Q6 | React + TypeScript + Vite, port 5174, Vitest and Testing Library, README |
| Q7 | Librarians and admins allowed; members see access denied |
| Q8 | Token in memory/sessionStorage, sign out on 401 or tab close |

## 8. Assumptions
- Two deliverables across two repositories: API changes here, the website in the new repository.
- The existing overdue rule in the API is the single source of truth for "overdue" and `days_overdue`.
- The exact name of the existing most-borrowed access test is located during Build; it is updated in place.
