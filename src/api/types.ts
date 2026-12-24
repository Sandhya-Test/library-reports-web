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
