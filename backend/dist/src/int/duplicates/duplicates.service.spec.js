"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const embeddings_service_1 = require("../embeddings/embeddings.service");
const duplicates_service_1 = require("./duplicates.service");
(0, node_test_1.describe)('DuplicatesService', () => {
    (0, node_test_1.it)('uses local 0.3 threshold when local embeddings are used, even if DUPLICATE_THRESHOLD=0.85', async () => {
        const config = new config_1.ConfigService({ DUPLICATE_THRESHOLD: '0.85' });
        const embeddings = new embeddings_service_1.EmbeddingsService(new config_1.ConfigService({}), {});
        const existingVec = await embeddings.generateEmbedding('Weekly Robotics Workshop for Club Members. Build autonomous rovers together.');
        const prismaMock = {
            ideaEmbedding: {
                findMany: async () => [
                    {
                        ideaId: 'idea-1',
                        embedding: existingVec,
                        idea: {
                            id: 'idea-1',
                            title: 'Weekly Robotics Workshop for Club Members',
                            description: 'Build autonomous rovers together.',
                            category: client_1.IdeaCategory.EVENT,
                        },
                    },
                ],
            },
        };
        const service = new duplicates_service_1.DuplicatesService(prismaMock, embeddings, config);
        const res = await service.detectDuplicates('Robotics Workshop for Members', 'Build autonomous rovers in a weekly club session.');
        assert.equal(res.hasDuplicates, true);
        assert.equal(res.matches.length, 1);
        assert.equal(res.matches[0].id, 'idea-1');
        assert.ok(res.matches[0].similarity >= 30);
    });
});
//# sourceMappingURL=duplicates.service.spec.js.map