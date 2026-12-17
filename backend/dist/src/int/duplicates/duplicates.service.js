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
exports.DuplicatesService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../prisma/prisma.service");
const embeddings_service_1 = require("../embeddings/embeddings.service");
let DuplicatesService = class DuplicatesService {
    prisma;
    embeddings;
    config;
    constructor(prisma, embeddings, config) {
        this.prisma = prisma;
        this.embeddings = embeddings;
        this.config = config;
    }
    async detectDuplicates(title, description) {
        const { embedding: queryEmbedding, source } = await this.embeddings.generateEmbeddingWithSource(`${title}. ${description}`);
        const threshold = source === 'openai'
            ? Number(this.config.get('DUPLICATE_THRESHOLD') ?? 0.8)
            : 0.3;
        const rows = await this.prisma.ideaEmbedding.findMany({
            where: {
                idea: { status: client_1.IdeaStatus.APPROVED },
            },
            include: {
                idea: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        category: true,
                    },
                },
            },
        });
        const matches = rows
            .map((row) => ({
            id: row.idea.id,
            title: row.idea.title,
            description: row.idea.description,
            category: row.idea.category,
            similarity: this.embeddings.cosineSimilarity(queryEmbedding, row.embedding),
        }))
            .filter((item) => item.similarity >= threshold)
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, 5)
            .map((item) => ({
            ...item,
            similarity: Math.round(item.similarity * 100),
        }));
        return {
            hasDuplicates: matches.length > 0,
            matches,
        };
    }
};
exports.DuplicatesService = DuplicatesService;
exports.DuplicatesService = DuplicatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        embeddings_service_1.EmbeddingsService,
        config_1.ConfigService])
], DuplicatesService);
//# sourceMappingURL=duplicates.service.js.map