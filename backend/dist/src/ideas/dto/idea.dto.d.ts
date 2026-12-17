import { IdeaCategory } from '@prisma/client';
export declare class IdeaAttachmentDto {
    key: string;
    url: string;
    name: string;
    contentType: string;
    size: number;
}
export declare class CreateIdeaDto {
    title: string;
    description: string;
    category: IdeaCategory;
    tags?: string[];
    attachments?: IdeaAttachmentDto[];
}
export declare class UpdateIdeaDto {
    title?: string;
    description?: string;
    category?: IdeaCategory;
    tags?: string[];
    attachments?: IdeaAttachmentDto[];
}
export declare class QueryIdeasDto {
    search?: string;
    category?: string;
    sort?: 'popular' | 'recent' | 'discussed';
    pinned?: 'all' | 'pinned' | 'unpinned';
    page?: number;
    limit?: number;
}
export declare class CreateCommentDto {
    content: string;
}
