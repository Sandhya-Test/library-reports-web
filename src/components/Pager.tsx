import styles from "./Pager.module.css";

interface PagerProps {
  offset: number;
  limit: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  disabled?: boolean;
}

export default function Pager({ offset, limit, total, onPrevious, onNext, disabled }: PagerProps) {
  const from = total === 0 ? 0 : offset + 1;
  const to = Math.min(offset + limit, total);
  const hasPrevious = offset > 0;
  const hasNext = offset + limit < total;
  return (
    <nav className={styles.pager} aria-label="Pagination">
      <span className={styles.summary}>
        Showing {from}–{to} of {total}
      </span>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          onClick={onPrevious}
          disabled={disabled || !hasPrevious}
        >
          Previous
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={onNext}
          disabled={disabled || !hasNext}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
