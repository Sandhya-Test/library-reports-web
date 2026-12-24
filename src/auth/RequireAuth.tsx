import type { ReactNode } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { SessionExpiredState } from "../components/StateViews";
import { useAuth } from "./AuthContext";

/** Report routes render only for a signed-in librarian or admin. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, sessionExpired, clearExpired } = useAuth();
  const navigate = useNavigate();

  if (user) return <>{children}</>;

  if (sessionExpired) {
    return (
      <div style={{ maxWidth: 520, margin: "10vh auto", padding: "0 1rem" }}>
        <SessionExpiredState
          onSignIn={() => {
            clearExpired();
            navigate("/signin");
          }}
        />
      </div>
    );
  }
  return <Navigate to="/signin" replace />;
}
