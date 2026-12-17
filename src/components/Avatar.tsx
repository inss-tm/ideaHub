import { getInitials } from "@/lib/format";
import styles from "./Avatar.module.css";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}

export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const sizeClass = styles[size];
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className={`${styles.avatar} ${sizeClass}`}
      />
    );
  }
  return (
    <span className={`${styles.fallback} ${sizeClass}`} aria-hidden="true">
      {getInitials(name)}
    </span>
  );
}
