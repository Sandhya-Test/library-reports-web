# Domain Entities: U1-api-reports

Existing entities are read only; exact column names come from `app/models.py` in Build.

## Existing (no schema change)
- **Loan**: id, user id, book id, `due_at`, return state.
- **User**: `id`, `username`, `full_name`, `role` (admin, librarian, member), status.
- **Book**: `id`, `title`, `author`.

## New read models
**OverdueLoan**
| Field | Type | Source |
|---|---|---|
| loan_id | integer | Loan id |
| member_full_name | string | `User.full_name` |
| member_username | string | `User.username` |
| book_title | string | `Book.title` |
| due_at | string (ISO 8601) | Loan due date |
| days_overdue | integer | `fine_service.days_overdue` |

**OverdueLoansPage**: `{items: OverdueLoan[], total: integer, limit: integer, offset: integer}`.

## Relationships
Loan -> User (many to one), Loan -> Book (many to one). OverdueLoan is a projection of Loan with its User and Book.

## Unchanged
MostBorrowedItem `{rank, book_id, title, author, borrow_count}`; response is a bare array.
