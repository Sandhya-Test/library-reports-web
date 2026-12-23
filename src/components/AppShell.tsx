import { useEffect, useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { applyTheme, getInitialTheme, nextTheme, type ThemeName } from "../theme/theme";
import styles from "./AppShell.module.css";

export const NAV_ITEMS = [
  { to: "/overdue", label: "Overdue loans", icon: "⏰" },
  { to: "/most-borrowed", label: "Most borrowed", icon: "📚" },
] as const;

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className={styles.header}>
      <span className={styles.ribbon} aria-hidden="true" data-testid="bookmark-ribbon" />
      <h1 className={styles.title}>{title}</h1>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}

export interface AppShellProps {
  children: ReactNode;
  /** Signed-in user's name; the slot is empty until sign-in exists (US-5). */
  user?: string;
  /** Signed-in user's role, shown next to the name. */
  role?: string;
  /** Sign-out handler; the control is only rendered when supplied (US-5). */
  onSignOut?: () => void;
}

export default function AppShell({ children, user, role, onSignOut }: AppShellProps) {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(nextTheme(theme));
  }

  return (
    <div className={styles.shell}>
      <nav className={styles.nav} aria-label="Main">
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true" />
          Library Reports
        </div>
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                }
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          {user ? (
            <span data-testid="shell-user">
              {user}
              {role ? ` · ${role}` : ""}
            </span>
          ) : null}
          {onSignOut ? (
            <button type="button" className={styles.themeButton} onClick={onSignOut}>
              Sign out
            </button>
          ) : null}
          <button type="button" className={styles.themeButton} onClick={toggleTheme}>
            {theme === "light" ? "Switch to dark" : "Switch to light"}
          </button>
        </div>
      </nav>
      <main className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
