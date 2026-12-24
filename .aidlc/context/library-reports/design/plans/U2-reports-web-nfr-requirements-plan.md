# NFR Requirements Plan - U2-reports-web

## Steps
- [ ] Analyze U2 functional design (sign-in, role gate, overdue page, most-borrowed page, theme)
- [ ] Collect answers to the questions below
- [ ] Generate `nfr-requirements.md`
- [ ] Generate `tech-stack-decisions.md` (React, TypeScript, Vite as already specified)

## Questions

## Question 1
Where should the access token be stored in the browser?

A) In memory plus `sessionStorage`, so it survives a refresh but ends when the tab closes (Recommended — limits exposure and suits a staff tool)

B) `localStorage`, so it persists across browser restarts

C) In memory only; sign in again after every refresh

D) Other (please describe after [Answer]: tag below)

[Answer]: A) In memory plus `sessionStorage`, so it survives a refresh but ends when the tab closes (Recommended — limits exposure and suits a staff tool)

## Question 2
What page-load performance target should the website meet?

A) First meaningful content under 2 s on a normal connection; production bundle under 250 KB gzipped (Recommended — realistic for React and Vite with two pages)

B) No stated target

C) Other (please describe after [Answer]: tag below)

[Answer]: A) First meaningful content under 2 s on a normal connection; production bundle under 250 KB gzipped (Recommended — realistic for React and Vite with two pages)

## Question 3
What accessibility level should the website meet?

A) WCAG 2.1 AA basics: keyboard use of every control, visible focus, labelled form fields, text contrast of at least 4.5:1 in both themes, and status never shown by colour alone (Recommended — severity chips already carry text)

B) Best effort only

C) Other (please describe after [Answer]: tag below)

[Answer]: A) WCAG 2.1 AA basics: keyboard use of every control, visible focus, labelled form fields, text contrast of at least 4.5:1 in both themes, and status never shown by colour alone (Recommended — severity chips already carry text)

## Question 4
Which browsers must be supported?

A) The latest two versions of Chrome, Edge, Firefox and Safari (Recommended — a staff tool on managed devices)

B) Also older browsers

C) Other (please describe after [Answer]: tag below)

[Answer]: A) The latest two versions of Chrome, Edge, Firefox and Safari (Recommended — a staff tool on managed devices)

## Question 5
How should the API base URL be configured?

A) A build-time `VITE_API_BASE_URL` variable, defaulting to the local API address, documented in the README and `.env.example` (Recommended — no secrets, easy to change per environment)

B) Hard-coded in the source

C) Other (please describe after [Answer]: tag below)

[Answer]: A) A build-time `VITE_API_BASE_URL` variable, defaulting to the local API address, documented in the README and `.env.example` (Recommended — no secrets, easy to change per environment)

## Question 6
What security headers and rules apply to the website?

A) No inline scripts, no token or personal data in logs or URLs, and a Content-Security-Policy suggestion in the README for the host (Recommended — hosting is outside this scope)

B) None beyond the defaults

C) Other (please describe after [Answer]: tag below)

[Answer]: A) No inline scripts, no token or personal data in logs or URLs, and a Content-Security-Policy suggestion in the README for the host (Recommended — hosting is outside this scope)

## Question 7
What test and tooling bar applies to the website?

A) Vitest with Testing Library for the client, auth, 401/403/422 handling, both pages and their loading, empty and error states; ESLint and `tsc` must pass; coverage of at least 80% (Recommended — matches the acceptance criteria and gives Verify clear gates)

B) A few smoke tests only

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Vitest with Testing Library for the client, auth, 401/403/422 handling, both pages and their loading, empty and error states; ESLint and `tsc` must pass; coverage of at least 80% (Recommended — matches the acceptance criteria and gives Verify clear gates)
