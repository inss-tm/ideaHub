import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IdeaStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';

@Injectable()
export class DuplicatesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly embeddings: EmbeddingsService,
    private readonly config: ConfigService,
  ) {}

  async detectDuplicates(title: string, description: string) {
    const { embedding: queryEmbedding, source } =
      await this.embeddings.generateEmbeddingWithSource(
        `${title}. ${description}`,
      );

    const threshold =
      source === 'openai'
        ? Number(this.config.get('DUPLICATE_THRESHOLD') ?? 0.8)
        : 0.3;

    const rows = await this.prisma.ideaEmbedding.findMany({
      where: {
        idea: { status: IdeaStatus.APPROVED },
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
        similarity: this.embeddings.cosineSimilarity(
          queryEmbedding,
          row.embedding,
        ),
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
}
