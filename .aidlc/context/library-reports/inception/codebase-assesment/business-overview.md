# Business Overview

## Business Context Diagram
```mermaid
flowchart LR
  Member[Member] --> API[Library API]
  Librarian[Librarian] --> API
  Admin[Admin] --> API
  API --> DB[(Database)]
```

## Business Description
- **Business Description**: Library Book Lending API: catalogue, lending, reservations, fines and a most-borrowed report.
- **Business Transactions**: login; catalogue CRUD; issue / return / renew loans; reserve books (holds of 3 days); fines on late return, pay fines; list active loans; most-borrowed report.
- **Business Dictionary**: Loan (14 days), Renewal (+14 days, max 2), Hold, Fine, Overdue (due date passed, calendar-day based).

## Component Level Business Descriptions
### app (FastAPI service)
- **Purpose**: Single backend for library staff and members.
- **Responsibilities**: Auth with roles admin / librarian / member; lending rules; reports.
- **Reports today**: `GET /api/reports/most-borrowed` is **admin-only**. There is **no overdue-loans report**; `GET /api/loans/active` (librarian) lacks days overdue and member full name.
