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
exports.SearchService = void 0;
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
let SearchService = class SearchService {
    prisma;
    embeddings;
    constructor(prisma, embeddings) {
        this.prisma = prisma;
        this.embeddings = embeddings;
    }
    async search(query, limit = 10, currentUserId) {
        const queryEmbedding = await this.embeddings.generateEmbedding(query);
        const safeLimit = Math.min(Math.max(limit, 1), 30);
        const rows = await this.prisma.ideaEmbedding.findMany({
            where: {
                idea: { status: client_1.IdeaStatus.APPROVED },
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
        return rows
            .map((row) => ({
            row,
            similarity: this.embeddings.cosineSimilarity(queryEmbedding, row.embedding),
        }))
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, safeLimit)
            .map(({ row, similarity }) => {
            const idea = row.idea;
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
                hasVoted: currentUserId
                    ? idea.votes.some((v) => v.userId === currentUserId)
                    : false,
                createdAt: idea.createdAt.toISOString(),
                publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
                similarity: Math.round(Math.max(0, similarity) * 100),
            };
        });
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        embeddings_service_1.EmbeddingsService])
], SearchService);
//# sourceMappingURL=search.service.js.map