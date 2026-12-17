export type UserRole = "member" | "admin";

export type IdeaStatus = "Pending" | "Approved" | "Rejected" | "Archived";

export type IdeaCategory = "Project" | "Event" | "Improvement";

export interface User {
  id: string;
  name: string;
  username: string;
  email?: string;
  role: UserRole;
  bio: string;
  avatarUrl: string;
  createdAt?: string;
}

export interface Comment {
  id: string;
  ideaId: string;
  ideaTitle?: string;
  authorId: string;
  author?: User;
  content: string;
  createdAt: string;
}

export interface IdeaAttachment {
  key: string;
  url: string;
  name: string;
  contentType: string;
  size: number;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: IdeaCategory;
  tags?: string[];
  attachments?: IdeaAttachment[];
  status: IdeaStatus;
  isPinned: boolean;
  rejectionReason: string | null;
  authorId: string;
  author?: User;
  voterIds: string[];
  commentsCount?: number;
  createdAt: string;
  publishedAt: string | null;
  similarity?: number;
  relevance?: number;
}

export interface DuplicateMatch {
  id: string;
  title: string;
  description: string;
  category: IdeaCategory;
  similarity: number;
}

export interface DuplicateCheckResponse {
  hasDuplicates: boolean;
  matches: DuplicateMatch[];
}

export interface CategorizeSuggestion {
  category: IdeaCategory;
  tags: string[];
  reason: string;
  source: "openai" | "heuristic";
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  ideaId: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface AuditLogItem {
  id: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string | null;
  actor: {
    id: string;
    name: string;
    username: string;
    role: string;
  };
  createdAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PublicFeedQuery {
  search?: string;
  category?: "All" | IdeaCategory;
  sort?: "popular" | "recent" | "discussed";
  pinned?: "all" | "pinned" | "unpinned";
  page?: number;
  limit?: number;
}
