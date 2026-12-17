"use client";

import Link from "next/link";
import { useIdeaHub } from "@/context/IdeaHubContext";
import styles from "./Footer.module.css";

export function Footer() {
  const { refreshAll } = useIdeaHub();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.name}>IdeaHub</span>
          <span className={styles.separator} aria-hidden="true">
            ·
          </span>
          <span className={styles.tagline}>
            Club proposals, reviewed and shaped by members.
          </span>
        </div>
        <div className={styles.right}>
          <Link href="/" className={styles.link}>
            Home
          </Link>
          <Link href="/explore" className={styles.link}>
            Explore
          </Link>
          <Link href="/workspace" className={styles.link}>
            Workspace
          </Link>
          <Link href="/propose" className={styles.link}>
            Propose Idea
          </Link>
          <button
            type="button"
            onClick={() => void refreshAll(true)}
            className={styles.resetBtn}
            title="Bypass cache and sync latest proposals from the server"
          >
            Refresh feed
          </button>
        </div>
      </div>
    </footer>
  );
}
