import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreFeedClient } from "@/components/ExploreFeedClient";
import { FeedSkeleton } from "@/components/Skeleton";
import { fetchCachedPublicFeed } from "@/lib/server-api";
import { IdeaCategory } from "@/lib/types";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Explore Ideas — IdeaHub",
  description:
    "Discover approved club projects, events, and improvements. Filter by category, sort by votes or discussion, and upvote proposals.",
};

type SearchParams = Promise<{
  category?: string;
  sort?: string;
  pinned?: string;
  search?: string;
}>;

async function ExploreFeedLoader({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const rawCategory = sp.category;
  const initialCategory: "All" | IdeaCategory =
    rawCategory === "Project" || rawCategory === "Event" || rawCategory === "Improvement"
      ? rawCategory
      : "All";
  const initialSort =
    sp.sort === "discussed" || sp.sort === "recent" ? sp.sort : "popular";
  const initialPinned = sp.pinned === "pinned" ? "pinned" : "all";
  const initialSearch = sp.search ?? "";

  const initialData = await fetchCachedPublicFeed({
    page: 1,
    limit: 6,
    category: initialCategory === "All" ? "ALL" : initialCategory.toUpperCase(),
    sort: initialSort,
    pinned: initialPinned,
    search: initialSearch || undefined,
  });

  return (
    <ExploreFeedClient
      initialItems={initialData?.items ?? []}
      initialMeta={
        initialData?.meta ?? {
          total: 0,
          page: 1,
          limit: 6,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false,
        }
      }
      initialCategory={initialCategory}
      initialSort={initialSort}
      initialPinned={initialPinned}
      initialSearch={initialSearch}
    />
  );
}

export default function ExplorePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className={styles.page}>
      <Suspense fallback={<FeedSkeleton count={6} />}>
        <ExploreFeedLoader searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
