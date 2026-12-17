"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdeasService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const redis_cache_service_1 = require("../cache/redis-cache.service");
const embeddings_service_1 = require("../int/embeddings/embeddings.service");
const notifications_service_1 = require("../notifications/notifications.service");
const prisma_service_1 = require("../prisma/prisma.service");
const realtime_gateway_1 = require("../realtime/realtime.gateway");
const PUBLIC_USER_SELECT = {
    id: true,
    name: true,
    username: true,
    role: true,
    bio: true,
    avatarUrl: true,
};
let IdeasService = class IdeasService {
    prisma;
    notifications;
    cache;
    realtime;
    embeddings;
    constructor(prisma, notifications, cache, realtime, embeddings) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.cache = cache;
        this.realtime = realtime;
        this.embeddings = embeddings;
    }
    formatIdea(idea, currentUserId) {
        return {
            id: idea.id,
            title: idea.title,
            description: idea.description,
            category: idea.category,
            tags: idea.tags ?? [],
            attachments: Array.isArray(idea.attachments) ? idea.attachments : [],
            status: idea.status,
            isPinned: idea.isPinned,
            rejectionReason: idea.rejectionReason,
            authorId: idea.authorId,
            author: idea.author,
            voterIds: idea.votes.map((v) => v.userId),
            votesCount: idea._count.votes,
            commentsCount: idea._count.comments,
            hasVoted: currentUserId
                ? idea.votes.some((v) => v.userId === currentUserId)
                : false,
            createdAt: idea.createdAt.toISOString(),
            publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
        };
    }
    async findPublicFeed(query, currentUserId) {
        const search = query.search?.trim() || '';
        const categoryKey = query.category?.toUpperCase() || 'ALL';
        const sortKey = query.sort ?? 'popular';
        const pinnedKey = query.pinned ?? 'all';
        const page = Math.max(1, query.page ?? 1);
        const limit = Math.min(50, Math.max(1, query.limit ?? 10));
        const cacheKey = `ideas:feed:${categoryKey}:${sortKey}:${pinnedKey}:${page}:${limit}:${search.toLowerCase()}`;
        const cached = await this.cache.get(cacheKey);
        if (cached) {
            return {
                items: cached.items.map((item) => ({
                    ...item,
                    hasVoted: currentUserId
                        ? item.voterIds.includes(currentUserId)
                        : false,
                })),
                meta: cached.meta,
            };
        }
        const category = categoryKey !== 'ALL' ? categoryKey : undefined;
        const ideas = await this.prisma.idea.findMany({
            where: {
                status: client_1.IdeaStatus.APPROVED,
                ...(category ? { category } : {}),
                ...(pinnedKey === 'pinned'
                    ? { isPinned: true }
                    : pinnedKey === 'unpinned'
                        ? { isPinned: false }
                        : {}),
                ...(search
                    ? {
                        OR: [
                            { title: { contains: search, mode: 'insensitive' } },
                            { description: { contains: search, mode: 'insensitive' } },
                            { author: { name: { contains: search, mode: 'insensitive' } } },
                            { author: { username: { contains: search, mode: 'insensitive' } } },
                        ],
                    }
                    : {}),
            },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
            },
        });
        const formatted = ideas.map((i) => this.formatIdea(i));
        formatted.sort((a, b) => {
            if (a.isPinned !== b.isPinned) {
                return a.isPinned ? -1 : 1;
            }
            if (sortKey === 'popular') {
                const voteDiff = b.votesCount - a.votesCount;
                if (voteDiff !== 0)
                    return voteDiff;
            }
            else if (sortKey === 'discussed') {
                const commentDiff = b.commentsCount - a.commentsCount;
                if (commentDiff !== 0)
                    return commentDiff;
            }
            const dateA = new Date(a.publishedAt ?? a.createdAt).getTime();
            const dateB = new Date(b.publishedAt ?? b.createdAt).getTime();
            return dateB - dateA;
        });
        const total = formatted.length;
        const totalPages = Math.max(1, Math.ceil(total / limit));
        const safePage = Math.min(page, totalPages);
        const start = (safePage - 1) * limit;
        const pagedItems = formatted.slice(start, start + limit);
        const payload = {
            items: pagedItems,
            meta: {
                total,
                page: safePage,
                limit,
                totalPages,
                hasNextPage: safePage < totalPages,
                hasPrevPage: safePage > 1,
            },
        };
        await this.cache.set(cacheKey, payload, 60);
        return {
            items: payload.items.map((item) => ({
                ...item,
                hasVoted: currentUserId ? item.voterIds.includes(currentUserId) : false,
            })),
            meta: payload.meta,
        };
    }
    async findMine(userId) {
        const cacheKey = `ideas:mine:${userId}`;
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const ideas = await this.prisma.idea.findMany({
            where: { authorId: userId },
            orderBy: { createdAt: 'desc' },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
            },
        });
        const formatted = ideas.map((i) => this.formatIdea(i, userId));
        await this.cache.set(cacheKey, formatted, 30);
        return formatted;
    }
    async findOne(id, currentUser) {
        const cacheKey = `ideas:detail:${id}`;
        const cached = await this.cache.get(cacheKey);
        if (cached) {
            return {
                ...cached,
                hasVoted: currentUser?.id
                    ? cached.voterIds.includes(currentUser.id)
                    : false,
            };
        }
        const idea = await this.prisma.idea.findUnique({
            where: { id },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
                comments: {
                    orderBy: { createdAt: 'asc' },
                    include: {
                        author: { select: PUBLIC_USER_SELECT },
                    },
                },
            },
        });
        if (!idea) {
            throw new common_1.NotFoundException('Idea not found.');
        }
        const isPublic = idea.status === client_1.IdeaStatus.APPROVED;
        const isAuthor = currentUser?.id === idea.authorId;
        const isAdmin = currentUser?.role === client_1.UserRole.ADMIN;
        if (!isPublic && !isAuthor && !isAdmin) {
            throw new common_1.NotFoundException('Idea not found.');
        }
        const result = {
            ...this.formatIdea(idea),
            comments: idea.comments.map((c) => ({
                id: c.id,
                ideaId: c.ideaId,
                authorId: c.authorId,
                author: c.author,
                content: c.content,
                createdAt: c.createdAt.toISOString(),
            })),
        };
        if (isPublic) {
            await this.cache.set(cacheKey, result, 60);
        }
        return {
            ...result,
            hasVoted: currentUser?.id
                ? result.voterIds.includes(currentUser.id)
                : false,
        };
    }
    async create(user, dto) {
        const idea = await this.prisma.idea.create({
            data: {
                title: dto.title.trim(),
                description: dto.description.trim(),
                category: dto.category,
                tags: dto.tags?.map((t) => t.trim().toLowerCase()).filter(Boolean) ?? [],
                attachments: (dto.attachments ?? []),
                status: client_1.IdeaStatus.PENDING,
                authorId: user.id,
            },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
            },
        });
        void this.embeddings
            .indexIdea(idea.id, idea.title, idea.description, idea.category, idea.tags)
            .catch(() => undefined);
        const admins = await this.prisma.user.findMany({
            where: { role: client_1.UserRole.ADMIN },
            select: { id: true },
        });
        await Promise.all(admins
            .filter((a) => a.id !== user.id)
            .map((admin) => this.notifications.enqueue({
            userId: admin.id,
            type: 'NEW_PROPOSAL',
            title: 'New proposal submitted',
            message: `@${user.username} submitted "${idea.title}" for review.`,
            ideaId: idea.id,
        })));
        await this.cache.invalidateIdeaCaches(idea.id);
        return this.formatIdea(idea, user.id);
    }
    async update(id, user, dto) {
        const existing = await this.prisma.idea.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Idea not found.');
        if (existing.authorId !== user.id) {
            throw new common_1.ForbiddenException('You can only edit your own ideas.');
        }
        const wasRejected = existing.status === client_1.IdeaStatus.REJECTED;
        const updated = await this.prisma.idea.update({
            where: { id },
            data: {
                ...(dto.title !== undefined ? { title: dto.title.trim() } : {}),
                ...(dto.description !== undefined
                    ? { description: dto.description.trim() }
                    : {}),
                ...(dto.category !== undefined ? { category: dto.category } : {}),
                ...(dto.tags !== undefined
                    ? { tags: dto.tags.map((t) => t.trim().toLowerCase()).filter(Boolean) }
                    : {}),
                ...(dto.attachments !== undefined
                    ? { attachments: dto.attachments }
                    : {}),
                ...(wasRejected
                    ? { status: client_1.IdeaStatus.PENDING, rejectionReason: null }
                    : {}),
            },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
            },
        });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        await this.cache.invalidateIdeaCaches(id);
        return this.formatIdea(updated, user.id);
    }
    async remove(id, user) {
        const existing = await this.prisma.idea.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Idea not found.');
        if (existing.authorId !== user.id && user.role !== client_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException('You can only withdraw your own ideas.');
        }
        await this.prisma.idea.delete({ where: { id } });
        await this.cache.invalidateIdeaCaches(id);
        return { deleted: true, id };
    }
    async toggleVote(ideaId, user) {
        const idea = await this.prisma.idea.findUnique({ where: { id: ideaId } });
        if (!idea || idea.status !== client_1.IdeaStatus.APPROVED) {
            throw new common_1.BadRequestException('Only approved ideas can receive votes.');
        }
        const existingVote = await this.prisma.vote.findUnique({
            where: {
                ideaId_userId: { ideaId, userId: user.id },
            },
        });
        let voted;
        if (existingVote) {
            await this.prisma.vote.delete({ where: { id: existingVote.id } });
            voted = false;
        }
        else {
            await this.prisma.vote.create({
                data: { ideaId, userId: user.id },
            });
            voted = true;
            if (idea.authorId !== user.id) {
                await this.notifications.enqueue({
                    userId: idea.authorId,
                    type: 'IDEA_VOTED',
                    title: 'New vote on your idea',
                    message: `@${user.username} upvoted "${idea.title}".`,
                    ideaId: idea.id,
                });
            }
        }
        const votesCount = await this.prisma.vote.count({ where: { ideaId } });
        await this.cache.invalidateIdeaCaches(ideaId);
        this.realtime.emitIdeaVoted({
            ideaId,
            userId: user.id,
            voted,
            votesCount,
        });
        return { ideaId, voted, votesCount };
    }
    async addComment(ideaId, user, dto) {
        const idea = await this.prisma.idea.findUnique({ where: { id: ideaId } });
        if (!idea || idea.status !== client_1.IdeaStatus.APPROVED) {
            throw new common_1.BadRequestException('Comments are only open on approved ideas.');
        }
        const comment = await this.prisma.comment.create({
            data: {
                ideaId,
                authorId: user.id,
                content: dto.content.trim(),
            },
            include: {
                author: { select: PUBLIC_USER_SELECT },
            },
        });
        if (idea.authorId !== user.id) {
            await this.notifications.enqueue({
                userId: idea.authorId,
                type: 'NEW_COMMENT',
                title: 'New comment on your idea',
                message: `@${user.username} commented on "${idea.title}".`,
                ideaId: idea.id,
            });
        }
        await this.cache.invalidateIdeaCaches(ideaId);
        const formattedComment = {
            id: comment.id,
            ideaId: comment.ideaId,
            authorId: comment.authorId,
            author: comment.author,
            content: comment.content,
            createdAt: comment.createdAt.toISOString(),
        };
        this.realtime.emitCommentAdded({ ideaId, comment: formattedComment });
        return formattedComment;
    }
    async deleteComment(commentId, user) {
        const comment = await this.prisma.comment.findUnique({
            where: { id: commentId },
        });
        if (!comment)
            throw new common_1.NotFoundException('Comment not found.');
        if (user.role !== client_1.UserRole.ADMIN && comment.authorId !== user.id) {
            throw new common_1.ForbiddenException('Only the admin or comment author can remove this comment.');
        }
        await this.prisma.comment.delete({ where: { id: commentId } });
        if (user.role === client_1.UserRole.ADMIN) {
            await this.prisma.auditLog.create({
                data: {
                    actorId: user.id,
                    action: 'DELETE_COMMENT',
                    targetType: 'Comment',
                    targetId: commentId,
                    details: `Removed comment on idea ${comment.ideaId}`,
                },
            });
        }
        await this.cache.invalidateIdeaCaches(comment.ideaId);
        this.realtime.emitCommentDeleted({
            ideaId: comment.ideaId,
            commentId,
        });
        return { deleted: true, id: commentId };
    }
};
exports.IdeasService = IdeasService;
exports.IdeasService = IdeasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        redis_cache_service_1.RedisCacheService,
        realtime_gateway_1.RealtimeGateway,
        embeddings_service_1.EmbeddingsService])
], IdeasService);
//# sourceMappingURL=ideas.service.js.map