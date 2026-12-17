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
export class RecommendationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly embeddings: EmbeddingsService,
  ) {}

  private formatIdea(
    idea: {
      id: string;
      title: string;
      description: string;
      category: string;
      tags: string[];
      status: string;
      isPinned: boolean;
      rejectionReason: string | null;
      authorId: string;
      createdAt: Date;
      publishedAt: Date | null;
      author: {
        id: string;
        name: string;
        username: string;
        role: string;
        bio: string;
        avatarUrl: string;
      };
      votes: { userId: string }[];
      _count: { comments: number; votes: number };
    },
    currentUserId: string,
    relevance?: number,
  ) {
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
      hasVoted: idea.votes.some((v) => v.userId === currentUserId),
      createdAt: idea.createdAt.toISOString(),
      publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
      relevance: relevance !== undefined ? Math.round(Math.max(0, relevance) * 100) : undefined,
    };
  }

  async getRecommendations(userId: string, limit = 6) {
    const safeLimit = Math.min(Math.max(limit, 1), 30);

    const votedIdeas = await this.prisma.vote.findMany({
      where: { userId },
      select: {
        ideaId: true,
        idea: {
          select: {
            title: true,
            description: true,
            category: true,
          },
        },
      },
      take: 50,
    });

    if (votedIdeas.length === 0) {
      const popular = await this.prisma.idea.findMany({
        where: { status: IdeaStatus.APPROVED },
        orderBy: { votes: { _count: 'desc' } },
        take: safeLimit,
        include: {
          author: { select: PUBLIC_USER_SELECT },
          votes: { select: { userId: true } },
          _count: { select: { comments: true, votes: true } },
        },
      });
      return popular.map((idea) => this.formatIdea(idea, userId));
    }

    const votedIds = new Set(votedIdeas.map((v) => v.ideaId));
    const profile = votedIdeas
      .map((vote) => {
        const idea = vote.idea;
        return `${idea.title}. ${idea.description}. ${idea.category}`;
      })
      .join('\n');

    const profileEmbedding =
      await this.embeddings.generateEmbedding(profile);

    const candidates = await this.prisma.ideaEmbedding.findMany({
      where: {
        idea: {
          status: IdeaStatus.APPROVED,
          id: { notIn: Array.from(votedIds) },
        },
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

    return candidates
      .map((row) => ({
        row,
        relevance: this.embeddings.cosineSimilarity(
          profileEmbedding,
          row.embedding,
        ),
      }))
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, safeLimit)
      .map(({ row, relevance }) =>
        this.formatIdea(row.idea, userId, relevance),
      );
  }
}
