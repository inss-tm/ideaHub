"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { io } from "socket.io-client";
import { revalidateIdeaDetail, revalidateIdeasCache } from "@/app/actions";
import { useToast } from "@/context/ToastContext";
import {
  API_BASE_URL,
  apiRequest,
  getStoredToken,
  normalizeComment,
  normalizeIdea,
  normalizeUser,
  setStoredToken,
  toBackendCategory,
  uploadUserAvatarToCloudinary,
} from "@/lib/api";
import {
  cachedFetch,
  clearAllFrontendCache,
  getCached,
  invalidateCache,
  invalidateCacheByPrefix,
} from "@/lib/cache";
import {
  AuditLogItem,
  Comment,
  Idea,
  IdeaAttachment,
  IdeaCategory,
  NotificationItem,
  PaginationMeta,
  PublicFeedQuery,
  User,
  UserRole,
} from "@/lib/types";

interface ActionResult {
  ok: boolean;
  error?: string;
  ideaId?: string;
}

interface IdeaHubState {
  users: User[];
  ideas: Idea[];
  comments: Comment[];
}

interface IdeaHubContextValue {
  state: IdeaHubState;
  currentUser: User | null;
  isHydrated: boolean;
  wsConnected: boolean;
  apiError: string | null;
  notifications: NotificationItem[];
  auditLogs: AuditLogItem[];
  getUserById: (id: string) => User | undefined;
  getCommentsForIdea: (ideaId: string) => Comment[];
  refreshAll: (force?: boolean) => Promise<void>;
  fetchPublicFeed: (
    query?: PublicFeedQuery,
    force?: boolean,
  ) => Promise<{ items: Idea[]; meta: PaginationMeta }>;
  fetchIdeaDetails: (id: string) => Promise<Idea | null>;
  login: (identifier: string, password: string) => Promise<ActionResult>;
  loginAsDemo: (role: UserRole) => Promise<ActionResult>;
  signup: (input: {
    username: string;
    email: string;
    password: string;
    name?: string;
  }) => Promise<ActionResult>;
  logout: () => void;
  updateProfile: (input: {
    name: string;
    username: string;
    bio: string;
    avatarUrl: string;
  }) => Promise<ActionResult>;
  uploadAvatar: (file: File) => Promise<ActionResult & { avatarUrl?: string }>;
  proposeIdea: (input: {
    title: string;
    description: string;
    category: IdeaCategory;
    tags?: string[];
    attachments?: IdeaAttachment[];
  }) => Promise<ActionResult>;
  editIdea: (
    id: string,
    input: {
      title: string;
      description: string;
      category: IdeaCategory;
      tags?: string[];
      attachments?: IdeaAttachment[];
    }
  ) => Promise<ActionResult>;
  withdrawIdea: (id: string) => Promise<ActionResult>;
  toggleVote: (ideaId: string) => Promise<ActionResult>;
  addComment: (ideaId: string, content: string) => Promise<ActionResult>;
  deleteComment: (commentId: string) => Promise<ActionResult>;
  approveIdea: (id: string) => Promise<ActionResult>;
  rejectIdea: (id: string, reason: string) => Promise<ActionResult>;
  togglePinIdea: (id: string) => Promise<ActionResult>;
  unpublishIdea: (id: string) => Promise<ActionResult>;
  republishIdea: (id: string) => Promise<ActionResult>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
}

import { collectUsers, mergeIdeas } from "@/context/ideaHubHelpers";

const IdeaHubContext = createContext<IdeaHubContextValue | null>(null);

