"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const embeddings_service_1 = require("../embeddings/embeddings.service");
const categorization_service_1 = require("./categorization.service");
(0, node_test_1.describe)('CategorizationService', () => {
    const config = new config_1.ConfigService({});
    const embeddings = new embeddings_service_1.EmbeddingsService(config, {});
    const service = new categorization_service_1.CategorizationService(config, embeddings);
    (0, node_test_1.it)('classifies event proposals heuristically', async () => {
        const res = await service.suggestCategoryAndTags('Spring Hackathon & Demo Night', 'Organize a weekend hackathon workshop and demo meetup for all members.');
        assert.equal(res.category, client_1.IdeaCategory.EVENT);
        assert.equal(res.source, 'heuristic');
        assert.ok(res.tags.length > 0);
    });
    (0, node_test_1.it)('classifies improvement proposals heuristically', async () => {
        const res = await service.suggestCategoryAndTags('Improve club room lighting and chairs', 'Upgrade the workspace schedule, policy, and room furniture for better comfort.');
        assert.equal(res.category, client_1.IdeaCategory.IMPROVEMENT);
    });
    (0, node_test_1.it)('defaults to project proposals for software/hardware builds', async () => {
        const res = await service.suggestCategoryAndTags('Open-source attendance CLI tool', 'Build a TypeScript app and API portal to track event check-ins.');
        assert.equal(res.category, client_1.IdeaCategory.PROJECT);
    });
});
//# sourceMappingURL=categorization.service.spec.js.map