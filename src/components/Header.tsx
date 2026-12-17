"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { useTheme } from "@/context/ThemeContext";
import { formatRelativeDate } from "@/lib/format";
import { Avatar } from "./Avatar";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentUser,
    state,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    logout,
  } = useIdeaHub();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const pendingCount = state.ideas.filter((i) => i.status === "Pending").length;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const closeMenu = () => {
    setMenuOpen(false);
    setNotifOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    router.push("/");
  };

  const navLinks = [
    { href: "/", label: "Home", show: true },
    { href: "/explore", label: "Explore", show: true },
    { href: "/workspace", label: "Workspace", show: true },
    { href: "/propose", label: "Propose", show: Boolean(currentUser) },
    { href: "/my-ideas", label: "My Ideas", show: Boolean(currentUser) },
    {
      href: "/admin",
      label: "Admin",
      show: currentUser?.role === "admin",
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
  ].filter((item) => item.show);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} onClick={closeMenu}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandText}>IdeaHub</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navLinks.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
              >
                {item.label}
                {item.badge !== undefined && (
                  <span className={styles.badge} aria-label={`${item.badge} pending`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className={styles.desktopActions}>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("ideahub:open-palette"))}
            className={styles.themeBtn}
            aria-label="Open command palette (Ctrl+K)"
            title="Open command palette (Ctrl+K)"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={styles.themeBtn}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>

          {currentUser ? (
            <div className={styles.userCluster}>
              <div className={styles.notifWrap}>
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  className={styles.notifBtn}
                  aria-expanded={notifOpen}
                  aria-label={`Notifications (${unreadCount} unread)`}
                >
                  <span aria-hidden="true">Notifications</span>
                  {unreadCount > 0 && (
                    <span className={styles.badge}>{unreadCount}</span>
                  )}
                </button>

                {notifOpen && (
                  <div className={styles.notifPanel} role="region" aria-label="Notifications">
                    <div className={styles.notifHeader}>
                      <Link
                        href="/notifications"
                        onClick={() => setNotifOpen(false)}
                        className={styles.notifHeading}
                      >
                        Notifications →
                      </Link>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => void markAllNotificationsRead()}
                          className={styles.markAllBtn}
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    {notifications.length === 0 ? (
                      <p className={styles.notifEmpty}>No notifications yet.</p>
                    ) : (
                      <ul className={styles.notifList}>
                        {notifications.slice(0, 10).map((n) => (
                          <li
                            key={n.id}
                            className={`${styles.notifItem} ${
                              !n.isRead ? styles.notifUnread : ""
                            }`}
                          >
                            <button
                              type="button"
                              className={styles.notifItemBtn}
                              onClick={() => {
                                void markNotificationRead(n.id);
                                setNotifOpen(false);
                                if (n.ideaId) {
                                  router.push(`/ideas/${n.ideaId}`);
                                }
                              }}
                            >
                              <div className={styles.notifTitleRow}>
                                <span className={styles.notifTitle}>{n.title}</span>
                                <time className={styles.notifTime}>
                                  {formatRelativeDate(n.createdAt)}
                                </time>
                              </div>
                              <p className={styles.notifMsg}>{n.message}</p>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <Link href="/profile" className={styles.userPill}>
                <Avatar name={currentUser.name} src={currentUser.avatarUrl} size="sm" />
                <span className={styles.userHandle}>@{currentUser.username}</span>
                {currentUser.role === "admin" && (
                  <span className={styles.roleTag}>Owner</span>
                )}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className={styles.authLinks}>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link href="/signup" className="btn btn-primary btn-sm">
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileList}>
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
                  >
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span className={styles.badge}>{item.badge}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.mobileAuth}>
            <button
              type="button"
              onClick={toggleTheme}
              className="btn btn-secondary btn-sm"
              style={{ width: "100%", marginBottom: 10 }}
            >
              Switch to {theme === "light" ? "dark" : "light"} mode
            </button>
            {currentUser ? (
              <div className={styles.mobileUserRow}>
                <div className={styles.userPill}>
                  <Avatar name={currentUser.name} src={currentUser.avatarUrl} size="sm" />
                  <span className={styles.userHandle}>@{currentUser.username}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-secondary btn-sm"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className={styles.mobileAuthButtons}>
                <Link href="/login" onClick={closeMenu} className="btn btn-secondary">
                  Log in
                </Link>
                <Link href="/signup" onClick={closeMenu} className="btn btn-primary">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
