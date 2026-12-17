import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { IdeaCategory } from '@prisma/client';
import { EmbeddingsService } from '../embeddings/embeddings.service';
import { CategorizationService } from './categorization.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CategorizationService', () => {
  const config = new ConfigService({});
  const embeddings = new EmbeddingsService(config, {} as PrismaService);
  const service = new CategorizationService(config, embeddings);

  it('classifies event proposals heuristically', async () => {
    const res = await service.suggestCategoryAndTags(
      'Spring Hackathon & Demo Night',
      'Organize a weekend hackathon workshop and demo meetup for all members.',
    );
    assert.equal(res.category, IdeaCategory.EVENT);
    assert.equal(res.source, 'heuristic');
    assert.ok(res.tags.length > 0);
  });

  it('classifies improvement proposals heuristically', async () => {
    const res = await service.suggestCategoryAndTags(
      'Improve club room lighting and chairs',
      'Upgrade the workspace schedule, policy, and room furniture for better comfort.',
    );
    assert.equal(res.category, IdeaCategory.IMPROVEMENT);
  });

  it('defaults to project proposals for software/hardware builds', async () => {
    const res = await service.suggestCategoryAndTags(
      'Open-source attendance CLI tool',
      'Build a TypeScript app and API portal to track event check-ins.',
    );
    assert.equal(res.category, IdeaCategory.PROJECT);
  });
});
