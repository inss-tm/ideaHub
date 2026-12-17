import { SafeUser } from '../../common/decorators/current-user.decorator';
import { SearchService } from './search.service';
export declare class SearchController {
    private readonly service;
    constructor(service: SearchService);
    search(query: string, limit?: string, user?: SafeUser): Promise<{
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
