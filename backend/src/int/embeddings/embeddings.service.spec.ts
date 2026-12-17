import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { EmbeddingsService } from './embeddings.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('EmbeddingsService', () => {
  const service = new EmbeddingsService(
    new ConfigService({}),
    {} as PrismaService,
  );

  it('generates deterministic normalized 1536-dim local embeddings', async () => {
    const v1 = await service.generateEmbedding('Build a campus bike sharing portal');
    const v2 = await service.generateEmbedding('Build a campus bike sharing portal');
    assert.equal(v1.length, 1536);
    assert.deepEqual(v1, v2);

    const norm = Math.sqrt(v1.reduce((acc, x) => acc + x * x, 0));
    assert.ok(Math.abs(norm - 1) < 1e-6);
  });

  it('computes cosine similarity accurately', async () => {
    const a = await service.generateEmbedding('Weekly robotics workshop for students');
    const b = await service.generateEmbedding('Weekly robotics workshop for students');
    const c = await service.generateEmbedding('Cafeteria vegan menu expansion');

    assert.ok(Math.abs(service.cosineSimilarity(a, b) - 1) < 1e-6);
    assert.ok(service.cosineSimilarity(a, c) < 0.5);
    assert.equal(service.cosineSimilarity([1, 0], [0, 1]), 0);
    assert.equal(service.cosineSimilarity([1], [1, 2]), 0);
  });

  it('pauses OpenAI calls when a 429 quota error occurs', () => {
    const withKey = new EmbeddingsService(
      new ConfigService({ OPENAI_API_KEY: 'sk-test-key' }),
      {} as PrismaService,
    );
    assert.equal(withKey.isOpenAiEnabled(), true);
    assert.notEqual(withKey.getOpenAiClient(), null);

    withKey.handleOpenAiError({ status: 429, message: 'No credits remaining' });
    assert.equal(withKey.isOpenAiEnabled(), false);
    assert.equal(withKey.getOpenAiClient(), null);
  });
});
