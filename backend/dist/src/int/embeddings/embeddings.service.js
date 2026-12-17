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
var EmbeddingsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmbeddingsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const openai_1 = require("openai");
const prisma_service_1 = require("../../prisma/prisma.service");
const EMBEDDING_DIMENSIONS = 1536;
const OPENAI_QUOTA_COOLDOWN_MS = 10 * 60 * 1000;
let EmbeddingsService = EmbeddingsService_1 = class EmbeddingsService {
    config;
    prisma;
    logger = new common_1.Logger(EmbeddingsService_1.name);
    openai;
    openAiDisabledUntil = 0;
    constructor(config, prisma) {
        this.config = config;
        this.prisma = prisma;
        const apiKey = this.config.get('OPENAI_API_KEY')?.trim();
        if (apiKey && apiKey !== 'your_openai_api_key') {
            this.openai = new openai_1.default({ apiKey });
        }
        else {
            this.openai = null;
            this.logger.warn('OPENAI_API_KEY is not configured; using deterministic local embeddings fallback.');
        }
    }
    async onModuleInit() {
        void this.backfillMissingEmbeddings().catch((err) => {
            const msg = err instanceof Error ? err.message : String(err);
            this.logger.warn(`Embedding backfill skipped: ${msg}`);
        });
    }
    isOpenAiEnabled() {
        return this.openai !== null && Date.now() >= this.openAiDisabledUntil;
    }
    getOpenAiClient() {
        return this.isOpenAiEnabled() ? this.openai : null;
    }
    handleOpenAiError(err) {
        const status = typeof err === 'object' && err !== null && 'status' in err
            ? err.status
            : undefined;
        const msg = err instanceof Error ? err.message : String(err);
        const isQuotaError = status === 429 ||
            /no credits remaining|insufficient_quota|exceeded your current quota/i.test(msg);
        if (isQuotaError) {
            this.openAiDisabledUntil = Date.now() + OPENAI_QUOTA_COOLDOWN_MS;
            this.logger.warn('OpenAI quota/rate-limit hit (429); pausing OpenAI calls for 10 minutes and using local fallback.');
        }
    }
    async generateEmbedding(text) {
        const { embedding } = await this.generateEmbeddingWithSource(text);
        return embedding;
    }
    async generateEmbeddingWithSource(text) {
        const normalized = text.replace(/\s+/g, ' ').trim();
        if (!normalized) {
            return {
                embedding: new Array(EMBEDDING_DIMENSIONS).fill(0),
                source: 'local',
            };
        }
        const client = this.getOpenAiClient();
        if (client) {
            try {
                const response = await client.embeddings.create({
                    model: this.config.get('OPENAI_EMBEDDING_MODEL') ??
                        'text-embedding-3-small',
                    input: normalized,
                    dimensions: EMBEDDING_DIMENSIONS,
                });
                return { embedding: response.data[0].embedding, source: 'openai' };
            }
            catch (err) {
                this.handleOpenAiError(err);
                const msg = err instanceof Error ? err.message : String(err);
                this.logger.warn(`OpenAI embedding failed (${msg}); falling back to local embedding.`);
            }
        }
        return {
            embedding: this.generateLocalEmbedding(normalized),
            source: 'local',
        };
    }
    generateLocalEmbedding(text) {
        const vec = new Array(EMBEDDING_DIMENSIONS).fill(0);
        const tokens = text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, ' ')
            .split(/\s+/)
            .filter((t) => t.length >= 2);
        const addFeature = (feature, weight) => {
            let h1 = 2166136261;
            for (let i = 0; i < feature.length; i++) {
                h1 ^= feature.charCodeAt(i);
                h1 = Math.imul(h1, 16777619);
            }
            const idx = (h1 >>> 0) % EMBEDDING_DIMENSIONS;
            const sign = (h1 & 1) === 0 ? 1 : -1;
            vec[idx] += sign * weight;
        };
        for (let i = 0; i < tokens.length; i++) {
            addFeature(tokens[i], 1.0);
            if (i + 1 < tokens.length) {
                addFeature(`${tokens[i]}_${tokens[i + 1]}`, 1.4);
            }
        }
        let norm = 0;
        for (let i = 0; i < vec.length; i++) {
            norm += vec[i] * vec[i];
        }
        norm = Math.sqrt(norm);
        if (norm > 0) {
            for (let i = 0; i < vec.length; i++) {
                vec[i] = vec[i] / norm;
            }
        }
        return vec;
    }
    cosineSimilarity(a, b) {
        if (!a.length || !b.length || a.length !== b.length)
            return 0;
        let dot = 0;
        let normA = 0;
        let normB = 0;
        for (let i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            normA += a[i] * a[i];
            normB += b[i] * b[i];
        }
        const denom = Math.sqrt(normA) * Math.sqrt(normB);
        return denom > 0 ? dot / denom : 0;
    }
    async saveIdeaEmbedding(ideaId, embedding) {
        await this.prisma.ideaEmbedding.upsert({
            where: { ideaId },
            create: { ideaId, embedding },
            update: { embedding },
        });
    }
    async indexIdea(ideaId, title, description, category, tags) {
        const tagPart = tags?.length ? `. Tags: ${tags.join(', ')}` : '';
        const text = `${title}. ${description}. Category: ${category ?? ''}${tagPart}`;
        const embedding = await this.generateEmbedding(text);
        await this.saveIdeaEmbedding(ideaId, embedding);
    }
    async deleteIdeaEmbedding(ideaId) {
        await this.prisma.ideaEmbedding
            .delete({ where: { ideaId } })
            .catch(() => undefined);
    }
    async backfillMissingEmbeddings() {
        const missing = await this.prisma.idea.findMany({
            where: {
                status: client_1.IdeaStatus.APPROVED,
                embedding: null,
            },
            select: {
                id: true,
                title: true,
                description: true,
                category: true,
                tags: true,
            },
        });
        for (const idea of missing) {
            await this.indexIdea(idea.id, idea.title, idea.description, idea.category, idea.tags);
        }
        if (missing.length > 0) {
            this.logger.log(`Indexed ${missing.length} approved idea(s).`);
        }
        return missing.length;
    }
};
exports.EmbeddingsService = EmbeddingsService;
exports.EmbeddingsService = EmbeddingsService = EmbeddingsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        prisma_service_1.PrismaService])
], EmbeddingsService);
//# sourceMappingURL=embeddings.service.js.map