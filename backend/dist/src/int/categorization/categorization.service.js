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
var CategorizationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategorizationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const embeddings_service_1 = require("../embeddings/embeddings.service");
const STOP_WORDS = new Set([
    'about', 'above', 'after', 'again', 'against', 'all', 'also', 'and', 'any',
    'are', 'because', 'been', 'before', 'being', 'between', 'both', 'but',
    'can', 'could', 'club', 'create', 'each', 'for', 'from', 'have', 'here',
    'how', 'idea', 'into', 'just', 'like', 'make', 'members', 'more', 'most',
    'need', 'new', 'not', 'only', 'other', 'our', 'out', 'over', 'proposal',
    'should', 'some', 'such', 'than', 'that', 'the', 'their', 'them', 'then',
    'there', 'these', 'they', 'this', 'those', 'through', 'under', 'very',
    'want', 'was', 'were', 'what', 'when', 'where', 'which', 'while', 'who',
    'will', 'with', 'would', 'your',
]);
let CategorizationService = CategorizationService_1 = class CategorizationService {
    config;
    embeddings;
    logger = new common_1.Logger(CategorizationService_1.name);
    constructor(config, embeddings) {
        this.config = config;
        this.embeddings = embeddings;
    }
    async suggestCategoryAndTags(title, description) {
        const openai = this.embeddings.getOpenAiClient();
        if (openai) {
            try {
                const model = this.config.get('OPENAI_TEXT_MODEL') ?? 'gpt-4.1-mini';
                const completion = await openai.chat.completions.create({
                    model,
                    temperature: 0.2,
                    response_format: { type: 'json_object' },
                    messages: [
                        {
                            role: 'system',
                            content: 'You classify student/community club ideas into one category: PROJECT (building software, hardware, tools, portals, libraries), EVENT (workshops, demo nights, hackathons, meetups, sprints), or IMPROVEMENT (club space, policies, operations, schedules, amenities). Return strict JSON: {"category":"PROJECT"|"EVENT"|"IMPROVEMENT","tags":["tag1","tag2","tag3"],"reason":"short 1-sentence reason"}. Tags must be 3 to 5 concise lowercase kebab-case keywords.',
                        },
                        {
                            role: 'user',
                            content: `Title: ${title}\nDescription: ${description}`,
                        },
                    ],
                });
                const raw = completion.choices[0]?.message?.content;
                if (raw) {
                    const parsed = JSON.parse(raw);
                    const upper = parsed.category?.toUpperCase();
                    const category = upper === 'EVENT'
                        ? client_1.IdeaCategory.EVENT
                        : upper === 'IMPROVEMENT'
                            ? client_1.IdeaCategory.IMPROVEMENT
                            : client_1.IdeaCategory.PROJECT;
                    const tags = Array.isArray(parsed.tags)
                        ? parsed.tags
                            .map((t) => String(t).trim().toLowerCase().replace(/\s+/g, '-'))
                            .filter(Boolean)
                            .slice(0, 5)
                        : [];
                    return {
                        category,
                        tags: tags.length > 0 ? tags : this.extractTags(title, description),
                        reason: parsed.reason?.trim() ||
                            `Suggested ${category.toLowerCase()} based on the proposal content.`,
                        source: 'openai',
                    };
                }
            }
            catch (err) {
                this.embeddings.handleOpenAiError(err);
                const msg = err instanceof Error ? err.message : String(err);
                this.logger.warn(`OpenAI categorization failed (${msg}); using heuristic fallback.`);
            }
        }
        return this.heuristicCategorize(title, description);
    }
    heuristicCategorize(title, description) {
        const text = `${title} ${description}`.toLowerCase();
        const eventKeywords = [
            'workshop', 'night', 'meetup', 'event', 'session', 'demo', 'hackathon',
            'talk', 'seminar', 'sprint', 'critique', 'thursday', 'tuesday', 'weekly',
            'monthly', 'host', 'organize', 'gather',
        ];
        const improvementKeywords = [
            'quiet', 'hours', 'room', 'space', 'policy', 'schedule', 'coffee',
            'machine', 'snack', 'furniture', 'lighting', 'clean', 'rule', 'budget',
            'lounge', 'improve', 'upgrade', 'replace', 'access', 'signage',
        ];
        const projectKeywords = [
            'build', 'app', 'portal', 'directory', 'library', 'hardware', 'open-source',
            'bot', 'platform', 'website', 'tool', 'dashboard', 'tracker', 'lending',
            'microcontroller', 'raspberry', 'esp32', 'api', 'database', 'code',
        ];
        const score = (list) => list.reduce((acc, kw) => (text.includes(kw) ? acc + 1 : acc), 0);
        const eventScore = score(eventKeywords);
        const impScore = score(improvementKeywords);
        const projScore = score(projectKeywords);
        let category = client_1.IdeaCategory.PROJECT;
        let reason = 'Matches building a new tool, system, or shared resource.';
        if (eventScore > projScore && eventScore >= impScore) {
            category = client_1.IdeaCategory.EVENT;
            reason = 'Matches organizing a scheduled session, workshop, or community gathering.';
        }
        else if (impScore > projScore && impScore > eventScore) {
            category = client_1.IdeaCategory.IMPROVEMENT;
            reason = 'Matches improving club operations, space, or member experience.';
        }
        return {
            category,
            tags: this.extractTags(title, description),
            reason,
            source: 'heuristic',
        };
    }
    extractTags(title, description) {
        const words = `${title} ${title} ${description}`
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, ' ')
            .split(/\s+/)
            .filter((w) => w.length >= 4 && !STOP_WORDS.has(w));
        const freq = new Map();
        for (const w of words) {
            freq.set(w, (freq.get(w) ?? 0) + 1);
        }
        return Array.from(freq.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([word]) => word);
    }
};
exports.CategorizationService = CategorizationService;
exports.CategorizationService = CategorizationService = CategorizationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        embeddings_service_1.EmbeddingsService])
], CategorizationService);
//# sourceMappingURL=categorization.service.js.map