# Component Methods

Signatures only. Business rules are detailed in Functional Design. Exact API contracts are in `code-map.md` (API contracts section).

## U1 — Library API

| Component | Method | Input | Output | Purpose |
|---|---|---|---|---|
| Reports router | `get_overdue_loans` (`GET /api/reports/overdue-loans`) | `limit: int`, `offset: int`, current user (`require_role` librarian or admin), db session | `OverdueLoansPage` | Return a page of overdue loans. |
| Reports router | `get_most_borrowed` (`GET /api/reports/most-borrowed`) | `limit: int`, current user (`require_role` librarian or admin), db session | Bare array of `{rank, book_id, title, author, borrow_count}`, unchanged | Ranking of books by borrow count. Guard widened. |
| Report service | `overdue_loans_page(db, limit, offset, today)` | session, ints, `date` | `OverdueLoansPage` | Call the repository, compute `days_overdue` per row with `fine_service.days_overdue`, and build the page. |
| Loans repository | `list_overdue(db, today, limit, offset)` | session, `date`, ints | `(rows, total)` | Open loans with due date before `today`, joined to user and book, ordered by `due_at` ascending then loan id. |
| Fine service | `days_overdue(due_at, now)` | datetimes | `int` | Existing rule. Not changed. |

Request and response types: `OverdueLoanOut {loan_id, member_full_name, member_username, book_title, due_at, days_overdue}`. `OverdueLoansPage {items: OverdueLoanOut[], total, limit, offset}`.

## U2 — Reports website

Types (exact, from `code-map.md`):
```ts
type Role = 'admin' | 'librarian' | 'member';
interface AuthUser { id: number; username: string; full_name: string; role: Role }
interface LoginResult { access_token: string; token_type: string; user: AuthUser }
interface MostBorrowedItem { rank: number; book_id: number; title: string; author: string; borrow_count: number }
interface OverdueLoan { loan_id: number; member_full_name: string; member_username: string; book_title: string; due_at: string; days_overdue: number }
interface OverdueLoansPage { items: OverdueLoan[]; total: number; limit: number; offset: number }
interface ValidationDetail { loc: (string | number)[]; msg: string; type: string }
interface ApiErrorBody { detail: string | ValidationDetail[] }
```

| Component | Method or export | Input | Output | Purpose |
|---|---|---|---|---|
| API client | `apiGet<T>(path, params?)` | path, query | `Promise<T>` | Authenticated GET. Throws `ApiError {status, message}`. Normalises `detail` (string or list) to one message. Calls the unauthorized handler on 401 only. |
| API client | `login(username, password)` | strings | `Promise<LoginResult>` | `POST /api/auth/login`. |
| API client | `getOverdueLoans(limit, offset)` | ints | `Promise<OverdueLoansPage>` | Overdue report data. |
| API client | `getMostBorrowed(limit)` | int (always sent) | `Promise<MostBorrowedItem[]>` | Ranking data (bare array). |
| `useApi` | `useApi<T>(fetcher, deps)` | async function, deps | `{data, loading, error, reload}` | Load data and expose the three states. A 403 error maps to the access-denied view without sign-out. |
| Auth context | `login`, `logout`, `user`, `token` | credentials | void | Session lifecycle in memory and sessionStorage. Only a 401 triggers logout. |
| Role gate | `<RoleGate allow={['librarian','admin']}>` | children | element | Gate routes by role. |
| Pager | `<Pager total limit offset onChange />` | numbers, callback | element | Previous, next and range text. |
