# Services

## U1 — Report service (`app/services/report_service.py`, new)
- **Responsibility:** assemble the overdue report. It is the only place that joins the repository result with the overdue rule.
- **Orchestration:**
  1. The router validates `limit` and `offset` and checks the role.
  2. The router gets today's date from the existing clock, in the same timezone handling that `days_overdue` uses.
  3. The service calls `loans_repository.list_overdue(db, today, limit, offset)`. The database filters, orders and pages, and returns `total`.
  4. For each row the service calls `fine_service.days_overdue(due_at, now)`.
  5. The service returns `OverdueLoansPage {items, total, limit, offset}`.
- **Rule:** the SQL filter must match `days_overdue` exactly. A loan is selected only when its due date is before today's date, in calendar days. It is not `due_at < now`. A loan due earlier today is excluded from `items` and from `total`.
- **Most-borrowed:** keeps its existing logic. Only the guard changes, so no new service is needed.

## U2 — Frontend services
There is no service layer on the site beyond the API client and the auth context.
- **API client:** the only code that calls `fetch`. It owns the base URL, the bearer header and 401 handling.
- **Auth context:** the only code that touches the token. It stores it in memory and sessionStorage, and clears both on logout, on 401 and when the tab closes.
