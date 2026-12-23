# API Documentation

## REST APIs
- `POST /api/auth/login` {username,password} -> {access_token, token_type, user{id,username,full_name,role}}
- `GET /api/auth/me` -> user
- `GET /api/reports/most-borrowed?limit=` -> [{rank, book_id, title, author, borrow_count}] — **admin only (librarians get 403)**
- `GET /api/loans/active?book_id=` (librarian) -> LoanOut + due_date: id, book_id, member_id, member_username, book_title, issued_at, due_at, accrued_fine. **No days_overdue, no member full name, includes non-overdue loans.**
- `GET /api/loans?member_id=` -> MyLoanOut (has days_overdue, title, due_date) — per member only
- `POST /api/loans`, `/api/loans/{id}/renew`, `/api/loans/{id}/return`
- books, reservations, fines endpoints (`/api/fines`, `/api/fines/mine`).

## Data Models
User(role admin|librarian|member), Book, Loan(due_at, returned_at, renewal_count), Reservation, Fine.
Overdue rule: `fine_service.days_overdue(due_at, now)` (calendar days).

## Gaps for the reports website
1. No endpoint listing all overdue loans with member, title, due date, days overdue.
2. Most-borrowed is admin-only; librarians must be allowed.
3. CORS must allow the new site's origin.
