import { UserRole } from '@prisma/client';
import { RedisCacheService } from '../cache/redis-cache.service';
import { SafeUser } from '../common/decorators/current-user.decorator';
import { EmbeddingsService } from '../int/embeddings/embeddings.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import { CreateCommentDto, CreateIdeaDto, QueryIdeasDto, UpdateIdeaDto } from './dto/idea.dto';
export declare class IdeasService {
    private readonly prisma;
    private readonly notifications;
    private readonly cache;
    private readonly realtime;
    private readonly embeddings;
    constructor(prisma: PrismaService, notifications: NotificationsService, cache: RedisCacheService, realtime: RealtimeGateway, embeddings: EmbeddingsService);
    private formatIdea;
    findPublicFeed(query: QueryIdeasDto, currentUserId?: string): Promise<{
        items: {
            hasVoted: boolean;
            id: string;
            title: string;
            description: string;
            category: import(".prisma/client").$Enums.IdeaCategory;
            tags: string[];
            attachments: any[];
            status: import(".prisma/client").$Enums.IdeaStatus;
            isPinned: boolean;
            rejectionReason: string | null;
            authorId: string;
            author: {
                id: string;
                name: string;
                username: string;
                role: UserRole;
                bio: string;
                avatarUrl: string;
            };
            voterIds: string[];
            votesCount: number;
            commentsCount: number;
            createdAt: string;
            publishedAt: string | null;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            hasNextPage: boolean;
            hasPrevPage: boolean;
        };
    }>;
    findMine(userId: string): Promise<{
        id: string;
        title: string;
        description: string;
        category: import(".prisma/client").$Enums.IdeaCategory;
        tags: string[];
        attachments: any[];
        status: import(".prisma/client").$Enums.IdeaStatus;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        hasVoted: boolean;
        createdAt: string;
        publishedAt: string | null;
    }[]>;
    findOne(id: string, currentUser?: SafeUser | null): Promise<{
        hasVoted: boolean;
        id: string;
        title: string;
        description: string;
        category: import(".prisma/client").$Enums.IdeaCategory;
        tags: string[];
        attachments: any[];
        status: import(".prisma/client").$Enums.IdeaStatus;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        createdAt: string;
        publishedAt: string | null;
        comments: Array<{
            id: string;
            ideaId: string;
            authorId: string;
            author: {
                id: string;
                name: string;
                username: string;
                role: UserRole;
                bio: string;
                avatarUrl: string;
            };
            content: string;
            createdAt: string;
        }>;
    }>;
    create(user: SafeUser, dto: CreateIdeaDto): Promise<{
        id: string;
        title: string;
        description: string;
        category: import(".prisma/client").$Enums.IdeaCategory;
        tags: string[];
        attachments: any[];
        status: import(".prisma/client").$Enums.IdeaStatus;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        hasVoted: boolean;
        createdAt: string;
        publishedAt: string | null;
    }>;
    update(id: string, user: SafeUser, dto: UpdateIdeaDto): Promise<{
        id: string;
        title: string;
        description: string;
        category: import(".prisma/client").$Enums.IdeaCategory;
        tags: string[];
        attachments: any[];
        status: import(".prisma/client").$Enums.IdeaStatus;
        isPinned: boolean;
        rejectionReason: string | null;
        authorId: string;
        author: {
            id: string;
            name: string;
            username: string;
            role: UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        hasVoted: boolean;
        createdAt: string;
        publishedAt: string | null;
    }>;
    remove(id: string, user: SafeUser): Promise<{
        deleted: boolean;
        id: string;
    }>;
    toggleVote(ideaId: string, user: SafeUser): Promise<{
        ideaId: string;
        voted: boolean;
        votesCount: number;
    }>;
    addComment(ideaId: string, user: SafeUser, dto: CreateCommentDto): Promise<{
        id: string;
        ideaId: string;
        authorId: string;
        author: {
            id: string;
            username: string;
            name: string;
            role: import(".prisma/client").$Enums.UserRole;
            bio: string;
            avatarUrl: string;
        };
        content: string;
        createdAt: string;
    }>;
    deleteComment(commentId: string, user: SafeUser): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
