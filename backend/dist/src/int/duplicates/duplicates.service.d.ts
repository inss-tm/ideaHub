import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { EmbeddingsService } from '../embeddings/embeddings.service';
export declare class DuplicatesService {
    private readonly prisma;
    private readonly embeddings;
    private readonly config;
    constructor(prisma: PrismaService, embeddings: EmbeddingsService, config: ConfigService);
    detectDuplicates(title: string, description: string): Promise<{
        hasDuplicates: boolean;
        matches: {
            similarity: number;
            id: string;
            title: string;
            description: string;
            category: import(".prisma/client").$Enums.IdeaCategory;
        }[];
    }>;
}
