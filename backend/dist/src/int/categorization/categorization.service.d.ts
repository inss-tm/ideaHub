import { ConfigService } from '@nestjs/config';
import { IdeaCategory } from '@prisma/client';
import { EmbeddingsService } from '../embeddings/embeddings.service';
export interface CategorizationSuggestion {
    category: IdeaCategory;
    tags: string[];
    reason: string;
    source: 'openai' | 'heuristic';
}
export declare class CategorizationService {
    private readonly config;
    private readonly embeddings;
    private readonly logger;
    constructor(config: ConfigService, embeddings: EmbeddingsService);
    suggestCategoryAndTags(title: string, description: string): Promise<CategorizationSuggestion>;
    private heuristicCategorize;
    private extractTags;
}
