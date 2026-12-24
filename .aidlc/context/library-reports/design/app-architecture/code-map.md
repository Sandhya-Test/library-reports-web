# Code Map

Two code roots. U1 is the existing Library API repository root. U2 is the root of `library-reports-web`. Every story builds into this layout.

## Files

```
# ===== U1: Library API (this repository, existing code plus changes) =====
app/main.py                          # existing: app factory, CORSMiddleware, routers (no change)
app/core/config.py                   # MODIFIED: default CORS_ORIGINS adds http://localhost:5174 (US-3)
app/config.py                        # existing duplicate, DO NOT EDIT (out of scope)
app/core/deps.py                     # existing: require_role (no change)
app/routers/reports.py               # MODIFIED: add overdue-loans route; widen most-borrowed guard (US-1, US-2)
app/services/report_service.py       # NEW: overdue_loans_page (US-1)
app/services/fine_service.py         # existing: days_overdue, single overdue rule (no change)
app/repositories/loans.py            # MODIFIED: add list_overdue (US-1)
app/schemas.py                       # MODIFIED: add OverdueLoanOut, OverdueLoansPage (US-1)
tests/test_reports_overdue_api.py    # NEW: overdue role access, rule, ordering, paging, same-day exclusion (US-1)
tests/test_cors_origins.py           # NEW: default CORS origins include 5173 and 5174 (US-3)
# existing most-borrowed access test: found during Build, UPDATED IN PLACE from 403 to 200 for librarian (US-2)

# ===== U2: library-reports-web (new repository root) =====
package.json                         # scripts: dev, build, test, lint; deps react, react-router-dom
tsconfig.json                        # TypeScript config
vite.config.ts                       # dev server port 5174 with strictPort: true
index.html                           # Vite entry, loads fonts
.env.example                         # VITE_API_BASE_URL
.gitignore                           # node_modules, dist, .env
README.md                            # install, run, test, env vars
src/main.tsx                         # React entry
src/App.tsx                          # routes
src/vite-env.d.ts                    # env typings
src/theme/tokens.css                 # design tokens (colour, type, spacing, radius, shadow)
src/theme/theme.ts                   # token names for TS use
src/api/client.ts                    # apiGet, login, base URL, bearer header, 401 handling
src/api/types.ts                     # API types (copy of the contracts in the API section below)
src/api/useApi.ts                    # useApi hook
src/auth/AuthContext.tsx             # token and user, memory plus sessionStorage
src/auth/RoleGate.tsx                # role gate
src/components/AppShell.tsx          # navigation, header, user and sign-out
src/components/DataTable.tsx         # table with sticky header and skeleton rows
src/components/StateViews.tsx        # loading, empty, error views
src/components/Pager.tsx             # paging
src/components/DaysOverdueChip.tsx   # severity chip
src/pages/LoginPage.tsx              # sign-in (US-5)
src/pages/AccessDeniedPage.tsx       # member denied (US-5)
src/pages/OverdueLoansPage.tsx       # overdue report (US-6)
src/pages/MostBorrowedPage.tsx       # most-borrowed report (US-7)
src/test/setup.ts                    # Vitest and Testing Library setup
src/test/auth.test.tsx               # sign-in, role gate, 401 (US-5)
src/test/overdue.test.tsx            # overdue page (US-6)
src/test/mostBorrowed.test.tsx       # most-borrowed page (US-7)
src/test/shell.test.tsx              # shell, states, config (US-4)
```

## Data
No schema changes. Existing tables are read only:
- `loans`: loan id, user id, book id, `due_at`, return state (existing column names are read from `app/models.py` during Build).
- `users`: `id`, `username`, `full_name`, `role`.
- `books`: `id`, `title`.

## API contracts (U2 types come from this section; U2 has no API code)

### POST /api/auth/login (existing)
Request body: `{username: string, password: string}`.
200 response, full:
```
{
  access_token: string,
  token_type: string,            // bearer
  user: {
    id: number,                  // integer; type inferred (docs give the name only)
    username: string,
    full_name: string,
    role: "admin" | "librarian" | "member"
  }
}
```
```ts
export type Role = 'admin' | 'librarian' | 'member';
export interface AuthUser { id: number; username: string; full_name: string; role: Role }
export interface LoginResult { access_token: string; token_type: string; user: AuthUser }
```
Source: reverse-engineering `api-documentation.md`: `{access_token, token_type, user{id,username,full_name,role}}`. Field names and the role values are from that document; the scalar types of `id`, `username`, `full_name`, `access_token` and `token_type` are inferred (integer and strings), because the document lists names only. Build for U1 verifies them against `app/schemas.py` and corrects this file if they differ.

### GET /api/reports/most-borrowed?limit=<int> (existing; guard widened to librarian, admin)
Response: a **bare JSON array**, not wrapped, no `total`.
```ts
export interface MostBorrowedItem {
  rank: number;          // integer, 1-based
  book_id: number;       // integer (inferred)
  title: string;
  author: string;
  borrow_count: number;  // integer
}
export type MostBorrowedResponse = MostBorrowedItem[];
```
Status: 401 unauthenticated, 403 member, 422 invalid `limit`.
**Open contract point: `limit` default and maximum.** The reverse-engineering documents only show `?limit=` and do not state the default or maximum, so they are not invented here. Until U1 Build records the real values in this file, U2 always sends an explicit `limit` (default 10 in the UI) and does not rely on the API default.

### GET /api/reports/overdue-loans?limit=<int>&offset=<int> (NEW; roles librarian, admin)
```ts
export interface OverdueLoan {
  loan_id: number;
  member_full_name: string;
  member_username: string;
  book_title: string;
  due_at: string;        // ISO 8601
  days_overdue: number;  // integer, from fine_service.days_overdue
}
export interface OverdueLoansPage { items: OverdueLoan[]; total: number; limit: number; offset: number }
```
Status: 401 unauthenticated, 403 member, 422 bad limit/offset.
Order: `due_at` ascending (most days overdue first), then loan id.
Selects only loans whose due date is before today's date (calendar days), same rule as `fine_service.days_overdue`. `total` is the count before paging.

## Conventions
- JSON in snake_case. Dates are ISO 8601.
- Error bodies are `{detail}`. For 401 and 403 and other application errors `detail` is a **string**. For 422 (FastAPI validation) `detail` is a **list** of `{loc: (string|number)[], msg: string, type: string}`. The client handles both: a string is shown as is; a list is turned into one readable message (for example joining each `msg`).
```ts
export interface ValidationDetail { loc: (string | number)[]; msg: string; type: string }
export interface ApiErrorBody { detail: string | ValidationDetail[] }
```
- Status handling in U2: a **403** from any report call shows the access-denied view and does **not** sign the user out. Only a **401** signs the user out (clears the session and returns to sign-in).
- One overdue rule: `fine_service.days_overdue`. No second calculation anywhere.
- U2 reads colours, type and spacing only from `src/theme/tokens.css`. No stray hex values in components.
- U2 never stores the token in localStorage.
- Default ports: API 8000 as existing, site 5174.
