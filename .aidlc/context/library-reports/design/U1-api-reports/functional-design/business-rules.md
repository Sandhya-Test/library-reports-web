# Business Rules: U1-api-reports

| ID | Rule |
|---|---|
| BR-1 | A loan is overdue when it is not returned and its due date (calendar day) is before `today`, where `today` is the exact date `fine_service.days_overdue` uses. A loan due earlier today is not overdue and not counted. |
| BR-2 | There is one overdue rule. The SQL filter and `days_overdue` use the same `today`; no second calculation. |
| BR-3 | Overdue loans of every member are listed regardless of member status. |
| BR-4 | Roles: librarian and admin see all members' overdue loans; member gets 403; no token gets 401. |
| BR-5 | Ordering: `due_at` ascending, then loan id ascending. |
| BR-6 | Paging: `limit` default 20, minimum 1, maximum 100; `offset` default 0, minimum 0. Out of range -> 422. |
| BR-7 | `total` is the count of all overdue loans before paging. |
| BR-8 | `offset` beyond `total` -> 200, empty `items`, real `total`. |
| BR-9 | Most-borrowed: admin and librarian allowed, member 403; ranking, ties, `limit` and response shape unchanged (FR-API-3). |
| BR-10 | Default CORS origins are 5173 and 5174; `CORS_ORIGINS` overrides; edit only `app/core/config.py`. |
| BR-11 | Record lookups: both reports take no ID or name from the user; nothing is looked up by user input. |
| BR-12 | Other endpoints (including `/api/loans/active`) stay unchanged. |
| BR-13 | The most-borrowed `limit` default and maximum are read from the existing code in Build and recorded in `code-map.md` (open contract point from architecture). |
