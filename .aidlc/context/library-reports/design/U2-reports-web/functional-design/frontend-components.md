# Frontend Components: U2-reports-web

Tier: Moderate. Stack: React, TypeScript, Vite, react-router-dom, plain CSS with CSS modules.

## Visual identity
- Personality: calm, precise, trustworthy.
- Brand: deep teal (not a framework default); warm-tinted neutrals; semantic success, warning, error, info.
- Type: serif display face for headings, clean sans for text, loaded in `index.html`.
- Radius, shadow and spacing scales as tokens. Signature element: a thin teal "bookmark ribbon" accent on the page header and empty-state illustrations drawn in the same line style.
- All values live in `src/theme/tokens.css`; dark theme overrides the same variables. No stray hex values in components.

## Hierarchy
```
App
 +- AuthProvider (token, user, signOut)
     +- Routes
         +- /login  LoginPage
         +- RoleGate (librarian, admin)
             +- AppShell (nav, header, user chip, theme toggle, sign-out)
                 +- /overdue  OverdueLoansPage (default landing)
                 +- /most-borrowed  MostBorrowedPage
         +- AccessDeniedPage (member, or 403)
```

## Components
| Component | Props / state | Behaviour |
|---|---|---|
| AppShell | children | Sidebar nav "Overdue loans", "Most borrowed"; page header; user name and role chip; theme toggle; Sign out; responsive collapse |
| LoginPage | state: username, password, errors, submitting | Grouped fields, helper text, inline validation, "Incorrect username or password" on 401, button "Sign in" |
| RoleGate | children | Redirects signed-out to login; member to AccessDeniedPage |
| AccessDeniedPage | none | Explains the account has no report access; offers sign out; no data shown |
| DataTable | columns, rows, loading | Sticky header, skeleton rows when loading |
| Pager | offset, limit, count, total, onPrev, onNext | "Showing x-y of total"; Previous/Next with disabled states |
| DaysOverdueChip | days | Severity chip with icon and text (BR-11) |
| StateViews | Skeleton, EmptyState(icon, title, text, action), ErrorState(message, onRetry), SessionExpired(onSignIn) | Designed states with real copy |
| OverdueLoansPage | state: offset, request state | Header "Overdue loans" with helper text; table: Member (full name, username secondary), Title, Due date (readable, full date on hover), Days overdue chip; Pager |
| MostBorrowedPage | state: topN, request state | Top-N selector 5/10/20; ranked rows: rank, title with author secondary, count, proportional bar |

## Hooks and client
`useApi` maps a call to a RequestState and applies the 401 (sign out, expired) and 403 (denied, no sign-out) rules; `client.ts` normalises string or list `detail`.

## Copy
Empty: "No overdue loans" with "Every book is back on time" and a link to Most borrowed; "No borrowing data yet" with a next-step hint. Errors say what to do ("Check your connection and retry").

## Moderate extras included
Light and dark themes, skeleton loading, severity chips, motion 150-250 ms (panel and row transitions, respecting reduced motion). Excluded per answers: KPI tiles, sortable columns, command bar, page-size selector.

## Accessibility and responsiveness
Visible focus states, labelled inputs, table semantics, chips carry text, layouts hold at mobile and desktop widths.

## Visual self-check
Build renders screenshots of login, both reports and each state, and checks them against the baseline; if rendering is unavailable it says so.
