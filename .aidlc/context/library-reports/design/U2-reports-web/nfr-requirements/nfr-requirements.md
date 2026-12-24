# NFR Requirements - U2-reports-web

Source: approved answers in `plans/U2-reports-web-nfr-requirements-plan.md`, functional design for U2, `specs.md`.

## Performance
- NFR-U2-1: First meaningful content under 2 s on a normal connection.
- NFR-U2-2: Production bundle under 250 KB gzipped.

## Security
- NFR-U2-3: The token is held in memory and in `sessionStorage`, so it survives a refresh and ends when the tab closes. Never `localStorage`.
- NFR-U2-4: No inline scripts. No token or personal data in logs or URLs.
- NFR-U2-5: The README suggests a Content-Security-Policy for the host. Hosting itself is out of scope.
- NFR-U2-6: Only a 401 signs the user out. A 403 shows the access-denied view and keeps the session.

## Accessibility
- NFR-U2-7: WCAG 2.1 AA basics: every control usable by keyboard, visible focus, labelled form fields, text contrast of at least 4.5:1 in both light and dark themes, and status never shown by colour alone (chips carry text).

## Compatibility
- NFR-U2-8: Latest two versions of Chrome, Edge, Firefox and Safari. No legacy support.

## Configuration
- NFR-U2-9: The API base URL is the build-time `VITE_API_BASE_URL`, defaulting to the local API address, documented in the README and `.env.example`. No secrets in the build.
- NFR-U2-10: The dev server runs on port 5174 with `strictPort: true`.

## Testing and quality
- NFR-U2-11: Vitest with Testing Library cover the API client, auth, 401/403/422 handling (string and list `detail`), both pages, and their loading, empty and error states.
- NFR-U2-12: ESLint and `tsc` pass cleanly. Coverage is at least 80%.

## Not applicable
Server availability and scaling: static site, hosting is out of scope.
