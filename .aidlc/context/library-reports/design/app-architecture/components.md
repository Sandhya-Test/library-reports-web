# Components

Two units. U1 changes the existing Library API (this repository). U2 is a new React site in `library-reports-web`.

## U1 — Library API (existing, extended)

| Component | Location | Status | Responsibility |
|---|---|---|---|
| Reports router | `app/routers/reports.py` | Modified | Hosts `GET /api/reports/overdue-loans` (new) and `GET /api/reports/most-borrowed` (guard widened to admin and librarian). Validates query params, applies `require_role`, delegates to the service. |
| Report service | `app/services/report_service.py` | New | Thin orchestration for the overdue report. Gets the page and total from the loans repository, then applies `fine_service.days_overdue` to each row. Builds `{items, total, limit, offset}`. |
| Loans repository | `app/repositories/loans.py` | Modified | New method `list_overdue(today, limit, offset)`. Selects open loans due before today's date in SQL, joins user and book, orders by `due_at` ascending then loan id, and returns the page plus the total count. |
| Fine service | `app/services/fine_service.py` | Unchanged | `days_overdue(due_at, now)` is the single overdue rule. |
| Schemas | `app/schemas.py` | Modified | New `OverdueLoanOut` and `OverdueLoansPage`. |
| Role guard | `app/core/deps.py` | Unchanged | `require_role` is reused for librarian and admin. |
| Settings | `app/core/config.py` | Modified | Default `CORS_ORIGINS` gains `http://localhost:5174`. `app/config.py` (duplicate) is not touched. |
| Tests | `tests/` | Modified and new | Overdue endpoint tests. The existing librarian-403 most-borrowed test is updated to 200, not deleted. |

## U2 — Reports website (new repository, layered folders)

| Component | Location | Responsibility |
|---|---|---|
| App shell | `src/components/AppShell.tsx` | Persistent navigation, page header, signed-in user and role, sign-out control. |
| Typed API client | `src/api/client.ts`, `src/api/types.ts` | Fetch wrapper that reads the base URL from env, adds the bearer token and maps a 401 to a sign-out. Typed responses. |
| Auth context | `src/auth/AuthContext.tsx` | Holds the token and user in memory with sessionStorage. Provides `login` and `logout`. Never uses localStorage. |
| Role gate | `src/auth/RoleGate.tsx` | Allows librarian and admin. Shows the access-denied view for a member and redirects unauthenticated users to sign-in. |
| `useApi` hook | `src/api/useApi.ts` | Small custom hook returning `{data, loading, error, reload}`. No extra data library. |
| Data table | `src/components/DataTable.tsx` | Rich table with sticky header, skeleton rows, and empty and error slots. |
| State views | `src/components/StateViews.tsx` | Designed loading, empty and error views. |
| Pager | `src/components/Pager.tsx` | Paging driven by `total`, `limit`, `offset`. |
| Status chip | `src/components/DaysOverdueChip.tsx` | Severity chip for days overdue. |
| Sign-in page | `src/pages/LoginPage.tsx` | Credential form with inline validation. Calls `POST /api/auth/login`. |
| Access denied page | `src/pages/AccessDeniedPage.tsx` | Shown to members. No report data is requested. |
| Overdue page | `src/pages/OverdueLoansPage.tsx` | Overdue table with paging. |
| Most-borrowed page | `src/pages/MostBorrowedPage.tsx` | Ranked list with a top-N selector. |
| Theme tokens | `src/theme/tokens.css`, `src/theme/theme.ts` | Visual identity tokens, the only source of colour, type and spacing. |
