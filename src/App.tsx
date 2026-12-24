import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import { useAuth } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import MostBorrowedPage from "./pages/MostBorrowedPage";
import OverdueLoansPage from "./pages/OverdueLoansPage";
import SignInPage from "./pages/SignInPage";

function ProtectedShell() {
  const { user, signOut } = useAuth();
  return (
    <RequireAuth>
      <AppShell user={user?.full_name} role={user?.role} onSignOut={signOut}>
        <Routes>
          <Route path="/overdue" element={<OverdueLoansPage />} />
          <Route path="/most-borrowed" element={<MostBorrowedPage />} />
          <Route path="*" element={<Navigate to="/overdue" replace />} />
        </Routes>
      </AppShell>
    </RequireAuth>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/" element={<Navigate to="/overdue" replace />} />
      <Route path="/*" element={<ProtectedShell />} />
    </Routes>
  );
}
