import { useState } from "react";
import { PageHeader } from "../components/AppShell";
import DataTable, { type Column } from "../components/DataTable";
import DaysOverdueChip from "../components/DaysOverdueChip";
import Pager from "../components/Pager";
import { EmptyState, ErrorState } from "../components/StateViews";
import { useApi } from "../api/useApi";
import type { OverdueLoan, OverdueLoansPage as OverduePageData } from "../api/types";
import styles from "./OverdueLoansPage.module.css";

export const PAGE_SIZE = 20;

export function formatDueDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

const columns: Column<OverdueLoan>[] = [
  {
    key: "member",
    header: "Member",
    render: (l) => (
      <div className={styles.member}>
        <span className={styles.name}>{l.member_full_name}</span>
        <span className={styles.username}>{l.member_username}</span>
      </div>
    ),
  },
  { key: "title", header: "Book title", render: (l) => l.book_title },
  {
    key: "due",
    header: "Due date",
    render: (l) => <time dateTime={l.due_at}>{formatDueDate(l.due_at)}</time>,
  },
  { key: "days", header: "Days overdue", render: (l) => <DaysOverdueChip days={l.days_overdue} /> },
];

export default function OverdueLoansPage() {
  const [offset, setOffset] = useState(0);
  const { data, loading, error, reload } = useApi<OverduePageData>(
    `/api/reports/overdue-loans?limit=${PAGE_SIZE}&offset=${offset}`,
  );

  let body;
  if (error) {
    body = <ErrorState message={error} onRetry={reload} />;
  } else if (loading && !data) {
    body = (
      <DataTable
        caption="Overdue loans"
        columns={columns}
        rows={[]}
        rowKey={(l) => l.loan_id}
        loading
      />
    );
  } else if (data && data.total === 0) {
    body = (
      <EmptyState
        title="No overdue loans"
        message="Every loan is on time. New overdue items will appear here."
      />
    );
  } else if (data) {
    body = (
      <>
        <DataTable
          caption="Overdue loans, most overdue first"
          columns={columns}
          rows={data.items}
          rowKey={(l) => l.loan_id}
          loading={loading}
          skeletonRows={data.items.length || 6}
        />
        <Pager
          offset={data.offset}
          limit={data.limit}
          total={data.total}
          disabled={loading}
          onPrevious={() => setOffset((o) => Math.max(0, o - PAGE_SIZE))}
          onNext={() => setOffset((o) => o + PAGE_SIZE)}
        />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Overdue loans"
        subtitle="Items past their due date, most overdue first, so you can follow up with members."
      />
      {body}
    </>
  );
}
