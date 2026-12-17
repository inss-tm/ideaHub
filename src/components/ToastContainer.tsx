"use client";

import { useToast } from "@/context/ToastContext";
import styles from "./ToastContainer.module.css";

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <aside
      className={styles.container}
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`${styles.toast} ${styles[toast.variant]}`}
        >
          <div className={styles.body}>
            <p className={styles.title}>{toast.title}</p>
            {toast.description && (
              <p className={styles.description}>{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className={styles.closeBtn}
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      ))}
    </aside>
  );
}
