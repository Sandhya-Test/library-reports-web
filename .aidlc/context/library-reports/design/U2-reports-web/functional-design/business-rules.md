# Business Rules: U2-reports-web

| ID | Rule |
|---|---|
| BR-1 | Only `librarian` and `admin` may enter the reports; `member` sees access denied and no report is requested. |
| BR-2 | Only a 401 signs the user out. A 403 from a report call shows the access-denied view and keeps the session. |
| BR-3 | The token is held in memory and sessionStorage only, never localStorage; sent as a bearer token. |
| BR-4 | Signed-out visitors opening a report URL are redirected to sign-in. |
| BR-5 | Login: both fields required, inline messages, no request when invalid. A 401 shows "Incorrect username or password"; the username is kept. |
| BR-6 | The site does no lookups by user-entered ID; sign-in uses username and password only. |
| BR-7 | Overdue paging: fixed page size 20, Previous/Next only, no page-size selector; "Showing x-y of total" from `total`. |
| BR-8 | Rows are shown in the API order (most overdue first). No client sorting. |
| BR-9 | Most-borrowed Top-N is 5, 10 or 20, default 10, always sent as an explicit `limit`. |
| BR-10 | Bar width is proportional to `borrow_count` relative to the largest count shown. |
| BR-11 | Days overdue severity chip: 1-7 warning, 8-30 high, over 30 critical. Text and icon accompany colour. |
| BR-12 | Error bodies: a string `detail` is shown as is; a list `detail` (422) is joined into one message. |
| BR-13 | Landing page after sign-in is Overdue loans. |
| BR-14 | Components use only design tokens from `src/theme/tokens.css`; brand colour is not a framework default. |
| BR-15 | Every report page has loading (skeleton), empty, error (with Retry) and session-expired states. |
| BR-16 | No KPI tiles, no sortable columns, no command bar (out of scope). |
