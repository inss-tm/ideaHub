import { Injectable } from '@nestjs/common';
import { IdeaStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';

const PUBLIC_USER_SELECT = {
  id: true,
  name: true,
  username: true,
  role: true,
  bio: true,
  avatarUrl: true,
};

@Injectable()
export class SearchService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly embeddings: EmbeddingsService,
  ) {}

  async search(query: string, limit = 10, currentUserId?: string) {
    const queryEmbedding = await this.embeddings.generateEmbedding(query);
    const safeLimit = Math.min(Math.max(limit, 1), 30);

    const rows = await this.prisma.ideaEmbedding.findMany({
      where: {
        idea: { status: IdeaStatus.APPROVED },
      },
      include: {
        idea: {
          include: {
            author: { select: PUBLIC_USER_SELECT },
            votes: { select: { userId: true } },
            _count: { select: { comments: true, votes: true } },
          },
        },
      },
    });

    return rows
      .map((row) => ({
        row,
        similarity: this.embeddings.cosineSimilarity(
          queryEmbedding,
          row.embedding,
        ),
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, safeLimit)
      .map(({ row, similarity }) => {
        const idea = row.idea;
        return {
          id: idea.id,
          title: idea.title,
          description: idea.description,
          category: idea.category,
          tags: idea.tags,
          status: idea.status,
          isPinned: idea.isPinned,
          rejectionReason: idea.rejectionReason,
          authorId: idea.authorId,
          author: idea.author,
          voterIds: idea.votes.map((v) => v.userId),
          votesCount: idea._count.votes,
          commentsCount: idea._count.comments,
          hasVoted: currentUserId
            ? idea.votes.some((v) => v.userId === currentUserId)
            : false,
          createdAt: idea.createdAt.toISOString(),
          publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
          similarity: Math.round(Math.max(0, similarity) * 100),
        };
      });
  }
}
