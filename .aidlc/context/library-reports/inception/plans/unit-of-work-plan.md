# Unit of Work Plan

Approved decomposition: two units.
- **U1-api-reports**: US-1, US-2, US-3 (this repository, existing FastAPI app)
- **U2-reports-web**: US-4, US-5, US-6, US-7 (new repository `Sandhya-Test/library-reports-web`)

## Steps
- [x] Generate `inception/units/unit-of-work.md` (unit definitions, responsibilities, code organisation)
- [x] Generate `inception/units/unit-of-work-dependency.md` (dependency matrix)
- [x] Generate `inception/units/unit-of-work-story-map.md` (stories to units)
- [x] Validate unit boundaries and dependencies
- [x] Ensure all 7 stories are assigned to a unit

## Questions

## Question 1
How should the two units be built and sequenced?

A) library-api first, then reports-web, because the website's stories depend on the new endpoints and the CORS default (Recommended — the website can then be built and checked against the real API)

B) Both in parallel against an agreed contract

C) Other (please describe after [Answer]: tag below)

[Answer]: A) library-api first, then reports-web, because the website's stories depend on the new endpoints and the CORS default (Recommended — the website can then be built and checked against the real API)

## Question 2
Where does each unit's code live?

A) library-api in this repository, reports-web in the new empty repository, kept separate (Recommended — matches your request for a separate website)

B) Both in this repository

C) Other (please describe after [Answer]: tag below)

[Answer]: A) library-api in this repository, reports-web in the new empty repository, kept separate (Recommended — matches your request for a separate website)

## Question 3
How do the units communicate?

A) The website calls the Library API over HTTP with the librarian's existing bearer token, no shared code (Recommended — keeps the units independent)

B) A shared generated API client package

C) Other (please describe after [Answer]: tag below)

[Answer]: A) The website calls the Library API over HTTP with the librarian's existing bearer token, no shared code (Recommended — keeps the units independent)

## Question 4
Should US-3 (CORS default) stay with the library-api unit?

A) Yes, it is an API configuration change in app/core/config.py (Recommended — it changes the API, not the website)

B) Move it to reports-web

C) Other (please describe after [Answer]: tag below)

[Answer]: A) Yes, it is an API configuration change in app/core/config.py (Recommended — it changes the API, not the website)
