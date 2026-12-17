import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { PrismaService } from '../../prisma/prisma.service';
export declare class EmbeddingsService implements OnModuleInit {
    private readonly config;
    private readonly prisma;
    private readonly logger;
    private readonly openai;
    private openAiDisabledUntil;
    constructor(config: ConfigService, prisma: PrismaService);
    onModuleInit(): Promise<void>;
    isOpenAiEnabled(): boolean;
    getOpenAiClient(): OpenAI | null;
    handleOpenAiError(err: unknown): void;
    generateEmbedding(text: string): Promise<number[]>;
    generateEmbeddingWithSource(text: string): Promise<{
        embedding: number[];
        source: 'openai' | 'local';
    }>;
    private generateLocalEmbedding;
    cosineSimilarity(a: number[], b: number[]): number;
    saveIdeaEmbedding(ideaId: string, embedding: number[]): Promise<void>;
    indexIdea(ideaId: string, title: string, description: string, category?: string, tags?: string[]): Promise<void>;
    deleteIdeaEmbedding(ideaId: string): Promise<void>;
    backfillMissingEmbeddings(): Promise<number>;
}
