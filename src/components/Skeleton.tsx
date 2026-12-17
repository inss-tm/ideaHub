import styles from "./Skeleton.module.css";

export function SkeletonBox({
  width = "100%",
  height = 16,
  radius = 6,
}: {
  width?: string | number;
  height?: number;
  radius?: number;
}) {
  return (
    <span
      className={styles.box}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function FeedSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={styles.stack} aria-busy="true" aria-label="Loading proposals">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className={styles.card}>
          <SkeletonBox width={48} height={58} radius={8} />
          <div className={styles.cardBody}>
            <div className={styles.row}>
              <SkeletonBox width={72} height={20} radius={999} />
              <SkeletonBox width={90} height={14} />
            </div>
            <SkeletonBox width="70%" height={22} />
            <SkeletonBox width="95%" height={15} />
            <SkeletonBox width="60%" height={15} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function IdeaDetailSkeleton() {
  return (
    <div className={styles.detailWrap} aria-busy="true" aria-label="Loading proposal">
      <SkeletonBox width={140} height={16} />
      <div className={styles.detailCard}>
        <div className={styles.row}>
          <SkeletonBox width={80} height={22} radius={999} />
          <SkeletonBox width={110} height={16} />
        </div>
        <SkeletonBox width="85%" height={32} />
        <SkeletonBox width="100%" height={16} />
        <SkeletonBox width="92%" height={16} />
        <SkeletonBox width="76%" height={16} />
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className={styles.stack} aria-busy="true" aria-label="Loading dashboard">
      <div className={styles.statsRow}>
        <SkeletonBox height={76} radius={12} />
        <SkeletonBox height={76} radius={12} />
        <SkeletonBox height={76} radius={12} />
        <SkeletonBox height={76} radius={12} />
      </div>
      <FeedSkeleton count={3} />
    </div>
  );
}
