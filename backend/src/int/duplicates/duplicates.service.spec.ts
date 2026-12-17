import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { IdeaCategory } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';
import { DuplicatesService } from './duplicates.service';

describe('DuplicatesService', () => {
  it('uses local 0.3 threshold when local embeddings are used, even if DUPLICATE_THRESHOLD=0.85', async () => {
    const config = new ConfigService({ DUPLICATE_THRESHOLD: '0.85' });
    const embeddings = new EmbeddingsService(new ConfigService({}), {} as PrismaService);

    const existingVec = await embeddings.generateEmbedding(
      'Weekly Robotics Workshop for Club Members. Build autonomous rovers together.',
    );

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
              category: IdeaCategory.EVENT,
            },
          },
        ],
      },
    } as unknown as PrismaService;

    const service = new DuplicatesService(prismaMock, embeddings, config);
    const res = await service.detectDuplicates(
      'Robotics Workshop for Members',
      'Build autonomous rovers in a weekly club session.',
    );

    assert.equal(res.hasDuplicates, true);
    assert.equal(res.matches.length, 1);
    assert.equal(res.matches[0].id, 'idea-1');
    assert.ok(res.matches[0].similarity >= 30);
  });
});
