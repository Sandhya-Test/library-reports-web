# User Stories

Order: Library API stories (US-1 to US-3), then reports website stories (US-4 to US-7).

## Library API (this repository)

### US-1: Overdue loans endpoint (FR-API-1, FR-API-2, FR-API-5)
As a librarian, I want an API listing overdue loans with member, title, due date and days overdue, so that the reports site can show who to chase.
Persona: Librarian (also Admin; Member denied)

#### Requirements
- Add `GET /api/reports/overdue-loans` in `app/routers/reports.py`, guarded by `require_role` for librarian and admin.
- Return only overdue loans, using `fine_service.days_overdue` as the single overdue rule.
- Each item has: member full name (`User.full_name`), member username, book title, due date, `days_overdue`.
- Order by most days overdue first. Support `limit` and `offset` query parameters.
- Response shape is `{items, total, limit, offset}`; `total` is the count of all overdue loans before paging.
- Query lives in the loans repository; schema in `app/schemas.py`. `/api/loans/active` and other endpoints stay unchanged.

#### Target outcome
A librarian or admin can fetch a paged, ordered list of overdue loans with everything the website needs in one call.

#### Acceptance Criteria
- **AC1**: Given a librarian token and 3 overdue loans (due 10, 5 and 2 days ago) and 1 not-yet-due loan, When GET `/api/reports/overdue-loans`, Then status is 200, `total` is 3 and `items` has 3 entries.
- **AC2**: Given the same data, When the list is returned, Then items are ordered by `days_overdue` descending (10, 5, 2).
- **AC3**: Given an overdue loan, When returned, Then the item contains member full name, member username, book title, due date and `days_overdue` equal to `fine_service.days_overdue` for that loan.
- **AC4**: Given a loan that is returned or not yet due, When the list is requested, Then it is not included.
- **AC5**: Given 3 overdue loans, When requesting `limit=2&offset=1`, Then `items` has 2 entries (the 2nd and 3rd most overdue), `total` is 3, `limit` is 2 and `offset` is 1.
- **AC6**: Given no overdue loans, When requested, Then the response is 200 with `items` empty and `total` 0.
- **AC7**: Given an admin token, When requested, Then status is 200.
- **AC8**: Given a member token, When requested, Then status is 403.
- **AC9**: Given no token, When requested, Then status is 401.
- **AC10**: Given `limit=0` or a negative `offset`, When requested, Then status is 422.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Code reviewed and merged
- [ ] Endpoint documented in the API reference

### US-2: Open most-borrowed to librarians (FR-API-3)
As a librarian, I want to read the most-borrowed ranking, so that I can see which books are in demand.
Persona: Librarian (also Admin; Member denied)

#### Requirements
- Change the guard on `GET /api/reports/most-borrowed` in `app/routers/reports.py` from `require_admin` to `require_role` allowing admin and librarian; update the US-12 comment.
- Ranking (all time), `limit` parameter and response shape are unchanged.
- Update the existing test that expects a librarian to get 403 so it expects 200. Do not delete it. Keep a member-gets-403 assertion.

#### Target outcome
Librarians and admins can read the most-borrowed ranking; members still cannot.

#### Acceptance Criteria
- **AC1**: Given a librarian token, When GET `/api/reports/most-borrowed`, Then status is 200 with the same ranking an admin receives.
- **AC2**: Given an admin token, When requested, Then status is 200.
- **AC3**: Given a member token, When requested, Then status is 403.
- **AC4**: Given no token, When requested, Then status is 401.
- **AC5**: Given `limit=3`, When requested by a librarian, Then at most 3 books are returned in descending borrow-count order.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] The former librarian-403 test is updated in place, not deleted
- [ ] Code reviewed and merged

### US-3: Allow the reports site origin (CORS) (FR-API-4)
As a librarian, I want the Library API to accept calls from the reports site, so that my browser can load report data.
Persona: Librarian

#### Requirements
- Add `http://localhost:5174` to the default `CORS_ORIGINS` in `app/core/config.py` (not the duplicate `app/config.py`), keeping `http://localhost:5173`.
- Keep the existing `CORSMiddleware`; deployed origins are set through `CORS_ORIGINS`. No new mechanism.

#### Target outcome
The site running on port 5174 can call the API from the browser without CORS errors.

