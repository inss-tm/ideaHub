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
exports.RecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../prisma/prisma.service");
const embeddings_service_1 = require("../embeddings/embeddings.service");
const PUBLIC_USER_SELECT = {
    id: true,
    name: true,
    username: true,
    role: true,
    bio: true,
    avatarUrl: true,
};
let RecommendationsService = class RecommendationsService {
    prisma;
    embeddings;
    constructor(prisma, embeddings) {
        this.prisma = prisma;
        this.embeddings = embeddings;
    }
    formatIdea(idea, currentUserId, relevance) {
        return {
            id: idea.id,
            title: idea.title,
            description: idea.description,
            category: idea.category,
            tags: idea.tags,
            status: idea.status,
            isPinned: idea.isPinned,
            rejectionReason: idea.rejectionReason,
            authorId: idea.authorId,
            author: idea.author,
            voterIds: idea.votes.map((v) => v.userId),
            votesCount: idea._count.votes,
            commentsCount: idea._count.comments,
            hasVoted: idea.votes.some((v) => v.userId === currentUserId),
            createdAt: idea.createdAt.toISOString(),
            publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
            relevance: relevance !== undefined ? Math.round(Math.max(0, relevance) * 100) : undefined,
        };
    }
    async getRecommendations(userId, limit = 6) {
        const safeLimit = Math.min(Math.max(limit, 1), 30);
        const votedIdeas = await this.prisma.vote.findMany({
            where: { userId },
            select: {
                ideaId: true,
                idea: {
                    select: {
                        title: true,
                        description: true,
                        category: true,
                    },
                },
            },
            take: 50,
        });
        if (votedIdeas.length === 0) {
            const popular = await this.prisma.idea.findMany({
                where: { status: client_1.IdeaStatus.APPROVED },
                orderBy: { votes: { _count: 'desc' } },
                take: safeLimit,
                include: {
                    author: { select: PUBLIC_USER_SELECT },
                    votes: { select: { userId: true } },
                    _count: { select: { comments: true, votes: true } },
                },
            });
            return popular.map((idea) => this.formatIdea(idea, userId));
        }
        const votedIds = new Set(votedIdeas.map((v) => v.ideaId));
        const profile = votedIdeas
            .map((vote) => {
            const idea = vote.idea;
            return `${idea.title}. ${idea.description}. ${idea.category}`;
        })
            .join('\n');
        const profileEmbedding = await this.embeddings.generateEmbedding(profile);
        const candidates = await this.prisma.ideaEmbedding.findMany({
            where: {
                idea: {
                    status: client_1.IdeaStatus.APPROVED,
                    id: { notIn: Array.from(votedIds) },
                },
            },
            include: {
                idea: {
                    include: {
                        author: { select: PUBLIC_USER_SELECT },
                        votes: { select: { userId: true } },
                        _count: { select: { comments: true, votes: true } },
                    },
                },
            },
        });
        return candidates
            .map((row) => ({
            row,
            relevance: this.embeddings.cosineSimilarity(profileEmbedding, row.embedding),
        }))
            .sort((a, b) => b.relevance - a.relevance)
            .slice(0, safeLimit)
            .map(({ row, relevance }) => this.formatIdea(row.idea, userId, relevance));
    }
};
exports.RecommendationsService = RecommendationsService;
exports.RecommendationsService = RecommendationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        embeddings_service_1.EmbeddingsService])
], RecommendationsService);
//# sourceMappingURL=rec.service.js.map