# Business Logic Model: U2-reports-web

Stories: US-4 to US-7. Contracts are in `code-map.md`.

## Flow 1: Sign in (US-5)
1. User enters username and password. Empty field -> inline validation message, no request.
2. POST `/api/auth/login`. On 401: inline "Incorrect username or password", username kept, password cleared.
3. On 200: if `user.role` is `member`, show access denied, keep no session, request no report.
4. If `librarian` or `admin`: store `access_token` and `user` in memory plus sessionStorage (never localStorage), navigate to Overdue loans (landing page).

## Flow 2: Route guard
- Signed-out visitor opening a report URL -> redirect to sign-in.
- Role gate allows librarian and admin only.
- Sign-out clears memory and sessionStorage and shows sign-in.

## Flow 3: API calls (client)
1. Every call sends `Authorization: Bearer <token>` to `VITE_API_BASE_URL`.
2. **401** from any call: clear session, show session-expired state with a sign-in action.
3. **403** from any report call: show the access-denied view; do not sign out.
4. **422**: `detail` is a list; join the `msg` values into one message. Other errors: `detail` is a string, shown as is. Missing/unparseable body: generic message.
5. Network failure or 5xx: error state with Retry.

## Flow 4: Overdue report (US-6)
1. Page state: `offset` (0), fixed `limit` 20.
2. Load GET `/api/reports/overdue-loans?limit=20&offset=N`: skeleton while pending.
3. `items` empty and `total` 0 -> "No overdue loans" empty state. Otherwise rows in API order (most overdue first), no client sorting.
4. Range text: "Showing {offset+1}-{offset+items.length} of {total}".
5. Next adds 20 to offset, Previous subtracts 20. Previous disabled at offset 0; Next disabled when offset+items.length >= total.
6. If offset beyond total returns empty items with total > 0, show the pager so the user can go back.

## Flow 5: Most-borrowed report (US-7)
1. Top-N selector 5, 10, 20; default 10. Always sends explicit `limit`.
2. GET `/api/reports/most-borrowed?limit=N`; response is a bare array.
3. Empty array -> "No borrowing data yet". Otherwise ranked rows with a bar width = `borrow_count / max borrow_count` of the loaded rows.
4. Changing N reloads.

## Theme
Light or dark theme from the same tokens; initial value from the system preference, toggle in the shell, kept for the session.
