# Business Logic Model: U1-api-reports

Stories: US-1, US-2, US-3. Technology-agnostic flows.

## Flow 1: List overdue loans (US-1)
1. Request arrives with a bearer token, optional `limit` (default 20, 1..100) and `offset` (default 0, >= 0).
2. Authentication: no or invalid token -> 401.
3. Authorisation: role must be librarian or admin; member -> 403.
4. Validate `limit` and `offset`; invalid -> 422 (FastAPI validation, `detail` is a list).
5. Determine `today` = exactly the date that `fine_service.days_overdue` uses. Build reads it from `app/services/fine_service.py`; it is not assumed to be UTC. The same value feeds the SQL filter and `days_overdue`.
6. Select loans that are not returned and whose due date (calendar day) is before `today`. Member status is ignored (inactive members included).
7. `total` = count of those loans before paging.
8. Order by `due_at` ascending, then loan id ascending (most overdue first, stable).
9. Apply `offset` and `limit`.
10. For each loan, join member (`full_name`, `username`) and book `title`; set `days_overdue` by calling `fine_service.days_overdue` (no second calculation).
11. Return `{items, total, limit, offset}`. Offset beyond `total` returns 200 with empty `items` and the real `total`.

## Flow 2: Most-borrowed access (US-2)
1. Same authentication step; role must be admin or librarian (guard widened from admin-only); member -> 403.
2. Ranking logic, `limit` handling and the response (bare array) are unchanged, including tie order.
3. The existing librarian-expects-403 test is updated in place to expect 200; a member-403 assertion remains.

## Flow 3: CORS default (US-3)
1. Default allowed origins = `http://localhost:5173` and `http://localhost:5174`, in `app/core/config.py` only.
2. `CORS_ORIGINS` env value overrides the default. Origins not in the list get no `Access-Control-Allow-Origin` header.
3. Existing `CORSMiddleware` is reused; the duplicate `app/config.py` is not touched.

## Error summary
| Case | Status | detail |
|---|---|---|
| No or bad token | 401 | string |
| Member role | 403 | string |
| Bad limit/offset | 422 | list of `{loc, msg, type}` |
