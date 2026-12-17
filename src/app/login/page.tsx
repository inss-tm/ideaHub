"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import styles from "@/components/AuthCard.module.css";
import { useIdeaHub } from "@/context/IdeaHubContext";

export default function LoginPage() {
  const router = useRouter();
  const { currentUser, login, loginAsDemo } = useIdeaHub();
  const [identifier, setIdentifier] = useState("");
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
    const res = await login(identifier, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in.");
      return;
    }
    router.push("/");
  };

  const handleDemo = async (role: "member" | "admin") => {
    setError("");
    setSubmitting(true);
    const res = await loginAsDemo(role);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Could not sign in to demo account.");
      return;
    }
    router.push(role === "admin" ? "/admin" : "/");
  };

  return (
    <section className={styles.wrapper} aria-labelledby="login-title">
      <header className={styles.header}>
        <h1 id="login-title" className={styles.title}>
          Log in to IdeaHub
        </h1>
        <p className={styles.subtitle}>
          Access your member account to propose, vote, and discuss.
        </p>
      </header>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className="field-group">
          <label htmlFor="login-identifier" className="field-label">
            Email or username
          </label>
          <input
            id="login-identifier"
            type="text"
            autoComplete="username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="marcus@ideahub.club"
            className="field-input"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="login-password" className="field-label">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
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
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <div className={styles.divider}>Quick demo access</div>

      <div className={styles.demoGrid}>
        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleDemo("member")}
          className="btn btn-secondary btn-sm"
        >
          Demo Member (@marcus)
        </button>
        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleDemo("admin")}
          className="btn btn-secondary btn-sm"
        >
          Demo Owner (@claire)
        </button>
      </div>

      <p className={styles.footerText}>
        New to the club?{" "}
        <Link href="/signup" className={styles.footerLink}>
          Create an account
        </Link>
      </p>
    </section>
  );
}
