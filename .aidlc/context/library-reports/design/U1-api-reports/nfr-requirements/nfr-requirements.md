# NFR Requirements - U1-api-reports

Source: approved answers in `plans/U1-api-reports-nfr-requirements-plan.md`, functional design for U1, `specs.md`.

## Performance and scalability
- NFR-U1-1: Overdue endpoint handles up to about 10,000 loans; p95 under 500 ms.
- NFR-U1-2: Filtering, ordering and paging (and `total`) are done in SQL, never in Python after loading all rows.
- NFR-U1-3: No schema change and no migration. No new index. If NFR-U1-1 is missed, an index on the returned-at and due-at columns is revisited later.

## Security
- NFR-U1-4: Both report endpoints use the existing `require_role` for librarian and admin only. Member gets 403; missing or invalid token gets 401.
- NFR-U1-5: CORS uses the existing `CORSMiddleware` settings, with no wildcard. Allowed origins come from `CORS_ORIGINS` in `app/core/config.py` (not the duplicate `app/config.py`). Default value is BOTH `http://localhost:5173` (existing library-web) and `http://localhost:5174` (reports site), as FR-API-4, US-3 and BR-10 state. The Authorization header stays allowed. Only `app/core/config.py` is edited for CORS.

## Privacy
- NFR-U1-6: Role checks are the only access control. Member names and other personal data are never written to logs. No audit-log entry per read.

## Reliability and maintainability
- NFR-U1-7: Overdue rule is computed once (shared "today" with `fine_service.days_overdue`), so the SQL filter and `days_overdue` cannot disagree.
- NFR-U1-8: Follow the existing router, service and repository layering and naming.

## Testing and quality
- NFR-U1-9: The existing suite stays green.
- NFR-U1-10: New tests for both endpoints cover 200, 401, 403, paging (including offset past `total`), empty result, and the loan-due-earlier-today boundary.
- NFR-U1-11: The old librarian-gets-403 most-borrowed test is updated to expect 200, not deleted. A member still gets 403.

## Not applicable
Availability and disaster recovery: unchanged from the existing API. No new infrastructure.
