/** Types taken from the Library API (app/schemas.py: LoginIn, TokenOut, UserOut). */
export type Role = "member" | "librarian" | "admin";

export interface User {
  id: number;
  username: string;
  full_name: string;
  role: Role;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

/** Roles allowed into the reports site. */
export const ALLOWED_ROLES: readonly Role[] = ["librarian", "admin"];

export function isAllowedRole(role: string): role is Role {
  return (ALLOWED_ROLES as readonly string[]).includes(role);
}

/** One row of GET /api/reports/most-borrowed (app/schemas.py: MostBorrowedItem). */
export interface MostBorrowedItem {
  rank: number;
  book_id: number;
  title: string;
  author: string;
  borrow_count: number;
}

/** One row of GET /api/reports/overdue-loans (app/schemas.py: OverdueLoan). */
export interface OverdueLoan {
  loan_id: number;
  member_full_name: string;
  member_username: string;
  book_title: string;
  due_at: string;
  days_overdue: number;
}

/** Response of GET /api/reports/overdue-loans (app/schemas.py: OverdueLoansPage). */
export interface OverdueLoansPage {
  items: OverdueLoan[];
  total: number;
  limit: number;
  offset: number;
}
