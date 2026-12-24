# NFR Requirements Plan - U1-api-reports

## Steps
- [ ] Analyze U1 functional design (overdue endpoint, most-borrowed opened to librarians, CORS default)
- [ ] Collect answers to the questions below
- [ ] Generate `nfr-requirements.md`
- [ ] Generate `tech-stack-decisions.md` (existing stack is kept; no new technology is introduced)

## Questions

## Question 1
How many loans might the overdue query scan, and how fast must the overdue endpoint answer?

A) Up to about 10,000 loans; 95% of requests under 500 ms (Recommended — fits a small library on the existing database, with the filter and ordering done in SQL)

B) Up to about 100,000 loans; 95% of requests under 300 ms

C) No stated target; just keep it reasonable

D) Other (please describe after [Answer]: tag below)

[Answer]: A) Up to about 10,000 loans; 95% of requests under 500 ms (Recommended — fits a small library on the existing database, with the filter and ordering done in SQL)

## Question 2
Should the overdue query get a new database index (for example on the returned-at and due-at columns)?

A) No schema change; rely on the existing indexes and revisit only if the target in Question 1 is missed (Recommended — the spec adds no migration and the data is small)

B) Add an index through a migration now

C) Other (please describe after [Answer]: tag below)

[Answer]: A) No schema change; rely on the existing indexes and revisit only if the target in Question 1 is missed (Recommended — the spec adds no migration and the data is small)

## Question 3
Who may call the two report endpoints, and what happens to everyone else?

A) Librarian and admin only; a member gets 403 and a missing or invalid token gets 401, using the existing `require_role` (Recommended — matches the approved business rules)

B) Any signed-in user

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Librarian and admin only; a member gets 403 and a missing or invalid token gets 401, using the existing `require_role` (Recommended — matches the approved business rules)

## Question 4
Does the report data need any privacy handling beyond role checks (it shows member names)?

A) No. Role checks are enough, and member names are not written to logs (Recommended — keeps personal data out of logs with no extra work)

B) Also record an audit-log entry each time a report is read

C) Other (please describe after [Answer]: tag below)

[Answer]: A) No. Role checks are enough, and member names are not written to logs (Recommended — keeps personal data out of logs with no extra work)

## Question 5
How should CORS be configured for the reports site?

A) Allow only the origins listed in `CORS_ORIGINS`, defaulting to `http://localhost:5174`, with the Authorization header allowed and no wildcard (Recommended — least access that still works, and production origins are set by config)

B) Allow all origins

C) Other (please describe after [Answer]: tag below)

[Answer]: A, but the default CORS_ORIGINS is BOTH http://localhost:5173 (the existing library-web) and http://localhost:5174, as FR-API-4, US-3 and Functional Design BR-10 state. Keep the existing CORSMiddleware settings, add no wildcard, and edit only app/core/config.py.

## Question 6
What test and quality bar applies to the U1 changes?

A) Keep the existing suite green, add tests for both endpoints (200, 401, 403, paging, empty result, the earlier-today boundary), and update the old librarian-403 test (Recommended — covers every acceptance criterion)

B) Only add tests for the new overdue endpoint

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Keep the existing suite green, add tests for both endpoints (200, 401, 403, paging, empty result, the earlier-today boundary), and update the old librarian-403 test (Recommended — covers every acceptance criterion)
