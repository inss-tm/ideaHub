import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IdeaStatus } from '@prisma/client';
import OpenAI from 'openai';
import { PrismaService } from '../../prisma/prisma.service';

const EMBEDDING_DIMENSIONS = 1536;
const OPENAI_QUOTA_COOLDOWN_MS = 10 * 60 * 1000;

@Injectable()
export class EmbeddingsService implements OnModuleInit {
  private readonly logger = new Logger(EmbeddingsService.name);
  private readonly openai: OpenAI | null;
  private openAiDisabledUntil = 0;

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    const apiKey = this.config.get<string>('OPENAI_API_KEY')?.trim();
    if (apiKey && apiKey !== 'your_openai_api_key') {
      this.openai = new OpenAI({ apiKey });
    } else {
      this.openai = null;
      this.logger.warn(
        'OPENAI_API_KEY is not configured; using deterministic local embeddings fallback.',
      );
    }
  }

  async onModuleInit(): Promise<void> {
    // Backfill embeddings for any existing approved ideas on startup without blocking boot.
    void this.backfillMissingEmbeddings().catch((err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Embedding backfill skipped: ${msg}`);
    });
  }

  isOpenAiEnabled(): boolean {
    return this.openai !== null && Date.now() >= this.openAiDisabledUntil;
  }

  getOpenAiClient(): OpenAI | null {
    return this.isOpenAiEnabled() ? this.openai : null;
  }

  handleOpenAiError(err: unknown): void {
    const status =
      typeof err === 'object' && err !== null && 'status' in err
        ? (err as { status?: number }).status
        : undefined;
    const msg = err instanceof Error ? err.message : String(err);
    const isQuotaError =
      status === 429 ||
      /no credits remaining|insufficient_quota|exceeded your current quota/i.test(
        msg,
      );
    if (isQuotaError) {
      this.openAiDisabledUntil = Date.now() + OPENAI_QUOTA_COOLDOWN_MS;
      this.logger.warn(
        'OpenAI quota/rate-limit hit (429); pausing OpenAI calls for 10 minutes and using local fallback.',
      );
    }
  }

  async generateEmbedding(text: string): Promise<number[]> {
    const { embedding } = await this.generateEmbeddingWithSource(text);
    return embedding;
  }

  async generateEmbeddingWithSource(
    text: string,
  ): Promise<{ embedding: number[]; source: 'openai' | 'local' }> {
    const normalized = text.replace(/\s+/g, ' ').trim();
    if (!normalized) {
      return {
        embedding: new Array<number>(EMBEDDING_DIMENSIONS).fill(0),
        source: 'local',
      };
    }

    const client = this.getOpenAiClient();
    if (client) {
      try {
        const response = await client.embeddings.create({
          model:
            this.config.get<string>('OPENAI_EMBEDDING_MODEL') ??
            'text-embedding-3-small',
          input: normalized,
          dimensions: EMBEDDING_DIMENSIONS,
        });
        return { embedding: response.data[0].embedding, source: 'openai' };
      } catch (err: unknown) {
        this.handleOpenAiError(err);
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(
          `OpenAI embedding failed (${msg}); falling back to local embedding.`,
        );
      }
    }

    return {
      embedding: this.generateLocalEmbedding(normalized),
      source: 'local',
    };
  }

  /**
   * Deterministic 1536-dim hashed unigram + bigram embedding fallback when OpenAI is unavailable.
   */
  private generateLocalEmbedding(text: string): number[] {
    const vec = new Array<number>(EMBEDDING_DIMENSIONS).fill(0);
    const tokens = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 2);

    const addFeature = (feature: string, weight: number) => {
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

  cosineSimilarity(a: number[], b: number[]): number {
    if (!a.length || !b.length || a.length !== b.length) return 0;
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

  async saveIdeaEmbedding(ideaId: string, embedding: number[]): Promise<void> {
    await this.prisma.ideaEmbedding.upsert({
      where: { ideaId },
      create: { ideaId, embedding },
      update: { embedding },
    });
  }

  async indexIdea(
    ideaId: string,
    title: string,
    description: string,
    category?: string,
    tags?: string[],
  ): Promise<void> {
    const tagPart = tags?.length ? `. Tags: ${tags.join(', ')}` : '';
    const text = `${title}. ${description}. Category: ${category ?? ''}${tagPart}`;
    const embedding = await this.generateEmbedding(text);
    await this.saveIdeaEmbedding(ideaId, embedding);
  }

  async deleteIdeaEmbedding(ideaId: string): Promise<void> {
    await this.prisma.ideaEmbedding
      .delete({ where: { ideaId } })
      .catch(() => undefined);
  }

  async backfillMissingEmbeddings(): Promise<number> {
    const missing = await this.prisma.idea.findMany({
      where: {
        status: IdeaStatus.APPROVED,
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
      await this.indexIdea(
        idea.id,
        idea.title,
        idea.description,
        idea.category,
        idea.tags,
      );
    }

    if (missing.length > 0) {
      this.logger.log(`Indexed ${missing.length} approved idea(s).`);
    }
    return missing.length;
  }
}
