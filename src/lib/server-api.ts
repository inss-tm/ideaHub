import { cacheLife, cacheTag } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";
import { API_BASE_URL, normalizeComment, normalizeIdea, normalizeUser } from "./api";
import { AuditLogItem, Comment, Idea, PaginationMeta, User } from "./types";

const SERVER_API_BASE_URL =
  process.env.INTERNAL_API_URL || API_BASE_URL;

const TOKEN_COOKIE = "ideahub_token";

export async function getServerToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value ?? null;
}

/**
 * ISR-cached public feed fetcher using Next.js 16 `use cache` directive.
 * Safe for static shells & incremental revalidation (no request-time cookies).
 */
export async function fetchCachedPublicFeed(
  params: {
    page?: number;
    limit?: number;
    category?: string;
    sort?: string;
    pinned?: string;
    search?: string;
  } = {},
): Promise<{ items: Idea[]; meta: PaginationMeta } | null> {
  "use cache";
  cacheLife({ revalidate: 30, expire: 300 });
  cacheTag("ideas");

  const qs = new URLSearchParams({
    page: String(params.page ?? 1),
    limit: String(params.limit ?? 6),
    category: params.category ?? "ALL",
    sort: params.sort ?? "popular",
    pinned: params.pinned ?? "all",
  });
  if (params.search) qs.set("search", params.search);

  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/ideas?${qs.toString()}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { items: unknown[]; meta: PaginationMeta };
    return {
      items: (data.items ?? []).map(normalizeIdea),
      meta: data.meta,
    };
  } catch {
    return null;
  }
}

/**
 * SSG landing highlights cached for hours and tagged for on-demand revalidation.
 */
export async function fetchStaticLandingHighlights(): Promise<{
  featuredIdeas: Idea[];
  totalApproved: number;
}> {
  "use cache";
  cacheLife("hours");
  cacheTag("ideas", "landing");

  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/ideas?page=1&limit=3&sort=popular`);
    if (!res.ok) return { featuredIdeas: [], totalApproved: 0 };
    const data = (await res.json()) as { items: unknown[]; meta?: PaginationMeta };
    return {
      featuredIdeas: (data.items ?? []).map(normalizeIdea),
      totalApproved: data.meta?.total ?? (data.items?.length ?? 0),
    };
  } catch {
    return { featuredIdeas: [], totalApproved: 0 };
  }
}

/**
 * ISR-cached public idea detail fetcher using Next.js 16 `use cache` directive.
 * Returns null for non-public (Pending/Rejected/Archived) or missing ideas.
 */
export async function fetchCachedPublicIdeaById(
  id: string,
): Promise<{ idea: Idea; comments: Comment[] } | null> {
  "use cache";
  cacheLife({ revalidate: 60, expire: 300 });
  cacheTag("ideas", `idea-${id}`);

  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/ideas/${id}`);
    if (!res.ok) return null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const raw = (await res.json()) as any;
    return {
      idea: normalizeIdea(raw),
      comments: Array.isArray(raw.comments)
        ? raw.comments.map(normalizeComment)
        : [],
    };
  } catch {
    return null;
  }
}

/**
 * Request-deduplicated idea detail loader: serves cached public ideas via `use cache`,
 * and falls back to authenticated SSR fetch for private/pending/rejected proposals.
 */
export const fetchServerIdeaById = cache(
  async (id: string): Promise<{ idea: Idea; comments: Comment[] } | null> => {
    const cachedPublic = await fetchCachedPublicIdeaById(id);
    if (cachedPublic) return cachedPublic;

    const token = await getServerToken();
    if (!token) return null;
    try {
      const res = await fetch(`${SERVER_API_BASE_URL}/ideas/${id}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const raw = (await res.json()) as any;
      return {
        idea: normalizeIdea(raw),
        comments: Array.isArray(raw.comments)
          ? raw.comments.map(normalizeComment)
          : [],
      };
    } catch {
      return null;
    }
  },
);

/**
 * SSR: personalized authenticated user lookup (deduplicated per request).
 */
export const fetchServerCurrentUser = cache(async (): Promise<User | null> => {
  const token = await getServerToken();
  if (!token) return null;
  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/auth/me`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { user: unknown };
    return normalizeUser(data.user);
  } catch {
    return null;
  }
});

/**
 * SSR: personalized user proposals (deduplicated per request).
 */
export const fetchServerMyIdeas = cache(async (): Promise<Idea[] | null> => {
  const token = await getServerToken();
  if (!token) return null;
  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/ideas/mine`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const raw = (await res.json()) as unknown[];
    return raw.map(normalizeIdea);
  } catch {
    return null;
  }
});

/**
 * SSR: protected admin moderation & audit log data (deduplicated per request).
 */
export const fetchServerAdminData = cache(async (): Promise<{
  ideas: Idea[];
  comments: Comment[];
  auditLogs: AuditLogItem[];
} | null> => {
  const token = await getServerToken();
  if (!token) return null;
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const [ideasRes, commentsRes, logsRes] = await Promise.all([
      fetch(`${SERVER_API_BASE_URL}/admin/ideas`, { cache: "no-store", headers }),
      fetch(`${SERVER_API_BASE_URL}/admin/comments`, { cache: "no-store", headers }),
      fetch(`${SERVER_API_BASE_URL}/admin/audit-logs`, { cache: "no-store", headers }),
    ]);
    if (!ideasRes.ok || !commentsRes.ok || !logsRes.ok) return null;
    const [ideasRaw, commentsRaw, auditLogs] = (await Promise.all([
      ideasRes.json(),
      commentsRes.json(),
      logsRes.json(),
    ])) as [unknown[], unknown[], AuditLogItem[]];

    return {
      ideas: ideasRaw.map(normalizeIdea),
      comments: commentsRaw.map(normalizeComment),
      auditLogs,
    };
  } catch {
    return null;
  }
});
