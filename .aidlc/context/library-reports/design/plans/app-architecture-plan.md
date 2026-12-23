# Application Design Plan

Scope: two units. U1 changes the existing Library API. U2 is a new React site in `library-reports-web`. Inputs: `specs.md`, `stories.md`, `unit-of-work.md`.

## Steps
- [ ] Generate components.md with component definitions and responsibilities
- [ ] Generate component-methods.md with method signatures
- [ ] Generate services.md with service definitions and orchestration
- [ ] Generate component-dependency.md with dependencies and communication patterns
- [ ] Generate code-map.md with the exact files, data, API fields and conventions for both units
- [ ] Generate app-architecture.md consolidating the above
- [ ] Validate design completeness and consistency

## Questions

## Question 1
Where should the overdue-loans query live in the API?

A) A new method in the existing loans repository, with a thin report service that applies `fine_service.days_overdue` (Recommended — follows the existing router/service/repository layering and keeps one overdue rule)

B) Directly in the reports router with an inline query

C) A new dedicated reports repository module

D) Other (please describe after [Answer]: tag below)

[Answer]: A) A new method in the existing loans repository, with a thin report service that applies `fine_service.days_overdue` (Recommended — follows the existing router/service/repository layering and keeps one overdue rule)

## Question 2
How should the overdue filter and `days_overdue` be computed?

A) Select open loans past due in SQL, so `total` and paging are done by the database, then compute `days_overdue` per row with `fine_service.days_overdue` (Recommended — efficient as data grows and reuses the single overdue rule)

B) Load all open loans and filter and page in Python — ⚠ slow as data grows

C) Compute `days_overdue` in SQL with a second date calculation — ⚠ duplicates the overdue rule

D) Other (please describe after [Answer]: tag below)

[Answer]: A, with one rule: the SQL filter must match fine_service.days_overdue exactly — a loan is selected only when its due date is before today's date from the existing clock (calendar days, same timezone handling as days_overdue), not due_at < now. Order by due_at ascending (same as most days overdue first, then loan id). Add a test that a loan due earlier today is not in the list and not in total.

## Question 3
How should the website be structured internally?

A) Layered folders: `src/api` (typed fetch client), `src/auth` (context and role gate), `src/components`, `src/pages`, `src/theme` (tokens) (Recommended — matches the unit plan and keeps components small)

B) Feature folders (`features/overdue`, `features/most-borrowed`) each holding their own api, components and page

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Layered folders: `src/api` (typed fetch client), `src/auth` (context and role gate), `src/components`, `src/pages`, `src/theme` (tokens) (Recommended — matches the unit plan and keeps components small)

## Question 4
Which data-fetching and routing approach should the website use?

A) React Router plus a small custom `useApi` hook with loading, empty and error states, with no extra data library (Recommended — only two read-only reports, so the lightest option fits)

B) React Router plus TanStack Query for caching and retries

C) Other (please describe after [Answer]: tag below)

[Answer]: A) React Router plus a small custom `useApi` hook with loading, empty and error states, with no extra data library (Recommended — only two read-only reports, so the lightest option fits)
