# Personas

## Librarian — "Lena"
- **Role**: `librarian` in the Library API.
- **Goal**: Chase overdue loans and see which books are in demand, without using admin tools.
- **Context**: Works at the desk on a desktop browser, signs in with her existing Library API account.
- **Frustrations**: `/api/loans/active` has no member name or days overdue; most-borrowed was admin-only.
- **Stories**: US-1, US-2, US-3, US-4, US-5, US-6, US-7

## Admin — "Arun"
- **Role**: `admin` in the Library API.
- **Goal**: Same reports as librarians, using the same account he already has.
- **Context**: Oversees the library and sometimes reviews the reports directly.
- **Stories**: US-1, US-2, US-5, US-6, US-7

## Member — "Maya" (denied role only)
- **Role**: `member` in the Library API.
- **Goal**: None on the reports site. She is documented only to define what is refused.
- **Expected behaviour**: Her sign-in may succeed at the API, but the site shows "access denied" and no report data; the report endpoints return 403 to her.
- **Stories**: US-1, US-2, US-5 (denied-path criteria)
