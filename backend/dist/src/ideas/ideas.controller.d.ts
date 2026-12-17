import { Response } from 'express';
import { SafeUser } from '../common/decorators/current-user.decorator';
import { CreateCommentDto, CreateIdeaDto, QueryIdeasDto, UpdateIdeaDto } from './dto/idea.dto';
import { IdeasService } from './ideas.service';
export declare class IdeasController {
    private readonly ideasService;
    constructor(ideasService: IdeasService);
    findPublicFeed(query: QueryIdeasDto, res: Response, user?: SafeUser | null): Promise<{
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
                role: import(".prisma/client").UserRole;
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
    findMine(user: SafeUser): Promise<{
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
            role: import(".prisma/client").UserRole;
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
    findOne(id: string, res: Response, user?: SafeUser | null): Promise<{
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
            role: import(".prisma/client").UserRole;
            bio: string;
            avatarUrl: string;
        };
        voterIds: string[];
        votesCount: number;
        commentsCount: number;
        createdAt: string;
        publishedAt: string | null;
        comments: {
            id: string;
            ideaId: string;
            authorId: string;
            author: {
                id: string;
                name: string;
                username: string;
                role: import(".prisma/client").UserRole;
                bio: string;
                avatarUrl: string;
            };
            content: string;
            createdAt: string;
        }[];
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
            role: import(".prisma/client").UserRole;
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
            role: import(".prisma/client").UserRole;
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
    toggleVote(id: string, user: SafeUser): Promise<{
        ideaId: string;
        voted: boolean;
        votesCount: number;
    }>;
    addComment(id: string, user: SafeUser, dto: CreateCommentDto): Promise<{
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
    deleteComment(id: string, user: SafeUser): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
