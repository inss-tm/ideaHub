import Link from "next/link";
import styles from "./AuthRequired.module.css";

interface AuthRequiredProps {
  title?: string;
  description?: string;
}

export function AuthRequired({
  title = "Member sign-in required",
  description = "Please log in or create an account to access this page.",
}: AuthRequiredProps) {
  return (
    <section className={styles.box} aria-labelledby="auth-required-title">
      <h1 id="auth-required-title" className={styles.title}>
        {title}
      </h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <Link href="/login" className="btn btn-primary">
          Log in
        </Link>
        <Link href="/signup" className="btn btn-secondary">
          Sign up
        </Link>
      </div>
    </section>
  );
}
