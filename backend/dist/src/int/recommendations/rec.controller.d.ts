import { SafeUser } from '../../common/decorators/current-user.decorator';
import { RecommendationsService } from './rec.service';
export declare class RecController {
    private readonly service;
    constructor(service: RecommendationsService);
    getRecommendations(user: SafeUser, limit?: string): Promise<{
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
