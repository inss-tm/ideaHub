import { cachedFetch } from "./cache";
import {
  AuditLogItem,
  CategorizeSuggestion,
  Comment,
  DuplicateCheckResponse,
  Idea,
  IdeaAttachment,
  IdeaCategory,
  IdeaStatus,
  NotificationItem,
  User,
  UserRole,
} from "./types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

const TOKEN_KEY = "ideahub_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) {
    window.localStorage.setItem(TOKEN_KEY, token);
    void fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }).catch(() => undefined);
  } else {
    window.localStorage.removeItem(TOKEN_KEY);
    void fetch("/api/auth/session", { method: "DELETE" }).catch(() => undefined);
  }
}

function mapRole(role: string): UserRole {
  return role?.toUpperCase() === "ADMIN" ? "admin" : "member";
}

function mapCategory(category: string): IdeaCategory {
  const upper = category?.toUpperCase();
  if (upper === "EVENT") return "Event";
  if (upper === "IMPROVEMENT") return "Improvement";
  return "Project";
}

export function toBackendCategory(category: IdeaCategory): string {
  return category.toUpperCase();
}

function mapStatus(status: string): IdeaStatus {
  const upper = status?.toUpperCase();
  if (upper === "APPROVED") return "Approved";
  if (upper === "REJECTED") return "Rejected";
  if (upper === "ARCHIVED") return "Archived";
  return "Pending";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeUser(raw: any): User {
  return {
    id: raw.id,
    name: raw.name,
    username: raw.username,
    email: raw.email,
    role: mapRole(raw.role),
    bio: raw.bio ?? "",
    avatarUrl: raw.avatarUrl ?? "",
    createdAt: raw.createdAt,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeComment(raw: any): Comment {
  return {
    id: raw.id,
    ideaId: raw.ideaId,
    ideaTitle: raw.ideaTitle,
    authorId: raw.authorId,
    author: raw.author ? normalizeUser(raw.author) : undefined,
    content: raw.content,
    createdAt: raw.createdAt,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeIdea(raw: any): Idea {
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description,
    category: mapCategory(raw.category),
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    attachments: Array.isArray(raw.attachments) ? raw.attachments : [],
    status: mapStatus(raw.status),
    isPinned: Boolean(raw.isPinned),
    rejectionReason: raw.rejectionReason ?? null,
    authorId: raw.authorId,
    author: raw.author ? normalizeUser(raw.author) : undefined,
    voterIds: Array.isArray(raw.voterIds) ? raw.voterIds : [],
    commentsCount:
      typeof raw.commentsCount === "number" ? raw.commentsCount : undefined,
    createdAt: raw.createdAt,
    publishedAt: raw.publishedAt ?? null,
    similarity: typeof raw.similarity === "number" ? raw.similarity : undefined,
    relevance: typeof raw.relevance === "number" ? raw.relevance : undefined,
  };
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers);
  if (
    !headers.has("Content-Type") &&
    options.body &&
    !(typeof FormData !== "undefined" && options.body instanceof FormData)
  ) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (Array.isArray(errBody?.message)) {
        message = errBody.message.join(", ");
      } else if (typeof errBody?.message === "string") {
        message = errBody.message;
      }
    } catch {
      // Ignore JSON parse errors
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function checkDuplicateIdeas(
  title: string,
  description: string,
): Promise<DuplicateCheckResponse> {
  const res = await apiRequest<{
    hasDuplicates: boolean;
    matches: Array<{
      id: string;
      title: string;
      description: string;
      category?: string;
      similarity: number;
    }>;
  }>("/intelligence/duplicates/check", {
    method: "POST",
    body: JSON.stringify({ title, description }),
  });

  return {
    hasDuplicates: Boolean(res.hasDuplicates),
    matches: (res.matches ?? []).map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description,
      category: mapCategory(m.category ?? "PROJECT"),
      similarity: m.similarity,
    })),
  };
}

export async function suggestCategoryAndTags(
  title: string,
  description: string,
): Promise<CategorizeSuggestion> {
  const res = await apiRequest<{
    category: string;
    tags: string[];
    reason: string;
    source: "openai" | "heuristic";
  }>("/intelligence/categorize", {
    method: "POST",
    body: JSON.stringify({ title, description }),
  });

  return {
    category: mapCategory(res.category),
    tags: Array.isArray(res.tags) ? res.tags : [],
    reason: res.reason ?? "",
    source: res.source ?? "heuristic",
  };
}

export async function semanticSearchIdeas(
  query: string,
  limit = 10,
): Promise<Idea[]> {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
  });
  const raw = await apiRequest<unknown[]>(
    `/intelligence/search?${params.toString()}`,
  );
  return Array.isArray(raw) ? raw.map(normalizeIdea) : [];
}

export async function fetchRecommendedIdeas(limit = 4): Promise<Idea[]> {
  return cachedFetch(
    `ideas:recommendations:${limit}`,
    async () => {
      const raw = await apiRequest<unknown[]>(
        `/intelligence/recommendations?limit=${limit}`,
      );
      return Array.isArray(raw) ? raw.map(normalizeIdea) : [];
    },
    { ttlMs: 60_000 },
  );
}

export async function fetchStorageStatus(): Promise<{
  r2Configured: boolean;
  cloudinaryConfigured: boolean;
}> {
  return cachedFetch(
    "storage:status",
    () =>
      apiRequest<{ r2Configured: boolean; cloudinaryConfigured: boolean }>(
        "/storage/status",
      ),
    { ttlMs: 60_000 },
  );
}

export async function uploadIdeaAttachmentToR2(
  file: File,
): Promise<IdeaAttachment> {
  const formData = new FormData();
  formData.append("file", file);
  return apiRequest<IdeaAttachment>("/storage/r2/upload", {
    method: "POST",
    body: formData,
  });
}

export async function deleteR2Attachment(key: string): Promise<void> {
  await apiRequest("/storage/r2/object", {
    method: "DELETE",
    body: JSON.stringify({ key }),
  });
}

export async function uploadUserAvatarToCloudinary(
  file: File,
): Promise<{ user: unknown; avatarUrl: string; publicId: string }> {
  const formData = new FormData();
  formData.append("file", file);
  return apiRequest<{ user: unknown; avatarUrl: string; publicId: string }>(
    "/users/me/avatar",
    {
      method: "POST",
      body: formData,
    },
  );
}

export type { AuditLogItem, NotificationItem };
