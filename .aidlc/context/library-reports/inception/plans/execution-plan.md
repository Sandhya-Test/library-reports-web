# Execution Plan

## What We'll Build
A separate reports website for librarians, plus the Library API changes it needs. Librarians sign in with their existing Library API accounts and see (1) overdue loans and (2) the most-borrowed books.

## Key Features
- New API endpoint for overdue loans (member, title, due date, days overdue), ordered and paginated
- Most-borrowed report opened to librarians as well as admins
- CORS default extended for the reports site (`http://localhost:5174`)
- React + TypeScript + Vite reports site with sign-in, role check, two reports and designed loading/empty/error states

## Development Approach
We'll develop this in 2 units:
1. **Library API reports changes** — overdue-loans endpoint, most-borrowed guard change, CORS default, tests (this repository)
2. **Reports website** — new React app in `library-reports-web` (new repository)

## Success Criteria
- A librarian signs in and sees both reports with real data from the API
- Members are denied on both the API and the site
- API tests cover role access, overdue rule, ordering and paging; website tests pass with Vitest and Testing Library

## Workflow Selection

> Checked = include (EXECUTE). Unchecked = skip. The user can edit these selections in the UI before approving.

### Inception (completed)
- [x] Workspace Detection — completed — brownfield Library API, empty reports repo
- [x] Reverse Engineering — completed — existing API assessed
- [x] Requirements Analysis — completed — specs approved including fit with existing code

### Inception
- [x] User Stories — `inception:user_stories` — required — librarian-facing features with acceptance criteria; Moderate workflow
- [x] Units Generation — `inception:units_generation` — required — two deliverables across two repositories

### Design
- [x] Application Architecture — `design:app_architecture` — required — new website components and new API endpoint/schema layering
- [x] Functional Design — `design:functional_design` — required — overdue query rules, role handling, session and report behaviour
- [x] NFR Requirements — `design:nfr_requirements` — optional — role enforcement, token handling, CORS and paginated query performance
- [ ] NFR Design — `design:nfr_design` — optional — NFRs are met by existing patterns and are covered in NFR Requirements
- [ ] Infrastructure Design — `design:infrastructure_design` — optional — no new cloud resources in scope
- [ ] Figma Designs — `design:figma_designs` — optional — no Figma designs provided

### Build
- [x] Code Generation — `build:code_generation` — required — API changes and the website
- [x] Build and Test — `build:build_and_test` — required — instructions for both units

### Verify
- [x] Final Verify — `verify:quality_assurance` — optional — runs the full suites on the merged code

### Release
- [x] Operations — `release:operations` — optional — deployment of API and site
- [x] Deployment — `release:deployment` — optional — release pipeline
