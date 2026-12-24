import styles from "./DaysOverdueChip.module.css";

export type Severity = "low" | "medium" | "high";

export function severityFor(days: number): Severity {
  if (days >= 30) return "high";
  if (days >= 8) return "medium";
  return "low";
}

export default function DaysOverdueChip({ days }: { days: number }) {
  const severity = severityFor(days);
  const icon = severity === "high" ? "⚠" : severity === "medium" ? "●" : "○";
  return (
    <span className={`${styles.chip} ${styles[severity]}`} data-severity={severity}>
      <span aria-hidden="true">{icon}</span>
      {days} {days === 1 ? "day" : "days"}
    </span>
  );
}
