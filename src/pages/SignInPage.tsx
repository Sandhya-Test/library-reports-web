import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import styles from "./SignInPage.module.css";

type Problem = "invalid" | "denied" | "error" | null;

const NETWORK_MESSAGE = "We could not reach the Library API. Check your connection and try again.";

export default function SignInPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [problem, setProblem] = useState<Problem>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/overdue" replace />;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: { username?: string; password?: string } = {};
    if (username.trim() === "") next.username = "Enter your username.";
    if (password === "") next.password = "Enter your password.";
    setErrors(next);
    setProblem(null);
    if (next.username || next.password) return;

    setBusy(true);
    const result = await signIn(username.trim(), password);
    setBusy(false);
    if (result.ok) navigate("/overdue");
    else setProblem(result.reason);
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <span className={styles.ribbon} aria-hidden="true" />
        <div className={styles.brand}>Library Reports</div>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.intro}>
          Use your Library API account. Reports are available to librarians and admins.
        </p>

        {problem === "invalid" ? (
          <div className={`${styles.banner} ${styles.bannerError}`} role="alert">
            Incorrect username or password
          </div>
        ) : null}
        {problem === "error" ? (
          <div className={`${styles.banner} ${styles.bannerError}`} role="alert">
            {NETWORK_MESSAGE}
          </div>
        ) : null}
        {problem === "denied" ? (
          <div className={`${styles.banner} ${styles.bannerWarning}`} role="alert">
            <span className={styles.bannerTitle}>Access denied</span>
            Reports are only available to librarians and admins. Ask a librarian if you need
            information from them.
          </div>
        ) : null}

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="username">
              Username
            </label>
            <input
              id="username"
              className={`${styles.input} ${errors.username ? styles.inputInvalid : ""}`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              aria-invalid={errors.username ? true : undefined}
              aria-describedby="username-help"
            />
            <span id="username-help" className={styles.help}>
              The username you use for the library system.
            </span>
            {errors.username ? <span className={styles.fieldError}>{errors.username}</span> : null}
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className={`${styles.input} ${errors.password ? styles.inputInvalid : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-invalid={errors.password ? true : undefined}
            />
            {errors.password ? <span className={styles.fieldError}>{errors.password}</span> : null}
          </div>
          <button type="submit" className={styles.submit} disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
