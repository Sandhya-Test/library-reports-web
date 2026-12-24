import { Navigate, Route, Routes } from "react-router-dom";
import AppShell, { PageHeader } from "./components/AppShell";
import { EmptyState } from "./components/StateViews";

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

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/overdue" replace />} />
        <Route path="/overdue" element={<OverduePage />} />
        <Route path="/most-borrowed" element={<MostBorrowedPage />} />
        <Route path="*" element={<Navigate to="/overdue" replace />} />
      </Routes>
    </AppShell>
  );
}
