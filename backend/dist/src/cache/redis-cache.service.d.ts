import { OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class RedisCacheService implements OnModuleDestroy {
    private readonly logger;
    private readonly client;
    private readonly connection;
    private readonly memoryFallback;
    constructor(configService: ConfigService);
    private getMemory;
    private setMemory;
    private ensureConnected;
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: unknown, ttlSeconds?: number): Promise<void>;
    del(key: string): Promise<void>;
    delByPrefix(prefix: string): Promise<void>;
    invalidateIdeaCaches(ideaId?: string): Promise<void>;
    ping(): Promise<{
        ok: boolean;
        latencyMs: number;
    }>;
    onModuleDestroy(): Promise<void>;
}
