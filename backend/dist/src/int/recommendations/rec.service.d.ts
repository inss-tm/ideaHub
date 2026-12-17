import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';
export declare class RecommendationsService {
    private readonly prisma;
    private readonly embeddings;
    constructor(prisma: PrismaService, embeddings: EmbeddingsService);
    private formatIdea;
    getRecommendations(userId: string, limit?: number): Promise<{
        id: string;
        title: string;
        description: string;
        category: string;
        tags: string[];
        status: string;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: string;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        hasVoted: boolean;
        createdAt: string;
        publishedAt: string | null;
        relevance: number | undefined;
    }[]>;
}
