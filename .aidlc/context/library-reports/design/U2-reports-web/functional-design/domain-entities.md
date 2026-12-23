# Domain Entities: U2-reports-web

Typed from the contracts in `code-map.md`; U2 has no API code.

```ts
export type Role = 'admin' | 'librarian' | 'member';
export interface AuthUser { id: number; username: string; full_name: string; role: Role }
export interface LoginResult { access_token: string; token_type: string; user: AuthUser }

export interface OverdueLoan {
  loan_id: number; member_full_name: string; member_username: string;
  book_title: string; due_at: string; days_overdue: number;
}
export interface OverdueLoansPage { items: OverdueLoan[]; total: number; limit: number; offset: number }

export interface MostBorrowedItem { rank: number; book_id: number; title: string; author: string; borrow_count: number }
export type MostBorrowedResponse = MostBorrowedItem[];

export interface ValidationDetail { loc: (string | number)[]; msg: string; type: string }
export interface ApiErrorBody { detail: string | ValidationDetail[] }
```

## Client-side state entities
| Entity | Fields |
|---|---|
| Session | `token: string`, `user: AuthUser`; memory plus sessionStorage |
| RequestState<T> | `status: 'loading' \| 'success' \| 'empty' \| 'error' \| 'denied' \| 'expired'`, `data?: T`, `message?: string` |
| OverdueView | `offset: number`, `limit: 20` |
| MostBorrowedView | `topN: 5 \| 10 \| 20` |
| Theme | `'light' \| 'dark'` |

## Notes
Scalar types of `id` and numeric fields are inferred; U1 Build verifies them and corrects `code-map.md`.