#### Acceptance Criteria
- **AC1**: Given default settings, When a request carries `Origin: http://localhost:5174`, Then the response has `Access-Control-Allow-Origin: http://localhost:5174`.
- **AC2**: Given default settings, When a request carries `Origin: http://localhost:5173`, Then it is still allowed.
- **AC3**: Given default settings, When a request carries `Origin: http://evil.example`, Then no `Access-Control-Allow-Origin` header is returned.
- **AC4**: Given `CORS_ORIGINS` is set to `https://reports.example.com`, When a request carries that origin, Then it is allowed.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Code reviewed and merged
- [ ] `CORS_ORIGINS` documented in the API configuration notes

## Reports website (new repository: library-reports-web)

### US-4: Website foundation and app shell (FR-WEB-6, FR-WEB-7)
As a librarian, I want a polished, consistent site shell with clear loading, empty and error states, so that the reports feel like a real product.
Persona: Librarian

#### Requirements
- Set up the empty repository: Vite + React + TypeScript, dev server on port 5174.
- API base URL read from an environment variable (e.g. `VITE_API_BASE_URL`) with a documented default and an `.env.example`.
- Vitest + Testing Library configured with at least one passing test.
- README with install, run and test commands.
- App shell: persistent navigation (Overdue loans, Most borrowed), page headers, signed-in user and role slot, sign-out slot.
- Own visual identity as design tokens in one shared file (non-default brand colour, tinted neutrals, semantic colours, type pairing, radius/shadow/spacing scale, one signature element); components use only tokens.
- Reusable designed states: skeleton loading, empty state (icon, explanation, next action), error state with retry, session-expired state.
- Light and dark themes from the same tokens; responsive layout.

#### Target outcome
A runnable project with a branded shell and reusable states that every other website story builds on.

#### Acceptance Criteria
- **AC1**: Given vite.config.ts, When read, Then the dev server port is 5174 with strictPort: true.
- **AC2**: Given `npm test`, When run, Then Vitest passes with at least one Testing Library test.
- **AC3**: Given `VITE_API_BASE_URL` is set to `http://api.test`, When the API client builds a URL, Then it starts with `http://api.test`.
- **AC4**: Given the app shell renders, When viewed, Then navigation links "Overdue loans" and "Most borrowed" are visible.
- **AC5**: Given the loading component, When rendered, Then skeleton placeholders are shown instead of blank content.
- **AC6**: Given the empty-state component with a title and action, When rendered, Then it shows an icon, the title, an explanation and the action button.
- **AC7**: Given the error-state component, When the retry button is clicked, Then the supplied retry callback is called once.
- **AC8**: Given the design tokens file, When inspected, Then the brand colour is not `#4F46E5`, `#6366F1`, `#0D6EFD` or `#1976D2`.
- **AC9**: Given the README, When read, Then it contains install, run and test commands.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Visual self-check against the UI baseline performed on a rendered screenshot
- [ ] Code reviewed and merged

### US-5: Sign in and role gate (FR-WEB-1, FR-WEB-2, FR-WEB-3)
As a librarian, I want to sign in with my Library API account and be signed out safely, so that only authorised staff see the reports.
Persona: Librarian (also Admin; Member denied)
Depends on: US-3, US-4

#### Requirements
- Sign-in form posts credentials to `POST /api/auth/login`.
- Only `librarian` and `admin` roles may enter; a `member` sees an "access denied" message and no report data.
- Token kept in memory/sessionStorage only, never localStorage; sent as a bearer token.
- Any 401 response signs the user out and shows the session-expired state; closing the tab ends the session.
- Sign-out control in the shell; report routes redirect to sign-in when signed out.
- Form has inline validation, helper text and a clear error for wrong credentials.

#### Target outcome
Librarians and admins can sign in and out; members and signed-out visitors cannot see any report.

