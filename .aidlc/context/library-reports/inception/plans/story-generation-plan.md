# Story Generation Plan

## Methodology
Hybrid, feature-based stories grouped by component (Library API, Reports website). The website stories depend on the API stories. Each story uses the standard body: requirements, target outcome, labelled Given/When/Then acceptance criteria and a Definition of Done.

## Story Breakdown Options
- **Feature-Based (proposed)**: one story per capability. Clear ownership and testing, and a natural API-then-website order.
- **User Journey-Based**: follows sign-in, view, page. Reads well but mixes API and website work in one story.
- **Persona-Based**: groups by librarian, admin and member. Duplicates shared behaviour.
- **Epic-Based**: two epics (API, website) with sub-stories. Useful for tracking but adds a layer.

## Questions

## Question 1
Which story breakdown should be used?

A) Feature-based, grouped by component: API stories first, then website stories (Recommended — matches the two repositories and gives a clean dependency order)

B) User journey-based

C) Persona-based

D) Epic-based

E) Other (please describe after [Answer]: tag below)

[Answer]: A) Feature-based, grouped by component: API stories first, then website stories (Recommended — matches the two repositories and gives a clean dependency order)

## Question 2
How fine-grained should the stories be?

A) One story per capability: overdue endpoint, most-borrowed access, CORS, sign-in and role gate, overdue report page, most-borrowed page, shared app shell and states (Recommended — small, independently testable stories)

B) Fewer, larger stories: one for the API, one for the website

C) Other (please describe after [Answer]: tag below)

[Answer]: A) One story per capability: overdue endpoint, most-borrowed access, CORS, sign-in and role gate, overdue report page, most-borrowed page, shared app shell and states (Recommended — small, independently testable stories)

## Question 3
Which personas should be documented?

A) Librarian, admin and member (member only as the denied role) (Recommended — covers every role the access rules mention)

B) Librarian only

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Librarian, admin and member (member only as the denied role) (Recommended — covers every role the access rules mention)

## Question 4
How detailed should the acceptance criteria be?

A) Given/When/Then with concrete values, covering the main path, edge cases and role or error cases (Recommended — each criterion maps to an automated test)

B) Main path only

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Given/When/Then with concrete values, covering the main path, edge cases and role or error cases (Recommended — each criterion maps to an automated test)

## Question 5
Should the shared app shell and visual identity (design tokens, designed loading, empty and error states) be a separate story?

A) Yes, a separate foundation story that the two report stories depend on (Recommended — builds the identity once and every report page reuses it)

B) No, include them inside each report story

C) Other (please describe after [Answer]: tag below)

[Answer]: A — a separate foundation story that every other website story depends on. Because library-reports-web is empty, this story also sets up the project: Vite + React + TypeScript, dev server on port 5174, the API base URL setting, Vitest + Testing Library with one passing test, the README (install, run, test), the app shell, design tokens and the designed loading/empty/error states. The sign-in story depends on it; each report page depends on the foundation, the sign-in story and its API story.

## Execution Checklist
- [ ] Read the answers and resolve any ambiguity
- [ ] Generate `personas.md` with the agreed personas
- [ ] Generate `stories.md` with the INVEST-compliant stories in the standard body
- [ ] Give every acceptance criterion a label (AC1, AC2, ...)
- [ ] Add `Depends on:` lines (website stories depend on the API stories)
- [ ] Map personas to stories
- [ ] Confirm every functional requirement (FR-API-1..5, FR-WEB-1..7) is covered by a story
