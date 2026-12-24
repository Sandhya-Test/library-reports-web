# Code Structure

## Build System
- **Type**: pip (`code/requirements.txt`), pytest (`pytest.ini`).

## Key Classes/Modules
### Existing Files Inventory
- `app/main.py` - app factory, CORS, router registration
- `app/models.py` - User, Book, Loan, Reservation, Fine
- `app/schemas.py` - Pydantic schemas (ActiveLoanOut, MyLoanOut, MostBorrowedItem, UserOut ...)
- `app/routers/reports.py` - most-borrowed (admin only)
- `app/routers/loans.py` - issue, list, `/active` (librarian), renew, return
- `app/services/report_service.py`, `lending_service.py`, `fine_service.py` (days_overdue)
- `app/repositories/loans.py` - `list_active`, `borrow_counts`
- `app/core/deps.py` - `require_role`, `require_admin`, `require_librarian`
- `app/core/config.py` - settings incl. CORS_ORIGINS
- `app/core/seed.py` - seeds admin / librarian / member users
- `tests/` - pytest suite

## Design Patterns
- Router/service/repository layering; dependency-injected role guards.

## Critical Dependencies
- fastapi, sqlalchemy 2, pyjwt, bcrypt, pydantic 2.
