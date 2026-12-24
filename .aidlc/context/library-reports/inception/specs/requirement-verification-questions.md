# Requirements Clarification Questions

## Question 1
The reports website must call the Library API from a browser on a different origin. How should the allowed origin(s) be set? (Today the API has no CORS configuration.)

A) A configurable allow-list of origins via an environment variable, defaulting to the local dev URL (Recommended — works for dev and production without code changes)

B) Allow all origins (*) — ⚠ any website could call the API with a librarian's token

C) One hard-coded origin

D) Other (please describe after [Answer]: tag below)

[Answer]: The API already has CORS: CORSMiddleware in app/main.py reads the CORS_ORIGINS environment variable (default http://localhost:5173). Keep that mechanism, no new one. The reports website runs locally on port 5174 (5173 is library-web), so add http://localhost:5174 to the default CORS_ORIGINS; deployed origins are set through the variable.

## Question 2
The most-borrowed endpoint is admin-only today (`GET /api/reports/most-borrowed`). Librarians must see it. What should change?

A) Allow both admin and librarian on the existing endpoint (Recommended — smallest change, no duplicate logic; admins keep access)

B) Add a separate librarian endpoint and leave the admin one unchanged

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Allow both admin and librarian on the existing endpoint (Recommended — smallest change, no duplicate logic; admins keep access)

## Question 3
Overdue loans need member, title, due date and days overdue, but `GET /api/loans/active` has no days_overdue, only a member username, and includes non-overdue loans. How should the API provide this?

A) New librarian/admin endpoint `GET /api/reports/overdue-loans` returning only overdue loans with member full name and username, title, due date and days_overdue using the existing overdue rule (Recommended — purpose-built, leaves existing behaviour unchanged)

B) Extend `/api/loans/active` with extra fields and a filter — ⚠ changes the response of an existing endpoint other clients use

C) Other (please describe after [Answer]: tag below)

[Answer]: A) New librarian/admin endpoint `GET /api/reports/overdue-loans` returning only overdue loans with member full name and username, title, due date and days_overdue using the existing overdue rule (Recommended — purpose-built, leaves existing behaviour unchanged)

## Question 4
In what order should overdue loans be listed, and should the list be paginated?

A) Most days overdue first, with a limit/offset page (Recommended — worst cases first, stays fast as data grows)

B) Most days overdue first, full list with no paging

C) Sorted by due date, paginated

D) Other (please describe after [Answer]: tag below)

[Answer]: A) Most days overdue first, with a limit/offset page (Recommended — worst cases first, stays fast as data grows)

## Question 5
Which time window should "most borrowed" use?

A) All time, with a selectable top-N limit (Recommended — matches the existing endpoint)

B) Selectable window (last 30 days / 90 days / all time) — requires API change

C) Other (please describe after [Answer]: tag below)

[Answer]: A) All time, with a selectable top-N limit (Recommended — matches the existing endpoint)

## Question 6
Which technology should the reports website use?

A) React + TypeScript single-page app built with Vite (Recommended — common, easy to test and deploy as static files)

B) Server-rendered app (e.g. Node/Express or Python)

C) Plain HTML and JavaScript

D) Other (please describe after [Answer]: tag below)

[Answer]: A — React + TypeScript with Vite, dev server on port 5174, tests with Vitest and Testing Library, and a README with install, run and test commands.

## Question 7
Who may sign in to the reports website? The API has admin, librarian and member roles.

A) Librarians and admins; members are shown an "access denied" message (Recommended — admins already may view most-borrowed, members should not see other people's loans)

B) Librarians only — ⚠ admins would be locked out of data they can already read

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Librarians and admins; members are shown an "access denied" message (Recommended — admins already may view most-borrowed, members should not see other people's loans)

## Question 8
How should the website keep the session after login (it receives a bearer token from `POST /api/auth/login`)?

A) Keep the token in memory/sessionStorage and sign out on 401 or tab close (Recommended — limits exposure; no API change needed)

B) Persist in localStorage so staff stay signed in — ⚠ token is readable by any script on the page and lasts longer

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Keep the token in memory/sessionStorage and sign out on 401 or tab close (Recommended — limits exposure; no API change needed)
