import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrapper} aria-labelledby="not-found-title">
      <p className={styles.code}>404</p>
      <h1 id="not-found-title" className={styles.title}>
        Page not found
      </h1>
      <p className={styles.description}>
        The page or proposal you are looking for does not exist, was withdrawn, or is not publicly visible.
      </p>
      <div className={styles.actions}>
        <Link href="/" className="btn btn-primary">
          Back to Public Feed
        </Link>
        <Link href="/propose" className="btn btn-secondary">
          Propose an Idea
        </Link>
      </div>
    </section>
  );
}
