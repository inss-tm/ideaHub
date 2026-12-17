"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import styles from "@/components/AuthCard.module.css";
import { useIdeaHub } from "@/context/IdeaHubContext";

export default function SignUpPage() {
  const router = useRouter();
  const { currentUser, signup } = useIdeaHub();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      router.replace("/");
    }
  }, [currentUser, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const res = await signup({ username, email, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Unable to create account.");
      return;
    }
    router.push("/");
  };

  return (
    <section className={styles.wrapper} aria-labelledby="signup-title">
      <header className={styles.header}>
        <h1 id="signup-title" className={styles.title}>
          Create an account
        </h1>
        <p className={styles.subtitle}>
          Join IdeaHub as a club member to submit proposals and vote.
        </p>
      </header>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className="field-group">
          <label htmlFor="signup-username" className="field-label">
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="alex_chen"
            className="field-input"
            required
          />
          <span className="field-hint">
            Lowercase letters, numbers, hyphens, or underscores.
          </span>
        </div>

        <div className="field-group">
          <label htmlFor="signup-email" className="field-label">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@ideahub.club"
            className="field-input"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="signup-password" className="field-label">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="field-input"
            required
          />
        </div>

        {error && (
          <p className="alert-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`btn btn-primary ${styles.submitBtn}`}
        >
          {submitting ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <p className={styles.footerText}>
        Already a member?{" "}
        <Link href="/login" className={styles.footerLink}>
          Log in
        </Link>
      </p>
    </section>
  );
}
