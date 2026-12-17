"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { IdeaCard } from "@/components/IdeaCard";
import { FeedSkeleton } from "@/components/Skeleton";
import { useIdeaHub } from "@/context/IdeaHubContext";
import { fetchRecommendedIdeas, semanticSearchIdeas } from "@/lib/api";
import { setCached } from "@/lib/cache";
import { Idea, IdeaCategory, PaginationMeta } from "@/lib/types";
import styles from "@/app/explore/page.module.css";

type CategoryFilter = "All" | IdeaCategory;
type SortOption = "popular" | "discussed" | "recent";
type PinnedFilter = "all" | "pinned";

const CATEGORIES: CategoryFilter[] = ["All", "Project", "Event", "Improvement"];
const PAGE_SIZE = 6;

interface ExploreFeedClientProps {
  initialItems: Idea[];
  initialMeta: PaginationMeta;
  initialCategory: CategoryFilter;
  initialSort: SortOption;
  initialPinned: PinnedFilter;
  initialSearch: string;
}

export function ExploreFeedClient({
  initialItems,
  initialMeta,
  initialCategory,
  initialSort,
  initialPinned,
  initialSearch,
}: ExploreFeedClientProps) {
  const { state, currentUser, apiError, fetchPublicFeed } = useIdeaHub();

  const [search, setSearch] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [pinnedFilter, setPinnedFilter] = useState<PinnedFilter>(initialPinned);

  const [feedItems, setFeedItems] = useState<Idea[]>(initialItems);
  const [meta, setMeta] = useState<PaginationMeta>(initialMeta);
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [authNotice, setAuthNotice] = useState(false);
  const [semanticMode, setSemanticMode] = useState(false);
  const [recommended, setRecommended] = useState<Idea[]>([]);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const loadFirstPage = useCallback(async () => {
    setLoadingFeed(true);
    try {
      if (semanticMode && debouncedSearch.trim().length >= 2) {
        const items = await semanticSearchIdeas(debouncedSearch.trim(), 12);
        const filtered =
          category === "All"
            ? items
            : items.filter((i) => i.category === category);
        setFeedItems(filtered);
        setMeta({
          total: filtered.length,
          page: 1,
          limit: filtered.length || PAGE_SIZE,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false,
        });
        return;
      }

      const res = await fetchPublicFeed({
        search: debouncedSearch,
        category,
        sort: sortBy,
        pinned: pinnedFilter,
        page: 1,
        limit: PAGE_SIZE,
      });
      setFeedItems(res.items);
      setMeta(res.meta);
    } catch {
      // Handled by context apiError
    } finally {
      setLoadingFeed(false);
    }
  }, [
    debouncedSearch,
    category,
    sortBy,
    pinnedFilter,
    semanticMode,
    fetchPublicFeed,
  ]);

  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    void fetchRecommendedIdeas(3)
      .then((items) => {
        if (!cancelled) setRecommended(items);
      })
      .catch(() => {
        if (!cancelled) setRecommended([]);
      });
    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (initialItems.length > 0) {
        const params = new URLSearchParams({
          category: initialCategory === "All" ? "ALL" : initialCategory.toUpperCase(),
          sort: initialSort,
          pinned: initialPinned,
          page: "1",
          limit: String(PAGE_SIZE),
        });
        if (initialSearch.trim()) params.set("search", initialSearch.trim());
        setCached(
          `ideas:feed:${params.toString()}`,
          { items: initialItems, meta: initialMeta },
          30_000,
        );
        return;
      }
    }
    void loadFirstPage();
  }, [
    loadFirstPage,
    initialItems,
    initialMeta,
    initialCategory,
    initialSort,
    initialPinned,
    initialSearch,
  ]);

  // Sync optimistic votes & real-time updates from IdeaHubContext into feedItems
  const syncedItems = feedItems.map((item) => {
    const live = state.ideas.find((i) => i.id === item.id);
    return live ?? item;
  });

  const loadMore = useCallback(async () => {
    if (loadingMore || loadingFeed || !meta.hasNextPage) return;
    setLoadingMore(true);
    try {
      const nextPage = meta.page + 1;
      const res = await fetchPublicFeed({
        search: debouncedSearch,
        category,
        sort: sortBy,
        pinned: pinnedFilter,
        page: nextPage,
        limit: PAGE_SIZE,
      });
      setFeedItems((prev) => {
        const seen = new Set(prev.map((i) => i.id));
        const appended = res.items.filter((i) => !seen.has(i.id));
        return [...prev, ...appended];
      });
      setMeta(res.meta);
    } catch {
      // Handled by context
    } finally {
      setLoadingMore(false);
    }
  }, [
    loadingMore,
    loadingFeed,
    meta.hasNextPage,
    meta.page,
    fetchPublicFeed,
    debouncedSearch,
    category,
    sortBy,
    pinnedFilter,
  ]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !meta.hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void loadMore();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [meta.hasNextPage, loadMore]);

  const pinnedIdeas = syncedItems.filter((i) => i.isPinned);
  const regularIdeas = syncedItems.filter((i) => !i.isPinned);

  return (
    <>
      <section className={styles.hero} aria-labelledby="explore-heading">
        <div>
          <h1 id="explore-heading" className={styles.heading}>
            Explore Ideas
          </h1>
          <p className={styles.subheading}>
            Browse owner-approved proposals. Upvote what matters and join fresh discussions.
          </p>
        </div>
        <div className={styles.heroActions}>
          {currentUser ? (
            <Link href="/propose" className="btn btn-primary">
              Propose an Idea
            </Link>
          ) : (
            <Link href="/login" className="btn btn-primary">
              Sign in to Propose
            </Link>
          )}
        </div>
      </section>

      {apiError && (
        <aside className="alert-error" role="alert">
          Unable to reach the IdeaHub API ({apiError}). Make sure the NestJS backend is running on port 4000.
        </aside>
      )}

      {authNotice && !currentUser && (
        <aside className={styles.authBanner} role="status">
          <span>Sign in as a club member to vote on ideas or join discussions.</span>
          <div className={styles.authBannerActions}>
            <Link href="/login" className="btn btn-primary btn-sm">
              Log in
            </Link>
            <button
              type="button"
              onClick={() => setAuthNotice(false)}
              className="btn btn-ghost btn-sm"
            >
              Dismiss
            </button>
          </div>
        </aside>
      )}

      <section className={styles.controls} aria-label="Filter and sort proposals">
        <div className={styles.searchWrap}>
          <label htmlFor="explore-search" className="sr-only">
            Search proposals
          </label>
          <input
            id="explore-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              semanticMode
                ? "Describe what you're looking for (AI semantic search)..."
                : "Search approved ideas..."
            }
            className={`field-input ${styles.searchInput}`}
          />
          <button
            type="button"
            onClick={() => setSemanticMode((prev) => !prev)}
            aria-pressed={semanticMode}
            className={`${styles.tabBtn} ${styles.semanticBtn} ${semanticMode ? styles.tabBtnActive : ""}`}
            title="Search by meaning using AI embeddings"
          >
            ✨ Semantic Search
          </button>
        </div>

        <div className={styles.filterRow}>
          <div className={styles.tabs} role="group" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`${styles.tabBtn} ${category === cat ? styles.tabBtnActive : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.rightControls}>
            <button
              type="button"
              onClick={() =>
                setPinnedFilter((prev) => (prev === "all" ? "pinned" : "all"))
              }
              aria-pressed={pinnedFilter === "pinned"}
              className={`${styles.tabBtn} ${pinnedFilter === "pinned" ? styles.tabBtnActive : ""}`}
            >
              Pinned only
            </button>

            <label htmlFor="explore-sort" className="sr-only">
              Sort proposals
            </label>
            <select
              id="explore-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={`field-select ${styles.sortSelect}`}
            >
              <option value="popular">Most Voted</option>
              <option value="discussed">Most Discussed</option>
              <option value="recent">Newest</option>
            </select>
          </div>
        </div>
      </section>

      <div className="sr-only" aria-live="polite">
        Showing {syncedItems.length} of {meta.total} proposals
      </div>

      {loadingFeed ? (
        <FeedSkeleton count={4} />
      ) : syncedItems.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>No matching proposals</p>
          <p className={styles.emptyText}>
            Try clearing your search or switching category filters.
          </p>
        </div>
      ) : (
        <div className={styles.feedSections}>
          {currentUser &&
            !debouncedSearch.trim() &&
            category === "All" &&
            recommended.length > 0 && (
              <section
                className={styles.section}
                aria-label="Recommended for you"
              >
                <h2 className={styles.sectionLabel}>✨ Recommended for You</h2>
                <div className={styles.list}>
                  {recommended.map((idea) => {
                    const live = state.ideas.find((i) => i.id === idea.id);
                    const merged = live
                      ? { ...live, relevance: idea.relevance }
                      : idea;
                    return (
                      <IdeaCard
                        key={`rec-${idea.id}`}
                        idea={merged}
                        onRequireAuth={() => setAuthNotice(true)}
                      />
                    );
                  })}
                </div>
              </section>
            )}

          {pinnedIdeas.length > 0 && (
            <section className={styles.section} aria-label="Pinned proposals">
              <h2 className={styles.sectionLabel}>Pinned</h2>
              <div className={styles.list}>
                {pinnedIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onRequireAuth={() => setAuthNotice(true)}
                  />
                ))}
              </div>
            </section>
          )}

          {regularIdeas.length > 0 && (
            <section className={styles.section} aria-label="All approved proposals">
              {pinnedIdeas.length > 0 && (
                <h2 className={styles.sectionLabel}>All Approved</h2>
              )}
              <div className={styles.list}>
                {regularIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onRequireAuth={() => setAuthNotice(true)}
                  />
                ))}
              </div>
            </section>
          )}

          {loadingMore && <FeedSkeleton count={2} />}

          <div ref={sentinelRef} className={styles.loadMoreWrap}>
            {meta.hasNextPage ? (
              <button
                type="button"
                onClick={() => void loadMore()}
                disabled={loadingMore}
                className="btn btn-secondary btn-sm"
              >
                {loadingMore
                  ? "Loading more..."
                  : `Load more (${syncedItems.length} of ${meta.total})`}
              </button>
            ) : (
              <p className={styles.endNote}>
                You&apos;ve reached the end · {meta.total}{" "}
                {meta.total === 1 ? "proposal" : "proposals"}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
