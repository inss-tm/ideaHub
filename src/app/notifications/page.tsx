"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AuthRequired } from "@/components/AuthRequired";
import { DashboardSkeleton } from "@/components/Skeleton";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { formatRelativeDate } from "@/lib/format";
import styles from "./page.module.css";

export default function NotificationsPage() {
  const {
    currentUser,
    isHydrated,
    wsConnected,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useIdeaHub();

  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (filter === "unread") {
      return notifications.filter((n) => !n.isRead);
    }
    return notifications;
  }, [notifications, filter]);

  if (!isHydrated) {
    return <DashboardSkeleton />;
  }

  if (!currentUser) {
    return (
      <AuthRequired
        title="Sign in to view notifications"
        description="Receive live WebSocket updates when your proposals are reviewed or discussed."
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Notifications</h1>
            <span
              className={`${styles.livePill} ${
                wsConnected ? styles.liveOnline : styles.liveOffline
              }`}
              role="status"
            >
              <span className={styles.liveDot} aria-hidden="true" />
              {wsConnected ? "Live WebSocket" : "Connecting..."}
            </span>
          </div>
          <p className={styles.subtitle}>
            Real-time updates on proposal approvals, votes, and discussions.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={() => void markAllNotificationsRead()}
            className="btn btn-secondary btn-sm"
          >
            Mark all read ({unreadCount})
          </button>
        )}
      </header>

      <div className={styles.filters} role="tablist" aria-label="Notification filter">
        <button
          type="button"
          role="tab"
          aria-selected={filter === "all"}
          onClick={() => setFilter("all")}
          className={`${styles.filterBtn} ${
            filter === "all" ? styles.filterBtnActive : ""
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "unread"}
          onClick={() => setFilter("unread")}
          className={`${styles.filterBtn} ${
            filter === "unread" ? styles.filterBtnActive : ""
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {visibleNotifications.length === 0 ? (
        <section className={styles.empty}>
          <h2>All caught up</h2>
          <p>
            {filter === "unread"
              ? "You have no unread notifications."
              : "New activity on your proposals will appear here in real time."}
          </p>
        </section>
      ) : (
        <ul className={styles.list} aria-live="polite">
          {visibleNotifications.map((item) => (
            <li
              key={item.id}
              className={`${styles.item} ${!item.isRead ? styles.itemUnread : ""}`}
            >
              <div className={styles.itemBody}>
                <div className={styles.itemTop}>
                  <strong className={styles.itemTitle}>{item.title}</strong>
                  <time dateTime={item.createdAt} className={styles.itemDate}>
                    {formatRelativeDate(item.createdAt)}
                  </time>
                </div>
                <p className={styles.itemMessage}>{item.message}</p>
              </div>

              <div className={styles.itemActions}>
                {item.ideaId && (
                  <Link
                    href={`/ideas/${item.ideaId}`}
                    onClick={() => {
                      if (!item.isRead) void markNotificationRead(item.id);
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    View Idea
                  </Link>
                )}
                {!item.isRead && (
                  <button
                    type="button"
                    onClick={() => void markNotificationRead(item.id)}
                    className="btn btn-ghost btn-sm"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