#### Acceptance Criteria
- **AC1**: Given valid librarian credentials, When the form is submitted, Then the site calls `POST /api/auth/login` and navigates to the Overdue loans report.
- **AC2**: Given valid admin credentials, When submitted, Then access is granted.
- **AC3**: Given valid member credentials, When submitted, Then an "access denied" message is shown and no report is requested.
- **AC4**: Given wrong credentials and a 401 from login, When submitted, Then an inline error "Incorrect username or password" is shown.
- **AC5**: Given a successful sign-in, When storage is inspected, Then the token is not in localStorage.
- **AC6**: Given a signed-in user, When any API call returns 401, Then the user is signed out and the session-expired state is shown.
- **AC7**: Given a signed-in user, When "Sign out" is clicked, Then the token is cleared and the sign-in page is shown.
- **AC8**: Given a signed-out visitor, When opening a report URL, Then the visitor is redirected to sign-in.
- **AC9**: Given empty username or password, When submitted, Then inline validation messages appear and no request is sent.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Code reviewed and merged
- [ ] README explains sign-in with Library API accounts

### US-6: Overdue loans report page (FR-WEB-4, FR-WEB-6)
As a librarian, I want a table of overdue loans with member, title, due date and days overdue, so that I can chase returns.
Persona: Librarian (also Admin)
Depends on: US-1, US-4, US-5

#### Requirements
- Call `GET /api/reports/overdue-loans` with the bearer token.
- Table columns: member (full name, username secondary), title, due date, days overdue; most overdue first as returned.
- Paging with `limit`/`offset` and a "Showing x–y of total" count using `total`; previous/next controls; sticky header.
- Days overdue shown as a status chip; due date formatted readably.
- Skeleton while loading; designed empty state when none are overdue; error state with retry; 401 handled by the session-expired state.

#### Target outcome
A librarian sees all overdue loans, most overdue first, and can page through them.

#### Acceptance Criteria
- **AC1**: Given the API returns 2 items, When the page loads, Then a row per item shows member name, title, due date and days overdue.
- **AC2**: Given the API returns items 10, 5 days overdue, When rendered, Then the 10-day row appears above the 5-day row.
- **AC3**: Given `total` is 45 and `limit` is 20, When the page loads, Then "Showing 1–20 of 45" is displayed.
- **AC4**: Given the first page is shown, When "Next" is clicked, Then the API is called with `offset=20` and the count reads "Showing 21–40 of 45".
- **AC5**: Given the first page, When viewed, Then "Previous" is disabled; on the last page "Next" is disabled.
- **AC6**: Given the request is pending, When rendered, Then skeleton rows are shown.
- **AC7**: Given the API returns `items` empty and `total` 0, When rendered, Then the empty state "No overdue loans" is shown.
- **AC8**: Given the API fails with a 500, When rendered, Then the error state with a Retry button is shown, and Retry reloads the data.
- **AC9**: Given the API returns 401, When rendered, Then the session-expired state is shown and the user is signed out.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Visual self-check performed on a rendered screenshot
- [ ] Code reviewed and merged

### US-7: Most-borrowed books report page (FR-WEB-5, FR-WEB-6)
As a librarian, I want a ranked list of the most-borrowed books with borrow counts, so that I can see which titles are in demand.
Persona: Librarian (also Admin)
Depends on: US-2, US-4, US-5

#### Requirements
- Call `GET /api/reports/most-borrowed` with the bearer token and a `limit` parameter.
- Ranked list: rank, title, borrow count (all time), with a simple proportional bar per row.
- Top-N selector (5, 10, 20; default 10) that reloads the list.
- Skeleton, empty, error and session-expired states as in US-6.

#### Target outcome
A librarian sees the all-time ranking of most-borrowed titles and can change how many are shown.

#### Acceptance Criteria
- **AC1**: Given the API returns 3 books with counts 9, 7, 4, When the page loads, Then rows show ranks 1, 2, 3 with the titles and counts in that order.
- **AC2**: Given the page loads, When no selection is made, Then the API is called with `limit=10`.
- **AC3**: Given the top-N selector, When "5" is chosen, Then the API is called with `limit=5` and the list updates.
- **AC4**: Given counts 9 and 4, When rendered, Then the bar for the 9-count row is wider than the bar for the 4-count row.
- **AC5**: Given the request is pending, When rendered, Then skeleton rows are shown.
- **AC6**: Given the API returns an empty list, When rendered, Then the empty state "No borrowing data yet" is shown.
- **AC7**: Given the API fails with a 500, When rendered, Then the error state with Retry is shown.
- **AC8**: Given the API returns 401, When rendered, Then the session-expired state is shown and the user is signed out.

#### Definition of Done
- [ ] All acceptance criteria pass as automated tests
- [ ] Visual self-check performed on a rendered screenshot
- [ ] Code reviewed and merged
