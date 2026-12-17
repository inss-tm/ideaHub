import { IdeaStatus } from "@/lib/types";
import styles from "./StatusBadge.module.css";

export function StatusBadge({ status }: { status: IdeaStatus }) {
  const variant = styles[status.toLowerCase()];
  return <span className={`${styles.badge} ${variant}`}>{status}</span>;
}
