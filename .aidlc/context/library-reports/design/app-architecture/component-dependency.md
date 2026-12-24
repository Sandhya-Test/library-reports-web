# Component Dependencies

## U1 dependency matrix (row depends on column)

| | Router | Report service | Loans repo | Fine service | Schemas | deps (`require_role`) |
|---|---|---|---|---|---|---|
| Reports router | - | yes | - | - | yes | yes |
| Report service | - | - | yes | yes | yes | - |
| Loans repo | - | - | - | - | - | - |

Layering is router, then service, then repository. The repository never calls the service.

## U2 dependency matrix

| | pages | components | api (client, useApi) | auth | theme |
|---|---|---|---|---|---|
| pages | - | yes | yes | yes | yes |
| components | - | - | - | - | yes |
| api | - | - | - | yes (token, logout) | - |
| auth | - | - | yes (login) | - | - |

## Cross-unit communication
- U2 calls U1 over HTTP/JSON only. They share no code.
- Auth: `POST /api/auth/login` returns a token. U2 then sends `Authorization: Bearer <token>`.
- Reports: `GET /api/reports/overdue-loans?limit&offset` and `GET /api/reports/most-borrowed?limit`.
- Browser origin `http://localhost:5174` is allowed by the U1 CORS default. Deployed origins are set via `CORS_ORIGINS`.
- U1 is built first, then U2.

## Data flow

```
Librarian -> LoginPage -> api.login -> POST /api/auth/login (U1)
          <- token + user (role)
Librarian -> RoleGate (librarian/admin) -> OverdueLoansPage
          -> useApi -> apiGet -> GET /api/reports/overdue-loans (U1)
             router -> report_service -> loans_repo.list_overdue (SQL)
                                      -> fine_service.days_overdue
          <- {items, total, limit, offset} -> DataTable + Pager
401 anywhere -> auth.logout -> redirect to sign-in
```
