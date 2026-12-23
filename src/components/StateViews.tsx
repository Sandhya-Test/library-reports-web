import styles from "./StateViews.module.css";

export interface StateAction {
  label: string;
  onClick: () => void;
}

export function LoadingState({
  label = "Loading report…",
  rows = 4,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div className={styles.panel} role="status" aria-live="polite" aria-label={label}>
      <div className={styles.skeletonList} aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className={styles.skeletonRow} data-testid="skeleton" />
        ))}
      </div>
      <p className={styles.message}>{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: StateAction;
}) {
  return (
    <div className={styles.panel}>
      <div className={styles.illustration} aria-hidden="true" data-testid="empty-icon">
        <span className={styles.illustrationRibbon} data-testid="empty-ribbon" />
      </div>
      <h2 className={styles.heading}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {action ? (
        <button type="button" className={styles.action} onClick={action.onClick}>
          {action.label}
        </button>
      ) : null}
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

export function SessionExpiredState({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className={styles.panel} role="alert">
      <h2 className={styles.heading}>Your session has expired</h2>
      <p className={styles.message}>
        For your security you were signed out. Sign in again to keep viewing the reports.
      </p>
      <button type="button" className={styles.action} onClick={onSignIn}>
        Sign in again
      </button>
    </div>
  );
}
