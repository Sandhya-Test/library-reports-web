# Functional Design Plan: U1-api-reports

Unit: Library API changes (US-1, US-2, US-3). Technology-agnostic business logic, rules and entities.

## Steps
- [x] Read unit definition, story map and approved architecture (components, code-map)
- [x] Answer the questions below
- [x] Generate `business-logic-model.md` (overdue listing flow, paging, most-borrowed access, CORS default)
- [x] Generate `business-rules.md` (overdue rule, access rules, ordering, paging limits, record lookups)
- [x] Generate `domain-entities.md` (Loan, User, Book read model, OverdueLoan, OverdueLoansPage)

## Answers applied
1. Overdue `limit` default 20, max 100. 2. Offset beyond total: 200 with empty items. 3. "Today" is exactly what `fine_service.days_overdue` uses, read in Build, not assumed UTC. 4. Inactive members included. 5. Librarian and admin see all members; member 403. 6. Most-borrowed ties unchanged.
