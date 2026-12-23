import styles from "./StateViews.module.css";

export function LoadingState({ label = "Loading report…" }: { label?: string }) {
  return (
    <div className={styles.panel} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <p className={styles.message}>{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className={styles.panel}>
      <div className={styles.illustration} aria-hidden="true">
        <span className={styles.illustrationRibbon} data-testid="empty-ribbon" />
      </div>
      <h2 className={styles.heading}>{title}</h2>
      <p className={styles.message}>{message}</p>
    </div>
  );
}

export function ErrorState({
  title = "We couldn't load this report",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className={`${styles.panel} ${styles.error}`} role="alert">
      <h2 className={styles.heading}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry ? (
        <button type="button" className={styles.action} onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}