export function IdeaHubProvider({ children }: { children: React.ReactNode }) {
  const { addToast } = useToast();
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [authVersion, setAuthVersion] = useState(0);

  const refreshAll = useCallback(async (force = false) => {
    try {
      setApiError(null);
      const token = getStoredToken();

      // Hydrate immediately from frontend cache on initial load (SWR)
      if (!force) {
        const cachedPublic = getCached<{ items: unknown[] }>("ideas:public");
        if (cachedPublic && Array.isArray(cachedPublic.data?.items)) {
          setIdeas(cachedPublic.data.items.map(normalizeIdea));
          setIsHydrated(true);
        }
      }

      let me: User | null = null;
      if (token) {
        try {
          const meRes = await cachedFetch<{ user: unknown }>(
            "auth:me",
            () => apiRequest<{ user: unknown }>("/auth/me"),
            { ttlMs: 60_000, force },
          );
          me = normalizeUser(meRes.user);
        } catch {
          setStoredToken(null);
          invalidateCacheByPrefix("auth:");
          me = null;
        }
      }
      setCurrentUser(me);

      const publicRes = await cachedFetch<{ items: unknown[] }>(
        "ideas:public",
        () => apiRequest<{ items: unknown[] }>("/ideas?limit=50"),
        { ttlMs: 30_000, force },
      );
      const publicIdeas = (publicRes.items ?? []).map(normalizeIdea);

      let mineIdeas: Idea[] = [];
      let adminIdeas: Idea[] = [];
      let adminComments: Comment[] = [];
      let adminLogs: AuditLogItem[] = [];
      let userNotifications: NotificationItem[] = [];

      if (me) {
        const [mineRaw, notifRaw] = await Promise.all([
          cachedFetch<unknown[]>(
            `ideas:mine:${me.id}`,
            () => apiRequest<unknown[]>("/ideas/mine"),
            { ttlMs: 30_000, force },
          ),
          cachedFetch<NotificationItem[]>(
            `notifications:${me.id}`,
            () => apiRequest<NotificationItem[]>("/notifications"),
            { ttlMs: 15_000, force },
          ),
        ]);
        mineIdeas = mineRaw.map(normalizeIdea);
        userNotifications = notifRaw;

        if (me.role === "admin") {
          const [allRaw, commentsRaw, logsRaw] = await Promise.all([
            cachedFetch<unknown[]>(
              "admin:ideas",
              () => apiRequest<unknown[]>("/admin/ideas"),
              { ttlMs: 20_000, force },
            ),
            cachedFetch<unknown[]>(
              "admin:comments",
              () => apiRequest<unknown[]>("/admin/comments"),
              { ttlMs: 20_000, force },
            ),
            cachedFetch<AuditLogItem[]>(
              "admin:audit-logs",
              () => apiRequest<AuditLogItem[]>("/admin/audit-logs"),
              { ttlMs: 20_000, force },
            ),
          ]);
          adminIdeas = allRaw.map(normalizeIdea);
          adminComments = commentsRaw.map(normalizeComment);
          adminLogs = logsRaw;
        }
      }

      const mergedIdeas = mergeIdeas([publicIdeas, mineIdeas, adminIdeas]);
      setIdeas(mergedIdeas);
      setNotifications(userNotifications);
      setAuditLogs(adminLogs);

      if (adminComments.length > 0) {
        setComments((prev) => {
          const map = new Map<string, Comment>();
          for (const c of prev) map.set(c.id, c);
          for (const c of adminComments) map.set(c.id, c);
          return Array.from(map.values());
        });
      }
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : "Could not connect to backend API."
      );
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void refreshAll();
    });
  }, [refreshAll]);

  // Real-time Socket.IO connection for votes, comments, idea updates & notifications
  useEffect(() => {
    const token = getStoredToken();
    const socketOrigin = API_BASE_URL.replace(/\/api\/?$/, "");
    const socket = io(`${socketOrigin}/realtime`, {
      auth: token ? { token } : undefined,
      withCredentials: true,
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => setWsConnected(true));
    socket.on("disconnect", () => setWsConnected(false));

    socket.on(
      "idea:voted",
      (payload: { ideaId: string; userId: string; voted: boolean }) => {
        invalidateCache(`ideas:detail:${payload.ideaId}`);
        invalidateCache("ideas:public");
        invalidateCacheByPrefix("ideas:feed:");
        setIdeas((prev) =>
          prev.map((idea) => {
            if (idea.id !== payload.ideaId) return idea;
            const nextVoters = payload.voted
              ? Array.from(new Set([...idea.voterIds, payload.userId]))
              : idea.voterIds.filter((uid) => uid !== payload.userId);
            return { ...idea, voterIds: nextVoters };
          }),
        );
      },
    );

    socket.on(
      "comment:added",
      (payload: { ideaId: string; comment: unknown }) => {
        invalidateCache(`ideas:detail:${payload.ideaId}`);
        invalidateCache("ideas:public");
        invalidateCacheByPrefix("ideas:feed:");
        const incoming = normalizeComment(payload.comment);
        setComments((prev) => {
          if (prev.some((c) => c.id === incoming.id)) return prev;
          return [...prev, incoming];
        });
        setIdeas((prev) =>
          prev.map((i) =>
            i.id === payload.ideaId
              ? { ...i, commentsCount: (i.commentsCount ?? 0) + 1 }
              : i,
          ),
        );
      },
    );

    socket.on(
      "comment:deleted",
      (payload: { ideaId: string; commentId: string }) => {
        invalidateCache(`ideas:detail:${payload.ideaId}`);
        invalidateCache("ideas:public");
        invalidateCacheByPrefix("ideas:feed:");
        setComments((prev) => prev.filter((c) => c.id !== payload.commentId));
        setIdeas((prev) =>
          prev.map((i) =>
            i.id === payload.ideaId && typeof i.commentsCount === "number"
              ? { ...i, commentsCount: Math.max(0, i.commentsCount - 1) }
              : i,
          ),
        );
      },
    );

    socket.on("idea:updated", () => {
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void refreshAll(false);
    });

    socket.on("notification:new", (incoming: NotificationItem) => {
      setNotifications((prev) => {
        if (prev.some((n) => n.id === incoming.id)) return prev;
        addToast({
          title: incoming.title,
          description: incoming.message,
          variant: "info",
        });
        return [incoming, ...prev];
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [authVersion, refreshAll, addToast]);

  const users = useMemo(
    () => collectUsers(ideas, comments, currentUser),
    [ideas, comments, currentUser]
  );

  const state = useMemo(
    () => ({ users, ideas, comments }),
    [users, ideas, comments]
  );

  const getUserById = useCallback(
    (id: string) => users.find((u) => u.id === id),
    [users]
  );

  const getCommentsForIdea = useCallback(
    (ideaId: string) =>
      comments
        .filter((c) => c.ideaId === ideaId)
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        ),
    [comments]
  );

  const fetchPublicFeed = useCallback(
    async (
      query: PublicFeedQuery = {},
      force = false,
    ): Promise<{ items: Idea[]; meta: PaginationMeta }> => {
      const search = query.search?.trim() || "";
      const category =
        query.category && query.category !== "All"
          ? query.category.toUpperCase()
          : "ALL";
      const sort = query.sort ?? "popular";
      const pinned = query.pinned ?? "all";
      const page = query.page ?? 1;
      const limit = query.limit ?? 6;

      const params = new URLSearchParams({
        category,
        sort,
        pinned,
        page: String(page),
        limit: String(limit),
      });
      if (search) params.set("search", search);

      const cacheKey = `ideas:feed:${params.toString()}`;
      const res = await cachedFetch<{
        items: unknown[];
        meta: PaginationMeta;
      }>(
        cacheKey,
        () =>
          apiRequest<{ items: unknown[]; meta: PaginationMeta }>(
            `/ideas?${params.toString()}`,
          ),
        { ttlMs: 30_000, force },
      );

      const normalizedItems = (res.items ?? []).map(normalizeIdea);
      setIdeas((prev) => mergeIdeas([prev, normalizedItems]));

      return {
        items: normalizedItems,
        meta: res.meta,
      };
    },
    [],
  );

  const fetchIdeaDetails = useCallback(async (id: string): Promise<Idea | null> => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const raw = await cachedFetch<any>(
        `ideas:detail:${id}`,
        () => apiRequest<unknown>(`/ideas/${id}`),
        { ttlMs: 30_000 },
      );
      const normalized = normalizeIdea(raw);
      const ideaComments: Comment[] = Array.isArray(raw.comments)
        ? raw.comments.map(normalizeComment)
        : [];

      setIdeas((prev) => mergeIdeas([prev, [normalized]]));
      setComments((prev) => {
        const others = prev.filter((c) => c.ideaId !== id);
        return [...others, ...ideaComments];
      });

      return normalized;
    } catch {
      return null;
    }
  }, []);

  const login = async (
    identifier: string,
    password: string
  ): Promise<ActionResult> => {
    try {
      const res = await apiRequest<{ accessToken: string; user: unknown }>(
        "/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ identifier, password }),
        }
      );
      setStoredToken(res.accessToken);
      clearAllFrontendCache();
      setCurrentUser(normalizeUser(res.user));
      setAuthVersion((v) => v + 1);
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Invalid credentials.",
      };
    }
  };

  const loginAsDemo = async (role: UserRole): Promise<ActionResult> => {
    const email =
      role === "admin" ? "claire@ideahub.club" : "marcus@ideahub.club";
    return login(email, "password123");
  };

  const signup = async (input: {
    username: string;
    email: string;
    password: string;
    name?: string;
  }): Promise<ActionResult> => {
    try {
      const res = await apiRequest<{ accessToken: string; user: unknown }>(
        "/auth/signup",
        {
          method: "POST",
          body: JSON.stringify(input),
        }
      );
      setStoredToken(res.accessToken);
      clearAllFrontendCache();
      setCurrentUser(normalizeUser(res.user));
      setAuthVersion((v) => v + 1);
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Unable to create account.",
      };
    }
  };

  const logout = () => {
    setStoredToken(null);
    clearAllFrontendCache();
    setCurrentUser(null);
    setNotifications([]);
    setAuditLogs([]);
    setAuthVersion((v) => v + 1);
    void refreshAll(true);
  };

  const updateProfile = async (input: {
    name: string;
    username: string;
    bio: string;
    avatarUrl: string;
  }): Promise<ActionResult> => {
    try {
      const updated = await apiRequest<unknown>("/users/me", {
        method: "PATCH",
        body: JSON.stringify(input),
      });
      invalidateCacheByPrefix("auth:");
      invalidateCacheByPrefix("ideas:");
      setCurrentUser(normalizeUser(updated));
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not update profile.",
      };
    }
  };

  const uploadAvatar = async (
    file: File,
  ): Promise<ActionResult & { avatarUrl?: string }> => {
    try {
      const res = await uploadUserAvatarToCloudinary(file);
      invalidateCacheByPrefix("auth:");
      invalidateCacheByPrefix("ideas:");
      setCurrentUser(normalizeUser(res.user));
      addToast({
        title: "Avatar updated",
        description: "Uploaded to Cloudinary.",
        variant: "success",
      });
      return { ok: true, avatarUrl: res.avatarUrl };
    } catch (err) {
      return {
        ok: false,
        error:
          err instanceof Error ? err.message : "Could not upload avatar image.",
      };
    }
  };

  const proposeIdea = async (input: {
    title: string;
    description: string;
    category: IdeaCategory;
    tags?: string[];
    attachments?: IdeaAttachment[];
  }): Promise<ActionResult> => {
    try {
      const created = await apiRequest<{ id: string }>("/ideas", {
        method: "POST",
        body: JSON.stringify({
          title: input.title,
          description: input.description,
          category: toBackendCategory(input.category),
          ...(input.tags?.length ? { tags: input.tags } : {}),
          ...(input.attachments?.length ? { attachments: input.attachments } : {}),
        }),
      });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      addToast({
        title: "Proposal submitted",
        description: "Pending review by the club owner.",
        variant: "success",
      });
      return { ok: true, ideaId: created.id };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not submit proposal.",
      };
    }
  };

  const editIdea = async (
    id: string,
    input: {
      title: string;
      description: string;
      category: IdeaCategory;
      tags?: string[];
      attachments?: IdeaAttachment[];
    }
  ): Promise<ActionResult> => {
    try {
      await apiRequest(`/ideas/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: input.title,
          description: input.description,
          category: toBackendCategory(input.category),
          ...(input.tags !== undefined ? { tags: input.tags } : {}),
          ...(input.attachments !== undefined
            ? { attachments: input.attachments }
            : {}),
        }),
      });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Unable to save changes.",
      };
    }
  };

  const withdrawIdea = async (id: string): Promise<ActionResult> => {
    try {
      await apiRequest(`/ideas/${id}`, { method: "DELETE" });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      setIdeas((prev) => prev.filter((i) => i.id !== id));
      setComments((prev) => prev.filter((c) => c.ideaId !== id));
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not withdraw idea.",
      };
    }
  };

  const toggleVote = async (ideaId: string): Promise<ActionResult> => {
    if (!currentUser) {
      return { ok: false, error: "Please sign in to vote on ideas." };
    }

    const target = ideas.find((i) => i.id === ideaId);
    const previousVoters = target?.voterIds ?? [];
    const willVote = !previousVoters.includes(currentUser.id);

    // Optimistic UI update
    setIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id !== ideaId) return idea;
        const nextVoters = willVote
          ? Array.from(new Set([...idea.voterIds, currentUser.id]))
          : idea.voterIds.filter((uid) => uid !== currentUser.id);
        return { ...idea, voterIds: nextVoters };
      }),
    );

    try {
      const res = await apiRequest<{ voted: boolean }>(`/ideas/${ideaId}/vote`, {
        method: "POST",
      });
      invalidateCache(`ideas:detail:${ideaId}`);
      invalidateCache("ideas:public");
      invalidateCacheByPrefix("ideas:feed:");
      void revalidateIdeaDetail(ideaId);
      setIdeas((prev) =>
        prev.map((idea) => {
          if (idea.id !== ideaId) return idea;
          const nextVoters = res.voted
            ? Array.from(new Set([...idea.voterIds, currentUser.id]))
            : idea.voterIds.filter((uid) => uid !== currentUser.id);
          return { ...idea, voterIds: nextVoters };
        }),
      );
      return { ok: true };
    } catch (err) {
      // Rollback optimistic update on failure
      setIdeas((prev) =>
        prev.map((idea) =>
          idea.id === ideaId ? { ...idea, voterIds: previousVoters } : idea,
        ),
      );
      const message =
        err instanceof Error ? err.message : "Could not update vote.";
      addToast({ title: "Vote failed", description: message, variant: "error" });
      return { ok: false, error: message };
    }
  };

  const addComment = async (
    ideaId: string,
    content: string,
  ): Promise<ActionResult> => {
    if (!currentUser) {
      return { ok: false, error: "Please sign in to comment." };
    }
    const clean = content.trim();
    if (!clean) {
      return { ok: false, error: "Comment cannot be empty." };
    }

    const optimisticId = `optimistic-${Date.now()}`;
    const optimisticComment: Comment = {
      id: optimisticId,
      ideaId,
      authorId: currentUser.id,
      author: currentUser,
      content: clean,
      createdAt: new Date().toISOString(),
    };

    // Optimistic UI update
    setComments((prev) => [...prev, optimisticComment]);
    setIdeas((prev) =>
      prev.map((i) =>
        i.id === ideaId
          ? { ...i, commentsCount: (i.commentsCount ?? 0) + 1 }
          : i,
      ),
    );

    try {
      const created = await apiRequest<unknown>(`/ideas/${ideaId}/comments`, {
        method: "POST",
        body: JSON.stringify({ content: clean }),
      });
      invalidateCache(`ideas:detail:${ideaId}`);
      invalidateCache("ideas:public");
      invalidateCacheByPrefix("ideas:feed:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeaDetail(ideaId);
      const normalized = normalizeComment(created);
      setComments((prev) => {
        const withoutOptimistic = prev.filter((c) => c.id !== optimisticId);
        if (withoutOptimistic.some((c) => c.id === normalized.id)) {
          return withoutOptimistic;
        }
        return [...withoutOptimistic, normalized];
      });
      addToast({ title: "Comment posted", variant: "success" });
      return { ok: true };
    } catch (err) {
      // Rollback optimistic update on failure
      setComments((prev) => prev.filter((c) => c.id !== optimisticId));
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === ideaId && typeof i.commentsCount === "number"
            ? { ...i, commentsCount: Math.max(0, i.commentsCount - 1) }
            : i,
        ),
      );
      const message =
        err instanceof Error ? err.message : "Could not post comment.";
      addToast({
        title: "Comment failed",
        description: message,
        variant: "error",
      });
      return { ok: false, error: message };
    }
  };

  const deleteComment = async (commentId: string): Promise<ActionResult> => {
    try {
      const target = comments.find((c) => c.id === commentId);
      await apiRequest(`/comments/${commentId}`, { method: "DELETE" });
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      if (target) {
        setIdeas((prev) =>
          prev.map((i) =>
            i.id === target.ideaId && typeof i.commentsCount === "number"
              ? { ...i, commentsCount: Math.max(0, i.commentsCount - 1) }
              : i
          )
        );
      }
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      if (currentUser?.role === "admin") {
        await refreshAll(true);
      }
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not remove comment.",
      };
    }
  };

  const approveIdea = async (id: string): Promise<ActionResult> => {
    try {
      await apiRequest(`/admin/ideas/${id}/approve`, { method: "POST" });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      addToast({ title: "Proposal approved and published", variant: "success" });
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not approve idea.",
      };
    }
  };

  const rejectIdea = async (
    id: string,
    reason: string
  ): Promise<ActionResult> => {
    try {
      await apiRequest(`/admin/ideas/${id}/reject`, {
        method: "POST",
        body: JSON.stringify({ reason }),
      });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      addToast({ title: "Proposal rejected", variant: "info" });
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not reject idea.",
      };
    }
  };

  const togglePinIdea = async (id: string): Promise<ActionResult> => {
    try {
      await apiRequest(`/admin/ideas/${id}/pin`, { method: "POST" });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not toggle pin.",
      };
    }
  };

  const unpublishIdea = async (id: string): Promise<ActionResult> => {
    try {
      await apiRequest(`/admin/ideas/${id}/unpublish`, { method: "POST" });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not archive idea.",
      };
    }
  };

  const republishIdea = async (id: string): Promise<ActionResult> => {
    try {
      await apiRequest(`/admin/ideas/${id}/republish`, { method: "POST" });
      invalidateCacheByPrefix("ideas:");
      invalidateCacheByPrefix("admin:");
      void revalidateIdeasCache();
      await refreshAll(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Could not republish idea.",
      };
    }
  };

  const markNotificationRead = async (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
    try {
      await apiRequest(`/notifications/${id}/read`, { method: "PATCH" });
    } catch {
      // Ignore transient errors
    }
  };

  const markAllNotificationsRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    try {
      await apiRequest("/notifications/read-all", { method: "PATCH" });
    } catch {
      // Ignore transient errors
    }
  };

  return (
    <IdeaHubContext.Provider
      value={{
        state,
        currentUser,
        isHydrated,
        wsConnected,
        apiError,
        notifications,
        auditLogs,
        getUserById,
        getCommentsForIdea,
        refreshAll,
        fetchPublicFeed,
        fetchIdeaDetails,
        login,
        loginAsDemo,
        signup,
        logout,
        updateProfile,
        uploadAvatar,
        proposeIdea,
        editIdea,
        withdrawIdea,
        toggleVote,
        addComment,
        deleteComment,
        approveIdea,
        rejectIdea,
        togglePinIdea,
        unpublishIdea,
        republishIdea,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </IdeaHubContext.Provider>
  );
}

export function useIdeaHub() {
  const ctx = useContext(IdeaHubContext);
  if (!ctx) {
    throw new Error("useIdeaHub must be used within IdeaHubProvider");
  }
  return ctx;
}
