import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';
export declare class SearchService {
    private readonly prisma;
    private readonly embeddings;
    constructor(prisma: PrismaService, embeddings: EmbeddingsService);
    search(query: string, limit?: number, currentUserId?: string): Promise<{
        id: string;
        title: string;
        description: string;
        category: import(".prisma/client").$Enums.IdeaCategory;
        tags: string[];
        status: import(".prisma/client").$Enums.IdeaStatus;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: import(".prisma/client").$Enums.UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        hasVoted: boolean;
        createdAt: string;
        publishedAt: string | null;
        similarity: number;
    }[]>;
}
