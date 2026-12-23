# Unit Dependencies

| Unit | Depends on | Nature |
|---|---|---|
| U1-api-reports | none | Extends the existing Library API |
| U2-reports-web | U1-api-reports | Runtime HTTP: overdue-loans and most-borrowed endpoints, CORS for port 5174, existing login endpoint |

## Build order
1. U1-api-reports (US-1, US-2, US-3)
2. U2-reports-web (US-4, US-5, US-6, US-7)

## Story-level dependencies
- US-5 depends on US-3 and US-4
- US-6 depends on US-1, US-4 and US-5
- US-7 depends on US-2, US-4 and US-5

## Coupling
HTTP only, with the bearer token. No shared code. U1 has no dependency on U2.
