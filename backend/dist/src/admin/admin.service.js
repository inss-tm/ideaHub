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
exports.AdminService = void 0;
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
let AdminService = class AdminService {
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
    async logAction(actorId, action, targetType, targetId, details) {
        return this.prisma.auditLog.create({
            data: {
                actorId,
                action,
                targetType,
                targetId,
                details: details ?? null,
            },
        });
    }
    async getStats() {
        const cacheKey = 'admin:stats';
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const [pending, approved, rejected, archived, pinned, comments] = await Promise.all([
            this.prisma.idea.count({ where: { status: client_1.IdeaStatus.PENDING } }),
            this.prisma.idea.count({ where: { status: client_1.IdeaStatus.APPROVED } }),
            this.prisma.idea.count({ where: { status: client_1.IdeaStatus.REJECTED } }),
            this.prisma.idea.count({ where: { status: client_1.IdeaStatus.ARCHIVED } }),
            this.prisma.idea.count({
                where: { status: client_1.IdeaStatus.APPROVED, isPinned: true },
            }),
            this.prisma.comment.count(),
        ]);
        const stats = { pending, approved, rejected, archived, pinned, comments };
        await this.cache.set(cacheKey, stats, 30);
        return stats;
    }
    async listAllIdeas(status) {
        const statusKey = status?.toUpperCase() || 'ALL';
        const cacheKey = `admin:ideas:${statusKey}`;
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const validStatus = statusKey !== 'ALL' ? statusKey : undefined;
        const ideas = await this.prisma.idea.findMany({
            where: validStatus ? { status: validStatus } : undefined,
            orderBy: { createdAt: 'desc' },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                votes: { select: { userId: true } },
                _count: { select: { comments: true, votes: true } },
            },
        });
        const formatted = ideas.map((idea) => ({
            id: idea.id,
            title: idea.title,
            description: idea.description,
            category: idea.category,
            status: idea.status,
            isPinned: idea.isPinned,
            rejectionReason: idea.rejectionReason,
            authorId: idea.authorId,
            author: idea.author,
            voterIds: idea.votes.map((v) => v.userId),
            votesCount: idea._count.votes,
            commentsCount: idea._count.comments,
            createdAt: idea.createdAt.toISOString(),
            publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
        }));
        await this.cache.set(cacheKey, formatted, 30);
        return formatted;
    }
    async listAllComments() {
        const cacheKey = 'admin:comments';
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const comments = await this.prisma.comment.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                author: { select: PUBLIC_USER_SELECT },
                idea: { select: { id: true, title: true } },
            },
        });
        const formatted = comments.map((c) => ({
            id: c.id,
            ideaId: c.ideaId,
            ideaTitle: c.idea.title,
            authorId: c.authorId,
            author: c.author,
            content: c.content,
            createdAt: c.createdAt.toISOString(),
        }));
        await this.cache.set(cacheKey, formatted, 30);
        return formatted;
    }
    async listAuditLogs() {
        const cacheKey = 'admin:audit-logs';
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const logs = await this.prisma.auditLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
            include: {
                actor: {
                    select: { id: true, name: true, username: true, role: true },
                },
            },
        });
        const formatted = logs.map((l) => ({
            id: l.id,
            action: l.action,
            targetType: l.targetType,
            targetId: l.targetId,
            details: l.details,
            actor: l.actor,
            createdAt: l.createdAt.toISOString(),
        }));
        await this.cache.set(cacheKey, formatted, 30);
        return formatted;
    }
    async approveIdea(id, admin) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });
        if (!idea)
            throw new common_1.NotFoundException('Idea not found.');
        const updated = await this.prisma.idea.update({
            where: { id },
            data: {
                status: client_1.IdeaStatus.APPROVED,
                rejectionReason: null,
                publishedAt: idea.publishedAt ?? new Date(),
            },
        });
        await this.logAction(admin.id, 'APPROVE_IDEA', 'Idea', id, `Approved "${idea.title}"`);
        if (idea.authorId !== admin.id) {
            await this.notifications.enqueue({
                userId: idea.authorId,
                type: 'IDEA_APPROVED',
                title: 'Your proposal was approved',
                message: `"${idea.title}" is now live on the public feed.`,
                ideaId: idea.id,
            });
        }
        await this.cache.invalidateIdeaCaches(id);
        this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        return updated;
    }
    async rejectIdea(id, reason, admin) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });
        if (!idea)
            throw new common_1.NotFoundException('Idea not found.');
        const cleanReason = reason.trim();
        const updated = await this.prisma.idea.update({
            where: { id },
            data: {
                status: client_1.IdeaStatus.REJECTED,
                isPinned: false,
                rejectionReason: cleanReason,
            },
        });
        await this.logAction(admin.id, 'REJECT_IDEA', 'Idea', id, `Rejected "${idea.title}": ${cleanReason}`);
        if (idea.authorId !== admin.id) {
            await this.notifications.enqueue({
                userId: idea.authorId,
                type: 'IDEA_REJECTED',
                title: 'Proposal needs changes',
                message: `"${idea.title}" was not accepted: ${cleanReason}`,
                ideaId: idea.id,
            });
        }
        await this.cache.invalidateIdeaCaches(id);
        this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        return updated;
    }
    async togglePin(id, admin) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });
        if (!idea)
            throw new common_1.NotFoundException('Idea not found.');
        if (idea.status !== client_1.IdeaStatus.APPROVED) {
            throw new common_1.BadRequestException('Only approved ideas can be pinned.');
        }
        const updated = await this.prisma.idea.update({
            where: { id },
            data: { isPinned: !idea.isPinned },
        });
        await this.logAction(admin.id, updated.isPinned ? 'PIN_IDEA' : 'UNPIN_IDEA', 'Idea', id, `${updated.isPinned ? 'Pinned' : 'Unpinned'} "${idea.title}"`);
        await this.cache.invalidateIdeaCaches(id);
        this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        return updated;
    }
    async unpublish(id, admin) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });
        if (!idea)
            throw new common_1.NotFoundException('Idea not found.');
        const updated = await this.prisma.idea.update({
            where: { id },
            data: { status: client_1.IdeaStatus.ARCHIVED, isPinned: false },
        });
        await this.logAction(admin.id, 'ARCHIVE_IDEA', 'Idea', id, `Unpublished "${idea.title}"`);
        await this.cache.invalidateIdeaCaches(id);
        this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        return updated;
    }
    async republish(id, admin) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });
        if (!idea)
            throw new common_1.NotFoundException('Idea not found.');
        const updated = await this.prisma.idea.update({
            where: { id },
            data: {
                status: client_1.IdeaStatus.APPROVED,
                publishedAt: idea.publishedAt ?? new Date(),
            },
        });
        await this.logAction(admin.id, 'REPUBLISH_IDEA', 'Idea', id, `Republished "${idea.title}"`);
        await this.cache.invalidateIdeaCaches(id);
        this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
        void this.embeddings
            .indexIdea(updated.id, updated.title, updated.description, updated.category, updated.tags)
            .catch(() => undefined);
        return updated;
    }
    async checkIsAdmin(user) {
        return user.role === client_1.UserRole.ADMIN;
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        redis_cache_service_1.RedisCacheService,
        realtime_gateway_1.RealtimeGateway,
        embeddings_service_1.EmbeddingsService])
], AdminService);
//# sourceMappingURL=admin.service.js.map