import { Navigate, Route, Routes } from "react-router-dom";
import AppShell, { PageHeader } from "./components/AppShell";
import { EmptyState } from "./components/StateViews";
import { useAuth } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import SignInPage from "./pages/SignInPage";

function OverduePage() {
  return (
    <>
      <PageHeader
        title="Overdue loans"
        subtitle="Items past their due date, so you can follow up with members."
      />
      <EmptyState
        title="Nothing overdue yet"
        message="When loans pass their due date they will appear here."
      />
    </>
  );
}

function MostBorrowedPage() {
  return (
    <>
      <PageHeader
        title="Most borrowed"
        subtitle="The titles your members borrow most often."
      />
      <EmptyState
        title="No borrowing data yet"
        message="Once books are borrowed, the most popular titles will be ranked here."
      />
    </>
  );
}

function ProtectedShell() {
  const { user, signOut } = useAuth();
  return (
    <RequireAuth>
      <AppShell user={user?.full_name} role={user?.role} onSignOut={signOut}>
        <Routes>
          <Route path="/overdue" element={<OverduePage />} />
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
