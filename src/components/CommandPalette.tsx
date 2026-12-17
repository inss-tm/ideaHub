"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { useTheme } from "@/context/ThemeContext";
import styles from "./CommandPalette.module.css";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: "Navigation" | "Proposals" | "Actions";
  onSelect: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { currentUser, state } = useIdeaHub();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("ideahub:open-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("ideahub:open-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (path: string) => {
      setOpen(false);
      router.push(path);
    };

    const nav: PaletteItem[] = [
      { id: "nav-home", label: "Home", hint: "SSG Landing", group: "Navigation", onSelect: () => go("/") },
      { id: "nav-explore", label: "Explore Ideas", hint: "Browse & Infinite Scroll", group: "Navigation", onSelect: () => go("/explore") },
      { id: "nav-workspace", label: "Collaborative Workspace", hint: "Real-time Board", group: "Navigation", onSelect: () => go("/workspace") },
      ...(currentUser
        ? [
            { id: "nav-propose", label: "Propose an Idea", hint: "Submit proposal", group: "Navigation" as const, onSelect: () => go("/propose") },
            { id: "nav-mine", label: "My Ideas", hint: "User Dashboard", group: "Navigation" as const, onSelect: () => go("/my-ideas") },
            { id: "nav-notifications", label: "Notifications", hint: "Live WebSocket updates", group: "Navigation" as const, onSelect: () => go("/notifications") },
            { id: "nav-profile", label: "Profile Settings", hint: `@${currentUser.username}`, group: "Navigation" as const, onSelect: () => go("/profile") },
          ]
        : [
            { id: "nav-login", label: "Log in", hint: "Member sign in", group: "Navigation" as const, onSelect: () => go("/login") },
            { id: "nav-signup", label: "Sign up", hint: "Create account", group: "Navigation" as const, onSelect: () => go("/signup") },
          ]),
      ...(currentUser?.role === "admin"
        ? [{ id: "nav-admin", label: "Admin Dashboard", hint: "Moderation & Audit Logs", group: "Navigation" as const, onSelect: () => go("/admin") }]
        : []),
    ];

    const ideaItems: PaletteItem[] = state.ideas
      .filter((i) => i.status === "Approved")
      .slice(0, 12)
      .map((idea) => ({
        id: `idea-${idea.id}`,
        label: idea.title,
        hint: `${idea.category} · ${idea.voterIds.length} votes`,
        group: "Proposals",
        onSelect: () => go(`/ideas/${idea.id}`),
      }));

    const actions: PaletteItem[] = [
      {
        id: "act-theme",
        label: `Switch to ${theme === "light" ? "Dark" : "Light"} Mode`,
        hint: "Appearance",
        group: "Actions",
        onSelect: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];

    const all = [...nav, ...ideaItems, ...actions];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 10);
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [currentUser, state.ideas, theme, toggleTheme, query, router]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0,
      );
    } else if (e.key === "Enter" && items[activeIndex]) {
      e.preventDefault();
      items[activeIndex].onSelect();
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.inputRow}>
          <label htmlFor="command-palette-input" className="sr-only">
            Search commands and proposals
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search proposals..."
            className={styles.input}
          />
          <kbd className={styles.kbd}>ESC</kbd>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>No matching commands or proposals.</p>
        ) : (
          <ul className={styles.list} role="listbox">
            {items.map((item, idx) => (
              <li key={item.id} role="option" aria-selected={idx === activeIndex}>
                <button
                  type="button"
                  onClick={item.onSelect}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`${styles.item} ${
                    idx === activeIndex ? styles.itemActive : ""
                  }`}
                >
                  <span className={styles.itemLeft}>
                    <span className={styles.groupTag}>{item.group}</span>
                    <span className={styles.itemLabel}>{item.label}</span>
                  </span>
                  <span className={styles.itemHint}>{item.hint}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
