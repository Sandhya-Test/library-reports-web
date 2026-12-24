# Application Architecture

Consolidates [components](components.md), [component methods](component-methods.md), [services](services.md) and [dependencies](component-dependency.md). The exact files, data and API fields are in [code-map](code-map.md).

## Overview
- **U1, Library API:** a new overdue-loans report, most-borrowed opened to librarians, and `http://localhost:5174` in the default CORS origins.
- **U2, Reports website:** a new React and TypeScript site in `library-reports-web`. It has sign-in, a role gate, an overdue page and a most-borrowed page.
- The two units talk over HTTP with a bearer token and share no code. U1 is built first.

## Decisions (from the plan answers)
| # | Decision |
|---|---|
| 1 | The overdue query is a new method in the existing loans repository. A thin report service applies `fine_service.days_overdue`. |
| 2 | Overdue rows are selected in SQL, so `total` and paging come from the database. The filter is "due date before today's date" in calendar days, matching `days_overdue`, and not `due_at < now`. Order is `due_at` ascending, then loan id. A test shows a loan due earlier today is not listed and not counted. |
| 3 | The site uses layered folders: `api`, `auth`, `components`, `pages`, `theme`. |
| 4 | The site uses React Router and a custom `useApi` hook, with no data library. |

## U1 structure
```
Reports router (require_role: librarian, admin)
   -> Report service
        -> Loans repository.list_overdue (SQL filter, order, page, total)
        -> fine_service.days_overdue (per row)
   <- OverdueLoansPage {items, total, limit, offset}
```

## U2 structure
```
main -> App (routes) -> AuthContext -> RoleGate -> AppShell -> pages
pages -> useApi -> api client -> Library API
```

## Cross-cutting
- **Security:** role checks run on the server for both reports. The token lives in memory and sessionStorage only. CORS is limited to the allow-list in `CORS_ORIGINS`.
- **Performance:** the overdue query is paged and filtered in the database.
- **UI:** an app shell, a visual identity in design tokens, rich tables, skeleton loading and designed empty, error and expired-session states.
- **Out of scope:** the duplicate `app/config.py`. `/api/loans/active` stays unchanged.

## Open assumption
The exact names of existing loan columns, the login response fields and the existing most-borrowed access test are read from the real code in Build. The design does not guess them.
