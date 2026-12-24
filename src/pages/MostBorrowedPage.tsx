import { useState } from "react";
import { PageHeader } from "../components/AppShell";
import DataTable, { type Column } from "../components/DataTable";
import { EmptyState, ErrorState } from "../components/StateViews";
import { useApi } from "../api/useApi";
import type { MostBorrowedItem } from "../api/types";
import styles from "./MostBorrowedPage.module.css";

export const TOP_N_OPTIONS = [5, 10, 20] as const;
export const DEFAULT_TOP_N = 10;

export default function MostBorrowedPage() {
  const [topN, setTopN] = useState<number>(DEFAULT_TOP_N);
  const { data, loading, error, reload } = useApi<MostBorrowedItem[]>(
    `/api/reports/most-borrowed?limit=${topN}`,
  );

  const maxCount = data && data.length > 0 ? Math.max(...data.map((i) => i.borrow_count)) : 0;

  const columns: Column<MostBorrowedItem>[] = [
    {
      key: "rank",
      header: "Rank",
      render: (i) => <span className={styles.rank}>{i.rank}</span>,
    },
    {
      key: "book",
      header: "Book",
      render: (i) => (
        <div className={styles.book}>
          <span className={styles.title}>{i.title}</span>
          <span className={styles.author}>{i.author}</span>
        </div>
      ),
    },
    {
      key: "count",
      header: "Times borrowed",
      render: (i) => {
        const pct = maxCount > 0 ? Math.round((i.borrow_count / maxCount) * 100) : 0;
        return (
          <div className={styles.countCell}>
            <span className={styles.count}>{i.borrow_count}</span>
            <span className={styles.track} aria-hidden="true">
              <span className={styles.bar} data-testid="count-bar" style={{ width: `${pct}%` }} />
            </span>
          </div>
        );
      },
    },
  ];

  const selector = (
    <div className={styles.selector} role="group" aria-label="Number of titles to show">
      <span className={styles.selectorLabel}>Show top</span>
      {TOP_N_OPTIONS.map((n) => (
        <button
          key={n}
          type="button"
          className={`${styles.option} ${n === topN ? styles.optionActive : ""}`}
          aria-pressed={n === topN}
          onClick={() => setTopN(n)}
        >
          {n}
        </button>
      ))}
    </div>
  );

  let body;
  if (error) {
    body = <ErrorState message={error} onRetry={reload} />;
  } else if (loading) {
    body = (
      <DataTable
        caption="Most borrowed books"
        columns={columns}
        rows={[]}
        rowKey={(i) => i.book_id}
        loading
        skeletonRows={Math.min(topN, 6)}
      />
    );
  } else if (data && data.length === 0) {
    body = (
      <EmptyState
        title="No borrowing data yet"
        message="Once books are borrowed, the most popular titles will be ranked here."
      />
    );
  } else if (data) {
    body = (
      <DataTable
        caption={`Top ${topN} most borrowed books of all time`}
        columns={columns}
        rows={data}
        rowKey={(i) => i.book_id}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Most borrowed"
        subtitle="The titles your members borrow most often, across all time."
      />
      {selector}
      {body}
    </>
  );
}
